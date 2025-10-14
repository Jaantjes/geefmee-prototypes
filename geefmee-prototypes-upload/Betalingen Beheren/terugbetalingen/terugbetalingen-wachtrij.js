// Terugbetalingen Wachtrij - Feature Logic (Matching Betalingen Overzicht Structure)

// Betalingen data (only payments with status "betaald" are available for refunds)
const betalingenData = [
    {
        id: 'PAY-002',
        ouder: 'Jansen, Marie',
        leerling: 'Tom Jansen',
        bijdrage: 'Laptop 2024',
        betaler: 'Stichting Leergeld',
        totaal: 800.00,
        betaald: 800.00,
        status: 'betaald',
        betalingsdatum: '2024-03-10'
    },
    {
        id: 'PAY-005',
        ouder: 'Smit, Kees',
        leerling: 'Lucas Smit',
        bijdrage: 'Werkweek Rome',
        betaler: 'Ouder',
        totaal: 450.00,
        betaald: 450.00,
        status: 'betaald',
        betalingsdatum: '2024-02-28'
    },
    {
        id: 'PAY-009',
        ouder: 'Van Dijk, Robert',
        leerling: 'Sarah van Dijk',
        bijdrage: 'Studiemiddelen 2024',
        betaler: 'Ouder',
        totaal: 120.00,
        betaald: 120.00,
        status: 'betaald',
        betalingsdatum: '2024-03-05'
    },
    {
        id: 'PAY-010',
        ouder: 'Bakker, Sophie',
        leerling: 'Max Bakker',
        bijdrage: 'Schoolreisje Amsterdam',
        betaler: 'Ouder',
        totaal: 250.00,
        betaald: 250.00,
        status: 'betaald',
        betalingsdatum: '2024-03-12'
    }
];

const terugbetalingenData = [
    {
        id: 'REF-001',
        ouder: 'Van der Berg, Jan',
        leerling: 'Lisa van der Berg',
        bijdrage: 'Werkweek Rome',
        actietype: 'annulering',
        ontvanger: 'Ouder',
        bedrag: 450.00,
        status: 'in_afwachting',
        terugbetalingsdatum: null,
        aanvrager: { id: 'ADM-001', naam: 'Admin A' },
        reden: 'Activiteit geannuleerd door school'
    },
    {
        id: 'REF-002',
        ouder: 'Bakker, Sophie',
        leerling: 'Max Bakker',
        bijdrage: 'Laptop 2024',
        actietype: 'bedrag_verlagen',
        ontvanger: 'Ouder',
        bedrag: 200.00,
        status: 'in_afwachting',
        terugbetalingsdatum: null,
        aanvrager: { id: 'ADM-002', naam: 'Admin B' },
        reden: 'Prijswijziging leverancier'
    },
    {
        id: 'REF-003',
        ouder: 'De Vries, Emma',
        leerling: 'Tom de Vries',
        bijdrage: 'Schoolreisje Amsterdam',
        actietype: 'individueel',
        ontvanger: 'Ouder',
        bedrag: 75.00,
        status: 'goedgekeurd',
        terugbetalingsdatum: null,
        aanvrager: { id: 'ADM-001', naam: 'Admin A' },
        goedkeurder: { id: 'FIN-001', naam: 'Financieel Admin' },
        reden: 'Leerling ziek tijdens reisje'
    },
    {
        id: 'REF-004',
        ouder: 'Jansen, Pieter',
        leerling: 'Kim Jansen',
        bijdrage: 'Werkweek Rome',
        actietype: 'annulering',
        ontvanger: 'Ouder',
        bedrag: 450.00,
        status: 'uitgevoerd',
        terugbetalingsdatum: '2024-03-18',
        aanvrager: { id: 'ADM-001', naam: 'Admin A' },
        goedkeurder: { id: 'FIN-001', naam: 'Financieel Admin' },
        reden: 'Activiteit geannuleerd door school'
    },
    {
        id: 'REF-005',
        ouder: 'Hendriks, Laura',
        leerling: 'Sophie Hendriks',
        bijdrage: 'Laptop 2024',
        actietype: 'bedrag_verlagen',
        ontvanger: 'Stichting Leergeld',
        bedrag: 200.00,
        status: 'afgewezen',
        terugbetalingsdatum: null,
        aanvrager: { id: 'ADM-002', naam: 'Admin B' },
        goedkeurder: { id: 'FIN-001', naam: 'Financieel Admin' },
        afwijzingsreden: 'Onvoldoende onderbouwing prijswijziging',
        reden: 'Prijswijziging leverancier'
    },
    {
        id: 'REF-006',
        ouder: 'Mulder, Frank',
        leerling: 'Anna Mulder',
        bijdrage: 'Muziekles Jaar 1',
        actietype: 'individueel',
        ontvanger: 'Ouder',
        bedrag: 120.00,
        status: 'in_afwachting',
        terugbetalingsdatum: null,
        aanvrager: { id: 'ADM-003', naam: 'Admin C' },
        reden: 'Leerling stopt met muziekles'
    },
    {
        id: 'REF-007',
        ouder: 'Peters, Martijn',
        leerling: 'Lucas Peters',
        bijdrage: 'Werkweek Rome',
        actietype: 'annulering',
        ontvanger: 'Ouder',
        bedrag: 450.00,
        status: 'goedgekeurd',
        terugbetalingsdatum: null,
        aanvrager: { id: 'ADM-001', naam: 'Admin A' },
        goedkeurder: { id: 'FIN-002', naam: 'Financieel Admin 2' },
        reden: 'Activiteit geannuleerd door school'
    },
    {
        id: 'REF-008',
        ouder: 'Visser, Anita',
        leerling: 'Noah Visser',
        bijdrage: 'Sportdag Equipment',
        actietype: 'individueel',
        ontvanger: 'Ouder',
        bedrag: 35.00,
        status: 'uitgevoerd',
        terugbetalingsdatum: '2024-03-15',
        aanvrager: { id: 'ADM-004', naam: 'Admin D' },
        goedkeurder: { id: 'FIN-001', naam: 'Financieel Admin' },
        reden: 'Equipment niet gebruikt'
    }
];

let currentFilter = 'in_afwachting';
let currentTypeFilter = 'alle';
let selectedTerugbetalingen = new Set();
let searchQuery = '';
let searchResults = [];

// Initialize filters
function initializeFilters() {
    const filterChips = document.querySelectorAll('.filter-chip');

    filterChips.forEach(chip => {
        chip.addEventListener('click', function() {
            // Remove active class from all chips
            filterChips.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked chip
            this.classList.add('active');

            // Get filter value
            currentFilter = this.getAttribute('data-status');

            // Update table
            renderTable();
            updateBulkActionsVisibility();
        });
    });

    // Initialize counts
    updateFilterCounts();
}

// Initialize search
function initializeSearch() {
    const searchInput = document.getElementById('search-input');

    if (!searchInput) return;

    searchInput.addEventListener('input', function(e) {
        const searchResultsDiv = document.getElementById('unified-search-results');
        searchQuery = e.target.value.toLowerCase().trim();

        if (searchQuery.length === 0) {
            if (searchResultsDiv) searchResultsDiv.style.display = 'none';
            renderTable();
            return;
        }

        performSearch(searchQuery);
    });

    // Close search results when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.unified-search-box')) {
            const searchResultsDiv = document.getElementById('unified-search-results');
            if (searchResultsDiv) searchResultsDiv.style.display = 'none';
        }
    });
}

// Perform search
function performSearch(query) {
    const results = {
        ouders: [],
        leerlingen: [],
        producten: []
    };

    // Search through all terugbetalingen
    terugbetalingenData.forEach(item => {
        if (item.ouder.toLowerCase().includes(query)) {
            if (!results.ouders.find(o => o.naam === item.ouder)) {
                results.ouders.push({ naam: item.ouder, count: terugbetalingenData.filter(t => t.ouder === item.ouder).length });
            }
        }

        if (item.leerling.toLowerCase().includes(query)) {
            if (!results.leerlingen.find(l => l.naam === item.leerling)) {
                results.leerlingen.push({ naam: item.leerling, ouder: item.ouder });
            }
        }

        if (item.bijdrage.toLowerCase().includes(query)) {
            if (!results.producten.find(p => p.naam === item.bijdrage)) {
                results.producten.push({ naam: item.bijdrage, count: terugbetalingenData.filter(t => t.bijdrage === item.bijdrage).length });
            }
        }
    });

    displaySearchResults(results);
}

// Display search results
function displaySearchResults(results) {
    const searchResultsDiv = document.getElementById('unified-search-results');
    const hasResults = results.ouders.length > 0 || results.leerlingen.length > 0 || results.producten.length > 0;

    if (!hasResults) {
        searchResultsDiv.innerHTML = '<div class="search-empty">Geen resultaten gevonden</div>';
        searchResultsDiv.style.display = 'block';
        return;
    }

    let html = '';

    // Ouders section
    if (results.ouders.length > 0) {
        html += '<div class="search-group">';
        html += '<div class="search-group-title">Ouders</div>';
        results.ouders.forEach(ouder => {
            html += `
                <div class="search-result-item" onclick="selectSearchResult('ouder', '${ouder.naam}')">
                    <div class="search-result-name">${ouder.naam}</div>
                    <div class="search-result-meta">${ouder.count} terugbetaling(en)</div>
                </div>
            `;
        });
        html += '</div>';
    }

    // Leerlingen section
    if (results.leerlingen.length > 0) {
        html += '<div class="search-group">';
        html += '<div class="search-group-title">Leerlingen</div>';
        results.leerlingen.forEach(leerling => {
            html += `
                <div class="search-result-item" onclick="selectSearchResult('leerling', '${leerling.naam}')">
                    <div class="search-result-name">${leerling.naam}</div>
                    <div class="search-result-meta">${leerling.ouder}</div>
                </div>
            `;
        });
        html += '</div>';
    }

    // Producten section
    if (results.producten.length > 0) {
        html += '<div class="search-group">';
        html += '<div class="search-group-title">Producten</div>';
        results.producten.forEach(product => {
            html += `
                <div class="search-result-item" onclick="selectSearchResult('product', '${product.naam}')">
                    <div class="search-result-name">${product.naam}</div>
                    <div class="search-result-meta">${product.count} terugbetaling(en)</div>
                </div>
            `;
        });
        html += '</div>';
    }

    searchResultsDiv.innerHTML = html;
    searchResultsDiv.style.display = 'block';
}

// Select search result
function selectSearchResult(type, value) {
    const searchInput = document.getElementById('search-input');
    const searchResultsDiv = document.getElementById('unified-search-results');

    // Set search query based on type
    searchQuery = value.toLowerCase();
    searchInput.value = value;

    // Hide search results
    searchResultsDiv.style.display = 'none';

    // Render filtered table
    renderTable();
}

// Get filtered data
function getFilteredData() {
    let filteredData = terugbetalingenData;

    // Status filter
    if (currentFilter !== 'alle') {
        filteredData = filteredData.filter(item => item.status === currentFilter);
    }

    // Search filter
    if (searchQuery.length > 0) {
        filteredData = filteredData.filter(item => {
            return item.ouder.toLowerCase().includes(searchQuery) ||
                   item.leerling.toLowerCase().includes(searchQuery) ||
                   item.bijdrage.toLowerCase().includes(searchQuery);
        });
    }

    return filteredData;
}

// Render table
function renderTable() {
    const tbody = document.querySelector('.data-table tbody');
    const filteredData = getFilteredData();

    if (filteredData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align: center; padding: 24px;">Geen terugbetalingen gevonden</td></tr>';
        return;
    }

    tbody.innerHTML = filteredData.map(item => {
        const isChecked = selectedTerugbetalingen.has(item.id);

        return `
            <tr>
                <td>
                    <label class="table-checkbox-label">
                        <input type="checkbox"
                               class="row-checkbox"
                               data-id="${item.id}"
                               ${isChecked ? 'checked' : ''}
                               onchange="handleCheckboxChange('${item.id}')">
                    </label>
                </td>
                <td>${item.ouder}</td>
                <td>${item.bijdrage}</td>
                <td><span class="type-badge type-${item.actietype}">${getActietypeLabel(item.actietype)}</span></td>
                <td>${item.ontvanger}</td>
                <td style="color: var(--danger-600, #dc2626); font-weight: 600; white-space: nowrap;">-€${item.bedrag.toFixed(2)}</td>
                <td><span class="status-badge status-${item.status}">${getStatusLabel(item.status)}</span></td>
                <td>${item.terugbetalingsdatum ? formatDate(item.terugbetalingsdatum) : '-'}</td>
                <td>
                    <div class="actions-dropdown" data-terugbetaling-id="${item.id}">
                        <button class="actions-toggle" aria-label="Acties voor ${item.ouder}" aria-haspopup="true" aria-expanded="false">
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
        `;
    }).join('');

    // Initialize actions dropdowns after rendering
    initializeActionsDropdowns();
}

// Get actietype label
function getActietypeLabel(actietype) {
    const labels = {
        'annulering': 'Annulering',
        'bedrag_verlagen': 'Bedrag Verlagen',
        'individueel': 'Individueel'
    };
    return labels[actietype] || actietype;
}

// Get status label
function getStatusLabel(status) {
    const labels = {
        'in_afwachting': 'In Afwachting',
        'goedgekeurd': 'Goedgekeurd',
        'uitgevoerd': 'Uitgevoerd',
        'afgewezen': 'Afgewezen'
    };
    return labels[status] || status;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('nl-NL', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

// Get available actions for a terugbetaling (MODERN PATTERN)
function getAvailableActions(item) {
    const currentUser = 'FIN-001'; // Simulated logged-in user
    const canApprove = item.aanvrager.id !== currentUser && item.status === 'in_afwachting';
    const actions = [];

    // Details Bekijken - always available
    actions.push({
        id: 'details',
        label: 'Details Bekijken',
        hasChevron: true,
        group: 'main'
    });

    // Approval actions - only for 'in_afwachting' status
    if (item.status === 'in_afwachting') {
        if (canApprove) {
            actions.push({
                id: 'goedkeuren',
                label: 'Terugbetaling Accorderen',
                hasChevron: false,
                group: 'approval'
            });
            actions.push({
                id: 'afwijzen',
                label: 'Afwijzen',
                hasChevron: false,
                group: 'approval',
                isDestructive: true
            });
        } else {
            // Disabled actions when user is the requester
            actions.push({
                id: 'goedkeuren-disabled',
                label: 'Terugbetaling Accorderen',
                hasChevron: false,
                group: 'approval',
                disabled: true,
                disabledReason: 'Je kunt je eigen aanvraag niet accorderen'
            });
            actions.push({
                id: 'afwijzen-disabled',
                label: 'Afwijzen',
                hasChevron: false,
                group: 'approval',
                disabled: true,
                disabledReason: 'Je kunt je eigen aanvraag niet afwijzen'
            });
        }
    }

    return actions;
}

// Build dropdown menu HTML (MODERN PATTERN - matching Bijdrage Overzicht)
function buildDropdownMenu(actions) {
    if (actions.length === 0) {
        return '<div class="actions-menu-item" style="opacity: 0.5; cursor: default;">Geen acties beschikbaar</div>';
    }

    let html = '';
    let currentGroup = null;

    actions.forEach((action, index) => {
        // Add separator between groups
        if (currentGroup && currentGroup !== action.group) {
            html += '<div class="actions-separator"></div>';
        }
        currentGroup = action.group;

        // Build menu item
        const chevron = action.hasChevron ? '<span class="item-chevron">›</span>' : '';
        const destructiveClass = action.isDestructive ? ' destructive' : '';
        const disabledClass = action.disabled ? ' disabled' : '';

        html += `
            <button class="actions-menu-item${destructiveClass}${disabledClass}"
                    data-action="${action.id}"
                    ${action.disabled ? 'disabled title="' + action.disabledReason + '"' : ''}
                    role="menuitem">
                <span class="item-text">${action.label}</span>
                ${chevron}
            </button>
        `;
    });

    return html;
}

// Handle checkbox change
function handleCheckboxChange(id) {
    if (selectedTerugbetalingen.has(id)) {
        selectedTerugbetalingen.delete(id);
    } else {
        selectedTerugbetalingen.add(id);
    }

    updateBulkActionsVisibility();
    updateSelectAllCheckbox();
}

// Handle select all
function handleSelectAll(checked) {
    const filteredData = getFilteredData();

    if (checked) {
        filteredData.forEach(item => selectedTerugbetalingen.add(item.id));
    } else {
        filteredData.forEach(item => selectedTerugbetalingen.delete(item.id));
    }

    renderTable();
    updateBulkActionsVisibility();
}

// Update select all checkbox
function updateSelectAllCheckbox() {
    const selectAllCheckbox = document.getElementById('select-all-checkbox');
    const filteredData = getFilteredData();
    const allSelected = filteredData.length > 0 && filteredData.every(item => selectedTerugbetalingen.has(item.id));

    if (selectAllCheckbox) {
        selectAllCheckbox.checked = allSelected;
    }
}

// Update bulk actions visibility - Only show when 2 or more items are selected
function updateBulkActionsVisibility() {
    const bulkActionsRow = document.getElementById('bulk-actions-row');
    const selectedCount = document.getElementById('bulk-selection-count');

    if (!bulkActionsRow) return;

    // ✅ FIXED: Only show bulk actions when 2 or more items are selected
    if (selectedTerugbetalingen.size >= 2) {
        bulkActionsRow.style.display = 'table-row';
        if (selectedCount) {
            selectedCount.textContent = `${selectedTerugbetalingen.size} terugbetaling${selectedTerugbetalingen.size > 1 ? 'en' : ''} geselecteerd`;
        }
    } else {
        bulkActionsRow.style.display = 'none';
    }
}

// Handle bulk approve
function handleBulkGoedkeuren() {
    if (selectedTerugbetalingen.size === 0) return;

    const currentUser = 'FIN-001';
    const terugbetalingen = Array.from(selectedTerugbetalingen)
        .map(id => terugbetalingenData.find(t => t.id === id))
        .filter(t => t);

    // Check if any are own submissions
    const cannotApprove = terugbetalingen.filter(t => t.aanvrager.id === currentUser || t.status !== 'in_afwachting');

    if (cannotApprove.length > 0) {
        alert(`Let op: ${cannotApprove.length} terugbetaling(en) kunnen niet worden goedgekeurd omdat:\n- Je je eigen aanvraag niet kunt goedkeuren\n- De status niet "In Afwachting" is`);
        return;
    }

    const count = terugbetalingen.length;
    if (confirm(`Weet je zeker dat je ${count} terugbetaling(en) wilt goedkeuren?\n\nNa goedkeuring worden de terugbetalingen verwerkt en ontvangen de ouders een notificatie.`)) {
        // Update all selected terugbetalingen
        terugbetalingen.forEach(t => {
            t.status = 'goedgekeurd';
            t.goedkeurder = { id: 'FIN-001', naam: 'Financieel Admin' };
        });

        // Show toast
        showToast(`${count} terugbetaling(en) goedgekeurd`, 'success');

        // Clear selection
        selectedTerugbetalingen.clear();

        // Update table
        updateFilterCounts();
        renderTable();
        updateBulkActionsVisibility();
    }
}

// Handle bulk reject
function handleBulkAfwijzen() {
    if (selectedTerugbetalingen.size === 0) return;

    const currentUser = 'FIN-001';
    const terugbetalingen = Array.from(selectedTerugbetalingen)
        .map(id => terugbetalingenData.find(t => t.id === id))
        .filter(t => t);

    // Check if any are own submissions
    const cannotReject = terugbetalingen.filter(t => t.aanvrager.id === currentUser || t.status !== 'in_afwachting');

    if (cannotReject.length > 0) {
        alert(`Let op: ${cannotReject.length} terugbetaling(en) kunnen niet worden afgewezen omdat:\n- Je je eigen aanvraag niet kunt afwijzen\n- De status niet "In Afwachting" is`);
        return;
    }

    const reden = prompt('Geef een reden voor afwijzing:');
    if (!reden || reden.trim().length === 0) return;

    const count = terugbetalingen.length;

    // Update all selected terugbetalingen
    terugbetalingen.forEach(t => {
        t.status = 'afgewezen';
        t.goedkeurder = { id: 'FIN-001', naam: 'Financieel Admin' };
        t.afwijzingsreden = reden.trim();
    });

    // Show toast
    showToast(`${count} terugbetaling(en) afgewezen`, 'success');

    // Clear selection
    selectedTerugbetalingen.clear();

    // Update table
    updateFilterCounts();
    renderTable();
    updateBulkActionsVisibility();
}

// Open review modal
function openReviewModal(id) {
    const terugbetaling = terugbetalingenData.find(t => t.id === id);
    if (!terugbetaling) return;

    const modalOverlay = document.getElementById('review-modal-overlay');
    const modalBody = document.getElementById('review-modal-body');

    if (!modalOverlay || !modalBody) {
        console.error('Review modal elements not found');
        return;
    }

    // Build modal content
    const currentUser = 'FIN-001'; // Simulated logged-in user
    const canApprove = terugbetaling.aanvrager.id !== currentUser && terugbetaling.status === 'in_afwachting';

    modalBody.innerHTML = `
        <div class="info-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-bottom: 24px;">
            <div class="info-item">
                <span class="info-label" style="display: block; font-size: 0.875rem; color: var(--gray-600); margin-bottom: 4px;">Product</span>
                <span class="info-value" style="display: block; font-weight: 600;">${terugbetaling.bijdrage}</span>
            </div>
            <div class="info-item">
                <span class="info-label" style="display: block; font-size: 0.875rem; color: var(--gray-600); margin-bottom: 4px;">Type</span>
                <span class="info-value"><span class="type-badge type-${terugbetaling.actietype}">${getActietypeLabel(terugbetaling.actietype)}</span></span>
            </div>
            <div class="info-item">
                <span class="info-label" style="display: block; font-size: 0.875rem; color: var(--gray-600); margin-bottom: 4px;">Bedrag</span>
                <span class="info-value" style="display: block; font-weight: 600; color: var(--danger-600);">-€${terugbetaling.bedrag.toFixed(2)}</span>
            </div>
            <div class="info-item">
                <span class="info-label" style="display: block; font-size: 0.875rem; color: var(--gray-600); margin-bottom: 4px;">Status</span>
                <span class="info-value"><span class="status-badge status-${terugbetaling.status}">${getStatusLabel(terugbetaling.status)}</span></span>
            </div>
            <div class="info-item">
                <span class="info-label" style="display: block; font-size: 0.875rem; color: var(--gray-600); margin-bottom: 4px;">Ouder</span>
                <span class="info-value" style="display: block; font-weight: 600;">${terugbetaling.ouder}</span>
            </div>
            <div class="info-item">
                <span class="info-label" style="display: block; font-size: 0.875rem; color: var(--gray-600); margin-bottom: 4px;">Leerling</span>
                <span class="info-value" style="display: block; font-weight: 600;">${terugbetaling.leerling}</span>
            </div>
            <div class="info-item">
                <span class="info-label" style="display: block; font-size: 0.875rem; color: var(--gray-600); margin-bottom: 4px;">Ontvanger</span>
                <span class="info-value" style="display: block; font-weight: 600;">${terugbetaling.ontvanger}</span>
            </div>
            <div class="info-item">
                <span class="info-label" style="display: block; font-size: 0.875rem; color: var(--gray-600); margin-bottom: 4px;">Aanvrager</span>
                <span class="info-value" style="display: block; font-weight: 600;">${terugbetaling.aanvrager.naam}</span>
            </div>
            ${terugbetaling.goedkeurder ? `
                <div class="info-item">
                    <span class="info-label" style="display: block; font-size: 0.875rem; color: var(--gray-600); margin-bottom: 4px;">Goedgekeurd door</span>
                    <span class="info-value" style="display: block; font-weight: 600;">${terugbetaling.goedkeurder.naam}</span>
                </div>
            ` : ''}
            <div class="info-item">
                <span class="info-label" style="display: block; font-size: 0.875rem; color: var(--gray-600); margin-bottom: 4px;">Terugbetalingsdatum</span>
                <span class="info-value" style="display: block; font-weight: 600;">${terugbetaling.terugbetalingsdatum ? formatDate(terugbetaling.terugbetalingsdatum) : 'Nog niet uitgevoerd'}</span>
            </div>
        </div>

        <div style="margin-bottom: 24px;">
            <h4 style="font-size: 0.875rem; color: var(--gray-600); margin-bottom: 8px;">Reden</h4>
            <div style="background: var(--gray-50); padding: 12px; border-radius: 8px; border: 1px solid var(--gray-200);">
                <p style="margin: 0;">${terugbetaling.reden}</p>
            </div>
        </div>

        ${terugbetaling.afwijzingsreden ? `
            <div style="margin-bottom: 24px;">
                <h4 style="font-size: 0.875rem; color: var(--danger-600); margin-bottom: 8px;">Reden afwijzing</h4>
                <div style="background: var(--danger-50); padding: 12px; border-radius: 8px; border: 1px solid var(--danger-200);">
                    <p style="margin: 0; color: var(--danger-700);">${terugbetaling.afwijzingsreden}</p>
                </div>
            </div>
        ` : ''}

        ${terugbetaling.status === 'in_afwachting' && canApprove ? `
            <div style="display: flex; gap: 12px; margin-top: 24px;">
                <button class="btn-primary" onclick="handleGoedkeuren('${terugbetaling.id}'); closeReviewModal();" style="flex: 1;">
                    Goedkeuren
                </button>
                <button class="btn-danger" onclick="handleAfwijzen('${terugbetaling.id}'); closeReviewModal();" style="flex: 1;">
                    Afwijzen
                </button>
            </div>
        ` : ''}
    `;

    modalOverlay.style.display = 'flex';

    // Close all dropdowns
    closeAllDropdowns();
}

// Close review modal
function closeReviewModal() {
    const modalOverlay = document.getElementById('review-modal-overlay');
    if (modalOverlay) {
        modalOverlay.style.display = 'none';
    }
}

// Handle approve
function handleGoedkeuren(id) {
    const terugbetaling = terugbetalingenData.find(t => t.id === id);
    if (!terugbetaling) return;

    if (confirm(`Weet je zeker dat je deze terugbetaling wilt goedkeuren?\n\nOuder: ${terugbetaling.ouder}\nBedrag: -€${terugbetaling.bedrag.toFixed(2)}\n\nNa goedkeuring wordt de terugbetaling verwerkt en ontvangt de ouder een notificatie.`)) {
        // Update status
        terugbetaling.status = 'goedgekeurd';
        terugbetaling.goedkeurder = { id: 'FIN-001', naam: 'Financieel Admin' };

        // Show toast
        showToast(`Terugbetaling goedgekeurd voor ${terugbetaling.ouder}`, 'success');

        // Update table
        updateFilterCounts();
        renderTable();
    }

    // Close all dropdowns
    document.querySelectorAll('.actions-dropdown').forEach(dropdown => {
        const menu = dropdown.querySelector('.actions-menu');
        const toggle = dropdown.querySelector('.actions-toggle');
        if (menu) menu.style.display = 'none';
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
}

// Handle reject
function handleAfwijzen(id) {
    const terugbetaling = terugbetalingenData.find(t => t.id === id);
    if (!terugbetaling) return;

    const reden = prompt('Geef een reden voor afwijzing:');
    if (!reden || reden.trim().length === 0) return;

    // Update status
    terugbetaling.status = 'afgewezen';
    terugbetaling.goedkeurder = { id: 'FIN-001', naam: 'Financieel Admin' };
    terugbetaling.afwijzingsreden = reden.trim();

    // Show toast
    showToast(`Terugbetaling afgewezen voor ${terugbetaling.ouder}`, 'success');

    // Update table
    updateFilterCounts();
    renderTable();

    // Close all dropdowns
    document.querySelectorAll('.actions-dropdown').forEach(dropdown => {
        const menu = dropdown.querySelector('.actions-menu');
        const toggle = dropdown.querySelector('.actions-toggle');
        if (menu) menu.style.display = 'none';
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
}

// ========================================
// DROPDOWN FUNCTIONS (COPIED FROM BIJDRAGE-OVERZICHT)
// ========================================

// Toggle dropdown
function toggleDropdown(dropdown, toggle, menu) {
    const isOpen = menu.classList.contains('show');

    if (isOpen) {
        closeDropdown(dropdown, toggle, menu);
    } else {
        // Close all other dropdowns first
        closeAllDropdowns();

        // Open this one
        menu.classList.add('show');
        toggle.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
    }
}

// Close dropdown
function closeDropdown(dropdown, toggle, menu) {
    menu.classList.remove('show');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
}

// Close all dropdowns
function closeAllDropdowns() {
    document.querySelectorAll('.actions-dropdown').forEach(dropdown => {
        const toggle = dropdown.querySelector('.actions-toggle');
        const menu = dropdown.querySelector('.actions-menu');
        if (toggle && menu) {
            closeDropdown(dropdown, toggle, menu);
        }
    });
}

// Initialize actions dropdowns (MODERN PATTERN - matching Bijdrage Overzicht)
function initializeActionsDropdowns() {
    const dropdowns = document.querySelectorAll('.actions-dropdown');

    dropdowns.forEach(dropdown => {
        const terugbetalingId = dropdown.dataset.terugbetalingId;
        const terugbetaling = terugbetalingenData.find(t => t.id === terugbetalingId);

        if (!terugbetaling) return;

        // Get actions for this terugbetaling
        const actions = getAvailableActions(terugbetaling);

        // Populate menu
        const menu = dropdown.querySelector('.actions-menu');
        menu.innerHTML = buildDropdownMenu(actions);

        // Setup toggle button
        const toggle = dropdown.querySelector('.actions-toggle');

        // Remove old listener by cloning
        const newToggle = toggle.cloneNode(true);
        toggle.parentNode.replaceChild(newToggle, toggle);

        // Toggle dropdown on click
        newToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleDropdown(dropdown, newToggle, menu);
        });

        // Add action handlers
        const menuItems = menu.querySelectorAll('.actions-menu-item[data-action]');
        menuItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const actionId = item.dataset.action;
                handleDropdownAction(actionId, terugbetaling);
                closeDropdown(dropdown, newToggle, menu);
            });
        });
    });
}

// Handle dropdown actions (MODERN PATTERN)
function handleDropdownAction(actionId, terugbetaling) {
    console.log(`Action: ${actionId}`, terugbetaling);

    switch (actionId) {
        case 'details':
            openReviewModal(terugbetaling.id);
            break;

        case 'goedkeuren':
            handleGoedkeuren(terugbetaling.id);
            break;

        case 'afwijzen':
            handleAfwijzen(terugbetaling.id);
            break;

        default:
            console.log(`Unknown or disabled action: ${actionId}`);
    }
}

// Global click handler for closing all dropdowns when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('.actions-dropdown')) {
        closeAllDropdowns();
    }
});

// Initialize bulk actions - MODERN PATTERN
function initializeBulkActions() {
    const bulkDropdown = document.getElementById('bulk-actions-dropdown');
    const bulkActionsMenu = document.querySelector('#bulk-actions-dropdown .actions-menu');
    const bulkActionsToggle = document.querySelector('#bulk-actions-dropdown .actions-toggle');
    const clearButton = document.getElementById('btn-clear-selection');

    // Define bulk actions
    const bulkActions = [
        {
            id: 'bulk-goedkeuren',
            label: 'Goedkeuren',
            hasChevron: false,
            group: 'approval'
        },
        {
            id: 'bulk-afwijzen',
            label: 'Afwijzen',
            hasChevron: false,
            group: 'approval',
            isDestructive: true
        }
    ];

    // Populate menu
    if (bulkActionsMenu) {
        bulkActionsMenu.innerHTML = buildDropdownMenu(bulkActions);
    }

    // Remove old listener by cloning
    if (bulkActionsToggle && bulkActionsMenu && bulkDropdown) {
        const newToggle = bulkActionsToggle.cloneNode(true);
        bulkActionsToggle.parentNode.replaceChild(newToggle, bulkActionsToggle);

        // Setup toggle button
        newToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleDropdown(bulkDropdown, newToggle, bulkActionsMenu);
        });

        // Add action handlers to menu items
        const menuItems = bulkActionsMenu.querySelectorAll('.actions-menu-item[data-action]');
        menuItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const actionId = item.dataset.action;
                handleBulkAction(actionId);
                closeDropdown(bulkDropdown, newToggle, bulkActionsMenu);
            });
        });
    }

    // Clear button handler
    if (clearButton) {
        clearButton.onclick = null; // Remove old handler
        clearButton.onclick = function() {
            selectedTerugbetalingen.clear();
            renderTable();
            updateBulkActionsVisibility();
        };
    }
}

// Handle bulk actions
function handleBulkAction(actionId) {
    switch(actionId) {
        case 'bulk-goedkeuren':
            handleBulkGoedkeuren();
            break;
        case 'bulk-afwijzen':
            handleBulkAfwijzen();
            break;
        default:
            console.warn('Unknown bulk action:', actionId);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeFilters();
    initializeSearch();
    initializeBulkActions();
    renderTable();
    updateBulkActionsVisibility();

    // Add select-all checkbox listener
    const selectAllCheckbox = document.getElementById('select-all-checkbox');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function(e) {
            handleSelectAll(e.target.checked);
        });
    }
});

// ========================================
// NIEUWE TERUGBETALING MODAL FUNCTIONS
// ========================================

let selectedPayment = null;
let paymentSearchQuery = '';

// Open new refund modal
function openNewRefundModal() {
    const modal = document.getElementById('nieuwe-terugbetaling-modal-overlay');
    modal.style.display = 'flex';

    // Reset form
    resetRefundForm();

    // Load all paid payments
    renderPaymentsTable();
}

// Close new refund modal
function closeNewRefundModal() {
    const modal = document.getElementById('nieuwe-terugbetaling-modal-overlay');
    modal.style.display = 'none';

    // Reset form
    resetRefundForm();
}

// Reset refund form
function resetRefundForm() {
    selectedPayment = null;
    paymentSearchQuery = '';

    document.getElementById('payment-search').value = '';
    document.querySelector('input[name="refund-type"][value="volledig"]').checked = true;
    document.getElementById('refund-amount').value = '';
    document.getElementById('refund-actietype').value = '';
    document.getElementById('refund-ontvanger').value = '';
    document.getElementById('refund-reden').value = '';

    // Clear error messages
    document.getElementById('refund-amount-error').textContent = '';
    document.getElementById('refund-reden-error').textContent = '';
    document.getElementById('refund-reden-count').textContent = '0 / 500';

    renderPaymentsTable();
}

// Search payments
function searchPayments() {
    const searchInput = document.getElementById('payment-search');
    paymentSearchQuery = searchInput.value.toLowerCase().trim();
    renderPaymentsTable();
}

// Render payments table
function renderPaymentsTable() {
    const tbody = document.getElementById('payments-table-body');

    // Filter payments (only betaald status)
    let filteredPayments = betalingenData.filter(payment => payment.status === 'betaald');

    // Apply search filter
    if (paymentSearchQuery.length > 0) {
        filteredPayments = filteredPayments.filter(payment => {
            return payment.ouder.toLowerCase().includes(paymentSearchQuery) ||
                   payment.leerling.toLowerCase().includes(paymentSearchQuery) ||
                   payment.bijdrage.toLowerCase().includes(paymentSearchQuery);
        });
    }

    if (filteredPayments.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 24px;">Geen betaalde betalingen gevonden</td></tr>';
        return;
    }

    tbody.innerHTML = filteredPayments.map(payment => {
        const isSelected = selectedPayment && selectedPayment.id === payment.id;

        return `
            <tr onclick="selectPayment('${payment.id}')" style="cursor: pointer; ${isSelected ? 'background: var(--primary-50, #f0f4ff);' : ''}">
                <td>
                    <label class="radio-label" style="margin: 0;">
                        <input type="radio" name="selected-payment" value="${payment.id}" ${isSelected ? 'checked' : ''}>
                    </label>
                </td>
                <td>${payment.ouder}</td>
                <td>${payment.leerling}</td>
                <td>${payment.bijdrage}</td>
                <td style="font-weight: 600;">€${payment.betaald.toFixed(2)}</td>
                <td>${formatDate(payment.betalingsdatum)}</td>
            </tr>
        `;
    }).join('');
}

// Select payment
function selectPayment(paymentId) {
    selectedPayment = betalingenData.find(p => p.id === paymentId);
    renderPaymentsTable();

    // Auto-fill amount if volledig is selected
    const refundType = document.querySelector('input[name="refund-type"]:checked').value;
    if (refundType === 'volledig' && selectedPayment) {
        document.getElementById('refund-amount').value = selectedPayment.betaald.toFixed(2);
    }
}

// Handle refund type change
function handleRefundTypeChange() {
    const refundType = document.querySelector('input[name="refund-type"]:checked').value;
    const amountInput = document.getElementById('refund-amount');

    if (refundType === 'volledig' && selectedPayment) {
        amountInput.value = selectedPayment.betaald.toFixed(2);
        amountInput.readOnly = true;
    } else {
        amountInput.readOnly = false;
        if (refundType === 'gedeeltelijk') {
            amountInput.value = '';
        }
    }

    validateRefundAmount();
}

// Validate refund amount
function validateRefundAmount() {
    const amountInput = document.getElementById('refund-amount');
    const errorSpan = document.getElementById('refund-amount-error');
    const amount = parseFloat(amountInput.value);

    if (!amountInput.value || isNaN(amount)) {
        errorSpan.textContent = 'Bedrag is verplicht';
        return false;
    }

    if (amount <= 0) {
        errorSpan.textContent = 'Bedrag moet groter zijn dan 0';
        return false;
    }

    if (selectedPayment && amount > selectedPayment.betaald) {
        errorSpan.textContent = `Bedrag mag niet hoger zijn dan €${selectedPayment.betaald.toFixed(2)}`;
        return false;
    }

    errorSpan.textContent = '';
    return true;
}

// Validate refund reason
function validateRefundReason() {
    const redenTextarea = document.getElementById('refund-reden');
    const errorSpan = document.getElementById('refund-reden-error');
    const charCount = document.getElementById('refund-reden-count');
    const reden = redenTextarea.value.trim();

    charCount.textContent = `${reden.length} / 500`;

    if (reden.length < 10) {
        errorSpan.textContent = 'Reden moet minimaal 10 karakters bevatten';
        return false;
    }

    if (reden.length > 500) {
        errorSpan.textContent = 'Reden mag maximaal 500 karakters bevatten';
        return false;
    }

    errorSpan.textContent = '';
    return true;
}

// Submit new refund
function submitNewRefund() {
    // Validate all fields
    let isValid = true;

    // Check if payment is selected
    if (!selectedPayment) {
        showToast('Selecteer eerst een betaling', 'error');
        isValid = false;
    }

    // Validate amount
    if (!validateRefundAmount()) {
        isValid = false;
    }

    // Validate actietype
    const actietype = document.getElementById('refund-actietype').value;
    if (!actietype) {
        showToast('Selecteer een actietype', 'error');
        isValid = false;
    }

    // Validate ontvanger
    const ontvanger = document.getElementById('refund-ontvanger').value;
    if (!ontvanger) {
        showToast('Selecteer een ontvanger', 'error');
        isValid = false;
    }

    // Validate reason
    if (!validateRefundReason()) {
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // Create new refund
    const newRefund = {
        id: `REF-${String(terugbetalingenData.length + 1).padStart(3, '0')}`,
        ouder: selectedPayment.ouder,
        leerling: selectedPayment.leerling,
        bijdrage: selectedPayment.bijdrage,
        actietype: actietype,
        ontvanger: ontvanger,
        bedrag: parseFloat(document.getElementById('refund-amount').value),
        status: 'in_afwachting',
        terugbetalingsdatum: null,
        aanvrager: { id: 'ADM-001', naam: 'Admin A' },
        reden: document.getElementById('refund-reden').value.trim()
    };

    // Add to terugbetalingenData
    terugbetalingenData.push(newRefund);

    // Close modal
    closeNewRefundModal();

    // Show success toast
    showToast(`Terugbetaling aangevraagd voor ${newRefund.ouder} - ${newRefund.bijdrage}`, 'success');

    // Switch to "In Afwachting" filter and refresh table
    currentFilter = 'in_afwachting';
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.classList.remove('active');
        if (chip.getAttribute('data-status') === 'in_afwachting') {
            chip.classList.add('active');
        }
    });

    // Update counts
    updateFilterCounts();

    // Render table
    renderTable();
}

// Update filter counts
function updateFilterCounts() {
    const counts = {
        alle: terugbetalingenData.length,
        in_afwachting: terugbetalingenData.filter(t => t.status === 'in_afwachting').length,
        goedgekeurd: terugbetalingenData.filter(t => t.status === 'goedgekeurd').length,
        uitgevoerd: terugbetalingenData.filter(t => t.status === 'uitgevoerd').length,
        afgewezen: terugbetalingenData.filter(t => t.status === 'afgewezen').length
    };

    document.getElementById('count-alle').textContent = counts.alle;
    document.getElementById('count-in-afwachting').textContent = counts.in_afwachting;
    document.getElementById('count-goedgekeurd').textContent = counts.goedgekeurd;
    document.getElementById('count-uitgevoerd').textContent = counts.uitgevoerd;
    document.getElementById('count-afgewezen').textContent = counts.afgewezen;

    // Update tab badge
    const tabBadge = document.querySelector('.tab-badge');
    if (tabBadge) {
        tabBadge.textContent = counts.in_afwachting;
    }
}

// Show toast notification
function showToast(message, type = 'success') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        position: fixed;
        top: 24px;
        right: 24px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        font-weight: 500;
        animation: slideIn 0.3s ease;
    `;

    // Add icon
    const icon = type === 'success' ? '✓' : '✕';
    toast.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 20px;">${icon}</span>
            <span>${message}</span>
        </div>
    `;

    // Add animation style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Add to body
    document.body.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('nieuwe-terugbetaling-modal-overlay');
    if (e.target === modal) {
        closeNewRefundModal();
    }
});

// ========================================
// TERUGBETALING DETAIL PANEL FUNCTIONS
// ========================================

// Open terugbetaling panel
function openTerugbetalingPanel(terugbetalingId, event) {
    // Prevent opening if clicking on checkbox or actions dropdown
    if (event && (event.target.closest('.table-checkbox-label') || event.target.closest('.actions-dropdown'))) {
        return;
    }

    const terugbetaling = terugbetalingenData.find(t => t.id === terugbetalingId);
    if (!terugbetaling) return;

    const panel = document.getElementById('terugbetaling-panel');
    const overlay = document.getElementById('terugbetaling-panel-overlay');
    const panelContent = document.getElementById('panel-content');

    // Set title
    document.getElementById('panel-terugbetaling-title').textContent = `${terugbetaling.ouder} - ${terugbetaling.bijdrage}`;

    // Build panel content
    const currentUser = 'FIN-001'; // Simulated logged-in user
    const canApprove = terugbetaling.aanvrager.id !== currentUser && terugbetaling.status === 'in_afwachting';

    panelContent.innerHTML = `
        <div class="panel-section">
            <h3 class="panel-section-title">Terugbetalingsgegevens</h3>
            <div class="info-grid">
                <div class="info-item">
                    <span class="info-label">Ouder</span>
                    <span class="info-value">${terugbetaling.ouder}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Leerling</span>
                    <span class="info-value">${terugbetaling.leerling}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Product</span>
                    <span class="info-value">${terugbetaling.bijdrage}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Actietype</span>
                    <span class="info-value"><span class="type-badge type-${terugbetaling.actietype}">${getActietypeLabel(terugbetaling.actietype)}</span></span>
                </div>
                <div class="info-item">
                    <span class="info-label">Bedrag</span>
                    <span class="info-value" style="color: var(--danger-600); font-weight: 600;">-€${terugbetaling.bedrag.toFixed(2)}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Ontvanger</span>
                    <span class="info-value">${terugbetaling.ontvanger}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Status</span>
                    <span class="info-value"><span class="status-badge status-${terugbetaling.status}">${getStatusLabel(terugbetaling.status)}</span></span>
                </div>
                <div class="info-item">
                    <span class="info-label">Datum</span>
                    <span class="info-value">${terugbetaling.terugbetalingsdatum ? formatDate(terugbetaling.terugbetalingsdatum) : '-'}</span>
                </div>
            </div>
        </div>

        <div class="panel-section">
            <h3 class="panel-section-title">Reden voor terugbetaling</h3>
            <div class="info-box">
                <p>${terugbetaling.reden}</p>
            </div>
        </div>

        <div class="panel-section">
            <h3 class="panel-section-title">Proces Details</h3>
            <div class="info-grid">
                <div class="info-item">
                    <span class="info-label">Aanvrager</span>
                    <span class="info-value">${terugbetaling.aanvrager.naam}</span>
                </div>
                ${terugbetaling.goedkeurder ? `
                    <div class="info-item">
                        <span class="info-label">Goedgekeurd door</span>
                        <span class="info-value">${terugbetaling.goedkeurder.naam}</span>
                    </div>
                ` : ''}
                ${terugbetaling.afwijzingsreden ? `
                    <div class="info-item" style="grid-column: 1 / -1;">
                        <span class="info-label">Reden afwijzing</span>
                        <div class="info-box" style="margin-top: 8px; background: var(--danger-50); border-color: var(--danger-200);">
                            <p style="color: var(--danger-700);">${terugbetaling.afwijzingsreden}</p>
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>

        ${terugbetaling.status === 'in_afwachting' ? `
            <div class="panel-actions">
                ${canApprove ? `
                    <button class="btn-primary" onclick="handlePanelGoedkeuren('${terugbetaling.id}')">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style="margin-right: 8px;">
                            <path d="M16.6666 5L7.49998 14.1667L3.33331 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        Terugbetaling Goedkeuren
                    </button>
                    <button class="btn-danger" onclick="handlePanelAfwijzen('${terugbetaling.id}')">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style="margin-right: 8px;">
                            <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        Afwijzen
                    </button>
                ` : `
                    <div class="info-banner" style="background: var(--warning-50); border: 1px solid var(--warning-200); padding: 12px; border-radius: 8px; margin-bottom: 16px;">
                        <p style="color: var(--warning-700); margin: 0; font-size: 0.875rem;">
                            <strong>Let op:</strong> Je kunt je eigen aanvraag niet accorderen of afwijzen.
                        </p>
                    </div>
                `}
            </div>
        ` : ''}
    `;

    // Show panel
    overlay.classList.add('show');
    setTimeout(() => panel.classList.add('show'), 10);
}

// Close terugbetaling panel
function closeTerugbetalingPanel() {
    const panel = document.getElementById('terugbetaling-panel');
    const overlay = document.getElementById('terugbetaling-panel-overlay');

    panel.classList.remove('show');
    setTimeout(() => overlay.classList.remove('show'), 300);
}

// Handle goedkeuren from panel
function handlePanelGoedkeuren(id) {
    const terugbetaling = terugbetalingenData.find(t => t.id === id);
    if (!terugbetaling) return;

    if (confirm(`Weet je zeker dat je deze terugbetaling wilt goedkeuren?\n\nOuder: ${terugbetaling.ouder}\nBedrag: -€${terugbetaling.bedrag.toFixed(2)}\n\nNa goedkeuring wordt de terugbetaling verwerkt en ontvangt de ouder een notificatie.`)) {
        // Update status
        terugbetaling.status = 'goedgekeurd';
        terugbetaling.goedkeurder = { id: 'FIN-001', naam: 'Financieel Admin' };

        // Close panel
        closeTerugbetalingPanel();

        // Show toast
        showToast(`Terugbetaling goedgekeurd voor ${terugbetaling.ouder}`, 'success');

        // Update table
        updateFilterCounts();
        renderTable();
    }
}

// Handle afwijzen from panel
function handlePanelAfwijzen(id) {
    const terugbetaling = terugbetalingenData.find(t => t.id === id);
    if (!terugbetaling) return;

    const reden = prompt('Geef een reden voor afwijzing:');
    if (!reden || reden.trim().length === 0) return;

    // Update status
    terugbetaling.status = 'afgewezen';
    terugbetaling.goedkeurder = { id: 'FIN-001', naam: 'Financieel Admin' };
    terugbetaling.afwijzingsreden = reden.trim();

    // Close panel
    closeTerugbetalingPanel();

    // Show toast
    showToast(`Terugbetaling afgewezen voor ${terugbetaling.ouder}`, 'success');

    // Update table
    updateFilterCounts();
    renderTable();
}

// Initialize panel close button and review modal close button
document.addEventListener('DOMContentLoaded', function() {
    const closeBtn = document.getElementById('panel-close-btn');
    const overlay = document.getElementById('terugbetaling-panel-overlay');

    if (closeBtn) {
        closeBtn.addEventListener('click', closeTerugbetalingPanel);
    }

    if (overlay) {
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                closeTerugbetalingPanel();
            }
        });
    }

    // Review modal close button
    const reviewModalCloseBtn = document.getElementById('review-modal-close');
    const reviewModalOverlay = document.getElementById('review-modal-overlay');

    if (reviewModalCloseBtn) {
        reviewModalCloseBtn.addEventListener('click', closeReviewModal);
    }

    if (reviewModalOverlay) {
        reviewModalOverlay.addEventListener('click', function(e) {
            if (e.target === reviewModalOverlay) {
                closeReviewModal();
            }
        });
    }
});

// Initialize Date Range Filter
let dateRangeStartDate = null;
let dateRangeEndDate = null;

const dateRangeFilter = new DateRangeFilter({
    triggerSelector: '#date-range-trigger',
    modalSelector: '#date-range-modal',
    onApply: (startDate, endDate) => {
        dateRangeStartDate = startDate;
        dateRangeEndDate = endDate;
        renderTable();
    },
    defaultLabel: 'Terugbetalingsdatum'
});
