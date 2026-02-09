/**
 * Widget - Base class for all widgets
 * Implements base interface for widget system
 */
export default class Widget {
    constructor(config) {
        this.config = {
            id: 'unknown',
            name: 'Unknown Widget',
            category: 'art',
            width: 400,
            height: 200,
            tags: [],
            ...config
        };
        
        // Si displayName no está definido en config, usar name
        if (!this.config.displayName) {
            this.config.displayName = this.config.name;
        }
    }

    getId() {
        return this.config.id;
    }

    getName() {
        return this.config.name;
    }

    getDisplayName() {
        return this.config.displayName || this.config.name || 'Untitled Widget';
    }

    getCategory() {
        return this.config.category;
    }

    getConfig() {
        return this.config;
    }

    hasTag(tag) {
        return this.config.tags.includes(tag);
    }

    /**
     * Generate SVG content - must be implemented by subclasses
     * @param {Object} theme - Theme configuration
     * @param {Object} data - Dynamic data (username, etc.)
     * @returns {string} SVG markup
     */
    generate(theme, data = {}) {
        throw new Error('generate() method must be implemented by subclass');
    }
}