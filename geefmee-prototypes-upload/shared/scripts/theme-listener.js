/**
 * Theme Listener for Features in App-Shell Iframe
 *
 * This script allows feature pages to receive theme changes from the app-shell
 * and apply them dynamically without needing their own theme switcher UI.
 *
 * Usage: Include this script in any feature that loads in the app-shell iframe
 */

(function() {
    'use strict';

    // Theme configuration - must match app-shell themes
    const THEMES = {
        'base': '',
        'friendly': '../shared/styles/themes/friendly/theme.css',
        'corporate': '../shared/styles/themes/corporate/theme.css'
    };

    // Create or get theme link element
    let themeLink = document.getElementById('theme-css');
    if (!themeLink) {
        themeLink = document.createElement('link');
        themeLink.id = 'theme-css';
        themeLink.rel = 'stylesheet';
        document.head.appendChild(themeLink);
    }

    // Apply theme to this feature page
    function applyTheme(theme, themePath) {
        console.log('[THEME-LISTENER] Applying theme:', theme);

        if (themePath) {
            themeLink.href = themePath;
        } else if (theme === 'base') {
            themeLink.href = '';
        } else if (THEMES[theme]) {
            themeLink.href = THEMES[theme];
        } else {
            console.warn('[THEME-LISTENER] Unknown theme:', theme);
        }

        // Save to localStorage for consistency
        localStorage.setItem('geefmee-theme', theme);
    }

    // Listen for theme change messages from parent (app-shell)
    window.addEventListener('message', (event) => {
        // Security: In production, check event.origin
        if (event.data && event.data.type === 'THEME_CHANGE') {
            const { theme, themePath } = event.data;
            applyTheme(theme, themePath);
        }
    });

    // On load, notify parent that iframe is ready and apply saved theme
    window.addEventListener('load', () => {
        // Notify parent that iframe is ready for theme sync
        if (window.parent !== window) {
            window.parent.postMessage({ type: 'IFRAME_READY' }, '*');
            console.log('[THEME-LISTENER] Iframe ready message sent');
        }

        // Apply saved theme immediately (fallback if parent doesn't respond)
        const savedTheme = localStorage.getItem('geefmee-theme') || 'base';
        applyTheme(savedTheme);
    });

    console.log('[THEME-LISTENER] Theme listener initialized');
})();
