// AnggaranKu — router and interactions. Hash routes, one page per route.
// The add-transaction form and the filters work on the live data: adding a row
// updates the totals everywhere because every view derives from data.js.
import { BUDGETS, TRANSACTIONS, INCOME, totalExpenses } from './data.js';
import { rupiah, tanggal } from './format.js';
import {
  viewDashboard, viewTransactions, viewBudgets, viewCategories, viewGoals, viewReports,
  txRow, incomeRow,
} from './views.js';

const routes = {
  '/': viewDashboard,
  '/transaksi': viewTransactions,
  '/anggaran': viewBudgets,
  '/kategori': viewCategories,
  '/tabungan': viewGoals,
  '/laporan': viewReports,
};

const NAV = [
  ['#/', 'Dasbor'],
  ['#/transaksi', 'Transaksi'],
  ['#/anggaran', 'Anggaran'],
  ['#/kategori', 'Kategori'],
  ['#/tabungan', 'Tabungan'],
  ['#/laporan', 'Laporan'],
];

const app = document.getElementById('view');
const nav = document.getElementById('nav');

function renderNav(route) {
  nav.innerHTML = NAV.map(([href, label]) => {
    const active = ('#' + route) === href || (route === '/' && href === '#/');
    return `<a href="${href}"${active ? ' class="active" aria-current="page"' : ''}>${label}</a>`;
  }).join('');
}

function currentRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1).split('?')[0] || '/';
  return routes[path] ? path : '/';
}

function render() {
  const route = currentRoute();
  renderNav(route);
  app.innerHTML = routes[route]();
  if (route === '/transaksi') wireTransactions();
  window.scrollTo(0, 0);
}

// ---------- Transactions page: filters + add form ----------
function allRows() {
  const outs = TRANSACTIONS.map((t) => ({ ...t, kind: 'out' }));
  const ins = INCOME.map((x) => ({ ...x, kind: 'in', desc: x.source, category: 'income' }));
  return [...outs, ...ins].sort((a, b) => (b.date + (b.id || '')).localeCompare(a.date + (a.id || '')));
}

function applyFilters() {
  const type = document.getElementById('filter-type').value;
  const cat = document.getElementById('filter-cat').value;
  const q = document.getElementById('filter-q').value.trim().toLowerCase();
  const rows = allRows().filter((r) => {
    if (type !== 'all' && r.kind !== type) return false;
    if (cat !== 'all' && r.category !== cat) return false;
    if (q && !(r.desc || '').toLowerCase().includes(q)) return false;
    return true;
  });
  const body = document.getElementById('tx-body');
  body.innerHTML = rows.length
    ? rows.map((r) => (r.kind === 'out' ? txRow(r) : incomeRow(r))).join('')
    : '<tr><td colspan="4">Tidak ada transaksi yang cocok dengan filter ini.</td></tr>';
  const outSum = rows.filter((r) => r.kind === 'out').reduce((s, r) => s + r.amount, 0);
  const inSum = rows.filter((r) => r.kind === 'in').reduce((s, r) => s + r.amount, 0);
  document.getElementById('tx-summary').textContent =
    `Menampilkan ${rows.length} transaksi — pengeluaran ${rupiah(outSum)}, pemasukan ${rupiah(inSum)}.`;
}

function wireTransactions() {
  // Preselect a category from ?cat= (linked from the Categories page).
  const params = new URLSearchParams((window.location.hash.split('?')[1] || ''));
  const cat = params.get('cat');
  if (cat && BUDGETS.some((b) => b.id === cat)) {
    document.getElementById('filter-cat').value = cat;
  }
  for (const id of ['filter-type', 'filter-cat', 'filter-q']) {
    document.getElementById(id).addEventListener('input', applyFilters);
  }
  applyFilters();

  document.getElementById('add-form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const form = ev.target;
    const date = form.date.value;
    const desc = form.desc.value.trim();
    const category = form.category.value;
    const amount = Number(form.amount.value);
    if (!date || !desc || !category || !(amount > 0)) return;
    TRANSACTIONS.push({ id: 't-x' + Date.now(), date, desc, category, amount });
    TRANSACTIONS.sort((a, b) => (a.date + a.id).localeCompare(b.date + b.id));
    const b = BUDGETS.find((x) => x.id === category);
    document.getElementById('add-note').textContent =
      `Ditambahkan: ${desc} — ${rupiah(amount)} (${b.name}, ${tanggal(date)}). Total pengeluaran sekarang ${rupiah(totalExpenses())}.`;
    form.reset();
    form.date.value = '2026-11-29';
    applyFilters();
  });
}

window.addEventListener('hashchange', render);
render();
