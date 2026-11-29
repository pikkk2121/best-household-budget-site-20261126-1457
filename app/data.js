// AnggaranKu — Santoso family data, November 2026.
// Every figure is consistent: each category total = the sum of that
// category's transactions, total spending = the sum of all spending
// transactions, this month's savings = income − spending.
// The emergency-fund target is always 3 months of current spending
// (see emergencyFundTarget below), so the "months of cover" figures
// on the Savings page can never contradict the target.
//
// Persistence: the live state (transactions, income, bills, goals,
// theme) lives in localStorage under STORE_KEY and is seeded from the
// defaults below on first run only. In Node (no localStorage) the
// defaults are used as-is, so figures can be recomputed headlessly.

const STORE_KEY = 'anggaranku-v1';

export const HOUSEHOLD = {
  name: 'Santoso Family',
  members: 'Aldi, Sari, and 2 children',
  city: 'South Jakarta',
  month: 'November 2026',
  monthLabel: 'Nov 2026',
};

export const MEMBERS = [
  { id: 'aldi', name: 'Aldi', role: 'Father' },
  { id: 'sari', name: 'Sari', role: 'Mother' },
  { id: 'kids', name: 'Kids', role: 'Two children' },
];

export function memberName(id) {
  const m = MEMBERS.find((x) => x.id === id);
  return m ? m.name : id;
}

// Monthly plan per family member (planned spend vs actual spend,
// where actual spend is the sum of that member's transactions).
export const MEMBER_PLANS = [
  { member: 'aldi', planned: 2100000, note: 'Fuel, utilities, and transport' },
  { member: 'sari', planned: 2900000, note: 'Groceries, household, and pharmacy' },
  { member: 'kids', planned: 2600000, note: 'School, lessons, clothes, and fun' },
];

const DEFAULT_INCOME = [
  { id: 'in-1', date: '2026-11-01', source: "Aldi's salary — private-sector employee", amount: 7500000, person: 'aldi' },
  { id: 'in-2', date: '2026-11-03', source: "Sari's salary — teacher & private tutor", amount: 3200000, person: 'sari' },
  { id: 'in-3', date: '2026-11-15', source: 'Side business — online sales', amount: 800000, person: 'sari' },
];

// Monthly budget per category (rupiah).
export const BUDGETS = [
  { id: 'makanan', name: 'Food & Groceries', budget: 2500000, icon: 'cart', note: 'Market, supermarket, and kitchen supplies' },
  { id: 'tagihan', name: 'Household Bills', budget: 1200000, icon: 'home', note: 'Electricity, water, internet, and neighbourhood dues' },
  { id: 'transport', name: 'Transport', budget: 900000, icon: 'car', note: 'Fuel, tolls, parking, ride-hailing, and public transport' },
  { id: 'pendidikan', name: 'Education', budget: 1500000, icon: 'book', note: 'School fees, tutoring, books, and stationery' },
  { id: 'kesehatan', name: 'Health', budget: 600000, icon: 'health', note: 'BPJS health cover, medicine, vitamins, and doctor visits' },
  { id: 'hiburan', name: 'Fun & Recreation', budget: 500000, icon: 'film', note: 'Cinema, streaming, and eating out' },
  { id: 'pakaian', name: 'Clothing', budget: 300000, icon: 'shirt', note: 'Clothes and school uniforms' },
  { id: 'lainnya', name: 'Other', budget: 400000, icon: 'box', note: 'Phone credit, gifts, and unexpected needs' },
];

// November 2026 spending. Category sums match the Budgets page exactly:
// food 2,345,000 · bills 1,125,000 · transport 862,000 · education 1,500,000
// health 485,000 · fun 420,000 · clothing 275,000 · other 310,000.
// Total spending: Rp 7,322,000. Per-member sums: Aldi 1,987,000,
// Sari 2,830,000, Kids 2,505,000 (= 7,322,000).
const DEFAULT_TRANSACTIONS = [
  { id: 't-01', date: '2026-11-01', desc: 'Pertalite fuel', category: 'transport', amount: 150000, person: 'aldi' },
  { id: 't-02', date: '2026-11-02', desc: 'Weekly shop — Pasar Minggu market', category: 'makanan', amount: 385000, person: 'sari' },
  { id: 't-03', date: '2026-11-03', desc: 'Electricity (PLN)', category: 'tagihan', amount: 425000, person: 'aldi' },
  { id: 't-04', date: '2026-11-04', desc: 'Water (PDAM)', category: 'tagihan', amount: 180000, person: 'aldi' },
  { id: 't-05', date: '2026-11-05', desc: 'Superindo — monthly shop', category: 'makanan', amount: 620000, person: 'sari' },
  { id: 't-06', date: '2026-11-06', desc: "Children's school fees", category: 'pendidikan', amount: 900000, person: 'kids' },
  { id: 't-07', date: '2026-11-06', desc: 'Internet (IndiHome)', category: 'tagihan', amount: 320000, person: 'aldi' },
  { id: 't-08', date: '2026-11-07', desc: "Children's maths tutoring", category: 'pendidikan', amount: 400000, person: 'kids' },
  { id: 't-09', date: '2026-11-08', desc: 'Pertalite fuel', category: 'transport', amount: 150000, person: 'aldi' },
  { id: 't-10', date: '2026-11-08', desc: 'Family cinema trip', category: 'hiburan', amount: 180000, person: 'kids' },
  { id: 't-11', date: '2026-11-09', desc: 'Weekly shop — Pasar Minggu market', category: 'makanan', amount: 410000, person: 'sari' },
  { id: 't-12', date: '2026-11-09', desc: 'Phone credit & data', category: 'lainnya', amount: 120000, person: 'sari' },
  { id: 't-13', date: '2026-11-10', desc: 'Neighbourhood & cleaning dues', category: 'tagihan', amount: 200000, person: 'aldi' },
  { id: 't-14', date: '2026-11-10', desc: 'BPJS health cover', category: 'kesehatan', amount: 210000, person: 'kids' },
  { id: 't-15', date: '2026-11-11', desc: 'Tolls & parking', category: 'transport', amount: 95000, person: 'aldi' },
  { id: 't-16', date: '2026-11-13', desc: 'Indomaret — milk, eggs, bread', category: 'makanan', amount: 185000, person: 'sari' },
  { id: 't-17', date: '2026-11-14', desc: 'Books & stationery', category: 'pendidikan', amount: 200000, person: 'kids' },
  { id: 't-18', date: '2026-11-15', desc: 'Pertalite fuel', category: 'transport', amount: 150000, person: 'aldi' },
  { id: 't-19', date: '2026-11-15', desc: 'School uniforms', category: 'pakaian', amount: 275000, person: 'kids' },
  { id: 't-20', date: '2026-11-16', desc: 'Weekly shop — Pasar Minggu market', category: 'makanan', amount: 395000, person: 'sari' },
  { id: 't-21', date: '2026-11-16', desc: 'Streaming subscription', category: 'hiburan', amount: 99000, person: 'kids' },
  { id: 't-22', date: '2026-11-18', desc: 'Ride-hailing', category: 'transport', amount: 87000, person: 'aldi' },
  { id: 't-23', date: '2026-11-19', desc: 'Medicine & vitamins', category: 'kesehatan', amount: 175000, person: 'sari' },
  { id: 't-24', date: '2026-11-21', desc: 'Birthday gift', category: 'lainnya', amount: 190000, person: 'sari' },
  { id: 't-25', date: '2026-11-22', desc: 'Pertalite fuel', category: 'transport', amount: 150000, person: 'aldi' },
  { id: 't-26', date: '2026-11-22', desc: 'Eating out', category: 'hiburan', amount: 141000, person: 'kids' },
  { id: 't-27', date: '2026-11-23', desc: 'Superindo — meat & chicken', category: 'makanan', amount: 350000, person: 'sari' },
  { id: 't-28', date: '2026-11-25', desc: 'Bus & minibus fares', category: 'transport', amount: 80000, person: 'aldi' },
  { id: 't-29', date: '2026-11-26', desc: "Children's dentist visit", category: 'kesehatan', amount: 100000, person: 'kids' },
];

// Household bills for November 2026. Paid bills match their transaction
// exactly (same amount and date); unpaid bills are the ones still due.
// Unpaid due this month: home insurance 250,000 + school lunch 300,000
// + motorcycle tax 350,000 (overdue) = Rp 900,000 bills due.
const DEFAULT_BILLS = [
  { id: 'b-01', name: 'Electricity (PLN)', category: 'tagihan', amount: 425000, due: '2026-11-03', status: 'paid' },
  { id: 'b-02', name: 'Water (PDAM)', category: 'tagihan', amount: 180000, due: '2026-11-04', status: 'paid' },
  { id: 'b-03', name: "Children's school fees", category: 'pendidikan', amount: 900000, due: '2026-11-05', status: 'paid' },
  { id: 'b-04', name: 'Internet (IndiHome)', category: 'tagihan', amount: 320000, due: '2026-11-07', status: 'paid' },
  { id: 'b-05', name: 'BPJS health cover', category: 'kesehatan', amount: 210000, due: '2026-11-10', status: 'paid' },
  { id: 'b-06', name: 'Neighbourhood & cleaning dues', category: 'tagihan', amount: 200000, due: '2026-11-13', status: 'paid' },
  { id: 'b-07', name: 'Streaming subscription', category: 'hiburan', amount: 99000, due: '2026-11-16', status: 'paid' },
  { id: 'b-08', name: 'Motorcycle tax (STNK renewal)', category: 'transport', amount: 350000, due: '2026-11-20', status: 'overdue' },
  { id: 'b-09', name: 'Home insurance', category: 'lainnya', amount: 250000, due: '2026-11-28', status: 'due' },
  { id: 'b-10', name: 'School lunch programme', category: 'pendidikan', amount: 300000, due: '2026-11-30', status: 'due' },
];

// Family savings goals (amounts saved so far, not just this month).
// Emergency fund: saved Rp 9,750,000 against a 3-month target of
// Rp 21,966,000 (3 × November spending of Rp 7,322,000) = 44%,
// covering about 1.3 months of expenses.
const DEFAULT_GOALS = [
  { id: 'g-1', name: 'Emergency fund', target: 21966000, saved: 9750000, note: 'The safety net: 3 months of expenses, before anything else' },
  { id: 'g-2', name: "Children's education fund", target: 20000000, saved: 6400000, note: 'For junior-high enrolment fees next year' },
  { id: 'g-3', name: 'Family holiday', target: 5000000, saved: 2100000, note: 'Planned trip to Yogyakarta, June 2027' },
];

// Last 6 months (Jun–Nov 2026): income, spending, savings.
export const HISTORY = [
  { month: 'Jun 2026', income: 11200000, expenses: 7850000 },
  { month: 'Jul 2026', income: 11500000, expenses: 8120000 },
  { month: 'Aug 2026', income: 11800000, expenses: 7650000 },
  { month: 'Sep 2026', income: 11500000, expenses: 7980000 },
  { month: 'Oct 2026', income: 11500000, expenses: 7540000 },
  { month: 'Nov 2026', income: 11500000, expenses: 7322000 },
];

// ---- persisted state: seed from the defaults on first run only ----
function clone(x) {
  return JSON.parse(JSON.stringify(x));
}

function defaultState() {
  return {
    transactions: clone(DEFAULT_TRANSACTIONS),
    income: clone(DEFAULT_INCOME),
    bills: clone(DEFAULT_BILLS),
    goals: clone(DEFAULT_GOALS),
    theme: 'light',
  };
}

function loadState() {
  try {
    if (typeof localStorage === 'undefined') return defaultState();
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) {
      const fresh = defaultState();
      localStorage.setItem(STORE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const saved = JSON.parse(raw);
    const fresh = defaultState();
    // Keep only well-formed saved lists; fall back to defaults per list.
    for (const key of ['transactions', 'income', 'bills', 'goals']) {
      if (!Array.isArray(saved[key])) saved[key] = fresh[key];
    }
    if (saved.theme !== 'dark' && saved.theme !== 'light') saved.theme = 'light';
    return saved;
  } catch {
    return defaultState();
  }
}

export const state = loadState();

export function saveState() {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    }
  } catch {
    // Storage full or unavailable: the site still works in-memory.
  }
}

// Backwards-compatible live bindings for the views.
export const TRANSACTIONS = state.transactions;
export const INCOME = state.income;
export const BILLS = state.bills;
export const GOALS = state.goals;

// ---- derived totals (single source of truth for every page) ----
export function totalIncome() {
  return state.income.reduce((s, x) => s + x.amount, 0);
}
export function totalExpenses() {
  return state.transactions.reduce((s, x) => s + x.amount, 0);
}
export function spentByCategory(categoryId) {
  return state.transactions.filter((t) => t.category === categoryId).reduce((s, x) => s + x.amount, 0);
}
export function spentByMember(memberId) {
  return state.transactions.filter((t) => t.person === memberId).reduce((s, x) => s + x.amount, 0);
}
export function savingsThisMonth() {
  return totalIncome() - totalExpenses();
}
export function savingsRate() {
  return savingsThisMonth() / totalIncome();
}
// Emergency-fund target: 3 months of current monthly spending.
export function emergencyFundTarget() {
  return 3 * totalExpenses();
}
export function emergencyMonthsCovered() {
  const saved = state.goals.find((g) => g.id === 'g-1');
  if (!saved || !totalExpenses()) return 0;
  return saved.saved / totalExpenses();
}
export function totalGoalsSaved() {
  return state.goals.reduce((s, g) => s + g.saved, 0);
}
export function totalGoalsTarget() {
  // The emergency fund's target tracks 3 months of spending, not a
  // frozen number, so the total can never contradict the Savings page.
  return state.goals.reduce((s, g) => s + (g.id === 'g-1' ? emergencyFundTarget() : g.target), 0);
}
// Bills still unpaid this month (due + overdue).
export function billsDueTotal() {
  return state.bills.filter((b) => b.status !== 'paid').reduce((s, b) => s + b.amount, 0);
}
export function billsOverdueTotal() {
  return state.bills.filter((b) => b.status === 'overdue').reduce((s, b) => s + b.amount, 0);
}
export function billsPaidTotal() {
  return state.bills.filter((b) => b.status === 'paid').reduce((s, b) => s + b.amount, 0);
}
export function billsTotal() {
  return state.bills.reduce((s, b) => s + b.amount, 0);
}
