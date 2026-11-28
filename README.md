# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/junyi-gh/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/junyi-gh/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealVerdict is a Black Friday deal finder: 15 deals checked one by one on Saturday, November 28, 2026, at
Amazon, Best Buy, Walmart and Target. Every deal shows its product, its store, a link to the product at that
store, its sale price, its usual price, its discount and when its price was checked — and an honest verdict
(a new low, a strong price, or a routine or inflated sale) with the evidence for it. Search and filters by
category, store, discount and verdict all work, the same product is compared across stores on its own page,
and the site is plain static files under `app/` that run with no network request.

## Run it

```sh
node serve.ts
# open http://localhost:8080 — the site, served from app/

mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# hand it in: copies app/ and screenshots/ to out/ and writes out/dossier.json
```

---
<sub>Entered on [make.fun](https://make.fun/?ref=betwaby3&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
