/* JEREZ INDUMENTARIA - código único para Tienda Nube */
(function () {
if (window.__jerez) return; window.__jerez = 1;

/* ========== DATOS EDITABLES ========== */
var R2 = "https://pub-206117a07bdc4f2995a7200b0bd57f09.r2.dev/";
var C = {
  bannerPC: R2 + "Boutique%20urbana%20con%20estilo%20moderno.png",
  bannerCel: R2 + "Estilo%20urbano%20en%20tienda%20de%20moda.png",
  titulo: "Esta Navidad<br>regalate<br>Jerez",
  whatsapp: "543885163575",
  maps: "https://maps.app.goo.gl/UsaZ7M6eHohkdysX6",
  coords: "-24.181991,-65.3058243",
  direccion: "Gral. Balcarce 592",
  instagram: "",      // usuario sin @. Vacío = no se muestra la sección
  seguidores: 0,      // número real. 0 = no se muestra
  transferencia: 20,
  cuotas: 3,
  logoBlancoArriba: false, // true si el logo es oscuro y no se ve sobre el banner
  compras: [
    // Solo ventas reales:
    // {nombre:"Nombre", ciudad:"Palpalá", producto:"Remera", precio:34900, img:"URL", url:"/productos/", fecha:"2026-12-12T18:00:00-03:00"}
  ]
};

var WA = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent("Hola Jerez! Quiero hacer una consulta");
var HOME = /^(\/[a-z]{2}(-[a-z]{2})?)?$/i.test(location.pathname.replace(/\/+$/, ""));
var $ = function (s, p) { return (p || document).querySelector(s); };
var $$ = function (s, p) { return [].slice.call((p || document).querySelectorAll(s)); };
var money = function (n) { return "$" + Math.round(n).toLocaleString("es-AR"); };
function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }

/* ========== ESTILOS ========== */
var CSS = `
:root{--jz:#027B7D;--jzd:#015f61;--ink:#101a1a}
.js-adbar{display:none!important}
.jz-bar{width:100%;height:30px;overflow:hidden;background:var(--jz);white-space:nowrap;position:relative;z-index:2}
.jz-run{display:inline-flex;animation:jzrun 30s linear infinite}
.jz-bar span{display:inline-block;padding:0 26px;font:600 11px/30px 'Albert Sans',sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#fff!important}
@keyframes jzrun{to{transform:translateX(-50%)}}

.jz-head,.jz-bg{background-color:#fff!important;transition:background-color .3s}
.jz-head :is(a,button,span,i,input,svg){color:var(--ink)!important}
.jz-head svg{fill:currentColor}
.jz-head .jz-bar span{color:#fff!important}
html.jz-top .jz-head,html.jz-top .jz-head .jz-bg{background:transparent!important;box-shadow:none!important;border-color:rgba(255,255,255,.35)!important}
html.jz-top .jz-head :is(a,button,span,i,input,svg,div){color:#fff!important}
html.jz-top .jz-head input{background:transparent!important;border-color:#fff!important}
html.jz-top .jz-head input::placeholder{color:#fff!important}
html.jz-top .jz-head .badge{background:#fff!important;color:var(--jz)!important}
html.jz-top .jz-head :is(.modal,.nav-dropdown-content,.search-suggest) :is(a,button,span,i,input,svg,div){color:var(--ink)!important}

.jz,.jz *{box-sizing:border-box}
.jz{font-family:'Albert Sans',sans-serif;color:var(--ink)}
.jz h2,.jz h3{margin:0;font-family:'Bebas Neue',sans-serif;font-weight:400;line-height:.95;text-transform:uppercase;color:inherit!important}
.jz h2{font-size:clamp(44px,6vw,84px)}
.jz a{text-decoration:none}
.jz-w{max-width:1200px;margin:0 auto;padding:0 15px}
.jz-s{padding:70px 0;background:#fff}
.jz-btn{display:inline-flex;justify-content:center;align-items:center;min-height:52px;padding:0 34px;border-radius:40px;border:2px solid var(--jz);background:var(--jz);color:#fff!important;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase}
.jz-btn:hover{background:var(--jzd)}
.jz-btn.alt{background:#fff;color:var(--jz)!important}
.jz-rv{opacity:0;transform:translateY(24px);transition:.7s}.jz-rv.in{opacity:1;transform:none}

.jz-hero{position:relative;height:calc(100svh - 30px);min-height:560px;max-height:1100px;overflow:hidden;background:var(--ink);color:#fff}
.jz-hero picture img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.jz-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,25,26,.72),rgba(0,25,26,.2) 70%),linear-gradient(0deg,rgba(0,25,26,.6),transparent 45%,rgba(0,0,0,.45))}
.jz-txt{position:absolute;z-index:2;left:4%;right:4%;bottom:150px}
.jz-txt small{display:block;font-size:13px;font-weight:700;letter-spacing:3px;text-transform:uppercase}
.jz-txt h1{margin:14px 0 20px;font:italic 900 clamp(44px,8vw,136px)/.9 'Archivo',sans-serif;text-transform:uppercase;color:#fff}
.jz-txt p{max-width:520px;margin:0;font-size:17px;line-height:1.55}
.jz-cta{position:absolute;z-index:2;left:0;right:0;bottom:40px;display:flex;justify-content:center;gap:14px;padding:0 15px}
.jz-cta .jz-btn{background:#fff;border-color:#fff;color:var(--jz)!important}
.jz-cta .jz-btn.alt{background:transparent;color:#fff!important}

.jz-ben{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:30px 15px}
.jz-ben div{border-top:3px solid var(--jz);padding-top:14px}
.jz-ben h3{font-size:26px}.jz-ben p{margin:8px 0 0;font-size:14px;line-height:1.5;color:#566}

.jz-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.jz-grid a{text-align:center;color:var(--ink);font:30px 'Bebas Neue',sans-serif;text-transform:uppercase}
.jz-grid video{display:block;width:100%;aspect-ratio:1;object-fit:contain;margin-bottom:14px}

.jz-card{background:var(--jz);color:#fff;border-radius:24px;padding:44px 20px;text-align:center}
.jz-nums{display:grid;grid-template-columns:repeat(3,1fr);margin-top:28px}
.jz-nums b{display:block;font:400 clamp(44px,6vw,70px)/1 'Bebas Neue',sans-serif}
.jz-nums span{font-size:11px;letter-spacing:2px;text-transform:uppercase}

.jz-two{display:grid;grid-template-columns:1fr 1.3fr;gap:50px;align-items:center}
.jz-box{border:1px solid #dcebeb;border-radius:18px;overflow:hidden}
.jz-box iframe{display:block;width:100%;height:420px;border:0}
.jz-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.jz details{border-bottom:1px solid #dcebeb}
.jz summary{cursor:pointer;padding:22px 36px 22px 0;font-size:18px;font-weight:600;position:relative;list-style:none}
.jz summary::-webkit-details-marker{display:none}
.jz summary:after{content:"+";position:absolute;right:4px;color:var(--jz);font-size:28px;line-height:1}
.jz details[open] summary:after{content:"–"}
.jz details p{margin:0 0 22px;line-height:1.65;color:#566}
.jz-ig{background:var(--ink);color:#fff;text-align:center}
.jz-ig b{display:block;font:400 clamp(80px,12vw,150px)/1 'Bebas Neue',sans-serif}

.jz-pop{position:fixed;left:14px;bottom:14px;z-index:90;display:flex;align-items:center;gap:12px;max-width:calc(100vw - 90px);padding:12px 40px 12px 12px;background:#fff;border-radius:18px;box-shadow:0 14px 40px rgba(0,0,0,.18);transition:.5s;opacity:0;transform:translateY(20px);pointer-events:none}
.jz-pop.in{opacity:1;transform:none;pointer-events:auto}
.jz-pop img{width:64px;height:64px;object-fit:cover;border-radius:12px}
.jz-pop a{color:var(--ink);font-size:13px;line-height:1.4}
.jz-pop button{position:absolute;top:6px;right:8px;border:0;background:none;font-size:20px;cursor:pointer}

.item-price-container.wcb-on>*:not(.wcb){display:none!important}
.js-item-product .js-item-image-padding{padding-bottom:100%!important;position:relative;overflow:hidden;display:block}
.js-item-product .js-item-image-padding :is(img,.img-absolute){position:absolute!important;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover!important;transform:none!important}
.js-item-product .item-name{font-size:12px;font-weight:500;text-transform:uppercase;line-height:1.3;margin:0 0 10px!important}
.wcb{display:flex;flex-direction:column;gap:6px;width:100%}
.wcb>span{display:block;box-sizing:border-box;padding:6px 10px;border-radius:6px;border:1.5px solid #dde5e5;background:#f6f8f8;color:#667;line-height:1.2}
.wcb small{display:block;font-size:9px;text-transform:uppercase}
.wcb strong{display:block;font-size:15px}
.wcb>.wcb-t{background:var(--jz);border-color:var(--jz);color:#fff}
.wcb>.wcb-q{background:#eef8f8;border-color:var(--jz);color:var(--jzd)}
.wcb>.wcb-v{align-self:flex-end;background:var(--ink);border-color:var(--ink);color:#fff;font-size:11px;font-weight:700;text-transform:uppercase}
.wcb-tj{display:flex;gap:3px;margin-top:5px}
.wcb-tj img{flex:1 1 0;min-width:0;max-width:28px;height:15px;object-fit:contain;background:#fff;border-radius:2px}

.newsletter-footer{position:relative;overflow:hidden;background:linear-gradient(110deg,var(--jz),var(--jzd))!important}
.newsletter-footer:before{content:"J";position:absolute;right:3%;top:50%;transform:translateY(-50%) rotate(8deg);font:26rem/1 'Bebas Neue',sans-serif;color:rgba(255,255,255,.08);pointer-events:none}
.newsletter-footer .js-newsletter{position:relative;z-index:1;max-width:1200px;padding:3.4rem 15px!important}
.newsletter-footer .js-newsletter>.row{display:grid!important;grid-template-columns:1.15fr .9fr 1.5fr;gap:2.4rem;align-items:center;margin:0!important}
.newsletter-footer .js-newsletter>.row>[class*=col],.newsletter-footer .newsletter-form>[class*=col]{width:auto!important;max-width:none!important;padding:0!important;margin:0!important}
.newsletter-footer :is(.h1-md,.h2){font-family:'Bebas Neue',sans-serif!important;font-size:clamp(2.6rem,4.6vw,4.2rem)!important;line-height:.95!important;text-transform:uppercase;color:#fff!important;margin:0!important}
.newsletter-footer .font-small{font-size:15px!important;color:#fff!important}
.newsletter-footer form{width:100%!important;max-width:none!important}
.newsletter-footer .newsletter-form{display:flex!important;flex-wrap:nowrap!important;align-items:center;margin:0!important;padding:6px;background:#fff;border-radius:99px}
.newsletter-footer .newsletter-form>.col-md{flex:1 1 auto!important;min-width:0}
.newsletter-footer .form-group{margin:0!important}
.newsletter-footer .newsletter-form input[type=email]{height:50px!important;border:0!important;box-shadow:none!important;background:transparent!important;color:var(--ink)!important;padding:0 18px!important;font-size:16px!important}
.newsletter-footer .newsletter-form :is(input[type=submit],.btn){height:50px;padding:0 26px!important;border:0!important;border-radius:99px!important;background:var(--ink)!important;color:#fff!important;font-weight:700!important;text-transform:uppercase;text-decoration:none!important}

@media(max-width:991px){
.newsletter-footer .js-newsletter>.row,.jz-two{grid-template-columns:1fr;gap:24px}
.newsletter-footer .js-newsletter>.row{text-align:center}
.jz-ben{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.jz-ben div{flex:0 0 82%;scroll-snap-align:center}
}
@media(max-width:700px){
.jz-s{padding:44px 0}
.jz-txt{bottom:176px;left:20px;right:20px}.jz-txt p{font-size:15px}
.jz-cta{flex-direction:column;align-items:center;gap:10px;bottom:28px}
.jz-cta .jz-btn{width:240px;min-height:48px}
.jz-grid{grid-template-columns:1fr 1fr;gap:18px 10px}.jz-grid a{font-size:22px}
.jz-box iframe{height:280px}
.wcb>span{padding:4px 6px}.wcb small{font-size:7px}.wcb strong{font-size:11px}.wcb-tj img{height:10px}
}
@media(prefers-reduced-motion:reduce){.jz-run{animation:none}.jz-rv{opacity:1;transform:none;transition:none}}
`;

/* ========== ENCABEZADO Y BARRA ========== */
var head, hero;
function paintHead() {
  if (!head) return;
  $$("*", head).forEach(function (n) {
    if (n.closest(".jz-bar,.modal,.nav-dropdown-content,.search-suggest") || n.offsetWidth < head.offsetWidth * .9) return;
    var bg = getComputedStyle(n).backgroundColor;
    if (bg !== "transparent" && bg !== "rgba(0, 0, 0, 0)") n.classList.add("jz-bg");
  });
}
function bar() {
  var item = "<span>Envíos a todo el país</span><span>" + C.transferencia + "% OFF por transferencia</span><span>" + C.cuotas + " cuotas sin interés</span>";
  var half = item + item + item;
  var b = el('<div class="jz-bar"><div class="jz-run">' + half + half + "</div></div>");
  head = $(".js-head-main, header.head-main, .js-header, header.header, header");
  (head || document.body).prepend(b);
  if (!head) return;
  head.classList.add("jz-head");
  var st = getComputedStyle(head).position;
  if (st === "static") { head.style.position = "sticky"; head.style.top = "0"; }
  if (!parseInt(getComputedStyle(head).zIndex, 10)) head.style.zIndex = "50";
  paintHead();
}
function place() {
  if (!hero || window.scrollY > 1) return;
  var h = $(".jz-bar").offsetHeight;
  var target = head ? head.getBoundingClientRect().top + h : h;
  var diff = hero.getBoundingClientRect().top - target;
  if (Math.abs(diff) > 1) hero.style.marginTop = (parseFloat(hero.style.marginTop) || 0) - diff + "px";
}
function onScroll() {
  var top = window.scrollY < 30;
  document.documentElement.classList.toggle("jz-top", top);
  if (top) setTimeout(place, 150);
}

/* ========== SECCIONES DEL INICIO ========== */
function home() {
  var box = $(".js-home-sections-container") || $("#content, .js-content, main");
  if (!box) return;

  hero = el('<section class="jz jz-hero"><picture><source media="(max-width:700px)" srcset="' + C.bannerCel + '"><img src="' + C.bannerPC + '" alt="Local de Jerez Indumentaria" fetchpriority="high"></picture>' +
    '<div class="jz-txt"><small>Jerez Indumentaria, Jujuy</small><h1>' + C.titulo + '</h1><p>Remeras, pantalones, bermudas y abrigos. Probátelos en ' + C.direccion + ' o te los mandamos a todo el país.</p></div>' +
    '<div class="jz-cta"><a class="jz-btn" href="/productos/">Ver productos</a><a class="jz-btn alt" href="' + WA + '" target="_blank" rel="noopener">Escribinos</a></div></section>');

  var ben = el('<section class="jz"><div class="jz-w jz-ben">' + [
    ["Envío a todo el país", "Llegamos a cualquier punto de Argentina."],
    ["Promociones exclusivas", "Packs y descuentos por tiempo limitado."],
    [C.transferencia + "% OFF transferencia", "Ahorrás pagando por transferencia bancaria."],
    ["Atención personalizada", "Te asesoramos con talles y stock."]
  ].map(function (b) { return "<div><h3>" + b[0] + "</h3><p>" + b[1] + "</p></div>"; }).join("") + "</div></section>");

  var gh = "https://cdn.jsdelivr.net/gh/mateoquirogav/praxis-media@";
  var v1 = gh + "8f89311229e609c9bc9ef9afd12b54c1bb6f98c7/wess/WESS-";
  var vid = el('<section class="jz jz-s"><div class="jz-w jz-grid">' + [
    ["Pantalones", "/pantalones-1p3qc", v1 + "pantalones-v5.mp4"],
    ["Remeras", "/remeras-l8b90", v1 + "remeras-v5.mp4"],
    ["Abrigos", "/abrigos-113yc", v1 + "abrigos-v5.mp4"],
    ["Bermudas", "/bermudas-yaogv", gh + "af97ebc5bd3f08a590311de4c256568d52c4238a/wess/WESS-bermudas-v4.mp4"]
  ].map(function (c) { return '<a href="' + c[1] + '"><video muted loop playsinline preload="none" data-src="' + c[2] + '"></video>' + c[0] + "</a>"; }).join("") + "</div></section>");

  var nums = el('<section class="jz"><div class="jz-w"><div class="jz-card jz-rv"><h2>Jerez en Jujuy capital</h2><div class="jz-nums">' +
    "<div><b>" + C.transferencia + "%</b><span>Off transferencia</span></div><div><b>" + C.cuotas + "</b><span>Cuotas sin interés</span></div><div><b>1</b><span>Local en el centro</span></div></div></div></div></section>");

  var after = [];
  if (C.instagram) after.push(el('<section class="jz jz-s jz-ig"><div class="jz-w jz-rv">' + (C.seguidores ? "<b>+" + C.seguidores.toLocaleString("es-AR") + "</b>" : "") +
    "<h2>Seguinos en Instagram</h2><p>Lanzamientos, promos y novedades antes que nadie.</p>" +
    '<a class="jz-btn" href="https://www.instagram.com/' + C.instagram + '/" target="_blank" rel="noopener">@' + C.instagram + "</a></div></section>"));

  after.push(el('<section class="jz jz-s"><div class="jz-w jz-rv"><h2>Venís, te lo probás,<br>te lo llevás puesto</h2><div class="jz-box jz-two" style="margin-top:30px">' +
    '<iframe loading="lazy" title="Mapa de Jerez Indumentaria" src="https://maps.google.com/maps?q=' + C.coords + '&z=16&output=embed"></iframe>' +
    '<div style="padding:28px"><h3 style="font-size:48px">' + C.direccion + "</h3><p>Y4600, San Salvador de Jujuy. Vení a probarte o a retirar tu compra online.</p>" +
    '<div class="jz-btns"><a class="jz-btn" href="' + C.maps + '" target="_blank" rel="noopener">Cómo llegar</a><a class="jz-btn alt" href="' + WA + '" target="_blank" rel="noopener">Consultar horario</a></div></div></div></div></section>'));

  after.push(el('<section class="jz jz-s"><div class="jz-w jz-two jz-rv" style="align-items:start"><div><h2>Preguntas frecuentes</h2><p>Si no encontrás tu respuesta, escribinos.</p><a class="jz-btn" href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a></div><div>' + [
    ["¿Cómo puedo pagar?", "Por transferencia con " + C.transferencia + "% OFF o con tarjeta en " + C.cuotas + " cuotas sin interés. Aceptamos Visa, Mastercard, American Express, Naranja X, Cabal y Mercado Pago."],
    ["¿Hacen envíos a todo el país?", "Sí. El costo y el tiempo los ves al ingresar tu código postal en el carrito."],
    ["¿Cuánto tarda en llegar mi pedido?", "Confirmado el pago, lo despachamos en pocos días hábiles y te enviamos el código de seguimiento."],
    ["¿Cómo sé cuál es mi talle?", "Mirá la guía de medidas, escribinos con tu altura y peso o pasá por el local."],
    ["¿Puedo cambiar una prenda?", "Sí, si está sin uso, con etiquetas y en perfecto estado. Escribinos y te indicamos los pasos."],
    ["¿Dónde está el local?", "En " + C.direccion + ", San Salvador de Jujuy. También podés retirar tu compra coordinando antes."],
    ["¿Lo de la web está en el local?", "Escribinos antes de venir y te confirmamos talle y color."]
  ].map(function (f) { return '<details name="jzfaq"><summary>' + f[0] + "</summary><p>" + f[1] + "</p></details>"; }).join("") + "</div></div></section>"));

  var sale = $(".js-section-products-sale");
  if (sale) { sale.before(vid, nums); sale.after.apply(sale, after); }
  else box.append.apply(box, [vid, nums].concat(after));
  box.prepend(hero, ben);

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var t = e.target, v = $("video", t);
      if (e.isIntersecting) {
        t.classList.add("in");
        if (v) { if (!v.src) v.src = v.dataset.src; v.play().catch(function () {}); }
      } else if (v) v.pause();
    });
  }, { threshold: .1 });
  $$(".jz-rv").concat($$(".jz-grid a")).forEach(function (n) { io.observe(n); });

  var track = $(".jz-ben"), i = 0, hold = 0;
  track.addEventListener("touchstart", function () { hold = Date.now() + 8000; }, { passive: true });
  setInterval(function () {
    if (innerWidth > 991 || document.hidden || Date.now() < hold) return;
    i = (i + 1) % 4;
    var c = track.children[i];
    track.scrollTo({ left: c.offsetLeft - track.offsetLeft - (track.clientWidth - c.offsetWidth) / 2, behavior: "smooth" });
  }, 3500);

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  [100, 600, 1500, 3000].forEach(function (t) { setTimeout(place, t); });
}

/* ========== PRECIOS EN LAS TARJETAS ========== */
function cards() {
  var path = "https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/";
  var logos = ["visa", "mastercard", "amex", "ar/tarjeta-naranja", "ar/cabal", "mercadopago"].map(function (n) {
    return '<img src="' + path + n + '@2x.png" alt="" loading="lazy" onerror="this.remove()">';
  }).join("");
  $$(".js-item-product .item-price-container").forEach(function (box) {
    var p = $(".js-price-display", box), n = p && parseFloat(p.getAttribute("data-product-price")) / 100;
    if (!n || $(".wcb", box)) return;
    box.classList.add("wcb-on");
    box.insertAdjacentHTML("beforeend", '<span class="wcb"><span><small>Precio de lista</small><strong>' + money(n) + "</strong></span>" +
      '<span class="wcb-t"><small>Transferencia ' + C.transferencia + "% OFF</small><strong>" + money(n * (1 - C.transferencia / 100)) + "</strong></span>" +
      '<span class="wcb-q"><small>' + C.cuotas + " cuotas sin interés</small><strong>" + money(n / C.cuotas) + '</strong><span class="wcb-tj">' + logos + "</span></span>" +
      '<span class="wcb-v">Ver más</span></span>');
  });
}

/* ========== AVISOS DE COMPRAS (solo si hay ventas cargadas) ========== */
function popups() {
  var list = C.compras.filter(function (c) { var d = Date.now() - new Date(c.fecha); return d >= 0 && d < 30 * 864e5; });
  if (!list.length) return;
  var box = el('<div class="jz jz-pop"></div>'), i = 0, off = false;
  document.body.appendChild(box);
  function show() {
    if (off) return;
    var c = list[i++ % list.length], h = Math.max(1, Math.round((Date.now() - new Date(c.fecha)) / 36e5));
    box.innerHTML = '<img src="' + c.img + '" alt=""><a href="' + c.url + '"><b>' + c.nombre + " de " + c.ciudad + "</b> compró<br>" + c.producto + " " + money(c.precio) +
      "<br><small>hace " + (h < 24 ? h + " h" : Math.round(h / 24) + " d") + ' en Jerez</small></a><button aria-label="Cerrar">×</button>';
    $("button", box).onclick = function () { off = true; box.classList.remove("in"); };
    box.classList.add("in");
    setTimeout(function () { box.classList.remove("in"); setTimeout(show, 12000); }, 6500);
  }
  setTimeout(show, 6000);
}

/* ========== ARRANQUE ========== */
function start() {
  document.head.appendChild(el('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;600;700&family=Archivo:ital,wght@1,900&family=Bebas+Neue&display=swap">'));
  var s = document.createElement("style");
  s.textContent = CSS + (C.logoBlancoArriba ? "html.jz-top .jz-head .logo-img{filter:brightness(0) invert(1)}" : "");
  document.head.appendChild(s);
  bar();
  if (HOME) home();
  cards();
  popups();
  var t;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(cards, 150); }).observe(document.body, { childList: true, subtree: true });
  window.addEventListener("resize", function () { paintHead(); place(); });
  window.addEventListener("load", function () { cards(); place(); });
  window.dispatchEvent(new Event("resize"));
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
})();
