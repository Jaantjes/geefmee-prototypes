/**
 * GeefMee Theme Switcher System
 * Allows instant theme switching for prototype testing
 */

class ThemeSwitcher {
    constructor() {
        this.currentTheme = 'base';
        this.themeLink = null;
        this.themes = {
            'base': {
                name: 'Neutral (Base)',
                path: '',
                description: 'Clean, functional baseline'
            },
            'friendly': {
                name: 'Friendly',
                path: '../../shared/styles/themes/friendly/theme.css',
                description: 'Warm & approachable'
            },
            'custom': {
                name: 'Custom',
                path: '../../shared/styles/themes/custom/theme.css',
                description: 'Experimental - aanpasbaar per keer'
            }
        };

        this.init();
    }

    init() {
        this.createThemeLink();
        this.createSwitcherUI();
        this.loadSavedTheme();
    }

    createThemeLink() {
        // Create or find theme link element
        this.themeLink = document.getElementById('theme-css');
        if (!this.themeLink) {
            this.themeLink = document.createElement('link');
            this.themeLink.id = 'theme-css';
            this.themeLink.rel = 'stylesheet';
            document.head.appendChild(this.themeLink);
        }
    }

    createSwitcherUI() {
        // Create floating theme switcher
        const switcher = document.createElement('div');
        switcher.className = 'theme-switcher-widget';
        switcher.innerHTML = `
            <div class="theme-switcher-header">
                <span class="theme-switcher-title">🎨 Themes</span>
                <button class="theme-switcher-toggle" onclick="themeSwitcher.toggleSwitcher()">▼</button>
            </div>
            <div class="theme-switcher-content" id="theme-switcher-content">
                <div class="theme-options">
                    ${this.generateThemeOptions()}
                </div>
                <div class="theme-info">
                    <small id="theme-description">Click theme to preview</small>
                </div>
            </div>
        `;

        // Add styles
        this.addSwitcherStyles();

        // Add to page
        document.body.appendChild(switcher);
    }

    generateThemeOptions() {
        return Object.entries(this.themes).map(([key, theme]) => `
            <label class="theme-option">
                <input type="radio" name="theme" value="${key}" onchange="themeSwitcher.switchTheme('${key}')">
                <span class="theme-name">${theme.name}</span>
            </label>
        `).join('');
    }

    addSwitcherStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .theme-switcher-widget {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10000;
                background: white;
                border: 1px solid #d1d5db;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                font-family: Inter, system-ui, sans-serif;
                font-size: 14px;
                min-width: 200px;
            }

            .theme-switcher-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 12px 16px;
                background: #f8fafc;
                border-bottom: 1px solid #e2e8f0;
                border-radius: 8px 8px 0 0;
                cursor: pointer;
            }

            .theme-switcher-title {
                font-weight: 600;
                color: #374151;
            }

            .theme-switcher-toggle {
                background: none;
                border: none;
                font-size: 12px;
                color: #6b7280;
                cursor: pointer;
                transition: transform 0.2s;
            }

            .theme-switcher-toggle.expanded {
                transform: rotate(180deg);
            }

            .theme-switcher-content {
                padding: 12px;
                display: block;
                transition: all 0.3s ease;
                max-height: 300px;
                overflow: hidden;
            }

            .theme-switcher-content.collapsed {
                max-height: 0;
                padding: 0 12px;
                opacity: 0;
            }

            .theme-options {
                display: flex;
                flex-direction: column;
                gap: 8px;
                margin-bottom: 12px;
            }

            .theme-option {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 8px 12px;
                border: 1px solid #e5e7eb;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.2s;
                background: white;
            }

            .theme-option:hover {
                background: #f3f4f6;
                border-color: #d1d5db;
            }

            .theme-option input[type="radio"] {
                margin: 0;
                width: auto;
            }

            .theme-option input[type="radio"]:checked + .theme-name {
                font-weight: 600;
                color: #0066cc;
            }

            .theme-name {
                font-size: 14px;
                color: #374151;
            }

            .theme-info {
                padding: 8px 12px;
                background: #f8fafc;
                border-radius: 4px;
                border: 1px solid #e2e8f0;
            }

            .theme-info small {
                color: #6b7280;
                font-size: 12px;
            }

            /* Mobile responsive */
            @media (max-width: 768px) {
                .theme-switcher-widget {
                    top: 10px;
                    right: 10px;
                    left: 10px;
                    min-width: auto;
                }
            }
        `;
        document.head.appendChild(styles);
    }

    switchTheme(themeKey) {
        this.currentTheme = themeKey;
        const theme = this.themes[themeKey];

        if (theme.path) {
            this.themeLink.href = theme.path;
        } else {
            this.themeLink.href = '';
        }

        // Update description
        const description = document.getElementById('theme-description');
        if (description) {
            description.textContent = theme.description;
        }

        // Save to localStorage
        localStorage.setItem('geefmee-theme', themeKey);

        // Dispatch event for other components
        document.dispatchEvent(new CustomEvent('themeChanged', {
            detail: { theme: themeKey, themeName: theme.name }
        }));

        console.log(`🎨 Theme switched to: ${theme.name}`);
    }

    toggleSwitcher() {
        const content = document.getElementById('theme-switcher-content');
        const toggle = document.querySelector('.theme-switcher-toggle');

        if (content && toggle) {
            content.classList.toggle('collapsed');
            toggle.classList.toggle('expanded');
        }
    }

    loadSavedTheme() {
        const savedTheme = localStorage.getItem('geefmee-theme');
        if (savedTheme && this.themes[savedTheme]) {
            this.switchTheme(savedTheme);

            // Set radio button
            setTimeout(() => {
                const radio = document.querySelector(`input[name="theme"][value="${savedTheme}"]`);
                if (radio) radio.checked = true;
            }, 100);
        }
    }

    // Public API methods
    getCurrentTheme() {
        return this.currentTheme;
    }

    getThemeList() {
        return Object.keys(this.themes);
    }

    addCustomTheme(key, themeConfig) {
        this.themes[key] = themeConfig;
        // Refresh UI if needed
    }
}

// Auto-initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (typeof window !== 'undefined') {
        window.themeSwitcher = new ThemeSwitcher();
    }
});

// Expose for manual initialization
window.ThemeSwitcher = ThemeSwitcher;