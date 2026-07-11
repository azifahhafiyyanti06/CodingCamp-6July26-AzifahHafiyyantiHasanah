# Requirements Document

## Introduction
The Expense & Budget Visualizer is a mobile-friendly web app that helps users
track daily spending. It shows total balance, a scrollable transaction
history, and a pie chart of spending by category. All data is stored
client-side using the browser's Local Storage API — no backend server.

## Requirements

### Requirement 1: Add Transaction
**User Story:** As a user, I want to add a transaction with a name, amount,
and category, so that I can keep track of my spending.

#### Acceptance Criteria
1. WHEN the user submits the form with all fields filled THE SYSTEM SHALL add
   a new transaction to the list.
2. WHEN the user submits the form with one or more empty required fields THE
   SYSTEM SHALL display a validation error next to the relevant field and
   SHALL NOT add the transaction.
3. WHEN the user selects "Add custom category" THE SYSTEM SHALL show a text
   input for entering a custom category name.

### Requirement 2: View Transaction List
**User Story:** As a user, I want to see all my transactions in a list, so
that I can review my spending history.

#### Acceptance Criteria
1. WHEN one or more transactions exist THE SYSTEM SHALL display each
   transaction's name, amount, and category in a scrollable list.
2. WHEN no transactions exist THE SYSTEM SHALL display an empty-state message.
3. WHEN the user clicks "Delete" on a transaction THE SYSTEM SHALL remove it
   from the list and update storage immediately.

### Requirement 3: Total Balance
**User Story:** As a user, I want to see my total balance at a glance, so
that I understand my overall spending.

#### Acceptance Criteria
1. WHEN a transaction is added or deleted THE SYSTEM SHALL recalculate and
   display the updated total balance automatically.

### Requirement 4: Spending Visualization
**User Story:** As a user, I want to see a pie chart of spending by category,
so that I can understand where my money goes.

#### Acceptance Criteria
1. WHEN transactions exist THE SYSTEM SHALL render a pie chart grouping total
   spending by category.
2. WHEN a transaction is added or deleted THE SYSTEM SHALL update the chart
   automatically.
3. WHEN no transactions exist THE SYSTEM SHALL show an empty-state message
   instead of an empty chart.

### Requirement 5: Data Persistence
**User Story:** As a user, I want my data saved automatically, so that I
don't lose my transactions when I close the browser.

#### Acceptance Criteria
1. WHEN a transaction is added or deleted THE SYSTEM SHALL persist the
   updated transaction list to Local Storage.
2. WHEN the app loads THE SYSTEM SHALL read any existing transactions from
   Local Storage and render them.

### Requirement 6: Custom Categories (Optional Challenge)
**User Story:** As a user, I want to add my own spending categories, so that
I'm not limited to Food, Transport, and Fun.

#### Acceptance Criteria
1. WHEN the user chooses the custom category option and enters a name THE
   SYSTEM SHALL use that name as the transaction's category.

### Requirement 7: Sort Transactions (Optional Challenge)
**User Story:** As a user, I want to sort my transactions, so that I can
find the largest expenses or group them by category.

#### Acceptance Criteria
1. WHEN the user selects a sort option THE SYSTEM SHALL reorder the visible
   transaction list accordingly (by amount ascending/descending, or by
   category alphabetically).

### Requirement 8: Dark/Light Mode (Optional Challenge)
**User Story:** As a user, I want to toggle between light and dark themes,
so that I can use the app comfortably in any lighting condition.

#### Acceptance Criteria
1. WHEN the user clicks the theme toggle THE SYSTEM SHALL switch the color
   theme and persist the choice for future visits.
