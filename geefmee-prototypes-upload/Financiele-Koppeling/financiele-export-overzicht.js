// Sample Data
const contributions = [
    {
        id: 1,
        type: 'regulier',
        typeLabel: '📚 Regulier',
        product: 'Schoolreis Parijs',
        bedrag: 10000,
        status: 'betaald',
        leerlingenBetaald: 145,
        leerlingenTotaal: 200,
        activiteitsdatum: '2024-06-15',
        rekening: '8100',
        kostenplaats: 'Utrecht',
        kostendrager: 'EXCUR2024',
        ouders: [
            { naam: 'Jan Jansen', bedrag: 50, status: 'betaald', betaaldatum: '2024-05-10' },
            { naam: 'Lisa Pietersen', bedrag: 50, status: 'betaald', betaaldatum: '2024-05-12' },
            { naam: 'Tom Bakker', bedrag: 50, status: 'onderweg', betaaldatum: null },
            { naam: 'Emma de Vries', bedrag: 50, status: 'openstaand', betaaldatum: null },
            { naam: 'Jan Jansen', bedrag: -50, status: 'uitgevoerd', betaaldatum: '2024-06-15', isRefund: true }
        ]
    },
    {
        id: 2,
        type: 'keuzeartikel',
        typeLabel: '🔖 Keuzeartikel',
        product: 'Werkweek Rome',
        bedrag: 70000,
        status: 'onderweg',
        leerlingenBetaald: 89,
        leerlingenTotaal: 200,
        activiteitsdatum: '2024-09-01',
        rekening: '8200',
        kostenplaats: 'Amsterdam',
        kostendrager: 'WERK2024',
        ouders: [
            { naam: 'Sophie de Groot', bedrag: 350, status: 'betaald', betaaldatum: '2024-07-20' },
            { naam: 'Mark van Dijk', bedrag: 350, status: 'onderweg', betaaldatum: null }
        ]
    },
    {
        id: 3,
        type: 'borg',
        typeLabel: '🔐 Borg',
        product: 'Laptop Chromebook',
        bedrag: 50000,
        status: 'betaald',
        leerlingenBetaald: 200,
        leerlingenTotaal: 200,
        activiteitsdatum: '2024-08-20',
        rekening: '8300',
        kostenplaats: 'Rotterdam',
        kostendrager: 'BORG2024',
        ouders: [
            { naam: 'Peter Hendriks', bedrag: 250, status: 'betaald', betaaldatum: '2024-08-10' },
            { naam: 'Anna Visser', bedrag: 250, status: 'betaald', betaaldatum: '2024-08-11' }
        ]
    },
    {
        id: 4,
        type: 'extern',
        typeLabel: '💰 Externe Financiering',
        product: 'Sponsor actie',
        bedrag: 15000,
        status: 'openstaand',
        leerlingenBetaald: 50,
        leerlingenTotaal: 150,
        activiteitsdatum: '2024-03-01',
        rekening: '8200',
        kostenplaats: 'Marketing',
        kostendrager: 'SPON2024',
        ouders: [
            { naam: 'Pietersen BV', bedrag: 100, status: 'betaald', betaaldatum: '2024-02-15' },
            { naam: 'Jansen & Co', bedrag: 200, status: 'openstaand', betaaldatum: null }
        ]
    }
];

// Initialize
let allContributions = [...contributions];
let filteredContributions = [...contributions];
let selectedContributions = new Set();

document.addEventListener('DOMContentLoaded', function() {
    renderTable();
    initializeFilters();
    initializeDateRangeFilter();
    initializeBulkActions();

    // Setup select-all checkbox
    const selectAllCheckbox = document.getElementById('select-all-checkbox');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', (e) => {
            handleSelectAll(e.target.checked);
        });
    }
});

// Render Table
function renderTable() {
    const tbody = document.getElementById('table-body');
    const emptyState = document.getElementById('empty-state');
    const tableContainer = document.getElementById('table-container');

    if (filteredContributions.length === 0) {
        tableContainer.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }

    tableContainer.style.display = 'block';
    emptyState.style.display = 'none';
    tbody.innerHTML = '';

    filteredContributions.forEach(contribution => {
        // Main row
        const mainRow = document.createElement('tr');
        mainRow.className = 'contribution-row';
        mainRow.dataset.contributionId = contribution.id;
        mainRow.innerHTML = `
            <td>
                <label class="table-checkbox-label">
                    <input type="checkbox" class="row-checkbox" data-id="${contribution.id}">
                </label>
            </td>
            <td>${contribution.typeLabel}</td>
            <td>
                <strong>${contribution.product}</strong>
                <svg class="expand-icon" width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.5"/>
                </svg>
            </td>
            <td>${contribution.rekening}</td>
            <td>${contribution.kostenplaats}</td>
            <td>${contribution.kostendrager}</td>
            <td style="text-align: center;">
                <div class="actions-dropdown" data-contribution-id="${contribution.id}">
                    <button class="actions-toggle" aria-label="Acties">
                        <span class="toggle-text">Acties</span>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                    </button>
                    <div class="actions-menu" role="menu">
                        <!-- Dynamically populated by initializeActionsDropdowns() -->
                    </div>
                </div>
            </td>
        `;

        // Drilldown row
        const drilldownRow = document.createElement('tr');
        drilldownRow.className = 'drilldown-row';
        drilldownRow.innerHTML = `
            <td colspan="6">
                <div class="drilldown-content">
                    <h4>Ouders/Sponsors</h4>
                    <table class="sub-table">
                        <thead>
                            <tr>
                                <th>Naam</th>
                                <th>Bedrag</th>
                                <th>Status</th>
                                <th>Betaaldatum</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${contribution.ouders.map((ouder, index) => `
                                <tr class="${ouder.isRefund ? 'refund-row' : ''}">
                                    <td>${ouder.naam}${ouder.isRefund ? ' (terugbetaling)' : ''}</td>
                                    <td class="amount-value">€${(ouder.bedrag / 100).toLocaleString('nl-NL', { minimumFractionDigits: 2, signDisplay: 'always' })}</td>
                                    <td><span class="status-badge status-${ouder.status}">${getStatusLabel(ouder.status)}</span></td>
                                    <td>${ouder.betaaldatum ? formatDate(ouder.betaaldatum) : '-'}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    <div class="totaal-summary">
                        Totaal: ${contribution.leerlingenBetaald} betaald, ${contribution.leerlingenTotaal - contribution.leerlingenBetaald} overig
                    </div>
                </div>
            </td>
        `;

        tbody.appendChild(mainRow);
        tbody.appendChild(drilldownRow);

        // Add click handler for row expansion
        mainRow.addEventListener('click', function(e) {
            // Don't expand if clicking on actions dropdown or checkbox
            if (e.target.closest('.actions-dropdown') || e.target.closest('.table-checkbox-label')) {
                return;
            }
            this.classList.toggle('expanded');
            drilldownRow.classList.toggle('visible');
        });

        // Add checkbox event listener
        const rowCheckbox = mainRow.querySelector('.row-checkbox');
        if (rowCheckbox) {
            rowCheckbox.checked = selectedContributions.has(contribution.id);
            rowCheckbox.addEventListener('change', (e) => {
                e.stopPropagation();
                handleRowCheckboxChange(contribution.id, e.target.checked);
            });
        }
    });

    // Update select-all checkbox state
    const selectAllCheckbox = document.getElementById('select-all-checkbox');
    if (selectAllCheckbox) {
        selectAllCheckbox.checked = filteredContributions.length > 0 &&
            filteredContributions.every(c => selectedContributions.has(c.id));
    }

    // Initialize actions dropdowns
    initializeActionsDropdowns();
}

// Initialize Filters
function initializeFilters() {
    const searchInput = document.getElementById('search-input');
    const typeFilter = document.getElementById('filter-type-bijdrage');
    const resetBtn = document.getElementById('btn-reset-filters');

    searchInput.addEventListener('input', applyFilters);
    typeFilter.addEventListener('change', applyFilters);
    if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
    }
}

function applyFilters() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const typeValue = document.getElementById('filter-type-bijdrage').value;

    filteredContributions = allContributions.filter(contribution => {
        const matchesSearch = contribution.product.toLowerCase().includes(searchTerm);
        const matchesType = !typeValue || contribution.type === typeValue;
        return matchesSearch && matchesType;
    });

    renderTable();
}

function resetFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('filter-type-bijdrage').value = '';
    filteredContributions = [...allContributions];
    renderTable();
}

// Initialize Date Range Filter
function initializeDateRangeFilter() {
    // Date range filter is handled by shared/scripts/date-range-filter.js
    // Add event listener for date changes if needed
}

// ============================================================================
// ACTIONS DROPDOWN - MODERN MODULAR PATTERN
// ============================================================================

// Get available actions for a contribution
function getAvailableActions(contribution) {
    const actions = [];

    actions.push({
        id: 'download-xls',
        label: 'Download XLS',
        hasChevron: false,
        group: 'export'
    });

    actions.push({
        id: 'download-csv',
        label: 'Download CSV',
        hasChevron: false,
        group: 'export'
    });

    actions.push({
        id: 'download-pdf',
        label: 'Download PDF',
        hasChevron: false,
        group: 'export'
    });

    return actions;
}

// Build dropdown menu HTML from actions
function buildDropdownMenu(actions) {
    let html = '';
    let currentGroup = null;

    actions.forEach((action) => {
        // Add separator between groups
        if (currentGroup && currentGroup !== action.group) {
            html += '<div class="actions-separator"></div>';
        }

        html += `
            <button class="actions-menu-item${action.isDestructive ? ' destructive' : ''}"
                    data-action="${action.id}"
                    role="menuitem">
                <span class="item-text">${action.label}</span>
                ${action.hasChevron ? '<span class="item-chevron">›</span>' : ''}
            </button>
        `;

        currentGroup = action.group;
    });

    return html;
}

// Handle dropdown action click
function handleDropdownAction(actionId, contribution) {
    console.log(`Action ${actionId} for contribution ${contribution.id}`);

    switch(actionId) {
        case 'download-xls':
            downloadExport(contribution.id, 'xls');
            break;
        case 'download-csv':
            downloadExport(contribution.id, 'csv');
            break;
        case 'download-pdf':
            downloadExport(contribution.id, 'pdf');
            break;
        default:
            console.warn(`Unknown action: ${actionId}`);
    }
}

// Initialize Actions Dropdowns
function initializeActionsDropdowns() {
    const dropdowns = document.querySelectorAll('.actions-dropdown[data-contribution-id]');

    dropdowns.forEach(dropdown => {
        const contributionId = parseInt(dropdown.dataset.contributionId);
        const contribution = allContributions.find(c => c.id === contributionId);

        if (!contribution) return;

        // Get available actions for this contribution
        const actions = getAvailableActions(contribution);

        // Build and populate menu
        const menu = dropdown.querySelector('.actions-menu');
        menu.innerHTML = buildDropdownMenu(actions);

        // Add toggle behavior
        const toggle = dropdown.querySelector('.actions-toggle');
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
                handleDropdownAction(actionId, contribution);
                closeDropdown(dropdown, toggle, menu);
            });
        });
    });

    // Close all dropdowns when clicking outside
    document.addEventListener('click', () => {
        document.querySelectorAll('.actions-dropdown').forEach(dropdown => {
            const toggle = dropdown.querySelector('.actions-toggle');
            const menu = dropdown.querySelector('.actions-menu');
            if (toggle && menu) {
                closeDropdown(dropdown, toggle, menu);
            }
        });
    });
}

// Dropdown helper functions
function toggleDropdown(dropdown, toggle, menu) {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

    // Close all other dropdowns
    document.querySelectorAll('.actions-dropdown').forEach(other => {
        if (other !== dropdown) {
            const otherToggle = other.querySelector('.actions-toggle');
            const otherMenu = other.querySelector('.actions-menu');
            if (otherToggle && otherMenu) {
                closeDropdown(other, otherToggle, otherMenu);
            }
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

// Download Export
function downloadExport(contributionId, format) {
    const contribution = allContributions.find(c => c.id == contributionId);
    console.log(`Downloading ${format.toUpperCase()} export for: ${contribution.product}`);
    alert(`Downloading ${format.toUpperCase()} export voor "${contribution.product}"\n\nDit bevat alle ${contribution.ouders.length} ouders/sponsors.`);
}

// Helper Functions
function getStatusLabel(status) {
    const labels = {
        'betaald': 'Betaald',
        'onderweg': 'Onderweg',
        'openstaand': 'Openstaand',
        'mislukt': 'Mislukt',
        'uitgevoerd': 'Uitgevoerd',
        'goedgekeurd': 'Goedgekeurd',
        'in_afwachting': 'In afwachting',
        'afgewezen': 'Afgewezen'
    };
    return labels[status] || status;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('nl-NL', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

// ============================================================================
// BULK ACTIONS - MODERN MODULAR PATTERN
// ============================================================================

// Handle select all checkbox
function handleSelectAll(checked) {
    selectedContributions.clear();

    if (checked) {
        filteredContributions.forEach(contribution => {
            selectedContributions.add(contribution.id);
        });
    }

    // Update all row checkboxes
    document.querySelectorAll('.row-checkbox').forEach(checkbox => {
        checkbox.checked = checked;
    });

    updateBulkActionsBar();
}

// Handle individual row checkbox change
function handleRowCheckboxChange(contributionId, checked) {
    if (checked) {
        selectedContributions.add(contributionId);
    } else {
        selectedContributions.delete(contributionId);
    }

    // Update select-all checkbox
    const selectAllCheckbox = document.getElementById('select-all-checkbox');
    if (selectAllCheckbox) {
        selectAllCheckbox.checked = filteredContributions.length > 0 &&
            filteredContributions.every(c => selectedContributions.has(c.id));
    }

    updateBulkActionsBar();
}

// Update bulk actions bar visibility and count
function updateBulkActionsBar() {
    const bulkActionsBar = document.getElementById('bulk-actions-bar');
    const selectedCount = document.getElementById('selected-count');

    if (!bulkActionsBar || !selectedCount) return;

    const count = selectedContributions.size;

    // ✅ THRESHOLD: Only show when >= 2 items selected
    if (count >= 2) {
        bulkActionsBar.style.display = 'block';
        selectedCount.textContent = count;
    } else {
        bulkActionsBar.style.display = 'none';
    }
}

// Initialize bulk actions dropdown
function initializeBulkActions() {
    const bulkActionsMenu = document.getElementById('bulk-actions-menu');
    if (!bulkActionsMenu) return;

    const bulkActions = [
        {
            id: 'bulk-download-xls',
            label: 'Download XLS',
            hasChevron: false,
            group: 'export'
        },
        {
            id: 'bulk-download-csv',
            label: 'Download CSV',
            hasChevron: false,
            group: 'export'
        },
        {
            id: 'bulk-download-pdf',
            label: 'Download PDF',
            hasChevron: false,
            group: 'export'
        }
    ];

    bulkActionsMenu.innerHTML = buildDropdownMenu(bulkActions);

    // Setup toggle
    const bulkDropdown = document.getElementById('bulk-actions-dropdown');
    const bulkToggle = bulkDropdown.querySelector('.actions-toggle');

    bulkToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleDropdown(bulkDropdown, bulkToggle, bulkActionsMenu);
    });

    // Add action handlers
    const menuItems = bulkActionsMenu.querySelectorAll('.actions-menu-item[data-action]');
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            const actionId = item.dataset.action;
            handleBulkAction(actionId);
            closeDropdown(bulkDropdown, bulkToggle, bulkActionsMenu);
        });
    });
}

// Handle bulk actions
function handleBulkAction(actionId) {
    const selectedIds = Array.from(selectedContributions);
    const selectedItems = allContributions.filter(c => selectedIds.includes(c.id));

    console.log(`Bulk action ${actionId} for ${selectedItems.length} contributions`);

    switch(actionId) {
        case 'bulk-download-xls':
            bulkDownloadExport(selectedItems, 'xls');
            break;
        case 'bulk-download-csv':
            bulkDownloadExport(selectedItems, 'csv');
            break;
        case 'bulk-download-pdf':
            bulkDownloadExport(selectedItems, 'pdf');
            break;
        default:
            console.warn(`Unknown bulk action: ${actionId}`);
    }
}

// Bulk download export
function bulkDownloadExport(contributions, format) {
    const productNames = contributions.map(c => c.product).join(', ');
    console.log(`Bulk downloading ${format.toUpperCase()} for: ${productNames}`);
    alert(`Bulk ${format.toUpperCase()} export wordt voorbereid voor ${contributions.length} bijdragen:\n\n${productNames}`);
}
