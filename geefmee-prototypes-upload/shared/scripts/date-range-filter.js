/**
 * Date Range Filter - Shared Component
 * GeefMee Design System - Reusable date range selector
 *
 * Usage:
 * ```javascript
 * const dateFilter = new DateRangeFilter({
 *   triggerSelector: '#date-range-trigger',
 *   modalSelector: '#date-range-modal',
 *   onApply: (startDate, endDate) => {
 *     console.log('Date range selected:', startDate, endDate);
 *     // Apply filtering logic here
 *   },
 *   defaultLabel: 'Activatiedatum'
 * });
 * ```
 */

class DateRangeFilter {
    constructor(options = {}) {
        // Configuration
        this.triggerSelector = options.triggerSelector || '#date-range-trigger';
        this.modalSelector = options.modalSelector || '#date-range-modal';
        this.onApply = options.onApply || (() => {});
        this.defaultLabel = options.defaultLabel || 'Datum';

        // State
        this.startDate = '';
        this.endDate = '';
        this.tempStartDate = '';
        this.tempEndDate = '';

        // Elements
        this.trigger = null;
        this.modal = null;
        this.triggerText = null;
        this.modalStartInput = null;
        this.modalEndInput = null;

        this.init();
    }

    init() {
        this.cacheElements();
        this.attachEventListeners();
    }

    cacheElements() {
        this.trigger = document.querySelector(this.triggerSelector);
        this.modal = document.querySelector(this.modalSelector);
        this.triggerText = this.trigger?.querySelector('span') || document.getElementById('date-range-text');
        this.modalStartInput = document.getElementById('modal-start-date');
        this.modalEndInput = document.getElementById('modal-end-date');

        if (!this.trigger || !this.modal) {
            console.error('DateRangeFilter: Required elements not found');
        }
    }

    attachEventListeners() {
        // Open modal
        this.trigger?.addEventListener('click', () => this.openModal());

        // Close modal
        document.getElementById('cancel-date-range')?.addEventListener('click', () => this.closeModal());
        this.modal?.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });

        // Clear buttons
        document.getElementById('clear-start-date')?.addEventListener('click', () => this.clearStartDate());
        document.getElementById('clear-end-date')?.addEventListener('click', () => this.clearEndDate());
        document.getElementById('clear-date-range')?.addEventListener('click', () => this.clearAllDates());

        // Manual input changes
        this.modalStartInput?.addEventListener('change', (e) => {
            this.tempStartDate = e.target.value;
            this.clearActiveQuickSelect();
        });

        this.modalEndInput?.addEventListener('change', (e) => {
            this.tempEndDate = e.target.value;
            this.clearActiveQuickSelect();
        });

        // Quick select buttons
        document.querySelectorAll('.quick-select-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleQuickSelect(e));
        });

        // Apply button
        document.getElementById('apply-date-range')?.addEventListener('click', () => this.applyDateRange());
    }

    openModal() {
        // Set temp values to current filter values
        this.tempStartDate = this.startDate;
        this.tempEndDate = this.endDate;

        // Update modal inputs
        if (this.modalStartInput) this.modalStartInput.value = this.tempStartDate;
        if (this.modalEndInput) this.modalEndInput.value = this.tempEndDate;

        // Show modal
        this.modal?.classList.add('show');
    }

    closeModal() {
        this.modal?.classList.remove('show');
        this.clearActiveQuickSelect();
    }

    clearStartDate() {
        this.tempStartDate = '';
        if (this.modalStartInput) this.modalStartInput.value = '';
        this.clearActiveQuickSelect();
    }

    clearEndDate() {
        this.tempEndDate = '';
        if (this.modalEndInput) this.modalEndInput.value = '';
        this.clearActiveQuickSelect();
    }

    clearAllDates() {
        this.tempStartDate = '';
        this.tempEndDate = '';
        if (this.modalStartInput) this.modalStartInput.value = '';
        if (this.modalEndInput) this.modalEndInput.value = '';
        this.clearActiveQuickSelect();
    }

    clearActiveQuickSelect() {
        document.querySelectorAll('.quick-select-btn').forEach(btn => btn.classList.remove('active'));
    }

    handleQuickSelect(event) {
        const range = event.target.dataset.range;
        const dates = this.getQuickSelectDates(range);

        this.tempStartDate = dates.start;
        this.tempEndDate = dates.end;

        if (this.modalStartInput) this.modalStartInput.value = this.tempStartDate;
        if (this.modalEndInput) this.modalEndInput.value = this.tempEndDate;

        // Highlight active button
        this.clearActiveQuickSelect();
        event.target.classList.add('active');
    }

    getQuickSelectDates(range) {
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

    applyDateRange() {
        // Apply temp values to actual filters
        this.startDate = this.tempStartDate;
        this.endDate = this.tempEndDate;

        // Update trigger button text
        this.updateTriggerText();

        // Close modal
        this.closeModal();

        // Call callback with selected dates
        this.onApply(this.startDate, this.endDate);
    }

    updateTriggerText() {
        if (!this.triggerText) return;

        if (!this.startDate && !this.endDate) {
            this.triggerText.textContent = this.defaultLabel;
        } else if (this.startDate && this.endDate) {
            this.triggerText.textContent = `${this.formatDateShort(this.startDate)} - ${this.formatDateShort(this.endDate)}`;
        } else if (this.startDate) {
            this.triggerText.textContent = `Vanaf ${this.formatDateShort(this.startDate)}`;
        } else {
            this.triggerText.textContent = `Tot ${this.formatDateShort(this.endDate)}`;
        }
    }

    formatDateShort(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        return `${day}-${month}`;
    }

    // Public API methods

    /**
     * Get current selected date range
     * @returns {{start: string, end: string}}
     */
    getDateRange() {
        return {
            start: this.startDate,
            end: this.endDate
        };
    }

    /**
     * Set date range programmatically
     * @param {string} startDate - ISO date string (YYYY-MM-DD)
     * @param {string} endDate - ISO date string (YYYY-MM-DD)
     */
    setDateRange(startDate, endDate) {
        this.startDate = startDate;
        this.endDate = endDate;
        this.updateTriggerText();
    }

    /**
     * Clear selected date range
     */
    clearDateRange() {
        this.startDate = '';
        this.endDate = '';
        this.updateTriggerText();
    }
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DateRangeFilter;
}
