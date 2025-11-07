const $ = (sel) => document.querySelector(sel);
const log = (...a) => console.log("[FrameOdyssey]", ...a);
document.addEventListener("DOMContentLoaded",()=>{
  const y = document.getElementById("year"); if(y) y.textContent = new Date().getFullYear();
  
  // Mobile menu functionality
  const menuToggle = document.getElementById('menuToggle');
  const menu = document.querySelector('.menu');
  
  if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
      menu.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', menu.classList.contains('active'));
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && !menuToggle.contains(e.target) && menu.classList.contains('active')) {
        menu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Close menu when clicking on a link
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
});

// tema
document.getElementById("btnToggleTheme")?.addEventListener("click", ()=>{
  document.body.classList.toggle("theme--light");
});

// alerta
document.getElementById("btnAlerta")?.addEventListener("click", ()=>{
  alert("¡Hola! Gracias por visitar Frame Odyssey.");
});

// filtros productos
const inputQ = document.getElementById("q");
const selBrand = document.getElementById("brand");
const currencySel = document.getElementById("currencySel");
let MONEDA = "DOP";
const TASA_USD = 60;

const productos = [
  {titulo:"Lenovo ThinkPad L15 (Gen 1)", desc:"Ryzen 5 PRO 4650U • 16 GB • SSD 256 GB • Pantalla 16\"", precio:24999, img:"assets/lenovo-l15-gen1.png", badge:"Oferta"},
  {titulo:"Lenovo ThinkPad L15 (Gen 2)", desc:"Intel Core i7-1165G7 • 16 GB • SSD 500 GB • Pantalla 16\"", precio:25999, img:"assets/lenovo-l15-gen2.png", badge:"Nuevo"},
  {titulo:"Dell Latitude 7420 (14\")", desc:"Intel Core i5 11th • 8 GB • SSD 256 GB • Pantalla 14\"", precio:17999, img:"assets/dell-latitude-7420.png"},
  {titulo:"Acer Aspire 3 (16\")", desc:"Ryzen 5 7200U • 16 GB • SSD 1 TB • Pantalla 16\"", precio:29999, img:"assets/acer-aspire-3.png"},
];

function formatMoney(val){ return MONEDA==="USD" ? new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(val/TASA_USD) : new Intl.NumberFormat('es-DO',{style:'currency',currency:'DOP'}).format(val); }
function filtrarProductos(lista){
  const q = (inputQ?.value||"").toLowerCase(); const b = (selBrand?.value||"").toLowerCase();
  return lista.filter(p=>{
    const matchQ = !q || (p.titulo + " " + p.desc).toLowerCase().includes(q);
    const matchB = !b || p.titulo.toLowerCase().includes(b);
    return matchQ && matchB;
  });
}
function renderProductos(){
  const grid = document.getElementById("productGrid"); if(!grid) return;
  const datos = filtrarProductos(productos);
  grid.innerHTML = datos.map((p,i)=>`
  <article class="card product ${p.agotado?'is-out':''}">
    <img class="product__img" src="${p.img||'assets/logo.png'}" alt="${p.titulo}" loading="lazy">
    ${p.badge?`<span class="badge">${p.badge}</span>`:''}
    <h3 class="product__title">${p.titulo}</h3>
    <p class="product__desc">${p.desc}</p>
    <div class="product__price">${formatMoney(p.precio)}</div>
    <button class="btn btn--sm btn-interesa" data-index="${i}" ${p.agotado?'disabled':''}>${p.agotado?'Agotado':'Me interesa'}</button>
  </article>`).join("");
}
renderProductos();
[inputQ, selBrand].forEach(el=> el?.addEventListener("input", renderProductos));
currencySel?.addEventListener("change", e=>{ MONEDA = e.target.value; renderProductos(); });

// filter toggle UI
const btnFilter = document.getElementById("btnFilter");
const filterPanel = document.getElementById("filterPanel");
btnFilter?.addEventListener("click", ()=>{
  const hid = filterPanel?.classList.toggle("hidden");
  btnFilter.setAttribute("aria-expanded", String(!hid));
});
document.addEventListener("click", (e)=>{
  if(!filterPanel || !btnFilter) return;
  const within = filterPanel.contains(e.target) || btnFilter.contains(e.target);
  if(!within){ filterPanel.classList.add("hidden"); btnFilter.setAttribute("aria-expanded","false"); }
});

// Modal contacto productos (ids deben existir en index)
const modal = document.getElementById("contactModal");
const overlay = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");
const modalName = document.getElementById("modalProductName");
const linkWA = document.getElementById("linkWhatsapp");
const linkIG = document.getElementById("linkInstagram");
const linkMail = document.getElementById("linkEmail");
const linkPhone = document.getElementById("linkPhone");

document.addEventListener("click", (e)=>{
  const btn = e.target.closest && e.target.closest(".btn-interesa");
  if(!btn) return;
  const p = productos[Number(btn.dataset.index)]; if(!p) return;
  if(modal && modalName){
    modalName.textContent = p.titulo;
    const texto = encodeURIComponent(`Hola, me interesa: ${p.titulo} (${formatMoney(p.precio)}).`);
    if(linkWA) linkWA.href = `https://wa.me/18293603000?text=${texto}`;
    if(linkIG) linkIG.href = "https://www.instagram.com/frameodysseyofficial";
    if(linkMail) linkMail.href = `mailto:soporte@frameodyssey.com?subject=${encodeURIComponent("Interés en "+p.titulo)}&body=${texto}`;
    if(linkPhone) linkPhone.href = `tel:+18293603000`;
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
  }
});

function cerrarModal(){ if(modal){ modal.classList.add("hidden"); modal.setAttribute("aria-hidden","true"); } }
overlay?.addEventListener("click", cerrarModal);
modalClose?.addEventListener("click", cerrarModal);
document.addEventListener("keydown",(e)=>{ if(e.key==="Escape") cerrarModal(); });

// Reparación reveal
const btnRepararSi = document.getElementById("btnRepararSi");
const repairReveal = document.getElementById("repairReveal");
const repairWA = document.getElementById("repairWA");
btnRepararSi?.addEventListener("click", ()=>{
  if(repairWA) repairWA.href = "https://wa.me/18293603000?text="+encodeURIComponent("Hola, busco reparar mi equipo. ¿Me ayudas?");
  repairReveal?.classList.remove("hidden");
  repairReveal?.setAttribute("aria-hidden", "false");
  repairReveal?.scrollIntoView({behavior:"smooth", block:"center"});
});

// Demo botones (asignación mínima)
document.getElementById("btnTipos")?.addEventListener("click", ()=>{
  const numero=144, cadena="RTX 4050", booleana=true, nulo=null, simbolo=Symbol("benchmark"); let indefinida;
  const arr=[
    {nombre:"numero", valor:numero, tipo:typeof numero},
    {nombre:"cadena", valor:cadena, tipo:typeof cadena},
    {nombre:"booleana", valor:booleana, tipo:typeof booleana},
    {nombre:"nulo", valor:nulo, tipo:nulo===null?"null":typeof nulo},
    {nombre:"simbolo", valor:simbolo.toString(), tipo:typeof simbolo},
    {nombre:"indefinida", valor:indefinida, tipo:typeof indefinida},
  ];
  const out = document.getElementById("tiposSalida"); if(out) out.innerHTML = arr.map(i=>`<div><strong>${i.nombre}</strong>: ${i.valor} <em>(${i.tipo})</em></div>`).join("");
  console.log(arr);
});

// Garantizar autoplay del carrusel
document.addEventListener("DOMContentLoaded", () => {
  const el = document.querySelector('#heroCarousel');
  if (el && typeof bootstrap !== 'undefined' && bootstrap.Carousel) {
    try { new bootstrap.Carousel(el, { interval: 3000, ride: 'carousel', pause: 'hover' }); } catch(e){ console.warn(e); }
  }
});
