import { UIService } from './ui.js';
import { StorageService } from './storage.js';
import { AIService } from './api.js';
import { ChartService } from './charts.js';

const App = {
    init() {
        console.log('Initializing SmartBudget AI...');

        // Load initial data
        const expenses = StorageService.getExpenses();

        // Init UI
        UIService.renderExpenses(expenses);

        // Init Charts
        ChartService.init();
        ChartService.update(expenses);

        // Bind Events
        this.bindEvents();

        // Check for API Key
        if (!StorageService.hasApiKey()) {
            UIService.showModal();
        }
    },

    bindEvents() {
        // Analyze Expense
        UIService.elements.analyzeBtn.addEventListener('click', async () => {
            const text = UIService.getInputValue();
            if (!text) return;

            const apiKey = StorageService.getApiKey();
            if (!apiKey) {
                alert('נא להגדיר מפתח API בהגדרות');
                UIService.showModal();
                return;
            }

            try {
                UIService.toggleLoading(true);

                const result = await AIService.analyzeExpense(text, apiKey);

                const newExpense = {
                    id: crypto.randomUUID(),
                    date: new Date().toISOString(),
                    text: text,
                    category: result.category,
                    amount: result.amount,
                    insight: result.insight
                };

                StorageService.saveExpense(newExpense);

                const expenses = StorageService.getExpenses();
                UIService.renderExpenses(expenses);
                ChartService.update(expenses);
                UIService.clearInput();

            } catch (error) {
                alert('שגיאה בניתוח ההוצאה: ' + error.message);
            } finally {
                UIService.toggleLoading(false);
            }
        });

        // Settings Modal
        UIService.elements.settingsBtn.addEventListener('click', () => {
            const currentKey = StorageService.getApiKey();
            if (currentKey) {
                UIService.elements.apiKeyInput.value = currentKey;
            }
            UIService.showModal();
        });

        UIService.elements.closeModalBtn.addEventListener('click', () => {
            UIService.hideModal();
        });

        // Save Settings
        UIService.elements.saveSettingsBtn.addEventListener('click', () => {
            const key = UIService.elements.apiKeyInput.value.trim();
            if (key) {
                StorageService.saveApiKey(key);
                UIService.hideModal();
                alert('המפתח נשמר בהצלחה!');
            } else {
                alert('נא להזין מפתח תקין');
            }
        });

        // Click outside modal to close
        window.addEventListener('click', (e) => {
            if (e.target === UIService.elements.settingsModal) {
                UIService.hideModal();
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
