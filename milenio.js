/* ==========================================================
   MILENIO SHOES · Tienda Nube
   Color principal: #C0392B · Fondo blanco
   Orden del inicio: anuncios > banner > categorías > destacados >
   redes > clientes > ubicación > preguntas frecuentes
   ========================================================== */

/* ====== DESCUENTO POR TRANSFERENCIA · UN SOLO LUGAR ======
   Tiene que ser el mismo % que configuraste en Tienda Nube
   (Configuración > Medios de pago > Transferencia). */
window.MS_DESC = 5;

/* ====== DATOS DE LA TIENDA (editá acá) ====== */
window.MS_DATOS = {
  maps: 'https://maps.app.goo.gl/TwyeK2yWiC8Gcq2b7',
  direccion: 'Necochea 6775, S3004 Santa Fe de la Vera Cruz, Santa Fe',
  horarios: ['Lunes a Sábado · 10:00 a 12:30 y 16:00 a 20:00 hs', 'Domingo · Cerrado'],
  instagram: 'https://www.instagram.com/milenioshoes/',
  tiktok: 'https://www.tiktok.com/@_milenioshoessf_',
  whatsapp: ''   /* número con código de país, sin + ni espacios. Ej: '5493564123456'. Vacío = lo toma del botón verde de la tienda */
};


/* ====== AYUDANTES COMPARTIDOS (colores, fuentes, WhatsApp, animaciones) ====== */
(function () {
  if (window.__mHelper) return;
  window.__mHelper = true;

  var path = location.pathname.replace(/\/+$/, '');
  window.__mHome = path === '' || /^\/[a-z]{2}(-[a-z]{2})?$/i.test(path);
  window.__mProd = /\/productos\/[^\/]+/i.test(path);

  function numero() {
    if (window.MS_DATOS.whatsapp) return String(window.MS_DATOS.whatsapp).replace(/\D/g, '');
    var as = document.querySelectorAll('a[href*="wa.me/"],a[href*="api.whatsapp.com/send"],a[href*="web.whatsapp.com/send"],a[href*="whatsapp://send"]');
    for (var i = 0; i < as.length; i++) {
      if (as[i].hasAttribute('data-mwa')) continue;
      var h = as[i].getAttribute('href') || '';
      var m = h.match(/wa\.me\/\+?(\d+)/) || h.match(/phone=(?:%2B|\+)?(\d+)/i);
      if (m) return m[1];
    }
    return '';
  }
  window.__mWA = function (msg) {
    var n = numero();
    return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(msg) : '/contacto/';
  };
  function refrescar() {
    [].forEach.call(document.querySelectorAll('[data-mwa]'), function (a) {
      a.setAttribute('href', window.__mWA(a.getAttribute('data-mwa')));
    });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-mwa]');
    if (a) a.setAttribute('href', window.__mWA(a.getAttribute('data-mwa')));
  }, true);
  var n0 = 0, t0 = setInterval(function () { refrescar(); if (++n0 > 40) clearInterval(t0); }, 500);

  function iniciar() {
    if (!document.querySelector('link[href*="family=Anton"]') || !document.querySelector('link[href*="family=Poppins"]')) {
      var f = document.createElement('link');
      f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;1,700;1,800&display=swap';
      document.head.appendChild(f);
    }
    var st = document.createElement('style');
    st.id = 'mHelperStyles';
    st.textContent =
      ':root{--m-r:#C0392B;--m-d:#962d22;--m-k:#16110f;--m-t:#fbeae7;--m-s:#f2c4bd;--m-p:#fdf6f5;--m-l:#ecdcd8}' +
      '.m-rv{opacity:0;transform:translateY(40px);transition:opacity .9s ease var(--d,0s),transform .9s cubic-bezier(.2,.9,.2,1) var(--d,0s)}' +
      '.m-rv.l{transform:translateX(-60px)}.m-rv.r{transform:translateX(60px)}' +
      '@media(max-width:767px){.m-rv.l,.m-rv.r{transform:translateY(40px)}}' +
      '.m-rv.vis{opacity:1;transform:none}' +
      '@media(prefers-reduced-motion:reduce){.m-rv{opacity:1!important;transform:none!important;transition:none!important}}';
    document.head.appendChild(st);
    refrescar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();

  window.__mReveal = function (root, onShow) {
    var red = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    [].forEach.call(root.querySelectorAll('.m-rv'), function (el) {
      function show() { el.classList.add('vis'); if (onShow) onShow(el); }
      if (red || !('IntersectionObserver' in window)) { show(); return; }
      var io = new IntersectionObserver(function (es) {
        if (es[es.length - 1].isIntersecting) { io.disconnect(); show(); }
      }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
      io.observe(el);
    });
  };

  /* Ubica una sección justo después de otra (por id) */
  window.__mPlace = function (sec, prevId) {
    function u() {
      var p = document.getElementById(prevId);
      if (p && p.nextElementSibling !== sec) p.insertAdjacentElement('afterend', sec);
    }
    function go() { u(); var n = 0, t = setInterval(function () { u(); if (++n > 40) clearInterval(t); }, 300); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  };
})();


/* ====== BARRA DE ANUNCIOS · Milenio Shoes ====== */
(function () {
  if (window.__mAnn || document.getElementById('mAnn')) return;
  if (!window.__mHome && !window.__mProd) return;
  window.__mAnn = true;

  var I = {
    tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/></svg>',
    truck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 6h12v10h-12z"/><path d="M13.5 9.5h4l3 3V16h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
    card: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/></svg>'
  };
  /* ---------- Mensajes (editables) ---------- */
  var MSGS = [
    [I.truck, '<b>Envíos</b> a todo el país'],
    [I.card,  '<b>3 cuotas</b> sin interés'],
    [I.tag,   '<b>' + window.MS_DESC + '% OFF</b> por transferencia']
  ];

  var css = `
.mba{position:relative;z-index:70;width:100%;overflow:hidden;background:linear-gradient(90deg,#7d241b,#C0392B 50%,#7d241b);color:#fff;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.mba *{box-sizing:border-box;margin:0;padding:0}
.mba-track{display:inline-flex;align-items:center;white-space:nowrap;padding:10px 0;animation:mbaMove 34s linear infinite;will-change:transform}
.mba:hover .mba-track{animation-play-state:paused}
.mba-half{display:inline-flex;align-items:center;flex:none}
.mba-it{display:inline-flex;align-items:center;gap:9px;padding:0 24px;font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;line-height:1}
.mba-it svg{flex:none;width:16px;height:16px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.mba-it b{font-weight:800}
.mba-sep{color:rgba(255,255,255,.55);font-size:10px;line-height:1}
@keyframes mbaMove{to{transform:translateX(-50%)}}
@media(max-width:700px){.mba-track{padding:9px 0}.mba-it{font-size:11px;padding:0 18px}}
@media(prefers-reduced-motion:reduce){.mba-track{animation:none;width:100%;justify-content:center;flex-wrap:wrap;padding:8px 10px}.mba-half+.mba-half{display:none}}`;

  var set = '';
  for (var r = 0; r < 3; r++) MSGS.forEach(function (m) { set += '<span class="mba-it">' + m[0] + '<span>' + m[1] + '</span></span><span class="mba-sep">✦</span>'; });
  var half = '<div class="mba-half">' + set + '</div>';

  function montar() {
    if (document.getElementById('mAnn')) return;
    var st = document.createElement('style');
    st.id = 'mbaStyles';
    st.textContent = css;
    document.head.appendChild(st);
    var bar = document.createElement('div');
    bar.className = 'mba';
    bar.id = 'mAnn';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Promociones');
    bar.innerHTML = '<div class="mba-track">' + half + half.replace('class="mba-half"', 'class="mba-half" aria-hidden="true"') + '</div>';
    document.body.insertBefore(bar, document.body.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();


/* ====== BANNER CON VIDEO · Milenio Shoes ======
   Video distinto en celular y en PC. El menú queda transparente arriba del video.
   Solo en el inicio. */
(function () {
  if (window.__mBanner || document.getElementById('mBanner')) return;
  if (!window.__mHome) return;
  window.__mBanner = true;

  /* ---------- Textos y videos (editables) ---------- */
  var VIDEO_PC  = 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/Horizontal%20Milenio.mov';
  var VIDEO_CEL = 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/Vertical%20Milenio.mov';
  var TXT = {
    tag: 'Calzado · Milenio Shoes',
    l1: 'Tu estilo.',
    l2: 'Tus zapatillas.',
    sub: 'Descubrí los modelos que marcan tendencia. Encontrá tus próximas favoritas en Milenio Shoes.',
    boton: 'Ver productos',
    url: '/productos/'
  };

  var css = `
/* Se oculta el slider original de la tienda */
.js-home-main-slider,.js-home-slider,.js-main-slider,.section-slider-home,.section-banner-home,.js-home-banners,.home-slider,.main-slider,.section-home-slider,[data-store="home-slider"],[data-store="home-banner"]{display:none!important}

/* Menú transparente sobre el video (solo arriba de todo).
   .mb-hz = todo lo que hay arriba del banner (logo, menú, etc.) */
body.mb-home.mb-top .mb-hz,
body.mb-home.mb-top .mb-hz *:not([class*="badge"]):not([class*="count"]):not([class*="amount"]):not([class*="dropdown"]):not([class*="submenu"]):not([class*="modal"]):not([class*="drawer"]){background-color:transparent!important;box-shadow:none!important;border-color:rgba(255,255,255,.28)!important}
body.mb-home.mb-top .mb-hz :is(a,span,button,li,p,label,i,div,strong):not([class*="badge"]):not([class*="count"]):not([class*="amount"]):not([class*="dropdown"] *):not([class*="submenu"] *){color:#fff!important}
body.mb-home.mb-top .mb-hz img:not([class*="dropdown"] *){filter:brightness(0) invert(1)}
body.mb-home.mb-top .mb-hz svg:not([class*="dropdown"] *){filter:brightness(0) invert(1)}
.mb-hz{transition:background-color .3s}

.mb{position:relative;width:100%;height:min(100vh,920px);min-height:560px;overflow:hidden;background:#1a0f0d;color:#fff;isolation:isolate;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.mb *{box-sizing:border-box;margin:0;padding:0}
.mb-v{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;background:#1a0f0d}
.mb::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;
  background:linear-gradient(90deg,rgba(10,4,3,.78) 0%,rgba(10,4,3,.4) 48%,rgba(10,4,3,.05) 100%),linear-gradient(0deg,rgba(10,4,3,.6) 0%,transparent 45%),linear-gradient(180deg,rgba(10,4,3,.55) 0%,transparent 22%)}
.mb-c{position:absolute;left:0;right:0;bottom:0;padding:0 4.4% 10vh;max-width:1400px}
.mb-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.78rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#fff;opacity:0;animation:mbUp .9s .15s cubic-bezier(.2,.9,.2,1) forwards}
.mb-tag i{display:inline-block;width:2.4rem;height:3px;background:var(--m-r)}
.mb-t{margin:16px 0 18px;font-family:"Poppins",sans-serif;font-weight:800;font-style:italic;text-transform:uppercase;font-size:clamp(2.7rem,7.4vw,7rem);line-height:.94;letter-spacing:-.035em}
.mb-t span{display:block;opacity:0;transform:translateY(40px);animation:mbUp .95s cubic-bezier(.2,.9,.2,1) forwards}
.mb-t span:nth-child(1){animation-delay:.3s}
.mb-t span:nth-child(2){animation-delay:.48s}
.mb-t em{font-style:inherit;color:var(--m-r)}
.mb-s{max-width:36rem;font-size:clamp(1rem,1.5vw,1.3rem);line-height:1.5;color:rgba(255,255,255,.92);opacity:0;animation:mbUp .9s .68s cubic-bezier(.2,.9,.2,1) forwards}
.mb-b{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:14px;margin-top:28px;padding:17px 18px 17px 34px;border-radius:999px;background:#fff;color:#16110f!important;font-size:.82rem;font-weight:800;letter-spacing:.18em;text-transform:uppercase;line-height:1;text-decoration:none!important;box-shadow:0 16px 34px rgba(0,0,0,.35);opacity:0;animation:mbUp .9s .85s cubic-bezier(.2,.9,.2,1) forwards;transition:background .3s,color .3s,gap .3s,transform .3s}
.mb-b::before{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(192,57,43,.35),transparent);transform:skewX(-20deg);transition:left .7s}
.mb-b:hover{background:var(--m-r);color:#fff!important;gap:20px;transform:translateY(-3px)}
.mb-b:hover::before{left:130%}
.mb-b svg{flex:none;width:30px;height:30px;padding:7px;border-radius:50%;background:var(--m-r);stroke:#fff;fill:none;stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round;transition:background .3s}
.mb-b:hover svg{background:#fff;stroke:var(--m-r)}
.mb-sc{position:absolute;right:4.4%;bottom:5vh;width:26px;height:44px;border:2px solid rgba(255,255,255,.7);border-radius:20px;opacity:.9}
.mb-sc::after{content:"";position:absolute;left:50%;top:8px;width:4px;height:8px;margin-left:-2px;border-radius:4px;background:#fff;animation:mbSc 1.6s ease-in-out infinite}
@keyframes mbSc{0%{transform:translateY(0);opacity:1}100%{transform:translateY(14px);opacity:0}}
@keyframes mbUp{to{opacity:1;transform:none}}
@media(max-width:767px){
  .mb{height:100vh;height:100svh;min-height:580px}
  .mb::before{background:linear-gradient(0deg,rgba(10,4,3,.82) 0%,rgba(10,4,3,.2) 55%,transparent 100%),linear-gradient(180deg,rgba(10,4,3,.55) 0%,transparent 20%)}
  .mb-c{padding:0 6% 12vh}
  .mb-tag{font-size:.64rem;letter-spacing:.24em}
  .mb-tag i{width:1.6rem}
  .mb-t{font-size:clamp(2.5rem,12.5vw,3.8rem)}
  .mb-s{font-size:.98rem}
  .mb-b{width:100%;justify-content:space-between;padding:16px 16px 16px 26px;font-size:.78rem}
  .mb-sc{display:none}
}
@media(prefers-reduced-motion:reduce){.mb-tag,.mb-t span,.mb-s,.mb-b{opacity:1;transform:none;animation:none}.mb-sc::after{animation:none}}`;

  var FLECHA = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  var sec = document.createElement('section');
  sec.className = 'mb';
  sec.id = 'mBanner';
  sec.setAttribute('aria-label', 'Milenio Shoes');
  sec.innerHTML =
    '<video class="mb-v" muted loop playsinline webkit-playsinline preload="auto" autoplay aria-hidden="true"></video>' +
    '<div class="mb-c">' +
      '<span class="mb-tag"><i></i>' + TXT.tag + '</span>' +
      '<h1 class="mb-t"><span>' + TXT.l1 + '</span><span>' + TXT.l2.replace(/\.$/, '<em>.</em>') + '</span></h1>' +
      '<p class="mb-s">' + TXT.sub + '</p>' +
      '<a class="mb-b" href="' + TXT.url + '">' + TXT.boton + FLECHA + '</a>' +
    '</div><span class="mb-sc" aria-hidden="true"></span>';

  var st = document.createElement('style');
  st.id = 'mbStyles';
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- Video según el dispositivo ---------- */
  var vid = sec.querySelector('.mb-v'), actual = '';
  vid.muted = true; vid.defaultMuted = true;
  function elegirVideo() {
    var url = window.matchMedia('(max-width:767px)').matches ? VIDEO_CEL : VIDEO_PC;
    if (url === actual) return;
    actual = url;
    vid.src = url;
    vid.load();
    var p = vid.play();
    if (p && p.catch) p.catch(function () {});
  }
  elegirVideo();
  window.addEventListener('resize', function () { clearTimeout(elegirVideo._t); elegirVideo._t = setTimeout(elegirVideo, 250); });
  /* Si el navegador frenó el autoplay, arranca con el primer toque */
  ['touchstart', 'click', 'scroll'].forEach(function (ev) {
    window.addEventListener(ev, function f() { if (vid.paused) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); } window.removeEventListener(ev, f); }, { passive: true, once: true });
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && vid.paused) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); } });

  /* ---------- Menú transparente + ubicación ---------- */
  /* Toma todo lo que está arriba del banner (logo, menú, etc.) y lo deja flotando sobre el video */
  function zona() {
    var out = [], n = sec;
    while (n && n !== document.body) {
      var p = n.previousElementSibling;
      while (p) {
        var t = p.tagName;
        if (p.id !== 'mAnn' && !/^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE)$/.test(t)) {
          var cs = getComputedStyle(p);
          if (cs.display !== 'none' && (cs.position !== 'fixed' || /^(HEADER|NAV)$/.test(t) || p.querySelector('header,nav'))) out.push(p);
        }
        p = p.previousElementSibling;
      }
      n = n.parentElement;
    }
    return out;
  }
  function ajustar() {
    zona().forEach(function (el) {
      el.classList.add('mb-hz');
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      el.style.zIndex = '60';
    });
    sec.style.marginTop = '0px';
    var ann = document.getElementById('mAnn');
    var base = ann ? ann.getBoundingClientRect().bottom + window.pageYOffset : 0;
    var top = sec.getBoundingClientRect().top + window.pageYOffset;
    var pull = Math.max(0, Math.round(top - base));
    sec.style.marginTop = (-pull) + 'px';
  }
  function ubicar() {
    var cont = document.querySelector('.js-home-sections-container, #content, .js-content, main');
    if (!cont) return;
    if (cont.firstElementChild !== sec) cont.insertBefore(sec, cont.firstChild);
    ajustar();
  }
  function scrollEstado() {
    document.body.classList.toggle('mb-top', (window.scrollY || 0) < 40);
  }
  function arrancar() {
    document.body.classList.add('mb-home', 'mb-top');
    ubicar();
    var n = 0, t = setInterval(function () { ubicar(); if (++n > 40) clearInterval(t); }, 300);
    window.addEventListener('resize', ajustar);
    window.addEventListener('scroll', scrollEstado, { passive: true });
    window.addEventListener('load', ajustar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar); else arrancar();
})();


/* ====== CATEGORÍAS · CAJAS DE ZAPATILLAS QUE SE ABREN ======
   PC: pasá el mouse y la caja se abre. Celular: al tocar se abre y te lleva a la categoría.
   Va justo debajo del banner. Solo en el inicio. */
(function () {
  if (window.__mCats || document.getElementById('mCategorias')) return;
  if (!window.__mHome) return;
  window.__mCats = true;

  /* ---------- Marcas (editables) ----------
     url: link de la categoría en tu tienda (revisá que coincida con tus categorías).
     c: color de la caja. */
  var L = 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/Logos%20milenio/LOGOS%20CATEGORIAS%20MILIENIO/';
  var CATS = [
    { n: 'Adidas',      img: L + 'jd-lg-adidas-2.webp', url: '/adidas/',       c: '#1f5fbf' },
    { n: 'New Balance', img: L + 'jd-lg-nb-2.webp',     url: '/new-balance/',  c: '#6e6e6e' },
    { n: 'Nike',        img: L + 'jd-lg-nike-2.webp',   url: '/nike/',         c: '#d92b20' },
    { n: 'Puma',        img: L + 'jd-lg-puma-4.webp',   url: '/puma/',         c: '#2b9a4a' },
    { n: 'Vans',        img: L + 'jd-lg-vans-2.webp',   url: '/vans/',         c: '#b3382c' }
  ];

  var css = `
.mc{position:relative;overflow:hidden;background:#fff;padding:64px 0 70px;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.mc *{box-sizing:border-box;margin:0;padding:0}
.mc-wrap{max-width:1280px;margin:0 auto;padding:0 4.4%}
.mc-head{text-align:center;margin-bottom:46px}
.mc-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.68rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#8a7a77;margin-bottom:.8rem}
.mc-tag i{display:inline-block;width:2.2rem;height:2px;background:var(--m-r)}
.mc-title{position:relative;display:inline-block;padding-bottom:16px;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(2.1rem,4.8vw,3.4rem);line-height:1.02;letter-spacing:.01em;text-transform:uppercase;color:var(--m-k)}
.mc-title em{font-style:normal;color:var(--m-r)}
.mc-title::after{content:"";position:absolute;left:50%;bottom:0;width:0;height:4px;border-radius:4px;background:var(--m-r);transform:translateX(-50%);transition:width .9s cubic-bezier(.2,.9,.2,1) .4s}
.mc-head.vis .mc-title::after{width:64px}
.mc-sub{margin-top:12px;font-size:.95rem;color:#7a6b68}
.mc-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:28px}

.mc-box{display:block;text-decoration:none!important;color:var(--m-k)!important;-webkit-tap-highlight-color:transparent;outline:none}
.mc-scene{position:relative;display:block;width:100%;aspect-ratio:1/1;perspective:1000px;transition:transform .5s cubic-bezier(.2,.9,.2,1)}
.mc-shadow{position:absolute;left:8%;right:8%;bottom:1%;height:7%;border-radius:50%;background:radial-gradient(closest-side,rgba(22,17,15,.38),transparent);transition:transform .6s,opacity .6s}

/* interior */
.mc-in{position:absolute;left:4%;right:4%;top:22%;height:48%;border-radius:10px 10px 0 0;overflow:hidden;
  background:repeating-linear-gradient(135deg,#f7ecea 0 14px,#fff 14px 28px);
  box-shadow:inset 0 16px 24px rgba(22,17,15,.35);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center}
.mc-in::before{content:"";position:absolute;inset:0;background:radial-gradient(70% 90% at 50% 100%,rgba(255,255,255,.9),transparent 70%);pointer-events:none}
.mc-in b{position:relative;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(1.3rem,2.2vw,1.9rem);letter-spacing:.04em;text-transform:uppercase;line-height:1;color:var(--c);transform:translateY(34px) scale(.6);opacity:0;transition:transform .6s cubic-bezier(.3,1.5,.4,1) .25s,opacity .4s .25s}
.mc-in small{position:relative;display:inline-block;padding:7px 14px;border-radius:999px;background:var(--m-k);color:#fff;font-size:.6rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;transform:translateY(34px);opacity:0;transition:transform .6s cubic-bezier(.3,1.5,.4,1) .4s,opacity .4s .4s}

/* cuerpo de la caja */
.mc-bd{position:absolute;left:3%;right:3%;top:58%;height:36%;border-radius:4px 4px 14px 14px;z-index:2;
  background:linear-gradient(180deg,var(--c) 0%,var(--c) 40%,rgba(0,0,0,.28) 100%),var(--c);
  box-shadow:0 14px 26px rgba(22,17,15,.28),inset 0 -8px 0 rgba(0,0,0,.18)}
.mc-bd::before{content:"";position:absolute;left:6%;right:6%;top:30%;height:3px;border-radius:3px;background:rgba(255,255,255,.35)}
.mc-bd::after{content:"MILENIO SHOES";position:absolute;left:0;right:0;bottom:16%;text-align:center;font-size:.58rem;font-weight:700;letter-spacing:.3em;color:rgba(255,255,255,.7)}

/* tapa */
.mc-ld{position:absolute;left:0;right:0;top:22%;height:50%;z-index:3;border-radius:12px 12px 6px 6px;transform-origin:50% 0;transform-style:preserve-3d;
  background:linear-gradient(160deg,rgba(255,255,255,.28) 0%,transparent 42%),var(--c);
  box-shadow:0 12px 22px rgba(22,17,15,.3),inset 0 -10px 0 rgba(0,0,0,.2);
  display:grid;place-items:center;transition:transform .85s cubic-bezier(.3,1.35,.45,1)}
.mc-ld img{display:block;width:68%;max-height:62%;object-fit:contain;backface-visibility:hidden;-webkit-backface-visibility:hidden;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35));transition:transform .5s}

.mc-name{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:14px;padding:0 4px;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-size:1.3rem;letter-spacing:.05em;text-transform:uppercase;line-height:1;color:var(--m-k)}
.mc-name svg{flex:none;width:22px;height:22px;fill:none;stroke:var(--m-r);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:transform .35s}

/* estado abierto */
.mc-box.open .mc-ld,.mc-box:focus-visible .mc-ld{transform:rotateX(-114deg)}
.mc-box.open .mc-ld img{transform:scale(.9)}
.mc-box.open .mc-in b,.mc-box.open .mc-in small,.mc-box:focus-visible .mc-in b,.mc-box:focus-visible .mc-in small{transform:none;opacity:1}
.mc-box.open .mc-scene{transform:translateY(-6px)}
.mc-box.open .mc-name svg{transform:translateX(6px)}
.mc-box.open .mc-shadow{transform:scaleX(1.12);opacity:.8}
@media(hover:hover){
  .mc-box:hover .mc-ld{transform:rotateX(-114deg)}
  .mc-box:hover .mc-ld img{transform:scale(.9)}
  .mc-box:hover .mc-in b,.mc-box:hover .mc-in small{transform:none;opacity:1}
  .mc-box:hover .mc-scene{transform:translateY(-6px)}
  .mc-box:hover .mc-name svg{transform:translateX(6px)}
  .mc-box:hover .mc-shadow{transform:scaleX(1.12);opacity:.8}
}
/* entrada al hacer scroll */
.mc-box{opacity:0;transform:translateY(34px);transition:opacity .7s ease var(--dl,0s),transform .7s cubic-bezier(.2,.9,.2,1) var(--dl,0s)}
.mc.in .mc-box{opacity:1;transform:none}

@media(max-width:1000px){.mc-grid{grid-template-columns:repeat(3,1fr);gap:26px 18px}}
@media(max-width:700px){
  .mc{padding:42px 0 48px}
  .mc-head{margin-bottom:28px}
  .mc-tag{font-size:.6rem;letter-spacing:.24em}
  .mc-tag i{width:1.5rem}
  .mc-sub{font-size:.85rem}
  .mc-grid{grid-template-columns:repeat(2,1fr);gap:22px 14px}
  .mc-box:last-child:nth-child(odd){grid-column:1/-1;width:50%;justify-self:center}
  .mc-name{font-size:1.05rem;margin-top:10px}
  .mc-name svg{width:18px;height:18px}
  .mc-in small{font-size:.5rem;padding:6px 10px}
  .mc-bd::after{font-size:.48rem}
}
@media(prefers-reduced-motion:reduce){.mc-box{opacity:1;transform:none;transition:none}.mc-ld,.mc-in b,.mc-in small,.mc-scene{transition:none}}`;

  var FL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var items = CATS.map(function (c, i) {
    return '<a class="mc-box" href="' + c.url + '" aria-label="Ver zapatillas ' + c.n + '" style="--c:' + c.c + ';--dl:' + (i * 0.09).toFixed(2) + 's">' +
      '<span class="mc-scene">' +
        '<span class="mc-shadow"></span>' +
        '<span class="mc-in"><b>' + c.n + '</b><small>Ver productos</small></span>' +
        '<span class="mc-bd"></span>' +
        '<span class="mc-ld"><img src="' + c.img + '" alt="' + c.n + '" loading="lazy"></span>' +
      '</span>' +
      '<span class="mc-name"><span>' + c.n + '</span>' + FL + '</span></a>';
  }).join('');

  var sec = document.createElement('section');
  sec.className = 'mc';
  sec.id = 'mCategorias';
  sec.setAttribute('aria-label', 'Categorías por marca');
  sec.innerHTML =
    '<div class="mc-wrap">' +
      '<div class="mc-head m-rv"><span class="mc-tag"><i></i>Categorías<i></i></span><br>' +
        '<h2 class="mc-title">Elegí tu <em>marca</em></h2>' +
        '<p class="mc-sub">Abrí la caja y encontrá tus zapatillas favoritas</p></div>' +
      '<div class="mc-grid">' + items + '</div>' +
    '</div>';

  var st = document.createElement('style');
  st.id = 'mcStyles';
  st.textContent = css;
  document.head.appendChild(st);

  /* Celular: al tocar se abre la caja y después te lleva a la categoría */
  [].forEach.call(sec.querySelectorAll('.mc-box'), function (b) {
    b.addEventListener('click', function (e) {
      if (!window.matchMedia('(hover:none)').matches) return;
      if (b.getAttribute('data-go')) return;
      e.preventDefault();
      b.classList.add('open');
      b.setAttribute('data-go', '1');
      setTimeout(function () { location.href = b.getAttribute('href'); }, 900);
    });
  });

  window.__mReveal(sec);
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      if (es[es.length - 1].isIntersecting) { io.disconnect(); sec.classList.add('in'); }
    }, { threshold: 0.12 });
    io.observe(sec);
  } else { sec.classList.add('in'); }

  window.__mPlace(sec, 'mBanner');
})();


/* ====== REDES SOCIALES · Instagram + TikTok ======
   Va justo debajo de los productos destacados. Solo en el inicio. */
(function () {
  if (window.__mSocial || document.getElementById('mSocial')) return;
  if (!window.__mHome) return;
  window.__mSocial = true;

  var IG = { user: '@milenioshoes', url: window.MS_DATOS.instagram };
  var TT = { user: '@_milenioshoessf_', url: window.MS_DATOS.tiktok };
  var CINTA = ['@milenioshoes', 'Seguinos', 'Nuevos ingresos', '3 cuotas sin interés', window.MS_DESC + '% OFF por transferencia', 'Milenio Shoes'];

  var css = `
.mso{position:relative;overflow:hidden;isolation:isolate;padding:68px 0 0;background:linear-gradient(160deg,#2a1b18 0%,#16110f 55%,#0d0908 100%);color:#fff;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.mso *{box-sizing:border-box;margin:0;padding:0}
.mso::before,.mso::after{content:"";position:absolute;z-index:-1;border-radius:50%;pointer-events:none}
.mso::before{width:480px;height:480px;left:-160px;top:-140px;background:radial-gradient(circle,rgba(192,57,43,.4),transparent 70%)}
.mso::after{width:560px;height:560px;right:-190px;bottom:-190px;background:radial-gradient(circle,rgba(192,57,43,.32),transparent 70%)}
.mso-wrap{max-width:1200px;margin:0 auto;padding:0 4.4% 58px}
.mso-head{text-align:center;max-width:640px;margin:0 auto 40px}
.mso-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.68rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:var(--m-s);margin-bottom:.8rem}
.mso-tag i{display:inline-block;width:2.2rem;height:2px;background:var(--m-r)}
.mso-title{position:relative;display:inline-block;padding-bottom:16px;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(2.1rem,4.8vw,3.4rem);line-height:1.02;letter-spacing:.01em;text-transform:uppercase;color:#fff}
.mso-title em{font-style:normal;color:#f08a7e}
.mso-title::after{content:"";position:absolute;left:50%;bottom:0;width:0;height:4px;border-radius:4px;background:var(--m-r);transform:translateX(-50%);transition:width 1s cubic-bezier(.2,.9,.2,1) .5s}
.mso-head.vis .mso-title::after{width:70px}
.mso-sub{margin-top:12px;font-size:.98rem;line-height:1.55;color:rgba(255,255,255,.72)}
.mso-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.mso-grid>article{display:flex}
.mso-box{position:relative;width:100%;overflow:hidden;isolation:isolate;border-radius:26px;padding:34px 34px 30px;min-height:330px;display:flex;flex-direction:column;gap:14px;text-decoration:none!important;transition:transform .4s cubic-bezier(.2,.9,.2,1),box-shadow .4s}
.mso-box:hover{transform:translateY(-7px)}
.mso-ig{background:linear-gradient(145deg,#d9503f,#C0392B 55%,#8e251b);color:#fff!important;box-shadow:0 20px 44px rgba(0,0,0,.4)}
.mso-ig:hover{box-shadow:0 28px 56px rgba(192,57,43,.45)}
.mso-tt{background:linear-gradient(150deg,#241a17,#0f0b0a);color:#fff!important;border:1px solid rgba(240,138,126,.25);box-shadow:0 20px 44px rgba(0,0,0,.45)}
.mso-tt:hover{box-shadow:0 28px 56px rgba(0,0,0,.6),0 0 40px rgba(192,57,43,.3)}
.mso-ghost{position:absolute;z-index:-1;right:-26px;bottom:-26px;width:200px;height:200px;stroke-width:1.4;color:#fff;opacity:.16;animation:msoFl 7s ease-in-out infinite}
@keyframes msoFl{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-14px) rotate(4deg)}}
.mso-sk{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.mso-sk.f{fill:currentColor;stroke:none}
.mso-top{display:flex;align-items:center;gap:14px}
.mso-ic{flex:none;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;transition:transform .5s cubic-bezier(.2,.9,.2,1)}
.mso-ic svg{width:28px;height:28px}
.mso-box:hover .mso-ic{transform:rotate(-12deg) scale(1.08)}
.mso-ig .mso-ic{background:#fff;color:var(--m-r)}
.mso-tt .mso-ic{background:var(--m-r);color:#fff}
.mso-who{display:flex;flex-direction:column;line-height:1.25;min-width:0}
.mso-who strong{font-size:1.05rem;font-weight:700;word-break:break-all}
.mso-who em{font-style:normal;font-size:.72rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;opacity:.7}
.mso-num{margin-top:10px;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(3.8rem,7vw,6.2rem);line-height:.95;letter-spacing:.01em;font-variant-numeric:tabular-nums}
.mso-tt .mso-num{color:#f2a79d}
.mso-lab{margin-top:-2px;font-size:.78rem;font-weight:700;letter-spacing:.24em;text-transform:uppercase}
.mso-barw{height:6px;border-radius:6px;overflow:hidden;max-width:25rem;background:rgba(255,255,255,.25)}
.mso-tt .mso-barw{background:rgba(255,255,255,.12)}
.mso-fill{display:block;height:100%;width:0;border-radius:6px;background:#fff}
.mso-tt .mso-fill{background:linear-gradient(90deg,#f2a79d,#C0392B)}
.mso-txt{max-width:25rem;font-size:.97rem;line-height:1.55;opacity:.88}
.mso-btn{position:relative;overflow:hidden;align-self:flex-start;margin-top:auto;display:inline-flex;align-items:center;gap:12px;padding:11px 11px 11px 24px;border-radius:999px;font-size:.72rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;line-height:1;transition:gap .25s,background .25s}
.mso-btn::before{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);transition:left .7s}
.mso-box:hover .mso-btn::before{left:130%}
.mso-btn svg{flex:none;width:28px;height:28px;padding:7px;border-radius:50%;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s}
.mso-ig .mso-btn{background:#fff;color:var(--m-r)}
.mso-ig .mso-btn svg{background:var(--m-r);stroke:#fff}
.mso-tt .mso-btn{background:var(--m-r);color:#fff}
.mso-tt .mso-btn svg{background:#fff;stroke:var(--m-r)}
.mso-box:hover .mso-btn{gap:16px}
.mso-box:hover .mso-btn svg{transform:translateX(3px)}
.mso-marq{position:relative;overflow:hidden;white-space:nowrap;padding:15px 0;background:var(--m-r);color:#fff}
.mso-track{display:inline-flex;align-items:center;gap:26px;animation:msoMq 40s linear infinite}
.mso-marq:hover .mso-track{animation-play-state:paused}
.mso-track span{font-weight:700;font-size:1.02rem;letter-spacing:.14em;text-transform:uppercase}
.mso-track i{font-style:normal;font-size:.9rem;color:rgba(255,255,255,.6)}
@keyframes msoMq{to{transform:translateX(-50%)}}
@media(max-width:767px){
  .mso{padding-top:44px}
  .mso-wrap{padding-bottom:36px}
  .mso-head{margin-bottom:28px}
  .mso-tag{font-size:.6rem;letter-spacing:.24em}
  .mso-tag i{width:1.5rem}
  .mso-sub{font-size:.86rem}
  .mso-grid{grid-template-columns:1fr;gap:16px}
  .mso-box{padding:24px 22px 22px;min-height:0;border-radius:22px;gap:11px}
  .mso-ic{width:46px;height:46px}
  .mso-ic svg{width:23px;height:23px}
  .mso-who strong{font-size:.9rem}
  .mso-num{font-size:3.8rem}
  .mso-ghost{width:130px;height:130px}
  .mso-txt{font-size:.88rem}
  .mso-btn{font-size:.66rem;padding-left:20px}
  .mso-track span{font-size:.82rem}
  .mso-track{gap:18px}
  .mso-marq{padding:12px 0}
}
@media(prefers-reduced-motion:reduce){.mso-ghost,.mso-track{animation:none}.mso-title::after{width:70px;transition:none}}`;

  var FLECHA = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var cinta = '';
  for (var i = 0; i < 4; i++) CINTA.forEach(function (t) { cinta += '<span>' + t + '</span><i>✦</i>'; });

  var html =
'<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
  '<symbol id="msoIg" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></symbol>' +
  '<symbol id="msoTt" viewBox="0 0 24 24"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 2.6-2.6c.27 0 .53.04.77.12V9.66a5.7 5.7 0 0 0-.77-.05A5.7 5.7 0 0 0 4.2 15.3a5.7 5.7 0 0 0 5.66 5.7 5.7 5.7 0 0 0 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.25-1.48z"/></symbol>' +
'</svg>' +
'<div class="mso-wrap">' +
  '<div class="mso-head m-rv"><span class="mso-tag"><i></i>Comunidad Milenio<i></i></span><br>' +
    '<h2 class="mso-title">Seguinos en <em>redes</em></h2>' +
    '<p class="mso-sub">Nuevos ingresos, novedades y promos antes que nadie. Sumate a la comunidad.</p></div>' +
  '<div class="mso-grid">' +
    '<article class="m-rv l" style="--d:.1s"><a class="mso-box mso-ig" href="' + IG.url + '" target="_blank" rel="noopener">' +
      '<svg class="mso-sk mso-ghost" viewBox="0 0 24 24"><use href="#msoIg"/></svg>' +
      '<div class="mso-top"><span class="mso-ic"><svg class="mso-sk" viewBox="0 0 24 24"><use href="#msoIg"/></svg></span>' +
        '<span class="mso-who"><strong>' + IG.user + '</strong><em>Instagram</em></span></div>' +
      '<div class="mso-num" data-meta="13100">+0</div><div class="mso-lab">seguidores en Instagram</div><div class="mso-barw"><span class="mso-fill"></span></div>' +
      '<p class="mso-txt">Mirá todos los modelos, lanzamientos y promos en nuestro Instagram.</p>' +
      '<span class="mso-btn">Seguinos en Instagram ' + FLECHA + '</span></a></article>' +
    '<article class="m-rv r" style="--d:.25s"><a class="mso-box mso-tt" href="' + TT.url + '" target="_blank" rel="noopener">' +
      '<svg class="mso-sk f mso-ghost" viewBox="0 0 24 24"><use href="#msoTt"/></svg>' +
      '<div class="mso-top"><span class="mso-ic"><svg class="mso-sk f" viewBox="0 0 24 24"><use href="#msoTt"/></svg></span>' +
        '<span class="mso-who"><strong>' + TT.user + '</strong><em>TikTok</em></span></div>' +
      '<div class="mso-num" data-meta="919">+0</div><div class="mso-lab">seguidores en TikTok</div><div class="mso-barw"><span class="mso-fill"></span></div>' +
      '<p class="mso-txt">Todo lo nuevo de Milenio Shoes en formato video, directo desde el local.</p>' +
      '<span class="mso-btn">Seguinos en TikTok ' + FLECHA + '</span></a></article>' +
  '</div>' +
'</div>' +
'<div class="mso-marq" aria-hidden="true"><div class="mso-track">' + cinta + cinta + '</div></div>';

  var sec = document.createElement('section');
  sec.className = 'mso';
  sec.id = 'mSocial';
  sec.setAttribute('aria-label', 'Seguinos en redes sociales');
  sec.innerHTML = html;

  var st = document.createElement('style');
  st.id = 'msoStyles';
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- Contador que sube hasta el número final ---------- */
  var reducido = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function fmt(n) { return '+' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function contar(el) {
    if (el.getAttribute('data-run')) return;
    el.setAttribute('data-run', '1');
    var meta = parseFloat(el.getAttribute('data-meta')) || 0;
    var fill = el.closest('.mso-box').querySelector('.mso-fill');
    if (reducido) { el.textContent = fmt(meta); fill.style.width = '100%'; return; }
    var t0 = null, dur = 2800;
    function paso(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(meta * e);
      fill.style.width = (e * 100).toFixed(1) + '%';
      if (k < 1) requestAnimationFrame(paso);
      else { el.textContent = fmt(meta); fill.style.width = '100%'; }
    }
    requestAnimationFrame(paso);
  }
  window.__mReveal(sec, function (x) {
    var n = x.querySelector('.mso-num');
    if (n) setTimeout(function () { contar(n); }, 350);
  });

  /* ---------- Ubicar debajo de los productos destacados ---------- */
  function ubicar() {
    var ref = null, l;
    l = document.querySelectorAll('.js-section-products-featured');
    if (l.length) ref = l[l.length - 1];
    else {
      l = document.querySelectorAll('.js-section-products-new, .js-section-products-sale');
      ref = l.length ? l[l.length - 1] : document.getElementById('mCategorias');
    }
    if (!ref) return;
    if (ref.nextElementSibling !== sec) ref.insertAdjacentElement('afterend', sec);
  }
  function arrancar() { ubicar(); var n = 0, t = setInterval(function () { ubicar(); if (++n > 40) clearInterval(t); }, 300); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar); else arrancar();
})();


/* ====== LO QUE DICEN LOS QUE YA ELIGIERON MILENIO · carrusel infinito ======
   Va debajo de las redes. Solo en el inicio. Agregá o quitá fotos en FOTOS. */
(function () {
  if (window.__mClientes || document.getElementById('mClientes')) return;
  if (!window.__mHome) return;
  window.__mClientes = true;

  var B = 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/Lo%20que%20dicen%20Milenio/Clientes/';
  var FOTOS = [
    'imgi_1_570153053_17921243157189141_8766481854793899910_n.jpg',
    'imgi_1_572919472_17921252442189141_8285742081691424457_n.jpg',
    'imgi_1_574725118_17922113610189141_4026618760308153067_n.jpg',
    'imgi_1_580116123_17922646560189141_104001613678506177_n.jpg',
    'imgi_1_583102891_17923416855189141_8017478622556497813_n.jpg',
    'imgi_1_600873575_17927043624189141_8747755965594624240_n.jpg',
    'imgi_1_750278373_17957833200189141_7141536161179759845_n.jpg',
    'imgi_1_755807206_17958296127189141_9030186756540441903_n.jpg'
  ];

  var css = `
.mcl{position:relative;overflow:hidden;background:var(--m-p);padding:68px 0 72px;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.mcl *{box-sizing:border-box;margin:0;padding:0}
.mcl-head{text-align:center;max-width:700px;margin:0 auto 34px;padding:0 4.4%}
.mcl-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.68rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#8a7a77;margin-bottom:.8rem}
.mcl-tag i{display:inline-block;width:2.2rem;height:2px;background:var(--m-r)}
.mcl-title{position:relative;display:inline-block;padding-bottom:16px;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(2.1rem,4.6vw,3.3rem);line-height:1.05;letter-spacing:.01em;text-transform:uppercase;color:var(--m-k)}
.mcl-title em{font-style:normal;color:var(--m-r)}
.mcl-title::after{content:"";position:absolute;left:50%;bottom:0;width:0;height:4px;border-radius:4px;background:var(--m-r);transform:translateX(-50%);transition:width .9s cubic-bezier(.2,.9,.2,1) .4s}
.mcl-head.vis .mcl-title::after{width:64px}
.mcl-sub{margin-top:12px;font-size:.95rem;line-height:1.5;color:#7a6b68}
.mcl-view{overflow:hidden;padding:10px 0 18px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.mcl-track{display:flex;width:max-content;animation:mclMove 70s linear infinite;will-change:transform}
.mcl-view:hover .mcl-track{animation-play-state:paused}
.mcl-half{display:flex;gap:20px;padding-right:20px;flex:none}
@keyframes mclMove{to{transform:translate3d(-50%,0,0)}}
.mcl-card{position:relative;flex:none;width:290px;aspect-ratio:4/5;border-radius:24px;overflow:hidden;background:#fff;border:1px solid var(--m-l);box-shadow:0 14px 30px rgba(22,17,15,.14);transition:transform .4s cubic-bezier(.2,.9,.2,1),box-shadow .4s}
.mcl-card:hover{transform:translateY(-8px) rotate(-1deg);box-shadow:0 24px 44px rgba(192,57,43,.28)}
.mcl-card img{display:block;width:100%;height:100%;object-fit:cover}
.mcl-card::after{content:"Cliente Milenio ✓";position:absolute;left:12px;bottom:12px;padding:6px 12px;border-radius:999px;background:rgba(22,17,15,.78);color:#fff;font-size:.6rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;backdrop-filter:blur(4px)}
@media(max-width:767px){
  .mcl{padding:42px 0 46px}
  .mcl-head{margin-bottom:22px}
  .mcl-tag{font-size:.6rem;letter-spacing:.24em}
  .mcl-tag i{width:1.5rem}
  .mcl-sub{font-size:.85rem}
  .mcl-card{width:210px;border-radius:18px}
  .mcl-half{gap:12px;padding-right:12px}
  .mcl-track{animation-duration:55s}
}
@media(prefers-reduced-motion:reduce){.mcl-track{animation:none}.mcl-view{overflow-x:auto}.mcl-title::after{width:64px;transition:none}}`;

  var set = FOTOS.map(function (f) { return '<div class="mcl-card"><img src="' + B + f + '" alt="Cliente de Milenio Shoes" loading="lazy"></div>'; }).join('');
  var half = '<div class="mcl-half">' + set + '</div>';

  var sec = document.createElement('section');
  sec.className = 'mcl';
  sec.id = 'mClientes';
  sec.setAttribute('aria-label', 'Lo que dicen nuestros clientes');
  sec.innerHTML =
    '<div class="mcl-head m-rv"><span class="mcl-tag"><i></i>Clientes felices<i></i></span><br>' +
      '<h2 class="mcl-title">Lo que dicen los que ya <em>eligieron Milenio</em></h2>' +
      '<p class="mcl-sub">Zapatillas que llegan a todo el país y clientes que vuelven a elegirnos.</p></div>' +
    '<div class="mcl-view m-rv" style="--d:.15s"><div class="mcl-track">' + half + half.replace('class="mcl-half"', 'class="mcl-half" aria-hidden="true"') + '</div></div>';

  var st = document.createElement('style');
  st.id = 'mclStyles';
  st.textContent = css;
  document.head.appendChild(st);

  window.__mReveal(sec);
  window.__mPlace(sec, 'mSocial');
})();


/* ====== UBICACIÓN · Milenio Shoes ======
   Va debajo de los clientes. Editá dirección y horarios arriba de todo, en MS_DATOS. */
(function () {
  if (window.__mUbic || document.getElementById('mUbicacion')) return;
  if (!window.__mHome) return;
  window.__mUbic = true;

  var D = window.MS_DATOS;
  var MENSAJE = 'Hola! Quiero consultar por Milenio Shoes.';

  var css = `
.mu{position:relative;overflow:hidden;background:#fff;padding:68px 0 72px;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.mu *{box-sizing:border-box;margin:0;padding:0}
.mu-wrap{max-width:1200px;margin:0 auto;padding:0 4.4%}
.mu-head{text-align:center;max-width:640px;margin:0 auto 38px}
.mu-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.68rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#8a7a77;margin-bottom:.8rem}
.mu-tag i{display:inline-block;width:2.2rem;height:2px;background:var(--m-r)}
.mu-title{position:relative;display:inline-block;padding-bottom:16px;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(2.1rem,4.6vw,3.3rem);line-height:1.02;letter-spacing:.01em;text-transform:uppercase;color:var(--m-k)}
.mu-title em{font-style:normal;color:var(--m-r)}
.mu-title::after{content:"";position:absolute;left:50%;bottom:0;width:0;height:4px;border-radius:4px;background:var(--m-r);transform:translateX(-50%);transition:width .9s cubic-bezier(.2,.9,.2,1) .4s}
.mu-head.vis .mu-title::after{width:64px}
.mu-sub{margin-top:12px;font-size:.95rem;line-height:1.5;color:#7a6b68}
.mu-grid{display:grid;grid-template-columns:1fr 1.15fr;gap:24px;align-items:stretch}
.mu-info{display:flex;flex-direction:column;gap:18px;padding:34px;border-radius:28px;background:linear-gradient(145deg,#2a1b18,#16110f);color:#fff;box-shadow:0 22px 46px rgba(22,17,15,.3);position:relative;overflow:hidden;isolation:isolate}
.mu-info::before{content:"";position:absolute;z-index:-1;width:320px;height:320px;right:-110px;top:-110px;border-radius:50%;background:radial-gradient(circle,rgba(192,57,43,.55),transparent 70%)}
.mu-row{display:flex;gap:16px;align-items:flex-start}
.mu-ic{flex:none;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:var(--m-r);color:#fff;transition:transform .5s cubic-bezier(.2,.9,.2,1)}
.mu-row:hover .mu-ic{transform:rotate(-10deg) scale(1.1)}
.mu-ic svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.mu-row small{display:block;font-size:.66rem;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:#f2a79d;margin-bottom:5px}
.mu-row p{font-size:1rem;line-height:1.5;color:rgba(255,255,255,.92)}
.mu-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:auto;padding-top:8px}
.mu-b{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:12px;padding:13px 24px 13px 14px;border-radius:999px;font-size:.72rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;line-height:1;text-decoration:none!important;transition:transform .25s,box-shadow .25s,background .25s,color .25s}
.mu-b::before{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);transition:left .7s}
.mu-b:hover{transform:translateY(-3px)}
.mu-b:hover::before{left:130%}
.mu-b i{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center}
.mu-b svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}
.mu-b.g{background:var(--m-r);color:#fff!important;box-shadow:0 12px 24px rgba(192,57,43,.4)}
.mu-b.g i{background:#fff;color:var(--m-r)}
.mu-b.g:hover{box-shadow:0 18px 30px rgba(192,57,43,.55)}
.mu-b.w{background:#25d366;color:#06301a!important;box-shadow:0 12px 24px rgba(37,211,102,.3)}
.mu-b.w i{background:#fff;color:#25d366}
.mu-b.w svg{fill:currentColor;stroke:none}

/* mapa animado */
.mu-map{position:relative;display:block;min-height:420px;border-radius:28px;overflow:hidden;text-decoration:none!important;background:#fbeae7;border:1px solid var(--m-l);box-shadow:0 22px 46px rgba(192,57,43,.2);isolation:isolate;transition:transform .4s cubic-bezier(.2,.9,.2,1),box-shadow .4s}
.mu-map:hover{transform:translateY(-5px);box-shadow:0 30px 56px rgba(192,57,43,.32)}
.mu-svg{position:absolute;inset:0;width:100%;height:100%}
.mu-road{fill:none;stroke:#fff;stroke-width:14;stroke-linecap:round}
.mu-road.s{stroke-width:8}
.mu-block{fill:#f6d3cd}
.mu-park{fill:#e3ddc8}
.mu-route{fill:none;stroke:var(--m-r);stroke-width:5;stroke-linecap:round;stroke-dasharray:10 12;animation:muDash 1.4s linear infinite}
@keyframes muDash{to{stroke-dashoffset:-44}}
.mu-pin{position:absolute;left:62%;top:46%;width:0;height:0}
.mu-pulse{position:absolute;left:-50px;top:-50px;width:100px;height:100px;border-radius:50%;background:rgba(192,57,43,.3);animation:muPulse 2.2s ease-out infinite}
.mu-pulse.b{animation-delay:1.1s}
@keyframes muPulse{0%{transform:scale(.2);opacity:.9}100%{transform:scale(1.6);opacity:0}}
.mu-mk{position:absolute;left:-26px;top:-72px;width:52px;height:72px;animation:muBounce 1.8s ease-in-out infinite;filter:drop-shadow(0 8px 6px rgba(22,17,15,.35))}
@keyframes muBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
.mu-tagmap{position:absolute;left:50%;transform:translateX(-50%);top:-130px;white-space:nowrap;padding:8px 16px;border-radius:999px;background:var(--m-k);color:#fff;font-size:.72rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;box-shadow:0 10px 20px rgba(22,17,15,.3)}
.mu-open{position:absolute;right:18px;bottom:18px;display:inline-flex;align-items:center;gap:10px;padding:12px 18px;border-radius:999px;background:#fff;color:var(--m-r);font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;box-shadow:0 10px 22px rgba(22,17,15,.2);transition:background .25s,color .25s}
.mu-map:hover .mu-open{background:var(--m-r);color:#fff}
.mu-open svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:900px){.mu-grid{grid-template-columns:1fr}.mu-map{min-height:320px}}
@media(max-width:767px){
  .mu{padding:42px 0 46px}
  .mu-head{margin-bottom:26px}
  .mu-tag{font-size:.6rem;letter-spacing:.24em}
  .mu-tag i{width:1.5rem}
  .mu-sub{font-size:.85rem}
  .mu-info{padding:24px 20px;border-radius:22px;gap:16px}
  .mu-row p{font-size:.92rem}
  .mu-b{width:100%;justify-content:flex-start;font-size:.7rem}
  .mu-map{border-radius:22px;min-height:300px}
  .mu-open{right:12px;bottom:12px;font-size:.62rem}
}
@media(prefers-reduced-motion:reduce){.mu-route,.mu-pulse,.mu-mk{animation:none}.mu-title::after{width:64px;transition:none}}`;

  var I = {
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>'
  };

  var horarios = (D.horarios || []).map(function (h) { return h; }).join('<br>');

  var mapa =
    '<svg class="mu-svg" viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="600" height="440" fill="#fbeae7"/>' +
      '<rect class="mu-block" x="30" y="30" width="150" height="110" rx="14"/><rect class="mu-block" x="230" y="30" width="120" height="110" rx="14"/>' +
      '<rect class="mu-block" x="410" y="30" width="160" height="110" rx="14"/><rect class="mu-park" x="30" y="200" width="150" height="90" rx="14"/>' +
      '<rect class="mu-block" x="230" y="200" width="120" height="90" rx="14"/><rect class="mu-block" x="410" y="200" width="160" height="90" rx="14"/>' +
      '<rect class="mu-block" x="30" y="350" width="150" height="70" rx="14"/><rect class="mu-block" x="230" y="350" width="340" height="70" rx="14"/>' +
      '<path class="mu-road" d="M0 170H600M0 320H600M205 0V440M380 0V440"/>' +
      '<path class="mu-road s" d="M0 90H205M380 250H600M95 320V440"/>' +
      '<path class="mu-route" d="M0 170H205V320H380V170H372"/>' +
    '</svg>' +
    '<div class="mu-pin"><span class="mu-pulse"></span><span class="mu-pulse b"></span><span class="mu-tagmap">Milenio Shoes</span>' +
      '<svg class="mu-mk" viewBox="0 0 52 72"><path d="M26 70S4 44 4 26a22 22 0 0 1 44 0C48 44 26 70 26 70z" fill="#C0392B"/><circle cx="26" cy="26" r="10" fill="#fff"/></svg></div>' +
    '<span class="mu-open">Abrir en Google Maps ' + I.arrow + '</span>';

  var sec = document.createElement('section');
  sec.className = 'mu';
  sec.id = 'mUbicacion';
  sec.setAttribute('aria-label', 'Ubicación de la tienda');
  sec.innerHTML =
    '<div class="mu-wrap">' +
      '<div class="mu-head m-rv"><span class="mu-tag"><i></i>Local físico<i></i></span><br>' +
        '<h2 class="mu-title">Visitanos en <em>Milenio</em></h2>' +
        '<p class="mu-sub">Pasá por el local, probate tus zapatillas y llevátelas en el momento.</p></div>' +
      '<div class="mu-grid">' +
        '<div class="mu-info m-rv l" style="--d:.1s">' +
          '<div class="mu-row"><span class="mu-ic">' + I.pin + '</span><div><small>Dirección</small><p>' + D.direccion + '</p></div></div>' +
          '<div class="mu-row"><span class="mu-ic">' + I.clock + '</span><div><small>Horarios</small><p>' + horarios + '</p></div></div>' +
          '<div class="mu-btns">' +
            '<a class="mu-b g" href="' + D.maps + '" target="_blank" rel="noopener"><i>' + I.pin + '</i>Cómo llegar</a>' +
            '<a class="mu-b w" href="/contacto/" data-mwa="' + MENSAJE + '" target="_blank" rel="noopener"><i>' + I.wa + '</i>Escribinos</a>' +
          '</div>' +
        '</div>' +
        '<a class="mu-map m-rv r" style="--d:.25s" href="' + D.maps + '" target="_blank" rel="noopener" aria-label="Ver Milenio Shoes en Google Maps">' + mapa + '</a>' +
      '</div>' +
    '</div>';

  var st = document.createElement('style');
  st.id = 'muStyles';
  st.textContent = css;
  document.head.appendChild(st);

  window.__mReveal(sec);
  window.__mPlace(sec, 'mClientes');
})();


/* ====== PREGUNTAS FRECUENTES · Milenio Shoes ======
   Última sección del inicio. Editá, agregá o borrá preguntas en el bloque FQ. */
(function () {
  if (window.__mFaq || document.getElementById('mFaq')) return;
  if (!window.__mHome) return;
  window.__mFaq = true;

  var MENSAJE = 'Hola! Tengo una consulta sobre Milenio Shoes.';
  var FQ = [
    ['¿Hacen envíos a todo el país?', 'Sí, enviamos a todo el país. El costo del envío lo abona el cliente y se calcula al finalizar la compra según tu código postal. Una vez confirmada tu compra te avisamos con el seguimiento de tu pedido.'],
    ['¿Cómo puedo pagar?', 'Podés pagar con tarjeta de crédito, débito o transferencia bancaria.'],
    ['¿Tienen cuotas sin interés?', 'Sí, tenés 3 cuotas sin interés en tus compras.'],
    ['¿Hay descuento por transferencia?', 'Sí, pagando por transferencia tenés ' + window.MS_DESC + '% OFF sobre el precio de lista.'],
    ['¿Cómo sé qué talle elegir?', 'En cada producto tenés una guía de talles. Si todavía tenés dudas, escribinos por WhatsApp y te asesoramos para que elijas el que mejor te quede.'],
    ['¿Puedo cambiar mis zapatillas?', 'Solo realizamos cambios por fallas de fabricación. No se hacen cambios por otros motivos.'],
    ['¿Tienen local físico?', 'Sí, podés visitarnos. Mirá la dirección y los horarios en la sección de ubicación, más arriba en esta página.'],
    ['¿Es segura la compra?', 'Sí, tus datos están protegidos y los pagos se procesan en una plataforma segura.'],
    ['¿Cómo los contacto?', 'Por WhatsApp o por Instagram, en @milenioshoes. Respondemos todas tus consultas.']
  ];

  var css = `
.mf{position:relative;overflow:hidden;background:linear-gradient(180deg,var(--m-p),#fff);padding:68px 0 74px;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.mf *{box-sizing:border-box;margin:0;padding:0}
.mf-wrap{max-width:820px;margin:0 auto;padding:0 4.4%}
.mf-head{text-align:center;margin-bottom:34px}
.mf-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.68rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#8a7a77;margin-bottom:.8rem}
.mf-tag i{display:inline-block;width:2.2rem;height:2px;background:var(--m-r)}
.mf-title{position:relative;display:inline-block;padding-bottom:16px;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(2.1rem,4.6vw,3.3rem);line-height:1.02;letter-spacing:.01em;text-transform:uppercase;color:var(--m-k)}
.mf-title em{font-style:normal;color:var(--m-r)}
.mf-title::after{content:"";position:absolute;left:50%;bottom:0;width:0;height:4px;border-radius:4px;background:var(--m-r);transform:translateX(-50%);transition:width .9s cubic-bezier(.2,.9,.2,1) .4s}
.mf-head.vis .mf-title::after{width:64px}
.mf-sub{margin-top:12px;font-size:.95rem;line-height:1.5;color:#7a6b68}
.mf-list{display:flex;flex-direction:column;gap:11px}
.mf-it{background:#fff;border:1px solid var(--m-l);border-radius:18px;box-shadow:0 6px 16px rgba(22,17,15,.05);transition:border-color .3s,box-shadow .3s}
.mf-it:hover{border-color:var(--m-s)}
.mf-it[open]{border-color:var(--m-r);box-shadow:0 14px 30px rgba(192,57,43,.16)}
.mf-it summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 22px;font-weight:600;font-size:.92rem;line-height:1.35;letter-spacing:.02em;color:var(--m-k)}
.mf-it summary::-webkit-details-marker{display:none}
.mf-it summary::marker{content:""}
.mf-pl{flex:none;width:32px;height:32px;border-radius:50%;background:var(--m-t);display:grid;place-items:center;transition:transform .3s,background .3s}
.mf-pl svg{width:15px;height:15px;stroke:var(--m-r);fill:none;stroke-width:2.4;stroke-linecap:round}
.mf-it[open] .mf-pl{transform:rotate(45deg);background:var(--m-r)}
.mf-it[open] .mf-pl svg{stroke:#fff}
.mf-a{padding:0 22px 20px;font-size:.92rem;line-height:1.65;color:#5f5250}
.mf-more{margin-top:34px;text-align:center}
.mf-more p{font-size:.95rem;color:#7a6b68;margin-bottom:16px}
.mf-cta{display:inline-flex;align-items:center;justify-content:center;gap:12px;padding:15px 30px 15px 16px;border-radius:999px;background:var(--m-k);color:#fff!important;font-size:.74rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;line-height:1;text-decoration:none!important;box-shadow:0 12px 26px rgba(22,17,15,.28);transition:background .25s,transform .25s}
.mf-cta:hover{background:var(--m-r);transform:translateY(-2px)}
.mf-cta .w{flex:none;width:34px;height:34px;border-radius:50%;background:#25d366;display:grid;place-items:center;color:#fff}
.mf-cta svg{width:19px;height:19px;fill:currentColor}
@media(max-width:767px){
  .mf{padding:42px 0 48px}
  .mf-head{margin-bottom:24px}
  .mf-tag{font-size:.6rem;letter-spacing:.24em}
  .mf-tag i{width:1.5rem}
  .mf-sub{font-size:.85rem}
  .mf-it{border-radius:15px}
  .mf-it summary{padding:15px 16px;font-size:.8rem}
  .mf-a{padding:0 16px 16px;font-size:.86rem}
  .mf-cta{width:100%;font-size:.7rem}
}
@media(prefers-reduced-motion:reduce){.mf-title::after{width:64px;transition:none}}`;

  var PL = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
  var WA = '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

  var sec = document.createElement('section');
  sec.className = 'mf';
  sec.id = 'mFaq';
  sec.setAttribute('aria-label', 'Preguntas frecuentes');
  sec.innerHTML =
    '<div class="mf-wrap">' +
      '<div class="mf-head m-rv"><span class="mf-tag"><i></i>Preguntas frecuentes<i></i></span><br>' +
        '<h2 class="mf-title">Resolvé tus <em>dudas</em></h2>' +
        '<p class="mf-sub">Todo lo que necesitás saber antes de comprar.</p></div>' +
      '<div class="mf-list">' + FQ.map(function (f, i) {
        return '<details class="mf-it m-rv" style="--d:' + (Math.min(i, 4) * 0.06).toFixed(2) + 's"><summary>' + f[0] +
          '<span class="mf-pl">' + PL + '</span></summary><div class="mf-a">' + f[1] + '</div></details>';
      }).join('') + '</div>' +
      '<div class="mf-more m-rv"><p>¿No encontraste lo que buscabas?</p>' +
        '<a class="mf-cta" href="/contacto/" data-mwa="' + MENSAJE + '" target="_blank" rel="noopener"><span class="w">' + WA + '</span>Escribinos por WhatsApp</a></div>' +
    '</div>';

  var st = document.createElement('style');
  st.id = 'mfStyles';
  st.textContent = css;
  document.head.appendChild(st);

  var lista = sec.querySelector('.mf-list');
  [].forEach.call(lista.querySelectorAll('details'), function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) [].forEach.call(lista.querySelectorAll('details[open]'), function (o) { if (o !== d) o.open = false; });
    });
  });

  window.__mReveal(sec);
  window.__mPlace(sec, 'mUbicacion');
})();


/* ====== TARJETAS DE PRODUCTO · MILENIO SHOES ======
   Reemplaza el precio de cada producto por 3 cajas:
   precio de lista · transferencia con descuento · cuotas sin interés + botón "Ver más". */
(function () {
  if (window.__mCards) return;
  window.__mCards = true;

  var DESC_TRANSF = window.MS_DESC / 100;
  var CUOTAS = 3;
  var LOGOS_BASE = 'https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/';
  var LOGOS = ['visa', 'mastercard', 'amex', 'ar/tarjeta-naranja', 'ar/cabal', 'mercadopago'];

  var css = `
.mpc-card,.mpc-card *{font-family:Poppins,-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.mpc-card{background:#fff!important;border:1px solid var(--m-l)!important;border-radius:1.1rem!important;padding:.6rem .6rem .8rem!important;box-shadow:0 .4rem 1.2rem rgba(22,17,15,.07);overflow:hidden;transition:transform .3s,box-shadow .3s,border-color .3s}
.mpc-card:hover{transform:translateY(-3px);box-shadow:0 .9rem 1.8rem rgba(192,57,43,.2);border-color:var(--m-r)!important}
.mpc-card img{border-radius:.8rem}
.mpc-card .item-name,.mpc-card .item-name a{font-weight:600!important;font-size:.9rem!important;line-height:1.25!important;color:var(--m-k)!important;text-transform:uppercase;letter-spacing:.03em}
.mpc-card .item-name{margin:.75rem .25rem .55rem!important}
.mpc-card .item-price-container>:not(.mpc),.mpc-card .item-actions,.mpc-card .js-item-submit-container,.mpc-card .js-addtocart{display:none!important}
.mpc-card .item-price-container{margin:0!important;padding:0!important}

.mpc{display:flex;flex-direction:column;gap:.45rem;padding:0 .1rem}
.mpc *{box-sizing:border-box}
.mpc-b{display:flex;flex-direction:column;gap:.35rem;padding:.55rem .75rem;border-radius:.75rem;border:1.5px solid}
.mpc-f{display:flex;align-items:center;gap:.65rem}
.mpc-i{flex:none;width:1.35rem;height:1.35rem}
.mpc-i svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.mpc-tx{display:flex;flex-direction:column;min-width:0}
.mpc-et{font-size:.62rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;line-height:1.2}
.mpc-tx strong,.mpc-pr{font-size:1.1rem;font-weight:700;line-height:1.15;letter-spacing:-.01em;font-style:normal}
.mpc-pr s{margin-left:.4rem;font-size:.72rem;font-weight:500;color:#a99d9a}
.mpc-l{background:var(--m-p);border-color:var(--m-l);color:#6b5e5b}
.mpc-l .mpc-pr{color:var(--m-k)}
.mpc-l .mpc-i{color:#8a7a77}
.mpc-t{background:var(--m-t);border-color:var(--m-s);color:var(--m-r)}
.mpc-t strong{color:var(--m-r)}
.mpc-q{background:#fff;border-color:var(--m-k);color:var(--m-k)}
.mpc-q strong{color:var(--m-k)}
.mpc-tj{display:flex;flex-wrap:wrap;align-items:center;gap:.3rem;padding-top:.4rem;border-top:1px solid var(--m-l)}
.mpc-tj img{height:1.1rem;width:auto;max-width:2.2rem;object-fit:contain;border-radius:0}
.mpc-v{align-self:flex-end;display:inline-flex;align-items:center;justify-content:center;margin-top:.2rem;padding:.7rem 1.2rem;border-radius:999px;background:var(--m-k);color:#fff!important;font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important;line-height:1;transition:background .25s,transform .25s}
.mpc-v:hover{background:var(--m-r);transform:translateY(-1px)}
@media(max-width:767px){
  .mpc-card{padding:.45rem .45rem .65rem!important;border-radius:.95rem!important}
  .mpc-card .item-name,.mpc-card .item-name a{font-size:.74rem!important}
  .mpc-card .item-name{margin:.6rem .15rem .45rem!important}
  .mpc{gap:.35rem;padding:0}
  .mpc-b{padding:.45rem .55rem;gap:.3rem;border-radius:.65rem}
  .mpc-f{gap:.45rem}
  .mpc-i{width:1.05rem;height:1.05rem}
  .mpc-et{font-size:.52rem;letter-spacing:.05em}
  .mpc-tx strong,.mpc-pr{font-size:.92rem}
  .mpc-pr s{font-size:.6rem;margin-left:.25rem}
  .mpc-tj{gap:.2rem;padding-top:.3rem}
  .mpc-tj img{height:.85rem;max-width:1.6rem}
  .mpc-v{align-self:stretch;padding:.7rem .8rem;font-size:.62rem;letter-spacing:.1em}
}
@media(prefers-reduced-motion:reduce){.mpc-card,.mpc-v{transition:none}}`;

  function fm(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function pn(t) {
    if (!t) return 0;
    var s = String(t).replace(/[^\d,\.]/g, '');
    if (!s) return 0;
    s = s.replace(/\./g, '').replace(',', '.');
    var n = parseFloat(s);
    return isNaN(n) ? 0 : n;
  }
  function ico(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  var ICO_LISTA = ico('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h2"/>');
  var ICO_TRANSF = ico('<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 10v4M18 10v4"/>');
  var ICO_CUOTAS = ico('<rect x="2.5" y="5" width="19" height="14" rx="2.2"/><path d="M2.5 10h19M6 15h4"/>');
  var TJ = LOGOS.map(function (n) {
    return '<img src="' + LOGOS_BASE + n + '@2x.png" alt="" loading="lazy" onerror="this.remove()">';
  }).join('');

  var D = document;
  function init() {
    var st = D.createElement('style');
    st.id = 'mpcStyles';
    st.textContent = css;
    D.head.appendChild(st);
    render();
    window.addEventListener('load', render);
    var pend = false;
    new MutationObserver(function () {
      if (pend) return;
      pend = true;
      requestAnimationFrame(function () { pend = false; render(); });
    }).observe(D.body, { childList: true, subtree: true });
  }

  function armar(c) {
    if (c.querySelector('.mpc')) return;
    var it = c.closest('.js-item-product'); if (!it) return;
    var pd = c.querySelector('.js-price-display'); if (!pd) return;
    var pr = parseFloat(pd.getAttribute('data-product-price')) / 100; if (!pr) return;
    var cp = c.querySelector('.js-compare-price-display');
    var antes = cp ? pn(cp.textContent) : 0;
    var a = it.querySelector('.item-name a[href], .item-image a[href], a[href]');

    c.insertAdjacentHTML('beforeend',
      '<div class="mpc">' +
        '<div class="mpc-b mpc-l"><div class="mpc-f"><span class="mpc-i">' + ICO_LISTA + '</span>' +
          '<span class="mpc-tx"><span class="mpc-et">Precio de lista</span>' +
          '<span class="mpc-pr">' + fm(pr) + (antes > pr ? '<s>' + fm(antes) + '</s>' : '') + '</span></span></div></div>' +
        '<div class="mpc-b mpc-t"><div class="mpc-f"><span class="mpc-i">' + ICO_TRANSF + '</span>' +
          '<span class="mpc-tx"><span class="mpc-et">Transferencia · ' + Math.round(DESC_TRANSF * 100) + '% OFF</span>' +
          '<strong>' + fm(pr * (1 - DESC_TRANSF)) + '</strong></span></div></div>' +
        '<div class="mpc-b mpc-q"><div class="mpc-f"><span class="mpc-i">' + ICO_CUOTAS + '</span>' +
          '<span class="mpc-tx"><span class="mpc-et">' + CUOTAS + ' cuotas sin interés</span>' +
          '<strong>' + fm(pr / CUOTAS) + '</strong></span></div>' +
          '<div class="mpc-tj">' + TJ + '</div></div>' +
        '<a class="mpc-v" href="' + (a ? a.getAttribute('href') : '#') + '">Ver más →</a>' +
      '</div>');

    var n = c;
    while (n.parentElement && n.parentElement !== it) n = n.parentElement;
    (n.parentElement === it && n !== it ? n : it).classList.add('mpc-card');
  }
  function render() { [].forEach.call(D.querySelectorAll('.js-item-product .item-price-container'), armar); }

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})();


/* ====== PÁGINA DE PRODUCTO · Milenio Shoes ======
   Solo en páginas de producto (/productos/...). Agrega:
   - Precio grande + tarjeta "Mejor precio" por transferencia
   - 3 cuotas sin interés, envíos a todo el país, estrellas y reseñas en carrusel
   - Medios de pago, confianza, ayuda por WhatsApp y preguntas
   - Celular: barra fija abajo con foto + "Comprar" al bajar
   Las reseñas se editan en el bloque RS. */
(function () {
  if (window.__mProdPg) return;
  if (!window.__mProd) return;
  window.__mProdPg = true;

  var CFG = { transf: window.MS_DESC, cuotas: 3, puntaje: '4,9', envio: 'Envíos a todo el país · el costo se calcula al finalizar la compra' };
  var MENSAJE = 'Hola! Quiero consultar por: ';

  /* [nombre, ciudad, producto, comentario, estrellas]  → reseñas de EJEMPLO, reemplazalas por reales */
  var RS = [
    ['Micaela R.', 'Zapatillas Nike', 'Llegaron rapidísimo y son idénticas a las fotos. El talle me quedó perfecto.', 5],
    ['Lucas G.', 'Zapatillas Vans', 'Excelente atención por WhatsApp, me ayudaron a elegir el talle. Súper recomendable.', 5],
    ['Camila F.', 'Zapatillas New Balance', 'Muy cómodas y la calidad es increíble. Pagué por transferencia con el ' + window.MS_DESC + '% OFF.', 5],
    ['Agustín P.', 'Zapatillas Adidas', 'Llegaron impecables y bien empaquetadas. Las busqué por todos lados y acá las encontré.', 5],
    ['Florencia S.', 'Zapatillas Puma', 'Todo muy fácil, desde la compra hasta que me llegó. Se nota que cuidan cada detalle.', 5],
    ['Mateo L.', 'Zapatillas Nike', 'Compré en 3 cuotas sin interés y llegaron en pocos días. Muy conforme con la compra.', 5],
    ['Sofía M.', 'Zapatillas Vans', 'Hermosas y livianas. Me respondieron todas las dudas al instante, de 10.', 5],
    ['Nicolás B.', 'Zapatillas Adidas', 'Dudaba de comprar online pero salió todo perfecto. Excelente calidad.', 5]
  ];

  var ICO = {
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.5 7.2L3 21l1.8-5.5A8 8 0 1 1 21 12z"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>'
  };

  function parse(s) {
    s = String(s || '').replace(/[^\d.,]/g, '');
    if (!s) return 0;
    if (s.indexOf(',') > -1) s = s.replace(/\./g, '').replace(',', '.');
    else if (/\.\d{3}$/.test(s)) s = s.replace(/\./g, '');
    return parseFloat(s) || 0;
  }
  function fmt(v) { return '$' + Math.round(v).toLocaleString('es-AR'); }
  function isMine(el) { return !!(el.closest && el.closest('.mpp-pay,.mpp-after,.mpp-bar')); }

  function start() {
    if (window.__mppDone) return true;
    var form = document.querySelector("form.js-product-form, form#product_form, form[data-store^='product-form'], .js-product-form");
    if (!form) return false;
    window.__mppDone = true;

    var st = document.createElement('style');
    st.id = 'mppStyles';
    st.appendChild(document.createTextNode(`
.mpp-pay,.mpp-after,.mpp-bar{--n:#16110f;--r:#C0392B;--sky:#f2c4bd;--pale:#fbeae7;--bg:#fdf6f5;--line:#ecdcd8;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.mpp-pay *,.mpp-after *,.mpp-bar *{box-sizing:border-box}
.mpp-hide{display:none !important}
@keyframes mppMarq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.mpp-title{font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif !important;font-weight:400 !important;text-transform:uppercase;letter-spacing:.01em !important;line-height:1.05 !important;color:#16110f}
.mpp-lbl{display:block;width:100%;flex-basis:100%;margin:16px 0 2px;font-family:"Poppins",sans-serif;font-size:12px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#8a7a77}
.mpp-price{font-family:"Poppins",sans-serif !important;font-weight:800 !important;letter-spacing:-.02em;font-size:clamp(2.3rem,5vw,3.3rem) !important;line-height:1.05 !important;color:#16110f}
.mpp-pay{margin:20px 0 22px;display:grid;gap:12px;min-width:0;max-width:100%}
.mpp-best{display:grid;grid-template-columns:auto 1fr auto;grid-template-areas:"ic lb pr" "ic sb pr";column-gap:16px;align-items:center;padding:18px 22px;border-radius:22px;background:linear-gradient(135deg,#d9503f 0%,#C0392B 55%,#8e251b 100%);color:#fff;box-shadow:0 12px 28px rgba(192,57,43,.38)}
.mpp-best-ic{grid-area:ic;width:50px;height:50px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.5);color:#fff}
.mpp-best-ic svg{width:24px;height:24px}
.mpp-best-lb{grid-area:lb;font-size:12px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,.8)}
.mpp-best-sb{grid-area:sb;font-size:15px;line-height:1.35;color:rgba(255,255,255,.95)}
.mpp-best-pr{grid-area:pr;font-size:clamp(1.9rem,3vw,2.4rem);font-weight:800;letter-spacing:-.02em;line-height:1;color:#fff}
.mpp-cuo{display:flex;align-items:center;gap:12px;padding:14px 22px;border:1px solid var(--line);border-radius:999px;background:#fff;font-size:14px;color:#4a3d3a}
.mpp-cuo svg{width:22px;height:22px;color:#8a7a77;flex:none}
.mpp-cuo span{flex:1;text-align:center;letter-spacing:.5px;text-transform:uppercase}
.mpp-cuo strong{font-size:1.4rem;font-weight:800;color:#16110f;letter-spacing:-.01em}
.mpp-after{margin-top:22px;min-width:0;max-width:100%}
.mpp-after p{margin:0}
.mpp-ship{display:flex;align-items:center;gap:14px;margin-bottom:14px;padding:14px 18px;border-radius:14px;background:var(--pale);border:1px solid var(--sky);color:var(--n);font-size:15px;line-height:1.3}
.mpp-ship-ic{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--r);color:#fff}
.mpp-ship-ic svg{width:17px;height:17px}
.mpp-ship b{font-weight:700}
.mpp-rate{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin-bottom:10px;font-size:15px;color:#6b5e5b}
.mpp-rate i{font-style:normal;color:var(--r);letter-spacing:2px;font-size:17px}
.mpp-rate b{color:#16110f;font-weight:800}
.mpp-rev{width:0;min-width:100%;max-width:100%;contain:inline-size;overflow:hidden;margin-bottom:16px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.mpp-rev-track{display:flex;width:max-content;animation:mppMarq 80s linear infinite}
.mpp-rev:hover .mpp-rev-track,.mpp-rev:active .mpp-rev-track{animation-play-state:paused}
.mpp-rc{flex:0 0 auto;width:250px;margin-right:12px;padding:14px 16px;background:linear-gradient(180deg,#fff,#fdf6f5);border:1px solid var(--line);border-radius:16px}
.mpp-rc i{display:block;margin-bottom:6px;font-style:normal;color:var(--r);font-size:12px;letter-spacing:2px}
.mpp-rc p{margin:0 0 8px;font-size:14px;line-height:1.4;color:#333;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.mpp-rc b{font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#16110f}
.mpp-pays{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.mpp-pays img{height:30px;width:auto;padding:4px 7px;border:1px solid var(--line);border-radius:8px;background:#fff;object-fit:contain}
.mpp-trust{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:14px}
.mpp-tc{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:16px 10px;border:1px solid var(--line);border-radius:16px;background:#fff}
.mpp-tc svg{width:20px;height:20px;color:var(--r)}
.mpp-tc strong{font-size:15px;font-weight:700;line-height:1.2;color:#16110f}
.mpp-tc span{font-size:12.5px;line-height:1.35;color:#7a6b68}
.mpp-help{text-align:center;margin-bottom:22px !important;font-size:15px;color:#4a3d3a}
.mpp-help a{color:var(--r) !important;font-weight:700;text-decoration:underline !important;text-underline-offset:3px}
.mpp-faq{margin-bottom:10px}
.mpp-fi{margin-bottom:8px;border:1px solid var(--line);border-radius:14px;background:var(--bg);overflow:hidden}
.mpp-fq{width:100%;display:flex;align-items:center;gap:12px;padding:16px;background:none;border:0;cursor:pointer;text-align:left;color:#16110f;font-family:inherit;font-size:13px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;line-height:1.35}
.mpp-fq svg{flex:none;width:20px;height:20px;color:var(--r)}
.mpp-fq span{flex:1}
.mpp-fq em{flex:none;position:relative;width:18px;height:18px}
.mpp-fq em::before,.mpp-fq em::after{content:"";position:absolute;top:50%;left:50%;background:#16110f;transform:translate(-50%,-50%);transition:opacity .25s ease}
.mpp-fq em::before{width:14px;height:2px}
.mpp-fq em::after{width:2px;height:14px}
.mpp-fi.on .mpp-fq em::after{opacity:0}
.mpp-fa{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease}
.mpp-fa>div{overflow:hidden}
.mpp-fi.on .mpp-fa{grid-template-rows:1fr}
.mpp-fa p{padding:0 18px 18px 48px;font-size:14.5px;line-height:1.6;color:#5f5250}
.mpp-bar{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:95;display:none;align-items:center;gap:10px;padding:10px 12px;background:#fff;border:1px solid var(--line);border-radius:22px;box-shadow:0 10px 36px rgba(22,17,15,.32);transform:translateY(150%);transition:transform .35s ease}
.mpp-bar.on{transform:none}
.mpp-bar img{flex:none;width:52px;height:52px;object-fit:cover;border-radius:12px;background:var(--pale)}
.mpp-bar-i{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.25}
.mpp-bar-i strong{font-size:13px;font-weight:700;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#16110f}
.mpp-bar-i span{font-size:16px;font-weight:800;color:#16110f}
.mpp-bar-i em{font-style:normal;font-size:13px;font-weight:700;color:var(--r)}
.mpp-bar-s{flex:none;max-width:84px;height:46px;padding:0 8px;border:1px solid #ddd0cd;border-radius:999px;background:#fff;font-family:inherit;font-size:14px;color:#16110f}
.mpp-bar-b{flex:none;height:46px;padding:0 22px;border:0;border-radius:999px;background:linear-gradient(135deg,#d9503f 0%,#C0392B 55%,#8e251b 100%);color:#fff;font-family:inherit;font-size:13px;font-weight:800;letter-spacing:2px;text-transform:uppercase;cursor:pointer;animation:mppPulse 2.2s ease-out infinite}
.mpp-bar-b:active{filter:brightness(.92)}
@keyframes mppPulse{
  0%{box-shadow:0 0 0 0 rgba(192,57,43,.55),0 12px 26px rgba(192,57,43,.38)}
  70%{box-shadow:0 0 0 16px rgba(192,57,43,0),0 12px 26px rgba(192,57,43,.38)}
  100%{box-shadow:0 0 0 0 rgba(192,57,43,0),0 12px 26px rgba(192,57,43,.38)}
}
.mpp-row{align-items:center}
.mpp-row>[class*="col-8"]{padding-left:12px !important}
.mpp-row .form-quantity{height:58px;border:1px solid #ecdcd8;border-radius:999px;background:#fff;overflow:hidden}
.mpp-row .form-quantity .form-control{border:0 !important;background:transparent !important;box-shadow:none !important;height:100%;text-align:center;font-weight:700}
.mpp-buy{border:0 !important;border-radius:999px !important;height:58px;min-height:58px;padding-top:0 !important;padding-bottom:0 !important;background:linear-gradient(135deg,#d9503f 0%,#C0392B 55%,#8e251b 100%) !important;color:#fff !important;font-family:"Poppins",sans-serif;font-size:15px !important;font-weight:800 !important;letter-spacing:3px !important;text-transform:uppercase;line-height:58px;cursor:pointer;animation:mppPulse 2.2s ease-out infinite;transition:transform .2s ease,filter .2s ease}
.mpp-buy:hover{transform:translateY(-2px);filter:brightness(1.08)}
.mpp-buy:active{transform:scale(.98)}
.mpp-buy:disabled,.mpp-buy.disabled{animation:none;filter:grayscale(.35);opacity:.75;cursor:not-allowed}
@media (max-width:900px){
  .mpp-best{grid-template-columns:auto 1fr;grid-template-areas:"ic lb" "ic pr" "ic sb";padding:16px 18px;row-gap:2px;border-radius:20px}
  .mpp-best-ic{width:46px;height:46px}
  .mpp-best-pr{font-size:2rem}
  .mpp-cuo{padding:13px 18px}
  .mpp-trust{gap:8px}
  .mpp-tc{padding:14px 6px}
  .mpp-tc strong{font-size:14px}
  .mpp-tc span{font-size:12px}
  .mpp-bar{display:flex}
  body.mpp-has-bar{padding-bottom:92px}
}
@media (prefers-reduced-motion:reduce){
  .mpp-rev-track,.mpp-buy,.mpp-bar-b{animation:none}
  .mpp-rev{overflow-x:auto;-webkit-mask-image:none;mask-image:none}
  .mpp-bar,.mpp-fa{transition:none}
}`));
    document.head.appendChild(st);

    var h1 = null, hs = document.querySelectorAll('h1');
    for (var i = 0; i < hs.length; i++) {
      if (!hs[i].closest('header,nav,footer') && hs[i].textContent.trim()) { h1 = hs[i]; break; }
    }
    if (h1) h1.classList.add('mpp-title');

    var priceEl = null, pe = document.querySelectorAll('.js-price-display');
    for (var j = 0; j < pe.length; j++) {
      if (!pe[j].closest(".js-item-product,.item-product,.js-product-related,[data-store^='product-item']")) { priceEl = pe[j]; break; }
    }
    if (priceEl) {
      priceEl.classList.add('mpp-price');
      priceEl.insertAdjacentHTML('beforebegin', '<span class="mpp-lbl">Precio</span>');
    }

    var nombre = h1 ? h1.textContent.trim() : document.title;
    var WAMSG = MENSAJE + nombre;
    var WA = window.__mWA ? window.__mWA(WAMSG) : '/contacto/';
    var ogm = document.querySelector('meta[property="og:image"]');
    var imgSrc = ogm ? ogm.getAttribute('content') : '';

    function readPrice() {
      if (priceEl) {
        var c = priceEl.getAttribute('content');
        if (c && parse(c)) return parse(c);
        var d = priceEl.getAttribute('data-product-price');
        if (d && parseFloat(d)) return parseFloat(d) / 100;
        var tx = parse(priceEl.textContent);
        if (tx) return tx;
      }
      var m = document.querySelector('meta[property="product:price:amount"]');
      return m ? parse(m.getAttribute('content')) : 0;
    }

    var pay = document.createElement('div');
    pay.className = 'mpp-pay';
    pay.innerHTML =
      '<div class="mpp-best">' +
        '<span class="mpp-best-ic">' + ICO.card + '</span>' +
        '<span class="mpp-best-lb">Mejor precio</span>' +
        '<span class="mpp-best-sb">Por transferencia · ahorrás <b data-s></b></span>' +
        '<strong class="mpp-best-pr" data-t></strong>' +
      '</div>' +
      '<div class="mpp-cuo">' + ICO.card + '<span>' + CFG.cuotas + ' cuotas sin interés</span><strong data-c></strong></div>';
    form.insertAdjacentElement('beforebegin', pay);

    var after = document.createElement('div');
    after.className = 'mpp-after';

    var revHTML = '';
    RS.forEach(function (rv) {
      var n = Math.max(1, Math.min(5, rv[3] || 5));
      var c = document.createElement('div'); c.className = 'mpp-rc';
      var s = document.createElement('i'); s.textContent = '★★★★★'.slice(0, n);
      var p = document.createElement('p'); p.textContent = rv[2] || '';
      var b = document.createElement('b'); b.textContent = rv[0] || '';
      c.appendChild(s); c.appendChild(p); c.appendChild(b);
      revHTML += c.outerHTML;
    });

    var LOGO_BASE = 'https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/';
    var LOGOS = [['visa@2x.png', 'visa'], ['mastercard@2x.png', 'mastercard'], ['amex@2x.png', 'amex'], ['ar/tarjeta-naranja@2x.png', 'tarjeta naranja'], ['nativa@2x.png', 'nativa'], ['ar/cabal@2x.png', 'cabal'], ['mercadopago@2x.png', 'mercadopago'], ['maestro@2x.png', 'maestro']];
    var logosHTML = LOGOS.map(function (l) {
      return '<img src="' + LOGO_BASE + l[0] + '" alt="' + l[1] + '" loading="lazy" onerror="this.remove()">';
    }).join('');

    function faqItem(ico, q, a) {
      return '<div class="mpp-fi"><button class="mpp-fq" type="button" aria-expanded="false">' + ico + '<span>' + q + '</span><em></em></button><div class="mpp-fa"><div><p>' + a + '</p></div></div></div>';
    }

    after.innerHTML =
      '<div class="mpp-ship"><span class="mpp-ship-ic">' + ICO.bolt + '</span><p><b>' + CFG.envio + '</b></p></div>' +
      '<div class="mpp-rate"><i aria-hidden="true">★★★★★</i><b>' + CFG.puntaje + '</b><span>· Clientes verificados</span></div>' +
      '<div class="mpp-rev" aria-label="Reseñas de clientes"><div class="mpp-rev-track">' + revHTML + revHTML + '</div></div>' +
      '<div class="mpp-pays" aria-label="Medios de pago">' + logosHTML + '</div>' +
      '<div class="mpp-trust">' +
        '<div class="mpp-tc">' + ICO.back + '<strong>Cambios</strong><span>Solo por fallas de fabricación</span></div>' +
        '<div class="mpp-tc">' + ICO.chat + '<strong>Atención personalizada</strong><span>Te respondemos por WhatsApp</span></div>' +
        '<div class="mpp-tc">' + ICO.truck + '<strong>Envíos a todo el país</strong><span>Seguimiento de tu pedido</span></div>' +
      '</div>' +
      '<p class="mpp-help">¿Dudas con el talle o el producto? <a href="' + WA + '" data-mwa="' + WAMSG.replace(/"/g, '&quot;') + '" target="_blank" rel="noopener">Escribinos por WhatsApp</a></p>' +
      '<div class="mpp-faq">' +
        faqItem(ICO.shield, '¿Qué pasa si tengo un problema con mi compra?', 'Escribinos por WhatsApp y lo resolvemos lo antes posible. Estamos para ayudarte antes y después de tu compra.') +
        faqItem(ICO.back, '¿Puedo cambiar mis zapatillas?', 'Solo realizamos cambios por fallas de fabricación. No se hacen cambios por otros motivos.') +
        faqItem(ICO.truck, '¿Cómo sé dónde está mi pedido?', 'Una vez despachado, te avisamos con el seguimiento para que sigas tu envío.') +
      '</div>';
    form.insertAdjacentElement('afterend', after);

    var fis = after.querySelectorAll('.mpp-fi');
    [].forEach.call(fis, function (fi) {
      fi.querySelector('.mpp-fq').addEventListener('click', function () {
        var was = fi.classList.contains('on');
        [].forEach.call(fis, function (o) { o.classList.remove('on'); o.querySelector('.mpp-fq').setAttribute('aria-expanded', 'false'); });
        if (!was) { fi.classList.add('on'); fi.querySelector('.mpp-fq').setAttribute('aria-expanded', 'true'); }
      });
    });

    var bar = document.createElement('div');
    bar.className = 'mpp-bar';
    bar.innerHTML = (imgSrc ? '<img alt="" src="">' : '') +
      '<div class="mpp-bar-i"><strong></strong><span data-bp></span><em data-bt></em></div>' +
      '<button type="button" class="mpp-bar-b">Comprar</button>';
    if (imgSrc) bar.querySelector('img').setAttribute('src', imgSrc);
    bar.querySelector('strong').textContent = nombre;
    document.body.appendChild(bar);

    var barBtn = bar.querySelector('.mpp-bar-b');
    function realBtn() { return form.querySelector('input.js-prod-submit-form, .js-prod-submit-form, .js-addtocart, input[type=submit], button[type=submit]'); }
    barBtn.addEventListener('click', function () {
      var b = realBtn();
      if (b && !b.disabled) b.click();
      else form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    var sels = form.querySelectorAll('select');
    if (sels.length === 1) {
      var real = sels[0];
      var mir = document.createElement('select');
      mir.className = 'mpp-bar-s';
      mir.setAttribute('aria-label', 'Variante');
      for (var o = 0; o < real.options.length; o++) {
        var op = document.createElement('option');
        op.value = real.options[o].value;
        op.textContent = real.options[o].text;
        op.disabled = real.options[o].disabled;
        mir.appendChild(op);
      }
      mir.value = real.value;
      mir.addEventListener('change', function () {
        real.value = mir.value;
        real.dispatchEvent(new Event('change', { bubbles: true }));
      });
      real.addEventListener('change', function () { mir.value = real.value; });
      bar.insertBefore(mir, barBtn);
    }

    var target = realBtn() || form;
    function toggleBar(on) {
      bar.classList.toggle('on', on);
      document.body.classList.toggle('mpp-has-bar', on);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        var e = es[0];
        toggleBar(!e.isIntersecting && e.boundingClientRect.top < 0);
      }, { threshold: 0 }).observe(target);
    }

    /* ---------- Limpiar textos repetidos entre el precio y el botón ---------- */
    function hideDup() {
      var root = form;
      while (root.parentElement && h1 && !root.contains(h1)) root = root.parentElement;
      var all = root.querySelectorAll('*'), label = null, a, el;
      for (a = 0; a < all.length; a++) {
        var tx = all[a].textContent.trim();
        if (tx.length < 20 && /^-?\s*\d+\s*%\s*off$/i.test(tx) && !isMine(all[a])) { label = all[a]; break; }
      }
      if (priceEl) {
        for (a = 0; a < all.length; a++) {
          el = all[a];
          if (isMine(el) || el.classList.contains('mpp-hide')) continue;
          if (el.contains(form) || el.contains(pay) || (h1 && el.contains(h1))) continue;
          if (el === priceEl || el.contains(priceEl) || priceEl.contains(el)) continue;
          if (label && (el === label || el.contains(label) || label.contains(el))) continue;
          if (el.closest('[role=dialog],.modal,.js-modal,header,footer,nav')) continue;
          if (!(priceEl.compareDocumentPosition(el) & 4)) continue;
          if (!(el.compareDocumentPosition(pay) & 4)) continue;
          el.classList.add('mpp-hide');
        }
      }
      var els = root.querySelectorAll('div,p,span,li');
      for (var k = 0; k < els.length; k++) {
        var e2 = els[k];
        if (isMine(e2) || e2.classList.contains('mpp-hide')) continue;
        if (e2.closest('[role=dialog],.modal,.js-modal,.user-content,header,footer,nav')) continue;
        if (e2.contains(form) || (h1 && e2.contains(h1)) || (priceEl && e2.contains(priceEl)) || e2.contains(pay)) continue;
        var own = '';
        for (var q = 0; q < e2.childNodes.length; q++) { if (e2.childNodes[q].nodeType === 3) own += e2.childNodes[q].nodeValue; }
        if (/transferencia/i.test(own)) e2.classList.add('mpp-hide');
      }
    }

    function styleBuy() {
      var b = form.querySelector('input.js-prod-submit-form, .js-prod-submit-form');
      var ph = form.querySelector('.js-addtocart-placeholder');
      if (b) {
        b.classList.add('mpp-buy');
        if (/agregar al carrito/i.test(b.value || '')) b.value = 'Comprar';
        var row = b.closest('.row');
        if (row) row.classList.add('mpp-row');
      }
      if (ph) {
        ph.classList.add('mpp-buy');
        var t = ph.querySelector('.js-addtocart-text');
        if (t && /agregar al carrito/i.test(t.textContent)) t.textContent = 'Comprar';
      }
    }
    styleBuy();
    setInterval(styleBuy, 700);

    function set(sel, txt) { var n = pay.querySelector(sel); if (n) n.textContent = txt; }
    function update() {
      var p = readPrice();
      pay.style.display = p > 0 ? '' : 'none';
      if (p <= 0) return;
      var t = p * (1 - CFG.transf / 100);
      set('[data-t]', fmt(t));
      set('[data-s]', fmt(p - t));
      set('[data-c]', fmt(p / CFG.cuotas));
      bar.querySelector('[data-bp]').textContent = fmt(p);
      bar.querySelector('[data-bt]').textContent = fmt(t) + ' transf.';
      hideDup();
    }
    update();
    setTimeout(update, 600);
    setTimeout(update, 1600);
    var rootEl = form;
    while (rootEl.parentElement && h1 && !rootEl.contains(h1)) rootEl = rootEl.parentElement;
    if ('MutationObserver' in window) {
      var sched = false;
      new MutationObserver(function () {
        if (sched) return;
        sched = true;
        setTimeout(function () { sched = false; hideDup(); }, 80);
      }).observe(rootEl, { childList: true, subtree: true, characterData: true });
    }
    if (priceEl && 'MutationObserver' in window) {
      new MutationObserver(update).observe(priceEl, { childList: true, characterData: true, subtree: true, attributes: true });
    }
    return true;
  }

  function go() {
    if (!start()) {
      var tries = 0, w = setInterval(function () { if (start() || ++tries > 30) clearInterval(w); }, 300);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();


/* ====== CARRITO · Milenio Shoes ======
   Mejora el carrito lateral (en todas las páginas):
   - Contador "Tu carrito se guarda por"
   - Aviso de que el envío lo abona el cliente (no hay envío gratis)
   - Reseñas en carrusel
   - Total + "Iniciá el pago con:" (tarjeta / transferencia) + logos de tarjetas
   Si no puede leer el total del carrito, no toca nada. */
(function () {
  if (window.__mCart) return;
  window.__mCart = true;

  var CFG = { transf: window.MS_DESC, cuotas: 3, minutos: 15 };
  var KEY = 'mCartExp';
  var LOGOS_BASE = 'https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/';
  var LOGOS = ['visa', 'mastercard', 'amex', 'ar/tarjeta-naranja', 'nativa', 'ar/cabal', 'mercadopago', 'maestro'];

  /* [nombre, comentario] → reseñas de EJEMPLO */
  var RSC = [
    ['Micaela R.', 'Llegaron rapidísimo y son idénticas a las fotos. El talle me quedó perfecto.'],
    ['Lucas G.', 'Excelente atención por WhatsApp, me ayudaron a elegir el talle.'],
    ['Camila F.', 'Muy cómodas y la calidad es increíble. Pagué por transferencia con el ' + window.MS_DESC + '% OFF.'],
    ['Agustín P.', 'Llegaron impecables y bien empaquetadas. Súper recomendable.'],
    ['Florencia S.', 'Todo muy fácil, desde la compra hasta que me llegó.'],
    ['Mateo L.', 'Compré en 3 cuotas sin interés y llegaron en pocos días.'],
    ['Sofía M.', 'Hermosas y livianas. Me respondieron todas las dudas al instante.'],
    ['Nicolás B.', 'Dudaba de comprar online pero salió todo perfecto. Excelente calidad.']
  ];

  var D = document, mo = null, pend = false;

  var css = `
.mk,.mk *{box-sizing:border-box}
.mk{--n:#16110f;--r:#C0392B;--sky:#f2c4bd;--pale:#fbeae7;--line:#ecdcd8;--ink:#16110f;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:var(--ink)}
.mk-hide{display:none !important}
.js-payment-discount-price-cart-container,.cart-secondary-total-container{display:none !important}
.mk-more{display:inline-block !important;text-decoration:underline !important;text-underline-offset:5px;text-decoration-thickness:1.5px;font-size:18px !important;font-weight:600 !important;letter-spacing:.01em}
.mk-top,.mk-pay{display:block !important;visibility:visible !important}
.mk-top{display:grid !important;gap:12px;margin:4px 0 18px;width:100%}
.mk-time{display:flex;align-items:center;justify-content:center;gap:10px;padding:13px 16px;border-radius:12px;background:linear-gradient(135deg,#d9503f 0%,#C0392B 55%,#8e251b 100%);color:#fff;font-size:15px;font-weight:600;line-height:1.1;box-shadow:0 8px 20px rgba(192,57,43,.3)}
.mk-time svg{flex:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.mk-time b{font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:26px;letter-spacing:.04em;font-variant-numeric:tabular-nums;line-height:1}
.mk-time.low{animation:mkLow 1s ease-in-out infinite}
@keyframes mkLow{0%,100%{filter:none}50%{filter:brightness(1.18)}}
.mk-ship{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:12px;background:var(--pale);border:1px solid var(--sky);font-size:13.5px;line-height:1.35;color:var(--ink)}
.mk-ship svg{flex:none;width:22px;height:22px;fill:none;stroke:var(--r);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.mk-ship b{font-weight:700}
.mk-pay{margin:10px 0 18px;width:100%}
.mk-rate{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin:0 0 10px;font-size:14px;color:#6b5e5b}
.mk-rate i{font-style:normal;color:var(--r);letter-spacing:2px;font-size:16px}
.mk-rate b{color:var(--ink);font-weight:800}
.mk-rev{width:0;min-width:100%;max-width:100%;contain:inline-size;overflow:hidden;margin:0 0 16px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.mk-rev-track{display:flex;width:max-content;animation:mkMarq 70s linear infinite}
.mk-rev:hover .mk-rev-track{animation-play-state:paused}
@keyframes mkMarq{to{transform:translateX(-50%)}}
.mk-rc{flex:0 0 auto;width:220px;margin-right:10px;padding:12px 14px;background:linear-gradient(180deg,#fff,#fdf6f5);border:1px solid var(--line);border-radius:14px}
.mk-rc i{display:block;margin-bottom:5px;font-style:normal;color:var(--r);font-size:12px;letter-spacing:2px}
.mk-rc p{margin:0 0 7px;font-size:13px;line-height:1.4;color:#333;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;white-space:normal}
.mk-rc b{font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:var(--ink)}
.mk-total{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:0 0 16px;padding-top:16px;border-top:1px solid var(--line)}
.mk-total span{font-size:12px;font-weight:700;letter-spacing:.28em;text-transform:uppercase;color:var(--n)}
.mk-total strong{font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:2.7rem;line-height:1;color:var(--ink)}
.mk-note{margin:-8px 0 16px;font-size:12px;color:#8a7a77}
.mk-lab{margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:var(--ink)}
.mk-opt{display:block;width:100%;margin:0 0 10px;padding:14px 16px 12px;text-align:left;border:2px solid var(--n) !important;border-radius:16px !important;background:#fff !important;color:var(--ink) !important;font-family:inherit;cursor:pointer;line-height:1.2;transition:transform .2s ease,box-shadow .2s ease}
.mk-opt:hover{transform:translateY(-2px);box-shadow:0 12px 24px rgba(192,57,43,.25)}
.mk-opt:active{transform:scale(.99)}
.mk-opt-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.mk-opt-nm{display:block;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-size:1.35rem;letter-spacing:.02em;text-transform:uppercase;line-height:1.05}
.mk-opt-sb{display:block;margin-top:5px;font-size:13px;line-height:1.35;color:#6b5e5b}
.mk-opt-sb b{font-weight:700;color:var(--ink)}
.mk-opt-pr{flex:none;text-align:right;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-size:1.9rem;line-height:1}
.mk-opt-pr s{display:block;margin-bottom:2px;font-family:"Poppins",sans-serif;font-size:12px;font-weight:500;opacity:.6}
.mk-opt-go{display:flex;align-items:center;justify-content:space-between;margin-top:11px;padding-top:11px;border-top:1px solid var(--line);font-size:12px;font-weight:800;letter-spacing:.22em;text-transform:uppercase}
.mk-opt-go svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:transform .25s ease}
.mk-opt:hover .mk-opt-go svg{transform:translateX(4px)}
.mk-tr{background:linear-gradient(135deg,#d9503f 0%,#C0392B 55%,#8e251b 100%) !important;border-color:#C0392B !important;color:#fff !important}
.mk-tr .mk-opt-sb{color:rgba(255,255,255,.85)}
.mk-tr .mk-opt-sb b{color:#fff}
.mk-tr .mk-opt-go{border-color:rgba(255,255,255,.3)}
.mk-tr .mk-opt-pr{color:#fff}
.mk-off{display:inline-block;margin-left:8px;padding:3px 8px;border-radius:6px;background:#fff;color:var(--r);font-family:"Poppins",sans-serif;font-size:12px;font-weight:800;letter-spacing:0;vertical-align:middle}
.mk-logos{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:14px}
.mk-logos img{height:26px;width:auto;max-width:48px;padding:3px 6px;border:1px solid var(--line);border-radius:6px;background:#fff;object-fit:contain}
@media(max-width:480px){
  .mk-time{font-size:13px;padding:12px}
  .mk-time b{font-size:23px}
  .mk-total strong{font-size:2.3rem}
  .mk-opt-nm{font-size:1.2rem}
  .mk-opt-pr{font-size:1.6rem}
}
@media(prefers-reduced-motion:reduce){.mk-time.low,.mk-rev-track{animation:none}.mk-rev{overflow-x:auto}}`;

  function fm(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function parse(s) {
    s = String(s || '').replace(/[^\d.,]/g, '');
    if (!s) return 0;
    if (s.indexOf(',') > -1) s = s.replace(/\./g, '').replace(',', '.');
    else if (/\.\d{3}$/.test(s)) s = s.replace(/\./g, '');
    return parseFloat(s) || 0;
  }
  function own(el) {
    var s = '', n = el.childNodes, i;
    for (i = 0; i < n.length; i++) if (n[i].nodeType === 3) s += n[i].nodeValue;
    return s.replace(/\s+/g, ' ').trim();
  }
  var PRICE_RE = /\$\s*([\d.]+(?:,\d{1,2})?)/;

  function expira() {
    var n = Date.now(), e = 0;
    try { e = +localStorage.getItem(KEY) || 0; } catch (x) {}
    if (!e || e < n) {
      e = n + CFG.minutos * 6e4;
      try { localStorage.setItem(KEY, String(e)); } catch (x) {}
    }
    return e;
  }
  function tick() {
    var els = D.querySelectorAll('[data-mk-t]');
    if (!els.length) return;
    var r = Math.max(0, expira() - Date.now()), s = Math.ceil(r / 1000);
    var txt = ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + (s % 60)).slice(-2);
    for (var i = 0; i < els.length; i++) {
      if (els[i].textContent !== txt) els[i].textContent = txt;
      var box = els[i].closest('.mk-time');
      if (box) box.classList.toggle('low', r < 120000);
    }
  }

  function textoOk(el) { return /compra|pago|checkout|finalizar/i.test((el.value || el.textContent || '')); }
  function findSubmit() {
    var l = D.querySelectorAll('input[name="go_to_checkout"],button[name="go_to_checkout"],.js-ajax-cart-submit,[data-component="cart.checkout-button"]'), i;
    for (i = 0; i < l.length; i++) {
      if (l[i].closest('.mk')) continue;
      if (l[i].getAttribute('name') === 'go_to_checkout' || textoOk(l[i])) return l[i];
    }
    l = D.querySelectorAll('input[type=submit],button,a.btn');
    for (i = 0; i < l.length; i++) {
      if (l[i].closest('.mk')) continue;
      var t = (l[i].value || l[i].textContent || '').trim();
      if (/^(iniciar|finalizar)\s+(la\s+)?compra$/i.test(t)) return l[i];
    }
    return null;
  }
  function getRoot(btn) {
    return btn.closest('#modal-cart,.js-modal-cart,#cart-modal,.js-cart-modal,[role="dialog"],.modal,aside') ||
           btn.closest('form') || (btn.parentElement && btn.parentElement.parentElement) || btn.parentElement;
  }
  function readTotal(root) {
    var sels = ['.js-ajax-cart-total', '.js-cart-total', '.js-cart-subtotal'], i, el, v, m;
    for (i = 0; i < sels.length; i++) {
      el = root.querySelector(sels[i]);
      if (!el) continue;
      m = PRICE_RE.exec(el.textContent || '');
      v = m ? parse(m[1]) : 0;
      if (v > 0) return v;
      var raw = parseFloat(el.getAttribute('data-priceraw'));
      if (raw > 0) return raw / 100;
    }
    var all = root.querySelectorAll('*');
    for (i = 0; i < all.length; i++) {
      if (all[i].closest('.mk')) continue;
      if (/^total:?$/i.test(own(all[i])) && all[i].parentElement) {
        m = PRICE_RE.exec(all[i].parentElement.textContent || '');
        v = m ? parse(m[1]) : 0;
        if (v > 0) return v;
      }
    }
    return 0;
  }

  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var CLOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/></svg>';
  var TRUCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 6h12v10h-12z"/><path d="M13.5 9.5h4l3 3V16h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>';

  function buildTop() {
    var d = D.createElement('div');
    d.className = 'mk mk-top';
    d.innerHTML =
      '<div class="mk-time">' + CLOCK + '<span>Tu carrito se guarda por</span><b data-mk-t>15:00</b></div>' +
      '<div class="mk-ship">' + TRUCK + '<span><b>Envíos a todo el país.</b> El costo se calcula al finalizar la compra según tu código postal.</span></div>';
    return d;
  }
  function buildPay() {
    var logos = LOGOS.map(function (n) {
      return '<img src="' + LOGOS_BASE + n + '@2x.png" alt="" loading="lazy" onerror="this.remove()">';
    }).join('');
    var rv = RSC.map(function (r) {
      return '<div class="mk-rc"><i>★★★★★</i><p>“' + r[1] + '”</p><b>' + r[0] + '</b></div>';
    }).join('');
    var d = D.createElement('div');
    d.className = 'mk mk-pay';
    d.innerHTML =
      '<div class="mk-rate"><i aria-hidden="true">★★★★★</i><b>4,9</b><span>· Clientes verificados</span></div>' +
      '<div class="mk-rev" aria-label="Reseñas de clientes"><div class="mk-rev-track">' + rv + rv + '</div></div>' +
      '<div class="mk-total"><span>Subtotal:</span><strong data-mk="total"></strong></div>' +
      '<p class="mk-note">El envío se suma al finalizar la compra.</p>' +
      '<p class="mk-lab">Iniciá el pago con:</p>' +
      '<button type="button" class="mk-opt mk-cd" data-mk-go>' +
        '<span class="mk-opt-hd"><span><span class="mk-opt-nm">Pago con tarjeta</span>' +
          '<span class="mk-opt-sb"><b>' + CFG.cuotas + ' cuotas sin interés</b> de <span data-mk="cuota"></span></span></span>' +
          '<span class="mk-opt-pr" data-mk="card"></span></span>' +
        '<span class="mk-opt-go">Iniciar compra' + ARROW + '</span></button>' +
      '<button type="button" class="mk-opt mk-tr" data-mk-go>' +
        '<span class="mk-opt-hd"><span><span class="mk-opt-nm">Transferencia<span class="mk-off">-' + CFG.transf + '%</span></span>' +
          '<span class="mk-opt-sb">Ahorrás <b data-mk="save"></b> · elegila al pagar</span></span>' +
          '<span class="mk-opt-pr"><s data-mk="old"></s><span data-mk="tr"></span></span></span>' +
        '<span class="mk-opt-go">Iniciar compra' + ARROW + '</span></button>' +
      '<div class="mk-logos" aria-label="Medios de pago">' + logos + '</div>';
    return d;
  }
  function setT(box, key, val) {
    var n = box.querySelector('[data-mk="' + key + '"]');
    if (n && n.textContent !== val) n.textContent = val;
  }
  function updatePay(pay, total) {
    var tr = total * (1 - CFG.transf / 100);
    setT(pay, 'total', fm(total));
    setT(pay, 'card', fm(total));
    setT(pay, 'cuota', fm(total / CFG.cuotas));
    setT(pay, 'old', fm(total));
    setT(pay, 'tr', fm(tr));
    setT(pay, 'save', fm(total - tr));
  }

  function ocultar(el, root, btn) {
    if (el.closest('.mk') || el.contains(btn) || el.querySelector('img,.mk,.js-cart-item,.js-ajax-cart-list')) return;
    var t = el, p = el.parentElement;
    if (p && p !== root && !p.contains(btn) && !p.querySelector('img,.mk,.js-cart-item,.js-ajax-cart-list') &&
        p.children.length <= 3 && (p.textContent || '').length < 120) t = p;
    t.classList.add('mk-hide');
  }
  function hideOriginals(root, btn) {
    var all = root.querySelectorAll('*'), i, el, t;
    for (i = 0; i < all.length; i++) {
      el = all[i];
      if (el.closest('.mk') || el.closest('.mk-hide')) continue;
      t = own(el);
      if (!t || t.length > 140) continue;
      if (/^(sub)?total:?$/i.test(t) || (/transferencia/i.test(t) && /%|off/i.test(t)) || /^o\s*\$\s*[\d.,]+/i.test(t)) ocultar(el, root, btn);
    }
    var mas = root.querySelectorAll('a,button');
    for (i = 0; i < mas.length; i++) {
      if (/^ver m[aá]s productos$/i.test((mas[i].textContent || '').trim())) mas[i].classList.add('mk-more');
    }
    btn.classList.add('mk-hide');
  }
  function reveal(n) { while (n && n !== D.body) { n.classList.remove('mk-hide'); n = n.parentElement; } }

  function listEl(root) {
    var l = root.querySelector('.js-ajax-cart-list');
    if (l) return l;
    var it = root.querySelector('.js-cart-item');
    return it ? it.parentNode : null;
  }
  function placeTop(root, top, pay) {
    var l = listEl(root);
    if (l && l.parentNode) { l.parentNode.insertBefore(top, l); return; }
    pay.parentNode.insertBefore(top, pay);
  }
  function placePay(root, pay, btn) {
    var l = listEl(root);
    if (l && l.parentNode) { l.parentNode.insertBefore(pay, l.nextSibling); return; }
    btn.parentNode.insertBefore(pay, btn);
  }

  function ensure() {
    var btn = findSubmit();
    if (!btn) return;
    var root = getRoot(btn);
    if (!root) return;
    var total = readTotal(root);
    var pay = root.querySelector('.mk-pay'), top = root.querySelector('.mk-top');
    if (!(total > 0)) {
      if (pay || top) {
        stop();
        if (pay) pay.remove();
        if (top) top.remove();
        btn.classList.remove('mk-hide');
        start();
      }
      return;
    }
    stop();
    try {
      expira();
      if (!pay) { pay = buildPay(); placePay(root, pay, btn); }
      if (!top) { top = buildTop(); placeTop(root, top, pay); }
      updatePay(pay, total);
      hideOriginals(root, btn);
      reveal(pay); reveal(top);
      tick();
    } finally { start(); }
  }

  function schedule() {
    if (pend) return;
    pend = true;
    requestAnimationFrame(function () { pend = false; ensure(); });
  }
  function start() { if (mo) mo.observe(D.body, { childList: true, subtree: true, characterData: true }); }
  function stop() { if (mo) mo.disconnect(); }

  function init() {
    var st = D.createElement('style');
    st.id = 'mkStyles';
    st.textContent = css;
    D.head.appendChild(st);

    D.addEventListener('click', function (e) {
      var g = e.target.closest && e.target.closest('[data-mk-go]');
      if (!g) return;
      e.preventDefault();
      var b = findSubmit();
      if (b && !b.disabled) b.click();
    });

    if ('MutationObserver' in window) {
      mo = new MutationObserver(function (recs) {
        for (var i = 0; i < recs.length; i++) {
          var t = recs[i].target;
          if (t.nodeType !== 1) t = t.parentElement;
          if (!t || !t.closest || !t.closest('.mk')) { schedule(); return; }
        }
      });
      start();
    }
    ensure();
    setTimeout(ensure, 800);
    setTimeout(ensure, 2500);
    setInterval(tick, 1000);
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})();


/* ====== GUÍA DE TALLES · Milenio Shoes ======
   Solo en páginas de producto. Agranda los cuadritos de talle y agrega una tarjeta
   "Guía de talles" que abre una ventana con calculadora + tabla + WhatsApp.
   Editá la tabla en TALLES: [talle, largo de plantilla en cm].
   La tabla marca ✓ los talles con stock y ✕ los que no (lo lee solo de cada producto). */
(function () {
  if (window.__mGuia) return;
  if (!window.__mProd) return;
  window.__mGuia = true;

  var TALLES = [
    [34, 23.5], [35, 24], [36, 24.5], [37, 25], [38, 25.5], [39, 26],
    [40, 26.5], [41, 27], [42, 27.5], [43, 28], [44, 29]
  ];
  var MENSAJE = 'Hola! Tengo una duda con el talle de: ';

  var css = `
.js-product-variants .btn-variant,.js-product-variants-group .btn-variant,.js-product-variants .js-insta-variant,.js-product-variants-group .js-insta-variant,.js-product-variants .insta-variant{
  min-width:58px !important;height:52px !important;padding:0 16px !important;margin:0 10px 10px 0 !important;
  display:inline-flex !important;align-items:center;justify-content:center;
  border:1.5px solid #ecdcd8 !important;border-radius:14px !important;background:#fff !important;
  font-family:"Poppins",-apple-system,Arial,sans-serif !important;font-size:16px !important;font-weight:600 !important;line-height:1 !important;
  color:#16110f !important;text-decoration:none !important;cursor:pointer;
  transition:background .2s,border-color .2s,color .2s,transform .2s,box-shadow .2s}
.js-product-variants .btn-variant:hover,.js-product-variants-group .btn-variant:hover,.js-product-variants .js-insta-variant:hover{border-color:#C0392B !important;transform:translateY(-2px);box-shadow:0 8px 16px rgba(192,57,43,.2)}
.js-product-variants .btn-variant.selected,.js-product-variants .btn-variant.active,.js-product-variants .js-insta-variant.selected,.js-product-variants .js-insta-variant.active,
.js-product-variants-group .btn-variant.selected,.js-product-variants-group .btn-variant.active{background:#C0392B !important;border-color:#C0392B !important;color:#fff !important;box-shadow:0 8px 18px rgba(192,57,43,.35)}
.js-product-variants .btn-variant .btn-variant-content{color:inherit !important;font:inherit !important;line-height:1 !important;display:block}
.js-product-variants a.js-insta-variant.btn-variant.selected,.js-product-variants a.js-insta-variant.btn-variant.selected:hover{background:#C0392B !important;border-color:#C0392B !important;color:#fff !important}
.js-product-variants .btn-variant.disabled,.js-product-variants .btn-variant.out-of-stock,.js-product-variants .js-insta-variant.disabled,
.js-product-variants-group .btn-variant.disabled,.js-product-variants-group .btn-variant.out-of-stock{opacity:.45;color:#9a8c89 !important;background:linear-gradient(to top right,transparent calc(50% - 1px),#c9b9b5 50%,transparent calc(50% + 1px)),#fdf6f5 !important;box-shadow:none;transform:none}
@media(max-width:700px){
  .js-product-variants .btn-variant,.js-product-variants-group .btn-variant,.js-product-variants .js-insta-variant,.js-product-variants-group .js-insta-variant{min-width:52px !important;height:48px !important;font-size:15px !important;margin:0 8px 8px 0 !important}
}
.mg{--n:#16110f;--r:#C0392B;--sky:#f2c4bd;--pale:#fbeae7;--line:#ecdcd8;--ink:#16110f;
  display:flex;align-items:center;gap:14px;width:100%;margin:6px 0 18px;padding:14px 18px;
  border:1px solid var(--sky);border-left:5px solid var(--r);border-radius:16px;background:var(--pale);
  font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:var(--ink);box-sizing:border-box}
.mg *{box-sizing:border-box}
.mg-ic{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:var(--r);color:#fff}
.mg-ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.mg-tx{flex:1;min-width:0;font-size:14px;line-height:1.35;color:#4a3d3a}
.mg-tx b{display:block;font-size:15px;font-weight:700;color:var(--ink)}
.mg-btn{flex:none;border:0;cursor:pointer;padding:12px 20px;border-radius:999px;background:var(--n);color:#fff;font-family:inherit;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;line-height:1;transition:background .25s,transform .25s}
.mg-btn:hover{background:var(--r);transform:translateY(-2px)}
@media(max-width:600px){.mg{flex-wrap:wrap;padding:14px;gap:12px}.mg-tx{flex:1 1 calc(100% - 60px)}.mg-btn{width:100%;padding:14px 20px}}

.mgm{--n:#16110f;--r:#C0392B;--sky:#f2c4bd;--pale:#fbeae7;--bg:#fdf6f5;--line:#ecdcd8;--ink:#16110f;
  position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;
  background:rgba(22,14,12,.66);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s;
  font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:var(--ink)}
.mgm *{box-sizing:border-box;margin:0;padding:0}
.mgm.on{opacity:1;visibility:visible}
.mgm-sc{max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:20px}
.mgm-cl{display:block;width:100%;margin-top:14px;padding:14px;border:1.5px solid var(--line);border-radius:999px;background:#fff;color:var(--n);font-family:inherit;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;cursor:pointer}
.mgm-cl:hover{background:var(--pale)}
.mgm-box{position:relative;width:100%;max-width:760px;overflow:hidden;background:#fff;border-radius:28px;transform:translateY(24px) scale(.97);transition:transform .35s cubic-bezier(.2,.9,.2,1);box-shadow:0 30px 70px rgba(0,0,0,.45)}
.mgm.on .mgm-box{transform:none}
.mgm-x{position:absolute;top:12px;right:12px;z-index:3;width:42px;height:42px;border:0;border-radius:50%;background:#fff;color:var(--ink);font-size:24px;line-height:1;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.18);display:grid;place-items:center;transition:transform .25s}
.mgm-x:hover{transform:rotate(90deg)}
.mgm-hd{padding:26px 64px 26px 28px;border-radius:20px;color:#fff;background:linear-gradient(135deg,#d9503f 0%,#C0392B 55%,#8e251b 100%)}
.mgm-hd small{display:block;font-size:12px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:rgba(255,255,255,.8)}
.mgm-hd h3{margin:8px 0 8px;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(1.9rem,4.5vw,2.6rem);line-height:1.05;letter-spacing:.01em;text-transform:uppercase;color:#fff}
.mgm-hd h3 em{font-style:normal;color:#16110f}
.mgm-hd p{font-size:14.5px;line-height:1.5;color:rgba(255,255,255,.92)}
.mgm-main{display:grid;grid-template-columns:200px 1fr;gap:22px;margin-top:20px;align-items:start}
.mgm-img{border-radius:20px;background:var(--pale);padding:18px 10px;display:grid;place-items:center}
.mgm-img svg{width:100%;max-width:150px;height:auto}
.mgm-steps{list-style:none;display:grid;gap:12px;margin-bottom:18px}
.mgm-steps li{display:flex;align-items:center;gap:12px;font-size:14.5px;line-height:1.4}
.mgm-steps b{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--r);color:#fff;font-size:13px;font-weight:700}
.mgm-lab{display:block;margin-bottom:8px;font-size:14px;font-weight:700}
.mgm-in{position:relative}
.mgm-in input{width:100%;height:54px;padding:0 54px 0 18px;border:1.5px solid var(--line);border-radius:16px;background:#fff;font-family:inherit;font-size:17px;font-weight:600;color:var(--ink);outline:none;transition:border-color .2s,box-shadow .2s}
.mgm-in input:focus{border-color:var(--r);box-shadow:0 0 0 4px rgba(192,57,43,.14)}
.mgm-in span{position:absolute;right:18px;top:50%;transform:translateY(-50%);font-size:14px;color:#8a7a77;pointer-events:none}
.mgm-res{margin-top:12px;padding:14px 18px;border-radius:14px;background:var(--bg);font-size:14.5px;line-height:1.45;color:#5f5250;transition:background .25s,color .25s}
.mgm-res b{font-weight:800}
.mgm-res.ok{background:var(--n);color:#fff}
.mgm-res.ok strong{font-family:"Anton","Bebas Neue",Impact,sans-serif;font-weight:400;font-size:1.9rem;letter-spacing:.03em;color:#f2a79d;vertical-align:-2px;margin:0 4px}
.mgm-res.err{background:#fff4f2;color:#a3321f}
.mgm-res.warn{background:#fff8e6;color:#8a5a00}
.mgm-h{margin:24px 0 12px;font-size:15px;font-weight:700}
.mgm-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}
.mgm-t{position:relative;padding:12px 4px;text-align:center;border:1.5px solid var(--line);border-radius:14px;background:#fff;transition:background .25s,border-color .25s,color .25s,transform .25s}
.mgm-t b{display:block;font-size:19px;font-weight:800;line-height:1.1}
.mgm-t span{display:block;margin-top:3px;font-size:12.5px;color:#7a6b68}
.mgm-t.hit{background:var(--n);border-color:var(--n);color:#fff;transform:translateY(-3px);box-shadow:0 10px 20px rgba(22,17,15,.3)}
.mgm-t.hit span{color:#f2a79d}
.mgm-t.ok{cursor:pointer;border-color:#9fd3b0;background:#f3fbf6}
.mgm-t.ok:hover{transform:translateY(-2px);box-shadow:0 8px 16px rgba(22,17,15,.14)}
.mgm-t.ok::after{content:"✓";position:absolute;top:5px;right:8px;font-size:12px;font-weight:800;color:#1a9a4a}
.mgm-t.no{background:#f6f1f0;color:#a99d9a;border-style:dashed}
.mgm-t.no b{text-decoration:line-through}
.mgm-t.no::after{content:"✕";position:absolute;top:4px;right:8px;font-size:12px;font-weight:800;color:#c0392b}
.mgm-t.hit.ok{background:var(--n);border-color:var(--n);color:#fff}
.mgm-t.hit.ok::after{color:#7ee2a0}
.mgm-t.hit.no{border-color:#c0392b;color:#a99d9a}
.mgm-lg{display:flex;flex-wrap:wrap;gap:6px 18px;margin:-2px 0 12px;font-size:13px;color:#6b5e5b}
.mgm-lg b{font-weight:800;margin-right:4px}
.mgm-lg b.ok{color:#1a9a4a}
.mgm-lg b.no{color:#c0392b}
.mgm-pick{display:inline-block;margin-left:12px;border:0;border-radius:999px;padding:9px 16px;background:var(--r);color:#fff;font-family:inherit;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;vertical-align:middle}
.mgm-note{margin-top:14px;font-size:13.5px;line-height:1.5;color:#7a6b68}
.mgm-wa{display:inline-flex;align-items:center;gap:12px;margin-top:16px;padding:13px 26px 13px 14px;border-radius:999px;background:#25d366;color:#06301a !important;font-size:12.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;line-height:1;text-decoration:none !important;box-shadow:0 12px 24px rgba(37,211,102,.32);transition:transform .25s,box-shadow .25s}
.mgm-wa:hover{transform:translateY(-2px);box-shadow:0 18px 30px rgba(37,211,102,.42)}
.mgm-wa i{flex:none;width:34px;height:34px;border-radius:50%;background:#fff;display:grid;place-items:center;color:#25d366}
.mgm-wa svg{width:19px;height:19px;fill:currentColor}
@media(max-width:700px){
  .mgm{padding:0;align-items:flex-end}
  .mgm-box{border-radius:26px 26px 0 0;transform:translateY(40px)}
  .mgm-sc{max-height:92vh;max-height:92dvh;padding:14px 14px 22px}
  .mgm-hd{padding:22px 18px}
  .mgm-main{grid-template-columns:1fr;gap:16px}
  .mgm-img{display:none}
  .mgm-grid{grid-template-columns:repeat(4,1fr);gap:8px}
  .mgm-t b{font-size:17px}
  .mgm-wa{width:100%;justify-content:center}
}
@media(prefers-reduced-motion:reduce){.mgm,.mgm-box,.mgm-t,.mg-btn{transition:none}}`;

  var RULER = '<svg viewBox="0 0 24 24"><path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/></svg>';
  var WA = '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  var INSOLE = '<svg viewBox="0 0 120 300" aria-hidden="true">' +
    '<path d="M60 14c-19 0-29 18-29 44 0 24 9 38 9 66 0 30-15 50-15 88 0 34 15 54 35 54s35-20 35-54c0-38-15-58-15-88 0-28 9-42 9-66 0-26-10-44-29-44z" fill="#fff" stroke="#16110f" stroke-width="3"/>' +
    '<path d="M8 14h104M8 286h104" stroke="#C0392B" stroke-width="2" stroke-dasharray="6 5"/>' +
    '<path d="M108 24v252M104 34l4-10 4 10M104 266l4 10 4-10" stroke="#C0392B" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<text x="60" y="52" text-anchor="middle" font-size="12" font-family="Poppins,Arial" fill="#16110f" font-weight="600">PUNTA</text>' +
    '<text x="60" y="262" text-anchor="middle" font-size="12" font-family="Poppins,Arial" fill="#16110f" font-weight="600">TALÓN</text></svg>';

  function cm(n) { return String(n).replace('.', ',') + ' cm'; }
  function titulo() {
    var h = document.querySelector('h1.mpp-title') || document.querySelector('h1');
    return h ? h.textContent.trim() : document.title;
  }

  function grupoTalle() {
    var gs = document.querySelectorAll('.js-product-variants-group'), i, j, lb, bs, num;
    for (i = 0; i < gs.length; i++) {
      lb = gs[i].querySelector('label');
      if (lb && /talle|size|n[uú]mero/i.test(lb.textContent)) return gs[i];
    }
    for (i = 0; i < gs.length; i++) {
      bs = gs[i].querySelectorAll('.js-insta-variant');
      if (!bs.length) continue;
      num = true;
      for (j = 0; j < bs.length; j++) { if (!/^\d+([.,]5)?$/.test((bs[j].getAttribute('data-option') || '').trim())) num = false; }
      if (num) return gs[i];
    }
    return null;
  }
  function botones() {
    var g = grupoTalle();
    return g ? g.querySelectorAll('.js-insta-variant,a.btn-variant') : [];
  }
  function leerTalles() {
    var g = grupoTalle();
    if (!g) return null;
    var bs = botones(), sel = g.querySelector('select'), m = {}, i, k, off, op;
    if (!bs.length) return null;
    for (i = 0; i < bs.length; i++) {
      k = (bs[i].getAttribute('data-option') || bs[i].getAttribute('title') || '').trim();
      if (!k) continue;
      off = /(^|\s)(disabled|out-of-stock|unavailable|no-stock)(\s|$)/.test(bs[i].className) || bs[i].getAttribute('aria-disabled') === 'true';
      if (sel) {
        op = sel.querySelector('option[value="' + k + '"]');
        if (op && op.disabled) off = true;
      }
      if (m[k] !== true) m[k] = !off;
    }
    return m;
  }
  function estadoTalle(n) {
    var m = leerTalles();
    if (!m) return null;
    return m[String(n)] ? 'ok' : 'no';
  }
  function elegir(n) {
    var bs = botones(), i, k;
    for (i = 0; i < bs.length; i++) {
      k = (bs[i].getAttribute('data-option') || bs[i].getAttribute('title') || '').trim();
      if (k === String(n)) { bs[i].click(); break; }
    }
    cerrar();
  }
  function pintarGrilla() {
    var m = leerTalles();
    modal.querySelector('.mgm-grid').innerHTML = TALLES.map(function (t) {
      var cls = m ? (m[String(t[0])] ? ' ok' : ' no') : '';
      return '<div class="mgm-t' + cls + '" data-t="' + t[0] + '"><b>' + t[0] + '</b><span>' + cm(t[1]) + '</span></div>';
    }).join('');
    modal.querySelector('.mgm-lg').innerHTML = m
      ? '<span><b class="ok">✓</b>Disponible: tocalo para elegirlo</span><span><b class="no">✕</b>Sin stock</span>'
      : '';
  }

  var modal = null, box = null;

  function crearModal() {
    if (modal) return;
    modal = document.createElement('div');
    modal.className = 'mgm';
    modal.id = 'mGuiaModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Guía de talles');
    modal.innerHTML =
      '<div class="mgm-box">' +
        '<button type="button" class="mgm-x" aria-label="Cerrar">×</button>' +
        '<div class="mgm-sc">' +
        '<div class="mgm-hd"><small>Guía de talles</small><h3>Encontrá tu <em>talle ideal</em></h3>' +
          '<p>Medí la plantilla de una zapatilla que ya te quede cómoda y buscá tu medida (talles argentinos).</p></div>' +
        '<div class="mgm-main">' +
          '<div class="mgm-img">' + INSOLE + '</div>' +
          '<div>' +
            '<ol class="mgm-steps">' +
              '<li><b>1</b>Sacá la plantilla de una zapatilla que te quede cómoda.</li>' +
              '<li><b>2</b>Medí en línea recta del talón a la punta.</li>' +
              '<li><b>3</b>Buscá ese número en la tabla o escribilo acá y te mostramos tu talle.</li>' +
            '</ol>' +
            '<label class="mgm-lab" for="mgmIn">Largo de la plantilla</label>' +
            '<div class="mgm-in"><input id="mgmIn" type="text" inputmode="decimal" placeholder="Ej: 26,5" autocomplete="off"><span>cm</span></div>' +
            '<div class="mgm-res" aria-live="polite">Escribí el largo y te mostramos tu talle.</div>' +
          '</div>' +
        '</div>' +
        '<p class="mgm-h">Tabla de talles</p>' +
        '<div class="mgm-lg"></div><div class="mgm-grid"></div>' +
        '<p class="mgm-note">Si estás entre dos medidas, elegí el talle más grande. Ante la duda, escribinos y te ayudamos.</p>' +
        '<a class="mgm-wa" href="/contacto/" data-mwa="" target="_blank" rel="noopener"><i>' + WA + '</i>Consultar por WhatsApp</a>' +
        '<button type="button" class="mgm-cl">Cerrar guía</button>' +
      '</div></div>';
    document.body.appendChild(modal);
    box = modal.querySelector('.mgm-sc');

    var input = modal.querySelector('#mgmIn'), res = modal.querySelector('.mgm-res');
    function calcular() {
      [].forEach.call(modal.querySelectorAll('.mgm-t'), function (c) { c.classList.remove('hit'); });
      res.className = 'mgm-res';
      if (!input.value.trim()) { res.textContent = 'Escribí el largo y te mostramos tu talle.'; return; }
      var v = parseFloat(String(input.value).replace(',', '.'));
      if (!v || v < 15 || v > 40) { res.className = 'mgm-res err'; res.textContent = 'Revisá el número: medí la plantilla en centímetros (ej: 26,5).'; return; }
      var max = TALLES[TALLES.length - 1];
      if (v > max[1]) { res.className = 'mgm-res err'; res.innerHTML = 'Tu medida es mayor a la de nuestra tabla. <b>Escribinos por WhatsApp</b> y te ayudamos.'; return; }
      var t = TALLES[0];
      for (var i = 0; i < TALLES.length; i++) { if (TALLES[i][1] >= v) { t = TALLES[i]; break; } }
      var hit = modal.querySelector('.mgm-t[data-t="' + t[0] + '"]');
      if (hit) hit.classList.add('hit');
      var st = estadoTalle(t[0]);
      if (st === 'no') {
        res.className = 'mgm-res warn';
        res.innerHTML = 'Tu talle es <b>' + t[0] + '</b> (' + cm(t[1]) + '), pero <b>no hay stock</b> en este modelo. Escribinos por WhatsApp y te ayudamos.';
        return;
      }
      res.className = 'mgm-res ok';
      res.innerHTML = 'Tu talle es<strong>' + t[0] + '</strong>(' + cm(t[1]) + ')' +
        (st === 'ok' ? '<button type="button" class="mgm-pick" data-pick="' + t[0] + '">Elegir este talle</button>' : '');
    }
    input.addEventListener('input', calcular);
    modal._calc = calcular;
    modal.addEventListener('click', function (e) {
      var p = e.target.closest && e.target.closest('[data-pick],.mgm-t.ok');
      if (p) elegir(p.getAttribute('data-pick') || p.getAttribute('data-t'));
    });
    modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('.mgm-x,.mgm-cl')) cerrar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('on')) cerrar(); });
  }

  var prevOverflow = '';
  function abrir() {
    crearModal();
    pintarGrilla();
    modal._calc();
    var wa = modal.querySelector('.mgm-wa');
    wa.setAttribute('data-mwa', MENSAJE + titulo());
    wa.setAttribute('href', window.__mWA ? window.__mWA(MENSAJE + titulo()) : '/contacto/');
    prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    box.scrollTop = 0;
    modal.classList.add('on');
  }
  function cerrar() {
    modal.classList.remove('on');
    document.body.style.overflow = prevOverflow;
  }

  var card = document.createElement('div');
  card.className = 'mg';
  card.id = 'mGuia';
  card.innerHTML =
    '<span class="mg-ic">' + RULER + '</span>' +
    '<span class="mg-tx"><b>¿Dudas con tu talle?</b>Medí tu plantilla y te decimos cuál elegir.</span>' +
    '<button type="button" class="mg-btn">Ver guía de talles</button>';
  card.querySelector('.mg-btn').addEventListener('click', abrir);

  function ancla() {
    var g = document.querySelectorAll('.js-product-variants');
    if (g.length) return g[g.length - 1];
    var b = document.querySelector('.btn-variant,.js-insta-variant,.insta-variant');
    if (b) return b.closest('.js-product-variants-group,.product-variants,.form-group') || b.parentElement;
    return null;
  }
  function ubicar() {
    var a = ancla();
    if (!a) return;
    if (a.nextElementSibling !== card) a.insertAdjacentElement('afterend', card);
  }
  function iniciar() {
    var st = document.createElement('style');
    st.id = 'mgStyles';
    st.textContent = css;
    document.head.appendChild(st);
    ubicar();
    var n = 0, t = setInterval(function () { ubicar(); if (++n > 60) clearInterval(t); }, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();


/* ====== AVISO DE TALLE · Milenio Shoes ======
   Solo en páginas de producto. Va entre el botón "Comprar" y el cuadro de envíos.
   Al tocar "guía de talles" se abre la guía. */
(function () {
  if (window.__mAviso) return;
  if (!window.__mProd) return;
  window.__mAviso = true;

  var TEXTO_1 = 'Revisá las medidas en la ';
  var TEXTO_LINK = 'guía de talles';
  var TEXTO_2 = ' para estar seguro de que tu talle sea el correcto.';

  var css = `
.mav{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 14px;padding:14px 18px;
  border:1px solid #f2d48a;border-left:5px solid #e8a317;border-radius:14px;background:#fff8e6;
  font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:#16110f;box-sizing:border-box}
.mav *{box-sizing:border-box}
.mav-ic{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#e8a317;color:#fff}
.mav-ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.mav-tx{flex:1;min-width:0;font-size:15px;line-height:1.4;color:#5c4308}
.mav-lk{display:inline;padding:0;margin:0;border:0;background:none;cursor:pointer;font:inherit;font-weight:700;color:#C0392B;text-decoration:underline;text-underline-offset:3px}
.mav-lk:hover{color:#8e251b}
@media(max-width:600px){.mav{padding:12px 14px;gap:12px}.mav-tx{font-size:14px}}`;

  var ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3L2 20h20z"/><path d="M12 10v5M12 17.5h.01"/></svg>';

  var el = document.createElement('div');
  el.className = 'mav';
  el.id = 'mAviso';
  el.setAttribute('role', 'note');
  el.innerHTML =
    '<span class="mav-ic">' + ICO + '</span>' +
    '<span class="mav-tx">' + TEXTO_1 + '<button type="button" class="mav-lk">' + TEXTO_LINK + '</button>' + TEXTO_2 + '</span>';

  el.querySelector('.mav-lk').addEventListener('click', function () {
    var b = document.querySelector('#mGuia .mg-btn');
    if (b) b.click();
  });

  function ubicar() {
    var ship = document.querySelector('.mpp-after .mpp-ship');
    if (!ship) return false;
    if (ship.previousElementSibling !== el) ship.insertAdjacentElement('beforebegin', el);
    return true;
  }
  function iniciar() {
    var st = document.createElement('style');
    st.id = 'mavStyles';
    st.textContent = css;
    document.head.appendChild(st);
    ubicar();
    var n = 0, t = setInterval(function () { ubicar(); if (++n > 60) clearInterval(t); }, 400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();


/* ====== SELLO "PÁGINA DISEÑADA POR" · Joaquín Cruz ======
   Va al final del pie de página. Al tocarlo abre tu Instagram en una pestaña nueva. */
(function () {
  if (window.__mCredito || document.getElementById('mCredito')) return;
  window.__mCredito = true;

  var DATOS = {
    etiqueta: 'Página diseñada por',
    nombre: 'Joaquín Cruz',
    url: 'https://www.instagram.com/joaquincruz.agency/',
    logo: 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/Logotipo%20JC%20con%20cinta%20pu%CC%81rpura%20brillante.png'
  };

  var css = `
.mx{display:flex;justify-content:center;width:100%;padding:14px 16px 18px;box-sizing:border-box}
.mx *{box-sizing:border-box;margin:0;padding:0}
.mx-pill{display:inline-flex;align-items:center;gap:10px;max-width:100%;padding:5px 14px 5px 5px;border-radius:999px;background:#fff;border:1px solid #dfe3e8;box-shadow:0 6px 16px rgba(0,0,0,.16);text-decoration:none !important;color:#16202e !important;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;transition:transform .3s cubic-bezier(.2,.9,.2,1),box-shadow .3s}
.mx-pill:hover{transform:translateY(-2px);box-shadow:0 10px 22px rgba(0,0,0,.24)}
.mx-logo{flex:none;width:40px;height:40px;border-radius:50%;overflow:hidden;background:#000}
.mx-logo img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;border-radius:50%;transform:scale(1.12)}
.mx-tx{display:flex;flex-direction:column;gap:2px;min-width:0;line-height:1;text-align:left}
.mx-tx small{font-size:9px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:#7b8490;white-space:nowrap}
.mx-tx strong{font-size:15px;font-weight:700;letter-spacing:-.01em;color:#16202e;white-space:nowrap}
.mx-ar{flex:none;width:22px;height:22px;margin-left:2px;border-radius:50%;display:grid;place-items:center;background:#16202e;transition:background .3s}
.mx-ar svg{width:11px;height:11px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s}
.mx-pill:hover .mx-ar{background:#7a3cff}
.mx-pill:hover .mx-ar svg{transform:translate(1px,-1px)}
@media(max-width:600px){
  .mx{padding:10px 14px 16px}
  .mx-pill{gap:8px;padding:4px 11px 4px 4px}
  .mx-logo{width:34px;height:34px}
  .mx-tx small{font-size:8px;letter-spacing:.14em}
  .mx-tx strong{font-size:13.5px}
  .mx-ar{width:20px;height:20px}
  .mx-ar svg{width:10px;height:10px}
}
@media(prefers-reduced-motion:reduce){.mx-pill,.mx-ar,.mx-ar svg{transition:none}}`;

  var FLECHA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';
  var wrap = document.createElement('div');
  wrap.className = 'mx';
  wrap.id = 'mCredito';
  wrap.innerHTML =
    '<a class="mx-pill" href="' + DATOS.url + '" target="_blank" rel="noopener" aria-label="' + DATOS.etiqueta + ' ' + DATOS.nombre + ' (abre Instagram)">' +
      '<span class="mx-logo"><img src="' + DATOS.logo + '" alt="Logo ' + DATOS.nombre + '" loading="lazy"></span>' +
      '<span class="mx-tx"><small>' + DATOS.etiqueta + '</small><strong>' + DATOS.nombre + '</strong></span>' +
      '<span class="mx-ar">' + FLECHA + '</span>' +
    '</a>';

  function ubicar() {
    var foot = document.querySelector('footer.js-footer, .js-footer, footer#footer, #footer, footer');
    var destino = foot || document.body;
    if (destino.lastElementChild !== wrap) destino.appendChild(wrap);
  }
  function iniciar() {
    var st = document.createElement('style');
    st.id = 'mxStyles';
    st.textContent = css;
    document.head.appendChild(st);
    ubicar();
    var n = 0, t = setInterval(function () { ubicar(); if (++n > 20) clearInterval(t); }, 400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();


/* ====== BURBUJA DE COMPRAS RECIENTES · Milenio Shoes (todas las páginas) ======
   Compras de EJEMPLO para que veas cómo queda. Cambialas por tus ventas reales en el bloque COMPRAS.
   ag(minutos) significa "hace X minutos". También podés poner una fecha real:
   fecha: "2026-12-10T15:30:00-03:00". Las compras de más de 30 días no se muestran. */
(function () {
  if (window.__mBubble) return;
  window.__mBubble = true;

  var TIENDA = 'Milenio Shoes', MAX_DIAS = 30, PRIMERA = 6000, VISIBLE = 6500, ESPERA_MIN = 9000, ESPERA_MAX = 15000;
  var LOGO = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#C0392B"/><text x="50" y="69" font-size="60" font-family="Arial,sans-serif" font-weight="900" text-anchor="middle" fill="#fff">M</text></svg>');

  try { if (sessionStorage.getItem('mbpOff') === '1') return; } catch (e) {}

  function ag(m) { return new Date(Date.now() - m * 6e4).toISOString(); }
  var COMPRAS = [
    { nombre: 'Valentina', ciudad: 'Santa Fe',   producto: 'Zapatillas Nike',        precio: 129900, img: '', url: '', fecha: ag(8) },
    { nombre: 'Lucas',     ciudad: 'Paraná',     producto: 'Zapatillas Adidas',      precio: 119900, img: '', url: '', fecha: ag(27) },
    { nombre: 'Camila',    ciudad: 'Rosario',    producto: 'Zapatillas New Balance', precio: 139900, img: '', url: '', fecha: ag(55) },
    { nombre: 'Agustín',   ciudad: 'Rafaela',    producto: 'Zapatillas Vans',        precio: 109900, img: '', url: '', fecha: ag(130) },
    { nombre: 'Florencia', ciudad: 'Córdoba',    producto: 'Zapatillas Puma',        precio: 99900,  img: '', url: '', fecha: ag(260) },
    { nombre: 'Mateo',     ciudad: 'Esperanza',  producto: 'Zapatillas Nike',        precio: 129900, img: '', url: '', fecha: ag(1500) }
  ];

  var ahora = Date.now();
  var LS = COMPRAS.filter(function (c) {
    if (!c.nombre || !c.ciudad || !c.producto || !c.fecha) return false;
    var t = new Date(c.fecha).getTime();
    return t && t <= ahora && ahora - t <= MAX_DIAS * 864e5;
  });
  if (!LS.length) return;

  var css = `
.mbp{position:fixed;left:16px;bottom:16px;z-index:90;width:max-content;max-width:min(400px,calc(100vw - 32px));background:#fff;border:1px solid #ecdcd8;border-radius:1.3rem;overflow:hidden;box-shadow:0 18px 44px rgba(22,17,15,.28),0 2px 8px rgba(0,0,0,.06);opacity:0;transform:translateY(28px) scale(.97);pointer-events:none;transition:opacity .5s,transform .5s cubic-bezier(.2,.9,.2,1),bottom .3s;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.mbp *{box-sizing:border-box;margin:0;padding:0}
.mbp.on{opacity:1;transform:none;pointer-events:auto}
.mbp-link{display:flex;align-items:center;gap:.9rem;padding:.8rem 2.6rem .95rem .8rem;color:#16110f!important;text-decoration:none!important}
.mbp-img{flex:none;width:4.4rem;height:4.4rem;border-radius:1rem;overflow:hidden;background:#C0392B;display:grid;place-items:center}
.mbp-img img{width:100%;height:100%;object-fit:cover;display:block}
.mbp-body{display:flex;flex-direction:column;gap:.18rem;min-width:0}
.mbp-who{font-size:.76rem;line-height:1.3;color:#6b5e5b;font-weight:500}
.mbp-who b{font-weight:700;color:#16110f}
.mbp-row{display:flex;align-items:baseline;justify-content:space-between;gap:1rem}
.mbp-prod{font-size:.86rem;font-weight:700;line-height:1.15;letter-spacing:.02em;text-transform:uppercase;color:#16110f}
.mbp-price{font-size:.9rem;font-weight:700;line-height:1.15;color:#C0392B;white-space:nowrap}
.mbp-time{display:flex;align-items:center;gap:.45rem;margin-top:.15rem;font-size:.6rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#9a8c89}
.mbp-time i{display:inline-block;width:.5rem;height:.5rem;border-radius:50%;background:#C0392B}
.mbp-x{position:absolute;top:.55rem;right:.6rem;width:1.7rem;height:1.7rem;border:0;border-radius:50%;background:transparent;font-size:1.25rem;line-height:1;color:#9a8c89;cursor:pointer;display:grid;place-items:center;transition:background .2s,color .2s}
.mbp-x:hover{background:#fbeae7;color:#16110f}
.mbp-bar{position:absolute;left:0;bottom:0;height:3px;width:100%;background:linear-gradient(90deg,#f2c4bd,#C0392B);transform-origin:left;transform:scaleX(0)}
.mbp.on .mbp-bar{animation:mbpB var(--t,6.5s) linear forwards}
.mbp:hover .mbp-bar{animation-play-state:paused}
@keyframes mbpB{from{transform:scaleX(1)}to{transform:scaleX(0)}}
body.mpp-has-bar .mbp{bottom:100px}
@media(max-width:600px){
  .mbp{left:10px;bottom:10px;border-radius:1.1rem;max-width:calc(100vw - 86px)}
  .mbp-link{gap:.7rem;padding:.6rem 2.2rem .75rem .6rem}
  .mbp-img{width:3.4rem;height:3.4rem;border-radius:.8rem}
  .mbp-who{font-size:.66rem}
  .mbp-prod,.mbp-price{font-size:.72rem}
  .mbp-row{gap:.6rem}
  .mbp-time{font-size:.52rem;letter-spacing:.08em}
  .mbp-x{top:.35rem;right:.4rem}
}
@media(prefers-reduced-motion:reduce){.mbp{transition:opacity .2s;transform:none}.mbp.on .mbp-bar{animation:none}}`;

  function fm(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function hace(f) {
    var m = Math.max(1, Math.round((Date.now() - new Date(f).getTime()) / 6e4));
    if (m < 60) return 'hace ' + m + ' min';
    var h = Math.round(m / 60);
    if (h < 24) return 'hace ' + h + (h === 1 ? ' hora' : ' horas');
    var d = Math.round(h / 24);
    return 'hace ' + d + (d === 1 ? ' día' : ' días');
  }
  /* Busca el producto en la página (por nombre) para tomar su foto y su link */
  function buscar(nombre) {
    var its = document.querySelectorAll('.js-item-product'), k = nombre.trim().toLowerCase();
    for (var i = 0; i < its.length; i++) {
      var e = its[i].querySelector('.item-name');
      if (e && e.textContent.trim().toLowerCase() === k) {
        var im = its[i].querySelector('img'), a = its[i].querySelector('a[href]'), src = '';
        if (im) {
          src = im.getAttribute('data-src') || '';
          if (!src) { var ss = im.getAttribute('data-srcset') || im.getAttribute('srcset') || ''; if (ss) src = ss.split(',')[0].trim().split(' ')[0]; }
          if (!src || src.indexOf('data:') === 0) src = im.currentSrc || im.src || '';
        }
        return { img: src, url: a ? a.getAttribute('href') : '' };
      }
    }
    return { img: '', url: '' };
  }

  function iniciar() {
    var st = document.createElement('style');
    st.id = 'mbpStyles';
    st.textContent = css;
    document.head.appendChild(st);

    var bx = document.createElement('div');
    bx.className = 'mbp';
    bx.setAttribute('role', 'status');
    bx.setAttribute('aria-live', 'polite');
    bx.innerHTML = '<a class="mbp-link" href="/productos/"><span class="mbp-img"></span><span class="mbp-body"><span class="mbp-who"></span>' +
      '<span class="mbp-row"><span class="mbp-prod"></span><span class="mbp-price"></span></span>' +
      '<span class="mbp-time"><i></i><span></span></span></span></a>' +
      '<button class="mbp-x" type="button" aria-label="Cerrar">×</button><span class="mbp-bar"></span>';
    var q = function (s) { return bx.querySelector(s); };
    var lk = q('.mbp-link'), ib = q('.mbp-img'), wh = q('.mbp-who'), pd = q('.mbp-prod'), pc = q('.mbp-price'), tt = q('.mbp-time span');
    var ix = Math.floor(Math.random() * LS.length), t = null, off = false;

    function pintar(c) {
      var f = buscar(c.producto), src = c.img || f.img;
      ib.innerHTML = '';
      var im = document.createElement('img');
      if (src) { im.alt = c.producto; im.onerror = function () { im.onerror = null; im.src = LOGO; }; im.src = src; }
      else { im.alt = TIENDA; im.src = LOGO; }
      ib.appendChild(im);
      wh.textContent = '';
      wh.appendChild(document.createTextNode(c.nombre + ' de '));
      var b = document.createElement('b'); b.textContent = c.ciudad; wh.appendChild(b);
      wh.appendChild(document.createTextNode(' compró'));
      pd.textContent = c.producto;
      pc.textContent = fm(c.precio);
      tt.textContent = hace(c.fecha) + ' · ' + TIENDA;
      lk.href = c.url || f.url || '/productos/';
    }
    function mostrar() {
      if (off) return;
      if (document.hidden) { t = setTimeout(mostrar, 3e3); return; }
      pintar(LS[ix]); ix = (ix + 1) % LS.length;
      bx.style.setProperty('--t', (VISIBLE / 1e3) + 's');
      bx.classList.remove('on'); void bx.offsetWidth; bx.classList.add('on');
      t = setTimeout(function () {
        bx.classList.remove('on');
        t = setTimeout(mostrar, ESPERA_MIN + Math.random() * (ESPERA_MAX - ESPERA_MIN));
      }, VISIBLE);
    }
    bx.addEventListener('mouseenter', function () { clearTimeout(t); });
    bx.addEventListener('mouseleave', function () {
      clearTimeout(t);
      t = setTimeout(function () { bx.classList.remove('on'); t = setTimeout(mostrar, ESPERA_MIN); }, 2500);
    });
    q('.mbp-x').addEventListener('click', function () {
      off = true; clearTimeout(t); bx.classList.remove('on');
      try { sessionStorage.setItem('mbpOff', '1'); } catch (e) {}
    });
    document.body.appendChild(bx);
    t = setTimeout(mostrar, PRIMERA);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
