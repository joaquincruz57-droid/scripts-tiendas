/* =====================================================================
   GARVÉ HOME · Tienda Nube · SCRIPT ÚNICO
   Pegalo/subilo completo. Todo lo editable está en el bloque GV de acá abajo.
   Secciones: barra de anuncios · banner lámpara · productos destacados (tarjetas)
   · redes · testimonios · preguntas frecuentes · newsletter · página de producto
   · carrito · burbuja de compras · sello de diseño.
   ===================================================================== */

/* ====== CONFIGURACIÓN · UN SOLO LUGAR ====== */
window.GV = {
  /* IMPORTANTE: tienen que coincidir con lo configurado en Tienda Nube
     (Configuración > Medios de pago) */
  DESC: 10,            /* % de descuento por transferencia */
  CUOTAS: 3,           /* cuotas sin interés */

  /* Logo (opcional). Si lo dejás vacío se usa el texto "garvé HOME".
     Ej: LOGO: 'https://tu-link/logo.png' */
  LOGO: '',

  /* WhatsApp con código de país, sin + ni espacios. Ej: '5493885551234'.
     Si lo dejás vacío, el script lo toma solo del botón verde de WhatsApp de tu tienda. */
  WHATSAPP: '',

  IG: { user: '@garve.home.ok', url: 'https://www.instagram.com/garve.home.ok/', seguidores: 1000 },
  TT: { user: '@garve.home.ok', url: 'https://www.tiktok.com/@garve.home.ok',    seguidores: 1000 },

  /* Frases del banner (las 3 líneas que ilumina la lámpara) */
  PALABRAS: ['Tu hogar', 'Más cómodo', 'Más simple'],

  /* ---------- TESTIMONIOS ----------
     Cargá acá las opiniones REALES de tus clientes (hasta 10 o más).
     Formato: ['Nombre', 'Ciudad', 'Producto comprado', 'Comentario', estrellas (1 a 5)],
     Si no cargás ninguna, la sección de testimonios y las reseñas de producto/carrito
     no se muestran (así nunca aparece nada inventado en tu tienda).
     Ejemplo del formato (borralo y poné los tuyos):
       ['Nombre A.', 'Ciudad', 'Cepillo Eléctrico 9 en 1', 'Lo que te escribió tu cliente.', 5],
  */
  /* Mientras no cargues reseñas reales, el inicio muestra 10 tarjetas de EJEMPLO (marcadas como tales)
     para que se vea el diseño. Poné false si preferís que la sección no se muestre hasta tener reales. */
  MOSTRAR_EJEMPLOS: true,

  RESENAS: [
    /* Plantilla lista para completar: borrá el "//" de cada línea y reemplazá con la opinión REAL de cada cliente.
    // ['Nombre 1', 'Ciudad', 'Cepillo Eléctrico 9 en 1', 'Opinión real del cliente 1.', 5],
    // ['Nombre 2', 'Ciudad', 'Masajeador Cervical', 'Opinión real del cliente 2.', 5],
    // ['Nombre 3', 'Ciudad', 'Producto', 'Opinión real del cliente 3.', 5],
    // ['Nombre 4', 'Ciudad', 'Producto', 'Opinión real del cliente 4.', 5],
    // ['Nombre 5', 'Ciudad', 'Producto', 'Opinión real del cliente 5.', 5],
    // ['Nombre 6', 'Ciudad', 'Producto', 'Opinión real del cliente 6.', 5],
    // ['Nombre 7', 'Ciudad', 'Producto', 'Opinión real del cliente 7.', 5],
    // ['Nombre 8', 'Ciudad', 'Producto', 'Opinión real del cliente 8.', 5],
    // ['Nombre 9', 'Ciudad', 'Producto', 'Opinión real del cliente 9.', 5],
    // ['Nombre 10', 'Ciudad', 'Producto', 'Opinión real del cliente 10.', 5]
    */
  ],

  /* ---------- BURBUJA DE COMPRAS RECIENTES ----------
     Cargá ventas REALES. Si queda vacío, la burbuja no se muestra.
     Formato: { nombre:'Ana', ciudad:'Salta', producto:'Cepillo Electrico 9 en 1', precio:65900, fecha:'2026-12-14T15:30:00-03:00' }
     (el nombre del producto tiene que ser igual al de la tienda para que tome la foto y el link solo).
     Las compras de más de 30 días no se muestran. */
  COMPRAS: [
  ]
};


/* ====== BASE COMPARTIDA (fuentes, colores, WhatsApp, animaciones, ubicación) ====== */
(function () {
  if (window.__gvBase) return;
  window.__gvBase = true;
  var G = window.GV, D = document;

  var path = location.pathname.replace(/\/+$/, '');
  window.__gvHome = (path === '' || /^\/[a-z]{2}(-[a-z]{2})?$/i.test(path));
  window.__gvProd = /\/productos\/[^\/]+/i.test(path);

  var css = `
:root{--gv:#4f5e44;--gvd:#2e3828;--gvdd:#1f271b;--gvm:#6b7c5a;--gvs:#c8d2b5;--gvp:#eef1e6;--gvc:#f7f5ef;--gvl:#dde3d0;--gvw:#f4e3a6;--gvi:#1d241a}
.gv-rv{opacity:0;transform:translateY(40px);transition:opacity .9s ease var(--d,0s),transform .9s cubic-bezier(.2,.9,.2,1) var(--d,0s)}
.gv-rv.l{transform:translateX(-60px)}.gv-rv.r{transform:translateX(60px)}
@media(max-width:767px){.gv-rv.l,.gv-rv.r{transform:translateY(40px)}}
.gv-rv.vis{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.gv-rv{opacity:1!important;transform:none!important;transition:none!important}}`;

  var f = D.createElement('link');
  f.rel = 'stylesheet';
  f.href = 'https://fonts.googleapis.com/css2?family=Comfortaa:wght@700&family=Fraunces:opsz,wght@9..144,600;9..144,700;9..144,800&family=Poppins:wght@400;500;600;700;800&display=swap';
  D.head.appendChild(f);
  var st = D.createElement('style');
  st.id = 'gvBaseStyles';
  st.textContent = css;
  D.head.appendChild(st);

  window.__gvFm = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
  window.__gvEsc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  window.__gvRS = function (conEjemplos) {
    var l = (G.RESENAS || []).filter(function (r) { return r && r[0] && r[3]; });
    /* Tarjetas de EJEMPLO: se muestran solo en la sección de testimonios del inicio, mientras
       GV.RESENAS esté vacío y GV.MOSTRAR_EJEMPLOS no sea false. Van marcadas como "Ejemplo",
       sin sello de compra verificada. En cuanto cargues reseñas reales, desaparecen solas. */
    if (conEjemplos && !l.length && G.MOSTRAR_EJEMPLOS !== false) {
      var cepillo = 'Cepillo Eléctrico 9 en 1', masaje = 'Masajeador Cervical';
      [
        [cepillo, 'Me facilitó mucho la limpieza del baño.'],
        [masaje, 'Lo uso a la noche y me resulta muy cómodo.'],
        [cepillo, 'Llegó bien embalado y es fácil de usar.'],
        [masaje, 'Me gustó el diseño, ocupa poco lugar.'],
        [cepillo, 'Los distintos cabezales son muy prácticos.'],
        [masaje, 'Se lo regalé a mi mamá y le encantó.'],
        [cepillo, 'Cómodo para limpiar rincones difíciles.'],
        [masaje, 'La atención por WhatsApp fue rápida.'],
        [cepillo, 'Buena relación entre precio y calidad.'],
        [masaje, 'El envío llegó en buen estado.'],
        [cepillo, 'Lo uso en la cocina todas las semanas.'],
        [masaje, 'Fácil de guardar y de llevar.'],
        [cepillo, 'Me ahorra tiempo cuando limpio.'],
        [masaje, 'Las instrucciones son claras.'],
        [cepillo, 'La compra fue muy simple.'],
        [masaje, 'Volvería a comprar en la tienda.']
      ].forEach(function (e, k) {
        l.push(['Cliente ' + (k + 1) + ' (ejemplo)', 'Argentina', e[0], 'Ejemplo: ' + e[1], 5, 'demo']);
      });
    }
    return l;
  };
  window.__gvAvg = function () {
    var l = window.__gvRS();
    if (!l.length) return '';
    var s = 0;
    l.forEach(function (r) { s += Math.max(1, Math.min(5, r[4] || 5)); });
    return (s / l.length).toFixed(1).replace('.', ',');
  };

  /* ---------- WhatsApp ---------- */
  function numero() {
    if (G.WHATSAPP) return String(G.WHATSAPP).replace(/\D/g, '');
    var as = D.querySelectorAll('a[href*="wa.me/"],a[href*="api.whatsapp.com/send"],a[href*="web.whatsapp.com/send"],a[href*="whatsapp://send"]');
    for (var i = 0; i < as.length; i++) {
      if (as[i].hasAttribute('data-gvwa')) continue;
      var h = as[i].getAttribute('href') || '';
      var m = h.match(/wa\.me\/\+?(\d+)/) || h.match(/phone=(?:%2B|\+)?(\d+)/i);
      if (m) return m[1];
    }
    return '';
  }
  window.__gvWA = function (msg) {
    var n = numero();
    return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(msg) : '/contacto/';
  };
  function refrescar() {
    [].forEach.call(D.querySelectorAll('[data-gvwa]'), function (a) {
      a.setAttribute('href', window.__gvWA(a.getAttribute('data-gvwa')));
    });
  }
  D.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-gvwa]');
    if (a) a.setAttribute('href', window.__gvWA(a.getAttribute('data-gvwa')));
  }, true);
  var n0 = 0, t0 = setInterval(function () { refrescar(); if (++n0 > 40) clearInterval(t0); }, 500);

  /* ---------- Animación de entrada al hacer scroll ---------- */
  window.__gvReveal = function (root, onShow) {
    var red = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    [].forEach.call(root.querySelectorAll('.gv-rv'), function (el) {
      function show() { el.classList.add('vis'); if (onShow) onShow(el); }
      if (red || !('IntersectionObserver' in window)) { show(); return; }
      var io = new IntersectionObserver(function (es) {
        if (es[es.length - 1].isIntersecting) { io.disconnect(); show(); }
      }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
      io.observe(el);
    });
  };

  /* ---------- Ubicar una sección justo debajo de otra (acepta una lista de ids, usa la primera que exista) ---------- */
  window.__gvPlace = function (sec, prevIds) {
    var ids = [].concat(prevIds);
    function u() {
      for (var i = 0; i < ids.length; i++) {
        var p = D.getElementById(ids[i]);
        if (p) { if (p.nextElementSibling !== sec) p.insertAdjacentElement('afterend', sec); return; }
      }
    }
    function go() { u(); var n = 0, t = setInterval(function () { u(); if (++n > 40) clearInterval(t); }, 300); }
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', go); else go();
  };
})();


/* ====== BARRA DE ANUNCIOS · Garvé Home ======
   Va arriba de todo, en el inicio y en las páginas de producto. */
(function () {
  if (window.__gvAnn || document.getElementById('gvAnn')) return;
  if (!window.__gvHome && !window.__gvProd) return;
  window.__gvAnn = true;
  var G = window.GV;

  var I = {
    tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/></svg>',
    truck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 6h12v10h-12z"/><path d="M13.5 9.5h4l3 3V16h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
    card: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/></svg>'
  };
  var MSGS = [
    [I.tag,   '<b>' + G.DESC + '% OFF</b> por transferencia'],
    [I.truck, '<b>Envío gratis</b> a todo el país'],
    [I.card,  '<b>' + G.CUOTAS + ' cuotas</b> sin interés']
  ];

  var css = `
.gva{position:relative;z-index:50;width:100%;overflow:hidden;background:linear-gradient(90deg,#1f271b,#4f5e44 50%,#1f271b);color:#fff;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.gva *{box-sizing:border-box;margin:0;padding:0}
.gva-track{display:inline-flex;align-items:center;white-space:nowrap;padding:10px 0;animation:gvaMove 38s linear infinite;will-change:transform}
.gva:hover .gva-track{animation-play-state:paused}
.gva-half{display:inline-flex;align-items:center;flex:none}
.gva-it{display:inline-flex;align-items:center;gap:9px;padding:0 24px;font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;line-height:1}
.gva-it svg{flex:none;width:16px;height:16px;fill:none;stroke:#c8d2b5;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.gva-it b{color:#f4e3a6;font-weight:800}
.gva-sep{color:#8aa06a;font-size:10px;line-height:1}
@keyframes gvaMove{to{transform:translateX(-50%)}}
@media(max-width:700px){.gva-track{padding:9px 0}.gva-it{font-size:11px;padding:0 18px}}
@media(prefers-reduced-motion:reduce){
  .gva-track{animation:none;width:100%;justify-content:center;flex-wrap:wrap;padding:8px 10px}
  .gva-half+.gva-half{display:none}
}`;

  var set = '';
  for (var r = 0; r < 3; r++) MSGS.forEach(function (m) { set += '<span class="gva-it">' + m[0] + '<span>' + m[1] + '</span></span><span class="gva-sep">✦</span>'; });
  var half = '<div class="gva-half">' + set + '</div>';

  function montar() {
    if (document.getElementById('gvAnn')) return;
    var st = document.createElement('style');
    st.id = 'gvaStyles';
    st.textContent = css;
    document.head.appendChild(st);
    var bar = document.createElement('div');
    bar.className = 'gva';
    bar.id = 'gvAnn';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Promociones');
    bar.innerHTML = '<div class="gva-track">' + half + half.replace('class="gva-half"', 'class="gva-half" aria-hidden="true"') + '</div>';
    document.body.insertBefore(bar, document.body.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();


/* ====== BANNER LÁMPARA · Garvé Home ======
   Solo en el inicio. Una lámpara que se balancea e ilumina las frases,
   con la identidad de Garvé y los 3 beneficios a la vista. */
(function () {
  if (window.__gvBanner || document.getElementById('gvBanner')) return;
  if (!window.__gvHome) return;
  window.__gvBanner = true;
  var G = window.GV, W = window, D = document;
  var rm = W.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var ico = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; };

  var css = `
.gvb{position:relative;overflow:hidden;isolation:isolate;width:100%;min-height:min(100svh,900px);color:var(--gvi);
  background:var(--gvc) radial-gradient(55% 45% at 50% 20%,rgba(244,227,166,.5),transparent 70%);
  font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.gvb *{box-sizing:border-box;margin:0;padding:0}
.gvb::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background-image:radial-gradient(rgba(79,94,68,.13) 1.2px,transparent 1.3px);background-size:26px 26px;-webkit-mask-image:linear-gradient(180deg,transparent,#000 45%);mask-image:linear-gradient(180deg,transparent,#000 45%)}
.gvb .lamp{position:absolute;left:50%;top:0;width:0;z-index:1;transform-origin:0 0;animation:gvbSw 6s ease-in-out infinite}
.gvb .cord{position:absolute;left:-1px;top:0;width:2px;background:#1d241a}
.gvb .shade{position:absolute;left:-65px;width:130px;height:66px;border-radius:70px 70px 8px 8px;background:linear-gradient(110deg,#8aa06a,#4f5e44 55%,#2e3828)}
.gvb .shade::after{content:"";position:absolute;left:10px;right:10px;bottom:-8px;height:16px;border-radius:50%;background:#fffbe6;box-shadow:0 4px 30px 12px rgba(244,227,166,.85)}
.gvb .beam{position:absolute;left:-310px;width:620px;clip-path:polygon(41% 0,59% 0,100% 100%,0 100%);background:linear-gradient(rgba(244,227,166,.62),rgba(244,227,166,.05))}
@keyframes gvbSw{0%,100%{transform:rotate(1.6deg)}50%{transform:rotate(-1.6deg)}}
.gvb .body{position:relative;z-index:2;min-height:inherit;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;padding:230px 5% 5svh}
.gvb .logo{display:flex;flex-direction:column;align-items:center;gap:.7rem;text-decoration:none!important}
.gvb .logo b{font-family:Comfortaa,Poppins,sans-serif;font-weight:700;font-size:clamp(3.6rem,11vw,8rem);line-height:.9;letter-spacing:-.04em;color:var(--gv);text-shadow:3px 3px 0 var(--gvs)}
.gvb .logo small{font-size:clamp(.7rem,1.4vw,1rem);font-weight:600;letter-spacing:.9em;margin-right:-.9em;color:var(--gvd)}
.gvb .logo img{display:block;width:clamp(200px,30vw,380px);max-width:80vw;height:auto}
.gvb .tg{margin-top:1.1rem;max-width:34rem;font-size:clamp(.85rem,1.4vw,1.05rem);line-height:1.5;color:#5a6552}
.gvb .words{margin:2svh 0 2.4svh;display:flex;flex-direction:column;gap:.3svh}
.gvb .words a{font-weight:800;font-size:clamp(1.7rem,min(6.4vw,6svh),4.2rem);line-height:1.05;text-transform:uppercase;text-decoration:none;color:rgba(29,36,26,.12)!important;transition:color .5s,text-shadow .5s,transform .6s}
.gvb .words a.on{color:#1d241a!important;text-shadow:0 0 18px rgba(244,227,166,.95);transform:scale(1.03)}
.gvb .chips{display:flex;flex-wrap:wrap;justify-content:center;gap:.6rem;margin:0 0 2.2svh}
.gvb .chip{display:inline-flex;align-items:center;gap:.55rem;padding:.62rem 1.05rem;border-radius:999px;background:#fff;border:1.5px solid var(--gvs);box-shadow:0 8px 18px rgba(79,94,68,.14);font-size:.74rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--gvd);opacity:0;transform:translateY(16px);animation:gvbUp .8s cubic-bezier(.2,.9,.2,1) forwards;animation-delay:var(--d,1.2s)}
.gvb .chip svg{width:1.15rem;height:1.15rem;fill:none;stroke:var(--gv);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.gvb .chip b{color:var(--gv);font-weight:800}
.gvb .btns{display:flex;flex-wrap:wrap;justify-content:center;gap:.7rem;width:100%}
.gvb .gb{display:inline-flex;align-items:center;justify-content:center;gap:.7rem;min-width:min(17rem,80vw);padding:1.1rem 2.4rem;border-radius:999px;text-decoration:none!important;font-size:.82rem;font-weight:700;letter-spacing:.22em;text-transform:uppercase;line-height:1;opacity:0;transform:translateY(20px);animation:gvbUp .9s cubic-bezier(.2,.9,.2,1) forwards;animation-delay:var(--d,1.5s);transition:transform .25s,background .25s,color .25s,border-color .25s}
.gvb .gb1{background:var(--gv);color:#fff!important;border:1.5px solid var(--gv)}
.gvb .gb1:hover{background:var(--gvd);transform:translateY(-3px)}
.gvb .gb2{background:#fff;color:var(--gvi)!important;border:1.5px solid var(--gvi)}
.gvb .gb2:hover{background:var(--gvi);color:#fff!important;transform:translateY(-3px)}
.gvb .gb svg{width:1.1rem;height:1.1rem;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
@keyframes gvbUp{to{opacity:1;transform:none}}
.gvb .ropa{position:absolute;z-index:1;width:clamp(58px,11vw,170px);aspect-ratio:1;padding:clamp(8px,1.5vw,22px);border-radius:50%;background:#eef1e6;box-shadow:0 18px 36px rgba(46,56,40,.16);animation:gvbFl 6s ease-in-out infinite;pointer-events:none}
.gvb .ropa svg{width:100%;height:100%;fill:#c8d2b5;stroke:#1d241a;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.gvb .r1{left:7%;top:24%}.gvb .r2{right:8%;top:30%;animation-delay:-2s}.gvb .r3{left:13%;top:58%;animation-delay:-4s}.gvb .r4{right:12%;top:63%;animation-delay:-1s}
@keyframes gvbFl{0%,100%{transform:translateY(0) rotate(-7deg)}50%{transform:translateY(-18px) rotate(7deg)}}
@media(max-width:767px){
  .gvb .shade{left:-50px;width:100px;height:52px}
  .gvb .beam{left:-200px;width:400px}
  .gvb .body{padding-top:200px}
  .gvb .r1{left:3%;top:20%}.gvb .r2{right:3%;top:24%}.gvb .r3{left:2%;top:36%}.gvb .r4{right:2%;top:40%}
  .gvb .chip{font-size:.66rem;padding:.55rem .85rem}
  .gvb .gb{width:100%;max-width:20rem;min-width:0;padding:1.05rem 1.4rem;font-size:.76rem}
}
@media(prefers-reduced-motion:reduce){.gvb .lamp,.gvb .ropa{animation:none}.gvb .chip,.gvb .gb{animation-duration:.01s!important}}`;

  var ROPA = [
    'M8 30L32 10l24 20M14 26v26h36V26M26 52V38h12v14',
    'M14 20h28v22a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10zM42 26h6a6 6 0 0 1 0 12h-6M22 8c0 4 4 4 0 8M30 8c0 4 4 4 0 8',
    'M32 36V18M32 28c-10 0-14-8-14-14 10 0 14 6 14 14zM32 24c8 0 12-6 12-12-8 0-12 4-12 12zM20 38h24l-3 18H23z',
    'M12 30a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v8H12zM8 34a4 4 0 0 1 8 0v10H8zM48 34a4 4 0 0 1 8 0v10h-8zM16 44h32v6H16zM18 50v4M46 50v4'
  ].map(function (d, i) { return '<div class="ropa r' + (i + 1) + '" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="' + d + '"/></svg></div>'; }).join('');

  var logoHTML = G.LOGO
    ? '<a class="logo" href="/" aria-label="Garvé Home"><img src="' + G.LOGO + '" alt="Garvé Home"></a>'
    : '<a class="logo" href="/" aria-label="Garvé Home"><b>garvé</b><small>HOME</small></a>';

  var CH = [
    [ico('<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/>'), '<b>' + G.DESC + '% OFF</b> por transferencia'],
    [ico('<path d="M1.5 6h12v10h-12z"/><path d="M13.5 9.5h4l3 3V16h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'), '<b>Envío gratis</b> a todo el país'],
    [ico('<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>'), '<b>' + G.CUOTAS + ' cuotas</b> sin interés']
  ];
  var IGI = ico('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/>');

  var sec = D.createElement('section');
  sec.className = 'gvb';
  sec.id = 'gvBanner';
  sec.setAttribute('aria-label', 'Banner Garvé Home');
  sec.innerHTML = ROPA +
    '<div class="lamp" aria-hidden="true"><i class="cord"></i><i class="beam"></i><i class="shade"></i></div>' +
    '<div class="body">' + logoHTML +
      '<p class="tg">Todo para que tu casa sea más cómoda, práctica y linda.</p>' +
      '<div class="words">' + (G.PALABRAS || []).slice(0, 3).map(function (p) { return '<a href="/productos/">' + window.__gvEsc(p) + '</a>'; }).join('') + '</div>' +
      '<div class="chips">' + CH.map(function (c, i) { return '<span class="chip" style="--d:' + (1.3 + i * .15).toFixed(2) + 's">' + c[0] + '<span>' + c[1] + '</span></span>'; }).join('') + '</div>' +
      '<div class="btns"><a class="gb gb1" href="/productos/" style="--d:1.8s">Ver productos</a>' +
      '<a class="gb gb2" href="' + G.IG.url + '" target="_blank" rel="noopener" style="--d:1.95s">' + IGI + 'Seguinos en Instagram</a></div>' +
    '</div>';

  var st = D.createElement('style');
  st.id = 'gvbStyles';
  st.textContent = css;
  D.head.appendChild(st);

  var q = function (x) { return sec.querySelector(x); };
  var cord = q('.cord'), sh = q('.shade'), bm = q('.beam'), ws = sec.querySelectorAll('.words a'), P = rm ? 1 : 0, tick = 0;

  function light() {
    tick = 0;
    var n = ws.length;
    if (!n) return;
    var h = sec.offsetHeight, top = sec.getBoundingClientRect().top,
        y = Math.min(h * .2, 170) + P * 40,
        mid = [].map.call(ws, function (a) { var r = a.getBoundingClientRect(); return r.top - top + r.height / 2; }),
        from = mid[0] + 10, end = from + P * (mid[n - 1] + 60 - from);
    cord.style.height = y + 'px';
    sh.style.top = y + 'px';
    bm.style.top = (y + 62) + 'px';
    bm.style.height = Math.max(0, end - y - 62) + 'px';
    [].forEach.call(ws, function (a, i) { a.classList.toggle('on', end >= mid[i]); });
  }
  function ask() { if (!tick) tick = requestAnimationFrame(light); }
  function intro() {
    if (rm) { P = 1; light(); return; }
    var t0 = null, dur = 2600;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / dur, 1);
      P = 1 - Math.pow(1 - k, 3);
      light();
      if (k < 1) requestAnimationFrame(step);
    }
    setTimeout(function () { requestAnimationFrame(step); }, 500);
  }
  W.addEventListener('resize', ask);
  W.addEventListener('load', ask);

  /* ---------- Ubicar justo debajo del encabezado (o antes del slider si el tema trae uno) ---------- */
  function ubicar() {
    var L = ['.js-home-main-slider', '.js-home-slider', '.js-main-slider', '.section-slider-home', '.section-banner-home', '.js-home-banners', '.home-slider', '.main-slider', '.section-home-slider', '[data-store="home-slider"]', '[data-store="home-banner"]', '.swiper-container', '.swiper'], t = null, k, n, c;
    for (k = 0; k < L.length; k++) { t = D.querySelector(L[k]); if (t && !sec.contains(t)) break; t = null; }
    if (t) {
      n = t;
      while (n.parentElement && !/^(MAIN|BODY)$/.test(n.parentElement.tagName) && !n.parentElement.matches('#content, .js-home-sections-container, .js-content')) n = n.parentElement;
      if (n.previousElementSibling !== sec) n.insertAdjacentElement('beforebegin', sec);
    } else {
      c = D.querySelector('.js-home-sections-container, #content, .js-content, main');
      if (c && c.firstElementChild !== sec) c.insertBefore(sec, c.firstChild);
    }
  }
  function arrancar() {
    ubicar();
    var k = 0, t = setInterval(function () { ubicar(); ask(); if (++k > 25) clearInterval(t); }, 300);
    ask();
    intro();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', arrancar); else arrancar();
})();


/* ====== PRODUCTOS DESTACADOS · retoque de título ======
   Los productos destacados los pone el tema de Tienda Nube; acá solo se les da aire y tipografía de Garvé. */
(function () {
  if (window.__gvFeat || !window.__gvHome) return;
  window.__gvFeat = true;
  var css = `
.js-section-products-featured,.js-section-products-new,.js-section-products-sale{padding-top:34px;padding-bottom:20px}
.js-section-products-featured .section-title,.js-section-products-featured h2,.js-section-products-new .section-title,.js-section-products-new h2,.js-section-products-sale .section-title,.js-section-products-sale h2{
  font-family:"Fraunces",Georgia,serif!important;font-weight:700!important;letter-spacing:-.01em;color:#1d241a;margin-bottom:26px!important}`;
  function go() {
    var st = document.createElement('style');
    st.id = 'gvfStyles';
    st.textContent = css;
    document.head.appendChild(st);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();


/* ====== REDES SOCIALES · Instagram + TikTok ======
   Se ubica justo debajo de los productos destacados. Solo en el inicio.
   Los datos se editan arriba en GV.IG y GV.TT. */
(function () {
  if (window.__gvSocial || document.getElementById('gvSocial')) return;
  if (!window.__gvHome) return;
  window.__gvSocial = true;
  var G = window.GV, IG = G.IG, TT = G.TT;
  var CINTA = [IG.user, 'Seguinos', 'Ideas para tu hogar', 'Envío gratis a todo el país', 'Garvé Home'];
  var reducido = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  var css = `
.gvs{--p:0;position:relative;overflow:hidden;isolation:isolate;padding:66px 0 0;
  background:linear-gradient(160deg,#5d6e50 0%,#4f5e44 45%,#2e3828 100%);color:#fff;
  font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
.gvs *{box-sizing:border-box;margin:0;padding:0}
.gvs-bg{position:absolute;inset:0;z-index:-1;pointer-events:none}
.gvs-bg i{position:absolute;border-radius:50%;will-change:transform}
.gvs-b1{width:460px;height:460px;left:-150px;top:-120px;background:radial-gradient(circle,rgba(200,210,181,.32),transparent 70%);transform:translate3d(0,calc(var(--p)*-60px),0)}
.gvs-b2{width:560px;height:560px;right:-190px;bottom:-190px;background:radial-gradient(circle,rgba(244,227,166,.22),transparent 70%);transform:translate3d(0,calc(var(--p)*70px),0)}
.gvs-wrap{position:relative;max-width:1200px;margin:0 auto;padding:0 4.4% 58px}
.gvs-head{text-align:center;max-width:640px;margin:0 auto 40px}
.gvs-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.68rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#c8d2b5;margin-bottom:.8rem}
.gvs-tag i{display:inline-block;width:2.2rem;height:2px;background:#c8d2b5}
.gvs-title{position:relative;display:inline-block;padding-bottom:16px;font-family:"Fraunces",Georgia,serif;font-weight:700;font-size:clamp(2rem,4.8vw,3.3rem);line-height:1.05;letter-spacing:-.01em;color:#fff}
.gvs-title em{font-style:italic;color:#f4e3a6}
.gvs-title::after{content:"";position:absolute;left:50%;bottom:0;width:0;height:4px;border-radius:4px;background:linear-gradient(90deg,#c8d2b5,#f4e3a6);transform:translateX(-50%);transition:width 1s cubic-bezier(.2,.9,.2,1) .5s}
.gvs-head.vis .gvs-title::after{width:70px}
.gvs-sub{margin-top:12px;font-size:.98rem;line-height:1.55;color:rgba(255,255,255,.78)}
.gvs-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.gvs-grid>article{display:flex}
.gvs-box{position:relative;width:100%;overflow:hidden;isolation:isolate;border-radius:26px;padding:34px 34px 30px;min-height:390px;display:flex;flex-direction:column;gap:14px;text-decoration:none!important;transition:transform .4s cubic-bezier(.2,.9,.2,1),box-shadow .4s}
.gvs-box:hover{transform:translateY(-7px)}
.gvs-ig{background:linear-gradient(145deg,#f7f5ef,#c8d2b5);color:#1d241a!important;box-shadow:0 20px 44px rgba(14,20,12,.38)}
.gvs-ig:hover{box-shadow:0 28px 56px rgba(14,20,12,.5)}
.gvs-tt{background:linear-gradient(150deg,#27301f,#12170f);color:#fff!important;border:1px solid rgba(200,210,181,.22);box-shadow:0 20px 44px rgba(14,20,12,.45)}
.gvs-tt:hover{box-shadow:0 28px 56px rgba(14,20,12,.6),0 0 40px rgba(244,227,166,.16)}
.gvs-tt::before{content:"";position:absolute;z-index:-1;width:340px;height:340px;right:-110px;top:-120px;border-radius:50%;background:radial-gradient(circle,rgba(244,227,166,.25),transparent 70%)}
.gvs-ghost{position:absolute;z-index:-1;right:-26px;bottom:-26px;width:190px;height:190px;stroke-width:1.4;animation:gvsFl 7s ease-in-out infinite}
.gvs-ig .gvs-ghost{color:#fff;opacity:.5}
.gvs-tt .gvs-ghost{color:#c8d2b5;opacity:.12}
@keyframes gvsFl{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-14px) rotate(4deg)}}
.gvs-sk{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.gvs-sk.f{fill:currentColor;stroke:none}
.gvs-top{display:flex;align-items:center;gap:14px}
.gvs-ic{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;transition:transform .5s cubic-bezier(.2,.9,.2,1)}
.gvs-ic svg{width:26px;height:26px}
.gvs-box:hover .gvs-ic{transform:rotate(-12deg) scale(1.08)}
.gvs-ig .gvs-ic{background:#4f5e44;color:#fff}
.gvs-tt .gvs-ic{background:#c8d2b5;color:#2e3828}
.gvs-who{display:flex;flex-direction:column;line-height:1.25;min-width:0}
.gvs-who strong{font-size:1rem;font-weight:700;word-break:break-all}
.gvs-who em{font-style:normal;font-size:.72rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;opacity:.65}
.gvs-num{margin-top:10px;font-family:"Fraunces",Georgia,serif;font-weight:800;font-size:clamp(3.4rem,7vw,5.8rem);line-height:.95;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.gvs-tt .gvs-num{color:#f4e3a6}
.gvs-lab{margin-top:-2px;font-size:.78rem;font-weight:700;letter-spacing:.24em;text-transform:uppercase}
.gvs-barw{height:6px;border-radius:6px;overflow:hidden;max-width:25rem}
.gvs-ig .gvs-barw{background:rgba(46,56,40,.18)}
.gvs-tt .gvs-barw{background:rgba(255,255,255,.12)}
.gvs-fill{display:block;height:100%;width:0;border-radius:6px}
.gvs-ig .gvs-fill{background:linear-gradient(90deg,#8aa06a,#2e3828)}
.gvs-tt .gvs-fill{background:linear-gradient(90deg,#c8d2b5,#f4e3a6)}
.gvs-txt{max-width:25rem;font-size:.95rem;line-height:1.55;opacity:.82}
.gvs-btn{position:relative;overflow:hidden;align-self:flex-start;margin-top:auto;display:inline-flex;align-items:center;gap:12px;padding:11px 11px 11px 24px;border-radius:999px;font-size:.72rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;line-height:1;transition:gap .25s,background .25s}
.gvs-btn::before{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);transition:left .7s}
.gvs-box:hover .gvs-btn::before{left:130%}
.gvs-btn svg{flex:none;width:28px;height:28px;padding:7px;border-radius:50%;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s}
.gvs-ig .gvs-btn{background:#2e3828;color:#fff}
.gvs-ig .gvs-btn svg{background:#c8d2b5;stroke:#2e3828}
.gvs-tt .gvs-btn{background:#c8d2b5;color:#2e3828}
.gvs-tt .gvs-btn svg{background:#2e3828;stroke:#fff}
.gvs-box:hover .gvs-btn{gap:16px}
.gvs-box:hover .gvs-btn svg{transform:translateX(3px)}
.gvs-ig:hover .gvs-btn{background:#1d241a}
.gvs-tt:hover .gvs-btn{background:#fff}
.gvs-marq{position:relative;overflow:hidden;white-space:nowrap;padding:15px 0;background:#c8d2b5;color:#1d241a}
.gvs-track{display:inline-flex;align-items:center;gap:26px;animation:gvsMq 40s linear infinite}
.gvs-marq:hover .gvs-track{animation-play-state:paused}
.gvs-track span{font-weight:700;font-size:1.05rem;letter-spacing:.14em;text-transform:uppercase}
.gvs-track i{font-style:normal;font-size:.9rem;color:#4f5e44}
@keyframes gvsMq{to{transform:translateX(-50%)}}
@media(max-width:767px){
  .gvs{padding-top:44px}.gvs-wrap{padding-bottom:36px}.gvs-head{margin-bottom:28px}
  .gvs-tag{font-size:.6rem;letter-spacing:.24em}.gvs-tag i{width:1.5rem}.gvs-sub{font-size:.86rem}
  .gv-rv.l,.gv-rv.r{transform:translateY(42px)}
  .gvs-grid{grid-template-columns:1fr;gap:16px}
  .gvs-box{padding:24px 22px 22px;min-height:0;border-radius:22px;gap:11px}
  .gvs-ic{width:44px;height:44px}.gvs-ic svg{width:22px;height:22px}.gvs-who strong{font-size:.86rem}
  .gvs-num{font-size:3.8rem}.gvs-ghost{width:130px;height:130px}.gvs-txt{font-size:.86rem}
  .gvs-btn{font-size:.66rem;padding-left:20px}
  .gvs-track span{font-size:.82rem}.gvs-track{gap:18px}.gvs-marq{padding:12px 0}
}
@media(prefers-reduced-motion:reduce){.gvs-ghost,.gvs-track{animation:none}.gvs-title::after{width:70px;transition:none}.gvs-b1,.gvs-b2{transform:none!important}}`;

  var FLECHA = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var cinta = '';
  for (var i = 0; i < 4; i++) CINTA.forEach(function (t) { cinta += '<span>' + window.__gvEsc(t) + '</span><i>✦</i>'; });

  var html =
'<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
  '<symbol id="gvsIg" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></symbol>' +
  '<symbol id="gvsTt" viewBox="0 0 24 24"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 2.6-2.6c.27 0 .53.04.77.12V9.66a5.7 5.7 0 0 0-.77-.05A5.7 5.7 0 0 0 4.2 15.3a5.7 5.7 0 0 0 5.66 5.7 5.7 5.7 0 0 0 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.25-1.48z"/></symbol>' +
'</svg>' +
'<div class="gvs-bg"><i class="gvs-b1"></i><i class="gvs-b2"></i></div>' +
'<div class="gvs-wrap">' +
  '<div class="gvs-head gv-rv"><span class="gvs-tag"><i></i>Comunidad Garvé<i></i></span><br>' +
    '<h2 class="gvs-title">Seguinos en <em>redes</em></h2>' +
    '<p class="gvs-sub">Ideas para tu hogar, novedades y promos antes que nadie. Sumate a la comunidad.</p></div>' +
  '<div class="gvs-grid">' +
    '<article class="gv-rv l" style="--d:.1s"><a class="gvs-box gvs-ig" href="' + IG.url + '" target="_blank" rel="noopener">' +
      '<svg class="gvs-sk gvs-ghost" viewBox="0 0 24 24"><use href="#gvsIg"/></svg>' +
      '<div class="gvs-top"><span class="gvs-ic"><svg class="gvs-sk" viewBox="0 0 24 24"><use href="#gvsIg"/></svg></span>' +
        '<span class="gvs-who"><strong>' + window.__gvEsc(IG.user) + '</strong><em>Instagram</em></span></div>' +
      '<div class="gvs-num" data-meta="' + IG.seguidores + '">+0</div>' +
      '<div class="gvs-lab">seguidores en Instagram</div>' +
      '<div class="gvs-barw"><span class="gvs-fill"></span></div>' +
      '<p class="gvs-txt">Mirá nuestros productos en uso, novedades y promos en Instagram.</p>' +
      '<span class="gvs-btn">Seguinos en Instagram ' + FLECHA + '</span></a></article>' +
    '<article class="gv-rv r" style="--d:.25s"><a class="gvs-box gvs-tt" href="' + TT.url + '" target="_blank" rel="noopener">' +
      '<svg class="gvs-sk f gvs-ghost" viewBox="0 0 24 24"><use href="#gvsTt"/></svg>' +
      '<div class="gvs-top"><span class="gvs-ic"><svg class="gvs-sk f" viewBox="0 0 24 24"><use href="#gvsTt"/></svg></span>' +
        '<span class="gvs-who"><strong>' + window.__gvEsc(TT.user) + '</strong><em>TikTok</em></span></div>' +
      '<div class="gvs-num" data-meta="' + TT.seguidores + '">+0</div>' +
      '<div class="gvs-lab">seguidores en TikTok</div>' +
      '<div class="gvs-barw"><span class="gvs-fill"></span></div>' +
      '<p class="gvs-txt">Videos y todo lo nuevo de Garvé Home en TikTok.</p>' +
      '<span class="gvs-btn">Seguinos en TikTok ' + FLECHA + '</span></a></article>' +
  '</div>' +
'</div>' +
'<div class="gvs-marq" aria-hidden="true"><div class="gvs-track">' + cinta + cinta + '</div></div>';

  var sec = document.createElement('section');
  sec.className = 'gvs';
  sec.id = 'gvSocial';
  sec.setAttribute('aria-label', 'Seguinos en redes sociales');
  sec.innerHTML = html;

  var st = document.createElement('style');
  st.id = 'gvsStyles';
  st.textContent = css;
  document.head.appendChild(st);

  function fmt(n) { return '+' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function contar(el) {
    if (el.getAttribute('data-run')) return;
    el.setAttribute('data-run', '1');
    var meta = parseFloat(el.getAttribute('data-meta')) || 0;
    var fill = el.closest('.gvs-box').querySelector('.gvs-fill');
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
  window.__gvReveal(sec, function (x) {
    var n = x.querySelector('.gvs-num');
    if (n) setTimeout(function () { contar(n); }, 350);
  });

  if (!reducido) {
    var visible = false, tick = false;
    var up = function () {
      tick = false;
      var r = sec.getBoundingClientRect(), vh = window.innerHeight || 1;
      sec.style.setProperty('--p', Math.max(-1.5, Math.min(1.5, (r.top + r.height / 2 - vh / 2) / vh)).toFixed(3));
    };
    var onScroll = function () { if (visible && !tick) { tick = true; requestAnimationFrame(up); } };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[e.length - 1].isIntersecting; if (visible) up(); }).observe(sec);
    } else { visible = true; }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }

  /* ---------- Ubicar debajo de los productos destacados ---------- */
  function ubicar() {
    var ref = null, l = document.querySelectorAll('.js-section-products-featured');
    if (l.length) ref = l[l.length - 1];
    else {
      l = document.querySelectorAll('.js-section-products-new, .js-section-products-sale');
      ref = l.length ? l[l.length - 1] : document.getElementById('gvBanner');
    }
    if (!ref) return;
    if (ref.nextElementSibling !== sec) ref.insertAdjacentElement('afterend', sec);
  }
  function arrancar() {
    ubicar();
    var n = 0, t = setInterval(function () { ubicar(); if (++n > 40) clearInterval(t); }, 300);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar); else arrancar();
})();


/* ====== TESTIMONIOS · carrusel infinito ======
   Usa las opiniones que cargues en GV.RESENAS (arriba). Sin opiniones cargadas, no se muestra. */
(function () {
  if (window.__gvResenas || document.getElementById('gvResenas')) return;
  if (!window.__gvHome) return;
  var RS = window.__gvRS(true);
  if (!RS.length) return;
  window.__gvResenas = true;
  var E = window.__gvEsc;
  var DEMO = RS[0][5] === 'demo';

  var css = `
.gvr{position:relative;overflow:hidden;background:#fff;padding:66px 0 70px;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
.gvr *{box-sizing:border-box;margin:0;padding:0}
.gvr-wrap{max-width:1200px;margin:0 auto;padding:0 4.4%}
.gvr-head{text-align:center;max-width:640px;margin:0 auto 26px}
.gvr-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.68rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#7b8a6c;margin-bottom:.8rem}
.gvr-tag i{display:inline-block;width:2.2rem;height:2px;background:#c8d2b5}
.gvr-title{position:relative;display:inline-block;padding-bottom:16px;font-family:"Fraunces",Georgia,serif;font-weight:700;font-size:clamp(2rem,4.6vw,3.1rem);line-height:1.05;letter-spacing:-.01em;color:#1d241a}
.gvr-title em{font-style:italic;color:#4f5e44}
.gvr-title::after{content:"";position:absolute;left:50%;bottom:0;width:0;height:4px;border-radius:4px;background:#4f5e44;transform:translateX(-50%);transition:width .9s cubic-bezier(.2,.9,.2,1) .4s}
.gvr-head.vis .gvr-title::after{width:64px}
.gvr-sub{margin-top:12px;font-size:.95rem;line-height:1.5;color:#6b7660}
.gvr-sum{display:flex;justify-content:center;margin:0 auto 32px}
.gvr-score{display:inline-flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:14px;padding:12px 26px;background:#fff;border:1px solid #dde3d0;border-radius:999px;box-shadow:0 10px 24px rgba(46,56,40,.1)}
.gvr-score b{font-weight:700;font-size:1.7rem;line-height:1;letter-spacing:-.02em;color:#1d241a}
.gvr-score .t{font-size:.68rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#6b7660}
.gvr-st{display:inline-flex;gap:3px;color:#4f5e44}
.gvr-st svg{width:1rem;height:1rem;fill:currentColor}
.gvr-rows{display:flex;flex-direction:column;gap:6px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.gvr-row{overflow:hidden;padding:8px 0 16px}
.gvr-track{display:flex;width:max-content;animation:gvrMove 95s linear infinite;will-change:transform}
.gvr-row.rev .gvr-track{animation-direction:reverse}
.gvr-rows:hover .gvr-track{animation-play-state:paused}
.gvr-half{display:flex;gap:18px;padding-right:18px;flex:none}
@keyframes gvrMove{to{transform:translate3d(-50%,0,0)}}
.gvr-card{position:relative;flex:none;width:330px;display:flex;flex-direction:column;gap:12px;padding:22px 22px 18px;background:linear-gradient(180deg,#fff,#f6f8f1);border:1px solid #dde3d0;border-radius:22px;box-shadow:0 12px 28px rgba(46,56,40,.09);overflow:hidden}
.gvr-card::before{content:"“";position:absolute;right:16px;top:-6px;font-family:Georgia,serif;font-size:5.4rem;line-height:1;color:#c8d2b5;opacity:.6;pointer-events:none}
.gvr-top{display:flex;align-items:center;gap:12px}
.gvr-av{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#dfe6d0,#a9b98f);color:#2e3828;font-weight:700;font-size:1rem}
.gvr-who{display:flex;flex-direction:column;line-height:1.25;min-width:0}
.gvr-who strong{font-size:.92rem;font-weight:700;color:#1d241a}
.gvr-who em{font-style:normal;font-size:.66rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#8b967f;white-space:nowrap}
.gvr-tx{flex:1;font-size:.9rem;line-height:1.55;color:#4d5846;white-space:normal}
.gvr-ft{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid #dde3d0}
.gvr-pr{font-size:.62rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#2e3828}
.gvr-ok{display:inline-flex;align-items:center;gap:.35rem;font-size:.58rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#4f5e44;white-space:nowrap}
.gvr-ok svg{width:1.1rem;height:1.1rem;padding:.2rem;border-radius:50%;background:#4f5e44;stroke:#fff;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:767px){
  .gvr{padding:42px 0 46px}.gvr-head{padding:0 5%;margin-bottom:20px}
  .gvr-tag{font-size:.6rem;letter-spacing:.24em}.gvr-tag i{width:1.5rem}.gvr-sub{font-size:.85rem}
  .gvr-sum{margin-bottom:22px;padding:0 5%}.gvr-score{padding:10px 18px;gap:10px}.gvr-score b{font-size:1.4rem}
  .gvr-card{width:262px;padding:18px 18px 15px;border-radius:18px;gap:10px}.gvr-half{gap:12px;padding-right:12px}
  .gvr-tx{font-size:.82rem}.gvr-av{width:38px;height:38px}.gvr-track{animation-duration:80s}
}
@media(prefers-reduced-motion:reduce){.gvr-track{animation:none}.gvr-row{overflow-x:auto}.gvr-title::after{width:64px;transition:none}}`;

  function estrellas(n) {
    var s = '';
    for (var k = 1; k <= 5; k++) s += '<svg viewBox="0 0 24 24" style="opacity:' + (k <= n ? 1 : .25) + '"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>';
    return s;
  }
  var OK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function tarjeta(r) {
    var n = Math.max(1, Math.min(5, r[4] || 5));
    return '<article class="gvr-card"><div class="gvr-top"><span class="gvr-av">' + E(r[0].charAt(0)) + '</span>' +
      '<span class="gvr-who"><strong>' + E(r[0]) + '</strong><em>' + E(r[1] || '') + '</em></span></div>' +
      '<span class="gvr-st">' + estrellas(n) + '</span>' +
      '<p class="gvr-tx">“' + E(r[3]) + '”</p>' +
      '<div class="gvr-ft"><span class="gvr-pr">' + E(r[2] || '') + '</span>' + (r[5] === 'demo' ? '<span class="gvr-ok">EJEMPLO</span>' : '<span class="gvr-ok">' + OK + 'Compra verificada</span>') + '</div></article>';
  }
  function repetir(l) {
    var out = l.slice();
    while (out.length < 6) out = out.concat(l);
    return out;
  }
  function fila(lista, rev) {
    var set = repetir(lista).map(tarjeta).join('');
    return '<div class="gvr-row' + (rev ? ' rev' : '') + '"><div class="gvr-track">' +
      '<div class="gvr-half">' + set + '</div><div class="gvr-half" aria-hidden="true">' + set + '</div></div></div>';
  }
  var filas;
  if (RS.length >= 6) {
    var mitad = Math.ceil(RS.length / 2);
    filas = fila(RS.slice(0, mitad), false) + fila(RS.slice(mitad), true);
  } else { filas = fila(RS, false); }

  var sec = document.createElement('section');
  sec.className = 'gvr';
  sec.id = 'gvResenas';
  sec.setAttribute('aria-label', 'Testimonios de clientes');
  sec.innerHTML =
    '<div class="gvr-wrap">' +
      '<div class="gvr-head gv-rv"><span class="gvr-tag"><i></i>' + (DEMO ? 'Testimonios' : 'Clientes verificados') + '<i></i></span><br>' +
        '<h2 class="gvr-title">' + (DEMO ? 'Ejemplos de <em>opiniones</em>' : 'Lo que dicen <em>nuestros clientes</em>') + '</h2>' +
        '<p class="gvr-sub">' + (DEMO ? 'Tarjetas de ejemplo: acá van las opiniones de tus clientes.' : 'Opiniones reales de compras en Garvé Home.') + '</p></div>' +
      '<div class="gvr-sum gv-rv" style="--d:.1s"><div class="gvr-score"><b>' + (DEMO ? '5,0' : window.__gvAvg()) + '</b><span class="gvr-st">' + estrellas(5) + '</span><span class="t">' + (DEMO ? 'Ejemplo' : 'Compras verificadas') + '</span></div></div>' +
    '</div>' +
    '<div class="gvr-rows gv-rv" style="--d:.15s">' + filas + '</div>';

  var st = document.createElement('style');
  st.id = 'gvrStyles';
  st.textContent = css;
  document.head.appendChild(st);

  window.__gvReveal(sec);
  window.__gvPlace(sec, 'gvSocial');
})();


/* ====== PREGUNTAS FRECUENTES · Garvé Home ====== */
(function () {
  if (window.__gvFaq || document.getElementById('gvFaq')) return;
  if (!window.__gvHome) return;
  window.__gvFaq = true;
  var G = window.GV;

  var MENSAJE = 'Hola! Tengo una consulta sobre Garvé Home.';
  /* [pregunta, respuesta] · editá, agregá o borrá las que quieras */
  var FQ = [
    ['¿Hacen envíos a todo el país?', 'Sí, el envío es gratis a todo el país. Una vez confirmada tu compra te avisamos con el seguimiento de tu pedido.'],
    ['¿Cómo puedo pagar?', 'Podés pagar con tarjeta de crédito, débito o transferencia bancaria.'],
    ['¿Tienen cuotas sin interés?', 'Sí, tenés ' + G.CUOTAS + ' cuotas sin interés en tus compras.'],
    ['¿Hay descuento por transferencia?', 'Sí, pagando por transferencia tenés ' + G.DESC + '% OFF sobre el precio de lista.'],
    ['¿Cuánto tarda en llegar mi pedido?', 'Una vez confirmado el pago despachamos tu pedido y te enviamos el código de seguimiento. El tiempo de entrega depende de tu zona.'],
    ['¿Qué hago si mi producto llega con un problema?', 'Escribinos por WhatsApp y lo resolvemos lo antes posible. Estamos para ayudarte antes y después de tu compra.'],
    ['¿Puedo cambiar o devolver un producto?', 'Escribinos por WhatsApp y coordinamos el cambio con vos según cada caso.'],
    ['¿Es segura la compra?', 'Sí, tus datos están protegidos y los pagos se procesan en una plataforma segura.'],
    ['¿Cómo los contacto?', 'Por WhatsApp o por Instagram, en ' + G.IG.user + '. Respondemos todas tus consultas.']
  ];

  var css = `
.gvf{position:relative;overflow:hidden;background:linear-gradient(180deg,#f7f5ef,#eef1e6);padding:66px 0 72px;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
.gvf *{box-sizing:border-box;margin:0;padding:0}
.gvf-wrap{max-width:820px;margin:0 auto;padding:0 4.4%}
.gvf-head{text-align:center;margin-bottom:34px}
.gvf-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.68rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#7b8a6c;margin-bottom:.8rem}
.gvf-tag i{display:inline-block;width:2.2rem;height:2px;background:#c8d2b5}
.gvf-title{position:relative;display:inline-block;padding-bottom:16px;font-family:"Fraunces",Georgia,serif;font-weight:700;font-size:clamp(2rem,4.6vw,3.1rem);line-height:1.05;letter-spacing:-.01em;color:#1d241a}
.gvf-title em{font-style:italic;color:#4f5e44}
.gvf-title::after{content:"";position:absolute;left:50%;bottom:0;width:0;height:4px;border-radius:4px;background:#4f5e44;transform:translateX(-50%);transition:width .9s cubic-bezier(.2,.9,.2,1) .4s}
.gvf-head.vis .gvf-title::after{width:64px}
.gvf-sub{margin-top:12px;font-size:.95rem;line-height:1.5;color:#6b7660}
.gvf-list{display:flex;flex-direction:column;gap:11px}
.gvf-it{background:#fff;border:1px solid #dde3d0;border-radius:18px;box-shadow:0 6px 16px rgba(46,56,40,.06);transition:border-color .3s,box-shadow .3s}
.gvf-it:hover{border-color:#c8d2b5}
.gvf-it[open]{border-color:#c8d2b5;box-shadow:0 14px 30px rgba(46,56,40,.14)}
.gvf-it summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 22px;font-weight:600;font-size:.92rem;line-height:1.35;letter-spacing:.02em;color:#1d241a}
.gvf-it summary::-webkit-details-marker{display:none}
.gvf-it summary::marker{content:""}
.gvf-pl{flex:none;width:32px;height:32px;border-radius:50%;background:#c8d2b5;display:grid;place-items:center;transition:transform .3s,background .3s}
.gvf-pl svg{width:15px;height:15px;stroke:#2e3828;fill:none;stroke-width:2.4;stroke-linecap:round}
.gvf-it[open] .gvf-pl{transform:rotate(45deg);background:#4f5e44}
.gvf-it[open] .gvf-pl svg{stroke:#fff}
.gvf-a{padding:0 22px 20px;font-size:.92rem;line-height:1.65;color:#5a6552}
.gvf-more{margin-top:34px;text-align:center}
.gvf-more p{font-size:.95rem;color:#6b7660;margin-bottom:16px}
.gvf-cta{display:inline-flex;align-items:center;justify-content:center;gap:12px;padding:15px 30px 15px 16px;border-radius:999px;background:#4f5e44;color:#fff!important;font-size:.74rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;line-height:1;text-decoration:none!important;box-shadow:0 12px 26px rgba(46,56,40,.28);transition:background .25s,color .25s,transform .25s}
.gvf-cta:hover{background:#c8d2b5;color:#2e3828!important;transform:translateY(-2px)}
.gvf-cta .w{flex:none;width:34px;height:34px;border-radius:50%;background:#25d366;display:grid;place-items:center;color:#fff}
.gvf-cta svg{width:19px;height:19px;fill:currentColor}
@media(max-width:767px){
  .gvf{padding:42px 0 48px}.gvf-head{margin-bottom:24px}
  .gvf-tag{font-size:.6rem;letter-spacing:.24em}.gvf-tag i{width:1.5rem}.gvf-sub{font-size:.85rem}
  .gvf-it{border-radius:15px}.gvf-it summary{padding:15px 16px;font-size:.8rem}.gvf-a{padding:0 16px 16px;font-size:.86rem}
  .gvf-cta{width:100%;font-size:.7rem}
}
@media(prefers-reduced-motion:reduce){.gvf-title::after{width:64px;transition:none}}`;

  var PL = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
  var WA = '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

  var sec = document.createElement('section');
  sec.className = 'gvf';
  sec.id = 'gvFaq';
  sec.setAttribute('aria-label', 'Preguntas frecuentes');
  sec.innerHTML =
    '<div class="gvf-wrap">' +
      '<div class="gvf-head gv-rv"><span class="gvf-tag"><i></i>Preguntas frecuentes<i></i></span><br>' +
        '<h2 class="gvf-title">Resolvé tus <em>dudas</em></h2>' +
        '<p class="gvf-sub">Todo lo que necesitás saber antes de comprar.</p></div>' +
      '<div class="gvf-list">' + FQ.map(function (f, i) {
        return '<details class="gvf-it gv-rv" style="--d:' + (Math.min(i, 4) * 0.06).toFixed(2) + 's"><summary>' + f[0] +
          '<span class="gvf-pl">' + PL + '</span></summary><div class="gvf-a">' + f[1] + '</div></details>';
      }).join('') + '</div>' +
      '<div class="gvf-more gv-rv"><p>¿No encontraste lo que buscabas?</p>' +
        '<a class="gvf-cta" href="/contacto/" data-gvwa="' + MENSAJE + '" target="_blank" rel="noopener"><span class="w">' + WA + '</span>Escribinos por WhatsApp</a></div>' +
    '</div>';

  var st = document.createElement('style');
  st.id = 'gvfaqStyles';
  st.textContent = css;
  document.head.appendChild(st);

  var lista = sec.querySelector('.gvf-list');
  [].forEach.call(lista.querySelectorAll('details'), function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) [].forEach.call(lista.querySelectorAll('details[open]'), function (o) { if (o !== d) o.open = false; });
    });
  });

  window.__gvReveal(sec);
  window.__gvPlace(sec, ['gvResenas', 'gvSocial']);
})();


/* ====== NEWSLETTER MEJORADO · Garvé Home ======
   Reemplaza visualmente el newsletter que ya trae la tienda. Por debajo usa el formulario ORIGINAL
   de Tienda Nube (queda oculto pero activo), así los mails siguen cargándose en tu lista de siempre.
   Última sección del inicio, justo antes del pie de página. */
(function () {
  if (window.__gvNews || document.getElementById('gvNews')) return;
  if (!window.__gvHome) return;
  window.__gvNews = true;
  var D = document;

  var css = `
.gvn{position:relative;overflow:hidden;background:#fff;padding:56px 0 64px;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
.gvn *{box-sizing:border-box;margin:0;padding:0}
.gvn-wrap{max-width:1100px;margin:0 auto;padding:0 4.4%}
.gvn-card{position:relative;overflow:hidden;isolation:isolate;display:grid;grid-template-columns:auto 1fr 1.05fr;gap:34px;align-items:center;padding:46px 48px;border-radius:30px;color:#fff;
  background:radial-gradient(70% 120% at 100% 0%,#6b7c5a 0%,transparent 60%),linear-gradient(135deg,#4f5e44 0%,#2e3828 100%);box-shadow:0 26px 54px rgba(46,56,40,.32)}
.gvn-card::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background-image:radial-gradient(rgba(200,210,181,.18) 1.2px,transparent 1.3px);background-size:22px 22px;-webkit-mask-image:linear-gradient(90deg,#000,transparent 70%);mask-image:linear-gradient(90deg,#000,transparent 70%)}
.gvn-ic{width:92px;height:92px;border-radius:50%;display:grid;place-items:center;background:rgba(244,227,166,.14);border:1px solid rgba(244,227,166,.5);color:#f4e3a6;animation:gvnBob 4s ease-in-out infinite}
.gvn-ic svg{width:42px;height:42px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
@keyframes gvnBob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-6px) rotate(4deg)}}
.gvn-tag{display:inline-block;font-size:.66rem;font-weight:700;letter-spacing:.28em;text-transform:uppercase;color:#c8d2b5;margin-bottom:10px}
.gvn-tx h2{font-family:"Fraunces",Georgia,serif;font-weight:700;font-size:clamp(1.8rem,3.4vw,2.6rem);line-height:1.08;letter-spacing:-.01em}
.gvn-tx h2 em{font-style:italic;color:#f4e3a6}
.gvn-tx p{margin-top:10px;font-size:.95rem;line-height:1.55;color:rgba(255,255,255,.8);max-width:26rem}
.gvn-row{display:flex;gap:10px;padding:7px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(200,210,181,.4)}
.gvn-row input{flex:1;min-width:0;height:52px;padding:0 22px;border:0;border-radius:999px;background:#fff;font-family:inherit;font-size:.95rem;color:#1d241a;outline:none}
.gvn-row input::placeholder{color:#8b967f}
.gvn-row input:focus{box-shadow:0 0 0 3px rgba(244,227,166,.55)}
.gvn-row button{flex:none;height:52px;padding:0 26px;border:0;border-radius:999px;background:#f4e3a6;color:#2e3828;font-family:inherit;font-size:.74rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:transform .25s,background .25s,opacity .25s}
.gvn-row button:hover{transform:translateY(-2px);background:#fff}
.gvn-row button:disabled{opacity:.6;cursor:wait;transform:none}
.gvn-msg{min-height:22px;margin-top:12px;padding-left:18px;font-size:.86rem;font-weight:600;color:#f4e3a6}
.gvn-msg.err{color:#ffc9b8}
.gvn-note{display:block;padding-left:18px;font-size:.74rem;color:rgba(255,255,255,.6)}
.gvn-off{position:absolute!important;left:-9999px!important;top:auto!important;width:1px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}
@media(max-width:900px){
  .gvn-card{grid-template-columns:1fr;gap:20px;padding:34px 24px 28px;text-align:center;justify-items:center}
  .gvn-ic{width:72px;height:72px}.gvn-ic svg{width:32px;height:32px}
  .gvn-tx p{margin-left:auto;margin-right:auto}.gvn-f{width:100%}
}
@media(max-width:560px){
  .gvn{padding:36px 0 42px}.gvn-card{border-radius:24px}
  .gvn-row{flex-direction:column;border-radius:22px;padding:8px}.gvn-row input,.gvn-row button{width:100%}
  .gvn-msg,.gvn-note{padding-left:0}
}
@media(prefers-reduced-motion:reduce){.gvn-ic{animation:none}}`;

  var ENV = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>';

  var sec = D.createElement('section');
  sec.className = 'gvn';
  sec.id = 'gvNews';
  sec.setAttribute('aria-label', 'Newsletter');
  sec.innerHTML =
    '<div class="gvn-wrap"><div class="gvn-card gv-rv">' +
      '<div class="gvn-ic">' + ENV + '</div>' +
      '<div class="gvn-tx"><span class="gvn-tag">Newsletter</span><h2>Enterate <em>primero</em> de todo</h2>' +
        '<p>Sumate y recibí novedades, ofertas y buenas ideas para tu hogar directo en tu mail.</p></div>' +
      '<form class="gvn-f" novalidate>' +
        '<div class="gvn-row"><input type="email" name="gv_email" placeholder="Tu mejor email" autocomplete="email" aria-label="Tu email" required>' +
        '<button type="submit">Quiero sumarme</button></div>' +
        '<p class="gvn-msg" role="status" aria-live="polite"></p>' +
        '<small class="gvn-note">Sin spam. Solo lo que vale la pena.</small>' +
      '</form>' +
    '</div></div>';

  var st = D.createElement('style');
  st.id = 'gvnStyles';
  st.textContent = css;
  D.head.appendChild(st);

  var form = sec.querySelector('.gvn-f'), inp = form.querySelector('input'), btn = form.querySelector('button'), msg = form.querySelector('.gvn-msg');
  function say(t, err) { msg.textContent = t; msg.className = 'gvn-msg' + (err ? ' err' : ''); }
  function done(ok, t) {
    btn.disabled = false;
    say(t, !ok);
    if (ok) inp.value = '';
  }

  /* ---------- Formulario original de la tienda ---------- */
  function nativo() {
    var l = D.querySelectorAll('form[action*="newsletter"],form.js-newsletter-form,form.js-newsletter,.js-newsletter form,.section-newsletter form,[data-store*="newsletter"] form');
    for (var i = 0; i < l.length; i++) if (!sec.contains(l[i])) return l[i];
    return null;
  }
  function ocultar() {
    var f = nativo();
    if (!f || f.__gvOff) return;
    f.__gvOff = true;
    var w = f.closest('.section-newsletter,.js-newsletter-section,.newsletter-section,[data-store*="newsletter"]');
    if (!w) {
      var p = f.parentElement;
      if (p && !p.matches('footer,main,body,#content,.js-content') && p.querySelectorAll('form').length === 1 && (p.textContent || '').length < 300) w = p;
    }
    (w || f).classList.add('gvn-off');
  }
  function setVal(el, v) {
    var s = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    s.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = inp.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { say('Ingresá un email válido.', true); inp.focus(); return; }
    btn.disabled = true;
    say('Enviando…', false);
    var nf = nativo(), ni = nf && nf.querySelector('input[type=email],input[name=email]');

    if (nf && ni) {
      var fin = false, to, mo;
      var cierre = function (ok, t) { if (fin) return; fin = true; clearTimeout(to); if (mo) mo.disconnect(); done(ok, t); };
      var revisar = function () {
        var box = nf.parentElement || nf, a = box.querySelectorAll('.alert,.js-newsletter-success,.js-newsletter-error,[class*="success"],[class*="danger"],[class*="error"]');
        for (var i = 0; i < a.length; i++) {
          var c = String(a[i].className);
          if (/danger|error/i.test(c) && (a[i].textContent || '').trim()) { cierre(false, 'No pudimos cargar tu email. Probá de nuevo.'); return; }
          if (/success/i.test(c) && (a[i].textContent || '').trim()) { cierre(true, '¡Listo! Ya estás en la lista. Gracias por sumarte 💚'); return; }
        }
      };
      if ('MutationObserver' in window) { mo = new MutationObserver(revisar); mo.observe(nf.parentElement || nf, { childList: true, subtree: true, attributes: true, characterData: true }); }
      to = setTimeout(function () { revisar(); cierre(true, '¡Listo! Ya estás en la lista. Gracias por sumarte 💚'); }, 3500);
      setVal(ni, v);
      var nb = nf.querySelector('[type=submit],button');
      try { if (nb) nb.click(); else if (nf.requestSubmit) nf.requestSubmit(); else nf.submit(); }
      catch (x) { try { nf.submit(); } catch (y) { cierre(false, 'No pudimos cargar tu email. Probá de nuevo.'); } }
      return;
    }

    /* Si el tema no trae formulario de newsletter, se intenta enviar directo a Tienda Nube */
    var fd = new FormData();
    fd.append('email', v);
    fetch('/winnie/newsletter', { method: 'POST', body: fd, credentials: 'same-origin' })
      .then(function (r) { done(r.ok, r.ok ? '¡Listo! Ya estás en la lista. Gracias por sumarte 💚' : 'No pudimos cargar tu email. Probá de nuevo.'); })
      .catch(function () { done(false, 'No pudimos cargar tu email. Probá de nuevo.'); });
  });

  window.__gvReveal(sec);
  window.__gvPlace(sec, ['gvFaq', 'gvResenas', 'gvSocial']);
  var k = 0, t = setInterval(function () { ocultar(); if (++k > 40) clearInterval(t); }, 400);
  ocultar();
})();


/* ====== TARJETAS DE PRODUCTO · Garvé Home ======
   Reemplaza el precio de cada producto por 3 cajas:
   precio de lista · transferencia con descuento · cuotas sin interés + botón "Ver más".
   Funciona en todas las páginas donde haya productos (inicio, categorías, buscador). */
(function () {
  if (window.__gvCards) return;
  window.__gvCards = true;
  var G = window.GV, D = document;

  var DESC_TRANSF = G.DESC / 100, CUOTAS = G.CUOTAS;
  var LOGOS_BASE = 'https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/';
  var LOGOS = ['visa', 'mastercard', 'amex', 'ar/tarjeta-naranja', 'ar/cabal', 'mercadopago']; /* borrá los que no uses */

  var css = `
.gvq-card,.gvq-card *{font-family:Poppins,-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.gvq-card{background:#fff!important;border:1px solid #dde3d0!important;border-radius:1.1rem!important;padding:.6rem .6rem .8rem!important;box-shadow:0 .4rem 1.2rem rgba(46,56,40,.08);overflow:hidden;transition:transform .3s,box-shadow .3s,border-color .3s}
.gvq-card:hover{transform:translateY(-3px);box-shadow:0 .9rem 1.8rem rgba(46,56,40,.18);border-color:#c8d2b5!important}
.gvq-card img{border-radius:.8rem}
.gvq-card .item-name,.gvq-card .item-name a{font-weight:600!important;font-size:.9rem!important;line-height:1.25!important;color:#1d241a!important;text-transform:uppercase;letter-spacing:.03em}
.gvq-card .item-name{margin:.75rem .25rem .55rem!important}
.gvq-card .item-price-container>:not(.gvq),.gvq-card .item-actions,.gvq-card .js-item-submit-container,.gvq-card .js-addtocart{display:none!important}
.gvq-card .item-price-container{margin:0!important;padding:0!important}
.gvq{display:flex;flex-direction:column;gap:.45rem;padding:0 .1rem}
.gvq *{box-sizing:border-box}
.gvq-b{display:flex;flex-direction:column;gap:.35rem;padding:.55rem .75rem;border-radius:.75rem;border:1.5px solid}
.gvq-f{display:flex;align-items:center;gap:.65rem}
.gvq-i{flex:none;width:1.35rem;height:1.35rem}
.gvq-i svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.gvq-tx{display:flex;flex-direction:column;min-width:0}
.gvq-et{font-size:.62rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;line-height:1.2}
.gvq-tx strong,.gvq-pr{font-size:1.1rem;font-weight:700;line-height:1.15;letter-spacing:-.01em;font-style:normal}
.gvq-pr s{margin-left:.4rem;font-size:.72rem;font-weight:500;color:#9aa58f}
.gvq-l{background:#f7f5ef;border-color:#dde3d0;color:#5d6b52}
.gvq-l .gvq-pr{color:#1d241a}
.gvq-l .gvq-i{color:#7b8a6c}
.gvq-t{background:#eef1e6;border-color:#c8d2b5;color:#3d4c33}
.gvq-t strong{color:#3d4c33}
.gvq-q{background:#fff;border-color:#4f5e44;color:#4f5e44}
.gvq-q strong{color:#2e3828}
.gvq-tj{display:flex;flex-wrap:wrap;align-items:center;gap:.3rem;padding-top:.4rem;border-top:1px solid #dde3d0}
.gvq-tj img{height:1.1rem;width:auto;max-width:2.2rem;object-fit:contain;border-radius:0}
.gvq-v{align-self:flex-end;display:inline-flex;align-items:center;justify-content:center;margin-top:.2rem;padding:.7rem 1.2rem;border-radius:999px;background:#4f5e44;color:#fff!important;font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important;line-height:1;transition:background .25s,color .25s,transform .25s}
.gvq-v:hover{background:#c8d2b5;color:#2e3828!important;transform:translateY(-1px)}
@media(max-width:767px){
  .gvq-card{padding:.45rem .45rem .65rem!important;border-radius:.95rem!important}
  .gvq-card .item-name,.gvq-card .item-name a{font-size:.74rem!important}
  .gvq-card .item-name{margin:.6rem .15rem .45rem!important}
  .gvq{gap:.35rem;padding:0}
  .gvq-b{padding:.45rem .55rem;gap:.3rem;border-radius:.65rem}
  .gvq-f{gap:.45rem}.gvq-i{width:1.05rem;height:1.05rem}
  .gvq-et{font-size:.52rem;letter-spacing:.05em}
  .gvq-tx strong,.gvq-pr{font-size:.92rem}
  .gvq-pr s{font-size:.6rem;margin-left:.25rem}
  .gvq-tj{gap:.2rem;padding-top:.3rem}.gvq-tj img{height:.85rem;max-width:1.6rem}
  .gvq-v{align-self:stretch;padding:.7rem .8rem;font-size:.62rem;letter-spacing:.1em}
}
@media(prefers-reduced-motion:reduce){.gvq-card,.gvq-v{transition:none}}`;

  var fm = window.__gvFm;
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

  function init() {
    var st = D.createElement('style');
    st.id = 'gvqStyles';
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
    if (c.querySelector('.gvq')) return;
    var it = c.closest('.js-item-product'); if (!it) return;
    var pd = c.querySelector('.js-price-display'); if (!pd) return;
    var pr = parseFloat(pd.getAttribute('data-product-price')) / 100; if (!pr) return;
    var cp = c.querySelector('.js-compare-price-display');
    var antes = cp ? pn(cp.textContent) : 0;
    var a = it.querySelector('.item-name a[href], .item-image a[href], a[href]');

    c.insertAdjacentHTML('beforeend',
      '<div class="gvq">' +
        '<div class="gvq-b gvq-l"><div class="gvq-f"><span class="gvq-i">' + ICO_LISTA + '</span>' +
          '<span class="gvq-tx"><span class="gvq-et">Precio de lista</span>' +
          '<span class="gvq-pr">' + fm(pr) + (antes > pr ? '<s>' + fm(antes) + '</s>' : '') + '</span></span></div></div>' +
        '<div class="gvq-b gvq-t"><div class="gvq-f"><span class="gvq-i">' + ICO_TRANSF + '</span>' +
          '<span class="gvq-tx"><span class="gvq-et">Transferencia · ' + Math.round(DESC_TRANSF * 100) + '% OFF</span>' +
          '<strong>' + fm(pr * (1 - DESC_TRANSF)) + '</strong></span></div></div>' +
        '<div class="gvq-b gvq-q"><div class="gvq-f"><span class="gvq-i">' + ICO_CUOTAS + '</span>' +
          '<span class="gvq-tx"><span class="gvq-et">' + CUOTAS + ' cuotas sin interés</span>' +
          '<strong>' + fm(pr / CUOTAS) + '</strong></span></div>' +
          '<div class="gvq-tj">' + TJ + '</div></div>' +
        '<a class="gvq-v" href="' + (a ? a.getAttribute('href') : '#') + '">Ver más →</a>' +
      '</div>');

    var n = c;
    while (n.parentElement && n.parentElement !== it) n = n.parentElement;
    (n.parentElement === it && n !== it ? n : it).classList.add('gvq-card');
  }
  function render() {
    [].forEach.call(D.querySelectorAll('.js-item-product .item-price-container'), armar);
  }

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})();


/* ====== PÁGINA DE PRODUCTO · Garvé Home ======
   Solo en páginas de producto (/productos/...). Agrega:
   precio grande + tarjeta "Mejor precio" por transferencia, cuotas sin interés,
   barra de envío gratis, reseñas (si cargaste), medios de pago, confianza,
   ayuda por WhatsApp, preguntas y, en celular, una barra fija abajo con "Comprar". */
(function () {
  if (window.__gvProdPage) return;
  if (!window.__gvProd) return;
  window.__gvProdPage = true;
  var G = window.GV, E = window.__gvEsc, fmt = window.__gvFm;

  var CFG = { transf: G.DESC, cuotas: G.CUOTAS, envio: 'Envío gratis a todo el país' };
  var MENSAJE = 'Hola! Quiero consultar por: ';

  var ICO = {
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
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
  function isMine(el) { return !!(el.closest && el.closest('.gvp-pay,.gvp-after,.gvp-bar')); }
  function addCSS(css) {
    var s = document.createElement('style');
    s.id = 'gvpStyles';
    s.appendChild(document.createTextNode(css));
    document.head.appendChild(s);
  }

  function start() {
    if (window.__gvpDone) return true;
    var form = document.querySelector("form.js-product-form, form#product_form, form[data-store^='product-form'], .js-product-form");
    if (!form) return false;
    window.__gvpDone = true;

    addCSS(`
.gvp-pay,.gvp-after,.gvp-bar{--n:#4f5e44;--nd:#2e3828;--ink:#1d241a;--sky:#c8d2b5;--pale:#eef1e6;--bg:#f7f5ef;--line:#dde3d0;--hl:#f4e3a6;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.gvp-pay *,.gvp-after *,.gvp-bar *{box-sizing:border-box}
.gvp-hide{display:none !important}
@keyframes gvpMarq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.gvp-title{font-family:"Fraunces",Georgia,serif !important;font-weight:700 !important;letter-spacing:-.01em !important;line-height:1.1 !important;color:#1d241a}
.gvp-lbl{display:block;width:100%;flex-basis:100%;margin:16px 0 2px;font-family:"Poppins",sans-serif;font-size:12px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#7b8a6c}
.gvp-price{font-family:"Poppins",sans-serif !important;font-weight:800 !important;letter-spacing:-.02em;font-size:clamp(2.3rem,5vw,3.3rem) !important;line-height:1.05 !important;color:#1d241a}
.gvp-pay{margin:20px 0 22px;display:grid;gap:12px;min-width:0;max-width:100%}
.gvp-best{display:grid;grid-template-columns:auto 1fr auto;grid-template-areas:"ic lb pr" "ic sb pr";column-gap:16px;align-items:center;padding:18px 22px;border-radius:22px;background:linear-gradient(135deg,#6b7c5a 0%,#4f5e44 55%,#2e3828 100%);color:#fff;box-shadow:0 12px 28px rgba(46,56,40,.32)}
.gvp-best-ic{grid-area:ic;width:50px;height:50px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.1);border:1px solid rgba(244,227,166,.5);color:var(--hl)}
.gvp-best-ic svg{width:24px;height:24px}
.gvp-best-lb{grid-area:lb;font-size:12px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,.7)}
.gvp-best-sb{grid-area:sb;font-size:15px;line-height:1.35;color:rgba(255,255,255,.94)}
.gvp-best-pr{grid-area:pr;font-size:clamp(1.9rem,3vw,2.4rem);font-weight:800;letter-spacing:-.02em;line-height:1;color:#fff}
.gvp-cuo{display:flex;align-items:center;gap:12px;padding:14px 22px;border:1px solid var(--line);border-radius:999px;background:#fff;font-size:14px;color:#445038}
.gvp-cuo svg{width:22px;height:22px;color:#7b8a6c;flex:none}
.gvp-cuo span{flex:1;text-align:center;letter-spacing:.5px;text-transform:uppercase}
.gvp-cuo strong{font-size:1.4rem;font-weight:800;color:#1d241a;letter-spacing:-.01em}
.gvp-after{margin-top:22px;min-width:0;max-width:100%}
.gvp-after p{margin:0}
.gvp-ship{display:flex;align-items:center;gap:14px;margin-bottom:14px;padding:14px 18px;border-radius:14px;background:var(--pale);border:1px solid var(--sky);color:var(--nd);font-size:16px;line-height:1.3}
.gvp-ship-ic{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--n);color:#fff}
.gvp-ship-ic svg{width:17px;height:17px}
.gvp-ship b{font-weight:800}
.gvp-rate{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin-bottom:10px;font-size:15px;color:#5a6552}
.gvp-rate i{font-style:normal;color:var(--n);letter-spacing:2px;font-size:17px}
.gvp-rate b{color:#1d241a;font-weight:800}
.gvp-rev{width:0;min-width:100%;max-width:100%;contain:inline-size;overflow:hidden;margin-bottom:16px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.gvp-rev-track{display:flex;width:max-content;animation:gvpMarq 80s linear infinite}
.gvp-rev:hover .gvp-rev-track,.gvp-rev:active .gvp-rev-track{animation-play-state:paused}
.gvp-rc{flex:0 0 auto;width:250px;margin-right:12px;padding:14px 16px;background:linear-gradient(180deg,#fff,#f6f8f1);border:1px solid var(--line);border-radius:16px}
.gvp-rc i{display:block;margin-bottom:6px;font-style:normal;color:var(--n);font-size:12px;letter-spacing:2px}
.gvp-rc p{margin:0 0 8px;font-size:14px;line-height:1.4;color:#333;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.gvp-rc b{font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#1d241a}
.gvp-pays{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.gvp-pays img{height:30px;width:auto;padding:4px 7px;border:1px solid var(--line);border-radius:8px;background:#fff;object-fit:contain}
.gvp-trust{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:14px}
.gvp-tc{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:16px 10px;border:1px solid var(--line);border-radius:16px;background:#fff}
.gvp-tc svg{width:20px;height:20px;color:var(--n)}
.gvp-tc strong{font-size:15px;font-weight:700;line-height:1.2;color:#1d241a}
.gvp-tc span{font-size:12.5px;line-height:1.35;color:#6b7660}
.gvp-help{text-align:center;margin-bottom:22px !important;font-size:15px;color:#445038}
.gvp-help a{color:var(--n) !important;font-weight:700;text-decoration:underline !important;text-underline-offset:3px}
.gvp-faq{margin-bottom:10px}
.gvp-fi{margin-bottom:8px;border:1px solid var(--line);border-radius:14px;background:var(--bg);overflow:hidden}
.gvp-fq{width:100%;display:flex;align-items:center;gap:12px;padding:16px;background:none;border:0;cursor:pointer;text-align:left;color:#1d241a;font-family:inherit;font-size:13px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;line-height:1.35}
.gvp-fq svg{flex:none;width:20px;height:20px;color:var(--n)}
.gvp-fq span{flex:1}
.gvp-fq em{flex:none;position:relative;width:18px;height:18px}
.gvp-fq em::before,.gvp-fq em::after{content:"";position:absolute;top:50%;left:50%;background:#1d241a;transform:translate(-50%,-50%);transition:opacity .25s ease}
.gvp-fq em::before{width:14px;height:2px}
.gvp-fq em::after{width:2px;height:14px}
.gvp-fi.on .gvp-fq em::after{opacity:0}
.gvp-fa{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease}
.gvp-fa>div{overflow:hidden}
.gvp-fi.on .gvp-fa{grid-template-rows:1fr}
.gvp-fa p{padding:0 18px 18px 48px;font-size:14.5px;line-height:1.6;color:#5a6552}
.gvp-bar{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:95;display:none;align-items:center;gap:10px;padding:10px 12px;background:#fff;border:1px solid var(--line);border-radius:22px;box-shadow:0 10px 36px rgba(46,56,40,.3);transform:translateY(150%);transition:transform .35s ease}
.gvp-bar.on{transform:none}
.gvp-bar img{flex:none;width:52px;height:52px;object-fit:cover;border-radius:12px;background:var(--pale)}
.gvp-bar-i{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.25}
.gvp-bar-i strong{font-size:13px;font-weight:700;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#1d241a}
.gvp-bar-i span{font-size:16px;font-weight:800;color:#1d241a}
.gvp-bar-i em{font-style:normal;font-size:13px;font-weight:700;color:var(--n)}
.gvp-bar-s{flex:none;max-width:84px;height:46px;padding:0 8px;border:1px solid #cdd6bf;border-radius:999px;background:#fff;font-family:inherit;font-size:14px;color:#1d241a}
.gvp-bar-b{flex:none;height:46px;padding:0 22px;border:0;border-radius:999px;background:linear-gradient(135deg,#6b7c5a 0%,#4f5e44 55%,#2e3828 100%);color:#fff;font-family:inherit;font-size:13px;font-weight:800;letter-spacing:2px;text-transform:uppercase;cursor:pointer;animation:gvpPulse 2.2s ease-out infinite}
.gvp-bar-b:active{filter:brightness(.92)}
@keyframes gvpPulse{
  0%{box-shadow:0 0 0 0 rgba(79,94,68,.55),0 12px 26px rgba(79,94,68,.38)}
  70%{box-shadow:0 0 0 16px rgba(79,94,68,0),0 12px 26px rgba(79,94,68,.38)}
  100%{box-shadow:0 0 0 0 rgba(79,94,68,0),0 12px 26px rgba(79,94,68,.38)}
}
.gvp-row{align-items:center}
.gvp-row>[class*="col-8"]{padding-left:12px !important}
.gvp-row .form-quantity{height:58px;border:1px solid #dde3d0;border-radius:999px;background:#fff;overflow:hidden}
.gvp-row .form-quantity .form-control{border:0 !important;background:transparent !important;box-shadow:none !important;height:100%;text-align:center;font-weight:700}
.gvp-buy{border:0 !important;border-radius:999px !important;height:58px;min-height:58px;padding-top:0 !important;padding-bottom:0 !important;background:linear-gradient(135deg,#6b7c5a 0%,#4f5e44 55%,#2e3828 100%) !important;color:#fff !important;font-family:"Poppins",sans-serif;font-size:15px !important;font-weight:800 !important;letter-spacing:3px !important;text-transform:uppercase;line-height:58px;cursor:pointer;animation:gvpPulse 2.2s ease-out infinite;transition:transform .2s ease,filter .2s ease}
.gvp-buy:hover{transform:translateY(-2px);filter:brightness(1.08)}
.gvp-buy:active{transform:scale(.98)}
.gvp-buy:disabled,.gvp-buy.disabled{animation:none;filter:grayscale(.35);opacity:.75;cursor:not-allowed}
@media (max-width:900px){
  .gvp-best{grid-template-columns:auto 1fr;grid-template-areas:"ic lb" "ic pr" "ic sb";padding:16px 18px;row-gap:2px;border-radius:20px}
  .gvp-best-ic{width:46px;height:46px}
  .gvp-best-pr{font-size:2rem}
  .gvp-cuo{padding:13px 18px}
  .gvp-trust{gap:8px}
  .gvp-tc{padding:14px 6px}
  .gvp-tc strong{font-size:14px}
  .gvp-tc span{font-size:12px}
  .gvp-bar{display:flex}
  body.gvp-has-bar{padding-bottom:92px}
}
@media (prefers-reduced-motion:reduce){
  .gvp-rev-track,.gvp-buy,.gvp-bar-b{animation:none}
  .gvp-rev{overflow-x:auto;-webkit-mask-image:none;mask-image:none}
  .gvp-bar,.gvp-fa{transition:none}
}`);

    /* ---------- Elementos de la página ---------- */
    var h1 = null, hs = document.querySelectorAll('h1');
    for (var i = 0; i < hs.length; i++) {
      if (!hs[i].closest('header,nav,footer') && hs[i].textContent.trim()) { h1 = hs[i]; break; }
    }
    if (h1) h1.classList.add('gvp-title');

    var priceEl = null, pe = document.querySelectorAll('.js-price-display');
    for (var j = 0; j < pe.length; j++) {
      if (!pe[j].closest(".js-item-product,.item-product,.js-product-related,[data-store^='product-item']")) { priceEl = pe[j]; break; }
    }
    if (priceEl) {
      priceEl.classList.add('gvp-price');
      priceEl.insertAdjacentHTML('beforebegin', '<span class="gvp-lbl">Precio</span>');
    }

    var nombre = h1 ? h1.textContent.trim() : document.title;
    var WAMSG = MENSAJE + nombre;
    var WA = window.__gvWA ? window.__gvWA(WAMSG) : '/contacto/';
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

    /* ---------- Tarjetas de precio ---------- */
    var pay = document.createElement('div');
    pay.className = 'gvp-pay';
    pay.innerHTML =
      '<div class="gvp-best">' +
        '<span class="gvp-best-ic">' + ICO.card + '</span>' +
        '<span class="gvp-best-lb">Mejor precio</span>' +
        '<span class="gvp-best-sb">Por transferencia · ahorrás <b data-s></b></span>' +
        '<strong class="gvp-best-pr" data-t></strong>' +
      '</div>' +
      '<div class="gvp-cuo">' + ICO.card + '<span>' + CFG.cuotas + ' cuotas sin interés</span><strong data-c></strong></div>';
    form.insertAdjacentElement('beforebegin', pay);

    /* ---------- Bloque debajo del formulario ---------- */
    var after = document.createElement('div');
    after.className = 'gvp-after';

    var RS = window.__gvRS(), revHTML = '', revBlock = '';
    RS.forEach(function (rv) {
      var n = Math.max(1, Math.min(5, rv[4] || 5));
      revHTML += '<div class="gvp-rc"><i>' + '★★★★★'.slice(0, n) + '</i><p>' + E(rv[3]) + '</p><b>' + E(rv[0]) + '</b></div>';
    });
    if (RS.length) {
      var rep = revHTML;
      while ((rep.match(/gvp-rc/g) || []).length < 6) rep += revHTML;
      revBlock =
        '<div class="gvp-rate"><i aria-hidden="true">★★★★★</i><b>' + window.__gvAvg() + '</b><span>· Clientes verificados</span></div>' +
        '<div class="gvp-rev" aria-label="Reseñas de clientes"><div class="gvp-rev-track">' + rep + rep + '</div></div>';
    }

    var LOGO_BASE = 'https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/';
    var LOGOS = [['visa@2x.png', 'visa'], ['mastercard@2x.png', 'mastercard'], ['amex@2x.png', 'amex'], ['ar/tarjeta-naranja@2x.png', 'tarjeta naranja'], ['nativa@2x.png', 'nativa'], ['ar/cabal@2x.png', 'cabal'], ['mercadopago@2x.png', 'mercadopago'], ['maestro@2x.png', 'maestro']];
    var logosHTML = LOGOS.map(function (l) {
      return '<img src="' + LOGO_BASE + l[0] + '" alt="' + l[1] + '" loading="lazy" onerror="this.remove()">';
    }).join('');

    function faqItem(ico, q, a) {
      return '<div class="gvp-fi"><button class="gvp-fq" type="button" aria-expanded="false">' + ico + '<span>' + q + '</span><em></em></button><div class="gvp-fa"><div><p>' + a + '</p></div></div></div>';
    }

    after.innerHTML =
      '<div class="gvp-ship"><span class="gvp-ship-ic">' + ICO.bolt + '</span><p><b>' + CFG.envio + '</b></p></div>' +
      revBlock +
      '<div class="gvp-pays" aria-label="Medios de pago">' + logosHTML + '</div>' +
      '<div class="gvp-trust">' +
        '<div class="gvp-tc">' + ICO.truck + '<strong>Envío gratis</strong><span>A todo el país</span></div>' +
        '<div class="gvp-tc">' + ICO.chat + '<strong>Atención personalizada</strong><span>Te respondemos por WhatsApp</span></div>' +
        '<div class="gvp-tc">' + ICO.shield + '<strong>Compra segura</strong><span>Tus datos protegidos</span></div>' +
      '</div>' +
      '<p class="gvp-help">¿Dudas sobre el producto? <a href="' + WA + '" data-gvwa="' + WAMSG.replace(/"/g, '&quot;') + '" target="_blank" rel="noopener">Escribinos por WhatsApp</a></p>' +
      '<div class="gvp-faq">' +
        faqItem(ICO.shield, '¿Qué pasa si tengo un problema con mi compra?', 'Escribinos por WhatsApp y lo resolvemos lo antes posible. Estamos para ayudarte antes y después de tu compra.') +
        faqItem(ICO.back, '¿Puedo cambiar el producto?', 'Escribinos por WhatsApp y coordinamos el cambio con vos según cada caso.') +
        faqItem(ICO.truck, '¿Cómo sé dónde está mi pedido?', 'Una vez despachado, te avisamos con el seguimiento para que sigas tu envío.') +
      '</div>';
    form.insertAdjacentElement('afterend', after);

    var fis = after.querySelectorAll('.gvp-fi');
    [].forEach.call(fis, function (fi) {
      fi.querySelector('.gvp-fq').addEventListener('click', function () {
        var was = fi.classList.contains('on');
        [].forEach.call(fis, function (o) { o.classList.remove('on'); o.querySelector('.gvp-fq').setAttribute('aria-expanded', 'false'); });
        if (!was) { fi.classList.add('on'); fi.querySelector('.gvp-fq').setAttribute('aria-expanded', 'true'); }
      });
    });

    /* ---------- Barra fija (celular) ---------- */
    var bar = document.createElement('div');
    bar.className = 'gvp-bar';
    bar.innerHTML = (imgSrc ? '<img alt="" src="">' : '') +
      '<div class="gvp-bar-i"><strong></strong><span data-bp></span><em data-bt></em></div>' +
      '<button type="button" class="gvp-bar-b">Comprar</button>';
    if (imgSrc) bar.querySelector('img').setAttribute('src', imgSrc);
    bar.querySelector('strong').textContent = nombre;
    document.body.appendChild(bar);

    var barBtn = bar.querySelector('.gvp-bar-b');
    function realBtn() { return form.querySelector('input.js-prod-submit-form, .js-prod-submit-form, .js-addtocart, input[type=submit], button[type=submit]'); }
    barBtn.addEventListener('click', function () {
      var b = realBtn();
      if (b && !b.disabled) b.click();
      else form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    /* Selector de variante espejo (solo si hay un único selector) */
    var sels = form.querySelectorAll('select');
    if (sels.length === 1) {
      var real = sels[0];
      var mir = document.createElement('select');
      mir.className = 'gvp-bar-s';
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
      document.body.classList.toggle('gvp-has-bar', on);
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
          if (isMine(el) || el.classList.contains('gvp-hide')) continue;
          if (el.contains(form) || el.contains(pay) || (h1 && el.contains(h1))) continue;
          if (el === priceEl || el.contains(priceEl) || priceEl.contains(el)) continue;
          if (label && (el === label || el.contains(label) || label.contains(el))) continue;
          if (el.closest('[role=dialog],.modal,.js-modal,header,footer,nav')) continue;
          if (!(priceEl.compareDocumentPosition(el) & 4)) continue;
          if (!(el.compareDocumentPosition(pay) & 4)) continue;
          el.classList.add('gvp-hide');
        }
      }
      var els = root.querySelectorAll('div,p,span,li');
      for (var k = 0; k < els.length; k++) {
        var e2 = els[k];
        if (isMine(e2) || e2.classList.contains('gvp-hide')) continue;
        if (e2.closest('[role=dialog],.modal,.js-modal,.user-content,header,footer,nav')) continue;
        if (e2.contains(form) || (h1 && e2.contains(h1)) || (priceEl && e2.contains(priceEl)) || e2.contains(pay)) continue;
        var own = '';
        for (var q = 0; q < e2.childNodes.length; q++) { if (e2.childNodes[q].nodeType === 3) own += e2.childNodes[q].nodeValue; }
        if (/transferencia/i.test(own)) e2.classList.add('gvp-hide');
      }
    }

    /* ---------- Botón "Comprar" ---------- */
    function styleBuy() {
      var b = form.querySelector('input.js-prod-submit-form, .js-prod-submit-form');
      var ph = form.querySelector('.js-addtocart-placeholder');
      if (b) {
        b.classList.add('gvp-buy');
        if (/agregar al carrito/i.test(b.value || '')) b.value = 'Comprar';
        var row = b.closest('.row');
        if (row) row.classList.add('gvp-row');
      }
      if (ph) {
        ph.classList.add('gvp-buy');
        var t = ph.querySelector('.js-addtocart-text');
        if (t && /agregar al carrito/i.test(t.textContent)) t.textContent = 'Comprar';
      }
    }
    styleBuy();
    setInterval(styleBuy, 700);

    /* ---------- Actualizar precios ---------- */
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
      var tries = 0, w = setInterval(function () {
        if (start() || ++tries > 30) clearInterval(w);
      }, 300);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();


/* ====== BURBUJA DE COMPRAS RECIENTES · Garvé Home (todas las páginas) ======
   Muestra SOLO las ventas reales que cargues en GV.COMPRAS (arriba). Si está vacío, no aparece. */
(function () {
  if (window.__gvBubble) return;
  var G = window.GV;
  var LISTA = (G.COMPRAS || []);
  /* Sin ventas cargadas: burbuja de EJEMPLO (solo diseño, rotulada como tal) */
  var DEMO = !LISTA.length && G.MOSTRAR_EJEMPLOS !== false;
  if (DEMO) LISTA = [['Cepillo Eléctrico 9 en 1', 65900], ['Masajeador Cervical', 0]].map(function (p) {
    return { nombre: 'Ejemplo', ciudad: 'Argentina', producto: p[0], precio: p[1], fecha: new Date(Date.now() - 6e4).toISOString() };
  });
  if (!LISTA.length) return;
  window.__gvBubble = true;

  var TIENDA = 'Garvé Home', MAX_DIAS = 30, PRIMERA = 6000, VISIBLE = 6500, ESPERA_MIN = 9000, ESPERA_MAX = 15000;
  try { if (sessionStorage.getItem('gvuOff') === '1') return; } catch (e) {}

  var ahora = Date.now();
  var LS = LISTA.filter(function (c) {
    if (!c.nombre || !c.ciudad || !c.producto || !c.fecha) return false;
    var t = new Date(c.fecha).getTime();
    return t && t <= ahora && ahora - t <= MAX_DIAS * 864e5;
  });
  if (!LS.length) return;

  var css = `
.gvu{--n:#4f5e44;--sky:#c8d2b5;--line:#dde3d0;position:fixed;left:16px;bottom:16px;z-index:90;width:max-content;max-width:min(400px,calc(100vw - 32px));background:#fff;border:1px solid var(--line);border-radius:1.3rem;overflow:hidden;box-shadow:0 18px 44px rgba(46,56,40,.28),0 2px 8px rgba(0,0,0,.06);opacity:0;transform:translateY(28px) scale(.97);pointer-events:none;transition:opacity .5s,transform .5s cubic-bezier(.2,.9,.2,1);font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.gvu *{box-sizing:border-box;margin:0;padding:0}
.gvu.on{opacity:1;transform:none;pointer-events:auto}
.gvu-link{display:flex;align-items:center;gap:.9rem;padding:.8rem 2.6rem .95rem .8rem;color:#1d241a!important;text-decoration:none!important}
.gvu-img{flex:none;width:4.4rem;height:4.4rem;border-radius:1rem;overflow:hidden;background:#eef1e6;display:grid;place-items:center;color:var(--n)}
.gvu-img img{width:100%;height:100%;object-fit:cover;display:block}
.gvu-img svg{width:1.9rem;height:1.9rem;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.gvu-body{display:flex;flex-direction:column;gap:.18rem;min-width:0}
.gvu-who{font-size:.76rem;line-height:1.3;color:#5a6552;font-weight:500}
.gvu-who b{font-weight:700;color:#1d241a}
.gvu-row{display:flex;align-items:baseline;justify-content:space-between;gap:1rem}
.gvu-prod{font-size:.86rem;font-weight:700;line-height:1.15;letter-spacing:.02em;text-transform:uppercase;color:#1d241a}
.gvu-price{font-size:.9rem;font-weight:700;line-height:1.15;color:var(--n);white-space:nowrap}
.gvu-time{display:flex;align-items:center;gap:.45rem;margin-top:.15rem;font-size:.6rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#8b967f}
.gvu-time i{display:inline-block;width:.5rem;height:.5rem;border-radius:50%;background:var(--sky)}
.gvu-x{position:absolute;top:.55rem;right:.6rem;width:1.7rem;height:1.7rem;border:0;border-radius:50%;background:transparent;font-size:1.25rem;line-height:1;color:#8b967f;cursor:pointer;display:grid;place-items:center;transition:background .2s,color .2s}
.gvu-x:hover{background:#eef1e6;color:#1d241a}
.gvu-bar{position:absolute;left:0;bottom:0;height:3px;width:100%;background:linear-gradient(90deg,var(--sky),var(--n));transform-origin:left;transform:scaleX(0)}
.gvu.on .gvu-bar{animation:gvuB var(--t,6.5s) linear forwards}
.gvu:hover .gvu-bar{animation-play-state:paused}
@keyframes gvuB{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@media(max-width:600px){
  .gvu{left:10px;bottom:10px;border-radius:1.1rem;max-width:calc(100vw - 86px)}
  .gvu-link{gap:.7rem;padding:.6rem 2.2rem .75rem .6rem}
  .gvu-img{width:3.4rem;height:3.4rem;border-radius:.8rem}
  .gvu-who{font-size:.66rem}.gvu-prod,.gvu-price{font-size:.72rem}.gvu-row{gap:.6rem}
  .gvu-time{font-size:.52rem;letter-spacing:.08em}.gvu-x{top:.35rem;right:.4rem}
}
@media(prefers-reduced-motion:reduce){.gvu{transition:opacity .2s;transform:none}.gvu.on .gvu-bar{animation:none}}`;

  var CASA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/></svg>';

  function hace(f) {
    var m = Math.max(1, Math.round((Date.now() - new Date(f).getTime()) / 6e4));
    if (m < 60) return 'hace ' + m + ' min';
    var h = Math.round(m / 60);
    if (h < 24) return 'hace ' + h + (h === 1 ? ' hora' : ' horas');
    var d = Math.round(h / 24);
    return 'hace ' + d + (d === 1 ? ' día' : ' días');
  }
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
    st.id = 'gvuStyles';
    st.textContent = css;
    document.head.appendChild(st);

    var bx = document.createElement('div');
    bx.className = 'gvu';
    bx.setAttribute('role', 'status');
    bx.setAttribute('aria-live', 'polite');
    bx.innerHTML = '<a class="gvu-link" href="/productos/"><span class="gvu-img"></span><span class="gvu-body"><span class="gvu-who"></span>' +
      '<span class="gvu-row"><span class="gvu-prod"></span><span class="gvu-price"></span></span>' +
      '<span class="gvu-time"><i></i><span></span></span></span></a>' +
      '<button class="gvu-x" type="button" aria-label="Cerrar">×</button><span class="gvu-bar"></span>';
    var q = function (s) { return bx.querySelector(s); };
    var lk = q('.gvu-link'), ib = q('.gvu-img'), wh = q('.gvu-who'), pd = q('.gvu-prod'), pc = q('.gvu-price'), tt = q('.gvu-time span');
    var ix = Math.floor(Math.random() * LS.length), t = null, off = false;

    function pintar(c) {
      var f = buscar(c.producto), src = c.img || f.img;
      ib.innerHTML = '';
      if (src) {
        var im = document.createElement('img');
        im.alt = c.producto;
        im.onerror = function () { ib.innerHTML = CASA; };
        im.src = src;
        ib.appendChild(im);
      } else { ib.innerHTML = CASA; }
      wh.textContent = '';
      if (DEMO) { wh.textContent = 'EJEMPLO: así se verá una compra'; }
      else {
        wh.appendChild(document.createTextNode(c.nombre + ' de '));
        var b = document.createElement('b'); b.textContent = c.ciudad; wh.appendChild(b);
        wh.appendChild(document.createTextNode(' compró'));
      }
      pd.textContent = c.producto;
      pc.textContent = c.precio ? window.__gvFm(c.precio) : '';
      tt.textContent = DEMO ? 'Ejemplo · no es una venta real' : hace(c.fecha) + ' · ' + TIENDA;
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
    q('.gvu-x').addEventListener('click', function () {
      off = true; clearTimeout(t); bx.classList.remove('on');
      try { sessionStorage.setItem('gvuOff', '1'); } catch (e) {}
    });
    document.body.appendChild(bx);
    t = setTimeout(mostrar, PRIMERA);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();


/* ====== CARRITO · Garvé Home ======
   Mejora el carrito lateral (en todas las páginas):
   - Contador "Tu carrito se guarda por"
   - Aviso de ENVÍO GRATIS a todo el país
   - Reseñas en carrusel (si cargaste)
   - Total + "Iniciá el pago con:" (tarjeta / transferencia) + logos de tarjetas
   Si no puede leer el total del carrito, no toca nada. */
(function () {
  if (window.__gvCart) return;
  window.__gvCart = true;

  var G = window.GV, E = window.__gvEsc, fm = window.__gvFm;
  var CFG = { transf: G.DESC, cuotas: G.CUOTAS, minutos: 15 };
  var KEY = 'gvCartExp';
  var LOGOS_BASE = 'https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/';
  var LOGOS = ['visa', 'mastercard', 'amex', 'ar/tarjeta-naranja', 'nativa', 'ar/cabal', 'mercadopago', 'maestro'];

  var D = document, mo = null, pend = false;

  var css = `
.gvk,.gvk *{box-sizing:border-box}
.gvk{--n:#4f5e44;--nd:#2e3828;--sky:#c8d2b5;--pale:#eef1e6;--line:#dde3d0;--ink:#1d241a;--hl:#f4e3a6;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:var(--ink)}
.gvk-hide{display:none !important}
.js-payment-discount-price-cart-container,.cart-secondary-total-container{display:none !important}
.gvk-more{display:inline-block !important;text-decoration:underline !important;text-underline-offset:5px;text-decoration-thickness:1.5px;font-size:18px !important;font-weight:600 !important;letter-spacing:.01em}
.gvk-top,.gvk-pay{display:block !important;visibility:visible !important}
.gvk-top{display:grid !important;gap:14px;margin:4px 0 18px;width:100%}
.gvk-time{display:flex;align-items:center;justify-content:center;gap:10px;padding:13px 16px;border-radius:12px;background:linear-gradient(135deg,#6b7c5a 0%,#4f5e44 55%,#2e3828 100%);color:#fff;font-size:15px;font-weight:600;line-height:1.1;box-shadow:0 8px 20px rgba(46,56,40,.28)}
.gvk-time svg{flex:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.gvk-time b{font-family:"Fraunces",Georgia,serif;font-weight:700;font-size:26px;letter-spacing:.04em;font-variant-numeric:tabular-nums;line-height:1;color:var(--hl)}
.gvk-time.low{animation:gvkLow 1s ease-in-out infinite}
@keyframes gvkLow{0%,100%{filter:none}50%{filter:brightness(1.18)}}
.gvk-ship{display:flex;align-items:center;gap:12px;padding:13px 16px;border-radius:12px;background:var(--pale);border:1px solid var(--sky);color:var(--nd);font-size:15px;line-height:1.3}
.gvk-ship-ic{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--n);color:#fff}
.gvk-ship-ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.gvk-ship b{font-weight:800}
.gvk-pay{margin:10px 0 18px;width:100%}
.gvk-rate{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin:0 0 10px;font-size:14px;color:#5a6552}
.gvk-rate i{font-style:normal;color:var(--n);letter-spacing:2px;font-size:16px}
.gvk-rate b{color:var(--ink);font-weight:800}
.gvk-rev{width:0;min-width:100%;max-width:100%;contain:inline-size;overflow:hidden;margin:0 0 16px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.gvk-rev-track{display:flex;width:max-content;animation:gvkMarq 70s linear infinite}
.gvk-rev:hover .gvk-rev-track{animation-play-state:paused}
@keyframes gvkMarq{to{transform:translateX(-50%)}}
.gvk-rc{flex:0 0 auto;width:220px;margin-right:10px;padding:12px 14px;background:linear-gradient(180deg,#fff,#f6f8f1);border:1px solid var(--line);border-radius:14px}
.gvk-rc i{display:block;margin-bottom:5px;font-style:normal;color:var(--n);font-size:12px;letter-spacing:2px}
.gvk-rc p{margin:0 0 7px;font-size:13px;line-height:1.4;color:#333;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;white-space:normal}
.gvk-rc b{font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:var(--ink)}
.gvk-total{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:0 0 16px;padding-top:16px;border-top:1px solid var(--line)}
.gvk-total span{font-size:12px;font-weight:700;letter-spacing:.28em;text-transform:uppercase;color:var(--n)}
.gvk-total strong{font-family:"Fraunces",Georgia,serif;font-weight:700;font-size:2.4rem;line-height:1;color:var(--ink)}
.gvk-lab{margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:var(--ink)}
.gvk-opt{display:block;width:100%;margin:0 0 10px;padding:14px 16px 12px;text-align:left;border:2px solid var(--n) !important;border-radius:16px !important;background:#fff !important;color:var(--ink) !important;font-family:inherit;cursor:pointer;line-height:1.2;transition:transform .2s ease,box-shadow .2s ease}
.gvk-opt:hover{transform:translateY(-2px);box-shadow:0 12px 24px rgba(46,56,40,.22)}
.gvk-opt:active{transform:scale(.99)}
.gvk-opt-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.gvk-opt-nm{display:block;font-family:"Fraunces",Georgia,serif;font-weight:700;font-size:1.25rem;letter-spacing:-.005em;line-height:1.1}
.gvk-opt-sb{display:block;margin-top:5px;font-size:13px;line-height:1.35;color:#5a6552}
.gvk-opt-sb b{font-weight:700;color:var(--ink)}
.gvk-opt-pr{flex:none;text-align:right;font-family:"Fraunces",Georgia,serif;font-weight:700;font-size:1.7rem;line-height:1}
.gvk-opt-pr s{display:block;margin-bottom:2px;font-family:"Poppins",sans-serif;font-size:12px;font-weight:500;opacity:.6}
.gvk-opt-go{display:flex;align-items:center;justify-content:space-between;margin-top:11px;padding-top:11px;border-top:1px solid var(--line);font-size:12px;font-weight:800;letter-spacing:.22em;text-transform:uppercase}
.gvk-opt-go svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:transform .25s ease}
.gvk-opt:hover .gvk-opt-go svg{transform:translateX(4px)}
.gvk-tr{background:linear-gradient(135deg,#6b7c5a 0%,#4f5e44 55%,#2e3828 100%) !important;color:#fff !important}
.gvk-tr .gvk-opt-sb{color:rgba(255,255,255,.8)}
.gvk-tr .gvk-opt-sb b{color:#fff}
.gvk-tr .gvk-opt-go{border-color:rgba(255,255,255,.24)}
.gvk-tr .gvk-opt-pr{color:#fff}
.gvk-off{display:inline-block;margin-left:8px;padding:3px 8px;border-radius:6px;background:var(--hl);color:var(--nd);font-family:"Poppins",sans-serif;font-size:12px;font-weight:800;letter-spacing:0;vertical-align:middle}
.gvk-logos{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:14px}
.gvk-logos img{height:26px;width:auto;max-width:48px;padding:3px 6px;border:1px solid var(--line);border-radius:6px;background:#fff;object-fit:contain}
@media(max-width:480px){
  .gvk-time{font-size:13px;padding:12px}.gvk-time b{font-size:23px}
  .gvk-ship{font-size:14px}.gvk-total strong{font-size:2.1rem}
  .gvk-opt-nm{font-size:1.1rem}.gvk-opt-pr{font-size:1.5rem}
}
@media(prefers-reduced-motion:reduce){.gvk-time.low,.gvk-rev-track{animation:none}.gvk-rev{overflow-x:auto}}`;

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

  /* ---------- Contador ---------- */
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
    var els = D.querySelectorAll('[data-gvk-t]');
    if (!els.length) return;
    var r = Math.max(0, expira() - Date.now()), s = Math.ceil(r / 1000);
    var txt = ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + (s % 60)).slice(-2);
    for (var i = 0; i < els.length; i++) {
      if (els[i].textContent !== txt) els[i].textContent = txt;
      var box = els[i].closest('.gvk-time');
      if (box) box.classList.toggle('low', r < 120000);
    }
  }

  /* ---------- Botón original "Iniciar compra" ---------- */
  function textoOk(el) { return /compra|pago|checkout|finalizar/i.test((el.value || el.textContent || '')); }
  function findSubmit() {
    var l = D.querySelectorAll('input[name="go_to_checkout"],button[name="go_to_checkout"],.js-ajax-cart-submit,[data-component="cart.checkout-button"]'), i;
    for (i = 0; i < l.length; i++) {
      if (l[i].closest('.gvk')) continue;
      if (l[i].getAttribute('name') === 'go_to_checkout' || textoOk(l[i])) return l[i];
    }
    l = D.querySelectorAll('input[type=submit],button,a.btn');
    for (i = 0; i < l.length; i++) {
      if (l[i].closest('.gvk')) continue;
      var t = (l[i].value || l[i].textContent || '').trim();
      if (/^(iniciar|finalizar)\s+(la\s+)?compra$/i.test(t)) return l[i];
    }
    return null;
  }
  function getRoot(btn) {
    return btn.closest('#modal-cart,.js-modal-cart,#cart-modal,.js-cart-modal,[role="dialog"],.modal,aside') ||
           btn.closest('form') || (btn.parentElement && btn.parentElement.parentElement) || btn.parentElement;
  }

  /* ---------- Total del carrito ---------- */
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
      if (all[i].closest('.gvk')) continue;
      if (/^total:?$/i.test(own(all[i])) && all[i].parentElement) {
        m = PRICE_RE.exec(all[i].parentElement.textContent || '');
        v = m ? parse(m[1]) : 0;
        if (v > 0) return v;
      }
    }
    return 0;
  }

  /* ---------- Bloques ---------- */
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var CLOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/></svg>';
  var TRUCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 6h12v10h-12z"/><path d="M13.5 9.5h4l3 3V16h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>';

  function buildTop() {
    var d = D.createElement('div');
    d.className = 'gvk gvk-top';
    d.innerHTML =
      '<div class="gvk-time">' + CLOCK + '<span>Tu carrito se guarda por</span><b data-gvk-t>15:00</b></div>' +
      '<div class="gvk-ship"><span class="gvk-ship-ic">' + TRUCK + '</span><span>¡Tenés <b>envío gratis</b> a todo el país en tu compra!</span></div>';
    return d;
  }
  function buildPay() {
    var logos = LOGOS.map(function (n) {
      return '<img src="' + LOGOS_BASE + n + '@2x.png" alt="" loading="lazy" onerror="this.remove()">';
    }).join('');
    var RS = window.__gvRS().slice(0, 8), rvBlock = '';
    if (RS.length) {
      var rv = RS.map(function (r) {
        return '<div class="gvk-rc"><i>★★★★★</i><p>“' + E(r[3]) + '”</p><b>' + E(r[0]) + '</b></div>';
      }).join('');
      var rep = rv;
      while ((rep.match(/gvk-rc/g) || []).length < 5) rep += rv;
      rvBlock =
        '<div class="gvk-rate"><i aria-hidden="true">★★★★★</i><b>' + window.__gvAvg() + '</b><span>· Clientes verificados</span></div>' +
        '<div class="gvk-rev" aria-label="Reseñas de clientes"><div class="gvk-rev-track">' + rep + rep + '</div></div>';
    }
    var d = D.createElement('div');
    d.className = 'gvk gvk-pay';
    d.innerHTML =
      rvBlock +
      '<div class="gvk-total"><span>Total:</span><strong data-gvk="total"></strong></div>' +
      '<p class="gvk-lab">Iniciá el pago con:</p>' +
      '<button type="button" class="gvk-opt gvk-cd" data-gvk-go>' +
        '<span class="gvk-opt-hd"><span><span class="gvk-opt-nm">Pago con tarjeta</span>' +
          '<span class="gvk-opt-sb"><b>' + CFG.cuotas + ' cuotas sin interés</b> de <span data-gvk="cuota"></span></span></span>' +
          '<span class="gvk-opt-pr" data-gvk="card"></span></span>' +
        '<span class="gvk-opt-go">Iniciar compra' + ARROW + '</span></button>' +
      '<button type="button" class="gvk-opt gvk-tr" data-gvk-go>' +
        '<span class="gvk-opt-hd"><span><span class="gvk-opt-nm">Transferencia<span class="gvk-off">-' + CFG.transf + '%</span></span>' +
          '<span class="gvk-opt-sb">Ahorrás <b data-gvk="save"></b> · elegila al pagar</span></span>' +
          '<span class="gvk-opt-pr"><s data-gvk="old"></s><span data-gvk="tr"></span></span></span>' +
        '<span class="gvk-opt-go">Iniciar compra' + ARROW + '</span></button>' +
      '<div class="gvk-logos" aria-label="Medios de pago">' + logos + '</div>';
    return d;
  }
  function setT(box, key, val) {
    var n = box.querySelector('[data-gvk="' + key + '"]');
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

  /* ---------- Ocultar lo original (de forma segura) ---------- */
  function ocultar(el, root, btn) {
    if (el.closest('.gvk') || el.contains(btn) || el.querySelector('img,.gvk,.js-cart-item,.js-ajax-cart-list')) return;
    var t = el, p = el.parentElement;
    if (p && p !== root && !p.contains(btn) && !p.querySelector('img,.gvk,.js-cart-item,.js-ajax-cart-list') &&
        p.children.length <= 3 && (p.textContent || '').length < 120) t = p;
    t.classList.add('gvk-hide');
  }
  function hideOriginals(root, btn) {
    var all = root.querySelectorAll('*'), i, el, t;
    for (i = 0; i < all.length; i++) {
      el = all[i];
      if (el.closest('.gvk') || el.closest('.gvk-hide')) continue;
      t = own(el);
      if (!t || t.length > 140) continue;
      if (/^(sub)?total:?$/i.test(t) || /env[ií]o gratis/i.test(t) || (/transferencia/i.test(t) && /%|off/i.test(t)) || /^o\s*\$\s*[\d.,]+/i.test(t)) ocultar(el, root, btn);
    }
    var bars = root.querySelectorAll('[role="progressbar"],.progress,.progress-bar');
    for (i = 0; i < bars.length; i++) ocultar(bars[i], root, btn);
    var mas = root.querySelectorAll('a,button');
    for (i = 0; i < mas.length; i++) {
      if (/^ver m[aá]s productos$/i.test((mas[i].textContent || '').trim())) mas[i].classList.add('gvk-more');
    }
    btn.classList.add('gvk-hide');
  }
  function reveal(n) {
    while (n && n !== D.body) { n.classList.remove('gvk-hide'); n = n.parentElement; }
  }

  /* ---------- Ubicación ---------- */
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

  /* ---------- Armar todo (se repite cuando cambia el carrito) ---------- */
  function ensure() {
    var btn = findSubmit();
    if (!btn) return;
    var root = getRoot(btn);
    if (!root) return;
    var total = readTotal(root);
    var pay = root.querySelector('.gvk-pay'), top = root.querySelector('.gvk-top');
    if (!(total > 0)) {
      if (pay || top) {
        stop();
        if (pay) pay.remove();
        if (top) top.remove();
        btn.classList.remove('gvk-hide');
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
    st.id = 'gvkStyles';
    st.textContent = css;
    D.head.appendChild(st);

    D.addEventListener('click', function (e) {
      var g = e.target.closest && e.target.closest('[data-gvk-go]');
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
          if (!t || !t.closest || !t.closest('.gvk')) { schedule(); return; }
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


/* ====== SELLO "PÁGINA DISEÑADA POR" · Joaquín Cruz ======
   Va al final del pie de página. Al tocarlo abre tu Instagram. Editá los datos en el bloque DATOS. */
(function () {
  if (window.__gvCredito || document.getElementById('gvCredito')) return;
  window.__gvCredito = true;

  var DATOS = {
    etiqueta: 'Página diseñada por',
    nombre: 'Joaquín Cruz',
    url: 'https://www.instagram.com/joaquincruz.agency/',
    logo: 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/Logotipo%20JC%20con%20cinta%20pu%CC%81rpura%20brillante.png'
  };

  var css = `
.gvx{display:flex;justify-content:center;width:100%;padding:14px 16px 18px;box-sizing:border-box}
.gvx *{box-sizing:border-box;margin:0;padding:0}
.gvx-pill{display:inline-flex;align-items:center;gap:10px;max-width:100%;padding:5px 14px 5px 5px;border-radius:999px;background:#fff;border:1px solid #dfe3e8;box-shadow:0 6px 16px rgba(0,0,0,.16);text-decoration:none !important;color:#16202e !important;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;transition:transform .3s cubic-bezier(.2,.9,.2,1),box-shadow .3s}
.gvx-pill:hover{transform:translateY(-2px);box-shadow:0 10px 22px rgba(0,0,0,.24)}
.gvx-logo{flex:none;width:40px;height:40px;border-radius:50%;overflow:hidden;background:#000}
.gvx-logo img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;border-radius:50%;transform:scale(1.12)}
.gvx-tx{display:flex;flex-direction:column;gap:2px;min-width:0;line-height:1;text-align:left}
.gvx-tx small{font-size:9px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:#7b8490;white-space:nowrap}
.gvx-tx strong{font-size:15px;font-weight:700;letter-spacing:-.01em;color:#16202e;white-space:nowrap}
.gvx-ar{flex:none;width:22px;height:22px;margin-left:2px;border-radius:50%;display:grid;place-items:center;background:#16202e;transition:background .3s}
.gvx-ar svg{width:11px;height:11px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s}
.gvx-pill:hover .gvx-ar{background:#7a3cff}
.gvx-pill:hover .gvx-ar svg{transform:translate(1px,-1px)}
@media(max-width:600px){
  .gvx{padding:10px 14px 16px}
  .gvx-pill{gap:8px;padding:4px 11px 4px 4px}
  .gvx-logo{width:34px;height:34px}
  .gvx-tx small{font-size:8px;letter-spacing:.14em}
  .gvx-tx strong{font-size:13.5px}
  .gvx-ar{width:20px;height:20px}.gvx-ar svg{width:10px;height:10px}
}
@media(prefers-reduced-motion:reduce){.gvx-pill,.gvx-ar,.gvx-ar svg{transition:none}}`;

  var FLECHA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';

  var wrap = document.createElement('div');
  wrap.className = 'gvx';
  wrap.id = 'gvCredito';
  wrap.innerHTML =
    '<a class="gvx-pill" href="' + DATOS.url + '" target="_blank" rel="noopener" aria-label="' + DATOS.etiqueta + ' ' + DATOS.nombre + ' (abre Instagram)">' +
      '<span class="gvx-logo"><img src="' + DATOS.logo + '" alt="Logo ' + DATOS.nombre + '" loading="lazy"></span>' +
      '<span class="gvx-tx"><small>' + DATOS.etiqueta + '</small><strong>' + DATOS.nombre + '</strong></span>' +
      '<span class="gvx-ar">' + FLECHA + '</span>' +
    '</a>';

  function ubicar() {
    var foot = document.querySelector('footer.js-footer, .js-footer, footer#footer, #footer, footer');
    var destino = foot || document.body;
    if (destino.lastElementChild !== wrap) destino.appendChild(wrap);
  }
  function iniciar() {
    var st = document.createElement('style');
    st.id = 'gvxStyles';
    st.textContent = css;
    document.head.appendChild(st);
    ubicar();
    var n = 0, t = setInterval(function () { ubicar(); if (++n > 20) clearInterval(t); }, 400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
