/**
 * UIManager handles the Dashboard layout, navigation, and searching.
 * It strictly separates the application orchestrator from the DOM complexity.
 */
export default class UIManager {
    constructor(registry, themeManager, clipboardManager, audioManager) {
        this.registry = registry;
        this.themeManager = themeManager;
        this.clipboard = clipboardManager;
        this.audio = audioManager;

        this.containers = {
            headers: document.getElementById('headers-grid'),
            stats: document.getElementById('stats-grid'),
            skills: document.getElementById('skills-grid'),
            art: document.getElementById('art-grid'),
            identity: document.getElementById('identity-grid'),
            storage: document.getElementById('storage-container')
        };

        this.totalCountLabel = document.getElementById('totalWidgets');

        // Define global copy function to be accessible from HTML
        window.copyCode = (id) => {
            this.clipboard.copy(id);
            if (this.audio) this.audio.play('click');
        };

        window.downloadWidget = (containerId, filename) => {
            if (window.app && window.app.renderer) {
                window.app.renderer.downloadPNG(containerId, filename);
                if (this.audio) this.audio.play('click');
            }
        };
    }

    init(reRenderCallback) {
        this.reRenderCallback = reRenderCallback;
        this.setupSearch();
        this.setupUserData();
        this.setupCategoryNavigation();
    }

    setupUserData() {
        const userInput = document.getElementById('globalUsername');
        if (userInput) {
            userInput.addEventListener('input', (e) => {
                const username = e.target.value.trim() || 'Guest';
                if (this.reRenderCallback) {
                    this.reRenderCallback({ username });
                }
            });
        }
    }

    setupSearch() {
        const searchInput = document.getElementById('widgetSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filterWidgets(e.target.value.toLowerCase());
            });
        }
    }

    setupCategoryNavigation() {
        document.querySelectorAll('aside a').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const id = anchor.getAttribute('href').substring(1);
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    generateWidgetsUI() {
        const widgets = this.registry.getAllWidgets();
        if (this.totalCountLabel) {
            this.totalCountLabel.textContent = widgets.length;
        }

        widgets.forEach((widget, index) => {
            const config = widget.getConfig();
            const container = this.containers[config.category] || this.containers.art;

            if (!container) return;

            const widgetId = `card-${config.id}`;
            if (document.getElementById(widgetId)) return;

            const section = document.createElement('section');
            section.id = widgetId;
            section.className = `card-bg border rounded-xl p-6 relative overflow-hidden group hover:border-accent transition-all duration-500 energy-card ${config.gridSpan || ''}`;

            section.addEventListener('mousemove', (e) => this._updateEnergyGlow(e, section));
            section.addEventListener('mouseenter', () => {
                section.classList.add('energy-boost');
                if (this.audio) this.audio.play('hover');
            });
            section.addEventListener('mouseleave', () => section.classList.remove('energy-boost'));

            if (config.tags && config.tags.includes('NEW')) {
                const badge = document.createElement('div');
                badge.className = 'absolute top-0 right-0 bg-accent text-black text-xs font-bold px-2 py-1 rounded-bl';
                badge.textContent = 'NEW';
                section.appendChild(badge);
            }

            const widgetNumber = (index + 1).toString().padStart(2, '0');
            
            // Use widget methods to get name safely
            const displayName = widget.getDisplayName() || widget.getName() || config.name || 'Untitled Widget';
            console.log(`Rendering widget ${widgetId} with name:`, displayName, 'config:', config);

            section.innerHTML += `
        <div class="flex justify-between items-center mb-4">
            <h2 class="text-lg font-bold flex items-center gap-2">
                <span class="text-accent opacity-50 font-mono text-sm">${widgetNumber}.</span> 
                ${displayName}
            </h2>
            <button onclick="copyCode('${config.id}-code')" 
                class="text-xs bg-gray-800 hover:bg-accent hover:text-black text-white py-1 px-3 rounded transition">
                Copiar XML
            </button>
            <button onclick="downloadWidget('render-${config.id}', '${config.id}')" 
                class="text-xs bg-gray-800 hover:bg-accent hover:text-black text-white py-1 px-3 rounded transition ml-2">
                Download PNG
            </button>
        </div>
        <div id="render-${config.id}" class="flex justify-center border border-dashed border-gray-700 p-6 rounded bg-black/40 svg-container"></div>
      `;

            container.appendChild(section);

            const textarea = document.createElement('textarea');
            textarea.id = `${config.id}-code`;
            textarea.className = 'hidden';
            if (this.containers.storage) {
                this.containers.storage.appendChild(textarea);
            }
        });
    }

    filterWidgets(query) {
        const widgets = this.registry.getAllWidgets();
        widgets.forEach(widget => {
            const config = widget.getConfig();
            const card = document.getElementById(`card-${config.id}`);
            if (!card) return;

            const searchableText = `${config.name} ${config.displayName} ${config.tags.join(' ')} ${config.category}`.toLowerCase();
            if (searchableText.includes(query)) {
                card.style.display = 'block';
                card.classList.add('fade-in');
            } else {
                card.style.display = 'none';
            }
        });

        Object.keys(this.containers).forEach(cat => {
            if (cat === 'storage') return;
            const section = document.getElementById(cat);
            if (!section) return;

            const visibleCards = Array.from(this.containers[cat].children).filter(c => c.style.display !== 'none');
            section.style.display = visibleCards.length > 0 ? 'block' : 'none';
        });
    }

    _updateEnergyGlow(e, card) {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${x}%`);
        card.style.setProperty('--mouse-y', `${y}%`);
    }
}