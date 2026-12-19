// Replace these sample items & prices with your actual inventory
const products = [
  { id: 1, name: "DC Circuit Breaker (MCB)", category: "Protection", spec: "2P 500V DC • 32A • Solar Rated", price: 2400 },
  { id: 2, name: "DC Surge Protection Device (SPD)", category: "Protection", spec: "2P 1000V DC • Type 2 • 40kA", price: 3800 },
  { id: 3, name: "AC Surge Protection Device (SPD)", category: "Protection", spec: "2P 275V AC • 40kA Protection", price: 3200 },
  { id: 4, name: "DC Fuse Holder with Fuse", category: "Protection", spec: "1000V DC • 15A / 20A PV Fuse", price: 1100 },
  { id: 5, name: "Solar DC Cable 4mm² (Red/Black)", category: "Cables", spec: "Tinned Copper • UV Resistant • Per Meter", price: 350 },
  { id: 6, name: "Solar DC Cable 6mm² (Red/Black)", category: "Cables", spec: "Tinned Copper • Double Insulated • Per Meter", price: 520 },
  { id: 7, name: "MC4 Solar Connector Pair", category: "Cables", spec: "IP67 Waterproof • 1000V DC • 30A", price: 450 },
  { id: 8, name: "AC/DC Changeover Switch", category: "Protection", spec: "2P 63A • DIN Rail Mount", price: 2800 },
  { id: 9, name: "Copper Earthing Rod Kit", category: "Earthing", spec: "Pure Copper • Clamp Included • 5 ft", price: 4500 },
  { id: 10, name: "Solar Distribution Box (DB)", category: "Protection", spec: "8-Way IP65 Waterproof Outdoor Enclosure", price: 3600 },
  { id: 11, name: "Hybrid Solar Inverter 5kW", category: "Inverters", spec: "48V • Dual MPPT • Wi-Fi Monitoring", price: 165000 },
  { id: 12, name: "Aluminum L-Foot Roof Mounting Kit", category: "Earthing", spec: "Anodized • Stainless Fasteners", price: 650 }
];

let currentCategory = "All";
let cart = [];

function renderProducts() {
  const grid = document.getElementById("product-grid");
  const query = document.getElementById("search-input").value.toLowerCase();

  const filtered = products.filter(p => {
    const matchCategory = currentCategory === "All" || p.category === currentCategory;
    const matchSearch = p.name.toLowerCase().includes(query) || p.spec.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div>
        <div class="product-meta">
          <span class="badge-cat">${p.category}</span>
          <span class="badge-stock">● In Stock</span>
        </div>
        <h3>${p.name}</h3>
        <p class="product-spec">${p.spec}</p>
      </div>
      <div class="product-bottom">
        <span class="product-price">PKR ${p.price.toLocaleString()}</span>
        <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>
  `).join("");
}

function filterCategory(category, btnElement) {
  currentCategory = category;
  document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
  btnElement.classList.add("active");
  renderProducts();
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const itemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalAmount = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

  countEl.innerText = totalCount;
  totalEl.innerText = `PKR ${totalAmount.toLocaleString()}`;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="empty-cart-msg">Your cart is currently empty.</p>`;
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span>PKR ${(item.price * item.qty).toLocaleString()}</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

function toggleCart() {
  document.getElementById("cart-drawer").classList.toggle("open");
  document.getElementById("cart-overlay").classList.toggle("open");
}

function checkoutWhatsApp() {
  if (cart.length === 0) {
    alert("Please add at least one item to your cart first.");
    return;
  }

  const name = document.getElementById("customer-name").value.trim() || "Not provided";
  const city = document.getElementById("customer-city").value.trim() || "Not provided";
  const totalAmount = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

  let message = `*New Order - AB-Ziq Traders Store*%0A`;
  message += `*Name:* ${encodeURIComponent(name)}%0A`;
  message += `*Location:* ${encodeURIComponent(city)}%0A%0A`;
  message += `*Order Items:*%0A`;

  cart.forEach(item => {
    message += `• ${item.qty}x ${encodeURIComponent(item.name)} — PKR ${(item.price * item.qty).toLocaleString()}%0A`;
  });

  message += `%0A*Estimated Total:* PKR ${totalAmount.toLocaleString()}`;

  window.open(`https://wa.me/923249433209?text=${message}`, "_blank");
}

// Initial render
renderProducts();