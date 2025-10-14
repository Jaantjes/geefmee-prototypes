/* ========================================
   TYPE-BASED ROUTING LOGIC
   Toont juiste content gebaseerd op bijdrage type
   ======================================== */

// Bijdrage type komt van artikel-aanmaken
// Mogelijke waarden: "regulier", "keuzeartikel", "borg", "extern"
const BIJDRAGE_TYPE = "regulier"; // TODO: Haal dit op van backend/localStorage

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeTypeBasedRouting();
});

function initializeTypeBasedRouting() {
    const bijdrageType = getBijdrageType();

    console.log(`Bijdrage type: ${bijdrageType}`);

    // Route content based on type
    if (bijdrageType === "extern") {
        // Externe financiering: toon alleen sponsor flows
        showSponsorFlows();
        hideBetalerSection(); // Betaler is verplicht voor sponsors
    } else {
        // Regulier/Keuzeartikel/Borg: toon alleen ouder flows
        showOuderFlows();
        autoSkipBetalerSection(); // Betaler wordt automatisch overgeslagen
    }
}

// ========================================
// TYPE DETECTION
// ========================================

function getBijdrageType() {
    // Prioriteit:
    // 1. Check window.bijdrageData (vanuit backend)
    // 2. Check localStorage (draft)
    // 3. Fallback naar "regulier"

    if (window.bijdrageData && window.bijdrageData.type) {
        return window.bijdrageData.type;
    }

    const draft = localStorage.getItem('bijdrage_activatie_draft');
    if (draft) {
        try {
            const data = JSON.parse(draft);
            if (data.type) return data.type;
        } catch (e) {
            console.error('Failed to parse draft:', e);
        }
    }

    // Fallback
    return BIJDRAGE_TYPE;
}

// ========================================
// SPONSOR FLOWS (voor externe financiering)
// ========================================

function showSponsorFlows() {
    // Communicatie Wizard - Stap 1: Kanaal
    document.getElementById('tab-ouders-kanaal').style.display = 'none';
    document.getElementById('tab-sponsors-kanaal').style.display = 'block';

    // Bericht - Stap 2
    document.getElementById('tab-ouders-bericht').style.display = 'none';
    document.getElementById('tab-sponsors-bericht').style.display = 'block';

    // Timing - Stap 3
    document.getElementById('tab-ouders-timing').style.display = 'none';
    document.getElementById('tab-sponsors-timing').style.display = 'block';

    // Betaler Modal
    document.getElementById('tab-ouders-betaler').style.display = 'none';
    document.getElementById('tab-sponsors-betaler').style.display = 'block';

    // Update checklist section status
    const betalerSection = document.getElementById('section-betaler');
    betalerSection.classList.add('required');
    betalerSection.querySelector('.section-summary').textContent = 'Sponsor nog niet toegewezen';

    console.log('✅ Sponsor flows activated');
}

function hideBetalerSection() {
    // Betaler sectie blijft zichtbaar voor sponsors
    const betalerSection = document.getElementById('section-betaler');
    betalerSection.style.display = 'block';
}

// ========================================
// OUDER FLOWS (voor regulier/keuzeartikel/borg)
// ========================================

function showOuderFlows() {
    // Communicatie Wizard - Stap 1: Kanaal
    document.getElementById('tab-ouders-kanaal').style.display = 'block';
    document.getElementById('tab-sponsors-kanaal').style.display = 'none';

    // Bericht - Stap 2
    document.getElementById('tab-ouders-bericht').style.display = 'block';
    document.getElementById('tab-sponsors-bericht').style.display = 'none';

    // Timing - Stap 3
    document.getElementById('tab-ouders-timing').style.display = 'block';
    document.getElementById('tab-sponsors-timing').style.display = 'none';

    // Betaler Modal
    document.getElementById('tab-ouders-betaler').style.display = 'block';
    document.getElementById('tab-sponsors-betaler').style.display = 'none';

    console.log('✅ Ouder flows activated');
}

function autoSkipBetalerSection() {
    // Betaler sectie wordt automatisch completed voor ouders
    const betalerSection = document.getElementById('section-betaler');

    // Mark as completed
    betalerSection.classList.remove('required');
    betalerSection.classList.add('completed');

    // Update status indicator
    const statusIndicator = betalerSection.querySelector('.section-status');
    statusIndicator.textContent = '✅';

    // Update summary
    const summary = betalerSection.querySelector('.section-summary');
    summary.textContent = 'Ouders betalen (bedrag ingesteld bij aanmaken)';

    // Change button to "Bekijk" instead of "Instellen"
    const button = betalerSection.querySelector('.btn-expand');
    button.textContent = 'Bekijk →';

    console.log('✅ Betaler section auto-completed for ouders');
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function isSponsorType() {
    return getBijdrageType() === "extern";
}

function isOuderType() {
    const type = getBijdrageType();
    return ['regulier', 'keuzeartikel', 'borg'].includes(type);
}

// Export for use in other scripts
window.bijdrageTypeRouter = {
    getBijdrageType,
    isSponsorType,
    isOuderType
};
