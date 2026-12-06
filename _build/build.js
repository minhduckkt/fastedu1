/* Sinh 18 trang con theo hệ thiết kế mới.
   Chạy tại thư mục gốc repo:
     node _build/build.js
   Nội dung lấy từ _build/nguon/<slug>/index.html (bản sao site WordPress cũ),
   cấu hình ở _build/pages.js. Kết quả ghi đè <slug>/index.html ở gốc site.
   ĐỪNG sửa tay các trang con: lần build sau sẽ ghi đè.
*/
const fs = require('fs');
const path = require('path');
const CFG = require('./pages.js');

const REPO = path.resolve(__dirname, '..');
const OUT = REPO;   // trang sinh ra ghi thẳng vào gốc site
const S = CFG.site;

/* ---------------------------------------------------------------- helpers */
const esc = s => String(s).replace(/&(?![a-zA-Z#0-9]+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = s => String(s).replace(/&(?![a-zA-Z#0-9]+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/* Sửa lỗi chính tả / sai lệch có thật trong nội dung gốc.
   CHỈ sửa lỗi hiển nhiên, không đổi nội dung kinh doanh. */
const REPAIRS = [
  // NAP sai: schema và 10 trang khác đều ghi Phường 6
  [/[Pp]hường 9(\s*,?\s*(Thành phố|TP\.?)\s*Vũng Tàu)/g, 'Phường 6$1'],
  // thiếu tên thương hiệu sau chữ "của"
  [/Chương trình học TOEIC của\s*[–-]\s*/g, 'Chương trình học TOEIC của Fast English – '],
  // chủ trương: chỉ Ms. Mai là founder, Mr. Đức là giảng viên
  [/Founder Fast English Center/g, 'Giảng viên Fast English Center'],
  [/Mr\.?\s*Du?ức?\s*[–-]\s*Founder/gi, 'Mr. Đức – Giảng viên'],
  // Câu gốc ghi "tôi và em gái tôi cùng tạo nên trung tâm" — trái với chủ trương
  // chỉ Ms. Mai là founder. Đổi thành vai trò đồng hành. CẦN CHỦ TRUNG TÂM DUYỆT CÂU NÀY.
  [/Bước tiến này đã thúc đẩy tôi và em gái của mình,\s*Ms\.?\s*Mai,\s*tạo nên/g,
   'Bước tiến này cũng là lý do tôi đồng hành cùng em gái của mình, Ms. Mai, khi cô sáng lập'],
];
function repair(t) {
  for (const [re, to] of REPAIRS) t = t.replace(re, to);
  return t;
}

function cleanText(t) {
  return repair(t
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#8211;/g, '–').replace(/&#8212;/g, '—')
    .replace(/&#8217;|&#8216;/g, '’')
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&[a-z]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim());
}

/* ---------------------------------------------- trích nội dung trang cũ */
function extract(slug) {
  const file = path.join(REPO, '_build', 'nguon', slug, 'index.html');   // bản sao trang WordPress cũ
  if (!fs.existsSync(file)) return { blocks: [], imgs: [] };
  let s = fs.readFileSync(file, 'utf8');
  const m = s.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  s = m ? m[1] : s;
  s = s.replace(/<script[\s\S]*?<\/script>/gi, '')
       .replace(/<style[\s\S]*?<\/style>/gi, '')
       .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
       .replace(/<!--[\s\S]*?-->/g, '');

  const blocks = [];
  const re = /<(h[1-6]|p|li|pre)\b([^>]*)>([\s\S]*?)<\/\1>/gi;
  let x;
  while ((x = re.exec(s)) !== null) {
    const tag = x[1].toLowerCase();
    const attrs = x[2] || '';
    // bỏ H1 ẩn mà HTTrack/Astra chèn, và các mục menu
    if (tag === 'h1') continue;
    if (/menu-item|nav|screen-reader/i.test(attrs)) continue;
    const raw = x[3];
    const txt = cleanText(raw);
    if (txt.length < 2) continue;
    blocks.push({ tag, txt, raw });
  }

  const imgs = [];
  const ire = /<img\b[^>]*>/gi;
  while ((x = ire.exec(s)) !== null) {
    const t = x[0];
    let src = (t.match(/\ssrc="([^"]+)"/i) || [, ''])[1];
    if (!src || /^data:/.test(src) || /facebook\.com\/tr/.test(src)) continue;
    if (/cropped-Fast-English/.test(src)) continue;          // logo header
    if (/s\.w\.org|\/emoji\//i.test(src)) continue;          // emoji của WordPress
    if (/wp-includes|\/plugins\/|spinner|placeholder/i.test(src)) continue;
    if (!/\.(webp|png|jpe?g|gif)$/i.test(src)) continue;     // chỉ nhận ảnh thật
    src = src.replace(/^\.\.\//, '/').replace(/^(?!\/|https?:)/, '/');
    const w = (t.match(/\swidth="(\d+)"/i) || [, ''])[1];
    const h = (t.match(/\sheight="(\d+)"/i) || [, ''])[1];
    imgs.push({ src, w, h });
  }
  return { blocks, imgs };
}

/* dọn trùng lặp liên tiếp + bỏ các khối rác của theme */
function tidy(blocks) {
  const seen = new Set();
  const out = [];
  const junk = /^(TRANG CHỦ|LIÊN HỆ|THÔNG TIN|TOEIC|Menu|Previous|Next|Đăng ký|TÌM HIỂU THÊM|Facebook|Twitter|Youtube|Go to slide.*)$/i;
  for (const b of blocks) {
    if (junk.test(b.txt)) continue;
    if (/^MS\. MAI|^MR DUC|^Câu hỏi thường gặp$/i.test(b.txt) && b.tag === 'li') continue;
    const key = b.tag + '|' + b.txt;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(b);
  }
  return out;
}

/* li đứng trước p => thực chất là tiêu đề nhỏ, nâng lên h3 */
function renderBody(blocks) {
  const html = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const next = blocks[i + 1];
    let { tag, txt } = b;

    if (tag === 'li' && next && next.tag === 'p') tag = 'h3';
    if (tag === 'h4') tag = 'h3';
    if (tag === 'h5' || tag === 'h6') tag = 'h3';
    if (tag === 'pre') tag = 'p';

    if (tag === 'li') {
      // gom các li liên tiếp thành một ul
      const items = [];
      while (i < blocks.length && blocks[i].tag === 'li' &&
             !(blocks[i + 1] && blocks[i + 1].tag === 'p')) {
        items.push(blocks[i].txt); i++;
      }
      i--;
      if (items.length) html.push('<ul>\n' + items.map(t => `  <li>${esc(t)}</li>`).join('\n') + '\n</ul>');
      continue;
    }

    txt = txt.replace(/^(\d+)\.\s*([^:]{3,80}):\s*/, (mm, n, lab) => `<strong>${esc(n)}. ${esc(lab)}:</strong> `);
    if (tag === 'h2' || tag === 'h3') html.push(`<${tag}>${esc(b.txt)}</${tag}>`);
    else html.push(`<p>${txt.startsWith('<strong>') ? txt : esc(txt)}</p>`);
  }
  return html.join('\n');
}

/* ---------------------------------------------------------------- khối chung */
function navHtml(current) {
  const dd = CFG.groups.map(g => `
      <details class="nav-dropdown">
        <summary>${esc(g.label)}</summary>
        <div class="nav-dropdown-panel">
${g.items.map(([href, label]) => `          <a href="${href}"${href === current ? ' aria-current="page"' : ''}>${esc(label)}</a>`).join('\n')}
        </div>
      </details>`).join('\n');
  return `
    <label class="nav-toggle" for="nav-open" aria-label="Mở menu">
      <span></span><span></span><span></span>
    </label>

    <nav class="nav">
      <label class="nav-close" for="nav-open" aria-label="Đóng menu">&times;</label>
      <a href="/">Trang chủ</a>
${dd}
      <a href="/blog/"${String(current).startsWith('/blog/') ? ' aria-current="page"' : ''}>Blog</a>
      <a href="/thong-tin/"${current === '/thong-tin/' ? ' aria-current="page"' : ''}>Về Fast English</a>
      <a href="/cau-hoi-thuong-gap/"${current === '/cau-hoi-thuong-gap/' ? ' aria-current="page"' : ''}>Hỏi đáp</a>
      <a class="nav-cta" href="/lien-he/">Đăng ký học thử</a>
    </nav>`;
}

function header(current) {
  return `<header class="site-header">
  <input class="nav-check" type="checkbox" id="nav-open" aria-hidden="true" tabindex="-1">
  <label class="nav-scrim" for="nav-open" aria-hidden="true"></label>
  <div class="header-inner">
    <a class="brand" href="/">
      <img class="brand-logo" src="/assets/img/fast-english-logo.webp" alt="Logo Fast English Center Vũng Tàu" width="109" height="40">
      <span>
        <span class="brand-name">${esc(S.name)}</span>
        <span class="brand-sub">${esc(S.sub)}</span>
      </span>
    </a>
${navHtml(current)}
  </div>
</header>`;
}

function footer() {
  const col = g => g.items.map(([h, l]) => `          <a href="${h}">${esc(l)}</a>`).join('\n');
  return `<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-kicker">Fast English Center · Everyday Better</div>

    <div class="footer-cta">
      <div>
        <strong>Chưa biết mình nên bắt đầu từ khóa nào?</strong>
        <span>Gọi hotline để được kiểm tra trình độ và tư vấn lộ trình miễn phí.</span>
      </div>
      <a class="button button-primary" href="tel:${S.phoneMaiRaw}">Gọi ${esc(S.phoneMai)}</a>
    </div>

    <div class="footer-main">
      <div class="footer-brand footer-column">
        <span class="footer-logo">
          <img class="footer-logo-img" src="/assets/img/fast-english-logo.webp" alt="Logo Fast English Center" width="98" height="36">
          <span>
            <span class="footer-logo-title">${esc(S.name)}</span>
            <span class="footer-logo-sub">${esc(S.sub)}</span>
          </span>
        </span>
        <p>Dạy kèm tiếng Anh, luyện thi TOEIC 4 kỹ năng và tiếng Anh giao tiếp tại Vũng Tàu. Lớp nhóm dưới 10 học viên, dạy kèm 1–3 người, lộ trình cá nhân hóa.</p>
        <div class="footer-company">
          <strong>Fast Group Company Limited</strong>
          <span>${esc(S.address)}</span>
        </div>
      </div>

      <div class="footer-column">
        <h3>Khóa TOEIC</h3>
        <div class="footer-links">
${col(CFG.groups[0])}
        </div>
      </div>

      <div class="footer-column">
        <h3>Giao tiếp &amp; dạy kèm</h3>
        <div class="footer-links">
${col(CFG.groups[1])}
${col(CFG.groups[2])}
        </div>
      </div>

      <div class="footer-column">
        <div class="footer-contact">
          <div>
            <span>Hotline</span>
            <p><a href="tel:${S.phoneMaiRaw}">${esc(S.phoneMai)}</a> (Ms. Mai)<br><a href="tel:${S.phoneDucRaw}">${esc(S.phoneDuc)}</a> (Mr. Đức)</p>
          </div>
          <div>
            <span>Email</span>
            <p><a href="mailto:${S.email}">${esc(S.email)}</a></p>
          </div>
          <div>
            <span>Kênh liên hệ</span>
            <p><a href="${S.zalo}">Zalo</a> · <a href="${S.facebook}">Facebook</a> · <a href="${S.youtube}">YouTube</a></p>
          </div>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© 2026 Fast English Center — Fast Group Company Limited.</span>
      <span><a href="/blog/">Blog</a> · <a href="/thong-tin/">Về chúng tôi</a> ·<a href="/cau-hoi-thuong-gap/">Hỏi đáp</a> · <a href="/lien-he/">Liên hệ</a></span>
    </div>
  </div>
</footer>`;
}

const FAB = `<div class="fab">
  <a class="fab-call" href="tel:${S.phoneMaiRaw}" aria-label="Gọi ${S.phoneMai}" title="Gọi ${S.phoneMai}">
    <svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>
  </a>
  <a class="fab-zalo" href="${S.zalo}" aria-label="Nhắn Zalo" title="Nhắn Zalo"><span style="font-size:.72rem;font-weight:700">Zalo</span></a>
  <a class="fab-mess" href="${S.messenger}" aria-label="Nhắn Messenger" title="Nhắn Messenger">
    <svg viewBox="0 0 24 24"><path d="M12 2C6.2 2 2 6.3 2 11.4c0 2.9 1.4 5.5 3.6 7.2v3.5l3.3-1.8c.9.3 1.9.4 3.1.4 5.8 0 10-4.3 10-9.3S17.8 2 12 2zm1 12.5-2.6-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7-5.4 5.8z"/></svg>
  </a>
</div>`;

function asideHtml(page) {
  const group = page.asideLinks ? { items: page.asideLinks } : CFG.groups.find(g => g.label === page.group);
  const links = group ? `
      <div class="aside-links">
${group.items.map(([h, l]) => `        <a href="${h}"${h === '/' + page.slug + '/' ? ' aria-current="page"' : ''}>${esc(l)}</a>`).join('\n')}
      </div>` : '';
  return `    <aside class="article-aside">
      <div class="aside-card">
        <h3>Học thử miễn phí</h3>
        <p>Kiểm tra trình độ 30 phút và một buổi học thử thật với giáo viên — miễn phí, trước khi bạn quyết định.</p>
        <a class="button button-primary" href="tel:${S.phoneMaiRaw}">Gọi ${esc(S.phoneMai)}</a>
        <a class="button button-secondary" href="${S.zalo}">Nhắn Zalo</a>
      </div>${links}
    </aside>`;
}

function relatedHtml(page) {
  if (!page.related || !page.related.length) return '';
  const all = CFG.pages;
  const cards = page.related.map(slug => {
    const p = all.find(x => x.slug === slug);
    if (!p) return '';
    return `      <a class="related-card ${p.tone || ''}" href="/${p.slug}/">
        <div class="course-meta">${esc(p.eyebrow || '')}</div>
        <h3>${esc(p.h1)}</h3>
        <p>${esc((p.lead || '').slice(0, 115))}…</p>
      </a>`;
  }).filter(Boolean).join('\n');
  return `<section class="section section-soft">
  <div class="container">
    <div class="section-heading center">
      <span class="kicker">Có thể bạn cần</span>
      <h2>Chương trình liên quan</h2>
    </div>
    <div class="related-grid">
${cards}
    </div>
  </div>
</section>`;
}

const CTA_BAND = `<section class="cta-band">
  <div class="container cta-band-inner">
    <div>
      <h2>Chưa chắc mình hợp khóa nào?</h2>
      <p>Làm bài kiểm tra trình độ 30 phút, nhận lộ trình đề xuất và học thử một buổi — tất cả miễn phí.</p>
    </div>
    <div class="hero-actions">
      <a class="button button-primary" href="tel:${S.phoneMaiRaw}">Gọi ${S.phoneMai}</a>
      <a class="button button-secondary" href="/lien-he/">Để lại thông tin</a>
    </div>
  </div>
</section>`;

/* ----------------------------------------------------------- khối đặc biệt */
function faqHtml(blocks) {
  const items = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (!/^h[2-6]$/.test(b.tag)) continue;
    const q = b.txt.replace(/^\d+\.\s*/, '');
    const answer = [];
    for (let j = i + 1; j < blocks.length && !/^h[2-6]$/.test(blocks[j].tag); j++) {
      answer.push(blocks[j].txt);
    }
    if (!answer.length) continue;
    items.push({ q, a: answer });
  }
  const html = items.map((it, n) => `      <details class="faq-item"${n === 0 ? ' open' : ''}>
        <summary>${esc(it.q)}</summary>
${it.a.map(p => `        <p>${esc(p)}</p>`).join('\n')}
      </details>`).join('\n');
  const schema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map(it => ({
      '@type': 'Question', name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a.join(' ') }
    }))
  };
  return { html: `    <div class="faq-list">\n${html}\n    </div>`, schema, count: items.length };
}

function contactHtml() {
  return `<section class="section">
  <div class="container">
    <div class="contact-layout">
      <div class="form-panel">
        <h3>Thông tin đăng ký</h3>
        <p class="form-sub">Các trường có dấu * là bắt buộc. Trung tâm gọi lại trong ngày.</p>
        <form method="post" action="#">
          <div class="form-grid">
            <div class="field">
              <label for="ten">Họ và tên *</label>
              <input id="ten" name="ten" type="text" required placeholder="Nguyễn Văn A">
            </div>
            <div class="field">
              <label for="sdt">Số điện thoại / Zalo *</label>
              <input id="sdt" name="sdt" type="tel" required placeholder="09xx xxx xxx">
            </div>
            <div class="field">
              <label for="khoa">Chương trình quan tâm</label>
              <select id="khoa" name="khoa">
${CFG.groups.flatMap(g => g.items).map(([, l]) => `                <option>${esc(l)}</option>`).join('\n')}
                <option>Chưa rõ, cần tư vấn</option>
              </select>
            </div>
            <div class="field">
              <label for="trinhdo">Trình độ hiện tại</label>
              <select id="trinhdo" name="trinhdo">
                <option>Mất gốc / mới bắt đầu</option>
                <option>Đã học nhưng chưa thi TOEIC</option>
                <option>Đã có điểm TOEIC dưới 500</option>
                <option>Đã có điểm TOEIC 500–650</option>
                <option>Trên 650, muốn thi 4 kỹ năng</option>
              </select>
            </div>
            <div class="field full">
              <label for="ghichu">Mục tiêu &amp; thời gian rảnh</label>
              <textarea id="ghichu" name="ghichu" placeholder="Ví dụ: cần TOEIC 600 trước tháng 6, rảnh tối thứ 3-5-7"></textarea>
            </div>
          </div>
          <div class="form-actions">
            <button class="button button-primary" type="submit">Gửi đăng ký</button>
            <a class="button button-secondary" href="tel:${S.phoneMaiRaw}">Hoặc gọi ${esc(S.phoneMai)}</a>
          </div>
        </form>
      </div>

      <div class="contact-stack">
        <div class="contact-card">
          <h3>Trung tâm tiếng Anh Fast English</h3>
          <p>${esc(S.address)}</p>
        </div>
        <div class="contact-card">
          <h3>Hotline</h3>
          <p><a href="tel:${S.phoneMaiRaw}">${esc(S.phoneMai)}</a> — Ms. Mai<br><a href="tel:${S.phoneDucRaw}">${esc(S.phoneDuc)}</a> — Mr. Đức</p>
        </div>
        <div class="contact-card">
          <h3>Kênh khác</h3>
          <p><a href="${S.zalo}">Zalo</a> · <a href="${S.messenger}">Messenger</a> · <a href="mailto:${S.email}">${esc(S.email)}</a></p>
        </div>
        <div class="contact-card" style="padding:0;overflow:hidden">
          <iframe class="map-frame" title="Bản đồ đường đi tới Fast English Vũng Tàu" loading="lazy"
            src="https://www.google.com/maps?q=51%20L%C3%AA%20V%C4%83n%20L%E1%BB%99c%2C%20Ph%C6%B0%E1%BB%9Dng%206%2C%20V%C5%A9ng%20T%C3%A0u&output=embed"></iframe>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

/* Hộp "Thông tin khóa học" đặt đầu bài: page.facts = [[nhãn, giá trị], ...] */
function factsHtml(page) {
  if (!page.facts || !page.facts.length) return '';
  return `<dl class="facts">
${page.facts.map(([k, v]) => `  <div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('\n')}
</dl>`;
}

/* Sơ đồ lộ trình: xâu chuỗi các khóa cùng nhóm, đánh dấu khóa đang xem,
   kèm lời gợi ý bước tiếp theo. Cấu hình ở CFG.chains. */
function chainHtml(page) {
  const ch = page.chain && CFG.chains[page.chain];
  if (!ch) return '';
  const idx = ch.steps.findIndex(s => s.slug === page.slug);
  const steps = ch.steps.map((s, i) => {
    const cur = s.slug === page.slug;
    const tag = cur ? 'div' : 'a';
    const href = cur ? '' : ` href="/${s.slug}/"`;
    return `  <li class="path-step${cur ? ' is-current' : ''}">
    <${tag} class="path-link"${href}${cur ? ' aria-current="page"' : ''}>
      <span class="path-num">${i + 1}</span>
      <span class="path-text"><b>${esc(s.label)}</b><em>${esc(s.note)}</em></span>
    </${tag}>
  </li>`;
  }).join('\n');
  let next = '';
  const me = ch.steps[idx];
  const n = me && me.next && ch.steps.find(s => s.slug === me.next);
  if (n) {
    next = `<p class="path-next">Học xong khóa này, bước tiếp theo là <a href="/${n.slug}/">${esc(n.label.replace(/^[^·]+·\s*/, ''))}</a>.</p>`;
  } else if (idx === -1) {
    next = `<p class="path-next">Chưa biết bắt đầu từ chặng nào? Buổi kiểm tra đầu vào miễn phí sẽ xếp bạn vào đúng chặng.</p>`;
  } else if (ch.after) {
    next = `<p class="path-next">${ch.after}</p>`;
  }
  return `<h2>${esc(ch.title)}</h2>
<ol class="path">
${steps}
</ol>
${next}`;
}

function figureHtml(page) {
  if (!page.figure) return '';
  return `<figure class="figure-soft"><img src="${escAttr(page.figure.src)}" alt="${escAttr(page.figure.alt)}" loading="lazy" width="900" height="600"></figure>`;
}

function faqFromList(list) {
  const html = list.map(([q, a], n) => `      <details class="faq-item"${n === 0 ? ' open' : ''}>
        <summary>${esc(q)}</summary>
        ${a}
      </details>`).join('\n');
  const schema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: list.map(([q, a]) => ({
      '@type': 'Question', name: q,
      acceptedAnswer: { '@type': 'Answer', text: cleanText(a) }
    }))
  };
  return { html: `    <div class="faq-list">\n${html}\n    </div>`, schema, count: list.length };
}

/* ---------------------------------------------------------------- sinh trang */
function schemaFor(page, extraSchema) {
  const url = `https://fast.edu.vn/${page.slug}/`;
  const crumbs = [{ name: 'Trang chủ', item: 'https://fast.edu.vn/' },
    ...(page.crumbs || []).map(([h, n]) => ({ name: n, item: 'https://fast.edu.vn' + h })),
    { name: page.h1, item: url }];
  const graph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item }))
    },
    {
      '@type': 'EducationalOrganization',
      '@id': 'https://fast.edu.vn/#organization',
      name: 'Fast English Center',
      alternateName: 'Trung Tâm Tiếng Anh Fast English Vũng Tàu',
      url: 'https://fast.edu.vn/',
      email: S.email,
      telephone: '+84939886989',
      address: { '@type': 'PostalAddress', streetAddress: '51 Lê Văn Lộc, Phường 6', addressLocality: 'Vũng Tàu', addressCountry: 'VN' },
      sameAs: [S.facebook, S.youtube]
    }
  ];
  if (page.post) {
    graph.unshift({
      '@type': 'BlogPosting', headline: page.h1, description: page.desc, url,
      mainEntityOfPage: url, inLanguage: 'vi-VN',
      datePublished: page.post.date, dateModified: page.post.date,
      image: page.image ? 'https://fast.edu.vn' + page.image : undefined,
      author: { '@id': 'https://fast.edu.vn/#organization' },
      publisher: { '@id': 'https://fast.edu.vn/#organization' }
    });
  } else if (page.group) {
    graph.unshift({
      '@type': 'Course', name: page.h1, description: page.desc, url,
      provider: { '@id': 'https://fast.edu.vn/#organization' },
      inLanguage: 'vi-VN'
    });
  }
  const out = [{ '@context': 'https://schema.org', '@graph': graph }];
  if (extraSchema) out.push(extraSchema);
  return out.map(o => `<script type="application/ld+json">\n${JSON.stringify(o)}\n</script>`).join('\n');
}

function build(page) {
  const url = `/${page.slug}/`;
  let bodyHtml = '';
  let extraSchema = null;
  let imgs = [];
  let faqCount = 0;

  if (page.kind === 'contact') {
    bodyHtml = null;                       // dùng layout riêng
  } else if (page.faqs) {
    const f = faqFromList(page.faqs);
    bodyHtml = (page.body ? page.body.trim() + '\n' : '') + f.html;
    extraSchema = f.schema; faqCount = f.count;
  } else if (page.body) {
    bodyHtml = page.body.trim();
  } else if (page.src) {
    const ex = extract(page.src);
    imgs = ex.imgs;
    const blocks = tidy(ex.blocks);
    if (page.kind === 'faq') {
      const f = faqHtml(blocks);
      bodyHtml = f.html; extraSchema = f.schema; faqCount = f.count;
    } else {
      bodyHtml = renderBody(blocks);
    }
  } else {
    bodyHtml = page.body.trim();
  }

  // Ảnh cũ của WordPress (banner stock có chữ in sẵn) KHÔNG còn tự chèn vào bài.
  // Ảnh minh hoạ đặt tại chỗ đánh dấu <!--hinh--> trong body, lấy từ page.figure.
  if (bodyHtml) {
    bodyHtml = factsHtml(page) + '\n' + bodyHtml.replace('<!--hinh-->', figureHtml(page));
    if (!/<!--hinh-->/.test(page.body || '') && page.figure) bodyHtml += '\n' + figureHtml(page);
    const chain = chainHtml(page);
    if (chain) bodyHtml = bodyHtml.replace('<!--lotrinh-->', chain);
    if (chain && !/<!--lotrinh-->/.test(page.body || '')) bodyHtml += '\n' + chain;
  }

  const heroStyle = page.image ? ` style="--page-image:url('${page.image}')"` : '';
  const main = page.kind === 'contact'
    ? contactHtml()
    : `<section class="section">
  <div class="container article-layout">
    <div class="article-body">
${bodyHtml}
    </div>
${asideHtml(page)}
  </div>
</section>`;

  const html = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${escAttr(page.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="https://fast.edu.vn${url}">

<meta property="og:locale" content="vi_VN">
<meta property="og:type" content="article">
<meta property="og:title" content="${escAttr(page.title)}">
<meta property="og:description" content="${escAttr(page.desc)}">
<meta property="og:url" content="https://fast.edu.vn${url}">
<meta property="og:site_name" content="Fast English Center">
${page.image ? `<meta property="og:image" content="https://fast.edu.vn${page.image}">` : ''}

<link rel="icon" href="/favicon.ico?v=2" sizes="any">
<link rel="icon" type="image/png" sizes="96x96" href="/favicon.png?v=2">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css">

${schemaFor(page, extraSchema)}
</head>

<body>

${header(url)}

<section class="page-hero ${page.tone}"${heroStyle}>
  <div class="container page-hero-inner">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Trang chủ</a><span>›</span>${(page.crumbs || []).map(([h, n]) => `<a href="${h}">${esc(n)}</a><span>›</span>`).join('')}<span>${esc(page.h1)}</span>
    </nav>
    <span class="eyebrow">${esc(page.eyebrow)}</span>
    <h1>${esc(page.h1)}</h1>
    <p class="lead">${esc(page.lead)}</p>
    <div class="hero-actions">
      <a class="button button-primary" href="/lien-he/">Đăng ký học thử miễn phí</a>
      <a class="button button-secondary" href="tel:${S.phoneMaiRaw}">Gọi ${esc(S.phoneMai)}</a>
    </div>
  </div>
</section>

${main}

${relatedHtml(page)}

${CTA_BAND}

${footer()}

${FAB}

</body>
</html>
`;

  const dir = path.join(OUT, page.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');

  // thống kê
  const text = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '')
                   .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return {
    slug: page.slug,
    kb: Math.round(Buffer.byteLength(html, 'utf8') / 1024 * 10) / 10,
    words: text.split(' ').length,
    h2: (html.match(/<h2[ >]/g) || []).length,
    h3: (html.match(/<h3[ >]/g) || []).length,
    imgs: (html.match(/<img[ >]/g) || []).length,
    faq: faqCount,
    source: page.src ? 'trang cũ' : (page.kind === 'contact' ? 'dựng mới' : 'VIẾT MỚI')
  };
}

/* ------------------------------------------------------------------- blog
   Bài viết ở _build/blog/*.js. Mỗi file xuất { topic: {id,label,intro}, posts: [...] }.
   Bài: { slug, title, desc, h1, lead, image, courses: [slug khóa học], body } */
const BLOG_DIR = path.join(__dirname, 'blog');
const BLOG_DATE = '2026-12-06';
const blogTopics = fs.existsSync(BLOG_DIR)
  ? fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.js')).sort().map(f => require(path.join(BLOG_DIR, f)))
  : [];
const allPosts = blogTopics.flatMap(t => t.posts.map(p => ({ ...p, topic: t.topic })));

function postCard(p) {
  return `      <a class="related-card" href="/blog/${p.slug}/">
        <div class="course-meta">${esc(p.topic.label)}</div>
        <h3>${esc(p.h1)}</h3>
        <p>${esc(p.lead.length > 125 ? p.lead.slice(0, 122).replace(/\s\S*$/, '') + '…' : p.lead)}</p>
      </a>`;
}

function postPage(p) {
  const same = allPosts.filter(x => x.topic.id === p.topic.id && x.slug !== p.slug);
  const more = same.length ? `
<h2>Đọc tiếp cùng chủ đề</h2>
<ul class="post-more">
${same.map(x => `<li><a href="/blog/${x.slug}/">${esc(x.h1)}</a></li>`).join('\n')}
</ul>` : '';
  return {
    slug: 'blog/' + p.slug, tone: p.tone || 't-canban',
    title: p.title, desc: p.desc, h1: p.h1, lead: p.lead,
    eyebrow: 'Blog · ' + p.topic.label,
    image: p.image, crumbs: [['/blog/', 'Blog']],
    figure: p.figure || (() => {
      const b = (p.image || '').replace('/hero-', '/body-');
      return b && fs.existsSync(path.join(REPO, b)) ? { src: b, alt: 'Minh hoạ: ' + p.h1.split(':')[0] } : null;
    })(),
    post: { date: p.date || BLOG_DATE },
    related: p.courses,
    asideLinks: same.slice(0, 6).map(x => [`/blog/${x.slug}/`, x.h1]),
    body: p.body.trim() + '\n' + more
  };
}

function blogIndexPage() {
  const sections = blogTopics.map(t => `
<h2 id="${t.topic.id}">${esc(t.topic.label)}</h2>
<p>${t.topic.intro}</p>
<div class="post-grid">
${t.posts.map(p => postCard({ ...p, topic: t.topic })).join('\n')}
</div>`).join('\n');
  return {
    slug: 'blog', tone: 't-canban',
    title: 'Blog Học Tiếng Anh: TOEIC, Cambridge, Mất Gốc, Học Online | Fast English',
    desc: 'Bài viết từ giáo viên Fast English Vũng Tàu: lộ trình TOEIC 4 kỹ năng, ôn thi Cambridge cho con, lấy lại gốc tiếng Anh và học online 1 kèm 1 trên toàn quốc.',
    h1: 'Blog học tiếng Anh',
    eyebrow: 'Fast English · Góc chia sẻ',
    lead: 'Kinh nghiệm học và ôn thi từ lớp học thật: TOEIC 4 kỹ năng, Cambridge cho học sinh, lấy lại gốc tiếng Anh và học online cùng giáo viên.',
    image: '/assets/img/hero-toeic.webp',
    asideLinks: blogTopics.map(t => [`/blog/#${t.topic.id}`, t.topic.label]),
    body: `<p>Mỗi bài trả lời một câu hỏi mà học viên và phụ huynh hay hỏi giáo viên Fast English. Đọc theo chủ đề bên dưới, hoặc gọi ${CFG.site.phoneMai} nếu bạn muốn được tư vấn trực tiếp.</p>
<nav class="post-toc">${blogTopics.map(t => `<a href="#${t.topic.id}">${esc(t.topic.label)} (${t.posts.length})</a>`).join('')}</nav>
${sections}`
  };
}

/* ------------------------------------------------------------------- chạy */
const blogPages = allPosts.length ? [blogIndexPage(), ...allPosts.map(postPage)] : [];
const known = new Set(CFG.pages.map(p => p.slug));
for (const p of allPosts) for (const c of p.courses || []) if (!known.has(c)) console.warn('!! khóa không tồn tại:', p.slug, c);
const rows = [...CFG.pages, ...blogPages].map(build);

/* sitemap.xml sinh lại mỗi lần build */
const sm = [['/', '1.0'], ...CFG.pages.map(p => [`/${p.slug}/`, '0.8']), ...blogPages.map(p => [`/${p.slug}/`, p.slug === 'blog' ? '0.7' : '0.6'])];
fs.writeFileSync(path.join(REPO, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sm.map(([u, pr]) => `  <url><loc>https://fast.edu.vn${u}</loc><lastmod>${BLOG_DATE}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`, 'utf8');
console.log('slug'.padEnd(40), 'KB'.padStart(6), 'từ'.padStart(6), 'h2'.padStart(4), 'h3'.padStart(4), 'ảnh'.padStart(4), '  nguồn');
console.log('-'.repeat(86));
for (const r of rows) {
  console.log(r.slug.padEnd(40), String(r.kb).padStart(6), String(r.words).padStart(6),
              String(r.h2).padStart(4), String(r.h3).padStart(4), String(r.imgs).padStart(4),
              '  ' + r.source + (r.faq ? `  (${r.faq} câu FAQ)` : ''));
}
console.log('-'.repeat(86));
console.log(`Đã sinh ${rows.length} trang vào gốc site (${allPosts.length} bài blog) + sitemap.xml ${sm.length} URL`);
