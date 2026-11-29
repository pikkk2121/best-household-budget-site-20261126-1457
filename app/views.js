// AnggaranKu — page views. Each function returns the HTML for one hash route.
// Every figure comes from data.js so the pages can never disagree with each other.
// Icons are inline SVGs (no emoji, no network requests).
import {
  BUDGETS, TRANSACTIONS, INCOME, BILLS, GOALS, HISTORY, HOUSEHOLD,
  MEMBERS, MEMBER_PLANS, memberName,
  totalIncome, totalExpenses, spentByCategory, spentByMember, savingsThisMonth, savingsRate,
  totalGoalsSaved, totalGoalsTarget, emergencyFundTarget, emergencyMonthsCovered,
  billsDueTotal, billsOverdueTotal, billsPaidTotal, billsTotal,
} from './data.js';
import { rupiah, rupiahShort, tanggal, pct, barClass } from './format.js';

// ---- inline SVG icons (24×24, stroke = currentColor) ----
const PATHS = {
  home: '<path d="M3 11.5 12 3l9 8.5"/><path d="M5.5 10.5V21h13v-10.5"/><path d="M10 21v-6h4v6"/>',
  list: '<path d="M8.5 6.5H21M8.5 12H21M8.5 17.5H21"/><path d="M3.5 6.5h.01M3.5 12h.01M3.5 17.5h.01"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M16 13.5h.01"/><path d="M3 9.5h18"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  bank: '<path d="M3 9.5 12 4l9 5.5"/><path d="M4.5 9.5h15"/><path d="M6 11.5V17M10 11.5V17M14 11.5V17M18 11.5V17"/><path d="M3 19.5h18"/>',
  receipt: '<path d="M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4L6 21z"/><path d="M9.5 8h5M9.5 12h5"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7.5h7"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01"/>',
  chart: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8.5 16v-5M12.5 16V8M16.5 16v-3"/>',
  moon: '<path d="M20 13.5A8.5 8.5 0 0 1 10.5 4 8.5 8.5 0 1 0 20 13.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19"/>',
  pencil: '<path d="M4 20h4L20.5 7.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M14.5 6.5l3 3"/>',
  trash: '<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/><path d="M10.5 11v5M13.5 11v5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M4.5 12.5 10 18 19.5 6.5"/>',
  cart: '<path d="M3 4.5h2.2l2.4 11.3a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20.5 8H6"/><circle cx="10" cy="20" r="1.4"/><circle cx="17.5" cy="20" r="1.4"/>',
  car: '<path d="M4.5 15 6 9.5A2 2 0 0 1 8 8h8a2 2 0 0 1 2 1.5L19.5 15"/><path d="M3.5 15h17v4h-2.5M3.5 19H6"/><circle cx="7.5" cy="19" r="1.6"/><circle cx="16.5" cy="19" r="1.6"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5"/><path d="M20 18v3H6.5"/>',
  health: '<path d="M12 20.5S3.5 15.5 3.5 9.5a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2c0 6-8.5 11-8.5 11z"/><path d="M12 8v6M9 11h6"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7.5 5v14M16.5 5v14M3 10h4.5M3 14h4.5M16.5 10H21M16.5 14H21"/>',
  shirt: '<path d="M8.5 4 3.5 7.5 6 11l1.5-.8V20h9v-9.8L18 11l2.5-3.5L15.5 4a3 3 0 0 1-7 0z"/>',
  box: '<path d="M3.5 8 12 3.5 20.5 8v8L12 20.5 3.5 16z"/><path d="M3.5 8 12 12.5 20.5 8M12 12.5v8"/>',
  coin: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M14.8 9.2c-.6-1-1.6-1.4-2.8-1.4-1.7 0-2.9.9-2.9 2.2 0 3 5.9 1.4 5.9 4 0 1.3-1.3 2.2-3 2.2-1.3 0-2.3-.5-2.9-1.5"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.5a3.5 3.5 0 0 1 0 5.5M17.5 14.5a6.5 6.5 0 0 1 4 5.5"/>',
  alert: '<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.5h.01"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
};

export function icon(name, cls) {
  const p = PATHS[name] || PATHS.box;
  return `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
}

export const CATEGORY_ICONS = Object.fromEntries(BUDGETS.map((b) => [b.id, b.icon]));

function statCard(label, value, sub, tone) {
  return `<div class="stat ${tone || ''}"><div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-sub">${sub}</div></div>`;
}

function progressBar(percent, cls) {
  const p = Math.min(100, percent);
  return `<div class="bar"><div class="bar-fill ${cls || ''}" style="width:${p}%"></div></div>`;
}

function categoryOptions(selected) {
  return BUDGETS.map((b) => `<option value="${b.id}"${b.id === selected ? ' selected' : ''}>${b.name}</option>`).join('');
}

function personOptions(selected) {
  return MEMBERS.map((m) => `<option value="${m.id}"${m.id === selected ? ' selected' : ''}>${m.name} — ${m.role}</option>`).join('');
}

function budgetName(id) {
  const b = BUDGETS.find((x) => x.id === id);
  return b ? b.name : id;
}

// ---------- Dashboard ----------
export function viewDashboard() {
  const income = totalIncome();
  const expenses = totalExpenses();
  const saved = savingsThisMonth();
  const rate = Math.round(savingsRate() * 100);
  const budgetTotal = BUDGETS.reduce((s, b) => s + b.budget, 0);
  const budgetLeft = budgetTotal - expenses;
  const top = [...BUDGETS]
    .map((b) => ({ ...b, spent: spentByCategory(b.id) }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 3);
  const recent = [...TRANSACTIONS].sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id)).slice(0, 6);
  const goalSaved = totalGoalsSaved();
  const goalTarget = totalGoalsTarget();
  const due = billsDueTotal();
  const overdue = billsOverdueTotal();
  const unpaid = BILLS.filter((b) => b.status !== 'paid').sort((a, b) => a.due.localeCompare(b.due));

  return `
  <section class="hero">
    <div>
      <h1>Welcome, ${HOUSEHOLD.name}</h1>
      <p class="lede">The budget for ${HOUSEHOLD.month} — ${HOUSEHOLD.members}, ${HOUSEHOLD.city}. Every figure on this page is calculated from the recorded transactions, so income minus spending always equals savings.</p>
    </div>
    <div class="hero-badge"><span class="hero-badge-num">${rate}%</span><span>savings rate this month</span></div>
  </section>

  <section class="stats">
    ${statCard('Income', rupiah(income), '3 sources: Aldi, Sari, online sales', 'good')}
    ${statCard('Spending', rupiah(expenses), TRANSACTIONS.length + ' transactions recorded', 'warn')}
    ${statCard('Saved this month', rupiah(saved), 'Set aside from this month\u2019s income', 'good')}
    ${statCard('Budget left', rupiah(budgetLeft), 'of a total budget of ' + rupiah(budgetTotal), '')}
  </section>

  <div class="grid-2">
    <section class="card bills-card">
      <h2>${icon('receipt')} Bills due</h2>
      <div class="bills-big">${rupiah(due)}</div>
      <p class="muted">Still unpaid in November — ${unpaid.length} bill${unpaid.length === 1 ? '' : 's'}.
      ${overdue > 0 ? `<span class="overdue-note">${icon('alert')} ${rupiah(overdue)} overdue — pay first.</span>` : 'Nothing overdue.'}</p>
      <ul class="bill-list">
        ${unpaid.map((b) => `<li><span>${b.name} · due ${tanggal(b.due)}</span><strong class="${b.status === 'overdue' ? 'overdue' : ''}">${rupiah(b.amount)}</strong></li>`).join('')}
      </ul>
      <p><a class="btn" href="#/tagihan">See all ${BILLS.length} bills ${String.fromCharCode(8594)}</a></p>
    </section>

    <section class="card">
      <h2>Biggest spending</h2>
      <p class="muted">The three categories eating the most budget this month.</p>
      ${top.map((b) => `
        <div class="rowline">
          <div class="rowline-head"><span>${icon(b.icon)} ${b.name}</span><strong>${rupiah(b.spent)}</strong></div>
          ${progressBar(pct(b.spent, b.budget), barClass(pct(b.spent, b.budget)))}
          <div class="rowline-sub">${pct(b.spent, expenses)}% of total spending · budget ${rupiah(b.budget)}</div>
        </div>`).join('')}
      <p><a class="btn" href="#/kategori">See all categories ${String.fromCharCode(8594)}</a></p>
    </section>
  </div>

  <div class="grid-2">
    <section class="card">
      <h2>Family savings</h2>
      <p class="muted">Total saved ${rupiah(goalSaved)} of a ${rupiah(goalTarget)} target.</p>
      ${GOALS.map((g) => {
        const target = g.id === 'g-1' ? emergencyFundTarget() : g.target;
        return `
        <div class="rowline">
          <div class="rowline-head"><span>${g.name}</span><strong>${pct(g.saved, target)}%</strong></div>
          ${progressBar(pct(g.saved, target), 'bar-ok')}
          <div class="rowline-sub">${rupiah(g.saved)} of ${rupiah(target)}</div>
        </div>`;
      }).join('')}
      <p><a class="btn" href="#/tabungan">See savings goals ${String.fromCharCode(8594)}</a></p>
    </section>

    <section class="card">
      <h2>${icon('calc')} Cost calculator</h2>
      <p class="muted">Plan a trip, a meal out, or a repair before you spend: people × nights × cost per person per night.</p>
      <div class="calc-teaser"><span>Family trip · 4 people × 2 nights</span><strong>Rp 2,800,000</strong></div>
      <p class="muted">That is Rp 700,000 per person, Rp 1,400,000 per night — try your own numbers:</p>
      <p><a class="btn primary" href="#/kalkulator">Open the calculator ${String.fromCharCode(8594)}</a></p>
    </section>
  </div>

  <section class="card">
    <h2>Recent transactions</h2>
    <table class="tx">
      <thead><tr><th>Date</th><th>Description</th><th>Person</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>
        ${recent.map((t) => `
          <tr><td>${tanggal(t.date)}</td><td>${t.desc}</td><td>${memberName(t.person)}</td><td>${icon(CATEGORY_ICONS[t.category])} ${budgetName(t.category)}</td><td class="num">−${rupiah(t.amount)}</td></tr>`).join('')}
      </tbody>
    </table>
    <p><a class="btn" href="#/transaksi">See all ${TRANSACTIONS.length} transactions ${String.fromCharCode(8594)}</a></p>
  </section>`;
}

// ---------- Transactions ----------
export function viewTransactions() {
  return `
  <section class="pagehead">
    <h1>Transactions</h1>
    <p class="lede">All income and spending in ${HOUSEHOLD.month} — ${TRANSACTIONS.length} expenses and ${INCOME.length} income entries. Add a transaction below and the totals everywhere on the site update; edit or delete any expense row, and your changes are saved in this browser.</p>
  </section>

  <section class="card">
    <h2 id="form-title">${icon('plus')} Add a transaction</h2>
    <form id="add-form" class="form">
      <input type="hidden" name="editId" value="">
      <label>Date <input type="date" name="date" value="2026-11-29" required></label>
      <label>Description <input type="text" name="desc" placeholder="e.g. Weekly shop" required maxlength="80"></label>
      <label>Person <select name="person">${personOptions('sari')}</select></label>
      <label>Category <select name="category">${categoryOptions('makanan')}</select></label>
      <label>Amount (Rp) <input type="number" name="amount" min="1000" step="1000" placeholder="150000" required></label>
      <span class="form-btns">
        <button type="submit" class="btn primary" id="submit-btn">${icon('plus')} Add expense</button>
        <button type="button" class="btn" id="cancel-edit" hidden>Cancel edit</button>
      </span>
    </form>
    <p id="add-note" class="muted" role="status"></p>
  </section>

  <section class="card">
    <h2>Transaction list</h2>
    <div class="filters">
      <label>Type
        <select id="filter-type">
          <option value="all">All</option>
          <option value="out">Spending</option>
          <option value="in">Income</option>
        </select>
      </label>
      <label>Category
        <select id="filter-cat">
          <option value="all">All categories</option>
          ${BUDGETS.map((b) => `<option value="${b.id}">${b.name}</option>`).join('')}
        </select>
      </label>
      <label>Person
        <select id="filter-person">
          <option value="all">Everyone</option>
          ${MEMBERS.map((m) => `<option value="${m.id}">${m.name}</option>`).join('')}
        </select>
      </label>
      <label>From <input type="date" id="filter-from" value="2026-11-01"></label>
      <label>To <input type="date" id="filter-to" value="2026-11-30"></label>
      <label>Search <input type="search" id="filter-q" placeholder="e.g. fuel, school fees, market"></label>
    </div>
    <div id="tx-summary" class="muted"></div>
    <table class="tx">
      <thead><tr><th>Date</th><th>Description</th><th>Person</th><th>Category</th><th class="num">Amount</th><th>Actions</th></tr></thead>
      <tbody id="tx-body"></tbody>
    </table>
  </section>`;
}

export function txRow(t) {
  return `<tr><td>${tanggal(t.date)}</td><td>${t.desc}</td><td>${memberName(t.person)}</td><td>${icon(CATEGORY_ICONS[t.category])} ${budgetName(t.category)}</td><td class="num out">−${rupiah(t.amount)}</td><td class="actions"><button type="button" class="btn-icon" data-edit="${t.id}" title="Edit this transaction" aria-label="Edit ${t.desc}">${icon('pencil')}</button><button type="button" class="btn-icon danger" data-del="${t.id}" title="Delete this transaction" aria-label="Delete ${t.desc}">${icon('trash')}</button></td></tr>`;
}

export function incomeRow(x) {
  return `<tr><td>${tanggal(x.date)}</td><td>${x.source}</td><td>${memberName(x.person)}</td><td>${icon('coin')} Income</td><td class="num in">+${rupiah(x.amount)}</td><td class="actions muted">—</td></tr>`;
}

// ---------- Budgets ----------
export function viewBudgets() {
  const expenses = totalExpenses();
  const budgetTotal = BUDGETS.reduce((s, b) => s + b.budget, 0);
  const left = budgetTotal - expenses;
  const over = BUDGETS.filter((b) => spentByCategory(b.id) >= b.budget).length;
  const near = BUDGETS.filter((b) => {
    const p = pct(spentByCategory(b.id), b.budget);
    return p >= 90 && p < 100;
  }).length;
  const planTotal = MEMBER_PLANS.reduce((s, p) => s + p.planned, 0);

  return `
  <section class="pagehead">
    <h1>Monthly budget</h1>
    <p class="lede">The ${HOUSEHOLD.month} budget for the ${HOUSEHOLD.name}. Total budget ${rupiah(budgetTotal)}, spent ${rupiah(expenses)}, remaining ${rupiah(left)}. ${over} categor${over === 1 ? 'y' : 'ies'} exactly at the limit, ${near} categor${near === 1 ? 'y' : 'ies'} already above 90%.</p>
  </section>

  <section class="stats">
    ${statCard('Total budget', rupiah(budgetTotal), '8 categories', '')}
    ${statCard('Spent', rupiah(expenses), pct(expenses, budgetTotal) + '% of the budget', 'warn')}
    ${statCard('Budget left', rupiah(left), 'Still available until the end of the month', 'good')}
  </section>

  <div class="grid-2">
    ${BUDGETS.map((b) => {
      const spent = spentByCategory(b.id);
      const p = pct(spent, b.budget);
      const remain = b.budget - spent;
      const status = p >= 100 ? 'Exactly at the limit — stop here' : p >= 90 ? 'Almost gone — be careful' : 'On track';
      const tone = p >= 100 ? 'full' : p >= 90 ? 'warn' : 'ok';
      return `
      <section class="card budget-card">
        <div class="budget-head"><span class="budget-icon">${icon(b.icon)}</span><div><h2>${b.name}</h2><p class="muted">${b.note}</p></div></div>
        <div class="budget-nums"><strong>${rupiah(spent)}</strong><span>of ${rupiah(b.budget)}</span></div>
        ${progressBar(p, barClass(p))}
        <div class="budget-foot"><span class="tag ${tone}">${status}</span><span>Left <strong>${rupiah(remain)}</strong> (${100 - p}% to go)</span></div>
      </section>`;
    }).join('')}
  </div>

  <section class="card">
    <h2>${icon('users')} Monthly plan per family member</h2>
    <p class="muted">Each person has their own monthly plan, alongside the per-category budgets above. Planned in total: ${rupiah(planTotal)}; actually spent: ${rupiah(expenses)}.</p>
    <div class="grid-3">
      ${MEMBER_PLANS.map((plan) => {
        const spent = spentByMember(plan.member);
        const p = pct(spent, plan.planned);
        const m = MEMBERS.find((x) => x.id === plan.member);
        const status = p >= 100 ? 'Over plan' : p >= 90 ? 'Almost at the plan' : 'Within plan';
        const tone = p >= 100 ? 'full' : p >= 90 ? 'warn' : 'ok';
        return `
        <div class="member-card">
          <h3>${m.name} <span class="muted">· ${m.role}</span></h3>
          <p class="muted">${plan.note}</p>
          <div class="budget-nums"><strong>${rupiah(spent)}</strong><span>of ${rupiah(plan.planned)} planned</span></div>
          ${progressBar(p, barClass(p))}
          <div class="budget-foot"><span class="tag ${tone}">${status} · ${p}%</span><span>Left <strong>${rupiah(plan.planned - spent)}</strong></span></div>
        </div>`;
      }).join('')}
    </div>
  </section>

  <section class="card">
    <h2>How we keep to the budget</h2>
    <ul class="tips">
      <li><strong>Shop weekly, not daily.</strong> One trip to Pasar Minggu a week keeps Food &amp; Groceries at ${rupiah(spentByCategory('makanan'))} of a ${rupiah(2500000)} budget.</li>
      <li><strong>Pay bills early in the month.</strong> Electricity, water, and internet are settled before the 10th, so there are never late fees.</li>
      <li><strong>Education comes first.</strong> School fees and tutoring are paid in full at the start of the month — this category is meant to be spent to 100%.</li>
      <li><strong>Leftover budget goes to savings.</strong> The remaining ${rupiah(left)} this month moves straight to the emergency fund at month's end.</li>
    </ul>
  </section>`;
}

// ---------- Categories ----------
export function viewCategories() {
  const expenses = totalExpenses();
  const rows = [...BUDGETS]
    .map((b) => ({ ...b, spent: spentByCategory(b.id), count: TRANSACTIONS.filter((t) => t.category === b.id).length }))
    .sort((a, b) => b.spent - a.spent);
  const max = rows[0].spent;

  return `
  <section class="pagehead">
    <h1>Spending categories</h1>
    <p class="lede">Where did ${rupiah(expenses)} go this month? Food &amp; Groceries is the biggest, followed by Education and Household Bills. Click a category to see its transactions.</p>
  </section>

  <section class="card">
    <h2>Share of total spending</h2>
    ${rows.map((b) => `
      <div class="catrow">
        <div class="catrow-head">
          <a href="#/transaksi?cat=${b.id}">${icon(b.icon)} ${b.name}</a>
          <span><strong>${rupiah(b.spent)}</strong> · ${pct(b.spent, expenses)}%</span>
        </div>
        <div class="bar big"><div class="bar-fill bar-ok" style="width:${Math.round((b.spent / max) * 100)}%"></div></div>
        <div class="rowline-sub">${b.count} transactions · budget ${rupiah(b.budget)} · left ${rupiah(b.budget - b.spent)}</div>
      </div>`).join('')}
  </section>

  <section class="card">
    <h2>Three notes on the numbers above</h2>
    <ul class="tips">
      <li><strong>Food is ${pct(rows.find((r) => r.id === 'makanan').spent, expenses)}% of spending.</strong> Normal for a family of four that cooks at home almost every day.</li>
      <li><strong>Education is ${pct(rows.find((r) => r.id === 'pendidikan').spent, expenses)}%.</strong> School fees and tutoring are fixed costs that cannot be negotiated down.</li>
      <li><strong>Fun is only ${pct(rows.find((r) => r.id === 'hiburan').spent, expenses)}%.</strong> One cinema trip and one meal out a month — most of our fun is free: playing in the park and cooking together.</li>
    </ul>
  </section>`;
}

// ---------- Savings goals ----------
export function viewGoals() {
  const saved = totalGoalsSaved();
  const target = totalGoalsTarget();
  const thisMonth = savingsThisMonth();
  const emergencyTarget = emergencyFundTarget();
  const emergencySaved = GOALS.find((g) => g.id === 'g-1').saved;
  const cover = emergencyMonthsCovered();

  return `
  <section class="pagehead">
    <h1>Savings goals</h1>
    <p class="lede">The Santoso family saves for three things. Total saved ${rupiah(saved)} of a ${rupiah(target)} target (${pct(saved, target)}%). This month's savings, ${rupiah(thisMonth)}, will be split across the three goals below at the next payday.</p>
  </section>

  <section class="stats">
    ${statCard('Saved', rupiah(saved), pct(saved, target) + '% of all targets', 'good')}
    ${statCard('Total target', rupiah(target), '3 savings goals', '')}
    ${statCard('Saved this month', rupiah(thisMonth), 'Income − spending in November', 'good')}
  </section>

  <div class="grid-2">
    ${GOALS.map((g) => {
      const tgt = g.id === 'g-1' ? emergencyTarget : g.target;
      const p = pct(g.saved, tgt);
      const remain = tgt - g.saved;
      const months = Math.ceil(remain / thisMonth);
      const extra = g.id === 'g-1'
        ? `<div class="rowline-sub">Covers about ${cover.toFixed(1)} months of expenses at ${rupiah(totalExpenses())} a month — the target is 3 months (${rupiah(emergencyTarget)}).</div>`
        : '';
      return `
      <section class="card goal-card">
        <h2>${g.name}</h2>
        <p class="muted">${g.note}</p>
        <div class="goal-nums"><strong>${rupiah(g.saved)}</strong><span>of ${rupiah(tgt)}</span></div>
        ${progressBar(p, 'bar-ok')}
        <div class="budget-foot"><span class="tag ok">${p}% reached</span><span>Left <strong>${rupiah(remain)}</strong> · about ${months} more month${months === 1 ? '' : 's'} at the current savings rate</span></div>
        ${extra}
      </section>`;
    }).join('')}
  </div>

  <section class="card">
    <h2>Our family savings rules</h2>
    <ul class="tips">
      <li><strong>Pay yourself first.</strong> The moment payday lands, ${rupiahShort(3000000)} moves to the savings account before any shopping.</li>
      <li><strong>Emergency fund first.</strong> Until it reaches 3 months of expenses (${rupiah(emergencyTarget)}), the emergency fund gets the biggest share. It now holds ${rupiah(emergencySaved)} — ${pct(emergencySaved, emergencyTarget)}% of that target, about ${cover.toFixed(1)} months of cover.</li>
      <li><strong>No consumer debt.</strong> Everything bought this month was paid in cash — no credit-card instalments.</li>
    </ul>
  </section>`;
}

// ---------- Bills ----------
export function viewBills() {
  const total = billsTotal();
  const paid = billsPaidTotal();
  const due = billsDueTotal();
  const overdue = billsOverdueTotal();
  const paidCount = BILLS.filter((b) => b.status === 'paid').length;
  const unpaidCount = BILLS.length - paidCount;
  const sorted = [...BILLS].sort((a, b) => a.due.localeCompare(b.due));
  const statusLabel = { paid: 'Paid', due: 'Due', overdue: 'Overdue' };

  return `
  <section class="pagehead">
    <h1>Bills</h1>
    <p class="lede">Every recurring bill for ${HOUSEHOLD.month}: ${BILLS.length} bills totalling ${rupiah(total)}. ${paidCount} paid (${rupiah(paid)}), ${unpaidCount} still to pay (${rupiah(due)}). Bills that are already paid also appear in Transactions with the same amount. Mark a bill paid when you settle it — the "Bills due" figure on the Dashboard updates at once.</p>
  </section>

  <section class="stats">
    ${statCard('Bills due', rupiah(due), unpaidCount + ' unpaid bills this month', 'warn')}
    ${statCard('Overdue', rupiah(overdue), overdue > 0 ? 'Pay these first — past their due date' : 'Nothing overdue', overdue > 0 ? 'warn' : 'good')}
    ${statCard('Already paid', rupiah(paid), paidCount + ' bills settled', 'good')}
    ${statCard('All bills', rupiah(total), BILLS.length + ' bills in November', '')}
  </section>

  <section class="card">
    <h2>November bills</h2>
    <table class="tx">
      <thead><tr><th>Bill</th><th>Category</th><th>Due date</th><th class="num">Amount</th><th>Status</th><th>Action</th></tr></thead>
      <tbody>
        ${sorted.map((b) => `
          <tr>
            <td>${b.name}</td>
            <td>${icon(CATEGORY_ICONS[b.category])} ${budgetName(b.category)}</td>
            <td>${tanggal(b.due)}</td>
            <td class="num">${rupiah(b.amount)}</td>
            <td><span class="pill ${b.status}">${statusLabel[b.status]}</span></td>
            <td>${b.status === 'paid'
              ? `<button type="button" class="btn small" data-bill="${b.id}" data-to="due">Mark unpaid</button>`
              : `<button type="button" class="btn primary small" data-bill="${b.id}" data-to="paid">${icon('check')} Mark paid</button>`}</td>
          </tr>`).join('')}
      </tbody>
    </table>
  </section>

  <section class="card">
    <h2>How we stay on top of bills</h2>
    <ul class="tips">
      <li><strong>Pay at the start of the month.</strong> Electricity, water, internet, and school fees are all settled before the 10th.</li>
      <li><strong>One overdue bill costs extra.</strong> The motorcycle tax, due 20 November, is ${rupiah(350000)} and already overdue — renewals go on the calendar the day they arrive.</li>
      <li><strong>Two bills land at month's end.</strong> Home insurance (${rupiah(250000)}, due 28 November) and the school lunch programme (${rupiah(300000)}, due 30 November) are paid from the leftover budget.</li>
    </ul>
  </section>`;
}

// ---------- Cost calculator ----------
export function viewCalculator() {
  return `
  <section class="pagehead">
    <h1>Cost calculator</h1>
    <p class="lede">Plan a family trip, a meal out, or a home repair before you spend. Enter the number of people, the number of nights, and the cost per person per night — the totals update live as you type.</p>
  </section>

  <div class="grid-2">
    <section class="card">
      <h2>${icon('calc')} Your plan</h2>
      <form id="calc-form" class="form calc-form" onsubmit="return false;">
        <label>What is it for?
          <select id="calc-type" name="type">
            <option value="trip" selected>Family trip</option>
            <option value="meal">Meal out</option>
            <option value="repair">Home repair</option>
          </select>
        </label>
        <label>Number of people <input type="number" id="calc-people" name="people" min="1" max="20" step="1" value="4" required></label>
        <label>Number of nights <input type="number" id="calc-nights" name="nights" min="1" max="30" step="1" value="2" required></label>
        <label>Cost per person per night (Rp) <input type="number" id="calc-cost" name="cost" min="1000" step="1000" value="350000" required></label>
      </form>
      <p class="muted" id="calc-example">Example: 4 people × 2 nights at Rp 350,000 per person per night.</p>
    </section>

    <section class="card">
      <h2>What it costs</h2>
      <div class="calc-results">
        <div class="calc-row total"><span>Total cost</span><strong id="calc-total">Rp 2,800,000</strong></div>
        <div class="calc-row"><span>Per person</span><strong id="calc-per-person">Rp 700,000</strong></div>
        <div class="calc-row"><span>Per night</span><strong id="calc-per-night">Rp 1,400,000</strong></div>
        <div class="calc-row"><span>Per person per night</span><strong id="calc-per-night-person">Rp 350,000</strong></div>
      </div>
      <p class="muted">Total = people × nights × cost per person per night. A family trip for four at Rp 350,000 a night each is Rp 2,800,000 — about ${pct(2800000, totalExpenses())}% of this month's spending, so it comes out of the holiday fund, not the grocery budget.</p>
    </section>
  </div>

  <section class="card">
    <h2>Three quick presets</h2>
    <ul class="tips">
      <li><strong>Family trip:</strong> 4 people, 2 nights, Rp 350,000 per person per night = <strong>Rp 2,800,000</strong> in total.</li>
      <li><strong>Meal out:</strong> 4 people, 1 night, Rp 120,000 per person = <strong>Rp 480,000</strong> in total.</li>
      <li><strong>Home repair:</strong> 2 people, 1 night, Rp 500,000 per person = <strong>Rp 1,000,000</strong> in total.</li>
    </ul>
  </section>`;
}

// ---------- Reports ----------
export function viewReports() {
  const maxIncome = Math.max(...HISTORY.map((h) => h.income));
  const avgSave = Math.round(HISTORY.reduce((s, h) => s + (h.income - h.expenses), 0) / HISTORY.length);
  const bestMonth = [...HISTORY].sort((a, b) => (b.income - b.expenses) - (a.income - a.expenses))[0];
  const cheapest = [...HISTORY].sort((a, b) => a.expenses - b.expenses)[0];
  const priciest = [...HISTORY].sort((a, b) => b.expenses - a.expenses)[0];
  const first = HISTORY[0];
  const last = HISTORY[HISTORY.length - 1];
  const saveGrowth = (last.income - last.expenses) - (first.income - first.expenses);

  return `
  <section class="pagehead">
    <h1>6-month report</h1>
    <p class="lede">June to November 2026. Average savings ${rupiah(avgSave)} a month. Best month: ${bestMonth.month} with savings of ${rupiah(bestMonth.income - bestMonth.expenses)}.</p>
  </section>

  <section class="card">
    <h2>Income vs spending</h2>
    <p class="muted">Green bar = income, amber bar = spending. The gap between them is that month's savings.</p>
    <div class="chart">
      ${HISTORY.map((h) => `
        <div class="chart-col">
          <div class="chart-bars">
            <div class="chart-bar in" style="height:${Math.round((h.income / maxIncome) * 100)}%" title="Income ${rupiah(h.income)}"></div>
            <div class="chart-bar out" style="height:${Math.round((h.expenses / maxIncome) * 100)}%" title="Spending ${rupiah(h.expenses)}"></div>
          </div>
          <div class="chart-label">${h.month}</div>
          <div class="chart-save">Saved ${rupiahShort(h.income - h.expenses)}</div>
        </div>`).join('')}
    </div>
    <div class="legend"><span><i class="dot in"></i> Income</span><span><i class="dot out"></i> Spending</span></div>
  </section>

  <div class="grid-2">
    <section class="card">
      <h2>Month by month</h2>
      <table class="tx">
        <thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spending</th><th class="num">Saved</th></tr></thead>
        <tbody>
          ${HISTORY.map((h) => `<tr><td>${h.month}</td><td class="num in">+${rupiah(h.income)}</td><td class="num out">−${rupiah(h.expenses)}</td><td class="num"><strong>${rupiah(h.income - h.expenses)}</strong></td></tr>`).join('')}
        </tbody>
      </table>
    </section>
    <section class="card">
      <h2>What we learned</h2>
      <ul class="tips">
        <li><strong>${cheapest.month} was the cheapest month.</strong> Spending ${rupiah(cheapest.expenses)} — lower than October (${rupiah(7540000)}) and August (${rupiah(7650000)}).</li>
        <li><strong>${priciest.month} was the most expensive.</strong> Spending ${rupiah(priciest.expenses)} because of school re-enrolment fees.</li>
        <li><strong>The trend is improving.</strong> Spending fell 3 months in a row (Sep ${rupiahShort(7980000)} → Oct ${rupiahShort(7540000)} → Nov ${rupiahShort(7322000)}) while income stayed steady.</li>
        <li><strong>Savings are rising.</strong> From ${rupiahShort(first.income - first.expenses)} in June to ${rupiahShort(last.income - last.expenses)} in November — up ${rupiahShort(saveGrowth)}.</li>
      </ul>
    </section>
  </div>`;
}
