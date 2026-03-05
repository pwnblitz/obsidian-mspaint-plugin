import { Plugin, TFile, FileSystemAdapter, PluginSettingTab, App, Setting, Notice, Menu, MenuItem, TAbstractFile } from 'obsidian';
import { exec } from 'child_process';
import * as path from 'path';

interface MSPaintSettings {
	editorPath: string;
}

const DEFAULT_SETTINGS: MSPaintSettings = {
	editorPath: 'mspaint'
}

export default class MSPaintPlugin extends Plugin {
	settings!: MSPaintSettings;

	async onload() {
		console.log('Loading MS Paint Plugin...');
		await this.loadSettings();

		// 1. 파일 탐색기 메뉴 (File Explorer)
		this.registerEvent(
			this.app.workspace.on("file-menu", (menu: Menu, file: TAbstractFile) => {
				if (file instanceof TFile && this.isImage(file)) {
					this.addMSPaintMenuItem(menu, file);
				}
			})
		);

		// 2. 에디터 메뉴 (Editor context menu)
		this.registerEvent(
			this.app.workspace.on("editor-menu", (menu: Menu, editor, view) => {
				const file = view.file;
				// 에디터 자체가 이미지 파일일 경우 (이미지 뷰어 모드)
				if (file && this.isImage(file)) {
					this.addMSPaintMenuItem(menu, file);
				}
			})
		);

		// 설정 탭 추가
		this.addSettingTab(new MSPaintSettingTab(this.app, this));
	}

	addMSPaintMenuItem(menu: Menu, file: TFile) {
		menu.addItem((item: MenuItem) => {
			item
				.setTitle("Open in MS Paint")
				.setIcon("image-file")
				.setSection("action") // 메뉴 상단 '작업' 섹션에 배치 시도
				.onClick(async () => {
					await this.openWithEditor(file);
				});
		});
		console.log(`Added MS Paint menu for: ${file.path}`);
	}

	isImage(file: TFile): boolean {
		const extensions = ['png', 'jpg', 'jpeg', 'gif', 'bmp', 'webp', 'svg'];
		const isImg = extensions.includes(file.extension.toLowerCase());
		return isImg;
	}

	async openWithEditor(file: TFile) {
		const adapter = this.app.vault.adapter;
		if (adapter instanceof FileSystemAdapter) {
			const fullPath = path.join(adapter.getBasePath(), file.path);
			const command = `"${this.settings.editorPath}" "${fullPath}"`;
			
			console.log(`Executing: ${command}`);
			
			exec(command, (error) => {
				if (error) {
					new Notice(`Failed to open editor: ${error.message}`);
					console.error(error);
				}
			});
		}
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}

class MSPaintSettingTab extends PluginSettingTab {
	plugin: MSPaintPlugin;

	constructor(app: App, plugin: MSPaintPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();
		containerEl.createEl('h2', { text: 'MS Paint Plugin Settings' });

		new Setting(containerEl)
			.setName('Editor Path')
			.setDesc('Path to the executable (e.g., mspaint, pinta, or full path).')
			.addText(text => text
				.setPlaceholder('mspaint')
				.setValue(this.plugin.settings.editorPath)
				.onChange(async (value) => {
					this.plugin.settings.editorPath = value;
					await this.plugin.saveSettings();
				}));
	}
}
