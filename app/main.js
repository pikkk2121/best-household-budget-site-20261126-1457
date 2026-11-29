// AnggaranKu — router and interactions. Hash routes, one page per route.
// All live data lives in data.js `state` and is saved to localStorage on
// every change, so an added, edited, or deleted transaction, a bill marked
// paid, and the dark-mode choice all survive a page reload.
import { BUDGETS, state, saveState, totalExpenses } from './data.js';
import { rupiah, tanggal } from './format.js';
import {
  viewDashboard, viewTransactions, viewBudgets, viewCategories, viewGoals,
  viewReports, viewBills, viewCalculator, txRow, incomeRow, icon,
} from './views.js';

const routes = {
  '/': viewDashboard,
  '/transaksi': viewTransactions,
  '/anggaran': viewBudgets,
  '/kategori': viewCategories,
  '/tabungan': viewGoals,
  '/tagihan': viewBills,
  '/kalkulator': viewCalculator,
  '/laporan': viewReports,
};

const NAV = [
  ['#/', 'Dashboard', 'home'],
  ['#/transaksi', 'Transactions', 'list'],
  ['#/anggaran', 'Budget', 'wallet'],
  ['#/kategori', 'Categories', 'grid'],
  ['#/tabungan', 'Savings', 'bank'],
  ['#/tagihan', 'Bills', 'receipt'],
  ['#/kalkulator', 'Calculator', 'calc'],
  ['#/laporan', 'Reports', 'chart'],
];

const app = document.getElementById('view');
const nav = document.getElementById('nav');
const themeBtn = document.getElementById('theme-toggle');

// Remember the transaction filters across re-renders (add/edit/delete).
const txFilters = { type: 'all', cat: 'all', person: 'all', from: '2026-11-01', to: '2026-11-30', q: '' };
// Confirmation note for the last add/edit; restored after each re-render
// (render replaces the whole view, so the note must be re-applied).
let txNote = '';

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  if (themeBtn) {
    themeBtn.innerHTML = state.theme === 'dark'
      ? `${icon('sun')}<span>Light mode</span>`
      : `${icon('moon')}<span>Dark mode</span>`;
    themeBtn.setAttribute('aria-label', state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });
}
applyTheme();

function renderNav(route) {
  nav.innerHTML = NAV.map(([href, label, ic]) => {
    const active = ('#' + route) === href || (route === '/' && href === '#/');
    return `<a href="${href}"${active ? ' class="active" aria-current="page"' : ''}>${icon(ic)}<span>${label}</span></a>`;
  }).join('');
}

function currentRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1).split('?')[0] || '/';
  return routes[path] ? path : '/';
}

function render(keepScroll) {
  const route = currentRoute();
  renderNav(route);
  app.innerHTML = routes[route]();
  if (route === '/transaksi') wireTransactions();
  if (route === '/tagihan') wireBills();
  if (route === '/kalkulator') wireCalculator();
  if (!keepScroll) window.scrollTo(0, 0);
}

// ---------- Transactions page: filters + add / edit / delete ----------
function allRows() {
  const outs = state.transactions.map((t) => ({ ...t, kind: 'out' }));
  const ins = state.income.map((x) => ({ ...x, kind: 'in', desc: x.source, category: 'income' }));
  return [...outs, ...ins].sort((a, b) => (b.date + (b.id || '')).localeCompare(a.date + (a.id || '')));
}

function applyFilters() {
  const rows = allRows().filter((r) => {
    if (txFilters.type !== 'all' && r.kind !== txFilters.type) return false;
    if (txFilters.cat !== 'all' && r.category !== txFilters.cat) return false;
    if (txFilters.person !== 'all' && r.person !== txFilters.person) return false;
    if (txFilters.from && r.date < txFilters.from) return false;
    if (txFilters.to && r.date > txFilters.to) return false;
    if (txFilters.q && !(r.desc || '').toLowerCase().includes(txFilters.q)) return false;
    return true;
  });
  const body = document.getElementById('tx-body');
  if (!body) return;
  body.innerHTML = rows.length
    ? rows.map((r) => (r.kind === 'out' ? txRow(r) : incomeRow(r))).join('')
    : '<tr><td colspan="6">No transactions match these filters.</td></tr>';
  const outSum = rows.filter((r) => r.kind === 'out').reduce((s, r) => s + r.amount, 0);
  const inSum = rows.filter((r) => r.kind === 'in').reduce((s, r) => s + r.amount, 0);
  document.getElementById('tx-summary').textContent =
    `Showing ${rows.length} transactions — spending ${rupiah(outSum)}, income ${rupiah(inSum)}.`;
}

function readFilterControls() {
  txFilters.type = document.getElementById('filter-type').value;
  txFilters.cat = document.getElementById('filter-cat').value;
  txFilters.person = document.getElementById('filter-person').value;
  txFilters.from = document.getElementById('filter-from').value;
  txFilters.to = document.getElementById('filter-to').value;
  txFilters.q = document.getElementById('filter-q').value.trim().toLowerCase();
}

function wireTransactions() {
  // Preselect a category from ?cat= (linked from the Categories page).
  const params = new URLSearchParams((window.location.hash.split('?')[1] || ''));
  const cat = params.get('cat');
  if (cat && BUDGETS.some((b) => b.id === cat)) txFilters.cat = cat;

  const set = (id, value) => { const el = document.getElementById(id); if (el) el.value = value; };
  set('filter-type', txFilters.type);
  set('filter-cat', txFilters.cat);
  set('filter-person', txFilters.person);
  set('filter-from', txFilters.from);
  set('filter-to', txFilters.to);
  set('filter-q', txFilters.q);

  for (const id of ['filter-type', 'filter-cat', 'filter-person', 'filter-from', 'filter-to', 'filter-q']) {
    document.getElementById(id).addEventListener('input', () => { readFilterControls(); applyFilters(); });
  }
  applyFilters();
  const noteEl = document.getElementById('add-note');
  if (noteEl && txNote) noteEl.textContent = txNote;

  // Edit / delete buttons (event delegation on the table body).
  document.getElementById('tx-body').addEventListener('click', (ev) => {
    const editBtn = ev.target.closest('[data-edit]');
    const delBtn = ev.target.closest('[data-del]');
    if (editBtn) startEdit(editBtn.getAttribute('data-edit'));
    if (delBtn) deleteTx(delBtn.getAttribute('data-del'));
  });

  document.getElementById('add-form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const form = ev.target;
    const date = form.date.value;
    const desc = form.desc.value.trim();
    const person = form.person.value;
    const category = form.category.value;
    const amount = Number(form.amount.value);
    const editId = form.editId.value;
    if (!date || !desc || !category || !person || !(amount > 0)) return;
    const b = BUDGETS.find((x) => x.id === category);
    if (editId) {
      const t = state.transactions.find((x) => x.id === editId);
      if (!t) return;
      Object.assign(t, { date, desc, person, category, amount });
      txNote = `Saved: ${desc} — ${rupiah(amount)} (${b.name}, ${tanggal(date)}). Total spending is now ${rupiah(totalExpenses())}.`;
    } else {
      state.transactions.push({ id: 't-x' + Date.now(), date, desc, person, category, amount });
      state.transactions.sort((a, b2) => (a.date + a.id).localeCompare(b.date + b.id));
      txNote = `Added: ${desc} — ${rupiah(amount)} (${b.name}, ${tanggal(date)}). Total spending is now ${rupiah(totalExpenses())}.`;
    }
    saveState();
    form.reset();
    form.date.value = '2026-11-29';
    form.editId.value = '';
    document.getElementById('form-title').innerHTML = `${icon('plus')} Add a transaction`;
    document.getElementById('submit-btn').innerHTML = `${icon('plus')} Add expense`;
    document.getElementById('cancel-edit').hidden = true;
    render(true);
  });

  document.getElementById('cancel-edit').addEventListener('click', () => render(true));
}

function startEdit(id) {
  const t = state.transactions.find((x) => x.id === id);
  if (!t) return;
  const form = document.getElementById('add-form');
  form.date.value = t.date;
  form.desc.value = t.desc;
  form.person.value = t.person;
  form.category.value = t.category;
  form.amount.value = t.amount;
  form.editId.value = t.id;
  document.getElementById('form-title').innerHTML = `${icon('pencil')} Edit transaction`;
  document.getElementById('submit-btn').innerHTML = `${icon('check')} Save changes`;
  document.getElementById('cancel-edit').hidden = false;
  document.getElementById('add-note').textContent = `Editing "${t.desc}" — change anything and press Save changes.`;
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function deleteTx(id) {
  const t = state.transactions.find((x) => x.id === id);
  if (!t) return;
  if (!window.confirm(`Delete "${t.desc}" (${rupiah(t.amount)})? This cannot be undone.`)) return;
  const idx = state.transactions.findIndex((x) => x.id === id);
  if (idx === -1) return;
  state.transactions.splice(idx, 1); // splice, never reassign: views.js holds this array
  saveState();
  render(true);
}

// ---------- Bills page: mark paid / unpaid ----------
function wireBills() {
  app.querySelectorAll('[data-bill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bill = state.bills.find((b) => b.id === btn.getAttribute('data-bill'));
      if (!bill) return;
      bill.status = btn.getAttribute('data-to') === 'paid' ? 'paid' : 'due';
      saveState();
      render(true);
    });
  });
}

// ---------- Calculator page: live totals ----------
const CALC_PRESETS = { trip: 350000, meal: 120000, repair: 500000 };

function wireCalculator() {
  const peopleEl = document.getElementById('calc-people');
  const nightsEl = document.getElementById('calc-nights');
  const costEl = document.getElementById('calc-cost');
  const typeEl = document.getElementById('calc-type');

  function compute() {
    const people = Math.max(1, Number(peopleEl.value) || 0);
    const nights = Math.max(1, Number(nightsEl.value) || 0);
    const cost = Math.max(0, Number(costEl.value) || 0);
    const total = people * nights * cost;
    document.getElementById('calc-total').textContent = rupiah(total);
    document.getElementById('calc-per-person').textContent = rupiah(people ? total / people : 0);
    document.getElementById('calc-per-night').textContent = rupiah(nights ? total / nights : 0);
    document.getElementById('calc-per-night-person').textContent = rupiah(cost);
    document.getElementById('calc-example').textContent =
      `Example: ${people} ${people === 1 ? 'person' : 'people'} × ${nights} ${nights === 1 ? 'night' : 'nights'} at ${rupiah(cost)} per person per night.`;
  }

  typeEl.addEventListener('change', () => {
    costEl.value = CALC_PRESETS[typeEl.value] ?? 350000;
    compute();
  });
  for (const el of [peopleEl, nightsEl, costEl]) el.addEventListener('input', compute);
  compute();
}

window.addEventListener('hashchange', () => render(false));
render(false);
