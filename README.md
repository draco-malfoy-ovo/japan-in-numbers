# japan-in-numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/draco-malfoy-ovo/japan-in-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/draco-malfoy-ovo/japan-in-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Japan in Numbers** — a national statistics portal for the world's oldest nation: **20 World Bank series spanning 1960–2024, all 47 prefectures from the 2020 census, and a seven-country peer comparison**, in five themed sections plus a full sources & methods page. Every figure is drawn from official series and labelled with its source and year. A static site: no build step, no dependencies, no network requests — it works the same on desktop and phone.

![All 47 prefectures as a tile map, coloured by population — Census 2020](screenshots/3-prefectures.jpg)

## Highlights

- **Ageing, year by year.** The 65-and-over share is plotted for every one of the 65 years from 1960 to 2024 — it rose in every single year, from 5.7% to 29.8%, the highest share of any country on Earth.
- **All 47 prefectures, one square each.** A tile-grid map (population / five-year change / density) over a complete sortable census table — Tokyo's 14,047,594 down to Tottori's 553,407.
- **A key finding under every chart**, computed from the same data the chart plots — no figure appears without its source and year.
- **The discrepancy is explained, not hidden.** The methods page sets out why the 2020 census count (126,146,099) and the WDI mid-year estimate (126.26 million) differ by 0.09%, and which pages use which.
- **Peers, ranked live.** Japan beside the United States, China, Germany, the United Kingdom, France, South Korea and the world average — pick an indicator and the bars re-rank; a rank strip at the top states Japan's place on each measure (1st of 8 on ageing and longevity, 6th on income per person).
- **Then ⇄ now, one click.** The headline cards flip between 2024 and 1960 — the same measures at both ends of the story — and the population page derives the dependency ratios from the age shares it plots: 50.7 older people per 100 working-age adults in 2024, against 8.9 in 1960.
- **Fully interactive, fully offline.** Hoverable charts, switchable ranges and measures, sortable tables; the whole site is hand-written HTML/CSS/JS with zero dependencies.

## Data sources

| Dataset | Publisher | Coverage | Used on |
|---|---|---|---|
| World Development Indicators | World Bank | 20 series (SP.POP.TOTL, SP.POP.65UP.TO.ZS, NY.GDP.PCAP.CD, …), 1960–2024 | Overview, Population & ageing, Economy, Japan & the world |
| Population Census 2020 | Statistics Bureau of Japan | All 47 prefectures, counted 1 October 2020 | Population & ageing, Prefectures |

Retrieved 26 November 2026. The WDI compiles Japan's official statistics (Statistics Bureau, Bank of Japan, Cabinet Office) with UN Population Division estimates; the census is Japan's own door-to-door count.

## The sections

![Overview — headline indicators and the population curve, 1960–2024](screenshots/1-overview.jpg)

![Population & ageing — the age-structure chart, 1960–2024](screenshots/2-population.jpg)

![Japan & the world — ranked peer comparison](screenshots/4-compare.jpg)

Five themed sections — **Overview**, **Population & ageing**, **Prefectures**, **Economy**, **Japan & the world** — plus **Sources & methods**, where every series is listed with its code and coverage.

More views: the [economy page](readme-assets/3-economy.jpg) and the [comparison page on a phone](readme-assets/4-compare-phone.jpg).

## Run it

```sh
node serve.ts
```

then open http://localhost:8080

---

<sub>Entered on [make.fun](https://make.fun?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
