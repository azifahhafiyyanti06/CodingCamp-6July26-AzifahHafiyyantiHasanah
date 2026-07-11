# Implementation Plan

- [x] 1. Set up project structure
  - Create `index.html`, `css/style.css`, `js/script.js`
  - _Requirements: 5_

- [x] 2. Build the Add Transaction form
  - Item Name, Amount, Category (Food/Transport/Fun + custom) fields
  - Inline validation for empty/invalid fields
  - _Requirements: 1, 6_

- [x] 3. Implement Local Storage persistence
  - Load transactions on app start
  - Save transactions on every add/delete
  - _Requirements: 5_

- [x] 4. Build the Transaction List
  - Render scrollable list with name, amount, category
  - Delete button per transaction
  - Empty-state message when list is empty
  - _Requirements: 2_

- [x] 5. Build the Total Balance display
  - Auto-recalculate on every state change
  - _Requirements: 3_

- [x] 6. Build the Spending by Category pie chart
  - Integrate Chart.js
  - Aggregate totals per category
  - Update chart on every state change
  - Empty-state message when no data
  - _Requirements: 4_

- [x] 7. Add sort control for transactions
  - Sort by amount (asc/desc) and category (A-Z)
  - _Requirements: 7_

- [x] 8. Add dark/light mode toggle
  - CSS variable-based theming
  - Persist choice in Local Storage
  - Re-theme chart on toggle
  - _Requirements: 8_

- [x] 9. Add spending-limit highlight
  - Optional per-transaction limit field
  - Highlight list item when amount exceeds limit

- [x] 10. Add monthly summary view
  - Filter transactions to current month
  - Show total, count, and average

- [ ] 11. Manual QA pass
  - Test on mobile viewport widths
  - Verify Local Storage persists across page reloads
  - Verify GitHub Pages deployment renders correctly
