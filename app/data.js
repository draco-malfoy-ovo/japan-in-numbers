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

// ---------------------------------------------------------------------------
// Added for the second submission: annual WDI series and the full
// 47-prefecture census table. Every figure below traces to the same two
// sources as the rest of the site; nothing above this line was changed.

// Population aged 65 and over, % of total, every year 1960–2024
// (SP.POP.65UP.TO.ZS). The annual companion to AGE_STRUCTURE: the share
// has risen every single year in the series.
export const SHARE65_ANNUAL = [
  [1960, 5.74], [1961, 5.85], [1962, 5.95], [1963, 6.07], [1964, 6.19],
  [1965, 6.33], [1966, 6.5], [1967, 6.69], [1968, 6.83], [1969, 6.95],
  [1970, 7.06], [1971, 7.2], [1972, 7.39], [1973, 7.57], [1974, 7.74],
  [1975, 7.92], [1976, 8.13], [1977, 8.36], [1978, 8.6], [1979, 8.84],
  [1980, 9.07], [1981, 9.3], [1982, 9.54], [1983, 9.76], [1984, 10.03],
  [1985, 10.35], [1986, 10.64], [1987, 10.96], [1988, 11.31], [1989, 11.71],
  [1990, 12.16], [1991, 12.64], [1992, 13.15], [1993, 13.65], [1994, 14.15],
  [1995, 14.66], [1996, 15.2], [1997, 15.76], [1998, 16.32], [1999, 16.87],
  [2000, 17.44], [2001, 18.03], [2002, 18.6], [2003, 19.09], [2004, 19.62],
  [2005, 20.28], [2006, 20.98], [2007, 21.63], [2008, 22.25], [2009, 22.76],
  [2010, 23.1], [2011, 23.65], [2012, 24.51], [2013, 25.41], [2014, 26.23],
  [2015, 26.92], [2016, 27.51], [2017, 27.98], [2018, 28.35], [2019, 28.63],
  [2020, 28.92], [2021, 29.22], [2022, 29.4], [2023, 29.56], [2024, 29.78]
];

// Unemployment rate, modelled ILO estimate, % of the labour force,
// every year 1991–2024 (SL.UEM.TOTL.ZS, the series' full span).
export const UNEMPLOYMENT_ANNUAL = [
  [1991, 2.06], [1992, 2.16], [1993, 2.54], [1994, 2.89], [1995, 3.15],
  [1996, 3.38], [1997, 3.37], [1998, 4.08], [1999, 4.68], [2000, 4.75],
  [2001, 5.02], [2002, 5.39], [2003, 5.25], [2004, 4.73], [2005, 4.45],
  [2006, 4.19], [2007, 3.89], [2008, 4], [2009, 5.07], [2010, 5.1],
  [2011, 4.55], [2012, 4.36], [2013, 4.04], [2014, 3.59], [2015, 3.39],
  [2016, 3.13], [2017, 2.82], [2018, 2.47], [2019, 2.35], [2020, 2.81],
  [2021, 2.81], [2022, 2.61], [2023, 2.6], [2024, 2.5]
];

// All 47 prefectures, Population Census, 1 October 2020: population,
// residents per km², and population change against the 2015 census (%).
// col/row/code place each prefecture on the tile-grid map (a schematic:
// one square per prefecture, laid out roughly where it sits in Japan).
export const PREFECTURES_ALL = [
  { name: 'Tokyo', code: 'TKY', col: 7, row: 7, population: 14047594, density: 6403, change: 3.95 },
  { name: 'Kanagawa', code: 'KNG', col: 6, row: 7, population: 9237337, density: 3823, change: 1.21 },
  { name: 'Osaka', code: 'OSK', col: 2, row: 7, population: 8837685, density: 4638, change: -0.01 },
  { name: 'Aichi', code: 'AIC', col: 5, row: 6, population: 7542415, density: 1458, change: 0.78 },
  { name: 'Saitama', code: 'STM', col: 7, row: 6, population: 7344765, density: 1934, change: 1.15 },
  { name: 'Chiba', code: 'CHB', col: 8, row: 6, population: 6284480, density: 1218, change: 0.97 },
  { name: 'Hyogo', code: 'HYG', col: 2, row: 6, population: 5465002, density: 651, change: -1.30 },
  { name: 'Hokkaido', code: 'HOK', col: 8, row: 0, population: 5224614, density: 63, change: -2.95 },
  { name: 'Fukuoka', code: 'FKO', col: 1, row: 10, population: 5135214, density: 1030, change: 0.63 },
  { name: 'Shizuoka', code: 'SZO', col: 5, row: 7, population: 3633202, density: 467, change: -1.84 },
  { name: 'Ibaraki', code: 'IBR', col: 8, row: 5, population: 2867009, density: 470, change: -1.74 },
  { name: 'Hiroshima', code: 'HRS', col: 0, row: 7, population: 2799702, density: 330, change: -1.59 },
  { name: 'Kyoto', code: 'KYT', col: 3, row: 6, population: 2578087, density: 559, change: -1.23 },
  { name: 'Miyagi', code: 'MYG', col: 7, row: 3, population: 2301996, density: 316, change: -1.38 },
  { name: 'Niigata', code: 'NGT', col: 5, row: 4, population: 2201272, density: 175, change: -4.50 },
  { name: 'Nagano', code: 'NGN', col: 5, row: 5, population: 2048011, density: 151, change: -2.46 },
  { name: 'Gifu', code: 'GIF', col: 4, row: 5, population: 1978742, density: 186, change: -2.65 },
  { name: 'Gunma', code: 'GNM', col: 6, row: 5, population: 1939110, density: 305, change: -1.74 },
  { name: 'Tochigi', code: 'TCG', col: 7, row: 5, population: 1933146, density: 302, change: -2.10 },
  { name: 'Okayama', code: 'OKY', col: 1, row: 7, population: 1888432, density: 265, change: -1.76 },
  { name: 'Fukushima', code: 'FKS', col: 7, row: 4, population: 1833152, density: 133, change: -4.20 },
  { name: 'Mie', code: 'MIE', col: 4, row: 7, population: 1770254, density: 307, change: -2.51 },
  { name: 'Kumamoto', code: 'KUM', col: 1, row: 11, population: 1738301, density: 235, change: -2.72 },
  { name: 'Kagoshima', code: 'KGS', col: 1, row: 12, population: 1588256, density: 173, change: -3.67 },
  { name: 'Okinawa', code: 'OKN', col: 0, row: 12, population: 1467480, density: 643, change: 2.32 },
  { name: 'Shiga', code: 'SHG', col: 4, row: 6, population: 1413610, density: 352, change: 0.03 },
  { name: 'Yamaguchi', code: 'YGC', col: 0, row: 8, population: 1342059, density: 220, change: -4.48 },
  { name: 'Ehime', code: 'EHM', col: 1, row: 8, population: 1334841, density: 235, change: -3.68 },
  { name: 'Nara', code: 'NAR', col: 3, row: 7, population: 1324473, density: 359, change: -2.97 },
  { name: 'Nagasaki', code: 'NGS', col: 0, row: 11, population: 1312317, density: 318, change: -4.75 },
  { name: 'Aomori', code: 'AOM', col: 7, row: 1, population: 1237984, density: 128, change: -5.40 },
  { name: 'Iwate', code: 'IWT', col: 7, row: 2, population: 1210534, density: 79, change: -5.41 },
  { name: 'Ishikawa', code: 'ISK', col: 3, row: 4, population: 1132526, density: 270, change: -1.89 },
  { name: 'Oita', code: 'OIT', col: 2, row: 10, population: 1123852, density: 177, change: -3.67 },
  { name: 'Miyazaki', code: 'MYZ', col: 2, row: 11, population: 1069576, density: 138, change: -3.15 },
  { name: 'Yamagata', code: 'YMG', col: 6, row: 3, population: 1068027, density: 115, change: -4.89 },
  { name: 'Toyama', code: 'TYM', col: 4, row: 4, population: 1034814, density: 244, change: -3.01 },
  { name: 'Akita', code: 'AKT', col: 6, row: 2, population: 959502, density: 82, change: -6.19 },
  { name: 'Kagawa', code: 'KGW', col: 3, row: 8, population: 950244, density: 506, change: -2.71 },
  { name: 'Wakayama', code: 'WKY', col: 2, row: 8, population: 922584, density: 195, change: -4.28 },
  { name: 'Yamanashi', code: 'YMN', col: 6, row: 6, population: 809974, density: 332, change: -3.02 },
  { name: 'Saga', code: 'SAG', col: 0, row: 10, population: 811442, density: 181, change: -2.62 },
  { name: 'Fukui', code: 'FKI', col: 3, row: 5, population: 766863, density: 183, change: -2.57 },
  { name: 'Tokushima', code: 'TKS', col: 4, row: 8, population: 719559, density: 174, change: -4.83 },
  { name: 'Kochi', code: 'KCH', col: 2, row: 9, population: 691527, density: 97, change: -5.07 },
  { name: 'Shimane', code: 'SMN', col: 0, row: 6, population: 671126, density: 100, change: -3.32 },
  { name: 'Tottori', code: 'TTR', col: 1, row: 6, population: 553407, density: 158, change: -3.53 },
];
