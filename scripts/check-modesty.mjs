// בדיקת צניעות: אף דף מלבד /photos לא מכיל תמונה או הפניה לתמונה.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, sep } from 'node:path';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const bad = /<img\b|<picture\b|srcset\s*=|background-image|\/img\/|og:image/i;
let fails = 0, checked = 0, photos = 0;
for (const f of walk('dist').filter((p) => p.endsWith('.html'))) {
  const html = readFileSync(f, 'utf8');
  if (f.split(sep).includes('photos')) {
    photos++;
    if (!/noimageindex/.test(html)) { console.error('חסר noimageindex:', f); fails++; }
    continue;
  }
  checked++;
  const m = html.match(bad);
  if (m) { console.error('הפרת צניעות ב', f, '->', m[0]); fails++; }
}
console.log(`בדיקת צניעות: ${checked} דפים נבדקו, ${photos} דפי תמונות, ${fails} הפרות`);
process.exit(fails ? 1 : 0);
