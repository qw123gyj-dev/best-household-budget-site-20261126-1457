// charts.js — small SVG charts drawn from numbers, no library.
// A donut shows spending by category; grouped bars compare income and
// spending across months. Everything is plain SVG strings.

export function donutChart(segments, size = 220) {
  // segments: [{ label, value, color }] with value > 0.
  const total = segments.reduce((s, x) => s + x.value, 0);
  if (total <= 0) return '<p class="empty">No spending in this period yet.</p>';
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const circumference = 2 * Math.PI * r;
  let offset = 0;
  const arcs = segments.map((seg) => {
    const frac = seg.value / total;
    const len = Math.max(frac * circumference - 2, 0.5);
    const arc = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="26" stroke-dasharray="${len.toFixed(1)} ${(circumference - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += frac * circumference;
    return arc;
  }).join('');
  return `<svg class="donut" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category, total ${total.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })}">
    ${arcs}
    <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="donut-total">$${Math.round(total).toLocaleString('en-US')}</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-label">spent</text>
  </svg>`;
}

export function donutLegend(segments) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  return `<ul class="legend">${segments.map((seg) => {
    const pct = total > 0 ? Math.round((seg.value / total) * 100) : 0;
    return `<li><span class="swatch" style="background:${seg.color}"></span><span class="legend-label">${seg.label}</span><span class="legend-value">$${Math.round(seg.value).toLocaleString('en-US')} · ${pct}%</span></li>`;
  }).join('')}</ul>`;
}

export function barsChart(rows, opts = {}) {
  // rows: [{ label, income, spent }]. Two bars per month, income in green,
  // spending in rust, with the values printed on top.
  const width = opts.width ?? 640;
  const height = opts.height ?? 300;
  const padL = 56;
  const padB = 30;
  const padT = 28;
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.spent)), 1);
  const niceMax = Math.ceil(max / 2000) * 2000;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const slot = plotW / rows.length;
  const barW = Math.min(30, slot / 3.2);
  const y = (v) => padT + plotH - (v / niceMax) * plotH;
  const grid = [0, 0.5, 1].map((f) => {
    const v = niceMax * f;
    const gy = y(v);
    return `<line x1="${padL}" y1="${gy}" x2="${width - 12}" y2="${gy}" class="gridline" /><text x="${padL - 8}" y="${gy + 4}" text-anchor="end" class="axis-label">$${(v / 1000).toFixed(0)}k</text>`;
  }).join('');
  const bars = rows.map((row, i) => {
    const x0 = padL + i * slot + (slot - barW * 2 - 8) / 2;
    return `<rect x="${x0.toFixed(1)}" y="${y(row.income).toFixed(1)}" width="${barW}" height="${(plotH - (y(row.income) - padT)).toFixed(1)}" rx="3" class="bar-income" />
    <rect x="${(x0 + barW + 8).toFixed(1)}" y="${y(row.spent).toFixed(1)}" width="${barW}" height="${(plotH - (y(row.spent) - padT)).toFixed(1)}" rx="3" class="bar-spent" />
    <text x="${(x0 + barW + 4).toFixed(1)}" y="${(y(row.income) - 6).toFixed(1)}" text-anchor="middle" class="bar-value">$${row.income.toLocaleString('en-US')}</text>
    <text x="${(padL + (i + 0.5) * slot).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis-label">${row.label ?? row.month ?? ''}</text>`;
  }).join('');
  return `<svg class="bars" viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Income versus spending, last six months">
    ${grid}${bars}
  </svg>
  <p class="chart-key"><span class="key-dot income"></span> Income <span class="key-dot spent"></span> Spending</p>`;
}

export function progressBar(pct, tone = '') {
  const clamped = Math.max(0, Math.min(100, pct));
  return `<div class="bar-track" role="progressbar" aria-valuenow="${Math.round(clamped)}" aria-valuemin="0" aria-valuemax="100"><div class="bar-fill ${tone}" style="width:${clamped.toFixed(1)}%"></div></div>`;
}
