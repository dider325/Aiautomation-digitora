/* Digitora — pricing.js */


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

/* ── Theme Toggle ── */
const html = document.documentElement;


/* ── Hamburger ── */


/* ── Nav scroll shadow ── */


/* ── Scroll Reveal (pure IntersectionObserver — no GSAP needed) ── */
/* Reveal — always visible */


/* ── Billing Toggle (Monthly / Annual) ── */
const btns   = document.querySelectorAll('.bill-opt');
const body   = document.body;
btns.forEach(btn => {
  btn.addEventListener('click', () => {
    btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (btn.dataset.period === 'annual') {
      body.classList.add('billing-annual');
    } else {
      body.classList.remove('billing-annual');
    }
  });
});

/* ── FAQ Accordion ── */
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const open = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!open) item.classList.add('open');
  });
});