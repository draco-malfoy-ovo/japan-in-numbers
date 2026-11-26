// data.js — every figure shown by Japan in Numbers, with its source.
// National series: World Bank, World Development Indicators (WDI),
// retrieved 26 November 2026; the WDI itself is built from Japan's
// official statistics and UN Population Division estimates.
// Prefectures: Population Census of Japan, 1 October 2020
// (Statistics Bureau, Ministry of Internal Affairs and Communications).

export const RETRIEVED = '26 November 2026';

export const SOURCES = {
  wdi: 'World Bank, World Development Indicators',
  census2020: 'Statistics Bureau of Japan, Population Census 2020',
};

// Headline figures for the overview cards (all 2024 unless noted).
export const HEADLINE = {
  population: 123975371,          // SP.POP.TOTL, 2024
  populationChange2023: -541279,  // 2024 minus 2023 (124,516,650)
  peakYear: 2010,
  peakPopulation: 128070000,      // 128.07 million, the series maximum
  lifeExpectancy: 84.0,           // SP.DYN.LE00.IN, 2024 (84.04)
  share65: 29.8,                  // SP.POP.65UP.TO.ZS, 2024 — highest in the world
  fertility: 1.15,                // SP.DYN.TFRT.IN, 2024 (estimate)
  gdpUsd: 4.19e12,                // NY.GDP.MKTP.CD, 2024
  gdpPerCapita: 33797,            // NY.GDP.PCAP.CD, 2024
  gdpGrowth: -0.24,               // NY.GDP.MKTP.KD.ZG, 2024
  urbanShare: 92.2,               // SP.URB.TOTL.IN.ZS, 2024
  density: 340,                   // EN.POP.DNST, people per km² of land, 2024
  landAreaKm2: 364500,            // AG.LND.TOTL.K2, 2024
  unemployment: 2.5,              // SL.UEM.TOTL.ZS, 2024
  inflation: 2.7,                 // FP.CPI.TOTL.ZG, 2024
};

// Total population, millions, every year 1960–2024 (SP.POP.TOTL).
export const POPULATION_YEARS = [];
for (let y = 1960; y <= 2024; y++) POPULATION_YEARS.push(y);
export const POPULATION_MILLIONS = [
  93.216, 94.055, 94.933, 95.900, 96.903, 97.952, 98.851, 99.879, 101.011, 102.219,
  103.403, 105.697, 107.188, 108.707, 110.162, 111.573, 112.775, 113.872, 114.913, 115.890,
  116.807, 117.661, 118.480, 119.307, 120.083, 120.837, 121.482, 122.069, 122.578, 123.069,
  123.478, 123.964, 124.425, 124.829, 125.178, 125.472, 125.757, 126.057, 126.400, 126.631,
  126.843, 127.149, 127.445, 127.718, 127.761, 127.773, 127.854, 128.001, 128.063, 128.047,
  128.070, 127.833, 127.629, 127.445, 127.276, 127.141, 127.076, 126.972, 126.811, 126.633,
  126.261, 125.682, 125.125, 124.517, 123.975,
];

// Age structure, % of total population, every five years and 2024.
// Order in each row: ages 0–14, ages 15–64, ages 65 and over.
export const AGE_STRUCTURE = [
  { year: 1960, shares: [29.8, 64.4, 5.7] },
  { year: 1970, shares: [23.3, 69.7, 7.1] },
  { year: 1980, shares: [23.4, 67.5, 9.1] },
  { year: 1990, shares: [18.0, 69.8, 12.2] },
  { year: 2000, shares: [14.4, 68.2, 17.4] },
  { year: 2010, shares: [13.4, 63.5, 23.1] },
  { year: 2020, shares: [12.2, 58.9, 28.9] },
  { year: 2024, shares: [11.4, 58.8, 29.8] },
];

// Life expectancy at birth, years (SP.DYN.LE00.IN), five-year points and 2024.
export const LIFE_EXPECTANCY = [
  [1960, 67.7], [1965, 70.3], [1970, 71.9], [1975, 74.3], [1980, 76.0], [1985, 77.6],
  [1990, 78.8], [1995, 79.5], [2000, 81.1], [2005, 82.0], [2010, 82.8], [2015, 83.8],
  [2020, 84.6], [2024, 84.0],
];

// Total fertility rate, births per woman (SP.DYN.TFRT.IN), same points.
export const FERTILITY = [
  [1960, 2.00], [1965, 2.14], [1970, 2.13], [1975, 1.91], [1980, 1.75], [1985, 1.76],
  [1990, 1.54], [1995, 1.42], [2000, 1.36], [2005, 1.26], [2010, 1.39], [2015, 1.45],
  [2020, 1.33], [2024, 1.15],
];

// Urban population, % of total (SP.URB.TOTL.IN.ZS), five-year points and 2024.
export const URBAN_SHARE = [
  [1960, 63.3], [1965, 67.9], [1970, 71.9], [1975, 75.9], [1980, 76.2], [1985, 76.7],
  [1990, 77.3], [1995, 78.0], [2000, 78.6], [2005, 86.0], [2010, 90.6], [2015, 91.4],
  [2020, 91.8], [2024, 92.2],
];

// GDP in current US$ trillions (NY.GDP.MKTP.CD) — current-dollar values move
// with the yen, which is why 1995 and 2010 stand so tall.
export const GDP_TRILLIONS = [
  [1960, 0.05], [1965, 0.10], [1970, 0.22], [1975, 0.54], [1980, 1.15], [1985, 1.46],
  [1990, 3.25], [1995, 5.64], [2000, 5.04], [2005, 4.88], [2010, 5.81], [2015, 4.53],
  [2020, 5.19], [2024, 4.19],
];

// GDP per capita, current US$ (NY.GDP.PCAP.CD), same points.
export const GDP_PER_CAPITA = [
  [1960, 519], [1965, 1015], [1970, 2145], [1975, 4876], [1980, 9872], [1985, 12058],
  [1990, 26345], [1995, 44947], [2000, 39753], [2005, 38159], [2010, 45378], [2015, 35665],
  [2020, 41099], [2024, 33797],
];

// Real GDP growth, % a year (NY.GDP.MKTP.KD.ZG), 2015–2024.
export const GDP_GROWTH = [
  [2015, 1.8], [2016, 0.7], [2017, 1.6], [2018, 0.8], [2019, -0.3],
  [2020, -4.3], [2021, 3.6], [2022, 1.3], [2023, 0.7], [2024, -0.2],
];

// Consumer price inflation, % a year (FP.CPI.TOTL.ZG), 2015–2024.
export const INFLATION = [
  [2015, 0.8], [2016, -0.1], [2017, 0.5], [2018, 1.0], [2019, 0.5],
  [2020, 0.0], [2021, -0.2], [2022, 2.5], [2023, 3.3], [2024, 2.7],
];

// Indicator table for the economy page (latest values, all World Bank WDI).
export const ECONOMY_INDICATORS = [
  { name: 'GDP (current US$)', value: '$4.19 trillion', year: 2024, code: 'NY.GDP.MKTP.CD' },
  { name: 'GDP (PPP, current international $)', value: '$6.71 trillion', year: 2024, code: 'NY.GDP.MKTP.PP.CD' },
  { name: 'GDP per capita (current US$)', value: '$33,797', year: 2024, code: 'NY.GDP.PCAP.CD' },
  { name: 'Real GDP growth', value: '−0.2%', year: 2024, code: 'NY.GDP.MKTP.KD.ZG' },
  { name: 'Exports of goods & services', value: '22.0% of GDP', year: 2024, code: 'NE.EXP.GNFS.ZS' },
  { name: 'Imports of goods & services', value: '22.9% of GDP', year: 2024, code: 'NE.IMP.GNFS.ZS' },
  { name: 'Unemployment (modelled ILO)', value: '2.5%', year: 2024, code: 'SL.UEM.TOTL.ZS' },
  { name: 'Consumer price inflation', value: '2.7%', year: 2024, code: 'FP.CPI.TOTL.ZG' },
];

// Vital rates per 1,000 people (SP.DYN.CBRT.IN / SP.DYN.CDRT.IN).
export const VITAL_RATES = {
  births1960: 17.2, births2024: 5.7,
  deaths1960: 7.6, deaths2024: 13.3,
  growth2024: -0.44, // SP.POP.GROW, % a year
};

// The fifteen most populous prefectures, Population Census, 1 Oct 2020.
// density = residents per km² (2020 population over official area).
export const PREFECTURES = [
  { name: 'Tokyo', population: 14047594, density: 6403, change: 3.95 },
  { name: 'Kanagawa', population: 9237337, density: 3823, change: 1.21 },
  { name: 'Osaka', population: 8837685, density: 4638, change: -0.01 },
  { name: 'Aichi', population: 7542415, density: 1458, change: 0.78 },
  { name: 'Saitama', population: 7344765, density: 1934, change: 1.15 },
  { name: 'Chiba', population: 6284480, density: 1218, change: 0.97 },
  { name: 'Hyogo', population: 5465002, density: 651, change: -1.30 },
  { name: 'Hokkaido', population: 5224614, density: 63, change: -2.95 },
  { name: 'Fukuoka', population: 5135214, density: 1030, change: 0.63 },
  { name: 'Shizuoka', population: 3633202, density: 467, change: -1.84 },
  { name: 'Ibaraki', population: 2867009, density: 470, change: -1.74 },
  { name: 'Hiroshima', population: 2799702, density: 330, change: -1.59 },
  { name: 'Kyoto', population: 2578087, density: 559, change: -1.23 },
  { name: 'Miyagi', population: 2301996, density: 316, change: -1.38 },
  { name: 'Niigata', population: 2201272, density: 175, change: -4.50 },
];
export const PREFECTURE_SMALLEST = { name: 'Tottori', population: 553407, note: 'the least populous prefecture' };
export const CENSUS_TOTAL_2020 = 126146099;

// Peer comparison, World Bank WDI. Life expectancy is 2023 (latest available
// for every country in the set); all other columns are 2024.
export const PEERS = [
  { name: 'Japan', code: 'JPN', population: 123975371, gdpPerCapita: 33797, share65: 29.8, lifeExpectancy: 84.0 },
  { name: 'United States', code: 'USA', population: 340003797, gdpPerCapita: 86170, share65: 17.9, lifeExpectancy: 78.4 },
  { name: 'China', code: 'CHN', population: 1408975000, gdpPerCapita: 13293, share65: 14.7, lifeExpectancy: 78.0 },
  { name: 'Germany', code: 'DEU', population: 83516593, gdpPerCapita: 56104, share65: 23.2, lifeExpectancy: 81.0 },
  { name: 'United Kingdom', code: 'GBR', population: 69281000, gdpPerCapita: 53341, share65: 19.5, lifeExpectancy: 81.2 },
  { name: 'France', code: 'FRA', population: 68551653, gdpPerCapita: 46103, share65: 22.2, lifeExpectancy: 82.8 },
  { name: 'South Korea', code: 'KOR', population: 51751065, gdpPerCapita: 36239, share65: 19.3, lifeExpectancy: 83.4 },
  { name: 'World', code: 'WLD', population: 8140897523, gdpPerCapita: 13717, share65: 10.2, lifeExpectancy: 73.3 },
];

export const COMPARE_METRICS = [
  { key: 'gdpPerCapita', label: 'GDP per capita, 2024', format: (v) => '$' + Math.round(v).toLocaleString('en-US') },
  { key: 'share65', label: 'Aged 65+, % of population, 2024', format: (v) => v.toFixed(1) + '%' },
  { key: 'lifeExpectancy', label: 'Life expectancy, years, 2023', format: (v) => v.toFixed(1) + ' yrs' },
  { key: 'population', label: 'Population, 2024', format: (v) => (v / 1e6).toFixed(1) + ' M' },
];
