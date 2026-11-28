# Bargain Beacon

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/longd487/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/longd487/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday deal finder for the make.fun bounty
[`black-friday-deal-finder-01`](https://make.fun/bounty/black-friday-deal-finder-01): a static site
of 49 real Black Friday and Cyber Monday deals, each with its product, store, store link, sale
price, usual price, discount and the time its price was checked — plus an honest verdict on
whether it is really a deal.

## What it is

- **49 deals** across 19 categories and 12 stores, all read on Nov 28, 2026 (about 01:00 UTC)
  from deals sources that name the store and the price (The Shortcut, CNN Underscored,
  Wirecutter, Benzinga, TechRadar, USA Today and others).
- **A verdict on every deal** — *New low*, *Strong price* or *Routine sale* — with the evidence
  written on the deal, so a shopper can tell a true low from a routine markdown.
- **Search and filters that work** — by text, category, store and minimum discount — with
  sorting (best deals first, biggest discount, price, name) and a shareable filtered view
  via the address bar.
- **A detail page for every deal**, including a same-product price comparison across stores
  where a source showed one (AirPods Pro 3, Switch 2 bundle, Apple Watch Series 12).
- **Static files only** — `app/` runs from any static server with no network request; every
  deal lives in the site's own `app/data.js`.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library.

## License

MIT. See `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
