/* ============================================================
   SHOPEASY — script.js
   Shared across every page: product catalog, cart, wishlist,
   search, filter/sort, cart drawer, mobile nav, notifications,
   scroll reveals, counters, form validation.
   ============================================================ */

/* ---------- PRODUCT CATALOG ---------- */
const PRODUCTS = [
  { id: 1, name: "Aria Pro Laptop 14\"", category: "Electronics", price: 54999, oldPrice: 69999, rating: 4.8, reviews: 214,
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
    thumbs: ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=400&q=80"],
    desc: "A featherlight 14-inch laptop built for all-day work and play, with a razor-sharp display and all-day battery life.",
    colors:["#1C2431","#C7CCD4"], sizes:["8GB/256GB","16GB/512GB","16GB/1TB"] },
  { id: 2, name: "Pulse Wireless Headphones", category: "Electronics", price: 2499, oldPrice: 4999, rating: 4.8, reviews: 356,
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    thumbs: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=400&q=80"],
    desc: "Immersive over-ear sound with active noise cancellation and a 40-hour battery, wrapped in soft memory-foam cushions.",
    colors:["#1C2431","#E8600A","#FAF7F1"], sizes:[] },
  { id: 3, name: "Nova X Smartphone", category: "Mobiles", price: 24999, oldPrice: 32999, rating: 4.6, reviews: 512,
    img: "https://93mobiles.com/wp-content/uploads/2026/03/610Sug7kIML._SL1500_-2.jpg",
    thumbs: ["https://www.fonezone.ae/cdn/shop/articles/e38a5d16683d8b23efbc67b9b708eefc_2cbe06d0-9ffc-4596-bb7c-9339816f2cf5.png?v=1778229593","https://akm-img-a-in.tosshub.com/indiatoday/images/story/202202/samsung-galaxy-s22-s22plus.jpg?size=690:388","https://i5.walmartimages.com/asr/10116a9f-6177-475b-a0e3-1e369b96b972.cfb5f9a97d4d53f7a60998bf3b5321aa.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF"],
    desc: "A pro-grade triple camera system, edge-to-edge display, and a battery that easily lasts two days.",
    colors:["#1C2431","#5B6577","#E8600A"], sizes:["128GB","256GB"] },
  { id: 4, name: "Trail Runner Sneakers", category: "Footwear", price: 2999, oldPrice: 4499, rating: 4.7, reviews: 189,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    thumbs: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=400&q=80"],
    desc: "Breathable knit uppers and a responsive cushioned sole, built for morning runs and everyday miles.",
    colors:["#1C2431","#E8600A","#2E9E63"], sizes:["UK 6","UK 7","UK 8","UK 9","UK 10"] },
  { id: 5, name: "Chrono Steel Watch", category: "Watches", price: 5499, oldPrice: 8999, rating: 4.9, reviews: 274,
    img: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
    thumbs: ["https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1548171915-e79a380a2a4b?auto=format&fit=crop&w=400&q=80"],
    desc: "A brushed stainless steel case with sapphire crystal glass — understated, precise, and built to outlast trends.",
    colors:["#1C2431","#C7A15A"], sizes:[] },
  { id: 6, name: "Everyday Crew Tee", category: "Clothing", price: 799, oldPrice: 1299, rating: 4.5, reviews: 431,
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    thumbs: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=400&q=80"],
    desc: "100% combed cotton, pre-shrunk and garment-dyed for a soft worn-in feel from day one.",
    colors:["#1C2431","#FAF7F1","#E8600A","#2E9E63"], sizes:["S","M","L","XL","XXL"] },
  { id: 7, name: "Voyage Travel Backpack", category: "Accessories", price: 1899, oldPrice: 2999, rating: 4.7, reviews: 162,
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    thumbs: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1524498376395-1e3b74b23a97?auto=format&fit=crop&w=400&q=80"],
    desc: "Water-resistant 30L shell with a padded laptop sleeve and a back panel built for long travel days.",
    colors:["#1C2431","#5B6577"], sizes:[] },
  { id: 8, name: "HIVE 65 Mechanical Keyboard", category: "Gaming", price: 3499, oldPrice: 5299, rating: 4.8, reviews: 298,
    img: "https://kreo-tech.com/cdn/shop/files/Frame_10000ds09001.png?v=1782725132&width=1000",
    thumbs: ["https://kreo-tech.com/cdn/shop/files/Frame_1000007354.png?v=1773953930&width=1200","https://rkgamingstore.com/cdn/shop/articles/full-size-mechanical-keyboard-buying-guide_6_257d7b4f-91a1-4f2f-b1d2-2c296015adb1.png?v=1784711874","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt0-VwgUv7n57cI8f7h4ceXbZ6aa-v6qoHUJ-HbwI_29Xon9rKGDzeRpM&s=10"],
    desc: "Hot-swappable switches, per-key RGB, and a CNC-machined aluminium frame for tournament-grade feel.",
    colors:["#1C2431","#E8600A"], sizes:[] },
  { id: 9, name: "Hearth Table Lamp", category: "Home", price: 1499, oldPrice: 2199, rating: 4.6, reviews: 97,
    img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    thumbs: ["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1524634126442-357e0eac3c14?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=400&q=80"],
    desc: "A warm ceramic base with a linen shade — soft ambient light for reading corners and quiet evenings.",
    colors:["#FAF7F1","#1C2431"], sizes:[] },
  { id: 10, name: "Orbit Wireless Mouse", category: "Electronics", price: 999, oldPrice: 1599, rating: 4.4, reviews: 203,
    img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
    thumbs: ["https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1585792180666-f7347c490ee2?auto=format&fit=crop&w=400&q=80"],
    desc: "A silent-click ergonomic mouse with a 3-month battery life and a precision optical sensor.",
    colors:["#1C2431","#FAF7F1"], sizes:[] },
  { id: 11, name: "Denim Utility Jacket", category: "Clothing", price: 2299, oldPrice: 3499, rating: 4.7, reviews: 148,
    img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    thumbs: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=400&q=80"],
    desc: "Heavyweight washed denim with brass hardware — a jacket that gets better with every wear.",
    colors:["#3B4A63","#1C2431"], sizes:["S","M","L","XL"] },
  { id: 12, name: "Grip Pro Running Shoes", category: "Footwear", price: 3299, oldPrice: 4999, rating: 4.5, reviews: 176,
    img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80",
    thumbs: ["https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80"],
    desc: "Dual-density foam midsole and an aggressive rubber outsole built for wet trails and city streets alike.",
    colors:["#1C2431","#2E9E63"], sizes:["UK 6","UK 7","UK 8","UK 9"] },
];

const CATEGORIES = [
  { name:"Electronics", icon:"💻", img:"https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=600&q=80" },
  { name:"Clothing", icon:"👕", img:"https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80" },
  { name:"Accessories", icon:"🎒", img:"https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=600&q=80" },
  { name:"Footwear", icon:"👟", img:"https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80" },
  { name:"Mobiles", icon:"📱", img:"https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=600&q=80" },
  { name:"Watches", icon:"⌚", img:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80" },
  { name:"Home", icon:"🏠", img:"https://images.unsplash.com/photo-1524634126442-357e0eac3c14?auto=format&fit=crop&w=600&q=80" },
  { name:"Gaming", icon:"🎮", img:"https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=600&q=80" },
];

/* ---------- IMAGE FALLBACK ----------
   Catches load errors for every <img> on the page (including images
   injected later via innerHTML) and swaps in a branded placeholder,
   so a dead photo URL never shows a broken-image icon. */
document.addEventListener("error", function(e){
  const el = e.target;
  if(el.tagName === "IMG" && !el.dataset.fallbackApplied){
    el.dataset.fallbackApplied = "1";
    const label = encodeURIComponent((el.alt || "ShopEasy").slice(0, 24));
    el.src = `https://placehold.co/800x800/F1EADD/E8600A?font=roboto&text=${label}`;
  }
}, true);

function countInCategory(cat){ return PRODUCTS.filter(p => p.category === cat).length; }
function fmt(n){ return "₹" + n.toLocaleString("en-IN"); }
function discountPct(price, old){ return Math.round(((old - price) / old) * 100); }
function starString(rating){
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

/* ---------- STORAGE HELPERS ---------- */
const Store = {
  getCart(){ try{ return JSON.parse(localStorage.getItem("shopeasy_cart")) || []; }catch(e){ return []; } },
  setCart(c){ localStorage.setItem("shopeasy_cart", JSON.stringify(c)); },
  getWishlist(){ try{ return JSON.parse(localStorage.getItem("shopeasy_wishlist")) || []; }catch(e){ return []; } },
  setWishlist(w){ localStorage.setItem("shopeasy_wishlist", JSON.stringify(w)); }
};

/* ---------- CART LOGIC ---------- */
function addToCart(id, qty=1){
  const cart = Store.getCart();
  const existing = cart.find(i => i.id === id);
  if(existing){ existing.qty += qty; } else { cart.push({ id, qty }); }
  Store.setCart(cart);
  refreshCartUI();
  const p = PRODUCTS.find(p => p.id === id);
  showToast(`${p ? p.name : "Product"} added to cart!`);
}
function removeFromCart(id){
  let cart = Store.getCart().filter(i => i.id !== id);
  Store.setCart(cart);
  refreshCartUI();
}
function changeQty(id, delta){
  let cart = Store.getCart();
  const item = cart.find(i => i.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){ cart = cart.filter(i => i.id !== id); }
  Store.setCart(cart);
  refreshCartUI();
}
function cartTotals(){
  const cart = Store.getCart();
  let subtotal = 0, originalTotal = 0, count = 0;
  cart.forEach(i => {
    const p = PRODUCTS.find(p => p.id === i.id);
    if(!p) return;
    subtotal += p.price * i.qty;
    originalTotal += p.oldPrice * i.qty;
    count += i.qty;
  });
  const discount = originalTotal - subtotal;
  const delivery = subtotal > 999 || subtotal === 0 ? 0 : 79;
  const total = subtotal + delivery;
  return { subtotal, discount, delivery, total, count };
}

/* ---------- WISHLIST LOGIC ---------- */
function toggleWishlist(id){
  let w = Store.getWishlist();
  if(w.includes(id)){ w = w.filter(x => x !== id); showToast("Removed from wishlist"); }
  else { w.push(id); showToast("Added to wishlist ❤"); }
  Store.setWishlist(w);
  refreshCartUI();
  document.querySelectorAll(`.pc-wish[data-id="${id}"]`).forEach(btn => btn.classList.toggle("active", w.includes(id)));
}

/* ---------- HEADER COUNTS ---------- */
function refreshCartUI(){
  const { count } = cartTotals();
  const wCount = Store.getWishlist().length;
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
  document.querySelectorAll(".wish-count").forEach(el => el.textContent = wCount);
  renderCartDrawer();
  if(document.querySelector(".cart-page-grid")) renderCartPage();
}

/* ---------- TOAST NOTIFICATIONS ---------- */
function showToast(msg){
  let wrap = document.querySelector(".toast-wrap");
  if(!wrap){ wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `<span class="dot"></span>${msg}`;
  wrap.appendChild(t);
  setTimeout(() => t.remove(), 2800);
}

/* ---------- PRODUCT CARD RENDER ---------- */
function productCardHTML(p){
  const wishlist = Store.getWishlist();
  const isWished = wishlist.includes(p.id);
  const pct = discountPct(p.price, p.oldPrice);
  return `
  <div class="product-card reveal in">
    <div class="pc-media">
      <span class="price-tag pc-badge">${pct}% OFF</span>
      <button class="pc-wish ${isWished ? "active" : ""}" data-id="${p.id}" onclick="toggleWishlist(${p.id})" aria-label="Toggle wishlist">${isWished ? "♥" : "♡"}</button>
      <a href="${location.pathname.includes("/pages/") ? "" : "pages/"}product-details.html?id=${p.id}">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </a>
      <div class="pc-quick">Quick view</div>
    </div>
    <div class="pc-body">
      <span class="pc-cat">${p.category}</span>
      <a href="${location.pathname.includes("/pages/") ? "" : "pages/"}product-details.html?id=${p.id}"><h4 class="pc-name">${p.name}</h4></a>
      <div class="pc-rating"><span class="stars">${starString(p.rating)}</span> ${p.rating} <span>(${p.reviews})</span></div>
      <div class="pc-price-row"><span class="pc-price">${fmt(p.price)}</span><span class="pc-old">${fmt(p.oldPrice)}</span></div>
      <div class="pc-actions">
        <button class="btn btn-primary" onclick="addToCart(${p.id})">Add to Cart</button>
        <a class="btn btn-outline" href="${location.pathname.includes("/pages/") ? "" : "pages/"}product-details.html?id=${p.id}" aria-label="View details">↗</a>
      </div>
    </div>
  </div>`;
}

function renderProductGrid(container, list){
  if(!container) return;
  if(list.length === 0){
    container.innerHTML = `<div class="results-empty" style="grid-column:1/-1"><div class="big">🔍</div><h3>No products found.</h3><p>Try searching for something else.</p></div>`;
    return;
  }
  container.innerHTML = list.map(productCardHTML).join("");
}

/* ---------- CART DRAWER RENDER ---------- */
function renderCartDrawer(){
  const itemsEl = document.querySelector(".cd-items");
  const summaryEl = document.querySelector(".cd-summary");
  if(!itemsEl) return;
  const cart = Store.getCart();
  if(cart.length === 0){
    itemsEl.innerHTML = `<div class="cd-empty"><div class="big">🛒</div><p>Your cart is empty.</p></div>`;
    if(summaryEl) summaryEl.style.display = "none";
    return;
  }
  if(summaryEl) summaryEl.style.display = "block";
  itemsEl.innerHTML = cart.map(i => {
    const p = PRODUCTS.find(p => p.id === i.id);
    if(!p) return "";
    return `
    <div class="cd-item">
      <img src="${p.img}" alt="${p.name}">
      <div style="flex:1">
        <div class="ci-name">${p.name}</div>
        <div class="ci-cat">${p.category}</div>
        <div class="ci-row">
          <div class="qty-ctrl">
            <button onclick="changeQty(${p.id},-1)" aria-label="Decrease quantity">−</button>
            <span>${i.qty}</span>
            <button onclick="changeQty(${p.id},1)" aria-label="Increase quantity">+</button>
          </div>
          <span class="ci-price">${fmt(p.price * i.qty)}</span>
        </div>
        <div class="ci-remove" role="button" onclick="removeFromCart(${p.id})">Remove</div>
      </div>
    </div>`;
  }).join("");
  const t = cartTotals();
  if(summaryEl){
    summaryEl.innerHTML = `
      <div class="cd-row"><span>Subtotal</span><span>${fmt(t.subtotal)}</span></div>
      <div class="cd-row"><span>Discount</span><span>−${fmt(t.discount)}</span></div>
      <div class="cd-row"><span>Delivery</span><span>${t.delivery === 0 ? "FREE" : fmt(t.delivery)}</span></div>
      <div class="cd-row total"><span>Total</span><span>${fmt(t.total)}</span></div>
      <div class="cd-actions">
        <a href="${location.pathname.includes("/pages/") ? "" : "pages/"}cart.html" class="btn btn-outline btn-block">View Cart</a>
        <a href="${location.pathname.includes("/pages/") ? "" : "pages/"}checkout.html" class="btn btn-primary btn-block">Checkout</a>
      </div>`;
  }
}

function openCartDrawer(){ document.querySelector(".cart-drawer")?.classList.add("open"); document.querySelector(".scrim")?.classList.add("show"); }
function closeCartDrawer(){ document.querySelector(".cart-drawer")?.classList.remove("open"); document.querySelector(".scrim")?.classList.remove("show"); }

/* ---------- CART PAGE RENDER ---------- */
function renderCartPage(){
  const tableEl = document.getElementById("cartTableBody");
  if(!tableEl) return;
  const cart = Store.getCart();
  if(cart.length === 0){
    tableEl.innerHTML = `<div class="cd-empty"><div class="big">🛒</div><h3>Your cart is empty</h3><p>Looks like you haven't added anything yet.</p><a href="../index.html" class="btn btn-primary" style="margin-top:16px">Continue Shopping</a></div>`;
  } else {
    tableEl.innerHTML = `
      <div class="ct-row head"><span>Product</span><span>Price</span><span>Quantity</span><span class="ct-total-col">Total</span><span></span></div>
      ${cart.map(i => {
        const p = PRODUCTS.find(p => p.id === i.id);
        if(!p) return "";
        return `<div class="ct-row">
          <div class="ct-prod"><img src="${p.img}" alt="${p.name}"><div><div class="ci-name">${p.name}</div><div class="ci-cat">${p.category}</div></div></div>
          <span class="ct-hide-mobile">${fmt(p.price)}</span>
          <div class="qty-ctrl"><button onclick="changeQty(${p.id},-1)">−</button><span>${i.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div>
          <span class="ct-total-col">${fmt(p.price * i.qty)}</span>
          <span class="ct-remove" role="button" onclick="removeFromCart(${p.id})" aria-label="Remove">✕</span>
        </div>`;
      }).join("")}
    `;
  }
  const t = cartTotals();
  const summary = document.getElementById("cartSummaryBody");
  if(summary){
    summary.innerHTML = `
      <div class="cd-row"><span>Subtotal</span><span>${fmt(t.subtotal)}</span></div>
      <div class="cd-row"><span>Discount</span><span>−${fmt(t.discount)}</span></div>
      <div class="cd-row"><span>Delivery</span><span>${t.delivery === 0 ? "FREE" : fmt(t.delivery)}</span></div>
      <div class="cd-row total"><span>Total</span><span>${fmt(t.total)}</span></div>
      ${cart.length === 0
        ? `<button class="btn btn-primary btn-block" disabled>Proceed to Checkout</button>`
        : `<a href="checkout.html" class="btn btn-primary btn-block">Proceed to Checkout</a>`}
    `;
  }
}

/* ---------- CHECKOUT PAGE ---------- */
function renderCheckoutSummary(){
  const el = document.getElementById("checkoutSummary");
  if(!el) return;
  const cart = Store.getCart();
  const payBtn = document.getElementById("placeOrderBtn");
  if(cart.length === 0){
    el.innerHTML = `<div class="cd-empty"><div class="big">🛒</div><p>Your cart is empty.</p><a href="products.html" class="btn btn-primary" style="margin-top:14px">Browse Products</a></div>`;
    if(payBtn) payBtn.disabled = true;
    return;
  }
  if(payBtn) payBtn.disabled = false;
  const t = cartTotals();
  el.innerHTML = `
    ${cart.map(i => {
      const p = PRODUCTS.find(p => p.id === i.id);
      if(!p) return "";
      return `<div class="cd-item"><img src="${p.img}" alt="${p.name}"><div style="flex:1"><div class="ci-name">${p.name}</div><div class="ci-cat">${p.category} · Qty ${i.qty}</div></div><span class="ci-price">${fmt(p.price * i.qty)}</span></div>`;
    }).join("")}
    <div class="cd-row" style="margin-top:14px;"><span>Subtotal</span><span>${fmt(t.subtotal)}</span></div>
    <div class="cd-row"><span>Discount</span><span>−${fmt(t.discount)}</span></div>
    <div class="cd-row"><span>Delivery</span><span>${t.delivery === 0 ? "FREE" : fmt(t.delivery)}</span></div>
    <div class="cd-row total"><span>Total</span><span>${fmt(t.total)}</span></div>
  `;
}

function initCheckoutForm(){
  const form = document.getElementById("checkoutForm");
  if(!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const cart = Store.getCart();
    if(cart.length === 0){ showToast("Your cart is empty"); return; }
    let valid = true;
    ["co-name", "co-address", "co-city", "co-pincode", "co-phone"].forEach(id => {
      const f = document.getElementById(id);
      f.closest(".field").classList.remove("invalid");
      if(!f.value.trim()){ f.closest(".field").classList.add("invalid"); valid = false; }
    });
    if(!valid){ showToast("Please fill in all required fields"); return; }
    const orderNum = "SE" + Math.floor(100000 + Math.random() * 900000);
    Store.setCart([]);
    refreshCartUI();
    document.getElementById("checkoutFormWrap").style.display = "none";
    document.getElementById("checkoutSuccess").style.display = "block";
    document.getElementById("orderNumber").textContent = orderNum;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- AUTH (localStorage-based, front-end only) ---------- */
const AuthStore = {
  getUser(){ try{ return JSON.parse(localStorage.getItem("shopeasy_user")); }catch(e){ return null; } },
  setUser(u){ localStorage.setItem("shopeasy_user", JSON.stringify(u)); },
  clearUser(){ localStorage.removeItem("shopeasy_user"); }
};

function initAccountUI(){
  document.querySelectorAll(".account-wrap").forEach(wrap => {
    const btn = wrap.querySelector(".account-btn");
    const menu = wrap.querySelector(".account-menu");
    if(!btn || !menu) return;
    const user = AuthStore.getUser();
    const prefix = location.pathname.includes("/pages/") ? "" : "pages/";
    const hasModal = !!document.getElementById("loginModal");

    if(user){
      btn.innerHTML = `<span class="account-avatar-fill">${user.name.trim().charAt(0).toUpperCase() || "U"}</span>`;
      menu.innerHTML = `
        <div class="au-name">${user.name}</div>
        <div class="au-email">${user.email}</div>
        <a href="${prefix}products.html?wishlist=1">My Wishlist</a>
        <a href="${prefix}cart.html">My Cart</a>
        <a href="${prefix}products.html">Order History</a>
        <div class="au-divider"></div>
        <button type="button" id="logoutBtn">Log Out</button>
      `;
    } else {
      btn.textContent = "👤";
      menu.innerHTML = hasModal
        ? `<a href="#" data-open-login="login">Log In</a><a href="#" data-open-login="signup">Create Account</a>`
        : `<a href="${prefix}login.html">Log In</a><a href="${prefix}login.html?mode=signup">Create Account</a>`;
      menu.querySelectorAll("[data-open-login]").forEach(a => {
        a.addEventListener("click", (e) => { e.preventDefault(); menu.classList.remove("open"); openLoginModal(a.dataset.openLogin); });
      });
    }

    btn.onclick = (e) => {
      e.preventDefault(); e.stopPropagation();
      document.querySelectorAll(".account-menu.open").forEach(m => { if(m !== menu) m.classList.remove("open"); });
      menu.classList.toggle("open");
    };
    menu.querySelector("#logoutBtn")?.addEventListener("click", () => {
      AuthStore.clearUser();
      showToast("Logged out successfully");
      menu.classList.remove("open");
      initAccountUI();
    });
  });
}
document.addEventListener("click", () => document.querySelectorAll(".account-menu.open").forEach(m => m.classList.remove("open")));

/* ---------- LOGIN MODAL (pop-up on the front page) ---------- */
function openLoginModal(tab){
  const modal = document.getElementById("loginModal");
  if(!modal) return;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  setModalAuthTab(tab || "login");
}
function closeLoginModal(){
  const modal = document.getElementById("loginModal");
  if(!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
}
function setModalAuthTab(tab){
  const modal = document.getElementById("loginModal");
  if(!modal) return;
  modal.querySelectorAll(".auth-tabs button").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  document.getElementById("lm-panel-login")?.classList.toggle("active", tab === "login");
  document.getElementById("lm-panel-signup")?.classList.toggle("active", tab === "signup");
  const foot = document.getElementById("lmAuthFoot");
  if(foot){
    foot.innerHTML = tab === "login"
      ? `New here? <a href="#" data-switch="signup">Create an account</a>`
      : `Already have an account? <a href="#" data-switch="login">Log in</a>`;
    foot.querySelector("a").addEventListener("click", (e) => { e.preventDefault(); setModalAuthTab(e.target.dataset.switch); });
  }
}

function initLoginModal(){
  const modal = document.getElementById("loginModal");
  if(!modal) return;

  modal.querySelector(".login-modal-close")?.addEventListener("click", closeLoginModal);
  modal.addEventListener("click", (e) => { if(e.target === modal) closeLoginModal(); });
  document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeLoginModal(); });
  modal.querySelectorAll(".auth-tabs button").forEach(b => b.addEventListener("click", () => setModalAuthTab(b.dataset.tab)));
  setModalAuthTab("login");

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  document.getElementById("lmLoginForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("lm-li-email");
    const password = document.getElementById("lm-li-password");
    [email, password].forEach(f => f.closest(".field").classList.remove("invalid"));
    let valid = true;
    if(!emailRe.test(email.value.trim())){ email.closest(".field").classList.add("invalid"); valid = false; }
    if(!password.value.trim()){ password.closest(".field").classList.add("invalid"); valid = false; }
    const msg = document.getElementById("lmLoginMsg");
    if(!valid){ msg.textContent = "Please fix the highlighted fields."; msg.className = "form-msg show err"; return; }
    const name = email.value.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
    AuthStore.setUser({ name, email: email.value.trim() });
    msg.textContent = "Logged in!";
    msg.className = "form-msg show ok";
    showToast(`Welcome back, ${name}!`);
    initAccountUI();
    e.target.reset();
    setTimeout(closeLoginModal, 600);
  });

  document.getElementById("lmSignupForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("lm-su-name");
    const email = document.getElementById("lm-su-email");
    const pass = document.getElementById("lm-su-password");
    const confirm = document.getElementById("lm-su-confirm");
    [name, email, pass, confirm].forEach(f => f.closest(".field").classList.remove("invalid"));
    let valid = true;
    if(!name.value.trim()){ name.closest(".field").classList.add("invalid"); valid = false; }
    if(!emailRe.test(email.value.trim())){ email.closest(".field").classList.add("invalid"); valid = false; }
    if(pass.value.length < 6){ pass.closest(".field").classList.add("invalid"); valid = false; }
    if(confirm.value !== pass.value || !confirm.value){ confirm.closest(".field").classList.add("invalid"); valid = false; }
    const msg = document.getElementById("lmSignupMsg");
    if(!valid){ msg.textContent = "Please fix the highlighted fields."; msg.className = "form-msg show err"; return; }
    AuthStore.setUser({ name: name.value.trim(), email: email.value.trim() });
    msg.textContent = "Account created!";
    msg.className = "form-msg show ok";
    showToast(`Welcome to ShopEasy, ${name.value.trim().split(" ")[0]}!`);
    initAccountUI();
    e.target.reset();
    setTimeout(closeLoginModal, 600);
  });
}

/* ---------- HEADER / NAV BEHAVIOR ---------- */
function initHeader(){
  const header = document.querySelector(".site-header");
  if(header){
    window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 12));
  }
  document.querySelector(".hamburger")?.addEventListener("click", () => {
    document.querySelector(".mobile-drawer")?.classList.add("open");
    document.querySelector(".scrim")?.classList.add("show");
  });
  document.querySelector(".mobile-drawer .close-btn")?.addEventListener("click", closeAllOverlays);
  document.querySelector(".scrim")?.addEventListener("click", closeAllOverlays);
  document.querySelector(".search-toggle")?.addEventListener("click", () => {
    document.querySelector(".search-flyout")?.classList.toggle("open");
    document.querySelector(".search-flyout input")?.focus();
  });
  document.querySelector(".cart-toggle")?.addEventListener("click", (e) => { e.preventDefault(); openCartDrawer(); });
  document.querySelector(".cd-head .close-btn")?.addEventListener("click", closeCartDrawer);

  document.querySelectorAll(".search-flyout form, .hero-search-form, .navsearch-form").forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = form.querySelector("input").value.trim();
      const base = location.pathname.includes("/pages/") ? "products.html" : "pages/products.html";
      window.location.href = `${base}?q=${encodeURIComponent(q)}`;
    });
  });
}
function closeAllOverlays(){
  document.querySelector(".mobile-drawer")?.classList.remove("open");
  document.querySelector(".cart-drawer")?.classList.remove("open");
  document.querySelector(".scrim")?.classList.remove("show");
}

/* ---------- SCROLL REVEAL ---------- */
function initReveal(){
  const items = document.querySelectorAll(".reveal");
  if(!("IntersectionObserver" in window)){ items.forEach(i => i.classList.add("in")); return; }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); obs.unobserve(e.target); } });
  }, { threshold: 0.15 });
  items.forEach(i => obs.observe(i));
}

/* ---------- COUNTERS ---------- */
function initCounters(){
  const counters = document.querySelectorAll("[data-counter]");
  if(counters.length === 0) return;
  const animate = (el) => {
    const target = parseFloat(el.dataset.counter);
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();
    function tick(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = (target * eased);
      el.textContent = (target % 1 === 0 ? Math.floor(value) : value.toFixed(1)) + suffix;
      if(progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ animate(e.target); obs.unobserve(e.target); } });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

/* ---------- NEWSLETTER ---------- */
function initNewsletter(){
  const form = document.getElementById("newsletterForm");
  if(!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input");
    const msg = document.getElementById("nlMsg");
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(emailRe.test(input.value.trim())){
      msg.textContent = "Thank you for subscribing! 🎉";
      input.value = "";
    } else {
      msg.textContent = "Please enter a valid email address.";
    }
  });
}

/* ---------- CONTACT FORM ---------- */
function initContactForm(){
  const form = document.getElementById("contactForm");
  if(!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    const name = form.querySelector("#cf-name");
    const email = form.querySelector("#cf-email");
    const message = form.querySelector("#cf-message");
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    [name, email, message].forEach(f => f.closest(".field").classList.remove("invalid"));
    if(!name.value.trim()){ name.closest(".field").classList.add("invalid"); valid = false; }
    if(!emailRe.test(email.value.trim())){ email.closest(".field").classList.add("invalid"); valid = false; }
    if(!message.value.trim()){ message.closest(".field").classList.add("invalid"); valid = false; }
    const msgBox = document.getElementById("formMsg");
    if(valid){
      msgBox.textContent = "Message sent! Our team will get back to you within 24 hours.";
      msgBox.className = "form-msg show ok";
      form.reset();
    } else {
      msgBox.textContent = "Please fix the highlighted fields and try again.";
      msgBox.className = "form-msg show err";
    }
  });
}

/* ---------- CATEGORY GRID RENDER (used on index + categories page) ---------- */
function renderCategoryGrid(container, linkPrefix){
  if(!container) return;
  container.innerHTML = CATEGORIES.map(c => `
    <a class="cat-card reveal in" href="${linkPrefix}products.html?cat=${encodeURIComponent(c.name)}">
      <img src="${c.img}" alt="${c.name}" loading="lazy">
      <span class="cat-shop">Shop Now →</span>
      <div class="cat-info">
        <h4>${c.icon} ${c.name}</h4>
        <span>${countInCategory(c.name)} products</span>
      </div>
    </a>
  `).join("");
}

/* ---------- INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  refreshCartUI();
  initAccountUI();
  initReveal();
  initCounters();
  initNewsletter();
  initContactForm();
  renderCheckoutSummary();
  initCheckoutForm();
  initLoginModal();
  document.querySelectorAll(".pc-wish[data-id]").forEach(btn => {
    if(Store.getWishlist().includes(parseInt(btn.dataset.id))) btn.classList.add("active");
  });
  document.getElementById("year") && (document.getElementById("year").textContent = new Date().getFullYear());
});
