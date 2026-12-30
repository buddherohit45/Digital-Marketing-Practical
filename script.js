"use strict";

// ========================================
// 1. PRODUCT DATABASE
// ========================================

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "electronics",
    price: 2499,
    rating: 4.8,
    description: "Experience immersive sound and comfortable listening.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    id: 25,
    name: "Smart Watch Pro",
    category: "electronics",
    price: 3999,
    rating: 4.9,
    description: "Track your activities with smart technology.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: 3,
    name: "Modern Backpack",
    category: "accessories",
    price: 1499,
    rating: 4.6,
    description: "A stylish and practical everyday backpack.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    id: 4,
    name: "Premium Sunglasses",
    category: "accessories",
    price: 999,
    rating: 4.5,
    description: "Modern design for everyday style.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
  },
  {
    id: 5,
    name: "Minimal Desk Lamp",
    category: "lifestyle",
    price: 1299,
    rating: 4.7,
    description: "Beautiful lighting for your workspace.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    category: "electronics",
    price: 1799,
    rating: 4.8,
    description: "Enjoy powerful audio wherever you go.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
  },
  {
    id: 7,
    name: "Lifestyle Water Bottle",
    category: "lifestyle",
    price: 599,
    rating: 4.4,
    description: "A convenient companion for your daily routine.",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600"
  },
  {
    id: 8,
    name: "Wireless Earbuds",
    category: "electronics",
    price: 2199,
    rating: 4.9,
    description: "Enjoy convenient wireless listening.",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600"
  },
  {
    id: 9,
    name: "Mechanical Keyboard",
    category: "electronics",
    price: 3499,
    rating: 4.7,
    description: "Responsive keys built for work and gaming.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"
  },
  {
    id: 10,
    name: "Portable Power Bank",
    category: "electronics",
    price: 1899,
    rating: 4.6,
    description: "Fast, reliable charging wherever you go.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
  },
  {
    id: 11,
    name: "Leather Card Wallet",
    category: "accessories",
    price: 799,
    rating: 4.5,
    description: "A slim, refined wallet for everyday carry.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600"
  },
  {
    id: 12,
    name: "Classic Analog Watch",
    category: "accessories",
    price: 2799,
    rating: 4.7,
    description: "Timeless style with a clean, modern finish.",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600"
  },
  {
    id: 13,
    name: "Ceramic Coffee Mug",
    category: "lifestyle",
    price: 499,
    rating: 4.4,
    description: "Enjoy your favorite drink in a stylish mug.",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600"
  },
  {
    id: 14,
    name: "Compact Travel Organizer",
    category: "accessories",
    price: 899,
    rating: 4.6,
    description: "Keep cables and travel essentials neatly arranged.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    id: 15,
    name: "Aromatherapy Diffuser",
    category: "lifestyle",
    price: 1599,
    rating: 4.5,
    description: "Create a calm atmosphere in any room.",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600"
  },
  {
    id: 16,
    name: "Laptop Stand",
    category: "electronics",
    price: 1199,
    rating: 4.8,
    description: "Improve comfort and desk organization.",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600"
  }
];

// Add catalog presentation data while preserving existing product records.
const catalogMetadata = {
  1: { brand: "SoundForm", originalPrice: 2999, stock: 18, badge: "Bestseller" },
  25: { brand: "Tempo", originalPrice: 4999, stock: 7, badge: "Limited offer" },
  3: { brand: "Field Day", originalPrice: 1899, stock: 24, badge: "New arrival" },
  4: { brand: "Frame", originalPrice: 1299, stock: 12, badge: "Popular" },
  5: { brand: "Atelier", originalPrice: 1599, stock: 9, badge: "Editor’s pick" },
  6: { brand: "SoundForm", originalPrice: 2199, stock: 15, badge: "Bestseller" },
  7: { brand: "Daymark", originalPrice: 749, stock: 31, badge: "New arrival" },
  8: { brand: "SoundForm", originalPrice: 2599, stock: 20, badge: "Popular" },
  9: { brand: "Keywork", originalPrice: 3999, stock: 6, badge: "Limited offer" },
  10: { brand: "Volt", originalPrice: 2299, stock: 22, badge: "Bestseller" },
  11: { brand: "Common Goods", originalPrice: 999, stock: 16, badge: "New arrival" },
  12: { brand: "Tempo", originalPrice: 3299, stock: 5, badge: "Limited offer" },
  13: { brand: "Atelier", originalPrice: 649, stock: 28, badge: "Editor’s pick" },
  14: { brand: "Field Day", originalPrice: 1099, stock: 19, badge: "Popular" },
  15: { brand: "Home Field", originalPrice: 1999, stock: 11, badge: "New arrival" },
  16: { brand: "Keywork", originalPrice: 1499, stock: 14, badge: "Popular" }
};

products.forEach(product => {
  const metadata = catalogMetadata[product.id] || {
    brand: "EasyBuy",
    originalPrice: product.price,
    stock: 10,
    badge: ""
  };
  Object.assign(product, metadata);
  product.images = [
    product.image,
    product.image.replace("w=600", "w=900"),
    product.image.replace("w=600", "w=1200")
  ];
});

const money = value =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

// ========================================
// 2. PRODUCT RENDERING
// ========================================

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const noProducts = document.getElementById("noProducts");
const priceFilter = document.getElementById("priceFilter");
const ratingFilter = document.getElementById("ratingFilter");
const cardQuantities = new Map();
let wishlist = [];

try {
  wishlist = JSON.parse(localStorage.getItem("easyBuyWishlist") || "[]")
    .filter(id => products.some(product => product.id === id));
} catch {
  wishlist = [];
}

function saveWishlist() {
  localStorage.setItem("easyBuyWishlist", JSON.stringify(wishlist));
  updateWishlistCount();
}

function updateWishlistCount() {
  document.getElementById("wishlistCount").textContent = wishlist.length;
}

function toggleWishlist(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast(`${product.name} removed from saved items.`);
  } else {
    wishlist.push(id);
    showToast(`${product.name} saved.`);
  }

  saveWishlist();
  renderProducts();
  renderWishlist();
}

function getCardQuantity(id) {
  return cardQuantities.get(id) || 1;
}

function setCardQuantity(id, quantity) {
  cardQuantities.set(id, Math.min(99, Math.max(1, quantity)));
  renderProducts();
}

function renderProducts() {
  const search = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const sort = sortFilter.value;
  const priceRange = priceFilter.value;
  const minimumRating = Number(ratingFilter.value);

  let filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      product.brand.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || product.category === category;

    const matchesPrice =
      priceRange === "all" ||
      (priceRange === "under1000" && product.price < 1000) ||
      (priceRange === "1000to2000" && product.price >= 1000 && product.price <= 2000) ||
      (priceRange === "over2000" && product.price > 2000);

    return matchesSearch && matchesCategory &&
      matchesPrice && product.rating >= minimumRating;
  });

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sort === "discount") {
    filtered.sort((a, b) =>
      (b.originalPrice - b.price) / b.originalPrice -
      (a.originalPrice - a.price) / a.originalPrice
    );
  }

  const isListView = productGrid.classList.contains("list-view");
  const isMobileViewport = window.matchMedia("(max-width: 767px)").matches;
  const showcaseProducts = isListView || isMobileViewport ? filtered : filtered.slice(0, 6);
  const cardMarkup = showcaseProducts.map((product, index) => `
    <article class="product-card ${index < 4 ? "featured-card reveal" : "reveal"}"
             data-product-id="${product.id}">
      ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
      <button type="button" class="wishlist-toggle ${wishlist.includes(product.id) ? "saved" : ""}"
              data-wishlist="${product.id}"
              aria-label="${wishlist.includes(product.id) ? "Remove from" : "Add to"} wishlist">
        ${wishlist.includes(product.id) ? "♥" : "♡"}
      </button>
      <button type="button" class="quick-view" data-quick-view="${product.id}">Quick view</button>
      <img src="${product.image}"
           data-primary-image="${product.image}"
           data-secondary-image="${product.images[1] || product.image}"
           class="${index < 4 ? "secondary-ready" : ""}"
           alt="${product.name}"
           width="600"
           height="750"
           decoding="async"
           loading="lazy">

      <div class="product-info">
        <span class="category">${product.category}</span>

        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <div class="rating">
          ★★★★★ <span>(${product.rating})</span>
        </div>

        <div class="product-price">
          <div class="price-line">
            <strong>${money(product.price)}</strong>
            ${product.originalPrice > product.price ? `<del>${money(product.originalPrice)}</del>` : ""}
          </div>
          ${product.originalPrice > product.price
            ? `<span class="discount">${Math.round((1 - product.price / product.originalPrice) * 100)}% off</span>`
            : ""}
          <span class="stock ${product.stock < 10 ? "low" : ""}">
            ${product.stock < 10 ? `Only ${product.stock} left` : "In stock"}
          </span>
        </div>

        <div class="product-actions">
          <div class="card-quantity" aria-label="Quantity for ${product.name}">
            <button type="button" data-card-minus="${product.id}"
                    aria-label="Decrease quantity">−</button>
            <span>${getCardQuantity(product.id)}</span>
            <button type="button" data-card-plus="${product.id}"
                    aria-label="Increase quantity">+</button>
          </div>
          <button class="add-button"
                  data-add="${product.id}">
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  `).join("");

  productGrid.innerHTML =
    `<div class="showcase-set">${cardMarkup}</div>` +
    `<div class="showcase-set showcase-clone" aria-hidden="true">${cardMarkup}</div>`;
  requestAnimationFrame(() => {
    const originalSet = productGrid.querySelector(".showcase-set:not(.showcase-clone)");
    const cloneSet = productGrid.querySelector(".showcase-clone");
    if (cloneSet) {
      cloneSet.querySelectorAll("button, a, input, select, textarea").forEach(element => {
        element.setAttribute("tabindex", "-1");
      });
    }
    if (originalSet) {
      const offset = originalSet.getBoundingClientRect().width + 18;
      productGrid.style.setProperty("--showcase-offset", `${offset}px`);
    }
  });

  noProducts.hidden = filtered.length !== 0;
}

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
sortFilter.addEventListener("change", renderProducts);
priceFilter.addEventListener("change", renderProducts);
ratingFilter.addEventListener("change", renderProducts);

document.getElementById("globalSearch").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  renderProducts();
});

// ========================================
// 3. SHOPPING CART
// ========================================

let cart = [];

try {
  const savedCart = JSON.parse(
    localStorage.getItem("easyBuyCart") ||
    localStorage.getItem("novaCart") ||
    "[]"
  );

  if (Array.isArray(savedCart)) {
    cart = savedCart.filter(item =>
      products.some(product => product.id === item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      item.quantity <= 99
    );
  }
} catch {
  cart = [];
}

function saveCart() {
  localStorage.setItem("easyBuyCart", JSON.stringify(cart));
}

function addToCart(id, quantity = 1) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  const amount = Math.min(99, Math.max(1, quantity));

  if (existing) {
    if (existing.quantity + amount > 99) {
      showToast("Maximum quantity reached.");
      return;
    }
    existing.quantity += amount;
  } else {
    cart.push({
      id: id,
      quantity: amount
    });
  }

  saveCart();
  updateCart();
  const cartButton = document.getElementById("cartButton");
  cartButton.classList.remove("bump");
  void cartButton.offsetWidth;
  cartButton.classList.add("bump");
  showToast(amount > 1
    ? `${amount} × ${product.name} added to cart!`
    : product.name + " added to cart!");
}

function updateQuantity(id, change) {
  const item = cart.find(product => product.id === id);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  } else if (item.quantity > 99) {
    item.quantity = 99;
  }

  saveCart();
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCart();
  showToast("Product removed from cart.");
}

function updateCart() {
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = money(totalPrice);

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div style="text-align:center;padding:50px 10px;">
        <h3>Your cart is empty 🛒</h3>
        <p style="color:#667085;margin-top:10px;">
          Explore our collection and add your products.
        </p>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">

        <div>
          <h4>${product.name}</h4>
          <p>${money(product.price * item.quantity)}</p>

          <div class="quantity">
            <button data-action="minus"
                    data-id="${item.id}">−</button>

            <span>${item.quantity}</span>

            <button data-action="plus"
                    data-id="${item.id}">+</button>

            <button class="remove-item"
                    data-action="remove"
                    data-id="${item.id}">
              Remove
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// ========================================
// 4. EVENT DELEGATION
// ========================================

productGrid.addEventListener("click", event => {
  const minusButton = event.target.closest("[data-card-minus]");
  const plusButton = event.target.closest("[data-card-plus]");
  const addButton = event.target.closest("[data-add]");
  const wishlistButton = event.target.closest("[data-wishlist]");
  const quickViewButton = event.target.closest("[data-quick-view]");

  if (minusButton) {
    const id = Number(minusButton.dataset.cardMinus);
    setCardQuantity(id, getCardQuantity(id) - 1);
  } else if (plusButton) {
    const id = Number(plusButton.dataset.cardPlus);
    setCardQuantity(id, getCardQuantity(id) + 1);
  } else if (addButton) {
    const id = Number(addButton.dataset.add);
    addToCart(id, getCardQuantity(id));
  } else if (wishlistButton) {
    toggleWishlist(Number(wishlistButton.dataset.wishlist));
  } else if (quickViewButton) {
    openProductModal(Number(quickViewButton.dataset.quickView));
  }
});

document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === "plus") updateQuantity(id, 1);
  if (action === "minus") updateQuantity(id, -1);
  if (action === "remove") removeFromCart(id);
});

// ========================================
// 5. SEARCH, VIEW AND CATEGORY CONTROLS
// ========================================

const searchSuggestions = document.getElementById("searchSuggestions");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    searchSuggestions.hidden = true;
    renderProducts();
    return;
  }

  const matches = products
    .filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    )
    .slice(0, 5);

  searchSuggestions.innerHTML = matches.length
    ? matches.map(product =>
        `<button type="button" data-suggestion="${product.id}">
          <img src="${product.image}" alt="" width="44" height="44">
          <span>${product.name}<small>${product.brand}</small></span>
        </button>`
      ).join("")
    : `<button type="button" disabled>No matching products</button>`;
  searchSuggestions.hidden = false;
  renderProducts();
});

searchSuggestions.addEventListener("click", event => {
  const suggestion = event.target.closest("[data-suggestion]");
  if (!suggestion) return;
  const product = products.find(item => item.id === Number(suggestion.dataset.suggestion));
  if (!product) return;
  searchInput.value = product.name;
  searchSuggestions.hidden = true;
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("[data-category-link]").forEach(button => {
  button.addEventListener("click", () => {
    categoryFilter.value = button.dataset.categoryLink;
    renderProducts();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-view]").forEach(item =>
      item.classList.toggle("active", item === button)
    );
    const isList = button.dataset.view === "list";
    productGrid.classList.toggle("list-view", isList);
    productGrid.classList.toggle("showcase-track", !isList);
  });
});

document.getElementById("showcasePrev").addEventListener("click", () => {
  document.getElementById("showcaseViewport").scrollBy({ left: -280, behavior: "smooth" });
});

document.getElementById("showcaseNext").addEventListener("click", () => {
  document.getElementById("showcaseViewport").scrollBy({ left: 280, behavior: "smooth" });
});

document.addEventListener("click", event => {
  if (!event.target.closest(".global-search")) {
    searchSuggestions.hidden = true;
  }
});

// ========================================
// 6. MODALS AND WISHLIST
// ========================================

function openModal(modal) {
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  const closeButton = modal.querySelector("[data-close-modal]");
  if (closeButton) closeButton.focus();
}

function closeModal(modal) {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-close-modal]").forEach(button => {
  button.addEventListener("click", () => closeModal(button.closest(".modal")));
});

document.querySelectorAll(".overlay-modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal(modal);
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.querySelectorAll(".overlay-modal.active").forEach(closeModal);
  }
});

function openProductModal(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  let recentlyViewed = JSON.parse(localStorage.getItem("easyBuyRecentlyViewed") || "[]");
  recentlyViewed = [id, ...recentlyViewed.filter(viewedId => viewedId !== id)].slice(0, 8);
  localStorage.setItem("easyBuyRecentlyViewed", JSON.stringify(recentlyViewed));
  renderRecentlyViewed();

  const modal = document.getElementById("productModal");
  const content = document.getElementById("productModalContent");
  content.innerHTML = `
    <div class="detail-layout">
      <div class="detail-gallery">
        <img class="detail-main-image" id="detailMainImage" src="${product.images[0]}"
             alt="${product.name}">
        <button type="button" class="gallery-fullscreen" id="galleryFullscreen" aria-label="View full-screen">Full screen</button>
        <button type="button" class="gallery-arrow gallery-prev" id="galleryPrev" aria-label="Previous image">←</button>
        <button type="button" class="gallery-arrow gallery-next" id="galleryNext" aria-label="Next image">→</button>
        <div class="detail-thumbnails">
          ${product.images.map((image, index) => `
            <button type="button" class="${index === 0 ? "active" : ""}"
                    data-detail-image="${image}" aria-label="View image ${index + 1}">
              <img src="${image}" alt="${product.name} view ${index + 1}">
            </button>
          `).join("")}
        </div>
      </div>
      <div class="detail-copy">
        <p class="eyebrow">${product.brand} / ${product.category}</p>
        <h2 id="productModalTitle">${product.name}</h2>
        <div class="rating">★★★★★ <span>${product.rating} · verified reviews</span></div>
        <div class="detail-price">
          <strong>${money(product.price)}</strong>
          ${product.originalPrice > product.price ? `<del>${money(product.originalPrice)}</del>` : ""}
        </div>
        <p class="detail-description">${product.description} Built for dependable everyday use.</p>
        <ul>
          <li>Secure packaging</li>
          <li>7-day return eligibility</li>
          <li>Estimated delivery: 3–5 working days</li>
        </ul>
        <div class="detail-actions">
          <div class="card-quantity" aria-label="Product quantity">
            <button type="button" data-detail-minus="${product.id}">−</button>
            <span id="detailQuantity">1</span>
            <button type="button" data-detail-plus="${product.id}">+</button>
          </div>
          <button type="button" data-detail-add="${product.id}">Add to bag</button>
          <button type="button" class="detail-wishlist" data-detail-wishlist="${product.id}">
            ${wishlist.includes(product.id) ? "Saved" : "Save"}
          </button>
          <button type="button" class="detail-compare" data-detail-compare="${product.id}">Compare</button>
        </div>
      </div>
    </div>
  `;
  openModal(modal);

  const mainImage = content.querySelector("#detailMainImage");
  content.querySelectorAll("[data-detail-image]").forEach(button => {
    button.addEventListener("click", () => {
      content.querySelectorAll("[data-detail-image]").forEach(item =>
        item.classList.remove("active")
      );
      button.classList.add("active");
      mainImage.src = button.dataset.detailImage;
    });
  });
  mainImage.addEventListener("click", () => mainImage.classList.toggle("zoomed"));

  let galleryIndex = 0;
  const galleryButtons = [...content.querySelectorAll("[data-detail-image]")];
  const selectGalleryImage = index => {
    galleryIndex = (index + galleryButtons.length) % galleryButtons.length;
    galleryButtons.forEach(button => button.classList.remove("active"));
    const selected = galleryButtons[galleryIndex];
    selected.classList.add("active");
    mainImage.style.opacity = "0";
    setTimeout(() => {
      mainImage.src = selected.dataset.detailImage;
      mainImage.style.opacity = "1";
    }, 180);
  };
  content.querySelector("#galleryPrev").addEventListener("click", () =>
    selectGalleryImage(galleryIndex - 1)
  );
  content.querySelector("#galleryNext").addEventListener("click", () =>
    selectGalleryImage(galleryIndex + 1)
  );
  content.querySelector("#galleryFullscreen").addEventListener("click", () => {
    if (mainImage.requestFullscreen) mainImage.requestFullscreen();
  });
}

function renderWishlist() {
  const container = document.getElementById("wishlistItems");
  if (!wishlist.length) {
    container.innerHTML = `<p class="no-products">You have no saved items yet.</p>`;
    return;
  }

  container.innerHTML = wishlist.map(id => {
    const product = products.find(item => item.id === id);
    if (!product) return "";
    return `
      <div class="wishlist-item">
        <img src="${product.image}" alt="${product.name}">
        <div><h3>${product.name}</h3><p>${money(product.price)}</p></div>
        <div>
          <button type="button" data-wishlist-add="${product.id}">Add to bag</button>
          <button type="button" data-wishlist-remove="${product.id}">Remove</button>
        </div>
      </div>
    `;
  }).join("");
  updateWishlistCount();
}

function createShowcaseCard(product) {
  return `
    <article class="product-card" data-product-id="${product.id}">
      ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
      <button type="button" class="wishlist-toggle ${wishlist.includes(product.id) ? "saved" : ""}"
              data-wishlist="${product.id}" aria-label="Add or remove wishlist">♥</button>
      <button type="button" class="quick-view" data-quick-view="${product.id}">Quick view</button>
      <img src="${product.image}" alt="${product.name}" width="600" height="750"
           loading="lazy" decoding="async">
      <div class="product-info">
        <span class="category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="rating">★★★★★ <span>(${product.rating})</span></div>
        <div class="product-price">
          <div class="price-line">
            <strong>${money(product.price)}</strong>
            <del>${money(product.originalPrice)}</del>
          </div>
          <span class="discount">${Math.round((1 - product.price / product.originalPrice) * 100)}% off</span>
          <span class="stock ${product.stock < 10 ? "low" : ""}">
            ${product.stock < 10 ? `Only ${product.stock} left` : "In stock"}
          </span>
        </div>
        <div class="product-actions">
          <div class="card-quantity" aria-label="Quantity for ${product.name}">
            <button type="button" data-card-minus="${product.id}" aria-label="Decrease quantity">−</button>
            <span>${getCardQuantity(product.id)}</span>
            <button type="button" data-card-plus="${product.id}" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="add-button" data-add="${product.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function renderAdditionalShowcase(trackId, productIds, duration) {
  const track = document.getElementById(trackId);
  if (!track) return;
  const showcaseProducts = productIds
    .map(id => products.find(product => product.id === id))
    .filter(Boolean);
  const cards = showcaseProducts.map(createShowcaseCard).join("");
  track.innerHTML =
    `<div class="new-showcase-set">${cards}</div>` +
    `<div class="new-showcase-set showcase-clone" aria-hidden="true">${cards}</div>`;
  track.querySelectorAll(".showcase-clone button, .showcase-clone a").forEach(element =>
    element.setAttribute("tabindex", "-1")
  );
  track.style.animationDuration = duration;

  track.addEventListener("click", event => {
    const add = event.target.closest("[data-add]");
    const wishlistButton = event.target.closest("[data-wishlist]");
    const quickView = event.target.closest("[data-quick-view]");
    const minus = event.target.closest("[data-card-minus]");
    const plus = event.target.closest("[data-card-plus]");
    if (add) addToCart(Number(add.dataset.add), getCardQuantity(Number(add.dataset.add)));
    if (wishlistButton) toggleWishlist(Number(wishlistButton.dataset.wishlist));
    if (quickView) openProductModal(Number(quickView.dataset.quickView));
    if (minus) setCardQuantity(Number(minus.dataset.cardMinus), getCardQuantity(Number(minus.dataset.cardMinus)) - 1);
    if (plus) setCardQuantity(Number(plus.dataset.cardPlus), getCardQuantity(Number(plus.dataset.cardPlus)) + 1);
  });

  requestAnimationFrame(() => {
    const set = track.querySelector(".new-showcase-set:not(.showcase-clone)");
    if (set) track.style.setProperty("--ltr-offset", `${set.getBoundingClientRect().width + 18}px`);
  });
}

renderAdditionalShowcase("popularTrack", [1, 25, 3, 6, 8, 10], "30s");
renderAdditionalShowcase("recommendedTrack", [5, 16, 11, 14, 12, 4], "35s");
renderAdditionalShowcase("latestTrack", [9, 15, 13, 7, 14, 10], "28s");
renderAdditionalShowcase("dealsTrack", [4, 7, 11, 13, 14, 16], "40s");
renderAdditionalShowcase("valueTrack", [7, 13, 11, 14, 4, 10], "33s");
renderAdditionalShowcase("recentTrack", [15, 9, 12, 16, 3, 5], "37s");

document.querySelectorAll("[data-view-all]").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("productModalContent").addEventListener("click", event => {
  const minus = event.target.closest("[data-detail-minus]");
  const plus = event.target.closest("[data-detail-plus]");
  const add = event.target.closest("[data-detail-add]");
  const wishlistButton = event.target.closest("[data-detail-wishlist]");
  const compareButton = event.target.closest("[data-detail-compare]");
  const quantity = document.getElementById("detailQuantity");
  if (!quantity) return;

  if (minus) {
    quantity.textContent = String(Math.max(1, Number(quantity.textContent) - 1));
  } else if (plus) {
    quantity.textContent = String(Math.min(99, Number(quantity.textContent) + 1));
  } else if (add) {
    addToCart(Number(add.dataset.detailAdd), Number(quantity.textContent));
  } else if (wishlistButton) {
    toggleWishlist(Number(wishlistButton.dataset.detailWishlist));
    wishlistButton.textContent = wishlist.includes(Number(wishlistButton.dataset.detailWishlist))
      ? "Saved"
      : "Save";
  } else if (compareButton) {
    addToComparison(Number(compareButton.dataset.detailCompare));
  }
});

document.getElementById("wishlistItems").addEventListener("click", event => {
  const add = event.target.closest("[data-wishlist-add]");
  const remove = event.target.closest("[data-wishlist-remove]");
  if (add) addToCart(Number(add.dataset.wishlistAdd), 1);
  if (remove) {
    toggleWishlist(Number(remove.dataset.wishlistRemove));
  }
});

document.getElementById("wishlistButton").addEventListener("click", () => {
  renderWishlist();
  openModal(document.getElementById("wishlistModal"));
});

document.getElementById("accountButton").addEventListener("click", () => {
  openModal(document.getElementById("accountModal"));
});

document.getElementById("locationButton").addEventListener("click", () => {
  openModal(document.getElementById("locationModal"));
});

document.getElementById("locationForm").addEventListener("submit", event => {
  event.preventDefault();
  const location = document.getElementById("locationInput").value.trim();
  if (!location) return;
  document.getElementById("deliveryLocation").textContent = location;
  closeModal(document.getElementById("locationModal"));
  showToast(`Delivery location set to ${location}.`);
});

document.getElementById("accountForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast("Secure account authentication is not configured.");
});

// ========================================
// 5. CART DRAWER
// ========================================

const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

function openCart() {
  cartDrawer.classList.add("active");
  overlay.classList.add("active");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.getElementById("closeCart").focus();
}

function closeCart() {
  cartDrawer.classList.remove("active");
  overlay.classList.remove("active");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.getElementById("cartButton").focus();
}

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && cartDrawer.classList.contains("active")) {
    closeCart();
  }
});

// ========================================
// 6. MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.classList.toggle("open", isOpen);
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.classList.remove("open");
  });
});

// ========================================
// 7. TOAST NOTIFICATIONS
// ========================================

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ========================================
// 8. NEWSLETTER FORM
// ========================================

document.getElementById("newsletterForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    const email = event.target.querySelector("input").value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast("Please enter a valid email address.");
      return;
    }

    showToast("Connect an email marketing service to receive subscriptions.");
    event.target.reset();
  });

// ========================================
// 9. CONTACT FORM
// ========================================

document.getElementById("contactForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    const form = event.target;

    if (!form.reportValidity()) return;

    showToast("Connect a backend to send your message.");
    form.reset();
  });

// ========================================
// 10. CHECKOUT
// ========================================

document.getElementById("checkoutButton")
  .addEventListener("click", () => {

    if (cart.length === 0) {
      showToast("Your shopping cart is empty.");
      return;
    }

    const subtotal = cart.reduce((sum, item) => {
      const product = products.find(p => p.id === item.id);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
    const shipping = subtotal >= 1499 ? 0 : 99;
    document.getElementById("checkoutSummary").innerHTML = `
      <h3>Order summary</h3>
      <div class="summary-row"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
      <div class="summary-row"><span>Shipping</span><strong>${shipping ? money(shipping) : "Free"}</strong></div>
      <div class="summary-row"><span>Payable</span><strong>${money(subtotal + shipping)}</strong></div>
    `;
    closeCart();
    openModal(document.getElementById("checkoutModal"));
  });

document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  const coupon = event.target.elements.coupon.value.trim().toUpperCase();
  const subtotal = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  const eligible = coupon === "WORK15" && subtotal >= 1499;
  if (coupon && !eligible) {
    showToast("Coupon is invalid or the minimum order value is ₹1,499.");
    return;
  }

  showToast("Payment gateway setup is required. No payment was taken.");
});

// ========================================
// 11. MARKETPLACE ACCOUNT FEATURES
// ========================================

let comparison = JSON.parse(localStorage.getItem("easyBuyComparison") || "[]")
  .filter(id => products.some(product => product.id === id))
  .slice(0, 4);

function saveComparison() {
  localStorage.setItem("easyBuyComparison", JSON.stringify(comparison));
  document.getElementById("compareCount").textContent = comparison.length;
}

function addToComparison(id) {
  if (comparison.includes(id)) {
    showToast("This product is already in comparison.");
    return;
  }
  if (comparison.length >= 4) {
    showToast("Compare up to 4 products.");
    return;
  }
  comparison.push(id);
  saveComparison();
  renderComparison();
  showToast("Product added to comparison.");
}

function renderComparison() {
  const container = document.getElementById("compareContent");
  saveComparison();
  if (!comparison.length) {
    container.innerHTML = `<p class="market-empty">Add 2–4 products to compare.</p>`;
    return;
  }
  const compared = comparison.map(id => products.find(product => product.id === id)).filter(Boolean);
  container.innerHTML = `
    <table class="compare-table">
      <thead><tr><th>Feature</th>${compared.map(product => `<th><img src="${product.image}" alt="${product.name}"><br>${product.name}</th>`).join("")}</tr></thead>
      <tbody>
        <tr><td>Brand</td>${compared.map(product => `<td>${product.brand}</td>`).join("")}</tr>
        <tr><td>Price</td>${compared.map(product => `<td>${money(product.price)}</td>`).join("")}</tr>
        <tr><td>Original price</td>${compared.map(product => `<td>${money(product.originalPrice)}</td>`).join("")}</tr>
        <tr><td>Rating</td>${compared.map(product => `<td>${product.rating} / 5</td>`).join("")}</tr>
        <tr><td>Availability</td>${compared.map(product => `<td>${product.stock > 0 ? "In stock" : "Unavailable"}</td>`).join("")}</tr>
        <tr><td>Category</td>${compared.map(product => `<td>${product.category}</td>`).join("")}</tr>
        <tr><td>Remove</td>${compared.map(product => `<td><button type="button" class="compare-remove" data-compare-remove="${product.id}">Remove</button></td>`).join("")}</tr>
      </tbody>
    </table>
  `;
}

document.getElementById("compareButton").addEventListener("click", () => {
  renderComparison();
  openModal(document.getElementById("compareModal"));
});

document.getElementById("compareContent").addEventListener("click", event => {
  const remove = event.target.closest("[data-compare-remove]");
  if (!remove) return;
  comparison = comparison.filter(id => id !== Number(remove.dataset.compareRemove));
  renderComparison();
});

function renderRecentlyViewed() {
  const ids = JSON.parse(localStorage.getItem("easyBuyRecentlyViewed") || "[]");
  const viewed = ids.map(id => products.find(product => product.id === id)).filter(Boolean);
  const grid = document.getElementById("recentlyViewedGrid");
  grid.innerHTML = viewed.length
    ? viewed.map(product => `
        <article class="product-card">
          <button type="button" class="quick-view" data-quick-view="${product.id}">Quick view</button>
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="product-info"><span class="category">${product.category}</span><h3>${product.name}</h3>
          <strong>${money(product.price)}</strong></div>
        </article>
      `).join("")
    : `<p class="market-empty">Products you open will appear here.</p>`;
  renderRecommendations(viewed);
}

function renderRecommendations(recentlyViewed) {
  const categories = recentlyViewed.map(product => product.category);
  const suggested = products
    .filter(product => categories.includes(product.category))
    .filter(product => !recentlyViewed.some(viewed => viewed.id === product.id))
    .concat(products)
    .filter((product, index, list) => list.findIndex(item => item.id === product.id) === index)
    .slice(0, 8);
  document.getElementById("recommendationGrid").innerHTML = suggested.map(product => `
    <article class="product-card">
      <button type="button" class="quick-view" data-quick-view="${product.id}">Quick view</button>
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="product-info"><span class="category">${product.category}</span><h3>${product.name}</h3>
      <strong>${money(product.price)}</strong></div>
    </article>
  `).join("");
}

document.getElementById("clearRecentlyViewed").addEventListener("click", () => {
  localStorage.removeItem("easyBuyRecentlyViewed");
  renderRecentlyViewed();
});

document.getElementById("recentlyViewedGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-quick-view]");
  if (button) openProductModal(Number(button.dataset.quickView));
});
document.getElementById("recommendationGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-quick-view]");
  if (button) openProductModal(Number(button.dataset.quickView));
});

let dealExpiry = Number(localStorage.getItem("easyBuyDealExpiry"));
if (!dealExpiry || dealExpiry < Date.now()) {
  dealExpiry = Date.now() + 24 * 60 * 60 * 1000;
  localStorage.setItem("easyBuyDealExpiry", String(dealExpiry));
}
function updateDealCountdown() {
  const remaining = Math.max(0, dealExpiry - Date.now());
  const hours = Math.floor(remaining / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  document.getElementById("dealHours").textContent = String(hours).padStart(2, "0");
  document.getElementById("dealMinutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("dealSeconds").textContent = String(seconds).padStart(2, "0");
  if (remaining === 0) {
    document.querySelector(".deal-add").disabled = true;
  }
}
updateDealCountdown();
setInterval(updateDealCountdown, 1000);
document.querySelector("[data-deal-add]").addEventListener("click", event =>
  addToCart(Number(event.target.dataset.dealAdd), 1)
);

document.getElementById("rewardsButton").addEventListener("click", () =>
  openModal(document.getElementById("rewardsModal"))
);
document.getElementById("notificationsButton").addEventListener("click", () => {
  const notifications = [
    ["Shopping activity", "No promotional notifications are enabled by the backend."]
  ];
  document.getElementById("notificationsContent").innerHTML =
    notifications.map(([title, message]) =>
      `<article class="notification-item"><span>${title}</span><p>${message}</p></article>`
    ).join("");
  openModal(document.getElementById("notificationsModal"));
});

const supportChat = document.getElementById("supportChat");
document.getElementById("supportLauncher").addEventListener("click", () => {
  supportChat.classList.toggle("active");
  supportChat.setAttribute("aria-hidden", String(!supportChat.classList.contains("active")));
});
document.getElementById("supportClose").addEventListener("click", () => {
  supportChat.classList.remove("active");
  supportChat.setAttribute("aria-hidden", "true");
});
document.querySelectorAll("[data-support]").forEach(button =>
  button.addEventListener("click", () => {
    document.getElementById("supportMessage").value = button.dataset.support;
  })
);
document.getElementById("supportForm").addEventListener("submit", event => {
  event.preventEventDefault?.();
  event.preventDefault();
  showToast("Support conversation requires a connected support service.");
  event.target.reset();
});

// ========================================
// 12. FOOTER YEAR
// ========================================

document.getElementById("year").textContent =
  new Date().getFullYear();

// ========================================
// 12. INITIALIZE WEBSITE
// ========================================

renderProducts();
updateCart();
updateWishlistCount();
renderWishlist();
saveComparison();
renderRecentlyViewed();

// Selective reveal and tactile product motion
const revealElements = () => {
  document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .feature-story, .offer-feature"
  );
};

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible", "revealed");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right, .feature-story, .offer-feature"
).forEach((element, index) => {
  if (element.classList.contains("reveal")) {
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  }
  revealObserver.observe(element);
});

function attachProductMotion(card) {
  const image = card.querySelector("img.secondary-ready");
  if (!image) return;

  card.addEventListener("mouseenter", () => {
    if (matchMedia("(hover: hover)").matches && image.dataset.secondaryImage) {
      image.classList.add("secondary-visible");
      const current = image.src;
      image.dataset.currentPrimary = current;
      image.src = image.dataset.secondaryImage;
    }
  });

  card.addEventListener("mouseleave", () => {
    image.classList.remove("secondary-visible");
    if (image.dataset.currentPrimary) {
      image.src = image.dataset.primaryImage;
      delete image.dataset.currentPrimary;
    }
  });

}

productGrid.querySelectorAll(".featured-card").forEach(attachProductMotion);

const productMotionObserver = new MutationObserver(() => {
  productGrid.querySelectorAll(".featured-card").forEach(card => {
    if (!card.dataset.motionAttached) {
      card.dataset.motionAttached = "true";
      attachProductMotion(card);
    }
  });
  productGrid.querySelectorAll(".reveal").forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
    revealObserver.observe(element);
  });
});
productMotionObserver.observe(productGrid, { childList: true });