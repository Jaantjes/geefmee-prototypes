// Sponsoroverzicht JavaScript
// Handles table rendering, search, filtering, and navigation

// ============================================================================
// DATA INITIALIZATION
// ============================================================================

// Dummy data as specified in requirements
const dummyData = {
    sponsors: [
        {
            sponsor_id: "sp-001",
            naam: "Schoolfoto BV",
            contactpersoon: "Marieke van Dijk",
            email: "info@schoolfotobv.nl",
            type: "externe_financier",
            notities: [
                { notitie_id: "n-001", tekst: "Factuur herstuurd per e-mail", datum: "2024-10-09T10:30:00Z", gebruiker: "Marianne" },
                { notitie_id: "n-002", tekst: "Sponsor bevestigd deelname schoolfotoactie", datum: "2024-09-02T14:15:00Z", gebruiker: "Marianne" }
            ]
        },
        {
            sponsor_id: "sp-002",
            naam: "Busbedrijf X",
            contactpersoon: "Peter Jansen",
            email: "p.jansen@busbedrijfx.nl",
            type: "externe_financier",
            notities: []
        },
        {
            sponsor_id: "sp-003",
            naam: "Rabobank",
            contactpersoon: null,
            email: "sponsoring@rabobank.nl",
            type: "externe_financier",
            notities: [
                { notitie_id: "n-003", tekst: "Jaarlijkse sponsor, vaste bijdrage €2500", datum: "2024-09-01T09:00:00Z", gebruiker: "Marianne" }
            ]
        },
        {
            sponsor_id: "sp-004",
            naam: "Lokale Bakkerij",
            contactpersoon: "Jan Bakker",
            email: "info@lokalebakkerij.nl",
            type: "externe_financier",
            notities: [
                { notitie_id: "n-004", tekst: "In gesprek over toekomstige samenwerking", datum: "2024-10-08T11:00:00Z", gebruiker: "Marianne" }
            ]
        }
    ],
    bijdragen: [
        { bijdrage_id: "b-001", naam: "Schoolpas, schoolfoto", status: "actief", bedrag_per_leerling: 12.50, aantal_leerlingen: 450, sponsor_id: "sp-001", activatiedatum: "2024-09-01" },
        { bijdrage_id: "b-002", naam: "Schoolreis-bijdrage", status: "concept", bedrag_per_leerling: 5.00, aantal_leerlingen: 120, sponsor_id: "sp-001", activatiedatum: null },
        { bijdrage_id: "b-003", naam: "Lunchpakket sportdag", status: "verzendklaar", bedrag_per_leerling: 2.50, aantal_leerlingen: 200, sponsor_id: "sp-001", activatiedatum: null },
        { bijdrage_id: "b-004", naam: "Jaarlijkse donatie", status: "actief", bedrag_per_leerling: 2500.00, aantal_leerlingen: 1, sponsor_id: "sp-003", activatiedatum: "2024-09-01" },
        { bijdrage_id: "b-005", naam: "Kerst-cadeaus", status: "actief", bedrag_per_leerling: 5000.00, aantal_leerlingen: 1, sponsor_id: "sp-003", activatiedatum: "2024-12-01" }
    ]
};

// Initialize localStorage if empty
function initializeData() {
    if (!localStorage.getItem('geefmee_sponsors')) {
        localStorage.setItem('geefmee_sponsors', JSON.stringify(dummyData.sponsors));
    }
    if (!localStorage.getItem('geefmee_bijdragen')) {
        localStorage.setItem('geefmee_bijdragen', JSON.stringify(dummyData.bijdragen));
    }
}

// Get data from localStorage
function getSponsors() {
    return JSON.parse(localStorage.getItem('geefmee_sponsors') || '[]');
}

function getBijdragen() {
    return JSON.parse(localStorage.getItem('geefmee_bijdragen') || '[]');
}

// ============================================================================
// CALCULATIONS
// ============================================================================

// Calculate total amount for a sponsor (sum of all bijdragen)
function calculateTotalAmount(sponsorId) {
    const bijdragen = getBijdragen();
    const sponsorBijdragen = bijdragen.filter(b => b.sponsor_id === sponsorId);

    return sponsorBijdragen.reduce((total, bijdrage) => {
        return total + (bijdrage.bedrag_per_leerling * bijdrage.aantal_leerlingen);
    }, 0);
}

// Get number of bijdragen for a sponsor
function getBijdragenCount(sponsorId) {
    const bijdragen = getBijdragen();
    return bijdragen.filter(b => b.sponsor_id === sponsorId).length;
}

// Calculate sponsor status based on bijdragen
// Priority: Actief > Inactief (heeft bijdragen maar geen actieve)
function calculateSponsorStatus(sponsorId) {
    const bijdragen = getBijdragen();
    const sponsorBijdragen = bijdragen.filter(b => b.sponsor_id === sponsorId);

    if (sponsorBijdragen.length === 0) {
        return 'lead'; // Geen bijdragen = Lead
    }

    const hasActief = sponsorBijdragen.some(b => b.status === 'actief');
    if (hasActief) {
        return 'actief';
    }

    return 'inactief'; // Heeft bijdragen maar geen actieve
}

// ============================================================================
// FORMATTING
// ============================================================================

function formatCurrency(amount) {
    return new Intl.NumberFormat('nl-NL', {
        style: 'currency',
        currency: 'EUR'
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('nl-NL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    }).format(date);
}

// ============================================================================
// TABLE RENDERING
// ============================================================================

function renderTable(sponsors = null) {
    if (!sponsors) {
        sponsors = getSponsors();
    }

    const tbody = document.getElementById('table-body');
    const tableContainer = document.getElementById('table-container');
    const emptyState = document.getElementById('empty-state');

    // Filter sponsors based on search and type filter
    const filteredSponsors = applyFilters(sponsors);

    // Show/hide empty state
    if (filteredSponsors.length === 0) {
        tableContainer.style.display = 'none';
        emptyState.style.display = 'block';
        updateEmptyStateMessage();
        return;
    } else {
        tableContainer.style.display = 'block';
        emptyState.style.display = 'none';
    }

    // Clear existing rows
    tbody.innerHTML = '';

    // Render each sponsor
    filteredSponsors.forEach(sponsor => {
        const row = document.createElement('tr');

        const bijdragenCount = getBijdragenCount(sponsor.sponsor_id);
        const totalAmount = calculateTotalAmount(sponsor.sponsor_id);
        const status = calculateSponsorStatus(sponsor.sponsor_id);

        // Status badge HTML
        const statusLabels = {
            'actief': 'Actief',
            'inactief': 'Inactief',
            'lead': 'Lead'
        };
        const statusBadge = `
            <span class="status-badge status-${status}">
                <span class="status-dot"></span>
                ${statusLabels[status]}
            </span>
        `;

        // Get latest date from notities or bijdragen
        let latestDate = null;
        if (sponsor.notities && sponsor.notities.length > 0) {
            const dates = sponsor.notities.map(n => new Date(n.datum));
            latestDate = new Date(Math.max(...dates));
        }
        const dateDisplay = latestDate ? formatDate(latestDate) : '<span style="color: var(--gray-400);">—</span>';

        row.dataset.sponsorId = sponsor.sponsor_id;
        row.onclick = (e) => {
            if (!e.target.closest('.table-checkbox-label') && !e.target.closest('.actions-dropdown')) {
                viewSponsor(sponsor.sponsor_id);
            }
        };

        row.innerHTML = `
            <td>
                <label class="table-checkbox-label">
                    <input type="checkbox" class="row-checkbox" data-id="${sponsor.sponsor_id}">
                </label>
            </td>
            <td>
                <div style="font-weight: 600; color: var(--gray-900);">
                    ${escapeHtml(sponsor.naam)}
                </div>
            </td>
            <td>${sponsor.contactpersoon ? escapeHtml(sponsor.contactpersoon) : '<span style="color: var(--gray-400);">—</span>'}</td>
            <td>${statusBadge}</td>
            <td style="text-align: right; font-weight: 500;">${bijdragenCount}</td>
            <td style="text-align: right;">
                <span style="font-weight: 600; color: var(--gray-900);">
                    ${formatCurrency(totalAmount)}
                </span>
            </td>
            <td>${dateDisplay}</td>
            <td onclick="event.stopPropagation()">
                <div class="actions-dropdown" data-sponsor-id="${sponsor.sponsor_id}">
                    <button class="actions-toggle" aria-label="Acties voor ${escapeHtml(sponsor.naam)}" aria-haspopup="true" aria-expanded="false">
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
        `;

        tbody.appendChild(row);
    });

    initializeActionsDropdowns();
}

// ============================================================================
// FILTERING & SEARCH
// ============================================================================

let searchQuery = '';
let statusFilter = 'alle'; // Default: show all sponsors

function applyFilters(sponsors) {
    let filtered = [...sponsors];

    // Apply status filter
    if (statusFilter !== 'alle') {
        filtered = filtered.filter(sponsor => {
            const status = calculateSponsorStatus(sponsor.sponsor_id);

            switch (statusFilter) {
                case 'actief':
                    return status === 'actief';
                case 'inactief':
                    return status === 'inactief';
                case 'lead':
                    return status === 'lead';
                default:
                    return true;
            }
        });
    }

    // Apply search filter
    if (searchQuery) {
        filtered = filtered.filter(sponsor =>
            sponsor.naam.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    return filtered;
}

function handleSearch(event) {
    searchQuery = event.target.value;

    // Show/hide clear button
    const clearBtn = document.getElementById('clear-search-btn');
    if (searchQuery) {
        clearBtn.style.display = 'block';
    } else {
        clearBtn.style.display = 'none';
    }

    // Debounce search (300ms as per requirements)
    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
        renderTable();
    }, 300);
}

function clearSearch() {
    searchQuery = '';
    document.getElementById('search-input').value = '';
    document.getElementById('clear-search-btn').style.display = 'none';
    renderTable();
}

function handleStatusFilter(status) {
    statusFilter = status;

    // Update active state on filter chips
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.classList.remove('active');
    });
    document.getElementById(`filter-${status}`).classList.add('active');

    renderTable();
    updateFilterCounts();
}

function resetFilters() {
    searchQuery = '';
    statusFilter = 'alle';
    document.getElementById('search-input').value = '';
    document.getElementById('clear-search-btn').style.display = 'none';

    // Reset filter chips to "Alle"
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.classList.remove('active');
    });
    document.getElementById('filter-alle').classList.add('active');

    renderTable();
    updateFilterCounts();
}

function updateFilterCounts() {
    const sponsors = getSponsors();

    // Count sponsors for each filter
    let countAlle = sponsors.length;
    let countActief = 0;
    let countInactief = 0;
    let countLead = 0;

    sponsors.forEach(sponsor => {
        const status = calculateSponsorStatus(sponsor.sponsor_id);

        if (status === 'actief') {
            countActief++;
        } else if (status === 'inactief') {
            countInactief++;
        } else if (status === 'lead') {
            countLead++;
        }
    });

    // Update counts in UI
    document.getElementById('count-alle').textContent = countAlle;
    document.getElementById('count-actief').textContent = countActief;
    document.getElementById('count-inactief').textContent = countInactief;
    document.getElementById('count-lead').textContent = countLead;
}

function updateEmptyStateMessage() {
    const emptyMessage = document.getElementById('empty-state-message');

    if (searchQuery || statusFilter !== 'alle') {
        emptyMessage.textContent = 'Er zijn geen sponsors die voldoen aan je filters.';
    } else {
        emptyMessage.textContent = 'Er zijn nog geen sponsors toegevoegd aan het systeem.';
    }
}

// ============================================================================
// NAVIGATION
// ============================================================================

function viewSponsor(sponsorId) {
    window.location.href = `sponsor-detail.html?id=${sponsorId}`;
}

// ============================================================================
// ACTIONS DROPDOWN FUNCTIONS
// ============================================================================

function initializeActionsDropdowns() {
    const dropdowns = document.querySelectorAll('.actions-dropdown');

    dropdowns.forEach(dropdown => {
        const sponsorId = dropdown.dataset.sponsorId;
        const sponsors = getSponsors();
        const sponsor = sponsors.find(s => s.sponsor_id === sponsorId);

        if (!sponsor) return;

        // Get available actions for this sponsor
        const actions = getAvailableActionsForSponsor(sponsor);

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
                handleRowAction(actionId, sponsor);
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

function getAvailableActionsForSponsor(sponsor) {
    const actions = [];
    const status = calculateSponsorStatus(sponsor.sponsor_id);

    // Always available actions
    actions.push({
        id: 'view-details',
        label: 'Bekijk details',
        hasChevron: true
    });

    actions.push({
        id: 'add-notitie',
        label: 'Notitie toevoegen',
        hasChevron: false
    });

    actions.push({
        id: 'edit-contact',
        label: 'Bewerk contactgegevens',
        hasChevron: false
    });

    // Conditional actions based on status
    if (status === 'lead') {
        actions.push({
            id: 'convert-to-sponsor',
            label: 'Omzetten naar sponsor',
            hasChevron: false
        });
    }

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

function handleRowAction(actionId, sponsor) {
    console.log(`Action ${actionId} for sponsor ${sponsor.naam}`);

    switch(actionId) {
        case 'view-details':
            viewSponsor(sponsor.sponsor_id);
            break;
        case 'add-notitie':
            alert(`Notitie toevoegen voor ${sponsor.naam}`);
            break;
        case 'edit-contact':
            alert(`Bewerk contactgegevens voor ${sponsor.naam}`);
            break;
        case 'convert-to-sponsor':
            alert(`Omzetten van lead ${sponsor.naam} naar actieve sponsor`);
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

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize data
    initializeData();

    // Render table
    renderTable();

    // Update filter counts
    updateFilterCounts();

    // Setup event listeners
    document.getElementById('search-input').addEventListener('input', handleSearch);
    document.getElementById('clear-search-btn').addEventListener('click', clearSearch);

    // Setup status filter chip listeners
    document.getElementById('filter-alle').addEventListener('click', () => handleStatusFilter('alle'));
    document.getElementById('filter-actief').addEventListener('click', () => handleStatusFilter('actief'));
    document.getElementById('filter-inactief').addEventListener('click', () => handleStatusFilter('inactief'));
    document.getElementById('filter-lead').addEventListener('click', () => handleStatusFilter('lead'));

    // Setup nieuwe sponsor button
    document.getElementById('btn-nieuwe-sponsor').addEventListener('click', openNieuweSponsorModal);

    console.log('Sponsoroverzicht loaded successfully');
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
    defaultLabel: 'Datum'
});

// ============================================================================
// NIEUWE SPONSOR MODAL FUNCTIONS
// ============================================================================

function openNieuweSponsorModal() {
    const modal = document.getElementById('nieuwe-sponsor-modal');
    modal.style.display = 'flex';

    // Reset form
    document.getElementById('nieuwe-sponsor-form').reset();
}

function closeNieuweSponsorModal() {
    const modal = document.getElementById('nieuwe-sponsor-modal');
    modal.style.display = 'none';
}

function saveNieuweSponsor() {
    const form = document.getElementById('nieuwe-sponsor-form');

    // Validate required fields
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Get form values
    const bedrijfsnaam = document.getElementById('bedrijfsnaam').value.trim();
    const contactpersoon = document.getElementById('contactpersoon').value.trim() || null;
    const kvkNr = document.getElementById('kvk-nr').value.trim() || null;
    const btwNr = document.getElementById('btw-nr').value.trim() || null;
    const factuuradres = document.getElementById('factuuradres').value.trim() || null;
    const email = document.getElementById('email').value.trim();
    const telefoonnummer = document.getElementById('telefoonnummer').value.trim() || null;

    // Generate unique sponsor ID
    const sponsors = getSponsors();
    const sponsorId = `sp-${String(sponsors.length + 1).padStart(3, '0')}`;

    // Create new sponsor object
    const newSponsor = {
        sponsor_id: sponsorId,
        naam: bedrijfsnaam,
        contactpersoon: contactpersoon,
        kvk_nummer: kvkNr,
        btw_nummer: btwNr,
        factuuradres: factuuradres,
        email: email,
        telefoonnummer: telefoonnummer,
        type: "externe_financier",
        notities: []
    };

    // Add to localStorage
    sponsors.push(newSponsor);
    localStorage.setItem('geefmee_sponsors', JSON.stringify(sponsors));

    // Close modal
    closeNieuweSponsorModal();

    // Refresh table and filters
    renderTable();
    updateFilterCounts();

    // Show success message
    alert(`Sponsor "${bedrijfsnaam}" is succesvol toegevoegd!`);
}

// Make functions globally available for onclick handlers
window.openNieuweSponsorModal = openNieuweSponsorModal;
window.closeNieuweSponsorModal = closeNieuweSponsorModal;
window.saveNieuweSponsor = saveNieuweSponsor;
