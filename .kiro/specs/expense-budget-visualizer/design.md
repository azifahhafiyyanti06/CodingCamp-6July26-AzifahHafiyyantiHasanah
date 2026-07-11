# Design Document

## Overview
A single-page vanilla JS app. No build step, no framework. Three files only:
`index.html`, `css/style.css`, `js/script.js`, matching the folder rules
(one CSS file, one JS file).

## Architecture
```
Browser
 ├── index.html        (structure: form, list, chart, summary)
 ├── css/style.css      (styling, light/dark theme via CSS variables)
 └── js/script.js        (state, rendering, Local Storage, Chart.js)
        │
        └── Local Storage
              ├── "expenseTransactions" -> JSON array of transactions
              └── "expenseTheme"        -> "light" | "dark"
```

## Data Model
```js
Transaction {
  id: string,        // Date.now().toString()
  name: string,
  amount: number,
  category: string,
  limit: number | null,
  date: ISOString
}
```

## Components
- **Form component**: validates inputs, appends a new Transaction, saves to
  Local Storage, triggers re-render.
- **Transaction List component**: reads state, renders a `<li>` per
  transaction, wires up Delete buttons, supports client-side sort.
- **Balance component**: sums all transaction amounts, updates on every
  render pass.
- **Chart component**: aggregates totals per category, renders/updates a
  Chart.js pie chart, re-themes on dark/light toggle.
- **Monthly Summary component**: filters transactions to the current
  month, shows total / count / average.

## Render Flow
1. User action (add / delete / sort / theme toggle) mutates state.
2. State is saved to Local Storage.
3. `renderAll()` re-renders balance, list, chart, and summary from the
   current in-memory state — single source of truth, no partial updates.

## Error Handling
- Form validation blocks submission and shows inline error text per field;
  no transaction is created until all fields are valid.
- Local Storage reads are wrapped in try/catch; a corrupted or missing
  value falls back to an empty transaction list.
