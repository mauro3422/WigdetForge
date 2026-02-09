/**
 * ThemeManager - Single Responsibility: Manage theme state and CSS variables
 * Implements Single Responsibility Principle
 */
export default class ThemeManager {
    constructor() {
        this.themes = {
            cyberpunk: {
                bg: '#0D1117',
                card: '#161B22',
                border: '#30363D',
                text: '#C9D1D9',
                accent: '#00F0FF',
                grad1: '#00F0FF',
                grad2: '#7000FF',
                grad3: '#FF003C',
                success: '#39FF14',
                danger: '#FF003C'
            },
            tokyonight: {
                bg: '#1a1b26',
                card: '#24283b',
                border: '#414868',
                text: '#a9b1d6',
                accent: '#7aa2f7',
                grad1: '#7aa2f7',
                grad2: '#bb9af7',
                grad3: '#f7768e',
                success: '#9ece6a',
                danger: '#f7768e'
            },
            dracula: {
                bg: '#282a36',
                card: '#44475a',
                border: '#6272a4',
                text: '#f8f8f2',
                accent: '#ff79c6',
                grad1: '#bd93f9',
                grad2: '#ff79c6',
                grad3: '#8be9fd',
                success: '#50fa7b',
                danger: '#ff5555'
            },
            forest: {
                bg: '#0f1710',
                card: '#16231a',
                border: '#2d4a36',
                text: '#d4e6d9',
                accent: '#4ade80',
                grad1: '#22c55e',
                grad2: '#10b981',
                grad3: '#059669',
                success: '#84cc16',
                danger: '#ef4444'
            },
            polar: {
                bg: '#0f172a',
                card: '#1e293b',
                border: '#334155',
                text: '#e2e8f0',
                accent: '#38bdf8',
                grad1: '#bae6fd',
                grad2: '#38bdf8',
                grad3: '#0284c7',
                success: '#7dd3fc',
                danger: '#f43f5e'
            },
            latte: {
                bg: '#eff1f5',
                card: '#e6e9ef',
                border: '#bcc0cc',
                text: '#4c4f69',
                accent: '#8839ef',
                grad1: '#ea76cb',
                grad2: '#8839ef',
                grad3: '#1e66f5',
                success: '#40a02b',
                danger: '#d20f39'
            }
        };

        this.currentThemeName = 'cyberpunk';
    }

    getTheme(themeName) {
        return this.themes[themeName] || this.themes.cyberpunk;
    }

    getCurrentTheme() {
        return this.getTheme(this.currentThemeName);
    }

    getCurrentThemeName() {
        return this.currentThemeName;
    }

    init() {
        // Inicializar el tema por defecto
        this.setTheme(this.currentThemeName);
        console.log(`✅ Theme initialized: ${this.currentThemeName}`);
    }

    setTheme(themeName) {
        if (!this.themes[themeName]) {
            console.warn(`Theme "${themeName}" not found, using cyberpunk`);
            themeName = 'cyberpunk';
        }

        this.currentThemeName = themeName;
        const theme = this.themes[themeName];

        const root = document.documentElement;
        root.style.setProperty('--bg-color', theme.bg);
        root.style.setProperty('--card-color', theme.card);
        root.style.setProperty('--border-color', theme.border);
        root.style.setProperty('--accent-color', theme.accent);
        root.style.setProperty('--text-color', theme.text);

        return theme;
    }

    getAvailableThemes() {
        return Object.keys(this.themes);
    }

    hasTheme(themeName) {
        return this.themes.hasOwnProperty(themeName);
    }
}