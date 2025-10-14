/**
 * GeefMee Global Topbar Component Loader
 *
 * Usage in your feature HTML:
 *
 * <div id="topbar-container"></div>
 * <script src="../../shared/components/topbar.js"></script>
 * <script>
 *   loadTopbar('producten'); // Pass the active page identifier
 * </script>
 *
 * Valid page identifiers:
 * - 'dashboard'
 * - 'producten'
 * - 'communicatie'
 * - 'betalingen'
 * - 'ouders'
 * - 'leerlingen'
 * - 'sponsors'
 * - 'financieel'
 */

function loadTopbar(activePage) {
  const topbarHTML = `
    <div class="topbar">
      <div class="topbar-left">
        <div class="logo">GeefMee</div>
        <nav class="main-nav">
          <a href="../Dashboard/dashboard.html" data-page="dashboard">Dashboard</a>
          <a href="../Producten/producten-dashboard.html" data-page="producten">Producten</a>
          <a href="../Communicatie-Overzicht/communicatie-overzicht.html" data-page="communicatie">Communicatie</a>
          <a href="../Betalingen Beheren/betalingen-beheren/betalingen-dashboard-modular.html" data-page="betalingen">Betalingen</a>
          <a href="../Ouders/Current/ouders-modular.html" data-page="ouders">Ouders</a>
          <a href="#" data-page="leerlingen">Leerlingen</a>
          <a href="../Sponsors/prototypes/sponsor-overzicht.html" data-page="sponsors">Sponsors</a>
          <a href="#" data-page="financieel">Financiële koppeling</a>
        </nav>
      </div>
    </div>
  `;

  // Insert topbar HTML
  const container = document.getElementById('topbar-container');
  if (container) {
    container.innerHTML = topbarHTML;

    // Set active page
    if (activePage) {
      const activeLink = container.querySelector(`[data-page="${activePage}"]`);
      if (activeLink) {
        activeLink.classList.add('active');
      }
    }
  } else {
    console.error('Topbar container element not found. Make sure you have <div id="topbar-container"></div> in your HTML.');
  }
}

/**
 * Alternative: Load topbar from external HTML file
 * (Requires server or file:// protocol with appropriate CORS settings)
 */
async function loadTopbarFromFile(activePage) {
  try {
    const response = await fetch('../../shared/components/topbar.html');
    const topbarHTML = await response.text();

    const container = document.getElementById('topbar-container');
    if (container) {
      container.innerHTML = topbarHTML;

      // Set active page
      if (activePage) {
        const activeLink = container.querySelector(`[data-page="${activePage}"]`);
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }
    }
  } catch (error) {
    console.error('Failed to load topbar:', error);
    // Fallback to inline version
    loadTopbar(activePage);
  }
}
