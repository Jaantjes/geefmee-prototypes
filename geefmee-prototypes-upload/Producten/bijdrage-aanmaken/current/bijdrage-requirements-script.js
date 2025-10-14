// GeefMee Bijdrage Aanmaken Script
// Based purely on requirements document

// Keuze-artikel opties data
const keuzeArtikelData = {
    'havo-4-schoolweek': {
        name: 'HAVO 4 - Schoolweek',
        options: [
            { value: 'rome', name: 'Rome' },
            { value: 'berlijn', name: 'Berlijn' },
            { value: 'parijs', name: 'Parijs' },
            { value: 'londen', name: 'Londen' }
        ]
    },
    'vwo-5-schoolweek': {
        name: 'VWO 5 - Schoolweek',
        options: [
            { value: 'barcelona', name: 'Barcelona' },
            { value: 'londen', name: 'Londen' },
            { value: 'praag', name: 'Praag' },
            { value: 'wenen', name: 'Wenen' }
        ]
    },
    'vmbo-3-excursie': {
        name: 'VMBO 3 - Excursie',
        options: [
            { value: 'amsterdam', name: 'Amsterdam' },
            { value: 'rotterdam', name: 'Rotterdam' },
            { value: 'utrecht', name: 'Utrecht' }
        ]
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // Initialize form functionality
    initializeForm();
});

function initializeForm() {
    // Form elements
    const form = document.getElementById('bijdrage-form');
    const keuzeArtikelCheckbox = document.getElementById('keuze-artikel-enabled');
    const keuzeArtikelOptions = document.getElementById('keuze-artikel-options');
    const flexibeleBijdrageCheckbox = document.getElementById('flexibele-bijdrage');
    const flexibeleOpties = document.getElementById('flexibele-opties');
    const betalenTermijnenCheckbox = document.getElementById('betalen-termijnen');
    const termijnenOpties = document.getElementById('termijnen-opties');
    const addMetadataBtn = document.getElementById('add-metadata');
    const metadataContainer = document.getElementById('metadata-container');

    // Extra bijdrage elements
    const extraBijdrageForms = document.getElementById('extra-bijdrage-forms');
    let extraFormCounter = 0;

    // Wizard navigation
    const prevStepBtn = document.getElementById('prev-step');
    const nextStepBtn = document.getElementById('next-step');
    const currentStepText = document.getElementById('current-step-text');
    let currentStep = 1;

    // Action buttons
    const btnAnnuleren = document.getElementById('btn-annuleren');
    const btnBijdrageAanmaken = document.getElementById('btn-bijdrage-aanmaken');
    const btnNogEenKeuzeArtikel = document.getElementById('btn-nog-een-keuze-artikel');
    const successModal = document.getElementById('success-modal');
    const modalNogEen = document.getElementById('modal-nog-een');
    const modalAnnuleren = document.getElementById('modal-annuleren');
    const modalOpslaan = document.getElementById('modal-opslaan');

    // Initialize functionality
    setupRadioCards();
    setupWizard();
    setupKeuzeArtikel();
    setupKeuzeArtikelPricing();
    setupFlexibeleBijdrage();
    setupBetalenTermijnen();
    setupExtraBijdrage();
    setupMetadata();
    setupFormActions();
    setupValidation();

    // Wizard functionality
    function setupWizard() {
        nextStepBtn.addEventListener('click', function() {
            if (currentStep < 2) {
                if (validateCurrentStep()) {
                    goToStep(currentStep + 1);
                }
            } else {
                // On step 2 (Financiën), check if we're in an iframe
                // If so, send message to parent to navigate to Leerlingen section
                if (window.parent && window.parent !== window) {
                    // We're in an iframe - validate and notify parent
                    if (validateCurrentStep()) {
                        console.log('[Product iframe] Sending navigation message to parent: go to Leerlingen');
                        window.parent.postMessage({
                            type: 'NAVIGATE_TO_NEXT_SECTION',
                            from: 'product',
                            to: 'leerlingen',
                            formData: collectFormData()
                        }, '*');
                    }
                } else {
                    // Not in iframe - regular form submit
                    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
                }
            }
        });

        prevStepBtn.addEventListener('click', function() {
            if (currentStep > 1) {
                goToStep(currentStep - 1);
            }
        });

        // Make step indicators clickable
        document.querySelectorAll('.wizard-steps .step').forEach((step, index) => {
            step.addEventListener('click', function() {
                const stepNumber = index + 1;
                if (stepNumber < currentStep || validateCurrentStep()) {
                    goToStep(stepNumber);
                }
            });
        });
    }

    function goToStep(stepNumber) {
        // Hide current step content
        document.querySelectorAll('.step-content').forEach(content => {
            content.classList.remove('active');
        });

        // Show target step content
        const targetStepContent = document.querySelector(`.step-content[data-step="${stepNumber}"]`);
        if (targetStepContent) {
            targetStepContent.classList.add('active');
        }

        // Update wizard step indicators
        document.querySelectorAll('.wizard-steps .step').forEach((step, index) => {
            step.classList.remove('active');
            if (index + 1 === stepNumber) {
                step.classList.add('active');
            }
        });

        // Update navigation buttons
        prevStepBtn.style.display = stepNumber > 1 ? 'inline-flex' : 'none';
        nextStepBtn.textContent = 'Volgende →';

        // Show/hide main form submit button (removed - no longer exists)
        // btnBijdrageAanmaken.style.display = stepNumber === 2 ? 'inline-flex' : 'none';

        // Show/hide extra bijdrage button (only on step 2)
        const extraBijdrageButton = document.getElementById('btn-nog-een-bijdrage-large');
        if (extraBijdrageButton) {
            extraBijdrageButton.style.display = stepNumber === 2 ? 'inline-flex' : 'none';
        }

        // Update step text
        currentStepText.textContent = `Stap ${stepNumber} van 2`;

        currentStep = stepNumber;

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function validateCurrentStep() {
        // Removed required field validation - all steps are now valid
        return true;
    }

    // Keuze-artikel toggle functionality
    function setupKeuzeArtikel() {
        const keuzeArtikelSelector = document.getElementById('keuze-artikel-selector');
        const keuzeArtikelTypeSelect = document.getElementById('keuze-artikel-type');
        const customTypeInput = document.getElementById('custom-type-input');

        if (keuzeArtikelCheckbox) {
            keuzeArtikelCheckbox.addEventListener('change', function() {
                const extraContributionButton = document.getElementById('extra-contribution-button');

                if (this.checked) {
                keuzeArtikelSelector.style.display = 'block';
            } else {
                keuzeArtikelSelector.style.display = 'none';
                customTypeInput.style.display = 'none';
                extraContributionButton.style.display = 'none';
                resetKeuzeArtikelStep2();
            }
        });
        }

        // Handle keuze-artikel type selection
        if (keuzeArtikelTypeSelect) {
            keuzeArtikelTypeSelect.addEventListener('change', function() {
            const selectedValue = this.value;
            const extraContributionButton = document.getElementById('extra-contribution-button');

            if (selectedValue === 'custom') {
                customTypeInput.style.display = 'block';
                document.getElementById('custom-keuze-artikel').focus();
            } else {
                customTypeInput.style.display = 'none';
            }

            // Show/hide extra contribution button based on selection
            if (selectedValue && selectedValue !== '') {
                extraContributionButton.style.display = 'block';
            } else {
                extraContributionButton.style.display = 'none';
            }

            // Update step 2 based on selection
            updateStep2ForKeuzeArtikel(selectedValue);
        });
        }

        function updateStep2ForKeuzeArtikel(selectedType) {
            const step2Title = document.getElementById('step2-title');
            const keuzeArtikelHeader = document.getElementById('keuze-artikel-header');
            const selectedArtikelName = document.getElementById('selected-artikel-name');
            const keuzeArtikelPricing = document.getElementById('keuze-artikel-pricing');
            const standardPricing = document.getElementById('standard-pricing');
            const standardFlexibleInstallment = document.getElementById('standard-flexible-installment-options');

            if (selectedType && selectedType !== '' && selectedType !== 'custom') {
                const artikelInfo = keuzeArtikelData[selectedType];
                if (artikelInfo) {
                    // Update step 2 title and header
                    step2Title.textContent = 'Keuze-artikel Opties & Prijzen';
                    keuzeArtikelHeader.style.display = 'block';
                    selectedArtikelName.textContent = `Keuze-artikel: ${artikelInfo.name}`;

                    // Show keuze-artikel pricing, hide standard pricing and flexible/installment options
                    keuzeArtikelPricing.style.display = 'block';
                    standardPricing.style.display = 'none';
                    standardFlexibleInstallment.style.display = 'none';

                    // Generate dynamic options
                    generateDynamicOptions(selectedType, artikelInfo);
                }
            } else if (selectedType === 'custom') {
                // Handle custom type
                step2Title.textContent = 'Keuze-artikel Opties & Prijzen';
                keuzeArtikelHeader.style.display = 'block';
                selectedArtikelName.textContent = 'Keuze-artikel: Custom Type';
                keuzeArtikelPricing.style.display = 'block';
                standardPricing.style.display = 'none';
                standardFlexibleInstallment.style.display = 'none';
            } else {
                resetKeuzeArtikelStep2();
            }
        }

        function generateDynamicOptions(selectedType, artikelInfo) {
            const dynamicContainer = document.getElementById('dynamic-options-container');
            dynamicContainer.innerHTML = '';

            artikelInfo.options.forEach(option => {
                const optionElement = createOptionElement(selectedType, option);
                dynamicContainer.appendChild(optionElement);
            });

            // Re-initialize event listeners for new elements
            setupDynamicOptionListeners();
        }

        function createOptionElement(parentType, option) {
            const optionDiv = document.createElement('label');
            optionDiv.className = 'pricing-option';

            optionDiv.innerHTML = `
                <div class="option-header">
                    <input type="checkbox" name="pricing-items" value="${parentType}-${option.value}" data-parent="${parentType}">
                    <span class="option-name">${option.name}</span>
                </div>
                <div class="option-pricing" style="display: none;">
                    <div class="pricing-controls">
                        <div class="price-input-group">
                            <label>Financiën</label>
                            <div class="currency-input">
                                <span class="currency-symbol">€</span>
                                <input type="number" name="price-${parentType}-${option.value}" min="0" step="0.01" placeholder="0,00">
                            </div>
                        </div>

                        <div class="pricing-options">
                            <label class="checkbox-option">
                                <input type="checkbox" name="flexible-${parentType}-${option.value}">
                                <span>Flexibel bedrag</span>
                            </label>

                            <div class="flexible-amount-options" style="display: none;">
                                <div class="flexible-price-group">
                                    <label>Minimum bedrag</label>
                                    <div class="currency-input">
                                        <span class="currency-symbol">€</span>
                                        <input type="number" name="minimum-price-${parentType}-${option.value}" min="0" step="0.01" placeholder="0,00">
                                    </div>
                                </div>
                            </div>

                            <label class="checkbox-option">
                                <input type="checkbox" name="installments-${parentType}-${option.value}">
                                <span>Betalen in termijnen</span>
                            </label>

                            <div class="installment-options" style="display: none;">
                                <label>Aantal termijnen</label>
                                <select name="installment-count-${parentType}-${option.value}">
                                    <option value="2">2 termijnen</option>
                                    <option value="3">3 termijnen</option>
                                    <option value="4">4 termijnen</option>
                                    <option value="5">5 termijnen</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            return optionDiv;
        }

        function setupDynamicOptionListeners() {
            // Setup uniform pricing
            const useUniformPricing = document.getElementById('use-uniform-pricing');
            const uniformPriceControls = document.getElementById('uniform-price-controls');
            const uniformInstallments = document.getElementById('uniform-installments');
            const uniformInstallmentOptions = document.getElementById('uniform-installment-options');
            const individualOptionsSection = document.getElementById('individual-options-section');

            if (useUniformPricing) {
                useUniformPricing.addEventListener('change', function() {
                    const uniformFlexible = document.getElementById('uniform-flexible');

                    if (this.checked) {
                        // Show uniform pricing controls
                        uniformPriceControls.style.display = 'block';

                        // Disable individual section
                        individualOptionsSection.style.opacity = '0.5';
                        individualOptionsSection.style.pointerEvents = 'none';

                        // Hide duplicate flexible options in individual section
                        const individualFlexibleBoxes = document.querySelectorAll('#dynamic-options-container input[type="checkbox"][name*="flexible"]');
                        const individualTermijnenBoxes = document.querySelectorAll('#dynamic-options-container input[type="checkbox"][name*="installments"]');

                        individualFlexibleBoxes.forEach(box => {
                            box.checked = false;
                            box.closest('.pricing-options').style.display = 'none';
                        });

                        individualTermijnenBoxes.forEach(box => {
                            box.checked = false;
                            box.closest('.installment-options').style.display = 'none';
                        });


                    } else {
                        // Hide uniform pricing controls
                        uniformPriceControls.style.display = 'none';

                        // Re-enable individual section
                        individualOptionsSection.style.opacity = '1';
                        individualOptionsSection.style.pointerEvents = 'auto';

                        // Re-show individual flexible and termijnen options
                        const individualFlexibleBoxes = document.querySelectorAll('#dynamic-options-container input[type="checkbox"][name*="flexible"]');
                        const individualTermijnenBoxes = document.querySelectorAll('#dynamic-options-container input[type="checkbox"][name*="installments"]');

                        individualFlexibleBoxes.forEach(box => {
                            box.closest('.pricing-options').style.display = 'block';
                        });

                        individualTermijnenBoxes.forEach(box => {
                            box.closest('.installment-options').style.display = 'block';
                        });
                    }
                });
            }

            // Setup flexible amount toggle for uniform pricing
            const uniformFlexible = document.getElementById('uniform-flexible');
            const uniformFlexibleAmount = document.getElementById('uniform-flexible-amount');

            if (uniformFlexible && uniformFlexibleAmount) {
                uniformFlexible.addEventListener('change', function() {
                    if (this.checked) {
                        uniformFlexibleAmount.style.display = 'block';
                    } else {
                        uniformFlexibleAmount.style.display = 'none';
                    }
                });
            }

            if (uniformInstallments) {
                uniformInstallments.addEventListener('change', function() {
                    if (this.checked) {
                        uniformInstallmentOptions.style.display = 'block';
                    } else {
                        uniformInstallmentOptions.style.display = 'none';
                    }
                });
            }

            // Setup individual option listeners
            const dynamicCheckboxes = document.querySelectorAll('#dynamic-options-container .pricing-option input[type="checkbox"]');
            const selectAllCheckbox = document.getElementById('select-all-pricing-options');

            dynamicCheckboxes.forEach(checkbox => {
                checkbox.addEventListener('change', function() {
                    const pricingDiv = this.closest('.pricing-option').querySelector('.option-pricing');

                    if (this.checked) {
                        pricingDiv.style.display = 'block';
                        setTimeout(() => {
                            const priceInput = pricingDiv.querySelector('input[type="number"]');
                            priceInput.focus();
                        }, 100);
                    } else {
                        pricingDiv.style.display = 'none';
                        // Clear all inputs in this pricing div
                        const inputs = pricingDiv.querySelectorAll('input, select');
                        inputs.forEach(input => {
                            if (input.type === 'checkbox') {
                                input.checked = false;
                            } else {
                                input.value = '';
                            }
                        });
                        // Hide flexible amount options
                        const flexibleAmountOptions = pricingDiv.querySelector('.flexible-amount-options');
                        if (flexibleAmountOptions) {
                            flexibleAmountOptions.style.display = 'none';
                        }
                        // Hide installment options
                        const installmentOptions = pricingDiv.querySelector('.installment-options');
                        if (installmentOptions) {
                            installmentOptions.style.display = 'none';
                        }
                    }

                    updateMasterSelectAllCheckbox();
                });
            });

            // Setup flexible amount listeners for individual options
            document.querySelectorAll('#dynamic-options-container input[name^="flexible-"]').forEach(checkbox => {
                checkbox.addEventListener('change', function() {
                    const flexibleAmountOptions = this.closest('.pricing-controls').querySelector('.flexible-amount-options');
                    if (this.checked) {
                        flexibleAmountOptions.style.display = 'block';
                    } else {
                        flexibleAmountOptions.style.display = 'none';
                    }
                });
            });

            // Setup installment option listeners
            document.querySelectorAll('#dynamic-options-container input[name^="installments-"]').forEach(checkbox => {
                checkbox.addEventListener('change', function() {
                    const installmentOptions = this.closest('.pricing-controls').querySelector('.installment-options');
                    if (this.checked) {
                        installmentOptions.style.display = 'block';
                    } else {
                        installmentOptions.style.display = 'none';
                    }
                });
            });

            // Setup select all functionality
            if (selectAllCheckbox) {
                selectAllCheckbox.addEventListener('change', function() {
                    dynamicCheckboxes.forEach(checkbox => {
                        checkbox.checked = this.checked;
                        checkbox.dispatchEvent(new Event('change'));
                    });
                });
            }

            function updateMasterSelectAllCheckbox() {
                if (!selectAllCheckbox) return;

                const checkedCount = Array.from(dynamicCheckboxes).filter(cb => cb.checked).length;
                const totalCount = dynamicCheckboxes.length;

                if (checkedCount === 0) {
                    selectAllCheckbox.checked = false;
                    selectAllCheckbox.indeterminate = false;
                } else if (checkedCount === totalCount) {
                    selectAllCheckbox.checked = true;
                    selectAllCheckbox.indeterminate = false;
                } else {
                    selectAllCheckbox.checked = false;
                    selectAllCheckbox.indeterminate = true;
                }
            }
        }

        function resetKeuzeArtikelStep2() {
            const step2Title = document.getElementById('step2-title');
            const keuzeArtikelHeader = document.getElementById('keuze-artikel-header');
            const keuzeArtikelPricing = document.getElementById('keuze-artikel-pricing');
            const standardPricing = document.getElementById('standard-pricing');
            const standardFlexibleInstallment = document.getElementById('standard-flexible-installment-options');

            step2Title.textContent = 'Financiën';
            keuzeArtikelHeader.style.display = 'none';
            keuzeArtikelPricing.style.display = 'none';
            standardPricing.style.display = 'block';
            standardFlexibleInstallment.style.display = 'block';
        }

        // Add new label functionality for keuze-artikel
        const addKeuzeButtons = document.querySelectorAll('.keuze-items .btn-add-option');
        addKeuzeButtons.forEach(button => {
            button.addEventListener('click', function() {
                const category = this.closest('.keuze-category');
                const categoryName = category.querySelector('h4').textContent;
                const newLabel = prompt(`Nieuwe optie voor ${categoryName}:`);

                if (newLabel && newLabel.trim()) {
                    addKeuzeOption(category, newLabel.trim());
                }
            });
        });

        // Add new label functionality for soort-bijdrage
        const addSoortButton = document.querySelector('.toggle-group .btn-add-option');
        if (addSoortButton) {
            addSoortButton.addEventListener('click', function() {
            const newLabel = prompt('Nieuwe soort bijdrage:');

            if (newLabel && newLabel.trim()) {
                addSoortBijdrageOption(newLabel.trim());
            }
        });
        }
    }

    function addKeuzeOption(category, labelText) {
        const keuzeItems = category.querySelector('.keuze-items');
        const addButton = keuzeItems.querySelector('.btn-add-option');

        // Create new option
        const newOption = document.createElement('label');
        newOption.className = 'checkbox-option';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.name = 'keuze-items';
        checkbox.value = labelText.toLowerCase().replace(/\s+/g, '-');

        const span = document.createElement('span');
        span.textContent = labelText;

        newOption.appendChild(checkbox);
        newOption.appendChild(span);

        // Insert before the add button
        keuzeItems.insertBefore(newOption, addButton);
    }

    function addSoortBijdrageOption(labelText) {
        const toggleGroup = document.querySelector('.toggle-group');
        const addButton = toggleGroup.querySelector('.btn-add-option');

        // Create new option
        const newOption = document.createElement('label');
        newOption.className = 'toggle-option';

        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'soort-bijdrage';
        radio.value = labelText.toLowerCase().replace(/\s+/g, '-');

        const span = document.createElement('span');
        span.textContent = labelText;

        newOption.appendChild(radio);
        newOption.appendChild(span);

        // Insert before the add button
        toggleGroup.insertBefore(newOption, addButton);
    }

    // Keuze-artikel pricing functionality
    function setupKeuzeArtikelPricing() {
        const keuzeArtikelPricing = document.getElementById('keuze-artikel-pricing');
        const standardPricing = document.getElementById('standard-pricing');
        const selectAllCheckbox = document.getElementById('select-all-pricing-options');
        const selectAllBtn = document.getElementById('select-all-options');
        const bulkPriceBtn = document.getElementById('bulk-price-all');
        const bulkPriceModal = document.getElementById('bulk-price-modal');
        const bulkPriceInput = document.getElementById('bulk-price-input');
        const applyBulkPriceBtn = document.getElementById('apply-bulk-price');
        const cancelBulkPriceBtn = document.getElementById('cancel-bulk-price');

        // Show/hide pricing sections based on keuze-artikel selection
        if (keuzeArtikelCheckbox) {
            keuzeArtikelCheckbox.addEventListener('change', function() {
                if (this.checked) {
                    // Show keuze-artikel pricing, hide standard pricing
                    setTimeout(() => {
                        keuzeArtikelPricing.style.display = 'block';
                        keuzeArtikelPricing.classList.add('show');
                        standardPricing.classList.add('hidden');
                    }, 100);
                } else {
                    // Hide keuze-artikel pricing, show standard pricing
                    keuzeArtikelPricing.style.display = 'none';
                    keuzeArtikelPricing.classList.remove('show');
                    standardPricing.classList.remove('hidden');
                    // Clear all pricing checkboxes
                    clearAllPricingSelections();
                }
            });
        }

        // Select All checkbox functionality
        if (selectAllCheckbox) {
            selectAllCheckbox.addEventListener('change', function() {
                const pricingCheckboxes = document.querySelectorAll('.pricing-option input[type="checkbox"]');
                pricingCheckboxes.forEach(checkbox => {
                    checkbox.checked = this.checked;
                    checkbox.dispatchEvent(new Event('change'));
                });
            });
        }

        // Individual pricing option checkbox handlers
        const pricingCheckboxes = document.querySelectorAll('.pricing-option input[type="checkbox"]');
        pricingCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const pricingDiv = this.closest('.pricing-option').querySelector('.option-pricing');
                const priceInput = pricingDiv.querySelector('input[type="number"]');

                if (this.checked) {
                    pricingDiv.style.display = 'block';
                    // Focus on price input when option is selected
                    setTimeout(() => priceInput.focus(), 100);
                } else {
                    pricingDiv.style.display = 'none';
                    // Clear price when unchecked
                    priceInput.value = '';
                    // Clear related checkboxes
                    const flexibleCheckbox = pricingDiv.querySelector('input[name^="flexible-"]');
                    const installmentCheckbox = pricingDiv.querySelector('input[name^="installments-"]');
                    if (flexibleCheckbox) flexibleCheckbox.checked = false;
                    if (installmentCheckbox) {
                        installmentCheckbox.checked = false;
                        installmentCheckbox.dispatchEvent(new Event('change'));
                    }
                }

                // Update master checkbox
                updateMasterCheckbox();
            });
        });

        // Individual flexible and installment checkboxes
        document.querySelectorAll('input[name^="installments-"]').forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const installmentOptions = this.closest('.pricing-controls').querySelector('.installment-options');
                if (this.checked) {
                    installmentOptions.style.display = 'block';
                } else {
                    installmentOptions.style.display = 'none';
                }
            });
        });

        function updateMasterCheckbox() {
            if (!selectAllCheckbox) return;

            const pricingCheckboxes = document.querySelectorAll('.pricing-option input[type="checkbox"]');
            const checkedCount = Array.from(pricingCheckboxes).filter(cb => cb.checked).length;
            const totalCount = pricingCheckboxes.length;

            if (checkedCount === 0) {
                selectAllCheckbox.checked = false;
                selectAllCheckbox.indeterminate = false;
            } else if (checkedCount === totalCount) {
                selectAllCheckbox.checked = true;
                selectAllCheckbox.indeterminate = false;
            } else {
                selectAllCheckbox.checked = false;
                selectAllCheckbox.indeterminate = true;
            }
        }

        // Select all options functionality
        selectAllBtn.addEventListener('click', function() {
            const allUnchecked = Array.from(pricingCheckboxes).every(cb => !cb.checked);

            pricingCheckboxes.forEach(checkbox => {
                if (allUnchecked) {
                    // Select all if none are selected
                    checkbox.checked = true;
                    checkbox.dispatchEvent(new Event('change'));
                } else {
                    // Deselect all if some/all are selected
                    checkbox.checked = false;
                    checkbox.dispatchEvent(new Event('change'));
                }
            });

            // Update button text
            this.textContent = allUnchecked ? 'Alle opties deselecteren' : 'Alle opties selecteren';
        });

        // Bulk price functionality
        bulkPriceBtn.addEventListener('click', function() {
            const checkedBoxes = Array.from(pricingCheckboxes).filter(cb => cb.checked);
            if (checkedBoxes.length === 0) {
                alert('Selecteer eerst één of meer opties om een prijs in te stellen.');
                return;
            }

            bulkPriceModal.style.display = 'flex';
            bulkPriceInput.focus();
        });

        // Apply bulk price
        applyBulkPriceBtn.addEventListener('click', function() {
            const bulkPrice = bulkPriceInput.value;
            if (!bulkPrice || isNaN(bulkPrice) || parseFloat(bulkPrice) < 0) {
                alert('Voer een geldige prijs in.');
                return;
            }

            const checkedBoxes = Array.from(pricingCheckboxes).filter(cb => cb.checked);
            checkedBoxes.forEach(checkbox => {
                const pricingDiv = checkbox.closest('.pricing-option').querySelector('.option-pricing');
                const priceInput = pricingDiv.querySelector('input[type="number"]');
                priceInput.value = parseFloat(bulkPrice).toFixed(2);
            });

            // Close modal and clear input
            bulkPriceModal.style.display = 'none';
            bulkPriceInput.value = '';
        });

        // Cancel bulk price
        cancelBulkPriceBtn.addEventListener('click', function() {
            bulkPriceModal.style.display = 'none';
            bulkPriceInput.value = '';
        });

        // Close bulk price modal on overlay click
        bulkPriceModal.addEventListener('click', function(e) {
            if (e.target === bulkPriceModal) {
                bulkPriceModal.style.display = 'none';
                bulkPriceInput.value = '';
            }
        });

        // Allow Enter key to apply bulk price
        bulkPriceInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                applyBulkPriceBtn.click();
            }
        });

        // Allow Escape key to cancel
        bulkPriceModal.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                cancelBulkPriceBtn.click();
            }
        });

        function clearAllPricingSelections() {
            const allPricingCheckboxes = document.querySelectorAll('.pricing-option input[type="checkbox"]');
            allPricingCheckboxes.forEach(checkbox => {
                checkbox.checked = false;
                const pricingDiv = checkbox.closest('.pricing-option').querySelector('.option-pricing');
                const priceInput = pricingDiv.querySelector('input[type="number"]');
                const flexibleCheckbox = pricingDiv.querySelector('input[name^="flexible-"]');
                const installmentCheckbox = pricingDiv.querySelector('input[name^="installments-"]');
                const installmentOptions = pricingDiv.querySelector('.installment-options');

                pricingDiv.style.display = 'none';
                priceInput.value = '';
                if (flexibleCheckbox) flexibleCheckbox.checked = false;
                if (installmentCheckbox) installmentCheckbox.checked = false;
                if (installmentOptions) installmentOptions.style.display = 'none';
            });

            if (selectAllCheckbox) {
                selectAllCheckbox.checked = false;
                selectAllCheckbox.indeterminate = false;
            }

            if (selectAllBtn) {
                selectAllBtn.textContent = 'Alle opties selecteren';
            }
        }

        // Update select all button text based on current state
        function updateSelectAllButton() {
            const checkedCount = Array.from(pricingCheckboxes).filter(cb => cb.checked).length;
            const totalCount = pricingCheckboxes.length;

            if (checkedCount === 0) {
                selectAllBtn.textContent = 'Alle opties selecteren';
            } else if (checkedCount === totalCount) {
                selectAllBtn.textContent = 'Alle opties deselecteren';
            } else {
                selectAllBtn.textContent = 'Alle opties deselecteren';
            }
        }

        // Listen for changes to update button text
        pricingCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', updateSelectAllButton);
        });
    }

    // Flexibele bijdrage toggle functionality
    function setupFlexibeleBijdrage() {
        console.log('📋 Setting up flexibele bijdrage...');
        console.log('Checkbox:', flexibeleBijdrageCheckbox);
        console.log('Opties container:', flexibeleOpties);

        if (!flexibeleBijdrageCheckbox) {
            console.error('❌ flexibeleBijdrageCheckbox not found!');
            return;
        }
        if (!flexibeleOpties) {
            console.error('❌ flexibeleOpties not found!');
            return;
        }

        flexibeleBijdrageCheckbox.addEventListener('change', function() {
            console.log('✅ Flexibel checkbox changed! Checked:', this.checked);
            if (this.checked) {
                flexibeleOpties.style.display = 'block';
            } else {
                flexibeleOpties.style.display = 'none';
                // Clear minimum bedrag when disabled
                const minimumFinanciënInput = document.getElementById('minimum-bedrag');
                if (minimumFinanciënInput) {
                    minimumFinanciënInput.value = '';
                }
            }
        });
        console.log('✅ Flexibele bijdrage setup complete');
    }

    // Betalen in termijnen toggle functionality
    function setupBetalenTermijnen() {
        console.log('📋 Setting up betalen in termijnen...');
        console.log('Checkbox:', betalenTermijnenCheckbox);
        console.log('Opties container:', termijnenOpties);

        if (!betalenTermijnenCheckbox) {
            console.error('❌ betalenTermijnenCheckbox not found!');
            return;
        }
        if (!termijnenOpties) {
            console.error('❌ termijnenOpties not found!');
            return;
        }

        betalenTermijnenCheckbox.addEventListener('change', function() {
            console.log('✅ Termijnen checkbox changed! Checked:', this.checked);
            if (this.checked) {
                termijnenOpties.style.display = 'block';
            } else {
                termijnenOpties.style.display = 'none';
                // Reset to default value when disabled
                const aantalTermijnenSelect = document.getElementById('aantal-termijnen');
                if (aantalTermijnenSelect) {
                    aantalTermijnenSelect.value = '1';
                }
            }
        });
        console.log('✅ Betalen in termijnen setup complete');
    }

    // Extra bijdrage functionality
    function setupExtraBijdrage() {
        const btnNogEenKeuzeArtikel = document.getElementById('btn-nog-een-keuze-artikel');
        const btnNogEenBijdrage = document.getElementById('btn-nog-een-bijdrage');

        if (btnNogEenKeuzeArtikel) {
            btnNogEenKeuzeArtikel.addEventListener('click', function() {
                addExtraBijdrageForm();
            });
        }

        if (btnNogEenBijdrage) {
            btnNogEenBijdrage.addEventListener('click', function() {
                addExtraBijdrageForm();
            });
        }
    }

    function addExtraBijdrageForm() {
        extraFormCounter++;

        const extraForm = document.createElement('div');
        extraForm.className = 'extra-bijdrage-form';
        extraForm.id = `extra-form-${extraFormCounter}`;

        extraForm.innerHTML = `
            <div class="extra-form-header">
                <h3 class="extra-form-title">Bijdrage ${extraFormCounter + 1}</h3>
                <button type="button" class="btn-remove-extra" onclick="removeExtraForm('extra-form-${extraFormCounter}')">
                    × Verwijderen
                </button>
            </div>

            <div class="form-group">
                <label for="extra-naam-bijdrage-${extraFormCounter}">Naam Bijdrage</label>
                <input type="text" id="extra-naam-bijdrage-${extraFormCounter}" name="extra-naam-bijdrage-${extraFormCounter}"
                       placeholder="Bijv. Schoolweek Londen 2025">
                <small class="field-hint">Naam van de bijdrage, zichtbaar voor ouders</small>
            </div>

            <div class="form-group">
                <label for="extra-beschrijving-${extraFormCounter}">Additionele beschrijving</label>
                <textarea id="extra-beschrijving-${extraFormCounter}" name="extra-beschrijving-${extraFormCounter}"
                          rows="3" placeholder="Uitgebreide beschrijving..."></textarea>
                <small class="field-hint">Verschijnt in het ouderportaal en tijdens het afrekenen</small>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label for="extra-schooljaar-${extraFormCounter}">Schooljaar</label>
                    <select id="extra-schooljaar-${extraFormCounter}" name="extra-schooljaar-${extraFormCounter}">
                        <option value="">Selecteer schooljaar</option>
                        <option value="2024-2025">2024-2025</option>
                        <option value="2025-2026">2025-2026</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="extra-activiteitsdatum-${extraFormCounter}">Activiteitsdatum</label>
                    <input type="date" id="extra-activiteitsdatum-${extraFormCounter}" name="extra-activiteitsdatum-${extraFormCounter}">
                    <small class="field-hint">Datum wanneer activiteit plaatsvindt</small>
                </div>
            </div>

            <div class="form-group">
                <label for="extra-vervaldatum-${extraFormCounter}">Vervaldatum betaling</label>
                <input type="date" id="extra-vervaldatum-${extraFormCounter}" name="extra-vervaldatum-${extraFormCounter}">
            </div>

            <div class="form-group">
                <label class="section-label">Soort-bijdrage</label>
                <div class="toggle-group">
                    <label class="toggle-option">
                        <input type="radio" name="extra-soort-bijdrage-${extraFormCounter}" value="algemene-bijdrage">
                        <span>Algemene Bijdrage</span>
                    </label>
                    <label class="toggle-option">
                        <input type="radio" name="extra-soort-bijdrage-${extraFormCounter}" value="borg">
                        <span>Borg</span>
                    </label>
                    <label class="toggle-option">
                        <input type="radio" name="extra-soort-bijdrage-${extraFormCounter}" value="excursie">
                        <span>Excursie</span>
                    </label>
                </div>
            </div>

            <div class="form-group">
                <label for="extra-bijdrage-bedrag-${extraFormCounter}">Bijdrage bedrag</label>
                <div class="currency-input">
                    <span class="currency-symbol">€</span>
                    <input type="number" id="extra-bijdrage-bedrag-${extraFormCounter}" name="extra-bijdrage-bedrag-${extraFormCounter}"
                           min="0" step="0.01" placeholder="0,00">
                </div>
            </div>
        `;

        extraBijdrageForms.appendChild(extraForm);

        // Scroll to new form
        extraForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function clearExtraForms() {
        extraBijdrageForms.innerHTML = '';
        extraFormCounter = 0;
    }

    // Global function to remove specific extra form
    window.removeExtraForm = function(formId) {
        const form = document.getElementById(formId);
        if (form && confirm('Weet je zeker dat je deze extra bijdrage wilt verwijderen?')) {
            form.remove();
        }
    }

    // Metadata functionality
    function setupMetadata() {
        let metadataCounter = 1;

        addMetadataBtn.addEventListener('click', function() {
            metadataCounter++;
            addMetadataField(metadataCounter);
        });

        // Add remove functionality to existing metadata items
        function addRemoveButton(metadataItem, counter) {
            if (counter > 1) { // Don't add remove button to first item
                const removeBtn = document.createElement('button');
                removeBtn.type = 'button';
                removeBtn.className = 'btn-add-option';
                removeBtn.textContent = '× Verwijderen';
                removeBtn.style.marginTop = 'var(--space-3)';
                removeBtn.style.color = 'var(--error-color)';

                removeBtn.addEventListener('click', function() {
                    metadataItem.remove();
                });

                metadataItem.appendChild(removeBtn);
            }
        }

        function addMetadataField(counter) {
            const metadataItem = document.createElement('div');
            metadataItem.className = 'metadata-item';

            metadataItem.innerHTML = `
                <div class="form-row">
                    <div class="form-group">
                        <label for="metadata-kenmerk-${counter}">Kenmerk</label>
                        <input type="text" id="metadata-kenmerk-${counter}" name="metadata-kenmerk[]"
                               placeholder="Bijv. Locatie">
                    </div>
                    <div class="form-group">
                        <label for="metadata-beschrijving-${counter}">Beschrijving</label>
                        <input type="text" id="metadata-beschrijving-${counter}" name="metadata-beschrijving[]"
                               placeholder="Bijv. Londen, UK">
                    </div>
                </div>
            `;

            metadataContainer.appendChild(metadataItem);
            addRemoveButton(metadataItem, counter);

            // Focus on first input of new metadata field
            const firstInput = metadataItem.querySelector('input');
            firstInput.focus();
        }
    }

    // Form actions
    function setupFormActions() {
        // Annuleren button
        btnAnnuleren.addEventListener('click', function() {
            if (confirm('Weet je zeker dat je wilt annuleren? Alle ingevoerde gegevens gaan verloren.')) {
                // Reset form
                form.reset();
                // Hide keuze-artikel options
                keuzeArtikelOptions.style.display = 'none';
                // Hide flexibele bijdrage options
                flexibeleOpties.style.display = 'none';
                // Hide termijnen options
                termijnenOpties.style.display = 'none';
                // Hide extra bijdrage section
                extraBijdrageSection.style.display = 'none';
                // Clear extra forms
                clearExtraForms();
                // Reset to step 1
                goToStep(1);
                // Reset metadata to first item only
                resetMetadata();
                // Scroll to top
                window.scrollTo({top: 0, behavior: 'smooth'});
            }
        });

        // This is now handled in setupExtraBijdrage()

        // Success modal actions
        if (modalNogEen) {
            modalNogEen.addEventListener('click', function() {
                hideSuccessModal();
                resetForm();
            });
        }

        if (modalAnnuleren) {
            modalAnnuleren.addEventListener('click', function() {
                hideSuccessModal();
            });
        }

        // Form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            if (validateForm()) {
                // Show success modal
                showSuccessModal();
            }
        });

        modalOpslaan.addEventListener('click', function() {
            // In real app, this would redirect to overview
            alert('Doorverwijzing naar bijdragen overzicht...');
            hideSuccessModal();
            resetForm();
        });

        // Close modal when clicking overlay
        successModal.addEventListener('click', function(e) {
            if (e.target === successModal) {
                hideSuccessModal();
            }
        });
    }

    function resetMetadata() {
        const metadataItems = metadataContainer.querySelectorAll('.metadata-item');
        // Remove all except first
        for (let i = 1; i < metadataItems.length; i++) {
            metadataItems[i].remove();
        }
        // Clear first item inputs
        const firstItem = metadataContainer.querySelector('.metadata-item');
        if (firstItem) {
            const inputs = firstItem.querySelectorAll('input');
            inputs.forEach(input => input.value = '');
        }
    }

    function saveAsConcept() {
        const formData = new FormData(form);
        const conceptData = {};

        // Convert FormData to object
        for (let [key, value] of formData.entries()) {
            if (conceptData[key]) {
                // Handle multiple values (like metadata arrays)
                if (Array.isArray(conceptData[key])) {
                    conceptData[key].push(value);
                } else {
                    conceptData[key] = [conceptData[key], value];
                }
            } else {
                conceptData[key] = value;
            }
        }

        conceptData.timestamp = new Date().toISOString();

        localStorage.setItem('bijdrage-concept', JSON.stringify(conceptData));
    }

    function loadConcept() {
        const conceptData = localStorage.getItem('bijdrage-concept');
        if (conceptData) {
            // In real app, ask user if they want to load the concept
            console.log('Concept data available:', JSON.parse(conceptData));
        }
    }

    function showSuccessModal() {
        successModal.style.display = 'flex';
        // Focus on first button for accessibility
        modalNogEen.focus();
    }

    function hideSuccessModal() {
        successModal.style.display = 'none';
    }

    function resetForm() {
        form.reset();
        keuzeArtikelOptions.style.display = 'none';
        flexibeleOpties.style.display = 'none';
        termijnenOpties.style.display = 'none';
        extraBijdrageSection.style.display = 'none';
        clearExtraForms();
        resetMetadata();
        goToStep(1);

        // Clear concept from localStorage
        localStorage.removeItem('bijdrage-concept');
    }

    // Basic form validation
    function setupValidation() {
        // Real-time validation for required fields
        const requiredFields = form.querySelectorAll('input[required], select[required]');

        requiredFields.forEach(field => {
            field.addEventListener('blur', function() {
                validateField(this);
            });

            field.addEventListener('input', function() {
                // Clear previous error styling
                this.style.borderColor = '';
            });
        });

        // Currency input formatting
        const currencyInputs = form.querySelectorAll('.currency-input input[type="number"]');
        currencyInputs.forEach(input => {
            input.addEventListener('input', function() {
                formatCurrencyInput(this);
            });
        });

        // Date validation
        const dateInputs = form.querySelectorAll('input[type="date"]');
        dateInputs.forEach(input => {
            input.addEventListener('change', function() {
                validateDate(this);
            });
        });
    }

    function validateField(field) {
        let isValid = true;

        if (field.hasAttribute('required') && !field.value.trim()) {
            isValid = false;
            showFieldError(field, 'Dit veld is verplicht');
        } else {
            clearFieldError(field);
        }

        return isValid;
    }

    function validateDate(dateField) {
        if (dateField.value) {
            const selectedDate = new Date(dateField.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (dateField.name === 'vervaldatum' && selectedDate <= today) {
                showFieldError(dateField, 'Vervaldatum moet in de toekomst liggen');
                return false;
            }
        }
        clearFieldError(dateField);
        return true;
    }

    function formatCurrencyInput(input) {
        // Basic currency formatting
        let value = input.value;
        if (value && !isNaN(value)) {
            // Ensure max 2 decimal places
            const num = parseFloat(value);
            if (num >= 0) {
                input.value = num.toFixed(2);
            }
        }
    }

    function showFieldError(field, message) {
        field.style.borderColor = 'var(--error-color)';

        // Remove existing error message
        clearFieldError(field);

        // Add error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.color = 'var(--error-color)';
        errorDiv.style.fontSize = 'var(--font-size-sm)';
        errorDiv.style.marginTop = 'var(--space-1)';

        field.parentNode.appendChild(errorDiv);
    }

    function clearFieldError(field) {
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        field.style.borderColor = '';
    }

    function validateForm() {
        // Removed validation requirements - form always validates
        return true;
    }

    // Bijdrage Ouder Flexibele bijdrage & Termijnen toggles
    const ouderFlexibelCheckbox = document.getElementById('ouder-flexibel');
    const ouderFlexibeleOpties = document.getElementById('ouder-flexibele-opties');
    const ouderTermijnenCheckbox = document.getElementById('ouder-termijnen');
    const ouderTermijnenOpties = document.getElementById('ouder-termijnen-opties');

    if (ouderFlexibelCheckbox && ouderFlexibeleOpties) {
        ouderFlexibelCheckbox.addEventListener('change', (e) => {
            ouderFlexibeleOpties.style.display = e.target.checked ? 'block' : 'none';
        });
    }

    if (ouderTermijnenCheckbox && ouderTermijnenOpties) {
        ouderTermijnenCheckbox.addEventListener('change', (e) => {
            ouderTermijnenOpties.style.display = e.target.checked ? 'block' : 'none';
        });
    }

    // Initialize - check for saved concept
    loadConcept();

    // Setup radio cards for Type Product selection
    function setupRadioCards() {
        const radioCards = document.querySelectorAll('.radio-card');

        radioCards.forEach(card => {
            card.addEventListener('click', function() {
                // Remove selected class from all cards
                radioCards.forEach(c => c.classList.remove('selected'));

                // Add selected class to clicked card
                this.classList.add('selected');

                // Check the radio input
                const radio = this.querySelector('input[type="radio"]');
                if (radio) {
                    radio.checked = true;

                    // Trigger change event for any listeners
                    radio.dispatchEvent(new Event('change', { bubbles: true }));
                }

                console.log('Radio card clicked:', this.dataset.type);
            });
        });
    }

    // Collect all form data for saving/passing to parent
    function collectFormData() {
        const formData = {};
        const form = document.getElementById('bijdrage-form');

        if (!form) return formData;

        // Collect all form inputs
        const formElements = form.querySelectorAll('input, select, textarea');
        formElements.forEach(element => {
            if (element.name) {
                if (element.type === 'checkbox') {
                    formData[element.name] = element.checked;
                } else if (element.type === 'radio') {
                    if (element.checked) {
                        formData[element.name] = element.value;
                    }
                } else {
                    formData[element.name] = element.value;
                }
            }
        });

        console.log('[Product iframe] Collected form data:', formData);
        return formData;
    }
}