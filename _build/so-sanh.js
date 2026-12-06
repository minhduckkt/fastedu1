const fs = require('fs'), path = require('path');
const REPO = process.argv[2];
const OLD = path.join(REPO, '_build', 'nguon');
const slugs = fs.readdirSync(OLD, { withFileTypes: true })
  .filter(e => e.isDirectory()).map(e => e.name);
slugs.unshift('.');

function stat(file) {
  if (!fs.existsSync(file)) return null;
  const b = fs.readFileSync(file);
  const h = b.toString('utf8');
  const body = (h.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [, h])[1];
  const text = body.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '')
                   .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z#0-9]+;/g, ' ')
                   .replace(/\s+/g, ' ').trim();
  const imgs = h.match(/<img\b[^>]*>/g) || [];
  return {
    kb: b.length / 1024,
    css: (h.match(/<link[^>]+stylesheet[^>]*>/g) || []).length,
    js: (h.match(/<script[^>]+src=/g) || []).length,
    words: text ? text.split(' ').length : 0,
    tel: (h.match(/href="tel:/g) || []).length,
    form: (h.match(/<form/g) || []).length,
    zalo: (h.match(/zalo/gi) || []).length,
    imgs: imgs.length,
    noalt: imgs.filter(t => !/alt="[^"]+"/.test(t)).length,
    bad: (h.match(/href="[^"]*index\.html"/g) || []).length,
    h2: (h.match(/<h2[ >]/g) || []).length,
    ld: (h.match(/application\/ld\+json/g) || []).length
  };
}

const sum = o => ({ ...o });
let O = null, N = null;
const rows = [];
for (const s of slugs) {
  const o = stat(s === '.' ? path.join(OLD, 'index.html') : path.join(OLD, s, 'index.html'));
  const n = stat(s === '.' ? path.join(REPO, 'index.html') : path.join(REPO, s, 'index.html'));
  if (!o || !n) { console.log('bỏ qua', s, !!o, !!n); continue; }
  rows.push([s, o, n]);
  if (!O) { O = sum(o); N = sum(n); }
  else for (const k of Object.keys(o)) { O[k] += o[k]; N[k] += n[k]; }
}

const f = (a, b, unit = '') => `${Math.round(a)}${unit}  →  ${Math.round(b)}${unit}`;
console.log(`Số trang so sánh: ${rows.length}\n`);
console.log('TỔNG CỘNG         CŨ        MỚI');
console.log('-'.repeat(46));
console.log('Dung lượng HTML  ', f(O.kb, N.kb, ' KB'));
console.log('File CSS         ', f(O.css, N.css));
console.log('File JS          ', f(O.js, N.js));
console.log('Chữ đọc được     ', f(O.words, N.words, ' từ'));
console.log('Thẻ H2           ', f(O.h2, N.h2));
console.log('Khối JSON-LD     ', f(O.ld, N.ld));
console.log('Link tel:        ', f(O.tel, N.tel));
console.log('Form             ', f(O.form, N.form));
console.log('Nhắc Zalo        ', f(O.zalo, N.zalo));
console.log('Ảnh              ', f(O.imgs, N.imgs));
console.log('Ảnh thiếu alt    ', f(O.noalt, N.noalt));
console.log('Link .../index.html', f(O.bad, N.bad));
console.log('\nTheo từng trang (KB cũ → KB mới | từ cũ → từ mới):');
for (const [s, o, n] of rows) {
  console.log(`  ${(s === '.' ? '(trang chủ)' : s).padEnd(40)} ${String(Math.round(o.kb)).padStart(4)}→${String(Math.round(n.kb)).padStart(3)} KB   ${String(o.words).padStart(5)}→${String(n.words).padStart(5)} từ`);
}
