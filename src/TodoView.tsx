import { ItemView, WorkspaceLeaf } from 'obsidian';
import { StrictMode } from 'react';
import { Root, createRoot } from 'react-dom/client';
import { DataManager } from './DataManager';
import App from './App';

export const VIEW_TYPE_TODO = 'todo-tracker-view';

export class TodoView extends ItemView {
	root: Root | null = null;

	constructor(leaf: WorkspaceLeaf, public dataManager: DataManager) {
		super(leaf);
	}

	getViewType(): string {
		return VIEW_TYPE_TODO;
	}

	getDisplayText(): string {
		return '할일';
	}

	getIcon(): string {
		return 'list-checks';
	}

	async onOpen(): Promise<void> {
		const container = this.containerEl.children[1];
		container.empty();
		container.addClass('todo-tracker-container');

		this.root = createRoot(container);
		this.root.render(
			<StrictMode>
				<App dataManager={this.dataManager} />
			</StrictMode>
		);
	}

	async onClose(): Promise<void> {
		if (this.root) {
			this.root.unmount();
			this.root = null;
		}
	}
}
