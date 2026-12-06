/* Chuyển ảnh sang WebP, co về chiều rộng mong muốn, dò chất lượng để đạt mục tiêu KB.
   node conv.js <file vao> <file ra .webp> <rong> <KB toi da> */
const sharp = require('sharp');
const fs = require('fs');

const [, , src, out, wArg, kbArg] = process.argv;
const width = parseInt(wArg, 10);
const maxKB = parseInt(kbArg, 10);

(async () => {
  const meta = await sharp(src).metadata();
  let chosen = null;
  for (const q of [86, 82, 78, 74, 70, 66, 62, 58]) {
    const buf = await sharp(src)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: q, effort: 6 })
      .toBuffer();
    chosen = { q, buf };
    if (buf.length / 1024 <= maxKB) break;
  }
  fs.writeFileSync(out, chosen.buf);
  const o = await sharp(chosen.buf).metadata();
  console.log(
    `${src.split(/[\\/]/).pop()}  ${meta.width}x${meta.height} ${Math.round(fs.statSync(src).size / 1024)} KB` +
    `  ->  ${out.split(/[\\/]/).pop()}  ${o.width}x${o.height} ${Math.round(chosen.buf.length / 1024)} KB  (q=${chosen.q})`
  );
})();
