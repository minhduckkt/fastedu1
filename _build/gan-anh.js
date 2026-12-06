/* Gắn ảnh hero vào pages.js: trang nào có assets/img/hero-<slug>.webp thì đặt image: tới file đó.
   Chạy: node _build/gan-anh.js   (không đụng mr-duc-founder / ms-mai-founder: ảnh thật) */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const file = path.join(__dirname, 'pages.js');
let src = fs.readFileSync(file, 'utf8');
const KEEP = new Set(['mr-duc-founder', 'ms-mai-founder']);
let n = 0;
src = src.replace(/(slug: '([a-z0-9-]+)'[\s\S]*?\n\s*image: )'[^']*'/g, (m, head, slug) => {
  if (KEEP.has(slug)) return m;
  const rel = `/assets/img/hero-${slug}.webp`;
  if (!fs.existsSync(path.join(ROOT, rel))) return m;
  n++;
  return `${head}'${rel}'`;
});
fs.writeFileSync(file, src, 'utf8');
console.log(`Đã gắn ${n} ảnh hero.`);
