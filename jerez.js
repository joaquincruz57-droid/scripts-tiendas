/* JEREZ INDUMENTARIA · código único para Tienda Nube (v2)
   Inicio · redes · clientes verificados · FAQ · tarjetas · producto · guía de talles · carrito · burbuja · newsletter/footer.
   Los datos editables están en el bloque C. */
(function () {
if (window.__jerez) return; window.__jerez = 1;

/* ================= DATOS EDITABLES ================= */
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
  transferencia: 20,      // % OFF por transferencia (el mismo que en Tienda Nube)
  cuotas: 3,
  envioGratis: 0,         // monto mínimo de envío gratis. 0 = no hay
  carritoMin: 15,         // minutos del contador del carrito
  logo: "",               // URL del logo de Jerez (vacío = lo toma del encabezado)
  logoBlancoArriba: false,

  /* RESEÑAS: ["Nombre", "Comentario", "Ciudad", "Producto", estrellas 1-5, "URL de foto (opcional)"]
     Si está vacío, las secciones de reseñas no se muestran. */
  resenas: [
    ["Micaela R.", "La tela es muy buena y el talle me quedó perfecto.", "Salta", "Remera oversize", 5, R2 + "Estilo%20urbano%20en%20tienda%20de%20moda.png"],
    ["Lucas G.", "Me asesoraron por WhatsApp para elegir el talle. Súper recomendable.", "Palpalá", "Jean baggy", 5, R2 + "Boutique%20urbana%20con%20estilo%20moderno.png"],
    ["Camila F.", "Llegó rápido y es igual a la foto. Muy cómodo.", "Tucumán", "Buzo oversize", 5, R2 + "Estilo%20urbano%20en%20tienda%20de%20moda.png"],
    ["Agustín P.", "Pagué por transferencia y ahorré un montón.", "Jujuy", "Bermuda", 5],
    ["Florencia S.", "Me probé todo en el local y me asesoraron genial.", "San Salvador de Jujuy", "Campera", 5],
    ["Mateo L.", "Pedí por la web y me llegó en pocos días. Buena calidad.", "Orán", "Remera", 5],
    ["Sofía M.", "El buzo es hermoso y abrigado. Ya les recomendé a mis amigas.", "Salta", "Buzo oversize", 5],
    ["Joaquín C.", "Excelente atención por WhatsApp, me ayudaron con el talle.", "Palpalá", "Pantalón cargo", 5],
    ["Valentina A.", "Las prendas son iguales a las fotos. Volvería a comprar.", "Tucumán", "Jean baggy", 5],
    ["Nicolás B.", "Buen precio y la transferencia con descuento suma un montón.", "San Pedro de Jujuy", "Bermuda", 4]
  ],
  puntaje: "",            // ej "4,9" (solo si es real)
  totalResenas: "",       // ej "120"
  /* MEDIDAS reales por talle: ["M", ancho cm, largo cm] */
  talles: [],
  /* Para "¿Qué talle soy?": [talle, altura máx cm, peso máx kg]. Ej: [["S",170,65],["M",178,78],["L",185,90]] */
  guiaTalle: [],
  /* VENTAS REALES para la burbuja: {nombre,ciudad,producto,precio}. Se muestra siempre el logo, sin foto del producto. */
  compras: [
    { nombre: "Jorge", ciudad: "Salta", producto: "Sastrero Baggy", precio: 49800 },
    { nombre: "Marcos", ciudad: "Palpalá", producto: "Remera Oversize", precio: 58900 },
    { nombre: "Matías", ciudad: "Tucumán", producto: "Remera Estampada", precio: 69000 },
    { nombre: "Joaquín", ciudad: "Jujuy", producto: "Sastrero Baggy", precio: 98900 },
    { nombre: "Sofía", ciudad: "Santa Fe", producto: "Pantalón Baggy", precio: 128900 },
    { nombre: "Rocío", ciudad: "Córdoba", producto: "Remera Oversize", precio: 23900 },
    { nombre: "Juan", ciudad: "Mendoza", producto: "Campera Over", precio: 89900 },
    { nombre: "Fabricio", ciudad: "Jujuy", producto: "Buzo Rústico", precio: 89500 },
    { nombre: "Nicolás", ciudad: "Santa Cruz", producto: "Remera Oversize", precio: 99500 }
  ]
};

var WA = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent("Hola Jerez! Quiero hacer una consulta");
var HOME = /^(\/[a-z]{2}(-[a-z]{2})?)?$/i.test(location.pathname.replace(/\/+$/, ""));
var $ = function (s, p) { return (p || document).querySelector(s); };
var $$ = function (s, p) { return [].slice.call((p || document).querySelectorAll(s)); };
var money = function (n) { return "$" + Math.round(n).toLocaleString("es-AR"); };
function el(h) { var d = document.createElement("div"); d.innerHTML = h.trim(); return d.firstChild; }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function parseNum(s) {
  s = String(s || "").replace(/[^\d.,]/g, "");
  if (!s) return 0;
  if (s.indexOf(",") > -1) s = s.replace(/\./g, "").replace(",", ".");
  else if (/\.\d{3}$/.test(s)) s = s.replace(/\./g, "");
  return parseFloat(s) || 0;
}
function own(e) { var s = "", n = e.childNodes, i; for (i = 0; i < n.length; i++) if (n[i].nodeType === 3) s += n[i].nodeValue; return s.replace(/\s+/g, " ").trim(); }
function waMsg(m) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(m); }

var ICO = {
  truck: '<path d="M1.5 6h12v10h-12z"/><path d="M13.5 9.5h4l3 3V16h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
  tag: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
  chat: '<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.4A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  back: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  ruler: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
  doc: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h2"/>',
  bank: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 10v4M18 10v4"/>'
};
function ic(n) { return '<svg class="si" viewBox="0 0 24 24" aria-hidden="true">' + ICO[n] + "</svg>"; }
var PAYB = "https://d26lpennugtm8s.cloudfront.net/assets/common/img/logos/payment/new_logos_payment/";
function logosHTML(list) {
  return (list || ["visa", "mastercard", "amex", "ar/tarjeta-naranja", "nativa", "ar/cabal", "mercadopago", "maestro"]).map(function (n) {
    return '<img src="' + PAYB + n + '@2x.png" alt="" loading="lazy" onerror="this.remove()">';
  }).join("");
}
function headLogo() {
  if (C.logo) return C.logo;
  var l = $(".logo-img, .js-logo img, header img");
  return l ? (l.currentSrc || l.src) : C.bannerCel;
}

/* ================= ESTILOS ================= */
var CSS = `
:root{--jz:#027B7D;--jzd:#015f61;--jzx:#013f40;--jzl:#4fc3c5;--jzp:#eaf6f6;--ink:#101a1a;--line:#dcebeb;--fd:'Anton','Bebas Neue',Impact,sans-serif;--fb:'Poppins',-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif}
.si{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.js-adbar{display:none!important}
@keyframes jzrun{to{transform:translateX(-50%)}}
@keyframes jzin{from{opacity:0;transform:translateY(60%) rotate(8deg)}to{opacity:1;transform:none}}
@keyframes jzpulse{0%{box-shadow:0 0 0 0 rgba(2,123,125,.55)}70%,100%{box-shadow:0 0 0 14px rgba(2,123,125,0)}}
@keyframes jzfl{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-14px) rotate(4deg)}}
@keyframes jzshine{60%,100%{transform:translateX(100%)}}

/* barra superior y encabezado */
.jz-bar{width:100%;height:30px;overflow:hidden;background:var(--jz);white-space:nowrap;position:relative;z-index:2}
.jz-run{display:inline-flex;animation:jzrun 30s linear infinite}
.jz-bar span{display:inline-block;padding:0 26px;font:600 11px/30px var(--fb);letter-spacing:1.5px;text-transform:uppercase;color:#fff!important}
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

/* base inicio */
.jz,.jz *{box-sizing:border-box}
.jz{font-family:var(--fb);color:var(--ink)}
.jz p{margin:0}
.jz h2,.jz h3{margin:0;font-family:var(--fd);font-weight:400;line-height:1;text-transform:uppercase;letter-spacing:.01em;color:inherit!important}
.jz h2{font-size:clamp(40px,5.4vw,70px)}
.jz a{text-decoration:none}
.jz-w{max-width:1200px;margin:0 auto;padding:0 15px}
.jz-s{padding:72px 0;background:#fff}
.jz-btn{display:inline-flex;justify-content:center;align-items:center;min-height:52px;padding:0 34px;border-radius:40px;border:2px solid var(--jz);background:var(--jz);color:#fff!important;font:700 13px var(--fb);letter-spacing:2px;text-transform:uppercase;cursor:pointer;position:relative;overflow:hidden;transition:translate .25s,background .25s}
.jz-btn:hover{background:var(--jzd);translate:0 -3px}
.jz-btn.alt{background:#fff;color:var(--jz)!important}
.jz-rv{opacity:0;transform:translateY(24px);transition:opacity .7s,transform .7s}.jz-rv.in{opacity:1;transform:none}
.jz-hd{text-align:center;margin-bottom:36px}
.jz-tag{display:inline-flex;align-items:center;gap:.8rem;font-size:.68rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#6f8585;margin-bottom:.8rem}
.jz-tag i{display:inline-block;width:2.2rem;height:2px;background:var(--jzl)}
.jz-tt{position:relative;display:inline-block;padding-bottom:16px}
.jz-tt em{font-style:normal;color:var(--jz)}
.jz-tt:after{content:"";position:absolute;left:50%;bottom:0;width:0;height:4px;border-radius:4px;background:var(--jz);transform:translateX(-50%);transition:width .9s cubic-bezier(.2,.9,.2,1) .4s}
.jz-rv.in .jz-tt:after{width:64px}
.jz-sub{margin-top:12px;font-size:.98rem;line-height:1.55;color:#5d7070}

/* hero */
.jz-hero{position:relative;height:calc(100svh - 30px);min-height:560px;max-height:1100px;overflow:hidden;background:var(--ink);color:#fff}
.jz-hero picture img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:jzzoom 16s ease-in-out infinite alternate}
@keyframes jzzoom{to{transform:scale(1.12)}}
.jz-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,25,26,.72),rgba(0,25,26,.2) 70%),linear-gradient(0deg,rgba(0,25,26,.6),transparent 45%,rgba(0,0,0,.45))}
.jz-txt{position:absolute;z-index:2;left:4%;right:4%;bottom:150px}
.jz-txt small{display:block;font-size:13px;font-weight:700;letter-spacing:3px;text-transform:uppercase}
.jz-txt h1{margin:14px 0 20px;font:italic 400 clamp(54px,9vw,150px)/.92 var(--fd);text-transform:uppercase;color:#fff;letter-spacing:.01em}
.jz-txt p{max-width:520px;font-size:17px;line-height:1.55}
.jz-cta{position:absolute;z-index:2;left:0;right:0;bottom:40px;display:flex;justify-content:center;gap:14px;padding:0 15px}
.jz-cta .jz-btn{background:#fff;border-color:#fff;color:var(--jz)!important}
.jz-cta .jz-btn.alt{background:transparent;color:#fff!important}
.jz-w1{display:inline-block;white-space:nowrap}
@media(min-width:701px){.jz-txt{bottom:118px}.jz-txt h1{font-size:clamp(44px,min(8.6vw,calc((100svh - var(--jzhh,175px) - 285px) / 2.8)),150px)}}
.jz-l{display:inline-block;padding:.08em .16em;margin:-.08em -.16em;opacity:0;animation:jzin .7s cubic-bezier(.2,.9,.2,1) forwards,jzwave 5s ease-in-out infinite}
@keyframes jzwave{0%,12%,100%{translate:0 0}6%{translate:0 -.09em}}
.jz-txt small,.jz-txt p,.jz-cta{animation:jzin .9s .5s both}.jz-txt p{animation-delay:1.3s}.jz-cta{animation-delay:1.6s}
.jz-btn:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(2,123,125,.3) 50%,transparent 65%);transform:translateX(-100%);animation:jzshine 3.5s infinite}

/* beneficios en carrusel infinito */
.jz-bn{background:#fff;border-bottom:1px solid var(--line);overflow:hidden}
.jz-bv{overflow:hidden;padding:26px 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.jz-bt{display:flex;width:max-content;animation:jzrun 50s linear infinite}
.jz-bt:hover{animation-play-state:paused}
.jz-bi{display:flex;align-items:center;gap:16px;flex:none;padding:6px 44px;border-right:1px solid var(--line)}
.jz-bi .ic{flex:none;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line);color:var(--ink);transition:.3s}
.jz-bi .ic svg{width:26px;height:26px}
.jz-bi:hover .ic{background:var(--jz);border-color:var(--jz);color:#fff;transform:scale(1.06)}
.jz-bi.hot .ic{color:var(--jz);border-color:var(--jzl)}
.jz-bi b{display:block;font:400 25px/1.05 var(--fd);text-transform:uppercase;letter-spacing:.012em;white-space:nowrap}
.jz-bi b:after{content:"";display:block;width:28px;height:3px;margin:8px 0 9px;background:var(--jz);border-radius:2px;transition:width .35s}
.jz-bi:hover b:after{width:56px}
.jz-bi small{display:block;font-size:14px;color:#6b7c7c;white-space:nowrap}

.jz-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.jz-grid a{text-align:center;color:var(--ink);font:32px var(--fd);text-transform:uppercase;letter-spacing:.02em}
.jz-grid video{display:block;width:100%;aspect-ratio:1;object-fit:contain;margin-bottom:14px;transition:scale .5s}.jz-grid a:hover video{scale:1.07}
.jz-card{background:var(--jz);color:#fff;border-radius:24px;padding:44px 20px;text-align:center}
.jz-nums{display:grid;grid-template-columns:repeat(3,1fr);margin-top:28px}
.jz-nums b{display:block;font:400 clamp(48px,6vw,76px)/1 var(--fd)}
.jz-nums span{font-size:11px;letter-spacing:2px;text-transform:uppercase}

/* redes */
.jz-sc{position:relative;overflow:hidden;isolation:isolate;padding:70px 0 0;background:linear-gradient(160deg,#0b6264 0%,#064a4c 45%,#032f30 100%);color:#fff}
.jz-sc:before,.jz-sc:after{content:"";position:absolute;z-index:-1;border-radius:50%;pointer-events:none}
.jz-sc:before{width:460px;height:460px;left:-150px;top:-120px;background:radial-gradient(circle,rgba(79,195,197,.35),transparent 70%)}
.jz-sc:after{width:560px;height:560px;right:-190px;bottom:-190px;background:radial-gradient(circle,rgba(2,123,125,.55),transparent 70%)}
.jz-sc .jz-w{padding-bottom:60px}
.jz-sc .jz-tag{color:var(--jzl)}.jz-sc .jz-tt em{color:var(--jzl)}.jz-sc .jz-tt:after{background:linear-gradient(90deg,var(--jzl),#fff)}.jz-sc .jz-sub{color:rgba(255,255,255,.75)}
.jz-sg{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.jz-sb{position:relative;display:flex;flex-direction:column;gap:14px;overflow:hidden;isolation:isolate;border-radius:26px;padding:34px;min-height:390px;transition:transform .4s cubic-bezier(.2,.9,.2,1),box-shadow .4s}
.jz-sb:hover{transform:translateY(-7px)}
.jz-sb.ig{background:linear-gradient(145deg,#e9fbfb,#9fdcdc);color:var(--ink)!important;box-shadow:0 20px 44px rgba(0,25,26,.4)}
.jz-sb.tt{background:linear-gradient(150deg,#16282a,#0a1415);color:#fff!important;border:1px solid rgba(79,195,197,.25);box-shadow:0 20px 44px rgba(0,25,26,.5)}
.jz-sb .gh{position:absolute;z-index:-1;right:-26px;bottom:-26px;width:190px;height:190px;animation:jzfl 7s ease-in-out infinite}
.jz-sb.ig .gh{color:#fff;opacity:.5}.jz-sb.tt .gh{color:var(--jzl);opacity:.12}
.jz-sb .gh svg{width:100%;height:100%;stroke-width:1.4}
.jz-sb .top{display:flex;align-items:center;gap:14px}
.jz-sb .ic{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center}
.jz-sb .ic svg{width:26px;height:26px}
.jz-sb.ig .ic{background:var(--ink);color:#fff}.jz-sb.tt .ic{background:var(--jzl);color:var(--ink)}
.jz-sb .who{min-width:0}.jz-sb .who strong{display:block;font-size:1rem;font-weight:700;word-break:break-all}
.jz-sb .who em{font-style:normal;font-size:.72rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;opacity:.65}
.jz-sb .num{margin-top:10px;font:400 clamp(3.8rem,7vw,6.2rem)/.95 var(--fd);font-variant-numeric:tabular-nums}
.jz-sb.tt .num{color:var(--jzl)}
.jz-sb .lab{font-size:.78rem;font-weight:700;letter-spacing:.24em;text-transform:uppercase}
.jz-sb .bw{height:6px;max-width:25rem;border-radius:6px;overflow:hidden;background:rgba(1,60,62,.18)}
.jz-sb.tt .bw{background:rgba(255,255,255,.12)}
.jz-sb .bw i{display:block;height:100%;width:0;border-radius:6px;background:linear-gradient(90deg,var(--jzl),var(--jz))}
.jz-sb p{max-width:25rem;font-size:.95rem;line-height:1.55;opacity:.85}
.jz-sb .go{align-self:flex-start;margin-top:auto;display:inline-flex;align-items:center;gap:12px;padding:11px 11px 11px 24px;border-radius:999px;font-size:.72rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;line-height:1;transition:gap .25s}
.jz-sb:hover .go{gap:16px}
.jz-sb.ig .go{background:var(--ink);color:#fff}.jz-sb.tt .go{background:var(--jzl);color:var(--ink)}
.jz-sb .go svg{width:28px;height:28px;padding:7px;border-radius:50%;stroke-width:2.2}
.jz-sb.ig .go svg{background:var(--jzl);color:var(--ink)}.jz-sb.tt .go svg{background:var(--ink);color:#fff}
.jz-mq{overflow:hidden;white-space:nowrap;padding:15px 0;background:var(--jzl);color:var(--ink)}
.jz-mq div{display:inline-flex;align-items:center;gap:26px;animation:jzrun 40s linear infinite}
.jz-mq span{font-weight:700;font-size:1.05rem;letter-spacing:.14em;text-transform:uppercase}
.jz-mq i{font-style:normal;color:var(--jzd)}

/* reseñas (estilo foto) */
.jz-rvs{background:#f1f5f5;overflow:hidden}
.jz-sum{display:flex;justify-content:center;margin:-6px 0 34px}
.jz-score{display:inline-flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:14px;padding:12px 26px;background:#fff;border:1px solid var(--line);border-radius:999px;box-shadow:0 10px 24px rgba(1,60,62,.1)}
.jz-score b{font-size:1.7rem;line-height:1;letter-spacing:-.02em}
.jz-score i{font-style:normal;color:#f5b301;letter-spacing:3px}
.jz-score span{font-size:.68rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#6b7c7c}
.jz-rows{display:flex;flex-direction:column;gap:6px}
.jz-rev{overflow:hidden;width:0;min-width:100%;contain:inline-size;padding:6px 0 14px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.jz-rev>div{display:flex;width:max-content;animation:jzrun 80s linear infinite}
.jz-rev.rv>div{animation-direction:reverse}
.jz-rows:hover .jz-rev>div,.jz-rev:hover>div{animation-play-state:paused}
.jz-rc{flex:none;width:340px;margin-right:16px;padding:20px;border:1px solid var(--line);border-radius:24px;background:#fff;text-align:left;white-space:normal;display:flex;flex-direction:column;gap:10px;box-shadow:0 8px 22px rgba(1,60,62,.07)}
.jz-rc header{display:flex;align-items:center;gap:12px}
.jz-av{flex:none;width:44px;height:44px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font-weight:700;font-size:1.05rem}
.jz-rc header b{display:block;font-size:1rem;line-height:1.2}
.jz-rc header em{display:block;font-style:normal;font-size:.85rem;color:#8a9a9a;line-height:1.3}
.jz-rc u{text-decoration:none;color:#f5b301;letter-spacing:3px;font-size:1.05rem}
.jz-rc p{font-size:.95rem;line-height:1.55;color:#34454a;flex:1}
.jz-rp{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px;background:var(--jzp)}
.jz-rc footer{display:flex;align-items:center;gap:6px;margin:0!important;padding:10px 0 0!important;background:transparent!important;border-top:1px solid var(--line);font-size:.62rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--jz)}
.jz-ck{display:inline-block;flex:none;width:16px;height:16px;border-radius:50%;background:var(--jz);color:#fff;font:700 10px/16px sans-serif;text-align:center;font-style:normal}
.jz-ck:before{content:"✓"}

/* mapa */
.jz-two{display:grid;grid-template-columns:1fr 1.3fr;gap:50px;align-items:center}
.jz-box{border:1px solid var(--line);border-radius:18px;overflow:hidden}
.jz-box iframe{display:block;width:100%;height:420px;border:0}
.jz-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}

/* preguntas frecuentes */
.jz-faq{background:#f4fafa}
.jz-fl{max-width:820px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
.jz-fl details{border:1px solid var(--line);border-radius:22px;background:#fff;box-shadow:0 6px 16px rgba(1,60,62,.05);transition:border-color .3s,box-shadow .3s,opacity .7s,transform .7s}
.jz-fl details[open]{border-color:var(--jzl);box-shadow:0 14px 30px rgba(1,60,62,.12)}
.jz-fl summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 26px;font:500 14px/1.4 var(--fb);letter-spacing:.1em;text-transform:uppercase;color:var(--ink)}
.jz-fl summary::-webkit-details-marker{display:none}
.jz-fl .pl{flex:none;position:relative;width:34px;height:34px;border:1.5px solid #c9dede;border-radius:50%;transition:.3s}
.jz-fl .pl:before,.jz-fl .pl:after{content:"";position:absolute;top:50%;left:50%;width:12px;height:2px;background:var(--ink);transform:translate(-50%,-50%);transition:transform .3s,background .3s}
.jz-fl .pl:after{transform:translate(-50%,-50%) rotate(90deg)}
.jz-fl details[open] .pl{background:var(--jz);border-color:var(--jz)}
.jz-fl details[open] .pl:before{background:#fff;transform:translate(-50%,-50%) rotate(45deg)}
.jz-fl details[open] .pl:after{background:#fff;transform:translate(-50%,-50%) rotate(-45deg)}
.jz-fl .a{padding:0 26px 24px;font-size:15px;line-height:1.7;color:#566}
.jz-more{margin-top:34px;text-align:center}.jz-more p{margin-bottom:16px;color:#5d7070}

/* tarjetas de producto */
.js-item-product .js-item-image-padding{padding-bottom:100%!important;position:relative;overflow:hidden;display:block}
.js-item-product .js-item-image-padding :is(img,.img-absolute){position:absolute!important;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover!important;transform:none!important}
.js-item-product .js-item-image-padding img{transition:scale .6s}.js-item-product:hover .js-item-image-padding img{scale:1.06}
.jc-card,.jc-card *{font-family:var(--fb)}
.jc-card{background:#fff!important;border:1px solid var(--line)!important;border-radius:1.1rem!important;padding:.6rem .6rem .8rem!important;box-shadow:0 .4rem 1.2rem rgba(1,60,62,.08);overflow:hidden;transition:transform .3s,box-shadow .3s,border-color .3s}
.jc-card:hover{transform:translateY(-3px);box-shadow:0 .9rem 1.8rem rgba(1,60,62,.18);border-color:var(--jzl)!important}
.jc-card img{border-radius:.8rem}
.jc-card .item-name,.jc-card .item-name a{font-weight:600!important;font-size:.9rem!important;line-height:1.25!important;color:var(--ink)!important;text-transform:uppercase;letter-spacing:.03em}
.jc-card .item-name{margin:.75rem .25rem .55rem!important}
.jc-card .item-price-container>:not(.jc),.jc-card .item-actions,.jc-card .js-item-submit-container,.jc-card .js-addtocart{display:none!important}
.jc-card .item-price-container{margin:0!important;padding:0!important}
.jc{display:flex;flex-direction:column;gap:.45rem;padding:0 .1rem}
.jc *{box-sizing:border-box}
.jc-b{display:flex;flex-direction:column;gap:.35rem;padding:.55rem .75rem;border-radius:.75rem;border:1.5px solid}
.jc-f{display:flex;align-items:center;gap:.65rem}
.jc-i{flex:none;width:1.35rem;height:1.35rem}.jc-i svg{width:100%;height:100%}
.jc-tx{display:flex;flex-direction:column;min-width:0}
.jc-et{font-size:.62rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;line-height:1.2}
.jc-tx strong,.jc-pr{font-size:1.1rem;font-weight:700;line-height:1.15;letter-spacing:-.01em}
.jc-pr s{margin-left:.4rem;font-size:.72rem;font-weight:500;color:#9aa8a8}
.jc-l{background:#f6fafa;border-color:var(--line);color:#5d7070}.jc-l .jc-pr{color:var(--ink)}
.jc-t{background:var(--jzp);border-color:var(--jzl);color:var(--jz)}.jc-t strong{color:var(--jz)}
.jc-q{background:#fff;border-color:var(--ink);color:var(--ink)}
.jc-tj{display:flex;flex-wrap:wrap;align-items:center;gap:.3rem;padding-top:.4rem;border-top:1px solid var(--line)}
.jc-tj img{height:1.1rem;width:auto;max-width:2.2rem;object-fit:contain}
.jc-v{align-self:flex-end;display:inline-flex;align-items:center;justify-content:center;margin-top:.2rem;padding:.7rem 1.2rem;border-radius:999px;background:var(--ink);color:#fff!important;font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important;line-height:1;transition:background .25s,transform .25s}
.jc-v:hover{background:var(--jz);transform:translateY(-1px)}

/* ===== producto ===== */
.jp,.jp *{box-sizing:border-box}
.jp{font-family:var(--fb)}
.jp-title{font-family:var(--fd)!important;font-weight:400!important;text-transform:uppercase;letter-spacing:.01em!important;line-height:1.05!important;color:var(--ink)}
.jp-lbl{display:block;width:100%;margin:16px 0 2px;font:600 12px var(--fb);letter-spacing:3px;text-transform:uppercase;color:#7b8c8c}
.jp-price{font-family:var(--fb)!important;font-weight:800!important;letter-spacing:-.02em;font-size:clamp(2.3rem,5vw,3.3rem)!important;line-height:1.05!important;color:var(--ink)}
.jp-pay{margin:20px 0 22px;display:grid;gap:12px;min-width:0;max-width:100%}
.jp-best{display:grid;grid-template-columns:auto 1fr auto;grid-template-areas:"ic lb pr" "ic sb pr";column-gap:16px;align-items:center;padding:18px 22px;border-radius:22px;background:linear-gradient(135deg,#0b8e90 0%,var(--jz) 50%,var(--jzx) 100%);color:#fff;box-shadow:0 12px 28px rgba(1,95,97,.32)}
.jp-bic{grid-area:ic;width:50px;height:50px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.4);color:#c4f2f2}
.jp-bic svg{width:24px;height:24px}
.jp-blb{grid-area:lb;font-size:12px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,.7)}
.jp-bsb{grid-area:sb;font-size:15px;line-height:1.35;color:rgba(255,255,255,.94)}
.jp-bpr{grid-area:pr;font-size:clamp(1.9rem,3vw,2.4rem);font-weight:800;letter-spacing:-.02em;line-height:1;color:#fff}
.jp-cuo{display:flex;align-items:center;gap:12px;padding:14px 22px;border:1px solid var(--line);border-radius:999px;background:#fff;font-size:14px;color:#3b4a4a}
.jp-cuo svg{width:22px;height:22px;color:#7b8c8c;flex:none}
.jp-cuo span{flex:1;text-align:center;letter-spacing:.5px;text-transform:uppercase}
.jp-cuo strong{font-size:1.4rem;font-weight:800;color:var(--ink);letter-spacing:-.01em}
.js-product-variants .btn-variant,.js-product-variants-group .btn-variant,.js-product-variants .js-insta-variant{min-width:58px!important;height:52px!important;padding:0 16px!important;margin:0 10px 10px 0!important;display:inline-flex!important;align-items:center;justify-content:center;border:1.5px solid var(--line)!important;border-radius:14px!important;background:#fff!important;font:600 16px/1 var(--fb)!important;color:var(--ink)!important;text-decoration:none!important;cursor:pointer;transition:background .2s,border-color .2s,color .2s,transform .2s,box-shadow .2s}
.js-product-variants .btn-variant:hover{border-color:var(--jz)!important;transform:translateY(-2px);box-shadow:0 8px 16px rgba(1,95,97,.16)}
.js-product-variants .btn-variant.selected,.js-product-variants .btn-variant.active,.js-product-variants .js-insta-variant.selected{background:var(--jz)!important;border-color:var(--jz)!important;color:#fff!important;box-shadow:0 8px 18px rgba(2,123,125,.3)}
.js-product-variants .btn-variant .btn-variant-content{color:inherit!important;font:inherit!important;line-height:1!important;display:block}
.js-product-variants .btn-variant.disabled,.js-product-variants .btn-variant.out-of-stock{opacity:.45;color:#8a9a9a!important;background:linear-gradient(to top right,transparent calc(50% - 1px),#b6c8c8 50%,transparent calc(50% + 1px)),#f5fafa!important;box-shadow:none;transform:none}
.jp-sz{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0 16px}
.jp-sz button{display:flex;align-items:center;justify-content:center;gap:10px;height:56px;border-radius:999px;font:700 13px var(--fb);letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:translate .2s,background .2s}
.jp-sz button:hover{translate:0 -2px}
.jp-sz svg{width:20px;height:20px}
.jp-b1{border:2px solid var(--ink);background:#fff;color:var(--ink)}
.jp-b2{border:2px solid var(--ink);background:var(--ink);color:#fff}
.js-prod-submit-form{border:0!important;border-radius:999px!important;background:linear-gradient(135deg,#0b8e90,var(--jz) 55%,var(--jzx))!important;color:#fff!important;min-height:58px;height:58px;font:800 15px var(--fb)!important;letter-spacing:3px!important;text-transform:uppercase;animation:jzpulse 2.2s infinite;transition:transform .2s,filter .2s}
.js-prod-submit-form:hover{transform:translateY(-2px);filter:brightness(1.08)}
:is(.js-product-form,#product_form,[data-store^='product-form']) .form-row:has(.form-quantity){display:flex!important;flex-wrap:nowrap!important;align-items:center;gap:12px;margin:0!important}
:is(.js-product-form,#product_form,[data-store^='product-form']) .form-row:has(.form-quantity)>[class*=col]{padding:0!important;margin:0!important;max-width:none!important;width:auto!important}
:is(.js-product-form,#product_form,[data-store^='product-form']) .form-row:has(.form-quantity)>[class*=col]:has(.form-quantity){flex:0 0 150px!important}
:is(.js-product-form,#product_form,[data-store^='product-form']) .form-row:has(.form-quantity)>[class*=col]:not(:has(.form-quantity)){flex:1 1 auto!important;min-width:0}
:is(.js-product-form,#product_form,[data-store^='product-form']) .form-quantity{display:flex!important;align-items:center;justify-content:space-between;width:100%;height:58px!important;min-height:58px;margin:0!important;padding:0 6px!important;border:2px solid var(--jz)!important;border-radius:999px!important;background:#fff!important;box-shadow:none!important;overflow:hidden}
:is(.js-product-form,#product_form,[data-store^='product-form']) .form-quantity :is(.form-quantity-icon,.js-quantity-down,.js-quantity-up){display:grid!important;place-items:center;flex:none;width:40px;height:40px;margin:0!important;padding:0!important;border:0!important;border-radius:50%!important;background:transparent!important;color:var(--jz)!important;cursor:pointer;transition:background .2s}
:is(.js-product-form,#product_form,[data-store^='product-form']) .form-quantity :is(.form-quantity-icon,.js-quantity-down,.js-quantity-up):hover{background:var(--jzp)!important}
:is(.js-product-form,#product_form,[data-store^='product-form']) .form-quantity :is(.form-quantity-icon,.js-quantity-down,.js-quantity-up) :is(svg,i){color:var(--jz)!important}
:is(.js-product-form,#product_form,[data-store^='product-form']) .form-quantity input{flex:1 1 auto;width:100%;min-width:0;height:100%!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important;text-align:center;font:800 17px var(--fb)!important;color:var(--ink)!important}
:is(.js-cart-item,.js-ajax-cart-list,[class*=cart-item],#modal-cart,.js-modal-cart,#cart-modal,.js-cart-modal) .form-quantity{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center;justify-content:space-between;position:relative;width:128px!important;max-width:100%;height:44px!important;min-height:0!important;margin:8px 0 0!important;padding:0 4px!important;border:2px solid var(--jz)!important;border-radius:999px!important;background:#fff!important;box-shadow:none!important;overflow:hidden}
:is(.js-cart-item,.js-ajax-cart-list,[class*=cart-item],#modal-cart,.js-modal-cart,#cart-modal,.js-cart-modal) .form-quantity>:not(input){position:static!important;inset:auto!important;flex:none;display:grid!important;place-items:center;width:32px!important;height:32px!important;margin:0!important;padding:0!important;border:0!important;border-radius:50%!important;background:transparent!important;color:var(--jz)!important;cursor:pointer;transition:background .2s}
:is(.js-cart-item,.js-ajax-cart-list,[class*=cart-item],#modal-cart,.js-modal-cart,#cart-modal,.js-cart-modal) .form-quantity>:not(input):hover{background:var(--jzp)!important}
:is(.js-cart-item,.js-ajax-cart-list,[class*=cart-item],#modal-cart,.js-modal-cart,#cart-modal,.js-cart-modal) .form-quantity :is(svg,i){color:var(--jz)!important}
:is(.js-cart-item,.js-ajax-cart-list,[class*=cart-item],#modal-cart,.js-modal-cart,#cart-modal,.js-cart-modal) .form-quantity input{position:static!important;flex:1 1 0;width:auto!important;min-width:0;height:100%!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important;text-align:center;font:800 15px var(--fb)!important;color:var(--ink)!important}
.js-payment-discount-price-product-container,.js-payment-discount-price-cart-container,.cart-secondary-total-container{display:none!important}
.jp-after{margin-top:22px;min-width:0;max-width:100%;display:grid;gap:14px}
.jp-note{display:flex;align-items:center;gap:14px;padding:14px 18px;border:1px solid #f2d48a;border-left:5px solid #e8a317;border-radius:14px;background:#fff8e6;color:#5c4308;font-size:15px;line-height:1.4}
.jp-note>span{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#e8a317;color:#fff}
.jp-note svg{width:18px;height:18px}
.jp-note>span+span{flex:1 1 0%;min-width:0;white-space:normal;overflow-wrap:break-word}
.jp-lk{border:0;background:none;padding:0;font:inherit;font-weight:700;color:var(--jz);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.jp-ship{display:flex;align-items:center;gap:14px;padding:14px 18px;border-radius:14px;background:var(--jzp);border:1px solid var(--jzl);color:var(--jzx);font-size:16px}
.jp-ship>span{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--jz);color:#fff}
.jp-ship svg{width:17px;height:17px}
.jp-rate{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;font-size:15px;color:#566}
.jp-rate i{font-style:normal;color:#f5b301;letter-spacing:2px;font-size:17px}.jp-rate b{color:var(--ink);font-weight:800}
.jp-after .jz-rc{width:250px;padding:14px 16px;gap:8px}
.jp-after .jz-rc .jz-rp{display:none}
.jp-after .jz-rev{margin:0}
.jp-pays{display:flex;flex-wrap:wrap;gap:8px}
.jp-pays img{height:30px;padding:4px 7px;border:1px solid var(--line);border-radius:8px;background:#fff;object-fit:contain}
.jp-trust{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.jp-tc{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:16px 10px;border:1px solid var(--line);border-radius:16px;background:#fff}
.jp-tc svg{width:22px;height:22px;color:var(--jz)}.jp-tc strong{font-size:15px;font-weight:700;line-height:1.2}.jp-tc span{font-size:12.5px;line-height:1.35;color:#6b7c7c}
.jp-help{text-align:center;font-size:15px;color:#3b4a4a}
.jp-faq details{margin-bottom:8px;border:1px solid var(--line);border-radius:14px;background:#f6fafa;overflow:hidden}
.jp-faq summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;padding:16px;font:700 13px/1.35 var(--fb);letter-spacing:1.2px;text-transform:uppercase;color:var(--ink)}
.jp-faq summary::-webkit-details-marker{display:none}
.jp-faq summary svg{flex:none;width:20px;height:20px;color:var(--jz)}
.jp-faq summary span{flex:1}
.jp-faq summary:after{content:"+";font-size:22px;line-height:1;font-weight:400}
.jp-faq details[open] summary:after{content:"–"}
.jp-faq details p{padding:0 18px 18px 48px;font-size:14.5px;line-height:1.6;color:#5d7070}
.jp-bar{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:95;display:none;align-items:center;gap:10px;padding:10px 12px;background:#fff;border:1px solid var(--line);border-radius:22px;box-shadow:0 10px 36px rgba(1,60,62,.3);transform:translateY(150%);transition:transform .35s}
.jp-bar.on{transform:none}
.jp-bar img{flex:none;width:52px;height:52px;object-fit:cover;border-radius:12px;background:var(--jzp)}
.jp-bi{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.25}
.jp-bi strong{font-size:13px;font-weight:700;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.jp-bi span{font-size:16px;font-weight:800}.jp-bi em{font-style:normal;font-size:13px;font-weight:700;color:var(--jz)}
.jp-bs{flex:none;max-width:84px;height:46px;padding:0 8px;border:1px solid #cfe0e0;border-radius:999px;background:#fff;font:inherit;font-size:14px;color:var(--ink)}
.jp-bb{flex:none;height:46px;padding:0 22px;border:0;border-radius:999px;background:linear-gradient(135deg,#0b8e90,var(--jz) 55%,var(--jzx));color:#fff;font:800 13px var(--fb);letter-spacing:2px;text-transform:uppercase;cursor:pointer;animation:jzpulse 2.2s infinite}

/* ===== modal guía de talles ===== */
.jm{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(0,20,20,.64);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}
.jm *{margin:0;padding:0}
.jm.on{opacity:1;visibility:visible}
.jm-sc{width:100%;max-width:760px;max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);overflow-y:auto;overscroll-behavior:contain;background:#fff;border-radius:28px;padding:20px;transform:translateY(24px) scale(.97);transition:transform .35s cubic-bezier(.2,.9,.2,1);box-shadow:0 30px 70px rgba(0,0,0,.4);position:relative}
.jm.on .jm-sc{transform:none}
.jm-x{position:sticky;top:0;float:right;z-index:3;width:42px;height:42px;margin:0 0 -42px;border:0;border-radius:50%;background:#fff;color:var(--ink);font-size:24px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.2)}
.jm-hd{padding:26px 64px 26px 28px;border-radius:20px;color:#fff;background:linear-gradient(135deg,#0b8e90 0%,var(--jz) 55%,var(--jzx) 100%)}
.jm-hd small{display:block;font-size:12px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:#c4f2f2}
.jm-hd h3{margin:8px 0;font:400 clamp(1.9rem,4.5vw,2.6rem)/1.05 var(--fd);text-transform:uppercase;color:#fff}
.jm-hd p{font-size:14.5px;line-height:1.5;color:rgba(255,255,255,.88)}
.jm-sec{margin-top:22px}
.jm-main{display:grid;grid-template-columns:200px 1fr;gap:22px;align-items:start}
.jm-img{border-radius:20px;background:var(--jzp);padding:18px 10px;display:grid;place-items:center}
.jm-steps{list-style:none;display:grid;gap:12px;margin-bottom:18px}
.jm-steps li{display:flex;align-items:center;gap:12px;font-size:14.5px;line-height:1.4}
.jm-steps b{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--ink);color:#fff;font-size:13px}
.jm-h{margin-bottom:10px;font-size:15px;font-weight:700}
.jm-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.jm label{display:block;margin-bottom:6px;font-size:13px;font-weight:600}
.jm input{width:100%;height:52px;padding:0 16px;border:1.5px solid var(--line);border-radius:16px;font:600 16px var(--fb);color:var(--ink);outline:none}
.jm input:focus{border-color:var(--jz);box-shadow:0 0 0 4px rgba(2,123,125,.14)}
.jm-res{margin-top:12px;padding:14px 18px;border-radius:14px;background:#f4fafa;font-size:14.5px;line-height:1.45;color:#4a5a5a}
.jm-res.ok{background:var(--ink);color:#fff}
.jm-res strong{font:400 1.9rem/1 var(--fd);color:var(--jzl);margin:0 4px;vertical-align:-2px}
.jm-res.warn{background:#fff8e6;color:#8a5a00}
.jm-pick{margin-left:12px;border:0;border-radius:999px;padding:9px 16px;background:var(--jzl);color:var(--ink);font:700 11px var(--fb);letter-spacing:.12em;text-transform:uppercase;cursor:pointer}
.jm-lg{display:flex;flex-wrap:wrap;gap:6px 18px;margin-bottom:12px;font-size:13px;color:#5a6a6a}
.jm-lg b{font-weight:800;margin-right:4px}.jm-lg .ok{color:#1a9a4a}.jm-lg .no{color:#c0392b}
.jm-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}
.jm-t{position:relative;padding:12px 4px;text-align:center;border:1.5px solid var(--line);border-radius:14px;background:#fff;transition:.25s}
.jm-t b{display:block;font-size:19px;font-weight:800;line-height:1.1}
.jm-t span{display:block;margin-top:3px;font-size:12px;color:#6b7c7c}
.jm-t.ok{cursor:pointer;border-color:#9fd3b0;background:#f3fbf6}
.jm-t.ok:hover{transform:translateY(-2px)}
.jm-t.ok:after{content:"✓";position:absolute;top:5px;right:8px;font-size:12px;font-weight:800;color:#1a9a4a}
.jm-t.no{background:#f5f6f8;color:#a2acb8;border-style:dashed}.jm-t.no b{text-decoration:line-through}
.jm-t.no:after{content:"✕";position:absolute;top:4px;right:8px;font-size:12px;font-weight:800;color:#c0392b}
.jm-t.hit{background:var(--ink);border-color:var(--ink);color:#fff;transform:translateY(-3px)}.jm-t.hit span{color:var(--jzl)}
.jm-note{margin-top:14px;font-size:13.5px;line-height:1.5;color:#6b7c7c}
.jm-wa{display:inline-flex;align-items:center;gap:12px;margin-top:16px;padding:13px 26px 13px 14px;border-radius:999px;background:#25d366;color:#06301a!important;font:700 12.5px var(--fb);letter-spacing:.12em;text-transform:uppercase;line-height:1;text-decoration:none!important}
.jm-wa i{width:34px;height:34px;border-radius:50%;background:#fff;display:grid;place-items:center;color:#25d366}
.jm-wa svg{width:19px;height:19px;fill:currentColor}
.jm-cl{display:block;width:100%;margin-top:14px;padding:14px;border:1.5px solid var(--line);border-radius:999px;background:#fff;color:var(--ink);font:700 12px var(--fb);letter-spacing:.14em;text-transform:uppercase;cursor:pointer}

/* ===== carrito ===== */
.jk,.jk *{box-sizing:border-box}
.jk{font-family:var(--fb);color:var(--ink)}
.jk p{margin:0}
.jk-hide{display:none!important}
.jk-top{display:grid!important;gap:16px;margin:4px 0 18px;width:100%}
.jk-pay{display:block!important;margin:10px 0 18px;width:100%}
.jk-time{display:flex;align-items:center;justify-content:center;gap:10px;padding:13px 16px;border-radius:12px;background:linear-gradient(135deg,#0b8e90 0%,var(--jz) 55%,var(--jzx) 100%);color:#fff;font-size:15px;font-weight:600;line-height:1.1;box-shadow:0 8px 20px rgba(2,123,125,.3)}
.jk-time svg{flex:none;width:20px;height:20px}
.jk-time b{font:400 26px/1 var(--fd);letter-spacing:.04em;font-variant-numeric:tabular-nums}
.jk-time.low{animation:jklow 1s ease-in-out infinite}
@keyframes jklow{50%{filter:brightness(1.2)}}
.jk-ship-t{margin:0 0 4px;font-size:15px;line-height:1.35}
.jk-ship-t em{font-style:normal;font:400 1.3em var(--fd);letter-spacing:.02em;text-transform:uppercase}
.jk-bar{position:relative;height:8px;margin:24px 20px 6px;border-radius:8px;background:#dcebeb}
.jk-fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:8px;background:linear-gradient(90deg,#4fc3c5,var(--jz));transition:width 1.2s cubic-bezier(.2,.9,.2,1)}
.jk-tag{position:absolute;top:50%;left:0;width:40px;height:40px;margin:-20px 0 0 -20px;transition:left 1.2s cubic-bezier(.2,.9,.2,1);z-index:2}
.jk-tag span{display:grid;place-items:center;width:100%;height:100%;padding:5px;border-radius:50%;background:#fff;border:2px solid var(--jzl);box-shadow:0 6px 14px rgba(1,60,62,.38)}
.jk-tag img{display:block;width:100%;height:100%;object-fit:contain}
.jk-ends{display:flex;justify-content:space-between;gap:10px;margin-top:16px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#7b8c8c}
.jk-nomin{padding:12px 16px;border-radius:12px;background:var(--jzp);border:1px solid var(--jzl);text-align:center;font-size:14px}
.jk-rate{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin:0 0 10px;font-size:14px;color:#566}
.jk-rate i{font-style:normal;color:#f5b301;letter-spacing:2px;font-size:16px}.jk-rate b{color:var(--ink);font-weight:800}
.jk .jz-rev{margin:0 0 16px;padding:0}
.jk .jz-rc{width:230px;margin-right:10px;padding:12px 14px;gap:6px;border-radius:14px}
.jk .jz-rc .jz-rp,.jk .jz-rc footer{display:none}
.jk .jz-rc p{font-size:13px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.jk-total{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:0 0 16px;padding-top:16px;border-top:1px solid var(--line)}
.jk-total span{font-size:12px;font-weight:700;letter-spacing:.28em;text-transform:uppercase}
.jk-total strong{font:400 2.7rem/1 var(--fd)}
.jk-lab{margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.24em;text-transform:uppercase}
.jk-opt{display:block;width:100%;margin:0 0 10px;padding:14px 16px 12px;text-align:left;border:2px solid var(--ink)!important;border-radius:16px!important;background:#fff!important;color:var(--ink)!important;font-family:inherit;cursor:pointer;line-height:1.2;transition:transform .2s,box-shadow .2s}
.jk-opt:hover{transform:translateY(-2px);box-shadow:0 12px 24px rgba(1,60,62,.22)}
.jk-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.jk-nm{display:block;font:400 1.4rem/1.05 var(--fd);letter-spacing:.02em;text-transform:uppercase}
.jk-sb{display:block;margin-top:5px;font-size:13px;line-height:1.35;color:#5d7070}.jk-sb b{color:var(--ink)}
.jk-pr{flex:none;text-align:right;font:400 1.9rem/1 var(--fd)}
.jk-pr s{display:block;margin-bottom:2px;font:500 12px var(--fb);opacity:.6}
.jk-go{display:flex;align-items:center;justify-content:space-between;margin-top:11px;padding-top:11px;border-top:1px solid var(--line);font-size:12px;font-weight:800;letter-spacing:.22em;text-transform:uppercase}
.jk-go svg{width:20px;height:20px;transition:transform .25s}.jk-opt:hover .jk-go svg{transform:translateX(4px)}
.jk-tr{background:linear-gradient(135deg,#0b8e90 0%,var(--jz) 55%,var(--jzx) 100%)!important;border-color:var(--jzd)!important;color:#fff!important}
.jk-tr .jk-sb{color:rgba(255,255,255,.85)}.jk-tr .jk-sb b{color:#fff}.jk-tr .jk-go{border-color:rgba(255,255,255,.25)}
.jk-off{display:inline-block;margin-left:8px;padding:3px 8px;border-radius:6px;background:#fff;color:var(--jz);font:800 12px var(--fb);letter-spacing:0;vertical-align:middle}
.jk-logos{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:14px}
.jk-logos img{height:26px;max-width:48px;padding:3px 6px;border:1px solid var(--line);border-radius:6px;background:#fff;object-fit:contain}
.jk-more{display:inline-block!important;text-decoration:underline!important;text-underline-offset:5px;font-size:18px!important;font-weight:600!important}

/* ===== burbuja de compradores (etiqueta de ropa) ===== */
.jb{position:fixed;left:14px;bottom:14px;z-index:90;width:max-content;max-width:min(380px,calc(100vw - 28px));opacity:0;transform:translateY(26px) scale(.96);pointer-events:none;transition:opacity .5s,transform .5s cubic-bezier(.2,.9,.2,1);filter:drop-shadow(0 14px 26px rgba(0,40,42,.3))}
.jb.in{opacity:1;transform:none;pointer-events:auto}
.jb-card{position:relative;display:flex;align-items:center;gap:16px;padding:16px 46px 20px 24px;background:#fff;border-radius:20px;overflow:hidden;color:var(--ink)!important;-webkit-mask:radial-gradient(circle 9px at 0 50%,#0000 97%,#000),radial-gradient(circle 9px at 100% 50%,#0000 97%,#000);-webkit-mask-composite:source-in;mask:radial-gradient(circle 9px at 0 50%,#0000 97%,#000),radial-gradient(circle 9px at 100% 50%,#0000 97%,#000);mask-composite:intersect}
.jb-card:before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:linear-gradient(180deg,var(--jz),var(--jzd))}
.jb-ph{position:relative;flex:none;width:62px;height:62px}
.jb-ph:before{content:"";position:absolute;inset:-5px;border:2px dashed var(--jz);border-radius:50%;animation:jbspin 14s linear infinite}
.jb-ph img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;background:#fff}
.jb-ph img.lg{object-fit:contain;padding:8px;border:1px solid var(--line)}
@keyframes jbspin{to{transform:rotate(360deg)}}
.jb-bd{display:flex;flex-direction:column;gap:4px;min-width:0}
.jb-top{display:flex;align-items:center;gap:7px;font:700 10px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:var(--jz)}
.jb-top i{width:7px;height:7px;border-radius:50%;background:var(--jz);animation:jbdot 1.8s infinite}
@keyframes jbdot{0%{box-shadow:0 0 0 0 rgba(2,123,125,.6)}70%,100%{box-shadow:0 0 0 8px rgba(2,123,125,0)}}
.jb-who{font-size:14px;line-height:1.25}
.jb-pr{font-size:13px;font-weight:800;text-transform:uppercase;line-height:1.2}.jb-pr em{font-style:normal;color:var(--jz);margin-left:6px;white-space:nowrap}
.jb-ft{display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;letter-spacing:.06em;color:#789}
.jb-x{position:absolute;top:8px;right:16px;width:26px;height:26px;border:0;border-radius:50%;background:transparent;color:#789;font-size:20px;line-height:1;cursor:pointer}
.jb-x:hover{background:var(--jzp);color:var(--ink)}
.jb-bar{position:absolute;left:0;right:0;bottom:0;height:4px;background:linear-gradient(90deg,var(--jzl),var(--jz));transform-origin:left;transform:scaleX(0)}
.jb.in .jb-bar{animation:jbbar var(--t,6.5s) linear forwards}.jb:hover .jb-bar{animation-play-state:paused}
@keyframes jbbar{from{transform:scaleX(1)}to{transform:scaleX(0)}}

/* ===== newsletter y pie (estilo Franco Moda) ===== */
.jf-giant{background:#eeeeee;padding:56px 15px 46px;line-height:0}
.jf-giant svg{display:block;width:100%;max-width:1400px;margin:0 auto;height:auto}
.jf-giant text{font-family:'Poppins',sans-serif;font-weight:800;font-size:300px;fill:var(--jz)}
.newsletter-footer{position:relative;overflow:hidden;background:linear-gradient(110deg,var(--jz),var(--jzd))!important;border-radius:48px 48px 0 0}
.newsletter-footer .js-newsletter{max-width:1400px;padding:3rem 30px!important}
.newsletter-footer .js-newsletter>.row{display:grid!important;grid-template-columns:auto 1fr 1.7fr;gap:2.4rem;align-items:center;margin:0!important}
.newsletter-footer .js-newsletter>.row>[class*=col],.newsletter-footer .newsletter-form>[class*=col]{width:auto!important;max-width:none!important;padding:0!important;margin:0!important}
.newsletter-footer :is(.h1-md,.h2){font:500 clamp(1.4rem,2.2vw,2rem)/1 var(--fb)!important;letter-spacing:.28em;text-transform:uppercase;color:#fff!important;margin:0!important}
.newsletter-footer .font-small{font-size:15px!important;color:#fff!important}
.newsletter-footer form{width:100%!important;max-width:none!important}
.newsletter-footer .newsletter-form{display:flex!important;flex-wrap:nowrap!important;align-items:center;gap:12px;margin:0!important;padding:0!important;background:transparent!important}
.newsletter-footer .newsletter-form>.col-md{flex:1 1 auto!important;min-width:0}
.newsletter-footer .form-group{margin:0!important}
.newsletter-footer .newsletter-form input[type=email]{height:58px!important;border:0!important;border-radius:10px!important;box-shadow:none!important;background:#fff!important;color:var(--ink)!important;padding:0 20px!important;font-size:16px!important}
.newsletter-footer .newsletter-form :is(input[type=submit],.btn){height:58px;padding:0 30px!important;border:0!important;border-radius:10px!important;background:var(--ink)!important;color:#fff!important;font-weight:700!important;letter-spacing:.12em;text-transform:uppercase;text-decoration:none!important}
footer,.js-footer{background:#eeeeee!important}
footer :is(h2,h3,h4,.h4,.footer-title),.js-footer :is(h2,h3,h4,.h4){font-family:var(--fb)!important;font-weight:500!important;letter-spacing:.14em;text-transform:uppercase;color:var(--ink)!important}
footer a,.js-footer a{letter-spacing:.1em;text-transform:uppercase;color:var(--ink)!important}
footer svg,.js-footer svg{color:var(--jz)!important}

@media(max-width:991px){
.newsletter-footer .js-newsletter>.row,.jz-two{grid-template-columns:1fr;gap:22px}
.newsletter-footer .js-newsletter>.row{text-align:center}
}
@media(max-width:900px){
.jp-best{grid-template-columns:auto 1fr;grid-template-areas:"ic lb" "ic pr" "ic sb";padding:16px 18px;row-gap:2px;border-radius:20px}
.jp-bic{width:46px;height:46px}.jp-bpr{font-size:2rem}
.jp-trust{gap:8px}.jp-tc{padding:14px 6px}.jp-tc strong{font-size:14px}.jp-tc span{font-size:12px}
.jp-bar{display:flex}body.jp-has-bar{padding-bottom:92px}
.jm-main{grid-template-columns:1fr}.jm-img{display:none}
}
@media(max-width:700px){
.jz-s{padding:44px 0}
.jz-txt{bottom:176px;left:20px;right:20px}.jz-txt p{font-size:15px}
.jz-cta{flex-direction:column;align-items:center;gap:10px;bottom:28px}.jz-cta .jz-btn{width:240px;min-height:48px}
.jz-grid{grid-template-columns:1fr 1fr;gap:18px 10px}.jz-grid a{font-size:24px}
.jz-box iframe{height:280px}
.jz-bv{padding:14px 0}.jz-bi{gap:12px;padding:4px 26px}.jz-bi .ic{width:42px;height:42px}.jz-bi .ic svg{width:20px;height:20px}.jz-bi b{font-size:19px}.jz-bi small{font-size:12px}
.jz-sg{grid-template-columns:1fr;gap:16px}.jz-sb{padding:24px 22px;min-height:0;border-radius:22px;gap:11px}.jz-sb .gh{width:130px;height:130px}.jz-sb .num{font-size:3.8rem}
.jz-rc{width:290px}
.jz-fl summary{padding:18px 18px;font-size:12.5px}.jz-fl .a{padding:0 18px 20px;font-size:14px}
.jp-sz button{font-size:11.5px;gap:6px;height:52px}
.jp-trust{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.jp-tc{padding:14px 4px}.jp-tc strong{font-size:clamp(11.5px,3.5vw,15px)}.jp-tc span{font-size:clamp(11px,3.1vw,12.5px)}
.jm{padding:0;align-items:flex-end}.jm-sc{border-radius:26px 26px 0 0;max-height:92vh;max-height:92dvh;padding:14px 14px 22px}.jm-grid{grid-template-columns:repeat(4,1fr);gap:8px}.jm-hd{padding:22px 18px}.jm-row{grid-template-columns:1fr}
.jk-time{font-size:13px}.jk-time b{font-size:23px}.jk-total strong{font-size:2.3rem}.jk-nm{font-size:1.2rem}.jk-pr{font-size:1.6rem}
.jb{left:10px;max-width:calc(100vw - 86px)}.jb-card{gap:12px;padding:12px 40px 16px 20px}.jb-ph{width:50px;height:50px}.jb-who{font-size:12.5px}.jb-pr{font-size:12px}.jb-ft{font-size:10px;letter-spacing:.02em;white-space:nowrap}
body.jp-has-bar .jb{bottom:90px}
.jc-card{padding:.45rem .45rem .65rem!important}
.jc-card .item-name,.jc-card .item-name a{font-size:.74rem!important}
.jc-b{padding:.45rem .55rem;gap:.3rem}.jc-i{width:1.05rem;height:1.05rem}.jc-et{font-size:.52rem}.jc-tx strong,.jc-pr{font-size:.92rem}.jc-pr s{font-size:.6rem}.jc-tj img{height:.85rem;max-width:1.6rem}.jc-v{align-self:stretch;padding:.7rem .8rem;font-size:.62rem}
.newsletter-footer{border-radius:32px 32px 0 0}.newsletter-footer .newsletter-form{flex-wrap:wrap!important}
.jf-giant{padding:36px 12px 30px}
}
@media(prefers-reduced-motion:reduce){.jz-run,.jz-bt,.jz-rev>div,.jz-mq div,.jz-l,.jz-btn:after,.jz-hero picture img,.js-prod-submit-form,.jp-bb,.jb-ph:before,.jb-top i,.jk-time.low,.jz-sb .gh{animation:none}.jz-l{opacity:1}.jz-rv{opacity:1;transform:none;transition:none}.jb.in .jb-bar{animation:none}}
`;

/* ================= ENCABEZADO Y BARRA ================= */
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
  if (head) hero.style.setProperty("--jzhh", Math.min(260, Math.max(0, head.offsetHeight - h)) + "px");
  var diff = hero.getBoundingClientRect().top - target;
  if (Math.abs(diff) > 1) hero.style.marginTop = (parseFloat(hero.style.marginTop) || 0) - diff + "px";
}
function onScroll() {
  var top = window.scrollY < 30;
  document.documentElement.classList.toggle("jz-top", top);
  if (top) setTimeout(place, 150);
}

/* ================= RESEÑAS ================= */
function revs() {
  return { list: C.resenas, demo: false };
}
function stars(n) { n = Math.max(1, Math.min(5, n || 5)); return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n); }
function rcard(r) {
  var meta = [r[3], r[2]].filter(Boolean).join(" · ");
  return '<article class="jz-rc"><header><span class="jz-av">' + esc(String(r[0]).charAt(0).toUpperCase()) + "</span><span><b>" + esc(r[0]) + "</b>" + (meta ? "<em>" + esc(meta) + "</em>" : "") +
    "</span></header><u>" + stars(r[4]) + "</u><p>" + esc(r[1]) + "</p>" +
    '<footer><i class="jz-ck"></i>Compra verificada</footer></article>';
}
function marquee(list, rev) {
  if (!list.length) return "";
  var arr = list.slice();
  while (arr.length < 5) arr = arr.concat(list);
  var set = arr.map(rcard).join("");
  return '<div class="jz-rev' + (rev ? " rv" : "") + '"><div>' + set + set + "</div></div>";
}
function ratingLine(cls) {
  if (!C.puntaje) return "";
  return '<div class="' + cls + '"><i aria-hidden="true">★★★★★</i><b>' + esc(C.puntaje) + "</b><span>· " + (C.totalResenas ? esc(C.totalResenas) + " reseñas verificadas" : "Clientes verificados") + "</span></div>";
}
function hd(tag, title, sub) {
  return '<div class="jz-hd jz-rv"><span class="jz-tag"><i></i>' + tag + "<i></i></span><br><h2 class=\"jz-tt\">" + title + "</h2>" + (sub ? '<p class="jz-sub">' + sub + "</p>" : "") + "</div>";
}
function reviewsSection() {
  var R = revs();
  if (!R.list.length) return null;
  var mid = Math.ceil(R.list.length / 2);
  var rows = R.list.length >= 6 ? marquee(R.list.slice(0, mid), false) + marquee(R.list.slice(mid), true) : marquee(R.list, false);
  return el('<section class="jz jz-s jz-rvs"><div class="jz-w">' + hd("Clientes verificados", "Lo que dicen <em>nuestros clientes</em>", "Opiniones reales de compras confirmadas en Jerez.") +
    (C.puntaje ? '<div class="jz-sum"><div class="jz-score"><b>' + esc(C.puntaje) + "</b><i>★★★★★</i><span>Compras verificadas</span></div></div>" : "") + '</div><div class="jz-rows">' + rows + "</div></section>");
}

/* ================= INICIO ================= */
function social() {
  var IG = '<svg class="si" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>';
  var TT = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 2.6-2.6c.27 0 .53.04.77.12V9.66a5.7 5.7 0 0 0-.77-.05A5.7 5.7 0 0 0 4.2 15.3a5.7 5.7 0 0 0 5.66 5.7 5.7 5.7 0 0 0 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.25-1.48z"/></svg>';
  var card = function (cls, icon, url, user, red, n, txt) {
    return '<a class="jz-sb ' + cls + ' jz-rv" href="' + url + '" target="_blank" rel="noopener"><span class="gh">' + icon + '</span><div class="top"><span class="ic">' + icon + '</span><span class="who"><strong>@' + user + "</strong><em>" + red + "</em></span></div>" +
      '<div class="num" data-n="' + n + '">+0</div><div class="lab">seguidores en ' + red + '</div><div class="bw"><i></i></div><p>' + txt + '</p><span class="go">Seguinos en ' + red + " " + ic("arrow") + "</span></a>";
  };
  var cinta = ["@" + C.instagram, "Seguinos", "Nuevos ingresos", "Envíos a todo el país", "Jerez Indumentaria"], c = "", i;
  for (i = 0; i < 4; i++) cinta.forEach(function (t) { c += "<span>" + t + "</span><i>✦</i>"; });
  return el('<section class="jz jz-sc"><div class="jz-w">' + hd("Comunidad Jerez", "Seguinos en <em>redes</em>", "Nuevos ingresos, novedades y promos antes que nadie. Sumate a la comunidad.") +
    '<div class="jz-sg">' + card("ig", IG, "https://www.instagram.com/" + C.instagram + "/", C.instagram, "Instagram", C.seguidores, "Mirá todos los modelos, nuevos ingresos y promos en nuestro Instagram.") +
    card("tt", TT, "https://www.tiktok.com/@" + C.tiktok, C.tiktok, "TikTok", C.seguidoresTT, "Videos, probadores y todo lo nuevo de Jerez en TikTok.") + '</div></div><div class="jz-mq" aria-hidden="true"><div>' + c + c + "</div></div></section>");
}
function count(a) {
  var n = $(".num", a), f = $(".bw i", a), meta = parseFloat(n.dataset.n) || 0, t0 = null;
  if (a.dataset.run) return;
  a.dataset.run = 1;
  var fmt = function (v) { return "+" + String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); };
  requestAnimationFrame(function step(t) {
    if (!t0) t0 = t;
    var k = Math.min((t - t0) / 2600, 1), e = 1 - Math.pow(1 - k, 3);
    n.textContent = fmt(meta * e); f.style.width = (e * 100).toFixed(1) + "%";
    if (k < 1) requestAnimationFrame(step);
  });
}

function home() {
  var box = $(".js-home-sections-container") || $("#content, .js-content, main");
  if (!box) return;

  hero = el('<section class="jz jz-hero"><picture><source media="(max-width:700px)" srcset="' + C.bannerCel + '"><img src="' + C.bannerPC + '" alt="Local de Jerez Indumentaria" fetchpriority="high"></picture>' +
    '<div class="jz-txt"><small>Jerez Indumentaria, Jujuy</small><h1>' + C.titulo + '</h1><p>Remeras, pantalones, bermudas y abrigos. Probátelos en ' + C.direccion + ' o te los mandamos a todo el país.</p></div>' +
    '<div class="jz-cta"><a class="jz-btn" href="/productos/">Ver productos</a><a class="jz-btn alt" href="' + WA + '" target="_blank" rel="noopener">Escribinos</a></div></section>');

  var BEN = [["truck", "Envío a todo el país", "Llegamos a cualquier punto de Argentina"], ["card", C.cuotas + " cuotas sin interés", "Pagá en cuotas, sin recargo"],
    ["tag", C.transferencia + "% OFF transferencia", "Pagando por transferencia bancaria", 1], ["chat", "Atención personalizada", "Te asesoramos con talles y stock"], ["shield", "Compra segura", "Tus datos siempre protegidos"]];
  var bset = BEN.map(function (b) { return '<div class="jz-bi' + (b[3] ? " hot" : "") + '"><span class="ic">' + ic(b[0]) + "</span><span><b>" + b[1] + "</b><small>" + b[2] + "</small></span></div>"; }).join("");
  var ben = el('<section class="jz jz-bn"><div class="jz-bv"><div class="jz-bt">' + bset + bset + bset + bset + "</div></div></section>");

  var gh = "https://cdn.jsdelivr.net/gh/mateoquirogav/praxis-media@";
  var v1 = gh + "8f89311229e609c9bc9ef9afd12b54c1bb6f98c7/wess/WESS-";
  var vid = el('<section class="jz jz-s"><div class="jz-w jz-grid">' + [
    ["Pantalones", "/pantalones-1p3qc", v1 + "pantalones-v5.mp4"], ["Remeras", "/remeras-l8b90", v1 + "remeras-v5.mp4"],
    ["Abrigos", "/abrigos-113yc", v1 + "abrigos-v5.mp4"], ["Bermudas", "/bermudas-yaogv", gh + "af97ebc5bd3f08a590311de4c256568d52c4238a/wess/WESS-bermudas-v4.mp4"]
  ].map(function (c) { return '<a href="' + c[1] + '"><video muted loop playsinline preload="none" data-src="' + c[2] + '"></video>' + c[0] + "</a>"; }).join("") + "</div></section>");

  var nums = el('<section class="jz"><div class="jz-w"><div class="jz-card jz-rv"><h2>Jerez en Jujuy capital</h2><div class="jz-nums">' +
    "<div><b>" + C.transferencia + "%</b><span>Off transferencia</span></div><div><b>" + C.cuotas + "</b><span>Cuotas sin interés</span></div><div><b>1</b><span>Local en el centro</span></div></div></div></div></section>");

  var after = [social()], rs = reviewsSection();
  if (rs) after.push(rs);

  after.push(el('<section class="jz jz-s"><div class="jz-w jz-rv"><h2>Venís, te lo probás,<br>te lo llevás puesto</h2><div class="jz-box jz-two" style="margin-top:30px">' +
    '<iframe loading="lazy" title="Mapa de Jerez Indumentaria" src="https://maps.google.com/maps?q=' + C.coords + '&z=16&output=embed"></iframe>' +
    '<div style="padding:28px"><h3 style="font-size:48px">' + C.direccion + "</h3><p style=\"margin-top:10px\">Y4600, San Salvador de Jujuy. Vení a probarte o a retirar tu compra online.</p>" +
    '<div class="jz-btns"><a class="jz-btn" href="' + C.maps + '" target="_blank" rel="noopener">Cómo llegar</a><a class="jz-btn alt" href="' + WA + '" target="_blank" rel="noopener">Consultar horario</a></div></div></div></div></section>'));

  var FQ = [
    ["¿Cómo puedo pagar?", "Por transferencia con " + C.transferencia + "% OFF o con tarjeta en " + C.cuotas + " cuotas sin interés. Aceptamos Visa, Mastercard, American Express, Naranja X, Cabal y Mercado Pago."],
    ["¿Hacen envíos a todo el país?", "Sí. El costo y el tiempo los ves al ingresar tu código postal en el carrito."],
    ["¿Cuánto tarda en llegar mi pedido?", "Confirmado el pago, lo despachamos en pocos días hábiles y te enviamos el código de seguimiento."],
    ["¿Cómo sé cuál es mi talle?", "Cada prenda tiene su guía de talles. Tocá «¿Qué talle soy?» o escribinos con tu altura y peso, o pasá por el local."],
    ["¿Puedo cambiar una prenda?", "Sí, si está sin uso, con etiquetas y en perfecto estado. Escribinos y te indicamos los pasos."],
    ["¿Dónde está el local?", "En " + C.direccion + ", San Salvador de Jujuy. También podés retirar tu compra coordinando antes."],
    ["¿Lo de la web está en el local?", "Escribinos antes de venir y te confirmamos talle y color."]
  ];
  after.push(el('<section class="jz jz-s jz-faq"><div class="jz-w">' + hd("Preguntas frecuentes", "Antes de <em>comprar</em>", "Todo lo que necesitás saber antes de elegir tu prenda.") +
    '<div class="jz-fl">' + FQ.map(function (f, i) {
      return '<details class="jz-rv" name="jzfaq" style="transition-delay:' + (Math.min(i, 4) * .06).toFixed(2) + 's"><summary>' + f[0] + '<span class="pl"></span></summary><div class="a">' + f[1] + "</div></details>";
    }).join("") + '</div><div class="jz-more jz-rv"><p>¿No encontraste lo que buscabas?</p><a class="jz-btn" href="' + WA + '" target="_blank" rel="noopener">Escribinos por WhatsApp</a></div></div></section>'));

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
        if (t.classList.contains("jz-sb")) setTimeout(function () { count(t); }, 300);
      } else if (v) v.pause();
    });
  }, { threshold: .1 });
  $$(".jz-rv").concat($$(".jz-grid a")).forEach(function (n) { io.observe(n); });

  var fl = $(".jz-fl");
  if (fl) $$("details", fl).forEach(function (d) {
    d.addEventListener("toggle", function () { if (d.open) $$("details[open]", fl).forEach(function (o) { if (o !== d) o.open = false; }); });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  [100, 600, 1500, 3000].forEach(function (t) { setTimeout(place, t); });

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
}

/* ================= TARJETAS DE PRODUCTO ================= */
function cards() {
  var TJ = logosHTML(["visa", "mastercard", "amex", "ar/tarjeta-naranja", "ar/cabal", "mercadopago"]);
  $$(".js-item-product .item-price-container").forEach(function (c) {
    if ($(".jc", c)) return;
    var it = c.closest(".js-item-product"), pd = $(".js-price-display", c), pr = pd && parseFloat(pd.getAttribute("data-product-price")) / 100;
    if (!pr) return;
    var cp = $(".js-compare-price-display", c), antes = cp ? parseNum(cp.textContent) : 0, a = $(".item-name a[href], .item-image a[href], a[href]", it);
    c.insertAdjacentHTML("beforeend", '<div class="jc">' +
      '<div class="jc-b jc-l"><div class="jc-f"><span class="jc-i">' + ic("doc") + '</span><span class="jc-tx"><span class="jc-et">Precio de lista</span><span class="jc-pr">' + money(pr) + (antes > pr ? "<s>" + money(antes) + "</s>" : "") + "</span></span></div></div>" +
      '<div class="jc-b jc-t"><div class="jc-f"><span class="jc-i">' + ic("bank") + '</span><span class="jc-tx"><span class="jc-et">Transferencia · ' + C.transferencia + "% OFF</span><strong>" + money(pr * (1 - C.transferencia / 100)) + "</strong></span></div></div>" +
      '<div class="jc-b jc-q"><div class="jc-f"><span class="jc-i">' + ic("card") + '</span><span class="jc-tx"><span class="jc-et">' + C.cuotas + " cuotas sin interés</span><strong>" + money(pr / C.cuotas) + '</strong></span></div><div class="jc-tj">' + TJ + "</div></div>" +
      '<a class="jc-v" href="' + (a ? a.getAttribute("href") : "#") + '">Ver más →</a></div>');
    var n = c;
    while (n.parentElement && n.parentElement !== it) n = n.parentElement;
    (n.parentElement === it && n !== it ? n : it).classList.add("jc-card");
  });
}

/* ================= PÁGINA DE PRODUCTO ================= */
var JP_DONE = false;
function sizeGroup() {
  var gs = $$(".js-product-variants-group"), i, j, lb, bs, ok;
  for (i = 0; i < gs.length; i++) { lb = $("label", gs[i]); if (lb && /talle|size|n[uú]mero/i.test(lb.textContent)) return gs[i]; }
  for (i = 0; i < gs.length; i++) {
    bs = $$(".js-insta-variant", gs[i]); if (!bs.length) continue; ok = true;
    for (j = 0; j < bs.length; j++) if (!/^(xxs|xs|s|m|l|xl|xxl|xxxl|\d{1,2}|[uú]nico|[uú]nica)$/i.test((bs[j].getAttribute("data-option") || "").trim())) ok = false;
    if (ok) return gs[i];
  }
  return null;
}
function sizeButtons() { var g = sizeGroup(); return g ? $$(".js-insta-variant,a.btn-variant", g) : []; }
function sizeStock() {
  var g = sizeGroup(), bs = sizeButtons(), m = {}, order = [], sel = g && $("select", g), i, k, off, op;
  if (!bs.length) return null;
  for (i = 0; i < bs.length; i++) {
    k = (bs[i].getAttribute("data-option") || bs[i].getAttribute("title") || "").trim();
    if (!k) continue;
    off = /(^|\s)(disabled|out-of-stock|unavailable|no-stock)(\s|$)/.test(bs[i].className) || bs[i].getAttribute("aria-disabled") === "true";
    if (sel) { op = sel.querySelector('option[value="' + k + '"]'); if (op && op.disabled) off = true; }
    if (!(k in m)) order.push(k);
    if (m[k] !== true) m[k] = !off;
  }
  return { map: m, order: order };
}
var TSHIRT = '<svg viewBox="0 0 200 220" width="150" aria-hidden="true"><path d="M70 18C78 34 122 34 130 18L178 42L160 82L142 74V200H58V74L40 82L22 42Z" fill="#fff" stroke="#101a1a" stroke-width="3" stroke-linejoin="round"/>' +
  '<path d="M58 118H142" stroke="#027B7D" stroke-width="2.4" stroke-dasharray="5 4"/><path d="M64 113l-6 5 6 5M136 113l6 5-6 5" stroke="#027B7D" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
  '<path d="M100 34V196" stroke="#027B7D" stroke-width="2.4" stroke-dasharray="5 4" opacity=".6"/>' +
  '<text x="100" y="110" text-anchor="middle" font-size="11" font-family="Poppins,Arial" font-weight="700" fill="#015f61">ANCHO</text><text x="100" y="150" text-anchor="middle" font-size="11" font-family="Poppins,Arial" font-weight="700" fill="#015f61">LARGO</text></svg>';
var WAI = '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

function buildGuide(nombre) {
  var m = el('<div class="jz jm jzo" role="dialog" aria-modal="true" aria-label="Guía de talles"><div class="jm-sc"><button type="button" class="jm-x" aria-label="Cerrar">×</button>' +
    '<div class="jm-hd"><small>Guía de talles</small><h3>Encontrá tu <span style="color:#4fc3c5">talle ideal</span></h3><p>Elegí cómo querés encontrarlo: con tu altura y peso, o midiendo una prenda que ya te quede bien.</p></div>' +
    '<div class="jm-sec" data-s="calc"><p class="jm-h">¿Qué talle soy?</p><div class="jm-row"><div><label>Altura (cm)</label><input data-h inputmode="numeric" placeholder="Ej: 175" autocomplete="off"></div><div><label>Peso (kg)</label><input data-w inputmode="numeric" placeholder="Ej: 70" autocomplete="off"></div></div><div class="jm-res" data-r1>Completá los dos datos.</div></div>' +
    '<div class="jm-sec jm-main" data-s="tabla"><div class="jm-img">' + TSHIRT + '</div><div><ol class="jm-steps"><li><b>1</b>Extendé sobre una mesa una prenda que te quede bien.</li><li><b>2</b>Medí el ancho de axila a axila y el largo desde el hombro.</li><li><b>3</b>Buscá tu medida en la tabla' + (C.talles.length ? " o escribila acá." : ".") + "</li></ol>" +
    (C.talles.length ? '<label>Ancho de la prenda (cm)</label><input data-a inputmode="decimal" placeholder="Ej: 55" autocomplete="off"><div class="jm-res" data-r2>Escribí el ancho y te mostramos tu talle.</div>' : "") + "</div></div>" +
    '<div class="jm-sec"><p class="jm-h">Tabla de talles</p><div class="jm-lg" data-lg></div><div class="jm-grid" data-g></div><p class="jm-note">Si estás entre dos medidas, elegí el talle más grande. Ante la duda, escribinos y te ayudamos.</p>' +
    '<a class="jm-wa" data-wa href="' + WA + '" target="_blank" rel="noopener"><i>' + WAI + "</i>Consultar por WhatsApp</a></div>" +
    '<button type="button" class="jm-cl">Cerrar guía</button></div></div>');
  document.body.appendChild(m);
  var sc = $(".jm-sc", m), prev = "";
  function waLink(extra) { $("[data-wa]", m).href = waMsg("Hola Jerez! Tengo una duda con el talle de: " + nombre + (extra ? ". " + extra : "")); }
  function grid() {
    var st = sizeStock(), rows = C.talles.length ? C.talles : (st ? st.order.map(function (k) { return [k]; }) : []);
    $("[data-g]", m).innerHTML = rows.length ? rows.map(function (t) {
      var cls = st ? (st.map[String(t[0])] ? " ok" : " no") : "";
      return '<div class="jm-t' + cls + '" data-t="' + esc(t[0]) + '"><b>' + esc(t[0]) + "</b>" + (t[1] ? "<span>" + esc(t[1]) + " cm</span>" : "") + "</div>";
    }).join("") : '<p class="jm-note">Escribinos y te pasamos las medidas de esta prenda.</p>';
    $("[data-lg]", m).innerHTML = st ? '<span><b class="ok">✓</b>Disponible: tocalo para elegirlo</span><span><b class="no">✕</b>Sin stock</span>' : "";
  }
  function pick(k) {
    var bs = sizeButtons(), i;
    for (i = 0; i < bs.length; i++) if ((bs[i].getAttribute("data-option") || bs[i].getAttribute("title") || "").trim() === String(k)) { bs[i].click(); break; }
    close();
  }
  function stockNote(k) { var st = sizeStock(); return st ? (st.map[String(k)] ? "ok" : "no") : null; }
  function calc1() {
    var h = parseFloat($("[data-h]", m).value), w = parseFloat($("[data-w]", m).value), r = $("[data-r1]", m);
    r.className = "jm-res";
    if (!h || !w) { r.textContent = "Completá los dos datos."; waLink(); return; }
    waLink("Mido " + h + " cm y peso " + w + " kg. ¿Qué talle me recomiendan?");
    var hit = C.guiaTalle.filter(function (t) { return h <= t[1] && w <= t[2]; })[0];
    if (!hit) { r.textContent = "Para estar 100% seguros, consultanos por WhatsApp y te confirmamos tu talle."; return; }
    var s = stockNote(hit[0]);
    if (s === "no") { r.className = "jm-res warn"; r.innerHTML = "Tu talle es <b>" + esc(hit[0]) + "</b>, pero no hay stock en esta prenda. Escribinos por WhatsApp."; return; }
    r.className = "jm-res ok"; r.innerHTML = "Tu talle es<strong>" + esc(hit[0]) + "</strong>" + (s === "ok" ? '<button type="button" class="jm-pick" data-pick="' + esc(hit[0]) + '">Elegir este talle</button>' : "");
  }
  function calc2() {
    var v = parseFloat(String($("[data-a]", m).value).replace(",", ".")), r = $("[data-r2]", m);
    $$(".jm-t", m).forEach(function (c) { c.classList.remove("hit"); });
    r.className = "jm-res";
    if (!v) { r.textContent = "Escribí el ancho y te mostramos tu talle."; return; }
    var rows = C.talles, t = rows[rows.length - 1], i;
    for (i = 0; i < rows.length; i++) if (rows[i][1] >= v - .5) { t = rows[i]; break; }
    var hit = $('.jm-t[data-t="' + t[0] + '"]', m); if (hit) hit.classList.add("hit");
    var s = stockNote(t[0]);
    if (s === "no") { r.className = "jm-res warn"; r.innerHTML = "Tu talle es <b>" + esc(t[0]) + "</b>, pero no hay stock en esta prenda. Escribinos por WhatsApp."; return; }
    r.className = "jm-res ok"; r.innerHTML = "Tu talle es<strong>" + esc(t[0]) + "</strong>(" + esc(t[1]) + " cm)" + (s === "ok" ? '<button type="button" class="jm-pick" data-pick="' + esc(t[0]) + '">Elegir este talle</button>' : "");
  }
  $("[data-h]", m).oninput = calc1; $("[data-w]", m).oninput = calc1;
  if ($("[data-a]", m)) $("[data-a]", m).oninput = calc2;
  function close() { m.classList.remove("on"); document.body.style.overflow = prev; }
  m.addEventListener("click", function (e) {
    if (e.target === m || e.target.closest(".jm-x,.jm-cl")) return close();
    var p = e.target.closest("[data-pick],.jm-t.ok");
    if (p) pick(p.getAttribute("data-pick") || p.getAttribute("data-t"));
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && m.classList.contains("on")) close(); });
  return { open: function (where) {
    grid(); waLink(); prev = document.body.style.overflow; document.body.style.overflow = "hidden"; m.classList.add("on");
    var t = $('[data-s="' + where + '"]', m); sc.scrollTop = 0;
    if (where === "calc" && t) setTimeout(function () { t.scrollIntoView({ block: "start", behavior: "smooth" }); var i = $("[data-h]", m); if (i) i.focus({ preventScroll: true }); }, 60);
  } };
}

function product() {
  if (JP_DONE || !/\/productos\/[^\/]+/i.test(location.pathname.replace(/\/+$/, ""))) return;
  var form = $("form.js-product-form, form#product_form, form[data-store^='product-form'], .js-product-form");
  var priceEl = $$(".js-price-display").filter(function (p) { return !p.closest(".js-item-product,.item-product,.js-product-related,[data-store^='product-item']"); })[0];
  if (!form || !priceEl) return;
  JP_DONE = true;

  var h1 = $$("h1").filter(function (h) { return !h.closest("header,nav,footer") && h.textContent.trim(); })[0];
  if (h1) h1.classList.add("jp-title");
  priceEl.classList.add("jp-price");
  priceEl.insertAdjacentHTML("beforebegin", '<span class="jp-lbl">Precio</span>');
  var nombre = h1 ? h1.textContent.trim() : document.title;
  var og = $('meta[property="og:image"]'), imgSrc = og ? og.getAttribute("content") : "";
  function readPrice() {
    var d = priceEl.getAttribute("data-product-price");
    if (d && parseFloat(d)) return parseFloat(d) / 100;
    var c = priceEl.getAttribute("content");
    if (c && parseNum(c)) return parseNum(c);
    return parseNum(priceEl.textContent);
  }

  var pay = el('<div class="jz jp jzo jp-pay"><div class="jp-best"><span class="jp-bic">' + ic("card") + '</span><span class="jp-blb">Mejor precio</span><span class="jp-bsb">Por transferencia · ahorrás <b data-s></b></span><strong class="jp-bpr" data-t></strong></div>' +
    '<div class="jp-cuo">' + ic("card") + "<span>" + C.cuotas + " cuotas sin interés</span><strong data-c></strong></div></div>");
  form.before(pay);

  var guide = buildGuide(nombre);
  var sz = el('<div class="jz jp jzo jp-sz"><button type="button" class="jp-b1" data-g>' + ic("ruler") + 'Medidas / talles</button><button type="button" class="jp-b2" data-q>¿Qué talle soy?</button></div>');
  $("[data-g]", sz).onclick = function () { guide.open("tabla"); };
  $("[data-q]", sz).onclick = function () { guide.open("calc"); };
  var vs = $$(".js-product-variants");
  if (vs.length) vs[vs.length - 1].after(sz); else form.prepend(sz);

  var R = revs();
  var shipTxt = C.envioGratis > 0 ? "Envío gratis a partir de " + money(C.envioGratis) : "Envíos a todo el país";
  var after = el('<div class="jz jp jzo jp-after"><p class="jp-note"><span>' + ic("ruler") + '</span><span style="background:none;width:auto;height:auto;display:block;color:inherit">Revisá las medidas en la <button type="button" class="jp-lk" data-g>guía de talles</button> para estar seguro de que tu talle sea el correcto.</span></p>' +
    '<div class="jp-ship"><span>' + ic("bolt") + "</span><p><b>" + shipTxt + "</b></p></div>" + ratingLine("jp-rate") + marquee(R.list, false) +
    '<div class="jp-pays" aria-label="Medios de pago">' + logosHTML() + "</div>" +
    '<div class="jp-trust"><div class="jp-tc">' + ic("back") + "<strong>Cambios</strong><span>Prenda sin uso y con etiqueta</span></div><div class=\"jp-tc\">" + ic("chat") + "<strong>Atención personalizada</strong><span>Te respondemos por WhatsApp</span></div><div class=\"jp-tc\">" + ic("truck") + "<strong>Envíos a todo el país</strong><span>Calculá el costo en el carrito</span></div></div>" +
    '<p class="jp-help">¿Dudas con el talle o el producto? <a class="jp-lk" href="' + waMsg("Hola Jerez! Quiero consultar por: " + nombre) + '" target="_blank" rel="noopener">Escribinos por WhatsApp</a></p>' +
    '<div class="jp-faq"><details name="jpfaq"><summary>' + ic("truck") + "<span>Medios de envío</span></summary><p>Enviamos a todo el país. Ves el costo y el tiempo al ingresar tu código postal en el carrito. También podés retirar en " + C.direccion + " coordinando antes.</p></details>" +
    '<details name="jpfaq"><summary>' + ic("back") + "<span>¿Puedo cambiar la prenda?</span></summary><p>Sí, sin uso, con etiquetas y en perfecto estado. Escribinos y te indicamos los pasos.</p></details>" +
    '<details name="jpfaq"><summary>' + ic("shield") + "<span>¿Cómo sigo mi pedido?</span></summary><p>Cuando lo despachamos te enviamos el código de seguimiento.</p></details></div></div>");
  $("[data-g]", after).onclick = function () { guide.open("tabla"); };
  form.after(after);

  /* barra fija en celular */
  var bar = el('<div class="jz jp jzo jp-bar">' + (imgSrc ? '<img alt="" src="' + esc(imgSrc) + '">' : "") + '<div class="jp-bi"><strong></strong><span data-bp></span><em data-bt></em></div><button type="button" class="jp-bb">Comprar</button></div>');
  $("strong", bar).textContent = nombre;
  document.body.appendChild(bar);
  var bb = $(".jp-bb", bar);
  function realBtn() { return $("input.js-prod-submit-form, .js-prod-submit-form, .js-addtocart, input[type=submit], button[type=submit]", form); }
  bb.onclick = function () { var b = realBtn(); if (b && !b.disabled) b.click(); else form.scrollIntoView({ behavior: "smooth", block: "center" }); };
  var sels = $$("select", form);
  if (sels.length === 1) {
    var real = sels[0], mir = document.createElement("select"), o;
    mir.className = "jp-bs"; mir.setAttribute("aria-label", "Variante");
    for (o = 0; o < real.options.length; o++) { var op = document.createElement("option"); op.value = real.options[o].value; op.textContent = real.options[o].text; op.disabled = real.options[o].disabled; mir.appendChild(op); }
    mir.value = real.value;
    mir.onchange = function () { real.value = mir.value; real.dispatchEvent(new Event("change", { bubbles: true })); };
    real.addEventListener("change", function () { mir.value = real.value; });
    bar.insertBefore(mir, bb);
  }
  var target = realBtn() || form;
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) {
    var e = es[0], on = !e.isIntersecting && e.boundingClientRect.top < 0;
    bar.classList.toggle("on", on); document.body.classList.toggle("jp-has-bar", on);
  }, { threshold: 0 }).observe(target);

  function update() {
    var p = readPrice();
    pay.style.display = p > 0 ? "" : "none";
    if (p <= 0) return;
    var t = p * (1 - C.transferencia / 100);
    $("[data-t]", pay).textContent = money(t); $("[data-s]", pay).textContent = money(p - t); $("[data-c]", pay).textContent = money(p / C.cuotas);
    $("[data-bp]", bar).textContent = money(p); $("[data-bt]", bar).textContent = money(t) + " transf.";
  }
  update(); setTimeout(update, 600); setTimeout(update, 1600);
  if ("MutationObserver" in window) new MutationObserver(update).observe(priceEl, { childList: true, characterData: true, subtree: true, attributes: true });
}

/* ================= CARRITO ================= */
var KEYT = "jzCartExp";
function expira() {
  var n = Date.now(), e = 0;
  try { e = +localStorage.getItem(KEYT) || 0; } catch (x) {}
  if (!e || e < n) { e = n + C.carritoMin * 6e4; try { localStorage.setItem(KEYT, String(e)); } catch (x) {} }
  return e;
}
function tick() {
  var els = $$("[data-jk-t]");
  if (!els.length) return;
  var r = Math.max(0, expira() - Date.now()), s = Math.ceil(r / 1000);
  var txt = ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + (s % 60)).slice(-2);
  els.forEach(function (n) { if (n.textContent !== txt) n.textContent = txt; var b = n.closest(".jk-time"); if (b) b.classList.toggle("low", r < 120000); });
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
    if (/^(iniciar|finalizar)\s+(la\s+)?compra$/i.test((l[i].value || l[i].textContent || "").trim())) return l[i];
  }
  return null;
}
var PRICE_RE = /\$\s*([\d.]+(?:,\d{1,2})?)/;
function readTotal(root) {
  var sels = [".js-ajax-cart-total", ".js-cart-total", ".js-cart-subtotal"], i, e, m, v;
  for (i = 0; i < sels.length; i++) {
    e = $(sels[i], root); if (!e) continue;
    m = PRICE_RE.exec(e.textContent || ""); v = m ? parseNum(m[1]) : 0; if (v > 0) return v;
    var raw = parseFloat(e.getAttribute("data-priceraw")); if (raw > 0) return raw / 100;
  }
  var all = $$("*", root);
  for (i = 0; i < all.length; i++) {
    if (all[i].closest(".jk")) continue;
    if (/^total:?$/i.test(own(all[i])) && all[i].parentElement) { m = PRICE_RE.exec(all[i].parentElement.textContent || ""); v = m ? parseNum(m[1]) : 0; if (v > 0) return v; }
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
  /* fila "Subtotal" de Tienda Nube */
  $$("*", root).forEach(function (e) { if (!e.closest(".jk,.jk-hide") && /^subtotal\b/i.test(own(e))) ocultar(e, root, btn); });
  $$(".js-ajax-cart-total,.js-cart-total,.js-cart-subtotal", root).forEach(function (e) { if (!e.closest(".jk,.jk-hide")) ocultar(e, root, btn); });
  $$('[role="progressbar"],.progress,.progress-bar', root).forEach(function (b) { ocultar(b, root, btn); });
  $$("a,button", root).forEach(function (a) { if (/^ver m[aá]s productos$/i.test((a.textContent || "").trim())) a.classList.add("jk-more"); });
  btn.classList.add("jk-hide");
}
function reveal(n) { while (n && n !== document.body) { n.classList.remove("jk-hide"); n = n.parentElement; } }
function setT(box, key, val) {
  var n = $('[data-jk="' + key + '"]', box);
  if (!n) return;
  if (key === "ship") { if (n.innerHTML !== val) n.innerHTML = val; } else if (n.textContent !== val) n.textContent = val;
}
function buildTop() {
  var ship = C.envioGratis > 0
    ? '<div class="jk-shipbox"><p class="jk-ship-t" data-jk="ship"></p><div class="jk-bar"><span class="jk-fill"></span><span class="jk-tag"><span><img src="' + esc(headLogo()) + '" alt=""></span></span></div><div class="jk-ends"><span>$0</span><span>Envío gratis · ' + money(C.envioGratis) + "</span></div></div>"
    : '<div class="jk-nomin"><b>Enviamos a todo el país.</b> Ves el costo al poner tu código postal.</div>';
  return el('<div class="jz jk jk-top jzo"><div class="jk-time">' + ic("clock") + "<span>Tu carrito se guarda por</span><b data-jk-t>" + String(C.carritoMin).padStart(2, "0") + ":00</b></div>" + ship + "</div>");
}
function buildPay() {
  var R = revs();
  return el('<div class="jz jk jk-pay jzo">' + ratingLine("jk-rate") + marquee(R.list, false) +
    '<div class="jk-total"><span>Total:</span><strong data-jk="total"></strong></div><p class="jk-lab">Iniciá el pago con:</p>' +
    '<button type="button" class="jk-opt" data-jk-go><span class="jk-hd"><span><span class="jk-nm">Pago con tarjeta</span><span class="jk-sb"><b>' + C.cuotas + ' cuotas sin interés</b> de <span data-jk="cuota"></span></span></span><span class="jk-pr" data-jk="card"></span></span><span class="jk-go">Iniciar compra' + ic("arrow") + "</span></button>" +
    '<button type="button" class="jk-opt jk-tr" data-jk-go><span class="jk-hd"><span><span class="jk-nm">Transferencia<span class="jk-off">-' + C.transferencia + '%</span></span><span class="jk-sb">Ahorrás <b data-jk="save"></b> · elegila al pagar</span></span><span class="jk-pr"><s data-jk="old"></s><span data-jk="tr"></span></span></span><span class="jk-go">Iniciar compra' + ic("arrow") + "</span></button>" +
    '<div class="jk-logos" aria-label="Medios de pago">' + logosHTML() + "</div></div>");
}
function cart() {
  var btn = findSubmit();
  if (!btn) return;
  var root = btn.closest("#modal-cart,.js-modal-cart,#cart-modal,.js-cart-modal,[role=dialog],.modal,aside") || btn.closest("form") || (btn.parentElement && btn.parentElement.parentElement) || btn.parentElement;
  if (!root) return;
  var total = readTotal(root), top = $(".jk-top", root), pay = $(".jk-pay", root);
  if (!(total > 0)) { if (top) top.remove(); if (pay) pay.remove(); btn.classList.remove("jk-hide"); return; }
  expira();
  var list = $(".js-ajax-cart-list", root) || (function () { var it = $(".js-cart-item", root); return it ? it.parentNode : null; })();
  if (!pay) { pay = buildPay(); if (list && list.parentNode) list.parentNode.insertBefore(pay, list.nextSibling); else btn.parentNode.insertBefore(pay, btn); }
  if (!top) { top = buildTop(); if (list && list.parentNode) list.parentNode.insertBefore(top, list); else pay.parentNode.insertBefore(top, pay); }
  if (pay.dataset.t != total) {
    pay.dataset.t = total;
    var tr = total * (1 - C.transferencia / 100);
    setT(pay, "total", money(total)); setT(pay, "card", money(total)); setT(pay, "cuota", money(total / C.cuotas));
    setT(pay, "old", money(total)); setT(pay, "tr", money(tr)); setT(pay, "save", money(total - tr));
  }
  if (C.envioGratis > 0 && top.dataset.t != total) {
    top.dataset.t = total;
    var rest = Math.max(0, C.envioGratis - total), pct = Math.min(100, total / C.envioGratis * 100) + "%";
    setT(top, "ship", rest > 0 ? "Te faltan <b>" + money(rest) + "</b> para el <em>envío gratis</em>" : "¡Ya tenés <em>envío gratis</em> en tu compra!");
    var f = $(".jk-fill", top), g = $(".jk-tag", top);
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (f) f.style.width = pct; if (g) g.style.left = pct; }); });
  }
  hideOriginals(root, btn);
  reveal(pay); reveal(top);
  tick();
}

/* ================= BURBUJA DE COMPRADORES (solo ventas reales) ================= */
function popups() {
  try { if (sessionStorage.getItem("jbOff") === "1") return; } catch (e) {}
  var list = C.compras.filter(function (c) {
    return !!(c.nombre && c.ciudad && c.producto);
  });
  if (!list.length) return;
  var box = el('<div class="jz jb jzo" role="status" aria-live="polite"></div>'), i = Math.floor(Math.random() * list.length), off = false, t;
  document.body.appendChild(box);
  function find(name) {
    var its = $$(".js-item-product"), k = name.trim().toLowerCase(), j;
    for (j = 0; j < its.length; j++) {
      var e = $(".item-name", its[j]);
      if (e && e.textContent.trim().toLowerCase() === k) {
        var im = $("img", its[j]), a = $("a[href]", its[j]), src = "";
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
    var c = list[i++ % list.length], f = find(c.producto), src = c.img;
    box.innerHTML = '<a class="jb-card" href="' + esc(c.url || f.url || "/productos/") + '"><span class="jb-ph"><img ' + (src ? "" : 'class="lg" ') + 'alt="" src="' + esc(src || headLogo()) + '"></span>' +
      '<span class="jb-bd"><span class="jb-top"><i></i>Se lo llevó puesto</span><span class="jb-who"><b>' + esc(c.nombre) + "</b> de " + esc(c.ciudad) + "</span>" +
      '<span class="jb-pr">' + esc(c.producto) + (c.precio ? "<em>" + money(c.precio) + "</em>" : "") + "</span>" +
      '<span class="jb-ft"><i class="jz-ck"></i>Compra verificada</span></span></a><button class="jb-x" type="button" aria-label="Cerrar">×</button><span class="jb-bar"></span>';
    var im = $("img", box);
    im.onerror = function () { im.className = "lg"; im.src = headLogo(); im.onerror = null; };
    $(".jb-x", box).onclick = function () { off = true; clearTimeout(t); box.classList.remove("in"); try { sessionStorage.setItem("jbOff", "1"); } catch (e) {} };
    box.style.setProperty("--t", "6.5s");
    box.classList.remove("in"); void box.offsetWidth; box.classList.add("in");
    t = setTimeout(function () { box.classList.remove("in"); t = setTimeout(show, 9000 + Math.random() * 6000); }, 6500);
  }
  box.addEventListener("mouseenter", function () { clearTimeout(t); });
  box.addEventListener("mouseleave", function () { clearTimeout(t); t = setTimeout(function () { box.classList.remove("in"); t = setTimeout(show, 9000); }, 2500); });
  t = setTimeout(show, 6000);
}

/* ================= NEWSLETTER Y PIE (estilo Franco Moda) ================= */
function footerFx() {
  $$(".newsletter-footer :is(.h1-md,.h2)").forEach(function (n) { if (n.textContent !== "Newsletter") n.textContent = "Newsletter"; });
  $$(".newsletter-footer .font-small").forEach(function (n) { if (n.textContent.trim() !== "Registrate y recibí nuestras ofertas.") n.textContent = "Registrate y recibí nuestras ofertas."; });
  $$(".newsletter-footer .newsletter-form input[type=submit]").forEach(function (n) { if (n.value !== "Enviar") n.value = "Enviar"; });
  var nl = $(".newsletter-footer");
  if (nl && !$("#jfGiant")) {
    var g = el('<div class="jz jf-giant jzo" id="jfGiant"><svg viewBox="0 0 1000 250" role="img" aria-label="Jerez Indumentaria"><text x="0" y="232" textLength="1000" lengthAdjust="spacingAndGlyphs">JEREZ</text></svg></div>');
    nl.before(g);
  }
}

function refresh() { cards(); product(); cart(); footerFx(); }

/* ================= ARRANQUE ================= */
function start() {
  document.head.appendChild(el('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Poppins:wght@400;500;600;700;800&display=swap">'));
  var s = document.createElement("style");
  s.textContent = CSS + (C.logoBlancoArriba ? "html.jz-top .jz-head .logo-img{filter:brightness(0) invert(1)}" : "");
  document.head.appendChild(s);
  bar();
  if (HOME) home();
  refresh();
  popups();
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
