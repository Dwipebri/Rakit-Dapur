(function () {
  "use strict";

  const DATA = window.RAKIT_DAPUR_DATA;
  if (!DATA) return;

  const STORAGE_KEYS = {
    CART: "rakit_dapur_cart_v1",
    WISHLIST: "rakit_dapur_wishlist_v1",
    PROMO: "rakit_dapur_promo_v1",
    ORDERS: "rakit_dapur_orders_v1",
    REVIEWS: "rakit_dapur_reviews_v1",
    STOCK_SOLD: "rakit_dapur_stock_sold_v1",
    USERS: "rakit_dapur_users_v1",
    SAVED_LOGIN: "rakit_dapur_saved_login_v1"
  };

  const SESSION_USER_KEY = "rakit_dapur_active_session_v1";

  const DEFAULT_USERS = [
    {
      name: "Nadia Pratama",
      email: "nadia@rakitdapur.id",
      phone: "081234567890",
      password: "dapur123"
    }
  ];

  const VALID_ROUTES = [
    "beranda",
    "katalog",
    "paket-hemat",
    "kategori",
    "tentang-kami",
    "ulasan",
    "faq",
    "kontak"
  ];

  const BUNDLE_PRESETS = {
    daily: {
      label: "Paket Masak Harian",
      cookware: "deep-wok-30",
      prep: "centong-sendok-kayu",
      accessories: "saringan-anti-cipratan"
    },
    kost: {
      label: "Paket Anak Kost",
      cookware: "milk-pan-16",
      prep: "set-alat-makan-travel",
      accessories: "sarung-gagang-silikon"
    },
    induction: {
      label: "Paket Kompor Induksi",
      cookware: "ketel-stainless-kayu",
      prep: "tatakan-panci-jati",
      accessories: "pelat-adapter-induksi"
    }
  };

  const state = {
    currentRoute: "beranda",
    category: "all",
    search: "",
    sort: "popular",
    wishlistOnly: false,
    selectedVariants: {},
    cart: loadStorage(STORAGE_KEYS.CART, []),
    wishlist: loadStorage(STORAGE_KEYS.WISHLIST, []),
    promoCode: loadStorage(STORAGE_KEYS.PROMO, null),
    orders: loadStorage(STORAGE_KEYS.ORDERS, []),
    customReviews: loadStorage(STORAGE_KEYS.REVIEWS, []),
    stockSold: loadStorage(STORAGE_KEYS.STOCK_SOLD, {}),
    users: loadStorage(STORAGE_KEYS.USERS, DEFAULT_USERS),
    currentUser: null,
    splashIntervalId: null,
    chatMessages: [
      {
        sender: "bot",
        text: "Halo! Selamat datang di Rakit Dapur. Ada yang bisa kami bantu seputar panci, kompor induksi, stok, atau pengiriman?"
      }
    ],
    bundle: {
      cookware: "deep-wok-30",
      prep: "tatakan-panci-jati",
      accessories: "alas-pelindung-panci"
    },
    activeModalProduct: null,
    modalImageIdx: 0,
    modalQty: 1,
    activeQuickAddProduct: null,
    quickAddQty: 1,
    activeOrderTab: "all",
    orderRatingDrafts: {}
  };

  // DOM References
  const el = {
    splashScreen: document.getElementById("splashScreen"),
    logo3dStage: document.getElementById("logo3dStage"),
    logo3dCard: document.getElementById("logo3dCard"),
    splashCountdown: document.getElementById("splashCountdown"),
    splashProgressFill: document.getElementById("splashProgressFill"),
    skipSplashBtn: document.getElementById("skipSplashBtn"),
    loginScreen: document.getElementById("loginScreen"),
    replaySplashBtn: document.getElementById("replaySplashBtn"),
    loginForm: document.getElementById("loginForm"),
    registerForm: document.getElementById("registerForm"),
    authorLoginForm: document.getElementById("authorLoginForm"),
    authTabsContainer: document.getElementById("authTabsContainer"),
    authorLoginTab: document.getElementById("authorLoginTab"),
    loginIdentity: document.getElementById("loginIdentity"),
    loginPassword: document.getElementById("loginPassword"),
    authorIdentity: document.getElementById("authorIdentity"),
    authorPin: document.getElementById("authorPin"),
    rememberMeCheck: document.getElementById("rememberMeCheck"),
    fillDemoAccountBtn: document.getElementById("fillDemoAccountBtn"),
    loginErrorMsg: document.getElementById("loginErrorMsg"),
    registerErrorMsg: document.getElementById("registerErrorMsg"),
    authorErrorMsg: document.getElementById("authorErrorMsg"),
    guestEnterBtn: document.getElementById("guestEnterBtn"),
    appShell: document.getElementById("appShell"),
    authorPanelBtn: document.getElementById("authorPanelBtn"),
    userRoleBadge: document.getElementById("userRoleBadge"),
    userGreetingLabel: document.getElementById("userGreetingLabel"),
    logoutBtn: document.getElementById("logoutBtn"),
    authorModal: document.getElementById("authorModal"),
    authorModalBody: document.getElementById("authorModalBody"),
    closeAuthorModal: document.getElementById("closeAuthorModal"),
    mainNav: document.getElementById("mainNav"),
    pageViews: document.querySelectorAll(".page-view"),
    categoryShowcaseList: document.getElementById("categoryShowcaseList"),
    reviewSubmitForm: document.getElementById("reviewSubmitForm"),
    aboutTitle: document.getElementById("aboutTitle"),
    aboutLead: document.getElementById("aboutLead"),
    aboutBodyContainer: document.getElementById("aboutBodyContainer"),
    companyVision: document.getElementById("companyVision"),
    companyMissionList: document.getElementById("companyMissionList"),
    contactDetailList: document.getElementById("contactDetailList"),
    contactSocialLinks: document.getElementById("contactSocialLinks"),
    footerSocialLinks: document.getElementById("footerSocialLinks"),
    contactMessageForm: document.getElementById("contactMessageForm"),
    contactSuccessNote: document.getElementById("contactSuccessNote"),
    contactOpenChatBtn: document.getElementById("contactOpenChatBtn"),
    faqOpenLiveChatBtn: document.getElementById("faqOpenLiveChatBtn"),
    liveChatFab: document.getElementById("liveChatFab"),
    liveChatWidget: document.getElementById("liveChatWidget"),
    closeLiveChatBtn: document.getElementById("closeLiveChatBtn"),
    liveChatMessages: document.getElementById("liveChatMessages"),
    chatQuickReplies: document.getElementById("chatQuickReplies"),
    liveChatForm: document.getElementById("liveChatForm"),
    liveChatInput: document.getElementById("liveChatInput"),
    chatToWaBtn: document.getElementById("chatToWaBtn"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    wishlistFilterBtn: document.getElementById("wishlistFilterBtn"),
    wishlistCountBadge: document.getElementById("wishlistCountBadge"),
    ordersBtn: document.getElementById("ordersBtn"),
    ordersCountBadge: document.getElementById("ordersCountBadge"),
    openCartBtn: document.getElementById("openCartBtn"),
    cartCountBadge: document.getElementById("cartCountBadge"),
    categoryFilterBar: document.getElementById("categoryFilterBar"),
    resultCount: document.getElementById("resultCount"),
    sortSelect: document.getElementById("sortSelect"),
    productGrid: document.getElementById("productGrid"),
    catalogEmptyState: document.getElementById("catalogEmptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    bundleSelector: document.getElementById("bundleSelector"),
    bundlePickedList: document.getElementById("bundlePickedList"),
    bundleNormalPrice: document.getElementById("bundleNormalPrice"),
    bundleSavings: document.getElementById("bundleSavings"),
    bundleFinalPrice: document.getElementById("bundleFinalPrice"),
    addBundleToCartBtn: document.getElementById("addBundleToCartBtn"),
    reviewsGrid: document.getElementById("reviewsGrid"),
    faqList: document.getElementById("faqList"),
    askWhatsappBtn: document.getElementById("askWhatsappBtn"),
    newsletterForm: document.getElementById("newsletterForm"),
    newsletterEmail: document.getElementById("newsletterEmail"),
    backdrop: document.getElementById("backdrop"),
    productModal: document.getElementById("productModal"),
    productModalBody: document.getElementById("productModalBody"),
    closeProductModal: document.getElementById("closeProductModal"),
    cartDrawer: document.getElementById("cartDrawer"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    cartDrawerCount: document.getElementById("cartDrawerCount"),
    shippingProgressText: document.getElementById("shippingProgressText"),
    shippingProgressBar: document.getElementById("shippingProgressBar"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    cartDrawerFooter: document.getElementById("cartDrawerFooter"),
    promoForm: document.getElementById("promoForm"),
    promoInput: document.getElementById("promoInput"),
    promoAppliedBar: document.getElementById("promoAppliedBar"),
    promoAppliedText: document.getElementById("promoAppliedText"),
    removePromoBtn: document.getElementById("removePromoBtn"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    cartDiscountRow: document.getElementById("cartDiscountRow"),
    cartDiscountAmount: document.getElementById("cartDiscountAmount"),
    cartShippingEstimate: document.getElementById("cartShippingEstimate"),
    cartTotal: document.getElementById("cartTotal"),
    proceedCheckoutBtn: document.getElementById("proceedCheckoutBtn"),
    checkoutModal: document.getElementById("checkoutModal"),
    checkoutModalBody: document.getElementById("checkoutModalBody"),
    closeCheckoutModal: document.getElementById("closeCheckoutModal"),
    ordersModal: document.getElementById("ordersModal"),
    ordersTabsBar: document.getElementById("ordersTabsBar"),
    ordersListContainer: document.getElementById("ordersListContainer"),
    closeOrdersModal: document.getElementById("closeOrdersModal"),
    quickAddModal: document.getElementById("quickAddModal"),
    quickAddModalBody: document.getElementById("quickAddModalBody"),
    closeQuickAddModal: document.getElementById("closeQuickAddModal"),
    toastContainer: document.getElementById("toastContainer")
  };

  // Utilities
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  function formatIDR(amount) {
    return "Rp" + Math.round(amount).toLocaleString("id-ID");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function encodeAssetPath(path) {
    return encodeURI(path);
  }

  function getDiscountPercent(product) {
    if (!product.originalPrice || product.originalPrice <= product.price) return 0;
    return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  }

  function getProductById(id) {
    return DATA.products.find((p) => p.id === id);
  }

  function getSelectedVariant(product) {
    const idx = state.selectedVariants[product.id] ?? 0;
    return product.variants[idx] || product.variants[0];
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2800);
  }

  // Filter & Sort Logic
  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();
    let list = DATA.products.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (state.wishlistOnly && !state.wishlist.includes(p.id)) return false;
      if (query) {
        const hay = `${p.name} ${p.categoryLabel} ${p.shortDesc} ${p.description} ${Object.values(p.specs).join(" ")}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    list = [...list];
    switch (state.sort) {
      case "rating":
        list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "discount":
        list.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
        break;
      case "popular":
      default:
        list.sort((a, b) => b.soldCount - a.soldCount);
        break;
    }

    return list;
  }

  // Render Category Filter Pills
  function renderCategoryFilters() {
    const pills = DATA.categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? DATA.products.length
            : DATA.products.filter((p) => p.category === cat.id).length;
        const active = !state.wishlistOnly && state.category === cat.id ? "active" : "";
        return `
          <button
            type="button"
            class="filter-pill ${active}"
            data-cat="${cat.id}"
            role="tab"
            aria-selected="${active ? "true" : "false"}"
          >
            ${escapeHtml(cat.shortName)} (${count})
          </button>
        `;
      })
      .join("");

    const wishActive = state.wishlistOnly ? "active" : "";
    const wishPill = `
      <button
        type="button"
        class="filter-pill ${wishActive}"
        data-cat="wishlist"
        role="tab"
        aria-selected="${wishActive ? "true" : "false"}"
      >
        Disukai (${state.wishlist.length})
      </button>
    `;

    el.categoryFilterBar.innerHTML = pills + wishPill;
  }

  // Render Product Catalog Grid
  function renderCatalog() {
    const products = getFilteredProducts();
    el.resultCount.textContent = `Menampilkan ${products.length} dari ${DATA.products.length} produk`;

    if (products.length === 0) {
      el.productGrid.innerHTML = "";
      el.catalogEmptyState.classList.remove("hidden");
      return;
    }

    el.catalogEmptyState.classList.add("hidden");
    el.productGrid.innerHTML = products
      .map((product) => {
        const variantIdx = state.selectedVariants[product.id] ?? 0;
        const variant = product.variants[variantIdx] || product.variants[0];
        const imgPath = product.images[variant.imageIndex] || product.images[0];
        const discountPct = getDiscountPercent(product);
        const isWished = state.wishlist.includes(product.id);
        const stockLeft = getRemainingStock(product.id);
        const stockClass = stockLeft <= 0 ? "out" : stockLeft <= 10 ? "low" : "";
        const stockText = stockLeft <= 0 ? "Stok Habis" : `Stok: ${stockLeft} pcs`;

        const swatchesHtml = product.variants
          .map(
            (v, i) => `
              <button
                type="button"
                class="swatch-btn ${i === variantIdx ? "active" : ""}"
                style="background-color: ${v.color};"
                data-swatch-product="${product.id}"
                data-swatch-index="${i}"
                title="${escapeHtml(v.name)}"
                aria-label="Pilih varian ${escapeHtml(v.name)}"
              ></button>
            `
          )
          .join("");

        return `
          <article class="product-card" data-product-id="${product.id}">
            <div class="product-media" data-open-modal="${product.id}">
              <img
                src="${encodeAssetPath(imgPath)}"
                alt="${escapeHtml(product.name)} - ${escapeHtml(variant.name)}"
                loading="lazy"
              />
              <div class="product-badges">
                ${product.badge ? `<span class="badge-tag">${escapeHtml(product.badge)}</span>` : ""}
                ${discountPct > 0 ? `<span class="badge-tag badge-discount">-${discountPct}%</span>` : ""}
              </div>
              <button
                type="button"
                class="wishlist-btn ${isWished ? "active" : ""}"
                data-toggle-wishlist="${product.id}"
                aria-label="Simpan ${escapeHtml(product.name)} ke daftar suka"
              >
                <svg viewBox="0 0 24 24" fill="${isWished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                  <path d="M12 20.5S4 15.2 4 9.5A4.5 4.5 0 0 1 12 6.8 4.5 4.5 0 0 1 20 9.5c0 5.7-8 11-8 11Z" />
                </svg>
              </button>
              <span class="photo-count-pill">${product.images.length} foto</span>
            </div>

            <div class="product-body">
              <div class="product-meta-row">
                <span class="product-cat">${escapeHtml(product.categoryLabel)}</span>
                <span class="product-rating">
                  <span class="star">&#9733;</span> ${product.rating.toFixed(1)}
                  <span>(${product.soldCount.toLocaleString("id-ID")} terjual)</span>
                </span>
              </div>

              <h3 class="product-title" data-open-modal="${product.id}">${escapeHtml(product.name)}</h3>
              <p class="product-desc">${escapeHtml(product.shortDesc)}</p>

              <div class="swatch-row">
                ${swatchesHtml}
                <span class="swatch-label">${escapeHtml(variant.name)}</span>
              </div>

              <div class="product-footer">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
                  <div class="price-block">
                    <span class="price-now">${formatIDR(product.price)}</span>
                    ${product.originalPrice > product.price ? `<span class="price-old">${formatIDR(product.originalPrice)}</span>` : ""}
                  </div>
                  <span class="stock-pill ${stockClass}">${stockText}</span>
                </div>
                <div class="card-actions">
                  <button
                    type="button"
                    class="btn-card-add"
                    data-quick-add="${product.id}"
                    ${stockLeft <= 0 ? "disabled" : ""}
                  >
                    ${stockLeft <= 0 ? "Habis" : "+ Keranjang"}
                  </button>
                  <button
                    type="button"
                    class="btn-card-detail"
                    data-open-modal="${product.id}"
                  >
                    Detail
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Render Bundle Builder
  function renderBundleBuilder() {
    const groups = [
      { key: "cookware", num: "1", title: "Pilih Panci / Wajan Utama" },
      { key: "prep", num: "2", title: "Pilih Alat Persiapan & Estetik" },
      { key: "accessories", num: "3", title: "Pilih Aksesori Pelindung" }
    ];

    el.bundleSelector.innerHTML = groups
      .map((group) => {
        const items = DATA.products.filter((p) => p.category === group.key);
        const optionsHtml = items
          .map((item) => {
            const selected = state.bundle[group.key] === item.id ? "selected" : "";
            return `
              <button
                type="button"
                class="bundle-option ${selected}"
                data-bundle-group="${group.key}"
                data-bundle-id="${item.id}"
              >
                <img src="${encodeAssetPath(item.images[0])}" alt="${escapeHtml(item.name)}" loading="lazy" />
                <div class="bundle-option-info">
                  <strong>${escapeHtml(item.name)}</strong>
                  <span>${formatIDR(item.price)}</span>
                </div>
              </button>
            `;
          })
          .join("");

        return `
          <div class="bundle-step-group">
            <div class="bundle-step-title">
              <span class="step-badge">${group.num}</span>
              <span>${group.title}</span>
            </div>
            <div class="bundle-options">${optionsHtml}</div>
          </div>
        `;
      })
      .join("");

    const pickedProducts = [
      getProductById(state.bundle.cookware),
      getProductById(state.bundle.prep),
      getProductById(state.bundle.accessories)
    ].filter(Boolean);

    el.bundlePickedList.innerHTML = pickedProducts
      .map(
        (p) => `
        <li>
          <span>${escapeHtml(p.name)}</span>
          <strong>${formatIDR(p.price)}</strong>
        </li>
      `
      )
      .join("");

    const normalTotal = pickedProducts.reduce((sum, p) => sum + p.price, 0);
    const savings = Math.round(normalTotal * DATA.brand.bundleDiscountRate);
    const finalTotal = normalTotal - savings;

    el.bundleNormalPrice.textContent = formatIDR(normalTotal);
    el.bundleSavings.textContent = `-${formatIDR(savings)}`;
    el.bundleFinalPrice.textContent = formatIDR(finalTotal);
  }

  // Render Reviews, Category Showcase & FAQ
  function renderCategoryShowcase() {
    if (!el.categoryShowcaseList) return;
    const cats = DATA.categories.filter((c) => c.id !== "all");

    el.categoryShowcaseList.innerHTML = cats
      .map((cat) => {
        const items = DATA.products.filter((p) => p.category === cat.id);
        const cardsHtml = items
          .map(
            (p) => `
            <article class="cat-mini-card">
              <img
                src="${encodeAssetPath(p.images[0])}"
                alt="${escapeHtml(p.name)}"
                data-open-modal="${p.id}"
                loading="lazy"
              />
              <div class="cat-mini-body">
                <strong data-open-modal="${p.id}">${escapeHtml(p.name)}</strong>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
                  <span>${formatIDR(p.price)}</span>
                  <small style="color:var(--ink-muted); font-size:0.74rem;">Stok: ${getRemainingStock(p.id)}</small>
                </div>
              </div>
            </article>
          `
          )
          .join("");

        return `
          <section class="category-showcase-card">
            <div class="category-showcase-head">
              <div>
                <span class="eyebrow">${items.length} Produk Tersedia</span>
                <h2>${escapeHtml(cat.name)}</h2>
                <p>${escapeHtml(cat.description)}</p>
              </div>
              <button type="button" class="btn btn-outline btn-sm" data-category-jump="${cat.id}">
                Filter di Katalog &rarr;
              </button>
            </div>
            <div class="category-preview-grid">${cardsHtml}</div>
          </section>
        `;
      })
      .join("");
  }

  function renderReviewsAndFaq() {
    const allReviews = [...state.customReviews, ...DATA.testimonials];
    el.reviewsGrid.innerHTML = allReviews
      .map((rev) => {
        const stars = "&#9733;".repeat(Math.max(1, Math.min(5, Number(rev.rating) || 5)));
        return `
        <article class="review-card">
          <div class="review-stars" aria-label="${rev.rating} dari 5 bintang">${stars}</div>
          <p class="review-quote">"${escapeHtml(rev.quote)}"</p>
          <div class="review-author">
            <strong>${escapeHtml(rev.name)} &mdash; ${escapeHtml(rev.city)}</strong>
            <span>Membeli: ${escapeHtml(rev.item)}</span>
          </div>
        </article>
      `;
      })
      .join("");

    el.faqList.innerHTML = DATA.faqs
      .map(
        (item, idx) => `
        <div class="faq-item ${idx === 0 ? "open" : ""}">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
            <span>${escapeHtml(item.q)}</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-answer">${escapeHtml(item.a)}</div>
        </div>
      `
      )
      .join("");
  }

  // Client-Side Page Router (Per Menu)
  function navigateTo(route, updateHash = true) {
    const targetRoute = VALID_ROUTES.includes(route) ? route : "beranda";
    state.currentRoute = targetRoute;

    el.pageViews.forEach((view) => {
      view.classList.toggle("active", view.dataset.page === targetRoute);
    });

    document.querySelectorAll("#mainNav a[data-route]").forEach((link) => {
      link.classList.toggle("active", link.dataset.route === targetRoute);
    });

    if (updateHash && window.location.hash !== `#${targetRoute}`) {
      try {
        history.replaceState(null, "", `#${targetRoute}`);
      } catch {
        window.location.hash = targetRoute;
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resolveInitialRoute() {
    const hash = window.location.hash.replace("#", "").trim();
    if (hash === "rakit-paket") return "paket-hemat";
    return VALID_ROUTES.includes(hash) ? hash : "beranda";
  }

  // Stock & Company Profile Helpers
  function getRemainingStock(productId) {
    const product = getProductById(productId);
    if (!product) return 0;
    const sold = state.stockSold[productId] || 0;
    return Math.max(0, product.stock - sold);
  }

  function renderSocialIcon(icon) {
    switch (icon) {
      case "instagram":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`;
      case "tiktok":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4v11a4 4 0 1 1-4-4"/><path d="M14 4c1.2 2.4 3.2 3.8 5.5 4"/></svg>`;
      case "youtube":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="m10 9.5 5 2.5-5 2.5v-5Z" fill="currentColor"/></svg>`;
      default:
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5.2A8.5 8.5 0 1 1 21 11.5Z"/></svg>`;
    }
  }

  function renderCompanyAndContact() {
    if (el.aboutTitle) el.aboutTitle.textContent = DATA.company.aboutTitle;
    if (el.aboutLead) el.aboutLead.textContent = DATA.company.aboutLead;
    if (el.aboutBodyContainer) {
      el.aboutBodyContainer.innerHTML = DATA.company.aboutBody
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }
    if (el.companyVision) el.companyVision.textContent = DATA.company.vision;
    if (el.companyMissionList) {
      el.companyMissionList.innerHTML = DATA.company.missions
        .map((m) => `<li>${escapeHtml(m)}</li>`)
        .join("");
    }

    if (el.contactDetailList) {
      el.contactDetailList.innerHTML = `
        <li><strong>Alamat Studio &amp; Gudang</strong>${escapeHtml(DATA.brand.address)}</li>
        <li><strong>Email Resmi</strong><a href="mailto:${escapeHtml(DATA.brand.email)}">${escapeHtml(DATA.brand.email)}</a></li>
        <li><strong>WhatsApp Layanan Pelanggan</strong><a href="https://wa.me/${DATA.brand.whatsappNumber}" target="_blank" rel="noopener noreferrer">${escapeHtml(DATA.brand.phoneDisplay)}</a></li>
        <li><strong>Jam Operasional</strong>${escapeHtml(DATA.brand.hours)}</li>
      `;
    }

    if (el.contactSocialLinks) {
      el.contactSocialLinks.innerHTML = DATA.brand.socials
        .map(
          (s) => `
          <a class="social-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
            ${renderSocialIcon(s.icon)}
            <span>${escapeHtml(s.name)} (${escapeHtml(s.handle)})</span>
          </a>
        `
        )
        .join("");
    }

    if (el.footerSocialLinks) {
      el.footerSocialLinks.innerHTML = DATA.brand.socials
        .map(
          (s) => `
          <a class="footer-social-btn" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(s.name)} ${escapeHtml(s.handle)}">
            ${renderSocialIcon(s.icon)}
            <span>${escapeHtml(s.name)}</span>
          </a>
        `
        )
        .join("");
    }
  }

  // Live Chat Rendering & Auto-Reply
  function renderLiveChat() {
    if (!el.liveChatMessages) return;
    el.liveChatMessages.innerHTML = state.chatMessages
      .map(
        (m) => `
        <div class="chat-bubble ${m.sender === "user" ? "user" : "bot"}">
          ${escapeHtml(m.text)}
        </div>
      `
      )
      .join("");
    el.liveChatMessages.scrollTop = el.liveChatMessages.scrollHeight;

    if (el.chatToWaBtn) {
      const lastUserMsg = [...state.chatMessages].reverse().find((m) => m.sender === "user");
      const prefill = lastUserMsg
        ? `Halo CS Rakit Dapur, lanjut dari Live Chat: ${lastUserMsg.text}`
        : "Halo CS Rakit Dapur, saya ingin bertanya tentang produk.";
      el.chatToWaBtn.href = `https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(prefill)}`;
      el.chatToWaBtn.target = "_blank";
      el.chatToWaBtn.rel = "noopener noreferrer";
    }
  }

  function getLiveChatReply(text) {
    const q = text.toLowerCase();
    if (q.includes("promo") || q.includes("ongkir") || q.includes("diskon")) {
      return "Gunakan kode RAKITBARU untuk diskon 10%, atau HEMAT25 untuk potongan Rp25rb! Gratis ongkir otomatis berlaku untuk belanja min. Rp250.000.";
    }
    if (q.includes("induksi") || q.includes("kompor")) {
      return "Ketel Siul Stainless, Panci Sup Granite 18 cm, dan Wajan Telur 4 Lubang langsung kompatibel dengan kompor induksi. Untuk Deep Wok 30 cm atau Milk Pan 16 cm, padukan dengan Pelat Adapter Kompor Induksi (Heat Diffuser).";
    }
    if (q.includes("bayar") || q.includes("alur") || q.includes("qris") || q.includes("cod")) {
      return "Alur pembayaran sangat mudah: 1) Masukkan barang ke keranjang → 2) Isi alamat & pilih kurir di Checkout → 3) Pilih QRIS Instan, Virtual Account BCA/Mandiri, atau COD → Kode bayar & nomor pesanan langsung terbit.";
    }
    if (q.includes("garansi") || q.includes("rusak") || q.includes("penyok")) {
      return "Semua pengiriman dilindungi garansi tukar baru 7 hari jika barang penyok atau pecah saat diterima (cukup lampirkan video unboxing ke CS kami).";
    }
    if (q.includes("stok") || q.includes("ready")) {
      return "Seluruh 15 produk di katalog menampilkan jumlah stok real-time dan siap dikirim setiap Senin–Sabtu dari gudang Jakarta & Surabaya.";
    }
    return "Terima kasih sudah menghubungi Rakit Dapur! Pertanyaanmu sudah kami catat. Anda juga bisa klik tautan WhatsApp di bawah untuk terhubung langsung dengan admin kami.";
  }

  function sendLiveChatMessage(text) {
    const clean = text.trim();
    if (!clean) return;
    state.chatMessages.push({ sender: "user", text: clean });
    renderLiveChat();
    setTimeout(() => {
      state.chatMessages.push({ sender: "bot", text: getLiveChatReply(clean) });
      renderLiveChat();
    }, 320);
  }

  function openLiveChat() {
    if (!el.liveChatWidget) return;
    el.liveChatWidget.classList.remove("hidden");
    renderLiveChat();
    if (el.liveChatInput) el.liveChatInput.focus();
  }

  // Cart Calculations & Persistence
  function addToCart(productId, variantName, qty = 1, unitPriceOverride = null) {
    const product = getProductById(productId);
    if (!product) return;

    const available = getRemainingStock(productId);
    const inCartQty = state.cart
      .filter((i) => i.productId === productId)
      .reduce((sum, i) => sum + i.qty, 0);

    if (inCartQty + qty > available) {
      showToast(`Maaf, sisa stok ${product.name} hanya ${available} pcs.`);
      return;
    }

    const variant = product.variants.find((v) => v.name === variantName) || product.variants[0];
    const image = product.images[variant.imageIndex] || product.images[0];
    const unitPrice = unitPriceOverride ?? product.price;
    const isBundleItem = unitPriceOverride !== null;
    const key = `${product.id}::${variant.name}::${isBundleItem ? "bundle" : "reg"}`;

    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        productId: product.id,
        name: product.name,
        variantName: isBundleItem ? `${variant.name} (Paket Rakit -15%)` : variant.name,
        price: unitPrice,
        image,
        qty
      });
    }

    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
  }

  function calculateCartSummary(shippingMethodFee = null) {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    let discount = 0;
    let promoMeta = null;

    if (state.promoCode && DATA.promoCodes[state.promoCode]) {
      promoMeta = DATA.promoCodes[state.promoCode];
      if (promoMeta.type === "percent") {
        discount = Math.round(subtotal * promoMeta.value);
      } else if (promoMeta.type === "fixed") {
        if (!promoMeta.minSubtotal || subtotal >= promoMeta.minSubtotal) {
          discount = promoMeta.value;
        }
      }
    }

    discount = Math.min(discount, subtotal);
    const afterDiscount = subtotal - discount;
    const qualifiesFreeShipping = afterDiscount >= DATA.brand.freeShippingThreshold || subtotal === 0;
    const defaultShipping = qualifiesFreeShipping ? 0 : 18000;
    const shipping = shippingMethodFee !== null ? (qualifiesFreeShipping ? 0 : shippingMethodFee) : defaultShipping;
    const total = afterDiscount + shipping;

    return {
      subtotal,
      discount,
      promoMeta,
      qualifiesFreeShipping,
      shipping,
      total,
      itemCount: state.cart.reduce((sum, item) => sum + item.qty, 0)
    };
  }

  function renderCart() {
    const summary = calculateCartSummary();
    el.cartCountBadge.textContent = summary.itemCount;
    el.cartDrawerCount.textContent = `${summary.itemCount} item di keranjang`;

    // Free shipping bar
    const threshold = DATA.brand.freeShippingThreshold;
    const afterDiscount = Math.max(0, summary.subtotal - summary.discount);
    const pct = Math.min(100, Math.round((afterDiscount / threshold) * 100));
    el.shippingProgressBar.style.width = `${pct}%`;

    if (summary.itemCount === 0) {
      el.shippingProgressText.textContent = `Belanja min. ${formatIDR(threshold)} untuk Gratis Ongkir!`;
    } else if (summary.qualifiesFreeShipping) {
      el.shippingProgressText.textContent = "Selamat! Pesananmu sudah Gratis Ongkir.";
    } else {
      const remaining = threshold - afterDiscount;
      el.shippingProgressText.textContent = `Tambah ${formatIDR(remaining)} lagi untuk Gratis Ongkir!`;
    }

    if (state.cart.length === 0) {
      el.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <p><strong>Keranjang belanjamu masih kosong.</strong></p>
          <p>Mulai pilih wajan favorit atau rakit paket hemat 15%.</p>
        </div>
      `;
      el.cartDrawerFooter.classList.add("hidden");
    } else {
      el.cartDrawerFooter.classList.remove("hidden");
      el.cartItemsContainer.innerHTML = state.cart
        .map(
          (item) => `
          <div class="cart-item">
            <img src="${encodeAssetPath(item.image)}" alt="${escapeHtml(item.name)}" />
            <div class="cart-item-info">
              <h4>${escapeHtml(item.name)}</h4>
              <p class="cart-item-variant">${escapeHtml(item.variantName)}</p>
              <div class="cart-item-bottom">
                <div class="qty-stepper">
                  <button type="button" data-cart-dec="${escapeHtml(item.key)}" aria-label="Kurangi jumlah">-</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-inc="${escapeHtml(item.key)}" aria-label="Tambah jumlah">+</button>
                </div>
                <span class="cart-item-price">${formatIDR(item.price * item.qty)}</span>
                <button type="button" class="cart-remove" data-cart-remove="${escapeHtml(item.key)}">Hapus</button>
              </div>
            </div>
          </div>
        `
        )
        .join("");
    }

    if (summary.promoMeta && state.promoCode) {
      el.promoForm.classList.add("hidden");
      el.promoAppliedBar.classList.remove("hidden");
      el.promoAppliedText.textContent = `${state.promoCode} (${summary.promoMeta.label})`;
    } else {
      el.promoForm.classList.remove("hidden");
      el.promoAppliedBar.classList.add("hidden");
    }

    el.cartSubtotal.textContent = formatIDR(summary.subtotal);
    if (summary.discount > 0) {
      el.cartDiscountRow.classList.remove("hidden");
      el.cartDiscountAmount.textContent = `-${formatIDR(summary.discount)}`;
    } else {
      el.cartDiscountRow.classList.add("hidden");
    }
    el.cartShippingEstimate.textContent = summary.shipping === 0 ? "Gratis" : formatIDR(summary.shipping);
    el.cartTotal.textContent = formatIDR(summary.total);
  }

  function updateHeaderBadges() {
    if (state.wishlist.length > 0) {
      el.wishlistCountBadge.textContent = state.wishlist.length;
      el.wishlistCountBadge.classList.remove("hidden");
    } else {
      el.wishlistCountBadge.classList.add("hidden");
    }
    el.wishlistFilterBtn.classList.toggle("active", state.wishlistOnly);

    if (state.orders.length > 0) {
      el.ordersCountBadge.textContent = state.orders.length;
      el.ordersCountBadge.classList.remove("hidden");
    } else {
      el.ordersCountBadge.classList.add("hidden");
    }
  }

  // Modal & Drawer Helpers
  function closeAllOverlays() {
    el.backdrop.classList.add("hidden");
    el.productModal.classList.add("hidden");
    el.cartDrawer.classList.add("hidden");
    el.checkoutModal.classList.add("hidden");
    el.ordersModal.classList.add("hidden");
    if (el.quickAddModal) el.quickAddModal.classList.add("hidden");
    if (el.authorModal) el.authorModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function isAuthorUser() {
    return Boolean(state.currentUser && state.currentUser.role === "author");
  }

  function openAuthorModal() {
    if (!isAuthorUser()) {
      showToast("Fitur ini khusus untuk Author / Pemilik RakitDapur.");
      return;
    }
    closeAllOverlays();
    el.backdrop.classList.remove("hidden");
    el.authorModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    renderAuthorDashboard();
  }

  function renderAuthorDashboard() {
    if (!el.authorModalBody) return;
    const totalRevenue = state.orders.reduce((sum, o) => sum + (o.total || 0), 0);
    const pendingShip = state.orders.filter((o) => {
      const s = getOrderStage(o);
      return s === "unpaid" || s === "packing";
    }).length;

    const ordersRowsHtml =
      state.orders.length === 0
        ? `<p style="font-size:0.86rem; color:var(--ink-muted);">Belum ada pesanan masuk.</p>`
        : state.orders
            .map((ord) => {
              const stage = getOrderStage(ord);
              const label = getOrderStageLabel(ord);
              let nextBtn = "";
              if (stage === "unpaid") {
                nextBtn = `<button type="button" class="btn btn-primary btn-sm" data-author-stage="${escapeHtml(ord.id)}" data-next="packing">Tandai Dibayar / Kemas</button>`;
              } else if (stage === "packing") {
                nextBtn = `<button type="button" class="btn btn-primary btn-sm" data-author-stage="${escapeHtml(ord.id)}" data-next="shipped">Kirim Sekarang</button>`;
              } else if (stage === "shipped") {
                nextBtn = `<button type="button" class="btn btn-outline btn-sm" data-author-stage="${escapeHtml(ord.id)}" data-next="delivered">Tandai Sampai</button>`;
              }
              return `
                <div class="author-stock-row">
                  <div>
                    <strong>${escapeHtml(ord.id)}</strong> &bull; ${escapeHtml(ord.customerName)} (${formatIDR(ord.total)})
                    <div style="font-size:0.76rem; color:var(--ink-muted);">${escapeHtml(ord.payment)} &bull; Status: <strong>${escapeHtml(label)}</strong></div>
                  </div>
                  ${nextBtn || `<span class="order-status-pill stage-${stage}">Selesai</span>`}
                </div>
              `;
            })
            .join("");

    const stockRowsHtml = DATA.products
      .map((p) => {
        const left = getRemainingStock(p.id);
        return `
          <div class="author-stock-row">
            <div>
              <strong>${escapeHtml(p.name)}</strong>
              <div style="font-size:0.76rem; color:var(--ink-muted);">${escapeHtml(p.categoryLabel)} &bull; ${formatIDR(p.price)}</div>
            </div>
            <div class="qty-stepper">
              <button type="button" data-author-stock-dec="${p.id}" aria-label="Kurangi stok">-</button>
              <span>${left}</span>
              <button type="button" data-author-stock-inc="${p.id}" aria-label="Tambah stok">+</button>
            </div>
          </div>
        `;
      })
      .join("");

    el.authorModalBody.innerHTML = `
      <span class="eyebrow">Akses Khusus Pemilik</span>
      <h2 id="authorModalTitle">Panel Author RakitDapur</h2>
      <p style="margin:0.25rem 0 0; color:var(--ink-muted); font-size:0.9rem;">
        Kelola pesanan pelanggan, ubah status pengiriman, dan atur stok produk secara langsung.
      </p>

      <div class="author-stats-grid">
        <div class="author-stat-card"><span>Total Pesanan</span><strong>${state.orders.length}</strong></div>
        <div class="author-stat-card"><span>Perlu Diproses</span><strong>${pendingShip}</strong></div>
        <div class="author-stat-card"><span>Estimasi Omzet</span><strong>${formatIDR(totalRevenue)}</strong></div>
        <div class="author-stat-card"><span>Jumlah Produk</span><strong>${DATA.products.length} SKU</strong></div>
      </div>

      <h3 class="author-section-title">Kelola Pesanan Pelanggan</h3>
      <div class="author-stock-list">${ordersRowsHtml}</div>

      <h3 class="author-section-title">Kelola Stok Produk (${DATA.products.length} Produk)</h3>
      <div class="author-stock-list">${stockRowsHtml}</div>
    `;
  }

  function getMaxAddableQty(productId) {
    const remaining = getRemainingStock(productId);
    const inCartQty = state.cart
      .filter((i) => i.productId === productId)
      .reduce((sum, i) => sum + i.qty, 0);
    return Math.max(0, remaining - inCartQty);
  }

  function openQuickAddModal(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const maxAddable = getMaxAddableQty(productId);
    if (maxAddable <= 0) {
      showToast(`Stok ${product.name} sudah habis atau maksimal di keranjang.`);
      return;
    }

    state.activeQuickAddProduct = product.id;
    state.quickAddQty = 1;
    renderQuickAddModal();
    closeAllOverlays();
    el.backdrop.classList.remove("hidden");
    el.quickAddModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function renderQuickAddModal() {
    const product = getProductById(state.activeQuickAddProduct);
    if (!product || !el.quickAddModalBody) return;

    const variantIdx = state.selectedVariants[product.id] ?? 0;
    const variant = product.variants[variantIdx] || product.variants[0];
    const thumb = product.images[variant.imageIndex] || product.images[0];
    const maxAddable = getMaxAddableQty(product.id);
    state.quickAddQty = Math.max(1, Math.min(state.quickAddQty, maxAddable));

    const variantsHtml = product.variants
      .map(
        (v, idx) => `
        <button
          type="button"
          class="variant-chip ${idx === variantIdx ? "active" : ""}"
          data-qa-variant="${idx}"
        >
          <span class="variant-dot" style="background-color: ${v.color};"></span>
          <span>${escapeHtml(v.name)}</span>
        </button>
      `
      )
      .join("");

    const presetsHtml = [1, 2, 3, 5]
      .map(
        (num) => `
        <button
          type="button"
          class="qa-preset-btn ${state.quickAddQty === num ? "active" : ""}"
          data-qa-preset="${num}"
          ${num > maxAddable ? "disabled" : ""}
        >
          ${num} pcs
        </button>
      `
      )
      .join("");

    el.quickAddModalBody.innerHTML = `
      <div class="qa-header">
        <img src="${encodeAssetPath(thumb)}" alt="${escapeHtml(product.name)}" class="qa-thumb" />
        <div>
          <h3 id="quickAddTitle">${escapeHtml(product.name)}</h3>
          <div class="qa-meta-line">
            <span class="qa-unit-price">${formatIDR(product.price)}</span>
            <span class="stock-pill ${maxAddable <= 5 ? "low" : ""}">Bisa ditambah: ${maxAddable} pcs</span>
          </div>
        </div>
      </div>

      ${
        product.variants.length > 1
          ? `
        <div class="qa-section">
          <span class="qa-label">Pilih Varian: ${escapeHtml(variant.name)}</span>
          <div class="variant-chip-row">${variantsHtml}</div>
        </div>
      `
          : ""
      }

      <div class="qa-section">
        <span class="qa-label">Pilih Jumlah yang Dimasukkan ke Keranjang</span>
        <div class="qa-qty-controls">
          <div class="qty-stepper">
            <button type="button" id="qaQtyDec" aria-label="Kurangi jumlah">-</button>
            <input
              type="number"
              id="qaQtyInput"
              class="qa-qty-input"
              min="1"
              max="${maxAddable}"
              value="${state.quickAddQty}"
              aria-label="Jumlah produk"
            />
            <button type="button" id="qaQtyInc" aria-label="Tambah jumlah">+</button>
          </div>
          <div class="qa-presets">${presetsHtml}</div>
        </div>
      </div>

      <div class="qa-total-bar">
        <span>Subtotal (${state.quickAddQty} pcs)</span>
        <strong>${formatIDR(product.price * state.quickAddQty)}</strong>
      </div>

      <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
        <button type="button" class="btn btn-primary" style="flex:1;" id="qaConfirmAddBtn">
          Masukkan ke Keranjang
        </button>
        <button type="button" class="btn btn-outline" id="qaCancelBtn">Batal</button>
      </div>
    `;
  }

  function openProductModal(productId) {
    const product = getProductById(productId);
    if (!product) return;

    state.activeModalProduct = product.id;
    const variantIdx = state.selectedVariants[product.id] ?? 0;
    const activeVariant = product.variants[variantIdx] || product.variants[0];
    state.modalImageIdx = activeVariant.imageIndex ?? 0;
    state.modalQty = 1;

    renderProductModalContent();
    closeAllOverlays();
    el.backdrop.classList.remove("hidden");
    el.productModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function renderProductModalContent() {
    const product = getProductById(state.activeModalProduct);
    if (!product) return;

    const variantIdx = state.selectedVariants[product.id] ?? 0;
    const variant = product.variants[variantIdx] || product.variants[0];
    const mainImage = product.images[state.modalImageIdx] || product.images[0];
    const discountPct = getDiscountPercent(product);
    const stockLeft = getRemainingStock(product.id);
    const stockClass = stockLeft <= 0 ? "out" : stockLeft <= 10 ? "low" : "";

    const thumbsHtml = product.images
      .map(
        (img, idx) => `
        <button
          type="button"
          class="modal-thumb ${idx === state.modalImageIdx ? "active" : ""}"
          data-modal-thumb="${idx}"
          aria-label="Lihat foto ${idx + 1}"
        >
          <img src="${encodeAssetPath(img)}" alt="${escapeHtml(product.name)} foto ${idx + 1}" />
        </button>
      `
      )
      .join("");

    const variantsHtml = product.variants
      .map(
        (v, idx) => `
        <button
          type="button"
          class="variant-chip ${idx === variantIdx ? "active" : ""}"
          data-modal-variant="${idx}"
        >
          <span class="variant-dot" style="background-color: ${v.color};"></span>
          <span>${escapeHtml(v.name)}</span>
        </button>
      `
      )
      .join("");

    const specsHtml = Object.entries(product.specs)
      .map(
        ([k, v]) => `
        <tr>
          <th>${escapeHtml(k)}</th>
          <td>${escapeHtml(v)}</td>
        </tr>
      `
      )
      .join("");

    el.productModalBody.innerHTML = `
      <div class="modal-gallery">
        <div class="modal-main-img">
          <img src="${encodeAssetPath(mainImage)}" alt="${escapeHtml(product.name)}" />
        </div>
        <div class="modal-thumbs">${thumbsHtml}</div>
      </div>

      <div class="modal-details">
        <span class="eyebrow">${escapeHtml(product.categoryLabel)} &bull; SKU ${escapeHtml(product.sku)}</span>
        <h2 id="modalTitle">${escapeHtml(product.name)}</h2>
        <div class="product-rating">
          <span class="star">&#9733;</span> ${product.rating.toFixed(1)}
          <span>(${product.reviewCount} ulasan &bull; ${product.soldCount.toLocaleString("id-ID")} terjual)</span>
        </div>

        <div class="modal-price-row">
          <span class="price-now">${formatIDR(product.price)}</span>
          ${product.originalPrice > product.price ? `<span class="price-old">${formatIDR(product.originalPrice)}</span>` : ""}
          ${discountPct > 0 ? `<span class="badge-tag badge-discount">Hemat ${discountPct}%</span>` : ""}
          <span class="stock-pill ${stockClass}">Stok Tersedia: ${stockLeft} pcs</span>
        </div>

        <p>${escapeHtml(product.description)}</p>

        <div class="modal-variant-group">
          <label>Pilih Varian: <span>${escapeHtml(variant.name)}</span></label>
          <div class="variant-chip-row">${variantsHtml}</div>
        </div>

        <table class="spec-table">${specsHtml}</table>

        <div class="modal-buy-row">
          <div class="qty-stepper">
            <button type="button" id="modalQtyDec" aria-label="Kurangi jumlah">-</button>
            <span id="modalQtyVal">${state.modalQty}</span>
            <button type="button" id="modalQtyInc" aria-label="Tambah jumlah">+</button>
          </div>
          <button type="button" class="btn btn-primary" id="modalAddCartBtn" ${stockLeft <= 0 ? "disabled" : ""}>
            ${stockLeft <= 0 ? "Stok Habis" : `Tambah ke Keranjang &mdash; ${formatIDR(product.price * state.modalQty)}`}
          </button>
        </div>
      </div>
    `;
  }

  function openCartDrawer() {
    closeAllOverlays();
    el.backdrop.classList.remove("hidden");
    el.cartDrawer.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function openCheckoutModal() {
    if (state.cart.length === 0) {
      showToast("Keranjang masih kosong.");
      return;
    }

    closeAllOverlays();
    el.backdrop.classList.remove("hidden");
    el.checkoutModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    renderCheckoutForm();
  }

  function renderCheckoutForm(selectedCourierFee = 18000) {
    const summary = calculateCartSummary(selectedCourierFee);
    const itemsHtml = state.cart
      .map(
        (item) => `
        <li>
          <span>${escapeHtml(item.name)} (${escapeHtml(item.variantName)}) &times;${item.qty}</span>
          <strong>${formatIDR(item.price * item.qty)}</strong>
        </li>
      `
      )
      .join("");

    el.checkoutModalBody.innerHTML = `
      <h2 id="checkoutTitle" style="margin-bottom: 0.35rem;">Checkout &amp; Alur Pembayaran</h2>
      <p style="margin: 0 0 1rem; color: var(--ink-muted); font-size: 0.9rem;">
        Lengkapi alamat pengiriman dan pilih metode pembayaran untuk menyelesaikan pesanan di Rakit Dapur.
      </p>

      <div class="payment-stepper" aria-label="Alur pembayaran">
        <div class="pay-step active">
          <span class="pay-step-num">1</span>
          <span>Data &amp; Pengiriman</span>
        </div>
        <div class="pay-step active">
          <span class="pay-step-num">2</span>
          <span>Pilih Metode Bayar</span>
        </div>
        <div class="pay-step">
          <span class="pay-step-num">3</span>
          <span>Instruksi &amp; Konfirmasi</span>
        </div>
      </div>

      <div class="checkout-grid">
        <form id="checkoutForm" class="checkout-form">
          <div class="form-row-2">
            <div class="field">
              <label for="coName">Nama Lengkap *</label>
              <input id="coName" name="name" type="text" placeholder="Contoh: Nadia Pratama" required />
            </div>
            <div class="field">
              <label for="coPhone">Nomor WhatsApp *</label>
              <input id="coPhone" name="phone" type="tel" placeholder="0812xxxxxxxx" required />
            </div>
          </div>

          <div class="form-row-2">
            <div class="field">
              <label for="coCity">Kota / Kabupaten *</label>
              <input id="coCity" name="city" type="text" placeholder="Contoh: Jakarta Selatan" required />
            </div>
            <div class="field">
              <label for="coPostal">Kode Pos</label>
              <input id="coPostal" name="postal" type="text" placeholder="12345" />
            </div>
          </div>

          <div class="field">
            <label for="coAddress">Alamat Lengkap *</label>
            <textarea id="coAddress" name="address" rows="2" placeholder="Nama jalan, nomor rumah, RT/RW, patokan" required></textarea>
          </div>

          <div class="maps-picker-card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <strong style="font-size:0.84rem;">Cari &amp; Tandai Alamat via Google Maps</strong>
              <button type="button" class="btn btn-outline btn-sm" id="useMyLocationBtn">
                Gunakan Lokasi GPS Saya
              </button>
            </div>
            <div class="maps-toolbar">
              <input
                id="coMapSearch"
                type="text"
                placeholder="Cari lokasi (mis. Kemang Raya Jakarta / Malioboro)"
                autocomplete="off"
              />
              <button type="button" class="btn btn-outline btn-sm" id="mapSearchBtn">Cari di Peta</button>
              <button type="button" class="btn btn-primary btn-sm" id="applyMapAddressBtn">Terapkan</button>
            </div>
            <ul id="mapSuggestionsList" class="maps-suggestions hidden"></ul>
            <div class="maps-frame-wrap">
              <iframe
                id="checkoutMapFrame"
                class="maps-frame"
                title="Pratinjau Peta Google Maps Alamat Pengiriman"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Jakarta%2C%20Indonesia&amp;t=&amp;z=13&amp;ie=UTF8&amp;iwloc=&amp;output=embed"
              ></iframe>
            </div>
            <div class="maps-footer-row">
              <span id="mapStatusText">Ketik alamat atau klik Cari di Peta untuk verifikasi titik lokasi.</span>
              <a
                id="openGoogleMapsLink"
                href="https://www.google.com/maps/search/?api=1&amp;query=Indonesia"
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka Google Maps &nearr;
              </a>
            </div>
            <input type="hidden" id="coMapsUrl" name="mapsUrl" value="" />
          </div>

          <div class="form-row-2">
            <div class="field">
              <label for="coCourier">Kurir Pengiriman</label>
              <select id="coCourier" name="courier">
                <option value="18000">Reguler (JNE / J&amp;T) &mdash; ${summary.qualifiesFreeShipping ? "Gratis" : "Rp18.000"}</option>
                <option value="28000">Kilat Next-Day (SiCepat) &mdash; ${summary.qualifiesFreeShipping ? "Gratis" : "Rp28.000"}</option>
                <option value="35000">Instant Kurir (Jabodetabek/Sby) &mdash; ${summary.qualifiesFreeShipping ? "Gratis" : "Rp35.000"}</option>
              </select>
            </div>
            <div class="field">
              <label for="coPayment">Metode Pembayaran</label>
              <select id="coPayment" name="payment">
                <option value="QRIS Instan">QRIS Instan (GoPay/OVO/Dana/M-Banking)</option>
                <option value="Transfer Virtual Account BCA">Transfer Virtual Account BCA</option>
                <option value="Transfer Virtual Account Mandiri">Transfer Virtual Account Mandiri</option>
                <option value="COD (Bayar di Tempat)">COD (Bayar di Tempat)</option>
              </select>
            </div>
          </div>

          <div class="field">
            <label for="coNote">Catatan untuk Penjual (Opsional)</label>
            <input id="coNote" name="note" type="text" placeholder="Contoh: Tolong ekstra bubble wrap untuk kado" />
          </div>

          <button type="submit" class="btn btn-primary btn-full">
            Buat Pesanan Sekarang &mdash; <span id="checkoutSubmitTotal">${formatIDR(summary.total)}</span>
          </button>
        </form>

        <aside class="checkout-summary">
          <h3>Ringkasan Belanja</h3>
          <ul class="checkout-items-mini">${itemsHtml}</ul>
          <div class="cart-totals">
            <div class="price-row">
              <span>Subtotal</span>
              <span>${formatIDR(summary.subtotal)}</span>
            </div>
            ${
              summary.discount > 0
                ? `<div class="price-row savings"><span>Diskon (${escapeHtml(state.promoCode)})</span><span>-${formatIDR(summary.discount)}</span></div>`
                : ""
            }
            <div class="price-row">
              <span>Ongkos Kirim</span>
              <span id="checkoutShippingVal">${summary.shipping === 0 ? "Gratis" : formatIDR(summary.shipping)}</span>
            </div>
            <div class="price-row total">
              <span>Total Pembayaran</span>
              <strong id="checkoutTotalVal">${formatIDR(summary.total)}</strong>
            </div>
          </div>
        </aside>
      </div>
    `;

    const courierSelect = document.getElementById("coCourier");
    if (state.currentUser && !state.currentUser.isGuest) {
      const nameInput = document.getElementById("coName");
      const phoneInput = document.getElementById("coPhone");
      if (nameInput && !nameInput.value) nameInput.value = state.currentUser.name || "";
      if (phoneInput && !phoneInput.value) phoneInput.value = state.currentUser.phone || "";
    }
    courierSelect.value = String(selectedCourierFee);
    courierSelect.addEventListener("change", () => {
      const fee = Number(courierSelect.value);
      const updated = calculateCartSummary(fee);
      document.getElementById("checkoutShippingVal").textContent =
        updated.shipping === 0 ? "Gratis" : formatIDR(updated.shipping);
      document.getElementById("checkoutTotalVal").textContent = formatIDR(updated.total);
      document.getElementById("checkoutSubmitTotal").textContent = formatIDR(updated.total);
    });

    setupCheckoutGoogleMaps();
    document.getElementById("checkoutForm").addEventListener("submit", handleOrderSubmit);
  }

  function setupCheckoutGoogleMaps() {
    const mapSearchInput = document.getElementById("coMapSearch");
    const mapSearchBtn = document.getElementById("mapSearchBtn");
    const applyMapBtn = document.getElementById("applyMapAddressBtn");
    const useMyLocBtn = document.getElementById("useMyLocationBtn");
    const suggestionsEl = document.getElementById("mapSuggestionsList");
    const mapFrame = document.getElementById("checkoutMapFrame");
    const openLink = document.getElementById("openGoogleMapsLink");
    const statusText = document.getElementById("mapStatusText");
    const mapsUrlInput = document.getElementById("coMapsUrl");
    const addressInput = document.getElementById("coAddress");
    const cityInput = document.getElementById("coCity");
    const postalInput = document.getElementById("coPostal");

    if (!mapFrame || !openLink) return;

    let lastMatchedMeta = null;

    function updateMapPreview(queryOrCoords, labelText) {
      const q = encodeURIComponent(queryOrCoords);
      mapFrame.src = `https://maps.google.com/maps?q=${q}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
      const externalUrl = `https://www.google.com/maps/search/?api=1&query=${q}`;
      openLink.href = externalUrl;
      if (mapsUrlInput) mapsUrlInput.value = externalUrl;
      if (statusText && labelText) statusText.textContent = labelText;
    }

    function applyMapAddressToForm() {
      const typedQuery = mapSearchInput ? mapSearchInput.value.trim() : "";
      let appliedAddress = "";

      if (lastMatchedMeta && lastMatchedMeta.displayName) {
        appliedAddress = typedQuery && !lastMatchedMeta.fromSelection
          ? `${typedQuery} (${lastMatchedMeta.displayName})`
          : lastMatchedMeta.displayName;
        if (cityInput && lastMatchedMeta.city) cityInput.value = lastMatchedMeta.city;
        if (postalInput && lastMatchedMeta.postal) postalInput.value = lastMatchedMeta.postal;
      } else {
        appliedAddress = typedQuery;
      }

      if (!appliedAddress) {
        showToast("Ketik alamat di kolom pencarian peta terlebih dahulu.");
        if (mapSearchInput) mapSearchInput.focus();
        return;
      }

      if (addressInput) {
        addressInput.value = appliedAddress;
        addressInput.focus();
      }

      const mapQuery =
        lastMatchedMeta && lastMatchedMeta.coords
          ? lastMatchedMeta.coords
          : appliedAddress;
      updateMapPreview(mapQuery, "Alamat berhasil diterapkan ke form Alamat Lengkap.");
      if (suggestionsEl) suggestionsEl.classList.add("hidden");
      showToast("Alamat diterapkan ke Alamat Lengkap!");
    }

    async function searchPlaces(query) {
      const trimmed = query.trim();
      if (!trimmed) {
        showToast("Masukkan nama jalan, perumahan, atau kota untuk dicari.");
        return;
      }

      lastMatchedMeta = null;
      updateMapPreview(trimmed, `Menampilkan peta untuk: ${trimmed} — klik Terapkan untuk mengisi Alamat Lengkap.`);

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&countrycodes=id&q=${encodeURIComponent(trimmed)}`
        );
        if (!res.ok) return;
        const results = await res.json();
        if (!Array.isArray(results) || results.length === 0) {
          suggestionsEl.classList.add("hidden");
          return;
        }

        const top = results[0];
        const topAddr = top.address || {};
        lastMatchedMeta = {
          displayName: top.display_name,
          city: topAddr.city || topAddr.town || topAddr.county || topAddr.state_district || topAddr.state || "",
          postal: topAddr.postcode || "",
          coords: `${top.lat},${top.lon}`,
          fromSelection: false
        };

        suggestionsEl.innerHTML = results
          .map((place) => {
            const addr = place.address || {};
            const cityGuess = addr.city || addr.town || addr.county || addr.state_district || addr.state || "";
            const postGuess = addr.postcode || "";
            return `
              <li>
                <button
                  type="button"
                  data-lat="${escapeHtml(place.lat)}"
                  data-lon="${escapeHtml(place.lon)}"
                  data-display="${escapeHtml(place.display_name)}"
                  data-city="${escapeHtml(cityGuess)}"
                  data-postal="${escapeHtml(postGuess)}"
                >
                  ${escapeHtml(place.display_name)}
                </button>
              </li>
            `;
          })
          .join("");
        suggestionsEl.classList.remove("hidden");
      } catch {
        suggestionsEl.classList.add("hidden");
      }
    }

    if (mapSearchBtn) {
      mapSearchBtn.addEventListener("click", () => {
        const query = mapSearchInput.value.trim() || addressInput.value.trim() || cityInput.value.trim();
        searchPlaces(query);
      });
    }

    if (applyMapBtn) {
      applyMapBtn.addEventListener("click", applyMapAddressToForm);
    }

    if (mapSearchInput) {
      mapSearchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          searchPlaces(mapSearchInput.value);
        }
      });
    }

    if (suggestionsEl) {
      suggestionsEl.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-lat]");
        if (!btn) return;
        const coords = `${btn.dataset.lat},${btn.dataset.lon}`;
        lastMatchedMeta = {
          displayName: btn.dataset.display,
          city: btn.dataset.city || "",
          postal: btn.dataset.postal || "",
          coords,
          fromSelection: true
        };
        if (mapSearchInput) mapSearchInput.value = btn.dataset.display;
        suggestionsEl.classList.add("hidden");
        updateMapPreview(coords, "Titik Google Maps dipilih. Klik Terapkan atau langsung cek alamat.");
        applyMapAddressToForm();
      });
    }

    if (addressInput) {
      addressInput.addEventListener("blur", () => {
        const combined = [addressInput.value.trim(), cityInput ? cityInput.value.trim() : ""]
          .filter(Boolean)
          .join(", ");
        if (combined && !mapsUrlInput.value) {
          updateMapPreview(combined, "Peta disinkronkan dengan alamat Anda.");
        }
      });
    }

    if (useMyLocBtn) {
      useMyLocBtn.addEventListener("click", () => {
        if (!navigator.geolocation) {
          showToast("Browser Anda tidak mendukung deteksi GPS.");
          return;
        }
        statusText.textContent = "Mendeteksi lokasi GPS Anda...";
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            const lat = pos.coords.latitude.toFixed(6);
            const lon = pos.coords.longitude.toFixed(6);
            const coords = `${lat},${lon}`;
            lastMatchedMeta = {
              displayName: `Titik Koordinat GPS: ${coords}`,
              city: "",
              postal: "",
              coords,
              fromSelection: true
            };
            updateMapPreview(coords, `Lokasi GPS ditemukan (${coords}).`);

            try {
              const res = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&addressdetails=1&lat=${lat}&lon=${lon}`
              );
              if (res.ok) {
                const data = await res.json();
                const addr = data.address || {};
                const cityGuess = addr.city || addr.town || addr.county || addr.state_district || "";
                lastMatchedMeta = {
                  displayName: data.display_name || `Titik Koordinat GPS: ${coords}`,
                  city: cityGuess,
                  postal: addr.postcode || "",
                  coords,
                  fromSelection: true
                };
                if (mapSearchInput && data.display_name) mapSearchInput.value = data.display_name;
                applyMapAddressToForm();
              }
            } catch {
              if (mapSearchInput) mapSearchInput.value = `Titik Koordinat GPS: ${coords}`;
              applyMapAddressToForm();
            }
          },
          () => {
            statusText.textContent = "Izin lokasi ditolak. Silakan ketik alamat di kolom pencarian peta.";
            showToast("Tidak dapat mengakses GPS. Ketik alamat di kolom Cari di Peta.");
          },
          { enableHighAccuracy: true, timeout: 8000 }
        );
      });
    }
  }

  function handleOrderSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const fee = Number(form.courier.value);
    const courierLabel = form.courier.options[form.courier.selectedIndex].text.split(" — ")[0];
    const summary = calculateCartSummary(fee);

    const orderId = "RD-" + Date.now().toString().slice(-6);
    const isCod = form.payment.value.includes("COD");
    const newOrder = {
      id: orderId,
      createdAt: new Date().toLocaleString("id-ID", {
        dateStyle: "medium",
        timeStyle: "short"
      }),
      customerName: form.name.value.trim(),
      phone: form.phone.value.trim(),
      city: form.city.value.trim(),
      address: form.address.value.trim(),
      mapsUrl:
        (form.mapsUrl && form.mapsUrl.value.trim()) ||
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${form.address.value.trim()}, ${form.city.value.trim()}`
        )}`,
      courier: courierLabel,
      payment: form.payment.value,
      note: form.note.value.trim(),
      items: state.cart.map((i) => ({ ...i })),
      subtotal: summary.subtotal,
      discount: summary.discount,
      shipping: summary.shipping,
      total: summary.total,
      stage: "unpaid",
      status: isCod ? "Belum Bayar (COD)" : "Belum Bayar",
      trackingCode: `RDEXP-${orderId.replace("RD-", "")}`
    };

    state.orders.unshift(newOrder);
    saveStorage(STORAGE_KEYS.ORDERS, state.orders);

    // Update remaining stock for purchased items
    newOrder.items.forEach((it) => {
      state.stockSold[it.productId] = (state.stockSold[it.productId] || 0) + it.qty;
    });
    saveStorage(STORAGE_KEYS.STOCK_SOLD, state.stockSold);

    // Clear cart & promo after successful order
    state.cart = [];
    state.promoCode = null;
    saveStorage(STORAGE_KEYS.CART, state.cart);
    saveStorage(STORAGE_KEYS.PROMO, state.promoCode);
    renderCart();
    renderCatalog();
    updateHeaderBadges();

    let payInstructionHtml = "";
    if (newOrder.payment.includes("QRIS")) {
      payInstructionHtml = `
        <div class="payment-instruction-box">
          <strong>Langkah 3 &mdash; Pembayaran QRIS Instan</strong>
          <p style="margin: 0.25rem 0 0;">Scan QRIS Rakit Dapur melalui aplikasi GoPay, OVO, Dana, ShopeePay, atau Mobile Banking senilai <strong>${formatIDR(newOrder.total)}</strong>.</p>
          <strong class="pay-code">ID QRIS: ID102026${newOrder.id.replace("RD-", "")}</strong>
        </div>
      `;
    } else if (newOrder.payment.includes("BCA")) {
      payInstructionHtml = `
        <div class="payment-instruction-box">
          <strong>Langkah 3 &mdash; Transfer Virtual Account BCA</strong>
          <p style="margin: 0.25rem 0 0;">Transfer tepat sesuai total tagihan sebelum 1x24 jam ke nomor VA berikut:</p>
          <strong class="pay-code">8801 0812 ${newOrder.id.replace("RD-", "")}</strong>
        </div>
      `;
    } else if (newOrder.payment.includes("Mandiri")) {
      payInstructionHtml = `
        <div class="payment-instruction-box">
          <strong>Langkah 3 &mdash; Transfer Virtual Account Mandiri</strong>
          <p style="margin: 0.25rem 0 0;">Selesaikan pembayaran melalui Livin' by Mandiri / ATM ke kode VA:</p>
          <strong class="pay-code">8950 8800 ${newOrder.id.replace("RD-", "")}</strong>
        </div>
      `;
    } else {
      payInstructionHtml = `
        <div class="payment-instruction-box">
          <strong>Langkah 3 &mdash; Pembayaran COD (Bayar di Tempat)</strong>
          <p style="margin: 0.25rem 0 0;">Siapkan uang tunai sebesar <strong>${formatIDR(newOrder.total)}</strong> saat kurir tiba di alamat tujuan.</p>
        </div>
      `;
    }

    const waLines = [
      `Halo Rakit Dapur! Saya baru membuat pesanan *${newOrder.id}*`,
      `Nama: ${newOrder.customerName}`,
      `Alamat: ${newOrder.address}, ${newOrder.city}`,
      `Pin Google Maps: ${newOrder.mapsUrl}`,
      `Kurir: ${newOrder.courier} | Bayar: ${newOrder.payment}`,
      `Total: ${formatIDR(newOrder.total)}`,
      "",
      "Daftar Barang:",
      ...newOrder.items.map((it) => `- ${it.name} (${it.variantName}) x${it.qty}`)
    ].join("\n");
    const waUrl = `https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(waLines)}`;

    el.checkoutModalBody.innerHTML = `
      <div class="payment-stepper" aria-label="Alur pembayaran selesai">
        <div class="pay-step done"><span class="pay-step-num">&#10003;</span><span>Data &amp; Pengiriman</span></div>
        <div class="pay-step done"><span class="pay-step-num">&#10003;</span><span>Metode Bayar Dipilih</span></div>
        <div class="pay-step active"><span class="pay-step-num">3</span><span>Instruksi &amp; Konfirmasi</span></div>
      </div>

      <div class="order-success">
        <div class="success-check">&#10003;</div>
        <h2>Pesanan Berhasil Dibuat!</h2>
        <p style="color: var(--ink-muted);">
          Terima kasih, <strong>${escapeHtml(newOrder.customerName)}</strong>. Pesananmu sudah tercatat dengan nomor:
        </p>
        <div class="order-meta-box">
          <p><strong>No. Pesanan:</strong> ${escapeHtml(newOrder.id)}</p>
          <p><strong>Tanggal:</strong> ${escapeHtml(newOrder.createdAt)}</p>
          <p><strong>Pengiriman:</strong> ${escapeHtml(newOrder.courier)} ke ${escapeHtml(newOrder.city)}</p>
          <p><strong>Lokasi Maps:</strong> <a href="${escapeHtml(newOrder.mapsUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent); font-weight:600;">Buka Pin Google Maps &nearr;</a></p>
          <p><strong>Pembayaran:</strong> ${escapeHtml(newOrder.payment)}</p>
          <p><strong>Total Tagihan:</strong> <strong style="color: var(--accent);">${formatIDR(newOrder.total)}</strong></p>
        </div>
        ${payInstructionHtml}
        <div style="display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            Konfirmasi via WhatsApp
          </a>
          <button type="button" class="btn btn-outline" id="viewCreatedOrderBtn">Pantau Pesanan</button>
          <button type="button" class="btn btn-outline" id="finishOrderModalBtn">Lanjut Belanja</button>
        </div>
      </div>
    `;

    document.getElementById("viewCreatedOrderBtn").addEventListener("click", () => {
      state.activeOrderTab = "unpaid";
      openOrdersModal();
    });
    document.getElementById("finishOrderModalBtn").addEventListener("click", closeAllOverlays);
  }

  function getOrderStage(ord) {
    if (ord.stage) return ord.stage;
    if (ord.payment && ord.payment.includes("COD")) return "unpaid";
    return "packing";
  }

  function getOrderStageLabel(ord) {
    const stage = getOrderStage(ord);
    if (stage === "unpaid") {
      return ord.payment && ord.payment.includes("COD") ? "Belum Bayar (COD)" : "Belum Bayar";
    }
    if (stage === "packing") return "Dikemas";
    if (stage === "shipped") return "Dikirim";
    if (stage === "delivered") {
      return ord.review ? `Selesai • Dinilai ★${ord.review.rating}` : "Paket Sudah Sampai";
    }
    return ord.status || "Menunggu Konfirmasi";
  }

  function renderOrdersModalContent() {
    if (!el.ordersTabsBar || !el.ordersListContainer) return;

    const tabs = [
      { id: "all", label: "Semua" },
      { id: "unpaid", label: "Belum Bayar" },
      { id: "packing", label: "Dikemas" },
      { id: "shipped", label: "Dikirim" },
      { id: "delivered", label: "Beri Penilaian" }
    ];

    el.ordersTabsBar.innerHTML = tabs
      .map((t) => {
        const count =
          t.id === "all"
            ? state.orders.length
            : state.orders.filter((o) => getOrderStage(o) === t.id).length;
        const active = state.activeOrderTab === t.id ? "active" : "";
        return `
          <button type="button" class="order-tab-btn ${active}" data-order-tab="${t.id}" role="tab">
            ${escapeHtml(t.label)} (${count})
          </button>
        `;
      })
      .join("");

    const filteredOrders =
      state.activeOrderTab === "all"
        ? state.orders
        : state.orders.filter((o) => getOrderStage(o) === state.activeOrderTab);

    if (filteredOrders.length === 0) {
      el.ordersListContainer.innerHTML = `
        <div class="cart-empty">
          <p><strong>Tidak ada pesanan pada status ini.</strong></p>
          <p>Pesanan akan muncul di sini sesuai tahapan pembayaran &amp; pengiriman.</p>
        </div>
      `;
      return;
    }

    el.ordersListContainer.innerHTML = filteredOrders
      .map((ord) => {
        const stage = getOrderStage(ord);
        const label = getOrderStageLabel(ord);
        const isCod = ord.payment && ord.payment.includes("COD");
        const tracking = ord.trackingCode || `RDEXP-${ord.id.replace("RD-", "")}`;

        let stageSectionHtml = "";
        if (stage === "unpaid") {
          stageSectionHtml = `
            <div class="order-action-bar">
              <span class="order-action-hint">
                ${isCod ? "Pesanan COD — siapkan pembayaran tunai saat kurir tiba." : "Menunggu konfirmasi pembayaran QRIS / Transfer VA."}
              </span>
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-advance-order="${escapeHtml(ord.id)}"
                data-next-stage="packing"
              >
                ${isCod ? "Proses ke Dikemas" : "Sudah Bayar &rarr; Kemas"}
              </button>
            </div>
          `;
        } else if (stage === "packing") {
          stageSectionHtml = `
            <div class="order-action-bar">
              <span class="order-action-hint">
                ${
                  isAuthorUser()
                    ? "Paket sedang disiapkan di gudang. Klik tombol untuk kirim pesanan."
                    : "Paket sedang disiapkan &amp; dikemas oleh tim RakitDapur."
                }
              </span>
              ${
                isAuthorUser()
                  ? `<button
                      type="button"
                      class="btn btn-primary btn-sm"
                      data-advance-order="${escapeHtml(ord.id)}"
                      data-next-stage="shipped"
                    >
                      Kirim Paket Sekarang &rarr;
                    </button>`
                  : ""
              }
            </div>
          `;
        } else if (stage === "shipped") {
          stageSectionHtml = `
            <div class="order-action-bar">
              <span class="order-action-hint">No. Resi: <strong>${escapeHtml(tracking)}</strong> (${escapeHtml(ord.courier)})</span>
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-advance-order="${escapeHtml(ord.id)}"
                data-next-stage="delivered"
              >
                Paket Sudah Sampai &#10003;
              </button>
            </div>
          `;
        } else if (stage === "delivered") {
          if (ord.review) {
            stageSectionHtml = `
              <div class="order-rated-summary">
                <strong>Penilaian Anda: ${"&#9733;".repeat(ord.review.rating)}</strong> &mdash; "${escapeHtml(ord.review.comment)}"
              </div>
            `;
          } else {
            const draftStars = state.orderRatingDrafts[ord.id] || 5;
            const starsHtml = [1, 2, 3, 4, 5]
              .map(
                (s) => `
                <button
                  type="button"
                  class="rate-star-btn ${s <= draftStars ? "active" : ""}"
                  data-rate-order="${escapeHtml(ord.id)}"
                  data-rate-star="${s}"
                  aria-label="Beri ${s} bintang"
                >
                  &#9733;
                </button>
              `
              )
              .join("");

            stageSectionHtml = `
              <div class="order-rate-box">
                <strong style="font-size:0.86rem; display:block; margin-bottom:0.25rem;">
                  Paket sudah sampai! Beri penilaian untuk pesanan ini:
                </strong>
                <div class="order-rate-stars">${starsHtml}</div>
                <form class="order-rate-form" data-submit-order-review="${escapeHtml(ord.id)}">
                  <textarea
                    rows="2"
                    placeholder="Bagaimana kualitas produk & pengemasannya?"
                    required
                  ></textarea>
                  <div style="display:flex; justify-content:flex-end;">
                    <button type="submit" class="btn btn-primary btn-sm">Kirim Penilaian</button>
                  </div>
                </form>
              </div>
            `;
          }
        }

        return `
          <div class="order-history-card">
            <div class="order-history-top">
              <div>
                <strong>${escapeHtml(ord.id)}</strong>
                <span style="color: var(--ink-muted); font-size: 0.82rem;"> &bull; ${escapeHtml(ord.createdAt)}</span>
              </div>
              <span class="order-status-pill stage-${stage}">${escapeHtml(label)}</span>
            </div>
            <p style="margin: 0 0 0.4rem; font-size: 0.85rem; color: var(--ink-muted);">
              ${ord.items.map((i) => `${escapeHtml(i.name)} (&times;${i.qty})`).join(", ")}
            </p>
            <div style="display: flex; justify-content: space-between; font-size: 0.86rem; flex-wrap: wrap; gap: 0.4rem;">
              <span>${escapeHtml(ord.payment)} &bull; ${escapeHtml(ord.courier)}</span>
              <strong>${formatIDR(ord.total)}</strong>
            </div>
            ${stageSectionHtml}
          </div>
        `;
      })
      .join("");
  }

  function openOrdersModal() {
    closeAllOverlays();
    el.backdrop.classList.remove("hidden");
    el.ordersModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    renderOrdersModalContent();
  }

  // Event Wiring
  function bindEvents() {
    // Route Links (Navbar, Brand, Breadcrumbs, CTAs, Footer)
    document.addEventListener("click", (e) => {
      const routeLink = e.target.closest("[data-route]");
      if (routeLink) {
        e.preventDefault();
        navigateTo(routeLink.dataset.route);
        return;
      }

      const jumpCard = e.target.closest("[data-category-jump]");
      if (jumpCard) {
        state.category = jumpCard.dataset.categoryJump;
        state.wishlistOnly = false;
        renderCategoryFilters();
        updateHeaderBadges();
        renderCatalog();
        navigateTo("katalog");
        return;
      }

      const catMiniTrigger = e.target.closest(".cat-mini-card [data-open-modal]");
      if (catMiniTrigger) {
        openProductModal(catMiniTrigger.dataset.openModal);
      }
    });

    window.addEventListener("hashchange", () => {
      navigateTo(resolveInitialRoute(), false);
    });

    // Search
    el.searchInput.addEventListener("input", () => {
      state.search = el.searchInput.value;
      el.clearSearchBtn.classList.toggle("hidden", !state.search);
      if (state.search.trim() && state.currentRoute !== "katalog") {
        navigateTo("katalog");
      }
      renderCatalog();
    });

    el.clearSearchBtn.addEventListener("click", () => {
      state.search = "";
      el.searchInput.value = "";
      el.clearSearchBtn.classList.add("hidden");
      renderCatalog();
    });

    // Sort
    el.sortSelect.addEventListener("change", () => {
      state.sort = el.sortSelect.value;
      renderCatalog();
    });

    // Category Filter Bar
    el.categoryFilterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      const cat = btn.dataset.cat;
      if (cat === "wishlist") {
        state.wishlistOnly = true;
      } else {
        state.wishlistOnly = false;
        state.category = cat;
      }
      renderCategoryFilters();
      updateHeaderBadges();
      renderCatalog();
    });

    // Reset Filters
    el.resetFiltersBtn.addEventListener("click", () => {
      state.category = "all";
      state.search = "";
      state.wishlistOnly = false;
      el.searchInput.value = "";
      el.clearSearchBtn.classList.add("hidden");
      renderCategoryFilters();
      updateHeaderBadges();
      renderCatalog();
    });

    // Header Wishlist & Orders & Cart
    el.wishlistFilterBtn.addEventListener("click", () => {
      state.wishlistOnly = state.currentRoute === "katalog" ? !state.wishlistOnly : true;
      renderCategoryFilters();
      updateHeaderBadges();
      renderCatalog();
      navigateTo("katalog");
    });

    el.ordersBtn.addEventListener("click", openOrdersModal);
    el.openCartBtn.addEventListener("click", openCartDrawer);

    // Product Grid Interactions (Swatches, Quick-View, Wishlist, Quick-Add)
    el.productGrid.addEventListener("click", (e) => {
      const swatch = e.target.closest("[data-swatch-product]");
      if (swatch) {
        const pid = swatch.dataset.swatchProduct;
        const idx = Number(swatch.dataset.swatchIndex);
        state.selectedVariants[pid] = idx;
        renderCatalog();
        return;
      }

      const wishBtn = e.target.closest("[data-toggle-wishlist]");
      if (wishBtn) {
        const pid = wishBtn.dataset.toggleWishlist;
        const exists = state.wishlist.includes(pid);
        if (exists) {
          state.wishlist = state.wishlist.filter((id) => id !== pid);
          showToast("Dihapus dari daftar suka.");
        } else {
          state.wishlist.push(pid);
          showToast("Disimpan ke daftar suka.");
        }
        saveStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
        renderCategoryFilters();
        updateHeaderBadges();
        renderCatalog();
        return;
      }

      const quickAddBtn = e.target.closest("[data-quick-add]");
      if (quickAddBtn) {
        openQuickAddModal(quickAddBtn.dataset.quickAdd);
        return;
      }

      const modalTrigger = e.target.closest("[data-open-modal]");
      if (modalTrigger) {
        openProductModal(modalTrigger.dataset.openModal);
      }
    });

    // Hero Quick View button
    document.querySelectorAll("[data-quick-view]").forEach((btn) => {
      btn.addEventListener("click", () => openProductModal(btn.dataset.quickView));
    });

    // Product Modal Interactions
    el.productModalBody.addEventListener("click", (e) => {
      const thumb = e.target.closest("[data-modal-thumb]");
      if (thumb) {
        state.modalImageIdx = Number(thumb.dataset.modalThumb);
        renderProductModalContent();
        return;
      }

      const variantChip = e.target.closest("[data-modal-variant]");
      if (variantChip) {
        const product = getProductById(state.activeModalProduct);
        if (!product) return;
        const vIdx = Number(variantChip.dataset.modalVariant);
        state.selectedVariants[product.id] = vIdx;
        const v = product.variants[vIdx];
        if (v && typeof v.imageIndex === "number") {
          state.modalImageIdx = v.imageIndex;
        }
        renderProductModalContent();
        renderCatalog();
        return;
      }

      if (e.target.id === "modalQtyDec") {
        state.modalQty = Math.max(1, state.modalQty - 1);
        renderProductModalContent();
        return;
      }

      if (e.target.id === "modalQtyInc") {
        const maxStock = getRemainingStock(state.activeModalProduct);
        if (state.modalQty < maxStock) {
          state.modalQty += 1;
          renderProductModalContent();
        } else {
          showToast(`Maksimal sesuai sisa stok (${maxStock} pcs).`);
        }
        return;
      }

      if (e.target.id === "modalAddCartBtn") {
        const product = getProductById(state.activeModalProduct);
        if (!product) return;
        const variant = getSelectedVariant(product);
        addToCart(product.id, variant.name, state.modalQty);
        closeAllOverlays();
        openCartDrawer();
        showToast(`${product.name} masuk ke keranjang!`);
      }
    });

    // Bundle Builder & Presets Interactions
    document.querySelectorAll("[data-bundle-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = BUNDLE_PRESETS[btn.dataset.bundlePreset];
        if (!preset) return;
        state.bundle = {
          cookware: preset.cookware,
          prep: preset.prep,
          accessories: preset.accessories
        };
        document.querySelectorAll("[data-bundle-preset]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderBundleBuilder();
        showToast(`${preset.label} diterapkan!`);
      });
    });

    el.bundleSelector.addEventListener("click", (e) => {
      const opt = e.target.closest("[data-bundle-group]");
      if (!opt) return;
      state.bundle[opt.dataset.bundleGroup] = opt.dataset.bundleId;
      document.querySelectorAll("[data-bundle-preset]").forEach((b) => b.classList.remove("active"));
      renderBundleBuilder();
    });

    el.addBundleToCartBtn.addEventListener("click", () => {
      const picked = [
        getProductById(state.bundle.cookware),
        getProductById(state.bundle.prep),
        getProductById(state.bundle.accessories)
      ].filter(Boolean);

      picked.forEach((p) => {
        const discountedPrice = Math.round(p.price * (1 - DATA.brand.bundleDiscountRate));
        addToCart(p.id, p.variants[0].name, 1, discountedPrice);
      });

      openCartDrawer();
      showToast("3 produk Paket Rakit Hemat (-15%) masuk keranjang!");
    });

    // Cart Drawer Interactions
    el.cartItemsContainer.addEventListener("click", (e) => {
      const dec = e.target.closest("[data-cart-dec]");
      if (dec) {
        const key = dec.dataset.cartDec;
        const item = state.cart.find((i) => i.key === key);
        if (item) {
          if (item.qty > 1) item.qty -= 1;
          else state.cart = state.cart.filter((i) => i.key !== key);
          saveStorage(STORAGE_KEYS.CART, state.cart);
          renderCart();
        }
        return;
      }

      const inc = e.target.closest("[data-cart-inc]");
      if (inc) {
        const key = inc.dataset.cartInc;
        const item = state.cart.find((i) => i.key === key);
        if (item) {
          const available = getRemainingStock(item.productId);
          const totalInCart = state.cart
            .filter((i) => i.productId === item.productId)
            .reduce((sum, i) => sum + i.qty, 0);
          if (totalInCart < available) {
            item.qty += 1;
            saveStorage(STORAGE_KEYS.CART, state.cart);
            renderCart();
          } else {
            showToast(`Stok ${item.name} hanya tersisa ${available} pcs.`);
          }
        }
        return;
      }

      const rem = e.target.closest("[data-cart-remove]");
      if (rem) {
        const key = rem.dataset.cartRemove;
        state.cart = state.cart.filter((i) => i.key !== key);
        saveStorage(STORAGE_KEYS.CART, state.cart);
        renderCart();
      }
    });

    // Promo Code Form
    el.promoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = el.promoInput.value.trim().toUpperCase();
      if (!code) return;

      const promo = DATA.promoCodes[code];
      if (!promo) {
        showToast("Kode promo tidak ditemukan.");
        return;
      }

      const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
      if (promo.minSubtotal && subtotal < promo.minSubtotal) {
        showToast(`Kode ${code} membutuhkan minimal belanja ${formatIDR(promo.minSubtotal)}.`);
        return;
      }

      state.promoCode = code;
      saveStorage(STORAGE_KEYS.PROMO, code);
      el.promoInput.value = "";
      renderCart();
      showToast(`Kode promo ${code} berhasil diterapkan!`);
    });

    el.removePromoBtn.addEventListener("click", () => {
      state.promoCode = null;
      saveStorage(STORAGE_KEYS.PROMO, null);
      renderCart();
      showToast("Kode promo dihapus.");
    });

    el.proceedCheckoutBtn.addEventListener("click", openCheckoutModal);

    // Copy Promo Code Pills
    document.querySelectorAll("[data-copy-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.copyCode;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(() => {});
        }
        el.promoInput.value = code;
        showToast(`Kode ${code} disalin! Gunakan di keranjang.`);
      });
    });

    // FAQ Accordion
    el.faqList.addEventListener("click", (e) => {
      const trigger = e.target.closest(".faq-trigger");
      if (!trigger) return;
      const item = trigger.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // WhatsApp Ask Link
    el.askWhatsappBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const msg = "Halo Admin Rakit Dapur, saya ingin konsultasi produk peralatan masak.";
      window.open(`https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });

    // Submit Custom Review Form
    if (el.reviewSubmitForm) {
      el.reviewSubmitForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("revName").value.trim();
        const city = document.getElementById("revCity").value.trim();
        const item = document.getElementById("revItem").value.trim();
        const rating = Number(document.getElementById("revRating").value) || 5;
        const quote = document.getElementById("revQuote").value.trim();

        if (!name || !city || !item || !quote) return;

        state.customReviews.unshift({ name, city, item, rating, quote });
        saveStorage(STORAGE_KEYS.REVIEWS, state.customReviews);
        el.reviewSubmitForm.reset();
        renderReviewsAndFaq();
        showToast("Terima kasih! Ulasanmu berhasil ditambahkan.");
      });
    }

    // Live Chat & Contact Us Form
    if (el.liveChatFab) {
      el.liveChatFab.addEventListener("click", () => {
        if (el.liveChatWidget.classList.contains("hidden")) openLiveChat();
        else el.liveChatWidget.classList.add("hidden");
      });
    }
    if (el.closeLiveChatBtn) {
      el.closeLiveChatBtn.addEventListener("click", () => el.liveChatWidget.classList.add("hidden"));
    }
    if (el.contactOpenChatBtn) {
      el.contactOpenChatBtn.addEventListener("click", openLiveChat);
    }
    if (el.faqOpenLiveChatBtn) {
      el.faqOpenLiveChatBtn.addEventListener("click", openLiveChat);
    }
    if (el.chatQuickReplies) {
      el.chatQuickReplies.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-chat-q]");
        if (!btn) return;
        sendLiveChatMessage(btn.dataset.chatQ);
      });
    }
    if (el.liveChatForm) {
      el.liveChatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        sendLiveChatMessage(el.liveChatInput.value);
        el.liveChatInput.value = "";
      });
    }
    if (el.contactMessageForm) {
      el.contactMessageForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("ctName").value.trim();
        const topic = document.getElementById("ctTopic").value;
        el.contactMessageForm.reset();
        el.contactSuccessNote.textContent = `Terima kasih, ${name}! Pesan mengenai "${topic}" telah diterima tim Rakit Dapur dan akan segera dibalas.`;
        el.contactSuccessNote.classList.remove("hidden");
        showToast("Pesan berhasil dikirim!");
      });
    }

    // Newsletter Form
    el.newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = el.newsletterEmail.value.trim();
      if (!email) return;
      el.newsletterEmail.value = "";
      showToast("Terima kasih! Kode diskon member dikirim ke emailmu.");
    });

    // Close Modal/Drawer Triggers
    el.backdrop.addEventListener("click", closeAllOverlays);
    el.closeProductModal.addEventListener("click", closeAllOverlays);
    el.closeCartBtn.addEventListener("click", closeAllOverlays);
    el.closeCheckoutModal.addEventListener("click", closeAllOverlays);
    el.closeOrdersModal.addEventListener("click", closeAllOverlays);
    if (el.closeAuthorModal) {
      el.closeAuthorModal.addEventListener("click", closeAllOverlays);
    }
    if (el.authorPanelBtn) {
      el.authorPanelBtn.addEventListener("click", openAuthorModal);
    }
    if (el.authorModalBody) {
      el.authorModalBody.addEventListener("click", (e) => {
        const stageBtn = e.target.closest("[data-author-stage]");
        if (stageBtn) {
          const orderId = stageBtn.dataset.authorStage;
          const nextStage = stageBtn.dataset.next;
          const ord = state.orders.find((o) => o.id === orderId);
          if (!ord) return;
          ord.stage = nextStage;
          ord.status = getOrderStageLabel(ord);
          saveStorage(STORAGE_KEYS.ORDERS, state.orders);
          renderAuthorDashboard();
          showToast(`Status pesanan ${orderId} diubah menjadi ${ord.status}.`);
          return;
        }

        const decBtn = e.target.closest("[data-author-stock-dec]");
        if (decBtn) {
          const pid = decBtn.dataset.authorStockDec;
          if (getRemainingStock(pid) > 0) {
            state.stockSold[pid] = (state.stockSold[pid] || 0) + 1;
            saveStorage(STORAGE_KEYS.STOCK_SOLD, state.stockSold);
            renderAuthorDashboard();
            renderCatalog();
            renderCategoryShowcase();
          }
          return;
        }

        const incBtn = e.target.closest("[data-author-stock-inc]");
        if (incBtn) {
          const pid = incBtn.dataset.authorStockInc;
          state.stockSold[pid] = (state.stockSold[pid] || 0) - 1;
          saveStorage(STORAGE_KEYS.STOCK_SOLD, state.stockSold);
          renderAuthorDashboard();
          renderCatalog();
          renderCategoryShowcase();
        }
      });
    }
    if (el.closeQuickAddModal) {
      el.closeQuickAddModal.addEventListener("click", closeAllOverlays);
    }

    if (el.ordersTabsBar) {
      el.ordersTabsBar.addEventListener("click", (e) => {
        const tabBtn = e.target.closest("[data-order-tab]");
        if (!tabBtn) return;
        state.activeOrderTab = tabBtn.dataset.orderTab;
        renderOrdersModalContent();
      });
    }

    if (el.ordersListContainer) {
      el.ordersListContainer.addEventListener("click", (e) => {
        const advBtn = e.target.closest("[data-advance-order]");
        if (advBtn) {
          const orderId = advBtn.dataset.advanceOrder;
          const nextStage = advBtn.dataset.nextStage;
          const ord = state.orders.find((o) => o.id === orderId);
          if (!ord) return;

          ord.stage = nextStage;
          ord.status = getOrderStageLabel(ord);
          saveStorage(STORAGE_KEYS.ORDERS, state.orders);
          state.activeOrderTab = nextStage;
          renderOrdersModalContent();

          const toastMap = {
            packing: `Pesanan ${orderId} diproses ke status Dikemas.`,
            shipped: `Pesanan ${orderId} sedang Dikirim oleh kurir.`,
            delivered: `Paket ${orderId} sudah sampai! Silakan beri penilaian.`
          };
          showToast(toastMap[nextStage] || "Status pesanan diperbarui.");
          return;
        }

        const starBtn = e.target.closest("[data-rate-order]");
        if (starBtn) {
          const orderId = starBtn.dataset.rateOrder;
          state.orderRatingDrafts[orderId] = Number(starBtn.dataset.rateStar) || 5;
          renderOrdersModalContent();
        }
      });

      el.ordersListContainer.addEventListener("submit", (e) => {
        const reviewForm = e.target.closest("[data-submit-order-review]");
        if (!reviewForm) return;
        e.preventDefault();

        const orderId = reviewForm.dataset.submitOrderReview;
        const ord = state.orders.find((o) => o.id === orderId);
        if (!ord) return;

        const comment = reviewForm.querySelector("textarea").value.trim();
        if (!comment) return;

        const rating = state.orderRatingDrafts[orderId] || 5;
        ord.review = {
          rating,
          comment,
          ratedAt: new Date().toLocaleDateString("id-ID")
        };
        ord.status = getOrderStageLabel(ord);
        saveStorage(STORAGE_KEYS.ORDERS, state.orders);

        // Also publish rating to Ulasan page
        state.customReviews.unshift({
          name: ord.customerName || "Pelanggan RakitDapur",
          city: ord.city || "Indonesia",
          item: ord.items.map((i) => i.name).join(", "),
          rating,
          quote: comment
        });
        saveStorage(STORAGE_KEYS.REVIEWS, state.customReviews);
        renderReviewsAndFaq();
        renderOrdersModalContent();
        showToast("Terima kasih! Penilaianmu sudah tersimpan & tampil di halaman Ulasan.");
      });
    }

    if (el.quickAddModalBody) {
      el.quickAddModalBody.addEventListener("click", (e) => {
        const product = getProductById(state.activeQuickAddProduct);
        if (!product) return;
        const maxAddable = getMaxAddableQty(product.id);

        const variantChip = e.target.closest("[data-qa-variant]");
        if (variantChip) {
          state.selectedVariants[product.id] = Number(variantChip.dataset.qaVariant);
          renderQuickAddModal();
          renderCatalog();
          return;
        }

        const presetBtn = e.target.closest("[data-qa-preset]");
        if (presetBtn) {
          state.quickAddQty = Math.min(maxAddable, Number(presetBtn.dataset.qaPreset) || 1);
          renderQuickAddModal();
          return;
        }

        if (e.target.id === "qaQtyDec") {
          state.quickAddQty = Math.max(1, state.quickAddQty - 1);
          renderQuickAddModal();
          return;
        }

        if (e.target.id === "qaQtyInc") {
          if (state.quickAddQty < maxAddable) {
            state.quickAddQty += 1;
            renderQuickAddModal();
          } else {
            showToast(`Maksimal ${maxAddable} pcs sesuai sisa stok.`);
          }
          return;
        }

        if (e.target.id === "qaCancelBtn") {
          closeAllOverlays();
          return;
        }

        if (e.target.id === "qaConfirmAddBtn") {
          const variant = getSelectedVariant(product);
          const qtyToAdd = state.quickAddQty;
          addToCart(product.id, variant.name, qtyToAdd);
          closeAllOverlays();
          showToast(`${qtyToAdd} pcs ${product.name} masuk ke keranjang!`);
        }
      });

      el.quickAddModalBody.addEventListener("change", (e) => {
        if (e.target.id !== "qaQtyInput") return;
        const maxAddable = getMaxAddableQty(state.activeQuickAddProduct);
        let val = parseInt(e.target.value, 10);
        if (Number.isNaN(val) || val < 1) val = 1;
        if (val > maxAddable) {
          val = maxAddable;
          showToast(`Maksimal ${maxAddable} pcs sesuai sisa stok.`);
        }
        state.quickAddQty = val;
        renderQuickAddModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllOverlays();
    });

    // Splash Screen & 3D Tilt Controls
    if (el.skipSplashBtn) {
      el.skipSplashBtn.addEventListener("click", () => {
        stopSplashTimer();
        showLoginScreen();
      });
    }

    if (el.replaySplashBtn) {
      el.replaySplashBtn.addEventListener("click", showSplashScreen);
    }

    if (el.logo3dStage && el.logo3dCard) {
      const updateTiltFromPoint = (clientX, clientY) => {
        const rect = el.logo3dStage.getBoundingClientRect();
        const x = (clientX - rect.left) / rect.width - 0.5;
        const y = (clientY - rect.top) / rect.height - 0.5;
        el.logo3dCard.style.animation = "none";
        el.logo3dCard.style.transform = `rotateY(${(x * 38).toFixed(1)}deg) rotateX(${(-y * 32).toFixed(1)}deg) scale(1.04)`;
      };
      const resetTilt = () => {
        el.logo3dCard.style.animation = "";
        el.logo3dCard.style.transform = "";
      };
      el.logo3dStage.addEventListener("mousemove", (e) => updateTiltFromPoint(e.clientX, e.clientY));
      el.logo3dStage.addEventListener("mouseleave", resetTilt);
      el.logo3dStage.addEventListener(
        "touchmove",
        (e) => {
          if (e.touches && e.touches[0]) {
            updateTiltFromPoint(e.touches[0].clientX, e.touches[0].clientY);
          }
        },
        { passive: true }
      );
      el.logo3dStage.addEventListener("touchend", resetTilt);
    }

    // Login / Register / Author Tabs
    document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
      tab.addEventListener("click", () => switchAuthTab(tab.dataset.authTab));
    });

    // Show/Hide Password
    document.querySelectorAll("[data-toggle-pass]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.togglePass);
        if (!input) return;
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.textContent = show ? "Tutup" : "Lihat";
      });
    });

    if (el.fillDemoAccountBtn) {
      el.fillDemoAccountBtn.addEventListener("click", () => {
        el.loginIdentity.value = "nadia@rakitdapur.id";
        el.loginPassword.value = "dapur123";
        el.loginErrorMsg.classList.add("hidden");
      });
    }

    if (el.loginForm) {
      el.loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const identity = el.loginIdentity.value.trim().toLowerCase();
        const password = el.loginPassword.value;
        const userByIdentity = state.users.find(
          (u) => u.email.toLowerCase() === identity || u.phone === identity
        );

        if (!userByIdentity) {
          el.loginErrorMsg.textContent =
            "Akun belum terdaftar. Silakan klik tab 'Daftar Akun' di atas untuk membuat akun, atau klik 'Gunakan Akun Demo'.";
          el.loginErrorMsg.classList.remove("hidden");
          return;
        }

        if (userByIdentity.password !== password) {
          el.loginErrorMsg.textContent = "Kata sandi salah. Silakan periksa kembali kata sandi Anda.";
          el.loginErrorMsg.classList.remove("hidden");
          return;
        }

        const found = userByIdentity;

        if (el.rememberMeCheck && el.rememberMeCheck.checked) {
          saveStorage(STORAGE_KEYS.SAVED_LOGIN, {
            identity: found.email,
            password: found.password
          });
        } else {
          saveStorage(STORAGE_KEYS.SAVED_LOGIN, null);
        }

        el.loginErrorMsg.classList.add("hidden");
        completeLogin({
          name: found.name,
          email: found.email,
          phone: found.phone,
          role: "customer",
          isGuest: false
        });
      });
    }

    if (el.registerForm) {
      el.registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const phone = document.getElementById("regPhone").value.trim();
        const password = document.getElementById("regPassword").value;

        const duplicate = state.users.some(
          (u) => u.email.toLowerCase() === email || u.phone === phone
        );
        if (duplicate) {
          el.registerErrorMsg.textContent = "Email atau Nomor WhatsApp sudah terdaftar. Silakan masuk di tab Masuk Pembeli.";
          el.registerErrorMsg.classList.remove("hidden");
          return;
        }

        const newUser = { name, email, phone, password };
        state.users.push(newUser);
        saveStorage(STORAGE_KEYS.USERS, state.users);
        saveStorage(STORAGE_KEYS.SAVED_LOGIN, {
          identity: newUser.email,
          password: newUser.password
        });
        el.registerErrorMsg.classList.add("hidden");
        el.registerForm.reset();
        completeLogin({
          name: newUser.name,
          email: newUser.email,
          phone: newUser.phone,
          role: "customer",
          isGuest: false
        });
      });
    }

    if (el.authorLoginForm) {
      el.authorLoginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const author = DATA.authorAccount || {
          name: "Dwik (Author)",
          email: "author@rakitdapur.id",
          username: "author",
          pin: "rakitdapur2026"
        };
        const idInput = el.authorIdentity.value.trim().toLowerCase();
        const pinInput = el.authorPin.value;

        const idMatches =
          idInput === author.email.toLowerCase() || idInput === author.username.toLowerCase();
        if (!idMatches || pinInput !== author.pin) {
          el.authorErrorMsg.textContent = "Email/Username atau PIN Author tidak cocok.";
          el.authorErrorMsg.classList.remove("hidden");
          return;
        }

        el.authorErrorMsg.classList.add("hidden");
        el.authorLoginForm.reset();
        completeLogin({
          name: author.name,
          email: author.email,
          phone: DATA.brand.phoneDisplay,
          role: "author",
          isGuest: false
        });
      });
    }

    if (el.guestEnterBtn) {
      el.guestEnterBtn.addEventListener("click", () => {
        completeLogin({ name: "Tamu", email: "", phone: "", role: "guest", isGuest: true });
      });
    }

    if (el.logoutBtn) {
      el.logoutBtn.addEventListener("click", () => {
        try {
          sessionStorage.removeItem(SESSION_USER_KEY);
        } catch {
          // Ignore storage error
        }
        state.currentUser = null;
        closeAllOverlays();
        if (el.liveChatWidget) el.liveChatWidget.classList.add("hidden");
        showLoginScreen();
        showToast("Anda telah keluar dari akun.");
      });
    }
  }

  // Splash Screen (10 Detik) & Auth Flow Helpers
  function stopSplashTimer() {
    if (state.splashIntervalId) {
      clearInterval(state.splashIntervalId);
      state.splashIntervalId = null;
    }
  }

  function showSplashScreen() {
    stopSplashTimer();
    el.splashScreen.classList.remove("hidden");
    el.loginScreen.classList.add("hidden");
    el.appShell.classList.add("hidden");

    let secondsLeft = 10;
    el.splashCountdown.textContent = String(secondsLeft);
    el.splashProgressFill.style.width = "100%";

    state.splashIntervalId = setInterval(() => {
      secondsLeft -= 1;
      if (secondsLeft <= 0) {
        stopSplashTimer();
        el.splashCountdown.textContent = "0";
        el.splashProgressFill.style.width = "0%";
        showLoginScreen();
        return;
      }
      el.splashCountdown.textContent = String(secondsLeft);
      el.splashProgressFill.style.width = `${(secondsLeft / 10) * 100}%`;
    }, 1000);
  }

  function isAuthorLinkMode() {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get("mode") === "author" || window.location.hash === "#author-login";
    } catch {
      return window.location.hash === "#author-login";
    }
  }

  function switchAuthTab(target) {
    const safeTarget = target === "author" && !isAuthorLinkMode() ? "login" : target;
    document.querySelectorAll("[data-auth-tab]").forEach((t) => {
      const active = t.dataset.authTab === safeTarget;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    el.loginForm.classList.toggle("hidden", safeTarget !== "login");
    el.registerForm.classList.toggle("hidden", safeTarget !== "register");
    if (el.authorLoginForm) el.authorLoginForm.classList.toggle("hidden", safeTarget !== "author");
    el.loginErrorMsg.classList.add("hidden");
    el.registerErrorMsg.classList.add("hidden");
    if (el.authorErrorMsg) el.authorErrorMsg.classList.add("hidden");

    if (safeTarget === "register" && el.loginIdentity.value.trim()) {
      const typed = el.loginIdentity.value.trim();
      const regEmail = document.getElementById("regEmail");
      const regPhone = document.getElementById("regPhone");
      if (typed.includes("@") && regEmail && !regEmail.value) regEmail.value = typed;
      else if (!typed.includes("@") && regPhone && !regPhone.value) regPhone.value = typed;
    }
  }

  function showLoginScreen() {
    stopSplashTimer();
    el.splashScreen.classList.add("hidden");
    el.appShell.classList.add("hidden");
    el.loginScreen.classList.remove("hidden");

    const authorMode = isAuthorLinkMode();
    if (el.authorLoginTab) {
      el.authorLoginTab.classList.toggle("hidden", !authorMode);
    }
    if (el.authTabsContainer) {
      el.authTabsContainer.classList.toggle("auth-tabs-3", authorMode);
    }

    const saved = loadStorage(STORAGE_KEYS.SAVED_LOGIN, null);
    if (saved && typeof saved === "object") {
      if (el.loginIdentity && saved.identity) el.loginIdentity.value = saved.identity;
      if (el.loginPassword && saved.password) el.loginPassword.value = saved.password;
      if (el.rememberMeCheck) el.rememberMeCheck.checked = true;
    } else if (typeof saved === "string" && saved) {
      if (el.loginIdentity) el.loginIdentity.value = saved;
    }

    switchAuthTab(authorMode ? "author" : "login");
  }

  function completeLogin(user) {
    stopSplashTimer();
    state.currentUser = user;
    try {
      sessionStorage.setItem(SESSION_USER_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage error
    }

    const firstName = (user.name || "Tamu").split(" ")[0];
    const role = user.role || (user.isGuest ? "guest" : "customer");
    if (el.userGreetingLabel) {
      el.userGreetingLabel.textContent = role === "guest" ? "Tamu" : `Halo, ${firstName}`;
    }

    if (el.authorPanelBtn) {
      el.authorPanelBtn.classList.toggle("hidden", role !== "author");
    }

    if (el.userRoleBadge) {
      el.userRoleBadge.classList.remove("hidden", "role-author", "role-guest");
      if (role === "author") {
        el.userRoleBadge.textContent = "Author";
        el.userRoleBadge.classList.add("role-author");
      } else if (role === "guest") {
        el.userRoleBadge.textContent = "Tamu";
        el.userRoleBadge.classList.add("role-guest");
      } else {
        el.userRoleBadge.textContent = "Pembeli";
      }
    }

    el.splashScreen.classList.add("hidden");
    el.loginScreen.classList.add("hidden");
    el.appShell.classList.remove("hidden");
    navigateTo(resolveInitialRoute(), false);
    showToast(user.isGuest ? "Selamat datang di RakitDapur!" : `Selamat datang kembali, ${firstName}!`);
  }

  // Initialize Storefront
  function init() {
    renderCategoryFilters();
    renderCatalog();
    renderCategoryShowcase();
    renderBundleBuilder();
    renderReviewsAndFaq();
    renderCompanyAndContact();
    renderLiveChat();
    renderCart();
    updateHeaderBadges();
    bindEvents();

    let activeSession = null;
    try {
      const raw = sessionStorage.getItem(SESSION_USER_KEY);
      activeSession = raw ? JSON.parse(raw) : null;
    } catch {
      activeSession = null;
    }

    if (isAuthorLinkMode()) {
      if (activeSession && activeSession.role === "author") {
        completeLogin(activeSession);
      } else {
        showLoginScreen();
      }
      return;
    }

    if (activeSession) {
      completeLogin(activeSession);
    } else {
      showSplashScreen();
    }
  }

  init();
})();
