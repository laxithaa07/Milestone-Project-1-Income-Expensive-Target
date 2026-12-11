# SpendWise – Income & Expense Tracker

## Project overview
SpendWise is a responsive browser-based money tracker made with HTML, CSS and vanilla JavaScript. It lets a user record income and expenses, calculate the current balance and review transaction history.

## Main features
- Add income and expense transactions with name, amount and date.
- Automatically calculate income, expenses and net balance.
- Filter the transaction history by type.
- Delete an individual transaction.
- Store records in browser localStorage.
- Export the transaction list as a CSV file.
- Responsive layout for desktop and mobile screens.

## Folder structure
```text
01-income-expense-tracker/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Run using VS Code
1. Extract the ZIP file.
2. Open the `01-income-expense-tracker` folder in VS Code.
3. Open `index.html` in a browser. For easier development, install the Live Server extension.
4. Right-click `index.html` and select **Open with Live Server**.

No backend or package installation is needed. Data is stored in the same browser using localStorage.

## Test cases
1. Add an income of 1000; income and balance should increase.
2. Add an expense of 250; expense should increase and balance should become 750.
3. Select Income in the filter; only income records should appear.
4. Delete a transaction; totals should update.
5. Refresh the browser; saved transactions should remain.
