const fs = require('fs');
const path = require('path');
const REPO = process.argv[2];
const DIR = REPO;

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!/^(assets|_build|wp-content|wp-includes|thiet-ke-moi|node_modules|\.git|\.claude)$/.test(e.name)) walk(p); }
    else if (e.name === 'index.html') files.push(p);
  }
})(DIR);

let problems = 0;
const seenTitles = new Map();
const seenDescs = new Map();

for (const f of files) {
  const rel = path.relative(REPO, f).replace(/\\/g, '/');
  const h = fs.readFileSync(f, 'utf8');
  const out = [];

  // tiêu đề / mô tả trùng
  const title = (h.match(/<title>([\s\S]*?)<\/title>/) || [, ''])[1].trim();
  const desc = (h.match(/name="description" content="([^"]*)"/) || [, ''])[1].trim();
  if (seenTitles.has(title)) out.push(`TITLE TRÙNG với ${seenTitles.get(title)}`); else seenTitles.set(title, rel);
  if (seenDescs.has(desc)) out.push(`DESC TRÙNG với ${seenDescs.get(desc)}`); else seenDescs.set(desc, rel);
  if (title.length > 65) out.push(`title dài ${title.length} ký tự`);
  if (desc.length > 160) out.push(`description dài ${desc.length} ký tự`);

  // H1
  const h1 = (h.match(/<h1[^>]*>/g) || []).length;
  if (h1 !== 1) out.push(`có ${h1} thẻ H1`);

  // ảnh thiếu alt / file không tồn tại
  for (const tag of h.match(/<img\b[^>]*>/g) || []) {
    if (!/alt="[^"]+"/.test(tag)) out.push(`ảnh thiếu alt: ${(tag.match(/src="([^"]+)"/) || [, '?'])[1]}`);
    const src = (tag.match(/src="([^"]+)"/) || [, ''])[1];
    if (src.startsWith('/')) {
      const p = path.join(REPO, decodeURIComponent(src).replace(/^\//, ''));
      if (!fs.existsSync(p)) { out.push(`ẢNH KHÔNG TỒN TẠI: ${src}`); problems++; }
    }
  }
  // hero image trong style
  for (const m of h.matchAll(/--page-image:url\('([^']+)'\)|--hero-image:url\('([^']+)'\)/g)) {
    const src = m[1] || m[2];
    if (src && src.startsWith('/')) {
      const p = path.join(REPO, decodeURIComponent(src).replace(/^\//, ''));
      if (!fs.existsSync(p)) { out.push(`ẢNH HERO KHÔNG TỒN TẠI: ${src}`); problems++; }
    }
  }

  // link nội bộ
  for (const m of h.matchAll(/href="(\/[^"#?]*)"/g)) {
    const href = m[1];
    if (href.startsWith('/assets/')) {
      const p = path.join(REPO, href.replace(/^\//, ''));
      if (!fs.existsSync(p)) { out.push(`FILE KHÔNG TỒN TẠI: ${href}`); problems++; }
      continue;
    }
    // link tới trang con: phải có bản mới tương ứng
    const slug = href.replace(/^\/|\/$/g, '');
    if (!slug) continue;                       // "/" = trang chủ
    if (/\.[a-z0-9]{2,5}$/i.test(slug)) {      // là file (favicon.ico…)
      if (!fs.existsSync(path.join(REPO, slug))) { out.push(`FILE KHÔNG TỒN TẠI: ${href}`); problems++; }
      continue;
    }
    const newPage = path.join(DIR, slug, 'index.html');
    const oldPage = path.join(REPO, slug, 'index.html');
    if (!fs.existsSync(newPage) && !fs.existsSync(oldPage)) {
      out.push(`LINK HỎNG: ${href}`); problems++;
    } else if (!fs.existsSync(newPage)) {
      out.push(`chưa có bản mới cho: ${href}`);
    }
  }

  // còn sót .html trong link?
  const bad = (h.match(/href="[^"]*index\.html"/g) || []).length;
  if (bad) { out.push(`${bad} link còn .../index.html`); problems++; }

  // tel / zalo / form
  const tel = (h.match(/href="tel:/g) || []).length;
  if (tel === 0) { out.push('KHÔNG có link tel:'); problems++; }

  if (out.length) {
    console.log(`\n## ${rel}`);
    out.forEach(o => console.log('   - ' + o));
  }
}

console.log(`\n${'='.repeat(60)}`);
console.log(`Đã kiểm tra ${files.length} trang. Lỗi nghiêm trọng: ${problems}`);
