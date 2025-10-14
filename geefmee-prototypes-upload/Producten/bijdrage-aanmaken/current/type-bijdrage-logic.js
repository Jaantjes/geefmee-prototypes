/**
 * Type Bijdrage Logic
 * Handles conditional fields display, business rules enforcement, and validation
 * for the Type Bijdrage feature in Bijdrage Aanmaken
 */

(function() {
    'use strict';

    // Configuration
    const TYPES = {
        REGULIER: 'regulier',
        KEUZEARTIKEL: 'keuzeartikel',
        BORG: 'borg',
        EXTERN: 'extern'
    };

    // State
    let currentType = TYPES.REGULIER;

    /**
     * Initialize the Type Bijdrage functionality
     */
    function init() {
        console.log('🔧 Initializing Type Bijdrage Logic...');

        // CRITICAL: Ensure flexible/installment container is visible by default
        const standardFlexibleInstallment = document.getElementById('standard-flexible-installment-options');
        if (standardFlexibleInstallment) {
            standardFlexibleInstallment.style.display = 'block';
            console.log('✅ Forced standard-flexible-installment-options to display: block');
        }

        setupRadioCardListeners();
        setupValidationListeners();
        setupBusinessRulesEnforcement();
        setAutofocusOnFirstType();

        // Apply business rules for default type (Regulier)
        const defaultType = document.querySelector('input[name="type-bijdrage"]:checked');
        if (defaultType) {
            currentType = defaultType.value;
            applyBusinessRules(currentType);
            console.log(`📋 Applied initial business rules for type: ${currentType}`);
        }

        console.log('✅ Type Bijdrage Logic initialized');
    }

    /**
     * Set autofocus on the Type Bijdrage selector (first radio card)
     */
    function setAutofocusOnFirstType() {
        // Focus on the first radio card (Regulier) for immediate keyboard navigation
        const firstRadioCard = document.querySelector('.radio-card[data-type="regulier"]');
        if (firstRadioCard) {
            firstRadioCard.setAttribute('tabindex', '0');

            // Small delay to ensure DOM is fully ready
            setTimeout(() => {
                firstRadioCard.focus();
                console.log('🎯 Autofocus set on Type Bijdrage selector');
            }, 100);
        }
    }

    /**
     * Setup listeners for radio card selection
     */
    function setupRadioCardListeners() {
        const radioCards = document.querySelectorAll('.radio-card');
        const radioInputs = document.querySelectorAll('input[name="type-bijdrage"]');

        // Card click handler
        radioCards.forEach(card => {
            card.addEventListener('click', function() {
                const type = this.dataset.type;
                const radio = this.querySelector('input[type="radio"]');

                if (radio) {
                    radio.checked = true;
                    handleTypeChange(type);
                }
            });

            // Keyboard navigation support (Enter/Space to select)
            card.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const type = this.dataset.type;
                    const radio = this.querySelector('input[type="radio"]');

                    if (radio) {
                        radio.checked = true;
                        handleTypeChange(type);
                    }
                }
            });
        });

        // Radio input change handler (for keyboard navigation)
        radioInputs.forEach(input => {
            input.addEventListener('change', function() {
                if (this.checked) {
                    handleTypeChange(this.value);
                }
            });
        });
    }

    /**
     * Handle type change event
     * @param {string} newType - The selected type
     */
    function handleTypeChange(newType) {
        console.log(`🔄 Type changed to: ${newType}`);

        // Update visual state
        updateRadioCardVisualState(newType);

        // Show/hide conditional fields
        updateConditionalFields(newType);

        // Apply business rules
        applyBusinessRules(newType);

        // Update current type
        currentType = newType;
    }

    /**
     * Update visual state of radio cards
     * @param {string} selectedType - The selected type
     */
    function updateRadioCardVisualState(selectedType) {
        const radioCards = document.querySelectorAll('.radio-card');

        radioCards.forEach(card => {
            if (card.dataset.type === selectedType) {
                card.classList.add('selected');
            } else {
                card.classList.remove('selected');
            }
        });
    }

    /**
     * Show/hide conditional fields based on type
     * @param {string} type - The selected type
     */
    function updateConditionalFields(type) {
        const allConditionalFields = document.querySelectorAll('.conditional-fields');

        // Hide all conditional fields first
        allConditionalFields.forEach(field => {
            field.classList.add('hidden');
            // Clear validation errors when hiding
            clearFieldErrors(field);
        });

        // Show relevant conditional fields with animation
        const fieldsToShow = document.getElementById(`fields-${type}`);
        if (fieldsToShow) {
            // Remove hidden class to trigger animation
            fieldsToShow.classList.remove('hidden');
        }

        // Update label for "Naam Bijdrage" when Keuzeactiviteit is selected
        updateNaamBijdrageLabel(type);
    }

    /**
     * Update the label for "Naam Bijdrage" field based on type
     * @param {string} type - The selected type
     */
    function updateNaamBijdrageLabel(type) {
        const label = document.getElementById('label-naam-bijdrage');
        const input = document.getElementById('naam-bijdrage');
        const helperText = label ? label.parentElement.querySelector('.field-hint') : null;

        if (!label || !input) return;

        // Label configuration per type
        const labelConfig = {
            [TYPES.REGULIER]: {
                label: 'Naam bijdrage',
                placeholder: 'Bijv. Schoolweek Londen 2025',
                helper: 'Naam van de bijdrage, zichtbaar voor ouders'
            },
            [TYPES.KEUZEARTIKEL]: {
                label: 'Naam keuze-bijdrage *',
                placeholder: 'Bijv. Werkweek Londen',
                helper: 'Deze naam zien ouders bij het maken van hun keuze uit de verschillende opties'
            },
            [TYPES.BORG]: {
                label: 'Naam borg *',
                placeholder: 'Bijv. Chromebook borg',
                helper: 'Beschrijf duidelijk waar de borg voor is'
            },
            [TYPES.EXTERN]: {
                label: 'Naam financieringsbron *',
                placeholder: 'Bijv. Sponsor ACME Corp',
                helper: 'Naam van de sponsor, stichting of fonds'
            }
        };

        const config = labelConfig[type] || labelConfig[TYPES.REGULIER];

        // Update label with animation
        label.style.opacity = '0.6';
        label.style.transform = 'translateX(-5px)';

        setTimeout(() => {
            label.textContent = config.label;
            input.placeholder = config.placeholder;

            if (helperText) {
                helperText.textContent = config.helper;
            }

            label.style.opacity = '1';
            label.style.transform = 'translateX(0)';
        }, 150);

        // Also update beschrijving field
        updateBeschrijvingLabel(type);
    }

    /**
     * Update the label for "Beschrijving" field based on type
     * @param {string} type - The selected type
     */
    function updateBeschrijvingLabel(type) {
        const beschrijvingContainer = document.querySelector('#additionele-beschrijving')?.closest('.form-group');
        if (!beschrijvingContainer) return;

        const label = beschrijvingContainer.querySelector('label');
        const textarea = beschrijvingContainer.querySelector('textarea');
        const helperText = beschrijvingContainer.querySelector('.field-hint');

        if (!label || !textarea) return;

        // Beschrijving configuration per type
        const beschrijvingConfig = {
            [TYPES.REGULIER]: {
                label: 'Additionele beschrijving',
                placeholder: 'Uitgebreide beschrijving...',
                helper: 'Verschijnt in het ouderportaal en tijdens het afrekenen'
            },
            [TYPES.KEUZEARTIKEL]: {
                label: 'Beschrijving (optioneel)',
                placeholder: 'Wat gebeurt er tijdens deze optie?',
                helper: 'Optioneel: Extra details over deze specifieke keuzeoptie'
            },
            [TYPES.BORG]: {
                label: 'Borg voorwaarden',
                placeholder: 'Beschrijf wanneer en hoe de borg wordt terugbetaald...',
                helper: 'Leg uit aan ouders onder welke voorwaarden de borg wordt terugbetaald'
            },
            [TYPES.EXTERN]: {
                label: 'Doel financiering',
                placeholder: 'Waarvoor wordt dit geld gebruikt?',
                helper: 'Leg uit waar de financiering voor bedoeld is'
            }
        };

        const config = beschrijvingConfig[type] || beschrijvingConfig[TYPES.REGULIER];

        // Update with animation
        label.style.opacity = '0.6';
        setTimeout(() => {
            label.textContent = config.label;
            textarea.placeholder = config.placeholder;

            if (helperText) {
                helperText.textContent = config.helper;
            }

            label.style.opacity = '1';
        }, 150);
    }

    /**
     * Apply business rules based on type
     * @param {string} type - The selected type
     */
    function applyBusinessRules(type) {
        console.log(`📋 Applying business rules for type: ${type}`);

        // Update bedrag label for all types
        updateBedragLabel(type);

        switch(type) {
            case TYPES.BORG:
                applyBorgBusinessRules();
                break;
            case TYPES.EXTERN:
                applyExternBusinessRules();
                break;
            case TYPES.REGULIER:
            case TYPES.KEUZEARTIKEL:
                resetBusinessRules();
                break;
        }
    }

    /**
     * Update the bedrag label in Stap 2 (Financiën) based on type
     * @param {string} type - The selected type
     */
    function updateBedragLabel(type) {
        const bedragLabel = document.getElementById('label-bedrag');
        const bedragHint = document.getElementById('hint-bedrag');

        if (!bedragLabel) return;

        const bedragConfig = {
            [TYPES.REGULIER]: {
                label: 'Bedrag *',
                hint: 'Bedrag dat ouders betalen'
            },
            [TYPES.KEUZEARTIKEL]: {
                label: 'Bedrag *',
                hint: 'Bedrag dat ouders betalen voor deze keuzeactiviteit'
            },
            [TYPES.BORG]: {
                label: 'Borgbedrag *',
                hint: 'Bedrag dat als borg wordt gevraagd en later wordt terugbetaald'
            },
            [TYPES.EXTERN]: {
                label: 'Toegezegd bedrag *',
                hint: 'Bedrag dat door de sponsor/stichting is toegezegd'
            }
        };

        const config = bedragConfig[type] || bedragConfig[TYPES.REGULIER];

        // Update with smooth transition
        bedragLabel.style.opacity = '0.6';
        setTimeout(() => {
            bedragLabel.textContent = config.label;
            if (bedragHint) {
                bedragHint.textContent = config.hint;
            }
            bedragLabel.style.opacity = '1';
        }, 150);
    }

    /**
     * Apply business rules for Borg type
     * - Disable termijnen (installments)
     * - Disable flexibel bedrag (flexible amount)
     */
    function applyBorgBusinessRules() {
        console.log('📋 Applying Borg business rules...');

        // Disable termijnen checkbox in Stap 2
        const termijnenCheckbox = document.getElementById('betalen-termijnen');
        const termijnenLabel = termijnenCheckbox ? termijnenCheckbox.closest('.checkbox-label') : null;

        if (termijnenCheckbox) {
            termijnenCheckbox.disabled = true;
            termijnenCheckbox.checked = false;

            if (termijnenLabel) {
                termijnenLabel.classList.add('field-disabled');
                termijnenLabel.title = 'Borgen kunnen niet in termijnen worden betaald';
            }

            // Hide termijnen options if they were visible
            const termijnenOpties = document.getElementById('termijnen-opties');
            if (termijnenOpties) {
                termijnenOpties.style.display = 'none';
            }
        }

        // Disable flexibel bedrag checkbox
        const flexibelCheckbox = document.getElementById('flexibele-bijdrage');
        const flexibelLabel = flexibelCheckbox ? flexibelCheckbox.closest('.checkbox-label') : null;

        if (flexibelCheckbox) {
            flexibelCheckbox.disabled = true;
            flexibelCheckbox.checked = false;

            if (flexibelLabel) {
                flexibelLabel.classList.add('field-disabled');
                flexibelLabel.title = 'Borgen hebben een vast bedrag';
            }

            // Hide flexibel options if they were visible
            const flexibeleOpties = document.getElementById('flexibele-opties');
            if (flexibeleOpties) {
                flexibeleOpties.style.display = 'none';
            }
        }
    }

    /**
     * Apply business rules for Externe Financiering type
     * - Hide pricing section in Stap 2
     * - Show info message
     */
    function applyExternBusinessRules() {
        console.log('📋 Applying Externe Financiering business rules...');

        // Disable termijnen checkbox
        const termijnenCheckbox = document.getElementById('betalen-termijnen');
        const termijnenLabel = document.getElementById('termijnen-label');

        if (termijnenCheckbox) {
            termijnenCheckbox.disabled = true;
            termijnenCheckbox.checked = false;

            if (termijnenLabel) {
                termijnenLabel.classList.add('field-disabled');
                termijnenLabel.title = 'Externe financiering kent geen termijnen';
            }

            // Hide termijnen options if they were visible
            const termijnenOpties = document.getElementById('termijnen-opties');
            if (termijnenOpties) {
                termijnenOpties.style.display = 'none';
            }
        }

        // Disable flexibel bedrag checkbox
        const flexibelCheckbox = document.getElementById('flexibele-bijdrage');
        const flexibelLabel = document.getElementById('flexibel-label');

        if (flexibelCheckbox) {
            flexibelCheckbox.disabled = true;
            flexibelCheckbox.checked = false;

            if (flexibelLabel) {
                flexibelLabel.classList.add('field-disabled');
                flexibelLabel.title = 'Toegezegd bedrag is vast';
            }

            // Hide flexibel options if they were visible
            const flexibeleOpties = document.getElementById('flexibele-opties');
            if (flexibeleOpties) {
                flexibeleOpties.style.display = 'none';
            }
        }

        // Update hint text for disabled fields
        const hintFlexibel = document.getElementById('hint-flexibel');
        const hintTermijnen = document.getElementById('hint-termijnen');

        if (hintFlexibel) {
            hintFlexibel.textContent = 'Niet beschikbaar voor externe financiering';
        }
        if (hintTermijnen) {
            hintTermijnen.textContent = 'Niet beschikbaar voor externe financiering';
        }
    }

    /**
     * Reset business rules (for Regulier and Keuzeartikel)
     */
    function resetBusinessRules() {
        console.log('🔄 Resetting business rules...');

        // Ensure container is visible
        const standardFlexibleInstallment = document.getElementById('standard-flexible-installment-options');
        if (standardFlexibleInstallment) {
            standardFlexibleInstallment.style.display = 'block';
        }

        // Re-enable termijnen
        const termijnenCheckbox = document.getElementById('betalen-termijnen');
        const termijnenLabel = document.getElementById('termijnen-label');

        if (termijnenCheckbox) {
            termijnenCheckbox.disabled = false;
            if (termijnenLabel) {
                termijnenLabel.classList.remove('field-disabled');
                termijnenLabel.title = '';
            }
        }

        // Re-enable flexibel bedrag
        const flexibelCheckbox = document.getElementById('flexibele-bijdrage');
        const flexibelLabel = document.getElementById('flexibel-label');

        if (flexibelCheckbox) {
            flexibelCheckbox.disabled = false;
            if (flexibelLabel) {
                flexibelLabel.classList.remove('field-disabled');
                flexibelLabel.title = '';
            }
        }

        // Reset hint texts
        const hintFlexibel = document.getElementById('hint-flexibel');
        const hintTermijnen = document.getElementById('hint-termijnen');

        if (hintFlexibel) {
            hintFlexibel.textContent = 'Ouder kan hoogte bedrag aanpassen';
        }
        if (hintTermijnen) {
            hintTermijnen.textContent = 'Ouders kunnen in meerdere delen betalen';
        }
    }

    /**
     * Setup validation listeners
     */
    function setupValidationListeners() {
        // Borg: Retour datum validation
        const retourDatum = document.getElementById('retour-datum');
        if (retourDatum) {
            retourDatum.addEventListener('blur', validateRetourDatum);
            retourDatum.addEventListener('change', validateRetourDatum);
        }

        // Extern: Organisatie naam validation
        const organisatieNaam = document.getElementById('organisatie-naam');
        if (organisatieNaam) {
            organisatieNaam.addEventListener('blur', validateOrganisatieNaam);
        }

        // Extern: Bedrag validation
        const externBedrag = document.getElementById('extern-bedrag');
        if (externBedrag) {
            externBedrag.addEventListener('blur', validateExternBedrag);
        }

        // Extern: Subtype validation
        const externSubtypes = document.querySelectorAll('input[name="extern-subtype"]');
        externSubtypes.forEach(radio => {
            radio.addEventListener('change', validateExternSubtype);
        });

        // Keuzeartikel: Max aantal validation
        const maxAantal = document.getElementById('max-aantal');
        if (maxAantal) {
            maxAantal.addEventListener('blur', validateMaxAantal);
        }

        // Keuzeartikel: Groepering beschrijving show/hide
        const groeperingDropdown = document.getElementById('keuze-artikel-groepering');
        if (groeperingDropdown) {
            groeperingDropdown.addEventListener('change', handleGroeperingChange);
        }
    }

    /**
     * Handle groepering dropdown change (show/hide beschrijving field)
     */
    function handleGroeperingChange() {
        const groeperingDropdown = document.getElementById('keuze-artikel-groepering');
        const beschrijvingContainer = document.getElementById('groepering-beschrijving-container');

        if (!groeperingDropdown || !beschrijvingContainer) return;

        const hasValue = groeperingDropdown.value && groeperingDropdown.value !== '';

        if (hasValue) {
            beschrijvingContainer.classList.remove('hidden');
            console.log('📝 Groepering beschrijving field shown');
        } else {
            beschrijvingContainer.classList.add('hidden');
            // Clear the textarea when hiding
            const textarea = document.getElementById('groepering-beschrijving');
            if (textarea) textarea.value = '';
        }
    }

    /**
     * Validate retour datum (must be future date)
     */
    function validateRetourDatum() {
        const retourDatum = document.getElementById('retour-datum');
        const errorElement = document.getElementById('error-retour-datum');

        if (!retourDatum || currentType !== TYPES.BORG) return true;

        const value = retourDatum.value;
        const formGroup = retourDatum.closest('.form-group');

        if (!value) {
            showFieldError(formGroup, errorElement, 'Retour datum is verplicht voor borgen');
            return false;
        }

        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            showFieldError(formGroup, errorElement, 'Retour datum moet in de toekomst liggen');
            return false;
        }

        hideFieldError(formGroup, errorElement);
        return true;
    }

    /**
     * Validate organisatie naam (required for extern)
     */
    function validateOrganisatieNaam() {
        const organisatieNaam = document.getElementById('organisatie-naam');
        const errorElement = document.getElementById('error-organisatie-naam');

        if (!organisatieNaam || currentType !== TYPES.EXTERN) return true;

        const value = organisatieNaam.value.trim();
        const formGroup = organisatieNaam.closest('.form-group');

        if (!value) {
            showFieldError(formGroup, errorElement, 'Organisatie naam is verplicht');
            return false;
        }

        hideFieldError(formGroup, errorElement);
        return true;
    }

    /**
     * Validate extern bedrag (must be > 0)
     */
    function validateExternBedrag() {
        const externBedrag = document.getElementById('extern-bedrag');
        const errorElement = document.getElementById('error-extern-bedrag');

        if (!externBedrag || currentType !== TYPES.EXTERN) return true;

        const value = parseFloat(externBedrag.value);
        const formGroup = externBedrag.closest('.form-group');

        if (!value || value <= 0) {
            showFieldError(formGroup, errorElement, 'Bedrag moet groter zijn dan €0');
            return false;
        }

        hideFieldError(formGroup, errorElement);
        return true;
    }

    /**
     * Validate extern subtype (must be selected)
     */
    function validateExternSubtype() {
        const subtypeRadios = document.querySelectorAll('input[name="extern-subtype"]');
        const errorElement = document.getElementById('error-extern-subtype');

        if (!subtypeRadios.length || currentType !== TYPES.EXTERN) return true;

        const isChecked = Array.from(subtypeRadios).some(radio => radio.checked);
        const formGroup = subtypeRadios[0].closest('.form-group');

        if (!isChecked) {
            showFieldError(formGroup, errorElement, 'Selecteer type organisatie');
            return false;
        }

        hideFieldError(formGroup, errorElement);
        return true;
    }

    /**
     * Validate max aantal (must be >= 1 if filled)
     */
    function validateMaxAantal() {
        const maxAantal = document.getElementById('max-aantal');

        if (!maxAantal || currentType !== TYPES.KEUZEARTIKEL) return true;

        const value = parseInt(maxAantal.value);
        const formGroup = maxAantal.closest('.form-group');

        // Optional field, but if filled must be >= 1
        if (maxAantal.value && (!value || value < 1)) {
            const errorElement = getOrCreateErrorElement(formGroup);
            showFieldError(formGroup, errorElement, 'Max aantal moet minimaal 1 zijn');
            return false;
        }

        const errorElement = formGroup.querySelector('.error-message');
        if (errorElement) {
            hideFieldError(formGroup, errorElement);
        }
        return true;
    }

    /**
     * Setup business rules enforcement on form submission
     */
    function setupBusinessRulesEnforcement() {
        const form = document.getElementById('bijdrage-form');
        const nextButton = document.getElementById('next-step');

        if (nextButton) {
            nextButton.addEventListener('click', function(e) {
                // Only validate when moving from step 1 to step 2
                const currentStep = document.querySelector('.step-content.active');
                if (currentStep && currentStep.dataset.step === '1') {
                    if (!validateCurrentType()) {
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        console.warn('⚠️ Validation failed for current type');
                    }
                }
            });
        }
    }

    /**
     * Validate all required fields for current type
     * @returns {boolean} True if valid, false otherwise
     */
    function validateCurrentType() {
        let isValid = true;

        switch(currentType) {
            case TYPES.BORG:
                isValid = validateRetourDatum();
                if (!isValid) {
                    // Focus on the error field
                    const retourDatum = document.getElementById('retour-datum');
                    if (retourDatum) retourDatum.focus();
                }
                break;

            case TYPES.EXTERN:
                const subtypeValid = validateExternSubtype();
                const naamValid = validateOrganisatieNaam();
                const bedragValid = validateExternBedrag();

                isValid = subtypeValid && naamValid && bedragValid;

                if (!isValid) {
                    // Focus on first error field
                    if (!subtypeValid) {
                        document.querySelector('input[name="extern-subtype"]')?.focus();
                    } else if (!naamValid) {
                        document.getElementById('organisatie-naam')?.focus();
                    } else if (!bedragValid) {
                        document.getElementById('extern-bedrag')?.focus();
                    }
                }
                break;

            case TYPES.KEUZEARTIKEL:
                isValid = validateMaxAantal();
                break;

            case TYPES.REGULIER:
                isValid = true;
                break;
        }

        return isValid;
    }

    /**
     * Show field error
     */
    function showFieldError(formGroup, errorElement, message) {
        if (formGroup) {
            formGroup.classList.add('has-error');
        }
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
    }

    /**
     * Hide field error
     */
    function hideFieldError(formGroup, errorElement) {
        if (formGroup) {
            formGroup.classList.remove('has-error');
        }
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }

    /**
     * Clear all errors in a container
     */
    function clearFieldErrors(container) {
        const formGroups = container.querySelectorAll('.form-group.has-error');
        formGroups.forEach(group => {
            group.classList.remove('has-error');
        });

        const errorMessages = container.querySelectorAll('.error-message');
        errorMessages.forEach(error => {
            error.style.display = 'none';
        });
    }

    /**
     * Get or create error element for a form group
     */
    function getOrCreateErrorElement(formGroup) {
        let errorElement = formGroup.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'error-message';
            formGroup.appendChild(errorElement);
        }
        return errorElement;
    }

    /**
     * Public API
     */
    window.TypeBijdrageLogic = {
        init: init,
        getCurrentType: () => currentType,
        validateCurrentType: validateCurrentType
    };

    // Auto-initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
