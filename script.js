// =========================================
// 1. DATA KATALOG SEPATU (GAMBAR ASLI)
// =========================================
const PRODUCTS = [
  {
    id: 1,
    name: "AeroGlide Crimson Runner",
    category: "Running",
    price: 899000,
    rating: 4.9,
    sizes: [39, 40, 41, 42, 43, 44],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    description:
      "Sepatu lari ultra-ringan dengan bantalan responsif dan upper mesh breathable untuk kecepatan maksimal."
  },
  {
    id: 2,
    name: "Urban Suede Classic Tan",
    category: "Sneakers",
    price: 749000,
    rating: 4.8,
    sizes: [39, 40, 41, 42, 43],
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
    description:
      "Sneakers kasual berbahan suede premium dengan sol karet anti-slip yang cocok untuk gaya harian."
  },
  {
    id: 3,
    name: "Velocity White Blaze",
    category: "Running",
    price: 950000,
    rating: 4.9,
    sizes: [40, 41, 42, 43, 44],
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
    description:
      "Dirancang untuk lari jarak jauh dengan teknologi penyerap benturan ganda dan stabilitas tumit."
  },
  {
    id: 4,
    name: "CloudStep Pastel Air",
    category: "Sneakers",
    price: 825000,
    rating: 4.7,
    sizes: [38, 39, 40, 41, 42],
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    description:
      "Siluet ikonik dengan kombinasi warna pastel modern dan insole empuk untuk kenyamanan sepanjang hari."
  },
  {
    id: 5,
    name: "VoltTrack Neon Sprint",
    category: "Running",
    price: 920000,
    rating: 4.8,
    sizes: [40, 41, 42, 43],
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80",
    description:
      "Sepatu training dan lari berdaya cengkeram tinggi dengan aksen neon yang sporty dan modern."
  },
  {
    id: 6,
    name: "StreetDeck Canvas Crimson",
    category: "Sneakers",
    price: 620000,
    rating: 4.6,
    sizes: [39, 40, 41, 42, 43],
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    description:
      "Sneakers kanvas klasik berpotongan low-top yang fleksibel, awet, dan mudah dipadukan dengan outfit apa pun."
  },
  {
    id: 7,
    name: "Heritage Leather Oxford",
    category: "Formal & Boots",
    price: 1150000,
    rating: 4.9,
    sizes: [40, 41, 42, 43, 44],
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=80",
    description:
      "Sepatu kulit asli dengan jahitan presisi tinggi untuk tampilan elegan di acara formal maupun kantor."
  },
  {
    id: 8,
    name: "TimberCraft Ankle Boots",
    category: "Formal & Boots",
    price: 1290000,
    rating: 4.8,
    sizes: [40, 41, 42, 43],
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80",
    description:
      "Boots kulit tangguh dengan sol tebal tahan segala cuaca namun tetap ringan dan nyaman dipakai."
  }
];

// =========================================
// 2. STATE APLIKASI & LOCALSTORAGE
// =========================================
let currentCategory = "all";
let searchQuery = "";
let sortBy = "featured";
let cart = JSON.parse(localStorage.getItem("niche_shoes_cart")) || [];
let lastOrderCode = "";

// Format Rupiah
function formatRupiah(amount) {
  return "Rp " + amount.toLocaleString("id-ID");
}

// Simpan keranjang ke localStorage
function saveCart() {
  localStorage.setItem("niche_shoes_cart", JSON.stringify(cart));
  updateCartUI();
}

// Notifikasi Toast
function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2600);
}

// =========================================
// 3. RENDER KATALOG SEPATU
// =========================================
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const emptyState = document.getElementById("emptyState");
  const productCount = document.getElementById("productCount");

  let filtered = PRODUCTS.filter((item) => {
    const matchCategory = currentCategory === "all" || item.category === currentCategory;
    const matchSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (sortBy === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  }

  productCount.textContent = `Menampilkan ${filtered.length} dari ${PRODUCTS.length} model sepatu`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  grid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card">
        <div class="product-thumb" onclick="openProductModal(${product.id})">
          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80';"
          />
          <span class="product-badge">${product.category}</span>
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span>EU ${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}</span>
            <span class="product-rating">&#9733; ${product.rating}</span>
          </div>
          <h3 class="product-title" onclick="openProductModal(${product.id})">${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-footer">
            <span class="product-price">${formatRupiah(product.price)}</span>
            <div class="card-actions">
              <button class="btn btn-outline btn-sm" onclick="openProductModal(${product.id})">
                Detail
              </button>
              <button class="btn btn-primary btn-sm" onclick="quickAddToCart(${product.id})">
                + Keranjang
              </button>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// =========================================
// 4. MODAL DETAIL PRODUK & PILIH UKURAN
// =========================================
let selectedSize = null;
let modalQty = 1;

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  selectedSize = product.sizes[Math.floor(product.sizes.length / 2)];
  modalQty = 1;

  const modalBody = document.getElementById("modalBody");
  modalBody.innerHTML = `
    <div class="quickview-grid">
      <div class="quickview-img">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="quickview-info">
        <span class="hero-badge">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="quickview-price">${formatRupiah(product.price)}</div>
        <p class="quickview-desc">${product.description}</p>

        <span class="size-label">Pilih Ukuran Sepatu (EU):</span>
        <div class="size-grid" id="modalSizeGrid">
          ${product.sizes
            .map(
              (size) => `
              <button
                type="button"
                class="size-btn ${size === selectedSize ? "active" : ""}"
                onclick="selectModalSize(${size}, this)"
              >
                ${size}
              </button>
            `
            )
            .join("")}
        </div>

        <div class="qty-row">
          <span class="size-label" style="margin:0;">Jumlah:</span>
          <div class="qty-control">
            <button type="button" onclick="changeModalQty(-1)">-</button>
            <span id="modalQtyValue">${modalQty}</span>
            <button type="button" onclick="changeModalQty(1)">+</button>
          </div>
        </div>

        <button
          type="button"
          class="btn btn-primary btn-full"
          onclick="addFromModal(${product.id})"
        >
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  `;

  document.getElementById("productModal").classList.remove("hidden");
}

function selectModalSize(size, btnElement) {
  selectedSize = size;
  document.querySelectorAll("#modalSizeGrid .size-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  btnElement.classList.add("active");
}

function changeModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  document.getElementById("modalQtyValue").textContent = modalQty;
}

function addFromModal(productId) {
  addToCart(productId, selectedSize, modalQty);
  document.getElementById("productModal").classList.add("hidden");
}

function quickAddToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const defaultSize = product.sizes.includes(41) ? 41 : product.sizes[0];
  addToCart(productId, defaultSize, 1);
}

// =========================================
// 5. LOGIKA KERANJANG BELANJA
// =========================================
function addToCart(productId, size, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const cartKey = `${productId}-${size}`;
  const existingItem = cart.find((item) => item.key === cartKey);

  if (existingItem) {
    existingItem.qty += qty;
  } else {
    cart.push({
      key: cartKey,
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      qty: qty
    });
  }

  saveCart();
  showToast(`${product.name} (EU ${size}) masuk keranjang`);
}

function updateCartQty(cartKey, delta) {
  const item = cart.find((i) => i.key === cartKey);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.key !== cartKey);
  }
  saveCart();
}

function removeCartItem(cartKey) {
  cart = cart.filter((i) => i.key !== cartKey);
  saveCart();
  showToast("Item dihapus dari keranjang");
}

function updateCartUI() {
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartFooter = document.getElementById("cartFooter");
  const cartSubtotal = document.getElementById("cartSubtotal");

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <p><strong>Keranjangmu masih kosong</strong></p>
        <p style="font-size:0.85rem;margin-top:6px;">Yuk pilih sepatu favoritmu dari katalog!</p>
      </div>
    `;
    cartFooter.classList.add("hidden");
    return;
  }

  cartFooter.classList.remove("hidden");
  cartSubtotal.textContent = formatRupiah(totalPrice);

  cartItems.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-size">Ukuran: EU ${item.size}</div>
          <div class="cart-item-bottom">
            <span class="cart-item-price">${formatRupiah(item.price * item.qty)}</span>
            <div class="qty-control">
              <button type="button" onclick="updateCartQty('${item.key}', -1)">-</button>
              <span>${item.qty}</span>
              <button type="button" onclick="updateCartQty('${item.key}', 1)">+</button>
            </div>
          </div>
          <button type="button" class="remove-item-btn" onclick="removeCartItem('${item.key}')">
            Hapus
          </button>
        </div>
      </div>
    `
    )
    .join("");
}

// Buka & Tutup Drawer Keranjang
function openCartDrawer() {
  document.getElementById("cartOverlay").classList.remove("hidden");
  document.getElementById("cartDrawer").classList.add("open");
}

function closeCartDrawer() {
  document.getElementById("cartOverlay").classList.add("hidden");
  document.getElementById("cartDrawer").classList.remove("open");
}

// =========================================
// 6. CHECKOUT & STRUK PESANAN
// =========================================
function openCheckoutModal() {
  if (cart.length === 0) return;
  closeCartDrawer();

  const checkoutSummary = document.getElementById("checkoutSummary");
  const checkoutTotal = document.getElementById("checkoutTotal");
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  checkoutSummary.innerHTML = cart
    .map(
      (item) => `
      <div class="summary-row" style="font-size:0.84rem;">
        <span>${item.name} (EU ${item.size}) &times; ${item.qty}</span>
        <span>${formatRupiah(item.price * item.qty)}</span>
      </div>
    `
    )
    .join("");

  checkoutTotal.textContent = formatRupiah(totalPrice);

  document.getElementById("checkoutForm").classList.remove("hidden");
  document.getElementById("receiptView").classList.add("hidden");
  document.getElementById("checkoutModal").classList.remove("hidden");
}

function handleCheckoutSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const payment = document.getElementById("paymentMethod").value;
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  lastOrderCode = "NCH-" + Math.floor(100000 + Math.random() * 900000);

  const itemsList = cart
    .map((item) => `&bull; ${item.name} (EU ${item.size}) x${item.qty}`)
    .join("<br/>");

  document.getElementById("receiptDetails").innerHTML = `
    <strong>Kode Transaksi:</strong> ${lastOrderCode}<br/>
    <strong>Penerima:</strong> ${name} (${phone})<br/>
    <strong>Alamat:</strong> ${address}<br/>
    <strong>Pembayaran:</strong> ${payment}<br/>
    <hr style="border:none;border-top:1px dashed #cbd5e1;margin:8px 0;"/>
    <strong>Daftar Sepatu:</strong><br/>
    ${itemsList}<br/>
    <hr style="border:none;border-top:1px dashed #cbd5e1;margin:8px 0;"/>
    <strong>Total Dibayar:</strong> ${formatRupiah(totalPrice)}
  `;

  // Kosongkan keranjang setelah pesanan dibuat
  cart = [];
  saveCart();
  document.getElementById("checkoutForm").reset();

  document.getElementById("checkoutForm").classList.add("hidden");
  document.getElementById("receiptView").classList.remove("hidden");
}

// =========================================
// 7. EVENT LISTENERS INISIALISASI
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();

  // Pencarian Desktop & Mobile
  const searchInput = document.getElementById("searchInput");
  const mobileSearchInput = document.getElementById("mobileSearchInput");

  function syncSearch(value) {
    searchQuery = value;
    searchInput.value = value;
    mobileSearchInput.value = value;
    renderProducts();
  }

  searchInput.addEventListener("input", (e) => syncSearch(e.target.value));
  mobileSearchInput.addEventListener("input", (e) => syncSearch(e.target.value));

  // Filter Kategori
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category;
      renderProducts();
    });
  });

  // Urutkan Harga
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    sortBy = e.target.value;
    renderProducts();
  });

  // Reset Pencarian
  document.getElementById("resetFilterBtn").addEventListener("click", () => {
    currentCategory = "all";
    sortBy = "featured";
    document.getElementById("sortSelect").value = "featured";
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.category === "all");
    });
    syncSearch("");
  });

  // Modal Detail Produk
  document.getElementById("closeProductModal").addEventListener("click", () => {
    document.getElementById("productModal").classList.add("hidden");
  });
  document.getElementById("productModal").addEventListener("click", (e) => {
    if (e.target.id === "productModal") {
      document.getElementById("productModal").classList.add("hidden");
    }
  });

  // Keranjang Drawer
  document.getElementById("openCartBtn").addEventListener("click", openCartDrawer);
  document.getElementById("closeCartBtn").addEventListener("click", closeCartDrawer);
  document.getElementById("cartOverlay").addEventListener("click", closeCartDrawer);

  // Checkout Modal
  document.getElementById("checkoutBtn").addEventListener("click", openCheckoutModal);
  document.getElementById("closeCheckoutModal").addEventListener("click", () => {
    document.getElementById("checkoutModal").classList.add("hidden");
  });
  document.getElementById("checkoutForm").addEventListener("submit", handleCheckoutSubmit);

  document.getElementById("copyOrderBtn").addEventListener("click", () => {
    navigator.clipboard.writeText(lastOrderCode);
    showToast(`Kode ${lastOrderCode} berhasil disalin!`);
  });

  document.getElementById("doneOrderBtn").addEventListener("click", () => {
    document.getElementById("checkoutModal").classList.add("hidden");
  });
}); 