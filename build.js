// Pre-renders index.html and ar.html from default-data.js and site.js. Run after changing either: node build.js
const fs = require('fs'), crypto = require('crypto'), path = require('path');
process.chdir(__dirname);
global.window = globalThis;
require('./default-data.js'); require('./site.js');
const files = ['default-data.js', 'site.js', 'site.css', 'load-site.js', 'cv.js'];
const v = crypto.createHash('sha1').update(files.map(f => fs.readFileSync(f, 'utf8').replace(/\?v=\w+/g, '')).join('')).digest('hex').slice(0, 8);
const stamp = s => s.replace(/\?v=\w+/g, '?v=' + v);
fs.writeFileSync('site.js', stamp(fs.readFileSync('site.js', 'utf8')));
fs.writeFileSync('admin.html', stamp(fs.readFileSync('admin.html', 'utf8')));
for (const [file, lang] of [['index.html', 'en'], ['ar.html', 'ar']]) {
  const h = fs.readFileSync(file, 'utf8'), a = h.indexOf('<div id="app">') + 14, b = h.lastIndexOf('</div>\n<script src="default-data.js');
  if (a < 14 || b < 0) throw new Error('markers not found in ' + file);
  fs.writeFileSync(file, stamp(h.slice(0, a) + SITE.render(JSON.parse(JSON.stringify(DEFAULT_DATA)), lang) + h.slice(b)));
}
console.log('built', v);
