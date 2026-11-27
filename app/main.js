// main.js — boots the site: wires the month switcher and the demo reset,
// then renders the page the hash names and re-renders on hash changes.

import { MONTHS, resetDemo } from './data.js';
import { render, getMonth, setMonth } from './views.js';

function stepMonth(dir) {
  const i = MONTHS.indexOf(getMonth());
  const next = MONTHS[i + dir];
  if (next) { setMonth(next); render(); }
}

document.getElementById('month-prev').addEventListener('click', () => stepMonth(-1));
document.getElementById('month-next').addEventListener('click', () => stepMonth(1));

document.getElementById('reset-demo').addEventListener('click', () => {
  resetDemo();
  const note = document.getElementById('reset-note');
  note.textContent = 'Demo data restored — November 2026 as it started.';
  render();
  setTimeout(() => { note.textContent = ''; }, 4000);
});

window.addEventListener('hashchange', render);
render();
