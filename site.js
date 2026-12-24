const $ = (s, r = document) => r.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width: 750px)');

// תפריט נייד
const burger = $('.burger'), nav = $('.nav');
function toggle(open) {
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  (open ? $('.close') : burger).focus();
}
burger.addEventListener('click', () => toggle(true));
$('.close').addEventListener('click', () => toggle(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) toggle(false); });
document.addEventListener('click', e => { if (document.body.classList.contains('menu-open') && !nav.contains(e.target) && !burger.contains(e.target)) toggle(false); });
document.querySelectorAll('.sub-toggle').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true')));

// סרטוני רקע: נטענים רק במחשב, רק כשהם נראים, ולא למי שביקש להפחית תנועה
if (!calm && !phone.matches) {
  const io = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else if (v.src) v.pause();
  }));
  document.querySelectorAll('video[data-src]').forEach(v => { v.addEventListener('playing', () => v.classList.add('on'), { once: true }); io.observe(v); });
  // הסרטון הראשי נגלל לאט יותר מהעמוד
  const hero = $('.hero');
  if (hero) {
    const move = () => hero.style.setProperty('--shift', -0.8 * hero.getBoundingClientRect().top + 'px');
    addEventListener('scroll', move, { passive: true }); addEventListener('resize', move); move();
  }
}

// חיפוש בתוך האתר
const list = $('.results-list');
if (list) {
  const q = (new URLSearchParams(location.search).get('q') || '').trim();
  document.querySelectorAll('input[name=q]').forEach(i => { i.value = q; });
  const count = $('.results-count');
  const mark = (el, text) => {
    let i = 0, low = text.toLowerCase(), k = q.toLowerCase(), at;
    while ((at = low.indexOf(k, i)) >= 0) {
      const m = document.createElement('mark'); m.textContent = text.slice(at, at + k.length);
      el.append(text.slice(i, at), m); i = at + k.length;
    }
    el.append(text.slice(i));
  };
  if (!q) count.textContent = 'הקלידו מילה לחיפוש.';
  else fetch($('.results').dataset.base + 'search-index.json').then(r => r.json()).then(all => {
    const k = q.toLowerCase();
    const hits = all.map(p => ({ ...p, s: (p.t.toLowerCase().includes(k) ? 100 : 0) + p.x.toLowerCase().split(k).length - 1 })).filter(p => p.s).sort((a, b) => b.s - a.s);
    count.textContent = hits.length ? `נמצאו ${hits.length} תוצאות עבור "${q}"` : `לא נמצאו תוצאות עבור "${q}"`;
    for (const p of hits) {
      const li = document.createElement('li'), a = document.createElement('a'), d = document.createElement('p');
      a.href = p.u; mark(a, p.t);
      const at = Math.max(0, p.x.toLowerCase().indexOf(k) - 80);
      mark(d, (at ? '…' : '') + p.x.slice(at, at + 260) + (p.x.length > at + 260 ? '…' : ''));
      li.append(a, d); list.append(li);
    }
  }).catch(() => { count.textContent = 'החיפוש אינו זמין כרגע.'; });
}
