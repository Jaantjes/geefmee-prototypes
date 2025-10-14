/**
 * Producten Dashboard - Panel Management & Theme Switching
 *
 * Handles:
 * - Opening/closing inline panels for Nieuw Product and Activeren
 * - PostMessage communication between panels
 * - Escape key and overlay click handlers
 * - Theme switching functionality
 */

/* ========================================
   PANEL MANAGEMENT FUNCTIONS
   ======================================== */

// Panel 1: Nieuw Product Aanmaken
function openNieuwProductPanel() {
    console.log('[PRODUCTEN] Navigating to Nieuw Product wizard via App Shell');

    // Send message to parent (app-shell) to navigate to wizard
    if (window.parent && window.parent !== window) {
        window.parent.postMessage({
            type: 'NAVIGATE_TO_FEATURE',
            feature: 'nieuwproduct'
        }, '*');
    } else {
        // Fallback: direct navigation if not in iframe
        window.location.href = 'nieuw-product-wizard.html';
    }
}

function closeNieuwProductPanel() {
    console.log('[PRODUCTEN] Closing Nieuw Product panel');
    const panel = document.getElementById('panel-nieuw-product');
    const overlay = document.getElementById('panel-nieuw-product-overlay');

    overlay.classList.remove('active');
    panel.classList.remove('active');
    document.body.classList.remove('panel-open');
}

// Panel 2: Product Activeren
function openActiverenPanel() {
    console.log('[PRODUCTEN] Opening Activeren panel');
    const panel = document.getElementById('panel-activeren');
    const overlay = document.getElementById('panel-activeren-overlay');
    const iframe = document.getElementById('iframe-activeren');

    // Load the CLEAN-START-INTERACTIVE.html
    if (!iframe.src) {
        iframe.src = '../../Nieuw-Product-Complete/CLEAN-START-INTERACTIVE.html';
    }

    // First close the nieuw product panel
    closeNieuwProductPanel();

    // Then show activeren panel
    setTimeout(() => {
        overlay.classList.add('active');
        panel.classList.add('active');
        document.body.classList.add('panel-open');
    }, 300);
}

function closeActiverenPanel() {
    console.log('[PRODUCTEN] Closing Activeren panel');
    const panel = document.getElementById('panel-activeren');
    const overlay = document.getElementById('panel-activeren-overlay');

    overlay.classList.remove('active');
    panel.classList.remove('active');
    document.body.classList.remove('panel-open');
}

/* ========================================
   POST MESSAGE COMMUNICATION
   ======================================== */

// Listen for messages from Panel 1 (Nieuw Product) and Panel 2 (Activeren)
window.addEventListener('message', function(event) {
    console.log('[PRODUCTEN] Received message:', event.data);

    // Message from bijdrage-requirements-modular.html (Panel 1)
    if (event.data.type === 'NAVIGATE_TO_NEXT_SECTION') {
        console.log('[PRODUCTEN] Product saved, opening Activeren panel');
        // Store form data if needed
        window.savedProductData = event.data.formData;
        // Open Panel 2 (Activeren)
        openActiverenPanel();
    }

    // Message from CLEAN-START-INTERACTIVE.html (Panel 2)
    if (event.data.type === 'PRODUCT_ACTIVATED') {
        console.log('[PRODUCTEN] Product activated, closing all panels');
        closeActiverenPanel();
        // Optionally refresh the main table
        // window.location.reload();
    }
});

/* ========================================
   EVENT HANDLERS
   ======================================== */

// Initialize event handlers when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Close panels when clicking overlay
    const nieuwProductOverlay = document.getElementById('panel-nieuw-product-overlay');
    const activerenOverlay = document.getElementById('panel-activeren-overlay');

    if (nieuwProductOverlay) {
        nieuwProductOverlay.addEventListener('click', closeNieuwProductPanel);
    }

    if (activerenOverlay) {
        activerenOverlay.addEventListener('click', closeActiverenPanel);
    }

    // Close panels with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activerenPanel = document.getElementById('panel-activeren');
            const nieuwProductPanel = document.getElementById('panel-nieuw-product');

            if (activerenPanel && activerenPanel.classList.contains('active')) {
                closeActiverenPanel();
            } else if (nieuwProductPanel && nieuwProductPanel.classList.contains('active')) {
                closeNieuwProductPanel();
            }
        }
    });
});

/* ========================================
   MODULAR THEME SWITCHER
   ======================================== */

class ModularThemeSwitcher {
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
            'corporate': {
                name: 'Corporate',
                path: '../../shared/styles/themes/corporate/theme.css',
                description: 'Professional & trustworthy'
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
        this.themeLink = document.getElementById('theme-css');
        if (!this.themeLink) {
            this.themeLink = document.createElement('link');
            this.themeLink.id = 'theme-css';
            this.themeLink.rel = 'stylesheet';
            document.head.appendChild(this.themeLink);
        }
    }

    createSwitcherUI() {
        // Theme switcher already exists in HTML, just add event listener
        const select = document.getElementById('theme-select');
        if (select) {
            select.addEventListener('change', (e) => this.switchTheme(e.target.value));
        }
    }

    switchTheme(themeKey) {
        this.currentTheme = themeKey;
        const theme = this.themes[themeKey];

        if (theme.path) {
            this.themeLink.href = theme.path;
        } else {
            this.themeLink.href = '';
        }

        localStorage.setItem('geefmee-modular-theme', themeKey);
        console.log(`🎨 Modular theme: ${theme.name}`);
    }

    loadSavedTheme() {
        const savedTheme = localStorage.getItem('geefmee-modular-theme');
        if (savedTheme && this.themes[savedTheme]) {
            this.switchTheme(savedTheme);

            setTimeout(() => {
                const select = document.getElementById('theme-select');
                if (select) select.value = savedTheme;
            }, 100);
        }
    }
}

// Initialize theme switcher when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.themeSwitcher = new ModularThemeSwitcher();
});
