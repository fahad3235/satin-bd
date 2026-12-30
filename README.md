# Satin BD — সাটিন

Offline bilingual (English / বাংলা) guide to satin — the weave, not a fibre — for Bangladesh's garment floors, boutiques and classrooms.

**Live site:** https://fahad3235.github.io/satin-bd/
**Repository:** https://github.com/fahad3235/satin-bd
**Factory run:** #785 (2026-12-29, 16:00 Asia/Dhaka slot)

## Problem

"Satin" on a label or a purchase order does not say what the cloth is made of. Silk charmeuse, polyester satin and cotton sateen behave, wash and price completely differently, yet buyers, students and small factory staff are often handed the weave name alone. This app explains the weave, the types, the cloth maths and the care rules offline, in English and Bangla, with every fact source-labelled.

## Features

1. **Guide** — 8 source-labelled facts: weave-not-fibre, the float that makes the shine, one of three basic weaves, harness count = float length, sateen as the mirror image, Chinese silk origin and the Zaytun/Quanzhou name, satin in Bangladesh's garment trade (company claims labelled as such), and care following the fibre.
2. **Types** — 8 cards (silk charmeuse, polyester satin, cotton sateen, duchess, stretch satin, satin-back crepe, matte satin, acetate satin) with search, fibre/weave filter and favourites.
3. **Fabric planner** — pieces × metres/piece × width × GSM → total metres, area, total and per-piece weight, plus optional cost at a user-entered price per metre (no price is bundled).
4. **Weave float model** — 4/5/8-harness float length, simplified model face share, sheen/snag class, and a GSM ↔ oz/yd² converter.
5. **Log** — buy/use/garments-out entries in metres with balance, stored in `localStorage`; future dates rejected.
6. **Quiz** — 8 bilingual questions with persisted best score.
7. **Data** — JSON export, strict validated import, and typed-DELETE erase.

EN/বাংলা toggle is persisted, Bengali digits are used in Bangla mode, and the layout is verified at 1280px and 390px. Zero network requests.

## Stack

Vanilla HTML/CSS/JavaScript. `js/core.js` holds pure data and math (no DOM), `js/app.js` is the UI. No build step, no dependencies, no secrets.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/satin-bd.git
cd satin-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Testing

```bash
node tests/run-tests.js   # 43 unit tests
node tests/smoke.mjs      # 32 headless-Chromium smoke checks (1280px + 390px)
```

See `TEST_RESULTS.md` for the recorded run.

## Environment

No environment variables. All state is browser `localStorage` (`satin-lang`, `satin-favs`, `satin-log`, `satin-quiz-best`).

## Deployment

GitHub Pages from the `main` branch root. Any static host works; the app is fully offline after first load.

## Limitations

- The float model's face share is a simplified teaching model (float ÷ harness), not a laboratory measurement of any real cloth.
- Bangladesh trade notes come from manufacturers' own pages and a sourcing directory; they are labelled as company claims, not audited figures, and no market size or price is stated.
- Care guidance is general; the garment's own care label and fibre content always win.
- Fabric cost uses only the price the user types; no price is bundled.

## Status

Factory run #785. Neighbouring factory guides cover individual fibres (wool-bd, viscose-bd, polyester-bd, nylon-bd, acrylic-bd, spandex-bd); this is the first weave-structure project — satin the weave across all fibres, including cotton sateen.
