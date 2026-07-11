// ---------- State ----------
const STORAGE_KEY = "expenseTransactions";
const THEME_KEY = "expenseTheme";

let transactions = loadTransactions();
let currentSort = "none";
let chartInstance = null;

// ---------- DOM references ----------
const form = document.getElementById("transactionForm");
const itemNameInput = document.getElementById("itemName");
const amountInput = document.getElementById("amount");
const categorySelect = document.getElementById("category");
const customCategoryInput = document.getElementById("customCategory");
const limitInput = document.getElementById("limit");

const itemNameError = document.getElementById("itemNameError");
const amountError = document.getElementById("amountError");
const categoryError = document.getElementById("categoryError");

const totalBalanceEl = document.getElementById("totalBalance");
const transactionListEl = document.getElementById("transactionList");
const emptyStateEl = document.getElementById("emptyState");
const chartEmptyEl = document.getElementById("chartEmpty");
const sortSelect = document.getElementById("sortSelect");
const themeToggle = document.getElementById("themeToggle");
const monthlySummaryEl = document.getElementById("monthlySummary");
const summaryEmptyEl = document.getElementById("summaryEmpty");

// ---------- Storage helpers ----------
function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Failed to load transactions", e);
    return [];
  }
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

// ---------- Theme ----------
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "light";
  document.documentElement.setAttribute("data-theme", saved);
  themeToggle.textContent = saved === "dark" ? "☀️" : "🌙";
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
  themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
  renderChart(); // repaint chart colors for the new theme
});

// ---------- Category select behavior ----------
categorySelect.addEventListener("change", () => {
  if (categorySelect.value === "__custom__") {
    customCategoryInput.classList.remove("hidden");
    customCategoryInput.focus();
  } else {
    customCategoryInput.classList.add("hidden");
    customCategoryInput.value = "";
  }
});

// ---------- Form validation & submit ----------
form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();

  const name = itemNameInput.value.trim();
  const amount = parseFloat(amountInput.value);
  let category = categorySelect.value;
  if (category === "__custom__") {
    category = customCategoryInput.value.trim();
  }
  const limit = limitInput.value ? parseFloat(limitInput.value) : null;

  let valid = true;

  if (!name) {
    itemNameError.textContent = "Item name is required.";
    valid = false;
  }
  if (isNaN(amount) || amount <= 0) {
    amountError.textContent = "Enter a valid amount greater than 0.";
    valid = false;
  }
  if (!category) {
    categoryError.textContent = "Please choose or enter a category.";
    valid = false;
  }

  if (!valid) return;

  const transaction = {
    id: Date.now().toString(),
    name,
    amount,
    category,
    limit: limit && limit > 0 ? limit : null,
    date: new Date().toISOString(),
  };

  transactions.push(transaction);
  saveTransactions();
  form.reset();
  customCategoryInput.classList.add("hidden");
  renderAll();
});

function clearErrors() {
  itemNameError.textContent = "";
  amountError.textContent = "";
  categoryError.textContent = "";
}

// ---------- Sorting ----------
sortSelect.addEventListener("change", () => {
  currentSort = sortSelect.value;
  renderTransactionList();
});

function getSortedTransactions() {
  const list = [...transactions];
  if (currentSort === "amount-desc") {
    list.sort((a, b) => b.amount - a.amount);
  } else if (currentSort === "amount-asc") {
    list.sort((a, b) => a.amount - b.amount);
  } else if (currentSort === "category") {
    list.sort((a, b) => a.category.localeCompare(b.category));
  } else {
    list.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  return list;
}

// ---------- Delete ----------
function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  saveTransactions();
  renderAll();
}

// ---------- Render: Balance ----------
function renderBalance() {
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);
  totalBalanceEl.textContent = `$${total.toFixed(2)}`;
}

// ---------- Render: Transaction List ----------
function renderTransactionList() {
  transactionListEl.innerHTML = "";

  if (transactions.length === 0) {
    transactionListEl.appendChild(emptyStateEl);
    emptyStateEl.classList.remove("hidden");
    return;
  }
  emptyStateEl.classList.add("hidden");

  const sorted = getSortedTransactions();

  sorted.forEach((t) => {
    const li = document.createElement("li");
    li.className = "transaction-item";
    if (t.limit !== null && t.amount > t.limit) {
      li.classList.add("over-limit");
    }

    const info = document.createElement("div");
    info.className = "t-info";

    const name = document.createElement("span");
    name.className = "t-name";
    name.textContent = t.name;

    const amount = document.createElement("span");
    amount.className = "t-amount";
    amount.textContent = `$${t.amount.toFixed(2)}`;

    const category = document.createElement("span");
    category.className = "t-category";
    category.textContent = t.category;

    info.appendChild(name);
    info.appendChild(amount);
    info.appendChild(category);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.type = "button";
    deleteBtn.addEventListener("click", () => deleteTransaction(t.id));

    li.appendChild(info);
    li.appendChild(deleteBtn);
    transactionListEl.appendChild(li);
  });
}

// ---------- Render: Chart ----------
function getCategoryTotals() {
  const totals = {};
  transactions.forEach((t) => {
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  });
  return totals;
}

const PALETTE = ["#3b82f6", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#14b8a6", "#f472b6", "#84cc16"];

function renderChart() {
  const totals = getCategoryTotals();
  const labels = Object.keys(totals);
  const data = Object.values(totals);
  const canvas = document.getElementById("spendingChart");

  if (labels.length === 0) {
    chartEmptyEl.classList.remove("hidden");
    canvas.classList.add("hidden");
    if (chartInstance) {
      chartInstance.destroy();
      chartInstance = null;
    }
    return;
  }

  chartEmptyEl.classList.add("hidden");
  canvas.classList.remove("hidden");

  const isDark = document.documentElement.getAttribute("data-theme") === "dark";

  if (chartInstance) {
    chartInstance.destroy();
  }

  chartInstance = new Chart(canvas, {
    type: "pie",
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: labels.map((_, i) => PALETTE[i % PALETTE.length]),
          borderColor: isDark ? "#1a1f27" : "#ffffff",
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "bottom",
          labels: { color: isDark ? "#edf0f5" : "#1e2430" },
        },
      },
    },
  });
}

// ---------- Render: Monthly Summary ----------
function renderMonthlySummary() {
  const now = new Date();
  const monthTransactions = transactions.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  monthlySummaryEl.innerHTML = "";

  if (monthTransactions.length === 0) {
    monthlySummaryEl.appendChild(summaryEmptyEl);
    summaryEmptyEl.classList.remove("hidden");
    return;
  }
  summaryEmptyEl.classList.add("hidden");

  const total = monthTransactions.reduce((sum, t) => sum + t.amount, 0);
  const count = monthTransactions.length;
  const avg = total / count;

  const items = [
    { label: "This Month Total", value: `$${total.toFixed(2)}` },
    { label: "Transactions", value: count },
    { label: "Average / Item", value: `$${avg.toFixed(2)}` },
  ];

  items.forEach((item) => {
    const div = document.createElement("div");
    div.className = "summary-item";
    const label = document.createElement("p");
    label.className = "s-label";
    label.textContent = item.label;
    const value = document.createElement("p");
    value.className = "s-value";
    value.textContent = item.value;
    div.appendChild(label);
    div.appendChild(value);
    monthlySummaryEl.appendChild(div);
  });
}

// ---------- Render all ----------
function renderAll() {
  renderBalance();
  renderTransactionList();
  renderChart();
  renderMonthlySummary();
}

// ---------- Init ----------
initTheme();
renderAll();
