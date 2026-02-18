export const StorageService = {
    KEYS: {
        EXPENSES: 'smartbudget_expenses',
        API_KEY: 'smartbudget_api_key'
    },

    getExpenses() {
        const expenses = localStorage.getItem(this.KEYS.EXPENSES);
        return expenses ? JSON.parse(expenses) : [];
    },

    saveExpense(expense) {
        const expenses = this.getExpenses();
        expenses.unshift(expense); // Add to top
        localStorage.setItem(this.KEYS.EXPENSES, JSON.stringify(expenses));
    },

    deleteExpense(id) {
        let expenses = this.getExpenses();
        expenses = expenses.filter(e => e.id !== id);
        localStorage.setItem(this.KEYS.EXPENSES, JSON.stringify(expenses));
    },

    getApiKey() {
        return localStorage.getItem(this.KEYS.API_KEY);
    },

    saveApiKey(key) {
        localStorage.setItem(this.KEYS.API_KEY, key);
    },

    hasApiKey() {
        return !!this.getApiKey();
    }
};
