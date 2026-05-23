/* Digitora — about.js */


/* ── Theme Toggle ── */
(function(){
  var cb = document.getElementById('themeCheckbox');
  var html = document.documentElement;
  if(!cb) return;
  cb.checked = html.getAttribute('data-theme') === 'light';
  cb.addEventListener('change', function(){
    var light = cb.checked;
    html.setAttribute('data-theme', light ? 'light' : 'dark');
    if(typeof window._updateHero3dTheme === 'function') window._updateHero3dTheme();
    if(window._showcaseRenderer) window._showcaseRenderer.setClearColor(light ? 0xDCEEFF : 0x071428, 1);
  });
})();


/* ── Hamburger ── */
(function(){
  var ham = document.getElementById('ham');
  var mob = document.getElementById('mobMenu');
  if(!ham || !mob) return;
  ham.addEventListener('click', function(){
    ham.classList.toggle('open');
    mob.classList.toggle('open');
  });
  mob.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){
      ham.classList.remove('open');
      mob.classList.remove('open');
    });
  });
})();

/* ── Nav Scroll ── */
(function(){
  var nav = document.getElementById('nav');
  if(!nav) return;
  window.addEventListener('scroll', function(){
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, {passive:true});
})();

/* ── Reveal ── */
document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });

/* ─────────────────────────────────────────────────────────────────
   All animations use IntersectionObserver (no external dependency).
   GSAP is used as progressive enhancement only — if it fails to
   load (e.g. in sandboxed previews), everything still works.
───────────────────────────────────────────────────────────────── */

/* ── Theme Toggle ── */
const html = document.documentElement;


/* ── Hamburger menu ── */


/* ── Nav scroll shadow ── */


/* ── Universal scroll reveal (IntersectionObserver — no GSAP needed) ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); } });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ── Timeline stagger reveal ── */
document.querySelectorAll('.tl-item').forEach((item, i) => {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => item.classList.add('in'), i * 130);
        obs.unobserve(item);
      }
    });
  }, { threshold: 0.15 });
  obs.observe(item);
});

/* ── Team card 3D tilt ── */
document.querySelectorAll('.team-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width/2))  / (r.width/2);
    const dy = (e.clientY - (r.top  + r.height/2)) / (r.height/2);
    card.style.transition = 'transform .1s ease, border-color .3s, box-shadow .3s';
    card.style.transform  = `perspective(700px) rotateX(${dy*-5}deg) rotateY(${dx*5}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform .4s cubic-bezier(.4,0,.2,1), border-color .3s, box-shadow .3s';
    card.style.transform  = 'perspective(700px) rotateX(0) rotateY(0) translateY(0)';
  });
});

/* ── Stat count-up (pure JS, no GSAP) ── */
function countUp(el, target, suffix, duration) {
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3); /* ease-out cubic */
    el.textContent = Math.round(target * ease).toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el  = e.target;
    const raw = el.dataset.raw || el.textContent.trim();
    el.dataset.raw = raw; /* cache original */
    if (raw.includes('$') || raw.length < 2) return;
    const num    = parseFloat(raw.replace(/[^0-9.]/g, ''));
    const suffix = raw.replace(/[0-9.]/g, '');
    if (!isNaN(num)) countUp(el, num, suffix, 1800);
    countObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => countObs.observe(el));

/* ── GSAP progressive enhancement (loads only if CDN available) ── */
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  /* Smoother scroll reveals via GSAP when available */
  gsap.utils.toArray('.reveal.in').forEach(el => {
    gsap.from(el, { opacity: 0, y: 24, duration: .7, ease: 'power2.out', overwrite: true });
  });
}