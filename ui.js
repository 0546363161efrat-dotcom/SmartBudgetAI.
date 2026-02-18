export const UIService = {
    elements: {
        expenseInput: document.getElementById('expense-input'),
        analyzeBtn: document.getElementById('analyze-btn'),
        transactionsList: document.getElementById('transactions-list'),
        currentBalance: document.getElementById('current-balance'),
        monthlySpending: document.getElementById('monthly-spending'),
        settingsModal: document.getElementById('settings-modal'),
        settingsBtn: document.getElementById('settings-btn'),
        closeModalBtn: document.querySelector('.close-modal'),
        apiKeyInput: document.getElementById('api-key-input'),
        saveSettingsBtn: document.getElementById('save-settings-btn')
    },

    renderExpenses(expenses) {
        this.elements.transactionsList.innerHTML = '';

        if (expenses.length === 0) {
            this.elements.transactionsList.innerHTML = `
                <div class="empty-state">
                    <p>עדיין אין הוצאות. התחילו להקליד למעלה!</p>
                </div>`;
            return;
        }

        expenses.forEach(expense => {
            const el = document.createElement('div');
            el.className = 'transaction-item';
            el.innerHTML = `
                <div class="transaction-info">
                    <span class="transaction-category">${expense.category}</span>
                    <span class="transaction-text">${expense.text}</span>
                    <span class="transaction-date">${new Date(expense.date).toLocaleDateString()}</span>
                </div>
                <div class="transaction-amount">₪${expense.amount.toFixed(2)}</div>
            `;
            this.elements.transactionsList.appendChild(el);
        });

        this.updateSummary(expenses);
    },

    updateSummary(expenses) {
        const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
        this.elements.monthlySpending.textContent = `₪${total.toFixed(2)}`;
        // For now, balance is just -total as we don't have income input yet
    },

    getInputValue() {
        return this.elements.expenseInput.value.trim();
    },

    clearInput() {
        this.elements.expenseInput.value = '';
    },

    showModal() {
        this.elements.settingsModal.classList.remove('hidden');
    },

    hideModal() {
        this.elements.settingsModal.classList.add('hidden');
    },

    toggleLoading(isLoading) {
        if (isLoading) {
            this.elements.analyzeBtn.disabled = true;
            this.elements.analyzeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> מעבד...';
        } else {
            this.elements.analyzeBtn.disabled = false;
            this.elements.analyzeBtn.innerHTML = '<i class="fa-solid fa-magic-wand-sparkles"></i> נתח והוסף';
        }
    }
};
