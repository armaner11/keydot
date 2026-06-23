const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const icons = {
  search: '<circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path>',
  "shopping-cart": '<circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>',
  user: '<path d="M19 21a7 7 0 0 0-14 0"></path><circle cx="12" cy="7" r="4"></circle>',
  menu: '<path d="M4 12h16"></path><path d="M4 6h16"></path><path d="M4 18h16"></path>',
  x: '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
  "chevron-left": '<path d="m15 18-6-6 6-6"></path>',
  "chevron-right": '<path d="m9 18 6-6-6-6"></path>',
  "arrow-right": '<path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>',
  eye: '<path d="M2.06 12.35a1 1 0 0 1 0-.7A11.5 11.5 0 0 1 12 5a11.5 11.5 0 0 1 9.94 6.65 1 1 0 0 1 0 .7A11.5 11.5 0 0 1 12 19a11.5 11.5 0 0 1-9.94-6.65Z"></path><circle cx="12" cy="12" r="3"></circle>',
  plus: '<path d="M5 12h14"></path><path d="M12 5v14"></path>',
  minus: '<path d="M5 12h14"></path>',
  "trash-2": '<path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="M19 6l-1 14H6L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path>',
  instagram: '<rect width="18" height="18" x="3" y="3" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1"></circle>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.2l.8-4H14V7a1 1 0 0 1 1-1h3Z"></path>',
  twitter: '<path d="M22 4.5a8.8 8.8 0 0 1-2.53.7 4.38 4.38 0 0 0 1.93-2.42 8.7 8.7 0 0 1-2.78 1.06 4.36 4.36 0 0 0-7.43 3.97A12.36 12.36 0 0 1 3.15 3.7a4.36 4.36 0 0 0 1.35 5.82 4.3 4.3 0 0 1-1.98-.55v.06a4.36 4.36 0 0 0 3.5 4.27 4.4 4.4 0 0 1-1.97.07 4.37 4.37 0 0 0 4.07 3.03A8.75 8.75 0 0 1 2 18.1a12.34 12.34 0 0 0 6.68 1.96c8.01 0 12.39-6.64 12.39-12.39v-.56A8.9 8.9 0 0 0 22 4.5Z"></path>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path>',
  star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.88 1.18 6.88L12 17.77l-6.18 3.26L7 14.15 2 9.27l6.91-1.01Z"></path>',
};

const heroes = [
  {
    image: "assets/hero-tech.png",
    kicker: "Launch offers",
    title: "Tech Week Deals",
    text: "Upgrade your desk, commute, and daily routine with polished gadgets selected for comfort and speed.",
  },
  {
    image: "assets/hero-fashion.png",
    kicker: "New season",
    title: "Weekend Wardrobe",
    text: "Lightweight layers, clean silhouettes, and accessories that move from errands to evenings.",
  },
  {
    image: "assets/hero-home.png",
    kicker: "Limited edit",
    title: "Home Refresh Event",
    text: "Bring brighter lighting, playful accents, and cozy reading corners into your favorite rooms.",
  },
];

const categories = [
  { id: "electronics", title: "Electronics", image: "assets/category-electronics.png" },
  { id: "fashion", title: "Fashion", image: "assets/category-fashion.png" },
  { id: "home", title: "Home Decor", image: "assets/category-home.png" },
  { id: "toys", title: "Toys", image: "assets/category-toys.png" },
  { id: "books", title: "Books", image: "assets/category-books.png" },
];

const products = [
  {
    id: "headphones",
    name: "AeroBeat Headphones",
    categoryId: "electronics",
    category: "Electronics",
    price: 129,
    rating: 4.8,
    stock: "In stock",
    tag: "Best seller",
    image: "assets/product-headphones.png",
    gallery: ["assets/product-headphones.png", "assets/hero-tech.png", "assets/category-electronics.png"],
    description: "Wireless over-ear headphones with plush cushions, clean bass, and a folding travel-ready design.",
    sizes: ["Standard"],
    colors: [
      { name: "Midnight", value: "#111827" },
      { name: "Teal", value: "#14b8a6" },
      { name: "Cloud", value: "#f8fafc" },
    ],
  },
  {
    id: "sneakers",
    name: "Terra Knit Sneakers",
    categoryId: "fashion",
    category: "Fashion",
    price: 89,
    rating: 4.7,
    stock: "In stock",
    tag: "New",
    image: "assets/product-sneakers.png",
    gallery: ["assets/product-sneakers.png", "assets/hero-fashion.png", "assets/category-fashion.png"],
    description: "Breathable everyday sneakers with a cushioned sole and crisp color-blocked profile.",
    sizes: ["7", "8", "9", "10", "11"],
    colors: [
      { name: "Coral", value: "#ff6b4a" },
      { name: "Blue", value: "#2563eb" },
      { name: "White", value: "#ffffff" },
    ],
  },
  {
    id: "lamp",
    name: "Aura Ceramic Lamp",
    categoryId: "home",
    category: "Home Decor",
    price: 64,
    rating: 4.9,
    stock: "In stock",
    tag: "Warm glow",
    image: "assets/product-lamp.png",
    gallery: ["assets/product-lamp.png", "assets/hero-home.png", "assets/category-home.png"],
    description: "A soft-glow table lamp with a sculptural ceramic base and a warm, dimmable shade.",
    sizes: ["Small", "Large"],
    colors: [
      { name: "Sun", value: "#facc15" },
      { name: "Charcoal", value: "#374151" },
      { name: "Ivory", value: "#fff7ed" },
    ],
  },
  {
    id: "blocks",
    name: "Pixel Play Blocks",
    categoryId: "toys",
    category: "Toys",
    price: 34,
    rating: 4.6,
    stock: "Only 8 left",
    tag: "Creative",
    image: "assets/product-blocks.png",
    gallery: ["assets/product-blocks.png", "assets/category-toys.png", "assets/hero-home.png"],
    description: "Colorful stacking blocks that encourage pattern play, motor skills, and open-ended building.",
    sizes: ["24 pc", "48 pc"],
    colors: [
      { name: "Mixed", value: "#2563eb" },
      { name: "Bright", value: "#ff6b4a" },
    ],
  },
  {
    id: "books",
    name: "Novel Stack Set",
    categoryId: "books",
    category: "Books",
    price: 49,
    rating: 4.8,
    stock: "In stock",
    tag: "Editor pick",
    image: "assets/product-books.png",
    gallery: ["assets/product-books.png", "assets/category-books.png", "assets/hero-home.png"],
    description: "A curated three-book bundle for slow weekends, shelf styling, and thoughtful gifting.",
    sizes: ["Set of 3"],
    colors: [
      { name: "Assorted", value: "#2563eb" },
      { name: "Soft", value: "#14b8a6" },
    ],
  },
  {
    id: "watch",
    name: "Nova Smartwatch",
    categoryId: "electronics",
    category: "Electronics",
    price: 159,
    rating: 4.7,
    stock: "In stock",
    tag: "Top rated",
    image: "assets/product-watch.png",
    gallery: ["assets/product-watch.png", "assets/hero-tech.png", "assets/category-electronics.png"],
    description: "A lightweight smartwatch with wellness tracking, quick notifications, and all-day battery life.",
    sizes: ["40 mm", "44 mm"],
    colors: [
      { name: "Navy", value: "#1d4ed8" },
      { name: "Black", value: "#111827" },
      { name: "Silver", value: "#cbd5e1" },
    ],
  },
  {
    id: "backpack",
    name: "Atlas Daypack",
    categoryId: "fashion",
    category: "Fashion",
    price: 72,
    rating: 4.5,
    stock: "In stock",
    tag: "Travel",
    image: "assets/product-backpack.png",
    gallery: ["assets/product-backpack.png", "assets/hero-fashion.png", "assets/category-fashion.png"],
    description: "A compact daily backpack with padded storage, smooth zippers, and water-resistant fabric.",
    sizes: ["18 L", "24 L"],
    colors: [
      { name: "Ocean", value: "#2563eb" },
      { name: "Mint", value: "#14b8a6" },
      { name: "Graphite", value: "#374151" },
    ],
  },
  {
    id: "coffee",
    name: "BrewMate Maker",
    categoryId: "home",
    category: "Home Decor",
    price: 118,
    rating: 4.6,
    stock: "In stock",
    tag: "Morning",
    image: "assets/product-coffee.png",
    gallery: ["assets/product-coffee.png", "assets/category-home.png", "assets/hero-home.png"],
    description: "A compact coffee maker with one-touch brewing, reusable filter, and a countertop-friendly footprint.",
    sizes: ["Single", "Duo"],
    colors: [
      { name: "Coral", value: "#ff6b4a" },
      { name: "Slate", value: "#374151" },
      { name: "White", value: "#f8fafc" },
    ],
  },
  {
    id: "camera",
    name: "Focus Frame Camera",
    categoryId: "electronics",
    category: "Electronics",
    price: 249,
    rating: 4.9,
    stock: "Only 5 left",
    tag: "Pro pick",
    image: "assets/product-camera.png",
    gallery: ["assets/product-camera.png", "assets/hero-tech.png", "assets/category-electronics.png"],
    description: "A stylish compact camera with crisp autofocus, simple controls, and clean everyday image quality.",
    sizes: ["Body", "Kit"],
    colors: [
      { name: "Black", value: "#111827" },
      { name: "Teal", value: "#14b8a6" },
    ],
  },
];

const heroSlider = document.querySelector("#heroSlider");
const sliderDots = document.querySelector("#sliderDots");
const categoryGrid = document.querySelector("#categoryGrid");
const filterTabs = document.querySelector("#filterTabs");
const productGrid = document.querySelector("#productGrid");
const detailImage = document.querySelector("#detailImage");
const thumbnailRow = document.querySelector("#thumbnailRow");
const detailTitle = document.querySelector("#detailTitle");
const detailHeading = document.querySelector("#detailHeading");
const detailDescription = document.querySelector("#detailDescription");
const detailPrice = document.querySelector("#detailPrice");
const detailStock = document.querySelector("#detailStock");
const detailRating = document.querySelector("#detailRating");
const sizeOptions = document.querySelector("#sizeOptions");
const colorOptions = document.querySelector("#colorOptions");
const detailAdd = document.querySelector("#detailAdd");
const detailBuy = document.querySelector("#detailBuy");
const searchInput = document.querySelector("#searchInput");
const cartDrawer = document.querySelector("#cartDrawer");
const cartOverlay = document.querySelector("#cartOverlay");
const cartItems = document.querySelector("#cartItems");
const cartSubtotal = document.querySelector("#cartSubtotal");
const cartBadge = document.querySelector("#cartBadge");
const toast = document.querySelector("#toast");

let currentSlide = 0;
let activeFilter = "all";
let searchTerm = "";
let selectedProduct = products[0];
let selectedSize = selectedProduct.sizes[0];
let selectedColor = selectedProduct.colors[0].name;
let toastTimer;
let slideTimer;
let cart = loadCart();

function iconSvg(name) {
  const fill = name === "star" ? "currentColor" : "none";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ""}</svg>`;
}

function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((element) => {
    element.innerHTML = iconSvg(element.dataset.icon);
  });
}

function renderRating(rating) {
  return `<span data-icon="star" aria-hidden="true"></span><span>${rating.toFixed(1)}</span>`;
}

function renderHero() {
  heroSlider.innerHTML = heroes
    .map(
      (hero, index) => `
        <article class="hero-slide ${index === currentSlide ? "active" : ""}">
          <img src="${hero.image}" alt="${hero.title}">
          <div class="hero-copy">
            <span class="hero-kicker">${hero.kicker}</span>
            <h1>${hero.title}</h1>
            <p>${hero.text}</p>
            <div class="hero-actions">
              <a class="button primary-button" href="#shop">Shop Now</a>
              <a class="button secondary-button" href="#categories">Explore Deals</a>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  sliderDots.innerHTML = heroes
    .map(
      (_, index) => `
        <button type="button" class="${index === currentSlide ? "active" : ""}" aria-label="Go to slide ${index + 1}" data-slide="${index}"></button>
      `
    )
    .join("");
}

function setSlide(index) {
  const total = heroes.length;
  currentSlide = (index + total) % total;
  document.querySelectorAll(".hero-slide").forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === currentSlide);
  });
  document.querySelectorAll("#sliderDots button").forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === currentSlide);
  });
}

function restartSlider() {
  window.clearInterval(slideTimer);
  slideTimer = window.setInterval(() => setSlide(currentSlide + 1), 6200);
}

function renderCategories() {
  categoryGrid.innerHTML = categories
    .map(
      (category) => `
        <a class="category-card" href="#shop" data-filter="${category.id}">
          <img src="${category.image}" alt="${category.title}">
          <div class="category-content">
            <div>
              <h3>${category.title}</h3>
              <span>Shop now</span>
            </div>
            <span data-icon="arrow-right" aria-hidden="true"></span>
          </div>
        </a>
      `
    )
    .join("");
}

function renderFilters() {
  const tabs = [{ id: "all", title: "All" }, ...categories];
  filterTabs.innerHTML = tabs
    .map(
      (tab) => `
        <button type="button" class="${activeFilter === tab.id ? "active" : ""}" data-filter="${tab.id}">
          ${tab.title}
        </button>
      `
    )
    .join("");
}

function visibleProducts() {
  return products.filter((product) => {
    const matchesFilter = activeFilter === "all" || product.categoryId === activeFilter;
    const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase();
    const matchesSearch = haystack.includes(searchTerm.trim().toLowerCase());
    return matchesFilter && matchesSearch;
  });
}

function renderProducts() {
  const items = visibleProducts();
  productGrid.innerHTML = items.length
    ? items
        .map(
          (product) => `
            <article class="product-card">
              <div class="product-media">
                <img src="${product.image}" alt="${product.name}">
                <span class="product-tag">${product.tag}</span>
              </div>
              <div class="product-body">
                <div class="product-title-row">
                  <h3>${product.name}</h3>
                  <span class="price">${money.format(product.price)}</span>
                </div>
                <span class="rating">${renderRating(product.rating)}</span>
                <div class="product-actions">
                  <button class="button primary-button" type="button" data-action="add" data-id="${product.id}">
                    <span data-icon="shopping-cart" aria-hidden="true"></span>
                    Add to Cart
                  </button>
                  <button class="icon-button detail-button" type="button" data-action="view" data-id="${product.id}" aria-label="View ${product.name}" title="View details">
                    <span data-icon="eye" aria-hidden="true"></span>
                  </button>
                </div>
              </div>
            </article>
          `
        )
        .join("")
    : '<div class="empty-state">No products found.</div>';
  hydrateIcons(productGrid);
}

function renderDetail() {
  selectedSize = selectedProduct.sizes.includes(selectedSize) ? selectedSize : selectedProduct.sizes[0];
  selectedColor = selectedProduct.colors.some((color) => color.name === selectedColor) ? selectedColor : selectedProduct.colors[0].name;

  detailHeading.textContent = selectedProduct.category;
  detailTitle.textContent = selectedProduct.name;
  detailDescription.textContent = selectedProduct.description;
  detailPrice.textContent = money.format(selectedProduct.price);
  detailStock.textContent = selectedProduct.stock;
  detailRating.innerHTML = renderRating(selectedProduct.rating);
  detailImage.src = selectedProduct.gallery[0];
  detailImage.alt = selectedProduct.name;

  thumbnailRow.innerHTML = selectedProduct.gallery
    .map(
      (src, index) => `
        <button type="button" class="${index === 0 ? "active" : ""}" data-image="${src}" aria-label="View image ${index + 1} for ${selectedProduct.name}">
          <img src="${src}" alt="${selectedProduct.name} thumbnail ${index + 1}">
        </button>
      `
    )
    .join("");

  sizeOptions.innerHTML = `
    <span class="option-label">Size</span>
    <div class="segmented">
      ${selectedProduct.sizes
        .map(
          (size) => `
            <button type="button" class="${size === selectedSize ? "active" : ""}" data-size="${size}">
              ${size}
            </button>
          `
        )
        .join("")}
    </div>
  `;

  colorOptions.innerHTML = `
    <span class="option-label">Color</span>
    <div class="segmented">
      ${selectedProduct.colors
        .map(
          (color) => `
            <button class="swatch-button ${color.name === selectedColor ? "active" : ""}" type="button" data-color="${color.name}">
              <span class="swatch" style="background:${color.value}"></span>
              ${color.name}
            </button>
          `
        )
        .join("")}
    </div>
  `;

  hydrateIcons(document.querySelector("#product-detail"));
}

function showProduct(productId, shouldScroll = true) {
  selectedProduct = products.find((product) => product.id === productId) || products[0];
  selectedSize = selectedProduct.sizes[0];
  selectedColor = selectedProduct.colors[0].name;
  renderDetail();
  if (shouldScroll) {
    document.querySelector("#product-detail").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("lumaCart")) || {};
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem("lumaCart", JSON.stringify(cart));
  } catch {
    return;
  }
}

function cartEntries() {
  return Object.entries(cart)
    .map(([id, quantity]) => ({
      product: products.find((item) => item.id === id),
      quantity,
    }))
    .filter((entry) => entry.product);
}

function cartCount() {
  return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
}

function addToCart(productId, quantity = 1) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  cart[productId] = (cart[productId] || 0) + quantity;
  saveCart();
  renderCart();
  showToast(`${product.name} added to cart`);
}

function changeQuantity(productId, delta) {
  const nextQuantity = (cart[productId] || 0) + delta;
  if (nextQuantity <= 0) {
    delete cart[productId];
  } else {
    cart[productId] = nextQuantity;
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  delete cart[productId];
  saveCart();
  renderCart();
}

function renderCart() {
  const entries = cartEntries();
  const total = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  cartBadge.textContent = cartCount();
  cartBadge.hidden = cartCount() === 0;
  cartSubtotal.textContent = money.format(total);

  cartItems.innerHTML = entries.length
    ? entries
        .map(
          ({ product, quantity }) => `
            <article class="cart-item">
              <img src="${product.image}" alt="${product.name}">
              <div>
                <h3>${product.name}</h3>
                <span class="price">${money.format(product.price)}</span>
                <div class="cart-item-actions">
                  <div class="quantity-control" aria-label="Quantity for ${product.name}">
                    <button type="button" data-cart-action="decrease" data-id="${product.id}" aria-label="Decrease quantity" title="Decrease">
                      <span data-icon="minus" aria-hidden="true"></span>
                    </button>
                    <span>${quantity}</span>
                    <button type="button" data-cart-action="increase" data-id="${product.id}" aria-label="Increase quantity" title="Increase">
                      <span data-icon="plus" aria-hidden="true"></span>
                    </button>
                  </div>
                  <button class="remove-button" type="button" data-cart-action="remove" data-id="${product.id}" aria-label="Remove ${product.name}" title="Remove">
                    <span data-icon="trash-2" aria-hidden="true"></span>
                  </button>
                </div>
              </div>
            </article>
          `
        )
        .join("")
    : '<div class="cart-empty">Your cart is empty.</div>';

  hydrateIcons(cartItems);
}

function openCart() {
  cartOverlay.hidden = false;
  requestAnimationFrame(() => {
    document.body.classList.add("cart-open");
    cartDrawer.setAttribute("aria-hidden", "false");
  });
}

function closeCart() {
  document.body.classList.remove("cart-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  window.setTimeout(() => {
    if (!document.body.classList.contains("cart-open")) {
      cartOverlay.hidden = true;
    }
  }, 220);
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function setFilter(filterId) {
  activeFilter = filterId;
  renderFilters();
  renderProducts();
  hydrateIcons(filterTabs);
}

function bindEvents() {
  document.querySelector("#prevSlide").addEventListener("click", () => {
    setSlide(currentSlide - 1);
    restartSlider();
  });

  document.querySelector("#nextSlide").addEventListener("click", () => {
    setSlide(currentSlide + 1);
    restartSlider();
  });

  sliderDots.addEventListener("click", (event) => {
    const button = event.target.closest("[data-slide]");
    if (!button) return;
    setSlide(Number(button.dataset.slide));
    restartSlider();
  });

  categoryGrid.addEventListener("click", (event) => {
    const link = event.target.closest("[data-filter]");
    if (!link) return;
    setFilter(link.dataset.filter);
  });

  filterTabs.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    setFilter(button.dataset.filter);
  });

  productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const productId = button.dataset.id;
    if (button.dataset.action === "add") addToCart(productId);
    if (button.dataset.action === "view") showProduct(productId);
  });

  thumbnailRow.addEventListener("click", (event) => {
    const button = event.target.closest("[data-image]");
    if (!button) return;
    detailImage.src = button.dataset.image;
    thumbnailRow.querySelectorAll("button").forEach((item) => item.classList.toggle("active", item === button));
  });

  sizeOptions.addEventListener("click", (event) => {
    const button = event.target.closest("[data-size]");
    if (!button) return;
    selectedSize = button.dataset.size;
    renderDetail();
  });

  colorOptions.addEventListener("click", (event) => {
    const button = event.target.closest("[data-color]");
    if (!button) return;
    selectedColor = button.dataset.color;
    renderDetail();
  });

  detailAdd.addEventListener("click", () => addToCart(selectedProduct.id));

  detailBuy.addEventListener("click", () => {
    addToCart(selectedProduct.id);
    openCart();
  });

  searchInput.addEventListener("input", (event) => {
    searchTerm = event.target.value;
    renderProducts();
  });

  document.querySelector("#searchForm").addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#shop").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.querySelector("#cartToggle").addEventListener("click", openCart);
  document.querySelector("#cartClose").addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("[data-cart-action]");
    if (!button) return;
    const productId = button.dataset.id;
    if (button.dataset.cartAction === "increase") changeQuantity(productId, 1);
    if (button.dataset.cartAction === "decrease") changeQuantity(productId, -1);
    if (button.dataset.cartAction === "remove") removeFromCart(productId);
  });

  document.querySelector("#menuToggle").addEventListener("click", () => {
    document.body.classList.toggle("nav-open");
  });

  document.querySelector("#primaryNav").addEventListener("click", () => {
    document.body.classList.remove("nav-open");
  });

  document.querySelector(".newsletter").addEventListener("submit", (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    showToast("Thanks for subscribing");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCart();
      document.body.classList.remove("nav-open");
    }
  });
}

function init() {
  renderHero();
  renderCategories();
  renderFilters();
  renderProducts();
  renderDetail();
  renderCart();
  hydrateIcons();
  bindEvents();
  restartSlider();
}

init();
