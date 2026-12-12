/* ====== DESCUENTO POR TRANSFERENCIA · UN SOLO LUGAR ======
   Cambiá este número y se actualiza en TODA la tienda
   (anuncios, beneficios, tarjetas, producto, carrito, preguntas frecuentes y reseñas).
   IMPORTANTE: tiene que ser el mismo % que configuraste en Tienda Nube
   (Configuración > Medios de pago > Transferencia). */
window.SB_DESC = 15;

/* ====== ENVÍO GRATIS · UN SOLO LUGAR ======
   Monto mínimo (en pesos) para envío gratis. Cambiá solo este número.
   IMPORTANTE: tiene que coincidir con lo configurado en Tienda Nube
   (Configuración > Envíos > Envío gratis). */
window.SB_ENVIO = 100000;
window.SB_ENVIO_TXT = '$' + String(window.SB_ENVIO).replace(/\B(?=(\d{3})+(?!\d))/g, '.');


/* ====== BANNER SIMONE SHOES · Tienda Nube ======
   Se inserta solo en el inicio, arriba del slider / secciones.
   En las demás páginas no hace nada. */
(function () {
  if (window.__sbBanner || document.getElementById('sbBanner')) return;
  window.__sbBanner = true;

  /* ---------- Solo en el inicio ---------- */
  var path = location.pathname.replace(/\/+$/, '');
  var esInicio = path === '' || /^\/[a-z]{2}(-[a-z]{2})?$/i.test(path);
  if (!esInicio) return;

  /* ---------- Imágenes ---------- */
  var IMG = {
    logo: 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/Logo%20de%20Simone%20Shoes%20con%20letras%20curvadas.png',
    foto: 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/imgi_16_799263768_17943080322342260_6280568601188949525_n.jpg',
    nike: 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/Zapatillas%20Nike%20grises%20aisladas.png',
    vansMarron: 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/Zapatillas%20Vans%20marro%CC%81n%20y%20beige.png',
    vansNegras: 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/Zapatillas%20Vans%20negras%20sobrepuestas.png'
  };

  /* ---------- Textos (editables) ---------- */
  var TXT = {
    palabra: 'SIMONE',
    usuario: 'simoneshoes',
    sub: 'Calzado · Nuevos ingresos',
    likes: '1.284',
    caption: 'Nuevos ingresos. Zapatillas que no pasan desapercibidas 🔥'
  };

  /* ---------- CSS ---------- */
  var css = `
.sb{
  --sb-navy:#2f4058;
  --sb-blue:#0b5fe0;
  --sb-sky:#b5d8f7;
  --sb-bg:#eaf3fb;
  --sb-rot:-14deg;
  position:relative; overflow:hidden; width:100%;
  background:var(--sb-bg);
  aspect-ratio:16/7.2;
  container-type:inline-size;
  isolation:isolate;
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;
}
.sb *{box-sizing:border-box;margin:0;padding:0}
.sb img{display:block;max-width:100%;user-select:none;-webkit-user-drag:none}

.sb-text{
  position:absolute; left:0; right:0; top:50%;
  transform:translateY(-47%) skewX(-6deg);
  display:flex; justify-content:center;
  font-family:"Anton","Bebas Neue",Impact,sans-serif;
  font-size:28cqw; line-height:.8; color:var(--sb-navy);
  letter-spacing:.005em; z-index:1; pointer-events:none;
}
.sb-text span{
  display:inline-block; opacity:0; transform:translateY(30%);
  animation:sbLetter .9s cubic-bezier(.2,.9,.2,1) forwards;
  animation-delay:calc(var(--i)*.09s + .1s);
}
@keyframes sbLetter{to{opacity:1;transform:none}}

.sb-card{
  position:absolute; left:50%; top:8.5%;
  width:24.3cqw; transform:translateX(-50%);
  font-size:.95cqw; background:#fff; border-radius:2em;
  box-shadow:0 2.5em 6em rgba(47,64,88,.25);
  z-index:2; overflow:hidden;
  opacity:0; animation:sbCard .9s .25s cubic-bezier(.2,.9,.2,1) forwards;
}
@keyframes sbCard{from{opacity:0;transform:translateX(-50%) translateY(6%)}to{opacity:1;transform:translateX(-50%)}}
.sb-ph{display:flex;align-items:center;gap:1em;padding:1.3em 1.5em;height:4em}
.sb-av{width:2.9em;height:2.9em;border-radius:50%;background:var(--sb-navy);border:.22em solid var(--sb-sky);padding:.35em;flex:none;display:grid;place-items:center}
.sb-av img{width:100%}
.sb-ph b{display:block;font-size:1.15em;color:#111;line-height:1.15}
.sb-ph small{font-size:1em;color:#666}
.sb-dots{margin-left:auto;color:#111;letter-spacing:.1em;font-size:1.3em}
.sb-foto{aspect-ratio:1/.99;overflow:hidden;background:#ddd}
.sb-foto img{width:100%;height:100%;object-fit:cover}
.sb-acc{display:flex;align-items:center;gap:1.1em;padding:1.1em 1.5em .4em}
.sb-acc svg{width:2.1em;height:2.1em;fill:none;stroke:#111;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}
.sb-acc svg.on{fill:var(--sb-blue);stroke:var(--sb-blue);animation:sbBeat 1.8s ease-in-out infinite}
.sb-acc svg.sb-sv{margin-left:auto}
@keyframes sbBeat{0%,100%{transform:scale(1)}14%{transform:scale(1.22)}28%{transform:scale(1)}42%{transform:scale(1.14)}70%{transform:scale(1)}}
.sb-likes{padding:.4em 1.5em;font-size:1.1em;color:#111}
.sb-cap{padding:.2em 1.5em 1.6em;font-size:1.1em;line-height:1.4;color:#111}

/* Zapatilla que sobresale de la card */
.sb-hero{
  position:absolute; left:50cqw; top:3cqw; width:22cqw; z-index:3; pointer-events:none;
  opacity:0; animation:sbHeroIn 1.1s .5s cubic-bezier(.2,.9,.2,1) forwards;
}
.sb-hero img{
  width:100%; transform:rotate(var(--sb-rot));
  filter:drop-shadow(0 3cqw 3cqw rgba(0,0,0,.28));
  animation:sbFloatHero 6s ease-in-out 1.6s infinite;
}
@keyframes sbHeroIn{from{opacity:0;transform:translateY(-14%)}to{opacity:1;transform:none}}
@keyframes sbFloatHero{0%,100%{transform:rotate(var(--sb-rot)) translateY(0)}50%{transform:rotate(calc(var(--sb-rot) + 2.5deg)) translateY(-1.2cqw)}}

/* Productos flotando */
.sb-fl{position:absolute;z-index:1;pointer-events:none;opacity:0;animation:sbPop .8s cubic-bezier(.2,.9,.2,1) forwards;animation-delay:calc(var(--d)*1s + .6s)}
.sb-fl > div{animation:sbFloat var(--t,5s) ease-in-out calc(var(--d)*1s + 1.4s) infinite}
.sb-fl img{width:100%;filter:drop-shadow(0 1.2cqw 1.2cqw rgba(0,0,0,.2))}
@keyframes sbPop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}
@keyframes sbFloat{0%,100%{transform:translateY(0) rotate(var(--r1,-3deg))}50%{transform:translateY(-1.4cqw) rotate(var(--r2,3deg))}}

.sb-marron{left:7cqw;top:7cqw;width:17cqw;--d:.0;--t:5s;--r1:-4deg;--r2:3deg}
.sb-negras{right:9cqw;bottom:4cqw;width:19cqw;--d:.2;--t:5.6s;--r1:4deg;--r2:-4deg}

/* Logo con halo difuminado para que se vea bien */
.sb-logo{left:8cqw;bottom:5cqw;width:11cqw;--d:.4;--t:4s;--r1:-2deg;--r2:2deg}
.sb-logo::before{
  content:"";position:absolute;inset:-30%;z-index:-1;border-radius:50%;
  background:radial-gradient(closest-side,rgba(47,64,88,.95) 0%,rgba(47,64,88,.8) 55%,rgba(47,64,88,0) 100%);
  filter:blur(8px);
}

.sb-px{translate:var(--px,0cqw) var(--py,0cqw);transition:translate .25s ease-out;will-change:translate}

@media (max-width:700px){
  .sb{aspect-ratio:4/5.1}
  .sb-text{font-size:30cqw;top:46%}
  .sb-card{width:64cqw;top:11cqw;font-size:2.55cqw}
  .sb-hero{left:44cqw;top:0cqw;width:48cqw}
  .sb-marron{left:2cqw;top:3cqw;width:30cqw}
  .sb-negras{right:2cqw;bottom:2cqw;width:34cqw}
  .sb-logo{left:4cqw;bottom:2cqw;width:20cqw}
}
@media (prefers-reduced-motion:reduce){
  .sb *{animation-duration:.01s!important;animation-iteration-count:1!important}
}`;

  /* ---------- HTML ---------- */
  var letras = TXT.palabra.split('').map(function (l, i) {
    return '<span style="--i:' + i + '">' + l + '</span>';
  }).join('');

  var html = `
<div class="sb-text sb-px" data-depth="0.4" aria-label="${TXT.palabra}">${letras}</div>

<div class="sb-fl sb-marron sb-px" data-depth="1.2"><div><img src="${IMG.vansMarron}" alt=""></div></div>
<div class="sb-fl sb-negras sb-px" data-depth="1.4"><div><img src="${IMG.vansNegras}" alt=""></div></div>
<div class="sb-fl sb-logo sb-px" data-depth="1.0"><div><img src="${IMG.logo}" alt="Simone Shoes"></div></div>

<article class="sb-card sb-px" data-depth="0.6">
  <div class="sb-ph">
    <span class="sb-av"><img src="${IMG.logo}" alt=""></span>
    <div><b>${TXT.usuario}</b><small>${TXT.sub}</small></div>
    <span class="sb-dots">···</span>
  </div>
  <div class="sb-foto"><img src="${IMG.foto}" alt=""></div>
  <div class="sb-acc">
    <svg class="on" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-10-9.3C.3 8.4 2.2 4.5 6 4.5c2.2 0 3.6 1.2 6 3.7 2.4-2.5 3.8-3.7 6-3.7 3.8 0 5.7 3.9 4 7.2C19.5 16.4 12 21 12 21z"/></svg>
    <svg viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.4A8.5 8.5 0 1 1 21 11.5z"/></svg>
    <svg viewBox="0 0 24 24"><path d="M22 3L9.5 13M22 3l-7 18-3.5-8L3 9.5z"/></svg>
    <svg class="sb-sv" viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1z"/></svg>
  </div>
  <div class="sb-likes">Les gusta a <b>${TXT.likes}</b> personas</div>
  <div class="sb-cap"><b>${TXT.usuario}</b> ${TXT.caption}</div>
</article>

<div class="sb-hero sb-px" data-depth="1.8">
  <img src="${IMG.nike}" alt="Zapatillas Nike">
</div>`;

  /* ---------- Fuente + estilos ---------- */
  var head = document.head;
  [['preconnect', 'https://fonts.googleapis.com'], ['preconnect', 'https://fonts.gstatic.com']].forEach(function (p) {
    var l = document.createElement('link');
    l.rel = p[0]; l.href = p[1];
    if (p[1].indexOf('gstatic') > -1) l.crossOrigin = 'anonymous';
    head.appendChild(l);
  });
  var font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Anton&display=swap';
  head.appendChild(font);

  var st = document.createElement('style');
  st.id = 'sbStyles';
  st.textContent = css;
  head.appendChild(st);

  /* ---------- Crear sección ---------- */
  var sec = document.createElement('section');
  sec.className = 'sb';
  sec.id = 'sbBanner';
  sec.setAttribute('aria-label', 'Banner Simone Shoes');
  sec.innerHTML = html;

  /* ---------- Ubicar arriba del inicio ---------- */
  function ubicar() {
    var selectores = [
      '.js-home-main-slider', '.js-home-slider', '.js-main-slider', '.section-slider-home',
      '.section-banner-home', '.js-home-banners', '.home-slider', '.main-slider',
      '.section-home-slider', '[data-store="home-slider"]', '[data-store="home-banner"]',
      '.swiper-container', '.swiper'
    ];
    var banner = null;
    for (var i = 0; i < selectores.length; i++) {
      banner = document.querySelector(selectores[i]);
      if (banner && !sec.contains(banner)) break;
      banner = null;
    }

    if (banner) {
      var el = banner;
      while (el.parentElement && !/^(MAIN|BODY)$/.test(el.parentElement.tagName) &&
             !el.parentElement.matches('#content, .js-home-sections-container, .js-content')) {
        el = el.parentElement;
      }
      var prev = el.previousElementSibling;
      while (prev && (prev.id === 'sbBeneficios' || prev.id === 'sbCategorias')) prev = prev.previousElementSibling;
      if (prev !== sec) el.insertAdjacentElement('beforebegin', sec);
    } else {
      var cont = document.querySelector('.js-home-sections-container, #content, .js-content, main');
      if (!cont) return;
      if (cont.firstElementChild !== sec) cont.insertBefore(sec, cont.firstChild);
    }
  }

  function arrancar() {
    ubicar();
    var n = 0, t = setInterval(function () { ubicar(); if (++n > 25) clearInterval(t); }, 300);
    initParallax();
  }

  /* ---------- Parallax con mouse (solo desktop) ---------- */
  function initParallax() {
    if (window.matchMedia('(pointer:coarse)').matches ||
        window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var els = sec.querySelectorAll('.sb-px');
    sec.addEventListener('mousemove', function (e) {
      var r = sec.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      els.forEach(function (el) {
        var d = parseFloat(el.dataset.depth || 1);
        el.style.setProperty('--px', (-x * d * 1.2).toFixed(2) + 'cqw');
        el.style.setProperty('--py', (-y * d * 1.2).toFixed(2) + 'cqw');
      });
    });
    sec.addEventListener('mouseleave', function () {
      els.forEach(function (el) { el.style.setProperty('--px', '0cqw'); el.style.setProperty('--py', '0cqw'); });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', arrancar);
  } else { arrancar(); }
})();


/* ====== BENEFICIOS SIMONE SHOES · carrusel infinito ======
   Se ubica justo debajo del banner. Solo en el inicio. */
(function () {
  if (window.__sbBeneficios || document.getElementById('sbBeneficios')) return;
  window.__sbBeneficios = true;

  var path = location.pathname.replace(/\/+$/, '');
  var esInicio = path === '' || /^\/[a-z]{2}(-[a-z]{2})?$/i.test(path);
  if (!esInicio) return;

  /* ---------- Beneficios (editables) ---------- */
  var ITEMS = [
    { icon: 'truck',  t: 'Envío gratis desde ' + window.SB_ENVIO_TXT,  s: 'Llevamos tu pedido hasta tu casa' },
    { icon: 'card',   t: '3 cuotas sin interés',        s: 'Pagá en cuotas, sin recargo' },
    { icon: 'tag',    t: window.SB_DESC + '% OFF transferencia', s: 'Pagando por transferencia bancaria', hot: true },
    { icon: 'chat',   t: 'Atención personalizada',      s: 'Te asesoramos antes y después' },
    { icon: 'shield', t: 'Compra segura',               s: 'Tus datos siempre protegidos' }
  ];

  var ICONS = {
    truck:  '<path d="M1.5 6h12v10h-12z"/><path d="M13.5 9.5h4l3 3V16h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    card:   '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
    tag:    '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
    chat:   '<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.4A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'
  };

  /* ---------- CSS ---------- */
  var css = `
.sbn{
  --n:#2f4058; --blue:#0b5fe0; --line:#dce7f2;
  position:relative; width:100%; overflow:hidden; background:#fff;
  border-bottom:1px solid var(--line);
  font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;
}
.sbn *{box-sizing:border-box;margin:0;padding:0}
.sbn-view{
  overflow:hidden; padding:30px 0;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);
          mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);
}
.sbn-track{display:flex; width:max-content; will-change:transform}
.sbn-on .sbn-track{animation:sbnMove var(--dur,40s) linear infinite}
.sbn:hover .sbn-track{animation-play-state:paused}
.sbn-grp{display:flex; flex:none}
@keyframes sbnMove{to{transform:translate3d(calc(var(--gw,0px) * -1),0,0)}}

.sbn-item{
  display:flex; align-items:center; gap:18px; flex:none;
  padding:6px 48px; border-right:1px solid var(--line);
}
.sbn-ico{
  flex:none; width:58px; height:58px; border-radius:50%;
  display:grid; place-items:center; background:#fff; color:var(--n);
  border:1px solid var(--line);
  transition:background .3s ease,color .3s ease,border-color .3s ease,transform .3s ease;
}
.sbn-ico svg{
  width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.6;
  stroke-linecap:round;stroke-linejoin:round;
  animation:sbnBob 3.4s ease-in-out infinite; animation-delay:var(--sd,0s);
}
@keyframes sbnBob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-2px) rotate(-5deg)}}
.sbn-item:hover .sbn-ico{background:var(--n);color:#fff;border-color:var(--n);transform:scale(1.06)}
.sbn-hot .sbn-ico{color:var(--blue);border-color:rgba(11,95,224,.45)}
.sbn-hot:hover .sbn-ico{background:var(--blue);border-color:var(--blue);color:#fff}

.sbn-t{
  display:block; font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif; font-weight:400;
  text-transform:uppercase; font-size:25px; line-height:1.05; letter-spacing:.012em;
  color:#16202e; white-space:nowrap;
}
.sbn-t::after{
  content:""; display:block; width:28px; height:3px; margin:8px 0 9px;
  background:var(--blue); border-radius:2px; transition:width .35s ease;
}
.sbn-item:hover .sbn-t::after{width:56px}
.sbn-s{display:block; font-size:14.5px; line-height:1.35; color:#6b7684; white-space:nowrap}

@media (max-width:700px){
  .sbn-view{padding:14px 0}
  .sbn-item{gap:12px;padding:4px 26px}
  .sbn-ico{width:42px;height:42px}
  .sbn-ico svg{width:20px;height:20px}
  .sbn-t{font-size:18px}
  .sbn-t::after{width:22px;height:2.5px;margin:5px 0 6px}
  .sbn-s{font-size:12px}
}
@media (prefers-reduced-motion:reduce){
  .sbn-on .sbn-track{animation:none}
  .sbn-view{overflow-x:auto}
  .sbn-ico svg{animation:none}
}`;

  /* ---------- HTML ---------- */
  function item(it, i) {
    return '<div class="sbn-item' + (it.hot ? ' sbn-hot' : '') + '" style="--sd:' + (i * 0.7) + 's">' +
      '<span class="sbn-ico"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[it.icon] + '</svg></span>' +
      '<span><b class="sbn-t">' + it.t + '</b><span class="sbn-s">' + it.s + '</span></span>' +
    '</div>';
  }

  var head = document.head;
  var font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Poppins:wght@400;600&display=swap';
  head.appendChild(font);

  var st = document.createElement('style');
  st.id = 'sbnStyles';
  st.textContent = css;
  head.appendChild(st);

  var ben = document.createElement('section');
  ben.className = 'sbn';
  ben.id = 'sbBeneficios';
  ben.setAttribute('aria-label', 'Beneficios de Simone Shoes');
  ben.innerHTML = '<div class="sbn-view"><div class="sbn-track"><div class="sbn-grp">' +
    ITEMS.map(item).join('') + '</div></div></div>';

  var view = ben.querySelector('.sbn-view');
  var track = ben.querySelector('.sbn-track');

  /* ---------- Loop infinito: sin reiniciar la animación ---------- */
  var gwActual = 0;
  function armar() {
    var g = track.querySelector('.sbn-grp');
    var gw = Math.round(g.getBoundingClientRect().width);
    if (!gw) return;
    var necesarias = Math.ceil(view.clientWidth / gw) + 1;
    var hay = track.querySelectorAll('.sbn-grp[data-c]').length;
    while (hay < necesarias) {
      var c = g.cloneNode(true);
      c.setAttribute('data-c', '1');
      c.setAttribute('aria-hidden', 'true');
      track.appendChild(c);
      hay++;
    }
    while (hay > necesarias) { track.lastElementChild.remove(); hay--; }
    if (gw !== gwActual) {
      gwActual = gw;
      ben.style.setProperty('--gw', gw + 'px');
      ben.style.setProperty('--dur', (gw / 45).toFixed(1) + 's'); /* 45 px/seg: subí el número para ir más rápido */
    }
  }

  /* ---------- Ubicar justo debajo del banner ---------- */
  function ubicar() {
    var sec = document.getElementById('sbBanner');
    if (!sec) return false;
    if (ben.previousElementSibling !== sec) sec.insertAdjacentElement('afterend', ben);
    return true;
  }

  /* ---------- Arrancar cuando las fuentes ya cargaron (evita saltos) ---------- */
  var iniciado = false;
  function iniciar() {
    if (iniciado) return;
    iniciado = true;
    armar();
    ben.classList.add('sbn-on');
  }
  function alCargarFuentes() {
    if (document.fonts && document.fonts.load) {
      Promise.all([document.fonts.load('25px Anton'), document.fonts.load('14px Poppins')]).then(iniciar, iniciar);
    } else { iniciar(); }
  }

  function arrancar() {
    var n = 0;
    var t = setInterval(function () {
      ubicar();
      if (++n > 40) clearInterval(t);
    }, 250);
    font.onload = alCargarFuentes;
    setTimeout(iniciar, 2500); /* por si las fuentes tardan */
    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (iniciado) armar(); }, 200); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', arrancar);
  } else { arrancar(); }
})();


/* ====== CATEGORÍAS (MARCAS) SIMONE SHOES ======
   Se ubica justo debajo de los beneficios. Solo en el inicio. */
(function () {
  if (window.__sbCats || document.getElementById('sbCategorias')) return;
  window.__sbCats = true;

  var path = location.pathname.replace(/\/+$/, '');
  var esInicio = path === '' || /^\/[a-z]{2}(-[a-z]{2})?$/i.test(path);
  if (!esInicio) return;

  /* ---------- Marcas (editables) ----------
     url: link de cada categoría de la tienda. Al tocar la imagen se abre esa categoría. */
  var R2 = 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/';
  var CATS = [
    { n: 'Adidas',      img: 'Logotipo%20Adidas%20sobre%20ondas%20azules.png',         url: 'https://simoneshoes5.mitiendanube.com/adidas-1y7dm' },
    { n: 'New Balance', img: 'Logotipo%20New%20Balance%20sobre%20fondo%20azul.png',    url: 'https://simoneshoes5.mitiendanube.com/new-balance-12jvl' },
    { n: 'Nike',        img: 'Logotipo%20Nike%20sobre%20ondas%20azules.png',           url: 'https://simoneshoes5.mitiendanube.com/nike-xp2qa' },
    { n: 'Puma',        img: 'Logotipo%20Puma%20en%20azul%20degradado.png',            url: 'https://simoneshoes5.mitiendanube.com/puma-qtgdk' },
    { n: 'Vans',        img: 'Logotipo%20VANS%C2%AE%20sobre%20ondas%20azules.png',     url: 'https://simoneshoes5.mitiendanube.com/vans-dqnv2' },
    { n: 'Jordan',      img: 'Silueta%20Jumpman%20sobre%20ondas%20azules.png',         url: 'https://simoneshoes5.mitiendanube.com/jordan-1yg28' },
    { n: 'Gorras',      img: 'Gorra%20negra%20sobre%20ondas%20azules.png',             url: 'https://simoneshoes5.mitiendanube.com/gorras-14imp' }
  ];

  /* ---------- CSS ---------- */
  var css = `
.sbc{
  --n:#2f4058; --blue:#0b5fe0; --sky:#b5d8f7; --line:#dce7f2;
  position:relative; width:100%; overflow:hidden; isolation:isolate;
  padding:46px 0 54px;
  background:linear-gradient(180deg,#f5f9fd 0%,#eaf3fb 100%);
  font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;
}
.sbc *{box-sizing:border-box;margin:0;padding:0}
.sbc::before,.sbc::after{content:"";position:absolute;z-index:-1;border-radius:50%;pointer-events:none}
.sbc::before{width:420px;height:420px;left:-140px;top:-120px;background:radial-gradient(circle,rgba(181,216,247,.55),transparent 70%)}
.sbc::after{width:520px;height:520px;right:-180px;bottom:-200px;background:radial-gradient(circle,rgba(181,216,247,.5),transparent 70%)}
.sbc-wrap{max-width:1200px;margin:0 auto;padding:0 4.4%}

.sbc-head{text-align:center;margin-bottom:38px}
.sbc-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.68rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#7b8898;margin-bottom:.8rem}
.sbc-tag i{display:inline-block;width:2.2rem;height:2px;background:var(--sky)}
.sbc-title{
  position:relative;display:inline-block;padding-bottom:16px;
  font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;
  font-size:clamp(2.1rem,4.6vw,3.3rem);line-height:1.02;letter-spacing:.01em;text-transform:uppercase;color:#16202e;
}
.sbc-title em{font-style:normal;color:var(--blue)}
.sbc-title::after{content:"";position:absolute;left:50%;bottom:0;width:0;height:4px;border-radius:4px;background:var(--blue);transform:translateX(-50%);transition:width .9s cubic-bezier(.2,.9,.2,1) .4s}
.sbc.in .sbc-title::after{width:64px}
.sbc-sub{margin-top:12px;font-size:.95rem;line-height:1.5;color:#6b7684}

.sbc-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:20px}
.sbc-item{
  display:flex;flex-direction:column;align-items:center;gap:16px;text-decoration:none!important;
  opacity:0;transform:translateY(28px);
  transition:opacity .7s ease var(--d,0s),transform .7s cubic-bezier(.2,.9,.2,1) var(--d,0s);
}
.sbc.in .sbc-item{opacity:1;transform:none}
.sbc.in .sbc-item:hover{transform:translateY(-8px);transition-delay:0s}

.sbc-ring{
  position:relative;width:100%;aspect-ratio:1;border-radius:50%;
  box-shadow:0 14px 28px rgba(47,64,88,.2);
  animation:sbcFloat 5.5s ease-in-out infinite;animation-delay:var(--f,0s);
}
.sbc-ring::before{
  content:"";position:absolute;inset:0;border-radius:50%;
  background:conic-gradient(from 0deg,var(--sky),var(--blue),var(--sky),#8fc2f0,var(--sky));
  animation:sbcSpin 5s linear infinite;animation-play-state:paused;
}
.sbc-item:hover .sbc-ring::before{animation-play-state:running}
.sbc-circ{
  position:absolute;inset:5px;border-radius:50%;overflow:hidden;background:var(--n);
  border:4px solid #fff;
}
.sbc-circ img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform .8s cubic-bezier(.2,.9,.2,1)}
.sbc-item:hover .sbc-circ img{transform:scale(1.1)}
@keyframes sbcFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes sbcSpin{to{transform:rotate(360deg)}}

.sbc-name{
  position:relative;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;
  font-size:1.35rem;line-height:1;letter-spacing:.04em;text-transform:uppercase;color:#16202e;text-align:center;
  padding-bottom:9px;
}
.sbc-name::after{content:"";position:absolute;left:50%;bottom:0;width:22px;height:3px;border-radius:3px;background:var(--blue);transform:translateX(-50%);transition:width .35s ease}
.sbc-item:hover .sbc-name::after{width:48px}

@media(max-width:1000px){
  .sbc-grid{grid-template-columns:repeat(3,1fr);gap:26px 18px}
  .sbc-item:last-child:nth-child(3n+1){grid-column:2}
}
@media(max-width:700px){
  .sbc{padding:32px 0 38px}
  .sbc-wrap{padding:0 6%}
  .sbc-head{margin-bottom:26px}
  .sbc-tag{font-size:.6rem;letter-spacing:.24em}
  .sbc-tag i{width:1.5rem}
  .sbc-sub{font-size:.85rem}
  .sbc-grid{gap:22px 14px}
  .sbc-ring{box-shadow:0 8px 16px rgba(47,64,88,.2)}
  .sbc-circ{inset:4px;border-width:3px}
  .sbc-item{gap:11px}
  .sbc-name{font-size:1rem;padding-bottom:7px}
  .sbc-name::after{width:18px;height:2.5px}
}
@media(prefers-reduced-motion:reduce){
  .sbc-item{opacity:1;transform:none;transition:none}
  .sbc-ring,.sbc-ring::before{animation:none}
  .sbc-title::after{width:64px;transition:none}
}`;

  /* ---------- HTML ---------- */
  var items = CATS.map(function (c, i) {
    return '<a class="sbc-item" href="' + c.url + '" aria-label="Ver productos ' + c.n + '" style="--d:' + (i * 0.08).toFixed(2) + 's;--f:' + (i * 0.6).toFixed(1) + 's">' +
      '<span class="sbc-ring"><span class="sbc-circ"><img src="' + R2 + c.img + '" alt="' + c.n + '" loading="lazy"></span></span>' +
      '<span class="sbc-name">' + c.n + '</span></a>';
  }).join('');

  var sec = document.createElement('section');
  sec.className = 'sbc';
  sec.id = 'sbCategorias';
  sec.setAttribute('aria-label', 'Categorías por marca');
  sec.innerHTML =
    '<div class="sbc-wrap">' +
      '<div class="sbc-head"><span class="sbc-tag"><i></i>Categorías<i></i></span><br>' +
      '<h2 class="sbc-title">Elegí tu <em>marca</em></h2>' +
      '<p class="sbc-sub">Encontrá tus zapatillas favoritas</p></div>' +
      '<div class="sbc-grid">' + items + '</div>' +
    '</div>';

  /* ---------- Estilos y fuentes ---------- */
  var head = document.head;
  if (!document.querySelector('link[href*="family=Anton"]') || !document.querySelector('link[href*="family=Poppins"]')) {
    var f = document.createElement('link');
    f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Poppins:wght@400;600&display=swap';
    head.appendChild(f);
  }
  var st = document.createElement('style');
  st.id = 'sbcStyles';
  st.textContent = css;
  head.appendChild(st);

  /* ---------- Aparecer al hacer scroll ---------- */
  function mostrar() { sec.classList.add('in'); }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      if (es[es.length - 1].isIntersecting) { io.disconnect(); mostrar(); }
    }, { threshold: 0.12 });
    io.observe(sec);
  } else { mostrar(); }

  /* ---------- Ubicar justo debajo de los beneficios ---------- */
  function ubicar() {
    var ben = document.getElementById('sbBeneficios');
    if (!ben) return;
    if (ben.nextElementSibling !== sec) ben.insertAdjacentElement('afterend', sec);
  }
  function arrancar() {
    ubicar();
    var n = 0, t = setInterval(function () { ubicar(); if (++n > 40) clearInterval(t); }, 250);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
})();


/* ====== REDES SOCIALES SIMONE SHOES · Instagram + TikTok ======
   Se ubica justo debajo de los productos destacados. Solo en el inicio.
   Los contadores suben solos hasta el número final cuando la sección aparece en pantalla. */
(function () {
  if (window.__sbSocial || document.getElementById('sbSocial')) return;
  window.__sbSocial = true;

  var path = location.pathname.replace(/\/+$/, '');
  var esInicio = path === '' || /^\/[a-z]{2}(-[a-z]{2})?$/i.test(path);
  if (!esInicio) return;

  /* ---------- Datos (editables) ---------- */
  var IG = { user: '@simoneshoesss', url: 'https://www.instagram.com/simoneshoesss/', seguidores: 2740 };
  var TT = { user: '@simoneshoesss', url: 'https://www.tiktok.com/@simoneshoesss',    seguidores: 8870 };
  var CINTA = ['@simoneshoesss', 'Seguinos', 'Nuevos ingresos', 'Envío gratis desde ' + window.SB_ENVIO_TXT, 'Simone Shoes'];

  var reducido = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- CSS ---------- */
  var css = `
.sso{
  --p:0; --n:#2f4058; --blue:#0b5fe0; --sky:#b5d8f7;
  position:relative; overflow:hidden; isolation:isolate; padding:66px 0 0;
  background:linear-gradient(160deg,#3b506d 0%,#2f4058 45%,#243247 100%); color:#fff;
  font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;
}
.sso *{box-sizing:border-box;margin:0;padding:0}
.sso-bg{position:absolute;inset:0;z-index:-1;pointer-events:none}
.sso-bg i{position:absolute;border-radius:50%;will-change:transform}
.sso-b1{width:460px;height:460px;left:-150px;top:-120px;background:radial-gradient(circle,rgba(181,216,247,.3),transparent 70%);transform:translate3d(0,calc(var(--p)*-60px),0)}
.sso-b2{width:560px;height:560px;right:-190px;bottom:-190px;background:radial-gradient(circle,rgba(11,95,224,.4),transparent 70%);transform:translate3d(0,calc(var(--p)*70px),0)}
.sso-wrap{position:relative;max-width:1200px;margin:0 auto;padding:0 4.4% 58px}

.sso-head{text-align:center;max-width:640px;margin:0 auto 40px}
.sso-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.68rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:var(--sky);margin-bottom:.8rem}
.sso-tag i{display:inline-block;width:2.2rem;height:2px;background:var(--sky)}
.sso-title{
  position:relative;display:inline-block;padding-bottom:16px;
  font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;
  font-size:clamp(2.1rem,4.8vw,3.4rem);line-height:1.02;letter-spacing:.01em;text-transform:uppercase;color:#fff;
}
.sso-title em{font-style:normal;color:var(--sky)}
.sso-title::after{content:"";position:absolute;left:50%;bottom:0;width:0;height:4px;border-radius:4px;background:linear-gradient(90deg,var(--sky),var(--blue));transform:translateX(-50%);transition:width 1s cubic-bezier(.2,.9,.2,1) .5s}
.sso-head.vis .sso-title::after{width:70px}
.sso-sub{margin-top:12px;font-size:.98rem;line-height:1.55;color:rgba(255,255,255,.72)}

.sso-rv{opacity:0;transform:translateY(42px);transition:opacity .9s ease var(--d,0s),transform .9s cubic-bezier(.2,.9,.2,1) var(--d,0s)}
.sso-rv.l{transform:translateX(-64px)}
.sso-rv.r{transform:translateX(64px)}
.sso-rv.vis{opacity:1;transform:none}

.sso-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.sso-grid>article{display:flex}
.sso-box{
  position:relative;width:100%;overflow:hidden;isolation:isolate;border-radius:26px;
  padding:34px 34px 30px;min-height:390px;display:flex;flex-direction:column;gap:14px;
  text-decoration:none!important;transition:transform .4s cubic-bezier(.2,.9,.2,1),box-shadow .4s;
}
.sso-box:hover{transform:translateY(-7px)}
.sso-ig{background:linear-gradient(145deg,#e6f3fe,#a6cff2);color:#16202e!important;box-shadow:0 20px 44px rgba(8,16,28,.38)}
.sso-ig:hover{box-shadow:0 28px 56px rgba(8,16,28,.5)}
.sso-tt{background:linear-gradient(150deg,#1d2a3c,#0f1722);color:#fff!important;border:1px solid rgba(181,216,247,.2);box-shadow:0 20px 44px rgba(8,16,28,.45)}
.sso-tt:hover{box-shadow:0 28px 56px rgba(8,16,28,.6),0 0 40px rgba(11,95,224,.25)}
.sso-tt::before{content:"";position:absolute;z-index:-1;width:340px;height:340px;right:-110px;top:-120px;border-radius:50%;background:radial-gradient(circle,rgba(11,95,224,.38),transparent 70%)}

.sso-ghost{position:absolute;z-index:-1;right:-26px;bottom:-26px;width:190px;height:190px;stroke-width:1.4;animation:ssoFl 7s ease-in-out infinite}
.sso-ig .sso-ghost{color:#fff;opacity:.45}
.sso-tt .sso-ghost{color:var(--sky);opacity:.12}
@keyframes ssoFl{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-14px) rotate(4deg)}}
.sso-sk{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sso-sk.f{fill:currentColor;stroke:none}

.sso-top{display:flex;align-items:center;gap:14px}
.sso-ic{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;transition:transform .5s cubic-bezier(.2,.9,.2,1)}
.sso-ic svg{width:26px;height:26px}
.sso-box:hover .sso-ic{transform:rotate(-12deg) scale(1.08)}
.sso-ig .sso-ic{background:var(--n);color:#fff}
.sso-tt .sso-ic{background:var(--sky);color:var(--n)}
.sso-who{display:flex;flex-direction:column;line-height:1.25;min-width:0}
.sso-who strong{font-size:1rem;font-weight:700;word-break:break-all}
.sso-who em{font-style:normal;font-size:.72rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;opacity:.65}

.sso-num{
  margin-top:10px;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;
  font-size:clamp(3.8rem,7vw,6.2rem);line-height:.95;letter-spacing:.01em;font-variant-numeric:tabular-nums;
}
.sso-tt .sso-num{color:var(--sky)}
.sso-lab{margin-top:-2px;font-size:.78rem;font-weight:700;letter-spacing:.24em;text-transform:uppercase}
.sso-barw{height:6px;border-radius:6px;overflow:hidden;max-width:25rem}
.sso-ig .sso-barw{background:rgba(47,64,88,.18)}
.sso-tt .sso-barw{background:rgba(255,255,255,.12)}
.sso-fill{display:block;height:100%;width:0;border-radius:6px}
.sso-ig .sso-fill{background:linear-gradient(90deg,var(--blue),var(--n))}
.sso-tt .sso-fill{background:linear-gradient(90deg,var(--sky),var(--blue))}
.sso-txt{max-width:25rem;font-size:.95rem;line-height:1.55;opacity:.82}

.sso-btn{
  position:relative;overflow:hidden;align-self:flex-start;margin-top:auto;display:inline-flex;align-items:center;gap:12px;
  padding:11px 11px 11px 24px;border-radius:999px;font-size:.72rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;line-height:1;
  transition:gap .25s,background .25s;
}
.sso-btn::before{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);transition:left .7s}
.sso-box:hover .sso-btn::before{left:130%}
.sso-btn svg{flex:none;width:28px;height:28px;padding:7px;border-radius:50%;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s}
.sso-ig .sso-btn{background:var(--n);color:#fff}
.sso-ig .sso-btn svg{background:var(--sky);stroke:var(--n)}
.sso-tt .sso-btn{background:var(--sky);color:var(--n)}
.sso-tt .sso-btn svg{background:var(--n);stroke:#fff}
.sso-box:hover .sso-btn{gap:16px}
.sso-box:hover .sso-btn svg{transform:translateX(3px)}
.sso-ig:hover .sso-btn{background:#16202e}
.sso-tt:hover .sso-btn{background:#fff}

.sso-marq{position:relative;overflow:hidden;white-space:nowrap;padding:15px 0;background:var(--sky);color:#16202e}
.sso-track{display:inline-flex;align-items:center;gap:26px;animation:ssoMq 40s linear infinite}
.sso-marq:hover .sso-track{animation-play-state:paused}
.sso-track span{font-weight:700;font-size:1.05rem;letter-spacing:.14em;text-transform:uppercase}
.sso-track i{font-style:normal;font-size:.9rem;color:var(--blue)}
@keyframes ssoMq{to{transform:translateX(-50%)}}

@media(max-width:767px){
  .sso{padding-top:44px}
  .sso-wrap{padding-bottom:36px}
  .sso-head{margin-bottom:28px}
  .sso-tag{font-size:.6rem;letter-spacing:.24em}
  .sso-tag i{width:1.5rem}
  .sso-sub{font-size:.86rem}
  .sso-rv.l,.sso-rv.r{transform:translateY(42px)}
  .sso-grid{grid-template-columns:1fr;gap:16px}
  .sso-box{padding:24px 22px 22px;min-height:0;border-radius:22px;gap:11px}
  .sso-ic{width:44px;height:44px}
  .sso-ic svg{width:22px;height:22px}
  .sso-who strong{font-size:.86rem}
  .sso-num{font-size:3.8rem}
  .sso-ghost{width:130px;height:130px}
  .sso-txt{font-size:.86rem}
  .sso-btn{font-size:.66rem;padding-left:20px}
  .sso-track span{font-size:.82rem}
  .sso-track{gap:18px}
  .sso-marq{padding:12px 0}
}
@media(prefers-reduced-motion:reduce){
  .sso-rv{opacity:1!important;transform:none!important;transition:none!important}
  .sso-ghost,.sso-track{animation:none}
  .sso-title::after{width:70px;transition:none}
  .sso-b1,.sso-b2{transform:none!important}
}`;

  /* ---------- HTML ---------- */
  var FLECHA = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var cinta = '';
  for (var i = 0; i < 4; i++) CINTA.forEach(function (t) { cinta += '<span>' + t + '</span><i>✦</i>'; });

  var html =
'<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
  '<symbol id="ssoIg" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></symbol>' +
  '<symbol id="ssoTt" viewBox="0 0 24 24"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 2.6-2.6c.27 0 .53.04.77.12V9.66a5.7 5.7 0 0 0-.77-.05A5.7 5.7 0 0 0 4.2 15.3a5.7 5.7 0 0 0 5.66 5.7 5.7 5.7 0 0 0 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.25-1.48z"/></symbol>' +
'</svg>' +
'<div class="sso-bg"><i class="sso-b1"></i><i class="sso-b2"></i></div>' +
'<div class="sso-wrap">' +
  '<div class="sso-head sso-rv"><span class="sso-tag"><i></i>Comunidad Simone<i></i></span><br>' +
    '<h2 class="sso-title">Seguinos en <em>redes</em></h2>' +
    '<p class="sso-sub">Nuevos ingresos, novedades y promos antes que nadie. Sumate a la comunidad.</p></div>' +
  '<div class="sso-grid">' +
    '<article class="sso-rv l" style="--d:.1s"><a class="sso-box sso-ig" href="' + IG.url + '" target="_blank" rel="noopener">' +
      '<svg class="sso-sk sso-ghost" viewBox="0 0 24 24"><use href="#ssoIg"/></svg>' +
      '<div class="sso-top"><span class="sso-ic"><svg class="sso-sk" viewBox="0 0 24 24"><use href="#ssoIg"/></svg></span>' +
        '<span class="sso-who"><strong>' + IG.user + '</strong><em>Instagram</em></span></div>' +
      '<div class="sso-num" data-meta="' + IG.seguidores + '">+0</div>' +
      '<div class="sso-lab">seguidores en Instagram</div>' +
      '<div class="sso-barw"><span class="sso-fill"></span></div>' +
      '<p class="sso-txt">Mirá todos los modelos, nuevos ingresos y promos en nuestro Instagram.</p>' +
      '<span class="sso-btn">Seguinos en Instagram ' + FLECHA + '</span></a></article>' +
    '<article class="sso-rv r" style="--d:.25s"><a class="sso-box sso-tt" href="' + TT.url + '" target="_blank" rel="noopener">' +
      '<svg class="sso-sk f sso-ghost" viewBox="0 0 24 24"><use href="#ssoTt"/></svg>' +
      '<div class="sso-top"><span class="sso-ic"><svg class="sso-sk f" viewBox="0 0 24 24"><use href="#ssoTt"/></svg></span>' +
        '<span class="sso-who"><strong>' + TT.user + '</strong><em>TikTok</em></span></div>' +
      '<div class="sso-num" data-meta="' + TT.seguidores + '">+0</div>' +
      '<div class="sso-lab">seguidores en TikTok</div>' +
      '<div class="sso-barw"><span class="sso-fill"></span></div>' +
      '<p class="sso-txt">Videos, unboxings y todo lo nuevo de Simone Shoes en TikTok.</p>' +
      '<span class="sso-btn">Seguinos en TikTok ' + FLECHA + '</span></a></article>' +
  '</div>' +
'</div>' +
'<div class="sso-marq" aria-hidden="true"><div class="sso-track">' + cinta + cinta + '</div></div>';

  var sec = document.createElement('section');
  sec.className = 'sso';
  sec.id = 'sbSocial';
  sec.setAttribute('aria-label', 'Seguinos en redes sociales');
  sec.innerHTML = html;

  /* ---------- Estilos y fuentes ---------- */
  var head = document.head;
  if (!document.querySelector('link[href*="family=Anton"]') || !document.querySelector('link[href*="family=Poppins"]')) {
    var f = document.createElement('link');
    f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Poppins:wght@400;600;700&display=swap';
    head.appendChild(f);
  }
  var st = document.createElement('style');
  st.id = 'ssoStyles';
  st.textContent = css;
  head.appendChild(st);

  /* ---------- Contador que sube hasta el número final ---------- */
  function fmt(n) { return '+' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function contar(el) {
    if (el.getAttribute('data-run')) return;
    el.setAttribute('data-run', '1');
    var meta = parseFloat(el.getAttribute('data-meta')) || 0;
    var fill = el.closest('.sso-box').querySelector('.sso-fill');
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

  /* ---------- Animaciones al hacer scroll ---------- */
  function revelar(x) {
    x.classList.add('vis');
    var n = x.querySelector('.sso-num');
    if (n) setTimeout(function () { contar(n); }, 350);
  }
  [].forEach.call(sec.querySelectorAll('.sso-rv'), function (el) {
    if (reducido || !('IntersectionObserver' in window)) { revelar(el); return; }
    var io = new IntersectionObserver(function (es) {
      if (es[es.length - 1].isIntersecting) { io.disconnect(); revelar(el); }
    }, { threshold: 0.2, rootMargin: '0px 0px -6% 0px' });
    io.observe(el);
  });

  /* ---------- Parallax suave del fondo ---------- */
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
    var ref = null, l;
    l = document.querySelectorAll('.js-section-products-featured');
    if (l.length) ref = l[l.length - 1];
    else {
      l = document.querySelectorAll('.js-section-products-new, .js-section-products-sale');
      ref = l.length ? l[l.length - 1] : document.getElementById('sbCategorias');
    }
    if (!ref) return;
    if (ref.nextElementSibling !== sec) ref.insertAdjacentElement('afterend', sec);
  }
  function arrancar() {
    ubicar();
    var n = 0, t = setInterval(function () { ubicar(); if (++n > 40) clearInterval(t); }, 300);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
})();


/* ====== AYUDANTES COMPARTIDOS (WhatsApp, animaciones, ubicación) ====== */
(function () {
  if (window.__sbHelper) return;
  window.__sbHelper = true;

  /* ---------- WhatsApp de la tienda ----------
     Poné acá tu número con código de país, sin + ni espacios. Ej: '5493885551234'
     Si lo dejás vacío, el script intenta tomarlo solo del botón verde de WhatsApp que ya tiene tu tienda. */
  var NUMERO = '';

  function numero() {
    if (NUMERO) return String(NUMERO).replace(/\D/g, '');
    var as = document.querySelectorAll('a[href*="wa.me/"],a[href*="api.whatsapp.com/send"],a[href*="web.whatsapp.com/send"],a[href*="whatsapp://send"]');
    for (var i = 0; i < as.length; i++) {
      if (as[i].hasAttribute('data-sbwa')) continue;
      var h = as[i].getAttribute('href') || '';
      var m = h.match(/wa\.me\/\+?(\d+)/) || h.match(/phone=(?:%2B|\+)?(\d+)/i);
      if (m) return m[1];
    }
    return '';
  }
  window.__sbWA = function (msg) {
    var n = numero();
    return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(msg) : '/contacto/';
  };
  function refrescar() {
    [].forEach.call(document.querySelectorAll('[data-sbwa]'), function (a) {
      a.setAttribute('href', window.__sbWA(a.getAttribute('data-sbwa')));
    });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-sbwa]');
    if (a) a.setAttribute('href', window.__sbWA(a.getAttribute('data-sbwa')));
  }, true);
  var n0 = 0, t0 = setInterval(function () { refrescar(); if (++n0 > 40) clearInterval(t0); }, 500);

  /* ---------- Fuentes + animación de entrada compartida ---------- */
  function iniciar() {
    if (!document.querySelector('link[href*="family=Anton"]') || !document.querySelector('link[href*="family=Poppins"]')) {
      var f = document.createElement('link');
      f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Poppins:wght@400;500;600;700&display=swap';
      document.head.appendChild(f);
    }
    var st = document.createElement('style');
    st.id = 'sbHelperStyles';
    st.textContent =
      '.sb-rv{opacity:0;transform:translateY(40px);transition:opacity .9s ease var(--d,0s),transform .9s cubic-bezier(.2,.9,.2,1) var(--d,0s)}' +
      '.sb-rv.l{transform:translateX(-60px)}.sb-rv.r{transform:translateX(60px)}' +
      '@media(max-width:767px){.sb-rv.l,.sb-rv.r{transform:translateY(40px)}}' +
      '.sb-rv.vis{opacity:1;transform:none}' +
      '@media(prefers-reduced-motion:reduce){.sb-rv{opacity:1!important;transform:none!important;transition:none!important}}';
    document.head.appendChild(st);
    refrescar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();

  window.__sbReveal = function (root, onShow) {
    var red = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    [].forEach.call(root.querySelectorAll('.sb-rv'), function (el) {
      function show() { el.classList.add('vis'); if (onShow) onShow(el); }
      if (red || !('IntersectionObserver' in window)) { show(); return; }
      var io = new IntersectionObserver(function (es) {
        if (es[es.length - 1].isIntersecting) { io.disconnect(); show(); }
      }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
      io.observe(el);
    });
  };

  window.__sbPlace = function (sec, prevId) {
    function u() {
      var p = document.getElementById(prevId);
      if (p && p.nextElementSibling !== sec) p.insertAdjacentElement('afterend', sec);
    }
    function go() { u(); var n = 0, t = setInterval(function () { u(); if (++n > 40) clearInterval(t); }, 300); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  };
})();


/* ====== VENTA POR MAYOR · Simone Shoes ======
   Va justo debajo de la sección de redes. Solo en el inicio. */
(function () {
  if (window.__sbMayor || document.getElementById('sbMayorista')) return;
  window.__sbMayor = true;

  var path = location.pathname.replace(/\/+$/, '');
  var esInicio = path === '' || /^\/[a-z]{2}(-[a-z]{2})?$/i.test(path);
  if (!esInicio) return;

  /* ---------- Textos (editables) ---------- */
  var MENSAJE = 'Hola! Quiero consultar por la venta por mayor de Simone Shoes.';
  var PERKS = [
    'Los mejores precios mayoristas',
    'Calidad que tus clientes van a volver a buscar',
    'Te asesoramos para que arranques a vender'
  ];
  var PASOS = ['Escribinos por WhatsApp', 'Te pasamos precios y catálogo', 'Armamos tu pedido'];

  var R2 = 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/';
  var IMG = {
    nike: R2 + 'Zapatillas%20Nike%20grises%20aisladas.png',
    vansN: R2 + 'Zapatillas%20Vans%20negras%20sobrepuestas.png',
    vansM: R2 + 'Zapatillas%20Vans%20marro%CC%81n%20y%20beige.png'
  };

  var css = `
.sbm{--n:#2f4058;--blue:#0b5fe0;--sky:#b5d8f7;position:relative;overflow:hidden;background:linear-gradient(180deg,#f5f9fd 0%,#fff 100%);padding:66px 0;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
.sbm *{box-sizing:border-box;margin:0;padding:0}
.sbm-wrap{max-width:1200px;margin:0 auto;padding:0 4.4%}
.sbm-card{
  position:relative;overflow:hidden;isolation:isolate;display:grid;grid-template-columns:1.08fr .92fr;gap:20px;align-items:center;
  border-radius:30px;padding:56px;color:#fff;
  background:radial-gradient(80% 120% at 100% 0%,#3f5878 0%,transparent 58%),linear-gradient(135deg,#2f4058 0%,#1b2839 100%);
  box-shadow:0 28px 58px rgba(47,64,88,.34);
}
.sbm-card::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background-image:radial-gradient(rgba(181,216,247,.16) 1.2px,transparent 1.3px);background-size:22px 22px;-webkit-mask-image:linear-gradient(90deg,#000,transparent 70%);mask-image:linear-gradient(90deg,#000,transparent 70%)}
.sbm-badge{display:inline-flex;align-items:center;gap:.6rem;padding:.5rem 1rem;border-radius:999px;background:rgba(181,216,247,.14);border:1px solid rgba(181,216,247,.42);font-size:.66rem;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--sky)}
.sbm-pd{position:relative;width:.55rem;height:.55rem;border-radius:50%;background:var(--sky)}
.sbm-pd::after{content:"";position:absolute;inset:0;border-radius:50%;background:inherit;animation:sbmPl 1.7s ease-out infinite}
@keyframes sbmPl{0%{transform:scale(1);opacity:.7}to{transform:scale(3.2);opacity:0}}
.sbm-title{margin:18px 0 14px;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(2.3rem,4.8vw,3.7rem);line-height:1.02;letter-spacing:.01em;text-transform:uppercase}
.sbm-title em{font-style:normal;color:var(--sky)}
.sbm-sub{max-width:31rem;font-size:1rem;line-height:1.6;color:rgba(255,255,255,.8)}
.sbm-list{list-style:none;margin:24px 0 28px;display:grid;gap:12px}
.sbm-list li{display:flex;align-items:center;gap:12px;font-size:.96rem;font-weight:500}
.sbm-list svg{flex:none;width:26px;height:26px;padding:6px;border-radius:50%;background:var(--sky);stroke:var(--n);fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.sbm-cta{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:14px;padding:13px 30px 13px 14px;border-radius:999px;background:#25d366;color:#06301a!important;font-size:.78rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;line-height:1;text-decoration:none!important;box-shadow:0 14px 28px rgba(37,211,102,.35);transition:transform .25s,box-shadow .25s,gap .25s}
.sbm-cta::before{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.6),transparent);transform:skewX(-20deg);transition:left .7s}
.sbm-cta:hover{transform:translateY(-3px);box-shadow:0 20px 34px rgba(37,211,102,.45);gap:18px}
.sbm-cta:hover::before{left:130%}
.sbm-wa{flex:none;width:40px;height:40px;border-radius:50%;background:#fff;display:grid;place-items:center;color:#25d366}
.sbm-wa svg{width:22px;height:22px;fill:currentColor}
.sbm-steps{display:flex;gap:18px;margin-top:30px;padding-top:24px;border-top:1px solid rgba(181,216,247,.22)}
.sbm-st{display:flex;align-items:center;gap:10px;font-size:.78rem;line-height:1.3;color:rgba(255,255,255,.82)}
.sbm-st b{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:rgba(181,216,247,.16);border:1px solid rgba(181,216,247,.45);font-size:.78rem;color:var(--sky)}

.sbm-vis{position:relative;height:420px}
.sbm-glow{position:absolute;left:50%;top:50%;width:340px;height:340px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(181,216,247,.55),transparent 68%)}
.sbm-dash{position:absolute;left:50%;top:50%;width:360px;height:360px;margin:-180px 0 0 -180px;border-radius:50%;border:2px dashed rgba(181,216,247,.42);animation:sbmSpin 40s linear infinite}
@keyframes sbmSpin{to{transform:rotate(360deg)}}
.sbm-sh{position:absolute;pointer-events:none}
.sbm-sh img{display:block;width:100%;filter:drop-shadow(0 22px 22px rgba(0,0,0,.42));animation:sbmFl var(--t,6s) ease-in-out infinite;animation-delay:var(--dl,0s)}
@keyframes sbmFl{0%,100%{transform:translateY(0) rotate(var(--r1,-10deg))}50%{transform:translateY(-14px) rotate(var(--r2,-6deg))}}
.sbm-s1{width:76%;left:14%;top:0;z-index:2;--r1:-14deg;--r2:-10deg;--t:6s}
.sbm-s2{width:54%;right:-2%;bottom:0;z-index:3;--r1:5deg;--r2:9deg;--t:5.4s;--dl:-1.5s}
.sbm-s3{width:50%;left:-2%;bottom:6%;z-index:1;--r1:-6deg;--r2:-2deg;--t:6.6s;--dl:-3s}

@media(max-width:900px){
  .sbm-card{grid-template-columns:1fr;padding:34px 24px 26px;gap:8px}
  .sbm-vis{height:250px;order:2}
  .sbm-glow{width:230px;height:230px}
  .sbm-dash{width:250px;height:250px;margin:-125px 0 0 -125px}
}
@media(max-width:767px){
  .sbm{padding:40px 0}
  .sbm-card{border-radius:24px}
  .sbm-sub{font-size:.9rem}
  .sbm-list{margin:18px 0 22px}
  .sbm-list li{font-size:.88rem}
  .sbm-cta{width:100%;justify-content:center;font-size:.72rem;padding:12px 22px 12px 12px}
  .sbm-steps{flex-direction:column;gap:10px;margin-top:22px;padding-top:18px}
  .sbm-st{font-size:.76rem}
}
@media(prefers-reduced-motion:reduce){.sbm-dash,.sbm-sh img,.sbm-pd::after{animation:none}}`;

  var CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var WA = '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

  var sec = document.createElement('section');
  sec.className = 'sbm';
  sec.id = 'sbMayorista';
  sec.setAttribute('aria-label', 'Venta por mayor');
  sec.innerHTML =
    '<div class="sbm-wrap"><div class="sbm-card sb-rv">' +
      '<div class="sbm-info">' +
        '<span class="sbm-badge"><i class="sbm-pd"></i>Venta por mayor</span>' +
        '<h2 class="sbm-title">¿Querés <em>revender</em> Simone Shoes?</h2>' +
        '<p class="sbm-sub">También vendemos por mayor. Si querés empezar a vender, te damos los mejores precios y la mejor calidad.</p>' +
        '<ul class="sbm-list">' + PERKS.map(function (p) { return '<li>' + CHECK + p + '</li>'; }).join('') + '</ul>' +
        '<a class="sbm-cta" href="/contacto/" data-sbwa="' + MENSAJE + '" target="_blank" rel="noopener"><span class="sbm-wa">' + WA + '</span>Quiero vender por mayor</a>' +
        '<div class="sbm-steps">' + PASOS.map(function (p, i) { return '<div class="sbm-st"><b>' + (i + 1) + '</b><span>' + p + '</span></div>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="sbm-vis"><i class="sbm-glow"></i><i class="sbm-dash"></i>' +
        '<div class="sbm-sh sbm-s3"><img src="' + IMG.vansM + '" alt="" loading="lazy"></div>' +
        '<div class="sbm-sh sbm-s1"><img src="' + IMG.nike + '" alt="Zapatillas Nike" loading="lazy"></div>' +
        '<div class="sbm-sh sbm-s2"><img src="' + IMG.vansN + '" alt="Zapatillas Vans" loading="lazy"></div>' +
      '</div>' +
    '</div></div>';

  var st = document.createElement('style');
  st.id = 'sbmStyles';
  st.textContent = css;
  document.head.appendChild(st);

  window.__sbReveal(sec);
  window.__sbPlace(sec, 'sbSocial');
})();


/* ====== CLIENTES VERIFICADOS · Simone Shoes ======
   Reseñas de EJEMPLO. Reemplazalas por las reales en el bloque RS.
   Se ubican debajo de la sección de venta por mayor. Solo en el inicio. */
(function () {
  if (window.__sbResenas || document.getElementById('sbResenas')) return;
  window.__sbResenas = true;

  var path = location.pathname.replace(/\/+$/, '');
  var esInicio = path === '' || /^\/[a-z]{2}(-[a-z]{2})?$/i.test(path);
  if (!esInicio) return;

  /* [nombre, ciudad, producto comprado, comentario, estrellas (1 a 5)] */
  var PUNTAJE = '4.9';
  var RS = [
    ['Micaela R.', 'Salta', 'Zapatillas Nike', 'Llegaron rapidísimo y son idénticas a las fotos. El talle me quedó perfecto, ya estoy mirando otro par.', 5],
    ['Lucas G.', 'San Salvador de Jujuy', 'Zapatillas Vans', 'Excelente atención por WhatsApp, me ayudaron a elegir el talle. Súper recomendable.', 5],
    ['Camila F.', 'Tucumán', 'Zapatillas New Balance', 'Muy cómodas y la calidad es increíble. Pagué por transferencia con el ' + window.SB_DESC + '% OFF y el envío fue gratis.', 5],
    ['Agustín P.', 'Palpalá', 'Zapatillas Jordan', 'Las busqué por todos lados y acá las encontré. Llegaron impecables y bien empaquetadas.', 5],
    ['Florencia S.', 'Córdoba', 'Zapatillas Adidas', 'Todo muy fácil, desde la compra hasta que me llegó. Se nota que cuidan cada detalle.', 5],
    ['Mateo L.', 'Orán', 'Zapatillas Nike', 'Compré en 3 cuotas sin interés y llegaron en pocos días. Muy conforme con la compra.', 5],
    ['Sofía M.', 'Salta', 'Zapatillas Puma', 'Hermosas y livianas. Me respondieron todas las dudas al instante, de 10.', 5],
    ['Joaquín C.', 'San Pedro de Jujuy', 'Zapatillas Vans', 'Segunda vez que compro y siempre llega todo perfecto. Ya las recomendé a mis amigos.', 5],
    ['Valentina A.', 'Rosario', 'Zapatillas Nike', 'Me llegaron a Rosario sin costo de envío. El empaque impecable y las zapatillas hermosas.', 5],
    ['Nicolás B.', 'Buenos Aires', 'Zapatillas New Balance', 'Dudaba de comprar online pero salió todo perfecto. Excelente calidad y muy buen precio.', 5],
    ['Rocío V.', 'Tucumán', 'Zapatillas Adidas', 'El talle me quedó justo y el color es igual al de la foto. Muy buena atención.', 5],
    ['Franco D.', 'Salta', 'Zapatillas Jordan', 'Atención personalizada de verdad, me asesoraron en todo momento. Las mejores.', 5],
    ['Julieta N.', 'Mendoza', 'Zapatillas Puma', 'Compra segura y rápida. Me mantuvieron informada del envío hasta que llegó.', 5],
    ['Tomás R.', 'Palpalá', 'Zapatillas Vans', 'Muy buena calidad por el precio que pagás. Llegaron antes de lo que esperaba.', 4]
  ];

  var css = `
.sbr{--n:#2f4058;--blue:#0b5fe0;--sky:#b5d8f7;--line:#dce7f2;position:relative;overflow:hidden;background:#fff;padding:66px 0 70px;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
.sbr *{box-sizing:border-box;margin:0;padding:0}
.sbr-wrap{max-width:1200px;margin:0 auto;padding:0 4.4%}
.sbr-head{text-align:center;max-width:640px;margin:0 auto 26px}
.sbr-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.68rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#7b8898;margin-bottom:.8rem}
.sbr-tag i{display:inline-block;width:2.2rem;height:2px;background:var(--sky)}
.sbr-title{position:relative;display:inline-block;padding-bottom:16px;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(2.1rem,4.6vw,3.3rem);line-height:1.02;letter-spacing:.01em;text-transform:uppercase;color:#16202e}
.sbr-title em{font-style:normal;color:var(--blue)}
.sbr-title::after{content:"";position:absolute;left:50%;bottom:0;width:0;height:4px;border-radius:4px;background:var(--blue);transform:translateX(-50%);transition:width .9s cubic-bezier(.2,.9,.2,1) .4s}
.sbr-head.vis .sbr-title::after{width:64px}
.sbr-sub{margin-top:12px;font-size:.95rem;line-height:1.5;color:#6b7684}
.sbr-sum{display:flex;justify-content:center;margin:0 auto 32px}
.sbr-score{display:inline-flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:14px;padding:12px 26px;background:#fff;border:1px solid var(--line);border-radius:999px;box-shadow:0 10px 24px rgba(47,64,88,.1)}
.sbr-score b{font-weight:700;font-size:1.7rem;line-height:1;letter-spacing:-.02em;color:#16202e}
.sbr-score .t{font-size:.68rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#6b7684}
.sbr-st{display:inline-flex;gap:3px;color:var(--blue)}
.sbr-st svg{width:1rem;height:1rem;fill:currentColor}

.sbr-rows{display:flex;flex-direction:column;gap:6px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.sbr-row{overflow:hidden;padding:8px 0 16px}
.sbr-track{display:flex;width:max-content;animation:sbrMove 95s linear infinite;will-change:transform}
.sbr-row.rev .sbr-track{animation-direction:reverse}
.sbr-rows:hover .sbr-track{animation-play-state:paused}
.sbr-half{display:flex;gap:18px;padding-right:18px;flex:none}
@keyframes sbrMove{to{transform:translate3d(-50%,0,0)}}

.sbr-card{position:relative;flex:none;width:330px;display:flex;flex-direction:column;gap:12px;padding:22px 22px 18px;background:linear-gradient(180deg,#fff,#f6faff);border:1px solid var(--line);border-radius:22px;box-shadow:0 12px 28px rgba(47,64,88,.09);overflow:hidden}
.sbr-card::before{content:"“";position:absolute;right:16px;top:-6px;font-family:Georgia,serif;font-size:5.4rem;line-height:1;color:var(--sky);opacity:.55;pointer-events:none}
.sbr-top{display:flex;align-items:center;gap:12px}
.sbr-av{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#d6eafc,#8fc2f0);color:var(--n);font-weight:700;font-size:1rem}
.sbr-who{display:flex;flex-direction:column;line-height:1.25;min-width:0}
.sbr-who strong{font-size:.92rem;font-weight:700;color:#16202e}
.sbr-who em{font-style:normal;font-size:.66rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#8a96a5;white-space:nowrap}
.sbr-tx{flex:1;font-size:.9rem;line-height:1.55;color:#4a5566;white-space:normal}
.sbr-ft{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid var(--line)}
.sbr-pr{font-size:.62rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--n)}
.sbr-ok{display:inline-flex;align-items:center;gap:.35rem;font-size:.58rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--blue);white-space:nowrap}
.sbr-ok svg{width:1.1rem;height:1.1rem;padding:.2rem;border-radius:50%;background:var(--blue);stroke:#fff;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}

@media(max-width:767px){
  .sbr{padding:42px 0 46px}
  .sbr-head{padding:0 5%;margin-bottom:20px}
  .sbr-tag{font-size:.6rem;letter-spacing:.24em}
  .sbr-tag i{width:1.5rem}
  .sbr-sub{font-size:.85rem}
  .sbr-sum{margin-bottom:22px;padding:0 5%}
  .sbr-score{padding:10px 18px;gap:10px}
  .sbr-score b{font-size:1.4rem}
  .sbr-card{width:262px;padding:18px 18px 15px;border-radius:18px;gap:10px}
  .sbr-half{gap:12px;padding-right:12px}
  .sbr-tx{font-size:.82rem}
  .sbr-av{width:38px;height:38px}
  .sbr-track{animation-duration:80s}
}
@media(prefers-reduced-motion:reduce){
  .sbr-track{animation:none}
  .sbr-row{overflow-x:auto}
  .sbr-title::after{width:64px;transition:none}
}`;

  function estrellas(n) {
    var s = '';
    for (var k = 1; k <= 5; k++) s += '<svg viewBox="0 0 24 24" style="opacity:' + (k <= n ? 1 : .25) + '"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>';
    return s;
  }
  var OK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function tarjeta(r) {
    return '<article class="sbr-card"><div class="sbr-top"><span class="sbr-av">' + r[0].charAt(0) + '</span>' +
      '<span class="sbr-who"><strong>' + r[0] + '</strong><em>' + r[1] + '</em></span></div>' +
      '<span class="sbr-st">' + estrellas(r[4]) + '</span>' +
      '<p class="sbr-tx">“' + r[3] + '”</p>' +
      '<div class="sbr-ft"><span class="sbr-pr">' + r[2] + '</span><span class="sbr-ok">' + OK + 'Compra verificada</span></div></article>';
  }
  function fila(lista, rev) {
    var set = lista.map(tarjeta).join('');
    var half = '<div class="sbr-half">' + set + set + '</div>';
    var half2 = '<div class="sbr-half" aria-hidden="true">' + set + set + '</div>';
    return '<div class="sbr-row' + (rev ? ' rev' : '') + '"><div class="sbr-track">' + half + half2 + '</div></div>';
  }
  var mitad = Math.ceil(RS.length / 2);

  var sec = document.createElement('section');
  sec.className = 'sbr';
  sec.id = 'sbResenas';
  sec.setAttribute('aria-label', 'Clientes verificados');
  sec.innerHTML =
    '<div class="sbr-wrap">' +
      '<div class="sbr-head sb-rv"><span class="sbr-tag"><i></i>Clientes verificados<i></i></span><br>' +
        '<h2 class="sbr-title">Lo que dicen <em>nuestros clientes</em></h2>' +
        '<p class="sbr-sub">Opiniones reales de compras confirmadas en Simone Shoes.</p></div>' +
      '<div class="sbr-sum sb-rv" style="--d:.1s"><div class="sbr-score"><b>' + PUNTAJE + '</b><span class="sbr-st">' + estrellas(5) + '</span><span class="t">Compras verificadas</span></div></div>' +
    '</div>' +
    '<div class="sbr-rows sb-rv" style="--d:.15s">' + fila(RS.slice(0, mitad), false) + fila(RS.slice(mitad), true) + '</div>';

  var st = document.createElement('style');
  st.id = 'sbrStyles';
  st.textContent = css;
  document.head.appendChild(st);

  window.__sbReveal(sec);
  window.__sbPlace(sec, 'sbMayorista');
})();


/* ====== PREGUNTAS FRECUENTES · Simone Shoes ======
   Última sección del inicio. Editá, agregá o borrá preguntas en el bloque FQ. */
(function () {
  if (window.__sbFaq || document.getElementById('sbFaq')) return;
  window.__sbFaq = true;

  var path = location.pathname.replace(/\/+$/, '');
  var esInicio = path === '' || /^\/[a-z]{2}(-[a-z]{2})?$/i.test(path);
  if (!esInicio) return;

  var MENSAJE = 'Hola! Tengo una consulta sobre Simone Shoes.';
  var FQ = [
    ['¿Hacen envíos a todo el país?', 'Sí, enviamos a todo el país. El envío es gratis en compras a partir de ' + window.SB_ENVIO_TXT + '. Una vez confirmada tu compra te avisamos con el seguimiento de tu pedido.'],
    ['¿Cómo puedo pagar?', 'Podés pagar con tarjeta de crédito, débito o transferencia bancaria.'],
    ['¿Tienen cuotas sin interés?', 'Sí, tenés 3 cuotas sin interés en tus compras.'],
    ['¿Hay descuento por transferencia?', 'Sí, pagando por transferencia tenés ' + window.SB_DESC + '% OFF sobre el precio de lista.'],
    ['¿Cómo sé qué talle elegir?', 'Si tenés dudas con el talle, escribinos por WhatsApp y te asesoramos para que elijas el que mejor te quede.'],
    ['¿Puedo cambiar mis zapatillas si no me quedan?', 'Escribinos y coordinamos el cambio con vos. Queremos que estés conforme con tu compra.'],
    ['¿Venden por mayor?', 'Sí, también vendemos por mayor. Si querés empezar a vender, escribinos por WhatsApp y te pasamos precios y catálogo.'],
    ['¿Es segura la compra?', 'Sí, tus datos están protegidos y los pagos se procesan en una plataforma segura.'],
    ['¿Cómo los contacto?', 'Por WhatsApp o por Instagram, en @simoneshoesss. Respondemos todas tus consultas.']
  ];

  var css = `
.sbf{--n:#2f4058;--blue:#0b5fe0;--sky:#b5d8f7;--line:#dce7f2;position:relative;overflow:hidden;background:linear-gradient(180deg,#f5f9fd,#eaf3fb);padding:66px 0 72px;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
.sbf *{box-sizing:border-box;margin:0;padding:0}
.sbf-wrap{max-width:820px;margin:0 auto;padding:0 4.4%}
.sbf-head{text-align:center;margin-bottom:34px}
.sbf-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.68rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#7b8898;margin-bottom:.8rem}
.sbf-tag i{display:inline-block;width:2.2rem;height:2px;background:var(--sky)}
.sbf-title{position:relative;display:inline-block;padding-bottom:16px;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(2.1rem,4.6vw,3.3rem);line-height:1.02;letter-spacing:.01em;text-transform:uppercase;color:#16202e}
.sbf-title em{font-style:normal;color:var(--blue)}
.sbf-title::after{content:"";position:absolute;left:50%;bottom:0;width:0;height:4px;border-radius:4px;background:var(--blue);transform:translateX(-50%);transition:width .9s cubic-bezier(.2,.9,.2,1) .4s}
.sbf-head.vis .sbf-title::after{width:64px}
.sbf-sub{margin-top:12px;font-size:.95rem;line-height:1.5;color:#6b7684}
.sbf-list{display:flex;flex-direction:column;gap:11px}
.sbf-it{background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:0 6px 16px rgba(47,64,88,.06);transition:border-color .3s,box-shadow .3s}
.sbf-it:hover{border-color:var(--sky)}
.sbf-it[open]{border-color:var(--sky);box-shadow:0 14px 30px rgba(47,64,88,.14)}
.sbf-it summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 22px;font-weight:600;font-size:.92rem;line-height:1.35;letter-spacing:.02em;color:#16202e}
.sbf-it summary::-webkit-details-marker{display:none}
.sbf-it summary::marker{content:""}
.sbf-pl{flex:none;width:32px;height:32px;border-radius:50%;background:var(--sky);display:grid;place-items:center;transition:transform .3s,background .3s}
.sbf-pl svg{width:15px;height:15px;stroke:var(--n);fill:none;stroke-width:2.4;stroke-linecap:round}
.sbf-it[open] .sbf-pl{transform:rotate(45deg);background:var(--n)}
.sbf-it[open] .sbf-pl svg{stroke:#fff}
.sbf-a{padding:0 22px 20px;font-size:.92rem;line-height:1.65;color:#5a6676}
.sbf-more{margin-top:34px;text-align:center}
.sbf-more p{font-size:.95rem;color:#6b7684;margin-bottom:16px}
.sbf-cta{display:inline-flex;align-items:center;justify-content:center;gap:12px;padding:15px 30px 15px 16px;border-radius:999px;background:var(--n);color:#fff!important;font-size:.74rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;line-height:1;text-decoration:none!important;box-shadow:0 12px 26px rgba(47,64,88,.28);transition:background .25s,color .25s,transform .25s}
.sbf-cta:hover{background:var(--sky);color:var(--n)!important;transform:translateY(-2px)}
.sbf-cta .w{flex:none;width:34px;height:34px;border-radius:50%;background:#25d366;display:grid;place-items:center;color:#fff}
.sbf-cta svg{width:19px;height:19px;fill:currentColor}
@media(max-width:767px){
  .sbf{padding:42px 0 48px}
  .sbf-head{margin-bottom:24px}
  .sbf-tag{font-size:.6rem;letter-spacing:.24em}
  .sbf-tag i{width:1.5rem}
  .sbf-sub{font-size:.85rem}
  .sbf-it{border-radius:15px}
  .sbf-it summary{padding:15px 16px;font-size:.8rem}
  .sbf-a{padding:0 16px 16px;font-size:.86rem}
  .sbf-cta{width:100%;font-size:.7rem}
}
@media(prefers-reduced-motion:reduce){.sbf-title::after{width:64px;transition:none}}`;

  var PL = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
  var WA = '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

  var sec = document.createElement('section');
  sec.className = 'sbf';
  sec.id = 'sbFaq';
  sec.setAttribute('aria-label', 'Preguntas frecuentes');
  sec.innerHTML =
    '<div class="sbf-wrap">' +
      '<div class="sbf-head sb-rv"><span class="sbf-tag"><i></i>Preguntas frecuentes<i></i></span><br>' +
        '<h2 class="sbf-title">Resolvé tus <em>dudas</em></h2>' +
        '<p class="sbf-sub">Todo lo que necesitás saber antes de comprar.</p></div>' +
      '<div class="sbf-list">' + FQ.map(function (f, i) {
        return '<details class="sbf-it sb-rv" style="--d:' + (Math.min(i, 4) * 0.06).toFixed(2) + 's"><summary>' + f[0] +
          '<span class="sbf-pl">' + PL + '</span></summary><div class="sbf-a">' + f[1] + '</div></details>';
      }).join('') + '</div>' +
      '<div class="sbf-more sb-rv"><p>¿No encontraste lo que buscabas?</p>' +
        '<a class="sbf-cta" href="/contacto/" data-sbwa="' + MENSAJE + '" target="_blank" rel="noopener"><span class="w">' + WA + '</span>Escribinos por WhatsApp</a></div>' +
    '</div>';

  var st = document.createElement('style');
  st.id = 'sbfStyles';
  st.textContent = css;
  document.head.appendChild(st);

  /* Una sola pregunta abierta a la vez */
  var lista = sec.querySelector('.sbf-list');
  [].forEach.call(lista.querySelectorAll('details'), function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) [].forEach.call(lista.querySelectorAll('details[open]'), function (o) { if (o !== d) o.open = false; });
    });
  });

  window.__sbReveal(sec);
  window.__sbPlace(sec, 'sbResenas');
})();


/* ====== BURBUJA DE COMPRAS RECIENTES · Simone Shoes (todas las páginas) ======
   Compras de EJEMPLO para que veas cómo queda. Cambialas por tus ventas reales en el bloque COMPRAS.
   ag(minutos) significa "hace X minutos". También podés poner una fecha real:
   fecha: "2026-11-22T15:30:00-03:00". Las compras de más de 30 días no se muestran. */
(function () {
  if (window.__sbBubble) return;
  window.__sbBubble = true;

  var TIENDA = 'Simone Shoes', MAX_DIAS = 30, PRIMERA = 6000, VISIBLE = 6500, ESPERA_MIN = 9000, ESPERA_MAX = 15000;
  var LOGO = 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/Logo%20de%20Simone%20Shoes%20con%20letras%20curvadas.png';

  try { if (sessionStorage.getItem('sbpOff') === '1') return; } catch (e) {}

  function ag(m) { return new Date(Date.now() - m * 6e4).toISOString(); }
  var COMPRAS = [
    { nombre: 'Valentina', ciudad: 'Salta',                 producto: 'Zapatillas Nike',        precio: 129900, img: '', url: '', fecha: ag(8) },
    { nombre: 'Lucas',     ciudad: 'San Salvador de Jujuy', producto: 'Zapatillas Vans',        precio: 109900, img: '', url: '', fecha: ag(27) },
    { nombre: 'Camila',    ciudad: 'Tucumán',               producto: 'Zapatillas New Balance', precio: 139900, img: '', url: '', fecha: ag(55) },
    { nombre: 'Agustín',   ciudad: 'Palpalá',               producto: 'Zapatillas Jordan',      precio: 149900, img: '', url: '', fecha: ag(130) },
    { nombre: 'Florencia', ciudad: 'Córdoba',               producto: 'Zapatillas Adidas',      precio: 119900, img: '', url: '', fecha: ag(260) },
    { nombre: 'Mateo',     ciudad: 'Orán',                  producto: 'Zapatillas Puma',        precio: 99900,  img: '', url: '', fecha: ag(1500) }
  ];

  var ahora = Date.now();
  var LS = COMPRAS.filter(function (c) {
    if (!c.nombre || !c.ciudad || !c.producto || !c.fecha) return false;
    var t = new Date(c.fecha).getTime();
    return t && t <= ahora && ahora - t <= MAX_DIAS * 864e5;
  });
  if (!LS.length) return;

  var css = `
.sbp{--n:#2f4058;--blue:#0b5fe0;--sky:#b5d8f7;--line:#dce7f2;position:fixed;left:16px;bottom:16px;z-index:90;width:max-content;max-width:min(400px,calc(100vw - 32px));background:#fff;border:1px solid var(--line);border-radius:1.3rem;overflow:hidden;box-shadow:0 18px 44px rgba(47,64,88,.28),0 2px 8px rgba(0,0,0,.06);opacity:0;transform:translateY(28px) scale(.97);pointer-events:none;transition:opacity .5s,transform .5s cubic-bezier(.2,.9,.2,1);font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.sbp *{box-sizing:border-box;margin:0;padding:0}
.sbp.on{opacity:1;transform:none;pointer-events:auto}
.sbp-link{display:flex;align-items:center;gap:.9rem;padding:.8rem 2.6rem .95rem .8rem;color:#16202e!important;text-decoration:none!important}
.sbp-img{flex:none;width:4.4rem;height:4.4rem;border-radius:1rem;overflow:hidden;background:var(--n);display:grid;place-items:center}
.sbp-img img{width:100%;height:100%;object-fit:cover;display:block}
.sbp-img img.lg{object-fit:contain;padding:.5rem}
.sbp-body{display:flex;flex-direction:column;gap:.18rem;min-width:0}
.sbp-who{font-size:.76rem;line-height:1.3;color:#5a6676;font-weight:500}
.sbp-who b{font-weight:700;color:#16202e}
.sbp-row{display:flex;align-items:baseline;justify-content:space-between;gap:1rem}
.sbp-prod{font-size:.86rem;font-weight:700;line-height:1.15;letter-spacing:.02em;text-transform:uppercase;color:#16202e}
.sbp-price{font-size:.9rem;font-weight:700;line-height:1.15;color:var(--blue);white-space:nowrap}
.sbp-time{display:flex;align-items:center;gap:.45rem;margin-top:.15rem;font-size:.6rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#8a96a5}
.sbp-time i{display:inline-block;width:.5rem;height:.5rem;border-radius:50%;background:var(--sky)}
.sbp-x{position:absolute;top:.55rem;right:.6rem;width:1.7rem;height:1.7rem;border:0;border-radius:50%;background:transparent;font-size:1.25rem;line-height:1;color:#8a96a5;cursor:pointer;display:grid;place-items:center;transition:background .2s,color .2s}
.sbp-x:hover{background:#eaf3fb;color:#16202e}
.sbp-bar{position:absolute;left:0;bottom:0;height:3px;width:100%;background:linear-gradient(90deg,var(--sky),var(--blue));transform-origin:left;transform:scaleX(0)}
.sbp.on .sbp-bar{animation:sbpB var(--t,6.5s) linear forwards}
.sbp:hover .sbp-bar{animation-play-state:paused}
@keyframes sbpB{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@media(max-width:600px){
  .sbp{left:10px;bottom:10px;border-radius:1.1rem;max-width:calc(100vw - 86px)}
  .sbp-link{gap:.7rem;padding:.6rem 2.2rem .75rem .6rem}
  .sbp-img{width:3.4rem;height:3.4rem;border-radius:.8rem}
  .sbp-who{font-size:.66rem}
  .sbp-prod,.sbp-price{font-size:.72rem}
  .sbp-row{gap:.6rem}
  .sbp-time{font-size:.52rem;letter-spacing:.08em}
  .sbp-x{top:.35rem;right:.4rem}
}
@media(prefers-reduced-motion:reduce){.sbp{transition:opacity .2s;transform:none}.sbp.on .sbp-bar{animation:none}}`;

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
    st.id = 'sbpStyles';
    st.textContent = css;
    document.head.appendChild(st);
    if (!document.querySelector('link[href*="family=Poppins"]')) {
      var f = document.createElement('link');
      f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap';
      document.head.appendChild(f);
    }

    var bx = document.createElement('div');
    bx.className = 'sbp';
    bx.setAttribute('role', 'status');
    bx.setAttribute('aria-live', 'polite');
    bx.innerHTML = '<a class="sbp-link" href="/productos/"><span class="sbp-img"></span><span class="sbp-body"><span class="sbp-who"></span>' +
      '<span class="sbp-row"><span class="sbp-prod"></span><span class="sbp-price"></span></span>' +
      '<span class="sbp-time"><i></i><span></span></span></span></a>' +
      '<button class="sbp-x" type="button" aria-label="Cerrar">×</button><span class="sbp-bar"></span>';
    var q = function (s) { return bx.querySelector(s); };
    var lk = q('.sbp-link'), ib = q('.sbp-img'), wh = q('.sbp-who'), pd = q('.sbp-prod'), pc = q('.sbp-price'), tt = q('.sbp-time span');
    var ix = Math.floor(Math.random() * LS.length), t = null, off = false;

    function pintar(c) {
      var f = buscar(c.producto), src = c.img || f.img;
      ib.innerHTML = '';
      var im = document.createElement('img');
      if (src) { im.alt = c.producto; im.onerror = function () { im.className = 'lg'; im.src = LOGO; }; im.src = src; }
      else { im.alt = TIENDA; im.className = 'lg'; im.src = LOGO; }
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
    q('.sbp-x').addEventListener('click', function () {
      off = true; clearTimeout(t); bx.classList.remove('on');
      try { sessionStorage.setItem('sbpOff', '1'); } catch (e) {}
    });
    document.body.appendChild(bx);
    t = setTimeout(mostrar, PRIMERA);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();


/* ====== TARJETAS DE PRODUCTO · SIMONE SHOES ======
   Reemplaza el precio de cada producto por 3 cajas:
   precio de lista · transferencia con descuento · cuotas sin interés + botón "Ver más".
   Funciona en todas las páginas donde haya productos (inicio, categorías, buscador). */
(function () {
  if (window.__sbCards) return;
  window.__sbCards = true;

  /* ---------- Ajustes (editables) ---------- */
  var DESC_TRANSF = window.SB_DESC / 100;   /* se toma de SB_DESC (arriba de todo) */
  var CUOTAS = 3;           /* cuotas sin interés */
  var LOGOS_BASE = 'https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/';
  var LOGOS = ['visa', 'mastercard', 'amex', 'ar/tarjeta-naranja', 'ar/cabal', 'mercadopago']; /* borrá los que no uses */

  /* ---------- CSS ---------- */
  var css = `
:root{--sp-navy:#2f4058;--sp-ink:#16202e;--sp-sky:#b5d8f7;--sp-pale:#eaf3fb;--sp-blue:#0b5fe0;--sp-bg:#f5f9fd;--sp-line:#dce7f2}
.spc-card,.spc-card *{font-family:Poppins,-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.spc-card{background:#fff!important;border:1px solid var(--sp-line)!important;border-radius:1.1rem!important;padding:.6rem .6rem .8rem!important;box-shadow:0 .4rem 1.2rem rgba(47,64,88,.08);overflow:hidden;transition:transform .3s,box-shadow .3s,border-color .3s}
.spc-card:hover{transform:translateY(-3px);box-shadow:0 .9rem 1.8rem rgba(47,64,88,.18);border-color:var(--sp-sky)!important}
.spc-card img{border-radius:.8rem}
.spc-card .item-name,.spc-card .item-name a{font-weight:600!important;font-size:.9rem!important;line-height:1.25!important;color:var(--sp-ink)!important;text-transform:uppercase;letter-spacing:.03em}
.spc-card .item-name{margin:.75rem .25rem .55rem!important}
.spc-card .item-price-container>:not(.spc),.spc-card .item-actions,.spc-card .js-item-submit-container,.spc-card .js-addtocart{display:none!important}
.spc-card .item-price-container{margin:0!important;padding:0!important}

.spc{display:flex;flex-direction:column;gap:.45rem;padding:0 .1rem}
.spc *{box-sizing:border-box}
.spc-b{display:flex;flex-direction:column;gap:.35rem;padding:.55rem .75rem;border-radius:.75rem;border:1.5px solid}
.spc-f{display:flex;align-items:center;gap:.65rem}
.spc-i{flex:none;width:1.35rem;height:1.35rem}
.spc-i svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.spc-tx{display:flex;flex-direction:column;min-width:0}
.spc-et{font-size:.62rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;line-height:1.2}
.spc-tx strong,.spc-pr{font-size:1.1rem;font-weight:700;line-height:1.15;letter-spacing:-.01em;font-style:normal}
.spc-pr s{margin-left:.4rem;font-size:.72rem;font-weight:500;color:#9aa5b1}

.spc-l{background:var(--sp-bg);border-color:var(--sp-line);color:#5d6b7c}
.spc-l .spc-pr{color:var(--sp-ink)}
.spc-l .spc-i{color:#7b8898}
.spc-t{background:var(--sp-pale);border-color:var(--sp-sky);color:var(--sp-blue)}
.spc-t strong{color:var(--sp-blue)}
.spc-q{background:#fff;border-color:var(--sp-navy);color:var(--sp-navy)}
.spc-q strong{color:var(--sp-navy)}

.spc-tj{display:flex;flex-wrap:wrap;align-items:center;gap:.3rem;padding-top:.4rem;border-top:1px solid var(--sp-line)}
.spc-tj img{height:1.1rem;width:auto;max-width:2.2rem;object-fit:contain;border-radius:0}

.spc-v{align-self:flex-end;display:inline-flex;align-items:center;justify-content:center;margin-top:.2rem;padding:.7rem 1.2rem;border-radius:999px;background:var(--sp-navy);color:#fff!important;font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important;line-height:1;transition:background .25s,color .25s,transform .25s}
.spc-v:hover{background:var(--sp-sky);color:var(--sp-navy)!important;transform:translateY(-1px)}

@media(max-width:767px){
  .spc-card{padding:.45rem .45rem .65rem!important;border-radius:.95rem!important}
  .spc-card .item-name,.spc-card .item-name a{font-size:.74rem!important}
  .spc-card .item-name{margin:.6rem .15rem .45rem!important}
  .spc{gap:.35rem;padding:0}
  .spc-b{padding:.45rem .55rem;gap:.3rem;border-radius:.65rem}
  .spc-f{gap:.45rem}
  .spc-i{width:1.05rem;height:1.05rem}
  .spc-et{font-size:.52rem;letter-spacing:.05em}
  .spc-tx strong,.spc-pr{font-size:.92rem}
  .spc-pr s{font-size:.6rem;margin-left:.25rem}
  .spc-tj{gap:.2rem;padding-top:.3rem}
  .spc-tj img{height:.85rem;max-width:1.6rem}
  .spc-v{align-self:stretch;padding:.7rem .8rem;font-size:.62rem;letter-spacing:.1em}
}
@media(prefers-reduced-motion:reduce){.spc-card,.spc-v{transition:none}}`;

  /* ---------- Utilidades ---------- */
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

  /* ---------- Estilos y fuente ---------- */
  var D = document;
  function init() {
    if (!D.querySelector('link[href*="family=Poppins"]')) {
      var f = D.createElement('link');
      f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap';
      D.head.appendChild(f);
    }
    var st = D.createElement('style');
    st.id = 'spcStyles';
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

  /* ---------- Armar las cajas en cada producto ---------- */
  function armar(c) {
    if (c.querySelector('.spc')) return;
    var it = c.closest('.js-item-product'); if (!it) return;
    var pd = c.querySelector('.js-price-display'); if (!pd) return;
    var pr = parseFloat(pd.getAttribute('data-product-price')) / 100; if (!pr) return;
    var cp = c.querySelector('.js-compare-price-display');
    var antes = cp ? pn(cp.textContent) : 0;
    var a = it.querySelector('.item-name a[href], .item-image a[href], a[href]');

    c.insertAdjacentHTML('beforeend',
      '<div class="spc">' +
        '<div class="spc-b spc-l"><div class="spc-f"><span class="spc-i">' + ICO_LISTA + '</span>' +
          '<span class="spc-tx"><span class="spc-et">Precio de lista</span>' +
          '<span class="spc-pr">' + fm(pr) + (antes > pr ? '<s>' + fm(antes) + '</s>' : '') + '</span></span></div></div>' +
        '<div class="spc-b spc-t"><div class="spc-f"><span class="spc-i">' + ICO_TRANSF + '</span>' +
          '<span class="spc-tx"><span class="spc-et">Transferencia · ' + Math.round(DESC_TRANSF * 100) + '% OFF</span>' +
          '<strong>' + fm(pr * (1 - DESC_TRANSF)) + '</strong></span></div></div>' +
        '<div class="spc-b spc-q"><div class="spc-f"><span class="spc-i">' + ICO_CUOTAS + '</span>' +
          '<span class="spc-tx"><span class="spc-et">' + CUOTAS + ' cuotas sin interés</span>' +
          '<strong>' + fm(pr / CUOTAS) + '</strong></span></div>' +
          '<div class="spc-tj">' + TJ + '</div></div>' +
        '<a class="spc-v" href="' + (a ? a.getAttribute('href') : '#') + '">Ver más →</a>' +
      '</div>');

    var n = c;
    while (n.parentElement && n.parentElement !== it) n = n.parentElement;
    (n.parentElement === it && n !== it ? n : it).classList.add('spc-card');
  }

  function render() {
    [].forEach.call(D.querySelectorAll('.js-item-product .item-price-container'), armar);
  }

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init);
  else init();
})();


/* ====== PÁGINA DE PRODUCTO · Simone Shoes ======
   Solo en páginas de producto (/productos/...). Agrega:
   - Precio grande + tarjeta "Mejor precio" por transferencia
   - 3 cuotas sin interés
   - Barra de envío gratis, estrellas y reseñas en carrusel infinito
   - Medios de pago, confianza, ayuda por WhatsApp y preguntas
   - Celular: barra fija abajo con foto + "Comprar" al bajar
   Las reseñas se editan en el bloque RS. */
(function () {
  if (window.__sbProd) return;
  if (!/\/productos\/[^\/]+/i.test(location.pathname.replace(/\/+$/, ''))) return;
  window.__sbProd = true;

  /* ---------- Configuración (editable) ---------- */
  var CFG = {
    transf: window.SB_DESC,                       /* % de descuento por transferencia (se toma de SB_DESC, arriba de todo) */
    cuotas: 3,                                    /* cuotas sin interés */
    puntaje: '4,9',                               /* puntaje que se muestra */
    envio: 'Envío gratis a partir de ' + window.SB_ENVIO_TXT     /* texto de la barra de envío */
  };
  var MENSAJE = 'Hola! Quiero consultar por: ';

  /* [nombre, ciudad, producto comprado, comentario, estrellas (1 a 5)] */
  var RS = [
    ['Micaela R.', 'Salta', 'Zapatillas Nike', 'Llegaron rapidísimo y son idénticas a las fotos. El talle me quedó perfecto, ya estoy mirando otro par.', 5],
    ['Lucas G.', 'San Salvador de Jujuy', 'Zapatillas Vans', 'Excelente atención por WhatsApp, me ayudaron a elegir el talle. Súper recomendable.', 5],
    ['Camila F.', 'Tucumán', 'Zapatillas New Balance', 'Muy cómodas y la calidad es increíble. Pagué por transferencia con el ' + window.SB_DESC + '% OFF y el envío fue gratis.', 5],
    ['Agustín P.', 'Palpalá', 'Zapatillas Jordan', 'Las busqué por todos lados y acá las encontré. Llegaron impecables y bien empaquetadas.', 5],
    ['Florencia S.', 'Córdoba', 'Zapatillas Adidas', 'Todo muy fácil, desde la compra hasta que me llegó. Se nota que cuidan cada detalle.', 5],
    ['Mateo L.', 'Orán', 'Zapatillas Nike', 'Compré en 3 cuotas sin interés y llegaron en pocos días. Muy conforme con la compra.', 5],
    ['Sofía M.', 'Salta', 'Zapatillas Puma', 'Hermosas y livianas. Me respondieron todas las dudas al instante, de 10.', 5],
    ['Joaquín C.', 'San Pedro de Jujuy', 'Zapatillas Vans', 'Segunda vez que compro y siempre llega todo perfecto. Ya las recomendé a mis amigos.', 5],
    ['Valentina A.', 'Rosario', 'Zapatillas Nike', 'Me llegaron a Rosario sin costo de envío. El empaque impecable y las zapatillas hermosas.', 5],
    ['Nicolás B.', 'Buenos Aires', 'Zapatillas New Balance', 'Dudaba de comprar online pero salió todo perfecto. Excelente calidad y muy buen precio.', 5],
    ['Rocío V.', 'Tucumán', 'Zapatillas Adidas', 'El talle me quedó justo y el color es igual al de la foto. Muy buena atención.', 5],
    ['Franco D.', 'Salta', 'Zapatillas Jordan', 'Atención personalizada de verdad, me asesoraron en todo momento. Las mejores.', 5],
    ['Julieta N.', 'Mendoza', 'Zapatillas Puma', 'Compra segura y rápida. Me mantuvieron informada del envío hasta que llegó.', 5],
    ['Tomás R.', 'Palpalá', 'Zapatillas Vans', 'Muy buena calidad por el precio que pagás. Llegaron antes de lo que esperaba.', 4]
  ];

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
  function fmt(v) { return '$' + Math.round(v).toLocaleString('es-AR'); }
  function isMine(el) { return !!(el.closest && el.closest('.spp-pay,.spp-after,.spp-bar')); }
  function addCSS(css) {
    var s = document.createElement('style');
    s.id = 'sppStyles';
    s.appendChild(document.createTextNode(css));
    document.head.appendChild(s);
  }

  function start() {
    if (window.__sppDone) return true;
    var form = document.querySelector("form.js-product-form, form#product_form, form[data-store^='product-form'], .js-product-form");
    if (!form) return false;
    window.__sppDone = true;

    /* ---------- Fuentes ---------- */
    if (!document.querySelector('link[href*="family=Anton"]') || !document.querySelector('link[href*="family=Poppins"]')) {
      var f = document.createElement('link');
      f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Poppins:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(f);
    }

    /* ---------- CSS ---------- */
    addCSS(`
.spp-pay,.spp-after,.spp-bar{--spp-n:#2f4058;--spp-ink:#16202e;--spp-blue:#0b5fe0;--spp-sky:#b5d8f7;--spp-pale:#eaf3fb;--spp-bg:#f5f9fd;--spp-line:#dce7f2;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.spp-pay *,.spp-after *,.spp-bar *{box-sizing:border-box}
.spp-hide{display:none !important}

@keyframes sppMarq{from{transform:translateX(0)}to{transform:translateX(-50%)}}

.spp-title{font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif !important;font-weight:400 !important;text-transform:uppercase;letter-spacing:.01em !important;line-height:1.05 !important;color:#16202e}
.spp-lbl{display:block;width:100%;flex-basis:100%;margin:16px 0 2px;font-family:"Poppins",sans-serif;font-size:12px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#7b8898}
.spp-price{font-family:"Poppins",sans-serif !important;font-weight:800 !important;letter-spacing:-.02em;font-size:clamp(2.3rem,5vw,3.3rem) !important;line-height:1.05 !important;color:#16202e}

.spp-pay{margin:20px 0 22px;display:grid;gap:12px;min-width:0;max-width:100%}
.spp-best{display:grid;grid-template-columns:auto 1fr auto;grid-template-areas:"ic lb pr" "ic sb pr";column-gap:16px;align-items:center;padding:18px 22px;border-radius:22px;background:linear-gradient(135deg,#3b506d 0%,#2f4058 55%,#243247 100%);color:#fff;box-shadow:0 12px 28px rgba(47,64,88,.32)}
.spp-best-ic{grid-area:ic;width:50px;height:50px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08);border:1px solid rgba(181,216,247,.4);color:var(--spp-sky)}
.spp-best-ic svg{width:24px;height:24px}
.spp-best-lb{grid-area:lb;font-size:12px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,.65)}
.spp-best-sb{grid-area:sb;font-size:15px;line-height:1.35;color:rgba(255,255,255,.92)}
.spp-best-pr{grid-area:pr;font-size:clamp(1.9rem,3vw,2.4rem);font-weight:800;letter-spacing:-.02em;line-height:1;color:#fff}
.spp-cuo{display:flex;align-items:center;gap:12px;padding:14px 22px;border:1px solid var(--spp-line);border-radius:999px;background:#fff;font-size:14px;color:#3b4656}
.spp-cuo svg{width:22px;height:22px;color:#7b8898;flex:none}
.spp-cuo span{flex:1;text-align:center;letter-spacing:.5px;text-transform:uppercase}
.spp-cuo strong{font-size:1.4rem;font-weight:800;color:#16202e;letter-spacing:-.01em}

.spp-after{margin-top:22px;min-width:0;max-width:100%}
.spp-after p{margin:0}
.spp-ship{display:flex;align-items:center;gap:14px;margin-bottom:14px;padding:14px 18px;border-radius:14px;background:var(--spp-pale);border:1px solid var(--spp-sky);color:var(--spp-n);font-size:16px;line-height:1.3}
.spp-ship-ic{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--spp-n);color:#fff}
.spp-ship-ic svg{width:17px;height:17px}
.spp-ship b{font-weight:800}
.spp-rate{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin-bottom:10px;font-size:15px;color:#5a6676}
.spp-rate i{font-style:normal;color:var(--spp-blue);letter-spacing:2px;font-size:17px}
.spp-rate b{color:#16202e;font-weight:800}
.spp-rev{width:0;min-width:100%;max-width:100%;contain:inline-size;overflow:hidden;margin-bottom:16px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.spp-rev-track{display:flex;width:max-content;animation:sppMarq 80s linear infinite}
.spp-rev:hover .spp-rev-track,.spp-rev:active .spp-rev-track{animation-play-state:paused}
.spp-rc{flex:0 0 auto;width:250px;margin-right:12px;padding:14px 16px;background:linear-gradient(180deg,#fff,#f6faff);border:1px solid var(--spp-line);border-radius:16px}
.spp-rc i{display:block;margin-bottom:6px;font-style:normal;color:var(--spp-blue);font-size:12px;letter-spacing:2px}
.spp-rc p{margin:0 0 8px;font-size:14px;line-height:1.4;color:#333;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.spp-rc b{font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#16202e}
.spp-pays{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.spp-pays img{height:30px;width:auto;padding:4px 7px;border:1px solid var(--spp-line);border-radius:8px;background:#fff;object-fit:contain}
.spp-trust{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:14px}
.spp-tc{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:16px 10px;border:1px solid var(--spp-line);border-radius:16px;background:#fff}
.spp-tc svg{width:20px;height:20px;color:var(--spp-blue)}
.spp-tc strong{font-size:15px;font-weight:700;line-height:1.2;color:#16202e}
.spp-tc span{font-size:12.5px;line-height:1.35;color:#6b7684}
.spp-help{text-align:center;margin-bottom:22px !important;font-size:15px;color:#3b4656}
.spp-help a{color:var(--spp-blue) !important;font-weight:700;text-decoration:underline !important;text-underline-offset:3px}
.spp-faq{margin-bottom:10px}
.spp-fi{margin-bottom:8px;border:1px solid var(--spp-line);border-radius:14px;background:var(--spp-bg);overflow:hidden}
.spp-fq{width:100%;display:flex;align-items:center;gap:12px;padding:16px 16px;background:none;border:0;cursor:pointer;text-align:left;color:#16202e;font-family:inherit;font-size:13px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;line-height:1.35}
.spp-fq svg{flex:none;width:20px;height:20px;color:var(--spp-n)}
.spp-fq span{flex:1}
.spp-fq em{flex:none;position:relative;width:18px;height:18px}
.spp-fq em::before,.spp-fq em::after{content:"";position:absolute;top:50%;left:50%;background:#16202e;transform:translate(-50%,-50%);transition:opacity .25s ease}
.spp-fq em::before{width:14px;height:2px}
.spp-fq em::after{width:2px;height:14px}
.spp-fi.on .spp-fq em::after{opacity:0}
.spp-fa{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease}
.spp-fa>div{overflow:hidden}
.spp-fi.on .spp-fa{grid-template-rows:1fr}
.spp-fa p{padding:0 18px 18px 48px;font-size:14.5px;line-height:1.6;color:#5a6676}

.spp-bar{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:95;display:none;align-items:center;gap:10px;padding:10px 12px;background:#fff;border:1px solid var(--spp-line);border-radius:22px;box-shadow:0 10px 36px rgba(47,64,88,.3);transform:translateY(150%);transition:transform .35s ease}
.spp-bar.on{transform:none}
.spp-bar img{flex:none;width:52px;height:52px;object-fit:cover;border-radius:12px;background:var(--spp-pale)}
.spp-bar-i{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.25}
.spp-bar-i strong{font-size:13px;font-weight:700;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#16202e}
.spp-bar-i span{font-size:16px;font-weight:800;color:#16202e}
.spp-bar-i em{font-style:normal;font-size:13px;font-weight:700;color:var(--spp-blue)}
.spp-bar-s{flex:none;max-width:84px;height:46px;padding:0 8px;border:1px solid #ccd8e6;border-radius:999px;background:#fff;font-family:inherit;font-size:14px;color:#16202e}
.spp-bar-b{flex:none;height:46px;padding:0 22px;border:0;border-radius:999px;background:linear-gradient(135deg,#3d86f0 0%,#0b5fe0 55%,#0948ae 100%);color:#fff;font-family:inherit;font-size:13px;font-weight:800;letter-spacing:2px;text-transform:uppercase;cursor:pointer;animation:sppPulse 2.2s ease-out infinite}
.spp-bar-b:active{filter:brightness(.92)}

@keyframes sppPulse{
  0%{box-shadow:0 0 0 0 rgba(11,95,224,.55),0 12px 26px rgba(11,95,224,.38)}
  70%{box-shadow:0 0 0 16px rgba(11,95,224,0),0 12px 26px rgba(11,95,224,.38)}
  100%{box-shadow:0 0 0 0 rgba(11,95,224,0),0 12px 26px rgba(11,95,224,.38)}
}
.spp-row{align-items:center}
.spp-row>[class*="col-8"]{padding-left:12px !important}
.spp-row .form-quantity{height:58px;border:1px solid var(--spp-line,#dce7f2);border-radius:999px;background:#fff;overflow:hidden}
.spp-row .form-quantity .form-control{border:0 !important;background:transparent !important;box-shadow:none !important;height:100%;text-align:center;font-weight:700}
.spp-buy{border:0 !important;border-radius:999px !important;height:58px;min-height:58px;padding-top:0 !important;padding-bottom:0 !important;background:linear-gradient(135deg,#3d86f0 0%,#0b5fe0 55%,#0948ae 100%) !important;color:#fff !important;font-family:"Poppins",sans-serif;font-size:15px !important;font-weight:800 !important;letter-spacing:3px !important;text-transform:uppercase;line-height:58px;cursor:pointer;animation:sppPulse 2.2s ease-out infinite;transition:transform .2s ease,filter .2s ease}
.spp-buy:hover{transform:translateY(-2px);filter:brightness(1.08)}
.spp-buy:active{transform:scale(.98)}
.spp-buy:disabled,.spp-buy.disabled{animation:none;filter:grayscale(.35);opacity:.75;cursor:not-allowed}
@media (max-width:900px){
  .spp-best{grid-template-columns:auto 1fr;grid-template-areas:"ic lb" "ic pr" "ic sb";padding:16px 18px;row-gap:2px;border-radius:20px}
  .spp-best-ic{width:46px;height:46px}
  .spp-best-pr{font-size:2rem}
  .spp-cuo{padding:13px 18px}
  .spp-trust{gap:8px}
  .spp-tc{padding:14px 6px}
  .spp-tc strong{font-size:14px}
  .spp-tc span{font-size:12px}
  .spp-bar{display:flex}
  body.spp-has-bar{padding-bottom:92px}
}
@media (prefers-reduced-motion:reduce){
  .spp-rev-track,.spp-buy,.spp-bar-b{animation:none}
  .spp-rev{overflow-x:auto;-webkit-mask-image:none;mask-image:none}
  .spp-bar,.spp-fa{transition:none}
}`);

    /* ---------- Elementos de la página ---------- */
    var h1 = null, hs = document.querySelectorAll('h1');
    for (var i = 0; i < hs.length; i++) {
      if (!hs[i].closest('header,nav,footer') && hs[i].textContent.trim()) { h1 = hs[i]; break; }
    }
    if (h1) h1.classList.add('spp-title');

    var priceEl = null, pe = document.querySelectorAll('.js-price-display');
    for (var j = 0; j < pe.length; j++) {
      if (!pe[j].closest(".js-item-product,.item-product,.js-product-related,[data-store^='product-item']")) { priceEl = pe[j]; break; }
    }
    if (priceEl) {
      priceEl.classList.add('spp-price');
      priceEl.insertAdjacentHTML('beforebegin', '<span class="spp-lbl">Precio</span>');
    }

    var nombre = h1 ? h1.textContent.trim() : document.title;
    var WAMSG = MENSAJE + nombre;
    var WA = window.__sbWA ? window.__sbWA(WAMSG) : '/contacto/';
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
    pay.className = 'spp-pay';
    pay.innerHTML =
      '<div class="spp-best">' +
        '<span class="spp-best-ic">' + ICO.card + '</span>' +
        '<span class="spp-best-lb">Mejor precio</span>' +
        '<span class="spp-best-sb">Por transferencia · ahorrás <b data-s></b></span>' +
        '<strong class="spp-best-pr" data-t></strong>' +
      '</div>' +
      '<div class="spp-cuo">' + ICO.card + '<span>' + CFG.cuotas + ' cuotas sin interés</span><strong data-c></strong></div>';
    form.insertAdjacentElement('beforebegin', pay);

    /* ---------- Bloque debajo del formulario ---------- */
    var after = document.createElement('div');
    after.className = 'spp-after';

    var revHTML = '';
    RS.forEach(function (rv) {
      var n = Math.max(1, Math.min(5, rv[4] || 5));
      var c = document.createElement('div'); c.className = 'spp-rc';
      var s = document.createElement('i'); s.textContent = '★★★★★'.slice(0, n);
      var p = document.createElement('p'); p.textContent = rv[3] || '';
      var b = document.createElement('b'); b.textContent = rv[0] || '';
      c.appendChild(s); c.appendChild(p); c.appendChild(b);
      revHTML += c.outerHTML;
    });

    /* Logos de medios de pago (CDN de Tienda Nube) */
    var LOGO_BASE = 'https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/';
    var LOGOS = [['visa@2x.png', 'visa'], ['mastercard@2x.png', 'mastercard'], ['amex@2x.png', 'amex'], ['ar/tarjeta-naranja@2x.png', 'tarjeta naranja'], ['nativa@2x.png', 'nativa'], ['ar/cabal@2x.png', 'cabal'], ['mercadopago@2x.png', 'mercadopago'], ['maestro@2x.png', 'maestro']];
    var logosHTML = LOGOS.map(function (l) {
      return '<img src="' + LOGO_BASE + l[0] + '" alt="' + l[1] + '" loading="lazy" onerror="this.remove()">';
    }).join('');

    function faqItem(ico, q, a) {
      return '<div class="spp-fi"><button class="spp-fq" type="button" aria-expanded="false">' + ico + '<span>' + q + '</span><em></em></button><div class="spp-fa"><div><p>' + a + '</p></div></div></div>';
    }

    after.innerHTML =
      '<div class="spp-ship"><span class="spp-ship-ic">' + ICO.bolt + '</span><p><b>' + CFG.envio + '</b></p></div>' +
      '<div class="spp-rate"><i aria-hidden="true">★★★★★</i><b>' + CFG.puntaje + '</b><span>· Clientes verificados</span></div>' +
      '<div class="spp-rev" aria-label="Reseñas de clientes"><div class="spp-rev-track">' + revHTML + revHTML + '</div></div>' +
      '<div class="spp-pays" aria-label="Medios de pago">' + logosHTML + '</div>' +
      '<div class="spp-trust">' +
        '<div class="spp-tc">' + ICO.back + '<strong>Cambios</strong><span>Coordinamos el cambio con vos</span></div>' +
        '<div class="spp-tc">' + ICO.chat + '<strong>Atención personalizada</strong><span>Te respondemos por WhatsApp</span></div>' +
        '<div class="spp-tc">' + ICO.truck + '<strong>Envío gratis</strong><span>A partir de ' + window.SB_ENVIO_TXT + '</span></div>' +
      '</div>' +
      '<p class="spp-help">¿Dudas con el talle o el producto? <a href="' + WA + '" data-sbwa="' + WAMSG.replace(/"/g, '&quot;') + '" target="_blank" rel="noopener">Escribinos por WhatsApp</a></p>' +
      '<div class="spp-faq">' +
        faqItem(ICO.shield, '¿Qué pasa si tengo un problema con mi compra?', 'Escribinos por WhatsApp y lo resolvemos lo antes posible. Estamos para ayudarte antes y después de tu compra.') +
        faqItem(ICO.back, '¿Puedo cambiar mis zapatillas si no me quedan?', 'Sí. Escribinos por WhatsApp y coordinamos el cambio con vos. Queremos que estés conforme con tu compra.') +
        faqItem(ICO.truck, '¿Cómo sé dónde está mi pedido?', 'Una vez despachado, te avisamos con el seguimiento para que sigas tu envío.') +
      '</div>';
    form.insertAdjacentElement('afterend', after);

    /* Acordeón: una abierta a la vez */
    var fis = after.querySelectorAll('.spp-fi');
    [].forEach.call(fis, function (fi) {
      fi.querySelector('.spp-fq').addEventListener('click', function () {
        var was = fi.classList.contains('on');
        [].forEach.call(fis, function (o) { o.classList.remove('on'); o.querySelector('.spp-fq').setAttribute('aria-expanded', 'false'); });
        if (!was) { fi.classList.add('on'); fi.querySelector('.spp-fq').setAttribute('aria-expanded', 'true'); }
      });
    });

    /* ---------- Barra fija (celular) ---------- */
    var bar = document.createElement('div');
    bar.className = 'spp-bar';
    bar.innerHTML = (imgSrc ? '<img alt="" src="">' : '') +
      '<div class="spp-bar-i"><strong></strong><span data-bp></span><em data-bt></em></div>' +
      '<button type="button" class="spp-bar-b">Comprar</button>';
    if (imgSrc) bar.querySelector('img').setAttribute('src', imgSrc);
    bar.querySelector('strong').textContent = nombre;
    document.body.appendChild(bar);

    var barBtn = bar.querySelector('.spp-bar-b');
    function realBtn() { return form.querySelector('input.js-prod-submit-form, .js-prod-submit-form, .js-addtocart, input[type=submit], button[type=submit]'); }

    barBtn.addEventListener('click', function () {
      var b = realBtn();
      if (b && !b.disabled) b.click();
      else form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    /* Selector de talle/variante espejo (solo si hay un único selector) */
    var sels = form.querySelectorAll('select');
    if (sels.length === 1) {
      var real = sels[0];
      var mir = document.createElement('select');
      mir.className = 'spp-bar-s';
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

    /* Aparece cuando el botón original ya quedó arriba */
    var target = realBtn() || form;
    function toggleBar(on) {
      bar.classList.toggle('on', on);
      document.body.classList.toggle('spp-has-bar', on);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        var e = es[0];
        toggleBar(!e.isIntersecting && e.boundingClientRect.top < 0);
      }, { threshold: 0 }).observe(target);
    }

    /* ---------- Limpiar textos/íconos repetidos entre el precio y el botón ---------- */
    function hideDup() {
      var root = form;
      while (root.parentElement && h1 && !root.contains(h1)) root = root.parentElement;
      var all = root.querySelectorAll('*'), label = null, a, el;
      /* Se conserva la etiqueta "-24% OFF" junto al precio */
      for (a = 0; a < all.length; a++) {
        var tx = all[a].textContent.trim();
        if (tx.length < 20 && /^-?\s*\d+\s*%\s*off$/i.test(tx) && !isMine(all[a])) { label = all[a]; break; }
      }
      if (priceEl) {
        for (a = 0; a < all.length; a++) {
          el = all[a];
          if (isMine(el) || el.classList.contains('spp-hide')) continue;
          if (el.contains(form) || el.contains(pay) || (h1 && el.contains(h1))) continue;
          if (el === priceEl || el.contains(priceEl) || priceEl.contains(el)) continue;
          if (label && (el === label || el.contains(label) || label.contains(el))) continue;
          if (el.closest('[role=dialog],.modal,.js-modal,header,footer,nav')) continue;
          if (!(priceEl.compareDocumentPosition(el) & 4)) continue;
          if (!(el.compareDocumentPosition(pay) & 4)) continue;
          el.classList.add('spp-hide');
        }
      }
      /* Respaldo: textos de transferencia sueltos */
      var els = root.querySelectorAll('div,p,span,li');
      for (var k = 0; k < els.length; k++) {
        var e2 = els[k];
        if (isMine(e2) || e2.classList.contains('spp-hide')) continue;
        if (e2.closest('[role=dialog],.modal,.js-modal,.user-content,header,footer,nav')) continue;
        if (e2.contains(form) || (h1 && e2.contains(h1)) || (priceEl && e2.contains(priceEl)) || e2.contains(pay)) continue;
        var own = '';
        for (var q = 0; q < e2.childNodes.length; q++) { if (e2.childNodes[q].nodeType === 3) own += e2.childNodes[q].nodeValue; }
        if (/transferencia/i.test(own)) e2.classList.add('spp-hide');
      }
    }

    /* ---------- Botón "Comprar" ---------- */
    function styleBuy() {
      var b = form.querySelector('input.js-prod-submit-form, .js-prod-submit-form');
      var ph = form.querySelector('.js-addtocart-placeholder');
      if (b) {
        b.classList.add('spp-buy');
        if (/agregar al carrito/i.test(b.value || '')) b.value = 'Comprar';
        var row = b.closest('.row');
        if (row) row.classList.add('spp-row');
      }
      if (ph) {
        ph.classList.add('spp-buy');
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


/* ====== BARRA DE ANUNCIOS · Simone Shoes ======
   Va arriba de todo, en el inicio y en las páginas de producto.
   Editá los mensajes en el bloque MSGS. */
(function () {
  if (window.__sbAnn || document.getElementById('sbAnn')) return;
  var path = location.pathname.replace(/\/+$/, '');
  var esInicio = path === '' || /^\/[a-z]{2}(-[a-z]{2})?$/i.test(path);
  var esProducto = /\/productos\/[^\/]+/i.test(path);
  if (!esInicio && !esProducto) return;
  window.__sbAnn = true;

  var I = {
    tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/></svg>',
    truck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 6h12v10h-12z"/><path d="M13.5 9.5h4l3 3V16h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
    card: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/></svg>'
  };
  /* ---------- Mensajes (editables) ---------- */
  var MSGS = [
    [I.tag,   '<b>' + window.SB_DESC + '% OFF</b> por transferencia'],
    [I.truck, 'Envío gratis <b>a partir de ' + window.SB_ENVIO_TXT + '</b>'],
    [I.card,  '<b>3 cuotas</b> sin interés']
  ];

  var css = `
.sba{position:relative;z-index:50;width:100%;overflow:hidden;background:linear-gradient(90deg,#1b2839,#2f4058 50%,#1b2839);color:#fff;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.sba *{box-sizing:border-box;margin:0;padding:0}
.sba-track{display:inline-flex;align-items:center;white-space:nowrap;padding:10px 0;animation:sbaMove 38s linear infinite;will-change:transform}
.sba:hover .sba-track{animation-play-state:paused}
.sba-half{display:inline-flex;align-items:center;flex:none}
.sba-it{display:inline-flex;align-items:center;gap:9px;padding:0 24px;font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;line-height:1}
.sba-it svg{flex:none;width:16px;height:16px;fill:none;stroke:#b5d8f7;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sba-it b{color:#b5d8f7;font-weight:800}
.sba-sep{color:#6f93bd;font-size:10px;line-height:1}
@keyframes sbaMove{to{transform:translateX(-50%)}}
@media(max-width:700px){.sba-track{padding:9px 0}.sba-it{font-size:11px;padding:0 18px}}
@media(prefers-reduced-motion:reduce){
  .sba-track{animation:none;width:100%;justify-content:center;flex-wrap:wrap;padding:8px 10px}
  .sba-half+.sba-half{display:none}
}`;

  var set = '';
  for (var r = 0; r < 3; r++) MSGS.forEach(function (m) { set += '<span class="sba-it">' + m[0] + '<span>' + m[1] + '</span></span><span class="sba-sep">✦</span>'; });
  var half = '<div class="sba-half">' + set + '</div>';

  function montar() {
    if (document.getElementById('sbAnn')) return;
    if (!document.querySelector('link[href*="family=Poppins"]')) {
      var f = document.createElement('link');
      f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(f);
    }
    var st = document.createElement('style');
    st.id = 'sbaStyles';
    st.textContent = css;
    document.head.appendChild(st);
    var bar = document.createElement('div');
    bar.className = 'sba';
    bar.id = 'sbAnn';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Promociones');
    bar.innerHTML = '<div class="sba-track">' + half + half.replace('class="sba-half"', 'class="sba-half" aria-hidden="true"') + '</div>';
    document.body.insertBefore(bar, document.body.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();


/* ====== CARRITO · Simone Shoes ======
   Mejora el carrito lateral (en todas las páginas):
   - Contador "Tu carrito se guarda por"
   - "Te faltan $X para el ENVÍO GRATIS" con barra animada
   - Reseñas en carrusel (genera confianza)
   - Total + "Iniciá el pago con:" (tarjeta / transferencia) + logos de tarjetas
   Si no puede leer el total del carrito, no toca nada. */
(function () {
  if (window.__sbCart) return;
  window.__sbCart = true;

  var CFG = { gratis: window.SB_ENVIO, transf: window.SB_DESC, cuotas: 3, minutos: 15 };
  var KEY = 'sbCartExp';
  var LOGO = 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/Logo%20de%20Simone%20Shoes%20con%20letras%20curvadas.png';
  var LOGOS_BASE = 'https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/';
  var LOGOS = ['visa', 'mastercard', 'amex', 'ar/tarjeta-naranja', 'nativa', 'ar/cabal', 'mercadopago', 'maestro'];

  /* [nombre, comentario] */
  var RSC = [
    ['Micaela R.', 'Llegaron rapidísimo y son idénticas a las fotos. El talle me quedó perfecto.'],
    ['Lucas G.', 'Excelente atención por WhatsApp, me ayudaron a elegir el talle.'],
    ['Camila F.', 'Muy cómodas y la calidad es increíble. Pagué por transferencia con el ' + window.SB_DESC + '% OFF.'],
    ['Agustín P.', 'Llegaron impecables y bien empaquetadas. Súper recomendable.'],
    ['Florencia S.', 'Todo muy fácil, desde la compra hasta que me llegó.'],
    ['Mateo L.', 'Compré en 3 cuotas sin interés y llegaron en pocos días.'],
    ['Sofía M.', 'Hermosas y livianas. Me respondieron todas las dudas al instante.'],
    ['Nicolás B.', 'Dudaba de comprar online pero salió todo perfecto. Excelente calidad.']
  ];

  var D = document, mo = null, io = null, pend = false;

  var css = `
.sbk,.sbk *{box-sizing:border-box}
.sbk{--n:#2f4058;--blue:#0b5fe0;--sky:#b5d8f7;--pale:#eaf3fb;--line:#dce7f2;--ink:#16202e;font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:var(--ink)}
.sbk-hide{display:none !important}
/* Texto nativo "O $xx con transferencia" del carrito */
.js-payment-discount-price-cart-container,.cart-secondary-total-container{display:none !important}
.sbk-more{display:inline-block !important;text-decoration:underline !important;text-underline-offset:5px;text-decoration-thickness:1.5px;font-size:18px !important;font-weight:600 !important;letter-spacing:.01em}
.sbk-top,.sbk-pay{display:block !important;visibility:visible !important}
.sbk-top{display:grid !important;gap:16px;margin:4px 0 18px;width:100%}
.sbk-time{display:flex;align-items:center;justify-content:center;gap:10px;padding:13px 16px;border-radius:12px;background:linear-gradient(135deg,#3d86f0 0%,#0b5fe0 55%,#0948ae 100%);color:#fff;font-size:15px;font-weight:600;line-height:1.1;box-shadow:0 8px 20px rgba(11,95,224,.28)}
.sbk-time svg{flex:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sbk-time b{font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:26px;letter-spacing:.04em;font-variant-numeric:tabular-nums;line-height:1}
.sbk-time.low{animation:sbkLow 1s ease-in-out infinite}
@keyframes sbkLow{0%,100%{filter:none}50%{filter:brightness(1.18)}}
.sbk-ship-t{margin:0 0 4px;font-size:15px;line-height:1.35;color:var(--ink)}
.sbk-ship-t b{font-weight:700}
.sbk-ship-t em{font-style:normal;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-size:1.3em;letter-spacing:.02em;text-transform:uppercase;line-height:1}
.sbk-bar{position:relative;height:8px;margin:24px 20px 6px;border-radius:8px;background:#e3ecf6}
.sbk-fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:8px;background:linear-gradient(90deg,var(--sky),var(--blue));transition:width 1.2s cubic-bezier(.2,.9,.2,1);overflow:hidden}
.sbk-fill::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.65) 50%,transparent 70%);transform:translateX(-100%);animation:sbkShine 2.2s linear infinite}
@keyframes sbkShine{to{transform:translateX(100%)}}
.sbk-tag{position:absolute;top:50%;left:0;width:40px;height:40px;margin:-20px 0 0 -20px;transition:left 1.2s cubic-bezier(.2,.9,.2,1);z-index:2}
.sbk-tag span{display:grid;place-items:center;width:100%;height:100%;padding:6px;border-radius:50%;background:var(--n);border:2px solid var(--sky);box-shadow:0 6px 14px rgba(47,64,88,.38);animation:sbkBob 2.4s ease-in-out infinite}
.sbk-tag img{display:block;width:100%;height:auto}
@keyframes sbkBob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-3px) rotate(4deg)}}
.sbk-ends{display:flex;justify-content:space-between;gap:10px;margin:16px 0 0;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#7b8898}

.sbk-pay{margin:10px 0 18px;width:100%}

/* Reseñas */
.sbk-rate{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin:0 0 10px;font-size:14px;color:#5a6676}
.sbk-rate i{font-style:normal;color:var(--blue);letter-spacing:2px;font-size:16px}
.sbk-rate b{color:var(--ink);font-weight:800}
.sbk-rev{width:0;min-width:100%;max-width:100%;contain:inline-size;overflow:hidden;margin:0 0 16px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.sbk-rev-track{display:flex;width:max-content;animation:sbkMarq 70s linear infinite}
.sbk-rev:hover .sbk-rev-track{animation-play-state:paused}
@keyframes sbkMarq{to{transform:translateX(-50%)}}
.sbk-rc{flex:0 0 auto;width:220px;margin-right:10px;padding:12px 14px;background:linear-gradient(180deg,#fff,#f6faff);border:1px solid var(--line);border-radius:14px}
.sbk-rc i{display:block;margin-bottom:5px;font-style:normal;color:var(--blue);font-size:12px;letter-spacing:2px}
.sbk-rc p{margin:0 0 7px;font-size:13px;line-height:1.4;color:#333;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;white-space:normal}
.sbk-rc b{font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:var(--ink)}

.sbk-total{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:0 0 16px;padding-top:16px;border-top:1px solid var(--line)}
.sbk-total span{font-size:12px;font-weight:700;letter-spacing:.28em;text-transform:uppercase;color:var(--n)}
.sbk-total strong{font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:2.7rem;line-height:1;color:var(--ink)}
.sbk-lab{margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:var(--ink)}
.sbk-opt{display:block;width:100%;margin:0 0 10px;padding:14px 16px 12px;text-align:left;border:2px solid var(--n) !important;border-radius:16px !important;background:#fff !important;color:var(--ink) !important;font-family:inherit;cursor:pointer;line-height:1.2;transition:transform .2s ease,box-shadow .2s ease}
.sbk-opt:hover{transform:translateY(-2px);box-shadow:0 12px 24px rgba(47,64,88,.22)}
.sbk-opt:active{transform:scale(.99)}
.sbk-opt-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.sbk-opt-nm{display:block;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-size:1.35rem;letter-spacing:.02em;text-transform:uppercase;line-height:1.05}
.sbk-opt-sb{display:block;margin-top:5px;font-size:13px;line-height:1.35;color:#5a6676}
.sbk-opt-sb b{font-weight:700;color:var(--ink)}
.sbk-opt-pr{flex:none;text-align:right;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-size:1.9rem;line-height:1}
.sbk-opt-pr s{display:block;margin-bottom:2px;font-family:"Poppins",sans-serif;font-size:12px;font-weight:500;opacity:.6}
.sbk-opt-go{display:flex;align-items:center;justify-content:space-between;margin-top:11px;padding-top:11px;border-top:1px solid var(--line);font-size:12px;font-weight:800;letter-spacing:.22em;text-transform:uppercase}
.sbk-opt-go svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:transform .25s ease}
.sbk-opt:hover .sbk-opt-go svg{transform:translateX(4px)}
.sbk-tr{background:linear-gradient(135deg,#3b506d 0%,#2f4058 55%,#1b2839 100%) !important;color:#fff !important}
.sbk-tr .sbk-opt-sb{color:rgba(255,255,255,.78)}
.sbk-tr .sbk-opt-sb b{color:#fff}
.sbk-tr .sbk-opt-go{border-color:rgba(255,255,255,.22)}
.sbk-tr .sbk-opt-pr{color:#fff}
.sbk-off{display:inline-block;margin-left:8px;padding:3px 8px;border-radius:6px;background:var(--sky);color:var(--n);font-family:"Poppins",sans-serif;font-size:12px;font-weight:800;letter-spacing:0;vertical-align:middle}
.sbk-logos{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:14px}
.sbk-logos img{height:26px;width:auto;max-width:48px;padding:3px 6px;border:1px solid var(--line);border-radius:6px;background:#fff;object-fit:contain}
@media(max-width:480px){
  .sbk-time{font-size:13px;padding:12px 12px}
  .sbk-time b{font-size:23px}
  .sbk-ship-t{font-size:14px}
  .sbk-total strong{font-size:2.3rem}
  .sbk-opt-nm{font-size:1.2rem}
  .sbk-opt-pr{font-size:1.6rem}
}
@media(prefers-reduced-motion:reduce){
  .sbk-fill,.sbk-tag{transition:none}
  .sbk-fill::after,.sbk-tag span,.sbk-time.low,.sbk-rev-track{animation:none}
  .sbk-rev{overflow-x:auto}
}`;

  /* ---------- Utilidades ---------- */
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
    var els = D.querySelectorAll('[data-sbk-t]');
    if (!els.length) return;
    var r = Math.max(0, expira() - Date.now()), s = Math.ceil(r / 1000);
    var txt = ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + (s % 60)).slice(-2);
    for (var i = 0; i < els.length; i++) {
      if (els[i].textContent !== txt) els[i].textContent = txt;
      var box = els[i].closest('.sbk-time');
      if (box) box.classList.toggle('low', r < 120000);
    }
  }

  /* ---------- Botón original "Iniciar compra" ---------- */
  function textoOk(el) { return /compra|pago|checkout|finalizar/i.test((el.value || el.textContent || '')); }
  function findSubmit() {
    var l = D.querySelectorAll('input[name="go_to_checkout"],button[name="go_to_checkout"],.js-ajax-cart-submit,[data-component="cart.checkout-button"]'), i;
    for (i = 0; i < l.length; i++) {
      if (l[i].closest('.sbk')) continue;
      if (l[i].getAttribute('name') === 'go_to_checkout' || textoOk(l[i])) return l[i];
    }
    l = D.querySelectorAll('input[type=submit],button,a.btn');
    for (i = 0; i < l.length; i++) {
      if (l[i].closest('.sbk')) continue;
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
      if (all[i].closest('.sbk')) continue;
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

  function buildTop() {
    var d = D.createElement('div');
    d.className = 'sbk sbk-top';
    d.innerHTML =
      '<div class="sbk-time">' + CLOCK + '<span>Tu carrito se guarda por</span><b data-sbk-t>15:00</b></div>' +
      '<div class="sbk-ship">' +
        '<p class="sbk-ship-t" data-sbk="shiptxt"></p>' +
        '<div class="sbk-bar"><span class="sbk-fill"></span><span class="sbk-tag"><span><img src="' + LOGO + '" alt=""></span></span></div>' +
        '<div class="sbk-ends"><span>$0</span><span>Envío gratis · ' + fm(CFG.gratis) + '</span></div>' +
      '</div>';
    return d;
  }
  function buildPay() {
    var logos = LOGOS.map(function (n) {
      return '<img src="' + LOGOS_BASE + n + '@2x.png" alt="" loading="lazy" onerror="this.remove()">';
    }).join('');
    var rv = RSC.map(function (r) {
      return '<div class="sbk-rc"><i>★★★★★</i><p>“' + r[1] + '”</p><b>' + r[0] + '</b></div>';
    }).join('');
    var d = D.createElement('div');
    d.className = 'sbk sbk-pay';
    d.innerHTML =
      '<div class="sbk-rate"><i aria-hidden="true">★★★★★</i><b>4,9</b><span>· Clientes verificados</span></div>' +
      '<div class="sbk-rev" aria-label="Reseñas de clientes"><div class="sbk-rev-track">' + rv + rv + '</div></div>' +
      '<div class="sbk-total"><span>Total:</span><strong data-sbk="total"></strong></div>' +
      '<p class="sbk-lab">Iniciá el pago con:</p>' +
      '<button type="button" class="sbk-opt sbk-cd" data-sbk-go>' +
        '<span class="sbk-opt-hd"><span><span class="sbk-opt-nm">Pago con tarjeta</span>' +
          '<span class="sbk-opt-sb"><b>' + CFG.cuotas + ' cuotas sin interés</b> de <span data-sbk="cuota"></span></span></span>' +
          '<span class="sbk-opt-pr" data-sbk="card"></span></span>' +
        '<span class="sbk-opt-go">Iniciar compra' + ARROW + '</span></button>' +
      '<button type="button" class="sbk-opt sbk-tr" data-sbk-go>' +
        '<span class="sbk-opt-hd"><span><span class="sbk-opt-nm">Transferencia<span class="sbk-off">-' + CFG.transf + '%</span></span>' +
          '<span class="sbk-opt-sb">Ahorrás <b data-sbk="save"></b> · elegila al pagar</span></span>' +
          '<span class="sbk-opt-pr"><s data-sbk="old"></s><span data-sbk="tr"></span></span></span>' +
        '<span class="sbk-opt-go">Iniciar compra' + ARROW + '</span></button>' +
      '<div class="sbk-logos" aria-label="Medios de pago">' + logos + '</div>';
    return d;
  }
  function setT(box, key, val) {
    var n = box.querySelector('[data-sbk="' + key + '"]');
    if (n) {
      if (key === 'shiptxt') { if (n.innerHTML !== val) n.innerHTML = val; }
      else if (n.textContent !== val) n.textContent = val;
    }
  }

  function animar(top) {
    var f = top.querySelector('.sbk-fill'), t = top.querySelector('.sbk-tag'), p = top.getAttribute('data-pct') || '0';
    if (!f || !t) return;
    f.style.transition = 'none'; t.style.transition = 'none';
    f.style.width = '0%'; t.style.left = '0%';
    void f.offsetWidth;
    f.style.transition = ''; t.style.transition = '';
    requestAnimationFrame(function () { f.style.width = p + '%'; t.style.left = p + '%'; });
  }
  function updateTop(top, total) {
    var rest = Math.max(0, CFG.gratis - total);
    var pct = Math.min(100, total / CFG.gratis * 100).toFixed(1);
    setT(top, 'shiptxt', rest > 0
      ? 'Te faltan <b>' + fm(rest) + '</b> para el <em>envío gratis</em>'
      : '¡Ya tenés <em>envío gratis</em> en tu compra!');
    if (top.getAttribute('data-pct') !== pct) {
      top.setAttribute('data-pct', pct);
      var f = top.querySelector('.sbk-fill'), t = top.querySelector('.sbk-tag');
      requestAnimationFrame(function () { requestAnimationFrame(function () { f.style.width = pct + '%'; t.style.left = pct + '%'; }); });
    }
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
    if (el.closest('.sbk') || el.contains(btn) || el.querySelector('img,.sbk,.js-cart-item,.js-ajax-cart-list')) return;
    var t = el, p = el.parentElement;
    if (p && p !== root && !p.contains(btn) && !p.querySelector('img,.sbk,.js-cart-item,.js-ajax-cart-list') &&
        p.children.length <= 3 && (p.textContent || '').length < 120) t = p;
    t.classList.add('sbk-hide');
  }
  function hideOriginals(root, btn) {
    var all = root.querySelectorAll('*'), i, el, t;
    for (i = 0; i < all.length; i++) {
      el = all[i];
      if (el.closest('.sbk') || el.closest('.sbk-hide')) continue;
      t = own(el);
      if (!t || t.length > 140) continue;
      if (/^(sub)?total:?$/i.test(t) || /env[ií]o gratis/i.test(t) || (/transferencia/i.test(t) && /%|off/i.test(t)) || /^o\s*\$\s*[\d.,]+/i.test(t)) ocultar(el, root, btn);
    }
    var bars = root.querySelectorAll('[role="progressbar"],.progress,.progress-bar');
    for (i = 0; i < bars.length; i++) ocultar(bars[i], root, btn);
    var mas = root.querySelectorAll('a,button');
    for (i = 0; i < mas.length; i++) {
      if (/^ver m[aá]s productos$/i.test((mas[i].textContent || '').trim())) mas[i].classList.add('sbk-more');
    }
    btn.classList.add('sbk-hide');
  }
  /* Nunca dejar oculto un contenedor que tenga nuestros bloques adentro */
  function reveal(n) {
    while (n && n !== D.body) { n.classList.remove('sbk-hide'); n = n.parentElement; }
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
    var pay = root.querySelector('.sbk-pay'), top = root.querySelector('.sbk-top');
    if (!(total > 0)) {
      if (pay || top) {
        stop();
        if (pay) pay.remove();
        if (top) top.remove();
        btn.classList.remove('sbk-hide');
        start();
      }
      return;
    }
    stop();
    try {
      expira();
      if (!pay) { pay = buildPay(); placePay(root, pay, btn); }
      if (!top) {
        top = buildTop();
        placeTop(root, top, pay);
        if ('IntersectionObserver' in window) {
          if (!io) io = new IntersectionObserver(function (es) {
            es.forEach(function (e) { if (e.isIntersecting) animar(e.target); });
          });
          io.observe(top);
        }
      }
      updateTop(top, total);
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
    if (!D.querySelector('link[href*="family=Anton"]') || !D.querySelector('link[href*="family=Poppins"]')) {
      var f = D.createElement('link');
      f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Poppins:wght@400;500;600;700;800&display=swap';
      D.head.appendChild(f);
    }
    var st = D.createElement('style');
    st.id = 'sbkStyles';
    st.textContent = css;
    D.head.appendChild(st);

    /* Los dos botones continúan la compra con el botón original */
    D.addEventListener('click', function (e) {
      var g = e.target.closest && e.target.closest('[data-sbk-go]');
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
          if (!t || !t.closest || !t.closest('.sbk')) { schedule(); return; }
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
/* ====== GUÍA DE TALLES · Simone Shoes ======
   Solo en páginas de producto. Hace dos cosas:
   1) Agranda y mejora los cuadritos de talle.
   2) Agrega debajo una tarjeta "Guía de talles" que abre una ventana con
      calculadora (medí la plantilla y te dice el talle) + tabla + WhatsApp.
   Editá la tabla en el bloque TALLES: [talle, largo de plantilla en cm].
   La tabla muestra TODOS los talles y marca ✓ los que este producto tiene en stock y ✕ los que no
   (lo lee solo de los talles de cada producto, no hay que configurar nada por producto). */
(function () {
  if (window.__sbGuia) return;
  if (!/\/productos\/[^\/]+/i.test(location.pathname.replace(/\/+$/, ''))) return;
  window.__sbGuia = true;

  /* ---------- Tabla de talles (editable): [talle, cm de plantilla] ---------- */
  var TALLES = [
    [34, 23.5], [35, 24], [36, 24.5], [37, 25], [38, 25.5], [39, 26],
    [40, 26.5], [41, 27], [42, 27.5], [43, 28], [44, 29]
  ];
  var MENSAJE = 'Hola! Tengo una duda con el talle de: ';

  var css = `
/* ===== Cuadritos de talle más grandes ===== */
.js-product-variants .btn-variant,.js-product-variants-group .btn-variant,.js-product-variants .js-insta-variant,.js-product-variants-group .js-insta-variant,.js-product-variants .insta-variant{
  min-width:58px !important;height:52px !important;padding:0 16px !important;margin:0 10px 10px 0 !important;
  display:inline-flex !important;align-items:center;justify-content:center;
  border:1.5px solid #dce7f2 !important;border-radius:14px !important;background:#fff !important;
  font-family:"Poppins",-apple-system,Arial,sans-serif !important;font-size:16px !important;font-weight:600 !important;line-height:1 !important;
  color:#16202e !important;text-decoration:none !important;cursor:pointer;
  transition:background .2s,border-color .2s,color .2s,transform .2s,box-shadow .2s;
}
.js-product-variants .btn-variant:hover,.js-product-variants-group .btn-variant:hover,.js-product-variants .js-insta-variant:hover{
  border-color:#2f4058 !important;transform:translateY(-2px);box-shadow:0 8px 16px rgba(47,64,88,.16);
}
.js-product-variants .btn-variant.selected,.js-product-variants .btn-variant.active,.js-product-variants .js-insta-variant.selected,.js-product-variants .js-insta-variant.active,
.js-product-variants-group .btn-variant.selected,.js-product-variants-group .btn-variant.active{
  background:#2f4058 !important;border-color:#2f4058 !important;color:#fff !important;box-shadow:0 8px 18px rgba(47,64,88,.3);
}
.js-product-variants .btn-variant .btn-variant-content{color:inherit !important;font:inherit !important;line-height:1 !important;display:block}
.js-product-variants a.js-insta-variant.btn-variant.selected,.js-product-variants a.js-insta-variant.btn-variant.selected:hover{
  background:#2f4058 !important;border-color:#2f4058 !important;color:#fff !important;
}
.js-product-variants .btn-variant.disabled,.js-product-variants .btn-variant.out-of-stock,.js-product-variants .js-insta-variant.disabled,
.js-product-variants-group .btn-variant.disabled,.js-product-variants-group .btn-variant.out-of-stock{
  opacity:.45;color:#8a96a5 !important;background:linear-gradient(to top right,transparent calc(50% - 1px),#b6c2d0 50%,transparent calc(50% + 1px)),#f5f9fd !important;box-shadow:none;transform:none;
}
@media(max-width:700px){
  .js-product-variants .btn-variant,.js-product-variants-group .btn-variant,.js-product-variants .js-insta-variant,.js-product-variants-group .js-insta-variant{
    min-width:52px !important;height:48px !important;font-size:15px !important;margin:0 8px 8px 0 !important;
  }
}

/* ===== Tarjeta bajo los talles ===== */
.sbg{--n:#2f4058;--blue:#0b5fe0;--sky:#b5d8f7;--pale:#eaf3fb;--line:#dce7f2;--ink:#16202e;
  display:flex;align-items:center;gap:14px;width:100%;margin:6px 0 18px;padding:14px 18px;
  border:1px solid var(--sky);border-left:5px solid var(--blue);border-radius:16px;background:var(--pale);
  font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:var(--ink);box-sizing:border-box}
.sbg *{box-sizing:border-box}
.sbg-ic{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:var(--n);color:#fff}
.sbg-ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sbg-tx{flex:1;min-width:0;font-size:14px;line-height:1.35;color:#3b4656}
.sbg-tx b{display:block;font-size:15px;font-weight:700;color:var(--ink)}
.sbg-btn{flex:none;border:0;cursor:pointer;padding:12px 20px;border-radius:999px;background:var(--n);color:#fff;font-family:inherit;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;line-height:1;transition:background .25s,color .25s,transform .25s}
.sbg-btn:hover{background:var(--sky);color:var(--n);transform:translateY(-2px)}
@media(max-width:600px){
  .sbg{flex-wrap:wrap;padding:14px;gap:12px}
  .sbg-tx{flex:1 1 calc(100% - 60px)}
  .sbg-btn{width:100%;padding:14px 20px}
}

/* ===== Ventana (modal) ===== */
.sbgm{--n:#2f4058;--blue:#0b5fe0;--sky:#b5d8f7;--pale:#eaf3fb;--bg:#f5f9fd;--line:#dce7f2;--ink:#16202e;
  position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;
  background:rgba(14,22,34,.62);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s;
  font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:var(--ink)}
.sbgm *{box-sizing:border-box;margin:0;padding:0}
.sbgm.on{opacity:1;visibility:visible}
.sbgm-sc{max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:20px}
.sbgm-cl{display:block;width:100%;margin-top:14px;padding:14px;border:1.5px solid var(--line);border-radius:999px;background:#fff;color:var(--n);font-family:inherit;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;cursor:pointer}
.sbgm-cl:hover{background:var(--pale)}
.sbgm-box{position:relative;width:100%;max-width:760px;overflow:hidden;background:#fff;border-radius:28px;padding:0;
  transform:translateY(24px) scale(.97);transition:transform .35s cubic-bezier(.2,.9,.2,1);box-shadow:0 30px 70px rgba(0,0,0,.4)}
.sbgm.on .sbgm-box{transform:none}
.sbgm-x{position:absolute;top:12px;right:12px;z-index:3;width:42px;height:42px;border:0;border-radius:50%;background:#fff;color:var(--ink);font-size:24px;line-height:1;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.18);display:grid;place-items:center;transition:transform .25s}
.sbgm-x:hover{transform:rotate(90deg)}
.sbgm-hd{padding:26px 64px 26px 28px;border-radius:20px;color:#fff;background:linear-gradient(135deg,#3b506d 0%,#2f4058 55%,#1b2839 100%)}
.sbgm-hd small{display:block;font-size:12px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:var(--sky)}
.sbgm-hd h3{margin:8px 0 8px;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(1.9rem,4.5vw,2.6rem);line-height:1.05;letter-spacing:.01em;text-transform:uppercase;color:#fff}
.sbgm-hd h3 em{font-style:normal;color:var(--sky)}
.sbgm-hd p{font-size:14.5px;line-height:1.5;color:rgba(255,255,255,.85)}
.sbgm-main{display:grid;grid-template-columns:200px 1fr;gap:22px;margin-top:20px;align-items:start}
.sbgm-img{border-radius:20px;background:var(--pale);padding:18px 10px;display:grid;place-items:center}
.sbgm-img svg{width:100%;max-width:150px;height:auto}
.sbgm-steps{list-style:none;display:grid;gap:12px;margin-bottom:18px}
.sbgm-steps li{display:flex;align-items:center;gap:12px;font-size:14.5px;line-height:1.4}
.sbgm-steps b{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--n);color:#fff;font-size:13px;font-weight:700}
.sbgm-lab{display:block;margin-bottom:8px;font-size:14px;font-weight:700}
.sbgm-in{position:relative}
.sbgm-in input{width:100%;height:54px;padding:0 54px 0 18px;border:1.5px solid var(--line);border-radius:16px;background:#fff;font-family:inherit;font-size:17px;font-weight:600;color:var(--ink);outline:none;transition:border-color .2s,box-shadow .2s}
.sbgm-in input:focus{border-color:var(--blue);box-shadow:0 0 0 4px rgba(11,95,224,.12)}
.sbgm-in span{position:absolute;right:18px;top:50%;transform:translateY(-50%);font-size:14px;color:#7b8898;pointer-events:none}
.sbgm-res{margin-top:12px;padding:14px 18px;border-radius:14px;background:var(--bg);font-size:14.5px;line-height:1.45;color:#4a5566;transition:background .25s,color .25s}
.sbgm-res b{font-weight:800}
.sbgm-res.ok{background:var(--n);color:#fff}
.sbgm-res.ok strong{font-family:"Anton","Bebas Neue",Impact,sans-serif;font-weight:400;font-size:1.9rem;letter-spacing:.03em;color:var(--sky);vertical-align:-2px;margin:0 4px}
.sbgm-res.err{background:#fff4f2;color:#a3321f}
.sbgm-h{margin:24px 0 12px;font-size:15px;font-weight:700}
.sbgm-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}
.sbgm-t{padding:12px 4px;text-align:center;border:1.5px solid var(--line);border-radius:14px;background:#fff;transition:background .25s,border-color .25s,color .25s,transform .25s}
.sbgm-t b{display:block;font-size:19px;font-weight:800;line-height:1.1}
.sbgm-t span{display:block;margin-top:3px;font-size:12.5px;color:#6b7684}
.sbgm-t.hit{background:var(--n);border-color:var(--n);color:#fff;transform:translateY(-3px);box-shadow:0 10px 20px rgba(47,64,88,.3)}
.sbgm-t.hit span{color:var(--sky)}
.sbgm-t{position:relative}
.sbgm-t.ok{cursor:pointer;border-color:#9fd3b0;background:#f3fbf6}
.sbgm-t.ok:hover{transform:translateY(-2px);box-shadow:0 8px 16px rgba(47,64,88,.14)}
.sbgm-t.ok::after{content:"✓";position:absolute;top:5px;right:8px;font-size:12px;font-weight:800;color:#1a9a4a}
.sbgm-t.no{background:#f5f6f8;color:#a2acb8;border-style:dashed}
.sbgm-t.no b{text-decoration:line-through}
.sbgm-t.no::after{content:"✕";position:absolute;top:4px;right:8px;font-size:12px;font-weight:800;color:#c0392b}
.sbgm-t.hit.ok{background:var(--n);border-color:var(--n);color:#fff}
.sbgm-t.hit.ok::after{color:#7ee2a0}
.sbgm-t.hit.no{border-color:#c0392b;color:#a2acb8}
.sbgm-lg{display:flex;flex-wrap:wrap;gap:6px 18px;margin:-2px 0 12px;font-size:13px;color:#5a6676}
.sbgm-lg b{font-weight:800;margin-right:4px}
.sbgm-lg b.ok{color:#1a9a4a}
.sbgm-lg b.no{color:#c0392b}
.sbgm-res.warn{background:#fff8e6;color:#8a5a00}
.sbgm-pick{display:inline-block;margin-left:12px;border:0;border-radius:999px;padding:9px 16px;background:var(--sky);color:var(--n);font-family:inherit;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;vertical-align:middle}
.sbgm-note{margin-top:14px;font-size:13.5px;line-height:1.5;color:#6b7684}
.sbgm-wa{display:inline-flex;align-items:center;gap:12px;margin-top:16px;padding:13px 26px 13px 14px;border-radius:999px;background:#25d366;color:#06301a !important;font-size:12.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;line-height:1;text-decoration:none !important;box-shadow:0 12px 24px rgba(37,211,102,.32);transition:transform .25s,box-shadow .25s}
.sbgm-wa:hover{transform:translateY(-2px);box-shadow:0 18px 30px rgba(37,211,102,.42)}
.sbgm-wa i{flex:none;width:34px;height:34px;border-radius:50%;background:#fff;display:grid;place-items:center;color:#25d366}
.sbgm-wa svg{width:19px;height:19px;fill:currentColor}
@media(max-width:700px){
  .sbgm{padding:0;align-items:flex-end}
  .sbgm-box{border-radius:26px 26px 0 0;transform:translateY(40px)}
  .sbgm-sc{max-height:92vh;max-height:92dvh;padding:14px 14px 22px}
  .sbgm-hd{padding:22px 18px}
  .sbgm-main{grid-template-columns:1fr;gap:16px}
  .sbgm-img{display:none}
  .sbgm-grid{grid-template-columns:repeat(4,1fr);gap:8px}
  .sbgm-t b{font-size:17px}
  .sbgm-wa{width:100%;justify-content:center}
}
@media(prefers-reduced-motion:reduce){.sbgm,.sbgm-box,.sbgm-t,.sbg-btn{transition:none}}`;

  var RULER = '<svg viewBox="0 0 24 24"><path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/></svg>';
  var WA = '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  var INSOLE = '<svg viewBox="0 0 120 300" aria-hidden="true">' +
    '<path d="M60 14c-19 0-29 18-29 44 0 24 9 38 9 66 0 30-15 50-15 88 0 34 15 54 35 54s35-20 35-54c0-38-15-58-15-88 0-28 9-42 9-66 0-26-10-44-29-44z" fill="#fff" stroke="#2f4058" stroke-width="3"/>' +
    '<path d="M8 14h104M8 286h104" stroke="#0b5fe0" stroke-width="2" stroke-dasharray="6 5"/>' +
    '<path d="M108 24v252M104 34l4-10 4 10M104 266l4 10 4-10" stroke="#0b5fe0" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<text x="60" y="52" text-anchor="middle" font-size="12" font-family="Poppins,Arial" fill="#2f4058" font-weight="600">PUNTA</text>' +
    '<text x="60" y="262" text-anchor="middle" font-size="12" font-family="Poppins,Arial" fill="#2f4058" font-weight="600">TALÓN</text></svg>';

  function cm(n) { return String(n).replace('.', ',') + ' cm'; }
  function titulo() {
    var h = document.querySelector('h1.spp-title') || document.querySelector('h1');
    return h ? h.textContent.trim() : document.title;
  }

  /* ---------- Stock de ESTE producto: se lee de los talles de la página ---------- */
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
    modal.querySelector('.sbgm-grid').innerHTML = TALLES.map(function (t) {
      var cls = m ? (m[String(t[0])] ? ' ok' : ' no') : '';
      return '<div class="sbgm-t' + cls + '" data-t="' + t[0] + '"><b>' + t[0] + '</b><span>' + cm(t[1]) + '</span></div>';
    }).join('');
    modal.querySelector('.sbgm-lg').innerHTML = m
      ? '<span><b class="ok">✓</b>Disponible: tocalo para elegirlo</span><span><b class="no">✕</b>Sin stock</span>'
      : '';
  }

  var modal = null, box = null;

  function crearModal() {
    if (modal) return;
    modal = document.createElement('div');
    modal.className = 'sbgm';
    modal.id = 'sbGuiaModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Guía de talles');
    modal.innerHTML =
      '<div class="sbgm-box">' +
        '<button type="button" class="sbgm-x" aria-label="Cerrar">×</button>' +
        '<div class="sbgm-sc">' +
        '<div class="sbgm-hd"><small>Guía de talles</small><h3>Encontrá tu <em>talle ideal</em></h3>' +
          '<p>Medí la plantilla de una zapatilla que ya te quede cómoda y buscá tu medida (talles argentinos).</p></div>' +
        '<div class="sbgm-main">' +
          '<div class="sbgm-img">' + INSOLE + '</div>' +
          '<div>' +
            '<ol class="sbgm-steps">' +
              '<li><b>1</b>Sacá la plantilla de una zapatilla que te quede cómoda.</li>' +
              '<li><b>2</b>Medí en línea recta del talón a la punta.</li>' +
              '<li><b>3</b>Buscá ese número en la tabla o escribilo acá y te mostramos tu talle.</li>' +
            '</ol>' +
            '<label class="sbgm-lab" for="sbgmIn">Largo de la plantilla</label>' +
            '<div class="sbgm-in"><input id="sbgmIn" type="text" inputmode="decimal" placeholder="Ej: 26,5" autocomplete="off"><span>cm</span></div>' +
            '<div class="sbgm-res" aria-live="polite">Escribí el largo y te mostramos tu talle.</div>' +
          '</div>' +
        '</div>' +
        '<p class="sbgm-h">Tabla de talles</p>' +
        '<div class="sbgm-lg"></div><div class="sbgm-grid"></div>' +
        '<p class="sbgm-note">Si estás entre dos medidas, elegí el talle más grande. Ante la duda, escribinos y te ayudamos.</p>' +
        '<a class="sbgm-wa" href="/contacto/" data-sbwa="" target="_blank" rel="noopener"><i>' + WA + '</i>Consultar por WhatsApp</a>' +
        '<button type="button" class="sbgm-cl">Cerrar guía</button>' +
      '</div></div>';
    document.body.appendChild(modal);
    box = modal.querySelector('.sbgm-sc');

    var input = modal.querySelector('#sbgmIn'), res = modal.querySelector('.sbgm-res');
    function calcular() {
      [].forEach.call(modal.querySelectorAll('.sbgm-t'), function (c) { c.classList.remove('hit'); });
      res.className = 'sbgm-res';
      if (!input.value.trim()) { res.textContent = 'Escribí el largo y te mostramos tu talle.'; return; }
      var v = parseFloat(String(input.value).replace(',', '.'));
      if (!v || v < 15 || v > 40) { res.className = 'sbgm-res err'; res.textContent = 'Revisá el número: medí la plantilla en centímetros (ej: 26,5).'; return; }
      var max = TALLES[TALLES.length - 1];
      if (v > max[1]) { res.className = 'sbgm-res err'; res.innerHTML = 'Tu medida es mayor a la de nuestra tabla. <b>Escribinos por WhatsApp</b> y te ayudamos.'; return; }
      var t = TALLES[0];
      for (var i = 0; i < TALLES.length; i++) { if (TALLES[i][1] >= v) { t = TALLES[i]; break; } }
      var hit = modal.querySelector('.sbgm-t[data-t="' + t[0] + '"]');
      if (hit) hit.classList.add('hit');
      var st = estadoTalle(t[0]);
      if (st === 'no') {
        res.className = 'sbgm-res warn';
        res.innerHTML = 'Tu talle es <b>' + t[0] + '</b> (' + cm(t[1]) + '), pero <b>no hay stock</b> en este modelo. Escribinos por WhatsApp y te ayudamos.';
        return;
      }
      res.className = 'sbgm-res ok';
      res.innerHTML = 'Tu talle es<strong>' + t[0] + '</strong>(' + cm(t[1]) + ')' +
        (st === 'ok' ? '<button type="button" class="sbgm-pick" data-pick="' + t[0] + '">Elegir este talle</button>' : '');
    }
    input.addEventListener('input', calcular);
    modal._calc = calcular;
    modal.addEventListener('click', function (e) {
      var p = e.target.closest && e.target.closest('[data-pick],.sbgm-t.ok');
      if (p) elegir(p.getAttribute('data-pick') || p.getAttribute('data-t'));
    });

    modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('.sbgm-x,.sbgm-cl')) cerrar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('on')) cerrar(); });
  }

  var prevOverflow = '';
  function abrir() {
    crearModal();
    pintarGrilla();
    modal._calc();
    var wa = modal.querySelector('.sbgm-wa');
    wa.setAttribute('data-sbwa', MENSAJE + titulo());
    wa.setAttribute('href', window.__sbWA ? window.__sbWA(MENSAJE + titulo()) : '/contacto/');
    prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    box.scrollTop = 0;
    modal.classList.add('on');
  }
  function cerrar() {
    modal.classList.remove('on');
    document.body.style.overflow = prevOverflow;
  }

  /* ---------- Tarjeta bajo las variantes ---------- */
  var card = document.createElement('div');
  card.className = 'sbg';
  card.id = 'sbGuia';
  card.innerHTML =
    '<span class="sbg-ic">' + RULER + '</span>' +
    '<span class="sbg-tx"><b>¿Dudas con tu talle?</b>Medí tu plantilla y te decimos cuál elegir.</span>' +
    '<button type="button" class="sbg-btn">Ver guía de talles</button>';
  card.querySelector('.sbg-btn').addEventListener('click', abrir);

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
    st.id = 'sbgStyles';
    st.textContent = css;
    document.head.appendChild(st);
    if (!document.querySelector('link[href*="family=Poppins"]') || !document.querySelector('link[href*="family=Anton"]')) {
      var f = document.createElement('link');
      f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Poppins:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(f);
    }
    ubicar();
    var n = 0, t = setInterval(function () { ubicar(); if (++n > 60) clearInterval(t); }, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
/* ====== AVISO DE TALLE · Simone Shoes ======
   Solo en páginas de producto. Va entre el botón "Comprar" y el cuadro de "Envío gratis".
   Al tocar "guía de talles" se abre la guía. Editá el texto en el bloque TEXTO. */
(function () {
  if (window.__sbAviso) return;
  if (!/\/productos\/[^\/]+/i.test(location.pathname.replace(/\/+$/, ''))) return;
  window.__sbAviso = true;

  /* ---------- Texto (editable) ---------- */
  var TEXTO_1 = 'Revisá las medidas en la ';
  var TEXTO_LINK = 'guía de talles';
  var TEXTO_2 = ' para estar seguro de que tu talle sea el correcto.';

  /* ---------- CSS ---------- */
  var css = `
.sbv{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 14px;padding:14px 18px;
  border:1px solid #f2d48a;border-left:5px solid #e8a317;border-radius:14px;background:#fff8e6;
  font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:#16202e;box-sizing:border-box}
.sbv *{box-sizing:border-box}
.sbv-ic{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#e8a317;color:#fff}
.sbv-ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.sbv-tx{flex:1;min-width:0;font-size:15px;line-height:1.4;color:#5c4308}
.sbv-tx b{font-weight:700;color:#16202e}
.sbv-lk{display:inline;padding:0;margin:0;border:0;background:none;cursor:pointer;font:inherit;font-weight:700;color:#0b5fe0;text-decoration:underline;text-underline-offset:3px}
.sbv-lk:hover{color:#0948ae}
@media(max-width:600px){
  .sbv{padding:12px 14px;gap:12px}
  .sbv-tx{font-size:14px}
}`;

  var ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3L2 20h20z"/><path d="M12 10v5M12 17.5h.01"/></svg>';

  var el = document.createElement('div');
  el.className = 'sbv';
  el.id = 'sbAviso';
  el.setAttribute('role', 'note');
  el.innerHTML =
    '<span class="sbv-ic">' + ICO + '</span>' +
    '<span class="sbv-tx">' + TEXTO_1 + '<button type="button" class="sbv-lk">' + TEXTO_LINK + '</button>' + TEXTO_2 + '</span>';

  /* Al tocar "guía de talles" se abre la guía */
  el.querySelector('.sbv-lk').addEventListener('click', function () {
    var b = document.querySelector('#sbGuia .sbg-btn');
    if (b) b.click();
  });

  /* Ubicar entre el botón Comprar y el cuadro de envío gratis */
  function ubicar() {
    var ship = document.querySelector('.spp-after .spp-ship');
    if (!ship) return false;
    if (ship.previousElementSibling !== el) ship.insertAdjacentElement('beforebegin', el);
    return true;
  }

  function iniciar() {
    var st = document.createElement('style');
    st.id = 'sbvStyles';
    st.textContent = css;
    document.head.appendChild(st);
    ubicar();
    var n = 0, t = setInterval(function () { ubicar(); if (++n > 60) clearInterval(t); }, 400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
/* ====== SELLO "PÁGINA DISEÑADA POR" · Joaquín Cruz (versión compacta) ======
   Va al final del pie de página.
   Al tocarlo abre tu Instagram en una pestaña nueva. Editá los datos en el bloque DATOS. */
(function () {
  if (window.__sbCredito || document.getElementById('sbCredito')) return;
  window.__sbCredito = true;

  /* ---------- Datos (editables) ---------- */
  var DATOS = {
    etiqueta: 'Página diseñada por',
    nombre: 'Joaquín Cruz',
    url: 'https://www.instagram.com/joaquincruz.agency/',
    logo: 'https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/Logotipo%20JC%20con%20cinta%20pu%CC%81rpura%20brillante.png'
  };

  /* ---------- CSS ---------- */
  var css = `
.sbx{display:flex;justify-content:center;width:100%;padding:14px 16px 18px;box-sizing:border-box}
.sbx *{box-sizing:border-box;margin:0;padding:0}
.sbx-pill{
  display:inline-flex;align-items:center;gap:10px;max-width:100%;
  padding:5px 14px 5px 5px;border-radius:999px;
  background:#fff;border:1px solid #dfe3e8;
  box-shadow:0 6px 16px rgba(0,0,0,.16);
  text-decoration:none !important;color:#16202e !important;
  font-family:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;
  transition:transform .3s cubic-bezier(.2,.9,.2,1),box-shadow .3s;
}
.sbx-pill:hover{transform:translateY(-2px);box-shadow:0 10px 22px rgba(0,0,0,.24)}
.sbx-logo{
  flex:none;width:40px;height:40px;border-radius:50%;
  overflow:hidden;background:#000;
}
.sbx-logo img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;border-radius:50%;transform:scale(1.12)}
.sbx-tx{display:flex;flex-direction:column;gap:2px;min-width:0;line-height:1;text-align:left}
.sbx-tx small{font-size:9px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:#7b8490;white-space:nowrap}
.sbx-tx strong{font-size:15px;font-weight:700;letter-spacing:-.01em;color:#16202e;white-space:nowrap}
.sbx-ar{
  flex:none;width:22px;height:22px;margin-left:2px;border-radius:50%;
  display:grid;place-items:center;background:#16202e;transition:background .3s;
}
.sbx-ar svg{width:11px;height:11px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s}
.sbx-pill:hover .sbx-ar{background:#7a3cff}
.sbx-pill:hover .sbx-ar svg{transform:translate(1px,-1px)}

@media(max-width:600px){
  .sbx{padding:10px 14px 16px}
  .sbx-pill{gap:8px;padding:4px 11px 4px 4px}
  .sbx-logo{width:34px;height:34px}
  .sbx-tx small{font-size:8px;letter-spacing:.14em}
  .sbx-tx strong{font-size:13.5px}
  .sbx-ar{width:20px;height:20px}
  .sbx-ar svg{width:10px;height:10px}
}
@media(prefers-reduced-motion:reduce){.sbx-pill,.sbx-ar,.sbx-ar svg{transition:none}}`;

  var FLECHA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';

  var wrap = document.createElement('div');
  wrap.className = 'sbx';
  wrap.id = 'sbCredito';
  wrap.innerHTML =
    '<a class="sbx-pill" href="' + DATOS.url + '" target="_blank" rel="noopener" aria-label="' + DATOS.etiqueta + ' ' + DATOS.nombre + ' (abre Instagram)">' +
      '<span class="sbx-logo"><img src="' + DATOS.logo + '" alt="Logo ' + DATOS.nombre + '" loading="lazy"></span>' +
      '<span class="sbx-tx"><small>' + DATOS.etiqueta + '</small><strong>' + DATOS.nombre + '</strong></span>' +
      '<span class="sbx-ar">' + FLECHA + '</span>' +
    '</a>';

  /* ---------- Ubicar al final del pie de página ---------- */
  function ubicar() {
    var foot = document.querySelector('footer.js-footer, .js-footer, footer#footer, #footer, footer');
    var destino = foot || document.body;
    if (destino.lastElementChild !== wrap) destino.appendChild(wrap);
  }

  function iniciar() {
    if (!document.querySelector('link[href*="family=Poppins"]')) {
      var f = document.createElement('link');
      f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap';
      document.head.appendChild(f);
    }
    var st = document.createElement('style');
    st.id = 'sbxStyles';
    st.textContent = css;
    document.head.appendChild(st);
    ubicar();
    var n = 0, t = setInterval(function () { ubicar(); if (++n > 20) clearInterval(t); }, 400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();

/* ====== CAMBIOS: SOLO POR FALLA DE FABRICACIÓN ====== */
(function () {
  var PREGUNTA = '¿Puedo cambiar mis zapatillas?';
  var RESPUESTA = 'Solo realizamos cambios por fallas de fabricación. No se hacen cambios por otros motivos.';

  function poner(el, texto) {
    if (el && el.textContent !== texto) el.textContent = texto;
  }

  function corregir() {
    /* Preguntas frecuentes del inicio */
    [].forEach.call(document.querySelectorAll('#sbFaq .sbf-it'), function (it) {
      var s = it.querySelector('summary');
      if (s && /Puedo cambiar/.test(s.textContent)) {
        poner(s.firstChild, PREGUNTA);
        poner(it.querySelector('.sbf-a'), RESPUESTA);
      }
    });
    /* Cuadrito "Cambios" del producto */
    [].forEach.call(document.querySelectorAll('.spp-tc'), function (c) {
      var t = c.querySelector('strong');
      if (t && t.textContent === 'Cambios') poner(c.querySelector('span'), 'Solo por fallas de fabricación');
    });
    /* Pregunta desplegable del producto */
    [].forEach.call(document.querySelectorAll('.spp-fi'), function (it) {
      var q = it.querySelector('.spp-fq span');
      if (q && /Puedo cambiar/.test(q.textContent)) {
        poner(q, PREGUNTA);
        poner(it.querySelector('.spp-fa p'), RESPUESTA);
      }
    });
  }

  var n = 0, t = setInterval(function () {
    corregir();
    if (++n > 80) clearInterval(t);
  }, 250);
})();
