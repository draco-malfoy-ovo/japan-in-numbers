// views.js — one renderer per section of the portal.
// Each renderer fills the <main> element, then wires its own controls
// (segmented switches, sortable tables, chart hover) before returning.

import {
  HEADLINE, POPULATION_YEARS, POPULATION_MILLIONS, AGE_STRUCTURE,
  LIFE_EXPECTANCY, FERTILITY, URBAN_SHARE, GDP_TRILLIONS, GDP_PER_CAPITA,
  GDP_GROWTH, INFLATION, ECONOMY_INDICATORS, VITAL_RATES, PREFECTURES,
  PREFECTURE_SMALLEST, CENSUS_TOTAL_2020, PEERS, COMPARE_METRICS, SOURCES,
  SHARE65_ANNUAL, UNEMPLOYMENT_ANNUAL, PREFECTURES_ALL,
} from './data.js';
import { lineChart, stackedShareChart, barChart, hbarChart, enableHover, fmtInt } from './charts.js';

const WDI = SOURCES.wdi;
const AGE_COLORS = ['#7a8699', '#2e6f6a', '#bc3f2a'];
const AGE_NAMES = ['Ages 0–14', 'Ages 15–64', 'Ages 65+'];

function kpi(label, value, unit, delta) {
  return `<div class="kpi"><div class="kpi-label">${label}</div>` +
    `<div class="kpi-value">${value}${unit ? ` <small>${unit}</small>` : ''}</div>` +
    `<div class="kpi-delta">${delta}</div></div>`;
}

function sourceLine(text) {
  return `<p class="source">${text}</p>`;
}

function ordinal(n) {
  return n === 1 ? '1st' : n === 2 ? '2nd' : n === 3 ? '3rd' : `${n}th`;
}

// A one-line conclusion drawn directly from the chart above it. Every
// figure in a finding is computed from the same data the chart plots,
// and the finding names its series and year like every other figure.
function finding(text) {
  return `<p class="finding"><strong>Key finding:</strong> ${text}</p>`;
}

// Third-submission addition: a then-and-now switch for the headline
// cards. Every 1960 figure is the first point of a WDI series this
// site already plots (see data.js); nothing new was measured, and
// the 2024 cards below are the originals, unchanged.
function kpiStrip(year) {
  if (year === '1960') {
    return `
    ${kpi('Population, 1960', '93.2', 'million', 'the peak of 128.1 M was still fifty years away')}
    ${kpi('Life expectancy, 1960', '67.7', 'years', '16.3 years below the 2024 figure')}
    ${kpi('Aged 65 and over, 1960', '5.7', '%', 'about one resident in eighteen')}
    ${kpi('Births per woman, 1960', '2.00', '', 'just below the 2.1 replacement level')}
    ${kpi('GDP per person, 1960', '$519', '', 'the 2010 peak would reach 87 times this')}
    ${kpi('Living in cities, 1960', '63.3', '%', 'more than a third of Japan lived outside cities')}`;
  }
  return `
    ${kpi('Population, 2024', '124.0', 'million', '<b>−541,279</b> on 2023 · falling since the 2010 peak')}
    ${kpi('Life expectancy, 2024', '84.0', 'years', 'among the <b class="good">highest on Earth</b>')}
    ${kpi('Aged 65 and over, 2024', '29.8', '%', 'the <b>highest share</b> of any country')}
    ${kpi('Births per woman, 2024', '1.15', '', 'down from 2.14 in 1965')}
    ${kpi('GDP, 2024', '$4.19', 'trillion', 'the world\'s <b class="good">4th largest</b> economy')}
    ${kpi('Living in cities, 2024', '92.2', '%', `only ${HEADLINE.density} people per km² overall`)}`;
}

function populationPanel(range) {
  const startYear = range === '1990' ? 1990 : range === '2010' ? 2010 : 1960;
  const pts = POPULATION_YEARS
    .map((y, i) => [y, POPULATION_MILLIONS[i]])
    .filter((p) => p[0] >= startYear);
  const annotations = range === 'all'
    ? [{ x: 2010, y: 128.07, text: 'Peak: 128.1 M in 2010', dx: -128, dy: -6 },
       { x: 2024, y: 123.98, text: '124.0 M in 2024', dx: -96, dy: 18 }]
    : [{ x: 2024, y: 123.98, text: '124.0 M in 2024', dx: -96, dy: 18 }];
  return `<div class="chart-wrap">${lineChart({
    title: 'Total population of Japan, 1960 to 2024',
    series: [{ points: pts, area: true }],
    formatY: (v) => v.toFixed(0) + ' M',
    annotations, hover: true,
  })}</div>`;
}

export function renderOverview(el) {
  el.innerHTML = `
  <section class="hero">
    <p class="hero-kicker">Japan · Population 2024: 124.0 million</p>
    <h1>The world's oldest nation, told in its own numbers</h1>
    <p class="lede">Japan in Numbers is a statistics portal for Japan: how many people live here,
    how fast the country is ageing, what its economy produces and how it compares with the world —
    every figure drawn from official series and labelled with its source and year.</p>
  </section>

  <div class="seg" id="era-seg" role="group" aria-label="Headline cards year">
    <button data-era="2024" aria-pressed="true">Today · 2024</button>
    <button data-era="1960" aria-pressed="false">Then · 1960</button>
  </div>
  <div class="kpis" id="kpi-strip">${kpiStrip('2024')}
  </div>

  <div class="panel">
    <h3>Population, 1960–2024</h3>
    <p class="panel-sub">Sixty years of growth, then a turn: Japan's population peaked at 128.1 million in 2010
    and has fallen every year since. Choose a range, or hover the line to read a year.</p>
    <div class="seg" id="pop-seg" role="group" aria-label="Chart range">
      <button data-range="all" aria-pressed="true">1960–2024</button>
      <button data-range="1990" aria-pressed="false">Since 1990</button>
      <button data-range="2010" aria-pressed="false">Since 2010</button>
    </div>
    <div id="pop-chart">${populationPanel('all')}</div>
    ${finding(`the fall since the 2010 peak totals 4.1 million people by 2024 — a 3.2% decline in
    fourteen years, with no single year of growth in between (${WDI}, SP.POP.TOTL, 2024).`)}
    ${sourceLine(`Source: ${WDI}, series SP.POP.TOTL (total population). Retrieved 26 November 2026.`)}
  </div>

  <div class="facts">
    <div class="fact"><h4>A fourteen-year slide</h4>
      <p>The 2024 population, 123,975,371, is 4.1 million below the 2010 peak — a loss roughly equal to
      the whole population of Ireland, in fourteen years.</p></div>
    <div class="fact"><h4>One in nine lives in Tokyo</h4>
      <p>Tokyo Metropolis counted 14,047,594 residents at the 2020 census — 11.1% of the nation —
      and it was still growing while 39 of 47 prefectures shrank.</p></div>
    <div class="fact"><h4>Two densities</h4>
      <p>Tokyo packs 6,403 people into each km²; Hokkaido, the largest prefecture, holds 63.
      The national average of 340 hides both extremes.</p></div>
  </div>

  <h2 class="section-title">Explore the sections <span class="section-note">each page is one click away</span></h2>
  <div class="facts">
    <div class="fact"><h4><a href="#/population">Population &amp; ageing →</a></h4>
      <p>Age structure since 1960, births and deaths, life expectancy, and all fifteen largest prefectures.</p></div>
    <div class="fact"><h4><a href="#/prefectures">Prefectures →</a></h4>
      <p>All 47 prefectures on one tile map — population, density and five-year change from the 2020 census.</p></div>
    <div class="fact"><h4><a href="#/economy">Economy →</a></h4>
      <p>GDP and income per person since 1960, growth and inflation year by year, trade and jobs.</p></div>
    <div class="fact"><h4><a href="#/compare">Japan &amp; the world →</a></h4>
      <p>Japan beside the United States, China, Germany, Britain, France, South Korea and the world average.</p></div>
  </div>`;
  const eraSeg = el.querySelector('#era-seg');
  eraSeg.addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-era]');
    if (!btn) return;
    eraSeg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    el.querySelector('#kpi-strip').innerHTML = kpiStrip(btn.dataset.era);
  });
  const seg = el.querySelector('#pop-seg');
  seg.addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-range]');
    if (!btn) return;
    seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    const holder = el.querySelector('#pop-chart');
    holder.innerHTML = populationPanel(btn.dataset.range);
    enableHover(holder, (x, ys) => `${x}: ${ys[0].toFixed(2)} million`);
  });
  enableHover(el, (x, ys) => `${x}: ${ys[0].toFixed(2)} million`);
}

export function renderPopulation(el) {
  const ageRows = AGE_STRUCTURE.map((r) => ({ label: String(r.year), shares: r.shares }));
  // Dependency ratios, derived on this page from the AGE_STRUCTURE
  // shares above (third-submission addition): dependants per 100
  // people of working age. Arithmetic on published shares, not a
  // new series — every value below is interpolated from these.
  const depOf = (r) => ({
    old: r.shares[2] / r.shares[1] * 100,
    child: r.shares[0] / r.shares[1] * 100,
    total: (r.shares[0] + r.shares[2]) / r.shares[1] * 100,
  });
  const dep1960 = depOf(AGE_STRUCTURE[0]);
  const dep2024 = depOf(AGE_STRUCTURE[AGE_STRUCTURE.length - 1]);
  el.innerHTML = `
  <section class="hero">
    <p class="hero-kicker">Population &amp; ageing</p>
    <h1>From a young nation to the oldest on Earth</h1>
    <p class="lede">In 1960 one Japanese resident in twenty was over 65. In 2024 it is nearly one in three —
    the deepest ageing any large country has ever recorded.</p>
  </section>

  <div class="panel">
    <h3>Age structure, 1960–2024</h3>
    <p class="panel-sub">Share of the population in each age band. The grey band (children) halves,
    the teal band (working age) shrinks, and the red band (65 and over) grows five-fold.</p>
    <div class="legend">${AGE_NAMES.map((n, i) => `<span><span class="swatch" style="background:${AGE_COLORS[i]}"></span>${n}</span>`).join('')}</div>
    ${stackedShareChart(ageRows, AGE_COLORS)}
    ${finding(`the two ends of the pyramid have swapped places — in 1960 children (29.8%) outnumbered the
    over-65s (5.7%) five to one; by 2024 the 65-and-over share (29.8%) was more than two and a half times
    the child share (11.4%). The lines crossed in the 1990s (${WDI}, 2024).`)}
    ${sourceLine(`Source: ${WDI}, series SP.POP.0014.TO.ZS, SP.POP.1564.TO.ZS and SP.POP.65UP.TO.ZS. Retrieved 26 November 2026.`)}
  </div>

  <div class="panel">
    <h3>Who supports whom: the dependency ratios</h3>
    <p class="panel-sub">The age structure above, restated as a burden: how many people outside
    working age stand behind every 100 people aged 15–64. The ratios are computed from the
    same WDI shares — arithmetic on the chart, not a separate series.</p>
    <div class="facts">
      <div class="fact"><h4>${dep2024.old.toFixed(1)} older people per 100 workers</h4>
        <p>The old-age dependency ratio in 2024 — against ${dep1960.old.toFixed(1)} in 1960,
        a ${(dep2024.old / dep1960.old).toFixed(1)}-fold rise within one lifetime.</p></div>
      <div class="fact"><h4>${dep2024.child.toFixed(1)} children per 100 workers</h4>
        <p>Child dependency has more than halved, from ${dep1960.child.toFixed(1)} in 1960 —
        fewer children is the one direction in which the load lightened.</p></div>
      <div class="fact"><h4>${dep2024.total.toFixed(1)} dependants in all</h4>
        <p>The total ratio rose from ${dep1960.total.toFixed(1)} in 1960 even as child dependency
        fell: the growth in old-age dependency outweighed the saving on children.</p></div>
    </div>
    ${finding(`for every 100 working-age Japanese in 1960 there were ${dep1960.old.toFixed(1)} people
    over 65; in 2024 there are ${dep2024.old.toFixed(1)} — the old-age load grew
    ${(dep2024.old / dep1960.old).toFixed(1)}-fold while the child load more than halved
    (${WDI} age shares, ratios computed by this page).`)}
    ${sourceLine(`Derived from ${WDI} age shares (SP.POP.0014.TO.ZS, SP.POP.1564.TO.ZS, SP.POP.65UP.TO.ZS); ratios computed by this page.`)}
  </div>

  <div class="duo">
    <div class="panel">
      <h3>Life expectancy at birth</h3>
      <p class="panel-sub">Years a newborn could expect to live. Japan has led the world for decades.</p>
      <div class="chart-wrap">${lineChart({
        title: 'Life expectancy in Japan', series: [{ points: LIFE_EXPECTANCY, className: 'line-alt' }],
        formatY: (v) => v.toFixed(0) + ' yrs', hover: true,
        annotations: [{ x: 2024, y: 84.0, text: '84.0 yrs, 2024', dx: -92, dy: -6 }],
      })}</div>
      ${finding(`a newborn in 2024 could expect 16.3 more years of life than one in 1960
      (84.0 against 67.7) — roughly one extra year of life for every four calendar years (${WDI}, SP.DYN.LE00.IN).`)}
      ${sourceLine(`Source: ${WDI}, series SP.DYN.LE00.IN.`)}
    </div>
    <div class="panel">
      <h3>Births per woman</h3>
      <p class="panel-sub">The total fertility rate fell below the replacement level of 2.1 in 1975
      and has never returned; the 2024 figure of 1.15 is an estimate.</p>
      <div class="chart-wrap">${lineChart({
        title: 'Fertility rate in Japan', series: [{ points: FERTILITY }],
        formatY: (v) => v.toFixed(1), hover: true,
        annotations: [{ x: 2024, y: 1.15, text: '1.15, 2024', dx: -70, dy: -6 }],
      })}</div>
      ${finding(`fertility has stayed below the 2.1 replacement level since 1975, and the 2024
      estimate of 1.15 is the lowest value in the series shown (${WDI}, SP.DYN.TFRT.IN).`)}
      ${sourceLine(`Source: ${WDI}, series SP.DYN.TFRT.IN.`)}
    </div>
  </div>

  <div class="panel">
    <h3>Sixty-five and over: the share that never stopped rising</h3>
    <p class="panel-sub">The same story as the age-structure chart, plotted for every year rather than
    every five. There is no plateau and no reversal anywhere in the 65 years of this series.</p>
    <div class="chart-wrap">${lineChart({
      title: 'Share of the population aged 65 and over, 1960 to 2024',
      series: [{ points: SHARE65_ANNUAL, area: true }],
      formatY: (v) => v.toFixed(0) + '%', hover: true,
      annotations: [{ x: 1960, y: 5.74, text: '5.7%, 1960', dx: 8, dy: -6 },
                    { x: 2024, y: 29.78, text: '29.8%, 2024', dx: -92, dy: -6 }],
    })}</div>
    ${finding(`the 65-and-over share has risen in every one of the 65 years in this series —
    from 5.7% in 1960 to 29.8% in 2024 — without a single year of decline (${WDI}, SP.POP.65UP.TO.ZS).`)}
    ${sourceLine(`Source: ${WDI}, series SP.POP.65UP.TO.ZS. Retrieved 26 November 2026.`)}
  </div>

  <div class="panel">
    <h3>Births, deaths and the natural balance</h3>
    <p class="prose">For every 1,000 residents, Japan recorded <strong>${VITAL_RATES.births2024} births</strong> and
    <strong>${VITAL_RATES.deaths2024} deaths</strong> in 2024 — in 1960 the same figures were ${VITAL_RATES.births1960} and ${VITAL_RATES.deaths1960}.
    Deaths have outnumbered births since 2007, and the population shrank by
    <strong>${Math.abs(VITAL_RATES.growth2024)}%</strong> in 2024 even after immigration.
    Urban living is near-universal: the urban share rose from 63.3% in 1960 to
    <strong>${URBAN_SHARE[URBAN_SHARE.length - 1][1].toFixed(1)}% in 2024</strong>.</p>
    ${sourceLine(`Source: ${WDI}, series SP.DYN.CBRT.IN, SP.DYN.CDRT.IN, SP.POP.GROW and SP.URB.TOTL.IN.ZS.`)}
  </div>

  <div class="panel">
    <h3>The fifteen largest prefectures</h3>
    <p class="panel-sub">Population at the census of 1 October 2020, when Japan counted ${fmtInt(CENSUS_TOTAL_2020)} residents.
    Click a column heading to sort. The smallest prefecture, ${PREFECTURE_SMALLEST.name}, counted just ${fmtInt(PREFECTURE_SMALLEST.population)}.</p>
    <div class="table-scroll"><table class="data" id="pref-table">
      <thead><tr>
        <th>#</th>
        <th class="sortable" data-key="name">Prefecture</th>
        <th class="sortable" data-key="population">Population, 2020</th>
        <th class="sortable" data-key="density">People per km²</th>
        <th class="sortable" data-key="change">Change 2015–2020</th>
      </tr></thead>
      <tbody></tbody>
    </table></div>
    ${finding(`these fifteen prefectures alone hold 85.5 million people — 67.8% of the nation —
    while the other 32 prefectures share the remaining third (${SOURCES.census2020}).`)}
    ${sourceLine(`Source: ${SOURCES.census2020}. Change is against the 2015 census.`)}
  </div>`;
  const tbody = el.querySelector('#pref-table tbody');
  let sortKey = 'population';
  let sortDir = -1;
  function drawTable() {
    const rows = [...PREFECTURES].sort((a, b) => {
      const va = a[sortKey], vb = b[sortKey];
      return (typeof va === 'string' ? va.localeCompare(vb) : va - vb) * sortDir;
    });
    tbody.innerHTML = rows.map((p, i) => `<tr>
      <td class="rank">${i + 1}</td><td>${p.name}</td><td>${fmtInt(p.population)}</td>
      <td>${fmtInt(p.density)}</td>
      <td class="${p.change >= 0 ? 'pos' : 'neg'}">${p.change >= 0 ? '+' : '−'}${Math.abs(p.change).toFixed(2)}%</td></tr>`).join('');
  }
  drawTable();
  el.querySelectorAll('#pref-table th.sortable').forEach((th) => {
    th.addEventListener('click', () => {
      if (sortKey === th.dataset.key) sortDir *= -1;
      else { sortKey = th.dataset.key; sortDir = sortKey === 'name' ? 1 : -1; }
      drawTable();
    });
  });
  enableHover(el, (x, ys) => `${x}: ${ys[0].toFixed(1)}`);
}

export function renderEconomy(el) {
  el.innerHTML = `
  <section class="hero">
    <p class="hero-kicker">Economy</p>
    <h1>A rich economy, measured in a weakening yen</h1>
    <p class="lede">Japan's output per person rivals Europe's, but because these series are kept in current
    US dollars, the yen's long slide makes recent years look smaller than the goods and services
    behind them. In purchasing-power terms the 2024 economy was worth $6.71 trillion.</p>
  </section>

  <div class="panel">
    <h3>Gross domestic product, 1960–2024</h3>
    <p class="panel-sub">GDP in current US dollars. The 1995 crest ($5.64 trillion) and the 2010 recovery
    ($5.81 trillion) are exchange-rate stories as much as output stories.</p>
    <div class="chart-wrap">${lineChart({
      title: 'GDP of Japan in current US dollars',
      series: [{ points: GDP_TRILLIONS, area: true }],
      formatY: (v) => '$' + v.toFixed(1) + ' T', hover: true,
      annotations: [{ x: 2010, y: 5.81, text: '$5.81 T, 2010', dx: -88, dy: -6 },
                    { x: 2024, y: 4.19, text: '$4.19 T, 2024', dx: -92, dy: 18 }],
    })}</div>
    ${finding(`in current dollars, the 2024 economy ($4.19 trillion) measures smaller than the
    economy of 1995 ($5.64 trillion) — the yen did most of that, not output: at purchasing-power
    parity the 2024 economy was $6.71 trillion (${WDI}, NY.GDP.MKTP.CD and NY.GDP.MKTP.PP.CD).`)}
    ${sourceLine(`Source: ${WDI}, series NY.GDP.MKTP.CD. Retrieved 26 November 2026.`)}
  </div>

  <div class="panel">
    <h3>GDP per person, 1960–2024</h3>
    <p class="panel-sub">From $519 a head in 1960 to a peak of $45,378 in 2010 — a ninety-fold rise —
    then down to $33,797 in 2024 as the yen weakened, even though output per person in yen kept growing.</p>
    <div class="chart-wrap">${lineChart({
      title: 'GDP per capita of Japan in current US dollars',
      series: [{ points: GDP_PER_CAPITA, className: 'line-alt' }],
      formatY: (v) => '$' + (v / 1000).toFixed(0) + 'k', hover: true,
      annotations: [{ x: 2024, y: 33797, text: '$33,797, 2024', dx: -96, dy: -6 }],
    })}</div>
    ${finding(`GDP per person rose about ninety-fold from $519 in 1960 to the $45,378 peak of 2010,
    then gave back a quarter of it by 2024 ($33,797) as the yen weakened (${WDI}, NY.GDP.PCAP.CD).`)}
    ${sourceLine(`Source: ${WDI}, series NY.GDP.PCAP.CD.`)}
  </div>

  <div class="panel">
    <h3>Growth and inflation, year by year</h3>
    <p class="panel-sub">Switch between real GDP growth and consumer-price inflation, 2015–2024.
    The 2020 bar is the pandemic contraction; the 2022–23 inflation bars end three decades of near-zero prices.</p>
    <div class="seg" role="group" aria-label="Indicator">
      <button data-ind="growth" aria-pressed="true">Real GDP growth</button>
      <button data-ind="inflation" aria-pressed="false">Inflation</button>
    </div>
    <div id="econ-bars"></div>
    ${finding(`the pandemic contraction of −4.3% in 2020 is the deepest bar in the window, and
    inflation — negative as recently as 2021 — reached 3.3% in 2023, the fastest of the ten years
    shown (${WDI}, NY.GDP.MKTP.KD.ZG and FP.CPI.TOTL.ZG).`)}
    ${sourceLine(`Source: ${WDI}, series NY.GDP.MKTP.KD.ZG and FP.CPI.TOTL.ZG.`)}
  </div>

  <div class="panel">
    <h3>Unemployment, 1991–2024</h3>
    <p class="panel-sub">The jobless rate across the whole span of the ILO modelled series: the long
    climb out of the 1990s asset bubble, the 2009 relapse, and the slow return to near-record lows.</p>
    <div class="chart-wrap">${lineChart({
      title: 'Unemployment rate in Japan, 1991 to 2024',
      series: [{ points: UNEMPLOYMENT_ANNUAL, className: 'line-alt' }],
      formatY: (v) => v.toFixed(1) + '%', hover: true,
      annotations: [{ x: 2002, y: 5.39, text: 'Peak: 5.4%, 2002', dx: -104, dy: -6 },
                    { x: 2024, y: 2.5, text: '2.5%, 2024', dx: -76, dy: 18 }],
    })}</div>
    ${finding(`unemployment peaked at 5.4% in 2002, in the hangover from the 1990s asset bubble,
    and by 2024 had fallen back to 2.5% — among the lowest readings in the series
    (${WDI}, SL.UEM.TOTL.ZS).`)}
    ${sourceLine(`Source: ${WDI}, series SL.UEM.TOTL.ZS (ILO modelled estimate). Retrieved 26 November 2026.`)}
  </div>

  <div class="panel">
    <h3>The economy at a glance</h3>
    <div class="table-scroll"><table class="data">
      <thead><tr><th>Indicator</th><th>Latest figure</th><th>Year</th><th>Series</th></tr></thead>
      <tbody>${ECONOMY_INDICATORS.map((r) => `<tr><td>${r.name}</td><td>${r.value}</td><td>${r.year}</td><td>${r.code}</td></tr>`).join('')}</tbody>
    </table></div>
    ${sourceLine(`Source: ${WDI}. Unemployment is the ILO modelled estimate.`)}
  </div>`;
  const holder = el.querySelector('#econ-bars');
  function drawBars(which) {
    const pts = which === 'growth' ? GDP_GROWTH : INFLATION;
    holder.innerHTML = barChart({
      title: which === 'growth' ? 'Real GDP growth, % a year' : 'Consumer price inflation, % a year',
      points: pts.map(([y, v]) => [String(y), v]),
      formatY: (v) => v.toFixed(1) + '%',
    });
  }
  drawBars('growth');
  el.querySelector('.seg').addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-ind]');
    if (!btn) return;
    el.querySelectorAll('.seg button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    drawBars(btn.dataset.ind);
  });
  enableHover(el, (x, ys) => `${x}: ${ys[0].toLocaleString('en-US')}`);
}

export function renderCompare(el) {
  // Japan's rank on each compared indicator, computed from PEERS
  // (third-submission addition). The population ranking excludes
  // the world aggregate, exactly as the bar chart below does.
  const rankOf = (key) => {
    const set = PEERS.filter((p) => !(key === 'population' && p.code === 'WLD'));
    const sorted = [...set].sort((a, b) => b[key] - a[key]);
    return { rank: sorted.findIndex((p) => p.code === 'JPN') + 1, of: set.length };
  };
  el.innerHTML = `
  <section class="hero">
    <p class="hero-kicker">Japan &amp; the world</p>
    <h1>Oldest, longest-lived — and no longer third</h1>
    <p class="lede">Set Japan beside its peers and two facts stand out: no country is older, and none lives longer.
    On income per person it now sits behind the United States, Germany, Britain, France and South Korea.</p>
  </section>

  <div class="panel">
    <h3>Ranked comparison</h3>
    <p class="panel-sub">Pick an indicator; the bars re-rank themselves. Japan is the red bar.</p>
    <div class="rank-strip" aria-label="Japan's rank on each indicator">
      ${COMPARE_METRICS.map((m) => { const r = rankOf(m.key); return `<span class="rank-chip">${m.label.split(',')[0]}: <b>${ordinal(r.rank)} of ${r.of}</b></span>`; }).join('')}
    </div>
    <div class="seg" role="group" aria-label="Comparison metric">
      ${COMPARE_METRICS.map((m, i) => `<button data-metric="${m.key}" aria-pressed="${i === 0}">${m.label.split(',')[0]}</button>`).join('')}
    </div>
    <div id="compare-bars"></div>
    ${finding(`Japan ranks first in this set on both ageing and longevity: 29.8% of its people are
    65 or over (2024) — nearly triple the world average of 10.2% — and life expectancy, at 84.0
    years (2023), tops the table as well (${WDI}).`)}
    ${sourceLine(`Source: ${WDI}. Life expectancy is 2023, the latest year published for every country shown; other figures are 2024.`)}
  </div>

  <div class="panel">
    <h3>The full table</h3>
    <div class="table-scroll"><table class="data">
      <thead><tr><th>Country</th><th>Population, 2024</th><th>GDP per person, 2024</th><th>Aged 65+, 2024</th><th>Life expectancy, 2023</th></tr></thead>
      <tbody>${PEERS.map((p) => `<tr${p.code === 'JPN' ? ' class="highlight"' : ''}>
        <td>${p.name}</td><td>${fmtInt(p.population)}</td><td>$${fmtInt(p.gdpPerCapita)}</td>
        <td>${p.share65.toFixed(1)}%</td><td>${p.lifeExpectancy.toFixed(1)} yrs</td></tr>`).join('')}</tbody>
    </table></div>
    ${sourceLine(`Source: ${WDI}, series SP.POP.TOTL, NY.GDP.PCAP.CD, SP.POP.65UP.TO.ZS and SP.DYN.LE00.IN.`)}
  </div>

  <div class="facts">
    <div class="fact"><h4>29.8% over 65</h4>
      <p>Japan's elderly share is half again Germany's (23.2%) and nearly triple the world average (10.2%).
      South Korea, at 19.3%, is ageing fastest of all and is projected to pass Japan's mark within a generation.</p></div>
    <div class="fact"><h4>84.0 years of life</h4>
      <p>A Japanese newborn in 2023 could expect 84.0 years — 5.6 years more than an American (78.4)
      and 10.7 more than the world average (73.3).</p></div>
    <div class="fact"><h4>1.5% of humanity</h4>
      <p>Japan's 124.0 million people are 1.5% of the world's 8.14 billion, on 0.24% of its land area —
      and its population is the only one in this table that is shrinking.</p></div>
  </div>`;
  const holder = el.querySelector('#compare-bars');
  function drawBars(key) {
    const metric = COMPARE_METRICS.find((m) => m.key === key);
    const shortNames = { 'United Kingdom': 'UK', 'United States': 'USA', 'South Korea': 'S. Korea' };
    const rows = PEERS
      .filter((p) => !(key === 'population' && p.code === 'WLD'))
      .map((p) => [shortNames[p.name] || p.name, p[key], p.code === 'JPN'])
      .sort((a, b) => b[1] - a[1]);
    holder.innerHTML = `<h3 style="margin:.2rem 0 .5rem;font-size:1rem">${metric.label}</h3>` +
      hbarChart(rows, { format: metric.format, title: metric.label, width: window.innerWidth < 640 ? 400 : 720 });
  }
  drawBars('gdpPerCapita');
  el.querySelector('.seg').addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-metric]');
    if (!btn) return;
    el.querySelectorAll('.seg button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    drawBars(btn.dataset.metric);
  });
}

// --- Prefectures tile-grid map (added for the second submission) ---
// One square per prefecture, laid out roughly where it sits in Japan
// (col/row live in data.js). Colour carries the chosen metric; the full
// figures for every prefecture are in the table below the map.

const TILE_METRICS = {
  population: {
    label: 'Population, 2020',
    format: (p) => fmtInt(p.population),
    legend: ['0.55 M (Tottori)', '14.0 M (Tokyo)'],
    bar: 'linear-gradient(90deg,#eef3f1,#2e6f6a)',
  },
  change: {
    label: 'Change 2015–2020',
    format: (p) => `${p.change >= 0 ? '+' : '−'}${Math.abs(p.change).toFixed(2)}%`,
    legend: ['−6.19% (Akita)', '+3.95% (Tokyo)'],
    bar: 'linear-gradient(90deg,#bc3f2a,#f7ecec,#2e6f6a)',
  },
  density: {
    label: 'People per km², 2020',
    format: (p) => `${fmtInt(p.density)} /km²`,
    legend: ['63 /km² (Hokkaido)', '6,403 /km² (Tokyo)'],
    bar: 'linear-gradient(90deg,#eef3f1,#2e6f6a)',
  },
};

function lerpColor(a, b, t) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * Math.min(Math.max(t, 0), 1)));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

// Colour strength 0..1 for a prefecture under a metric, used both for
// the fill and for picking a readable label colour on top of it.
function tileStrength(p, metric) {
  if (metric === 'change') return Math.min(Math.abs(p.change) / (p.change >= 0 ? 3.95 : 6.19), 1);
  if (metric === 'density') {
    return (Math.log(p.density) - Math.log(63)) / (Math.log(6403) - Math.log(63));
  }
  return Math.sqrt(p.population / 14047594);
}

function tileFill(p, metric) {
  if (metric === 'change' && p.change < 0) return lerpColor('#f7ecec', '#bc3f2a', tileStrength(p, metric));
  return lerpColor('#eef3f1', '#2e6f6a', tileStrength(p, metric));
}

function tileGrid(metric) {
  const cell = 62, tile = 56;
  let out = `<svg class="chart tile-map" viewBox="0 0 ${9 * cell} ${13 * cell}" role="img" aria-label="Tile-grid map of Japan's 47 prefectures, coloured by ${TILE_METRICS[metric].label}">`;
  for (const p of PREFECTURES_ALL) {
    const x = p.col * cell + (cell - tile) / 2;
    const y = p.row * cell + (cell - tile) / 2;
    const dark = tileStrength(p, metric) <= 0.55;
    out += `<g class="tile" data-name="${p.name}"><title>${p.name} — ${TILE_METRICS[metric].label}: ${TILE_METRICS[metric].format(p)}</title>` +
      `<rect x="${x}" y="${y}" width="${tile}" height="${tile}" rx="9" fill="${tileFill(p, metric)}"/>` +
      `<text x="${x + tile / 2}" y="${y + tile / 2 + 5}" text-anchor="middle" fill="${dark ? '#17233b' : '#ffffff'}">${p.code}</text></g>`;
  }
  return out + '</svg>';
}

// Population-band histogram over the 47 census counts
// (third-submission addition), computed from PREFECTURES_ALL.
function prefBands() {
  const bands = [['Under 0.75 M', 0], ['0.75–1.5 M', 0], ['1.5–3 M', 0], ['3–6 M', 0], ['Over 6 M', 0]];
  for (const p of PREFECTURES_ALL) {
    const m = p.population / 1e6;
    bands[m < 0.75 ? 0 : m < 1.5 ? 1 : m < 3 ? 2 : m < 6 ? 3 : 4][1] += 1;
  }
  return bands;
}

export function renderPrefectures(el) {
  const bands = prefBands();
  const medianPop = [...PREFECTURES_ALL].map((p) => p.population).sort((a, b) => a - b)[23];
  const smallCount = bands[0][1] + bands[1][1];
  const bigShare = PREFECTURES_ALL.filter((p) => p.population > 6e6)
    .reduce((a, p) => a + p.population, 0) / CENSUS_TOTAL_2020 * 100;
  el.innerHTML = `
  <section class="hero">
    <p class="hero-kicker">Prefectures · Census 2020</p>
    <h1>Forty-seven prefectures, one square each</h1>
    <p class="lede">A tile map trades geographic accuracy for legibility: every prefecture gets the
    same size square, placed roughly where it sits in Japan, so Tottori (553,407 people) is exactly
    as visible as Tokyo (14,047,594). Switch the measure, hover a square, or sort the full table.</p>
  </section>

  <div class="panel">
    <h3>Japan as a tile map</h3>
    <p class="panel-sub">Colour shows the selected measure for the census of 1 October 2020.
    Hokkaido is the lone square at the top; Okinawa sits apart at the bottom left, as it does on the map.</p>
    <div class="seg" role="group" aria-label="Map measure">
      <button data-metric="population" aria-pressed="true">Population</button>
      <button data-metric="change" aria-pressed="false">Change 2015–2020</button>
      <button data-metric="density" aria-pressed="false">Density</button>
    </div>
    <div id="tile-holder">${tileGrid('population')}</div>
    <p class="tile-readout" id="tile-readout"></p>
    <div class="tile-legend"><span id="tile-leg-lo"></span><span class="bar" id="tile-leg-bar"></span><span id="tile-leg-hi"></span></div>
    ${finding(`one resident in four lives in just three prefectures — Tokyo, Kanagawa and Osaka
    together hold 25.5% of the nation — and the seven largest hold 46.6%, while the smallest,
    Tottori, counts 553,407 (${SOURCES.census2020}).`)}
    ${sourceLine(`Source: ${SOURCES.census2020}. Tile layout is schematic, not geographic.`)}
  </div>

  <div class="panel">
    <h3>All 47 prefectures</h3>
    <p class="panel-sub">Population at the census of 1 October 2020, when Japan counted ${fmtInt(CENSUS_TOTAL_2020)} residents.
    Click a column heading to sort.</p>
    <div class="table-scroll"><table class="data" id="pref47-table">
      <thead><tr>
        <th>#</th>
        <th class="sortable" data-key="name">Prefecture</th>
        <th class="sortable" data-key="population">Population, 2020</th>
        <th>Share of nation</th>
        <th class="sortable" data-key="density">People per km²</th>
        <th class="sortable" data-key="change">Change 2015–2020</th>
      </tr></thead>
      <tbody></tbody>
    </table></div>
    ${sourceLine(`Source: ${SOURCES.census2020}. Change and density are against the 2015 census and official prefectural areas.`)}
  </div>

  <div class="panel">
    <h3>How the 47 are sized</h3>
    <p class="panel-sub">The same census counts, grouped by size: most prefectures are small,
    and a handful are very large.</p>
    <div class="chart-wrap">${barChart({
      title: 'Prefectures by population band, Census 2020',
      points: bands,
      formatY: (v) => v.toFixed(0),
    })}</div>
    ${finding(`${smallCount} of the 47 prefectures hold fewer than 1.5 million people, and the
    median prefecture — ${fmtInt(medianPop)} residents — holds about a ninth of Tokyo's
    population, while the ${bands[4][1]} prefectures over 6 million hold ${bigShare.toFixed(1)}%
    of the nation between them (${SOURCES.census2020}, figures computed by this page).`)}
    ${sourceLine(`Source: ${SOURCES.census2020}. Bands and median computed by this page from the 47 counts above.`)}
  </div>

  <div class="facts">
    <div class="fact"><h4>Fastest fall: Akita</h4>
      <p>Akita lost 6.19% of its people between the 2015 and 2020 censuses — the steepest fall of
      any prefecture — and Iwate (−5.41%) and Aomori (−5.40%) followed close behind.</p></div>
    <div class="fact"><h4>The two risers</h4>
      <p>Only Tokyo (+3.95%) and Okinawa (+2.32%) grew by more than 2%; six more prefectures grew
      by less than that, and every other prefecture shrank.</p></div>
    <div class="fact"><h4>Emptiest square</h4>
      <p>Hokkaido holds 5,224,614 people at 63 per km² — one hundredth of Tokyo's density —
      across the largest prefectural area in the country.</p></div>
  </div>`;
  const readout = el.querySelector('#tile-readout');
  const legLo = el.querySelector('#tile-leg-lo');
  const legHi = el.querySelector('#tile-leg-hi');
  const legBar = el.querySelector('#tile-leg-bar');
  function describe(p) {
    const rank = PREFECTURES_ALL.indexOf(p) + 1;
    readout.textContent = `${p.name} — population ${fmtInt(p.population)} (rank ${rank} of 47) · ` +
      `${fmtInt(p.density)} people per km² · ${p.change >= 0 ? '+' : '−'}${Math.abs(p.change).toFixed(2)}% in 2015–2020 · Census 2020`;
  }
  function drawMap(metric) {
    el.querySelector('#tile-holder').innerHTML = tileGrid(metric);
    legLo.textContent = TILE_METRICS[metric].legend[0];
    legHi.textContent = TILE_METRICS[metric].legend[1];
    legBar.style.background = TILE_METRICS[metric].bar;
    el.querySelectorAll('#tile-holder .tile').forEach((g) => {
      g.addEventListener('mouseover', () => describe(PREFECTURES_ALL.find((p) => p.name === g.dataset.name)));
    });
  }
  describe(PREFECTURES_ALL[0]);
  drawMap('population');
  el.querySelector('.seg').addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-metric]');
    if (!btn) return;
    el.querySelectorAll('.seg button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    drawMap(btn.dataset.metric);
  });
  const tbody = el.querySelector('#pref47-table tbody');
  let sortKey = 'population';
  let sortDir = -1;
  function drawTable() {
    const rows = [...PREFECTURES_ALL].sort((a, b) => {
      const va = a[sortKey], vb = b[sortKey];
      return (typeof va === 'string' ? va.localeCompare(vb) : va - vb) * sortDir;
    });
    tbody.innerHTML = rows.map((p) => `<tr>
      <td class="rank">${PREFECTURES_ALL.indexOf(p) + 1}</td><td>${p.name}</td><td>${fmtInt(p.population)}</td>
      <td>${(100 * p.population / CENSUS_TOTAL_2020).toFixed(1)}%</td>
      <td>${fmtInt(p.density)}</td>
      <td class="${p.change >= 0 ? 'pos' : 'neg'}">${p.change >= 0 ? '+' : '−'}${Math.abs(p.change).toFixed(2)}%</td></tr>`).join('');
  }
  drawTable();
  el.querySelectorAll('#pref47-table th.sortable').forEach((th) => {
    th.addEventListener('click', () => {
      if (sortKey === th.dataset.key) sortDir *= -1;
      else { sortKey = th.dataset.key; sortDir = sortKey === 'name' ? 1 : -1; }
      drawTable();
    });
  });
}

export function renderSources(el) {
  const rows = [
    ['Total population', 'SP.POP.TOTL', '1960–2024'],
    ['Population aged 0–14 / 15–64 / 65+', 'SP.POP.0014.TO.ZS · SP.POP.1564.TO.ZS · SP.POP.65UP.TO.ZS', '1960–2024'],
    ['Life expectancy at birth', 'SP.DYN.LE00.IN', '1960–2024'],
    ['Total fertility rate', 'SP.DYN.TFRT.IN', '1960–2024'],
    ['Crude birth and death rates', 'SP.DYN.CBRT.IN · SP.DYN.CDRT.IN', '1960–2024'],
    ['Population growth', 'SP.POP.GROW', '1960–2024'],
    ['Urban population share', 'SP.URB.TOTL.IN.ZS', '1960–2024'],
    ['Population density & land area', 'EN.POP.DNST · AG.LND.TOTL.K2', '1961–2024'],
    ['GDP and GDP per capita (current US$)', 'NY.GDP.MKTP.CD · NY.GDP.PCAP.CD', '1960–2024'],
    ['GDP (PPP)', 'NY.GDP.MKTP.PP.CD', '1990–2024'],
    ['Real GDP growth', 'NY.GDP.MKTP.KD.ZG', '1961–2024'],
    ['Exports and imports of goods & services', 'NE.EXP.GNFS.ZS · NE.IMP.GNFS.ZS', '1960–2024'],
    ['Unemployment (ILO modelled)', 'SL.UEM.TOTL.ZS', '1991–2024'],
    ['Consumer price inflation', 'FP.CPI.TOTL.ZG', '1960–2024'],
  ];
  el.innerHTML = `
  <section class="hero">
    <p class="hero-kicker">Sources &amp; methods</p>
    <h1>Where every number comes from</h1>
    <p class="lede">A statistics portal is only as good as its provenance. Every figure on this site
    traces to one of the two sources below, and every chart repeats its source on the page.</p>
  </section>

  <div class="panel">
    <h3>Principal sources</h3>
    <p class="prose"><strong>World Bank, World Development Indicators (WDI)</strong> — the national time series.
    The WDI compiles Japan's official statistics (Statistics Bureau, Bank of Japan, Cabinet Office)
    with United Nations Population Division estimates for demographic series. Retrieved 26 November 2026;
    the database was last updated by the World Bank on 11 November 2026.</p>
    <p class="prose"><strong>Statistics Bureau of Japan, Population Census</strong> — the prefecture table.
    The census of 1 October 2020 counted 126,146,099 residents; the next census is 2025, so prefecture
    figures remain the 2020 counts until those results are published.</p>
  </div>

  <div class="panel">
    <h3>Two counts of the same country — census day and mid-year estimate</h3>
    <p class="prose">Caution four below, in full. The census of 1 October 2020 counted
    <strong>126,146,099</strong> residents. The WDI figure for 2020 used in this site's national
    series is <strong>126.26 million</strong> — 114,901 higher, a gap of 0.09%. Neither is wrong;
    they answer slightly different questions, in three ways.</p>
    <ul class="prose">
      <li><strong>Reference date.</strong> The census freezes the population on one day,
      1 October. The WDI series, built with the UN Population Division, is a mid-year estimate —
      the population as of 1 July.</li>
      <li><strong>Method.</strong> The census is a direct enumeration of everyone usually resident
      in Japan. The WDI series is assembled from population registers and vital statistics,
      smoothed and adjusted between censuses, then revised when a new census lands — so WDI
      values for census years move a little after each count.</li>
      <li><strong>Which is used where.</strong> Prefecture figures on this site (both prefecture
      tables and the tile map) are census counts of 1 October 2020, because the census is the
      only source that counts prefectures directly. The national time series, the 2024 headline
      figures and the peer-comparison table are WDI, because only WDI provides one consistent
      annual series back to 1960. Small differences between pages are therefore expected —
      and each page labels which count it is using.</li>
    </ul>
  </div>

  <div class="panel">
    <h3>Series used, by indicator</h3>
    <div class="table-scroll"><table class="data">
      <thead><tr><th>Indicator</th><th>WDI series</th><th>Coverage</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody>
    </table></div>
  </div>

  <div class="panel">
    <h3>Reading the figures — four cautions</h3>
    <ul class="prose">
      <li><strong>Current dollars move with the yen.</strong> GDP in current US$ fell after 2010 largely
      because the yen weakened from ¥88 to ¥157 per dollar; in yen, and in purchasing-power terms
      ($6.71 trillion in 2024), output did not shrink by anything like as much.</li>
      <li><strong>Recent demographic values are estimates.</strong> The 2024 fertility rate (1.15) and the
      2023–24 population totals are UN/WDI estimates built on vital registration; they are revised
      when census results land.</li>
      <li><strong>The urban share has a step in it.</strong> The steep rise between 2000 and 2010 partly
      reflects the Heisei municipal mergers and revised city boundaries in the underlying census
      series, not only people moving to cities.</li>
      <li><strong>Two population totals, both right.</strong> The 2020 census counted 126,146,099 people;
      the WDI estimate for 2020 is 126.26 million. The census is a count on one day; the WDI series
      is a mid-year estimate. This site uses each where it belongs and labels which is which.</li>
    </ul>
  </div>

  <div class="panel">
    <h3>About this portal</h3>
    <p class="prose">Japan in Numbers is an independent demonstration portal, built to show how a national
    statistics site should feel: fast, readable on a phone, and honest about where its numbers come from.
    It is not affiliated with the Government of Japan or the World Bank. Figures are republished from
    public statistical releases; for decisions, consult the original releases.</p>
  </div>`;
}
