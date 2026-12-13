# Memorize

Japanese vocabulary flashcards, hosted as a static page on GitHub Pages. Words are loaded live from a Google Sheet.

## Deploy

1. Push to `main` (or `master`).
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions** (once).
3. The **Deploy to GitHub Pages** workflow publishes the site at `https://<you>.github.io/<repo>/`.

## Data

The sheet ID is set as `SHEET_ID` in [index.html](./index.html). Share the sheet as **Anyone with the link → Viewer**, or the page can't read it.

Each tab (sheet) is one study set. Column A is the kanji, B the romaji and C the meaning. There is no header row, so every row with something in column A becomes a card. Edit the sheet in Google Sheets and refresh the page to pick up changes.

The dropdown at the top picks which tab to study (or **All**) and loads it right away. Progress and marks are saved in the browser.

## Run locally

Serve the folder (`python -m http.server`) and open `http://localhost:8000`.

`vendor/xlsx.full.min.js` is [SheetJS](https://sheetjs.com) 0.18.5.
