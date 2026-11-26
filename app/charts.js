// charts.js — hand-drawn SVG charts for Japan in Numbers.
// No library: every chart is a string of SVG built from the data,
// so the site stays small and works with no network at all.

export function scaleLinear(domainMin, domainMax, rangeMin, rangeMax) {
  const span = domainMax - domainMin || 1;
  return (v) => rangeMin + ((v - domainMin) / span) * (rangeMax - rangeMin);
}

export function fmtInt(v) {
  return Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function fmtFixed(v, digits) {
  return v.toFixed(digits);
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step0 = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const norm = step0 / mag;
  const step = (norm >= 5 ? 5 : norm >= 2 ? 2 : 1) * mag;
  const ticks = [];
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) ticks.push(+v.toFixed(6));
  return ticks;
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// A line chart with one or two series, gridlines, axis labels and an
// optional hover layer (crosshair + tooltip data) that enableHover wires up.
export function lineChart(opts) {
  const width = opts.width || 720;
  const height = opts.height || 300;
  const padL = 52, padR = 14, padT = 14, padB = 30;
  const all = opts.series.flatMap((s) => s.points);
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const xMin = opts.xMin ?? Math.min(...xs);
  const xMax = opts.xMax ?? Math.max(...xs);
  let yMin = opts.yMin ?? Math.min(...ys);
  let yMax = opts.yMax ?? Math.max(...ys);
  if (opts.yPad !== false) {
    const pad = (yMax - yMin) * 0.08 || 1;
    if (opts.yMin === undefined) yMin -= pad;
    if (opts.yMax === undefined) yMax += pad;
  }
  const X = scaleLinear(xMin, xMax, padL, width - padR);
  const Y = scaleLinear(yMin, yMax, height - padB, padT);
  const fmtY = opts.formatY || ((v) => fmtInt(v));
  const fmtX = opts.formatX || ((v) => String(Math.round(v)));

  let out = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.title || 'chart')}">`;
  for (const t of niceTicks(yMin, yMax, 4)) {
    out += `<line class="grid" x1="${padL}" x2="${width - padR}" y1="${Y(t)}" y2="${Y(t)}"/>`;
    out += `<text class="tick" x="${padL - 8}" y="${Y(t) + 4}" text-anchor="end">${esc(fmtY(t))}</text>`;
  }
  const xTicks = niceTicks(xMin, xMax, 6);
  for (const t of xTicks) {
    out += `<text class="tick" x="${X(t)}" y="${height - 8}" text-anchor="middle">${esc(fmtX(t))}</text>`;
  }
  out += `<line class="axis" x1="${padL}" x2="${width - padR}" y1="${height - padB}" y2="${height - padB}"/>`;

  for (const s of opts.series) {
    const pts = s.points.map((p) => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
    if (s.area) {
      const first = s.points[0], last = s.points[s.points.length - 1];
      out += `<polygon class="area-main" points="${X(first[0])},${Y(yMin)} ${pts} ${X(last[0])},${Y(yMin)}"/>`;
    }
    out += `<polyline class="${s.className || 'line-main'}" points="${pts}"/>`;
  }

  for (const a of opts.annotations || []) {
    const ax = X(a.x), ay = Y(a.y);
    out += `<circle cx="${ax}" cy="${ay}" r="4" fill="#17233b"/>`;
    out += `<text class="annot" x="${ax + (a.dx || 8)}" y="${ay + (a.dy || -8)}" text-anchor="${a.anchor || 'start'}">${esc(a.text)}</text>`;
  }

  if (opts.hover) {
    const merged = new Map();
    for (const s of opts.series) for (const [x, y] of s.points) {
      if (!merged.has(x)) merged.set(x, []);
      merged.get(x).push(y);
    }
    const hoverData = [...merged.entries()].sort((a, b) => a[0] - b[0]);
    out += `<g class="hover-layer" style="display:none"><line class="hover-line" y1="${padT}" y2="${height - padB}"/><circle class="hover-dot" r="4.5"/></g>`;
    out += `<rect class="hover-catch" x="${padL}" y="${padT}" width="${width - padL - padR}" height="${height - padT - padB}" fill="transparent" data-hover='${JSON.stringify(hoverData)}' data-geom='${JSON.stringify({ xMin, xMax, padL, width, padR })}'/>`;
  }
  out += '</svg>';
  return out;
}

// Wire up the hover layer of every line chart inside a container.
export function enableHover(container, formatTip) {
  container.querySelectorAll('.hover-catch').forEach((rect) => {
    const svg = rect.closest('svg');
    const layer = svg.querySelector('.hover-layer');
    const line = layer.querySelector('.hover-line');
    const dot = layer.querySelector('.hover-dot');
    const data = JSON.parse(rect.dataset.hover);
    const geom = JSON.parse(rect.dataset.geom);
    const wrap = svg.parentElement;
    let tip = wrap.querySelector('.chart-tip');
    if (!tip) {
      tip = document.createElement('div');
      tip.className = 'chart-tip';
      wrap.appendChild(tip);
    }
    const X = scaleLinear(geom.xMin, geom.xMax, geom.padL, geom.width - geom.padR);
    rect.addEventListener('mousemove', (ev) => {
      const box = svg.getBoundingClientRect();
      const px = ((ev.clientX - box.left) / box.width) * geom.width;
      let best = data[0];
      for (const row of data) if (Math.abs(X(row[0]) - px) < Math.abs(X(best[0]) - px)) best = row;
      const cx = X(best[0]);
      layer.style.display = '';
      line.setAttribute('x1', cx); line.setAttribute('x2', cx);
      // place the dot on the first polyline by re-deriving its y from the viewBox geometry
      const vb = svg.viewBox.baseVal;
      dot.setAttribute('cx', cx);
      dot.setAttribute('cy', estimateY(svg, cx));
      tip.textContent = formatTip(best[0], best[1]);
      tip.style.opacity = '1';
      const tipX = (cx / vb.width) * box.width;
      tip.style.left = Math.min(Math.max(tipX - 30, 0), box.width - 90) + 'px';
      tip.style.top = '4px';
    });
    rect.addEventListener('mouseleave', () => {
      layer.style.display = 'none';
      tip.style.opacity = '0';
    });
  });
}

// Find the y pixel of the first polyline at a given x pixel, by walking its points.
function estimateY(svg, cx) {
  const poly = svg.querySelector('polyline');
  if (!poly) return 0;
  const pts = poly.points;
  let prev = pts.getItem(0);
  for (let i = 1; i < pts.numberOfItems; i++) {
    const p = pts.getItem(i);
    if (p.x >= cx) {
      const span = p.x - prev.x || 1;
      return prev.y + ((cx - prev.x) / span) * (p.y - prev.y);
    }
    prev = p;
  }
  return prev.y;
}

// 100% stacked horizontal bars: one row per label, segments share the row.
export function stackedShareChart(rows, colors, width) {
  const w = width || 720;
  const rowH = 30, gap = 10, labelW = 52;
  const height = rows.length * (rowH + gap) + 6;
  let out = `<svg class="chart" viewBox="0 0 ${w} ${height}" role="img" aria-label="age structure by year">`;
  rows.forEach((row, i) => {
    const y = 3 + i * (rowH + gap);
    out += `<text class="tick" x="${labelW - 8}" y="${y + rowH / 2 + 4}" text-anchor="end" font-weight="700" fill="#17233b">${esc(row.label)}</text>`;
    let x = labelW;
    row.shares.forEach((share, j) => {
      const segW = (share / 100) * (w - labelW - 8);
      out += `<rect x="${x}" y="${y}" width="${Math.max(segW - 1.5, 0)}" height="${rowH}" rx="3" fill="${colors[j]}"/>`;
      if (segW > 42) out += `<text x="${x + segW / 2}" y="${y + rowH / 2 + 4}" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">${share.toFixed(1)}%</text>`;
      x += segW;
    });
  });
  out += '</svg>';
  return out;
}

// Vertical bars around a zero line (growth rates, changes).
export function barChart(opts) {
  const width = opts.width || 720;
  const height = opts.height || 260;
  const padL = 44, padR = 10, padT = 16, padB = 28;
  const vals = opts.points.map((p) => p[1]);
  let yMin = Math.min(0, ...vals);
  let yMax = Math.max(0, ...vals);
  const pad = (yMax - yMin) * 0.12 || 1;
  yMin -= pad; yMax += pad;
  const Y = scaleLinear(yMin, yMax, height - padB, padT);
  const step = (width - padL - padR) / opts.points.length;
  const fmtY = opts.formatY || ((v) => v.toFixed(1));
  let out = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.title || 'bar chart')}">`;
  for (const t of niceTicks(yMin, yMax, 4)) {
    out += `<line class="grid" x1="${padL}" x2="${width - padR}" y1="${Y(t)}" y2="${Y(t)}"/>`;
    out += `<text class="tick" x="${padL - 7}" y="${Y(t) + 4}" text-anchor="end">${esc(fmtY(t))}</text>`;
  }
  out += `<line class="axis" x1="${padL}" x2="${width - padR}" y1="${Y(0)}" y2="${Y(0)}"/>`;
  opts.points.forEach(([label, v], i) => {
    const x = padL + i * step + step * 0.16;
    const bw = step * 0.68;
    const y = Y(Math.max(v, 0));
    const h = Math.abs(Y(v) - Y(0));
    out += `<rect class="${v >= 0 ? 'bar-pos' : 'bar-neg'}" x="${x}" y="${y}" width="${bw}" height="${h}" rx="2"/>`;
    out += `<text class="tick" x="${x + bw / 2}" y="${v >= 0 ? y - 4 : y + h + 13}" text-anchor="middle">${esc(fmtY(v))}</text>`;
    out += `<text class="tick" x="${x + bw / 2}" y="${height - 8}" text-anchor="middle">${esc(label)}</text>`;
  });
  out += '</svg>';
  return out;
}

// Ranked horizontal bars with the value printed at the end of each bar.
// A narrow width (a phone) switches to compact geometry and larger type,
// so the labels stay legible when the chart is scaled down.
export function hbarChart(rows, opts) {
  const w = (opts && opts.width) || 720;
  const compact = w < 500;
  const rowH = compact ? 30 : 27, gap = 7;
  const labelW = compact ? 96 : 118, valueW = compact ? 70 : 86;
  const labelSize = compact ? 13.5 : 11;
  const valueSize = compact ? 13 : 12.5;
  const height = rows.length * (rowH + gap) + 4;
  const max = Math.max(...rows.map((r) => r[1]));
  const fmt = (opts && opts.format) || ((v) => fmtInt(v));
  const color = (opts && opts.color) || '#2e6f6a';
  let out = `<svg class="chart" viewBox="0 0 ${w} ${height}" role="img" aria-label="${esc((opts && opts.title) || 'ranked bars')}">`;
  rows.forEach(([label, v, hl], i) => {
    const y = 2 + i * (rowH + gap);
    const bw = (v / max) * (w - labelW - valueW);
    out += `<text class="tick" style="font-size:${labelSize}px" x="${labelW - 8}" y="${y + rowH / 2 + 4}" text-anchor="end" ${hl ? 'font-weight="700" fill="#17233b"' : ''}>${esc(label)}</text>`;
    out += `<rect x="${labelW}" y="${y}" width="${Math.max(bw, 2)}" height="${rowH}" rx="3" fill="${hl ? '#bc3f2a' : color}"/>`;
    out += `<text x="${labelW + bw + 7}" y="${y + rowH / 2 + 4}" font-size="${valueSize}" font-weight="${hl ? '700' : '400'}" fill="#17233b">${esc(fmt(v))}</text>`;
  });
  out += '</svg>';
  return out;
}
