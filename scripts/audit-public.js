import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const files = ['public/index.html', 'public/auth.html', 'public/css/styles.css', 'public/js/main.js', 'public/js/auth.js', 'public/assets/logo-symbol.png'];
const fail = (message) => { console.error(`AUDIT FAIL: ${message}`); process.exitCode = 1; };

for (const relative of files) {
  const absolute = path.join(root, relative);
  if (!fs.existsSync(absolute) || fs.statSync(absolute).size === 0) fail(`${relative} está ausente ou vazio`);
}

for (const htmlFile of ['public/index.html', 'public/auth.html']) {
  const html = fs.readFileSync(path.join(root, htmlFile), 'utf8');
  if (!html.includes('rel="icon"')) fail(`${htmlFile} não referencia o favicon`);
  for (const match of html.matchAll(/(?:href|src)="(\/[^\"]+)"/g)) {
    const asset = match[1];
    if (/\.(css|js|png|jpg|jpeg|webp)$/.test(asset)) {
      const absolute = path.join(root, 'public', asset.slice(1));
      if (!fs.existsSync(absolute) || fs.statSync(absolute).size === 0) fail(`${htmlFile} referencia asset inexistente: ${asset}`);
    }
  }
}

const css = fs.readFileSync(path.join(root, 'public/css/styles.css'), 'utf8');
for (const selector of ['.site-header', '.hero', '.units-grid', '.auth-card']) {
  if (!css.includes(selector)) fail(`CSS não contém o seletor essencial ${selector}`);
}

if (!process.exitCode) console.log('AUDIT OK: HTML, CSS, JavaScript, favicon e assets verificados.');
