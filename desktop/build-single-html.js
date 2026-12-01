// Fabrique « TOLERANCE.html » : tout le jeu (CSS, scripts, Three.js) dans un seul fichier.
// Usage : node desktop/build-single-html.js   (depuis la racine du dépôt)
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
// feuilles de style locales → <style>
html = html.replace(/<link rel="stylesheet" href="(?!https?:)([^"]+)">/g, (m, href) =>
  `<style>/* ${href} */\n${fs.readFileSync(path.join(root, href), 'utf8')}\n</style>`);
// scripts locaux → <script> en ligne
html = html.replace(/<script src="(?!https?:)([^"]+)"><\/script>/g, (m, src) => {
  const code = fs.readFileSync(path.join(root, src), 'utf8').replace(/<\/script/gi, '<\\/script');
  return `<script>/* ${src} */\n${code}\n</script>`;
});
const left = html.match(/<(script|link)[^>]+(src|href)="(?!https?:|data:)[^"]+"/g);
if (left) console.warn('Fichiers non intégrés :', left);
const out = path.join(__dirname, 'TOLERANCE.html');
fs.writeFileSync(out, html);
console.log('OK : ' + out + ' (' + (fs.statSync(out).size / 1048576).toFixed(1) + ' Mo)');
