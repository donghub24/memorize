// Copies the web app files into www/ so Capacitor can bundle them into the iOS app.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'www');
const files = ['index.html', 'style.css', 'button.style.css', 'toast.style.css', 'toast.js'];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(out, file));
}
console.log(`Copied ${files.length} files to www/`);
