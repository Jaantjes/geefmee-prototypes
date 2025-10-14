// Bijdrage Overzicht - Interactive Functionality
// GeefMee Platform - Contribution Management

// Sample data - Updated with COMPLETE fields for actions dropdown & Type Bijdrage
const contributionsData = [
    {
        id: 1,
        name: 'Schoolpas, schoolfoto',
        typeBijdrage: 'regulier',
        status: 'actief',
        amount: 12.50,
        students: 450,
        activatiedatum: '2024-09-01',
        schooljaar: '2024-2025',
        isAssigned: true,
        hasPayments: true,
        paymentCount: 380
    },
    {
        id: 2,
        name: 'Werkweek Berlijn - HAVO 4',
        typeBijdrage: 'keuzeartikel',
        status: 'verzendklaar',
        amount: 450.00,
        students: 47,
        activatiedatum: '2025-03-15',
        schooljaar: '2024-2025',
        isAssigned: true,
        hasPayments: false,
        paymentCount: 0
    },
    {
        id: 3,
        name: 'Studieboek Wiskunde',
        typeBijdrage: 'borg',
        status: 'actief',
        amount: 50.00,
        students: 89,
        activatiedatum: '2024-09-01',
        schooljaar: '2024-2025',
        isAssigned: true,
        hasPayments: true,
        paymentCount: 75
    },
    {
        id: 4,
        name: 'Stichting Leergeld - Subsidie',
        typeBijdrage: 'extern',
        status: 'concept',
        amount: 2500.00,
        students: 0,
        activatiedatum: null,
        schooljaar: '2024-2025',
        isAssigned: false,
        hasPayments: false,
        paymentCount: 0
    },
    {
        id: 5,
        name: 'Excursie Amsterdam',
        typeBijdrage: 'regulier',
        status: 'gearchiveerd',
        amount: 35.00,
        students: 120,
        activatiedatum: '2024-06-10',
        schooljaar: '2023-2024',
        isAssigned: true,
        hasPayments: true,
        paymentCount: 115
    },
    {
        id: 6,
        name: 'Schoolreis Rome - VWO 5',
        typeBijdrage: 'keuzeartikel',
        status: 'actief',
        amount: 825.00,
        students: 84,
        activatiedatum: '2024-09-01',
        schooljaar: '2024-2025',
        isAssigned: true,
        hasPayments: true,
        paymentCount: 52
    },
    {
        id: 7,
        name: 'Laptopborg Leerjaar 1',
        typeBijdrage: 'borg',
        status: 'verzendklaar',
        amount: 75.00,
        students: 120,
        activatiedatum: '2024-09-01',
        schooljaar: '2024-2025',
        isAssigned: true,
        hasPayments: false,
        paymentCount: 0
    },
    {
        id: 8,
        name: 'Sportdag Subsidie',
        typeBijdrage: 'extern',
        status: 'concept',
        amount: 1200.00,
        students: 0,
        activatiedatum: null,
        schooljaar: '2024-2025',
        isAssigned: false,
        hasPayments: false,
        paymentCount: 0
    }
];

// Type Bijdrage icon and label mapping
const TYPE_ICONS = {
    regulier: '✓',
    keuzeartikel: '☐',
    borg: '🔐',
    extern: '💰'
};

const TYPE_LABELS = {
    regulier: 'Regulier',
    keuzeartikel: 'Keuzeactiviteit',
    borg: 'Borg',
    extern: 'Externe Financiering'
};

// Application state
let currentFilter = 'alle';
let currentSearchTerm = '';
let currentTypeBijdrage = '';
let datumVan = '';
let datumTot = '';
let selectedContributionId = null;
let selectedContributions = new Set(); // Track selected contribution IDs
let dropdownListenerAttached = false; // Track if click-outside listener is attached

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    renderContributions();
    updateFilterCounts();
});

// Event Listeners
function initializeEventListeners() {
    // Status filter chips
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', handleStatusFilterClick);
    });

    // Search input
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', handleSearch);

    // Additional filters
    document.getElementById('filter-type-bijdrage').addEventListener('change', handleTypeBijdrageChange);

    // Reset from empty state
    document.getElementById('btn-reset-from-empty').addEventListener('click', resetAllFilters);

    // Note: btn-nieuwe-bijdrage now uses onclick="openProductPanel()" in HTML

    // Select all checkbox
    document.getElementById('select-all-checkbox').addEventListener('change', handleSelectAll);

    // Bulk Actions Dropdown - initialized dynamically when selections are made
    // Clear selection button
    document.getElementById('btn-clear-selection').addEventListener('click', handleClearSelection);

    // Initialize bulk actions dropdown toggle
    initializeBulkActionsDropdown();

    // Modal controls - Archive
    document.getElementById('cancel-archive').addEventListener('click', closeArchiveModal);
    document.getElementById('confirm-archive').addEventListener('click', confirmArchive);

    // Modal controls - Delete
    document.getElementById('cancel-delete').addEventListener('click', closeDeleteModal);
    document.getElementById('confirm-delete').addEventListener('click', confirmDelete);

    // Close modals on background click
    document.getElementById('archive-modal').addEventListener('click', (e) => {
        if (e.target.id === 'archive-modal') closeArchiveModal();
    });
    document.getElementById('delete-modal').addEventListener('click', (e) => {
        if (e.target.id === 'delete-modal') closeDeleteModal();
    });

    // Keyboard accessibility - ESC to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeArchiveModal();
            closeDeleteModal();
        }
    });
}

// Filter handlers
function handleStatusFilterClick(e) {
    const chip = e.currentTarget;
    const status = chip.dataset.status;

    // Update active state
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');

    // Update filter and re-render
    currentFilter = status;
    renderContributions();
}

function handleSearch(e) {
    currentSearchTerm = e.target.value.toLowerCase();
    renderContributions();
}

function handleTypeBijdrageChange(e) {
    currentTypeBijdrage = e.target.value;
    renderContributions();
}

function resetAllFilters() {
    // Reset all filter states
    currentFilter = 'alle';
    currentSearchTerm = '';
    currentTypeBijdrage = '';
    datumVan = '';
    datumTot = '';

    // Reset UI
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    document.getElementById('filter-alle').classList.add('active');
    document.getElementById('search-input').value = '';
    document.getElementById('filter-type-bijdrage').value = '';

    // Update date range trigger text
    updateDateRangeTriggerText();

    // Re-render
    renderContributions();
}

// Filter logic
function getFilteredContributions() {
    return contributionsData.filter(contribution => {
        // Status filter
        if (currentFilter !== 'alle' && contribution.status !== currentFilter) {
            return false;
        }

        // Search filter
        if (currentSearchTerm) {
            const searchableText = `${contribution.name}`.toLowerCase();
            if (!searchableText.includes(currentSearchTerm)) {
                return false;
            }
        }

        // Type Bijdrage filter
        if (currentTypeBijdrage && contribution.typeBijdrage !== currentTypeBijdrage) {
            return false;
        }

        // Date range filter: Van datum
        if (datumVan && contribution.activatiedatum) {
            if (contribution.activatiedatum < datumVan) {
                return false;
            }
        }

        // Date range filter: Tot datum
        if (datumTot && contribution.activatiedatum) {
            if (contribution.activatiedatum > datumTot) {
                return false;
            }
        }

        return true;
    });
}

// Update filter counts
function updateFilterCounts() {
    const counts = {
        alle: contributionsData.length,
        concept: contributionsData.filter(c => c.status === 'concept').length,
        verzendklaar: contributionsData.filter(c => c.status === 'verzendklaar').length,
        actief: contributionsData.filter(c => c.status === 'actief').length,
        gearchiveerd: contributionsData.filter(c => c.status === 'gearchiveerd').length
    };

    Object.entries(counts).forEach(([status, count]) => {
        const countElement = document.getElementById(`count-${status}`);
        if (countElement) {
            countElement.textContent = count;
        }
    });
}

// Render contributions table
function renderContributions() {
    const filteredContributions = getFilteredContributions();
    const tableBody = document.getElementById('table-body');
    const tableContainer = document.getElementById('table-container');
    const emptyState = document.getElementById('empty-state');

    if (filteredContributions.length === 0) {
        // Show empty state
        tableContainer.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }

    // Show table
    tableContainer.style.display = 'block';
    emptyState.style.display = 'none';

    // Render rows
    tableBody.innerHTML = filteredContributions.map(contribution => {
        const typeIcon = TYPE_ICONS[contribution.typeBijdrage] || '📚';
        const typeLabel = TYPE_LABELS[contribution.typeBijdrage] || 'Regulier';

        return `
        <tr data-id="${contribution.id}">
            <td>
                <label class="table-checkbox-label">
                    <input type="checkbox"
                           class="contribution-checkbox"
                           data-id="${contribution.id}"
                           ${selectedContributions.has(contribution.id) ? 'checked' : ''}
                           aria-label="Selecteer ${contribution.name}">
                </label>
            </td>
            <td class="type-icon-cell">
                <span class="type-badge">${typeIcon} ${typeLabel}</span>
            </td>
            <td>
                <div class="contribution-name">${contribution.name}</div>
            </td>
            <td>
                <span class="status-badge ${contribution.status}">
                    <span class="status-indicator"></span>
                    ${getStatusLabel(contribution.status)}
                </span>
            </td>
            <td>
                <span class="amount-value">${formatAmount(contribution.amount)}</span>
            </td>
            <td>
                <div class="student-count">
                    <svg class="student-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13.3333 17.5V15.8333C13.3333 14.9493 12.9821 14.1014 12.357 13.4763C11.7319 12.8512 10.884 12.5 10 12.5H4.16667C3.28261 12.5 2.43476 12.8512 1.80964 13.4763C1.18452 14.1014 0.833336 14.9493 0.833336 15.8333V17.5M16.6667 6.66667V12.5M19.1667 9.58333H14.1667M10 9.58333C11.8409 9.58333 13.3333 8.09095 13.3333 6.25C13.3333 4.40905 11.8409 2.91667 10 2.91667C8.15906 2.91667 6.66667 4.40905 6.66667 6.25C6.66667 8.09095 8.15906 9.58333 10 9.58333Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>${contribution.students}</span>
                </div>
            </td>
            <td>
                <span class="date-value">${contribution.activatiedatum ? formatDate(contribution.activatiedatum) : '-'}</span>
            </td>
            <td>
                <div class="actions-dropdown" data-contribution-id="${contribution.id}">
                    <button class="actions-toggle" aria-label="Acties voor ${contribution.name}" aria-haspopup="true" aria-expanded="false">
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

    // Add event listeners to checkboxes after rendering
    attachCheckboxListeners();

    // Initialize actions dropdowns
    initializeActionsDropdowns();

    // Update select-all checkbox state
    updateSelectAllCheckbox();
}

// Row action handlers
window.handleAssignRow = function(id) {
    const contribution = contributionsData.find(c => c.id === id);
    console.log('Assign students to contribution:', contribution);
    alert(`Leerlingen toekennen aan: ${contribution.name}\n\nDeze functie zou navigeren naar de toekennen pagina waar je leerlingen kunt selecteren en toewijzen aan deze bijdrage.`);
};

window.handleEditRow = function(id) {
    const contribution = contributionsData.find(c => c.id === id);
    console.log('Edit contribution:', contribution);
    alert(`Bewerk functie voor: ${contribution.name}\n\nDeze functie zou navigeren naar de bewerk pagina.`);
};

window.handleArchiveRow = function(id) {
    selectedContributionId = id;
    const contribution = contributionsData.find(c => c.id === id);
    document.getElementById('archive-contribution-name').textContent = contribution.name;
    showArchiveModal();
};

window.handleDeleteRow = function(id) {
    selectedContributionId = id;
    const contribution = contributionsData.find(c => c.id === id);
    document.getElementById('delete-contribution-name').textContent = contribution.name;
    showDeleteModal();
};

// Checkbox handlers
function handleSelectAll(e) {
    const isChecked = e.target.checked;
    const filteredContributions = getFilteredContributions();

    if (isChecked) {
        // Select all visible contributions
        filteredContributions.forEach(contribution => {
            selectedContributions.add(contribution.id);
        });
    } else {
        // Deselect all visible contributions
        filteredContributions.forEach(contribution => {
            selectedContributions.delete(contribution.id);
        });
    }

    // Re-render to update checkbox states
    renderContributions();
    logSelectedContributions();
    updateBulkActionsBar();
}

function handleContributionCheckbox(e) {
    const id = parseInt(e.target.dataset.id);

    if (e.target.checked) {
        selectedContributions.add(id);
    } else {
        selectedContributions.delete(id);
    }

    // Update select-all checkbox state
    updateSelectAllCheckbox();
    logSelectedContributions();

    // Update bulk actions bar
    updateBulkActionsBar();
}

function attachCheckboxListeners() {
    document.querySelectorAll('.contribution-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', handleContributionCheckbox);
    });
}

function updateSelectAllCheckbox() {
    const selectAllCheckbox = document.getElementById('select-all-checkbox');
    const filteredContributions = getFilteredContributions();
    const visibleIds = filteredContributions.map(c => c.id);
    const allVisibleSelected = visibleIds.length > 0 && visibleIds.every(id => selectedContributions.has(id));

    selectAllCheckbox.checked = allVisibleSelected;
    selectAllCheckbox.indeterminate = !allVisibleSelected && visibleIds.some(id => selectedContributions.has(id));
}

function logSelectedContributions() {
    const selected = Array.from(selectedContributions);
    console.log(`Selected contributions (${selected.length}):`, selected);
}

// Update Bulk Actions Bar visibility and state
function updateBulkActionsBar() {
    const bulkActionsRow = document.getElementById('bulk-actions-row');
    const bulkSelectionCount = document.getElementById('bulk-selection-count');
    const selectedCount = selectedContributions.size;

    // Only show bulk actions when 2 or more items are selected
    if (selectedCount >= 2) {
        // Show bulk actions row
        bulkActionsRow.style.display = '';

        // Update selection count text
        bulkSelectionCount.textContent = `${selectedCount} bijdrage${selectedCount !== 1 ? 'n' : ''} geselecteerd`;

        // Update bulk actions dropdown
        updateBulkActionsDropdown();
    } else {
        // Hide bulk actions row
        bulkActionsRow.style.display = 'none';
    }
}

// Update bulk actions dropdown based on selection
function updateBulkActionsDropdown() {
    // Always show both bulk actions when items are selected
    const bulkActions = [
        {
            id: 'bulk-cancel',
            label: 'Annuleren en terugbetalen',
            hasChevron: false,
            group: 'destructive',
            isDestructive: true
        },
        {
            id: 'bulk-archive',
            label: 'Archiveren',
            hasChevron: false,
            group: 'archive'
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

// Handle bulk actions
function handleBulkAction(actionId) {
    switch(actionId) {
        case 'bulk-cancel':
            handleBulkCancel();
            break;
        case 'bulk-archive':
            handleBulkArchive();
            break;
        default:
            console.warn('Unknown bulk action:', actionId);
    }
}

// Top action handlers (handleNewContribution removed - now using openProductPanel in HTML)

function handleBulkAssign() {
    const selected = Array.from(selectedContributions);
    const contributionNames = selected.map(id => {
        const contrib = contributionsData.find(c => c.id === id);
        return contrib ? contrib.name : `ID ${id}`;
    });

    console.log('Bulk assign selected contributions:', selected);
    console.log('Selected contribution names:', contributionNames);

    alert(`Toekennen aan leerlingen\n\n${selected.length} bijdrage${selected.length !== 1 ? 's' : ''} geselecteerd:\n\n${contributionNames.join('\n')}\n\nDeze functie zou navigeren naar de bulk toekennen pagina waar je leerlingen kunt selecteren voor deze bijdragen.`);
}

// Bulk action handlers
function handleBulkCancel() {
    const selected = Array.from(selectedContributions);
    const contributions = selected.map(id => contributionsData.find(c => c.id === id));

    console.log('Bulk cancel:', contributions);

    // Check if any have payments
    const withPayments = contributions.filter(c => c.hasPayments);

    if (withPayments.length > 0) {
        alert(`Annuleren en terugbetalen\n\n${selected.length} bijdrage${selected.length !== 1 ? 'n' : ''} geselecteerd\n${withPayments.length} met betalingen\n\n→ Impact Preview Modal zou hier getoond worden`);
    } else {
        alert(`Annuleren\n\n${selected.length} bijdrage${selected.length !== 1 ? 'n' : ''} geselecteerd\n\n→ Simpele confirmatie (geen betalingen)`);
    }
}

function handleBulkArchive() {
    const selected = Array.from(selectedContributions);
    const contributionNames = selected.map(id => {
        const contrib = contributionsData.find(c => c.id === id);
        return contrib ? contrib.name : `ID ${id}`;
    });

    console.log('Bulk archive:', selected);

    if (confirm(`Weet je zeker dat je ${selected.length} bijdrage${selected.length !== 1 ? 'n' : ''} wilt archiveren?\n\n${contributionNames.join('\n')}`)) {
        // Archive all selected contributions
        selected.forEach(id => {
            const contribution = contributionsData.find(c => c.id === id);
            if (contribution) {
                contribution.status = 'gearchiveerd';
            }
        });

        // Clear selection
        selectedContributions.clear();

        // Update UI
        updateFilterCounts();
        renderContributions();
        updateBulkActionsBar();

        console.log(`${selected.length} bijdrage${selected.length !== 1 ? 'n' : ''} gearchiveerd`);
    }
}

function handleClearSelection() {
    // Clear all selections
    selectedContributions.clear();

    // Update UI
    renderContributions();
    updateBulkActionsBar();

    console.log('Bulk selection cleared');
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

// Archive modal functions
function showArchiveModal() {
    const modal = document.getElementById('archive-modal');
    modal.classList.add('show');
    // Focus on confirm button for accessibility
    setTimeout(() => {
        document.getElementById('confirm-archive').focus();
    }, 100);
}

function closeArchiveModal() {
    const modal = document.getElementById('archive-modal');
    modal.classList.remove('show');
    selectedContributionId = null;
}

function confirmArchive() {
    if (selectedContributionId === null) return;

    // Find and update the contribution
    const contribution = contributionsData.find(c => c.id === selectedContributionId);
    if (contribution) {
        contribution.status = 'gearchiveerd';
        contribution.updatedDate = new Date().toISOString().split('T')[0];

        // Update UI
        updateFilterCounts();
        renderContributions();
        closeArchiveModal();

        // Show success feedback
        console.log(`Bijdrage "${contribution.name}" is gearchiveerd`);
    }
}

// Delete modal functions
function showDeleteModal() {
    const modal = document.getElementById('delete-modal');
    modal.classList.add('show');
    // Focus on cancel button for safety (destructive action)
    setTimeout(() => {
        document.getElementById('cancel-delete').focus();
    }, 100);
}

function closeDeleteModal() {
    const modal = document.getElementById('delete-modal');
    modal.classList.remove('show');
    selectedContributionId = null;
}

function confirmDelete() {
    if (selectedContributionId === null) return;

    // Find the contribution
    const contributionIndex = contributionsData.findIndex(c => c.id === selectedContributionId);
    if (contributionIndex !== -1) {
        const contribution = contributionsData[contributionIndex];
        const contributionName = contribution.name;

        // Remove from data
        contributionsData.splice(contributionIndex, 1);

        // Update UI
        updateFilterCounts();
        renderContributions();
        closeDeleteModal();

        // Show success feedback
        console.log(`Bijdrage "${contributionName}" is permanent verwijderd`);
    }
}

// ========================================
// ACTIONS DROPDOWN FUNCTIONALITY
// ========================================

// Get context-aware actions for a contribution
function getAvailableActions(contribution) {
    const actions = [];
    const { status, isAssigned, hasPayments } = contribution;

    // Logic from UPDATED requirements: Context-Aware Logica per status

    // Bewerken - Always available except for "Gearchiveerd"
    if (status !== 'gearchiveerd') {
        actions.push({
            id: 'edit',
            label: 'Bewerken',
            hasChevron: true,
            group: 'main'
        });
    }

    // Toewijzen aan leerlingen - Only show if not assigned yet
    if ((status === 'concept' || status === 'verzendklaar' || status === 'actief') && !isAssigned) {
        actions.push({
            id: 'assign',
            label: 'Toewijzen aan leerlingen',
            hasChevron: true,
            group: 'assignment'
        });
    }

    // Annuleren (en terugbetalen) - Only for "Actief" with assigned students
    if (status === 'actief' && isAssigned) {
        actions.push({
            id: 'cancel',
            label: hasPayments ? 'Annuleren en terugbetalen' : 'Annuleren',
            hasChevron: false,
            group: 'cancel',
            isDestructive: true
        });
    }

    // Archiveren - Only for "Gearchiveerd" status (no action for already archived)
    // All other statuses can be archived
    if (status !== 'gearchiveerd') {
        actions.push({
            id: 'archive',
            label: 'Archiveren',
            hasChevron: false,
            group: 'archive'
        });
    }

    return actions;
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

// Initialize all dropdowns after rendering
function initializeActionsDropdowns() {
    const dropdowns = document.querySelectorAll('.actions-dropdown');

    dropdowns.forEach(dropdown => {
        const contributionId = parseInt(dropdown.dataset.contributionId);
        const contribution = contributionsData.find(c => c.id === contributionId);

        if (!contribution) return;

        // Get actions for this contribution
        const actions = getAvailableActions(contribution);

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
                handleDropdownAction(actionId, contribution);
                closeDropdown(dropdown, toggle, menu);
            });
        });

        // Keyboard navigation
        setupDropdownKeyboardNav(dropdown, toggle, menu, menuItems);
    });

    // Close dropdowns when clicking outside (only attach once)
    if (!dropdownListenerAttached) {
        document.addEventListener('click', closeAllDropdowns);
        dropdownListenerAttached = true;
    }
}

// Toggle dropdown open/close
function toggleDropdown(dropdown, toggle, menu) {
    const isOpen = menu.classList.contains('show');

    // Close all other dropdowns first
    closeAllDropdowns();

    if (!isOpen) {
        // Open this dropdown
        menu.classList.add('show');
        toggle.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');

        // Focus first menu item
        const firstItem = menu.querySelector('.actions-menu-item[data-action]');
        if (firstItem) {
            setTimeout(() => firstItem.focus(), 100);
        }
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
        closeDropdown(dropdown, toggle, menu);
    });
}

// Keyboard navigation for dropdown
function setupDropdownKeyboardNav(dropdown, toggle, menu, menuItems) {
    toggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
            e.preventDefault();
            toggleDropdown(dropdown, toggle, menu);
        } else if (e.key === 'Escape') {
            closeDropdown(dropdown, toggle, menu);
        }
    });

    menuItems.forEach((item, index) => {
        item.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                const nextItem = menuItems[index + 1];
                if (nextItem) nextItem.focus();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                const prevItem = menuItems[index - 1];
                if (prevItem) {
                    prevItem.focus();
                } else {
                    toggle.focus();
                }
            } else if (e.key === 'Escape') {
                e.preventDefault();
                closeDropdown(dropdown, toggle, menu);
                toggle.focus();
            } else if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                item.click();
            }
        });
    });
}

// Handle dropdown actions
function handleDropdownAction(actionId, contribution) {
    console.log(`Action: ${actionId}`, contribution);

    switch (actionId) {
        case 'edit':
            console.log(`→ Navigate to edit wizard for: ${contribution.name}`);
            console.log(`  Wizard would check: hasPayments=${contribution.hasPayments}`);
            console.log(`  On save with amount change, show Impact Modal if needed`);
            alert(`Bewerken: ${contribution.name}\n\n→ Open edit wizard\n→ Pre-fill current values\n→ On save: check if amount changed + has payments\n→ Show Impact Modal if needed`);
            break;

        case 'assign':
            console.log(`→ Navigate to assign students page for: ${contribution.name}`);
            alert(`Toewijzen aan leerlingen: ${contribution.name}\n\n→ Navigate to bijdrage-toewijzen.html\n→ Select students to assign`);
            break;

        case 'cancel':
            console.log(`→ Show Impact Preview Modal for: ${contribution.name}`);
            console.log(`  Has payments: ${contribution.hasPayments}`);
            console.log(`  Payment count: ${contribution.paymentCount}`);
            if (contribution.hasPayments) {
                alert(`Annuleren: ${contribution.name}\n\n→ Impact Preview Modal\n→ ${contribution.paymentCount} betalingen detected\n→ Show refund calculations\n→ Confirm cancellation with refunds`);
            } else {
                alert(`Annuleren: ${contribution.name}\n\n→ Simple confirmation\n→ No payments to refund\n→ Confirm cancellation`);
            }
            break;

        case 'archive':
            console.log(`→ Archive contribution: ${contribution.name}`);
            handleArchiveRow(contribution.id);
            break;

        default:
            console.log(`Unknown action: ${actionId}`);
    }
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function getStatusLabel(status) {
    const statusMap = {
        'concept': 'Concept',
        'verzendklaar': 'Verzendklaar',
        'actief': 'Actief',
        'gearchiveerd': 'Gearchiveerd'
    };
    return statusMap[status] || status;
}

function formatAmount(amount) {
    // Format: €\u00A015,00 (euro sign + non-breaking space + amount)
    return `€\u00A0${amount.toFixed(2).replace('.', ',')}`;
}

function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
}

// ========================================
// DATE RANGE SELECTOR - USING SHARED COMPONENT
// ========================================

// Initialize shared date range filter component
const dateRangeFilter = new DateRangeFilter({
    triggerSelector: '#date-range-trigger',
    modalSelector: '#date-range-modal',
    onApply: (startDate, endDate) => {
        // Update filter state
        datumVan = startDate;
        datumTot = endDate;

        // Re-render table with new filters
        renderContributions();
    },
    defaultLabel: 'Activatiedatum'
});
