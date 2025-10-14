// Sponsor Detail JavaScript
// Handles sponsor detail page, bijdragen table, status filters, and notities

// ============================================================================
// DATA MANAGEMENT
// ============================================================================

let currentSponsor = null;
let currentFilter = 'alle';

// Get data from localStorage
function getSponsors() {
    return JSON.parse(localStorage.getItem('geefmee_sponsors') || '[]');
}

function getBijdragen() {
    return JSON.parse(localStorage.getItem('geefmee_bijdragen') || '[]');
}

function saveSponsors(sponsors) {
    localStorage.setItem('geefmee_sponsors', JSON.stringify(sponsors));
}

// Get sponsor by ID
function getSponsorById(sponsorId) {
    const sponsors = getSponsors();
    return sponsors.find(s => s.sponsor_id === sponsorId);
}

// Get bijdragen for sponsor
function getBijdragenForSponsor(sponsorId) {
    const bijdragen = getBijdragen();
    return bijdragen.filter(b => b.sponsor_id === sponsorId);
}

// ============================================================================
// URL PARAMETERS
// ============================================================================

function getSponsorIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

// ============================================================================
// CALCULATIONS
// ============================================================================

function calculateTotalAmount(bijdragen) {
    return bijdragen.reduce((total, bijdrage) => {
        return total + (bijdrage.bedrag_per_leerling * bijdrage.aantal_leerlingen);
    }, 0);
}

function getStatusCounts(bijdragen) {
    const counts = {
        alle: bijdragen.length,
        concept: 0,
        verzendklaar: 0,
        actief: 0,
        gearchiveerd: 0
    };

    bijdragen.forEach(bijdrage => {
        if (counts.hasOwnProperty(bijdrage.status)) {
            counts[bijdrage.status]++;
        }
    });

    return counts;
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

function formatDate(dateString) {
    if (!dateString) return '—';

    const date = new Date(dateString);
    return date.toLocaleDateString('nl-NL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('nl-NL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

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
// HEADER RENDERING
// ============================================================================

function renderSponsorHeader(sponsor, bijdragen) {
    document.getElementById('sponsor-naam').textContent = sponsor.naam;
    document.getElementById('sponsor-contactpersoon').textContent = sponsor.contactpersoon || '—';
    document.getElementById('sponsor-email').textContent = sponsor.email;

    const totalAmount = calculateTotalAmount(bijdragen);
    document.getElementById('totaal-bedrag').textContent = formatCurrency(totalAmount);
    document.getElementById('aantal-bijdragen').textContent = `${bijdragen.length} ${bijdragen.length === 1 ? 'bijdrage' : 'bijdragen'}`;
}

// ============================================================================
// STATUS FILTERS
// ============================================================================

function updateStatusFilters(bijdragen) {
    const counts = getStatusCounts(bijdragen);

    // Update counts
    Object.keys(counts).forEach(status => {
        const countElement = document.getElementById(`count-${status}`);
        if (countElement) {
            countElement.textContent = counts[status];
        }
    });

    // Setup filter click handlers
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const status = chip.dataset.status;
            setActiveFilter(status);
            renderBijdragenTable(bijdragen, status);
        });
    });
}

function setActiveFilter(status) {
    currentFilter = status;

    // Update UI
    document.querySelectorAll('.filter-chip').forEach(chip => {
        if (chip.dataset.status === status) {
            chip.classList.add('active');
        } else {
            chip.classList.remove('active');
        }
    });
}

// ============================================================================
// BIJDRAGEN TABLE
// ============================================================================

function renderBijdragenTable(bijdragen, filterStatus = 'alle') {
    const tbody = document.getElementById('bijdragen-body');
    const container = document.getElementById('bijdragen-container');
    const emptyState = document.getElementById('bijdragen-empty-state');

    // Filter bijdragen by status
    let filteredBijdragen = bijdragen;
    if (filterStatus !== 'alle') {
        filteredBijdragen = bijdragen.filter(b => b.status === filterStatus);
    }

    // Show empty state if no bijdragen
    if (bijdragen.length === 0) {
        container.style.display = 'none';
        emptyState.style.display = 'flex';
        return;
    } else {
        container.style.display = 'block';
        emptyState.style.display = 'none';
    }

    // If filter results in empty, show all but with message
    if (filteredBijdragen.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; padding: 32px; color: var(--gray-500);">
                    Geen bijdragen met status "${filterStatus}"
                </td>
            </tr>
        `;
        return;
    }

    // Clear existing rows
    tbody.innerHTML = '';

    // Render each bijdrage
    filteredBijdragen.forEach(bijdrage => {
        const row = document.createElement('tr');

        // Calculate total amount (bedrag_per_leerling * aantal_leerlingen)
        const totalAmount = bijdrage.bedrag_per_leerling * bijdrage.aantal_leerlingen;

        row.innerHTML = `
            <td>
                <div style="font-weight: 500; color: var(--gray-900);">
                    ${escapeHtml(bijdrage.naam)}
                </div>
            </td>
            <td>
                ${renderStatusBadge(bijdrage.status)}
            </td>
            <td style="text-align: right; font-weight: 500;">
                ${formatCurrency(totalAmount)}
            </td>
            <td>
                ${formatDate(bijdrage.verzenddatum || bijdrage.activatiedatum)}
            </td>
        `;

        tbody.appendChild(row);
    });
}

function renderStatusBadge(status) {
    const statusConfig = {
        concept: { label: 'Concept', class: 'status-concept' },
        verzendklaar: { label: 'Verzendklaar', class: 'status-verzendklaar' },
        actief: { label: 'Actief', class: 'status-active' },
        gearchiveerd: { label: 'Gearchiveerd', class: 'status-archived' }
    };

    const config = statusConfig[status] || { label: status, class: '' };

    // Use universal status badge with status dot
    return `
        <span class="status-badge ${config.class}">
            <span class="status-dot"></span>
            ${config.label}
        </span>
    `;
}

// ============================================================================
// NOTITIES
// ============================================================================

function renderNotitiesTable(sponsor) {
    const tbody = document.getElementById('notities-body');
    const container = document.getElementById('notities-container');
    const emptyState = document.getElementById('notities-empty-state');

    const notities = sponsor.notities || [];

    // Show empty state if no notities
    if (notities.length === 0) {
        container.style.display = 'none';
        emptyState.style.display = 'flex';
        return;
    } else {
        container.style.display = 'block';
        emptyState.style.display = 'none';
    }

    // Clear existing rows
    tbody.innerHTML = '';

    // Sort notities by date (newest first)
    const sortedNotities = [...notities].sort((a, b) => {
        return new Date(b.datum) - new Date(a.datum);
    });

    // Render each notitie
    sortedNotities.forEach(notitie => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td style="color: var(--gray-600); font-size: 0.875rem;">
                ${formatDate(notitie.datum)}
            </td>
            <td>
                ${escapeHtml(notitie.tekst)}
            </td>
            <td style="color: var(--gray-600); font-size: 0.875rem;">
                ${escapeHtml(notitie.gebruiker)}
            </td>
        `;

        tbody.appendChild(row);
    });
}

// ============================================================================
// NOTITIE FORM
// ============================================================================

function toggleNoteForm() {
    const form = document.getElementById('notitie-form');
    const isVisible = form.style.display !== 'none';

    if (isVisible) {
        form.style.display = 'none';
    } else {
        form.style.display = 'block';
        document.getElementById('notitie-tekst').focus();
    }
}

function cancelNote() {
    document.getElementById('notitie-form').style.display = 'none';
    document.getElementById('notitie-tekst').value = '';
    updateCharCount();
}

function saveNote() {
    const tekst = document.getElementById('notitie-tekst').value.trim();

    // Validation
    if (!tekst) {
        alert('Voer een notitie in');
        return;
    }

    if (tekst.length > 500) {
        alert('Notitie mag maximaal 500 karakters bevatten');
        return;
    }

    // Create new notitie
    const newNotitie = {
        notitie_id: `n-${Date.now()}`,
        tekst: tekst,
        datum: new Date().toISOString(),
        gebruiker: 'Marianne' // Fixed user for MVP
    };

    // Add to sponsor
    const sponsors = getSponsors();
    const sponsor = sponsors.find(s => s.sponsor_id === currentSponsor.sponsor_id);

    if (sponsor) {
        if (!sponsor.notities) {
            sponsor.notities = [];
        }
        sponsor.notities.push(newNotitie);

        // Save to localStorage
        saveSponsors(sponsors);

        // Update current sponsor reference
        currentSponsor = sponsor;

        // Re-render notities table
        renderNotitiesTable(sponsor);

        // Reset form
        cancelNote();

        console.log('Notitie saved successfully');
    } else {
        alert('Fout bij opslaan notitie');
    }
}

function updateCharCount() {
    const tekst = document.getElementById('notitie-tekst').value;
    document.getElementById('char-count').textContent = tekst.length;
}

// ============================================================================
// PAGE INITIALIZATION
// ============================================================================

function initializePage() {
    const sponsorId = getSponsorIdFromUrl();

    if (!sponsorId) {
        alert('Geen sponsor ID gevonden');
        window.location.href = 'sponsor-overzicht.html';
        return;
    }

    const sponsor = getSponsorById(sponsorId);

    if (!sponsor) {
        alert('Sponsor niet gevonden');
        window.location.href = 'sponsor-overzicht.html';
        return;
    }

    currentSponsor = sponsor;

    // Get bijdragen for this sponsor
    const bijdragen = getBijdragenForSponsor(sponsorId);

    // Render page
    renderSponsorHeader(sponsor, bijdragen);
    updateStatusFilters(bijdragen);
    renderBijdragenTable(bijdragen, 'alle');
    renderNotitiesTable(sponsor);

    // Setup notitie textarea char counter
    const textarea = document.getElementById('notitie-tekst');
    textarea.addEventListener('input', updateCharCount);

    console.log('Sponsor detail page loaded:', sponsor.naam);
}

// ============================================================================
// GLOBAL FUNCTIONS (called from HTML)
// ============================================================================

window.toggleNoteForm = toggleNoteForm;
window.cancelNote = cancelNote;
window.saveNote = saveNote;

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    initializePage();
});
