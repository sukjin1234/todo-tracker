import { App } from 'obsidian';
import { Todo } from './types';

const DATA_FILE_PATH = 'todos.json';

export class DataManager {
	private app: App;
	private todos: Todo[] = [];
	private listeners: Set<() => void> = new Set();

	constructor(app: App) {
		this.app = app;
	}

	async loadData(): Promise<void> {
		try {
			const adapter = this.app.vault.adapter;
			const exists = await adapter.exists(DATA_FILE_PATH);

			if (exists) {
				const content = await adapter.read(DATA_FILE_PATH);
				this.todos = JSON.parse(content);
				console.log('할일 데이터 로드:', this.todos.length, '개');
			}
		} catch (error) {
			console.error('할일 데이터 로드 실패:', error);
		}
	}

	async saveData(): Promise<void> {
		try {
			const adapter = this.app.vault.adapter;
			await adapter.write(DATA_FILE_PATH, JSON.stringify(this.todos, null, 2));
		} catch (error) {
			console.error('할일 데이터 저장 실패:', error);
		}
	}

	getTodos(): Todo[] {
		return [...this.todos];
	}

	async addTodo(todo: Omit<Todo, 'id'>): Promise<void> {
		const newTodo: Todo = {
			...todo,
			id: Date.now().toString(),
		};
		this.todos = [newTodo, ...this.todos];
		await this.saveData();
		this.notifyListeners();
	}

	async toggleTodo(id: string): Promise<void> {
		this.todos = this.todos.map(t =>
			t.id === id ? { ...t, completed: !t.completed } : t
		);
		await this.saveData();
		this.notifyListeners();
	}

	async deleteTodo(id: string): Promise<void> {
		this.todos = this.todos.filter(t => t.id !== id);
		await this.saveData();
		this.notifyListeners();
	}

	async updateTodo(id: string, updates: Partial<Todo>): Promise<void> {
		this.todos = this.todos.map(t =>
			t.id === id ? { ...t, ...updates } : t
		);
		await this.saveData();
		this.notifyListeners();
	}

	subscribe(listener: () => void): () => void {
		this.listeners.add(listener);
		return () => this.listeners.delete(listener);
	}

	private notifyListeners(): void {
		this.listeners.forEach(fn => fn());
	}
}
