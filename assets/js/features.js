/* Digitora — features.js */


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
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target) } });
}, { threshold:0.08 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ── Curved Arc Marquee — Real brand logos, deep arc, proper spacing ── */
(function () {
  const wrap = document.getElementById('integArc');
  if (!wrap) return;

  const BRANDS = [
    { name:'Slack',      color:'#4A154B', svg:'<svg viewBox="0 0 24 24"><path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zm0 1.271a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zm10.122 2.521a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zm-1.268 0a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zm-2.523 10.122a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zm0-1.268a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" fill="#fff"/></svg>' },
    { name:'GitHub',     color:'#24292F', svg:'<svg viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" fill="#fff"/></svg>' },
    { name:'Stripe',     color:'#6772E5', svg:'<svg viewBox="0 0 24 24"><path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z" fill="#fff"/></svg>' },
    { name:'Notion',     color:'#000000', svg:'<svg viewBox="0 0 24 24"><path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933z" fill="#fff"/></svg>' },
    { name:'Figma',      color:'#0ACF83', svg:'<svg viewBox="0 0 24 24"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.02s-1.354-3.02-3.019-3.02h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.587v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.02s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.587v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019 0 1.665 1.354 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.069v-2.969H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49z" fill="#fff"/></svg>' },
    { name:'Vercel',     color:'#000000', svg:'<svg viewBox="0 0 24 24"><path d="M24 22.525H0l12-21.05 12 21.05z" fill="#fff"/></svg>' },
    { name:'Shopify',    color:'#96BF48', svg:'<svg viewBox="0 0 24 24"><path d="M15.337 23.979l7.216-1.561s-2.585-17.474-2.601-17.573c-.017-.1-.1-.166-.183-.166s-1.528-.033-1.528-.033-1.229-1.196-1.329-1.296v.033L15.337 23.98zm-3.28-22.8c-.017 0-.05.017-.066.017-.233-.698-.648-1.329-1.379-1.329h-.066C10.347.249 9.896 0 9.513 0 6.977 0 5.765 3.23 5.382 4.876c-.981.298-1.678.515-1.761.548-.548.166-.565.183-.631.698C2.923 6.538 0 28.8 0 28.8l17.556 3.214L15.337 24H12.06l-.003-.021z" fill="#fff"/></svg>' },
    { name:'HubSpot',    color:'#FF7A59', svg:'<svg viewBox="0 0 24 24"><path d="M18.164 7.931V5.085a2.198 2.198 0 0 0 1.266-1.978V3.06A2.199 2.199 0 0 0 17.231.862h-.047a2.199 2.199 0 0 0-2.199 2.199v.047a2.198 2.198 0 0 0 1.266 1.978v2.846a6.231 6.231 0 0 0-2.957 1.3L5.08 3.116a2.448 2.448 0 1 0-.87 1.08l8.055 5.44a6.252 6.252 0 0 0-.976 3.368 6.252 6.252 0 0 0 1.107 3.567l-2.45 2.45a2.023 2.023 0 1 0 1.107 1.068l2.398-2.399a6.259 6.259 0 0 0 4.005 1.44 6.282 6.282 0 1 0-4.293-10.199zm.623 9.36a3.46 3.46 0 1 1 0-6.922 3.46 3.46 0 0 1 0 6.923z" fill="#fff"/></svg>' },
    { name:'Linear',     color:'#5E6AD2', svg:'<svg viewBox="0 0 100 100"><path d="M1.225 61.523c-.222-.948.907-1.546 1.596-.857L39.334 97.178c.689.689.092 1.819-.857 1.596C20.052 94.452 5.548 79.948 1.225 61.523z" fill="#fff"/><path d="M.002 46.889c-.018.283.089.56.29.761L52.35 99.708c.201.201.477.308.761.29 2.369-.148 4.694-.46 6.962-.926.765-.157 1.03-1.096.478-1.648L2.142 39.949c-.552-.552-1.491-.286-1.648.478-.466 2.269-.779 4.593-.927 6.962z" fill="#fff"/><path d="M4.571 32.334c-.266.166-.418.47-.384.781L67.886 95.813c.312.034.615-.117.781-.384 1.565-2.505 2.857-5.16 3.852-7.926.172-.476-.04-1.001-.501-1.235L10.433 24.01c-.234-.119-.51-.119-.744 0-2.765.995-5.421 2.287-7.926 3.852z" fill="#fff"/></svg>' },
    { name:'Salesforce', color:'#00A1E0', svg:'<svg viewBox="0 0 24 24"><path d="M10.054 4.493a4.449 4.449 0 0 1 3.03-1.19c1.737 0 3.267.99 4.087 2.464a5.377 5.377 0 0 1 2.18-.459c2.998 0 5.43 2.452 5.43 5.478 0 3.025-2.432 5.478-5.43 5.478a5.306 5.306 0 0 1-1.23-.145 3.84 3.84 0 0 1-3.444 2.152 3.786 3.786 0 0 1-1.72-.412 4.468 4.468 0 0 1-4.2 2.984 4.475 4.475 0 0 1-4.122-2.752 3.935 3.935 0 0 1-.635.053C1.926 18.144 0 16.192 0 13.79c0-1.67.931-3.12 2.3-3.876a4.867 4.867 0 0 1-.193-1.37c0-2.699 2.174-4.888 4.853-4.888 1.26 0 2.41.48 3.278 1.267z" fill="#fff"/></svg>' },
    { name:'Supabase',   color:'#3ECF8E', svg:'<svg viewBox="0 0 24 24"><path d="M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C.276 12.664.842 13.5 1.608 13.5h9.115a.234.234 0 0 1 .232.27l-1.955 9.095c-.015.986 1.26 1.409 1.874.636l9.262-11.649c.487-.615-.079-1.451-.846-1.451h-9.115a.234.234 0 0 1-.232-.27z" fill="#fff"/></svg>' },
    { name:'Jira',       color:'#0052CC', svg:'<svg viewBox="0 0 24 24"><path d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.004-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.762a1.005 1.005 0 0 0-1.001-1.005zM23.013 0H11.459a5.215 5.215 0 0 0 5.214 5.215h2.129v2.057A5.215 5.215 0 0 0 24.017 12.49V1.005A1.005 1.005 0 0 0 23.013 0z" fill="#fff"/></svg>' },
    { name:'Airtable',   color:'#18BFFF', svg:'<svg viewBox="0 0 24 24"><path d="M11.955.94L.94 5.292a.9.9 0 0 0 0 1.664l11.015 4.351a3.601 3.601 0 0 0 2.613 0l11.015-4.35a.901.901 0 0 0 0-1.665zm10.317 9.75l-3.01 1.189-5.764 2.279a3.601 3.601 0 0 1-2.613 0L4.122 11.88l-3.01-1.19a.901.901 0 0 0-1.111 1.264l4.94 8.578a1.8 1.8 0 0 0 2.434.679l10.116-5.848a1.8 1.8 0 0 0 .658-2.46z" fill="#fff"/></svg>' },
  ];

  const all   = [...BRANDS, ...BRANDS]; /* duplicate for seamless loop */
  const GAP   = 44;
  const ARC_H = 60;    /* bigger = more curved */
  const SPEED = 0.5;

  /* Build chip DOM */
  const chips = all.map(b => {
    const el = document.createElement('div');
    el.className = 'integ-chip';
    el.innerHTML = `
      <div class="integ-chip-icon" style="background:${b.color};padding:5px;display:flex;align-items:center;justify-content:center;">
        ${b.svg}
      </div>
      <span class="integ-chip-name">${b.name}</span>`;
    el.style.opacity = '0';
    wrap.appendChild(el);
    return el;
  });

  let offset = 0, pos = [], loopW = 0;

  /* Wait for layout then start */
  requestAnimationFrame(() => {
    let x = 0;
    pos = chips.map(c => { const p = x; x += c.offsetWidth + GAP; return p; });
    loopW = pos[chips.length / 2];
    chips.forEach(c => c.style.opacity = '1');
    tick();
  });

  function tick() {
    offset = (offset + SPEED) % loopW;
    const wW = wrap.offsetWidth;
    const wH = wrap.offsetHeight;

    chips.forEach((chip, i) => {
      let x = pos[i] - offset;
      if (x + chip.offsetWidth < -8) x += loopW;

      /* Arc: sin curve, ∩ shape */
      const cx  = x + chip.offsetWidth / 2;
      const t   = Math.max(0, Math.min(cx / wW, 1));
      const arc = -ARC_H * Math.sin(Math.PI * t);
      const y   = (wH - chip.offsetHeight) / 2 + arc;

      /* Chips at peak of arc scale up slightly */
      const sc  = 1 + Math.sin(Math.PI * t) * 0.07;

      chip.style.transform = `translate(${x}px,${y}px) scale(${sc})`;
    });
    requestAnimationFrame(tick);
  }
})();

/* ── Feature tab filter ── */
document.querySelectorAll('.feat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.feat-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const cat = tab.dataset.cat;
    document.querySelectorAll('.feat-card').forEach(card => {
      const match = cat === 'all' || card.dataset.cat === cat;
      card.style.transition = 'opacity .3s, transform .3s';
      card.style.opacity    = match ? '1' : '0.25';
      card.style.transform  = match ? '' : 'scale(0.97)';
    });
  });
});