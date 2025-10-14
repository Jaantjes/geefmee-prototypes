// Betalingen Beheren - Modular Version - Feature Logic

// Dummy data for betalingen
const betalingenData = [
    {
        id: 'PAY-001',
        ouder: 'Van der Berg, Jan',
        leerling: 'Lisa van der Berg',
        bijdrage: 'Werkweek Rome',
        betaler: 'Ouder',
        totaal: 450.00,
        betaald: 150.00,
        status: 'onderweg',
        termijn_current: 2,
        termijn_totaal: 5,
        betalingsdatum: null,
        klas: '4A',
        periode: 'Q1 2024',
        rekening: 'nl91abna',
        betalingsmethode: 'SEPA Incasso'
    },
    {
        id: 'PAY-002',
        ouder: 'Jansen, Marie',
        leerling: 'Tom Jansen',
        bijdrage: 'Laptop 2024',
        betaler: 'Stichting Leergeld',
        totaal: 800.00,
        betaald: 800.00,
        status: 'betaald',
        termijn_current: 1,
        termijn_totaal: 1,
        betalingsdatum: '2024-03-10',
        klas: '4B',
        periode: 'Q1 2024',
        rekening: 'nl91abna',
        betalingsmethode: 'Handmatige Overboeking'
    },
    {
        id: 'PAY-003',
        ouder: 'De Vries, Peter',
        leerling: 'Emma de Vries',
        bijdrage: 'Schoolreis Parijs',
        betaler: 'Ouder',
        totaal: 350.00,
        betaald: 0.00,
        status: 'openstaand',
        termijn_current: 0,
        termijn_totaal: 3,
        betalingsdatum: null,
        klas: '5A',
        periode: 'Q1 2024',
        rekening: 'nl12rabo',
        betalingsmethode: 'iDEAL'
    },
    {
        id: 'PAY-004',
        ouder: 'Bakker, Linda',
        leerling: 'Sophie Bakker',
        bijdrage: 'Algemene Bijdrage',
        betaler: 'Ouder',
        totaal: 150.00,
        betaald: 0.00,
        status: 'mislukt',
        termijn_current: 0,
        termijn_totaal: 1,
        betalingsdatum: null,
        klas: '4A',
        periode: 'Q1 2024',
        rekening: 'nl91abna',
        betalingsmethode: 'SEPA Incasso'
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
        termijn_current: 5,
        termijn_totaal: 5,
        betalingsdatum: '2024-02-28',
        klas: '4A',
        periode: 'Q1 2024',
        rekening: 'nl91abna',
        betalingsmethode: 'iDEAL'
    },
    {
        id: 'PAY-006',
        ouder: 'Hendriks, Anna',
        leerling: 'Max Hendriks',
        bijdrage: 'Laptop 2024',
        betaler: 'Ouder',
        totaal: 800.00,
        betaald: 400.00,
        status: 'onderweg',
        termijn_current: 2,
        termijn_totaal: 4,
        betalingsdatum: null,
        klas: '5B',
        periode: 'Q1 2024',
        rekening: 'nl12rabo',
        betalingsmethode: 'SEPA Incasso'
    },
    {
        id: 'PAY-007',
        ouder: 'Mulder, Frank',
        leerling: 'Nina Mulder',
        bijdrage: 'Schoolreis Parijs',
        betaler: 'Ouder',
        totaal: 350.00,
        betaald: 0.00,
        status: 'openstaand',
        termijn_current: 0,
        termijn_totaal: 3,
        betalingsdatum: null,
        klas: '5A',
        periode: 'Q1 2024',
        rekening: 'nl12rabo',
        betalingsmethode: 'iDEAL'
    },
    {
        id: 'PAY-008',
        ouder: 'Peters, Sandra',
        leerling: 'Tim Peters',
        bijdrage: 'Werkweek Rome',
        betaler: 'Rabobank Nederland',
        totaal: 450.00,
        betaald: 300.00,
        status: 'onderweg',
        termijn_current: 3,
        termijn_totaal: 5,
        datum: '2024-03-08',
        klas: '4B',
        periode: 'Q1 2024',
        rekening: 'nl91abna',
        betalingsmethode: 'Handmatige Overboeking'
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
        termijn_current: 1,
        termijn_totaal: 1,
        datum: '2024-02-20',
        klas: '3A',
        periode: 'Q1 2024',
        rekening: 'nl12rabo',
        betalingsmethode: 'iDEAL'
    },
    {
        id: 'PAY-010',
        ouder: 'Vermeulen, Paula',
        leerling: 'Kevin Vermeulen',
        bijdrage: 'Examentraining 2024',
        betaler: 'Ouder',
        totaal: 280.00,
        betaald: 0.00,
        status: 'openstaand',
        termijn_current: 0,
        termijn_totaal: 2,
        datum: '2024-03-25',
        klas: '5A',
        periode: 'Q1 2024',
        rekening: 'nl91abna',
        betalingsmethode: 'SEPA Incasso'
    },
    {
        id: 'PAY-011',
        ouder: 'Koster, Henk',
        leerling: 'Julia Koster',
        bijdrage: 'Cultuurdag 2024',
        betaler: 'Stichting Leergeld',
        totaal: 45.00,
        betaald: 45.00,
        status: 'betaald',
        termijn_current: 1,
        termijn_totaal: 1,
        datum: '2024-03-05',
        klas: '3B',
        periode: 'Q1 2024',
        rekening: 'nl12rabo',
        betalingsmethode: 'Handmatige Overboeking'
    },
    {
        id: 'PAY-012',
        ouder: 'Bos, Maria',
        leerling: 'David Bos',
        bijdrage: 'Sportdag activiteiten',
        betaler: 'Ouder',
        totaal: 35.00,
        betaald: 35.00,
        status: 'betaald',
        termijn_current: 1,
        termijn_totaal: 1,
        datum: '2024-03-12',
        klas: '4A',
        periode: 'Q1 2024',
        rekening: 'nl91abna',
        betalingsmethode: 'iDEAL'
    },
    {
        id: 'PAY-013',
        ouder: 'De Jong, Hans',
        leerling: 'Mike de Jong',
        bijdrage: 'Theaterbezoek klas 5',
        betaler: 'Ouder',
        totaal: 60.00,
        betaald: 30.00,
        status: 'onderweg',
        termijn_current: 1,
        termijn_totaal: 2,
        datum: '2024-03-18',
        klas: '5B',
        periode: 'Q1 2024',
        rekening: 'nl12rabo',
        betalingsmethode: 'SEPA Incasso'
    },
    {
        id: 'PAY-014',
        ouder: 'Wit, Sandra',
        leerling: 'Anna Wit',
        bijdrage: 'Muziekles aanvullend',
        betaler: 'Ouder',
        totaal: 240.00,
        betaald: 160.00,
        status: 'onderweg',
        termijn_current: 2,
        termijn_totaal: 3,
        datum: '2024-03-22',
        klas: '3A',
        periode: 'Q1 2024',
        rekening: 'nl91abna',
        betalingsmethode: 'SEPA Incasso'
    }
];

// Search functionality for ouder
const searchData = [
    { naam: 'Van der Berg, Jan', kinderen: ['Lisa van der Berg'], type: 'ouder' },
    { naam: 'Jansen, Marie', kinderen: ['Tom Jansen'], type: 'ouder' },
    { naam: 'De Vries, Peter', kinderen: ['Emma de Vries'], type: 'ouder' },
    { naam: 'Bakker, Linda', kinderen: ['Sophie Bakker', 'Max Bakker'], type: 'ouder' },
    { naam: 'Smit, Kees', kinderen: ['Lucas Smit'], type: 'ouder' },
    { naam: 'Hendriks, Anna', kinderen: ['Max Hendriks'], type: 'ouder' },
    { naam: 'Mulder, Frank', kinderen: ['Nina Mulder'], type: 'ouder' },
    { naam: 'Peters, Sandra', kinderen: ['Tim Peters', 'Eva Peters'], type: 'ouder' }
];

// State management
let currentFilters = {
    status: 'openstaand',
    bijdrage: '',
    klas: '',
    periode: '',
    rekening: ''
};
let selectedBetalingen = new Set();

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    renderTable();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Filter chips
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            e.currentTarget.classList.add('active');
            currentFilters.status = e.currentTarget.dataset.status;
            renderTable();
        });
    });

    // Type dropdown filter
    const typeFilter = document.getElementById('filter-type-bijdrage');
    if (typeFilter) {
        typeFilter.addEventListener('change', (e) => {
            // Type filter implementation can be added here if needed
            console.log('Type filter changed:', e.target.value);
        });
    }

    // Select all checkbox
    document.getElementById('select-all-checkbox').addEventListener('change', (e) => {
        const checkboxes = document.querySelectorAll('.betaling-checkbox');
        checkboxes.forEach(cb => {
            cb.checked = e.target.checked;
            if (e.target.checked) {
                selectedBetalingen.add(cb.dataset.id);
            } else {
                selectedBetalingen.delete(cb.dataset.id);
            }
        });
        updateBulkActionsBar();
    });

    // Clear selection button
    document.getElementById('btn-clear-selection').addEventListener('click', () => {
        selectedBetalingen.clear();
        document.querySelectorAll('.betaling-checkbox').forEach(cb => cb.checked = false);
        document.getElementById('select-all-checkbox').checked = false;
        updateBulkActionsBar();
    });

    // Initialize bulk actions dropdown toggle
    initializeBulkActionsDropdown();

    // Reset filters
    const resetFiltersBtn = document.getElementById('btn-reset-filters');
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            currentFilters = { status: 'alle', bijdrage: '', klas: '', periode: '' };
            datumVan = '';
            datumTot = '';
            updateDateRangeTriggerText();
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            document.getElementById('filter-alle').classList.add('active');
            renderTable();
        });
    }

    // Panel close
    document.getElementById('panel-close-btn').addEventListener('click', closePanel);
    document.getElementById('ouder-panel-overlay').addEventListener('click', (e) => {
        if (e.target.id === 'ouder-panel-overlay') closePanel();
    });

    // ========================================
    // WIZARD-STYLE BAR CHARTS
    // ========================================

    // Generate bar charts for bijdragen overview
    function generateBijdrageCharts(viewMode = 'bedragen') {
        const chartsContainer = document.getElementById('bijdrage-charts');
        if (!chartsContainer) return;

        // Get current wizard filters
        const schooljaarSelect = document.getElementById('wizard-schooljaar');
        const schooljaar = schooljaarSelect ? schooljaarSelect.value : '';

        // Filter data based on wizard filters
        let filteredData = betalingenData;
        // Note: schooljaar filter would be implemented when data has schooljaar field

        // Group betalingen by bijdrage with Ouder/Sponsor split
        const bijdrageGroups = {};
        filteredData.forEach(betaling => {
            if (!bijdrageGroups[betaling.bijdrage]) {
                bijdrageGroups[betaling.bijdrage] = {
                    betaaldOuder: 0,
                    betaaldSponsor: 0,
                    open: 0,
                    betaaldOuderCount: 0,
                    betaaldSponsorCount: 0,
                    openCount: 0
                };
            }

            const group = bijdrageGroups[betaling.bijdrage];

            if (betaling.status === 'betaald') {
                // Split betaald into Ouder vs Sponsor
                if (betaling.betaler === 'Ouder') {
                    group.betaaldOuder += betaling.totaal;
                    group.betaaldOuderCount++;
                } else {
                    group.betaaldSponsor += betaling.totaal;
                    group.betaaldSponsorCount++;
                }
            } else {
                // All non-betaald statuses = "open"
                group.open += betaling.totaal;
                group.openCount++;
            }
        });

        // Calculate max value for horizontal axis
        let maxValue = 0;
        Object.keys(bijdrageGroups).forEach(bijdrageNaam => {
            const group = bijdrageGroups[bijdrageNaam];
            const total = viewMode === 'bedragen'
                ? (group.betaaldOuder + group.betaaldSponsor + group.open)
                : (group.betaaldOuderCount + group.betaaldSponsorCount + group.openCount);
            if (total > maxValue) maxValue = total;
        });

        // Round up to nice number for axis
        const axisMax = Math.ceil(maxValue / 100) * 100;

        // Generate HTML
        let html = '';
        Object.keys(bijdrageGroups).forEach(bijdrageNaam => {
            const group = bijdrageGroups[bijdrageNaam];

            let totalValue, betaaldOuderValue, betaaldSponsorValue, openValue, totalLabel;

            if (viewMode === 'bedragen') {
                totalValue = group.betaaldOuder + group.betaaldSponsor + group.open;
                betaaldOuderValue = group.betaaldOuder;
                betaaldSponsorValue = group.betaaldSponsor;
                openValue = group.open;
                totalLabel = `€${totalValue.toLocaleString('nl-NL', {minimumFractionDigits: 0, maximumFractionDigits: 0})}`;
            } else {
                totalValue = group.betaaldOuderCount + group.betaaldSponsorCount + group.openCount;
                betaaldOuderValue = group.betaaldOuderCount;
                betaaldSponsorValue = group.betaaldSponsorCount;
                openValue = group.openCount;
                totalLabel = `${totalValue}`;
            }

            // Calculate percentages based on axis max (not just this row's total)
            const betaaldOuderPercent = axisMax > 0 ? (betaaldOuderValue / axisMax * 100) : 0;
            const betaaldSponsorPercent = axisMax > 0 ? (betaaldSponsorValue / axisMax * 100) : 0;
            const openPercent = axisMax > 0 ? (openValue / axisMax * 100) : 0;

            // Prepare tooltip data
            const tooltipData = {
                bijdrage: bijdrageNaam,
                betaaldOuder: viewMode === 'bedragen' ? `€${betaaldOuderValue.toFixed(0)}` : betaaldOuderValue,
                betaaldSponsor: viewMode === 'bedragen' ? `€${betaaldSponsorValue.toFixed(0)}` : betaaldSponsorValue,
                open: viewMode === 'bedragen' ? `€${openValue.toFixed(0)}` : openValue,
                total: totalLabel,
                viewMode: viewMode
            };

            html += `
                <div class="bijdrage-chart-row" onclick="filterByBijdrage('${bijdrageNaam}')" data-tooltip='${JSON.stringify(tooltipData).replace(/'/g, "&apos;")}'>
                    <div class="bijdrage-chart-label">${bijdrageNaam}</div>
                    <div class="bijdrage-chart-bar-container">
                        <div class="bijdrage-chart-bar">
                            ${betaaldOuderPercent > 0 ? `
                                <div class="bar-segment betaald-ouder" style="width: ${betaaldOuderPercent}%">
                                    ${betaaldOuderPercent > 8 ? `<span class="bar-segment-label">${viewMode === 'bedragen' ? '€' + betaaldOuderValue.toFixed(0) : betaaldOuderValue}</span>` : ''}
                                </div>
                            ` : ''}
                            ${betaaldSponsorPercent > 0 ? `
                                <div class="bar-segment betaald-sponsor" style="width: ${betaaldSponsorPercent}%">
                                    ${betaaldSponsorPercent > 8 ? `<span class="bar-segment-label">${viewMode === 'bedragen' ? '€' + betaaldSponsorValue.toFixed(0) : betaaldSponsorValue}</span>` : ''}
                                </div>
                            ` : ''}
                            ${openPercent > 0 ? `
                                <div class="bar-segment open" style="width: ${openPercent}%">
                                    ${openPercent > 8 ? `<span class="bar-segment-label">${viewMode === 'bedragen' ? '€' + openValue.toFixed(0) : openValue}</span>` : ''}
                                </div>
                            ` : ''}
                        </div>
                    </div>
                    <div class="bijdrage-chart-total">${totalLabel}</div>
                </div>
            `;
        });

        // Generate horizontal axis
        const axisSteps = 5;
        const stepValue = axisMax / axisSteps;
        let axisHtml = '<div class="chart-axis">';
        for (let i = 0; i <= axisSteps; i++) {
            const value = Math.round(stepValue * i);
            const label = viewMode === 'bedragen'
                ? value.toLocaleString('nl-NL')
                : value;
            axisHtml += `<div class="axis-label">${label}</div>`;
        }
        axisHtml += '</div>';

        html += axisHtml;

        // Add legend with 3 colors
        html += `
            <div class="chart-legend">
                <div class="legend-item">
                    <div class="legend-color betaald-ouder"></div>
                    <span>Betaald (Ouder)</span>
                </div>
                <div class="legend-item">
                    <div class="legend-color betaald-sponsor"></div>
                    <span>Betaald (Sponsor)</span>
                </div>
                <div class="legend-item">
                    <div class="legend-color open"></div>
                    <span>Open</span>
                </div>
            </div>
        `;

        chartsContainer.innerHTML = html;
    }

    // Filter table by bijdrage (when clicking on bar chart)
    function filterByBijdrage(bijdrageNaam) {
        // Filter the table directly by bijdrage name
        currentFilters.bijdrage = bijdrageNaam;
        renderTable();

        // Scroll to table
        const tableContainer = document.getElementById('table-container');
        if (tableContainer) {
            tableContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // Toggle view mode (bedragen vs aantal leerlingen)
    let currentViewMode = 'bedragen';
    document.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentViewMode = this.getAttribute('data-view');
            generateBijdrageCharts(currentViewMode);
        });
    });

    // Wizard filter change listeners - charts update when filters change
    const wizardSchooljaSelect = document.getElementById('wizard-schooljaar');
    if (wizardSchooljaSelect) {
        wizardSchooljaSelect.addEventListener('change', function() {
            generateBijdrageCharts(currentViewMode);
        });
    }

    // Initialize bar charts on page load
    generateBijdrageCharts('bedragen');

    // ========================================
    // TOOLTIP FUNCTIONALITY FOR CHARTS
    // ========================================

    function initializeChartTooltips() {
        const tooltip = document.getElementById('chart-tooltip');
        const tooltipContent = document.getElementById('tooltip-content');

        // Add event listeners to all chart rows
        document.querySelectorAll('.bijdrage-chart-row').forEach(row => {
            row.addEventListener('mouseenter', function(e) {
                const data = JSON.parse(this.getAttribute('data-tooltip'));
                showTooltip(e, data);
            });

            row.addEventListener('mousemove', function(e) {
                updateTooltipPosition(e);
            });

            row.addEventListener('mouseleave', function() {
                hideTooltip();
            });
        });

        function showTooltip(event, data) {
            const isAantalView = data.viewMode === 'aantal';
            const unit = isAantalView ? ' leerling' + (data.betaaldOuder != 1 || data.betaaldSponsor != 1 ? 'en' : '') : '';

            tooltipContent.innerHTML = `
                <div class="tooltip-title">${data.bijdrage}</div>
                <div class="tooltip-divider"></div>
                <div class="tooltip-row success">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    <span>${data.betaaldOuder}${isAantalView ? unit : ''} betaald (Ouder)</span>
                </div>
                <div class="tooltip-row success">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    <span>${data.betaaldSponsor}${isAantalView ? unit : ''} betaald (Sponsor)</span>
                </div>
                <div class="tooltip-row warning">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5" fill="none"/>
                        <path d="M8 5v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                    <span>${data.open}${isAantalView ? unit : ''} open</span>
                </div>
                <div class="tooltip-divider"></div>
                <div class="tooltip-total">
                    <strong>Totaal:</strong> ${data.total}${isAantalView ? ' leerlingen' : ''}
                </div>
            `;

            tooltip.style.opacity = '1';
            tooltip.style.visibility = 'visible';
            updateTooltipPosition(event);
        }

        function updateTooltipPosition(event) {
            const tooltip = document.getElementById('chart-tooltip');
            const offset = 15;

            // Position tooltip near cursor
            let x = event.clientX + offset;
            let y = event.clientY + offset;

            // Prevent tooltip from going off-screen
            const tooltipRect = tooltip.getBoundingClientRect();
            if (x + tooltipRect.width > window.innerWidth) {
                x = event.clientX - tooltipRect.width - offset;
            }
            if (y + tooltipRect.height > window.innerHeight) {
                y = event.clientY - tooltipRect.height - offset;
            }

            tooltip.style.left = x + 'px';
            tooltip.style.top = y + 'px';
        }

        function hideTooltip() {
            const tooltip = document.getElementById('chart-tooltip');
            tooltip.style.opacity = '0';
            tooltip.style.visibility = 'hidden';
        }
    }

    // Re-initialize tooltips whenever charts are regenerated
    const originalGenerateBijdrageCharts = generateBijdrageCharts;
    generateBijdrageCharts = function(viewMode) {
        originalGenerateBijdrageCharts(viewMode);
        // Small delay to ensure DOM is updated
        setTimeout(() => initializeChartTooltips(), 50);
    };

    // Initial tooltip setup
    initializeChartTooltips();

    // Search functionality
    const unifiedSearchInput = document.getElementById('search-input');
    const clearSearchBtn = document.querySelector('.search-box .clear-search-btn');
    const unifiedSearchResults = document.getElementById('unified-search-results');

    // Only setup search if elements exist
    if (unifiedSearchInput && clearSearchBtn && unifiedSearchResults) {
        unifiedSearchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();

        // Show/hide clear button
        if (query.length > 0) {
            clearSearchBtn.style.display = 'flex';
        } else {
            clearSearchBtn.style.display = 'none';
        }

        if (query.length < 2) {
            unifiedSearchResults.classList.remove('show');
            return;
        }

        // Search in ouders
        const ouderResults = searchData.filter(item =>
            item.naam.toLowerCase().includes(query)
        ).slice(0, 5);

        // Search in leerlingen
        const leerlingResults = searchData.filter(item =>
            item.kinderen.some(kind => kind.toLowerCase().includes(query))
        ).slice(0, 5);

        // Search in products
        const productResults = [...new Set(betalingenData.map(b => b.bijdrage))]
            .filter(product => product.toLowerCase().includes(query))
            .slice(0, 5);

        // Build results HTML
        let resultsHTML = '';

        if (ouderResults.length > 0) {
            resultsHTML += `
                <div class="search-results-group">
                    <div class="search-results-header">
                        <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                            <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="currentColor"/>
                            <path d="M2 20C2 15.5817 5.58172 12 10 12C14.4183 12 18 15.5817 18 20H2Z" fill="currentColor"/>
                        </svg>
                        Ouders
                    </div>
                    ${ouderResults.map(result => `
                        <div class="search-result-item" onclick="openPanelFromSearch('${result.naam.replace(/'/g, "\\'")}')">
                            <div class="search-result-icon ouder">👤</div>
                            <div class="search-result-content">
                                <div class="search-result-main">${result.naam}</div>
                                <div class="search-result-sub">Kinderen: ${result.kinderen.join(', ')}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        if (leerlingResults.length > 0) {
            resultsHTML += `
                <div class="search-results-group">
                    <div class="search-results-header">
                        <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                            <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="currentColor"/>
                            <path d="M2 20C2 15.5817 5.58172 12 10 12C14.4183 12 18 15.5817 18 20H2Z" fill="currentColor"/>
                        </svg>
                        Leerlingen
                    </div>
                    ${leerlingResults.map(result => {
                        const matchingKind = result.kinderen.find(kind => kind.toLowerCase().includes(query));
                        return `
                            <div class="search-result-item" onclick="openPanelFromSearch('${result.naam.replace(/'/g, "\\'")}')">
                                <div class="search-result-icon leerling">👶</div>
                                <div class="search-result-content">
                                    <div class="search-result-main">${matchingKind}</div>
                                    <div class="search-result-sub">Ouder: ${result.naam}</div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
        }

        if (productResults.length > 0) {
            resultsHTML += `
                <div class="search-results-group">
                    <div class="search-results-header">
                        <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                            <path d="M3 3H17C18.1046 3 19 3.89543 19 5V17C19 18.1046 18.1046 19 17 19H3C1.89543 19 1 18.1046 1 17V5C1 3.89543 1.89543 3 3 3Z" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        Producten
                    </div>
                    ${productResults.map(product => {
                        const count = betalingenData.filter(b => b.bijdrage === product).length;
                        return `
                            <div class="search-result-item" onclick="filterByProduct('${product.replace(/'/g, "\\'")}')">
                                <div class="search-result-icon product">📦</div>
                                <div class="search-result-content">
                                    <div class="search-result-main">${product}</div>
                                    <div class="search-result-sub">${count} betaling(en)</div>
                                </div>
                                <div class="search-result-badge">Filter</div>
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
        }

        if (resultsHTML === '') {
            resultsHTML = `
                <div class="no-results">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                        <path d="M21 36C29.2843 36 36 29.2843 36 21C36 12.7157 29.2843 6 21 6C12.7157 6 6 12.7157 6 21C6 29.2843 12.7157 36 21 36Z" stroke="currentColor" stroke-width="3"/>
                        <path d="M42 42L32 32" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
                    </svg>
                    <p>Geen resultaten gevonden voor "${query}"</p>
                </div>
            `;
        }

        unifiedSearchResults.innerHTML = resultsHTML;
        unifiedSearchResults.classList.add('show');
        });

        // Clear search button
        clearSearchBtn.addEventListener('click', () => {
            unifiedSearchInput.value = '';
            clearSearchBtn.style.display = 'none';
            unifiedSearchResults.classList.remove('show');
            currentFilters.bijdrage = '';
            renderTable();
        });

        // Close search results on outside click
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.unified-search-section')) {
                unifiedSearchResults.classList.remove('show');
            }
        });
    }
}

// Render table
function renderTable() {
    const filteredData = betalingenData.filter(betaling => {
        if (currentFilters.status !== 'alle' && betaling.status !== currentFilters.status) return false;
        if (currentFilters.bijdrage && !betaling.bijdrage.toLowerCase().includes(currentFilters.bijdrage.toLowerCase())) return false;
        if (currentFilters.klas && betaling.klas.toLowerCase() !== currentFilters.klas.toLowerCase()) return false;
        if (currentFilters.periode && betaling.periode !== currentFilters.periode) return false;

        // Date range filter (alleen voor betalingen met betalingsdatum)
        if (datumVan || datumTot) {
            if (!betaling.betalingsdatum) return false; // Filter out items zonder betalingsdatum
            const betalingDate = new Date(betaling.betalingsdatum);
            if (datumVan) {
                const startDate = new Date(datumVan);
                if (betalingDate < startDate) return false;
            }
            if (datumTot) {
                const endDate = new Date(datumTot);
                if (betalingDate > endDate) return false;
            }
        }

        return true;
    });

    const tbody = document.getElementById('table-body');
    const tableContainer = document.getElementById('table-container');
    const emptyState = document.getElementById('empty-state');

    if (filteredData.length === 0) {
        tableContainer.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }

    tableContainer.style.display = 'block';
    emptyState.style.display = 'none';

    tbody.innerHTML = filteredData.map(betaling => `
        <tr data-id="${betaling.id}">
            <td>
                <label class="table-checkbox-label">
                    <input type="checkbox" class="betaling-checkbox" data-id="${betaling.id}"
                           ${selectedBetalingen.has(betaling.id) ? 'checked' : ''}
                           onchange="handleCheckboxChange('${betaling.id}', this.checked)">
                </label>
            </td>
            <td onclick="openPanel('${betaling.ouder}')" style="cursor: pointer; color: var(--primary-color); font-weight: 600;">
                ${betaling.ouder}
            </td>
            <td>${betaling.leerling}</td>
            <td onclick="window.location.href='bijdrage-detail.html?bijdrage=${encodeURIComponent(betaling.bijdrage)}'"
                style="cursor: pointer; color: var(--primary-color); font-weight: 600;">
                ${betaling.bijdrage}
            </td>
            <td>${betaling.betaler}</td>
            <td>
                <div style="font-weight: 600;">€${betaling.totaal.toFixed(2)}</div>
                ${betaling.betaald > 0 ? `<div style="font-size: 0.875rem; color: var(--gray-500);">€${betaling.betaald.toFixed(2)} betaald</div>` : ''}
            </td>
            <td>${getStatusBadge(betaling.status)}</td>
            <td>${betaling.betalingsdatum ? formatDate(betaling.betalingsdatum) : '-'}</td>
            <td>
                <div class="actions-dropdown" data-betaling-id="${betaling.id}">
                    <button class="actions-toggle" aria-label="Acties voor ${betaling.ouder}" aria-haspopup="true" aria-expanded="false">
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

    // Initialize actions dropdowns after rendering
    initializeActionsDropdowns();
}

// Handle checkbox change
function handleCheckboxChange(id, checked) {
    if (checked) {
        selectedBetalingen.add(id);
    } else {
        selectedBetalingen.delete(id);
    }
    updateBulkActionsBar();
}

// Update bulk actions bar - only show when 2+ items selected
function updateBulkActionsBar() {
    const bulkActionsRow = document.getElementById('bulk-actions-row');
    const bulkSelectionCount = document.getElementById('bulk-selection-count');
    const selectedCount = selectedBetalingen.size;

    // ✅ FIXED: Only show bulk actions when 2 or more items are selected
    if (selectedCount >= 2) {
        bulkActionsRow.style.display = '';
        bulkSelectionCount.textContent = `${selectedCount} ${selectedCount === 1 ? 'betaling' : 'betalingen'} geselecteerd`;

        // Update bulk actions dropdown
        updateBulkActionsDropdown();
    } else {
        bulkActionsRow.style.display = 'none';
    }
}

// Update bulk actions dropdown - always show "Terugbetalen" option
function updateBulkActionsDropdown() {
    const bulkActions = [
        {
            id: 'bulk-refund',
            label: 'Terugbetalen',
            hasChevron: false,
            group: 'refund',
            isDestructive: true
        }
    ];

    // Populate bulk actions dropdown
    const bulkDropdown = document.getElementById('bulk-actions-dropdown');
    const bulkMenu = bulkDropdown.querySelector('.actions-menu');
    bulkMenu.innerHTML = buildDropdownMenu(bulkActions);

    // Add event listeners to bulk action items
    const bulkMenuItems = bulkMenu.querySelectorAll('.actions-menu-item[data-action]');
    bulkMenuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            const actionId = item.dataset.action;
            handleBulkAction(actionId);

            // Close dropdown
            const toggle = bulkDropdown.querySelector('.actions-toggle');
            closeDropdown(bulkDropdown, toggle, bulkMenu);
        });
    });
}

// Build dropdown menu HTML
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

        html += `
            <button class="actions-menu-item${destructiveClass}"
                    data-action="${action.id}"
                    role="menuitem">
                <span class="item-text">${action.label}</span>
                ${chevron}
            </button>
        `;
    });

    return html;
}

// Handle bulk actions
function handleBulkAction(actionId) {
    switch(actionId) {
        case 'bulk-refund':
            handleBulkRefund();
            break;
        default:
            console.warn('Unknown bulk action:', actionId);
    }
}

// Handle bulk refund
function handleBulkRefund() {
    const selected = Array.from(selectedBetalingen);
    const betalingen = selected.map(id => betalingenData.find(b => b.id === id));

    // Filter only "betaald" status betalingen
    const eligible = betalingen.filter(b => b.status === 'betaald');

    if (eligible.length === 0) {
        alert('Geen terugbetaalbare betalingen geselecteerd.\n\nAlleen betalingen met status "Betaald" kunnen worden terugbetaald.');
        return;
    }

    const totalAmount = eligible.reduce((sum, b) => sum + b.betaald, 0);

    alert(`Terugbetalen\n\n${eligible.length} ${eligible.length === 1 ? 'betaling' : 'betalingen'} geselecteerd\nTotaal: €${totalAmount.toFixed(2)}\n\n→ Impact Preview Modal zou hier getoond worden\n→ Naar accordering wachtrij`);

    if (eligible.length < selected.length) {
        console.warn(`${selected.length - eligible.length} betaling(en) overgeslagen (niet betaald)`);
    }
}

// Get status badge
function getStatusBadge(status) {
    const badges = {
        'betaald': '<span class="status-badge betaald"><span class="status-dot"></span>Betaald</span>',
        'onderweg': '<span class="status-badge onderweg"><span class="status-dot"></span>Onderweg</span>',
        'openstaand': '<span class="status-badge openstaand"><span class="status-dot"></span>Openstaand</span>',
        'mislukt': '<span class="status-badge mislukt"><span class="status-dot"></span>Mislukt</span>'
    };
    return badges[status] || status;
}

// Format date
function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Open panel (from table click)
function openPanel(ouderNaam) {
    const panel = document.getElementById('ouder-panel');
    const overlay = document.getElementById('ouder-panel-overlay');

    document.getElementById('panel-ouder-naam').textContent = ouderNaam;
    loadPanelContent(ouderNaam);

    overlay.classList.add('show');
    setTimeout(() => panel.classList.add('show'), 10);
}

// Open panel from unified search
function openPanelFromSearch(ouderNaam) {
    document.getElementById('search-input').value = '';
    document.getElementById('unified-search-results').classList.remove('show');
    document.getElementById('clear-search-btn').style.display = 'none';
    openPanel(ouderNaam);
}

// Filter by product from unified search
function filterByProduct(productNaam) {
    document.getElementById('search-input').value = '';
    document.getElementById('unified-search-results').classList.remove('show');
    document.getElementById('clear-search-btn').style.display = 'none';

    currentFilters.bijdrage = productNaam;
    renderTable();

    // Scroll to table
    document.getElementById('table-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Close panel
function closePanel() {
    const panel = document.getElementById('ouder-panel');
    const overlay = document.getElementById('ouder-panel-overlay');

    panel.classList.remove('show');
    setTimeout(() => overlay.classList.remove('show'), 300);
}

// Load panel content
function loadPanelContent(ouderNaam) {
    const ouderBetalingen = betalingenData.filter(b => b.ouder === ouderNaam);

    const content = document.getElementById('panel-content');
    content.innerHTML = `
        <p style="text-align: center; padding: 2rem; color: var(--gray-500);">
            Panel details worden geladen in ouder-panel-component.html<br>
            <small>Gevonden ${ouderBetalingen.length} betalingen voor ${ouderNaam}</small>
        </p>
    `;
}

// Initialize actions dropdowns for each row
function initializeActionsDropdowns() {
    const dropdowns = document.querySelectorAll('.actions-dropdown');

    dropdowns.forEach(dropdown => {
        const betalingId = dropdown.dataset.betalingId;
        const betaling = betalingenData.find(b => b.id === betalingId);

        if (!betaling) return;

        // Get available actions for this betaling
        const actions = getAvailableActions(betaling);

        // Populate menu
        const menu = dropdown.querySelector('.actions-menu');
        menu.innerHTML = buildDropdownMenu(actions);

        // Setup toggle button
        const toggle = dropdown.querySelector('.actions-toggle');

        // Toggle dropdown on click
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleDropdown(dropdown, toggle, menu);
        });

        // Add action handlers
        const menuItems = menu.querySelectorAll('.actions-menu-item[data-action]');
        menuItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const actionId = item.dataset.action;
                handleRowAction(actionId, betaling);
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

// Get available actions for a betaling
function getAvailableActions(betaling) {
    const actions = [];

    // Terugbetalen - Only for "betaald" status
    if (betaling.status === 'betaald' && betaling.betaald > 0) {
        actions.push({
            id: 'refund',
            label: 'Terugbetalen',
            hasChevron: false,
            group: 'refund',
            isDestructive: true
        });
    }

    return actions;
}

// Handle row actions
function handleRowAction(actionId, betaling) {
    switch(actionId) {
        case 'refund':
            handleRefund(betaling);
            break;
        default:
            console.warn('Unknown action:', actionId);
    }
}

// Handle single refund
function handleRefund(betaling) {
    // In productie zou hier een modal komen met Impact Preview
    // Voor nu: direct doorlinken naar terugbetalingen wachtrij
    const confirmed = confirm(
        `Terugbetaling aanvragen\n\n` +
        `Bijdrage: ${betaling.bijdrage}\n` +
        `Ouder: ${betaling.ouder}\n` +
        `Leerling: ${betaling.leerling}\n` +
        `Betaald bedrag: €${betaling.betaald.toFixed(2)}\n\n` +
        `Deze aanvraag wordt naar de terugbetalingen wachtrij gestuurd voor goedkeuring.\n\n` +
        `Doorgaan naar terugbetalingen?`
    );

    if (confirmed) {
        // Redirect to terugbetalingen wachtrij
        window.location.href = '../../Terugbetalingen/terugbetalingen-wachtrij.html';
    }
}

// Toggle dropdown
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

// Open dropdown
function openDropdown(dropdown, toggle, menu) {
    toggle.setAttribute('aria-expanded', 'true');
    dropdown.classList.add('open');
    menu.classList.add('show');
}

// Close dropdown
function closeDropdown(dropdown, toggle, menu) {
    toggle.setAttribute('aria-expanded', 'false');
    dropdown.classList.remove('open');
    menu.classList.remove('show');
}

// Initialize bulk actions dropdown toggle behavior
function initializeBulkActionsDropdown() {
    const bulkDropdown = document.getElementById('bulk-actions-dropdown');
    const toggle = bulkDropdown.querySelector('.actions-toggle');
    const menu = bulkDropdown.querySelector('.actions-menu');

    // Toggle dropdown on click
    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleDropdown(bulkDropdown, toggle, menu);
    });
}

// ========================================
// DATE RANGE SELECTOR
// ========================================

let datumVan = '';
let datumTot = '';
let tempStartDate = '';
let tempEndDate = '';

// Open date range modal
document.getElementById('date-range-trigger').addEventListener('click', () => {
    // Set temp values to current filter values
    tempStartDate = datumVan;
    tempEndDate = datumTot;

    // Update modal inputs
    document.getElementById('modal-start-date').value = tempStartDate;
    document.getElementById('modal-end-date').value = tempEndDate;

    // Show modal
    document.getElementById('date-range-modal').classList.add('show');
});

// Close modal handlers
document.getElementById('cancel-date-range').addEventListener('click', closeDateRangeModal);
document.getElementById('date-range-modal').addEventListener('click', (e) => {
    if (e.target.id === 'date-range-modal') {
        closeDateRangeModal();
    }
});

function closeDateRangeModal() {
    document.getElementById('date-range-modal').classList.remove('show');
    // Reset active button states
    document.querySelectorAll('.quick-select-btn').forEach(btn => btn.classList.remove('active'));
}

// Clear individual date fields
document.getElementById('clear-start-date').addEventListener('click', () => {
    tempStartDate = '';
    document.getElementById('modal-start-date').value = '';
    document.querySelectorAll('.quick-select-btn').forEach(btn => btn.classList.remove('active'));
});

document.getElementById('clear-end-date').addEventListener('click', () => {
    tempEndDate = '';
    document.getElementById('modal-end-date').value = '';
    document.querySelectorAll('.quick-select-btn').forEach(btn => btn.classList.remove('active'));
});

// Clear all date range
document.getElementById('clear-date-range').addEventListener('click', () => {
    tempStartDate = '';
    tempEndDate = '';
    document.getElementById('modal-start-date').value = '';
    document.getElementById('modal-end-date').value = '';
    document.querySelectorAll('.quick-select-btn').forEach(btn => btn.classList.remove('active'));
});

// Manual date input changes
document.getElementById('modal-start-date').addEventListener('change', (e) => {
    tempStartDate = e.target.value;
    document.querySelectorAll('.quick-select-btn').forEach(btn => btn.classList.remove('active'));
});

document.getElementById('modal-end-date').addEventListener('change', (e) => {
    tempEndDate = e.target.value;
    document.querySelectorAll('.quick-select-btn').forEach(btn => btn.classList.remove('active'));
});

// Quick select buttons
document.querySelectorAll('.quick-select-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const range = e.target.dataset.range;
        const dates = getQuickSelectDates(range);

        tempStartDate = dates.start;
        tempEndDate = dates.end;

        document.getElementById('modal-start-date').value = tempStartDate;
        document.getElementById('modal-end-date').value = tempEndDate;

        // Highlight active button
        document.querySelectorAll('.quick-select-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
    });
});

// Apply date range filter
document.getElementById('apply-date-range').addEventListener('click', () => {
    // Apply temp values to actual filters
    datumVan = tempStartDate;
    datumTot = tempEndDate;

    // Update trigger button text
    updateDateRangeTriggerText();

    // Close modal
    closeDateRangeModal();

    // Re-render table with date filter
    renderTable();
});

function updateDateRangeTriggerText() {
    const trigger = document.getElementById('date-range-text');

    if (!datumVan && !datumTot) {
        trigger.textContent = 'Datum';
    } else if (datumVan && datumTot) {
        trigger.textContent = `${formatDateShort(datumVan)} - ${formatDateShort(datumTot)}`;
    } else if (datumVan) {
        trigger.textContent = `Vanaf ${formatDateShort(datumVan)}`;
    } else {
        trigger.textContent = `Tot ${formatDateShort(datumTot)}`;
    }
}

function formatDateShort(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${day}-${month}`;
}

function getQuickSelectDates(range) {
    const today = new Date();
    const start = new Date();
    const end = new Date();

    // Handle schooljaar ranges
    if (range.startsWith('schooljaar-')) {
        const years = range.replace('schooljaar-', '');
        const [startYear, endYear] = years.split('-');

        return {
            start: `${startYear}-09-01`,  // 1 september start year
            end: `${endYear}-08-31`       // 31 augustus end year
        };
    }

    switch (range) {
        case 'last7':
            start.setDate(today.getDate() - 7);
            break;
        case 'last14':
            start.setDate(today.getDate() - 14);
            break;
        case 'last30':
            start.setDate(today.getDate() - 30);
            break;
        case 'thisMonth':
            start.setDate(1);
            end.setMonth(today.getMonth() + 1);
            end.setDate(0);
            break;
        case 'lastMonth':
            start.setMonth(today.getMonth() - 1);
            start.setDate(1);
            end.setMonth(today.getMonth());
            end.setDate(0);
            break;
        case 'thisYear':
            start.setMonth(0);
            start.setDate(1);
            end.setMonth(11);
            end.setDate(31);
            break;
        case 'lastYear':
            start.setFullYear(today.getFullYear() - 1);
            start.setMonth(0);
            start.setDate(1);
            end.setFullYear(today.getFullYear() - 1);
            end.setMonth(11);
            end.setDate(31);
            break;
    }

    return {
        start: start.toISOString().split('T')[0],
        end: end.toISOString().split('T')[0]
    };
}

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
    defaultLabel: 'Betalingsdatum'
});
