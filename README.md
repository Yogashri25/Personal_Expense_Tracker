# Pocketbook – Personal Expense Tracker
A frontend-only expense tracker built with HTML5, CSS3 and Vanilla JavaScript. Data is stored in the browser's LocalStorage; there is no backend or database.

## Problem statement and objectives
People lose track of small daily spending. Pocketbook lets users record expenses, find them again, and see monthly and category totals, with no sign-up or server.

## Features
Dashboard (total, this month, count, highest, recent, category summary, 6-month overview) · add/edit/delete with validation and delete confirmation · 8 categories · search by title, filter by category/date/month, 4 sort orders · reports (monthly total, category breakdown, month comparison) · empty states and toasts · demo data that can be cleared · responsive layout (sidebar on desktop, bottom bar on mobile).

## Technologies
HTML5, CSS3 (grid/flexbox, CSS variables), Vanilla JavaScript, LocalStorage.

## Folder structure
`index.html` (welcome), `dashboard.html`, `add-expense.html`, `transactions.html`, `reports.html` · `css/style.css` · `js/storage.js` (data layer), `app.js` (shared helpers + sidebar), `dashboard.js`, `expenses.js` (form + list), `reports.js` · `assets/images/`

## Run locally (VS Code + Live Server)
1. Open the `Personal_Expense_Tracker` folder in VS Code and install the **Live Server** extension.
2. Right-click `index.html` → **Open with Live Server**. (Double-clicking `index.html` also works.)

## How LocalStorage works
All expenses are one JSON array under the key `pocketbook.expenses.v1`. `storage.js` reads and writes it; every page calls `Store.all()` and recalculates totals from that array, so nothing is hard-coded. First visit seeds 10 demo records (marked **Demo**); "Clear demo data" removes them, and editing a demo record turns it into your own. Clearing browser site data erases everything.

## Architecture
Storage layer (`storage.js`) → shared helpers (`app.js`) → page scripts. Pages never touch LocalStorage directly.

## Manual testing
1. Open the dashboard: totals and charts match the demo list. 2. Add an expense with an empty title, 0, −5 and abc as the amount: each is rejected. 3. Add a valid one, then confirm it appears first on Transactions. 4. Edit it and delete it (cancel first, then confirm). 5. Try search, category, date, month filters and all four sorts. 6. Open Reports and switch months. 7. Refresh: data persists. 8. Clear demo data and delete everything: empty states appear with no errors. 9. Narrow the window below 800px: the bottom navigation appears.

## Screenshots
*(Add screenshots: Dashboard, Add expense, Transactions, Reports.)*

## Future enhancements
CSV export/import, budgets and alerts, charts library, dark mode, recurring expenses.
