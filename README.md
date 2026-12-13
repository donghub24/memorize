# Memorize

Japanese vocabulary flashcards, hosted as a static page on GitHub Pages. Words are loaded from [data.xlsx](./data.xlsx).

## Deploy

1. Push to `main` (or `master`).
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions** (once).
3. The **Deploy to GitHub Pages** workflow publishes the site at `https://<you>.github.io/<repo>/`.

## Data

`data.xlsx` has one sheet per unit (`vocab_*`, `bunpo_*`, `kanji_*`). Each sheet has a header row followed by rows of `kanji | romaji | meaning`. Edit it in Excel and push to update the site.

In the page, open **Select data**, tick the sheets to study, and press **Load**. You can also pick a different `.xlsx` from your device. Progress and marks are saved in the browser.

The `.txt` files in `data/`, `data_bunpo/` and `data_kanji/` are the original source. Regenerate the workbook from them with:

```
npm install
npm run build:xlsx
```

## Run locally

Browsers block `fetch` on `file://`, so serve the folder: `npx serve .` or `python -m http.server`.

`vendor/xlsx.full.min.js` is [SheetJS](https://sheetjs.com), copied from npm with `npm run vendor`.
