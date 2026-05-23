/* Digitora — contact.js */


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


/* ── Scroll Reveal ── */
/* ── Scroll Reveal ── */
/* Add .in to all reveals immediately so content shows in sandboxed previews */


/* Then use IntersectionObserver for real browser scroll animations */
if (typeof IntersectionObserver !== 'undefined') {
  /* Reset and re-animate for real browsers */
  setTimeout(() => {
    
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '';
          e.target.style.transform = '';
          e.target.classList.add('in');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.05 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  }, 100);
}

/* ── FAQ Accordion ── */
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const open = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!open) item.classList.add('open');
  });
});

/* ── Form Submit (demo — shows success state) ── */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  /* Validate required fields */
  const required = this.querySelectorAll('[required]');
  let valid = true;
  required.forEach(field => {
    if (!field.value.trim()) {
      field.style.borderColor = '#EF4444';
      valid = false;
    } else {
      field.style.borderColor = '';
    }
  });
  if (!valid) return;
  /* Show success state */
  this.style.display = 'none';
  document.getElementById('formSuccess').classList.add('show');
});

/* ── Input focus reset border color ── */
document.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(el => {
  el.addEventListener('input', () => { el.style.borderColor = '' });
});