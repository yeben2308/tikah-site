// בונה את האתר מתיקיית src אל תיקיית dist.  הרצה: node build.mjs
// משתני סביבה: BASE = תחילית נתיב (למשל /tikah), SITE_URL = הכתובת הסופית, NOINDEX=1 = הסתרה ממנועי חיפוש (לכתובת זמנית)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const OUT = path.resolve(process.env.OUT || path.join(ROOT, 'dist'));
const BASE = (process.env.BASE || '').replace(/\/$/, '');
const SITE_URL = (process.env.SITE_URL || 'https://www.tikah.co.il').replace(/\/$/, '');
const SCHOOL = 'תיכון עירוני מקיף קריית חיים';
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');

const MENU = [
  ['בית', '/'], ['אודות', '/אודות/'], ['דבר המנהל', '/דברהמנהלת/'], ['חזון', '/חזון/'],
  ['מגמות', '/מגמות/', [['מידע ונתונים', '/social-studies/']]],
  ['בחירת מגמות', '/בחירתמגמות/'], ['לזכר הנופלים', '/זכרהנופלים/'],
  ['ניהול בי"ס (למורשים)', 'https://eduhaifa365.sharepoint.com/sites/tkh1/management/SitePages/דף הבית.aspx'],
];
// הסדר הוא סדר התצוגה במחשב; המספר האחרון הוא המיקום בנייד
const CARDS = [
  ['בית הספר הוירטואלי', 'https://my.edu.gov.il/', 'card-virtual', 1],
  ['גוגל משרד החינוך', 'https://mail.google.com/a/edu-haifa.org.il', 'card-google', 2],
  ['אופיס 365 משרד החינוך', 'https://myapps.microsoft.com/?whr=haifa365.org.il', 'card-office', 3],
  ['משוב מורים', 'https://web.mashov.info/teachers/login', 'card-mashov-m', 4],
  ['משוב תלמידים והורים', 'https://web.mashov.info/students/login', 'card-mashov-t', 5],
  ['מערכת שעות', 'http://tikah.iscool.co.il/מערכתשעותתיכוןדגןושקד/tabid/116/language/he-IL/Default.aspx', 'card-hours', 6],
];
const MAPS = {
  ld3fe05q: ['32.820475,35.062544', 'מפה: חטיבת דגן, יצחק בן צבי 6'],
  ld3g3vki: ['32.824724,35.068939', 'מפה: הגדוד העברי 48'],
};

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const ext = h => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';
const link = (t, h, cur) => `<a href="${esc(encodeURI(h))}"${ext(h)}${cur === h ? ' aria-current="page"' : ''}>${esc(t)}</a>`;
const menu = cur => MENU.map(([t, h, sub]) => sub
  ? `<li class="has-sub">${link(t, h, cur)}<button class="sub-toggle" aria-expanded="false" aria-label="פתיחת תפריט ${t}"></button><ul>${sub.map(([a, b]) => `<li>${link(a, b, cur)}</li>`).join('')}</ul></li>`
  : `<li>${link(t, h, cur)}</li>`).join('\n      ');
const cards = CARDS.map(([t, h, i, o]) => `<a class="card" style="order:${o}" href="${esc(encodeURI(h))}"${ext(h)}><img src="/img/${i}.webp" alt="" width="343" height="142"><span>${t}</span></a>`).join('\n');
const map = id => `<iframe src="https://www.google.com/maps?q=${MAPS[id][0]}&amp;hl=iw&amp;z=16&amp;output=embed" title="${MAPS[id][1]}" loading="lazy"></iframe>`;
const fill = s => s.replace(/\{\{cards\}\}/, cards).replace(/\{\{map:(\w+)\}\}/g, (_, id) => map(id));
const base = s => BASE ? s.replace(/((?:href|src|action|data-src|data-base)=")\/(?!\/)/g, `$1${BASE}/`).replace(/url\(\//g, `url(${BASE}/`) : s;

const layout = read('layout.html'), footer = read('footer.html');
const index = [], urls = [];
function write(rel, html) {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}
function page(slug, title, body, { robots = process.env.NOINDEX ? '<meta name="robots" content="noindex">' : '' } = {}) {
  const url = slug ? `/${slug}/` : '/';
  const vals = {
    title: `${esc(title)} | ${SCHOOL}`, canonical: SITE_URL + encodeURI(url), robots,
    menu: menu(url), content: fill(body), footer: fill(footer), description: `${esc(title)} - ${SCHOOL}, חיפה`,
  };
  return base(layout.replace(/\{\{(\w+)\}\}/g, (m, k) => k in vals ? vals[k] : m));
}

fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(path.join(SRC, 'static'), OUT, { recursive: true });
for (const f of fs.readdirSync(path.join(SRC, 'pages')).filter(f => f.endsWith('.html'))) {
  const raw = read('pages/' + f).replace(/\r/g, '');
  const [, slug, title] = raw.match(/^<!--\nslug: ?(.*)\ntitle: (.*)\n-->/);
  const body = raw.replace(/^<!--[\s\S]*?-->\n/, '');
  write(path.join(slug, 'index.html'), page(slug, title, body));
  urls.push(slug ? `/${slug}/` : '/');
  const text = fill(body).replace(/<iframe[\s\S]*?<\/iframe>|<svg[\s\S]*?<\/svg>/g, '').replace(/<\/?(?:span|a)\b[^>]*>/g, '').replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  index.push({ u: BASE + (slug ? `/${slug}/` : '/'), t: title, x: text });
}
write('search/index.html', page('search', 'תוצאות חיפוש', read('search.html'), { robots: '<meta name="robots" content="noindex">' }));
write('404.html', page('404', 'העמוד לא נמצא', read('404.html'), { robots: '<meta name="robots" content="noindex">' }));
write('search-index.json', JSON.stringify(index));
write('site.css', base(read('site.css') + read('css-text.css')));
write('site.js', read('site.js'));
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SITE_URL}${encodeURI(u)}</loc></url>`).join('\n')}\n</urlset>\n`);
write('.nojekyll', '');
console.log(`נבנו ${urls.length} עמודים אל ${OUT}`);
