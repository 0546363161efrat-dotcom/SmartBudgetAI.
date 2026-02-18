# SmartBudget AI 🧠💰

SmartBudget AI is a modern, client-side web application designed to help you track your expenses using the power of Artificial Intelligence.

## 🚀 Features

- **AI Categorization**: Simply type your expense in natural language (e.g., "קניתי פיצה ב-50 שקל"), and GPT-4o will identify the category, amount, and give you a smart insight.
- **Interactive Dashboard**: View your spending breakdown with beautiful Pie and Line charts.
- **Local Privacy**: All your data (expenses and API key) is stored locally in your browser's `localStorage`. No data is sent to our servers.
- **Modern Design**: A clean, responsive "FinTech Minimalist" UI that looks great on desktop and mobile.

## 🛠️ Tech Stack

- **HTML5, CSS3, JavaScript (ES6+)**
- **Chart.js**: For data visualization.
- **OpenAI API**: For natural language processing.
- **FontAwesome & Google Fonts**: For iconography and typography.
- **No Node.js / Build Step Required**: pure browser-native code.

## 📦 Installation & Setup

1.  **Download/Clone** the project folder.
2.  **Open** the `index.html` file directly in your web browser (Chrome, Edge, Firefox, Safari).
3.  **Configure API Key**:
    - Click the **Settings (⚙️)** icon in the top right corner.
    - Enter your **OpenAI API Key** (starts with `sk-...`).
    - Click **Save**.

    > **Note**: You need an active OpenAI API Key with access to the `gpt-4o` model.

4.  **Start Tracking**:
    - Type an expense in the main input box.
    - Click **"נתח והוסף"** (Analyze & Add).

## 📂 Project Structure

```text
SmartBudgetAI/
├── index.html          # Main entry point
├── css/
│   └── style.css       # All styles and variables
├── js/
│   ├── app.js          # Main application controller
│   ├── api.js          # OpenAI API interaction
│   ├── ui.js           # DOM manipulation
│   ├── storage.js      # LocalStorage wrapper
│   └── charts.js       # Chart.js configuration
└── README.md           # This file
```

## ⚠️ Requirements

- A modern web browser.
- An internet connection (for the AI analysis).
- An OpenAI API Key.

Enjoy managing your budget smarter! 🚀
