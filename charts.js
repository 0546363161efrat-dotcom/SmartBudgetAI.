export const ChartService = {
    charts: {
        category: null,
        trend: null
    },

    init() {
        // Pie Chart - Categories
        const ctxCategory = document.getElementById('category-chart').getContext('2d');
        this.charts.category = new Chart(ctxCategory, {
            type: 'doughnut',
            data: {
                labels: [],
                datasets: [{
                    data: [],
                    backgroundColor: [
                        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                    }
                }
            }
        });

        // Line Chart - Monthly Trend
        const ctxTrend = document.getElementById('trend-chart').getContext('2d');
        this.charts.trend = new Chart(ctxTrend, {
            type: 'line',
            data: {
                labels: [], // Days of month
                datasets: [{
                    label: 'הוצאות יומיות',
                    data: [],
                    borderColor: '#007BFF',
                    tension: 0.1,
                    fill: false
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    },

    update(expenses) {
        this.updateCategoryChart(expenses);
        this.updateTrendChart(expenses);
    },

    updateCategoryChart(expenses) {
        const categories = {};
        expenses.forEach(e => {
            categories[e.category] = (categories[e.category] || 0) + e.amount;
        });

        this.charts.category.data.labels = Object.keys(categories);
        this.charts.category.data.datasets[0].data = Object.values(categories);
        this.charts.category.update();
    },

    updateTrendChart(expenses) {
        // Simple daily aggregation for current month
        const days = {};
        const currentMonth = new Date().getMonth();

        expenses.forEach(e => {
            const date = new Date(e.date);
            if (date.getMonth() === currentMonth) {
                const day = date.getDate();
                days[day] = (days[day] || 0) + e.amount;
            }
        });

        // Sort days
        const sortedDays = Object.keys(days).sort((a, b) => a - b);
        const data = sortedDays.map(day => days[day]);

        this.charts.trend.data.labels = sortedDays;
        this.charts.trend.data.datasets[0].data = data;
        this.charts.trend.update();
    }
};
