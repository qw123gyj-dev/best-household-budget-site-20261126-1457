// data.js — the Alvarez household ledger: seed figures for October and
// November 2026, plus a tiny store that keeps edits in this browser only.
// Amounts are dollars. Spending is negative, income is positive.

export const HOUSEHOLD = {
  name: 'The Alvarez household',
  members: 'Maya & Daniel Alvarez, Sofia (9) and Leo (6)',
  currency: 'USD',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2f6f5e', icon: '⌂' },
  { id: 'groceries', label: 'Groceries', color: '#7a9a3b', icon: '❦' },
  { id: 'transport', label: 'Transport', color: '#3e7ca8', icon: '➤' },
  { id: 'utilities', label: 'Utilities', color: '#c98a2b', icon: '⚡' },
  { id: 'dining', label: 'Dining out', color: '#b4552d', icon: '🍽' },
  { id: 'kids', label: 'Kids', color: '#8a5fb0', icon: '✎' },
  { id: 'health', label: 'Health', color: '#4fa08a', icon: '+' },
  { id: 'fun', label: 'Fun & streaming', color: '#c25b7a', icon: '♪' },
  { id: 'savings', label: 'Savings', color: '#2f6f5e', icon: '⬢' },
  { id: 'income', label: 'Income', color: '#2f6f5e', icon: '$' },
  { id: 'other', label: 'Other', color: '#8a8f98', icon: '•' },
];

export const MONTHS = ['2026-10', '2026-11'];
export const MONTH_LABELS = { '2026-10': 'October 2026', '2026-11': 'November 2026' };

// Monthly budget plan: what the household decided to spend per category.
export const BUDGET_PLAN = {
  '2026-10': { housing: 1850, groceries: 700, transport: 380, utilities: 320, dining: 240, kids: 400, health: 240, fun: 180, savings: 800 },
  '2026-11': { housing: 1850, groceries: 720, transport: 380, utilities: 310, dining: 240, kids: 420, health: 260, fun: 180, savings: 800 },
};

// Six months of income vs spending, for the reports chart.
export const TREND = [
  { month: 'Jun 2026', income: 6850, spent: 5120 },
  { month: 'Jul 2026', income: 6900, spent: 5480 },
  { month: 'Aug 2026', income: 6850, spent: 5310 },
  { month: 'Sep 2026', income: 7020, spent: 5890 },
  { month: 'Oct 2026', income: 6850, spent: 3458 },
  { month: 'Nov 2026', income: 6850, spent: 3859 },
];

const SEED_TRANSACTIONS = [
  // ---- November 2026 ----
  { id: 't-nov-01', date: '2026-11-01', merchant: 'Maple Court Apartments — rent', category: 'housing', amount: -1850.00, note: 'Monthly rent, due the 1st' },
  { id: 't-nov-02', date: '2026-11-01', merchant: 'Northgate Payroll — Maya salary', category: 'income', amount: 4200.00, note: 'Maya, school district payroll' },
  { id: 't-nov-03', date: '2026-11-02', merchant: 'Whole Foods Market', category: 'groceries', amount: -132.48, note: 'Weekly shop' },
  { id: 't-nov-04', date: '2026-11-03', merchant: 'Shell — fuel', category: 'transport', amount: -48.20, note: 'Daniel’s car' },
  { id: 't-nov-05', date: '2026-11-04', merchant: 'City Power & Light', category: 'utilities', amount: -142.75, note: 'Electric, October usage' },
  { id: 't-nov-06', date: '2026-11-05', merchant: 'Netflix', category: 'fun', amount: -15.49, note: 'Family plan' },
  { id: 't-nov-07', date: '2026-11-06', merchant: 'Trader Joe’s', category: 'groceries', amount: -86.90, note: 'Weekly shop' },
  { id: 't-nov-08', date: '2026-11-06', merchant: 'Daniel Alvarez — freelance invoice', category: 'income', amount: 1450.00, note: 'Web design, invoice 214' },
  { id: 't-nov-09', date: '2026-11-07', merchant: 'Blue Door Bistro', category: 'dining', amount: -64.30, note: 'Date night' },
  { id: 't-nov-10', date: '2026-11-08', merchant: 'CVS Pharmacy', category: 'health', amount: -38.42, note: 'Leo’s allergy medicine' },
  { id: 't-nov-11', date: '2026-11-09', merchant: 'Bright Minds Tutoring', category: 'kids', amount: -120.00, note: 'Sofia, maths, 4 sessions' },
  { id: 't-nov-12', date: '2026-11-10', merchant: 'Greenline Internet', category: 'utilities', amount: -79.99, note: '200 Mbps, monthly' },
  { id: 't-nov-13', date: '2026-11-11', merchant: 'Whole Foods Market', category: 'groceries', amount: -118.65, note: 'Weekly shop' },
  { id: 't-nov-14', date: '2026-11-12', merchant: 'Metro Transit — monthly pass', category: 'transport', amount: -96.00, note: 'Maya’s bus pass' },
  { id: 't-nov-15', date: '2026-11-13', merchant: 'Corner Bakery', category: 'dining', amount: -22.75, note: 'Lunch with Sofia' },
  { id: 't-nov-16', date: '2026-11-14', merchant: 'Target', category: 'kids', amount: -87.40, note: 'Winter coats for Sofia & Leo' },
  { id: 't-nov-17', date: '2026-11-15', merchant: 'City Water Works', category: 'utilities', amount: -46.30, note: 'Water, October usage' },
  { id: 't-nov-18', date: '2026-11-16', merchant: 'Trader Joe’s', category: 'groceries', amount: -94.55, note: 'Weekly shop' },
  { id: 't-nov-19', date: '2026-11-17', merchant: 'Shell — fuel', category: 'transport', amount: -52.10, note: 'Maya’s car' },
  { id: 't-nov-20', date: '2026-11-18', merchant: 'T-Mobile', category: 'utilities', amount: -112.00, note: 'Two lines' },
  { id: 't-nov-21', date: '2026-11-19', merchant: 'Riverside Dentist', category: 'health', amount: -85.00, note: 'Leo’s check-up, co-pay' },
  { id: 't-nov-22', date: '2026-11-20', merchant: 'Daniel Alvarez — freelance invoice', category: 'income', amount: 1200.00, note: 'Logo work, invoice 216' },
  { id: 't-nov-23', date: '2026-11-20', merchant: 'Blue Door Bistro', category: 'dining', amount: -71.80, note: 'Family dinner' },
  { id: 't-nov-24', date: '2026-11-21', merchant: 'Whole Foods Market', category: 'groceries', amount: -141.20, note: 'Thanksgiving prep' },
  { id: 't-nov-25', date: '2026-11-22', merchant: 'Spotify', category: 'fun', amount: -11.99, note: 'Family plan' },
  { id: 't-nov-26', date: '2026-11-23', merchant: 'Sofia’s dance studio', category: 'kids', amount: -95.00, note: 'November classes' },
  { id: 't-nov-27', date: '2026-11-24', merchant: 'Whole Foods Market', category: 'groceries', amount: -108.40, note: 'Thanksgiving week' },
  { id: 't-nov-28', date: '2026-11-25', merchant: 'Blue Door Bistro', category: 'dining', amount: -118.40, note: 'Thanksgiving eve, with grandparents' },
  { id: 't-nov-29', date: '2026-11-25', merchant: 'Hearth & Ledger — auto-save', category: 'savings', amount: -800.00, note: 'Moved to emergency fund' },
  { id: 't-nov-30', date: '2026-11-26', merchant: 'Corner Bakery', category: 'dining', amount: -18.60, note: 'Coffee & pastries' },
  // ---- October 2026 ----
  { id: 't-oct-01', date: '2026-10-01', merchant: 'Maple Court Apartments — rent', category: 'housing', amount: -1850.00, note: 'Monthly rent' },
  { id: 't-oct-02', date: '2026-10-01', merchant: 'Northgate Payroll — Maya salary', category: 'income', amount: 4200.00, note: 'Maya, school district payroll' },
  { id: 't-oct-03', date: '2026-10-03', merchant: 'Whole Foods Market', category: 'groceries', amount: -128.30, note: 'Weekly shop' },
  { id: 't-oct-04', date: '2026-10-05', merchant: 'City Power & Light', category: 'utilities', amount: -158.40, note: 'Electric, September usage' },
  { id: 't-oct-05', date: '2026-10-07', merchant: 'Trader Joe’s', category: 'groceries', amount: -92.15, note: 'Weekly shop' },
  { id: 't-oct-06', date: '2026-10-08', merchant: 'Shell — fuel', category: 'transport', amount: -55.60, note: 'Daniel’s car' },
  { id: 't-oct-07', date: '2026-10-09', merchant: 'Daniel Alvarez — freelance invoice', category: 'income', amount: 1350.00, note: 'Web design, invoice 209' },
  { id: 't-oct-08', date: '2026-10-10', merchant: 'Blue Door Bistro', category: 'dining', amount: -58.90, note: 'Date night' },
  { id: 't-oct-09', date: '2026-10-12', merchant: 'Greenline Internet', category: 'utilities', amount: -79.99, note: '200 Mbps, monthly' },
  { id: 't-oct-10', date: '2026-10-14', merchant: 'Whole Foods Market', category: 'groceries', amount: -141.05, note: 'Weekly shop' },
  { id: 't-oct-11', date: '2026-10-15', merchant: 'City Water Works', category: 'utilities', amount: -44.80, note: 'Water, September usage' },
  { id: 't-oct-12', date: '2026-10-16', merchant: 'Bright Minds Tutoring', category: 'kids', amount: -120.00, note: 'Sofia, maths, 4 sessions' },
  { id: 't-oct-13', date: '2026-10-18', merchant: 'T-Mobile', category: 'utilities', amount: -112.00, note: 'Two lines' },
  { id: 't-oct-14', date: '2026-10-20', merchant: 'Daniel Alvarez — freelance invoice', category: 'income', amount: 1300.00, note: 'Logo work, invoice 211' },
  { id: 't-oct-15', date: '2026-10-21', merchant: 'Trader Joe’s', category: 'groceries', amount: -88.40, note: 'Weekly shop' },
  { id: 't-oct-16', date: '2026-10-22', merchant: 'Riverside Dentist', category: 'health', amount: -120.00, note: 'Maya’s cleaning, co-pay' },
  { id: 't-oct-17', date: '2026-10-24', merchant: 'Sofia’s dance studio', category: 'kids', amount: -95.00, note: 'October classes' },
  { id: 't-oct-18', date: '2026-10-25', merchant: 'Hearth & Ledger — auto-save', category: 'savings', amount: -800.00, note: 'Moved to emergency fund' },
  { id: 't-oct-19', date: '2026-10-27', merchant: 'Whole Foods Market', category: 'groceries', amount: -119.75, note: 'Weekly shop' },
  { id: 't-oct-20', date: '2026-10-28', merchant: 'Metro Transit — monthly pass', category: 'transport', amount: -96.00, note: 'Maya’s bus pass' },
  { id: 't-oct-21', date: '2026-10-29', merchant: 'Blue Door Bistro', category: 'dining', amount: -72.40, note: 'Family dinner' },
  { id: 't-oct-22', date: '2026-10-31', merchant: 'Corner Bakery', category: 'dining', amount: -24.90, note: 'Halloween treats' },
];

const SEED_BILLS = [
  { id: 'b-rent', name: 'Rent — Maple Court Apartments', amount: 1850.00, dueDay: 1, autopay: true, paid: { '2026-10': true, '2026-11': true } },
  { id: 'b-power', name: 'City Power & Light', amount: 142.75, dueDay: 4, autopay: true, paid: { '2026-10': true, '2026-11': true } },
  { id: 'b-internet', name: 'Greenline Internet', amount: 79.99, dueDay: 10, autopay: true, paid: { '2026-10': true, '2026-11': true } },
  { id: 'b-water', name: 'City Water Works', amount: 46.30, dueDay: 15, autopay: false, paid: { '2026-10': true, '2026-11': true } },
  { id: 'b-phone', name: 'T-Mobile — two lines', amount: 112.00, dueDay: 18, autopay: true, paid: { '2026-10': true, '2026-11': true } },
  { id: 'b-insurance', name: 'Harbor Car Insurance', amount: 128.50, dueDay: 25, autopay: true, paid: { '2026-10': true, '2026-11': false } },
  { id: 'b-gym', name: 'Riverside Gym — family', amount: 39.00, dueDay: 20, autopay: false, paid: { '2026-10': true, '2026-11': false } },
  { id: 'b-dance', name: 'Sofia’s dance studio', amount: 95.00, dueDay: 23, autopay: false, paid: { '2026-10': true, '2026-11': true } },
];

const SEED_GOALS = [
  { id: 'g-emergency', name: 'Emergency fund', target: 10000, saved: 6250, note: 'Six months of rent and bills, kept in a high-yield savings account.' },
  { id: 'g-vacation', name: 'Family vacation — Oregon coast', target: 3500, saved: 1480, note: 'A week at the coast next summer, cabin included.' },
  { id: 'g-car', name: 'New car down payment', target: 8000, saved: 2100, note: 'Replacing Maya’s 2013 hatchback before next winter.' },
  { id: 'g-college', name: 'Kids’ college fund', target: 20000, saved: 3400, note: 'A 529 plan for Sofia and Leo, $200 a month.' },
];

const STORAGE_KEY = 'hearth-ledger-v1';

function seed() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: JSON.parse(JSON.stringify(BUDGET_PLAN)),
    bills: SEED_BILLS.map((b) => ({ ...b, paid: { ...b.paid } })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return seed();
    return parsed;
  } catch {
    return seed();
  }
}

let state = load();

export function getState() { return state; }
export function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
export function resetDemo() { state = seed(); save(); }

export function monthTransactions(month) {
  return state.transactions
    .filter((t) => t.date.startsWith(month))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function monthIncome(month) {
  return state.transactions
    .filter((t) => t.date.startsWith(month) && t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function monthSpent(month) {
  return state.transactions
    .filter((t) => t.date.startsWith(month) && t.amount < 0 && t.category !== 'savings')
    .reduce((sum, t) => sum + -t.amount, 0);
}

export function monthSaved(month) {
  return state.transactions
    .filter((t) => t.date.startsWith(month) && t.category === 'savings')
    .reduce((sum, t) => sum + -t.amount, 0);
}

export function categorySpent(month, categoryId) {
  return state.transactions
    .filter((t) => t.date.startsWith(month) && t.category === categoryId && t.amount < 0)
    .reduce((sum, t) => sum + -t.amount, 0);
}

export function plannedTotal(month) {
  return Object.values(state.budgets[month] ?? {}).reduce((sum, v) => sum + v, 0);
}

export function addTransaction(tx) {
  const id = `t-user-${Date.now()}`;
  state.transactions.push({ id, ...tx });
  save();
  return id;
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  save();
}

export function setBudget(month, categoryId, amount) {
  if (!state.budgets[month]) state.budgets[month] = {};
  state.budgets[month][categoryId] = amount;
  save();
}

export function toggleBillPaid(billId, month) {
  const bill = state.bills.find((b) => b.id === billId);
  if (!bill) return;
  bill.paid[month] = !bill.paid[month];
  save();
}

export function contributeToGoal(goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal || !(amount > 0)) return false;
  goal.saved = Math.min(goal.target, goal.saved + amount);
  save();
  return true;
}

export function addGoal(goal) {
  const id = `g-user-${Date.now()}`;
  state.goals.push({ id, saved: 0, ...goal });
  save();
  return id;
}

export function money(n) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: n % 1 === 0 ? 0 : 2 });
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}

export function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}
