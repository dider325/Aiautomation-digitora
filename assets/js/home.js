/* Digitora — home.js */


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

/*
=======================================================================
  JAVASCRIPT — TABLE OF CONTENTS
=======================================================================
  1.  GSAP Setup           — Register ScrollTrigger plugin
  2.  Theme Toggle         — Dark ↔ Light mode switch
  3.  Hamburger Menu       — Mobile nav open/close
  4.  Nav Scroll Shadow    — Adds shadow to nav on scroll
  5.  Scroll Reveal        — IntersectionObserver fade-in for .reveal
  6.  GSAP Scroll Reveals  — Animated fade+slide-up on scroll
  7.  FAQ Accordion        — Toggle open/close FAQ items
  8.  Feature Card Tilt    — 3D CSS perspective tilt on mousemove
  9.  Stat Count-Up        — GSAP animated number counter
  10. Testimonial Carousel — Auto-slide with dots, arrows, touch, pause
  11. Three.js Hero BG     — Floating particle field behind hero
  12. Three.js Hero 3D     — Animated icosahedron in hero right column
  13. Canvas 2D Workflow   — Live workflow diagram (Showcase section)
  14. Three.js CTA         — Floating particles behind CTA section
=======================================================================
*/

/* ──────────────────────────────────────────────────────────────────
   1. GSAP SETUP
   Register the ScrollTrigger plugin before using it.
   Must be called before any ScrollTrigger instances are created.
────────────────────────────────────────────────────────────────── */
gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────────────────────────────────────────────
   2. THEME TOGGLE — Dark ↔ Light Mode
   -
   How it works:
   - The <html> element has data-theme="dark" by default
   - Clicking the toggle button flips it to "light" or back
   - CSS variables in [data-theme="light"] automatically override
     all colors across the page — no JS color changes needed
   - Three.js canvas backgrounds are updated manually via exposed
     window functions (_updateHero3dTheme, _showcaseRenderer)
   - The toggle ball emoji also switches: 🌙 for dark, ☀️ for light
────────────────────────────────────────────────────────────────── */
const html = document.documentElement;


/* ──────────────────────────────────────────────────────────────────
   3. HAMBURGER MENU — Mobile Navigation
   -
   - Clicking the hamburger toggles .open class on both
     the button (for X animation) and the mobile menu panel
   - Clicking any nav link inside the menu auto-closes it
     so users don't have to manually dismiss it
────────────────────────────────────────────────────────────────── */


/* ──────────────────────────────────────────────────────────────────
   4. NAV SCROLL SHADOW
   Adds .scrolled class to nav when user scrolls past 40px.
   CSS uses this to add box-shadow (defined in #nav.scrolled)
────────────────────────────────────────────────────────────────── */


/* ──────────────────────────────────────────────────────────────────
   5. SCROLL REVEAL — IntersectionObserver
   -
   All elements with class .reveal start hidden (opacity:0, y:30px)
   and fade+slide in when they enter the viewport.
   The IntersectionObserver watches each element and adds .in
   class once it's 10% visible, triggering the CSS transition.
────────────────────────────────────────────────────────────────── */
document.querySelectorAll('.reveal').forEach(el => {
  new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('in');
  }), { threshold: 0.1 }).observe(el);
});

/* ──────────────────────────────────────────────────────────────────
   6. GSAP SCROLL REVEALS
   -
   Additional GSAP-powered reveal for smoother animation control.
   Each .reveal element fades from opacity:0 + y:32px to visible
   when it enters the top 88% of the viewport.
   toggleActions: 'play none none none' = only plays once (forward)
────────────────────────────────────────────────────────────────── */
gsap.utils.toArray('.reveal').forEach(el => {
  gsap.fromTo(el,
    { opacity: 0, y: 32 },
    {
      opacity: 1, y: 0, duration: .8, ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',              /* trigger when element top hits 88% of viewport */
        toggleActions: 'play none none none' /* play once on enter, don't reverse */
      }
    }
  );
});

/* ──────────────────────────────────────────────────────────────────
   7. FAQ ACCORDION
   -
   Each .faq-item has a .faq-q (question, clickable) and .faq-a
   (answer, hidden by max-height:0 in CSS).
   On click: closes all open items first, then opens the clicked
   one (unless it was already open — that closes it).
   The CSS transition on max-height handles the smooth slide.
────────────────────────────────────────────────────────────────── */
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const alreadyOpen = item.classList.contains('open');
    /* Close all FAQ items */
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    /* If it wasn't open before clicking, open it now */
    if (!alreadyOpen) item.classList.add('open');
  });
});

/* ──────────────────────────────────────────────────────────────────
   8. FEATURE CARDS — 3D CSS Tilt on Hover
   -
   On mousemove over each .feat-card:
   - Calculate how far the mouse is from the card's center (dx, dy)
   - Normalize to -1 … +1 range
   - Apply CSS perspective + rotateX/Y to create a 3D tilt effect
   - TILT = 8 controls max tilt degrees (higher = more dramatic)
   On mouseleave: smoothly spring back to flat position
────────────────────────────────────────────────────────────────── */
document.querySelectorAll('.feat-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r    = card.getBoundingClientRect();
    const TILT = 8; /* max rotation in degrees — increase for more effect */
    /* Normalize mouse position: -1 (left/top) to +1 (right/bottom) */
    const dx = (e.clientX - (r.left + r.width/2))  / (r.width/2);
    const dy = (e.clientY - (r.top  + r.height/2)) / (r.height/2);
    card.style.transition = 'transform .12s ease, box-shadow .3s, background .3s';
    card.style.transform  = `perspective(800px) rotateX(${dy*-TILT}deg) rotateY(${dx*TILT}deg) translateZ(5px)`;
  });
  card.addEventListener('mouseleave', () => {
    /* Slower ease-back for smooth spring-return feel */
    card.style.transition = 'transform .45s cubic-bezier(.4,0,.2,1), box-shadow .3s, background .3s';
    card.style.transform  = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0)';
  });
});

/* ──────────────────────────────────────────────────────────────────
   9. STAT NUMBER COUNT-UP (GSAP)
   -
   Each .stat-num element counts up from 0 to its target value
   when it scrolls into view.
   - Reads the raw text content to get the target number + suffix
   - Skips elements with %, ms, or short "+" values (already formatted)
   - Animates a plain object { v } from 0 to target over 2 seconds
   - Updates the DOM on each GSAP tick via onUpdate
────────────────────────────────────────────────────────────────── */
gsap.utils.toArray('.stat-num').forEach(el => {
  const raw = el.textContent.trim();
  ScrollTrigger.create({
    trigger: el, start: 'top 85%', once: true,
    onEnter: () => {
      /* Skip values that aren't plain countable numbers */
      if (raw.includes('.') || raw.includes('%') || raw.includes('ms') || raw.includes('+') && raw.length < 5) return;
      const num    = parseFloat(raw.replace(/[^0-9.]/g, '')); /* extract number */
      const suffix = raw.replace(/[0-9.]/g, '');              /* extract suffix (B, +, etc.) */
      if (!isNaN(num)) {
        gsap.fromTo({ v: 0 }, { v: num, duration: 2, ease: 'power2.out',
          onUpdate() {
            el.textContent = Math.round(this.targets()[0].v).toLocaleString() + suffix;
          }
        });
      }
    }
  });
});

/* ──────────────────────────────────────────────────────────────────
   10. TESTIMONIAL CAROUSEL
   -
   Features:
   - Auto-advances every 4.8 seconds
   - Shows 3 cards on desktop, 2 on tablet, 1 on mobile
   - Prev/Next arrow buttons
   - Animated dot indicators (active dot stretches wider)
   - Touch/swipe support for mobile (40px threshold)
   - Pauses on hover, resumes on mouse leave
   - Rebuilds dot count on window resize

   How goTo() works:
   - Calculates card width = (track width - gaps) / visible count
   - Moves the track left by: current index × (card width + gap)
   - CSS transition handles the smooth slide animation
────────────────────────────────────────────────────────────────── */
(function(){
  const track  = document.getElementById('testiTrack');
  const dotsEl = document.getElementById('testiDots');
  const prev   = document.getElementById('testiPrev');
  const next   = document.getElementById('testiNext');
  if (!track) return;

  const cards = Array.from(track.children), total = cards.length;
  let cur = 0, timer = null;

  /* How many cards to show based on viewport width */
  const vc = () => window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;

  /* Build dot buttons — one per page */
  function buildDots() {
    dotsEl.innerHTML = '';
    const pages = Math.ceil(total / vc());
    for (let i = 0; i < pages; i++) {
      const d = document.createElement('button');
      d.className = 'testi-dot' + (i === 0 ? ' active' : '');
      d.addEventListener('click', () => { goTo(i * vc()); resetTimer(); });
      dotsEl.appendChild(d);
    }
  }

  /* Highlight the correct dot for current page */
  function updateDots() {
    const page = Math.floor(cur / vc());
    dotsEl.querySelectorAll('.testi-dot').forEach((d, i) => d.classList.toggle('active', i === page));
  }

  /* Slide to a specific card index */
  function goTo(idx) {
    const v    = vc();
    const gap  = 24; /* matches CSS gap: 1.5rem ≈ 24px */
    cur        = Math.max(0, Math.min(idx, total - v));
    const w    = track.parentElement.offsetWidth;
    const cardW = (w - gap * (v - 1)) / v;
    track.style.transform = `translateX(-${cur * (cardW + gap)}px)`;
    updateDots();
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(cur >= total - vc() ? 0 : cur + 1), 4800);
  }
  function resetTimer() { startTimer(); }

  /* Arrow buttons */
  prev?.addEventListener('click', () => { goTo(cur - 1); resetTimer(); });
  next?.addEventListener('click', () => { goTo(cur + 1); resetTimer(); });

  /* Swipe/touch support */
  let tx = 0;
  track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const diff = tx - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { goTo(cur + (diff > 0 ? 1 : -1)); resetTimer(); }
  });

  /* Pause auto-advance on hover */
  track.parentElement.addEventListener('mouseenter', () => clearInterval(timer));
  track.parentElement.addEventListener('mouseleave', startTimer);

  /* Initialize */
  buildDots(); goTo(0); startTimer();
  window.addEventListener('resize', () => { buildDots(); goTo(cur); });
})();

/* ──────────────────────────────────────────────────────────────────
   11. THREE.JS — HERO BACKGROUND PARTICLES
   -
   Canvas: #hero-bg (position:absolute, full hero section size)
   Purpose: subtle floating cyan dots behind the hero content
   -
   How it works:
   - Creates N=140 random points scattered across the scene
   - Each point has a random velocity (vel[]) for x and y movement
   - Points bounce off invisible walls at the scene edges
   - Very slow rotation (pts.rotation.z) gives a gentle drift
   - alpha:true keeps the canvas background transparent
     so the page gradient shows through
   -
   Theme: color is always cyan (#0EA5E9) — works on both themes
────────────────────────────────────────────────────────────────── */
(function(){
  const canvas = document.getElementById('hero-bg');
  const renderer = new THREE.WebGLRenderer({canvas, antialias:false, alpha:true});
  renderer.setClearColor(0,0); renderer.setPixelRatio(1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70,1,.1,100);
  camera.position.z = 5;
  function resize() {
    const w = window.innerWidth, h = document.getElementById('hero').offsetHeight || window.innerHeight;
    renderer.setSize(w,h); camera.aspect = w/h; camera.updateProjectionMatrix();
  }
  resize();
  const N=140, pos=new Float32Array(N*3), vel=[];
  for(let i=0;i<N;i++){
    pos[i*3]=(Math.random()-.5)*14; pos[i*3+1]=(Math.random()-.5)*10; pos[i*3+2]=(Math.random()-.5)*6-1;
    vel.push({x:(Math.random()-.5)*.005, y:(Math.random()-.5)*.004});
  }
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0x0EA5E9,size:.04,transparent:true,opacity:.25}));
  scene.add(pts);
  (function tick(){
    requestAnimationFrame(tick);
    for(let i=0;i<N;i++){ pos[i*3]+=vel[i].x; pos[i*3+1]+=vel[i].y; if(Math.abs(pos[i*3])>7)vel[i].x*=-1; if(Math.abs(pos[i*3+1])>5)vel[i].y*=-1; }
    geo.attributes.position.needsUpdate=true; pts.rotation.z+=.0003; renderer.render(scene,camera);
  })();
  window.addEventListener('resize', resize);
})();

/* ──────────────────────────────────────────────────────────────────
   12. THREE.JS — HERO 3D ICOSAHEDRON
   -
   Canvas: #hero-3d (contained inside .hero-visual right column)
   Purpose: main 3D visual — an animated icosahedron with orbital
            rings and floating node spheres
   -
   Structure:
   - grp (THREE.Group)
     ├── Core icosahedron mesh (solid + wireframe overlay)
     ├── r1, r2, r3 — three orbital torus rings at different angles
     └── orbs[] — 4 octahedron nodes orbiting around the core
   -
   Animation (tick loop):
   - grp rotates slowly on Y and X axes
   - Each ring spins on its own axis independently
   - Orbs orbit using cos/sin with individual speeds and angles
   - Two point lights move in sine/cosine paths for dynamic shading
   - Mouse parallax: mouse position slightly tilts the whole group
   -
   Theme awareness:
   - window._updateHero3dTheme() is exposed globally
   - Called on every theme toggle to update material colors/opacity
   - Dark mode: full opacity, high emissive glow
   - Light mode: lower opacity, minimal glow (subtle, not distracting)
────────────────────────────────────────────────────────────────── */
(function(){
  const canvas = document.getElementById('hero-3d');
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
  renderer.setClearColor(0,0);
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48,1,.1,100);
  camera.position.set(0,0,6);

  function resize() {
    const el = canvas.parentElement; if(!el) return;
    const w=el.offsetWidth, h=el.offsetHeight; if(!w||!h) return;
    renderer.setSize(w,h); camera.aspect=w/h; camera.updateProjectionMatrix();
  }
  setTimeout(resize,60);
  window.addEventListener('resize',resize);
  new ResizeObserver(resize).observe(canvas.parentElement||document.body);

  const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

  /* ── LIGHTS ── */
  const ambLight = new THREE.AmbientLight(0x0EA5E9, 0.3);
  scene.add(ambLight);
  const keyLight = new THREE.PointLight(0x0EA5E9, 12, 20);
  keyLight.position.set(4, 3, 4); scene.add(keyLight);
  const fillLight = new THREE.PointLight(0x6366F1, 8, 16);
  fillLight.position.set(-4, -2, 2); scene.add(fillLight);
  const rimLight = new THREE.PointLight(0x38BDF8, 5, 12);
  rimLight.position.set(0, 4, -3); scene.add(rimLight);
  const coreLight = new THREE.PointLight(0x7DD3FC, 15, 6);
  coreLight.position.set(0, 0, 0); scene.add(coreLight);

  const grp = new THREE.Group(); scene.add(grp);

  /* ── LAYER 1: Inner hot core — bright glowing center ── */
  const innerCoreMat = new THREE.MeshPhongMaterial({
    color: 0xFFFFFF, emissive: 0x38BDF8,
    emissiveIntensity: 2.5, shininess: 200,
    transparent: true, opacity: 0.95
  });
  const innerCore = new THREE.Mesh(new THREE.SphereGeometry(0.38, 32, 32), innerCoreMat);
  grp.add(innerCore);

  /* ── LAYER 2: Main sphere — deep blue with fresnel-like edge ── */
  const mainMat = new THREE.MeshPhongMaterial({
    color: 0x0369A1, emissive: 0x0C4A6E,
    emissiveIntensity: 1.2, shininess: 180,
    transparent: true, opacity: 0.88, side: THREE.FrontSide
  });
  const mainSphere = new THREE.Mesh(new THREE.SphereGeometry(1.1, 64, 64), mainMat);
  grp.add(mainSphere);

  /* ── LAYER 3: Hex wireframe overlay ── */
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x38BDF8, wireframe: true,
    transparent: true, opacity: 0.06
  });
  grp.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.13, 4), wireMat));

  /* ── LAYER 4: Outer glow shell ── */
  const glowMat = new THREE.MeshPhongMaterial({
    color: 0x0EA5E9, emissive: 0x0EA5E9,
    emissiveIntensity: 0.4, transparent: true,
    opacity: 0.08, side: THREE.BackSide
  });
  grp.add(new THREE.Mesh(new THREE.SphereGeometry(1.35, 32, 32), glowMat));

  /* ── ORBITAL RINGS — 5 rings at different angles and styles ── */
  function makeRing(radius, tube, color, rx, ry, rz, opacity) {
    const mat = new THREE.MeshBasicMaterial({color, transparent:true, opacity});
    const m = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 16, 200), mat);
    m.rotation.set(rx, ry, rz); grp.add(m); return m;
  }
  const ring1 = makeRing(1.72, 0.014, 0x0EA5E9, Math.PI/2, 0, 0, 0.7);         /* equator */
  const ring2 = makeRing(2.1,  0.010, 0x6366F1, Math.PI/4, 0, Math.PI/5, 0.5); /* tilted */
  const ring3 = makeRing(2.55, 0.007, 0x38BDF8, -Math.PI/3, Math.PI/6, 0, 0.3);/* outer */
  const ring4 = makeRing(1.45, 0.008, 0x818CF8, Math.PI/6, Math.PI/4, 0, 0.35);/* inner tilted */
  const ring5 = makeRing(2.9,  0.005, 0x0EA5E9, Math.PI/2, Math.PI/8, Math.PI/7, 0.15); /* far outer */

  /* ── FLOATING INTEGRATION ICONS — diamonds orbiting ── */
  const ICON_DATA = [
    {r:1.9,  sp:0.65,  c:0x0EA5E9, yo:0.3,  a:0,    scale:1.0},
    {r:2.35, sp:-0.42, c:0x818CF8, yo:-0.5, a:1.2,  scale:0.8},
    {r:2.15, sp:0.88,  c:0x10B981, yo:0.15, a:2.4,  scale:0.9},
    {r:2.7,  sp:-0.68, c:0x38BDF8, yo:0.55, a:3.6,  scale:0.7},
    {r:1.65, sp:0.52,  c:0xF59E0B, yo:-0.2, a:5.1,  scale:0.75},
    {r:2.5,  sp:-0.35, c:0xEC4899, yo:0.4,  a:4.3,  scale:0.65},
  ];

  const iconMats = [];
  const icons = ICON_DATA.map(d => {
    const mat = new THREE.MeshPhongMaterial({
      color: d.c, emissive: d.c, emissiveIntensity: 0.6,
      shininess: 120, transparent: true, opacity: 0.95
    });
    iconMats.push(mat);
    /* Octahedron = diamond shape */
    const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.13 * d.scale, 0), mat);
    grp.add(mesh);
    return {...d, mesh};
  });

  /* ── ENERGY PARTICLES — tiny dots scattered around ── */
  const particleGeo = new THREE.BufferGeometry();
  const pCount = 120;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi   = Math.acos(2 * Math.random() - 1);
    const r     = 1.6 + Math.random() * 1.8;
    pPos[i*3]   = r * Math.sin(phi) * Math.cos(theta);
    pPos[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
    pPos[i*3+2] = r * Math.cos(phi);
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x38BDF8, size: 0.03, transparent: true, opacity: 0.6
  });
  grp.add(new THREE.Points(particleGeo, particleMat));

  /* ── THEME UPDATE ── */
  window._updateHero3dTheme = () => {
    const dark = isDark();
    mainMat.color.setHex(dark ? 0x0369A1 : 0x3B82F6);
    mainMat.emissive.setHex(dark ? 0x0C4A6E : 0x1D4ED8);
    mainMat.emissiveIntensity = dark ? 1.2 : 0.25;
    mainMat.opacity = dark ? 0.88 : 0.6;
    innerCoreMat.emissiveIntensity = dark ? 2.5 : 0.5;
    innerCoreMat.opacity = dark ? 0.95 : 0.5;
    glowMat.opacity = dark ? 0.08 : 0.04;
    wireMat.opacity = dark ? 0.06 : 0.03;
    ambLight.intensity  = dark ? 0.3  : 0.15;
    keyLight.intensity  = dark ? 12   : 3;
    fillLight.intensity = dark ? 8    : 2;
    rimLight.intensity  = dark ? 5    : 1.5;
    coreLight.intensity = dark ? 15   : 4;
    particleMat.opacity = dark ? 0.6  : 0.2;
    iconMats.forEach(m => {
      m.emissiveIntensity = dark ? 0.6 : 0.12;
      m.opacity = dark ? 0.95 : 0.5;
    });
  };
  window._updateHero3dTheme();

  /* ── MOUSE PARALLAX ── */
  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = (e.clientX / innerWidth - 0.5) * 2;
    my = (e.clientY / innerHeight - 0.5) * 2;
  });

  let t = 0;
  (function tick() {
    requestAnimationFrame(tick);
    t += 0.008;

    /* Slow group rotation */
    grp.rotation.y += 0.0025;
    grp.rotation.x += 0.0008;

    /* Inner core pulse */
    const pulse = 0.92 + Math.sin(t * 2.5) * 0.08;
    innerCore.scale.setScalar(pulse);
    innerCoreMat.emissiveIntensity = (isDark() ? 2.5 : 0.5) * (0.85 + Math.sin(t * 2.5) * 0.15);

    /* Rings spin at different speeds */
    ring1.rotation.z += 0.006;
    ring2.rotation.x += 0.004;
    ring3.rotation.y += 0.005;
    ring4.rotation.z -= 0.007;
    ring5.rotation.x -= 0.003;

    /* Icon orbits */
    icons.forEach(o => {
      o.a += o.sp * 0.01;
      o.mesh.position.x = Math.cos(o.a) * o.r;
      o.mesh.position.z = Math.sin(o.a) * o.r;
      o.mesh.position.y = o.yo + Math.sin(t * 1.2 + o.a) * 0.28;
      o.mesh.rotation.x += 0.02;
      o.mesh.rotation.y += 0.03;
    });

    /* Dynamic light movement */
    keyLight.position.x  = Math.sin(t * 0.4) * 5;
    keyLight.position.z  = Math.cos(t * 0.4) * 4;
    fillLight.position.x = Math.cos(t * 0.3) * -5;
    coreLight.intensity  = (isDark() ? 15 : 4) * (0.8 + Math.sin(t * 2) * 0.2);

    /* Mouse parallax */
    grp.rotation.x += (my * 0.012 - grp.rotation.x * 0.15) * 0.08;
    grp.rotation.y += (mx * 0.015 - grp.rotation.y * 0.1)  * 0.06;

    renderer.render(scene, camera);
  })();
})();

/* ──────────────────────────────────────────────────────────────────
   13. CANVAS 2D — LIVE WORKFLOW DIAGRAM (Showcase Section)
   -
   Canvas: #showcase-canvas
   Purpose: shows a realistic AI automation workflow diagram
            with animated data packets flowing between nodes
   -
   WORKFLOW LAYOUT (left → right):
   ┌──────────┐   ┌──────────┐              ┌──────────┐
   │ HubSpot  │   │  Email   │              │          │
   └──────────┘   └──────────┘              │          │
   ┌──────────┐   ┌──────────┐   ┌───────┐  │  Done ✅ │
   │ Webhook  ├──►│ AI Brain ├──►│Sales  │  │          │
   └──────────┘   └──────────┘   └───────┘  │          │
   ┌──────────┐   ┌──────────┐              └──────────┘
   │  Slack   │   │  Notify  │
   └──────────┘   └──────────┘

   NODE TYPES (each has its own color scheme):
   - trigger  : cyan  — entry point of the workflow (Webhook)
   - action   : indigo — reads data from external apps
   - ai       : purple + glow pulse — the AI processing step
   - output   : green — sends results to external services
   - done     : cyan  — marks workflow completion

   ANIMATION:
   - PACKETS[] array: each edge has a traveling dot (t: 0→1 loop)
   - pulseT: drives the AI Brain node's pulsing glow
   - Dashed bezier curves connect nodes (setLineDash)
   - Radial gradient glow behind each packet dot

   RESPONSIVE LAYOUT:
   - layout(W, H) positions nodes as % of canvas size
   - Node card size = canvas_width × 0.16 (capped at 110px)
   - Font size scales with node size
   - Works correctly at any canvas dimensions

   THEME AWARENESS:
   - isDark() checks data-theme attribute on <html>
   - COLORS (dark) and COLORS_LIGHT (light) objects per node type
   - Background color changes on each render frame (no flicker)
────────────────────────────────────────────────────────────────── */
(function(){
  const canvas = document.getElementById('showcase-canvas');
  const ctx    = canvas.getContext('2d');
  const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

  /* Expose for theme toggle */
  window._showcaseRenderer = { setClearColor: () => {} };

  /* ── Node definitions ─────────────────── */
  /*  layout: left→right workflow
      col 0: trigger
      col 1: two parallel inputs
      col 2: AI brain (center)
      col 3: three parallel outputs
      col 4: done
  */
  const NODES = [
    // id, col, row, label, sublabel, icon, type
    { id:0, col:0, row:1, label:'Webhook',   sub:'New Lead',      icon:'⚡', type:'trigger'  },
    { id:1, col:1, row:0, label:'HubSpot',   sub:'Get Contact',   icon:'🔗', type:'action'   },
    { id:2, col:1, row:2, label:'Slack',     sub:'Read Message',  icon:'💬', type:'action'   },
    { id:3, col:2, row:1, label:'AI Brain',  sub:'Classify Lead', icon:'🤖', type:'ai'       },
    { id:4, col:3, row:0, label:'Email',     sub:'Send Welcome',  icon:'📧', type:'output'   },
    { id:5, col:3, row:1, label:'Salesforce',sub:'Create Deal',   icon:'💼', type:'output'   },
    { id:6, col:3, row:2, label:'Notify',    sub:'Slack Alert',   icon:'🔔', type:'output'   },
    { id:7, col:4, row:1, label:'Done',      sub:'Logged ✓',      icon:'✅', type:'done'     },
  ];

  /* ── Connections ──────────────────────── */
  const EDGES = [
    [0,1],[0,2],[1,3],[2,3],
    [3,4],[3,5],[3,6],
    [4,7],[5,7],[6,7],
  ];

  /* ── Animated packets (data flowing) ─── */
  const PACKETS = EDGES.map(([from,to],i) => ({
    from, to, t: (i * 0.18) % 1, speed: 0.004 + Math.random()*0.003
  }));

  /* ── Active node pulse ────────────────── */
  let pulseNode = 3, pulseT = 0;

  /* ── Layout compute — % based, always fits ── */
  function layout(W, H) {
    // Node size: fixed ratio of canvas, capped
    const NW = Math.min(Math.floor(W * 0.16), 110);
    const NH = Math.min(Math.floor(NW * 0.60), 66);

    // 5 columns, 3 rows — place by % of canvas
    const cx = [0.10, 0.28, 0.50, 0.72, 0.90]; // col x positions (% of W)
    const ry = [0.20, 0.50, 0.80];              // row y positions (% of H)

    const pos = {
      0: [cx[0], ry[1]], // Webhook   — col0 mid
      1: [cx[1], ry[0]], // HubSpot   — col1 top
      2: [cx[1], ry[2]], // Slack     — col1 bot
      3: [cx[2], ry[1]], // AI Brain  — col2 mid
      4: [cx[3], ry[0]], // Email     — col3 top
      5: [cx[3], ry[1]], // Salesforce— col3 mid
      6: [cx[3], ry[2]], // Notify    — col3 bot
      7: [cx[4], ry[1]], // Done      — col4 mid
    };

    return {
      nodes: NODES.map(n => ({
        ...n,
        x: pos[n.id][0] * W,
        y: pos[n.id][1] * H,
        NW, NH,
      })),
      NW, NH,
    };
  }

  /* ── Colors by type ───────────────────── */
  const COLORS = {
    trigger: { bg:'#0EA5E9', glow:'rgba(14,165,233,0.5)',  border:'#38BDF8', text:'#fff' },
    action:  { bg:'#1E293B', glow:'rgba(99,102,241,0.35)', border:'#6366F1', text:'#C7D2FE' },
    ai:      { bg:'#4F46E5', glow:'rgba(99,102,241,0.7)',  border:'#818CF8', text:'#fff' },
    output:  { bg:'#0F3A2E', glow:'rgba(16,185,129,0.4)',  border:'#10B981', text:'#6EE7B7' },
    done:    { bg:'#0EA5E9', glow:'rgba(14,165,233,0.45)', border:'#7DD3FC', text:'#fff' },
  };
  const COLORS_LIGHT = {
    trigger: { bg:'#0EA5E9', glow:'rgba(14,165,233,0.3)',  border:'#0284C7', text:'#fff' },
    action:  { bg:'#EEF2FF', glow:'rgba(99,102,241,0.2)',  border:'#6366F1', text:'#3730A3' },
    ai:      { bg:'#4F46E5', glow:'rgba(79,70,229,0.45)',  border:'#6366F1', text:'#fff' },
    output:  { bg:'#ECFDF5', glow:'rgba(16,185,129,0.2)',  border:'#10B981', text:'#065F46' },
    done:    { bg:'#0EA5E9', glow:'rgba(14,165,233,0.3)',  border:'#0284C7', text:'#fff' },
  };

  /* ── Draw rounded rect ────────────────── */
  function roundRect(x,y,w,h,r){
    ctx.beginPath();
    ctx.moveTo(x+r,y); ctx.lineTo(x+w-r,y);
    ctx.arcTo(x+w,y,x+w,y+r,r); ctx.lineTo(x+w,y+h-r);
    ctx.arcTo(x+w,y+h,x+w-r,y+h,r); ctx.lineTo(x+r,y+h);
    ctx.arcTo(x,y+h,x,y+h-r,r); ctx.lineTo(x,y+r);
    ctx.arcTo(x,y,x+r,y,r); ctx.closePath();
  }

  /* ── Draw node ────────────────────────── */
  function drawNode(n, pulse, dark) {
    const NW = n.NW, NH = n.NH, NR = Math.max(8, NW * 0.12);
    const x = n.x - NW/2, y = n.y - NH/2;
    const C = dark ? COLORS[n.type] : COLORS_LIGHT[n.type];
    const fs = Math.max(9, NW * 0.115); // font scale

    /* Glow */
    const glowR = NW * 0.85;
    const glowAlpha = n.type==='ai' ? (0.45 + pulse*0.3) : 0.22;
    const glowColors = {
      trigger: `rgba(14,165,233,${glowAlpha})`,
      action:  `rgba(99,102,241,${glowAlpha})`,
      ai:      `rgba(99,102,241,${glowAlpha})`,
      output:  `rgba(16,185,129,${glowAlpha})`,
      done:    `rgba(14,165,233,${glowAlpha})`,
    };
    const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowR);
    grd.addColorStop(0, glowColors[n.type]);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grd;
    ctx.beginPath(); ctx.arc(n.x, n.y, glowR, 0, Math.PI*2); ctx.fill();

    /* Card */
    roundRect(x, y, NW, NH, NR);
    ctx.fillStyle = dark
      ? (n.type==='ai' ? 'rgba(79,70,229,0.88)' : 'rgba(10,26,55,0.92)')
      : (n.type==='ai' ? 'rgba(79,70,229,0.92)'  : 'rgba(255,255,255,0.94)');
    ctx.fill();

    /* Border */
    roundRect(x, y, NW, NH, NR);
    ctx.strokeStyle = n.type==='ai' && pulse > 0
      ? `rgba(129,140,248,${0.55+pulse*0.45})`
      : C.border + (dark ? '99' : '77');
    ctx.lineWidth = n.type==='ai' ? 1.5 + pulse*0.8 : 1.2;
    ctx.stroke();

    /* Icon */
    ctx.font = `${Math.round(fs * 1.35)}px serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(n.icon, n.x, n.y - NH * 0.16);

    /* Label */
    ctx.font = `bold ${Math.round(fs)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = C.text;
    ctx.fillText(n.label, n.x, n.y + NH * 0.12);

    /* Sub-label */
    ctx.font = `${Math.round(fs * 0.88)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = dark ? 'rgba(148,163,184,0.65)' : 'rgba(100,116,139,0.8)';
    ctx.fillText(n.sub, n.x, n.y + NH * 0.35);
  }

  /* ── Draw curved edge ─────────────────── */
  function drawEdge(from, to, dark) {
    const offX = from.NW / 2;
    const sx = from.x + offX, sy = from.y;
    const ex = to.x   - offX, ey = to.y;
    const dx = ex - sx;
    const cx1 = sx + dx*0.45, cy1 = sy;
    const cx2 = sx + dx*0.55, cy2 = ey;

    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.bezierCurveTo(cx1,cy1, cx2,cy2, ex, ey);
    ctx.strokeStyle = dark ? 'rgba(14,165,233,0.2)' : 'rgba(14,165,233,0.28)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 6]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  /* ── Draw animated packet on edge ───── */
  function drawPacket(from, to, t) {
    const offX = from.NW / 2;
    const sx = from.x + offX, sy = from.y;
    const ex = to.x   - offX, ey = to.y;
    const dx = ex - sx;
    const cx1 = sx + dx*0.45, cy1 = sy;
    const cx2 = sx + dx*0.55, cy2 = ey;
    const mt = 1 - t;
    const px = mt*mt*mt*sx + 3*mt*mt*t*cx1 + 3*mt*t*t*cx2 + t*t*t*ex;
    const py = mt*mt*mt*sy + 3*mt*mt*t*cy1 + 3*mt*t*t*cy2 + t*t*t*ey;

    const g = ctx.createRadialGradient(px, py, 0, px, py, 7);
    g.addColorStop(0, 'rgba(14,165,233,0.9)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI*2); ctx.fill();
  }

  /* ── Draw status badge ────────────────── */
  function drawStatusBadge(dark) {
    const bx=12, by=12, bw=170, bh=32, br=8;
    roundRect(bx,by,bw,bh,br);
    ctx.fillStyle = dark ? 'rgba(10,26,55,0.9)' : 'rgba(255,255,255,0.9)';
    ctx.fill();
    roundRect(bx,by,bw,bh,br);
    ctx.strokeStyle='rgba(16,185,129,0.5)'; ctx.lineWidth=1; ctx.stroke();
    /* pulse dot */
    ctx.fillStyle='#10B981';
    ctx.beginPath(); ctx.arc(bx+14,by+16,4,0,Math.PI*2); ctx.fill();
    ctx.font=`bold 10px "Plus Jakarta Sans",sans-serif`;
    ctx.textAlign='left'; ctx.textBaseline='middle';
    ctx.fillStyle= dark ? '#6EE7B7' : '#065F46';
    ctx.fillText('● Live Execution   3 runs/sec', bx+24, by+16);
  }

  /* ── Main render loop ─────────────────── */
  let animId;
  function render() {
    const dpr = devicePixelRatio || 1;
    const W   = canvas.width  / dpr;
    const H   = canvas.height / dpr;
    const dark = isDark();
    const { nodes } = layout(W, H);
    pulseT += 0.028; if(pulseT > Math.PI*2) pulseT -= Math.PI*2;
    const pulse = (Math.sin(pulseT) + 1) / 2;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, W, H);

    /* bg */
    ctx.fillStyle = dark ? '#071428' : '#F0F7FF';
    ctx.fillRect(0, 0, W, H);

    /* subtle grid */
    ctx.strokeStyle = dark ? 'rgba(14,165,233,0.04)' : 'rgba(14,165,233,0.07)';
    ctx.lineWidth = 1;
    const gs = Math.max(30, W * 0.07);
    for(let x=0; x<W; x+=gs){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke() }
    for(let y=0; y<H; y+=gs){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke() }

    /* edges first (behind nodes) */
    EDGES.forEach(([a,b]) => drawEdge(nodes[a], nodes[b], dark));

    /* animated packets */
    PACKETS.forEach(p => {
      p.t += p.speed; if(p.t > 1) p.t = 0;
      drawPacket(nodes[p.from], nodes[p.to], p.t);
    });

    /* nodes on top */
    nodes.forEach(n => drawNode(n, n.id === 3 ? pulse : 0, dark));

    /* status badge */
    drawStatusBadge(dark);

    ctx.restore();
    animId = requestAnimationFrame(render);
  }

  /* ── Resize ───────────────────────────── */
  function resize() {
    const dpr = devicePixelRatio || 1;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    if(!W || !H) return;
    canvas.width  = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width  = W + 'px';
    canvas.style.height = H + 'px';
  }
  resize();
  new ResizeObserver(() => { cancelAnimationFrame(animId); resize(); render(); }).observe(canvas);
  render();
})();

/* ──────────────────────────────────────────────────────────────────
   CANVAS 2D — DASHBOARD MOCKUP
   Draws a realistic SaaS dashboard UI:
   - Left sidebar with nav icons
   - Top stat cards (4x)
   - Area chart (workflow runs over time)
   - Right panel: recent activity list + donut chart
   - All colors theme-aware (dark/light)
   - Subtle animated elements: chart line draws in, bars pulse
────────────────────────────────────────────────────────────────── */
(function(){
  const canvas = document.getElementById('dashboard-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

  /* ── Resize handler ── */
  function resize() {
    const dpr = devicePixelRatio || 1;
    const W = canvas.offsetWidth, H = canvas.offsetHeight;
    if (!W || !H) return;
    canvas.width  = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width  = W + 'px';
    canvas.style.height = H + 'px';
  }

  /* ── Rounded rect helper ── */
  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x+r, y);
    ctx.lineTo(x+w-r, y);   ctx.arcTo(x+w, y,   x+w, y+r,   r);
    ctx.lineTo(x+w, y+h-r); ctx.arcTo(x+w, y+h, x+w-r, y+h, r);
    ctx.lineTo(x+r, y+h);   ctx.arcTo(x,   y+h, x,   y+h-r, r);
    ctx.lineTo(x, y+r);     ctx.arcTo(x,   y,   x+r, y,     r);
    ctx.closePath();
  }

  /* ── Animation state ── */
  let animT  = 0;     /* global time counter */
  let chartP = 0;     /* chart draw-in progress: 0→1 */
  let animId;

  /* ── Chart data ── */
  const chartData = [18, 32, 27, 45, 38, 58, 52, 74, 68, 82, 76, 95];

  /* ── Main draw function ── */
  function draw() {
    const dpr  = devicePixelRatio || 1;
    const W    = canvas.width  / dpr;
    const H    = canvas.height / dpr;
    const dark = isDark();

    /* Scale context to device pixel ratio */
    ctx.save();
    ctx.scale(dpr, dpr);

    /* ── Colors ── */
    const C = {
      bg:       dark ? '#050F22' : '#F0F7FF',
      sidebar:  dark ? '#071428' : '#EAF4FF',
      card:     dark ? 'rgba(10,26,55,0.95)' : 'rgba(255,255,255,0.97)',
      border:   dark ? 'rgba(255,255,255,0.07)' : 'rgba(14,165,233,0.13)',
      border2:  dark ? 'rgba(255,255,255,0.13)' : 'rgba(14,165,233,0.22)',
      text:     dark ? '#E8F4FF' : '#0C1A2E',
      text2:    dark ? 'rgba(232,244,255,0.5)' : 'rgba(12,26,46,0.55)',
      text3:    dark ? 'rgba(232,244,255,0.25)' : 'rgba(12,26,46,0.3)',
      accent:   '#0EA5E9',
      indigo:   '#6366F1',
      green:    '#10B981',
      amber:    '#F59E0B',
      pink:     '#EC4899',
      gridLine: dark ? 'rgba(14,165,233,0.05)' : 'rgba(14,165,233,0.08)',
    };

    /* ── Background ── */
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, W, H);

    /* ════════════════════════════════════════
       LEFT SIDEBAR
    ════════════════════════════════════════ */
    const SB = Math.floor(W * 0.13); /* sidebar width */
    ctx.fillStyle = C.sidebar;
    ctx.fillRect(0, 0, SB, H);
    /* Sidebar right border */
    ctx.fillStyle = C.border;
    ctx.fillRect(SB - 1, 0, 1, H);

    /* Logo mark in sidebar */
    const logoX = SB / 2, logoY = H * 0.07;
    ctx.fillStyle = C.accent;
    rr(logoX - 12, logoY - 12, 24, 24, 6);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = `bold ${Math.round(W*0.018)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('D', logoX, logoY);

    /* Nav icons (simple circles with icon labels) */
    const navItems = [
      { icon:'⊞', label:'Dashboard', active:true  },
      { icon:'⚡', label:'Workflows', active:false },
      { icon:'📊', label:'Analytics', active:false },
      { icon:'🔗', label:'Integrations', active:false },
      { icon:'⚙', label:'Settings',   active:false },
    ];
    navItems.forEach((item, i) => {
      const ny = H * 0.18 + i * H * 0.1;
      if (item.active) {
        /* Active highlight */
        ctx.fillStyle = dark ? 'rgba(14,165,233,0.15)' : 'rgba(14,165,233,0.1)';
        rr(8, ny - 14, SB - 16, 28, 7);
        ctx.fill();
        /* Active left accent bar */
        ctx.fillStyle = C.accent;
        ctx.fillRect(0, ny - 12, 3, 24);
      }
      ctx.font = `${Math.round(W * 0.022)}px serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = item.active ? C.accent : C.text3;
      ctx.fillText(item.icon, SB / 2, ny);
    });

    /* ════════════════════════════════════════
       MAIN CONTENT AREA
    ════════════════════════════════════════ */
    const MX  = SB + W * 0.03;         /* main content left edge */
    const MW  = W * 0.97 - SB - W*0.03; /* main content width (excludes right panel) */
    const RP  = W * 0.285;             /* right panel width */
    const MPW = MW - RP - W*0.02;      /* main panel width */

    /* ── Top bar ── */
    const TBH = H * 0.1;
    ctx.fillStyle = C.text;
    ctx.font = `bold ${Math.round(W*0.022)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('Overview', MX, TBH * 0.5);

    ctx.fillStyle = C.text2;
    ctx.font = `${Math.round(W*0.014)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('Welcome back, Sarah · Last updated just now', MX, TBH * 0.78);

    /* ── 4 Stat Cards ── */
    const stats = [
      { label:'Workflows Run',  value:'128.4K', delta:'+12%', color:C.accent  },
      { label:'Success Rate',   value:'99.2%',  delta:'+0.3%', color:C.green  },
      { label:'Avg Latency',    value:'6ms',    delta:'-18%',  color:C.indigo },
      { label:'Active Flows',   value:'47',     delta:'+5',    color:C.amber  },
    ];
    const cardW = (MPW - W*0.02*3) / 4;
    const cardH = H * 0.155;
    const cardY = TBH + H * 0.02;

    stats.forEach((s, i) => {
      const cx = MX + i * (cardW + W*0.02);
      /* Card bg */
      ctx.fillStyle = C.card;
      rr(cx, cardY, cardW, cardH, 8); ctx.fill();
      ctx.strokeStyle = C.border; ctx.lineWidth = 1;
      rr(cx, cardY, cardW, cardH, 8); ctx.stroke();
      /* Top accent bar */
      ctx.fillStyle = s.color;
      rr(cx, cardY, cardW, 2, 1); ctx.fill();
      /* Value */
      ctx.fillStyle = C.text;
      ctx.font = `bold ${Math.round(W*0.022)}px "Bricolage Grotesque", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText(s.value, cx + cardW*0.12, cardY + cardH*0.28);
      /* Label */
      ctx.fillStyle = C.text2;
      ctx.font = `${Math.round(W*0.012)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText(s.label, cx + cardW*0.12, cardY + cardH*0.57);
      /* Delta badge */
      ctx.fillStyle = s.delta.startsWith('+') ? 'rgba(16,185,129,0.18)' : 'rgba(14,165,233,0.15)';
      rr(cx + cardW*0.12, cardY + cardH*0.73, cardW*0.55, cardH*0.19, 4); ctx.fill();
      ctx.fillStyle = s.delta.startsWith('+') ? C.green : C.accent;
      ctx.font = `bold ${Math.round(W*0.011)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(s.delta + ' this week', cx + cardW*0.12 + cardW*0.275, cardY + cardH*0.825);
    });

    /* ── Area Chart (Workflow Runs) ── */
    const chartY = cardY + cardH + H*0.04;
    const chartH = H * 0.36;
    const chartW = MPW;

    /* Chart card bg */
    ctx.fillStyle = C.card;
    rr(MX, chartY, chartW, chartH, 10); ctx.fill();
    ctx.strokeStyle = C.border; ctx.lineWidth = 1;
    rr(MX, chartY, chartW, chartH, 10); ctx.stroke();

    /* Chart title */
    ctx.fillStyle = C.text;
    ctx.font = `bold ${Math.round(W*0.016)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText('Workflow Executions', MX + chartW*0.04, chartY + chartH*0.08);

    /* Period tabs */
    ['7D','30D','90D','1Y'].forEach((tab, i) => {
      const tx = MX + chartW*0.56 + i*chartW*0.1;
      const ty = chartY + chartH*0.06;
      if (i === 1) { /* active tab */
        ctx.fillStyle = dark ? 'rgba(14,165,233,0.2)' : 'rgba(14,165,233,0.12)';
        rr(tx-8, ty-4, 28, 18, 5); ctx.fill();
        ctx.fillStyle = C.accent;
      } else {
        ctx.fillStyle = C.text3;
      }
      ctx.font = `${Math.round(W*0.011)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'left';
      ctx.fillText(tab, tx, ty);
    });

    /* Grid lines */
    const gx = MX + chartW*0.06;
    const gy = chartY + chartH*0.22;
    const gw = chartW * 0.88;
    const gh = chartH * 0.62;
    for (let r = 0; r <= 4; r++) {
      const y = gy + gh - (r/4)*gh;
      ctx.strokeStyle = C.gridLine; ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx+gw, y); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = C.text3;
      ctx.font = `${Math.round(W*0.01)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'right';
      ctx.fillText(['0','25K','50K','75K','100K'][r], gx - 4, y + 3);
    }

    /* X axis labels */
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const step = gw / (chartData.length - 1);
    months.slice(0, chartData.length).forEach((m, i) => {
      ctx.fillStyle = C.text3;
      ctx.font = `${Math.round(W*0.01)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(m, gx + i*step, gy + gh + 14);
    });

    /* Area chart — animated draw-in via chartP (0→1) */
    chartP = Math.min(1, chartP + 0.018);
    const maxVal = Math.max(...chartData);
    const pts = chartData.map((v, i) => ({
      x: gx + i * step,
      y: gy + gh - (v / maxVal) * gh,
    }));
    const visiblePts = pts.slice(0, Math.max(2, Math.round(chartP * pts.length)));

    /* Gradient fill under line */
    const areaGrad = ctx.createLinearGradient(0, gy, 0, gy+gh);
    areaGrad.addColorStop(0, 'rgba(14,165,233,0.28)');
    areaGrad.addColorStop(1, 'rgba(14,165,233,0)');
    ctx.beginPath();
    ctx.moveTo(visiblePts[0].x, gy+gh);
    visiblePts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(visiblePts[visiblePts.length-1].x, gy+gh);
    ctx.closePath();
    ctx.fillStyle = areaGrad; ctx.fill();

    /* Line */
    ctx.beginPath();
    visiblePts.forEach((p, i) => i===0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
    ctx.strokeStyle = C.accent; ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round'; ctx.setLineDash([]);
    ctx.stroke();

    /* Dots on line */
    visiblePts.forEach((p, i) => {
      const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 8);
      glow.addColorStop(0, 'rgba(14,165,233,0.5)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = C.accent; ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x, p.y, 1.5, 0, Math.PI*2); ctx.fill();
    });

    /* ════════════════════════════════════════
       RIGHT PANEL
    ════════════════════════════════════════ */
    const RPX = MX + chartW + W*0.02;
    const RPW = RP;

    /* ── Recent Activity card ── */
    const actH = H * 0.52;
    ctx.fillStyle = C.card;
    rr(RPX, cardY, RPW, actH, 10); ctx.fill();
    ctx.strokeStyle = C.border; ctx.lineWidth = 1;
    rr(RPX, cardY, RPW, actH, 10); ctx.stroke();

    ctx.fillStyle = C.text;
    ctx.font = `bold ${Math.round(W*0.015)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText('Recent Runs', RPX + RPW*0.08, cardY + actH*0.06);

    /* Activity rows */
    const activities = [
      { name:'Lead Scoring',   status:'success', time:'2s ago',   color:C.green  },
      { name:'Slack Notifier', status:'success', time:'14s ago',  color:C.green  },
      { name:'CRM Sync',       status:'running', time:'just now', color:C.amber  },
      { name:'Email Trigger',  status:'success', time:'1m ago',   color:C.green  },
      { name:'Data Pipeline',  status:'failed',  time:'3m ago',   color:'#EF4444'},
      { name:'Invoice Gen',    status:'success', time:'5m ago',   color:C.green  },
    ];
    activities.forEach((a, i) => {
      const ay = cardY + actH*0.18 + i * actH*0.135;
      /* Row hover bg (alternate) */
      if (i % 2 === 0) {
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.02)' : 'rgba(14,165,233,0.03)';
        rr(RPX+6, ay-4, RPW-12, actH*0.12, 5); ctx.fill();
      }
      /* Status dot */
      ctx.fillStyle = a.color;
      ctx.beginPath(); ctx.arc(RPX + RPW*0.1, ay+6, 4, 0, Math.PI*2); ctx.fill();
      /* Name */
      ctx.fillStyle = C.text;
      ctx.font = `${Math.round(W*0.012)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText(a.name, RPX + RPW*0.18, ay);
      /* Time */
      ctx.fillStyle = C.text3;
      ctx.font = `${Math.round(W*0.01)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText(a.time, RPX + RPW*0.18, ay + actH*0.06);
      /* Status badge */
      const bw = RPW * 0.28;
      ctx.fillStyle = a.status==='success' ? 'rgba(16,185,129,0.15)'
                    : a.status==='running'  ? 'rgba(245,158,11,0.15)'
                    :                         'rgba(239,68,68,0.15)';
      rr(RPX + RPW*0.68, ay, bw, actH*0.1, 4); ctx.fill();
      ctx.fillStyle = a.color;
      ctx.font = `bold ${Math.round(W*0.009)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(a.status, RPX + RPW*0.68 + bw/2, ay + actH*0.028);
    });

    /* ── Mini Donut chart ── */
    const donutY = cardY + actH + H*0.025;
    const donutH = H * 0.255;
    ctx.fillStyle = C.card;
    rr(RPX, donutY, RPW, donutH, 10); ctx.fill();
    ctx.strokeStyle = C.border; ctx.lineWidth = 1;
    rr(RPX, donutY, RPW, donutH, 10); ctx.stroke();

    ctx.fillStyle = C.text;
    ctx.font = `bold ${Math.round(W*0.014)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText('By Category', RPX + RPW*0.08, donutY + donutH*0.07);

    /* Donut */
    const dcx = RPX + RPW * 0.38;
    const dcy = donutY + donutH * 0.56;
    const dr  = Math.min(RPW, donutH) * 0.22;
    const segments = [
      { pct:0.42, color:C.accent,  label:'AI Flows' },
      { pct:0.28, color:C.indigo,  label:'CRM'      },
      { pct:0.18, color:C.green,   label:'Email'    },
      { pct:0.12, color:C.amber,   label:'Other'    },
    ];
    let startA = -Math.PI/2;
    segments.forEach(s => {
      const endA = startA + s.pct * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(dcx, dcy);
      ctx.arc(dcx, dcy, dr, startA, endA);
      ctx.closePath();
      ctx.fillStyle = s.color; ctx.fill();
      startA = endA;
    });
    /* Donut hole */
    ctx.fillStyle = C.card;
    ctx.beginPath(); ctx.arc(dcx, dcy, dr*0.56, 0, Math.PI*2); ctx.fill();
    /* Center text */
    ctx.fillStyle = C.text;
    ctx.font = `bold ${Math.round(W*0.016)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('42%', dcx, dcy - 4);
    ctx.fillStyle = C.text3;
    ctx.font = `${Math.round(W*0.009)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('AI flows', dcx, dcy + 10);

    /* Legend */
    segments.forEach((s, i) => {
      const lx = RPX + RPW*0.62;
      const ly = donutY + donutH*0.22 + i * donutH*0.19;
      ctx.fillStyle = s.color;
      ctx.beginPath(); ctx.arc(lx, ly+5, 4, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = C.text2;
      ctx.font = `${Math.round(W*0.01)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText(s.label, lx+10, ly);
      ctx.fillStyle = C.text;
      ctx.font = `bold ${Math.round(W*0.01)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText(Math.round(s.pct*100)+'%', lx+10, ly+11);
    });

    ctx.restore();
    animT++;
    animId = requestAnimationFrame(draw);
  }

  resize();
  new ResizeObserver(() => { cancelAnimationFrame(animId); chartP = 0; resize(); draw(); }).observe(canvas);
  draw();
})();

/* ──────────────────────────────────────────────────────────────────
   -
   Canvas: #cta-canvas (position:absolute behind CTA text)
   Purpose: subtle animated particle field to add depth to the
            final call-to-action section
   -
   Similar to the Hero BG particles but:
   - Fewer particles (N=100 vs 140)
   - Slightly larger dots (size: 0.07 vs 0.04)
   - Higher opacity (0.4 vs 0.25) for more visibility
   - canvas opacity set to 0.4 in CSS — keeps text readable
────────────────────────────────────────────────────────────────── */
(function(){
  const canvas=document.getElementById('cta-canvas');
  const renderer=new THREE.WebGLRenderer({canvas,antialias:false,alpha:true});
  renderer.setClearColor(0,0); renderer.setPixelRatio(1);
  const W=()=>canvas.offsetWidth||innerWidth, H=()=>canvas.offsetHeight||500;
  renderer.setSize(W(),H());
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(70,(W()/H()),.1,100); camera.position.z=5;
  const N=100, pos=new Float32Array(N*3), vel=[];
  for(let i=0;i<N;i++){ pos[i*3]=(Math.random()-.5)*10; pos[i*3+1]=(Math.random()-.5)*6; pos[i*3+2]=(Math.random()-.5)*4; vel.push({x:(Math.random()-.5)*.007,y:(Math.random()-.5)*.007}); }
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0x0EA5E9,size:.07,transparent:true,opacity:.4}));
  scene.add(pts);
  (function tick(){
    requestAnimationFrame(tick);
    for(let i=0;i<N;i++){ pos[i*3]+=vel[i].x; pos[i*3+1]+=vel[i].y; if(Math.abs(pos[i*3])>5)vel[i].x*=-1; if(Math.abs(pos[i*3+1])>3)vel[i].y*=-1; }
    geo.attributes.position.needsUpdate=true; pts.rotation.z+=.0004; renderer.render(scene,camera);
  })();
  new ResizeObserver(()=>{ renderer.setSize(W(),H()); camera.aspect=W()/H(); camera.updateProjectionMatrix(); }).observe(canvas.parentElement||document.body);
})();