/* JEREZ INDUMENTARIA - código único para Tienda Nube
   Inicio + tarjetas + producto + carrito + clientes verificados + burbuja de compradores.
   Vista previa con ejemplos: agregá ?demo al link (ej: tutienda.com/?demo). */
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
  instagram: "jerezindumentaria_",
  seguidores: 53,
  tiktok: "jerezindumentaria",
  seguidoresTT: 76,
  envioGratis: 0,        // monto mínimo para envío gratis. 0 = no hay (el carrito muestra "Enviamos a todo el país")
  transferencia: 20,     // % OFF por transferencia (igual que en Tienda Nube)
  cuotas: 3,
  carritoMin: 15,        // minutos del contador del carrito
  logo: "",              // opcional: URL del logo de Jerez para la burbuja (si lo dejás vacío usa el del encabezado)
  logoBlancoArriba: false, // true si el logo es oscuro y no se ve sobre el banner

  /* RESEÑAS REALES: ["Nombre", "Comentario", "Ciudad", "Producto", estrellas(1-5)]
     Ciudad, Producto y estrellas son opcionales. Mientras esté vacío NO se muestra nada. */
  resenas: [],
  puntaje: "",           // ej "4,9" (solo si es real). Vacío = no se muestra
  totalResenas: "",      // ej "120" (solo si es real)

  /* MEDIDAS REALES por talle: ["M", ancho, largo] */
  talles: [],
  /* Para "¿Qué talle soy?": [talle, altura máx cm, peso máx kg]. Vacío = consulta por WhatsApp.
     Ej: [["S",170,65],["M",178,78],["L",185,90]] */
  guiaTalle: [],

  /* VENTAS REALES para la burbuja (solo se muestran las de los últimos 30 días):
     {nombre:"Lucas", ciudad:"Palpalá", producto:"Remera oversize", precio:34900, img:"", url:"", fecha:"2026-12-12T18:00:00-03:00"}
     img y url son opcionales: si el producto existe en la tienda toma foto y link solo. */
  compras: []
};

var WA = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent("Hola Jerez! Quiero hacer una consulta");
var HOME = /^(\/[a-z]{2}(-[a-z]{2})?)?$/i.test(location.pathname.replace(/\/+$/, ""));
var $ = function (s, p) { return (p || document).querySelector(s); };
var $$ = function (s, p) { return [].slice.call((p || document).querySelectorAll(s)); };
var money = function (n) { return "$" + Math.round(n).toLocaleString("es-AR"); };
function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

/* ========== VISTA PREVIA (ejemplos solo con ?demo en el link) ========== */
var DEMO = false;
try { if (/[?&]demo/.test(location.search)) sessionStorage.setItem("jzDemo", "1"); DEMO = !!sessionStorage.getItem("jzDemo"); } catch (e) {}
var EJ_RESENAS = [
  ["Micaela R.", "La tela es muy buena y el talle me quedó perfecto.", "Salta", "Remera oversize", 5],
  ["Lucas G.", "Me asesoraron por WhatsApp para elegir el talle.", "Palpalá", "Jean baggy", 5],
  ["Camila F.", "Llegó rápido y es igual a la foto.", "Tucumán", "Buzo oversize", 5],
  ["Agustín P.", "Pagué por transferencia y ahorré un montón.", "Jujuy", "Bermuda", 5],
  ["Florencia S.", "Me probé todo en el local y me asesoraron genial. Salí encantada.", "San Salvador de Jujuy", "Campera", 5],
  ["Mateo L.", "Pedí por la web y me llegó en pocos días. Muy buena calidad.", "Orán", "Remera", 5],
  ["Sofía M.", "El buzo es hermoso y abrigado. Ya les recomendé a mis amigas.", "Salta", "Buzo oversize", 5],
  ["Joaquín C.", "Excelente atención por WhatsApp, me ayudaron con el talle.", "Palpalá", "Pantalón cargo", 5],
  ["Valentina A.", "Las prendas son iguales a las fotos. Volvería a comprar.", "Tucumán", "Jean baggy", 5],
  ["Nicolás B.", "Buen precio y la transferencia con descuento suma un montón.", "San Pedro de Jujuy", "Bermuda", 4]
];
var EJ_COMPRAS = [["Lucas", "Palpalá", "Remera oversize", 34900], ["Sofía", "San Salvador de Jujuy", "Jean baggy", 64900], ["Mateo", "Salta", "Buzo oversize", 79900]].map(function (c, i) {
  return { nombre: c[0], ciudad: c[1], producto: c[2], precio: c[3], img: C.bannerCel, url: "/productos/", fecha: new Date(Date.now() - (i + 1) * 36e5).toISOString() };
});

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
.jz-btn{display:inline-flex;justify-content:center;align-items:center;min-height:52px;padding:0 34px;border-radius:40px;border:2px solid var(--jz);background:var(--jz);color:#fff!important;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;cursor:pointer;font-family:inherit}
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

var CSS2 = `
.js-item-product :is(.item-image,.js-item-image-padding),.js-item-product .item-image img{border-radius:16px!important;overflow:hidden}
.js-item-product .js-item-image-padding img{transition:scale .6s}.js-item-product:hover .js-item-image-padding img{scale:1.06}
.jz-hero picture img{animation:jzzoom 16s ease-in-out infinite alternate}
@keyframes jzzoom{to{transform:scale(1.12)}}
.jz-w1{display:inline-block;white-space:nowrap}
.jz-l{display:inline-block;opacity:0;animation:jzin .7s cubic-bezier(.2,.9,.2,1) forwards,jzwave 5s ease-in-out infinite}
@keyframes jzin{from{opacity:0;transform:translateY(60%) rotate(8deg)}to{opacity:1;transform:none}}
@keyframes jzwave{0%,12%,100%{translate:0 0}6%{translate:0 -.09em}}
.jz-txt small,.jz-txt p,.jz-cta{animation:jzin .9s .5s both}.jz-txt p{animation-delay:1.3s}.jz-cta{animation-delay:1.6s}
.jz-btn{position:relative;overflow:hidden;transition:translate .25s}.jz-btn:hover{translate:0 -3px}
.jz-btn:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(2,123,125,.3) 50%,transparent 65%);transform:translateX(-100%);animation:jzshine 3.5s infinite}
@keyframes jzshine{60%,100%{transform:translateX(100%)}}
.jz-ben>div{transition:opacity .7s,transform .7s,translate .25s}.jz-ben>div:hover{translate:0 -6px}
.jz-grid video{transition:scale .5s}.jz-grid a:hover video{scale:1.07}

.jz-soc{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:30px}
.jz-soc a{display:block;padding:34px 16px;border-radius:24px;color:#fff;background:linear-gradient(145deg,var(--jz),var(--jzd));transition:translate .3s}
.jz-soc a:last-child{background:linear-gradient(145deg,#182727,#050c0c)}
.jz-soc a:hover{translate:0 -8px}
.jz-soc b{display:block;font:400 clamp(70px,10vw,130px)/1 'Bebas Neue',sans-serif}
.jz-soc i{display:block;height:5px;margin:16px auto;max-width:240px;background:#fff;border-radius:5px;transform:scaleX(0);transition:transform 2.6s ease-out}
.jz-soc .go i{transform:none}

.js-product-variants .btn-variant{min-width:54px;height:48px;display:inline-flex!important;align-items:center;justify-content:center;border-radius:12px!important;font-weight:700;transition:translate .2s}
.js-product-variants .btn-variant:hover{translate:0 -3px}
.js-product-variants .btn-variant.selected{background:var(--jz)!important;border-color:var(--jz)!important;color:#fff!important}
.js-product-variants .btn-variant.selected *{color:#fff!important}
.js-payment-discount-price-product-container,.js-payment-discount-price-cart-container,.cart-secondary-total-container{display:none!important}
.js-prod-submit-form{border:0!important;border-radius:99px!important;background:var(--jz)!important;color:#fff!important;min-height:54px;font-weight:700!important;letter-spacing:2px;text-transform:uppercase;animation:jzpulse 2.2s infinite}
@keyframes jzpulse{0%{box-shadow:0 0 0 0 rgba(2,123,125,.55)}70%,100%{box-shadow:0 0 0 14px rgba(2,123,125,0)}}

/* ----- Producto ----- */
.jz-pp{margin:18px 0;display:grid;gap:12px;min-width:0}
.jz-pp p{margin:0}
.jz-best{padding:18px 22px;border-radius:20px;background:linear-gradient(135deg,var(--jz),#013f40);color:#fff}
.jz-best strong{display:block;font-size:34px}
.jz-pill{padding:13px 18px;border-radius:14px;background:#eef8f8;border:1px solid #bfe0e0;text-align:center}
.jz-warn{background:#fff8e6;border-color:#f2d48a}
.jz-link{border:0;background:none;padding:0;color:var(--jz);font:inherit;font-weight:700;text-decoration:underline;cursor:pointer}
.jz-sz{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
.jz-sz .jz-btn{width:100%;min-height:52px;padding:0 10px;font-size:12px;letter-spacing:1.5px}
.jz-rate{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;font-size:15px;color:#566}
.jz-rate i{font-style:normal;color:#f5b301;letter-spacing:2px;font-size:18px}
.jz-rate b{color:var(--ink)}
.jz-logos{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}
.jz-logos img{height:26px;border:1px solid #dcebeb;border-radius:6px;padding:3px 5px;background:#fff}
.jz-trust{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:14px 0;border-top:1px solid #dcebeb;border-bottom:1px solid #dcebeb}
.jz-trust div{display:flex;align-items:center;justify-content:center;gap:8px;font-size:11.5px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;line-height:1.25;text-align:left}
.jz-trust svg{flex:none;width:22px;height:22px;fill:none;stroke:var(--jz);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.jz-help{text-align:center;font-size:15px}
.jz-fix{display:none}

/* ----- Reseñas / clientes verificados ----- */
.jz-rev{overflow:hidden;width:0;min-width:100%;contain:inline-size;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.jz-rev>div{display:flex;width:max-content;animation:jzrun 60s linear infinite}
.jz-rev:hover>div{animation-play-state:paused}
.jz-rc{flex:none;width:300px;margin:0 14px 0 0;padding:16px 18px;border:1px solid #dcebeb;border-radius:18px;background:#fff;text-align:left;white-space:normal}
.jz-rc header{display:flex;align-items:center;gap:10px}
.jz-av{flex:none;width:40px;height:40px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font-weight:700}
.jz-rc header>span:nth-child(2){min-width:0}
.jz-rc b{display:block;font-size:15px;line-height:1.2}
.jz-rc em{display:flex;align-items:center;gap:5px;font-style:normal;font-size:12.5px;font-weight:700;color:var(--jz)}
.jz-ck{display:inline-block;flex:none;width:15px;height:15px;border-radius:50%;background:var(--jz);color:#fff;font:700 10px/15px sans-serif;text-align:center}
.jz-ck:before{content:"✓"}
.jz-rc u{margin-left:auto;text-decoration:none;color:#f5b301;letter-spacing:1px;font-size:13px;white-space:nowrap}
.jz-rc p{margin:12px 0 0;font-size:14px;line-height:1.5;color:#445}
.jz-rc small{display:block;margin-top:10px;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#789}
.jz-rvs{text-align:center;background:#f4fafa}
.jz-rvs .jz-rev{margin-top:30px}
.jz-pp .jz-rc{width:250px;padding:12px 14px}

/* ----- Guías de talle ----- */
.jz-guide{border:0;border-radius:22px;padding:24px;width:min(520px,92vw);max-height:85vh}
.jz-guide::backdrop{background:rgba(0,20,20,.65)}
.jz-guide table{width:100%;border-collapse:collapse;text-align:center;margin:14px 0}
.jz-guide :is(td,th){padding:9px;border-bottom:1px solid #dcebeb}
.jz-guide label{display:block;margin:12px 0 0;font-size:14px;font-weight:600}
.jz-guide input{display:block;width:100%;height:50px;margin-top:6px;padding:0 16px;border:1.5px solid #cfe2e2;border-radius:14px;font:inherit;font-size:16px}
.jz-res{margin:14px 0;padding:14px 16px;border-radius:14px;background:#eef8f8;font-size:15px;line-height:1.45}
.jz-res strong{font:400 34px/1 'Bebas Neue',sans-serif;color:var(--jz);margin:0 4px}

/* ----- Carrito ----- */
.jk,.jk *{box-sizing:border-box}
.jk-hide{display:none!important}
.jk-top{display:grid!important;gap:14px;margin:4px 0 16px;width:100%}
.jk-pay{display:block!important;margin:10px 0 18px;width:100%}
.jk-time{display:flex;align-items:center;justify-content:center;gap:10px;padding:13px 14px;border-radius:12px;background:linear-gradient(135deg,var(--jz),var(--jzd));color:#fff;font-size:15px;font-weight:600;box-shadow:0 8px 20px rgba(2,123,125,.28)}
.jk-time svg{flex:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.jk-time b{font:400 26px/1 'Bebas Neue',sans-serif;letter-spacing:.04em;font-variant-numeric:tabular-nums}
.jk-time.low{animation:jklow 1s ease-in-out infinite}
@keyframes jklow{50%{filter:brightness(1.2)}}
.jk-ship p{margin:0 0 10px;font-size:15px;line-height:1.35}
.jk-ship em{font:normal 1.3em 'Bebas Neue',sans-serif;letter-spacing:.02em;text-transform:uppercase}
.jk-bar{height:8px;border-radius:8px;background:#dcebeb;overflow:hidden}
.jk-bar i{display:block;height:100%;width:0;border-radius:8px;background:linear-gradient(90deg,#4fc3c5,var(--jz));transition:width 1.2s cubic-bezier(.2,.9,.2,1)}
.jk-nomin{padding:12px 16px;border-radius:12px;background:#eef8f8;border:1px solid #bfe0e0;text-align:center;font-size:14px}
.jk-rh{display:flex;align-items:center;justify-content:space-between;margin:6px 0 10px}
.jk-rh span{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#678}
.jk-rh button{width:34px;height:34px;margin-left:6px;border-radius:50%;border:1px solid #cfe2e2;background:#fff;color:var(--ink);font-size:18px;line-height:1;cursor:pointer}
.jk-sl{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-bottom:16px}
.jk-sl::-webkit-scrollbar{display:none}
.jk-sl .jz-rc{flex:0 0 88%;width:auto;margin:0;scroll-snap-align:start}
.jk-total{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:0 0 6px;padding-top:14px;border-top:1px solid #dcebeb}
.jk-total span{font-size:12px;font-weight:700;letter-spacing:.28em;text-transform:uppercase}
.jk-total strong{font:400 2.7rem/1 'Bebas Neue',sans-serif}
.jk-sub{text-align:right;font-size:14px;color:#566;margin-bottom:12px}
.jk-lab{margin:8px 0;font-size:12px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:#678}
.jk-opt{display:block;width:100%;margin:0 0 10px;padding:16px 18px 12px;text-align:left;border:2px solid var(--ink)!important;border-radius:18px!important;background:#fff!important;color:var(--ink)!important;font-family:inherit;cursor:pointer;line-height:1.2;transition:translate .2s,box-shadow .2s}
.jk-opt:hover{translate:0 -2px;box-shadow:0 12px 24px rgba(0,60,62,.22)}
.jk-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.jk-nm{display:block;font:400 1.5rem/1.05 'Bebas Neue',sans-serif;letter-spacing:.02em;text-transform:uppercase}
.jk-sb{display:block;margin-top:5px;font-size:13px;font-weight:600;color:var(--jz)}
.jk-pr{flex:none;text-align:right;font:400 2rem/1 'Bebas Neue',sans-serif}
.jk-pr s{display:block;margin-bottom:2px;font:500 12px 'Albert Sans',sans-serif;opacity:.6}
.jk-go{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:1px solid #dcebeb;font-size:12px;font-weight:800;letter-spacing:.22em;text-transform:uppercase}
.jk-tr{background:linear-gradient(135deg,var(--jz),var(--jzd) 60%,#013f40)!important;border-color:var(--jzd)!important;color:#fff!important}
.jk-tr .jk-sb{color:#c4f2f2}
.jk-tr .jk-go{border-color:rgba(255,255,255,.28)}
.jk-off{display:inline-block;margin-left:8px;padding:3px 8px;border-radius:6px;background:#fff;color:var(--jz);font:800 12px 'Albert Sans',sans-serif;letter-spacing:0;vertical-align:middle}
.jk-logos{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:14px}
.jk-logos img{height:26px;border:1px solid #dcebeb;border-radius:6px;padding:3px 5px;background:#fff}

/* ----- Burbuja de compradores: "etiqueta de ropa" ----- */
.jb{position:fixed;left:14px;bottom:14px;z-index:90;width:max-content;max-width:min(380px,calc(100vw - 28px));opacity:0;transform:translateY(26px) scale(.96);pointer-events:none;transition:opacity .5s,transform .5s cubic-bezier(.2,.9,.2,1);filter:drop-shadow(0 14px 26px rgba(0,40,42,.3))}
.jb.in{opacity:1;transform:none;pointer-events:auto}
.jb-card{position:relative;display:flex;align-items:center;gap:16px;padding:16px 46px 20px 24px;background:#fff;border-radius:20px;overflow:hidden;color:var(--ink)!important;
-webkit-mask:radial-gradient(circle 9px at 0 50%,#0000 97%,#000),radial-gradient(circle 9px at 100% 50%,#0000 97%,#000);-webkit-mask-composite:source-in;
mask:radial-gradient(circle 9px at 0 50%,#0000 97%,#000),radial-gradient(circle 9px at 100% 50%,#0000 97%,#000);mask-composite:intersect}
.jb-card:before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:linear-gradient(180deg,var(--jz),var(--jzd))}
.jb-ph{position:relative;flex:none;width:62px;height:62px}
.jb-ph:before{content:"";position:absolute;inset:-5px;border:2px dashed var(--jz);border-radius:50%;animation:jbspin 14s linear infinite}
.jb-ph img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;background:var(--jz)}
.jb-ph img.lg{object-fit:contain;padding:10px}
@keyframes jbspin{to{transform:rotate(360deg)}}
.jb-bd{display:flex;flex-direction:column;gap:4px;min-width:0}
.jb-top{display:flex;align-items:center;gap:7px;font:700 10px/1 'Albert Sans',sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--jz)}
.jb-top i{width:7px;height:7px;border-radius:50%;background:var(--jz);animation:jbdot 1.8s infinite}
@keyframes jbdot{0%{box-shadow:0 0 0 0 rgba(2,123,125,.6)}70%,100%{box-shadow:0 0 0 8px rgba(2,123,125,0)}}
.jb-who{font-size:14px;line-height:1.25}
.jb-pr{font-size:13px;font-weight:800;text-transform:uppercase;line-height:1.2}
.jb-pr em{font-style:normal;color:var(--jz);margin-left:6px;white-space:nowrap}
.jb-ft{display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;letter-spacing:.06em;color:#789}
.jb-x{position:absolute;top:8px;right:16px;width:26px;height:26px;border:0;border-radius:50%;background:transparent;color:#789;font-size:20px;line-height:1;cursor:pointer}
.jb-x:hover{background:#eef8f8;color:var(--ink)}
.jb-bar{position:absolute;left:0;right:0;bottom:0;height:4px;background:linear-gradient(90deg,#4fc3c5,var(--jz));transform-origin:left;transform:scaleX(0)}
.jb.in .jb-bar{animation:jbbar var(--t,6.5s) linear forwards}
.jb:hover .jb-bar{animation-play-state:paused}
@keyframes jbbar{from{transform:scaleX(1)}to{transform:scaleX(0)}}

@media(max-width:700px){
.jz-soc{gap:10px}.jz-soc a{padding:22px 8px;font-size:12px}
.jz-fix{display:flex;position:fixed;left:10px;right:10px;bottom:10px;z-index:80;align-items:center;gap:10px;padding:10px 14px;background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.jz-fix span{flex:1;min-width:0;font-size:12px}.jz-fix .jz-btn{min-height:44px;padding:0 18px}
body.jz-hasfix{padding-bottom:90px}.jz-hasfix .jb{bottom:90px}
.jz-trust{grid-template-columns:1fr;gap:10px}.jz-trust div{justify-content:flex-start}
.jz-rc{width:260px}
.jb{left:10px;max-width:calc(100vw - 86px)}
.jb-card{gap:12px;padding:12px 40px 16px 20px}
.jb-ph{width:50px;height:50px}.jb-who{font-size:12.5px}.jb-pr{font-size:12px}
.jk-time{font-size:13px}.jk-time b{font-size:23px}.jk-total strong{font-size:2.3rem}.jk-nm{font-size:1.25rem}.jk-pr{font-size:1.7rem}
}
@media(prefers-reduced-motion:reduce){.jz-hero picture img,.jz-l,.jz-btn:after,.jz-rev>div,.js-prod-submit-form,.jb-ph:before,.jb-top i,.jk-time.low{animation:none}.jz-l{opacity:1}.jb.in .jb-bar{animation:none}}
`;

var LOGOS = ["visa", "mastercard", "amex", "ar/tarjeta-naranja", "ar/cabal", "mercadopago"].map(function (n) {
  return '<img src="https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/' + n + '@2x.png" alt="" loading="lazy" onerror="this.remove()">';
}).join("");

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

/* ========== RESEÑAS / CLIENTES VERIFICADOS ========== */
function revs() {
  if (C.resenas.length) return { list: C.resenas, demo: false };
  if (DEMO) return { list: EJ_RESENAS, demo: true };
  return { list: [], demo: false };
}
function stars(n) { n = Math.max(1, Math.min(5, n || 5)); return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n); }
function rcard(r, demo) {
  var meta = [r[3], r[2]].filter(Boolean).join(" · ");
  return '<article class="jz-rc"><header><span class="jz-av">' + esc(String(r[0]).charAt(0).toUpperCase()) + '</span><span><b>' + esc(r[0]) +
    '</b><em><i class="jz-ck"></i>' + "Compra verificada" + "</em></span><u>" + stars(r[4]) + "</u></header><p>" + esc(r[1]) + "</p>" +
    (meta ? "<small>" + esc(meta) + "</small>" : "") + "</article>";
}
function marquee(R) {
  if (!R.list.length) return "";
  var arr = R.list.slice();
  while (arr.length < 5) arr = arr.concat(R.list);
  var set = arr.map(function (r) { return rcard(r, R.demo); }).join("");
  return '<div class="jz-rev"><div>' + set + set + "</div></div>";
}
function rating() {
  if (!C.puntaje) return "";
  return '<div class="jz-rate"><i aria-hidden="true">★★★★★</i><b>' + esc(C.puntaje) + "</b>" + (C.totalResenas ? "<span>· " + esc(C.totalResenas) + " reseñas</span>" : "<span>· Clientes verificados</span>") + "</div>";
}
function reviewsSection() {
  var R = revs();
  if (!R.list.length) return null;
  return el('<section class="jz jz-s jz-rvs"><div class="jz-w jz-rv"><h2>Clientes verificados</h2><p style="margin:12px 0 0;color:#566">Opiniones de compras reales en Jerez.</p>' +
    '<div style="margin-top:14px;display:flex;justify-content:center">' + rating() + "</div></div>" + marquee(R) + "</section>");
}

/* ========== SECCIONES DEL INICIO ========== */
function social() {
  var card = function (red, url, user, n) {
    return '<a href="' + url + '" target="_blank" rel="noopener">' + red + '<b data-n="' + n + '">0</b>seguidores<i></i>@' + user + "</a>";
  };
  return el('<section class="jz jz-s"><div class="jz-w jz-rv" style="text-align:center"><h2>Seguinos en redes</h2><div class="jz-soc">' +
    card("Instagram", "https://www.instagram.com/" + C.instagram + "/", C.instagram, C.seguidores) +
    card("TikTok", "https://www.tiktok.com/@" + C.tiktok, C.tiktok, C.seguidoresTT) + "</div></div></section>");
}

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
  after.push(social());
  var rs = reviewsSection();
  if (rs) after.push(rs);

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

function animate() {
  var h = $(".jz-txt h1"), i = 0;
  if (h) {
    h.setAttribute("aria-label", h.textContent);
    h.innerHTML = C.titulo.split("<br>").map(function (line) {
      return line.split(" ").map(function (w) {
        return '<span class="jz-w1" aria-hidden="true">' + w.split("").map(function (l) {
          var d = (++i * .05).toFixed(2);
          return '<span class="jz-l" style="animation-delay:' + d + "s," + (+d + 2) + 's">' + l + "</span>";
        }).join("") + "</span>";
      }).join(" ");
    }).join("<br>");
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var t = e.target, b = $("b[data-n]", t), start;
      io.unobserve(t);
      t.classList.add("in");
      if (!b) return;
      t.classList.add("go");
      requestAnimationFrame(function step(now) {
        start = start || now;
        var k = Math.min((now - start) / 2600, 1);
        b.textContent = "+" + Math.round(b.dataset.n * (1 - Math.pow(1 - k, 2)));
        if (k < 1) requestAnimationFrame(step);
      });
    });
  }, { threshold: .25 });
  $$(".jz-ben>div").forEach(function (d, n) { d.classList.add("jz-rv"); d.style.transitionDelay = n * .12 + "s"; io.observe(d); });
  $$(".jz-soc a").forEach(function (a) { io.observe(a); });
}

function rename() {
  $$(".newsletter-footer :is(.h1-md,.h2)").forEach(function (n) {
    if (n.textContent !== "Formá parte de Jerez") n.textContent = "Formá parte de Jerez";
  });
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

/* ========== PÁGINA DE PRODUCTO ========== */
var ICON = {
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
  truck: '<svg viewBox="0 0 24 24"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/></svg>'
};

function product() {
  if (!/\/productos\/[^\/]+/i.test(location.pathname.replace(/\/+$/, ""))) return;
  var form = $("form.js-product-form, form#product_form, .js-product-form");
  var price = $$(".js-price-display").filter(function (p) { return !p.closest(".js-item-product"); })[0];
  if (!form || !price) return;
  var n = parseFloat(price.getAttribute("data-product-price")) / 100;
  if (!n) return;
  var h1 = $("h1:not(header h1)");
  var nombre = h1 ? h1.textContent.trim() : document.title;
  var pay = $(".jz-pp.top");

  if (!pay) {
    pay = el('<div class="jz jz-pp jzo top"></div>');
    form.before(pay);

    /* --- Guía de talles (tabla) --- */
    var rows = C.talles.length ? C.talles : DEMO ? [["S", 52, 68], ["M", 55, 70], ["L", 58, 72], ["XL", 61, 74]] : [];
    var guide = el('<dialog class="jz jz-guide jzo"><h2 style="font-size:40px">Guía de talles</h2><p>Estirá sobre una mesa una prenda que te quede bien. Medí el ancho de axila a axila y el largo desde el hombro. En pantalones, medí cintura y largo.</p>' +
      (rows.length ? "<table><tr><th>Talle</th><th>Ancho (cm)</th><th>Largo (cm)</th></tr>" + rows.map(function (r) { return "<tr><td>" + r.join("</td><td>") + "</td></tr>"; }).join("") + "</table>" + "" : "<p>Pasanos tus medidas y te decimos qué talle elegir.</p>") +
      '<p><a class="jz-btn" href="' + WA + '" target="_blank" rel="noopener">Consultar talle</a> <button type="button" class="jz-link">Cerrar</button></p></dialog>');
    document.body.appendChild(guide);
    $("button", guide).onclick = function () { guide.close(); };

    /* --- ¿Qué talle soy? --- */
    var quien = el('<dialog class="jz jz-guide jzo"><h2 style="font-size:40px">¿Qué talle soy?</h2><p>Contanos tu altura y tu peso y te ayudamos a elegir.</p>' +
      '<label>Altura (cm)<input inputmode="numeric" data-h placeholder="Ej: 175"></label><label>Peso (kg)<input inputmode="numeric" data-w placeholder="Ej: 70"></label>' +
      '<div class="jz-res" data-r>Completá los dos datos.</div>' +
      '<p><a class="jz-btn" data-wa href="' + WA + '" target="_blank" rel="noopener">Consultar por WhatsApp</a> <button type="button" class="jz-link">Cerrar</button></p></dialog>');
    document.body.appendChild(quien);
    $("button", quien).onclick = function () { quien.close(); };
    function calc() {
      var hh = parseFloat($("[data-h]", quien).value), ww = parseFloat($("[data-w]", quien).value), r = $("[data-r]", quien), a = $("[data-wa]", quien);
      if (!hh || !ww) { r.textContent = "Completá los dos datos."; a.href = WA; return; }
      a.href = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent("Hola Jerez! Mido " + hh + " cm y peso " + ww + " kg. ¿Qué talle me recomiendan para " + nombre + "?");
      var hit = C.guiaTalle.filter(function (t) { return hh <= t[1] && ww <= t[2]; })[0];
      r.innerHTML = hit ? "Te recomendamos el talle<strong>" + esc(hit[0]) + "</strong>" : "Para estar 100% seguros, consultanos por WhatsApp y te confirmamos tu talle.";
    }
    $("[data-h]", quien).oninput = calc; $("[data-w]", quien).oninput = calc;

    /* --- Botones de talle (debajo de las variantes) --- */
    var sz = el('<div class="jz jz-sz jzo"><button type="button" class="jz-btn alt" data-g>Medidas / talles</button><button type="button" class="jz-btn" data-q>¿Qué talle soy?</button></div>');
    $("[data-g]", sz).onclick = function () { guide.showModal(); };
    $("[data-q]", sz).onclick = function () { quien.showModal(); };
    var vs = $$(".js-product-variants");
    if (vs.length) vs[vs.length - 1].after(sz); else form.prepend(sz);

    /* --- Bloque debajo del formulario --- */
    var R = revs();
    var after = el('<div class="jz jz-pp jzo">' + rating() + marquee(R) +
      '<div class="jz-logos">' + LOGOS + "</div>" +
      '<div class="jz-trust"><div>' + ICON.shield + "<span>Compra segura</span></div><div>" + ICON.back + "<span>Cambios sin uso y con etiqueta</span></div><div>" + ICON.truck + "<span>Envíos a todo el país</span></div></div>" +
      '<p class="jz-help">¿Dudas con el talle? <a class="jz-link" href="' + WA + '" target="_blank" rel="noopener">Escribinos por WhatsApp</a></p><div>' +
      [["Medios de envío", "Enviamos a todo el país. Ves el costo y el tiempo al ingresar tu código postal en el carrito. También podés retirar en " + C.direccion + " coordinando antes."],
       ["¿Puedo cambiar la prenda?", "Sí, sin uso, con etiquetas y en perfecto estado. Escribinos y te indicamos los pasos."],
       ["¿Cómo sigo mi pedido?", "Cuando lo despachamos te enviamos el código de seguimiento."]
      ].map(function (f) { return "<details><summary>" + f[0] + "</summary><p>" + f[1] + "</p></details>"; }).join("") + "</div></div>");
    form.after(after);

    /* --- Barra fija en celular --- */
    var fix = el('<div class="jz jz-fix jzo"><span></span><button type="button" class="jz-btn"></button></div>');
    var variants = $(".js-product-variants", form) || $(".js-product-variants");
    $("button", fix).textContent = variants ? "Elegir talle" : "Comprar";
    $("button", fix).onclick = function () {
      var b = $(".js-prod-submit-form", form);
      if (!variants && b) b.click(); else (variants || form).scrollIntoView({ behavior: "smooth", block: "center" });
    };
    document.body.appendChild(fix);
    document.body.classList.add("jz-hasfix");
  }

  if (pay.dataset.p == n) return;
  pay.dataset.p = n;
  var t = n * (1 - C.transferencia / 100);
  pay.innerHTML = '<div class="jz-best">Mejor precio por transferencia<strong>' + money(t) + "</strong>Ahorrás " + money(n - t) + '</div><p class="jz-pill">' + C.cuotas + " cuotas sin interés de <b>" + money(n / C.cuotas) + "</b></p>";
  var fs = $(".jz-fix span");
  if (fs) fs.textContent = nombre + " · " + money(n);
}

/* ========== CARRITO ========== */
var PRICE_RE = /\$\s*([\d.]+(?:,\d{1,2})?)/;
var KEYT = "jzCartExp";
function parseNum(s) {
  s = String(s || "").replace(/[^\d.,]/g, "");
  if (!s) return 0;
  if (s.indexOf(",") > -1) s = s.replace(/\./g, "").replace(",", ".");
  else if (/\.\d{3}$/.test(s)) s = s.replace(/\./g, "");
  return parseFloat(s) || 0;
}
function own(e) {
  var s = "", n = e.childNodes, i;
  for (i = 0; i < n.length; i++) if (n[i].nodeType === 3) s += n[i].nodeValue;
  return s.replace(/\s+/g, " ").trim();
}
function expira() {
  var n = Date.now(), e = 0;
  try { e = +localStorage.getItem(KEYT) || 0; } catch (x) {}
  if (!e || e < n) {
    e = n + C.carritoMin * 6e4;
    try { localStorage.setItem(KEYT, String(e)); } catch (x) {}
  }
  return e;
}
function tick() {
  var els = $$("[data-jk-t]");
  if (!els.length) return;
  var r = Math.max(0, expira() - Date.now()), s = Math.ceil(r / 1000);
  var txt = ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + (s % 60)).slice(-2);
  els.forEach(function (n) {
    if (n.textContent !== txt) n.textContent = txt;
    var b = n.closest(".jk-time");
    if (b) b.classList.toggle("low", r < 120000);
  });
}
function findSubmit() {
  var l = $$('input[name="go_to_checkout"],button[name="go_to_checkout"],.js-ajax-cart-submit,[data-component="cart.checkout-button"]'), i;
  for (i = 0; i < l.length; i++) {
    if (l[i].closest(".jk")) continue;
    if (l[i].getAttribute("name") === "go_to_checkout" || /compra|pago|checkout|finalizar/i.test(l[i].value || l[i].textContent || "")) return l[i];
  }
  l = $$("input[type=submit],button,a.btn");
  for (i = 0; i < l.length; i++) {
    if (l[i].closest(".jk")) continue;
    var t = (l[i].value || l[i].textContent || "").trim();
    if (/^(iniciar|finalizar)\s+(la\s+)?compra$/i.test(t)) return l[i];
  }
  return null;
}
function readTotal(root) {
  var sels = [".js-ajax-cart-total", ".js-cart-total", ".js-cart-subtotal"], i, e, m, v;
  for (i = 0; i < sels.length; i++) {
    e = $(sels[i], root);
    if (!e) continue;
    m = PRICE_RE.exec(e.textContent || "");
    v = m ? parseNum(m[1]) : 0;
    if (v > 0) return v;
    var raw = parseFloat(e.getAttribute("data-priceraw"));
    if (raw > 0) return raw / 100;
  }
  var all = $$("*", root);
  for (i = 0; i < all.length; i++) {
    if (all[i].closest(".jk")) continue;
    if (/^total:?$/i.test(own(all[i])) && all[i].parentElement) {
      m = PRICE_RE.exec(all[i].parentElement.textContent || "");
      v = m ? parseNum(m[1]) : 0;
      if (v > 0) return v;
    }
  }
  return 0;
}
function ocultar(e, root, btn) {
  if (e.closest(".jk") || e.contains(btn) || e.querySelector("img,.jk,.js-cart-item,.js-ajax-cart-list")) return;
  var t = e, p = e.parentElement;
  if (p && p !== root && !p.contains(btn) && !p.querySelector("img,.jk,.js-cart-item,.js-ajax-cart-list") && p.children.length <= 3 && (p.textContent || "").length < 120) t = p;
  t.classList.add("jk-hide");
}
function hideOriginals(root, btn) {
  $$("*", root).forEach(function (e) {
    if (e.closest(".jk") || e.closest(".jk-hide")) return;
    var t = own(e);
    if (!t || t.length > 140) return;
    if (/^total:?$/i.test(t) || /env[ií]o gratis/i.test(t) || (/transferencia/i.test(t) && /%|off/i.test(t)) || /^o\s*\$\s*[\d.,]+/i.test(t)) ocultar(e, root, btn);
  });
  btn.classList.add("jk-hide");
}
function reveal(n) { while (n && n !== document.body) { n.classList.remove("jk-hide"); n = n.parentElement; } }
function setT(box, key, val) {
  var n = $('[data-jk="' + key + '"]', box);
  if (!n) return;
  if (key === "ship") { if (n.innerHTML !== val) n.innerHTML = val; }
  else if (n.textContent !== val) n.textContent = val;
}
var ARROW = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
var CLOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/></svg>';

function buildTop() {
  var ship = C.envioGratis > 0
    ? '<div class="jk-ship"><p data-jk="ship"></p><div class="jk-bar"><i></i></div></div>'
    : '<div class="jk-nomin"><b>Enviamos a todo el país.</b> Ves el costo al poner tu código postal.</div>';
  return el('<div class="jz jk jk-top jzo"><div class="jk-time">' + CLOCK + '<span>Tu carrito se guarda por</span><b data-jk-t>' + String(C.carritoMin).padStart(2, "0") + ':00</b></div>' + ship + "</div>");
}
function buildPay() {
  var R = revs(), rv = "";
  if (R.list.length) {
    rv = '<div class="jk-rh"><span>Ya lo vivieron</span><div><button type="button" data-jk-arr="-1" aria-label="Anterior">‹</button><button type="button" data-jk-arr="1" aria-label="Siguiente">›</button></div></div>' +
      '<div class="jk-sl">' + R.list.map(function (r) { return rcard(r, R.demo); }).join("") + "</div>";
  }
  var d = el('<div class="jz jk jk-pay jzo">' + rv +
    '<div class="jk-total"><span>Total:</span><strong data-jk="total"></strong></div>' +
    '<p class="jk-sub">O hasta ' + C.cuotas + ' cuotas de <span data-jk="cuota"></span></p>' +
    '<p class="jk-lab">Iniciá el pago con:</p>' +
    '<button type="button" class="jk-opt" data-jk-go><span class="jk-hd"><span><span class="jk-nm">Pago con tarjeta</span><span class="jk-sb">' + C.cuotas + ' cuotas sin interés de <span data-jk="cuota2"></span></span></span><span class="jk-pr" data-jk="card"></span></span><span class="jk-go">Iniciar compra' + ARROW + "</span></button>" +
    '<button type="button" class="jk-opt jk-tr" data-jk-go><span class="jk-hd"><span><span class="jk-nm">Transferencia<span class="jk-off">' + C.transferencia + '% OFF</span></span><span class="jk-sb">Ahorrás <span data-jk="save"></span> · elegila en el paso «Pago»</span></span><span class="jk-pr"><s data-jk="old"></s><span data-jk="tr"></span></span></span><span class="jk-go">Iniciar compra' + ARROW + "</span></button>" +
    '<div class="jk-logos">' + LOGOS + "</div></div>");
  d.addEventListener("click", function (e) {
    var a = e.target.closest("[data-jk-arr]");
    if (!a) return;
    var s = $(".jk-sl", d);
    if (s) s.scrollBy({ left: (+a.getAttribute("data-jk-arr")) * s.clientWidth * .9, behavior: "smooth" });
  });
  return d;
}
function cart() {
  var btn = findSubmit();
  if (!btn) return;
  var root = btn.closest("#modal-cart,.js-modal-cart,#cart-modal,.js-cart-modal,[role=dialog],.modal,aside") || btn.closest("form") || (btn.parentElement && btn.parentElement.parentElement) || btn.parentElement;
  if (!root) return;
  var total = readTotal(root), top = $(".jk-top", root), pay = $(".jk-pay", root);
  if (!(total > 0)) {
    if (top) top.remove();
    if (pay) pay.remove();
    btn.classList.remove("jk-hide");
    return;
  }
  expira();
  var list = $(".js-ajax-cart-list", root) || (function () { var it = $(".js-cart-item", root); return it ? it.parentNode : null; })();
  if (!pay) {
    pay = buildPay();
    if (list && list.parentNode) list.parentNode.insertBefore(pay, list.nextSibling);
    else btn.parentNode.insertBefore(pay, btn);
  }
  if (!top) {
    top = buildTop();
    if (list && list.parentNode) list.parentNode.insertBefore(top, list);
    else pay.parentNode.insertBefore(top, pay);
  }
  if (pay.dataset.t != total) {
    pay.dataset.t = total;
    var tr = total * (1 - C.transferencia / 100);
    setT(pay, "total", money(total));
    setT(pay, "card", money(total));
    setT(pay, "cuota", money(total / C.cuotas));
    setT(pay, "cuota2", money(total / C.cuotas));
    setT(pay, "old", money(total));
    setT(pay, "tr", money(tr));
    setT(pay, "save", money(total - tr));
  }
  if (C.envioGratis > 0 && top.dataset.t != total) {
    top.dataset.t = total;
    var rest = Math.max(0, C.envioGratis - total);
    setT(top, "ship", rest > 0 ? "Te faltan <b>" + money(rest) + "</b> para el <em>envío gratis</em>" : "¡Ya tenés <em>envío gratis</em> en tu compra!");
    var f = $(".jk-bar i", top);
    if (f) requestAnimationFrame(function () { f.style.width = Math.min(100, total / C.envioGratis * 100) + "%"; });
  }
  hideOriginals(root, btn);
  reveal(pay); reveal(top);
  tick();
}

/* ========== BURBUJA DE COMPRADORES (solo ventas reales) ========== */
function popups() {
  try { if (sessionStorage.getItem("jbOff") === "1") return; } catch (e) {}
  var list = C.compras.filter(function (c) {
    if (!c.nombre || !c.ciudad || !c.producto || !c.fecha) return false;
    var d = Date.now() - new Date(c.fecha).getTime();
    return d >= 0 && d < 30 * 864e5;
  });
  var demo = !list.length && DEMO;
  if (demo) list = EJ_COMPRAS;
  if (!list.length) return;

  var box = el('<div class="jz jb jzo" role="status" aria-live="polite"></div>'), i = Math.floor(Math.random() * list.length), off = false, t;
  document.body.appendChild(box);

  function logo() {
    if (C.logo) return C.logo;
    var l = $(".logo-img, .js-logo img, header img");
    return l ? (l.currentSrc || l.src) : C.bannerCel;
  }
  function find(name) {
    var its = $$(".js-item-product"), k = name.trim().toLowerCase(), j;
    for (j = 0; j < its.length; j++) {
      var e = its[j].querySelector(".item-name");
      if (e && e.textContent.trim().toLowerCase() === k) {
        var im = its[j].querySelector("img"), a = its[j].querySelector("a[href]"), src = "";
        if (im) {
          src = im.getAttribute("data-src") || "";
          if (!src) { var ss = im.getAttribute("data-srcset") || im.getAttribute("srcset") || ""; if (ss) src = ss.split(",")[0].trim().split(" ")[0]; }
          if (!src || src.indexOf("data:") === 0) src = im.currentSrc || im.src || "";
        }
        return { img: src, url: a ? a.getAttribute("href") : "" };
      }
    }
    return { img: "", url: "" };
  }
  function hace(f) {
    var m = Math.max(1, Math.round((Date.now() - new Date(f).getTime()) / 6e4));
    if (m < 60) return "hace " + m + " min";
    var h = Math.round(m / 60);
    if (h < 24) return "hace " + h + (h === 1 ? " hora" : " horas");
    var d = Math.round(h / 24);
    return "hace " + d + (d === 1 ? " día" : " días");
  }
  function show() {
    if (off) return;
    if (document.hidden) { t = setTimeout(show, 3000); return; }
    var c = list[i++ % list.length], f = find(c.producto), src = c.img || f.img;
    box.innerHTML = '<a class="jb-card" href="' + esc(c.url || f.url || "/productos/") + '"><span class="jb-ph"><img ' + (src ? "" : 'class="lg" ') + 'alt="" src="' + esc(src || logo()) + '"></span>' +
      '<span class="jb-bd"><span class="jb-top"><i></i>Se lo llevó puesto</span>' +
      '<span class="jb-who"><b>' + esc(c.nombre) + "</b> de " + esc(c.ciudad) + "</span>" +
      '<span class="jb-pr">' + esc(c.producto) + (c.precio ? "<em>" + money(c.precio) + "</em>" : "") + "</span>" +
      '<span class="jb-ft"><i class="jz-ck"></i>' + "Compra verificada" + " · " + hace(c.fecha) + "</span></span></a>" +
      '<button class="jb-x" type="button" aria-label="Cerrar">×</button><span class="jb-bar"></span>';
    var im = $("img", box);
    im.onerror = function () { im.className = "lg"; im.src = logo(); im.onerror = null; };
    $(".jb-x", box).onclick = function () {
      off = true; clearTimeout(t); box.classList.remove("in");
      try { sessionStorage.setItem("jbOff", "1"); } catch (e) {}
    };
    box.style.setProperty("--t", "6.5s");
    box.classList.remove("in"); void box.offsetWidth; box.classList.add("in");
    t = setTimeout(function () { box.classList.remove("in"); t = setTimeout(show, 9000 + Math.random() * 6000); }, 6500);
  }
  box.addEventListener("mouseenter", function () { clearTimeout(t); });
  box.addEventListener("mouseleave", function () {
    clearTimeout(t);
    t = setTimeout(function () { box.classList.remove("in"); t = setTimeout(show, 9000); }, 2500);
  });
  t = setTimeout(show, 6000);
}

function refresh() { cards(); product(); cart(); rename(); }

/* ========== ARRANQUE ========== */
function start() {
  document.head.appendChild(el('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;600;700&family=Archivo:ital,wght@1,900&family=Bebas+Neue&display=swap">'));
  var s = document.createElement("style");
  s.textContent = CSS + CSS2 + (C.logoBlancoArriba ? "html.jz-top .jz-head .logo-img{filter:brightness(0) invert(1)}" : "");
  document.head.appendChild(s);
  bar();
  if (HOME) { home(); animate(); }
  refresh();
  popups();

  /* Los dos botones de pago del carrito continúan con el botón original de Tienda Nube */
  document.addEventListener("click", function (e) {
    var g = e.target.closest && e.target.closest("[data-jk-go]");
    if (!g) return;
    e.preventDefault();
    var b = findSubmit();
    if (b && !b.disabled) b.click();
  });
  setInterval(tick, 1000);

  var t;
  new MutationObserver(function (rs) {
    for (var i = 0; i < rs.length; i++) {
      var n = rs[i].target;
      if (n.nodeType !== 1) n = n.parentElement;
      if (!n || !n.closest || !n.closest(".jzo")) { clearTimeout(t); t = setTimeout(refresh, 150); return; }
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  window.addEventListener("resize", function () { paintHead(); place(); });
  window.addEventListener("load", function () { refresh(); place(); });
  window.dispatchEvent(new Event("resize"));
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
})();
