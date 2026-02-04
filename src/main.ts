import { Plugin, WorkspaceLeaf } from 'obsidian';
import { TodoView, VIEW_TYPE_TODO } from './TodoView';
import { DataManager } from './DataManager';

export default class TodoPlugin extends Plugin {
	dataManager: DataManager;

	async onload() {
		this.dataManager = new DataManager(this.app);
		await this.dataManager.loadData();

		this.registerView(VIEW_TYPE_TODO, leaf => new TodoView(leaf, this.dataManager));

		this.addRibbonIcon('list-checks', '할일 열기', () => {
			this.activateSidebarView();
		});

		this.addCommand({
			id: 'open-todo-sidebar',
			name: '할일 사이드바에서 열기',
			callback: () => this.activateSidebarView(),
		});

		this.addCommand({
			id: 'open-todo-tab',
			name: '할일 새 탭에서 열기',
			callback: () => this.activateTabView(),
		});
	}

	onunload() {
		this.app.workspace.detachLeavesOfType(VIEW_TYPE_TODO);
	}

	async activateSidebarView() {
		const { workspace } = this.app;

		let leaf: WorkspaceLeaf | null = null;
		const leaves = workspace.getLeavesOfType(VIEW_TYPE_TODO);

		if (leaves.length > 0) {
			leaf = leaves[0];
		} else {
			leaf = workspace.getRightLeaf(false);
			if (leaf) {
				await leaf.setViewState({ type: VIEW_TYPE_TODO, active: true });
			}
		}

		if (leaf) {
			workspace.revealLeaf(leaf);
		}
	}

	async activateTabView() {
		const leaf = this.app.workspace.getLeaf('tab');
		if (leaf) {
			await leaf.setViewState({ type: VIEW_TYPE_TODO, active: true });
			this.app.workspace.revealLeaf(leaf);
		}
	}
}
