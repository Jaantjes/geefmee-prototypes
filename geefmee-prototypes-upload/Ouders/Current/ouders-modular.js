// ============================================
// CONSOLIDATED JAVASCRIPT FROM ALL 3 FILES
// ============================================

// ==========================================
// DATA STRUCTURES
// ==========================================

const OUDERS_DATA = [
    {
        id: 'OUDER-001',
        naam: 'Van der Berg, J.',
        email: 'jan.vdberg@example.com',
        telefoon: '06-12345678',
        status_ll_admin: 'Actief',
        kinderen: 2,
        actieve_producten: 5,
        voorkeurscommunicatie: 'Email'
    },
    {
        id: 'OUDER-002',
        naam: 'Jansen, M.',
        email: 'm.jansen@example.com',
        telefoon: '06-23456789',
        status_ll_admin: 'Actief',
        kinderen: 1,
        actieve_producten: 2,
        voorkeurscommunicatie: 'WhatsApp'
    },
    {
        id: 'OUDER-003',
        naam: 'De Vries, A.',
        email: 'a.devries@example.com',
        telefoon: '06-34567890',
        status_ll_admin: 'Actief',
        kinderen: 3,
        actieve_producten: 8,
        voorkeurscommunicatie: 'Email'
    },
    {
        id: 'OUDER-004',
        naam: 'Bakker, P.',
        email: 'p.bakker@example.com',
        telefoon: '',
        status_ll_admin: 'Inactief',
        kinderen: 1,
        actieve_producten: 3,
        voorkeurscommunicatie: 'SMS'
    },
    {
        id: 'OUDER-005',
        naam: 'Visser, L.',
        email: 'l.visser@example.com',
        telefoon: '06-45678901',
        status_ll_admin: 'Actief',
        kinderen: 2,
        actieve_producten: 4,
        voorkeurscommunicatie: 'WhatsApp'
    },
    {
        id: 'OUDER-006',
        naam: 'Smit, R.',
        email: '',
        telefoon: '06-56789012',
        status_ll_admin: 'Actief',
        kinderen: 1,
        actieve_producten: 1,
        voorkeurscommunicatie: 'Email'
    },
    {
        id: 'OUDER-007',
        naam: 'Mulder, E.',
        email: 'e.mulder@example.com',
        telefoon: '06-67890123',
        status_ll_admin: 'Actief',
        kinderen: 2,
        actieve_producten: 6,
        voorkeurscommunicatie: 'Email'
    },
    {
        id: 'OUDER-008',
        naam: 'Hendriks, K.',
        email: 'k.hendriks@example.com',
        telefoon: '06-78901234',
        status_ll_admin: 'Actief',
        kinderen: 1,
        actieve_producten: 2,
        voorkeurscommunicatie: 'WhatsApp'
    },
    {
        id: 'OUDER-009',
        naam: 'Peters, S.',
        email: 's.peters@example.com',
        telefoon: '06-89012345',
        status_ll_admin: 'Actief',
        kinderen: 4,
        actieve_producten: 10,
        voorkeurscommunicatie: 'Email'
    },
    {
        id: 'OUDER-010',
        naam: 'Willems, T.',
        email: 't.willems@example.com',
        telefoon: '06-90123456',
        status_ll_admin: 'Actief',
        kinderen: 1,
        actieve_producten: 3,
        voorkeurscommunicatie: 'SMS'
    }
];

const OUDER_DETAIL_DATA = {
    'OUDER-001': {
        id: 'OUDER-001',
        naam: 'Van der Berg, J.',
        email: 'jan.vdberg@example.com',
        telefoon: '06-12345678',
        kinderen: [
            {
                kind_id: 'KIND-001',
                kind_naam: 'Lisa van der Berg',
                klas: '4A',
                producten: [
                    {
                        product_id: 'PROD-001',
                        product_naam: 'Werkweek Rome',
                        activatiedatum: '2025-03-01',
                        uiterste_betaaldatum: '2025-04-01',
                        bedrag: 450.00,
                        status: 'onderweg',
                        product_status: 'Actief'
                    },
                    {
                        product_id: 'PROD-002',
                        product_naam: 'Laptop 2024',
                        activatiedatum: '2025-02-01',
                        uiterste_betaaldatum: '2025-03-01',
                        bedrag: 800.00,
                        status: 'betaald',
                        product_status: 'Actief'
                    },
                    {
                        product_id: 'PROD-003',
                        product_naam: 'Schoolgeld Q2',
                        activatiedatum: '2025-03-10',
                        uiterste_betaaldatum: '2025-04-15',
                        bedrag: 250.00,
                        status: 'openstaand',
                        product_status: 'Actief'
                    }
                ]
            },
            {
                kind_id: 'KIND-002',
                kind_naam: 'Tom van der Berg',
                klas: '2B',
                producten: [
                    {
                        product_id: 'PROD-004',
                        product_naam: 'Zwemles',
                        activatiedatum: '2025-03-05',
                        uiterste_betaaldatum: '2025-03-20',
                        bedrag: 120.00,
                        status: 'openstaand',
                        product_status: 'Actief'
                    },
                    {
                        product_id: 'PROD-005',
                        product_naam: 'Schoolboeken',
                        activatiedatum: '2025-02-15',
                        uiterste_betaaldatum: '2025-03-10',
                        bedrag: 85.00,
                        status: 'betaald',
                        product_status: 'Actief'
                    }
                ]
            }
        ]
    }
};

const PRODUCT_TIMELINE_DATA = {
    'PROD-001': {
        timeline: [
            {
                type: 'notification',
                datum: '2025-03-01T09:00:00',
                kanaal: 'email',
                onderwerp: 'Product geactiveerd: Werkweek Rome',
                bericht_preview: 'De Werkweek Rome is succesvol geactiveerd voor Lisa.'
            },
            {
                type: 'notification',
                datum: '2025-03-10T14:30:00',
                kanaal: 'whatsapp',
                onderwerp: 'Betalingsherinnering',
                bericht_preview: 'Vriendelijke herinnering: betaling voor Werkweek Rome nog niet ontvangen.'
            },
            {
                type: 'notification',
                datum: '2025-03-15T10:00:00',
                kanaal: 'app',
                onderwerp: 'Laatste herinnering betaling',
                bericht_preview: 'Let op: betaaldeadline nadert voor Werkweek Rome.'
            },
            {
                type: 'payment',
                datum: '2025-03-16T16:20:00',
                status: 'onderweg',
                bedrag: 450.00,
                betaalmethode: 'iDEAL',
                transactie_id: 'TRX-2025-001234'
            }
        ]
    },
    'PROD-002': {
        timeline: [
            {
                type: 'notification',
                datum: '2025-02-01T11:00:00',
                kanaal: 'email',
                onderwerp: 'Activatiebevestiging Laptop',
                bericht_preview: 'De Laptop 2024 is voor Lisa geactiveerd.'
            },
            {
                type: 'payment',
                datum: '2025-02-03T09:45:00',
                status: 'onderweg',
                bedrag: 800.00,
                betaalmethode: 'Bankoverschrijving',
                transactie_id: 'TRX-2025-000891'
            },
            {
                type: 'payment',
                datum: '2025-02-05T14:30:00',
                status: 'betaald',
                bedrag: 800.00,
                betaalmethode: 'Bankoverschrijving',
                transactie_id: 'TRX-2025-000891'
            },
            {
                type: 'notification',
                datum: '2025-02-05T14:35:00',
                kanaal: 'email',
                onderwerp: 'Betaling ontvangen',
                bericht_preview: 'Uw betaling van €800,00 voor Laptop 2024 is ontvangen.'
            }
        ]
    },
    'PROD-003': {
        timeline: [
            {
                type: 'notification',
                datum: '2025-03-10T08:00:00',
                kanaal: 'email',
                onderwerp: 'Product geactiveerd: Schoolgeld Q2',
                bericht_preview: 'Schoolgeld Q2 is geactiveerd. Betaal voor 15 april.'
            },
            {
                type: 'notification',
                datum: '2025-03-20T10:00:00',
                kanaal: 'sms',
                onderwerp: 'Betalingsherinnering Schoolgeld',
                bericht_preview: 'Herinnering: €250,00 openstaand voor Schoolgeld Q2.'
            }
        ]
    },
    'PROD-004': {
        timeline: [
            {
                type: 'notification',
                datum: '2025-03-05T11:15:00',
                kanaal: 'email',
                onderwerp: 'Activatiebevestiging Zwemles',
                bericht_preview: 'De Zwemles is voor Tom geactiveerd.'
            },
            {
                type: 'notification',
                datum: '2025-03-15T09:00:00',
                kanaal: 'app',
                onderwerp: 'Betalingsherinnering',
                bericht_preview: 'Betaling voor Zwemles nog openstaand.'
            }
        ]
    },
    'PROD-005': {
        timeline: [
            {
                type: 'notification',
                datum: '2025-02-15T10:00:00',
                kanaal: 'email',
                onderwerp: 'Product geactiveerd: Schoolboeken',
                bericht_preview: 'Schoolboeken is geactiveerd voor Tom.'
            },
            {
                type: 'payment',
                datum: '2025-02-18T12:30:00',
                status: 'onderweg',
                bedrag: 85.00,
                betaalmethode: 'iDEAL',
                transactie_id: 'TRX-2025-000923'
            },
            {
                type: 'payment',
                datum: '2025-02-20T16:45:00',
                status: 'betaald',
                bedrag: 85.00,
                betaalmethode: 'iDEAL',
                transactie_id: 'TRX-2025-000923'
            },
            {
                type: 'notification',
                datum: '2025-02-20T16:50:00',
                kanaal: 'sms',
                onderwerp: 'Betaling ontvangen',
                bericht_preview: 'Betaling €85,00 voor Schoolboeken ontvangen.'
            },
            {
                type: 'refund',
                datum: '2025-02-25T10:00:00',
                status: 'in_afwachting',
                bedrag: 85.00,
                reden: 'Product geannuleerd door ouder'
            },
            {
                type: 'refund',
                datum: '2025-02-26T14:20:00',
                status: 'goedgekeurd',
                bedrag: 85.00,
                reden: 'Product geannuleerd door ouder'
            },
            {
                type: 'refund',
                datum: '2025-02-28T11:30:00',
                status: 'uitgevoerd',
                bedrag: 85.00,
                reden: 'Product geannuleerd door ouder'
            }
        ]
    }
};

// ==========================================
// GLOBAL STATE
// ==========================================

let currentView = 'overzicht';
let currentOuder = null;
let currentProductContext = null;

// Overzicht State
let currentPage = 1;
let itemsPerPage = 10;
let filteredData = [...OUDERS_DATA];
let searchQuery = '';
let sortColumn = '';
let sortDirection = 'asc';
let selectedOuders = new Set();

// Product Timeline State
let currentTimeline = [];
let currentSort = 'desc';

// ==========================================
// VIEW SWITCHING LOGIC
// ==========================================

function showView(viewName, data) {
    // Hide all views
    document.querySelectorAll('.view-panel').forEach(panel => {
        panel.classList.remove('active');
    });

    // Show selected view
    const targetView = document.getElementById(`view-${viewName}`);
    if (targetView) {
        targetView.classList.add('active');
        currentView = viewName;

        // Load view-specific data
        switch(viewName) {
            case 'overzicht':
                renderOverzichtView();
                break;
            case 'detail':
                if (data && data.ouderId) {
                    loadOuderDetail(data.ouderId);
                }
                break;
            case 'product':
                if (data && data.ouderId && data.kindId && data.productId) {
                    loadProductDetail(data);
                }
                break;
        }

        // Scroll to top
        window.scrollTo(0, 0);
    }
}

// ==========================================
// OVERZICHT VIEW FUNCTIONS
// ==========================================

function renderOverzichtView() {
    renderTable();
}

function initializeOverzichtListeners() {
    // Search
    const searchInput = document.getElementById('unified-search-input');
    const clearSearchBtn = document.getElementById('clear-search-btn');

    searchInput.addEventListener('input', handleSearch);
    clearSearchBtn.addEventListener('click', clearSearch);

    // Sorting
    document.querySelectorAll('.sortable').forEach(th => {
        th.addEventListener('click', () => handleSort(th.dataset.sort));
    });

    // Pagination
    document.getElementById('prev-page').addEventListener('click', () => changePage(-1));
    document.getElementById('next-page').addEventListener('click', () => changePage(1));

    // Row click
    document.getElementById('table-body').addEventListener('click', handleRowClick);
}

function handleSearch(e) {
    searchQuery = e.target.value.toLowerCase().trim();
    const clearBtn = document.getElementById('clear-search-btn');

    clearBtn.style.display = searchQuery ? 'block' : 'none';

    applySearch();
}

function clearSearch() {
    document.getElementById('unified-search-input').value = '';
    document.getElementById('clear-search-btn').style.display = 'none';
    searchQuery = '';
    applySearch();
}

function applySearch() {
    filteredData = OUDERS_DATA.filter(ouder => {
        if (searchQuery) {
            const matchesSearch =
                ouder.naam.toLowerCase().includes(searchQuery) ||
                ouder.email.toLowerCase().includes(searchQuery) ||
                ouder.telefoon.toLowerCase().includes(searchQuery);

            return matchesSearch;
        }
        return true;
    });

    currentPage = 1;
    renderTable();
}

function handleSort(column) {
    if (sortColumn === column) {
        sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        sortColumn = column;
        sortDirection = 'asc';
    }

    document.querySelectorAll('.sortable').forEach(th => {
        th.classList.remove('sorted');
    });
    document.querySelector(`[data-sort="${column}"]`).classList.add('sorted');

    filteredData.sort((a, b) => {
        let aVal, bVal;

        switch(column) {
            case 'naam':
                aVal = a.naam;
                bVal = b.naam;
                break;
            case 'kinderen':
                aVal = a.kinderen;
                bVal = b.kinderen;
                break;
            case 'producten':
                aVal = a.actieve_producten;
                bVal = b.actieve_producten;
                break;
            default:
                return 0;
        }

        if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
        return 0;
    });

    renderTable();
}

function changePage(delta) {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    currentPage = Math.max(1, Math.min(currentPage + delta, totalPages));
    renderTable();
}

function renderTable() {
    const tableBody = document.getElementById('table-body');
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageData = filteredData.slice(start, end);

    if (pageData.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 48px;">
                    <div class="empty-state">
                        <div class="empty-state-title">Geen ouders gevonden</div>
                        <div class="empty-state-text">Probeer uw zoekopdracht of filters aan te passen</div>
                    </div>
                </td>
            </tr>
        `;
    } else {
        tableBody.innerHTML = pageData.map(ouder => `
            <tr data-ouder-id="${ouder.id}">
                <td onclick="event.stopPropagation()">
                    <label class="table-checkbox-label">
                        <input type="checkbox"
                               class="row-checkbox"
                               data-ouder-id="${ouder.id}"
                               ${selectedOuders.has(ouder.id) ? 'checked' : ''}
                               onchange="handleRowCheckboxChange(this)">
                    </label>
                </td>
                <td>
                    <div class="ouder-name">${ouder.naam}</div>
                </td>
                <td>
                    <div class="contact-info ${!ouder.email ? 'missing' : ''}">
                        ${ouder.email || 'Niet beschikbaar'}
                    </div>
                </td>
                <td>
                    <div class="contact-info ${!ouder.telefoon ? 'missing' : ''}">
                        ${ouder.telefoon || 'Niet beschikbaar'}
                    </div>
                </td>
                <td>
                    <span class="status-ll-badge ${ouder.status_ll_admin.toLowerCase()}">
                        ${ouder.status_ll_admin}
                    </span>
                </td>
                <td class="center">
                    <span class="count-badge ${ouder.kinderen > 1 ? 'highlight' : ''}">
                        ${ouder.kinderen}
                    </span>
                </td>
                <td class="center">
                    <span class="count-badge">
                        ${ouder.actieve_producten}
                    </span>
                </td>
                <td onclick="event.stopPropagation()">
                    <div class="actions-dropdown" data-ouder-id="${ouder.id}">
                        <button class="actions-toggle" aria-label="Acties voor ${ouder.naam}" aria-haspopup="true" aria-expanded="false">
                            <span class="toggle-text">Acties</span>
                            <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        <div class="actions-menu" role="menu">
                            <!-- Actions populated dynamically -->
                        </div>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    updatePagination();
    updateBulkActionsBar();
    updateSelectAllCheckbox();
    initializeActionsDropdowns();
}

function getCommIcon(type) {
    const icons = {
        'Email': '📧',
        'WhatsApp': '💬',
        'SMS': '📱'
    };
    return icons[type] || '📧';
}

function updatePagination() {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const start = (currentPage - 1) * itemsPerPage + 1;
    const end = Math.min(currentPage * itemsPerPage, filteredData.length);

    document.getElementById('pagination-text').textContent =
        `${start}-${end} van ${filteredData.length}`;
    document.getElementById('page-numbers').textContent =
        `${currentPage} / ${totalPages || 1}`;

    document.getElementById('prev-page').disabled = currentPage === 1;
    document.getElementById('next-page').disabled = currentPage >= totalPages;
}

function handleRowClick(e) {
    const row = e.target.closest('tr');
    if (!row || !row.dataset.ouderId) return;

    const ouderId = row.dataset.ouderId;
    showView('detail', { ouderId });
}

// ==========================================
// DETAIL VIEW FUNCTIONS
// ==========================================

function loadOuderDetail(ouderId) {
    currentOuder = OUDER_DETAIL_DATA[ouderId];

    if (!currentOuder) {
        alert('Ouder niet gevonden');
        showView('overzicht');
        return;
    }

    renderOuderInfo();
    renderKinderen();
}

function renderOuderInfo() {
    document.getElementById('detail-ouder-naam').textContent = currentOuder.naam;
    document.getElementById('detail-breadcrumb-name').textContent = currentOuder.naam;

    const emailEl = document.getElementById('detail-ouder-email');
    emailEl.textContent = currentOuder.email || 'Niet beschikbaar';

    const telefoonEl = document.getElementById('detail-ouder-telefoon');
    telefoonEl.textContent = currentOuder.telefoon || 'Niet beschikbaar';

    // Stats
    const totalKinderen = currentOuder.kinderen.length;
    const totalProducten = currentOuder.kinderen.reduce((sum, kind) =>
        sum + kind.producten.filter(p => p.product_status === 'Actief').length, 0);
    const totalOpenstaand = currentOuder.kinderen.reduce((sum, kind) => {
        return sum + kind.producten
            .filter(p => p.product_status === 'Actief')
            .reduce((pSum, product) => {
                return pSum + (product.status !== 'betaald' ? product.bedrag : 0);
            }, 0);
    }, 0);

    document.getElementById('detail-stat-kinderen').textContent = totalKinderen;
    document.getElementById('detail-stat-producten').textContent = totalProducten;
    document.getElementById('detail-stat-openstaand').textContent = `€${totalOpenstaand.toFixed(2).replace('.', ',')}`;

    // Sync timestamp
    const now = new Date();
    document.getElementById('detail-sync-timestamp').textContent = formatDateTime(now);
}

function renderKinderen() {
    const container = document.getElementById('detail-kinderen-list');
    container.innerHTML = '';

    currentOuder.kinderen.forEach(kind => {
        const accordion = createAccordion(kind);
        container.appendChild(accordion);
    });

    // Add accordion event listeners
    container.addEventListener('click', handleAccordionClick);
}

function createAccordion(kind) {
    const div = document.createElement('div');
    div.className = 'accordion-item';
    div.dataset.kindId = kind.kind_id;

    const activeProducts = kind.producten.filter(p => p.product_status === 'Actief');
    const productCount = activeProducts.length;

    div.innerHTML = `
        <div class="accordion-header">
            <div class="accordion-header-left">
                <div>
                    <span class="accordion-title">${kind.kind_naam}</span>
                    <span class="accordion-subtitle">Klas ${kind.klas}</span>
                </div>
                <span class="accordion-count">${productCount}</span>
            </div>
            <svg class="accordion-chevron" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </div>
        <div class="accordion-content">
            <div class="accordion-body">
                ${renderKindProducten(kind, activeProducts)}
            </div>
        </div>
    `;

    return div;
}

function renderKindProducten(kind, producten) {
    if (producten.length === 0) {
        return '<div class="accordion-empty">Geen actieve producten</div>';
    }

    const items = producten.map(product => `
        <a class="product-item product-item-clickable" data-product-id="${product.product_id}" data-kind-id="${kind.kind_id}">
            <div class="product-item-left">
                <div class="product-name">${product.product_naam}</div>
                <div class="product-dates">
                    Activatie: ${formatDate(product.activatiedatum)} •
                    Deadline: ${formatDate(product.uiterste_betaaldatum)}
                </div>
            </div>
            <div class="product-item-right">
                <span class="product-amount">€${product.bedrag.toFixed(2).replace('.', ',')}</span>
                <span class="status-badge ${product.status}">
                    <span class="status-dot"></span>
                    ${getStatusLabel(product.status)}
                </span>
                <svg class="product-chevron" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
        </a>
    `).join('');

    return `<div class="product-list">${items}</div>`;
}

function handleAccordionClick(e) {
    // Check if clicked on product item
    const productItem = e.target.closest('.product-item-clickable');
    if (productItem) {
        const productId = productItem.dataset.productId;
        const kindId = productItem.dataset.kindId;
        showView('product', {
            ouderId: currentOuder.id,
            kindId: kindId,
            productId: productId
        });
        return;
    }

    // Otherwise, handle accordion toggle
    const header = e.target.closest('.accordion-header');
    if (!header) return;

    const item = header.closest('.accordion-item');
    const content = item.querySelector('.accordion-content');

    header.classList.toggle('active');
    content.classList.toggle('active');
}

// ==========================================
// PRODUCT VIEW FUNCTIONS
// ==========================================

function loadProductDetail(data) {
    const { ouderId, kindId, productId } = data;

    const ouderData = OUDER_DETAIL_DATA[ouderId];
    if (!ouderData) {
        alert('Ouder niet gevonden');
        showView('overzicht');
        return;
    }

    const kind = ouderData.kinderen.find(k => k.kind_id === kindId);
    if (!kind) {
        alert('Kind niet gevonden');
        showView('detail', { ouderId });
        return;
    }

    const product = kind.producten.find(p => p.product_id === productId);
    if (!product) {
        alert('Product niet gevonden');
        showView('detail', { ouderId });
        return;
    }

    currentProductContext = {
        ouder: ouderData,
        kind: kind,
        product: product,
        ouderId: ouderId,
        kindId: kindId,
        productId: productId
    };

    // Load timeline
    const productTimeline = PRODUCT_TIMELINE_DATA[productId];
    if (productTimeline) {
        currentTimeline = [...productTimeline.timeline];
    } else {
        currentTimeline = [];
    }

    sortProductTimeline();
    renderProductBreadcrumb();
    renderProductHeader();
    renderProductTimeline();
}

function initializeProductListeners() {
    // Sort dropdown
    const sortSelect = document.getElementById('timeline-sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            sortProductTimeline();
            renderProductTimeline();
        });
    }
}

function sortProductTimeline() {
    currentTimeline.sort((a, b) => {
        const dateA = new Date(a.datum);
        const dateB = new Date(b.datum);

        if (currentSort === 'desc') {
            return dateB - dateA;
        } else {
            return dateA - dateB;
        }
    });
}

function renderProductBreadcrumb() {
    document.getElementById('product-breadcrumb-ouder').textContent = currentProductContext.ouder.naam;
    document.getElementById('product-breadcrumb-kind').textContent = currentProductContext.kind.kind_naam;
    document.getElementById('product-breadcrumb-product').textContent = currentProductContext.product.product_naam;
}

function renderProductHeader() {
    document.getElementById('product-naam').textContent = currentProductContext.product.product_naam;
    document.getElementById('product-kind-naam').textContent = currentProductContext.kind.kind_naam;

    document.getElementById('product-bedrag').textContent = `€${currentProductContext.product.bedrag.toFixed(2).replace('.', ',')}`;
    document.getElementById('product-activatiedatum').textContent = formatDate(currentProductContext.product.activatiedatum);
    document.getElementById('product-deadline').textContent = formatDate(currentProductContext.product.uiterste_betaaldatum);

    const statusBadge = document.getElementById('product-status-badge');
    statusBadge.innerHTML = `
        <span class="status-badge ${currentProductContext.product.status}">
            <span class="status-dot"></span>
            ${getStatusLabel(currentProductContext.product.status)}
        </span>
    `;
}

function renderProductTimeline() {
    const container = document.getElementById('product-timeline-container');

    if (currentTimeline.length === 0) {
        container.innerHTML = `
            <div class="timeline-empty-state">
                <div class="empty-state-icon">ℹ️</div>
                <div class="empty-state-title">Geen timeline items</div>
                <div class="empty-state-subtitle">Er zijn nog geen activiteiten voor dit product.</div>
            </div>
        `;
        return;
    }

    const timelineHTML = currentTimeline.map(event => {
        switch(event.type) {
            case 'notification':
                return renderNotificationEvent(event);
            case 'payment':
                return renderPaymentEvent(event);
            case 'refund':
                return renderRefundEvent(event);
            default:
                return '';
        }
    }).join('');

    container.innerHTML = timelineHTML;
}

function renderNotificationEvent(event) {
    const formattedDateTime = formatDateTime(new Date(event.datum));
    const kanaalIcon = getKanaalIcon(event.kanaal);
    const kanaalLabel = getKanaalLabel(event.kanaal);

    return `
        <div class="timeline-event timeline-event-notification">
            <div class="timeline-event-left">
                <div class="timeline-event-header">
                    <div class="timeline-event-type">
                        ${kanaalIcon} NOTIFICATIE
                    </div>
                    <div class="timeline-event-datetime">${formattedDateTime}</div>
                </div>
                <div class="timeline-event-content">
                    <div style="font-size: var(--font-size-base); font-weight: var(--font-weight-semibold); color: var(--gray-900); margin-bottom: var(--space-3);">
                        ${event.onderwerp}
                    </div>
                    <div class="timeline-event-field">
                        <span class="timeline-event-field-label">Kanaal:</span>
                        <span class="timeline-event-field-value">${kanaalLabel}</span>
                    </div>
                    <div class="timeline-event-field">
                        <span class="timeline-event-field-label">Bericht:</span>
                        <span class="timeline-event-field-value">"${event.bericht_preview}"</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderPaymentEvent(event) {
    const formattedDateTime = formatDateTime(new Date(event.datum));
    const statusLabel = getPaymentStatusLabel(event.status);

    return `
        <div class="timeline-event timeline-event-payment">
            <div class="timeline-event-left">
                <div class="timeline-event-header">
                    <div class="timeline-event-type">
                        💳 BETALINGSSTATUS
                    </div>
                    <div class="timeline-event-datetime">${formattedDateTime}</div>
                </div>
                <div class="timeline-event-content">
                    <div style="font-size: var(--font-size-base); font-weight: var(--font-weight-semibold); color: var(--gray-900); margin-bottom: var(--space-3);">
                        Status: ${statusLabel}
                    </div>
                    <div class="timeline-event-field">
                        <span class="timeline-event-field-label">Bedrag:</span>
                        <span class="timeline-event-field-value">€${event.bedrag.toFixed(2).replace('.', ',')}</span>
                    </div>
                    <div class="timeline-event-field">
                        <span class="timeline-event-field-label">Betaalmethode:</span>
                        <span class="timeline-event-field-value">${event.betaalmethode}</span>
                    </div>
                    <div class="timeline-event-field">
                        <span class="timeline-event-field-label">Transactie ID:</span>
                        <span class="timeline-event-field-value">${event.transactie_id}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderRefundEvent(event) {
    const formattedDateTime = formatDateTime(new Date(event.datum));
    const statusLabel = getRefundStatusLabel(event.status);

    return `
        <div class="timeline-event timeline-event-refund">
            <div class="timeline-event-left">
                <div class="timeline-event-header">
                    <div class="timeline-event-type">
                        💰 TERUGBETALING
                    </div>
                    <div class="timeline-event-datetime">${formattedDateTime}</div>
                </div>
                <div class="timeline-event-content">
                    <div style="font-size: var(--font-size-base); font-weight: var(--font-weight-semibold); color: var(--gray-900); margin-bottom: var(--space-3);">
                        Status: ${statusLabel}
                    </div>
                    <div class="timeline-event-field">
                        <span class="timeline-event-field-label">Bedrag:</span>
                        <span class="timeline-event-field-value">€${event.bedrag.toFixed(2).replace('.', ',')}</span>
                    </div>
                    <div class="timeline-event-field">
                        <span class="timeline-event-field-label">Reden:</span>
                        <span class="timeline-event-field-value">${event.reden}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ==========================================
// HELPER FUNCTIONS
// ==========================================

function formatDate(isoDateString) {
    const date = new Date(isoDateString);
    const day = date.getDate();
    const months = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun',
                    'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
}

function formatDateTime(date) {
    const day = date.getDate();
    const months = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun',
                    'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day} ${month} ${year}, ${hours}:${minutes}`;
}

function getStatusLabel(status) {
    const labels = {
        'betaald': 'Betaald',
        'onderweg': 'Onderweg',
        'openstaand': 'Openstaand',
        'mislukt': 'Mislukt'
    };
    return labels[status] || status;
}

function getPaymentStatusLabel(status) {
    const labels = {
        'betaald': 'Betaald',
        'onderweg': 'Onderweg',
        'openstaand': 'Openstaand',
        'mislukt': 'Mislukt'
    };
    return labels[status] || status;
}

function getRefundStatusLabel(status) {
    const labels = {
        'in_afwachting': 'In afwachting',
        'goedgekeurd': 'Goedgekeurd',
        'uitgevoerd': 'Uitgevoerd',
        'afgewezen': 'Afgewezen'
    };
    return labels[status] || status;
}

function getKanaalLabel(kanaal) {
    const labels = {
        'email': 'Email',
        'sms': 'SMS',
        'whatsapp': 'WhatsApp',
        'app': 'GeefMee app'
    };
    return labels[kanaal] || kanaal;
}

function getKanaalIcon(kanaal) {
    const icons = {
        'email': '📧',
        'sms': '💬',
        'whatsapp': '📱',
        'app': '📲'
    };
    return icons[kanaal] || '📧';
}

// ==========================================
// ACTIONS DROPDOWN FUNCTIONS
// ==========================================

function initializeActionsDropdowns() {
    const dropdowns = document.querySelectorAll('.actions-dropdown');

    dropdowns.forEach(dropdown => {
        const ouderId = dropdown.dataset.ouderId;
        const ouder = OUDERS_DATA.find(o => o.id === ouderId);

        if (!ouder) return;

        // Get available actions for this ouder
        const actions = getAvailableActions(ouder);

        // Populate menu
        const menu = dropdown.querySelector('.actions-menu');
        menu.innerHTML = buildDropdownMenu(actions);

        // Add toggle behavior
        const toggle = dropdown.querySelector('.actions-toggle');
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleDropdown(dropdown, toggle, menu);
        });

        // Add action click handlers
        const menuItems = menu.querySelectorAll('.actions-menu-item[data-action]');
        menuItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const actionId = item.dataset.action;
                handleRowAction(actionId, ouder);
                closeDropdown(dropdown, toggle, menu);
            });
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', () => {
        document.querySelectorAll('.actions-dropdown').forEach(dropdown => {
            const toggle = dropdown.querySelector('.actions-toggle');
            const menu = dropdown.querySelector('.actions-menu');
            closeDropdown(dropdown, toggle, menu);
        });
    });
}

function getAvailableActions(ouder) {
    const actions = [];

    // Always available actions
    actions.push({
        id: 'view-details',
        label: 'Bekijk details',
        hasChevron: true
    });

    actions.push({
        id: 'send-message',
        label: 'Stuur bericht',
        hasChevron: false
    });

    return actions;
}

function buildDropdownMenu(actions) {
    return actions.map(action => `
        <button class="actions-menu-item ${action.isDestructive ? 'destructive' : ''}"
                data-action="${action.id}"
                role="menuitem">
            <span>${action.label}</span>
            ${action.hasChevron ? `
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            ` : ''}
        </button>
    `).join('');
}

function handleRowAction(actionId, ouder) {
    console.log(`Action ${actionId} for ouder ${ouder.naam}`);

    switch(actionId) {
        case 'view-details':
            showView('detail', { ouderId: ouder.id });
            break;
        case 'send-message':
            alert(`Bericht sturen naar ${ouder.naam} via ${ouder.voorkeurscommunicatie}`);
            break;
        default:
            alert(`Actie ${actionId} nog niet geïmplementeerd`);
    }
}

function toggleDropdown(dropdown, toggle, menu) {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

    // Close all other dropdowns first
    document.querySelectorAll('.actions-dropdown').forEach(otherDropdown => {
        if (otherDropdown !== dropdown) {
            const otherToggle = otherDropdown.querySelector('.actions-toggle');
            const otherMenu = otherDropdown.querySelector('.actions-menu');
            closeDropdown(otherDropdown, otherToggle, otherMenu);
        }
    });

    if (isExpanded) {
        closeDropdown(dropdown, toggle, menu);
    } else {
        openDropdown(dropdown, toggle, menu);
    }
}

function openDropdown(dropdown, toggle, menu) {
    toggle.setAttribute('aria-expanded', 'true');
    dropdown.classList.add('open');
    menu.classList.add('show');
}

function closeDropdown(dropdown, toggle, menu) {
    toggle.setAttribute('aria-expanded', 'false');
    dropdown.classList.remove('open');
    menu.classList.remove('show');
}

// ==========================================
// BULK SELECTION FUNCTIONS
// ==========================================

function toggleSelectAll() {
    const selectAllCheckbox = document.getElementById('select-all-checkbox');
    const isChecked = selectAllCheckbox.checked;

    // Get current page ouders
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageData = filteredData.slice(start, end);

    if (isChecked) {
        // Select all on current page
        pageData.forEach(ouder => selectedOuders.add(ouder.id));
    } else {
        // Deselect all on current page
        pageData.forEach(ouder => selectedOuders.delete(ouder.id));
    }

    renderTable();
}

function handleRowCheckboxChange(checkbox) {
    const ouderId = checkbox.dataset.ouderId;

    if (checkbox.checked) {
        selectedOuders.add(ouderId);
    } else {
        selectedOuders.delete(ouderId);
    }

    updateBulkActionsBar();
    updateSelectAllCheckbox();
}

function updateSelectAllCheckbox() {
    const selectAllCheckbox = document.getElementById('select-all-checkbox');
    if (!selectAllCheckbox) return;

    // Get current page ouders
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageData = filteredData.slice(start, end);

    if (pageData.length === 0) {
        selectAllCheckbox.checked = false;
        selectAllCheckbox.indeterminate = false;
        return;
    }

    const selectedOnPage = pageData.filter(ouder => selectedOuders.has(ouder.id)).length;

    if (selectedOnPage === 0) {
        selectAllCheckbox.checked = false;
        selectAllCheckbox.indeterminate = false;
    } else if (selectedOnPage === pageData.length) {
        selectAllCheckbox.checked = true;
        selectAllCheckbox.indeterminate = false;
    } else {
        selectAllCheckbox.checked = false;
        selectAllCheckbox.indeterminate = true;
    }
}

function updateBulkActionsBar() {
    const bulkActionsBar = document.getElementById('bulk-actions-bar');
    const selectedCount = document.getElementById('selected-count');

    if (!bulkActionsBar || !selectedCount) return;

    const count = selectedOuders.size;

    // ✅ FIXED: Only show bulk actions when 2 or more items are selected
    if (count >= 2) {
        bulkActionsBar.style.display = 'block';
        selectedCount.textContent = count;
    } else {
        bulkActionsBar.style.display = 'none';
    }
}

function clearAllSelections() {
    selectedOuders.clear();
    renderTable();
}

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all event listeners
    initializeOverzichtListeners();
    initializeProductListeners();

    // Show default view
    showView('overzicht');
});
