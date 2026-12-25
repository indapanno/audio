// Список файлов со звуком: index.json. По нему сборка сайта проверяет, что весь звук на месте.
// Запускать после каждого добавления файлов: node make-index.js
'use strict';
const fs = require('fs'), path = require('path');
const files = {};
let total = 0;
fs.readdirSync(__dirname, { withFileTypes: true }).filter(d => d.isDirectory() && /^[a-z0-9_-]+$/.test(d.name)).forEach(d => {
  fs.readdirSync(path.join(__dirname, d.name)).filter(f => /^[a-z0-9_-]+\.mp3$/.test(f))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
    .forEach(f => { const n = fs.statSync(path.join(__dirname, d.name, f)).size; files[d.name + '/' + f] = n; total += n; });
});
fs.writeFileSync(path.join(__dirname, 'index.json'), JSON.stringify({ count: Object.keys(files).length, bytes: total, files }, null, 1) + '\n');
console.log('Файлов: ' + Object.keys(files).length + ', всего ' + (total / 1048576).toFixed(1) + ' МБ из 1024');
