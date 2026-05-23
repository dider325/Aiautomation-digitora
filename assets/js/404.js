/* Digitora — 404.js */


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


/* ── Search ── */
function handleSearch() {
  const q = document.getElementById('searchInput').value.trim();
  if (q) window.location.href = 'index.html#features';
}
document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSearch();
});

/* ══════════════════════════════════════════
   THREE.JS — Animated particle field
   Dense floating particles that drift slowly
   Two colors: cyan + indigo for depth
══════════════════════════════════════════ */
(function () {
  const canvas   = document.getElementById('bg-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias:false, alpha:true });
  renderer.setClearColor(0, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 100);
  camera.position.z = 5;

  function resize() {
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  /* ── Layer 1: Cyan particles (foreground) ── */
  const N1 = 180;
  const pos1 = new Float32Array(N1 * 3);
  const vel1 = [];
  for (let i = 0; i < N1; i++) {
    pos1[i*3]   = (Math.random() - .5) * 16;
    pos1[i*3+1] = (Math.random() - .5) * 10;
    pos1[i*3+2] = (Math.random() - .5) * 5 - 1;
    vel1.push({
      x: (Math.random() - .5) * .004,
      y: (Math.random() - .5) * .003,
    });
  }
  const geo1 = new THREE.BufferGeometry();
  geo1.setAttribute('position', new THREE.BufferAttribute(pos1, 3));
  const pts1 = new THREE.Points(geo1,
    new THREE.PointsMaterial({ color:0x0EA5E9, size:.045, transparent:true, opacity:.3 })
  );
  scene.add(pts1);

  /* ── Layer 2: Indigo particles (background) ── */
  const N2 = 120;
  const pos2 = new Float32Array(N2 * 3);
  const vel2 = [];
  for (let i = 0; i < N2; i++) {
    pos2[i*3]   = (Math.random() - .5) * 18;
    pos2[i*3+1] = (Math.random() - .5) * 12;
    pos2[i*3+2] = (Math.random() - .5) * 4 - 3;
    vel2.push({
      x: (Math.random() - .5) * .002,
      y: (Math.random() - .5) * .002,
    });
  }
  const geo2 = new THREE.BufferGeometry();
  geo2.setAttribute('position', new THREE.BufferAttribute(pos2, 3));
  const pts2 = new THREE.Points(geo2,
    new THREE.PointsMaterial({ color:0x6366F1, size:.06, transparent:true, opacity:.2 })
  );
  scene.add(pts2);

  /* ── Layer 3: Larger glowing dots ── */
  const N3 = 30;
  const pos3 = new Float32Array(N3 * 3);
  const vel3 = [];
  for (let i = 0; i < N3; i++) {
    pos3[i*3]   = (Math.random() - .5) * 14;
    pos3[i*3+1] = (Math.random() - .5) * 9;
    pos3[i*3+2] = (Math.random() - .5) * 3;
    vel3.push({
      x: (Math.random() - .5) * .003,
      y: (Math.random() - .5) * .0025,
    });
  }
  const geo3 = new THREE.BufferGeometry();
  geo3.setAttribute('position', new THREE.BufferAttribute(pos3, 3));
  const pts3 = new THREE.Points(geo3,
    new THREE.PointsMaterial({ color:0x38BDF8, size:.12, transparent:true, opacity:.18 })
  );
  scene.add(pts3);

  /* ── Mouse parallax ── */
  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = (e.clientX / innerWidth  - .5) * .6;
    my = (e.clientY / innerHeight - .5) * .4;
  });

  /* ── Theme color update ── */
  window._updateBg = (theme) => {
    const dark = theme === 'dark';
    pts1.material.opacity = dark ? .3  : .15;
    pts2.material.opacity = dark ? .2  : .1;
    pts3.material.opacity = dark ? .18 : .08;
  };

  /* ── Animation loop ── */
  (function tick() {
    requestAnimationFrame(tick);

    /* Update layer 1 */
    for (let i = 0; i < N1; i++) {
      pos1[i*3]   += vel1[i].x;
      pos1[i*3+1] += vel1[i].y;
      if (Math.abs(pos1[i*3])   > 8)  vel1[i].x *= -1;
      if (Math.abs(pos1[i*3+1]) > 5)  vel1[i].y *= -1;
    }
    geo1.attributes.position.needsUpdate = true;

    /* Update layer 2 */
    for (let i = 0; i < N2; i++) {
      pos2[i*3]   += vel2[i].x;
      pos2[i*3+1] += vel2[i].y;
      if (Math.abs(pos2[i*3])   > 9)  vel2[i].x *= -1;
      if (Math.abs(pos2[i*3+1]) > 6)  vel2[i].y *= -1;
    }
    geo2.attributes.position.needsUpdate = true;

    /* Update layer 3 */
    for (let i = 0; i < N3; i++) {
      pos3[i*3]   += vel3[i].x;
      pos3[i*3+1] += vel3[i].y;
      if (Math.abs(pos3[i*3])   > 7)  vel3[i].x *= -1;
      if (Math.abs(pos3[i*3+1]) > 4.5)vel3[i].y *= -1;
    }
    geo3.attributes.position.needsUpdate = true;

    /* Slow rotation + mouse parallax */
    pts1.rotation.z += .0003;
    pts2.rotation.z -= .0002;
    pts3.rotation.z += .0004;
    scene.rotation.x += (my * .015 - scene.rotation.x) * .05;
    scene.rotation.y += (mx * .015 - scene.rotation.y) * .05;

    renderer.render(scene, camera);
  })();
})();