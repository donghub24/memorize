// Converts the .txt vocabulary files into data.xlsx (one sheet per file).
// Line format: "kanji - romaji - meaning". Run with: npm run build:xlsx
const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const root = path.join(__dirname, '..');
const folders = { data: 'vocab', data_bunpo: 'bunpo', data_kanji: 'kanji' };

const workbook = XLSX.utils.book_new();
for (const [folder, prefix] of Object.entries(folders)) {
  const dir = path.join(root, folder);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.txt'))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  for (const file of files) {
    const rows = fs.readFileSync(path.join(dir, file), 'utf8')
      .split(/\r?\n/)
      .map(line => line.split('-').map(part => part.trim()))
      .filter(parts => parts[0])
      .map(([kanji, romaji = '', meaning = '']) => [kanji, romaji, meaning]);
    const sheet = XLSX.utils.aoa_to_sheet([['kanji', 'romaji', 'meaning'], ...rows]);
    const name = `${prefix}_${path.basename(file, '.txt').replace(/^unit_/, '')}`;
    XLSX.utils.book_append_sheet(workbook, sheet, name);
  }
}

XLSX.writeFile(workbook, path.join(root, 'data.xlsx'));
console.log(`Wrote data.xlsx with ${workbook.SheetNames.length} sheets`);
