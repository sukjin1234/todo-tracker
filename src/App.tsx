import { useState, useEffect, useCallback } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { DataManager } from './DataManager';
import { Todo, Priority } from './types';

interface AppProps {
	dataManager: DataManager;
}

export default function App({ dataManager }: AppProps) {
	const [todos, setTodos] = useState<Todo[]>([]);
	const [input, setInput] = useState('');
	const [priority, setPriority] = useState<Priority>('low');

	const refresh = useCallback(() => {
		setTodos(dataManager.getTodos());
	}, [dataManager]);

	useEffect(() => {
		refresh();
		return dataManager.subscribe(refresh);
	}, [dataManager, refresh]);

	const addTodo = (e: React.FormEvent) => {
		e.preventDefault();
		if (input.trim()) {
			dataManager.addTodo({
				text: input.trim(),
				completed: false,
				createdAt: Date.now(),
				priority,
			});
			setInput('');
			setPriority('low');
		}
	};

	const getPriorityValue = (p: Priority) =>
		p === 'high' ? 3 : p === 'medium' ? 2 : 1;

	const activeTodos = todos
		.filter(t => !t.completed)
		.sort((a, b) => getPriorityValue(b.priority) - getPriorityValue(a.priority));

	const completedTodos = todos
		.filter(t => t.completed)
		.sort((a, b) => getPriorityValue(b.priority) - getPriorityValue(a.priority));

	return (
		<div className="todo-tracker">
			<div className="todo-header">
				<h1 className="todo-title">Tasks</h1>
				<p className="todo-subtitle">
					{activeTodos.length} active · {completedTodos.length} completed
				</p>
			</div>

			<form onSubmit={addTodo} className="todo-form">
				<div className="todo-input-row">
					<input
						type="text"
						value={input}
						onChange={e => setInput(e.target.value)}
						placeholder="Add a new task..."
						className="todo-input"
					/>
					<div className="todo-priority-btns">
						<button
							type="button"
							onClick={() => setPriority('low')}
							className={`todo-prio-btn low ${priority === 'low' ? 'active' : ''}`}
							title="Low"
						/>
						<button
							type="button"
							onClick={() => setPriority('medium')}
							className={`todo-prio-btn medium ${priority === 'medium' ? 'active' : ''}`}
							title="Medium"
						/>
						<button
							type="button"
							onClick={() => setPriority('high')}
							className={`todo-prio-btn high ${priority === 'high' ? 'active' : ''}`}
							title="High"
						/>
					</div>
					<button type="submit" className="todo-add-btn">
						<Plus size={20} />
						Add
					</button>
				</div>
			</form>

			{activeTodos.length > 0 && (
				<div className="todo-section">
					<h2 className="todo-section-title">Active</h2>
					<div className="todo-list">
						{activeTodos.map(todo => (
							<TodoItem
								key={todo.id}
								todo={todo}
								onToggle={() => dataManager.toggleTodo(todo.id)}
								onDelete={() => dataManager.deleteTodo(todo.id)}
								onChangePriority={p =>
									dataManager.updateTodo(todo.id, { priority: p })
								}
							/>
						))}
					</div>
				</div>
			)}

			{completedTodos.length > 0 && (
				<div className="todo-section">
					<h2 className="todo-section-title">Completed</h2>
					<div className="todo-list todo-list-completed">
						{completedTodos.map(todo => (
							<TodoItem
								key={todo.id}
								todo={todo}
								completed
								onToggle={() => dataManager.toggleTodo(todo.id)}
								onDelete={() => dataManager.deleteTodo(todo.id)}
								onChangePriority={p =>
									dataManager.updateTodo(todo.id, { priority: p })
								}
							/>
						))}
					</div>
				</div>
			)}

			{todos.length === 0 && (
				<div className="todo-empty">No tasks yet. Add one to get started.</div>
			)}
		</div>
	);
}

function TodoItem({
	todo,
	completed,
	onToggle,
	onDelete,
	onChangePriority,
}: {
	todo: Todo;
	completed?: boolean;
	onToggle: () => void;
	onDelete: () => void;
	onChangePriority: (p: Priority) => void;
}) {
	return (
		<div className={`todo-item ${completed ? 'completed' : ''}`}>
			<button
				type="button"
				onClick={onToggle}
				className={`todo-check ${completed ? 'checked' : ''}`}
				aria-label={completed ? '미완료로 표시' : '완료로 표시'}
			>
				{completed && <span className="todo-check-icon">✓</span>}
			</button>
			<div className={`todo-prio-bar ${todo.priority}`} />
			<span className="todo-text">{todo.text}</span>
			{!completed && (
				<div className="todo-prio-actions">
					<button
						type="button"
						onClick={() => onChangePriority('low')}
						className={`todo-prio-dot low ${todo.priority === 'low' ? 'active' : ''}`}
						title="Low"
					/>
					<button
						type="button"
						onClick={() => onChangePriority('medium')}
						className={`todo-prio-dot medium ${todo.priority === 'medium' ? 'active' : ''}`}
						title="Medium"
					/>
					<button
						type="button"
						onClick={() => onChangePriority('high')}
						className={`todo-prio-dot high ${todo.priority === 'high' ? 'active' : ''}`}
						title="High"
					/>
				</div>
			)}
			<button type="button" onClick={onDelete} className="todo-delete">
				<Trash2 size={18} />
			</button>
		</div>
	);
}
