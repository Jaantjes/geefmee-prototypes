/* ========================================
   BIJDRAGE ACTIVEREN - MAILCHIMP CHECKLIST PATTERN
   Interactive functionality for checklist-based activation
   ======================================== */

// ========================================
// STATE MANAGEMENT
// ========================================

let activeSection = null; // Track which section is currently open

const state = {
  bijdrage: {
    naam: 'Schoolweek Londen 2025',
    bedrag: 450.00,
    completed: true,
    // Payment structure configured during bijdrage creation
    paymentStructure: [
      { type: 'ouders', bedrag: 270 },
      { type: 'sponsor', slot: 1, bedrag: 120, assignedSponsor: null },
      { type: 'sponsor', slot: 2, bedrag: 60, assignedSponsor: null }
    ]
  },
  leerlingen: {
    selected: [],
    completed: false
  },
  betaler: {
    sponsorAssignments: {}, // Maps slot number to sponsor ID
    completed: false
  },
  communicatie: {
    ouders: {
      email: { enabled: true, available: 8, total: 8 },
      whatsapp: { enabled: false, available: 6, total: 8 },
      sms: { enabled: false, available: 7, total: 8 }
    },
    sponsors: {
      email: { enabled: true }, // Always enabled
      type: 'direct', // 'direct' or 'portal'
      pdfBijlage: true,
      betaallink: true,
      ccFinancien: false
    },
    completed: true // Default is acceptable
  },
  bericht: {
    ouders: {
      subject: 'Schoolweek Londen 2025',
      body: 'Beste ouders,\n\nBinnenkort gaat de 5e klas op schoolreis naar Londen...'
    },
    sponsors: {
      subject: 'Factuur - Sponsoring Schoolweek Londen 2025',
      body: 'Beste {SPONSOR_NAAM},\n\nHartelijk dank voor uw sponsoring...'
    },
    completed: true // Default template acceptable
  },
  timing: {
    ouders: {
      type: 'now', // 'now' or 'scheduled'
      scheduledDate: null,
      scheduledTime: null,
      reminders: []
    },
    sponsors: {
      type: 'now', // 'now' or 'scheduled'
      scheduledDate: null,
      scheduledTime: null,
      paymentTerms: 30 // days
    },
    completed: true // Default is acceptable
  }
};

// Dummy student data with vakken
const allLeerlingen = [
  { id: 'L001', naam: 'Jan Jansen', klas: '4A', leerjaar: '4', niveau: 'HAVO', vak: 'Wiskunde' },
  { id: 'L002', naam: 'Lisa de Vries', klas: '4A', leerjaar: '4', niveau: 'HAVO', vak: 'Engels' },
  { id: 'L003', naam: 'Ahmed Al-Rahman', klas: '4B', leerjaar: '4', niveau: 'HAVO', vak: 'Nederlands' },
  { id: 'L004', naam: 'Sophie van Dijk', klas: '4B', leerjaar: '4', niveau: 'VWO', vak: 'Wiskunde' },
  { id: 'L005', naam: 'Mohammed Hassan', klas: '4C', leerjaar: '4', niveau: 'VWO', vak: 'Scheikunde' },
  { id: 'L006', naam: 'Emma Peters', klas: '4C', leerjaar: '4', niveau: 'VWO', vak: 'Biologie' },
  { id: 'L007', naam: 'Tim Bakker', klas: '4A', leerjaar: '4', niveau: 'HAVO', vak: 'Geschiedenis' },
  { id: 'L008', naam: 'Fatima Yilmaz', klas: '4A', leerjaar: '4', niveau: 'HAVO', vak: 'Aardrijkskunde' },
  { id: 'L009', naam: 'Lucas Smit', klas: '4B', leerjaar: '4', niveau: 'HAVO', vak: 'Engels' },
  { id: 'L010', naam: 'Sara Vermeulen', klas: '4B', leerjaar: '4', niveau: 'VMBO', vak: 'Nederlands' },
  { id: 'L011', naam: 'David Cohen', klas: '5A', leerjaar: '5', niveau: 'HAVO', vak: 'Economie' },
  { id: 'L012', naam: 'Nina Patel', klas: '5A', leerjaar: '5', niveau: 'VWO', vak: 'Natuurkunde' },
  { id: 'L013', naam: 'Kevin de Jong', klas: '5B', leerjaar: '5', niveau: 'HAVO', vak: 'Wiskunde' },
  { id: 'L014', naam: 'Yasmin Ali', klas: '5B', leerjaar: '5', niveau: 'VWO', vak: 'Biologie' },
  { id: 'L015', naam: 'Thijs Hendriks', klas: '6A', leerjaar: '6', niveau: 'VWO', vak: 'Wiskunde' }
];

let filteredLeerlingen = [...allLeerlingen];

// Dummy sponsor data
const allSponsors = [
  {
    id: 'S001',
    naam: 'Rabobank Nederland',
    email: 'sponsoring@rabobank.nl',
    btwNr: 'NL123456789B01',
    factuuradres: 'Croeselaan 18, 3521 CB Utrecht'
  },
  {
    id: 'S002',
    naam: 'Albert Heijn',
    email: 'corporate@ah.nl',
    btwNr: 'NL987654321B01',
    factuuradres: 'Provincialeweg 11, 1506 MA Zaandam'
  },
  {
    id: 'S003',
    naam: 'ING Bank',
    email: 'sponsorship@ing.nl',
    btwNr: 'NL456789123B01',
    factuuradres: 'Bijlmerplein 888, 1102 MG Amsterdam'
  }
];

// ========================================
// INLINE PANEL MANAGEMENT (replaces modal system)
// ========================================

function showInlinePanel(sectionId) {
  const inlinePanelArea = document.querySelector('.inline-panel-area');
  if (!inlinePanelArea) return;

  // Hide placeholder
  const placeholder = document.querySelector('.inline-panel-placeholder');
  if (placeholder) placeholder.style.display = 'none';

  // Clear current content
  inlinePanelArea.innerHTML = '';

  // Set active section
  activeSection = sectionId;

  // Update sidebar active state
  document.querySelectorAll('.checklist-section').forEach(section => {
    section.classList.remove('active');
  });
  const activeChecklistSection = document.getElementById(`section-${sectionId}`) ||
                                   document.querySelector(`.checklist-section .section-header[onclick*="${sectionId}"]`)?.closest('.checklist-section');
  if (activeChecklistSection) {
    activeChecklistSection.classList.add('active');
  }

  // Load appropriate panel content
  switch (sectionId) {
    case 'bijdrage':
      renderBijdragePanel(inlinePanelArea);
      break;
    case 'leerlingen':
      renderLeerlingenPanel(inlinePanelArea);
      break;
    case 'betaler':
      renderBetalerPanel(inlinePanelArea);
      break;
    case 'communicatie':
      renderCommunicatiePanel(inlinePanelArea);
      break;
    case 'bericht':
      renderBerichtPanel(inlinePanelArea);
      break;
    case 'timing':
      renderTimingPanel(inlinePanelArea);
      break;
    case 'activatie':
      renderActivatieOverzichtPanel(inlinePanelArea);
      break;
    default:
      inlinePanelArea.innerHTML = '<p>Paneel niet gevonden</p>';
  }
}

// ========================================
// MODAL MANAGEMENT (DEPRECATED - kept for backward compatibility)
// ========================================

function openModal(sectionId) {
  // Redirect to inline panel instead
  showInlinePanel(sectionId);
  return;

  // OLD CODE BELOW (disabled)
  const modal = document.getElementById(`modal-${sectionId}`);
  if (!modal) return;

  // Show modal
  modal.style.display = 'flex';
  activeSection = sectionId;

  // Special initialization for leerlingen section
  if (sectionId === 'leerlingen') {
    renderLeerlingenGrid();
  }

  // Special initialization for betaler section
  if (sectionId === 'betaler') {
    renderPaymentStructure();
  }

  // Special initialization for timing section
  if (sectionId === 'timing') {
    initializeTimingModal();
  }

  // Update preview for this section
  updatePreviewForSection(sectionId);

  // Prevent body scroll
  document.body.style.overflow = 'hidden';

  // Add backdrop click listener
  setTimeout(() => {
    modal.addEventListener('click', handleBackdropClick);
  }, 100); // Small delay to prevent immediate close
}

function closeEditModal(sectionId) {
  const modal = document.getElementById(`modal-${sectionId}`);
  if (!modal) return;

  // Remove backdrop click listener
  modal.removeEventListener('click', handleBackdropClick);

  // Hide modal
  modal.style.display = 'none';
  activeSection = null;

  // Restore body scroll
  document.body.style.overflow = 'auto';

  // Return to general overview
  updatePreviewForSection(null);
}

function handleBackdropClick(e) {
  // Close if clicking on overlay (not on modal content)
  if (e.target.classList.contains('modal-overlay')) {
    const modalId = e.target.id.replace('modal-', '');
    closeEditModal(modalId);
  }
}

// ESC key to close modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activeSection) {
    closeEditModal(activeSection);
  }
});

// ========================================
// LEERLINGEN SECTION
// ========================================

function renderLeerlingenGrid() {
  const tbody = document.getElementById('leerlingen-tbody');

  if (!tbody) return;

  tbody.innerHTML = '';

  if (filteredLeerlingen.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="no-results">
          Geen leerlingen gevonden met de geselecteerde filters
        </td>
      </tr>
    `;
    updateLeerlingenCount();
    return;
  }

  filteredLeerlingen.forEach(leerling => {
    const isSelected = state.leerlingen.selected.some(l => l.id === leerling.id);

    const tr = document.createElement('tr');
    tr.className = isSelected ? 'selected' : '';
    tr.innerHTML = `
      <td>
        <input
          type="checkbox"
          class="leerling-checkbox"
          data-id="${leerling.id}"
          data-naam="${leerling.naam}"
          data-klas="${leerling.klas}"
          data-vak="${leerling.vak}"
          ${isSelected ? 'checked' : ''}
          onchange="updateLeerlingenCount()"
        >
      </td>
      <td>${leerling.naam}</td>
      <td>${leerling.klas}</td>
      <td>${leerling.vak}</td>
      <td>2024-2025</td>
    `;

    tbody.appendChild(tr);
  });

  updateLeerlingenCount();
}

function updateLeerlingenCount() {
  const checkboxes = document.querySelectorAll('.leerling-checkbox:checked');
  const count = checkboxes.length;

  const selectedCountEl = document.getElementById('selected-count');
  if (selectedCountEl) {
    selectedCountEl.textContent = count;
  }

  // Update row highlighting
  document.querySelectorAll('.leerlingen-table tbody tr').forEach(row => {
    const checkbox = row.querySelector('.leerling-checkbox');
    if (checkbox && checkbox.checked) {
      row.classList.add('selected');
    } else {
      row.classList.remove('selected');
    }
  });

  // Update preview in real-time if leerlingen section is active
  if (activeSection === 'leerlingen') {
    updatePreviewForSection('leerlingen');
  }
}

function filterLeerlingen() {
  const schooljaar = document.getElementById('filter-schooljaar')?.value || '';
  const klas = document.getElementById('filter-klas')?.value || '';
  const vak = document.getElementById('filter-vak')?.value || '';
  const search = document.getElementById('filter-search')?.value.toLowerCase() || '';

  filteredLeerlingen = allLeerlingen.filter(leerling => {
    const schooljaarMatch = !schooljaar || leerling.leerjaar === schooljaar;
    const klasMatch = !klas || leerling.klas === klas;
    const vakMatch = !vak || leerling.vak === vak;
    const searchMatch = !search || leerling.naam.toLowerCase().includes(search);

    return schooljaarMatch && klasMatch && vakMatch && searchMatch;
  });

  renderLeerlingenGrid();
}

function applyPreset(preset) {
  // Reset all dropdowns
  const schooljaarSelect = document.getElementById('filter-schooljaar');
  const klasSelect = document.getElementById('filter-klas');
  const vakSelect = document.getElementById('filter-vak');
  const searchInput = document.getElementById('filter-search');

  if (schooljaarSelect) schooljaarSelect.value = '';
  if (klasSelect) klasSelect.value = '';
  if (vakSelect) vakSelect.value = '';
  if (searchInput) searchInput.value = '';

  // Apply preset filters
  switch (preset) {
    case 'alle':
      // No filters - already reset above
      break;
    case 'havo-vwo':
      // Filter to only HAVO/VWO students
      filteredLeerlingen = allLeerlingen.filter(l => l.niveau === 'HAVO' || l.niveau === 'VWO');
      renderLeerlingenGrid();
      return; // Skip general filter call
    case 'vmbo':
      // Filter to only VMBO students
      filteredLeerlingen = allLeerlingen.filter(l => l.niveau === 'VMBO');
      renderLeerlingenGrid();
      return; // Skip general filter call
    case 'bovenbouw':
      // Filter to leerjaar 4, 5, 6
      filteredLeerlingen = allLeerlingen.filter(l => parseInt(l.leerjaar) >= 4);
      renderLeerlingenGrid();
      return; // Skip general filter call
  }

  filterLeerlingen();
}

// Bulk select/deselect functions
function selectAllLeerlingen() {
  document.querySelectorAll('.leerling-checkbox').forEach(cb => {
    cb.checked = true;
  });
  updateLeerlingenCount();
}

function deselectAllLeerlingen() {
  document.querySelectorAll('.leerling-checkbox').forEach(cb => {
    cb.checked = false;
  });
  updateLeerlingenCount();
}

// ========================================
// BETALER / SPONSOR SECTION - NEW LOGIC
// ========================================

function renderPaymentStructure() {
  const oudersContainer = document.getElementById('ouders-payment-container');
  const sponsorsContainer = document.getElementById('sponsors-payment-container');

  if (!oudersContainer || !sponsorsContainer) return;

  oudersContainer.innerHTML = '';
  sponsorsContainer.innerHTML = '';

  state.bijdrage.paymentStructure.forEach((component, index) => {
    if (component.type === 'ouders') {
      // Ouders component (read-only) - render in ouders tab
      const ouderDiv = document.createElement('div');
      ouderDiv.className = 'payment-component payment-component-ouders';
      ouderDiv.innerHTML = `
        <div class="payment-component-header">
          <span class="payment-icon">👨‍👩‍👧‍👦</span>
          <span class="payment-label">Ouders</span>
          <span class="payment-amount">${formatCurrency(component.bedrag)}</span>
        </div>
      `;
      oudersContainer.appendChild(ouderDiv);
    } else if (component.type === 'sponsor') {
      // Sponsor component with assignment UI - render in sponsors tab
      const sponsorDiv = document.createElement('div');
      sponsorDiv.className = 'payment-component payment-component-sponsor';

      const slotNumber = component.slot;
      const assignedSponsorId = state.betaler.sponsorAssignments[slotNumber];

      sponsorDiv.innerHTML = `
        <div class="payment-component-header">
          <span class="payment-icon">🏢</span>
          <span class="payment-label">Sponsor ${slotNumber}</span>
          <span class="payment-amount">${formatCurrency(component.bedrag)}</span>
        </div>
        <div class="payment-component-body">
          <label for="sponsor-${slotNumber}-select">Selecteer sponsor:</label>
          <select id="sponsor-${slotNumber}-select" class="filter-dropdown" onchange="handleSponsorAssignment(${slotNumber})">
            <option value="">-- Nog niet toegewezen --</option>
            ${allSponsors.map(s => `
              <option value="${s.id}" ${assignedSponsorId === s.id ? 'selected' : ''}>
                ${s.naam}
              </option>
            `).join('')}
            <option value="new">+ Nieuwe Sponsor Toevoegen</option>
          </select>

          <!-- Sponsor details (shown when existing selected) -->
          <div id="sponsor-${slotNumber}-details" class="sponsor-details" style="display: ${assignedSponsorId && assignedSponsorId !== 'new' ? 'block' : 'none'};">
            <div class="sponsor-info-box">
              ${assignedSponsorId ? renderSponsorDetails(assignedSponsorId) : ''}
            </div>
          </div>

          <!-- New sponsor form (shown when "new" selected) -->
          <div id="sponsor-${slotNumber}-form" class="sponsor-form-inline" style="display: ${assignedSponsorId === 'new' ? 'block' : 'none'};">
            <div class="form-notice">
              💡 Deze sponsor wordt opgeslagen in de Sponsor Database voor hergebruik
            </div>
            <div class="form-group">
              <label for="sponsor-${slotNumber}-naam">Naam *</label>
              <input type="text" id="sponsor-${slotNumber}-naam" placeholder="Bijv. Rabobank Nederland" required>
            </div>
            <div class="form-group">
              <label for="sponsor-${slotNumber}-email">Email *</label>
              <input type="email" id="sponsor-${slotNumber}-email" placeholder="sponsoring@bedrijf.nl" required>
            </div>
            <div class="form-group">
              <label for="sponsor-${slotNumber}-btw">BTW-nummer *</label>
              <input type="text" id="sponsor-${slotNumber}-btw" placeholder="NL123456789B01" required>
            </div>
            <div class="form-group">
              <label for="sponsor-${slotNumber}-adres">Factuuradres *</label>
              <textarea id="sponsor-${slotNumber}-adres" rows="3" placeholder="Straat 1, 1234 AB Stad" required></textarea>
            </div>
          </div>
        </div>
      `;

      sponsorsContainer.appendChild(sponsorDiv);
    }
  });
}

function renderSponsorDetails(sponsorId) {
  const sponsor = allSponsors.find(s => s.id === sponsorId);
  if (!sponsor) return '';

  return `
    <div class="sponsor-info-row">
      <strong>Naam:</strong> <span>${sponsor.naam}</span>
    </div>
    <div class="sponsor-info-row">
      <strong>Email:</strong> <span>${sponsor.email}</span>
    </div>
    <div class="sponsor-info-row">
      <strong>BTW-nr:</strong> <span>${sponsor.btwNr}</span>
    </div>
    <div class="sponsor-info-row">
      <strong>Factuuradres:</strong> <span>${sponsor.factuuradres}</span>
    </div>
  `;
}

function handleSponsorAssignment(slotNumber) {
  const selectEl = document.getElementById(`sponsor-${slotNumber}-select`);
  const sponsorId = selectEl?.value;
  const detailsEl = document.getElementById(`sponsor-${slotNumber}-details`);
  const formEl = document.getElementById(`sponsor-${slotNumber}-form`);

  if (!sponsorId) {
    // No selection
    detailsEl.style.display = 'none';
    formEl.style.display = 'none';
    state.betaler.sponsorAssignments[slotNumber] = null;
    return;
  }

  if (sponsorId === 'new') {
    // Show new sponsor form
    detailsEl.style.display = 'none';
    formEl.style.display = 'block';
    state.betaler.sponsorAssignments[slotNumber] = 'new';

    // Clear form fields
    document.getElementById(`sponsor-${slotNumber}-naam`).value = '';
    document.getElementById(`sponsor-${slotNumber}-email`).value = '';
    document.getElementById(`sponsor-${slotNumber}-btw`).value = '';
    document.getElementById(`sponsor-${slotNumber}-adres`).value = '';
  } else {
    // Show existing sponsor details
    const sponsor = allSponsors.find(s => s.id === sponsorId);
    if (sponsor) {
      detailsEl.innerHTML = `<div class="sponsor-info-box">${renderSponsorDetails(sponsorId)}</div>`;
      detailsEl.style.display = 'block';
      formEl.style.display = 'none';
      state.betaler.sponsorAssignments[slotNumber] = sponsorId;
    }
  }
}

// ========================================
// COMMUNICATIE SECTION
// ========================================

// Radio button channel selection - only ONE channel can be selected
function selectChannel(channelId, recipientType) {
  // Remove active class from all cards
  const allCards = document.querySelectorAll(`.channel-card[data-channel$="-${recipientType}"]`);
  allCards.forEach(card => card.classList.remove('channel-card-active'));

  // Add active class to selected card
  const selectedCard = document.querySelector(`.channel-card[data-channel="${channelId}-${recipientType}"]`);
  selectedCard.classList.add('channel-card-active');

  // Update state - disable all channels except selected
  if (recipientType === 'ouders') {
    state.communicatie.ouders.email.enabled = (channelId === 'email');
    state.communicatie.ouders.whatsapp.enabled = (channelId === 'whatsapp');
    state.communicatie.ouders.sms.enabled = (channelId === 'sms');
  }

  // Update counter (always 1 for ouders now)
  updateChannelCount(recipientType);
}

function updateChannelCount(recipientType) {
  const counterId = recipientType === 'ouders' ? 'ouders-channels-count' : 'sponsors-count';
  const counterEl = document.getElementById(counterId);
  if (counterEl) {
    // For ouders: always 1 kanaal (radio button)
    // For sponsors: count enabled channels
    if (recipientType === 'ouders') {
      counterEl.textContent = '1';
    } else {
      const channels = state.communicatie[recipientType];
      const enabledCount = Object.values(channels).filter(ch => typeof ch === 'object' && ch.enabled).length;
      counterEl.textContent = enabledCount;
    }
  }
}

function updateSponsorFactuurType(type) {
  state.communicatie.sponsors.type = type;

  const factuurOptions = document.getElementById('factuur-options');
  if (factuurOptions) {
    factuurOptions.style.display = type === 'direct' ? 'block' : 'none';
  }
}

// Tab switching for Bericht modal
function switchBerichtTab(tabName) {
  // Update buttons
  document.querySelectorAll('#modal-bericht .tab-button').forEach(btn => {
    btn.classList.remove('tab-button-active');
  });
  const activeBtn = document.querySelector(`#modal-bericht .tab-button[data-tab="${tabName}"]`);
  if (activeBtn) {
    activeBtn.classList.add('tab-button-active');
  }

  // Update content
  document.querySelectorAll('#modal-bericht .tab-content').forEach(content => {
    content.classList.remove('tab-content-active');
  });
  const activeContent = document.getElementById(`tab-${tabName}`);
  if (activeContent) {
    activeContent.classList.add('tab-content-active');
  }

  // Update preview based on active tab
  // (Preview functions will be called when modal opens)
}

// Tab switching for Communicatie modal
function switchCommunicatieTab(tabName) {
  // Update buttons
  document.querySelectorAll('#modal-communicatie .tab-button').forEach(btn => {
    btn.classList.remove('tab-button-active');
  });
  const activeBtn = document.querySelector(`#modal-communicatie .tab-button[data-tab="${tabName}-comm"]`);
  if (activeBtn) {
    activeBtn.classList.add('tab-button-active');
  }

  // Update content
  document.querySelectorAll('#modal-communicatie .tab-content').forEach(content => {
    content.classList.remove('tab-content-active');
  });
  const activeContent = document.getElementById(`tab-${tabName}-comm`);
  if (activeContent) {
    activeContent.classList.add('tab-content-active');
  }
}

// Tab switching for Timing modal
function switchTimingTab(tabName) {
  // Update buttons
  document.querySelectorAll('#modal-timing .tab-button').forEach(btn => {
    btn.classList.remove('tab-button-active');
  });
  const activeBtn = document.querySelector(`#modal-timing .tab-button[data-tab="${tabName}-timing"]`);
  if (activeBtn) {
    activeBtn.classList.add('tab-button-active');
  }

  // Update content
  document.querySelectorAll('#modal-timing .tab-content').forEach(content => {
    content.classList.remove('tab-content-active');
  });
  const activeContent = document.getElementById(`tab-${tabName}-timing`);
  if (activeContent) {
    activeContent.classList.add('tab-content-active');
  }
}

// Switch tabs for Betaler modal
function switchBetalerTab(tabName) {
  // Update buttons
  document.querySelectorAll('#modal-betaler .tab-button').forEach(btn => {
    btn.classList.remove('tab-button-active');
  });
  const activeBtn = document.querySelector(`#modal-betaler .tab-button[data-tab="${tabName}-betaler"]`);
  if (activeBtn) {
    activeBtn.classList.add('tab-button-active');
  }

  // Update content
  document.querySelectorAll('#modal-betaler .tab-content').forEach(content => {
    content.classList.remove('tab-content-active');
  });
  const activeContent = document.getElementById(`tab-${tabName}-betaler`);
  if (activeContent) {
    activeContent.classList.add('tab-content-active');
  }
}

// Insert variable at cursor position
function insertVariable(textareaId, variable) {
  const textarea = document.getElementById(textareaId);
  if (!textarea) return;

  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const text = textarea.value;

  textarea.value = text.substring(0, start) + variable + text.substring(end);
  textarea.focus();
  textarea.selectionStart = textarea.selectionEnd = start + variable.length;

  // Update preview
  if (textareaId === 'ouders-body') {
    updateOudersPreview();
  } else {
    updateSponsorPreview();
  }
}

// Preview update functions
function updateOudersPreview() {
  const subjectEl = document.getElementById('ouders-subject');
  const bodyEl = document.getElementById('ouders-body');

  if (subjectEl) state.bericht.ouders.subject = subjectEl.value;
  if (bodyEl) state.bericht.ouders.body = bodyEl.value;

  // Update preview panel if visible
  // (Preview rendering happens in openModal)
}

function updateSponsorPreview() {
  const subjectEl = document.getElementById('sponsor-subject');
  const bodyEl = document.getElementById('sponsor-body');

  if (subjectEl) state.bericht.sponsors.subject = subjectEl.value;
  if (bodyEl) state.bericht.sponsors.body = bodyEl.value;

  // Update preview panel if visible
  // (Preview rendering happens in openModal)
}

function calculateChannelCoverage() {
  const selectedStudents = state.leerlingen.selected;
  const totalSelected = selectedStudents.length;

  if (totalSelected === 0) {
    // Use default values for 8 students
    return {
      email: { available: 8, total: 8 },
      whatsapp: { available: 6, total: 8 },
      sms: { available: 7, total: 8 },
      app: { available: 3, total: 8 }
    };
  }

  // Simulate coverage based on selected students
  // In real implementation, this would check actual student data
  const emailCount = totalSelected; // 100% have email
  const whatsappCount = Math.floor(totalSelected * 0.75); // 75% have WhatsApp
  const smsCount = Math.floor(totalSelected * 0.88); // 88% have mobile
  const appCount = Math.floor(totalSelected * 0.38); // 38% have active account

  return {
    email: { available: emailCount, total: totalSelected },
    whatsapp: { available: whatsappCount, total: totalSelected },
    sms: { available: smsCount, total: totalSelected },
    app: { available: appCount, total: totalSelected }
  };
}

// ========================================
// SAVE SECTION
// ========================================

function saveSection(sectionId) {
  switch (sectionId) {
    case 'leerlingen':
      saveLeerlingen();
      break;
    case 'betaler':
      saveBetaler();
      break;
    case 'communicatie':
      saveCommunicatie();
      break;
    case 'bericht':
      saveBericht();
      break;
    case 'timing':
      saveTiming();
      break;
  }

  // Close modal
  closeEditModal(sectionId);

  // Return to general overview
  updatePreviewForSection(null);

  // Check if activation is ready
  checkActivationReady();
}

function saveLeerlingen() {
  const checkboxes = document.querySelectorAll('.leerling-checkbox:checked');
  state.leerlingen.selected = Array.from(checkboxes).map(cb => ({
    id: cb.dataset.id,
    naam: cb.dataset.naam,
    klas: cb.dataset.klas
  }));
  state.leerlingen.completed = state.leerlingen.selected.length > 0;

  // Update section status
  const section = document.getElementById('section-leerlingen');
  const statusIcon = section.querySelector('.section-status');
  const summary = section.querySelector('.section-summary');

  if (state.leerlingen.completed) {
    section.classList.remove('required');
    section.classList.add('completed');
    statusIcon.textContent = '✅';
    summary.textContent = `${state.leerlingen.selected.length} leerlingen toegekend`;

    // Change button to "Wijzig"
    const button = section.querySelector('.btn-expand');
    button.textContent = 'Wijzig selectie';
    button.className = 'btn-edit';
  }
}

function saveBetaler() {
  // Validate that all sponsor slots are assigned (if any sponsors exist in structure)
  const sponsorComponents = state.bijdrage.paymentStructure.filter(c => c.type === 'sponsor');
  const allAssigned = sponsorComponents.every(comp => {
    return state.betaler.sponsorAssignments[comp.slot] !== null &&
           state.betaler.sponsorAssignments[comp.slot] !== undefined &&
           state.betaler.sponsorAssignments[comp.slot] !== '';
  });

  if (sponsorComponents.length > 0 && !allAssigned) {
    alert('⚠️ Wijs alle sponsors toe voordat je opslaat');
    return;
  }

  state.betaler.completed = true;

  // Update section
  const section = document.getElementById('section-betaler');
  const statusIcon = section.querySelector('.section-status');
  const summary = section.querySelector('.section-summary');

  section.classList.remove('required');
  section.classList.add('completed');
  statusIcon.textContent = '✅';

  // Build summary text
  const ouderComponent = state.bijdrage.paymentStructure.find(c => c.type === 'ouders');
  const summaryParts = [];

  if (ouderComponent) {
    summaryParts.push(`Ouders: ${formatCurrency(ouderComponent.bedrag)}`);
  }

  if (sponsorComponents.length > 0) {
    summaryParts.push(`${sponsorComponents.length} sponsor(s) toegewezen`);
  }

  summary.textContent = summaryParts.join(' • ');

  const button = section.querySelector('.btn-expand');
  button.textContent = 'Wijzig';
  button.className = 'btn-edit';
}

function saveCommunicatie() {
  // Get enabled ouders channels
  const oudersChannels = Object.entries(state.communicatie.ouders)
    .filter(([_, ch]) => ch.enabled)
    .map(([id, _]) => id);

  // Get sponsor factuur options
  const pdfBijlage = document.getElementById('pdf-bijlage')?.checked || false;
  const betaallink = document.getElementById('betaallink')?.checked || false;
  const ccFinancien = document.getElementById('cc-financien')?.checked || false;

  state.communicatie.sponsors.pdfBijlage = pdfBijlage;
  state.communicatie.sponsors.betaallink = betaallink;
  state.communicatie.sponsors.ccFinancien = ccFinancien;

  if (oudersChannels.length === 0) {
    alert('Selecteer minimaal één communicatiekanaal voor ouders');
    return;
  }

  state.communicatie.completed = true;

  // Update section
  const section = document.getElementById('section-communicatie');
  const statusIcon = section.querySelector('.section-status');
  const summary = section.querySelector('.section-summary');

  section.classList.remove('optional');
  section.classList.add('completed');
  statusIcon.textContent = '✅';

  // Build summary text with channel names
  const channelNames = {
    email: 'Email',
    whatsapp: 'WhatsApp',
    sms: 'SMS',
    app: 'App/Website'
  };

  const enabledOudersChannels = Object.entries(state.communicatie.ouders)
    .filter(([_, ch]) => ch.enabled)
    .map(([id, _]) => channelNames[id]);

  const sponsorType = state.communicatie.sponsors.type === 'direct' ? 'Direct factuur' : 'Portal notificatie';

  summary.textContent = `Ouders: ${enabledOudersChannels.join(', ')} | Sponsors: ${sponsorType}`;

  const button = section.querySelector('.btn-expand');
  button.textContent = 'Wijzig';
  button.className = 'btn-edit';
}

function saveBericht() {
  // Get ouders bericht
  const oudersSubject = document.getElementById('ouders-subject')?.value || state.bericht.ouders.subject;
  const oudersBody = document.getElementById('ouders-body')?.value || state.bericht.ouders.body;

  // Get sponsor bericht
  const sponsorSubject = document.getElementById('sponsor-subject')?.value || state.bericht.sponsors.subject;
  const sponsorBody = document.getElementById('sponsor-body')?.value || state.bericht.sponsors.body;

  state.bericht.ouders.subject = oudersSubject;
  state.bericht.ouders.body = oudersBody;
  state.bericht.sponsors.subject = sponsorSubject;
  state.bericht.sponsors.body = sponsorBody;
  state.bericht.completed = true;

  // Update section
  const section = document.getElementById('section-bericht');
  const statusIcon = section.querySelector('.section-status');
  const summary = section.querySelector('.section-summary');

  section.classList.remove('optional');
  section.classList.add('completed');
  statusIcon.textContent = '✅';
  summary.textContent = `Ouders: "${oudersSubject}" | Sponsors: "${sponsorSubject}"`;

  const button = section.querySelector('.btn-expand');
  button.textContent = 'Wijzig';
  button.className = 'btn-edit';
}

function saveTiming() {
  // Validate ouders timing
  const oudersValid = validateTiming('ouders');

  // Validate sponsors timing
  const sponsorsValid = validateTiming('sponsors');

  if (!oudersValid || !sponsorsValid) {
    alert('⚠️ Corrigeer de fouten voordat je opslaat');
    return;
  }

  // Save ouders timing
  const oudersType = document.querySelector('input[name="ouders-timing"]:checked').value;
  state.timing.ouders = {
    type: oudersType,
    scheduledDate: document.getElementById('ouders-scheduled-date')?.value || null,
    scheduledTime: document.getElementById('ouders-scheduled-time')?.value || null,
    reminders: []
  };

  // Collect ouders reminders
  const oudersContainer = document.getElementById('ouders-reminders-container');
  if (oudersContainer) {
    const reminderCards = oudersContainer.querySelectorAll('.reminder-card');
    reminderCards.forEach((card, index) => {
      const date = card.querySelector('.reminder-date')?.value;
      const time = card.querySelector('.reminder-time')?.value;

      if (date && time) {
        state.timing.ouders.reminders.push({
          id: index + 1,
          date: date,
          time: time
        });
      }
    });
  }

  // Save sponsors timing
  const sponsorsType = document.querySelector('input[name="sponsors-timing"]:checked').value;
  state.timing.sponsors = {
    type: sponsorsType,
    scheduledDate: document.getElementById('sponsors-scheduled-date')?.value || null,
    scheduledTime: document.getElementById('sponsors-scheduled-time')?.value || null,
    paymentTerms: parseInt(document.getElementById('payment-terms')?.value || 30)
  };

  state.timing.completed = true;

  // Update section
  const section = document.getElementById('section-timing');
  const statusIcon = section.querySelector('.section-status');
  const summary = section.querySelector('.section-summary');

  section.classList.remove('optional');
  section.classList.add('completed');
  statusIcon.textContent = '✅';

  // Build summary text
  const oudersSummary = state.timing.ouders.type === 'now' ? 'Direct' : 'Gepland';
  const sponsorsSummary = state.timing.sponsors.type === 'now' ? 'Direct' : 'Gepland';

  let summaryText = `Ouders: ${oudersSummary}`;
  if (state.timing.ouders.reminders.length > 0) {
    summaryText += ` (${state.timing.ouders.reminders.length} herinneringen)`;
  }
  summaryText += ` | Sponsors: ${sponsorsSummary} (${state.timing.sponsors.paymentTerms}d)`;

  summary.textContent = summaryText;

  const button = section.querySelector('.btn-expand');
  button.textContent = 'Wijzig';
  button.className = 'btn-edit';
}

// ========================================
// VERZENDTIMING FUNCTIONS
// ========================================

let reminderCounter = 0;
const MAX_REMINDERS = 2;

function toggleScheduledSection(recipientType) {
  const radio = document.querySelector(`input[name="${recipientType}-timing"]:checked`);
  const scheduledSection = document.getElementById(`${recipientType}-scheduled-section`);

  if (radio.value === 'scheduled') {
    scheduledSection.style.display = 'block';
  } else {
    scheduledSection.style.display = 'none';
    // Clear scheduled values
    const dateInput = document.getElementById(`${recipientType}-scheduled-date`);
    const timeInput = document.getElementById(`${recipientType}-scheduled-time`);
    if (dateInput) dateInput.value = '';
    if (timeInput) timeInput.value = '';
  }

  updateTimingSummary(recipientType);
}

function addReminder(recipientType) {
  const container = document.getElementById(`${recipientType}-reminders-container`);
  const currentCount = container.querySelectorAll('.reminder-card').length;

  if (currentCount >= MAX_REMINDERS) {
    alert(`⚠️ Maximaal ${MAX_REMINDERS} herinneringen toegestaan`);
    return;
  }

  reminderCounter++;
  const reminderId = reminderCounter;

  const reminderCard = document.createElement('div');
  reminderCard.className = 'reminder-card';
  reminderCard.id = `reminder-${reminderId}`;
  reminderCard.dataset.recipientType = recipientType;

  reminderCard.innerHTML = `
    <div class="reminder-card-header">
      <div class="reminder-card-title">
        📅 Herinnering ${currentCount + 1}
      </div>
      <button type="button" class="reminder-delete" onclick="removeReminder(${reminderId}, '${recipientType}')" title="Verwijder herinnering">
        ×
      </button>
    </div>
    <div class="reminder-datetime-grid">
      <div class="form-group">
        <label for="reminder-${reminderId}-date">Datum</label>
        <input
          type="date"
          id="reminder-${reminderId}-date"
          class="reminder-date"
          min=""
          onchange="validateTiming('${recipientType}')">
        <span class="validation-error" id="reminder-${reminderId}-date-error" style="display: none;"></span>
      </div>
      <div class="form-group">
        <label for="reminder-${reminderId}-time">Tijd</label>
        <select id="reminder-${reminderId}-time" class="reminder-time" onchange="validateTiming('${recipientType}')">
          <option value="">Selecteer tijd</option>
          ${generateTimeOptions('')}
        </select>
        <span class="validation-error" id="reminder-${reminderId}-time-error" style="display: none;"></span>
      </div>
    </div>
  `;

  container.appendChild(reminderCard);

  // Update button state
  updateAddReminderButton(recipientType);
  updateTimingSummary(recipientType);
  renumberReminders(recipientType);
}

function removeReminder(reminderId, recipientType) {
  const card = document.getElementById(`reminder-${reminderId}`);
  if (card) {
    card.remove();
  }

  // Update button state
  updateAddReminderButton(recipientType);
  updateTimingSummary(recipientType);
  renumberReminders(recipientType);
  validateTiming(recipientType);
}

function renumberReminders(recipientType) {
  const container = document.getElementById(`${recipientType}-reminders-container`);
  if (!container) return;

  const cards = container.querySelectorAll('.reminder-card');
  cards.forEach((card, index) => {
    const title = card.querySelector('.reminder-card-title');
    if (title) {
      title.innerHTML = `📅 Herinnering ${index + 1}`;
    }
  });
}

function updateAddReminderButton(recipientType) {
  const container = document.getElementById(`${recipientType}-reminders-container`);
  if (!container) return;

  const currentCount = container.querySelectorAll('.reminder-card').length;
  const addBtn = document.getElementById(`${recipientType}-add-reminder-btn`);

  if (!addBtn) return;

  if (currentCount >= MAX_REMINDERS) {
    addBtn.disabled = true;
    addBtn.textContent = `Maximaal ${MAX_REMINDERS} herinneringen bereikt`;
  } else {
    addBtn.disabled = false;
    addBtn.textContent = '+ Herinnering toevoegen';
  }
}

function validateTiming(recipientType) {
  let isValid = true;

  // Clear errors for this recipient type
  const errorElements = document.querySelectorAll(`#${recipientType}-scheduled-error, [id^="reminder-"][id$="-error"]`);
  errorElements.forEach(el => {
    el.style.display = 'none';
    el.textContent = '';
  });

  const selectedType = document.querySelector(`input[name="${recipientType}-timing"]:checked`)?.value;

  // Validate scheduled send
  if (selectedType === 'scheduled') {
    const scheduledDate = document.getElementById(`${recipientType}-scheduled-date`)?.value;
    const scheduledTime = document.getElementById(`${recipientType}-scheduled-time`)?.value;

    if (!scheduledDate || !scheduledTime) {
      const errorEl = document.getElementById(`${recipientType}-scheduled-error`);
      if (errorEl) {
        errorEl.textContent = 'Selecteer een datum en tijd';
        errorEl.style.display = 'block';
      }
      isValid = false;
    } else {
      const scheduledDateTime = new Date(`${scheduledDate}T${scheduledTime}`);
      const now = new Date();

      if (scheduledDateTime < now) {
        const errorEl = document.getElementById(`${recipientType}-scheduled-error`);
        if (errorEl) {
          errorEl.textContent = 'Datum moet in de toekomst liggen';
          errorEl.style.display = 'block';
        }
        isValid = false;
      }
    }
  }

  // Validate reminders (only for ouders)
  if (recipientType === 'ouders') {
    const container = document.getElementById(`${recipientType}-reminders-container`);
    if (!container) return isValid;

    const reminderCards = container.querySelectorAll('.reminder-card');
    const reminderTimes = [];

    // Get initial send time
    let initialSendTime = null;
    if (selectedType === 'now') {
      initialSendTime = new Date();
    } else {
      const scheduledDate = document.getElementById(`${recipientType}-scheduled-date`)?.value;
      const scheduledTime = document.getElementById(`${recipientType}-scheduled-time`)?.value;
      if (scheduledDate && scheduledTime) {
        initialSendTime = new Date(`${scheduledDate}T${scheduledTime}`);
      }
    }

    reminderCards.forEach((card, index) => {
      const reminderId = card.id.replace('reminder-', '');
      const dateInput = card.querySelector('.reminder-date');
      const timeInput = card.querySelector('.reminder-time');

      if (!dateInput?.value || !timeInput?.value) {
        return; // Skip incomplete reminders
      }

      const reminderDateTime = new Date(`${dateInput.value}T${timeInput.value}`);

      // Check if reminder is in the past
      const now = new Date();
      if (reminderDateTime < now) {
        showError(`reminder-${reminderId}-date-error`, 'Datum moet in de toekomst liggen');
        isValid = false;
      }

      // Check if reminder is before initial send
      if (initialSendTime && reminderDateTime < initialSendTime) {
        showError(`reminder-${reminderId}-date-error`, 'Herinnering moet na initiële verzending');
        isValid = false;
      }

      // Check minimum 3 days after initial send (72 hours)
      if (initialSendTime) {
        const minReminderTime = new Date(initialSendTime.getTime() + (3 * 24 * 60 * 60 * 1000));
        if (reminderDateTime < minReminderTime) {
          showError(`reminder-${reminderId}-date-error`, 'Eerste herinnering minimaal 3 dagen na verzending');
          isValid = false;
        }
      }

      reminderTimes.push({ dateTime: reminderDateTime, id: reminderId });
    });

    // Check 48-hour intervals between reminders
    if (reminderTimes.length > 1) {
      reminderTimes.sort((a, b) => a.dateTime - b.dateTime);

      for (let i = 1; i < reminderTimes.length; i++) {
        const prevTime = reminderTimes[i - 1].dateTime;
        const currTime = reminderTimes[i].dateTime;
        const diffHours = (currTime - prevTime) / (1000 * 60 * 60);

        if (diffHours < 48) {
          showError(`reminder-${reminderTimes[i].id}-date-error`, 'Minimaal 48 uur tussen herinneringen vereist');
          isValid = false;
        }
      }
    }
  }

  updateTimingSummary(recipientType);
  return isValid;
}

function showError(elementId, message) {
  const errorEl = document.getElementById(elementId);
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.style.display = 'block';
  }
}

function updateTimingSummary(recipientType) {
  const summaryEl = document.getElementById(`${recipientType}-timing-summary`);
  if (!summaryEl) return;

  const selectedType = document.querySelector(`input[name="${recipientType}-timing"]:checked`)?.value;

  let html = '';

  if (selectedType === 'now') {
    html = '<p>📤 Verzending: Direct na activatie</p>';
  } else {
    const date = document.getElementById(`${recipientType}-scheduled-date`)?.value;
    const time = document.getElementById(`${recipientType}-scheduled-time`)?.value;

    if (date && time) {
      html = `<p>📤 Verzending: ${formatDate(date)} om ${time}</p>`;
    } else {
      html = '<p>📤 Verzending: Nog niet ingesteld</p>';
    }
  }

  // Add reminders count (only for ouders)
  if (recipientType === 'ouders') {
    const container = document.getElementById(`${recipientType}-reminders-container`);
    if (container) {
      const reminderCards = container.querySelectorAll('.reminder-card');
      const validReminders = [];

      reminderCards.forEach(card => {
        const dateInput = card.querySelector('.reminder-date');
        const timeInput = card.querySelector('.reminder-time');

        if (dateInput?.value && timeInput?.value) {
          validReminders.push({ date: dateInput.value, time: timeInput.value });
        }
      });

      if (validReminders.length > 0) {
        html += `<p>🔔 Herinneringen: ${validReminders.length} gepland</p>`;
      }
    }
  }

  // Add payment terms (only for sponsors)
  if (recipientType === 'sponsors') {
    const terms = document.getElementById('payment-terms')?.value || 30;
    html += `<p>💳 Betalingstermijn: ${terms} dagen</p>`;
  }

  summaryEl.innerHTML = html;
}

function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('nl-NL', options);
}

function initializeTimingModal() {
  // Reset reminder counter
  reminderCounter = 0;

  // Initialize both ouders and sponsors
  initializeTimingForRecipient('ouders');
  initializeTimingForRecipient('sponsors');
}

function initializeTimingForRecipient(recipientType) {
  const timingData = state.timing[recipientType];
  if (!timingData) return;

  const timingType = timingData.type || 'now';

  // Set timing type radio buttons
  document.querySelectorAll(`input[name="${recipientType}-timing"]`).forEach(radio => {
    radio.checked = radio.value === timingType;
  });

  // Populate time dropdown options
  const timeSelect = document.getElementById(`${recipientType}-scheduled-time`);
  if (timeSelect) {
    timeSelect.innerHTML = '<option value="">Selecteer tijd</option>' + generateTimeOptions('');
  }

  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  const dateInput = document.getElementById(`${recipientType}-scheduled-date`);
  if (dateInput) {
    dateInput.min = today;
  }

  // Show/hide scheduled section based on type
  const scheduledSection = document.getElementById(`${recipientType}-scheduled-section`);
  if (scheduledSection) {
    if (timingType === 'scheduled') {
      scheduledSection.style.display = 'block';

      // Populate scheduled date/time
      if (timingData.scheduledDate) {
        const dateEl = document.getElementById(`${recipientType}-scheduled-date`);
        if (dateEl) dateEl.value = timingData.scheduledDate;
      }
      if (timingData.scheduledTime) {
        const timeEl = document.getElementById(`${recipientType}-scheduled-time`);
        if (timeEl) timeEl.value = timingData.scheduledTime;
      }
    } else {
      scheduledSection.style.display = 'none';
    }
  }

  // Handle reminders (only for ouders)
  if (recipientType === 'ouders') {
    const remindersContainer = document.getElementById(`${recipientType}-reminders-container`);
    if (remindersContainer) {
      remindersContainer.innerHTML = '';

      if (timingData.reminders && timingData.reminders.length > 0) {
        timingData.reminders.forEach((reminder, index) => {
          reminderCounter++;
          const reminderId = reminderCounter;

          const reminderCard = document.createElement('div');
          reminderCard.className = 'reminder-card';
          reminderCard.id = `reminder-${reminderId}`;
          reminderCard.dataset.recipientType = recipientType;

          reminderCard.innerHTML = `
            <div class="reminder-card-header">
              <div class="reminder-card-title">
                📅 Herinnering ${index + 1}
              </div>
              <button type="button" class="reminder-delete" onclick="removeReminder(${reminderId}, '${recipientType}')" title="Verwijder herinnering">
                ×
              </button>
            </div>
            <div class="reminder-datetime-grid">
              <div class="form-group">
                <label for="reminder-${reminderId}-date">Datum</label>
                <input
                  type="date"
                  id="reminder-${reminderId}-date"
                  class="reminder-date"
                  min="${today}"
                  value="${reminder.date}"
                  onchange="validateTiming('${recipientType}')">
                <span class="validation-error" id="reminder-${reminderId}-date-error" style="display: none;"></span>
              </div>
              <div class="form-group">
                <label for="reminder-${reminderId}-time">Tijd</label>
                <select id="reminder-${reminderId}-time" class="reminder-time" onchange="validateTiming('${recipientType}')">
                  <option value="">Selecteer tijd</option>
                  ${generateTimeOptions(reminder.time)}
                </select>
                <span class="validation-error" id="reminder-${reminderId}-time-error" style="display: none;"></span>
              </div>
            </div>
          `;

          remindersContainer.appendChild(reminderCard);
        });
      }

      updateAddReminderButton(recipientType);
    }
  }

  // Handle payment terms (only for sponsors)
  if (recipientType === 'sponsors') {
    const paymentTermsSelect = document.getElementById('payment-terms');
    if (paymentTermsSelect && timingData.paymentTerms) {
      paymentTermsSelect.value = timingData.paymentTerms;
    }
  }

  updateTimingSummary(recipientType);
}

function generateTimeOptions(selectedTime) {
  const times = [];
  for (let h = 8; h <= 20; h++) {
    for (let m = 0; m < 60; m += 30) {
      const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
      const selected = time === selectedTime ? 'selected' : '';
      times.push(`<option value="${time}" ${selected}>${time}</option>`);
    }
  }
  return times.join('');
}

// ========================================
// CANCEL SECTION
// ========================================

// Removed - cancelSection no longer needed (replaced by closeEditModal)

// ========================================
// PREVIEW PANEL - CONTEXT-SENSITIVE
// ========================================

function updatePreviewForSection(sectionId) {
  const previewPanel = document.querySelector('.preview-card');

  if (sectionId === null) {
    // General overview (all sections collapsed)
    previewPanel.innerHTML = renderGeneralOverview();
  } else if (sectionId === 'leerlingen') {
    previewPanel.innerHTML = renderLeerlingenPreview();
  } else if (sectionId === 'betaler') {
    previewPanel.innerHTML = renderBetalerPreview();
  } else if (sectionId === 'communicatie') {
    previewPanel.innerHTML = renderCommunicatiePreview();
  } else if (sectionId === 'bericht') {
    previewPanel.innerHTML = renderBerichtPreview();
  } else if (sectionId === 'timing') {
    previewPanel.innerHTML = renderTimingPreview();
  }

  // Re-attach event listeners after innerHTML update
  attachActivationListener();
}

// General Overview Template
function renderGeneralOverview() {
  const isReadyToActivate = state.leerlingen.completed && state.betaler.completed;

  // Build betaler summary
  let betalerSummary = 'Nog niet geconfigureerd';
  if (state.betaler.completed) {
    const ouderComponent = state.bijdrage.paymentStructure.find(c => c.type === 'ouders');
    const sponsorComponents = state.bijdrage.paymentStructure.filter(c => c.type === 'sponsor');
    const parts = [];

    if (ouderComponent) {
      parts.push('Ouders');
    }
    if (sponsorComponents.length > 0) {
      parts.push(`${sponsorComponents.length} sponsor(s)`);
    }

    betalerSummary = parts.join(' + ');
  }

  return `
    <h3>📊 Activatie Overzicht</h3>

    <dl class="preview-details">
        <dt>Bijdrage:</dt>
        <dd>${state.bijdrage.naam}</dd>

        <dt>Leerlingen:</dt>
        <dd class="${state.leerlingen.completed ? '' : 'preview-incomplete'}">
          ${state.leerlingen.completed
            ? `${state.leerlingen.selected.length} leerlingen toegekend`
            : 'Nog niet toegekend'}
        </dd>

        <dt>Betaler:</dt>
        <dd class="${state.betaler.completed ? '' : 'preview-incomplete'}">
          ${betalerSummary}
        </dd>

        <dt>Communicatie:</dt>
        <dd>${(() => {
          const oudersChannelNames = {
            email: 'Email',
            whatsapp: 'WhatsApp',
            sms: 'SMS',
            app: 'App/Website'
          };

          const enabledOudersChannels = Object.entries(state.communicatie.ouders)
            .filter(([_, ch]) => ch.enabled)
            .map(([id, _]) => oudersChannelNames[id]);

          const sponsorType = state.communicatie.sponsors.type === 'direct' ? 'Direct factuur' : 'Portal notificatie';

          return `Ouders: ${enabledOudersChannels.join(', ')} | Sponsors: ${sponsorType}`;
        })()}</dd>

        <dt>Bericht:</dt>
        <dd>${state.bericht.completed
          ? `Ouders: "${state.bericht.ouders.subject}" | Sponsors: "${state.bericht.sponsors.subject}"`
          : 'Standaard template'}</dd>

        <dt>Verzendtiming:</dt>
        <dd>${(() => {
          const ouders = state.timing.ouders.type === 'now' ? 'Direct' : 'Gepland';
          const sponsors = state.timing.sponsors.type === 'now' ? 'Direct' : 'Gepland';
          return `Ouders: ${ouders} | Sponsors: ${sponsors}`;
        })()}</dd>
    </dl>

    <div class="preview-actions">
        <button class="btn-primary btn-large" id="btn-activeer" ${isReadyToActivate ? '' : 'disabled'}>
            ✅ Activeer & Verstuur
        </button>
        <p class="help-text">
          ${!state.leerlingen.completed
            ? '⚠️ Selecteer minimaal 1 leerling'
            : !state.betaler.completed
            ? '⚠️ Configureer betaler instellingen'
            : `✅ Klaar om ${state.leerlingen.selected.length} leerlingen te activeren`}
        </p>
    </div>
  `;
}

// Leerlingen Preview Template
function renderLeerlingenPreview() {
  const selectedCount = document.querySelectorAll('.leerling-checkbox:checked').length;
  const totalCount = filteredLeerlingen.length;

  const selectedLeerlingen = Array.from(document.querySelectorAll('.leerling-checkbox:checked'))
    .map(cb => ({
      naam: cb.dataset.naam,
      klas: cb.dataset.klas
    }));

  return `
    <h3>👥 Leerling Selectie</h3>

    <div class="preview-stats">
      <div class="stat-item">
        <div class="stat-value">${selectedCount}</div>
        <div class="stat-label">Geselecteerd</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">${totalCount}</div>
        <div class="stat-label">Beschikbaar</div>
      </div>
    </div>

    ${selectedLeerlingen.length > 0 ? `
      <div class="preview-list">
        <h4>Geselecteerde Leerlingen</h4>
        <ul class="leerling-list">
          ${selectedLeerlingen.map(l => `
            <li>${l.naam} <span class="klas-tag">${l.klas}</span></li>
          `).join('')}
        </ul>
      </div>
    ` : `
      <div class="preview-empty">
        <p>Nog geen leerlingen geselecteerd</p>
        <p class="help-text">Gebruik de filters of presets om leerlingen te selecteren</p>
      </div>
    `}
  `;
}

// Betaler Preview Template
function renderBetalerPreview() {
  const aantalLeerlingen = state.leerlingen.selected.length;
  const bedragPerLeerling = state.bijdrage.bedrag;
  const totaalBedrag = bedragPerLeerling * aantalLeerlingen;

  let breakdown = '';
  if (aantalLeerlingen > 0) {
    // Build breakdown based on payment structure
    const ouderComponent = state.bijdrage.paymentStructure.find(c => c.type === 'ouders');
    const sponsorComponents = state.bijdrage.paymentStructure.filter(c => c.type === 'sponsor');

    let breakdownItems = '';

    if (ouderComponent) {
      const totaalOuderBedrag = ouderComponent.bedrag * aantalLeerlingen;
      breakdownItems += `
        <dt>💰 Ouders:</dt>
        <dd>${aantalLeerlingen} × ${formatCurrency(ouderComponent.bedrag)} = ${formatCurrency(totaalOuderBedrag)}</dd>
      `;
    }

    sponsorComponents.forEach(comp => {
      const totaalSponsorBedrag = comp.bedrag * aantalLeerlingen;
      const assignedSponsorId = state.betaler.sponsorAssignments[comp.slot];
      const sponsor = assignedSponsorId ? allSponsors.find(s => s.id === assignedSponsorId) : null;
      const sponsorName = sponsor ? sponsor.naam : 'Nog niet toegewezen';

      breakdownItems += `
        <dt>🏢 Sponsor ${comp.slot} (${sponsorName}):</dt>
        <dd>${aantalLeerlingen} × ${formatCurrency(comp.bedrag)} = ${formatCurrency(totaalSponsorBedrag)}</dd>
      `;
    });

    breakdown = `
      <div class="financial-breakdown">
        <h4>💰 Financieel Overzicht</h4>

        <dl class="breakdown-list">
          <dt>Leerlingen:</dt>
          <dd>${aantalLeerlingen} × ${formatCurrency(bedragPerLeerling)}</dd>
        </dl>

        <div class="breakdown-divider"></div>

        <h4>Verdeling per Betaler</h4>
        <dl class="breakdown-list">
          ${breakdownItems}
        </dl>

        <div class="breakdown-divider"></div>

        <dl class="breakdown-list">
          <dt><strong>Te innen totaal:</strong></dt>
          <dd class="total-amount"><strong>${formatCurrency(totaalBedrag)}</strong></dd>
        </dl>
      </div>
    `;
  } else {
    breakdown = `
      <div class="preview-empty">
        <p>⚠️ Selecteer eerst leerlingen</p>
        <p class="help-text">Ga naar "Leerlingen" om studenten te selecteren voordat je betaler configureert</p>
      </div>
    `;
  }

  return `
    <h3>💳 Betaler Configuratie</h3>

    <div class="preview-section">
      <h4>Betalingsstructuur</h4>
      <div class="payment-structure-summary">
        ${state.bijdrage.paymentStructure.map(comp => {
          if (comp.type === 'ouders') {
            return `<div class="structure-item">👨‍👩‍👧‍👦 Ouders: ${formatCurrency(comp.bedrag)}</div>`;
          } else {
            const assignedSponsorId = state.betaler.sponsorAssignments[comp.slot];
            const sponsor = assignedSponsorId ? allSponsors.find(s => s.id === assignedSponsorId) : null;
            const sponsorName = sponsor ? sponsor.naam : 'Nog niet toegewezen';
            return `<div class="structure-item">🏢 Sponsor ${comp.slot} (${sponsorName}): ${formatCurrency(comp.bedrag)}</div>`;
          }
        }).join('')}
      </div>
    </div>

    ${breakdown}
  `;
}

// Communicatie Preview Template
function renderCommunicatiePreview() {
  const oudersChannels = state.communicatie.ouders;
  const enabledOudersChannels = Object.entries(oudersChannels)
    .filter(([_, ch]) => ch.enabled);

  if (enabledOudersChannels.length === 0) {
    return `
      <h3>📢 Communicatie Overzicht</h3>
      <div class="preview-empty">
        <p>⚠️ Selecteer minimaal één communicatiekanaal voor ouders</p>
      </div>
    `;
  }

  const channelNames = {
    email: 'Email',
    whatsapp: 'WhatsApp',
    sms: 'SMS',
    app: 'App / Website Notificatie'
  };

  const channelIcons = {
    email: '📧',
    whatsapp: '💬',
    sms: '📱',
    app: '🔔'
  };

  const channelLabels = {
    email: 'Email aanwezig',
    whatsapp: 'WhatsApp nummer aanwezig',
    sms: 'Mobiel nummer aanwezig',
    app: 'Account geactiveerd'
  };

  // Ouders channels preview
  let oudersChannelsHTML = enabledOudersChannels.map(([id, ch]) => {
    const percentage = Math.round((ch.available / ch.total) * 100);
    const warningClass = percentage < 80 ? 'coverage-fill-warning' : '';
    const warningIcon = percentage < 80 ? '<span class="coverage-warning">⚠️</span>' : '';

    return `
      <div class="channel-preview-item">
        <div class="channel-preview-header">
          <span class="channel-preview-icon">${channelIcons[id]}</span>
          <strong>${channelNames[id]}</strong>
        </div>
        <div class="channel-availability-text">${channelLabels[id]}</div>
        <div class="coverage-bar-container">
          <div class="coverage-bar">
            <div class="coverage-fill ${warningClass}" style="width: ${percentage}%;"></div>
          </div>
          <div class="coverage-stats-inline">
            <span class="coverage-count">${ch.available}/${ch.total}</span>
            <span class="coverage-percentage">(${percentage}%)</span>
            ${warningIcon}
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Sponsors preview
  const sponsorType = state.communicatie.sponsors.type === 'direct' ? 'Direct Email Factuur' : 'Portal Notificatie';
  const sponsorOptions = [];
  if (state.communicatie.sponsors.type === 'direct') {
    if (state.communicatie.sponsors.pdfBijlage) sponsorOptions.push('PDF bijlage');
    if (state.communicatie.sponsors.betaallink) sponsorOptions.push('Betaallink');
    if (state.communicatie.sponsors.ccFinancien) sponsorOptions.push('CC: Financiën');
  }

  const sponsorsHTML = `
    <div class="channel-preview-item">
      <div class="channel-preview-header">
        <span class="channel-preview-icon">🏢</span>
        <strong>Sponsors</strong>
      </div>
      <div class="channel-availability-text">${sponsorType}</div>
      ${sponsorOptions.length > 0 ? `
        <div class="sponsor-options-list">
          ${sponsorOptions.map(opt => `<span class="sponsor-option-badge">${opt}</span>`).join('')}
        </div>
      ` : ''}
    </div>
  `;

  return `
    <h3>📢 Communicatie Overzicht</h3>

    <h4>👨‍👩‍👧‍👦 Ouders (${enabledOudersChannels.length} kanalen)</h4>
    <div class="channels-preview-list">
      ${oudersChannelsHTML}
    </div>

    <h4>🏢 Sponsors</h4>
    <div class="channels-preview-list">
      ${sponsorsHTML}
    </div>
  `;
}

// Bericht Preview Template
function renderBerichtPreview() {
  const oudersSubject = document.getElementById('ouders-subject')?.value || state.bericht.ouders.subject;
  const oudersBody = document.getElementById('ouders-body')?.value || state.bericht.ouders.body;
  const sponsorSubject = document.getElementById('sponsor-subject')?.value || state.bericht.sponsors.subject;
  const sponsorBody = document.getElementById('sponsor-body')?.value || state.bericht.sponsors.body;

  return `
    <h3>📧 Bericht Previews</h3>

    <div class="preview-section">
      <h4>👨‍👩‍👧‍👦 Ouders Bericht</h4>
      <div class="email-preview">
        <div class="email-header">
          <div class="email-field">
            <strong>Van:</strong> school@geefmee.nl
          </div>
          <div class="email-field">
            <strong>Aan:</strong> ouder@example.com
          </div>
          <div class="email-field">
            <strong>Onderwerp:</strong> ${oudersSubject}
          </div>
        </div>

        <div class="email-body">
          ${oudersBody.split('\n').map(line => `<p>${line || '&nbsp;'}</p>`).join('')}

          <div class="email-cta">
            <button class="btn-primary" disabled>Betaal Nu</button>
          </div>
        </div>
      </div>
    </div>

    <div class="preview-section">
      <h4>🏢 Sponsor Factuur</h4>
      <div class="email-preview">
        <div class="email-header">
          <div class="email-field">
            <strong>Van:</strong> facturen@geefmee.nl
          </div>
          <div class="email-field">
            <strong>Aan:</strong> sponsor@bedrijf.nl
          </div>
          <div class="email-field">
            <strong>Onderwerp:</strong> ${sponsorSubject}
          </div>
        </div>

        <div class="email-body">
          ${sponsorBody.split('\n').map(line => `<p>${line || '&nbsp;'}</p>`).join('')}

          ${state.communicatie.sponsors.type === 'direct' ? `
            <div class="email-attachments">
              ${state.communicatie.sponsors.pdfBijlage ? '<span class="attachment-badge">📎 Factuur.pdf</span>' : ''}
            </div>
          ` : ''}
        </div>
      </div>
    </div>

    <p class="help-text">Preview van hoe de berichten eruit zien voor ouders en sponsors</p>
  `;
}

// Timing Preview Template
function renderTimingPreview() {
  const aantalLeerlingen = state.leerlingen.selected.length;

  // Get ouders timing
  const oudersType = document.querySelector('input[name="ouders-timing"]:checked')?.value || state.timing.ouders.type;
  const oudersDate = document.getElementById('ouders-scheduled-date')?.value || state.timing.ouders.scheduledDate;
  const oudersTime = document.getElementById('ouders-scheduled-time')?.value || state.timing.ouders.scheduledTime;

  // Get sponsors timing
  const sponsorsType = document.querySelector('input[name="sponsors-timing"]:checked')?.value || state.timing.sponsors.type;
  const sponsorsDate = document.getElementById('sponsors-scheduled-date')?.value || state.timing.sponsors.scheduledDate;
  const sponsorsTime = document.getElementById('sponsors-scheduled-time')?.value || state.timing.sponsors.scheduledTime;
  const paymentTerms = document.getElementById('payment-terms')?.value || state.timing.sponsors.paymentTerms || 30;

  // Get current reminders (ouders only)
  const oudersContainer = document.getElementById('ouders-reminders-container');
  const reminders = [];
  if (oudersContainer) {
    const reminderCards = oudersContainer.querySelectorAll('.reminder-card');
    reminderCards.forEach(card => {
      const dateInput = card.querySelector('.reminder-date');
      const timeInput = card.querySelector('.reminder-time');
      if (dateInput?.value && timeInput?.value) {
        reminders.push({ date: dateInput.value, time: timeInput.value });
      }
    });
  }

  return `
    <h3>⏰ Verzend Planning</h3>

    <!-- OUDERS TIMING -->
    <div class="preview-section">
      <h4>👨‍👩‍👧‍👦 Ouders Verzending</h4>
      <div class="selected-option">
        ${oudersType === 'now' ? '🚀 Direct verzenden' : '📅 Later inplannen'}
      </div>
      ${oudersType === 'scheduled' && oudersDate && oudersTime ? `
        <p style="margin-top: var(--space-3); color: var(--gray-700);">
          <strong>Geplande verzending:</strong><br>
          ${formatDate(oudersDate)} om ${oudersTime}
        </p>
      ` : ''}
      ${reminders.length > 0 ? `
        <div style="margin-top: var(--space-4);">
          <strong>🔔 Herinneringen (${reminders.length}):</strong>
          <div class="reminders-preview-list" style="margin-top: var(--space-2);">
            ${reminders.map((r, i) => `
              <div class="reminder-preview-item">
                Herinnering ${i + 1}: ${formatDate(r.date)} om ${r.time}
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>

    <!-- SPONSORS TIMING -->
    <div class="preview-section">
      <h4>🏢 Sponsors Verzending</h4>
      <div class="selected-option">
        ${sponsorsType === 'now' ? '🚀 Direct verzenden' : '📅 Later inplannen'}
      </div>
      ${sponsorsType === 'scheduled' && sponsorsDate && sponsorsTime ? `
        <p style="margin-top: var(--space-3); color: var(--gray-700);">
          <strong>Geplande verzending:</strong><br>
          ${formatDate(sponsorsDate)} om ${sponsorsTime}
        </p>
      ` : ''}
      <p style="margin-top: var(--space-3); color: var(--gray-700);">
        <strong>💳 Betalingstermijn:</strong> ${paymentTerms} dagen
      </p>
    </div>

    ${aantalLeerlingen > 0 ? `
      <div class="send-summary">
        <h4>Verzend Samenvatting</h4>
        <dl class="breakdown-list">
          <dt>Berichten Ouders:</dt>
          <dd>
            <ul style="list-style: none; padding: 0; margin: 0;">
              ${Object.entries(state.communicatie.ouders)
                .filter(([_, ch]) => ch.enabled)
                .map(([id, ch]) => {
                  const icons = { email: '📧', whatsapp: '💬', sms: '📱', app: '🔔' };
                  const names = { email: 'Email', whatsapp: 'WhatsApp', sms: 'SMS', app: 'App' };
                  return `<li>${icons[id]} ${names[id]}: ${ch.available} berichten</li>`;
                })
                .join('')}
            </ul>
          </dd>

          <dt>Berichten Sponsors:</dt>
          <dd>
            ${state.communicatie.sponsors.type === 'direct'
              ? '📧 Email met factuur (PDF)'
              : '🔔 Portal notificatie'}
          </dd>

          <dt>Verzendmoment Ouders:</dt>
          <dd>${oudersType === 'now' ? 'Direct na activatie' : (oudersDate && oudersTime ? `${formatDate(oudersDate)} om ${oudersTime}` : 'Op ingeplande datum')}</dd>

          <dt>Verzendmoment Sponsors:</dt>
          <dd>${sponsorsType === 'now' ? 'Direct na activatie' : (sponsorsDate && sponsorsTime ? `${formatDate(sponsorsDate)} om ${sponsorsTime}` : 'Op ingeplande datum')}</dd>

          <dt>Geschatte verzendtijd:</dt>
          <dd>${oudersType === 'now' && sponsorsType === 'now' ? '< 5 minuten' : 'Op geplande tijd'}</dd>
        </dl>
      </div>
    ` : `
      <div class="preview-empty">
        <p>Selecteer eerst leerlingen om verzenddetails te zien</p>
      </div>
    `}
  `;
}

// Helper function
function formatCurrency(amount) {
  return `€\u00A0${amount.toFixed(2).replace('.', ',')}`;
}

// ========================================
// ACTIVATION CHECK
// ========================================

function checkActivationReady() {
  const activateButton = document.getElementById('btn-activeer');
  const helpText = document.getElementById('help-text');

  const isReady = state.leerlingen.completed && state.betaler.completed;

  if (activateButton && helpText) {
    if (!state.leerlingen.completed) {
      activateButton.disabled = true;
      helpText.textContent = '⚠️ Selecteer minimaal 1 leerling';
    } else if (!state.betaler.completed) {
      activateButton.disabled = true;
      helpText.textContent = '⚠️ Configureer betaler instellingen';
    } else {
      activateButton.disabled = false;
      helpText.textContent = `✅ Klaar om ${state.leerlingen.selected.length} leerlingen te activeren`;
    }
  }
}

// ========================================
// ACTIVATION
// ========================================

function attachActivationListener() {
  const activateBtn = document.getElementById('btn-activeer');
  if (activateBtn) {
    // Remove old listener by cloning node
    const newBtn = activateBtn.cloneNode(true);
    activateBtn.parentNode.replaceChild(newBtn, activateBtn);

    // Attach new listener
    newBtn.addEventListener('click', () => {
      showConfirmationModal();
    });
  }
}

function showConfirmationModal() {
  const modal = document.getElementById('confirmation-modal');
  const list = document.getElementById('confirmation-list');

  const totaalBedrag = state.bijdrage.bedrag * state.leerlingen.selected.length;

  const enabledOudersChannels = Object.entries(state.communicatie.ouders)
    .filter(([_, ch]) => ch.enabled);

  const channelIcons = { email: '📧', whatsapp: '💬', sms: '📱', app: '🔔' };
  const channelNames = { email: 'Email', whatsapp: 'WhatsApp', sms: 'SMS', app: 'App' };

  const oudersChannelsText = enabledOudersChannels
    .map(([id, _]) => `${channelIcons[id]} ${channelNames[id]}`)
    .join(', ');

  const sponsorType = state.communicatie.sponsors.type === 'direct'
    ? '📧 Email factuur'
    : '🔔 Portal notificatie';

  list.innerHTML = `
    <li><strong>${state.bijdrage.naam}</strong></li>
    <li>${state.leerlingen.selected.length} leerlingen</li>
    <li>Ouders: ${oudersChannelsText}</li>
    <li>Sponsors: ${sponsorType}</li>
    <li><strong>Totaal: ${formatCurrency(totaalBedrag)}</strong></li>
  `;

  modal.style.display = 'flex';
}

function closeModal() {
  document.getElementById('confirmation-modal').style.display = 'none';
}

function confirmActivation() {
  // Simulate API call
  console.log('Activating bijdrage...', state);

  // Show success message
  alert('✅ Bijdrage geactiveerd!\n\n' +
    `${state.leerlingen.selected.length} emails worden verstuurd naar ouders.`);

  // Redirect to overview
  // window.location.href = '../Bijdrage-Overzicht/current/bijdrage-overzicht.html';

  closeModal();
}

// ========================================
// EDIT BIJDRAGE
// ========================================

function editBijdrage() {
  alert('Terug naar bijdrage aanmaken wizard...');
  // window.location.href = '../bijdrage-aanmaken/current/bijdrage-requirements-modular.html';
}

// ========================================
// SAVE DRAFT
// ========================================

// Draft saving removed - not needed

// ========================================
// INLINE PANEL RENDER FUNCTIONS
// ========================================

// Section order for navigation
// Note: 'communicatie' now opens wizard instead of inline panel
// Section order moved to bottom of file (line ~2694)

// This function is replaced by renderNavigationButtons() at the end of the file
// Kept for backward compatibility but redirects to new implementation
function getPanelNavigation(currentSection) {
  return renderNavigationButtons(currentSection);
}

function renderActivatieOverzichtPanel(container) {
  container.innerHTML = `
    <div class="inline-panel active">
      <div>
        <h2>📊 Activatie Overzicht</h2>
        <p class="section-description">Controleer alle instellingen voordat je de bijdrage activeert en verstuurt.</p>

        <div class="preview-card">
          <dl class="preview-details">
            <dt>Bijdrage:</dt>
            <dd>${state.bijdrage.naam}</dd>

            <dt>Bedrag per leerling:</dt>
            <dd>€&nbsp;${state.bijdrage.bedrag.toFixed(2)}</dd>

            <dt>Leerlingen:</dt>
            <dd id="preview-leerlingen" class="${state.leerlingen.selected.length === 0 ? 'preview-incomplete' : ''}">
              ${state.leerlingen.selected.length === 0 ? 'Nog niet toegekend' : `${state.leerlingen.selected.length} leerlingen geselecteerd`}
            </dd>

            <dt>Betaler:</dt>
            <dd id="preview-betaler">${getBetalerSummary()}</dd>

            <dt>Communicatie:</dt>
            <dd id="preview-communicatie">${getCommunicatieSummary()}</dd>

            <dt>Bericht:</dt>
            <dd id="preview-bericht">${getBerichtSummary()}</dd>

            <dt>Verzendtiming:</dt>
            <dd id="preview-timing">${getTimingSummary()}</dd>

            <dt><strong>Totaal bedrag:</strong></dt>
            <dd id="preview-totaal"><strong>€&nbsp;${calculateTotalAmount()}</strong></dd>
          </dl>

          <div class="preview-actions">
            <button class="btn-primary btn-large" id="btn-activeer" onclick="confirmActivation()" ${isActivationReady() ? '' : 'disabled'}>
              ✅ Activeer & Verstuur
            </button>
            <p class="help-text" id="help-text">${getActivationHelpText()}</p>
          </div>
        </div>
      </div>
      ${getPanelNavigation('activatie')}
    </div>
  `;
}

function renderBijdragePanel(container) {
  container.innerHTML = `
    <div class="inline-panel active">
      <div>
        <h2>✅ Bijdrage</h2>
        <p class="section-description">Bijdrage details (vastgesteld tijdens aanmaken)</p>

        <div class="form-notice">
          <strong>${state.bijdrage.naam}</strong><br>
          Bedrag: €${state.bijdrage.bedrag.toFixed(2)} per leerling
        </div>

        <button class="btn-secondary" onclick="editBijdrage()">← Terug naar bijdrage aanmaken</button>
      </div>
      ${getPanelNavigation('bijdrage')}
    </div>
  `;
}

function renderLeerlingenPanel(container) {
  container.innerHTML = `<div class="inline-panel active" id="panel-leerlingen"><div>Loading...</div>${getPanelNavigation('leerlingen')}</div>`;
  setTimeout(() => {
    const panel = document.getElementById('panel-leerlingen');
    const modalBody = document.getElementById('modal-leerlingen')?.querySelector('.modal-body')?.innerHTML || '<p>Leerlingen formulier komt hier</p>';
    panel.innerHTML = `<div>${modalBody}</div>${getPanelNavigation('leerlingen')}`;
    renderLeerlingenGrid();
  }, 100);
}

function renderBetalerPanel(container) {
  container.innerHTML = `<div class="inline-panel active" id="panel-betaler"><div>Loading...</div>${getPanelNavigation('betaler')}</div>`;
  setTimeout(() => {
    const panel = document.getElementById('panel-betaler');
    const modalBody = document.getElementById('modal-betaler')?.querySelector('.modal-body')?.innerHTML || '<p>Betaler formulier komt hier</p>';
    panel.innerHTML = `<div>${modalBody}</div>${getPanelNavigation('betaler')}`;

    // Check if external financing and show correct tab
    const isExternalFinancing = checkIfExternalFinancing();
    const oudersTab = document.getElementById('tab-ouders-betaler');
    const sponsorsTab = document.getElementById('tab-sponsors-betaler');

    if (isExternalFinancing) {
      console.log('[Betaler] External financing detected - showing sponsor tab');
      // Hide ouders tab, show sponsors tab
      if (oudersTab) oudersTab.style.display = 'none';
      if (sponsorsTab) sponsorsTab.style.display = 'block';

      // Initialize with one sponsor card if none exist
      if (sponsorCards.length === 0) {
        addSponsorCard();
      }
    } else {
      console.log('[Betaler] Regular/Keuzeartikel/Borg detected - showing ouders tab');
      // Show ouders tab, hide sponsors tab
      if (oudersTab) oudersTab.style.display = 'block';
      if (sponsorsTab) sponsorsTab.style.display = 'none';

      renderPaymentStructure();
    }
  }, 100);
}

function renderCommunicatiePanel(container) {
  // Render Wizard inline instead of modal
  const wizardModal = document.getElementById('modal-wizard');
  const wizardHTML = wizardModal ? wizardModal.innerHTML : '<p>Wizard niet gevonden</p>';

  container.innerHTML = `
    <div class="inline-panel active wizard-container" id="panel-communicatie">
      ${wizardHTML}
    </div>
  `;

  // Initialize wizard
  currentWizardStep = 1;
  updateWizardStep();

  // Load existing data if available
  if (state.communicatie.completed) {
    loadWizardFromState();
  }

  // Apply external financing restrictions if applicable
  setTimeout(() => {
    if (typeof applyExternalFinancingRestrictions === 'function') {
      applyExternalFinancingRestrictions();
    }
  }, 200);

  // Modify wizard footer to navigate to Activatie when finishing
  setTimeout(() => {
    const wizardFinish = document.getElementById('wizard-finish');
    if (wizardFinish) {
      wizardFinish.onclick = function() {
        console.log('[Wizard] Finish clicked - navigating to Activatie');
        navigateToSection('activatie');
      };
    }
  }, 300);
}

function renderBerichtPanel(container) {
  container.innerHTML = `<div class="inline-panel active" id="panel-bericht"><div>Loading...</div>${getPanelNavigation('bericht')}</div>`;
  setTimeout(() => {
    const panel = document.getElementById('panel-bericht');
    const modalBody = document.getElementById('modal-bericht')?.querySelector('.modal-body')?.innerHTML || '<p>Bericht formulier komt hier</p>';
    panel.innerHTML = `<div>${modalBody}</div>${getPanelNavigation('bericht')}`;
  }, 100);
}

function renderTimingPanel(container) {
  container.innerHTML = `<div class="inline-panel active" id="panel-timing"><div>Loading...</div>${getPanelNavigation('timing')}</div>`;
  setTimeout(() => {
    const panel = document.getElementById('panel-timing');
    const modalBody = document.getElementById('modal-timing')?.querySelector('.modal-body')?.innerHTML || '<p>Timing formulier komt hier</p>';
    panel.innerHTML = `<div>${modalBody}</div>${getPanelNavigation('timing')}`;
    initializeTimingModal();
  }, 100);
}

// Helper functions for overview
function getBetalerSummary() {
  return state.betaler.completed ? 'Geconfigureerd' : 'Ouders (standaard)';
}

function getCommunicatieSummary() {
  const oudersChannel = Object.keys(state.communicatie.ouders).find(k => state.communicatie.ouders[k].enabled);
  return oudersChannel ? `${oudersChannel.charAt(0).toUpperCase() + oudersChannel.slice(1)}` : 'Email (standaard)';
}

function getBerichtSummary() {
  return state.bericht.completed ? 'Aangepast' : 'Standaard template';
}

function getTimingSummary() {
  return state.timing.ouders.type === 'now' ? 'Direct verzenden (standaard)' : 'Gepland';
}

function calculateTotalAmount() {
  return (state.leerlingen.selected.length * state.bijdrage.bedrag).toFixed(2);
}

function isActivationReady() {
  return state.leerlingen.selected.length > 0;
}

function getActivationHelpText() {
  if (state.leerlingen.selected.length === 0) {
    return 'Selecteer minimaal 1 leerling om te activeren';
  }
  return `Klaar om ${state.leerlingen.selected.length} leerlingen te activeren`;
}

// ========================================
// INITIALIZE
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  // Check if this is a fresh start (clear any existing draft)
  const urlParams = new URLSearchParams(window.location.search);
  const isNewProduct = !urlParams.has('draft'); // By default, always start fresh unless explicitly loading a draft

  if (isNewProduct) {
    // Clear any existing draft for a fresh start
    localStorage.removeItem('bijdrage_activatie_draft');
    window.productFormData = {};
    console.log('🆕 Starting fresh product creation');
  } else {
    // Load draft if exists
    const draft = localStorage.getItem('bijdrage_activatie_draft');
    if (draft) {
      const savedState = JSON.parse(draft);
      Object.assign(state, savedState);
      console.log('📄 Loaded draft from localStorage');
    }
  }

  // Initialize preview
  updatePreviewForSection(null);
  checkActivationReady();

  console.log('Bijdrage Activeren initialized');
});

// ========================================
// COMMUNICATIE WIZARD
// ========================================

let currentWizardStep = 1;
const totalWizardSteps = 3;
let wizardData = {
  ouders: {
    kanaal: 'email',
    subject: 'Schoolweek Londen 2025',
    body: '',
    timing: 'now',
    scheduledDate: null,
    scheduledTime: null,
    reminders: []
  },
  sponsors: {
    subject: 'Factuur - Sponsoring Schoolweek Londen 2025',
    body: '',
    timing: 'now',
    scheduledDate: null,
    scheduledTime: null,
    paymentTerms: 30
  }
};

// Show wizard via inline panel
function showWizard() {
  showInlinePanel('communicatie');
}

// Close wizard (now just closes inline panel)
function closeWizard() {
  const inlinePanelArea = document.querySelector('.inline-panel-area');
  if (inlinePanelArea) {
    inlinePanelArea.innerHTML = '';
    activeSection = null;
  }
}

// Load existing state data into wizard
function loadWizardFromState() {
  // Load kanaal selection
  const oudersKanaal = Object.keys(state.communicatie.ouders).find(k => state.communicatie.ouders[k].enabled) || 'email';
  wizardData.ouders.kanaal = oudersKanaal;

  // Load bericht data
  wizardData.ouders.subject = state.bericht.ouders.subject;
  wizardData.ouders.body = state.bericht.ouders.body;
  wizardData.sponsors.subject = state.bericht.sponsors.subject;
  wizardData.sponsors.body = state.bericht.sponsors.body;

  // Load timing data
  wizardData.ouders.timing = state.timing.ouders.type;
  wizardData.ouders.scheduledDate = state.timing.ouders.scheduledDate;
  wizardData.ouders.scheduledTime = state.timing.ouders.scheduledTime;
  wizardData.ouders.reminders = [...state.timing.ouders.reminders];

  wizardData.sponsors.timing = state.timing.sponsors.type;
  wizardData.sponsors.scheduledDate = state.timing.sponsors.scheduledDate;
  wizardData.sponsors.scheduledTime = state.timing.sponsors.scheduledTime;
  wizardData.sponsors.paymentTerms = state.timing.sponsors.paymentTerms;
}

// Navigate to next step
function wizardNextStep() {
  if (currentWizardStep < totalWizardSteps) {
    // Save current step data
    saveWizardStepData(currentWizardStep);

    currentWizardStep++;
    updateWizardStep();
  }
}

// Navigate to previous step
function wizardPrevStep() {
  if (currentWizardStep > 1) {
    currentWizardStep--;
    updateWizardStep();
  }
}

// Update wizard UI for current step
function updateWizardStep() {
  // Update progress indicators
  document.querySelectorAll('.wizard-step').forEach((step, index) => {
    if (index + 1 === currentWizardStep) {
      step.classList.add('wizard-step-active');
    } else {
      step.classList.remove('wizard-step-active');
    }
  });

  // Update content visibility
  document.querySelectorAll('.wizard-content').forEach((content, index) => {
    if (index + 1 === currentWizardStep) {
      content.classList.add('wizard-content-active');
    } else {
      content.classList.remove('wizard-content-active');
    }
  });

  // Update footer buttons
  const prevBtn = document.getElementById('wizard-prev');
  const nextBtn = document.getElementById('wizard-next');
  const finishBtn = document.getElementById('wizard-finish');
  const stepText = document.getElementById('wizard-step-text');

  if (prevBtn) prevBtn.style.display = currentWizardStep > 1 ? 'inline-block' : 'none';
  if (nextBtn) nextBtn.style.display = currentWizardStep < totalWizardSteps ? 'inline-block' : 'none';
  if (finishBtn) finishBtn.style.display = currentWizardStep === totalWizardSteps ? 'inline-block' : 'none';
  if (stepText) stepText.textContent = `Stap ${currentWizardStep} van ${totalWizardSteps}`;
}

// Save current step data
function saveWizardStepData(step) {
  if (step === 1) {
    // Save kanaal selection
    const oudersKanaal = document.querySelector('input[name="ouders-channel"]:checked');
    if (oudersKanaal) {
      wizardData.ouders.kanaal = oudersKanaal.value;
    }
  } else if (step === 2) {
    // Save bericht data
    wizardData.ouders.subject = document.getElementById('wizard-ouders-subject')?.value || '';
    wizardData.ouders.body = document.getElementById('wizard-ouders-body')?.value || '';
    wizardData.sponsors.subject = document.getElementById('wizard-sponsor-subject')?.value || '';
    wizardData.sponsors.body = document.getElementById('wizard-sponsor-body')?.value || '';
  } else if (step === 3) {
    // Save timing data
    const oudersTimingType = document.querySelector('input[name="wizard-ouders-timing"]:checked');
    const sponsorsTimingType = document.querySelector('input[name="wizard-sponsors-timing"]:checked');

    wizardData.ouders.timing = oudersTimingType ? oudersTimingType.value : 'now';
    wizardData.ouders.scheduledDate = document.getElementById('wizard-ouders-date')?.value || null;
    wizardData.ouders.scheduledTime = document.getElementById('wizard-ouders-time')?.value || null;

    wizardData.sponsors.timing = sponsorsTimingType ? sponsorsTimingType.value : 'now';
    wizardData.sponsors.scheduledDate = document.getElementById('wizard-sponsors-date')?.value || null;
    wizardData.sponsors.scheduledTime = document.getElementById('wizard-sponsors-time')?.value || null;
    wizardData.sponsors.paymentTerms = parseInt(document.getElementById('wizard-payment-terms')?.value || 30);

    // Collect ouders reminders
    wizardData.ouders.reminders = collectWizardReminders('ouders');
  }
}

// Collect reminders from wizard
function collectWizardReminders(type) {
  const container = document.getElementById(`wizard-${type}-reminders`);
  if (!container) return [];

  const reminders = [];
  const reminderCards = container.querySelectorAll('.reminder-card');

  reminderCards.forEach((card, index) => {
    const dateInput = card.querySelector('.reminder-date');
    const timeInput = card.querySelector('.reminder-time');

    if (dateInput?.value && timeInput?.value) {
      reminders.push({
        id: index + 1,
        date: dateInput.value,
        time: timeInput.value
      });
    }
  });

  return reminders;
}

// Add reminder in wizard
function addWizardReminder(type) {
  const container = document.getElementById(`wizard-${type}-reminders`);
  if (!container) return;

  const currentCount = container.querySelectorAll('.reminder-card').length;

  if (currentCount >= MAX_REMINDERS) {
    alert(`⚠️ Maximaal ${MAX_REMINDERS} herinneringen toegestaan`);
    return;
  }

  const reminderId = Date.now();
  const reminderCard = document.createElement('div');
  reminderCard.className = 'reminder-card';
  reminderCard.dataset.reminderId = reminderId;

  const today = new Date().toISOString().split('T')[0];

  reminderCard.innerHTML = `
    <div class="reminder-card-header">
      <div class="reminder-card-title">
        📅 Herinnering ${currentCount + 1}
      </div>
      <button type="button" class="reminder-delete" onclick="removeWizardReminder(this, '${type}')" title="Verwijder herinnering">
        ×
      </button>
    </div>
    <div class="reminder-datetime-grid">
      <div class="form-group">
        <label>Datum</label>
        <input type="date" class="reminder-date" min="${today}">
      </div>
      <div class="form-group">
        <label>Tijd</label>
        <select class="reminder-time">
          <option value="">Selecteer tijd</option>
          ${generateTimeOptions('')}
        </select>
      </div>
    </div>
  `;

  container.appendChild(reminderCard);
}

// Remove reminder from wizard
function removeWizardReminder(button, type) {
  const card = button.closest('.reminder-card');
  if (card) {
    card.remove();
  }

  // Renumber remaining reminders
  const container = document.getElementById(`wizard-${type}-reminders`);
  if (container) {
    const cards = container.querySelectorAll('.reminder-card');
    cards.forEach((card, index) => {
      const title = card.querySelector('.reminder-card-title');
      if (title) {
        title.innerHTML = `📅 Herinnering ${index + 1}`;
      }
    });
  }
}

// Switch between tabs in wizard
function switchWizardTab(tabId) {
  // Find the parent wizard-content to scope tab switching
  const activeWizardContent = document.querySelector('.wizard-content-active');
  if (!activeWizardContent) return;

  // Hide all tab contents within this step
  activeWizardContent.querySelectorAll('.wizard-tab-content').forEach(content => {
    content.classList.remove('wizard-tab-content-active');
  });

  // Deactivate all tab buttons within this step
  activeWizardContent.querySelectorAll('.wizard-tab').forEach(tab => {
    tab.classList.remove('wizard-tab-active');
  });

  // Show selected tab content
  const selectedContent = document.getElementById(`tab-${tabId}`);
  if (selectedContent) {
    selectedContent.classList.add('wizard-tab-content-active');
  }

  // Activate clicked tab button
  const selectedTab = activeWizardContent.querySelector(`[data-tab="${tabId}"]`);
  if (selectedTab) {
    selectedTab.classList.add('wizard-tab-active');
  }
}

// Finish wizard and save all data
function finishWizard() {
  // Save final step data
  saveWizardStepData(currentWizardStep);

  // Update state with wizard data

  // Update communicatie state
  Object.keys(state.communicatie.ouders).forEach(key => {
    state.communicatie.ouders[key].enabled = (key === wizardData.ouders.kanaal);
  });

  // Update bericht state
  state.bericht.ouders.subject = wizardData.ouders.subject;
  state.bericht.ouders.body = wizardData.ouders.body;
  state.bericht.sponsors.subject = wizardData.sponsors.subject;
  state.bericht.sponsors.body = wizardData.sponsors.body;
  state.bericht.completed = true;

  // Update timing state
  state.timing.ouders = {
    type: wizardData.ouders.timing,
    scheduledDate: wizardData.ouders.scheduledDate,
    scheduledTime: wizardData.ouders.scheduledTime,
    reminders: wizardData.ouders.reminders
  };

  state.timing.sponsors = {
    type: wizardData.sponsors.timing,
    scheduledDate: wizardData.sponsors.scheduledDate,
    scheduledTime: wizardData.sponsors.scheduledTime,
    paymentTerms: wizardData.sponsors.paymentTerms
  };
  state.timing.completed = true;

  state.communicatie.completed = true;

  // Update checklist UI
  const section = document.getElementById('section-communicatie');
  if (section) {
    const statusIcon = section.querySelector('.section-status');
    const summary = section.querySelector('.section-summary');

    section.classList.remove('optional');
    section.classList.add('completed');
    if (statusIcon) statusIcon.textContent = '✅';

    if (summary) {
      const channelNames = {
        email: 'Email',
        whatsapp: 'WhatsApp',
        sms: 'SMS'
      };
      const kanaalLabel = channelNames[wizardData.ouders.kanaal] || 'Email';
      const timingLabel = wizardData.ouders.timing === 'now' ? 'Direct' : 'Gepland';
      summary.textContent = `${kanaalLabel} • ${timingLabel}`;
    }
  }

  // Close wizard
  closeWizard();

  // Navigate to Activatie section
  console.log('[Wizard] Navigating to Activatie section');
  showInlinePanel('activatie');
}

// Toggle scheduled section visibility in wizard
document.addEventListener('change', (e) => {
  if (e.target.name === 'wizard-ouders-timing') {
    const scheduledSection = document.getElementById('wizard-ouders-scheduled');
    if (scheduledSection) {
      scheduledSection.style.display = e.target.value === 'scheduled' ? 'block' : 'none';
    }
  }

  if (e.target.name === 'wizard-sponsors-timing') {
    const scheduledSection = document.getElementById('wizard-sponsors-scheduled');
    if (scheduledSection) {
      scheduledSection.style.display = e.target.value === 'scheduled' ? 'block' : 'none';
    }
  }
});

// Channel card selection in wizard
document.addEventListener('change', (e) => {
  if (e.target.classList.contains('channel-radio')) {
    // Find all channel cards in the same group
    const parentContainer = e.target.closest('.wizard-tab-content');
    if (parentContainer) {
      parentContainer.querySelectorAll('.channel-card').forEach(card => {
        card.classList.remove('channel-card-active');
      });

      // Add active class to selected card
      const selectedCard = e.target.closest('channel-card');
      if (selectedCard) {
        selectedCard.classList.add('channel-card-active');
      }
    }
  }
});

// ========================================
// NAVIGATION HELPERS
// ========================================

/**
 * Define the section navigation order
 */
const SECTION_ORDER = ['product', 'leerlingen', 'betaler', 'communicatie', 'activatie'];

/**
 * Get the previous section in the flow
 */
function getPreviousSection(currentSection) {
  const currentIndex = SECTION_ORDER.indexOf(currentSection);
  if (currentIndex > 0) {
    return SECTION_ORDER[currentIndex - 1];
  }
  return null;
}

/**
 * Get the next section in the flow
 */
function getNextSection(currentSection) {
  const currentIndex = SECTION_ORDER.indexOf(currentSection);
  if (currentIndex >= 0 && currentIndex < SECTION_ORDER.length - 1) {
    return SECTION_ORDER[currentIndex + 1];
  }
  return null;
}

/**
 * Check if current section is the last one
 */
function isLastSection(currentSection) {
  return currentSection === SECTION_ORDER[SECTION_ORDER.length - 1];
}

/**
 * Render navigation buttons for a panel
 * @param {string} currentSection - The current section ID
 * @returns {string} HTML string for navigation buttons
 */
function renderNavigationButtons(currentSection) {
  const previousSection = getPreviousSection(currentSection);
  const nextSection = getNextSection(currentSection);
  const isLast = isLastSection(currentSection);

  return `
    <div class="panel-navigation">
      <div class="nav-left">
        <button type="button" class="btn-secondary" onclick="handleAnnuleren()">
          Annuleren
        </button>
        ${previousSection ? `
          <button type="button" class="btn-secondary" onclick="navigateToSection('${previousSection}')">
            ← Vorige
          </button>
        ` : ''}
      </div>
      <div class="nav-right">
        ${isLast ? `
          <button type="button" class="btn-primary btn-voltooien" onclick="handleVoltooien()">
            ✅ Voltooien
          </button>
        ` : `
          <button type="button" class="btn-primary" onclick="navigateToSection('${nextSection}')">
            Volgende →
          </button>
        `}
      </div>
    </div>
  `;
}

/**
 * Navigate to a specific section
 */
function navigateToSection(sectionId) {
  console.log(`[Navigation] Navigating to section: ${sectionId}`);
  showInlinePanel(sectionId);

  // Scroll to top of panel
  const inlinePanelArea = document.querySelector('.inline-panel-area');
  if (inlinePanelArea) {
    inlinePanelArea.scrollTop = 0;
  }
}

/**
 * Handle Annuleren button click
 */
function handleAnnuleren() {
  if (confirm('Weet je zeker dat je wilt annuleren? Alle niet-opgeslagen wijzigingen gaan verloren.')) {
    console.log('[Navigation] User cancelled activation');
    // Redirect to overview or clear state
    window.location.href = '../Bijdrage-Overzicht/current/bijdrage-overzicht.html';
  }
}

/**
 * Handle Voltooien button click (final step)
 */
function handleVoltooien() {
  console.log('[Navigation] User clicked Voltooien');

  // Validate all required sections are completed
  const requiredSections = ['leerlingen', 'betaler', 'communicatie'];
  const incompleteSections = [];

  // Check leerlingen
  if (state.leerlingen.selected.length === 0) {
    incompleteSections.push('Leerlingen');
  }

  // Check betaler (only for external financing)
  // For now, we'll assume it's valid

  if (incompleteSections.length > 0) {
    alert(`De volgende secties zijn nog niet compleet:\n- ${incompleteSections.join('\n- ')}\n\nVul deze eerst in.`);
    return;
  }

  // Show confirmation modal
  if (confirm('Weet je zeker dat je de bijdrage wilt activeren en verzenden?\n\nDit kan niet ongedaan worden gemaakt.')) {
    console.log('[Navigation] Activating and sending contribution...');

    // Show loading state
    const voltooienBtn = document.querySelector('.btn-voltooien');
    if (voltooienBtn) {
      voltooienBtn.disabled = true;
      voltooienBtn.textContent = '⏳ Bezig met activeren...';
    }

    // Simulate API call
    setTimeout(() => {
      alert('✅ Bijdrage succesvol geactiveerd en verzonden!');

      // Clear draft and form data
      localStorage.removeItem('bijdrage_activatie_draft');
      window.productFormData = {};

      // Navigate back to bijdrage-overzicht
      window.location.href = '../Bijdrage-Overzicht/current/bijdrage-overzicht.html';
    }, 2000);
  }
}

