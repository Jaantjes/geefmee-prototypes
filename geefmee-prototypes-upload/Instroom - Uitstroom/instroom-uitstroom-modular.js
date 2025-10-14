// Instroom-Uitstroom JavaScript - Modular Version
// Handles tab switching, filtering, bulk actions, and modals

// ========================================
// DUMMY DATA
// ========================================

const instroomData = [
  {
    id: 'I001',
    naam: 'Ahmed Hassan',
    klas: '4A',
    vak: 'Wiskunde',
    instroomDatum: '15-02-2025',
    status: 'te_reviewen',
    toegekend: false,
    schooljaar: '2024-2025'
  },
  {
    id: 'I002',
    naam: 'Maria Gonzalez',
    klas: '4B',
    vak: 'Engels',
    instroomDatum: '18-02-2025',
    status: 'te_reviewen',
    toegekend: false,
    schooljaar: '2024-2025'
  },
  {
    id: 'I003',
    naam: 'Dmytro Volkov',
    klas: '4A',
    vak: 'Nederlands',
    instroomDatum: '20-02-2025',
    status: 'te_reviewen',
    toegekend: false,
    schooljaar: '2024-2025'
  },
  {
    id: 'I004',
    naam: 'Fatima Al-Rashid',
    klas: '5A',
    vak: 'Wiskunde',
    instroomDatum: '22-02-2025',
    status: 'te_reviewen',
    toegekend: false,
    schooljaar: '2024-2025'
  },
  {
    id: 'I005',
    naam: 'Youssef Ibrahim',
    klas: '5B',
    vak: 'Engels',
    instroomDatum: '25-02-2025',
    status: 'te_reviewen',
    toegekend: false,
    schooljaar: '2024-2025'
  },
  {
    id: 'I006',
    naam: 'Sofia Popescu',
    klas: '4A',
    vak: 'Nederlands',
    instroomDatum: '10-02-2025',
    status: 'verwerkt',
    toegekend: true,
    schooljaar: '2024-2025'
  },
  {
    id: 'I007',
    naam: 'Hassan Mohamed',
    klas: '4B',
    vak: 'Wiskunde',
    instroomDatum: '12-02-2025',
    status: 'verwerkt',
    toegekend: true,
    schooljaar: '2024-2025'
  },
  {
    id: 'I008',
    naam: 'Olga Kovalenko',
    klas: '5A',
    vak: 'Engels',
    instroomDatum: '08-02-2025',
    status: 'verwerkt',
    toegekend: true,
    schooljaar: '2024-2025'
  },
  {
    id: 'I009',
    naam: 'Amir Patel',
    klas: '5B',
    vak: 'Nederlands',
    instroomDatum: '14-02-2025',
    status: 'verwerkt',
    toegekend: true,
    schooljaar: '2024-2025'
  },
  {
    id: 'I010',
    naam: 'Leyla Ozdemir',
    klas: '4A',
    vak: 'Wiskunde',
    instroomDatum: '16-02-2025',
    status: 'verwerkt',
    toegekend: true,
    schooljaar: '2024-2025'
  },
  {
    id: 'I011',
    naam: 'Nadia Alawi',
    klas: '3A',
    vak: 'Engels',
    instroomDatum: '01-03-2025',
    status: 'te_reviewen',
    toegekend: false,
    schooljaar: '2024-2025'
  },
  {
    id: 'I012',
    naam: 'Viktor Petrov',
    klas: '3B',
    vak: 'Nederlands',
    instroomDatum: '03-03-2025',
    status: 'te_reviewen',
    toegekend: false,
    schooljaar: '2024-2025'
  },
  {
    id: 'I013',
    naam: 'Rana Khalil',
    klas: '4A',
    vak: 'Wiskunde',
    instroomDatum: '05-03-2025',
    status: 'te_reviewen',
    toegekend: false,
    schooljaar: '2024-2025'
  },
  {
    id: 'I014',
    naam: 'Ivan Sokolov',
    klas: '4B',
    vak: 'Engels',
    instroomDatum: '07-03-2025',
    status: 'te_reviewen',
    toegekend: false,
    schooljaar: '2024-2025'
  },
  {
    id: 'I015',
    naam: 'Zahra Amini',
    klas: '5A',
    vak: 'Nederlands',
    instroomDatum: '10-03-2025',
    status: 'te_reviewen',
    toegekend: false,
    schooljaar: '2024-2025'
  },
  {
    id: 'I016',
    naam: 'Alexandru Ionescu',
    klas: '5B',
    vak: 'Wiskunde',
    instroomDatum: '12-03-2025',
    status: 'te_reviewen',
    toegekend: false,
    schooljaar: '2024-2025'
  },
  {
    id: 'I017',
    naam: 'Amira Nasser',
    klas: '3A',
    vak: 'Engels',
    instroomDatum: '02-03-2025',
    status: 'verwerkt',
    toegekend: true,
    schooljaar: '2024-2025'
  },
  {
    id: 'I018',
    naam: 'Sergei Ivanov',
    klas: '3B',
    vak: 'Nederlands',
    instroomDatum: '04-03-2025',
    status: 'verwerkt',
    toegekend: true,
    schooljaar: '2024-2025'
  },
  {
    id: 'I019',
    naam: 'Layla Said',
    klas: '4A',
    vak: 'Wiskunde',
    instroomDatum: '06-03-2025',
    status: 'verwerkt',
    toegekend: true,
    schooljaar: '2024-2025'
  },
  {
    id: 'I020',
    naam: 'Andrei Dubov',
    klas: '4B',
    vak: 'Engels',
    instroomDatum: '08-03-2025',
    status: 'verwerkt',
    toegekend: true,
    schooljaar: '2024-2025'
  }
];

const uitstroomData = [
  {
    id: 'U001',
    naam: 'Jan Jansen',
    klas: '4A',
    vak: 'Wiskunde',
    uitstroomDatum: '15-01-2025',
    status: 'te_reviewen',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Schoolreis Londen',
        label: 'excursie',
        activatiedatum: '15-03-2025',
        activatiedatumVerstreken: false,
        betaald: 450.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 450.00
      },
      {
        naam: 'Laptop 2025',
        label: 'algemene_bijdrage',
        activatiedatum: '01-09-2024',
        activatiedatumVerstreken: true,
        betaald: 350.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 350.00
      }
    ]
  },
  {
    id: 'U002',
    naam: 'Lisa de Vries',
    klas: '4B',
    vak: 'Engels',
    uitstroomDatum: '20-01-2025',
    status: 'te_reviewen',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Sportdag',
        label: 'excursie',
        activatiedatum: '10-04-2025',
        activatiedatumVerstreken: false,
        betaald: 25.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 25.00
      }
    ]
  },
  {
    id: 'U003',
    naam: 'Piet Bakker',
    klas: '4A',
    vak: 'Nederlands',
    uitstroomDatum: '18-01-2025',
    status: 'te_reviewen',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Examentraining',
        label: 'algemene_bijdrage',
        activatiedatum: '01-05-2025',
        activatiedatumVerstreken: false,
        betaald: 75.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 75.00
      },
      {
        naam: 'Calculatorborg',
        label: 'borg',
        activatiedatum: '01-09-2024',
        activatiedatumVerstreken: true,
        betaald: 50.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 50.00
      }
    ]
  },
  {
    id: 'U004',
    naam: 'Emma van Dijk',
    klas: '5A',
    vak: 'Wiskunde',
    uitstroomDatum: '25-01-2025',
    status: 'te_reviewen',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Werkweek Berlijn',
        label: 'excursie',
        activatiedatum: '20-03-2025',
        activatiedatumVerstreken: false,
        betaald: 500.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 500.00
      }
    ]
  },
  {
    id: 'U005',
    naam: 'Thomas Vermeulen',
    klas: '5B',
    vak: 'Engels',
    uitstroomDatum: '28-01-2025',
    status: 'te_reviewen',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Schoolreis Londen',
        label: 'excursie',
        activatiedatum: '15-03-2025',
        activatiedatumVerstreken: false,
        betaald: 450.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 450.00
      }
    ]
  },
  {
    id: 'U006',
    naam: 'Sophie Hendriks',
    klas: '4A',
    vak: 'Nederlands',
    uitstroomDatum: '05-01-2025',
    status: 'verwerkt',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Sportdag',
        label: 'excursie',
        activatiedatum: '10-04-2025',
        activatiedatumVerstreken: false,
        betaald: 25.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 25.00
      }
    ]
  },
  {
    id: 'U007',
    naam: 'Luuk Peters',
    klas: '4B',
    vak: 'Wiskunde',
    uitstroomDatum: '08-01-2025',
    status: 'verwerkt',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Laptop 2025',
        label: 'algemene_bijdrage',
        activatiedatum: '01-09-2024',
        activatiedatumVerstreken: true,
        betaald: 350.00,
        terugbetalingPercentage: 0,
        terugbetalingBedrag: 0
      }
    ]
  },
  {
    id: 'U008',
    naam: 'Anna Smit',
    klas: '5A',
    vak: 'Engels',
    uitstroomDatum: '10-01-2025',
    status: 'verwerkt',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Werkweek Berlijn',
        label: 'excursie',
        activatiedatum: '20-03-2025',
        activatiedatumVerstreken: false,
        betaald: 500.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 500.00
      }
    ]
  },
  {
    id: 'U009',
    naam: 'Bas de Jong',
    klas: '5B',
    vak: 'Nederlands',
    uitstroomDatum: '12-01-2025',
    status: 'verwerkt',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Examentraining',
        label: 'algemene_bijdrage',
        activatiedatum: '01-05-2025',
        activatiedatumVerstreken: false,
        betaald: 75.00,
        terugbetalingPercentage: 50,
        terugbetalingBedrag: 37.50
      }
    ]
  },
  {
    id: 'U010',
    naam: 'Mila Visser',
    klas: '4A',
    vak: 'Wiskunde',
    uitstroomDatum: '15-01-2025',
    status: 'verwerkt',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Calculatorborg',
        label: 'borg',
        activatiedatum: '01-09-2024',
        activatiedatumVerstreken: true,
        betaald: 50.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 50.00
      }
    ]
  },
  {
    id: 'U011',
    naam: 'Omar Khalid',
    klas: '3A',
    vak: 'Engels',
    uitstroomDatum: '02-02-2025',
    status: 'te_reviewen',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Sportdag',
        label: 'excursie',
        activatiedatum: '10-04-2025',
        activatiedatumVerstreken: false,
        betaald: 25.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 25.00
      }
    ]
  },
  {
    id: 'U012',
    naam: 'Elena Popov',
    klas: '3B',
    vak: 'Nederlands',
    uitstroomDatum: '04-02-2025',
    status: 'te_reviewen',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Laptop 2025',
        label: 'algemene_bijdrage',
        activatiedatum: '01-09-2025',
        activatiedatumVerstreken: false,
        betaald: 350.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 350.00
      }
    ]
  },
  {
    id: 'U013',
    naam: 'Aisha Rahman',
    klas: '4A',
    vak: 'Wiskunde',
    uitstroomDatum: '06-02-2025',
    status: 'te_reviewen',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Examentraining',
        label: 'algemene_bijdrage',
        activatiedatum: '01-05-2025',
        activatiedatumVerstreken: false,
        betaald: 75.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 75.00
      },
      {
        naam: 'Calculatorborg',
        label: 'borg',
        activatiedatum: '01-09-2024',
        activatiedatumVerstreken: true,
        betaald: 50.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 50.00
      }
    ]
  },
  {
    id: 'U014',
    naam: 'Bogdan Nowak',
    klas: '4B',
    vak: 'Engels',
    uitstroomDatum: '08-02-2025',
    status: 'te_reviewen',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Werkweek Berlijn',
        label: 'excursie',
        activatiedatum: '20-03-2025',
        activatiedatumVerstreken: false,
        betaald: 500.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 500.00
      }
    ]
  },
  {
    id: 'U015',
    naam: 'Fatima Yousef',
    klas: '5A',
    vak: 'Nederlands',
    uitstroomDatum: '10-02-2025',
    status: 'te_reviewen',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Schoolreis Londen',
        label: 'excursie',
        activatiedatum: '15-03-2025',
        activatiedatumVerstreken: false,
        betaald: 450.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 450.00
      }
    ]
  },
  {
    id: 'U016',
    naam: 'Alexandru Popa',
    klas: '5B',
    vak: 'Wiskunde',
    uitstroomDatum: '12-02-2025',
    status: 'te_reviewen',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Examentraining',
        label: 'algemene_bijdrage',
        activatiedatum: '01-05-2025',
        activatiedatumVerstreken: false,
        betaald: 75.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 75.00
      }
    ]
  },
  {
    id: 'U017',
    naam: 'Mariam Ali',
    klas: '3A',
    vak: 'Engels',
    uitstroomDatum: '03-02-2025',
    status: 'verwerkt',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Sportdag',
        label: 'excursie',
        activatiedatum: '10-04-2025',
        activatiedatumVerstreken: false,
        betaald: 25.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 25.00
      }
    ]
  },
  {
    id: 'U018',
    naam: 'Dmytro Kovalchuk',
    klas: '3B',
    vak: 'Nederlands',
    uitstroomDatum: '05-02-2025',
    status: 'verwerkt',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Laptop 2025',
        label: 'algemene_bijdrage',
        activatiedatum: '01-09-2025',
        activatiedatumVerstreken: false,
        betaald: 350.00,
        terugbetalingPercentage: 50,
        terugbetalingBedrag: 175.00
      }
    ]
  },
  {
    id: 'U019',
    naam: 'Zainab Hassan',
    klas: '4A',
    vak: 'Wiskunde',
    uitstroomDatum: '07-02-2025',
    status: 'verwerkt',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Werkweek Berlijn',
        label: 'excursie',
        activatiedatum: '20-03-2025',
        activatiedatumVerstreken: false,
        betaald: 500.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 500.00
      }
    ]
  },
  {
    id: 'U020',
    naam: 'Petru Marinescu',
    klas: '4B',
    vak: 'Engels',
    uitstroomDatum: '09-02-2025',
    status: 'verwerkt',
    schooljaar: '2024-2025',
    bijdragen: [
      {
        naam: 'Calculatorborg',
        label: 'borg',
        activatiedatum: '01-09-2024',
        activatiedatumVerstreken: true,
        betaald: 50.00,
        terugbetalingPercentage: 100,
        terugbetalingBedrag: 50.00
      }
    ]
  }
];

const beschikbareBijdragen = [
  {
    id: 'B001',
    naam: 'Schoolreis Londen',
    label: 'excursie',
    activatiedatum: '15-03-2025',
    bedrag: 450.00,
    activatiedatumVerstreken: false
  },
  {
    id: 'B002',
    naam: 'Laptop 2025',
    label: 'algemene_bijdrage',
    activatiedatum: '01-09-2025',
    bedrag: 350.00,
    activatiedatumVerstreken: false
  },
  {
    id: 'B003',
    naam: 'Sportdag',
    label: 'excursie',
    activatiedatum: '10-04-2025',
    bedrag: 25.00,
    activatiedatumVerstreken: false
  },
  {
    id: 'B004',
    naam: 'Examentraining',
    label: 'algemene_bijdrage',
    activatiedatum: '01-05-2025',
    bedrag: 75.00,
    activatiedatumVerstreken: false
  },
  {
    id: 'B005',
    naam: 'Werkweek Berlijn',
    label: 'excursie',
    activatiedatum: '20-03-2025',
    bedrag: 500.00,
    activatiedatumVerstreken: false
  }
];

// ========================================
// COMBINED DATA STRUCTURE
// ========================================

// Combine instroom and uitstroom data into single dataset
const leerlingMutatiesData = [
  // Instroom data (map to combined structure)
  ...instroomData.map(item => ({
    id: item.id,
    naam: item.naam,
    klas: item.klas,
    schooljaar: item.schooljaar,
    instroomDatum: item.instroomDatum,
    instroomStatus: item.status,
    uitstroomDatum: null,
    uitstroomStatus: null,
    bijdragen: []
  })),
  // Uitstroom data (map to combined structure)
  ...uitstroomData.map(item => ({
    id: item.id,
    naam: item.naam,
    klas: item.klas,
    schooljaar: item.schooljaar,
    instroomDatum: null,
    instroomStatus: null,
    uitstroomDatum: item.uitstroomDatum,
    uitstroomStatus: item.status,
    bijdragen: item.bijdragen || []
  }))
];

// ========================================
// STATE MANAGEMENT
// ========================================

let selectedLeerlingen = new Set();
let currentFilters = {
  schooljaar: '2024-2025',
  klas: '',
  datumVan: '',
  datumTot: '',
  mutatieType: 'instroom_te_reviewen', // New filter: alle, instroom_te_reviewen, instroom_afgerond, uitstroom_te_reviewen, uitstroom_afgerond
  search: ''
};

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  renderCombinedTable();
  updateBulkActionsVisibility();
});

// ========================================
// MUTATIE TYPE FILTER
// ========================================

function changeMutatieFilter() {
  // Clear all selections when filter changes (AC7)
  selectedLeerlingen.clear();

  // Apply new filter
  applyFilters();
  updateBulkActionsVisibility();
}

// ========================================
// FILTERING
// ========================================

function applyFilters() {
  // Get filter values
  currentFilters.schooljaar = document.getElementById('filter-schooljaar').value;
  currentFilters.mutatieType = document.getElementById('filter-mutatie-type').value;

  // Single-select dropdowns
  currentFilters.klas = document.getElementById('filter-klas').value;

  // Search filter
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    currentFilters.search = searchInput.value.toLowerCase();

    // Show/hide clear button
    const clearBtn = document.getElementById('clear-search-btn');
    if (clearBtn) {
      clearBtn.style.display = currentFilters.search ? 'flex' : 'none';
    }
  }

  // Note: datumVan and datumTot are set by the date-range filter component

  // Re-render combined table
  renderCombinedTable();
}


// Clear search function
function clearSearch() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.value = '';
  }
  applyFilters();
}

function filterData(data) {
  return data.filter(item => {
    // Search filter
    if (currentFilters.search) {
      const searchTerm = currentFilters.search;
      const matchesName = item.naam.toLowerCase().includes(searchTerm);
      if (!matchesName) return false;
    }

    // Mutatie Type filter (AC2 - exclusive filtering)
    if (currentFilters.mutatieType !== 'alle') {
      switch(currentFilters.mutatieType) {
        case 'instroom_te_reviewen':
          if (item.instroomStatus !== 'te_reviewen') return false;
          break;
        case 'instroom_afgerond':
          if (item.instroomStatus !== 'verwerkt') return false;
          break;
        case 'uitstroom_te_reviewen':
          if (item.uitstroomStatus !== 'te_reviewen') return false;
          break;
        case 'uitstroom_afgerond':
          if (item.uitstroomStatus !== 'verwerkt') return false;
          break;
      }
    }

    // Schooljaar filter
    if (currentFilters.schooljaar && item.schooljaar !== currentFilters.schooljaar) {
      return false;
    }

    // Klas filter (single-select)
    if (currentFilters.klas && item.klas !== currentFilters.klas) {
      return false;
    }

    // Date range filter (AC8 - context-aware based on mutatie type)
    let itemDatum = null;
    if (currentFilters.mutatieType.startsWith('instroom')) {
      itemDatum = item.instroomDatum;
    } else if (currentFilters.mutatieType.startsWith('uitstroom')) {
      itemDatum = item.uitstroomDatum;
    } else {
      // 'alle' - filter on both dates
      itemDatum = item.instroomDatum || item.uitstroomDatum;
    }

    if (itemDatum && (currentFilters.datumVan || currentFilters.datumTot)) {
      // Convert DD-MM-YYYY to YYYY-MM-DD for comparison
      const convertToISODate = (ddmmyyyy) => {
        if (!ddmmyyyy) return null;
        const parts = ddmmyyyy.split('-');
        if (parts.length === 3) {
          return `${parts[2]}-${parts[1]}-${parts[0]}`;
        }
        return ddmmyyyy;
      };

      const itemDateISO = convertToISODate(itemDatum);

      if (currentFilters.datumVan && itemDateISO < currentFilters.datumVan) {
        return false;
      }
      if (currentFilters.datumTot && itemDateISO > currentFilters.datumTot) {
        return false;
      }
    }

    return true;
  });
}

// ========================================
// TABLE RENDERING
// ========================================

function renderCombinedTable() {
  const tbody = document.getElementById('combined-tbody');
  const filteredData = filterData(leerlingMutatiesData);

  // AC1: Show empty state if no results
  if (filteredData.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" class="empty-state">Geen mutaties gevonden voor deze selectie</td></tr>';
    return;
  }

  const html = filteredData.map(student => `
    <tr>
      <td>
        <label class="table-checkbox-label">
          <input type="checkbox"
            ${selectedLeerlingen.has(student.id) ? 'checked' : ''}
            onchange="toggleStudentSelection('${student.id}')">
        </label>
      </td>
      <td><strong>${student.naam}</strong></td>
      <td>${student.klas}</td>
      <td>${student.instroomDatum || '-'}</td>
      <td>
        ${student.instroomStatus ? `
          <span class="status-badge ${student.instroomStatus === 'te_reviewen' ? 'te-reviewen' : 'verwerkt'}">
            ${student.instroomStatus === 'te_reviewen' ? 'Te reviewen' : 'Afgerond'}
          </span>
        ` : '-'}
      </td>
      <td>${student.uitstroomDatum || '-'}</td>
      <td>
        ${student.uitstroomStatus ? `
          <span class="status-badge ${student.uitstroomStatus === 'te_reviewen' ? 'te-reviewen' : 'verwerkt'}">
            ${student.uitstroomStatus === 'te_reviewen' ? 'Te reviewen' : 'Afgerond'}
          </span>
        ` : '-'}
      </td>
      <td>
        <div class="actions-dropdown" data-student-id="${student.id}">
          <button class="actions-toggle" aria-label="Acties voor ${student.naam}" aria-haspopup="true" aria-expanded="false">
            <span class="toggle-text">Acties</span>
            <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <div class="actions-menu" role="menu">
            <!-- Actions populated by JavaScript -->
          </div>
        </div>
      </td>
    </tr>
  `).join('');

  tbody.innerHTML = html;

  // Update select-all checkbox state
  const selectAllCheckbox = document.getElementById('select-all-combined');
  if (selectAllCheckbox) {
    selectAllCheckbox.checked = filteredData.length > 0 &&
      filteredData.every(student => selectedLeerlingen.has(student.id));
  }

  // Initialize actions dropdowns
  initializeActionsDropdowns();
}

// ========================================
// SELECTION MANAGEMENT
// ========================================

function toggleSelectAll() {
  const checkbox = document.getElementById('select-all-combined');
  const filteredData = filterData(leerlingMutatiesData);

  if (checkbox.checked) {
    filteredData.forEach(item => selectedLeerlingen.add(item.id));
  } else {
    selectedLeerlingen.clear();
  }

  renderCombinedTable();
  updateBulkActionsVisibility();
}

function toggleStudentSelection(studentId) {
  if (selectedLeerlingen.has(studentId)) {
    selectedLeerlingen.delete(studentId);
  } else {
    selectedLeerlingen.add(studentId);
  }

  updateBulkActionsVisibility();
}

function updateBulkActionsVisibility() {
  const selectedCount = selectedLeerlingen.size;

  // ✅ FIXED: Only show bulk actions when 2 or more items are selected
  if (selectedCount < 2) {
    // Hide both bulk action bars
    document.getElementById('bulk-actions-instroom')?.classList.remove('show');
    document.getElementById('bulk-actions-uitstroom')?.classList.remove('show');
    return;
  }

  // AC3-AC4: Detect if selection contains instroom, uitstroom, or both
  const selectedStudents = Array.from(selectedLeerlingen).map(id =>
    leerlingMutatiesData.find(s => s.id === id)
  );

  const instroomCount = selectedStudents.filter(s => s.instroomStatus !== null).length;
  const uitstroomCount = selectedStudents.filter(s => s.uitstroomStatus !== null).length;

  // Instroom bulk actions - only show if at least 2 instroom students are selected
  const instroomBar = document.getElementById('bulk-actions-instroom');
  const instroomCounter = document.getElementById('instroom-selected-count');
  if (instroomCount >= 2 && instroomBar && instroomCounter) {
    instroomBar.classList.add('show');
    instroomCounter.textContent = instroomCount;
  } else if (instroomBar) {
    instroomBar.classList.remove('show');
  }

  // Uitstroom bulk actions - only show if at least 2 uitstroom students are selected
  const uitstroomBar = document.getElementById('bulk-actions-uitstroom');
  const uitstroomCounter = document.getElementById('uitstroom-selected-count');
  if (uitstroomCount >= 2 && uitstroomBar && uitstroomCounter) {
    uitstroomBar.classList.add('show');
    uitstroomCounter.textContent = uitstroomCount;
  } else if (uitstroomBar) {
    uitstroomBar.classList.remove('show');
  }
}

// ========================================
// BIJDRAGEN MODAL (INSTROOM)
// ========================================

function openBijdragenModal(source) {
  const modal = document.getElementById('modal-bijdragen-instroom');

  // Count only instroom selections
  const selectedStudents = Array.from(selectedLeerlingen).map(id =>
    leerlingMutatiesData.find(s => s.id === id)
  ).filter(s => s.instroomStatus !== null);
  const count = selectedStudents.length;

  document.getElementById('modal-student-count').textContent = count;

  // Render beschikbare bijdragen (only those not yet passed activatiedatum)
  const availableBijdragen = beschikbareBijdragen.filter(b => !b.activatiedatumVerstreken);
  const checklistHtml = availableBijdragen.map(bijdrage => `
    <div class="bijdrage-checkbox-item">
      <input type="checkbox" id="bijdrage-${bijdrage.id}" value="${bijdrage.id}">
      <div class="bijdrage-info">
        <div class="bijdrage-name-label">
          <strong>${bijdrage.naam}</strong>
          <div class="bijdrage-meta">
            <span class="label-badge ${bijdrage.label}">${getLabelText(bijdrage.label)}</span>
            <span>Activatiedatum: ${bijdrage.activatiedatum}</span>
            <span>€&nbsp;${formatAmount(bijdrage.bedrag)}</span>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  document.getElementById('bijdragen-checklist').innerHTML = checklistHtml;

  modal.style.display = 'flex';
}

function openSingleBijdragenModal(studentId) {
  selectedLeerlingen.clear();
  selectedLeerlingen.add(studentId);
  openBijdragenModal('single');
}

function closeBijdragenModal() {
  document.getElementById('modal-bijdragen-instroom').style.display = 'none';
}

function saveBijdragenToekenning() {
  // Get selected bijdragen
  const checkboxes = document.querySelectorAll('#bijdragen-checklist input[type="checkbox"]:checked');
  const selectedBijdragen = Array.from(checkboxes).map(cb => cb.value);

  if (selectedBijdragen.length === 0) {
    alert('Selecteer minimaal 1 bijdrage');
    return;
  }

  const count = selectedLeerlingen.size;

  // AC5: Update status for selected students
  selectedLeerlingen.forEach(studentId => {
    const student = leerlingMutatiesData.find(s => s.id === studentId);
    if (student && student.instroomStatus) {
      student.instroomStatus = 'verwerkt';
    }
  });

  // Clear selection
  selectedLeerlingen.clear();

  // Close modal and refresh
  closeBijdragenModal();
  renderCombinedTable();
  updateBulkActionsVisibility();

  // Show success message
  alert(`Bijdragen toegekend aan ${count} leerlingen`);
}

// ========================================
// TERUGBETALING MODAL (UITSTROOM)
// ========================================

function openTerugbetalingModal() {
  const modal = document.getElementById('modal-terugbetaling');

  // Count only uitstroom selections
  const selectedStudents = Array.from(selectedLeerlingen).map(id =>
    leerlingMutatiesData.find(s => s.id === id)
  ).filter(s => s.uitstroomStatus !== null);
  const count = selectedStudents.length;

  document.getElementById('terugbetaling-student-count').textContent = count;

  // Render students with sliders
  const studentsHtml = selectedStudents.map(student => {
    if (!student) return '';

    return `
      <div class="student-terugbetaling">
        <div class="student-terugbetaling-header">
          <h5>${student.naam}</h5>
          <span>${student.klas}</span>
        </div>
        <div class="bijdragen-overzicht">
          ${student.bijdragen.map((bijdrage, index) => `
            <div class="bijdrage-terugbetaling-item">
              <div class="bijdrage-terugbetaling-header">
                <div class="bijdrage-terugbetaling-name">
                  <span class="label-badge ${bijdrage.label}">${getLabelText(bijdrage.label)}</span>
                  ${bijdrage.naam}
                  <div class="activatiedatum-indicator">
                    <span class="indicator-dot ${bijdrage.activatiedatumVerstreken ? 'rood' : 'groen'}"></span>
                    <span class="activatiedatum-tooltip">
                      Activatiedatum: ${bijdrage.activatiedatum} - ${bijdrage.activatiedatumVerstreken ? 'Al geweest' : 'Nog niet geweest'}
                    </span>
                  </div>
                </div>
                <div class="bijdrage-bedrag">€&nbsp;${formatAmount(bijdrage.betaald)}</div>
              </div>

              <div class="slider-container">
                <div class="slider-label">
                  <strong>Terugbetaling percentage:</strong>
                  <span class="percentage-value" id="percentage-${student.id}-${index}">100%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value="100"
                  class="slider-input"
                  id="slider-${student.id}-${index}"
                  oninput="updateTerugbetalingBedrag('${student.id}', ${index}, this.value)">
                <div class="terugbetaling-bedrag">
                  <span>Terug te betalen:</span>
                  <strong id="bedrag-${student.id}-${index}">€&nbsp;${formatAmount(bijdrage.betaald)}</strong>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('terugbetaling-list').innerHTML = studentsHtml;

  modal.style.display = 'flex';
}

function openSingleTerugbetalingModal(studentId) {
  selectedLeerlingen.clear();
  selectedLeerlingen.add(studentId);
  openTerugbetalingModal();
}

function closeTerugbetalingModal() {
  document.getElementById('modal-terugbetaling').style.display = 'none';
}

function updateTerugbetalingBedrag(studentId, bijdrageIndex, percentage) {
  const student = leerlingMutatiesData.find(s => s.id === studentId);
  const bijdrage = student.bijdragen[bijdrageIndex];

  const terugbetalingBedrag = (bijdrage.betaald * percentage / 100).toFixed(2);

  document.getElementById(`percentage-${studentId}-${bijdrageIndex}`).textContent = `${percentage}%`;
  document.getElementById(`bedrag-${studentId}-${bijdrageIndex}`).innerHTML = `€&nbsp;${formatAmount(terugbetalingBedrag)}`;

  // Update in data
  bijdrage.terugbetalingPercentage = parseInt(percentage);
  bijdrage.terugbetalingBedrag = parseFloat(terugbetalingBedrag);
}

function saveTerugbetaling() {
  // Count uitstroom selections
  const selectedStudents = Array.from(selectedLeerlingen).map(id =>
    leerlingMutatiesData.find(s => s.id === id)
  ).filter(s => s.uitstroomStatus !== null);
  const count = selectedStudents.length;

  // AC5: Update status for selected students
  selectedLeerlingen.forEach(studentId => {
    const student = leerlingMutatiesData.find(s => s.id === studentId);
    if (student && student.uitstroomStatus) {
      student.uitstroomStatus = 'verwerkt';
    }
  });

  // Clear selection
  selectedLeerlingen.clear();

  // Close modal and refresh
  closeTerugbetalingModal();
  renderCombinedTable();
  updateBulkActionsVisibility();

  // Show success message
  alert(`Terugbetalingen verwerkt voor ${count} leerlingen`);
}

// ========================================
// ACTIONS DROPDOWN
// ========================================

function initializeActionsDropdowns() {
  const dropdowns = document.querySelectorAll('.actions-dropdown');

  dropdowns.forEach(dropdown => {
    const studentId = dropdown.dataset.studentId;
    const student = leerlingMutatiesData.find(s => s.id === studentId);

    if (!student) return;

    // Build actions menu based on student type
    const menu = dropdown.querySelector('.actions-menu');
    const actions = [];

    if (student.instroomStatus) {
      actions.push({
        label: 'Toekennen',
        action: 'toekennen',
        icon: '📥'
      });
    }

    if (student.uitstroomStatus) {
      actions.push({
        label: 'Terugbetalen',
        action: 'terugbetalen',
        icon: '📤'
      });
    }

    menu.innerHTML = actions.map(action => `
      <button class="actions-menu-item" data-action="${action.action}" role="menuitem">
        <span>${action.icon}</span>
        <span>${action.label}</span>
      </button>
    `).join('');

    // Add event listeners
    const toggle = dropdown.querySelector('.actions-toggle');

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = menu.classList.contains('show');

      // Close all other dropdowns
      closeAllDropdowns();

      if (!isOpen) {
        menu.classList.add('show');
        toggle.setAttribute('aria-expanded', 'true');
      }
    });

    // Add action handlers
    const menuItems = menu.querySelectorAll('.actions-menu-item');
    menuItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = item.dataset.action;

        if (action === 'toekennen') {
          openSingleBijdragenModal(studentId);
        } else if (action === 'terugbetalen') {
          openSingleTerugbetalingModal(studentId);
        }

        closeAllDropdowns();
      });
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', closeAllDropdowns);
}

function closeAllDropdowns() {
  document.querySelectorAll('.actions-dropdown').forEach(dropdown => {
    const toggle = dropdown.querySelector('.actions-toggle');
    const menu = dropdown.querySelector('.actions-menu');
    menu.classList.remove('show');
    toggle.setAttribute('aria-expanded', 'false');
  });
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function formatAmount(amount) {
  return parseFloat(amount).toFixed(2).replace('.', ',');
}

function getLabelText(label) {
  const labels = {
    'algemene_bijdrage': 'Algemene bijdrage',
    'borg': 'Borg',
    'excursie': 'Excursie'
  };
  return labels[label] || label;
}
