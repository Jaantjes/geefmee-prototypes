/**
 * Communicatie Overzicht - Interactive Functionality
 * Handles timeline rendering, grouping display, and preview modal
 */

// Dummy data from requirements document
const COMMUNICATIE_DATA = {
  "communicatie_overzicht": [
    {
      "datum": "2025-09-01",
      "status": "gepland",
      "groepen": [
        {
          "ouder_count": 45,
          "berichten": [
            {
              "product_naam": "Algemene ouder bijdrage",
              "product_type": "Bijdrage",
              "bericht_tekst": "Graag voor 15 september betalen via automatische incasso.",
              "tag": "notificatie"
            },
            {
              "product_naam": "Borg schoolreis",
              "product_type": "Borg",
              "bericht_tekst": "Borg wordt automatisch teruggestort na de reis.",
              "tag": "webbericht"
            }
          ],
          "preview_tekst": "Beste ouder,\n\nProduct (Algemene ouder bijdrage)\nGraag voor 15 september betalen via automatische incasso.\n\nProduct (Borg schoolreis)\nBorg wordt automatisch teruggestort na de reis."
        },
        {
          "ouder_count": 20,
          "berichten": [
            {
              "product_naam": "Keuze-artikel werkweek",
              "product_type": "Keuze-artikel",
              "bericht_tekst": "Kies voor 10 september welke werkweek-optie je kind wil volgen.",
              "tag": "notificatie"
            }
          ],
          "preview_tekst": "Beste ouder,\n\nProduct (Keuze-artikel werkweek)\nKies voor 10 september welke werkweek-optie je kind wil volgen."
        }
      ]
    },
    {
      "datum": "2025-09-05",
      "status": "gepland",
      "groepen": [
        {
          "ouder_count": 65,
          "berichten": [
            {
              "product_naam": "Algemene ouder bijdrage",
              "product_type": "Bijdrage",
              "bericht_tekst": "Herinnering: betaling is binnenkort verwacht.",
              "tag": "notificatie"
            },
            {
              "product_naam": "Keuze-artikel werkweek",
              "product_type": "Keuze-artikel",
              "bericht_tekst": "Laatste kans om je keuze door te geven!",
              "tag": "notificatie"
            }
          ],
          "preview_tekst": "Beste ouder,\n\nProduct (Algemene ouder bijdrage)\nHerinnering: betaling is binnenkort verwacht.\n\nProduct (Keuze-artikel werkweek)\nLaatste kans om je keuze door te geven!"
        }
      ]
    },
    {
      "datum": "2025-08-25",
      "status": "verzonden",
      "groepen": [
        {
          "ouder_count": 50,
          "berichten": [
            {
              "product_naam": "Welkomstpakket",
              "product_type": "Bijdrage",
              "bericht_tekst": "Welkom bij het nieuwe schooljaar!",
              "tag": "webbericht"
            }
          ],
          "preview_tekst": "Beste ouder,\n\nProduct (Welkomstpakket)\nWelkom bij het nieuwe schooljaar!"
        }
      ]
    }
  ]
};

/**
 * Main Application Class
 */
class CommunicatieOverzicht {
  constructor() {
    this.data = COMMUNICATIE_DATA.communicatie_overzicht;
    this.timelineContainer = document.getElementById('timeline-container');
    this.emptyState = document.getElementById('empty-state');
    this.loadingState = document.getElementById('loading-state');
    this.modalOverlay = document.getElementById('preview-modal-overlay');
    this.modalCloseBtn = document.getElementById('modal-close-btn');

    this.init();
  }

  init() {
    // Direct rendering for instant loading
    this.renderTimeline();
    this.setupEventListeners();
  }

  showLoading() {
    this.loadingState.style.display = 'flex';
    this.timelineContainer.style.display = 'none';
    this.emptyState.style.display = 'none';
  }

  hideLoading() {
    this.loadingState.style.display = 'none';
  }

  renderTimeline() {
    // Check for empty data
    if (!this.data || this.data.length === 0) {
      this.showEmptyState();
      return;
    }

    // Sort data chronologically (newest first, then oldest)
    const sortedData = this.sortDataChronologically(this.data);

    // Render each timeline item
    this.timelineContainer.innerHTML = '';
    sortedData.forEach((item, index) => {
      const timelineItem = this.createTimelineItem(item, index);
      this.timelineContainer.appendChild(timelineItem);
    });

    this.timelineContainer.style.display = 'block';
  }

  sortDataChronologically(data) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return [...data].sort((a, b) => {
      const dateA = new Date(a.datum);
      const dateB = new Date(b.datum);

      // Future dates: ascending (closest first)
      // Past dates: descending (most recent first)
      if (dateA >= today && dateB >= today) {
        return dateA - dateB;
      } else if (dateA < today && dateB < today) {
        return dateB - dateA;
      } else {
        // Future before past
        return dateB - dateA;
      }
    });
  }

  createTimelineItem(item, index) {
    const container = document.createElement('div');
    container.className = 'timeline-item';
    container.setAttribute('data-index', index);

    // Datum header
    const header = this.createDatumHeader(item.datum, item.status);
    container.appendChild(header);

    // Groepen container
    const groepenContainer = document.createElement('div');
    groepenContainer.className = 'groepen-container';

    item.groepen.forEach((groep, groepIndex) => {
      const groepCard = this.createGroepCard(groep, item, groepIndex);
      groepenContainer.appendChild(groepCard);
    });

    container.appendChild(groepenContainer);

    return container;
  }

  createDatumHeader(datumStr, status) {
    const header = document.createElement('div');
    header.className = 'datum-header';

    const badge = document.createElement('div');
    badge.className = 'datum-badge';

    const icon = `
      <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.66667 1.66666V4.99999M13.3333 1.66666V4.99999M2.5 8.33332H17.5M4.16667 3.33332H15.8333C16.7538 3.33332 17.5 4.07952 17.5 4.99999V16.6667C17.5 17.5871 16.7538 18.3333 15.8333 18.3333H4.16667C3.24619 18.3333 2.5 17.5871 2.5 16.6667V4.99999C2.5 4.07952 3.24619 3.33332 4.16667 3.33332Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;

    badge.innerHTML = icon + this.formatDatum(datumStr);
    header.appendChild(badge);

    // Status badge
    const statusBadge = document.createElement('div');
    statusBadge.className = `datum-status ${status}`;
    statusBadge.textContent = status === 'gepland' ? 'Gepland' : 'Verzonden';
    header.appendChild(statusBadge);

    // Relative time
    const relativeTime = document.createElement('div');
    relativeTime.className = 'relative-time';
    relativeTime.textContent = this.getRelativeTime(datumStr);
    header.appendChild(relativeTime);

    return header;
  }

  createGroepCard(groep, parentItem, groepIndex) {
    const card = document.createElement('div');
    card.className = 'groep-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Preview bericht voor ${groep.ouder_count} ouders`);

    // Store data for preview
    card.dataset.preview = JSON.stringify({
      datum: parentItem.datum,
      status: parentItem.status,
      groep: groep
    });

    // Header
    const header = document.createElement('div');
    header.className = 'groep-header';

    const ouders = document.createElement('div');
    ouders.className = 'groep-ouders';
    ouders.innerHTML = `
      <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.3333 17.5V15.8333C13.3333 14.9493 12.9821 14.1014 12.357 13.4763C11.7319 12.8512 10.884 12.5 10 12.5H4.16667C3.28261 12.5 2.43476 12.8512 1.80964 13.4763C1.18453 14.1014 0.833336 14.9493 0.833336 15.8333V17.5M16.6667 17.5V15.8333C16.6662 15.0948 16.4371 14.3773 16.0113 13.7936C15.5854 13.2099 14.986 12.7913 14.3083 12.6M11.475 2.76667C12.1544 2.91442 12.7561 3.33424 13.1832 3.91973C13.6103 4.50522 13.8399 5.22458 13.8399 5.96417C13.8399 6.70376 13.6103 7.42312 13.1832 8.00861C12.7561 8.59409 12.1544 9.01391 11.475 9.16167M10 5.83333C10 7.67428 8.50762 9.16667 6.66667 9.16667C4.82572 9.16667 3.33334 7.67428 3.33334 5.83333C3.33334 3.99238 4.82572 2.5 6.66667 2.5C8.50762 2.5 10 3.99238 10 5.83333Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      ${groep.ouder_count} ouders
    `;
    header.appendChild(ouders);

    const arrow = document.createElement('div');
    arrow.className = 'groep-arrow';
    arrow.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
    header.appendChild(arrow);

    card.appendChild(header);

    // Berichten list
    const berichtenList = document.createElement('div');
    berichtenList.className = 'berichten-list';

    groep.berichten.forEach(bericht => {
      const chip = document.createElement('div');
      chip.className = 'bericht-chip';
      chip.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M14 3.33334H2C1.26362 3.33334 0.666672 3.93029 0.666672 4.66667V11.3333C0.666672 12.0697 1.26362 12.6667 2 12.6667H14C14.7364 12.6667 15.3333 12.0697 15.3333 11.3333V4.66667C15.3333 3.93029 14.7364 3.33334 14 3.33334Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M0.666672 4.66667L8 8.66667L15.3333 4.66667" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        ${bericht.product_naam}
        <span class="tag-indicator ${bericht.tag}">${bericht.tag}</span>
      `;
      berichtenList.appendChild(chip);
    });

    card.appendChild(berichtenList);

    return card;
  }

  setupEventListeners() {
    // Groep card clicks
    this.timelineContainer.addEventListener('click', (e) => {
      const card = e.target.closest('.groep-card');
      if (card) {
        this.openPreviewModal(card);
      }
    });

    // Keyboard navigation
    this.timelineContainer.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.groep-card');
        if (card) {
          e.preventDefault();
          this.openPreviewModal(card);
        }
      }
    });

    // Modal close
    this.modalCloseBtn.addEventListener('click', () => this.closePreviewModal());
    this.modalOverlay.addEventListener('click', (e) => {
      if (e.target === this.modalOverlay) {
        this.closePreviewModal();
      }
    });

    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modalOverlay.style.display === 'flex') {
        this.closePreviewModal();
      }
    });

    // Lazy loading (scroll-based for historical data)
    window.addEventListener('scroll', () => {
      if (this.isNearBottom()) {
        this.loadMoreHistoricalData();
      }
    });
  }

  openPreviewModal(card) {
    const data = JSON.parse(card.dataset.preview);

    // Metadata
    const metadata = document.getElementById('preview-metadata');
    metadata.innerHTML = `
      <div class="metadata-item">
        <div class="metadata-label">Datum</div>
        <div class="metadata-value">${this.formatDatum(data.datum)}</div>
      </div>
      <div class="metadata-item">
        <div class="metadata-label">Aantal ontvangers</div>
        <div class="metadata-value">${data.groep.ouder_count} ouders</div>
      </div>
      <div class="metadata-item">
        <div class="metadata-label">Status</div>
        <div class="metadata-value">${data.status === 'gepland' ? 'Gepland' : 'Verzonden'}</div>
      </div>
      <div class="metadata-item">
        <div class="metadata-label">Aantal berichten</div>
        <div class="metadata-value">${data.groep.berichten.length} product(en)</div>
      </div>
    `;

    // Preview content
    const content = document.getElementById('preview-content');
    content.innerHTML = '<div class="preview-greeting">Beste ouder,</div>';

    data.groep.berichten.forEach(bericht => {
      const block = document.createElement('div');
      block.className = 'preview-product-block';
      block.innerHTML = `
        <div class="preview-product-title">Product (${bericht.product_naam})</div>
        <div class="preview-product-text">${bericht.bericht_tekst}</div>
      `;
      content.appendChild(block);
    });

    // Show modal
    this.modalOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    // Focus close button for accessibility
    setTimeout(() => this.modalCloseBtn.focus(), 100);
  }

  closePreviewModal() {
    this.modalOverlay.style.display = 'none';
    document.body.style.overflow = '';
  }

  showEmptyState() {
    this.emptyState.style.display = 'block';
    this.timelineContainer.style.display = 'none';
  }

  formatDatum(datumStr) {
    const datum = new Date(datumStr);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return datum.toLocaleDateString('nl-NL', options);
  }

  getRelativeTime(datumStr) {
    const datum = new Date(datumStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    datum.setHours(0, 0, 0, 0);

    const diffTime = datum - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Vandaag';
    if (diffDays === 1) return 'Morgen';
    if (diffDays === -1) return 'Gisteren';
    if (diffDays > 1 && diffDays <= 7) return `Over ${diffDays} dagen`;
    if (diffDays > 7) return 'Toekomst';
    if (diffDays < -1 && diffDays >= -7) return `${Math.abs(diffDays)} dagen geleden`;
    return 'Verleden';
  }

  isNearBottom() {
    const scrollPosition = window.innerHeight + window.scrollY;
    const threshold = document.documentElement.scrollHeight - 500;
    return scrollPosition >= threshold;
  }

  loadMoreHistoricalData() {
    // Placeholder for lazy loading functionality
    // In production: fetch more data from API when scrolling near bottom
    console.log('Load more historical data...');
  }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new CommunicatieOverzicht();
});
