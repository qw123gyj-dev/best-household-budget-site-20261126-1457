// views.js — hash router and the six pages of the site.
// Every page is rendered from the ledger in data.js, so an edit on one
// page (a new transaction, a changed budget, a paid bill) shows up on
// every other page at once.

import {
  CATEGORIES, MONTHS, MONTH_LABELS, TREND, HOUSEHOLD, getState, money, fmtDate,
  monthTransactions, monthIncome, monthSpent, monthSaved, categorySpent,
  plannedTotal, addTransaction, deleteTransaction, setBudget,
  toggleBillPaid, contributeToGoal, addGoal, categoryById,
} from './data.js';
import { donutChart, donutLegend, barsChart, progressBar } from './charts.js';

let currentMonth = '2026-11';

export function getMonth() { return currentMonth; }
export function setMonth(m) { if (MONTHS.includes(m)) currentMonth = m; }

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function navActive(page) {
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === page);
  });
}

function monthLabel() { return MONTH_LABELS[currentMonth]; }

function spendSegments(month) {
  return CATEGORIES
    .filter((c) => !['income', 'savings'].includes(c.id))
    .map((c) => ({ label: c.label, value: categorySpent(month, c.id), color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
}

// ---------- Dashboard ----------
function viewDashboard() {
  const state = getState();
  const income = monthIncome(currentMonth);
  const spent = monthSpent(currentMonth);
  const saved = monthSaved(currentMonth);
  const planned = plannedTotal(currentMonth);
  const plannedSpend = planned - (state.budgets[currentMonth]?.savings ?? 0);
  const left = income - planned;
  const recent = monthTransactions(currentMonth).slice(0, 6);
  const segments = spendSegments(currentMonth);
  const upcoming = state.bills.filter((b) => !b.paid[currentMonth]);
  const upcomingTotal = upcoming.reduce((s, b) => s + b.amount, 0);
  const topGoal = [...state.goals].sort((a, b) => b.saved / b.target - a.saved / a.target)[0];
  const savingsRate = income > 0 ? Math.round(((saved + Math.max(left, 0)) / income) * 100) : 0;

  return `
  <div class="page-head">
    <div><h1>November at a glance</h1>
    <p class="lede">Income, spending and saving for ${esc(monthLabel())} — <strong>${esc(HOUSEHOLD.name)}</strong>. Nothing here is a guess: every dollar is a line in the ledger.</p></div>
  </div>
  <div class="grid cols-4">
    <div class="card stat good"><div class="stat-label">Income</div><div class="stat-value">${money(income)}</div><div class="stat-sub">Maya's salary $4,200 + Daniel's freelance $2,650</div></div>
    <div class="card stat"><div class="stat-label">Spent so far</div><div class="stat-value">${money(spent)}</div><div class="stat-sub">of ${money(plannedSpend)} planned spending · <b>${Math.round((spent / plannedSpend) * 100)}%</b> of the plan</div></div>
    <div class="card stat good"><div class="stat-label">Saved</div><div class="stat-value">${money(saved)}</div><div class="stat-sub">auto-save to the emergency fund on the 25th</div></div>
    <div class="card stat ${left < 0 ? 'warn' : 'good'}"><div class="stat-label">Left to budget</div><div class="stat-value">${money(left)}</div><div class="stat-sub">savings rate this month: <b>${savingsRate}%</b></div></div>
  </div>
  <div class="grid cols-2" style="margin-top:16px">
    <section class="card">
      <h2>Where the money went</h2>
      <p class="hint">Spending by category, ${esc(monthLabel())}.</p>
      <div class="split">${donutChart(segments)}${donutLegend(segments)}</div>
      <p class="form-note"><a href="#/budgets">See every budget →</a></p>
    </section>
    <section class="card">
      <h2>Latest transactions</h2>
      <p class="hint">The six most recent lines in the ledger.</p>
      <table>
        <thead><tr><th>Date</th><th>What</th><th class="num">Amount</th></tr></thead>
        <tbody>${recent.map((t) => `<tr>
          <td>${fmtDate(t.date)}</td>
          <td>${esc(t.merchant)}<span class="sub">${esc(categoryById(t.category).label)}</span></td>
          <td class="num ${t.amount < 0 ? 'amount-out' : 'amount-in'}">${t.amount < 0 ? '−' : '+'}${money(Math.abs(t.amount))}</td>
        </tr>`).join('')}</tbody>
      </table>
      <p class="form-note"><a href="#/transactions">All ${monthTransactions(currentMonth).length} transactions →</a></p>
    </section>
    <section class="card">
      <h2>Bills still to pay</h2>
      <p class="hint">${upcoming.length === 0 ? 'Everything for this month is paid.' : `${upcoming.length} bill${upcoming.length > 1 ? 's' : ''} left, ${money(upcomingTotal)} in total.`}</p>
      ${upcoming.length === 0 ? '<p>All caught up — nice work.</p>' : `<ul class="legend">${upcoming.map((b) => `<li><span class="legend-label">${esc(b.name)}</span><span class="legend-value">due ${b.dueDay}th · ${money(b.amount)}</span></li>`).join('')}</ul>`}
      <p class="form-note"><a href="#/bills">Open the bill planner →</a></p>
    </section>
    <section class="card">
      <h2>Closest goal: ${esc(topGoal.name)}</h2>
      <p class="hint">${money(topGoal.saved)} of ${money(topGoal.target)} — ${Math.round((topGoal.saved / topGoal.target) * 100)}% there.</p>
      ${progressBar((topGoal.saved / topGoal.target) * 100, 'gold')}
      <p class="form-note">${esc(topGoal.note)}</p>
      <p class="form-note"><a href="#/goals">All ${state.goals.length} savings goals →</a></p>
    </section>
  </div>`;
}

// ---------- Transactions ----------
let txFilterCategory = 'all';
let txSearch = '';

function txRow(t) {
  return `<tr>
    <td>${fmtDate(t.date)}</td>
    <td>${esc(t.merchant)}${t.note ? `<span class="sub">${esc(t.note)}</span>` : ''}</td>
    <td><span class="cat-chip">${esc(categoryById(t.category).icon)} ${esc(categoryById(t.category).label)}</span></td>
    <td class="num ${t.amount < 0 ? 'amount-out' : 'amount-in'}">${t.amount < 0 ? '−' : '+'}${money(Math.abs(t.amount))}</td>
    <td><button type="button" class="danger small" data-delete-tx="${t.id}">Delete</button></td>
  </tr>`;
}

function viewTransactions() {
  const all = monthTransactions(currentMonth);
  const filtered = all.filter((t) => {
    if (txFilterCategory !== 'all' && t.category !== txFilterCategory) return false;
    if (txSearch && !`${t.merchant} ${t.note ?? ''}`.toLowerCase().includes(txSearch.toLowerCase())) return false;
    return true;
  });
  const out = filtered.filter((t) => t.amount < 0).reduce((s, t) => s + -t.amount, 0);
  const inc = filtered.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  return `
  <div class="page-head">
    <div><h1>Transactions</h1>
    <p class="lede">Every dollar in and out for ${esc(monthLabel())} — ${all.length} lines. Add one below and the dashboard, budgets and reports all move with it.</p></div>
  </div>
  <section class="card">
    <div class="toolbar">
      <div class="field"><label for="tx-category">Category</label>
        <select id="tx-category">${['all', ...CATEGORIES.map((c) => c.id)].map((id) => `<option value="${id}" ${id === txFilterCategory ? 'selected' : ''}>${id === 'all' ? 'All categories' : esc(categoryById(id).label)}</option>`).join('')}</select></div>
      <div class="field grow"><label for="tx-search">Search</label>
        <input id="tx-search" type="search" placeholder="Merchant or note…" value="${esc(txSearch)}"></div>
      <div class="field"><span class="stat-sub">Showing <b>${filtered.length}</b> of ${all.length} · in ${money(inc)} · out ${money(out)}</span></div>
    </div>
    <table>
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th><span class="hide-phone">Action</span></th></tr></thead>
      <tbody>${filtered.length ? filtered.map(txRow).join('') : '<tr><td colspan="5">Nothing matches — try a different category or search.</td></tr>'}</tbody>
    </table>
  </section>
  <section class="card" style="margin-top:16px">
    <h2>Add a transaction</h2>
    <form id="tx-form" class="inline-form">
      <div class="field"><label for="tx-date">Date</label><input id="tx-date" type="date" value="2026-11-26" required></div>
      <div class="field grow"><label for="tx-merchant">Merchant / description</label><input id="tx-merchant" type="text" placeholder="e.g. Whole Foods Market" required maxlength="80"></div>
      <div class="field"><label for="tx-cat">Category</label><select id="tx-cat">${CATEGORIES.filter((c) => c.id !== 'income').map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}</select></div>
      <div class="field"><label for="tx-amount">Amount ($)</label><input id="tx-amount" type="number" min="0.01" step="0.01" placeholder="42.50" required></div>
      <div class="field"><label for="tx-kind">Type</label><select id="tx-kind"><option value="out">Spending</option><option value="in">Income</option></select></div>
      <button type="submit">Add to ledger</button>
    </form>
    <p class="form-note" id="tx-form-note">Spending is stored as a negative amount; income as positive. It lands in ${esc(monthLabel())} by its date.</p>
  </section>`;
}

function bindTransactions(root) {
  const cat = root.querySelector('#tx-category');
  const search = root.querySelector('#tx-search');
  if (cat) cat.addEventListener('change', () => { txFilterCategory = cat.value; render(); });
  if (search) search.addEventListener('input', () => { txSearch = search.value; render(); });
  root.querySelectorAll('[data-delete-tx]').forEach((btn) => {
    btn.addEventListener('click', () => { deleteTransaction(btn.dataset.deleteTx); render(); });
  });
  const form = root.querySelector('#tx-form');
  if (form) form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const amount = Number(root.querySelector('#tx-amount').value);
    const kind = root.querySelector('#tx-kind').value;
    const date = root.querySelector('#tx-date').value;
    if (!date || !(amount > 0)) return;
    addTransaction({
      date,
      merchant: root.querySelector('#tx-merchant').value.trim(),
      category: root.querySelector('#tx-cat').value,
      amount: kind === 'in' ? amount : -amount,
      note: '',
    });
    const note = root.querySelector('#tx-form-note');
    note.textContent = `Added ${money(amount)} on ${fmtDate(date)} — it is in the ledger now.`;
    note.classList.add('ok');
    form.reset();
    root.querySelector('#tx-date').value = '2026-11-26';
    setTimeout(render, 900);
  });
}

// ---------- Budgets ----------
function viewBudgets() {
  const state = getState();
  const plan = state.budgets[currentMonth] ?? {};
  const rows = CATEGORIES.filter((c) => plan[c.id] !== undefined).map((c) => {
    const budget = plan[c.id];
    const spent = categorySpent(currentMonth, c.id);
    const left = budget - spent;
    const pct = budget > 0 ? (spent / budget) * 100 : 0;
    return { c, budget, spent, left, pct };
  });
  const totalBudget = rows.reduce((s, r) => s + r.budget, 0);
  const totalSpent = rows.reduce((s, r) => s + r.spent, 0);
  const over = rows.filter((r) => r.left < 0);
  return `
  <div class="page-head">
    <div><h1>Budgets for ${esc(monthLabel())}</h1>
    <p class="lede">The plan the household set at the start of the month, against what actually went out. ${over.length ? `<strong>${over.length} categor${over.length > 1 ? 'ies are' : 'y is'} over budget</strong> — Utilities and Dining out, below.` : 'Every category is inside its budget.'}</p></div>
    <div class="card stat" style="min-width:220px"><div class="stat-label">Plan vs spent</div><div class="stat-value small">${money(totalSpent)} / ${money(totalBudget)}</div><div class="stat-sub">${Math.round((totalSpent / totalBudget) * 100)}% of the plan used</div></div>
  </div>
  <section class="card">
    ${rows.map((r) => `<div class="budget-row">
      <div class="b-name"><span aria-hidden="true">${esc(r.c.icon)}</span> ${esc(r.c.label)}</div>
      <div>
        ${progressBar(r.pct, r.pct > 100 ? 'over' : '')}
        <div class="budget-edit">
          <label class="field" style="display:inline-flex;gap:6px;align-items:center">
            <span style="font-size:12.5px;color:var(--muted);font-weight:700">BUDGET $</span>
            <input type="number" min="0" step="10" value="${r.budget}" data-budget-input="${r.c.id}" aria-label="Monthly budget for ${esc(r.c.label)}">
          </label>
          <button type="button" class="secondary small" data-budget-save="${r.c.id}">Save</button>
        </div>
      </div>
      <div class="b-nums"><b>${money(r.spent)}</b> of ${money(r.budget)}
        <span class="left ${r.left < 0 ? 'over' : ''}">${r.left < 0 ? `${money(-r.left)} over` : `${money(r.left)} left`}</span></div>
    </div>`).join('')}
  </section>
  <section class="card" style="margin-top:16px">
    <h2>How the plan is built</h2>
    <p class="hint">The household budgets by the 50 / 30 / 20 rule of thumb, bent to real life:</p>
    <ul class="insight-list">
      <li><strong>Needs — ${money(3520)} a month:</strong> rent, groceries, transport, utilities and health. That is 51% of the $6,850 coming in.</li>
      <li><strong>Wants — ${money(840)}:</strong> dining out, the kids' activities and fun. Dining out is the one that slips most — Thanksgiving week pushed it ${money(56)} over — and Utilities ran ${money(71)} over too, on the power bill and two phone lines.</li>
      <li><strong>Saving — ${money(800)}:</strong> straight to the emergency fund on the 25th, before anything else gets a chance at it.</li>
      <li><strong>${money(1690)} stays unbudgeted</strong> as a buffer for Daniel's freelance months, which swing by a few hundred dollars either way.</li>
    </ul>
  </section>`;
}

function bindBudgets(root) {
  root.querySelectorAll('[data-budget-save]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = root.querySelector(`[data-budget-input="${btn.dataset.budgetSave}"]`);
      const amount = Number(input.value);
      if (!(amount >= 0)) return;
      setBudget(currentMonth, btn.dataset.budgetSave, amount);
      btn.textContent = 'Saved ✓';
      setTimeout(render, 700);
    });
  });
}

// ---------- Bills ----------
function viewBills() {
  const state = getState();
  const bills = [...state.bills].sort((a, b) => a.dueDay - b.dueDay);
  const paid = bills.filter((b) => b.paid[currentMonth]);
  const unpaid = bills.filter((b) => !b.paid[currentMonth]);
  const paidTotal = paid.reduce((s, b) => s + b.amount, 0);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const row = (b) => {
    const isPaid = Boolean(b.paid[currentMonth]);
    return `<div class="bill-row">
      <div><div class="b-name">${esc(b.name)}</div>
      <div class="b-meta">Due the ${b.dueDay}th · ${b.autopay ? 'Autopay on' : 'Pay by hand'}</div></div>
      <div class="b-amount">${money(b.amount)}</div>
      <div><span class="pill ${isPaid ? 'paid' : 'due'}">${isPaid ? 'Paid ✓' : 'Due'}</span>
      <button type="button" class="secondary small" data-bill-toggle="${b.id}" style="margin-left:8px">${isPaid ? 'Mark unpaid' : 'Mark paid'}</button></div>
    </div>`;
  };
  return `
  <div class="page-head">
    <div><h1>Bills for ${esc(monthLabel())}</h1>
    <p class="lede">The recurring bills, in due-date order. Tap “Mark paid” and the dashboard's still-to-pay list updates straight away.</p></div>
  </div>
  <div class="grid cols-2">
    <div class="card stat good"><div class="stat-label">Paid this month</div><div class="stat-value">${money(paidTotal)}</div><div class="stat-sub">${paid.length} of ${bills.length} bills settled</div></div>
    <div class="card stat ${unpaid.length ? 'warn' : 'good'}"><div class="stat-label">Still to pay</div><div class="stat-value">${money(unpaidTotal)}</div><div class="stat-sub">${unpaid.length} bill${unpaid.length === 1 ? '' : 's'} left · next: ${unpaid.length ? esc(unpaid[0].name) + ' on the ' + unpaid[0].dueDay + 'th' : 'nothing'}</div></div>
  </div>
  <section class="card" style="margin-top:16px">
    <h2>All bills</h2>
    ${bills.map(row).join('')}
    <p class="form-note">Autopay covers rent, power, internet and the phones. Water, gym and dance are paid by hand — the two still open this month are the ones to watch.</p>
  </section>`;
}

function bindBills(root) {
  root.querySelectorAll('[data-bill-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => { toggleBillPaid(btn.dataset.billToggle, currentMonth); render(); });
  });
}

// ---------- Goals ----------
function viewGoals() {
  const state = getState();
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <div class="page-head">
    <div><h1>Savings goals</h1>
    <p class="lede">What the household is saving towards, and how far along each goal is. Add money to a goal and its bar moves — the $800 auto-save on the 25th goes to the emergency fund.</p></div>
    <div class="card stat good" style="min-width:220px"><div class="stat-label">Saved across all goals</div><div class="stat-value small">${money(totalSaved)} / ${money(totalTarget)}</div><div class="stat-sub">${Math.round((totalSaved / totalTarget) * 100)}% of the way there</div></div>
  </div>
  <section class="card">
    ${state.goals.map((g) => {
      const pct = (g.saved / g.target) * 100;
      return `<div class="goal">
        <div class="g-name">${esc(g.name)}</div>
        <div class="g-amounts"><b>${money(g.saved)}</b> of ${money(g.target)} · ${Math.round(pct)}%</div>
        <p class="g-note">${esc(g.note)}</p>
        <div class="g-bar">${progressBar(pct, 'gold')}</div>
        <div class="g-actions">
          <input type="number" min="1" step="5" placeholder="$" data-goal-amount="${g.id}" aria-label="Amount to add to ${esc(g.name)}">
          <button type="button" data-goal-add="${g.id}">Add money</button>
          <span class="form-note" data-goal-note="${g.id}"></span>
        </div>
      </div>`;
    }).join('')}
  </section>
  <section class="card" style="margin-top:16px">
    <h2>Start a new goal</h2>
    <form id="goal-form" class="inline-form">
      <div class="field grow"><label for="goal-name">Goal name</label><input id="goal-name" type="text" placeholder="e.g. New washing machine" required maxlength="60"></div>
      <div class="field"><label for="goal-target">Target ($)</label><input id="goal-target" type="number" min="1" step="10" placeholder="1200" required></div>
      <button type="submit">Create goal</button>
    </form>
    <p class="form-note" id="goal-form-note">A goal starts at $0 saved. Contribute to it from here any time.</p>
  </section>`;
}

function bindGoals(root) {
  root.querySelectorAll('[data-goal-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = root.querySelector(`[data-goal-amount="${btn.dataset.goalAdd}"]`);
      const note = root.querySelector(`[data-goal-note="${btn.dataset.goalAdd}"]`);
      const amount = Number(input.value);
      if (!(amount > 0)) { note.textContent = 'Enter an amount first.'; return; }
      if (contributeToGoal(btn.dataset.goalAdd, amount)) {
        note.textContent = `${money(amount)} added ✓`;
        note.classList.add('ok');
        setTimeout(render, 700);
      }
    });
  });
  const form = root.querySelector('#goal-form');
  if (form) form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const name = root.querySelector('#goal-name').value.trim();
    const target = Number(root.querySelector('#goal-target').value);
    if (!name || !(target > 0)) return;
    addGoal({ name, target, note: 'A new goal, started this month.' });
    const note = root.querySelector('#goal-form-note');
    note.textContent = `"${name}" created with a ${money(target)} target.`;
    note.classList.add('ok');
    form.reset();
    setTimeout(render, 900);
  });
}

// ---------- Reports ----------
function viewReports() {
  const state = getState();
  const segments = spendSegments(currentMonth);
  const top = segments[0];
  const txs = monthTransactions(currentMonth).filter((t) => t.amount < 0 && t.category !== 'savings');
  const biggest = [...txs].sort((a, b) => a.amount - b.amount)[0];
  const income = monthIncome(currentMonth);
  const spent = monthSpent(currentMonth);
  const saved = monthSaved(currentMonth);
  const savingsRate = income > 0 ? Math.round(((saved + Math.max(income - plannedTotal(currentMonth), 0)) / income) * 100) : 0;
  const avgMonth = Math.round(TREND.reduce((s, r) => s + r.spent, 0) / TREND.length);
  const thisVsAvg = Math.round(((spent - avgMonth) / avgMonth) * 100);
  return `
  <div class="page-head">
    <div><h1>Reports — six months</h1>
    <p class="lede">Income against spending, June to November 2026, and what ${esc(monthLabel())} actually says. The chart is drawn from the ledger, not from a picture.</p></div>
  </div>
  <section class="card">
    <h2>Income vs spending</h2>
    ${barsChart(TREND)}
  </section>
  <div class="grid cols-2" style="margin-top:16px">
    <section class="card">
      <h2>Where November's money went</h2>
      <div class="split">${donutChart(segments)}${donutLegend(segments)}</div>
    </section>
    <section class="card">
      <h2>What the numbers say</h2>
      <ul class="insight-list">
        <li><strong>${esc(top.label)} is the biggest slice</strong> at ${money(top.value)} — ${Math.round((top.value / spent) * 100)}% of November spending. Rent is fixed, so the lever is everywhere else.</li>
        <li><strong>Biggest single purchase:</strong> ${esc(biggest.merchant)} — ${money(-biggest.amount)} on ${fmtDate(biggest.date)}.</li>
        <li><strong>November spent ${money(spent)}</strong>, ${thisVsAvg <= 0 ? `${money(-(spent - avgMonth))} less than` : `${money(spent - avgMonth)} more than`} the six-month average of ${money(avgMonth)} a month.</li>
        <li><strong>Savings rate ${savingsRate}%</strong> — the $800 auto-save plus the unbudgeted buffer. The household's rule is never to let it drop under 10%.</li>
        <li><strong>Dining out ran ${money(56)} over budget</strong> in Thanksgiving week; groceries stayed ${money(38)} inside theirs.</li>
      </ul>
    </section>
  </div>
  <section class="card" style="margin-top:16px">
    <h2>Category table — ${esc(monthLabel())}</h2>
    <table>
      <thead><tr><th>Category</th><th class="num">Budget</th><th class="num">Spent</th><th class="num">Left</th><th class="num">Share</th></tr></thead>
      <tbody>${segments.map((s) => {
        const cat = CATEGORIES.find((c) => c.label === s.label);
        const budget = (state.budgets[currentMonth] ?? {})[cat.id] ?? 0;
        return `<tr><td>${esc(s.label)}</td><td class="num">${money(budget)}</td><td class="num">${money(s.value)}</td><td class="num ${budget - s.value < 0 ? 'amount-out' : ''}">${money(budget - s.value)}</td><td class="num">${Math.round((s.value / spent) * 100)}%</td></tr>`;
      }).join('')}</tbody>
    </table>
  </section>`;
}

// ---------- Router ----------
const PAGES = {
  dashboard: { render: viewDashboard, bind: null },
  transactions: { render: viewTransactions, bind: bindTransactions },
  budgets: { render: viewBudgets, bind: bindBudgets },
  bills: { render: viewBills, bind: bindBills },
  goals: { render: viewGoals, bind: bindGoals },
  reports: { render: viewReports, bind: null },
};

function route() {
  const hash = location.hash.replace(/^#\/?/, '') || 'dashboard';
  return PAGES[hash] ? hash : 'dashboard';
}

export function render() {
  const page = route();
  const root = document.getElementById('view');
  root.innerHTML = PAGES[page].render();
  navActive(page);
  const label = document.getElementById('month-label');
  if (label) label.textContent = monthLabel();
  const prev = document.getElementById('month-prev');
  const next = document.getElementById('month-next');
  if (prev) prev.disabled = currentMonth === MONTHS[0];
  if (next) next.disabled = currentMonth === MONTHS[MONTHS.length - 1];
  if (PAGES[page].bind) PAGES[page].bind(root);
  window.scrollTo(0, 0);
}
