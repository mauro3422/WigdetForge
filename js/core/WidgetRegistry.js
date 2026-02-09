/**
 * WidgetRegistry - Factory Pattern + Auto-Discovery
 */
export default class WidgetRegistry {
    constructor() {
        this.widgets = new Map();
        this.categories = new Map();
    }

    register(widget) {
        const id = widget.getId();

        if (this.widgets.has(id)) {
            console.warn(`Widget with ID "${id}" is already registered. Overwriting.`);
        }

        this.widgets.set(id, widget);

        const category = widget.getCategory();
        if (!this.categories.has(category)) {
            this.categories.set(category, []);
        }
        this.categories.get(category).push(widget);

        console.log(`✅ Registered widget: ${id} (${widget.getName()})`);
    }

    getWidget(widgetId) {
        return this.widgets.get(widgetId) || null;
    }

    getAllWidgets() {
        return Array.from(this.widgets.values());
    }

    getWidgetsByCategory(category) {
        return this.categories.get(category) || [];
    }

    getCategories() {
        return Array.from(this.categories.keys());
    }

    getWidgetsByTag(tag) {
        return this.getAllWidgets().filter(widget => widget.hasTag(tag));
    }

    hasWidget(widgetId) {
        return this.widgets.has(widgetId);
    }

    getCount() {
        return this.widgets.size;
    }

    async loadWidget(widgetPath, configPath) {
        try {
            console.log(`📥 Loading widget: ${widgetPath}`);
            console.log(`   Config path: ${configPath}`);
            
            // Load config first
            console.log(`   Fetching config...`);
            const configResponse = await fetch(configPath);
            console.log(`   Config response status: ${configResponse.status}`);
            
            if (!configResponse.ok) {
                throw new Error(`HTTP ${configResponse.status}: ${configResponse.statusText}`);
            }
            
            const config = await configResponse.json();
            console.log(`   ✅ Config loaded for ${config.id}`);
            
            // Then load widget module
            console.log(`   Importing module from ${widgetPath}...`);
            const module = await import(widgetPath);
            console.log(`   ✅ Module imported successfully`);
            
            if (!module.default) {
                throw new Error(`Module at ${widgetPath} has no default export`);
            }
            
            const WidgetClass = module.default;
            const widgetInstance = new WidgetClass(config);
            this.register(widgetInstance);
            console.log(`   ✅ Widget ${config.id} instantiated and registered`);
            return widgetInstance;
        } catch (error) {
            console.error(`❌ Failed to load widget from ${widgetPath}:`, error.message);
            console.error(`   Full error:`, error);
            throw error;
        }
    }

    async loadAllWidgets(widgetManifest) {
        console.log(`🔍 Starting to load ${widgetManifest.length} widgets from manifest...`);
        
        if (!widgetManifest || widgetManifest.length === 0) {
            console.warn('⚠️ Widget manifest is empty!');
            return;
        }
        
        let loadedCount = 0;
        let errorCount = 0;

        console.log('📋 First widget in manifest:', widgetManifest[0]);

        // Cargar widgets uno por uno para no bloquear si uno falla
        for (let i = 0; i < widgetManifest.length; i++) {
            const { path, configPath } = widgetManifest[i];
            console.log(`[${i + 1}/${widgetManifest.length}] 📥 Attempting to load: ${path}`);
            
            try {
                await this.loadWidget(path, configPath);
                loadedCount++;
            } catch (error) {
                console.warn(`⚠️ [${i + 1}/${widgetManifest.length}] Failed to load widget at ${path}:`, error.message);
                errorCount++;
                // Continuar con el siguiente widget
            }
        }

        console.log(`✅ Successfully loaded ${loadedCount}/${widgetManifest.length} widgets`);
        if (errorCount > 0) {
            console.warn(`⚠️ ${errorCount} widgets failed to load`);
        }
    }

    clear() {
        this.widgets.clear();
        this.categories.clear();
    }
}