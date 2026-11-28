// main.js — hash router for Japan in Numbers.
// Routes: #/ overview, #/population, #/prefectures, #/economy,
// #/compare, #/sources. (/prefectures added for the second submission.)

import { renderOverview, renderPopulation, renderPrefectures, renderEconomy, renderCompare, renderSources } from './views.js';

const ROUTES = {
  '/': { render: renderOverview, nav: 'overview', title: 'Japan in Numbers — National Statistics Portal' },
  '/population': { render: renderPopulation, nav: 'population', title: 'Population & ageing — Japan in Numbers' },
  '/prefectures': { render: renderPrefectures, nav: 'prefectures', title: 'Prefectures — Japan in Numbers' },
  '/economy': { render: renderEconomy, nav: 'economy', title: 'Economy — Japan in Numbers' },
  '/compare': { render: renderCompare, nav: 'compare', title: 'Japan & the world — Japan in Numbers' },
  '/sources': { render: renderSources, nav: 'sources', title: 'Sources & methods — Japan in Numbers' },
};

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return ROUTES[hash] ? hash : '/';
}

function draw() {
  const route = ROUTES[currentPath()];
  const main = document.getElementById('view');
  route.render(main);
  document.title = route.title;
  document.querySelectorAll('.site-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === route.nav);
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', draw);
draw();
