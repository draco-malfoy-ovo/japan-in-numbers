// views.js — one renderer per section of the portal.
// Each renderer fills the <main> element, then wires its own controls
// (segmented switches, sortable tables, chart hover) before returning.

import {
  HEADLINE, POPULATION_YEARS, POPULATION_MILLIONS, AGE_STRUCTURE,
  LIFE_EXPECTANCY, FERTILITY, URBAN_SHARE, GDP_TRILLIONS, GDP_PER_CAPITA,
  GDP_GROWTH, INFLATION, ECONOMY_INDICATORS, VITAL_RATES, PREFECTURES,
  PREFECTURE_SMALLEST, CENSUS_TOTAL_2020, PEERS, COMPARE_METRICS, SOURCES,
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

  <div class="kpis">
    ${kpi('Population, 2024', '124.0', 'million', '<b>−541,279</b> on 2023 · falling since the 2010 peak')}
    ${kpi('Life expectancy, 2024', '84.0', 'years', 'among the <b class="good">highest on Earth</b>')}
    ${kpi('Aged 65 and over, 2024', '29.8', '%', 'the <b>highest share</b> of any country')}
    ${kpi('Births per woman, 2024', '1.15', '', 'down from 2.14 in 1965')}
    ${kpi('GDP, 2024', '$4.19', 'trillion', 'the world\'s <b class="good">4th largest</b> economy')}
    ${kpi('Living in cities, 2024', '92.2', '%', `only ${HEADLINE.density} people per km² overall`)}
  </div>

  <div class="panel">
    <h3>Population, 1960–2024</h3>
    <p class="panel-sub">Sixty years of growth, then a turn: Japan's population peaked at 128.1 million in 2010
    and has fallen every year since. Choose a range, or hover the line to read a year.</p>
    <div class="seg" role="group" aria-label="Chart range">
      <button data-range="all" aria-pressed="true">1960–2024</button>
      <button data-range="1990" aria-pressed="false">Since 1990</button>
      <button data-range="2010" aria-pressed="false">Since 2010</button>
    </div>
    <div id="pop-chart">${populationPanel('all')}</div>
    ${sourceLine(`Source: ${WDI}, series SP.POP.TOTL (total population). Retrieved 26 November 2026.`)}
  </div>

  <div class="facts">
    <div class="fact"><h4>A fourteen-year slide</h4>
      <p>The 2024 population, 123,975,371, is 4.1 million below the 2010 peak — a loss roughly equal to
      the whole population of Ireland, in fourteen years.</p></div>
    <div class="fact"><h4>One in nine lives in Tokyo</h4>
      <p>Tokyo Metropolis counted 14,047,594 residents at the 2020 census — 11.1% of the nation —
      and it was still growing while 40 of 47 prefectures shrank.</p></div>
    <div class="fact"><h4>Two densities</h4>
      <p>Tokyo packs 6,403 people into each km²; Hokkaido, the largest prefecture, holds 63.
      The national average of 340 hides both extremes.</p></div>
  </div>

  <h2 class="section-title">Explore the sections <span class="section-note">each page is one click away</span></h2>
  <div class="facts">
    <div class="fact"><h4><a href="#/population">Population &amp; ageing →</a></h4>
      <p>Age structure since 1960, births and deaths, life expectancy, and all fifteen largest prefectures.</p></div>
    <div class="fact"><h4><a href="#/economy">Economy →</a></h4>
      <p>GDP and income per person since 1960, growth and inflation year by year, trade and jobs.</p></div>
    <div class="fact"><h4><a href="#/compare">Japan &amp; the world →</a></h4>
      <p>Japan beside the United States, China, Germany, Britain, France, South Korea and the world average.</p></div>
  </div>`;
  const seg = el.querySelector('.seg');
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
    ${sourceLine(`Source: ${WDI}, series SP.POP.0014.TO.ZS, SP.POP.1564.TO.ZS and SP.POP.65UP.TO.ZS. Retrieved 26 November 2026.`)}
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
      ${sourceLine(`Source: ${WDI}, series SP.DYN.TFRT.IN.`)}
    </div>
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
    ${sourceLine(`Source: ${WDI}, series NY.GDP.MKTP.KD.ZG and FP.CPI.TOTL.ZG.`)}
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
  el.innerHTML = `
  <section class="hero">
    <p class="hero-kicker">Japan &amp; the world</p>
    <h1>Oldest, longest-lived — and no longer third</h1>
    <p class="lede">Set Japan beside its peers and two facts stand out: no country is older, and none lives longer.
    On income per person it now sits behind Germany, Britain and the United States — and just behind South Korea.</p>
  </section>

  <div class="panel">
    <h3>Ranked comparison</h3>
    <p class="panel-sub">Pick an indicator; the bars re-rank themselves. Japan is the red bar.</p>
    <div class="seg" role="group" aria-label="Comparison metric">
      ${COMPARE_METRICS.map((m, i) => `<button data-metric="${m.key}" aria-pressed="${i === 0}">${m.label.split(',')[0]}</button>`).join('')}
    </div>
    <div id="compare-bars"></div>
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
