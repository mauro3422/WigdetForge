import WidgetRegistry from './core/WidgetRegistry.js';
import ThemeManager from './core/ThemeManager.js';
import SVGRenderer from './core/SVGRenderer.js';
import ClipboardManager from './core/ClipboardManager.js';
import UIManager from './core/UIManager.js';
import AudioManager from './core/AudioManager.js';
import MatrixRain from './effects/MatrixRain.js';
import { widgetManifest } from './widgets/manifest.js';

/**
 * WidgetForgeApp Orchestrator
 * Connects logic, themes, and UI.
 */
class WidgetForgeApp {
    constructor() {
        console.log('🏗️ Creating WidgetForgeApp instance...');
        this.themeManager = new ThemeManager();
        this.renderer = new SVGRenderer();
        this.clipboard = new ClipboardManager();
        this.audio = new AudioManager();
        this.matrix = new MatrixRain('matrix-canvas');
        this.registry = new WidgetRegistry();
        this.ui = new UIManager(this.registry, this.themeManager, this.clipboard, this.audio);
        console.log('✅ WidgetForgeApp instance created');
        
        this.init();
    }

    async init() {
        console.log('🚀 Initializing WidgetForge Dashboard...');

        try {
            console.log('🎨 Initializing ThemeManager...');
            this.themeManager.init();
            console.log('✅ ThemeManager initialized');
            
            console.log('🔊 Initializing AudioManager...');
            this.audio.init();
            console.log('✅ AudioManager initialized');
            
            console.log('💧 Initializing MatrixRain...');
            this.matrix.init();
            console.log('✅ MatrixRain initialized');
            
            console.log('⚙️ Setting up controls...');
            this.setupThemeSelector();
            this.setupMatrixToggle();
            console.log('✅ Controls set up');

            // Load all widgets from manifest
            console.log('📦 Starting widget loading...');
            console.log('📋 Manifest entries:', widgetManifest.length);
            await this.loadAllWidgets();
            console.log(`📊 Total widgets loaded: ${this.registry.getCount()}`);

            if (this.registry.getCount() === 0) {
                console.warn('⚠️ No widgets were loaded!');
            }

            console.log('🖥️ Initializing UIManager...');
            this.ui.init((globalData) => this.renderAll(globalData));
            console.log('✅ UIManager initialized');
            
            console.log('🎨 Generating widgets UI...');
            this.ui.generateWidgetsUI();
            console.log('✅ Widgets UI generated');

            // Initial Render
            console.log('🎬 Starting initial render...');
            this.renderAll();

            console.log('✨ WidgetForge Ready!');
        } catch (error) {
            console.error('❌ Error during initialization:', error);
            console.error('Stack trace:', error.stack);
        }
    }

    async loadAllWidgets() {
        console.log('📥 Calling registry.loadAllWidgets...');
        await this.registry.loadAllWidgets(widgetManifest);
        console.log('📤 Finished loading widgets');
    }

    setupThemeSelector() {
        const selector = document.getElementById('themeSelector');
        if (selector) {
            selector.addEventListener('change', (e) => {
                this.themeManager.setTheme(e.target.value);
                this.renderAll();
            });
        }
    }

    setupMatrixToggle() {
        const toggle = document.getElementById('matrixToggle');
        if (toggle) {
            toggle.checked = true;
            toggle.addEventListener('change', () => {
                this.matrix.toggle();
                if (this.audio) this.audio.play('click');
            });
        }
    }

    renderAll(dynamicData = {}) {
        this.globalData = { ...this.globalData, ...dynamicData };
        if (!this.globalData.username) this.globalData.username = 'Mauro';

        const theme = this.themeManager.getCurrentTheme();
        const widgets = this.registry.getAllWidgets();

        console.log(`🎨 Rendering ${widgets.length} widgets`);

        widgets.forEach(widget => {
            try {
                const config = widget.getConfig();
                const svg = widget.generate(theme, this.globalData);
                this.renderer.render(`render-${config.id}`, svg);
                this.renderer.storeXML(`${config.id}-code`, svg);
            } catch (error) {
                console.error(`❌ Error rendering widget ${widget.getId()}:`, error);
            }
        });
    }
}

// Start Application
console.log('⏳ Waiting for DOMContentLoaded...');
console.log('📍 Current URL:', window.location.href);
console.log('🔧 Protocol:', window.location.protocol);

// Advertencia si se está usando file://
if (window.location.protocol === 'file:') {
    console.warn('⚠️ ATENCIÓN: Estás abriendo el archivo directamente (file://).');
    console.warn('   Los módulos ES6 no funcionan correctamente con file://');
    console.warn('   Por favor usa un servidor local como Live Server en VS Code');
}

window.addEventListener('DOMContentLoaded', () => {
    console.log('📄 DOM Content Loaded');
    try {
        window.app = new WidgetForgeApp();
    } catch (error) {
        console.error('❌ Fatal error starting app:', error);
    }
});