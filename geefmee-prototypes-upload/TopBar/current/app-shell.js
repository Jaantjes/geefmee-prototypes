/**
 * GeefMee App Shell - Dynamic Content Loader
 *
 * This script handles:
 * - Navigation between features
 * - Dynamic content loading
 * - Active state management
 * - URL routing (hash-based)
 */

// Feature configuration
const FEATURES = {
  dashboard: {
    name: 'Dashboard',
    path: '../../Dashboard/dashboard.html',
    iframe: true
  },
  producten: {
    name: 'Producten',
    path: '../../Producten/current/producten-dashboard.html',
    iframe: true
  },
  nieuwproduct: {
    name: 'Nieuw Product',
    path: '../../Producten/current/nieuw-product-wizard.html',
    iframe: true
  },
  communicatie: {
    name: 'Communicatie',
    path: '../../Communicatie-Overzicht/communicatie-overzicht.html',
    iframe: true
  },
  betalingen: {
    name: 'Betalingen',
    path: '../../Betalingen Beheren/betalingen-beheren/betalingen-dashboard-modular.html',
    iframe: true
  },
  ouders: {
    name: 'Ouders',
    path: '../../Ouders/Current/ouders-modular.html',
    iframe: true
  },
  leerlingen: {
    name: 'Leerlingen',
    path: '../../Instroom - Uitstroom/instroom-uitstroom-modular.html',
    iframe: true
  },
  sponsors: {
    name: 'Sponsors',
    path: '../../Sponsors/prototypes/sponsor-overzicht.html',
    iframe: true
  },
  financieel: {
    name: 'Financiële koppeling',
    path: '../../Financiele-Koppeling/financiele-export-overzicht.html',
    iframe: true
  }
};

// App Shell State
const AppShell = {
  currentFeature: null,
  contentArea: null,
  navLinks: null,

  init() {
    this.contentArea = document.getElementById('content-area');
    this.navLinks = document.querySelectorAll('.nav-link');

    // Setup navigation click handlers
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const feature = link.getAttribute('data-feature');
        this.loadFeature(feature);
      });
    });

    // Handle browser back/forward
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.slice(1); // Remove #
      if (hash && FEATURES[hash]) {
        this.loadFeature(hash, false); // false = don't update URL again
      }
    });

    // Listen for messages from features (e.g., navigatie requests)
    window.addEventListener('message', (event) => {
      console.log('[APP-SHELL] Received message:', event.data);

      if (event.data.type === 'NAVIGATE_TO_FEATURE') {
        const feature = event.data.feature;
        if (FEATURES[feature]) {
          this.loadFeature(feature);
        }
      }
    });

    // Load initial feature from URL hash or default
    const initialFeature = window.location.hash.slice(1) || 'producten';
    this.loadFeature(initialFeature);
  },

  loadFeature(featureName, updateURL = true) {
    const feature = FEATURES[featureName];

    if (!feature) {
      this.showError(`Feature "${featureName}" niet gevonden`);
      return;
    }

    // Update active state
    this.setActiveNav(featureName);

    // Update URL
    if (updateURL) {
      window.location.hash = featureName;
    }

    // Update page title
    document.title = `${feature.name} - GeefMee`;

    // Load content
    if (feature.placeholder) {
      this.showPlaceholder(feature.name);
    } else if (feature.iframe) {
      this.loadIframe(feature.path);
    } else {
      this.showError('Ongeldige feature configuratie');
    }

    this.currentFeature = featureName;
  },

  loadIframe(path) {
    this.showLoading();

    // Create iframe
    const iframe = document.createElement('iframe');
    iframe.id = 'content-frame';
    iframe.src = path;
    iframe.style.opacity = '0';
    iframe.style.transition = 'opacity 0.3s ease';

    // Handle load
    iframe.addEventListener('load', () => {
      setTimeout(() => {
        iframe.style.opacity = '1';
      }, 100);
    });

    // Handle errors
    iframe.addEventListener('error', () => {
      this.showError('Fout bij laden van feature');
    });

    // Replace content
    setTimeout(() => {
      this.contentArea.innerHTML = '';
      this.contentArea.appendChild(iframe);
    }, 200);
  },

  showLoading() {
    this.contentArea.innerHTML = `
      <div class="loading-state">
        <div class="spinner"></div>
        <p>Laden...</p>
      </div>
    `;
  },

  showPlaceholder(featureName) {
    this.contentArea.innerHTML = `
      <div class="empty-state">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h2>${featureName}</h2>
        <p>Deze feature wordt binnenkort beschikbaar</p>
      </div>
    `;
  },

  showError(message) {
    this.contentArea.innerHTML = `
      <div class="error-state">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 64px; height: 64px; color: #dc2626;">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <h2>Oeps!</h2>
        <p>${message}</p>
      </div>
    `;
  },

  setActiveNav(featureName) {
    // Remove active from all
    this.navLinks.forEach(link => link.classList.remove('active'));

    // Add active to current
    const activeLink = document.querySelector(`[data-feature="${featureName}"]`);
    if (activeLink) {
      activeLink.classList.add('active');
    }
  }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => AppShell.init());
} else {
  AppShell.init();
}

// Export for debugging
window.AppShell = AppShell;
window.FEATURES = FEATURES;
