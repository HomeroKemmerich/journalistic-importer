import { Plugin } from 'obsidian';
import { DEFAULT_SETTINGS } from './constants/settings';
import { AppController } from './controllers/ImportController';
import { JournalisticExport } from './models/JournalisticExportModel';
import { JournalisticImporterSettings } from './models/JournalisticImporterSettings';

export default class JournalisticImporter extends Plugin {
	settings: JournalisticImporterSettings;

	async onload() {
		await this.loadSettings();

		// Left ribbon icon
		this.addRibbonIcon('import', 'Import journalistic data', () => {
			// Closing the modal empties its form. Start each import with a fresh view and file.
			const controller = new AppController(this.app, new JournalisticExport());
			controller.start();
		});

	}

	onunload() {

	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}

