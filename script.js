const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');

// Mobile nav toggle
function setNav(open) {
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
hamburger.addEventListener('click', () => setNav(!navLinks.classList.contains('open')));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false); });

// Menu category filter
document.querySelectorAll('.menu-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const category = btn.dataset.filter;
    document.querySelectorAll('.menu-tab').forEach(t => {
      const on = t === btn;
      t.classList.toggle('active', on);
      t.setAttribute('aria-pressed', String(on));
    });
    document.querySelectorAll('.menu-card').forEach(card => {
      card.hidden = !(category === 'all' || card.dataset.category === category);
    });
  });
});

// Close mobile nav after tapping an in-page link (smooth scroll is handled by CSS)
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', () => setNav(false));
});

// Gaborone time (CAT, UTC+2): drives the "Open now" badge and the Wednesday special
function gaboroneNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Gaborone', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false
  }).formatToParts(new Date());
  const get = t => parts.find(p => p.type === t).value;
  return { day: get('weekday'), hour: Number(get('hour')) % 24 };
}

try {
  const { day, hour } = gaboroneNow();
  const hours = { Mon: [7, 19], Tue: [7, 19], Wed: [7, 19], Thu: [7, 19], Fri: [7, 19], Sat: [8, 16] };
  const range = hours[day];
  const open = !!range && hour >= range[0] && hour < range[1];
  const badge = document.getElementById('openStatus');
  badge.classList.toggle('is-closed', !open);
  document.getElementById('openStatusText').textContent = open ? 'Open now' : 'Closed right now';

  if (day === 'Wed') {
    const stew = document.getElementById('stewBadge');
    stew.textContent = 'Today';
    stew.classList.add('is-today');
  }
} catch (_) { /* keep static fallbacks */ }

document.getElementById('year').textContent = new Date().getFullYear();

// Highlight the current section in the nav
const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const spy = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['menu', 'how', 'about'].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });

// Nav turns solid cream once you scroll past the top of the hero
const siteNav = document.getElementById('siteNav');
const onScroll = () => siteNav.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
