const form = document.querySelector('#entryForm');
const list = document.querySelector('#recordList');
const filter = document.querySelector('#typeFilter');
const emptyState = document.querySelector('#noRecords');
const dateInput = document.querySelector('#when');
const storageKey = 'spendwise_transactions_v1';

let transactions = [];
try { transactions = JSON.parse(localStorage.getItem(storageKey)) || []; }
catch { transactions = []; }

const today = new Date();
dateInput.value = today.toISOString().slice(0, 10);
document.querySelector('#todayText').textContent = today.toLocaleDateString('en-IN', {
  day: 'numeric', month: 'short', year: 'numeric'
});

const formatMoney = amount => '₹' + amount.toLocaleString('en-IN', {
  minimumFractionDigits: 2, maximumFractionDigits: 2
});

function persist() {
  localStorage.setItem(storageKey, JSON.stringify(transactions));
  drawScreen();
}

function drawScreen() {
  const totalIncome = transactions.reduce((sum, item) =>
    sum + (item.kind === 'income' ? item.value : 0), 0);
  const totalExpense = transactions.reduce((sum, item) =>
    sum + (item.kind === 'expense' ? item.value : 0), 0);

  document.querySelector('#incomeTotal').textContent = formatMoney(totalIncome);
  document.querySelector('#expenseTotal').textContent = formatMoney(totalExpense);
  document.querySelector('#netTotal').textContent = formatMoney(totalIncome - totalExpense);

  const visible = transactions
    .filter(item => filter.value === 'all' || item.kind === filter.value)
    .sort((a, b) => b.createdAt - a.createdAt);

  list.replaceChildren();
  emptyState.hidden = visible.length !== 0;
  document.querySelector('#recordCount').textContent =
    `${visible.length} transaction${visible.length === 1 ? '' : 's'}`;

  visible.forEach(item => {
    const row = document.createElement('article');
    row.className = 'record';

    const icon = document.createElement('span');
    icon.className = 'record-icon';
    icon.textContent = item.kind === 'income' ? '↙' : '↗';

    const info = document.createElement('div');
    info.className = 'record-info';
    const title = document.createElement('b');
    title.textContent = item.title;
    const date = document.createElement('small');
    date.textContent = new Date(item.date + 'T00:00:00').toLocaleDateString('en-IN');
    info.append(title, date);

    const value = document.createElement('span');
    value.className = `record-value ${item.kind}`;
    value.textContent = `${item.kind === 'income' ? '+' : '−'}${formatMoney(item.value)}`;

    const remove = document.createElement('button');
    remove.className = 'delete-btn';
    remove.type = 'button';
    remove.textContent = 'Delete';
    remove.setAttribute('aria-label', `Delete ${item.title}`);
    remove.addEventListener('click', () => {
      transactions = transactions.filter(record => record.id !== item.id);
      persist();
    });

    row.append(icon, info, value, remove);
    list.append(row);
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const title = document.querySelector('#title').value.trim();
  const value = Number(document.querySelector('#value').value);
  const kind = document.querySelector('#kind').value;
  const date = dateInput.value;

  if (!title || !Number.isFinite(value) || value <= 0 || !date) {
    alert('Please enter a name, a positive amount and a date.');
    return;
  }

  transactions.push({
    id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    title, value, kind, date, createdAt: Date.now()
  });
  form.reset();
  dateInput.value = today.toISOString().slice(0, 10);
  persist();
});

filter.addEventListener('change', drawScreen);

document.querySelector('#csvButton').addEventListener('click', () => {
  if (!transactions.length) {
    alert('There are no transactions to export.');
    return;
  }
  const columns = ['Name', 'Amount', 'Type', 'Date'];
  const lines = [columns, ...transactions.map(item =>
    [item.title, item.value, item.kind, item.date])];
  const csvText = lines.map(line => line.map(value =>
    `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n');
  const file = new Blob([csvText], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  const fileUrl = URL.createObjectURL(file);
  link.href = fileUrl;
  link.download = 'spendwise-transactions.csv';
  link.click();
  URL.revokeObjectURL(fileUrl);
});

drawScreen();
