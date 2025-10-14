// Dashboard Acties & Communicatie JavaScript
// Handles badge counts, navigation, and communicatie filtering

// ========================================
// MOCK DATA - Badge Counts (Prototype)
// ========================================
// In production, these would be calculated from actual data sources

const badgeCounts = {
  instroom: 5,
  uitstroom: 2,
  terugbetalingen: 3
};

// ========================================
// MOCK DATA - Communicatie
// ========================================

const communicatieData = [
  {
    id: 'COMM-001',
    datum: '2025-10-14',
    type: 'Betalingsherinnering',
    ontvangers: 45,
    status: 'gepland',
    bijdrage: 'Werkweek Rome'
  },
  {
    id: 'COMM-002',
    datum: '2025-10-16',
    type: 'Nieuwe bijdrage actief',
    ontvangers: 120,
    status: 'gepland',
    bijdrage: 'Laptop 2024'
  },
  {
    id: 'COMM-003',
    datum: '2025-10-18',
    type: 'Deadline reminder',
    ontvangers: 23,
    status: 'gepland',
    bijdrage: 'Schoolreis Parijs'
  },
  {
    id: 'COMM-004',
    datum: '2025-10-20',
    type: 'Weekoverzicht',
    ontvangers: 250,
    status: 'gepland',
    bijdrage: null
  },
  {
    id: 'COMM-005',
    datum: '2025-10-21',
    type: 'Nieuwe leerlingen welkom',
    ontvangers: 15,
    status: 'gepland',
    bijdrage: null
  },
  {
    id: 'COMM-006',
    datum: '2025-10-25',
    type: 'Betaling ontvangen bevestiging',
    ontvangers: 67,
    status: 'gepland',
    bijdrage: 'Algemene Bijdrage'
  },
  {
    id: 'COMM-007',
    datum: '2025-10-28',
    type: 'Herinnering laatste termijn',
    ontvangers: 34,
    status: 'gepland',
    bijdrage: 'Werkweek Rome'
  },
  {
    id: 'COMM-008',
    datum: '2025-11-01',
    type: 'Maandoverzicht',
    ontvangers: 250,
    status: 'gepland',
    bijdrage: null
  },
  {
    id: 'COMM-009',
    datum: '2025-10-10',
    type: 'Betalingsherinnering',
    ontvangers: 12,
    status: 'verzonden',
    bijdrage: 'Laptop 2024'
  },
  {
    id: 'COMM-010',
    datum: '2025-10-08',
    type: 'Nieuwe bijdrage actief',
    ontvangers: 150,
    status: 'verzonden',
    bijdrage: 'Studiemiddelen 2024'
  }
];

// ========================================
// BADGE RENDERING & STATS BAR
// ========================================

function updateBadges() {
  // Instroom badge
  const instroomBadge = document.getElementById('badge-instroom');
  updateBadge(instroomBadge, badgeCounts.instroom);

  // Uitstroom badge
  const uitstroomBadge = document.getElementById('badge-uitstroom');
  updateBadge(uitstroomBadge, badgeCounts.uitstroom);

  // Terugbetalingen badge
  const terugbetalingenBadge = document.getElementById('badge-terugbetalingen');
  updateBadge(terugbetalingenBadge, badgeCounts.terugbetalingen);

  // Update KPI cards
  updateKPICards();
}

function updateKPICards() {
  // Calculate total actions (sum of all badge counts)
  const totalActions = Object.values(badgeCounts).reduce((sum, count) => sum + count, 0);

  // Calculate urgent (for now, just mislukt and deadline items - can be refined)
  // For prototype: urgent = terugbetalingen (as placeholder)
  const urgentActions = badgeCounts.terugbetalingen;

  // Calculate completed (for now, count badges with 0)
  const completedCount = Object.values(badgeCounts).filter(count => count === 0).length;

  // Update KPI card values
  const totalElement = document.getElementById('kpi-total-actions');
  const urgentElement = document.getElementById('kpi-urgent');
  const completedElement = document.getElementById('kpi-completed');

  if (totalElement) totalElement.textContent = totalActions;
  if (urgentElement) urgentElement.textContent = urgentActions;
  if (completedElement) completedElement.textContent = completedCount;
}

function updateBadge(badgeElement, count) {
  if (!badgeElement) return;

  if (count === 0) {
    badgeElement.classList.add('zero');
    badgeElement.textContent = '';
  } else if (count > 99) {
    badgeElement.classList.add('overflow');
    badgeElement.classList.remove('zero');
    badgeElement.textContent = '99+';
  } else {
    badgeElement.classList.remove('zero', 'overflow');
    badgeElement.textContent = count;
  }
}

// Update badge class names to work with horizontal cards
// This function ensures badge styling works for both old and new card styles
function updateBadgeStyles() {
  // Find all badges and ensure they have correct styling
  document.querySelectorAll('[id^="badge-"]').forEach(badge => {
    const count = parseInt(badge.textContent) || 0;
    if (count === 0) {
      badge.classList.add('zero');
    } else {
      badge.classList.remove('zero');
    }
  });
}

// ========================================
// NAVIGATION
// ========================================

function navigateToAction(actionType) {
  const routes = {
    instroom: '../Instroom - Uitstroom/instroom-uitstroom-modular.html?filter=instroom&status=review',
    uitstroom: '../Instroom - Uitstroom/instroom-uitstroom-modular.html?filter=uitstroom&status=review',
    terugbetalingen: '../Terugbetalingen/terugbetalingen-wachtrij.html?status=in_afwachting'
  };

  if (routes[actionType]) {
    window.location.href = routes[actionType];
  }
}

function navigateToCommunicatie(commId) {
  window.location.href = `../Communicatie-Overzicht/communicatie-overzicht.html?id=${commId}`;
}

// ========================================
// COMMUNICATIE FILTERING
// ========================================

let currentPeriod = 'week';

function filterCommunicatie(period) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let startDate = today;
  let endDate;

  if (period === 'week') {
    endDate = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
  } else if (period === 'month') {
    endDate = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
  }

  return communicatieData.filter(item => {
    const itemDate = new Date(item.datum);
    itemDate.setHours(0, 0, 0, 0);
    return itemDate >= startDate && itemDate <= endDate;
  }).sort((a, b) => new Date(a.datum) - new Date(b.datum));
}

function renderCommunicatieList(period = 'week') {
  console.log('renderCommunicatieList called with period:', period);
  const listContainer = document.getElementById('communicatie-list');
  console.log('listContainer:', listContainer);
  const filteredItems = filterCommunicatie(period);
  console.log('filteredItems:', filteredItems);

  if (filteredItems.length === 0) {
    console.log('No items found, showing empty state');
    listContainer.innerHTML = `
      <div class="communicatie-empty">
        Geen geplande communicatie ${period === 'week' ? 'deze week' : 'deze maand'}
      </div>
    `;
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const html = filteredItems.map(item => {
    const itemDate = new Date(item.datum);
    itemDate.setHours(0, 0, 0, 0);

    // Check if today, past, or future
    const isToday = itemDate.getTime() === today.getTime();
    const isPast = itemDate < today;

    // Format date as "Ma 14" or "Wo 16"
    const dayNames = ['Zo', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za'];
    const dayName = dayNames[itemDate.getDay()];
    const day = itemDate.getDate();
    const formattedDate = `${dayName} ${day}`;

    // Determine classes
    const classes = ['communicatie-item'];
    if (isToday) classes.push('today');
    if (isPast) classes.push('past');

    return `
      <div class="${classes.join(' ')}" onclick="navigateToCommunicatie('${item.id}')">
        <div class="comm-datum">${formattedDate}</div>
        <div class="comm-type">${item.type}</div>
        <div class="comm-count">${item.ontvangers} ${item.ontvangers === 1 ? 'ouder' : 'ouders'}</div>
        <div class="comm-arrow">→</div>
      </div>
    `;
  }).join('');

  listContainer.innerHTML = html;
}

function initializeCommunicatieFilters() {
  const filterButtons = document.querySelectorAll('.filter-toggle');

  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));

      // Add active class to clicked button
      this.classList.add('active');

      // Get period and render
      const period = this.getAttribute('data-period');
      currentPeriod = period;
      renderCommunicatieList(period);
    });
  });

  // Initial render
  renderCommunicatieList(currentPeriod);
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  console.log('DOMContentLoaded fired');

  // Update badges
  updateBadges();
  console.log('Badges updated');

  // Initialize communicatie filters and list
  initializeCommunicatieFilters();
  console.log('Communicatie initialized');
});
