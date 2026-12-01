const products = [
  {
    "id": 1,
    "name": "Redmi Note 15 Pro+ 5G",
    "memory": "12/512 GB",
    "camera": "200 MP",
    "specs": "6.83″ AMOLED · 120 Hz · 6500 mAh",
    "price": 6250000,
    "category": "flagship",
    "image": "assets/redmi-01.jpg"
  },
  {
    "id": 2,
    "name": "Redmi Note 15 Pro 5G",
    "memory": "8/256 GB",
    "camera": "200 MP",
    "specs": "AMOLED · 120 Hz · 5110 mAh",
    "price": 4480000,
    "category": "flagship",
    "image": "assets/redmi-02.jpg"
  },
  {
    "id": 3,
    "name": "Redmi Note 15 Pro",
    "memory": "8/256 GB",
    "camera": "200 MP",
    "specs": "AMOLED · 120 Hz · 5500 mAh",
    "price": 3890000,
    "category": "flagship",
    "image": "assets/redmi-03.jpg"
  },
  {
    "id": 4,
    "name": "Redmi Note 15 5G",
    "memory": "8/256 GB",
    "camera": "108 MP",
    "specs": "AMOLED · 120 Hz · 5520 mAh",
    "price": 3290000,
    "category": "note",
    "image": "assets/redmi-04.jpg"
  },
  {
    "id": 5,
    "name": "Redmi Note 15",
    "memory": "8/256 GB",
    "camera": "108 MP",
    "specs": "AMOLED · 120 Hz · 6000 mAh",
    "price": 2890000,
    "category": "note",
    "image": "assets/redmi-05.jpg"
  },
  {
    "id": 6,
    "name": "Redmi 15 5G",
    "memory": "8/256 GB",
    "camera": "50 MP",
    "specs": "6.9″ FHD+ · 144 Hz · 7000 mAh",
    "price": 2790000,
    "category": "classic",
    "image": "assets/redmi-06.jpg"
  },
  {
    "id": 7,
    "name": "Redmi 15",
    "memory": "8/256 GB",
    "camera": "50 MP",
    "specs": "6.9″ FHD+ · 144 Hz · 7000 mAh",
    "price": 2385000,
    "category": "classic",
    "image": "assets/redmi-07.jpg"
  },
  {
    "id": 8,
    "name": "Redmi 15C 5G",
    "memory": "6/128 GB",
    "camera": "50 MP",
    "specs": "6.9″ ekran · 6000 mAh",
    "price": 2150000,
    "category": "classic",
    "image": "assets/redmi-08.jpg"
  },
  {
    "id": 9,
    "name": "Redmi 15C",
    "memory": "6/128 GB",
    "camera": "50 MP",
    "specs": "6.9″ ekran · 6000 mAh",
    "price": 1968000,
    "category": "classic",
    "image": "assets/redmi-09.jpg"
  },
  {
    "id": 10,
    "name": "Redmi Note 14 Pro+ 5G",
    "memory": "8/256 GB",
    "camera": "200 MP",
    "specs": "AMOLED · 120 Hz · 5110 mAh",
    "price": 4499000,
    "category": "flagship",
    "image": "assets/redmi-10.jpg"
  },
  {
    "id": 11,
    "name": "Redmi Note 14 Pro 5G",
    "memory": "8/256 GB",
    "camera": "200 MP",
    "specs": "AMOLED · 120 Hz · 5110 mAh",
    "price": 3990000,
    "category": "flagship",
    "image": "assets/redmi-11.jpg"
  },
  {
    "id": 12,
    "name": "Redmi Note 14 Pro",
    "memory": "8/256 GB",
    "camera": "200 MP",
    "specs": "AMOLED · 120 Hz · 5500 mAh",
    "price": 3701000,
    "category": "flagship",
    "image": "assets/redmi-12.jpg"
  },
  {
    "id": 13,
    "name": "Redmi Note 14 5G",
    "memory": "8/256 GB",
    "camera": "108 MP",
    "specs": "AMOLED · 120 Hz · 5110 mAh",
    "price": 2790000,
    "category": "note",
    "image": "assets/redmi-13.jpg"
  },
  {
    "id": 14,
    "name": "Redmi Note 14",
    "memory": "8/256 GB",
    "camera": "108 MP",
    "specs": "AMOLED · 120 Hz · 5500 mAh",
    "price": 2444200,
    "category": "note",
    "image": "assets/redmi-14.jpg"
  },
  {
    "id": 15,
    "name": "Redmi Note 14S",
    "memory": "8/256 GB",
    "camera": "200 MP",
    "specs": "AMOLED · 120 Hz · 5000 mAh",
    "price": 2990000,
    "category": "note",
    "image": "assets/redmi-15.jpg"
  },
  {
    "id": 16,
    "name": "Redmi 14C",
    "memory": "8/256 GB",
    "camera": "50 MP",
    "specs": "6.88″ · 120 Hz · 5160 mAh",
    "price": 1890000,
    "category": "classic",
    "image": "assets/redmi-16.jpg"
  },
  {
    "id": 17,
    "name": "Redmi 13",
    "memory": "8/256 GB",
    "camera": "108 MP",
    "specs": "6.79″ FHD+ · 90 Hz · 5030 mAh",
    "price": 1790000,
    "category": "classic",
    "image": "assets/redmi-17.jpg"
  },
  {
    "id": 18,
    "name": "Redmi 13C",
    "memory": "6/128 GB",
    "camera": "50 MP",
    "specs": "6.74″ · 90 Hz · 5000 mAh",
    "price": 1490000,
    "category": "classic",
    "image": "assets/redmi-18.jpg"
  },
  {
    "id": 19,
    "name": "Redmi A5",
    "memory": "4/128 GB",
    "camera": "32 MP",
    "specs": "6.88″ · 120 Hz · 5200 mAh",
    "price": 1390000,
    "category": "budget",
    "image": "assets/redmi-19.jpg"
  },
  {
    "id": 20,
    "name": "Redmi 12C",
    "memory": "4/128 GB",
    "camera": "50 MP",
    "specs": "6.71″ · 5000 mAh",
    "price": 1190000,
    "category": "budget",
    "image": "assets/redmi-20.jpg"
  }
];

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");
const sortSelect = document.getElementById("sortSelect");
const visibleCount = document.getElementById("visibleCount");
const emptyState = document.getElementById("emptyState");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const drawerCount = document.getElementById("drawerCount");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

let activeFilter = "all";
let cart = [];

const money = value => new Intl.NumberFormat("uz-UZ").format(value) + " so‘m";

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("uz");
  let shown = products.filter(product => {
    const matchesFilter = activeFilter === "all" || product.category === activeFilter;
    const matchesSearch = `${product.name} ${product.memory} ${product.specs}`.toLocaleLowerCase("uz").includes(query);
    return matchesFilter && matchesSearch;
  });

  if (sortSelect.value === "low") shown.sort((a,b) => a.price - b.price);
  if (sortSelect.value === "high") shown.sort((a,b) => b.price - a.price);
  if (sortSelect.value === "name") shown.sort((a,b) => a.name.localeCompare(b.name, "uz"));

  grid.innerHTML = shown.map(product => `
    <article class="product-card">
      <div class="product-image">
        <span class="product-tag">${product.category === "flagship" ? "PRO SERIYA" : product.category === "budget" ? "HAMYONBOP" : product.category === "note" ? "NOTE SERIYA" : "REDMI SERIYA"}</span>
        <img src="${product.image}" alt="${product.name} smartfoni" loading="lazy">
      </div>
      <div class="product-info">
        <div class="product-meta"><span>REDMI SMARTFON</span><span>№ ${String(product.id).padStart(2,"0")}</span></div>
        <h3>${product.name}</h3>
        <p class="product-spec">${product.specs}</p>
        <div class="spec-pills"><span>${product.memory}</span><span>${product.camera}</span></div>
        <div class="price-row"><strong class="price">${money(product.price)}</strong><button class="add-btn" data-add="${product.id}" aria-label="${product.name} savatga qo‘shish">+</button></div>
      </div>
    </article>
  `).join("");

  visibleCount.textContent = shown.length;
  emptyState.hidden = shown.length !== 0;
  grid.hidden = shown.length === 0;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2300);
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({id, quantity: 1});
  renderCart();
  showToast("Mahsulot savatga qo‘shildi!");
}

function changeQuantity(id, delta) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== id);
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
  showToast("Mahsulot savatdan olib tashlandi");
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  cartCount.textContent = count;
  drawerCount.textContent = `(${count})`;
  cartTotal.textContent = money(total);

  if (!cart.length) {
    cartItems.innerHTML = `<div class="cart-empty"><span>🛒</span><h3>Savatingiz hozircha bo‘sh</h3><p>Yoqtirgan Redmi modelingizni savatga qo‘shing.</p></div>`;
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return "";
    return `<div class="cart-row">
      <img src="${product.image}" alt="${product.name}">
      <div><h4>${product.name}</h4><small>${product.memory} · ${item.quantity} dona</small><strong>${money(product.price * item.quantity)}</strong>
      <div class="quantity-controls"><button data-qty="${product.id}" data-delta="-1" aria-label="Kamaytirish">−</button><span>${item.quantity}</span><button data-qty="${product.id}" data-delta="1" aria-label="Ko‘paytirish">+</button></div></div>
      <button class="remove-item" data-remove="${product.id}" aria-label="O‘chirish">×</button>
    </div>`;
  }).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});
filters.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  filters.querySelectorAll(".filter").forEach(filter => filter.classList.toggle("active", filter === button));
  renderProducts();
});
searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
cartItems.addEventListener("click", event => {
  const qty = event.target.closest("[data-qty]");
  const remove = event.target.closest("[data-remove]");
  if (qty) changeQuantity(Number(qty.dataset.qty), Number(qty.dataset.delta));
  if (remove) removeFromCart(Number(remove.dataset.remove));
});

document.getElementById("cartOpen").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Avval savatga mahsulot qo‘shing");
    return;
  }
  showToast("Bu demo loyiha — haqiqiy buyurtma yuborilmadi.");
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCart();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

renderProducts();
renderCart();
