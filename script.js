/* ==========================================================================
   BEAST VAULT — Cinematic Vanilla JavaScript Storefront Engine
   Pure HTML5 + CSS3 + Vanilla JS · Keeps only index.html, style.css, script.js
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. STORAGE KEYS & PRODUCT CATALOG DEFAULTS
     ------------------------------------------------------------------------ */
  const STORAGE_KEY_CART = 'monsterCart';
  const STORAGE_KEY_PRODUCTS = 'beastVaultProducts';
  const STORAGE_KEY_ORDERS = 'beastVaultOrders';
  const STORAGE_KEY_USERS = 'beastVaultUsers';
  const STORAGE_KEY_SESSION = 'beastVaultSession';

  const PACK_MULTIPLIERS = {
    1: { label: 'Single Can (500 ml)', discount: 0 },
    4: { label: '4-Pack (-5%)', discount: 0.05 },
    12: { label: '12-Can Case (-12%)', discount: 0.12 },
  };

  const GLOW_BTN_TEXT_MAP = {
    '168, 85, 247': '#ffffff',
    '239, 68, 68': '#ffffff',
  };

  const DEFAULT_PRODUCTS = [
    {
      id: 1,
      name: 'Monster Original',
      category: 'Original',
      price: 25,
      volume: '500 ml',
      caffeineMg: 160,
      sugarG: 55,
      calories: 237,
      taurineMg: 2000,
      glowRgb: '156, 255, 0',
      btnTextColor: '#060809',
      image: 'assets/images/monster-original.jpg',
      description: 'The original Monster Energy drink.',
      fullDesc:
        'The flagship 500 ml black-and-green can. Punchy carbonated citrus-sweet flavor backed by 160 mg caffeine, 2,000 mg taurine, and B-vitamins.',
      flavorNotes: 'Sweet citrus zest · Smooth vanilla undertone · Crisp carbonation',
    },
    {
      id: 2,
      name: 'Monster Ultra White',
      category: 'Ultra',
      price: 28,
      volume: '500 ml',
      caffeineMg: 150,
      sugarG: 0,
      calories: 14,
      taurineMg: 2000,
      glowRgb: '226, 232, 240',
      btnTextColor: '#060809',
      image: 'assets/images/monster-ultra-zero.jpg',
      description: 'Zero sugar with a refreshing taste.',
      fullDesc:
        'Lighter-bodied, crisp citrus energy with zero sugar and only 14 kcal per 500 ml can—best served chilled.',
      flavorNotes: 'Crisp grapefruit · Lemon-lime zest · Clean dry finish',
    },
    {
      id: 3,
      name: 'Monster Mango Loco',
      category: 'Juice',
      price: 30,
      volume: '500 ml',
      caffeineMg: 160,
      sugarG: 51,
      calories: 220,
      taurineMg: 2000,
      glowRgb: '255, 157, 0',
      btnTextColor: '#060809',
      image: 'assets/images/monster-mango-loco.jpg',
      description: 'A delicious tropical mango flavor.',
      fullDesc:
        'Vibrant tropical juice blend of ripe mango, passionfruit, and guava balanced with sparkling energy carbonation.',
      flavorNotes: 'Ripe mango nectar · Passionfruit · Tropical guava',
    },
    {
      id: 4,
      name: 'Monster Pipeline Punch',
      category: 'Juice',
      price: 30,
      volume: '500 ml',
      caffeineMg: 160,
      sugarG: 48,
      calories: 210,
      taurineMg: 2000,
      glowRgb: '255, 90, 158',
      btnTextColor: '#060809',
      image: 'assets/images/monster-pipeline-punch.jpg',
      description: 'A tropical punch experience.',
      fullDesc:
        'Hawaiian-inspired blend combining sweet pink guava, blood orange, and tart passionfruit juice with full energy support.',
      flavorNotes: 'Pink guava · Blood orange · Tart passionfruit',
    },
    {
      id: 5,
      name: 'Monster Ultra Paradise',
      category: 'Ultra',
      price: 28,
      volume: '500 ml',
      caffeineMg: 150,
      sugarG: 0,
      calories: 15,
      taurineMg: 2000,
      glowRgb: '0, 219, 165',
      btnTextColor: '#060809',
      image: 'assets/images/monster-ultra-paradise.jpg',
      description: 'A refreshing island-inspired flavor.',
      fullDesc:
        'Pure island refreshment with zero sugar and bright kiwi, cool cucumber, and zesty lime notes.',
      flavorNotes: 'Green kiwi · Fresh cucumber · Zesty key lime',
    },
    {
      id: 6,
      name: 'Monster Zero Sugar',
      category: 'Ultra',
      price: 27,
      volume: '500 ml',
      caffeineMg: 160,
      sugarG: 0,
      calories: 12,
      taurineMg: 2000,
      glowRgb: '163, 230, 53',
      btnTextColor: '#060809',
      image: 'assets/images/monster-nitro.jpg',
      description: 'Monster energy with zero sugar.',
      fullDesc:
        'Smooth electric acid-lime energy kick engineered for sharp focus with zero sugar.',
      flavorNotes: 'Electric lime · Crisp micro-carbonation · Zero sugar finish',
    },
    {
      id: 7,
      name: 'Monster Ultra Violet',
      category: 'Ultra',
      price: 28,
      volume: '500 ml',
      caffeineMg: 150,
      sugarG: 0,
      calories: 14,
      taurineMg: 2000,
      glowRgb: '168, 85, 247',
      btnTextColor: '#ffffff',
      image: 'assets/images/monster-ultra-violet.jpg',
      description: 'Crisp grape energy with zero sugar.',
      fullDesc:
        'Sweet-tart concord grape meets crisp citrus effervescence in a light, zero-sugar formula.',
      flavorNotes: 'Concord grape · Bright citrus · Zero sugar crash',
    },
    {
      id: 8,
      name: 'Monster Assault',
      category: 'Original',
      price: 29,
      volume: '500 ml',
      caffeineMg: 160,
      sugarG: 54,
      calories: 235,
      taurineMg: 2000,
      glowRgb: '239, 68, 68',
      btnTextColor: '#ffffff',
      image: 'assets/images/monster-assault.jpg',
      description: 'Bold dark cola and cherry energy.',
      fullDesc:
        'Spiced dark cola and wild cherry energy blend built with heavy-hitting carbonation.',
      flavorNotes: 'Spiced dark cola · Wild cherry · Warm caramel finish',
    },
  ];

  /* ------------------------------------------------------------------------
     2. STATE & DOM REFERENCES
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let products = loadProducts();
  let cart = loadJson(STORAGE_KEY_CART, []);
  let orders = loadJson(STORAGE_KEY_ORDERS, []);
  let users = loadJson(STORAGE_KEY_USERS, []);
  let currentSession = loadJson(STORAGE_KEY_SESSION, null);

  let activeHeroId = products[0] ? products[0].id : 1;
  let activeGlowRgb = products[0] ? products[0].glowRgb : '156, 255, 0';
  let modalProductId = null;
  let modalPackSize = 1;
  let modalQty = 1;
  let authMode = 'login';
  let selectedPaymentMethod = 'cod';

  const el = {
    preloader: document.getElementById('claw-preloader'),
    header: document.getElementById('site-header'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileNavPanel: document.getElementById('mobile-nav-panel'),
    cartBtn: document.getElementById('cartBtn'),
    cartCount: document.getElementById('cartCount'),

    // Navbar Auth & Admin
    adminNavBtn: document.getElementById('adminNavBtn'),
    loginNavBtn: document.getElementById('loginNavBtn'),
    registerNavBtn: document.getElementById('registerNavBtn'),
    logoutNavBtn: document.getElementById('logoutNavBtn'),
    authNavGuest: document.getElementById('authNavGuest'),
    authNavUser: document.getElementById('authNavUser'),
    authUserName: document.getElementById('authUserName'),
    mobileAdminBtn: document.getElementById('mobileAdminBtn'),
    mobileLoginBtn: document.getElementById('mobileLoginBtn'),
    mobileRegisterBtn: document.getElementById('mobileRegisterBtn'),
    mobileLogoutBtn: document.getElementById('mobileLogoutBtn'),
    mobileAuthGuest: document.getElementById('mobileAuthGuest'),
    mobileAuthUser: document.getElementById('mobileAuthUser'),
    mobileAuthUserName: document.getElementById('mobileAuthUserName'),

    // Hero
    heroSection: document.getElementById('home'),
    heroStickyViewport: document.getElementById('hero-sticky-viewport'),
    heroIntroHeader: document.getElementById('hero-intro-header'),
    heroCanCorridor: document.getElementById('hero-can-corridor'),
    heroCanRig: document.getElementById('hero-can-3d-rig'),
    heroCanCard: document.getElementById('hero-can-card'),
    heroCanImg: document.getElementById('hero-can-image'),
    heroCanvas: document.getElementById('hero-particles'),
    showcasePanel: document.getElementById('showcase-panel'),
    showcaseMeta: document.getElementById('showcase-meta'),
    showcaseTitle: document.getElementById('showcase-title'),
    showcaseDesc: document.getElementById('showcase-desc'),
    showcaseNotes: document.getElementById('showcase-notes'),
    showcasePrice: document.getElementById('showcase-price'),
    showcaseAddBtn: document.getElementById('showcase-add-btn'),
    heroInspectBtn: document.getElementById('hero-inspect-btn'),
    heroFlavorSwitcher: document.querySelector('.hero-flavor-switcher'),

    // Catalog
    searchInput: document.getElementById('searchInput'),
    categoryFilter: document.getElementById('categoryFilter'),
    sortFilter: document.getElementById('sortFilter'),
    catalogCount: document.getElementById('catalogCount'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    productsContainer: document.getElementById('productsContainer'),

    // Product Modal
    productModal: document.getElementById('product-modal'),
    closeModalBtn: document.getElementById('close-product-modal'),
    modalMainImg: document.getElementById('modal-main-img'),
    modalNutritionView: document.getElementById('modal-nutrition-view'),
    modalNutritionList: document.getElementById('modal-nutrition-list'),
    modalThumbBtns: document.querySelectorAll('.thumb-btn'),
    modalMeta: document.getElementById('modal-product-meta'),
    modalTitle: document.getElementById('modal-product-title'),
    modalDesc: document.getElementById('modal-product-desc'),
    modalNotes: document.getElementById('modal-product-notes'),
    modalPackBtns: document.querySelectorAll('.pack-btn'),
    modalPrice: document.getElementById('modal-product-price'),
    modalQtyMinus: document.getElementById('modal-qty-minus'),
    modalQtyPlus: document.getElementById('modal-qty-plus'),
    modalQtyValue: document.getElementById('modal-qty-value'),
    modalAddCartBtn: document.getElementById('modal-add-cart-btn'),

    // Cart Sidebar & Checkout
    cartOverlay: document.getElementById('cartOverlay'),
    cartSidebar: document.getElementById('cartSidebar'),
    closeCart: document.getElementById('closeCart'),
    drawerTitle: document.getElementById('drawer-title'),
    drawerSubtitle: document.getElementById('drawer-subtitle'),
    cartItemsView: document.getElementById('cartItemsView'),
    checkoutView: document.getElementById('checkoutView'),
    orderConfirmView: document.getElementById('orderConfirmView'),
    cartItems: document.getElementById('cartItems'),
    cartFooter: document.getElementById('cartFooter'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    backToCartBtn: document.getElementById('backToCartBtn'),
    checkoutForm: document.getElementById('checkoutForm'),
    customerName: document.getElementById('customerName'),
    customerPhone: document.getElementById('customerPhone'),
    customerCity: document.getElementById('customerCity'),
    customerAddress: document.getElementById('customerAddress'),
    errorName: document.getElementById('errorName'),
    errorPhone: document.getElementById('errorPhone'),
    errorCity: document.getElementById('errorCity'),
    errorAddress: document.getElementById('errorAddress'),
    paymentOptionBtns: document.querySelectorAll('.payment-option-btn'),
    paymentMethodInput: document.getElementById('paymentMethodInput'),
    bankPaymentFields: document.getElementById('bankPaymentFields'),
    bankName: document.getElementById('bankName'),
    bankHolderName: document.getElementById('bankHolderName'),
    bankReference: document.getElementById('bankReference'),
    errorBankName: document.getElementById('errorBankName'),
    errorBankHolder: document.getElementById('errorBankHolder'),
    errorBankRef: document.getElementById('errorBankRef'),
    checkoutTotalLabel: document.getElementById('checkoutTotalLabel'),
    checkoutTotalAmount: document.getElementById('checkoutTotalAmount'),
    checkoutDisclosure: document.getElementById('checkoutDisclosure'),
    confirmRef: document.getElementById('confirmRef'),
    confirmCopy: document.getElementById('confirmCopy'),
    confirmDetails: document.getElementById('confirmDetails'),
    continueShoppingBtn: document.getElementById('continueShoppingBtn'),
    toastContainer: document.getElementById('toastContainer'),

    // Auth Modal
    authModal: document.getElementById('auth-modal'),
    closeAuthModal: document.getElementById('close-auth-modal'),
    authModalTitle: document.getElementById('auth-modal-title'),
    authTabLogin: document.getElementById('authTabLogin'),
    authTabRegister: document.getElementById('authTabRegister'),
    authForm: document.getElementById('authForm'),
    authNameGroup: document.getElementById('authNameGroup'),
    authFullName: document.getElementById('authFullName'),
    authEmail: document.getElementById('authEmail'),
    authPassword: document.getElementById('authPassword'),
    errorAuthName: document.getElementById('errorAuthName'),
    errorAuthEmail: document.getElementById('errorAuthEmail'),
    errorAuthPassword: document.getElementById('errorAuthPassword'),
    authFormError: document.getElementById('authFormError'),
    authSubmitBtn: document.getElementById('authSubmitBtn'),

    // Admin Modal
    adminModal: document.getElementById('admin-modal'),
    closeAdminModal: document.getElementById('close-admin-modal'),
    adminStatProducts: document.getElementById('adminStatProducts'),
    adminStatOrders: document.getElementById('adminStatOrders'),
    adminStatUsers: document.getElementById('adminStatUsers'),
    adminTabBtns: document.querySelectorAll('[data-admin-tab]'),
    adminPanelProducts: document.getElementById('adminPanelProducts'),
    adminPanelOrders: document.getElementById('adminPanelOrders'),
    adminPanelUsers: document.getElementById('adminPanelUsers'),
    adminProductForm: document.getElementById('adminProductForm'),
    adminProductFormTitle: document.getElementById('adminProductFormTitle'),
    adminCancelEditBtn: document.getElementById('adminCancelEditBtn'),
    adminEditProductId: document.getElementById('adminEditProductId'),
    adminProdName: document.getElementById('adminProdName'),
    adminProdCategory: document.getElementById('adminProdCategory'),
    adminProdPrice: document.getElementById('adminProdPrice'),
    adminProdImage: document.getElementById('adminProdImage'),
    adminProdGlow: document.getElementById('adminProdGlow'),
    adminProdDesc: document.getElementById('adminProdDesc'),
    adminProductError: document.getElementById('adminProductError'),
    adminProductsList: document.getElementById('adminProductsList'),
    adminResetCatalogBtn: document.getElementById('adminResetCatalogBtn'),
    adminOrdersList: document.getElementById('adminOrdersList'),
    adminClearOrdersBtn: document.getElementById('adminClearOrdersBtn'),
    adminUsersList: document.getElementById('adminUsersList'),
  };

  /* ------------------------------------------------------------------------
     3. UTILITIES & STORAGE HELPERS
     ------------------------------------------------------------------------ */
  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function formatMad(value) {
    return `${Number(value).toFixed(2)} MAD`;
  }

  function getPackUnitPrice(basePrice, packSize) {
    const pack = PACK_MULTIPLIERS[packSize] || PACK_MULTIPLIERS[1];
    return Math.round(basePrice * packSize * (1 - pack.discount) * 100) / 100;
  }

  function findProduct(id) {
    return products.find((p) => p.id === Number(id)) || null;
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadProducts() {
    const saved = loadJson(STORAGE_KEY_PRODUCTS, null);
    if (Array.isArray(saved) && saved.length > 0) {
      return saved;
    }
    return DEFAULT_PRODUCTS.map((p) => ({ ...p }));
  }

  function encodeSecret(str) {
    try {
      return window.btoa(unescape(encodeURIComponent(`bv:${str}`)));
    } catch {
      return `bv:${str}`;
    }
  }

  function syncBodyScrollLock() {
    const anyModalOpen =
      !el.productModal.hidden || !el.authModal.hidden || !el.adminModal.hidden;
    document.body.style.overflow = anyModalOpen ? 'hidden' : '';
  }

  function showNotification(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    el.toastContainer.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
      window.setTimeout(() => toast.remove(), 200);
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     4. PRELOADER, SCROLL STORYTELLING & 3D MOUSE INTERACTION
     ------------------------------------------------------------------------ */
  function initPreloader() {
    if (!el.preloader) return;
    if (prefersReducedMotion) {
      el.preloader.classList.add('is-done');
      return;
    }
    window.setTimeout(() => el.preloader.classList.add('is-done'), 1050);
  }

  function initScrollStorytelling() {
    if (!el.heroSection || !el.heroCanCorridor) return;
    let rafPending = false;

    function updateStage() {
      rafPending = false;
      const isDesktop = window.innerWidth > 900 && !prefersReducedMotion;

      if (!isDesktop) {
        const mobileProgress = clamp(window.scrollY / 500, 0, 1);
        el.heroCanRig.style.setProperty('--scroll-ry', `${(mobileProgress * 28).toFixed(2)}deg`);
        el.heroCanRig.style.setProperty('--scroll-rx', '0deg');
        return;
      }

      const rect = el.heroSection.getBoundingClientRect();
      const scrollable = Math.max(1, el.heroSection.offsetHeight - window.innerHeight);
      const progress = clamp(-rect.top / scrollable, 0, 1);

      const travel = smoothstep(0, 0.78, progress);
      const canTxVw = -21.5 * travel;
      const canTyPx = -12 * travel;
      const canScale = 1 + 0.16 * travel;
      const scrollRotateY = 360 * travel;
      const scrollRotateX = Math.sin(travel * Math.PI) * 7;

      const introFade = 1 - smoothstep(0.04, 0.42, progress);
      const introTy = -36 * smoothstep(0, 0.45, progress);

      const showcaseReveal = smoothstep(0.28, 0.72, progress);
      const showcaseTx = 48 * (1 - showcaseReveal);

      el.heroCanCorridor.style.setProperty('--can-tx', `${canTxVw.toFixed(3)}vw`);
      el.heroCanCorridor.style.setProperty('--can-ty', `${canTyPx.toFixed(2)}px`);
      el.heroCanCorridor.style.setProperty('--can-scale', canScale.toFixed(4));

      el.heroCanRig.style.setProperty('--scroll-ry', `${scrollRotateY.toFixed(2)}deg`);
      el.heroCanRig.style.setProperty('--scroll-rx', `${scrollRotateX.toFixed(2)}deg`);

      el.heroIntroHeader.style.setProperty('--intro-opacity', introFade.toFixed(3));
      el.heroIntroHeader.style.setProperty('--intro-ty', `${introTy.toFixed(2)}px`);

      el.showcasePanel.style.setProperty('--showcase-opacity', showcaseReveal.toFixed(3));
      el.showcasePanel.style.setProperty('--showcase-tx', `${showcaseTx.toFixed(2)}px`);
      el.showcasePanel.style.setProperty(
        '--showcase-pe',
        showcaseReveal > 0.35 ? 'auto' : 'none'
      );
    }

    function schedule() {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(updateStage);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    updateStage();
  }

  function initHeroMouseInteraction() {
    if (!el.heroStickyViewport || !el.heroCanCard || prefersReducedMotion) return;

    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let lightX = 50;
    let lightY = 40;

    el.heroStickyViewport.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.heroStickyViewport.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      targetRy = nx * 16;
      targetRx = -ny * 14;
      lightX = clamp(((e.clientX - rect.left) / rect.width) * 100, 10, 90);
      lightY = clamp(((e.clientY - rect.top) / rect.height) * 100, 10, 90);
    });

    el.heroStickyViewport.addEventListener('pointerleave', () => {
      targetRx = 0;
      targetRy = 0;
      lightX = 50;
      lightY = 40;
    });

    function loop() {
      currentRx += (targetRx - currentRx) * 0.12;
      currentRy += (targetRy - currentRy) * 0.12;
      el.heroCanCard.style.setProperty('--mouse-rx', `${currentRx.toFixed(2)}deg`);
      el.heroCanCard.style.setProperty('--mouse-ry', `${currentRy.toFixed(2)}deg`);
      el.heroCanCard.style.setProperty('--light-x', `${lightX.toFixed(1)}%`);
      el.heroCanCard.style.setProperty('--light-y', `${lightY.toFixed(1)}%`);
      window.requestAnimationFrame(loop);
    }

    window.requestAnimationFrame(loop);
  }

  function initHeroParticles() {
    const canvas = el.heroCanvas;
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = Math.floor(rect.width);
      height = canvas.height = Math.floor(rect.height);
      const count = Math.min(56, Math.max(24, Math.floor(width / 26)));

      particles = Array.from({ length: count }, (_, idx) => ({
        isOrbiter: idx % 3 === 0,
        x: Math.random() * width,
        y: Math.random() * height,
        angle: Math.random() * Math.PI * 2,
        radiusX: 110 + Math.random() * 190,
        radiusY: 75 + Math.random() * 140,
        orbitSpeed: (Math.random() * 0.008 + 0.003) * (idx % 2 === 0 ? 1 : -1),
        r: Math.random() * 2.4 + 0.9,
        vy: -(Math.random() * 0.52 + 0.18),
        vx: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.58 + 0.2,
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        let x = p.x;
        let y = p.y;

        if (p.isOrbiter) {
          p.angle += p.orbitSpeed;
          x = cx + Math.cos(p.angle) * p.radiusX;
          y = cy + Math.sin(p.angle) * p.radiusY;
        } else {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
          x = p.x;
          y = p.y;
        }

        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${activeGlowRgb}, ${p.alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(${activeGlowRgb}, 0.75)`;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      rafId = window.requestAnimationFrame(tick);
    }

    resize();
    tick();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) window.cancelAnimationFrame(rafId);
      else tick();
    });
  }

  function renderHeroFlavorSwitcher() {
    if (!el.heroFlavorSwitcher) return;
    el.heroFlavorSwitcher.innerHTML = '';

    const fragment = document.createDocumentFragment();
    products.slice(0, 10).forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'flavor-switch-btn';
      if (p.id === activeHeroId) btn.classList.add('is-active');
      btn.dataset.heroId = String(p.id);
      btn.textContent = p.name.replace(/^Monster\s+/i, '');
      btn.addEventListener('click', () => switchHeroCan(p.id));
      fragment.appendChild(btn);
    });
    el.heroFlavorSwitcher.appendChild(fragment);
  }

  function switchHeroCan(id) {
    const product = findProduct(id) || products[0];
    if (!product) return;

    activeHeroId = product.id;
    activeGlowRgb = product.glowRgb;
    document.documentElement.style.setProperty('--flavor-rgb', product.glowRgb);
    document.documentElement.style.setProperty('--flavor-btn-text', product.btnTextColor || '#060809');

    document.querySelectorAll('.flavor-switch-btn').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.heroId) === product.id);
    });

    el.heroCanImg.classList.add('is-switching');
    window.setTimeout(() => {
      el.heroCanImg.src = product.image;
      el.heroCanImg.alt = `${product.name} ${product.volume}`;
      el.showcaseMeta.textContent = `${product.category} · ${product.volume} · ${product.caffeineMg} mg Caffeine`;
      el.showcaseTitle.textContent = product.name;
      el.showcaseDesc.textContent = product.fullDesc || product.description;
      el.showcaseNotes.textContent = product.flavorNotes || product.description;
      el.showcasePrice.textContent = formatMad(product.price);
      el.heroCanImg.classList.remove('is-switching');
    }, 150);
  }

  /* ------------------------------------------------------------------------
     5. SCROLL OBSERVERS & COUNTERS
     ------------------------------------------------------------------------ */
  function animateCounter(node) {
    const target = Number(node.dataset.counter || 0);
    const suffix = node.dataset.suffix || '';
    if (prefersReducedMotion) {
      node.textContent = `${target.toLocaleString('en-US')}${suffix}`;
      return;
    }

    const duration = 1100;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = `${Math.round(target * eased).toLocaleString('en-US')}${suffix}`;
      if (progress < 1) window.requestAnimationFrame(frame);
    }

    window.requestAnimationFrame(frame);
  }

  function initScrollObservers() {
    const targets = document.querySelectorAll('.cinematic-section, .reveal-on-scroll, .specs-panel');
    const counters = document.querySelectorAll('[data-counter]');

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      targets.forEach((t) => t.classList.add('is-visible'));
      counters.forEach(animateCounter);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((node) => {
      if (node.getBoundingClientRect().top < window.innerHeight) {
        node.classList.add('is-visible');
      } else {
        obs.observe(node);
      }
    });

    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach((c) => counterObs.observe(c));
  }

  /* ------------------------------------------------------------------------
     6. PRODUCT CATALOG (Per-Product Color Glows + 3D Tilt + Filter + Sort)
     ------------------------------------------------------------------------ */
  function attachCard3DTilt(card, maxDeg = 6) {
    if (!card || prefersReducedMotion) return;

    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = ((px - 0.5) * maxDeg * 2).toFixed(2);
      const rotateX = (-(py - 0.5) * maxDeg * 2).toFixed(2);

      card.style.setProperty('--card-mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--card-my', `${(py * 100).toFixed(1)}%`);
      card.style.transform = `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  }

  function filterAndSortProducts() {
    const query = el.searchInput.value.trim().toLowerCase();
    const category = el.categoryFilter.value;
    const sortBy = el.sortFilter.value;

    const filtered = products.filter((p) => {
      const matchCat = category === 'all' || p.category === category;
      const matchText =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        (p.flavorNotes && p.flavorNotes.toLowerCase().includes(query));
      return matchCat && matchText;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));

    displayProducts(sorted);
  }

  function displayProducts(list) {
    const hasFilter =
      el.searchInput.value.trim() !== '' ||
      el.categoryFilter.value !== 'all' ||
      el.sortFilter.value !== 'featured';

    el.catalogCount.textContent = `Showing ${list.length} of ${products.length} flavors`;
    el.resetFiltersBtn.hidden = !hasFilter;
    el.productsContainer.innerHTML = '';

    if (list.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state-box';
      const p = document.createElement('p');
      p.textContent = 'No flavors match your search.';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-primary';
      btn.textContent = 'Reset Filters';
      btn.addEventListener('click', resetFilters);
      empty.append(p, btn);
      el.productsContainer.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    list.forEach((product) => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.style.setProperty('--card-rgb', product.glowRgb);
      card.style.setProperty('--card-btn-text', product.btnTextColor || '#060809');

      const media = document.createElement('div');
      media.className = 'product-media';
      media.addEventListener('click', () => openProductModal(product.id));

      const img = document.createElement('img');
      img.className = 'product-img';
      img.src = product.image;
      img.alt = `${product.name} ${product.volume}`;
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';

      const detailsBtn = document.createElement('button');
      detailsBtn.type = 'button';
      detailsBtn.className = 'product-quick-inspect';
      detailsBtn.textContent = 'Details';
      detailsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openProductModal(product.id);
      });

      media.append(img, detailsBtn);

      const body = document.createElement('div');
      body.className = 'product-body';

      const meta = document.createElement('p');
      meta.className = 'product-meta';
      meta.textContent = `${product.category} · ${product.volume} · ${product.caffeineMg} mg Caffeine`;

      const title = document.createElement('h3');
      title.className = 'product-title';
      title.textContent = product.name;
      title.addEventListener('click', () => openProductModal(product.id));

      const desc = document.createElement('p');
      desc.className = 'product-desc';
      desc.textContent = product.description;

      const footer = document.createElement('div');
      footer.className = 'product-footer';

      const price = document.createElement('span');
      price.className = 'product-price';
      price.textContent = `${product.price} MAD`;

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'add-btn';
      addBtn.textContent = 'ADD TO CART';
      addBtn.addEventListener('click', () => {
        addToCart(product.id, 1, 1);
        addBtn.classList.add('is-added');
        addBtn.textContent = 'ADDED';
        window.setTimeout(() => {
          addBtn.classList.remove('is-added');
          addBtn.textContent = 'ADD TO CART';
        }, 800);
      });

      footer.append(price, addBtn);
      body.append(meta, title, desc, footer);
      card.append(media, body);

      attachCard3DTilt(card, 6);
      fragment.appendChild(card);
    });

    el.productsContainer.appendChild(fragment);
  }

  function resetFilters() {
    el.searchInput.value = '';
    el.categoryFilter.value = 'all';
    el.sortFilter.value = 'featured';
    filterAndSortProducts();
  }

  /* ------------------------------------------------------------------------
     7. PRODUCT DETAIL MODAL
     ------------------------------------------------------------------------ */
  function setModalGalleryView(view) {
    el.modalThumbBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === view);
    });

    if (view === 'specs') {
      el.modalMainImg.hidden = true;
      el.modalNutritionView.hidden = false;
    } else {
      el.modalNutritionView.hidden = true;
      el.modalMainImg.hidden = false;
      el.modalMainImg.classList.toggle('is-macro', view === 'macro');
    }
  }

  function updateModalPricing() {
    const product = findProduct(modalProductId);
    if (!product) return;
    const total = getPackUnitPrice(product.price, modalPackSize) * modalQty;
    el.modalPrice.textContent = formatMad(total);
    el.modalQtyValue.textContent = String(modalQty);
  }

  function openProductModal(id) {
    const product = findProduct(id);
    if (!product) return;

    modalProductId = product.id;
    modalPackSize = 1;
    modalQty = 1;

    const dialog = el.productModal.querySelector('.modal-dialog');
    if (dialog) {
      dialog.style.setProperty('--modal-rgb', product.glowRgb);
      dialog.style.setProperty('--modal-btn-text', product.btnTextColor || '#060809');
    }

    el.modalMainImg.src = product.image;
    el.modalMainImg.alt = `${product.name} ${product.volume}`;
    el.modalMeta.textContent = `${product.category} · ${product.volume} · In Stock`;
    el.modalTitle.textContent = product.name;
    el.modalDesc.textContent = product.fullDesc || product.description;
    el.modalNotes.textContent = product.flavorNotes || product.description;

    const specs = [
      ['Serving Size', product.volume],
      ['Energy', `${product.calories} kcal`],
      ['Caffeine', `${product.caffeineMg} mg`],
      ['Taurine', `${product.taurineMg} mg`],
      ['Sugars', `${product.sugarG} g`],
      ['Unit Price', formatMad(product.price)],
    ];

    el.modalNutritionList.innerHTML = '';
    specs.forEach(([k, v]) => {
      const row = document.createElement('div');
      row.className = 'nutrition-row';
      const dt = document.createElement('dt');
      dt.textContent = k;
      const dd = document.createElement('dd');
      dd.textContent = v;
      row.append(dt, dd);
      el.modalNutritionList.appendChild(row);
    });

    el.modalPackBtns.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.pack) === 1);
    });

    setModalGalleryView('studio');
    updateModalPricing();
    el.productModal.hidden = false;
    syncBodyScrollLock();
  }

  function closeProductModal() {
    el.productModal.hidden = true;
    syncBodyScrollLock();
  }

  /* ------------------------------------------------------------------------
     8. SHOPPING CART & CHECKOUT (COD + BANK TRANSFER)
     ------------------------------------------------------------------------ */
  function addToCart(id, packSize = 1, qty = 1) {
    const product = findProduct(id);
    if (!product) return;

    const existing = cart.find(
      (item) => item.id === product.id && (item.packSize || 1) === packSize
    );
    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({ id: product.id, packSize, quantity: qty });
    }

    updateCart();
    el.cartCount.classList.add('is-bumped');
    window.setTimeout(() => el.cartCount.classList.remove('is-bumped'), 220);
    showNotification(`${product.name} added to cart`);
  }

  function updateQuantity(id, packSize, delta) {
    const idx = cart.findIndex(
      (item) => item.id === id && (item.packSize || 1) === packSize
    );
    if (idx === -1) return;

    cart[idx].quantity += delta;
    if (cart[idx].quantity <= 0) {
      cart.splice(idx, 1);
    }
    updateCart();
  }

  function removeFromCart(id, packSize) {
    cart = cart.filter(
      (item) => !(item.id === id && (item.packSize || 1) === packSize)
    );
    updateCart();
  }

  function calculateTotalAmount() {
    return cart.reduce((sum, item) => {
      const product = findProduct(item.id);
      if (!product) return sum;
      return sum + getPackUnitPrice(product.price, item.packSize || 1) * item.quantity;
    }, 0);
  }

  function displayCart() {
    el.cartItems.innerHTML = '';

    if (cart.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-cart';
      empty.textContent = 'Your cart is empty.';
      el.cartItems.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    cart.forEach((item) => {
      const product = findProduct(item.id);
      if (!product) return;
      const packSize = item.packSize || 1;
      const packMeta = PACK_MULTIPLIERS[packSize] || PACK_MULTIPLIERS[1];
      const lineTotal = getPackUnitPrice(product.price, packSize) * item.quantity;

      const row = document.createElement('div');
      row.className = 'cart-item';

      const img = document.createElement('img');
      img.className = 'cart-item-img';
      img.src = product.image;
      img.alt = product.name;
      img.referrerPolicy = 'no-referrer';

      const info = document.createElement('div');
      info.className = 'cart-item-info';

      const top = document.createElement('div');
      top.className = 'cart-item-top';

      const title = document.createElement('h4');
      title.textContent = product.name;

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'remove-btn';
      removeBtn.textContent = 'Remove';
      removeBtn.addEventListener('click', () => removeFromCart(item.id, packSize));

      top.append(title, removeBtn);

      const packLabel = document.createElement('span');
      packLabel.className = 'cart-item-pack';
      packLabel.textContent = packMeta.label;

      const bottom = document.createElement('div');
      bottom.className = 'cart-item-bottom';

      const stepper = document.createElement('div');
      stepper.className = 'qty-stepper';

      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.className = 'qty-btn';
      minusBtn.textContent = '-';
      minusBtn.setAttribute('aria-label', `Decrease quantity of ${product.name}`);
      minusBtn.addEventListener('click', () => updateQuantity(item.id, packSize, -1));

      const qtySpan = document.createElement('span');
      qtySpan.className = 'qty-value';
      qtySpan.textContent = String(item.quantity);

      const plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.className = 'qty-btn';
      plusBtn.textContent = '+';
      plusBtn.setAttribute('aria-label', `Increase quantity of ${product.name}`);
      plusBtn.addEventListener('click', () => updateQuantity(item.id, packSize, 1));

      stepper.append(minusBtn, qtySpan, plusBtn);

      const price = document.createElement('span');
      price.className = 'cart-item-price';
      price.textContent = formatMad(lineTotal);

      bottom.append(stepper, price);
      info.append(top, packLabel, bottom);
      row.append(img, info);
      fragment.appendChild(row);
    });

    el.cartItems.appendChild(fragment);
  }

  function updateCart() {
    saveJson(STORAGE_KEY_CART, cart);
    displayCart();
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    el.cartCount.textContent = String(totalCount);
    el.cartTotal.textContent = formatMad(calculateTotalAmount());
  }

  function setPaymentMethod(method) {
    selectedPaymentMethod = method === 'bank' ? 'bank' : 'cod';
    el.paymentMethodInput.value = selectedPaymentMethod;

    el.paymentOptionBtns.forEach((btn) => {
      const active = btn.dataset.payment === selectedPaymentMethod;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-checked', String(active));
    });

    const isBank = selectedPaymentMethod === 'bank';
    el.bankPaymentFields.hidden = !isBank;

    if (isBank) {
      el.checkoutTotalLabel.textContent = 'Bank Transfer Total';
      el.checkoutDisclosure.textContent =
        'No online card charge is processed automatically. Your bank transfer reference is saved locally for verification.';
      if (currentSession && !el.bankHolderName.value.trim()) {
        el.bankHolderName.value = currentSession.name;
      }
    } else {
      el.checkoutTotalLabel.textContent = 'Cash on Delivery Total';
      el.checkoutDisclosure.textContent =
        'No online payment is processed automatically. This saves your Cash on Delivery order request locally.';
    }
  }

  function showCartView(view) {
    el.cartItemsView.hidden = view !== 'cart';
    el.checkoutView.hidden = view !== 'checkout';
    el.orderConfirmView.hidden = view !== 'confirm';

    if (view === 'cart') {
      el.drawerTitle.textContent = 'YOUR CART';
      el.drawerSubtitle.textContent = 'Saved automatically';
    } else if (view === 'checkout') {
      el.drawerTitle.textContent = 'CHECKOUT';
      el.drawerSubtitle.textContent = 'Delivery & payment details';
      el.checkoutTotalAmount.textContent = formatMad(calculateTotalAmount());
      if (currentSession && !el.customerName.value.trim()) {
        el.customerName.value = currentSession.name;
      }
      setPaymentMethod(selectedPaymentMethod);
    } else {
      el.drawerTitle.textContent = 'ORDER SUMMARY';
      el.drawerSubtitle.textContent = 'Order request saved locally';
    }
  }

  function openCart() {
    showCartView('cart');
    el.cartSidebar.classList.add('active');
    el.cartOverlay.classList.add('active');
    el.cartBtn.setAttribute('aria-expanded', 'true');
  }

  function closeCartSidebar() {
    el.cartSidebar.classList.remove('active');
    el.cartOverlay.classList.remove('active');
    el.cartBtn.setAttribute('aria-expanded', 'false');
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    if (cart.length === 0) {
      showCartView('cart');
      return;
    }

    const nameVal = el.customerName.value.trim();
    const phoneRaw = el.customerPhone.value.replace(/[\s\-()]/g, '');
    const cityVal = el.customerCity.value.trim();
    const addrVal = el.customerAddress.value.trim();
    const isBank = selectedPaymentMethod === 'bank';
    const bankNameVal = el.bankName.value.trim();
    const bankHolderVal = el.bankHolderName.value.trim();
    const bankRefVal = el.bankReference.value.trim();

    [
      el.customerName,
      el.customerPhone,
      el.customerCity,
      el.customerAddress,
      el.bankName,
      el.bankHolderName,
      el.bankReference,
    ].forEach((i) => i.classList.remove('is-invalid'));

    el.errorName.textContent = '';
    el.errorPhone.textContent = '';
    el.errorCity.textContent = '';
    el.errorAddress.textContent = '';
    el.errorBankName.textContent = '';
    el.errorBankHolder.textContent = '';
    el.errorBankRef.textContent = '';

    let valid = true;
    if (nameVal.length < 3) {
      el.customerName.classList.add('is-invalid');
      el.errorName.textContent = 'Enter your full name (min 3 characters).';
      valid = false;
    }
    if (!/^(?:\+212|0)[5-7]\d{8}$/.test(phoneRaw)) {
      el.customerPhone.classList.add('is-invalid');
      el.errorPhone.textContent = 'Enter a valid Moroccan phone (e.g. 0612345678).';
      valid = false;
    }
    if (!cityVal) {
      el.customerCity.classList.add('is-invalid');
      el.errorCity.textContent = 'Select your delivery city.';
      valid = false;
    }
    if (addrVal.length < 6) {
      el.customerAddress.classList.add('is-invalid');
      el.errorAddress.textContent = 'Enter your street & neighborhood address.';
      valid = false;
    }

    if (isBank) {
      if (!bankNameVal) {
        el.bankName.classList.add('is-invalid');
        el.errorBankName.textContent = 'Select your bank.';
        valid = false;
      }
      if (bankHolderVal.length < 3) {
        el.bankHolderName.classList.add('is-invalid');
        el.errorBankHolder.textContent = 'Enter the account holder name.';
        valid = false;
      }
      if (bankRefVal.length < 4) {
        el.bankReference.classList.add('is-invalid');
        el.errorBankRef.textContent = 'Enter transfer reference or last 6 RIB digits.';
        valid = false;
      }
    }

    if (!valid) return;

    const totalMad = calculateTotalAmount();
    const ref = `BV-${Math.floor(1000 + Math.random() * 9000)}`;
    const paymentLabel = isBank ? `Bank Payment (${bankNameVal})` : 'Cash on Delivery';

    const orderItems = cart
      .map((item) => {
        const prod = findProduct(item.id);
        if (!prod) return null;
        return {
          id: prod.id,
          name: prod.name,
          packSize: item.packSize || 1,
          quantity: item.quantity,
          subtotalMad: getPackUnitPrice(prod.price, item.packSize || 1) * item.quantity,
        };
      })
      .filter(Boolean);

    const newOrder = {
      ref,
      createdAt: new Date().toLocaleString(),
      customerName: nameVal,
      phone: el.customerPhone.value.trim(),
      city: cityVal,
      address: addrVal,
      paymentMethod: paymentLabel,
      bankHolder: isBank ? bankHolderVal : '',
      bankReference: isBank ? bankRefVal : '',
      items: orderItems,
      totalMad,
      status: 'Pending',
    };

    orders.unshift(newOrder);
    saveJson(STORAGE_KEY_ORDERS, orders);

    el.confirmRef.textContent = `Reference #${ref}`;
    el.confirmCopy.textContent = isBank
      ? 'Your bank transfer order request was saved locally. No online payment gateway was charged automatically.'
      : 'Your Cash on Delivery request was saved locally. Pay upon delivery.';

    el.confirmDetails.innerHTML = '';
    const summaryRows = [
      ['Recipient', nameVal],
      ['Phone', el.customerPhone.value.trim()],
      ['City', cityVal],
      ['Address', addrVal],
      ['Payment', paymentLabel],
    ];
    if (isBank) {
      summaryRows.push(['Account Holder', bankHolderVal], ['Transfer Ref', bankRefVal]);
    }
    summaryRows.push(['Total', formatMad(totalMad)]);

    summaryRows.forEach(([label, val]) => {
      const div = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = `${label}: `;
      const span = document.createElement('span');
      span.textContent = val;
      div.append(strong, span);
      el.confirmDetails.appendChild(div);
    });

    cart = [];
    updateCart();
    el.checkoutForm.reset();
    setPaymentMethod('cod');
    showCartView('confirm');
    renderAdminDashboard();
    showNotification(`Order #${ref} saved`);
  }

  /* ------------------------------------------------------------------------
     9. AUTHENTICATION MODAL (LOGIN & REGISTER)
     ------------------------------------------------------------------------ */
  function updateAuthNavUI() {
    const signedIn = Boolean(currentSession && currentSession.email);
    el.authNavGuest.hidden = signedIn;
    el.authNavUser.hidden = !signedIn;
    el.mobileAuthGuest.hidden = signedIn;
    el.mobileAuthUser.hidden = !signedIn;

    if (signedIn) {
      el.authUserName.textContent = currentSession.name;
      el.mobileAuthUserName.textContent = currentSession.name;
    }
  }

  function setAuthMode(mode) {
    authMode = mode === 'register' ? 'register' : 'login';
    const isReg = authMode === 'register';

    el.authTabLogin.classList.toggle('is-active', !isReg);
    el.authTabLogin.setAttribute('aria-selected', String(!isReg));
    el.authTabRegister.classList.toggle('is-active', isReg);
    el.authTabRegister.setAttribute('aria-selected', String(isReg));

    el.authNameGroup.hidden = !isReg;
    el.authModalTitle.textContent = isReg ? 'Create Account' : 'Sign In';
    el.authSubmitBtn.textContent = isReg ? 'Register Account' : 'Sign In';
    el.authFormError.hidden = true;
    el.errorAuthName.textContent = '';
    el.errorAuthEmail.textContent = '';
    el.errorAuthPassword.textContent = '';
  }

  function openAuthModal(mode = 'login') {
    setAuthMode(mode);
    el.authModal.hidden = false;
    syncBodyScrollLock();
  }

  function closeAuthModal() {
    el.authModal.hidden = true;
    syncBodyScrollLock();
  }

  function handleAuthSubmit(event) {
    event.preventDefault();
    const nameVal = el.authFullName.value.trim();
    const emailVal = el.authEmail.value.trim().toLowerCase();
    const passVal = el.authPassword.value;

    el.errorAuthName.textContent = '';
    el.errorAuthEmail.textContent = '';
    el.errorAuthPassword.textContent = '';
    el.authFormError.hidden = true;

    let valid = true;
    if (authMode === 'register' && nameVal.length < 3) {
      el.errorAuthName.textContent = 'Enter your full name (min 3 characters).';
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      el.errorAuthEmail.textContent = 'Enter a valid email address.';
      valid = false;
    }
    if (passVal.length < 6) {
      el.errorAuthPassword.textContent = 'Password must be at least 6 characters.';
      valid = false;
    }
    if (!valid) return;

    if (authMode === 'register') {
      const exists = users.some((u) => u.email === emailVal);
      if (exists) {
        el.authFormError.textContent = 'An account with this email is already registered.';
        el.authFormError.hidden = false;
        return;
      }

      const newUser = {
        id: Date.now(),
        name: nameVal,
        email: emailVal,
        passHash: encodeSecret(passVal),
        createdAt: new Date().toLocaleDateString(),
      };
      users.push(newUser);
      saveJson(STORAGE_KEY_USERS, users);

      currentSession = { id: newUser.id, name: newUser.name, email: newUser.email };
      saveJson(STORAGE_KEY_SESSION, currentSession);
      updateAuthNavUI();
      renderAdminDashboard();
      el.authForm.reset();
      closeAuthModal();
      showNotification(`Welcome, ${newUser.name}`);
      return;
    }

    const matched = users.find(
      (u) => u.email === emailVal && u.passHash === encodeSecret(passVal)
    );
    if (!matched) {
      el.authFormError.textContent = 'Invalid email or password. Register first if you are new.';
      el.authFormError.hidden = false;
      return;
    }

    currentSession = { id: matched.id, name: matched.name, email: matched.email };
    saveJson(STORAGE_KEY_SESSION, currentSession);
    updateAuthNavUI();
    el.authForm.reset();
    closeAuthModal();
    showNotification(`Signed in as ${matched.name}`);
  }

  function handleLogout() {
    currentSession = null;
    try {
      localStorage.removeItem(STORAGE_KEY_SESSION);
    } catch {
      // Ignore storage error
    }
    updateAuthNavUI();
    showNotification('Signed out');
  }

  /* ------------------------------------------------------------------------
     10. ADMIN DASHBOARD MODAL (PRODUCTS, ORDERS & USERS)
     ------------------------------------------------------------------------ */
  function openAdminModal(tab = 'products') {
    switchAdminTab(tab);
    renderAdminDashboard();
    el.adminModal.hidden = false;
    syncBodyScrollLock();
  }

  function closeAdminModal() {
    el.adminModal.hidden = true;
    syncBodyScrollLock();
  }

  function switchAdminTab(tabName) {
    el.adminTabBtns.forEach((btn) => {
      const active = btn.dataset.adminTab === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    el.adminPanelProducts.hidden = tabName !== 'products';
    el.adminPanelOrders.hidden = tabName !== 'orders';
    el.adminPanelUsers.hidden = tabName !== 'users';
  }

  function resetAdminProductForm() {
    el.adminEditProductId.value = '';
    el.adminProductFormTitle.textContent = 'Add New Product';
    el.adminCancelEditBtn.hidden = true;
    el.adminProductError.hidden = true;
    el.adminProductForm.reset();
    el.adminProdPrice.value = '28';
  }

  function startEditingProduct(product) {
    el.adminEditProductId.value = String(product.id);
    el.adminProductFormTitle.textContent = `Edit: ${product.name}`;
    el.adminCancelEditBtn.hidden = false;
    el.adminProductError.hidden = true;

    el.adminProdName.value = product.name;
    el.adminProdCategory.value = product.category;
    el.adminProdPrice.value = String(product.price);
    el.adminProdImage.value = product.image;
    el.adminProdGlow.value = product.glowRgb;
    el.adminProdDesc.value = product.description;
    switchAdminTab('products');
  }

  function handleAdminProductSubmit(event) {
    event.preventDefault();
    const editId = el.adminEditProductId.value ? Number(el.adminEditProductId.value) : null;
    const nameVal = el.adminProdName.value.trim();
    const catVal = el.adminProdCategory.value;
    const priceVal = Number(el.adminProdPrice.value);
    const imgVal = el.adminProdImage.value;
    const glowVal = el.adminProdGlow.value;
    const descVal = el.adminProdDesc.value.trim();

    if (nameVal.length < 3 || !Number.isFinite(priceVal) || priceVal <= 0 || descVal.length < 5) {
      el.adminProductError.textContent =
        'Enter a valid product name, positive MAD price, and description.';
      el.adminProductError.hidden = false;
      return;
    }

    el.adminProductError.hidden = true;
    const btnTextColor = GLOW_BTN_TEXT_MAP[glowVal] || '#060809';

    if (editId) {
      const target = findProduct(editId);
      if (target) {
        target.name = nameVal;
        target.category = catVal;
        target.price = priceVal;
        target.image = imgVal;
        target.glowRgb = glowVal;
        target.btnTextColor = btnTextColor;
        target.description = descVal;
        target.fullDesc = descVal;
      }
      showNotification(`Updated ${nameVal}`);
    } else {
      const nextId = products.reduce((max, p) => Math.max(max, p.id), 0) + 1;
      const isUltra = catVal === 'Ultra';
      products.push({
        id: nextId,
        name: nameVal,
        category: catVal,
        price: priceVal,
        volume: '500 ml',
        caffeineMg: isUltra ? 150 : 160,
        sugarG: isUltra ? 0 : 48,
        calories: isUltra ? 14 : 210,
        taurineMg: 2000,
        glowRgb: glowVal,
        btnTextColor,
        image: imgVal,
        description: descVal,
        fullDesc: descVal,
        flavorNotes: `${catVal} series · Chilled 500 ml can`,
      });
      showNotification(`Added ${nameVal}`);
    }

    saveJson(STORAGE_KEY_PRODUCTS, products);
    resetAdminProductForm();
    renderAdminDashboard();
    renderHeroFlavorSwitcher();
    switchHeroCan(activeHeroId);
    filterAndSortProducts();
    updateCart();
  }

  function deleteProductFromAdmin(id) {
    if (products.length <= 1) {
      showNotification('Keep at least 1 product in the catalog');
      return;
    }
    products = products.filter((p) => p.id !== id);
    cart = cart.filter((item) => item.id !== id);
    if (activeHeroId === id && products[0]) {
      activeHeroId = products[0].id;
    }
    saveJson(STORAGE_KEY_PRODUCTS, products);
    renderAdminDashboard();
    renderHeroFlavorSwitcher();
    switchHeroCan(activeHeroId);
    filterAndSortProducts();
    updateCart();
    showNotification('Product removed');
  }

  function resetCatalogToDefault() {
    products = DEFAULT_PRODUCTS.map((p) => ({ ...p }));
    activeHeroId = products[0].id;
    saveJson(STORAGE_KEY_PRODUCTS, products);
    resetAdminProductForm();
    renderAdminDashboard();
    renderHeroFlavorSwitcher();
    switchHeroCan(activeHeroId);
    filterAndSortProducts();
    updateCart();
    showNotification('Catalog restored to defaults');
  }

  function renderAdminDashboard() {
    el.adminStatProducts.textContent = String(products.length);
    el.adminStatOrders.textContent = String(orders.length);
    el.adminStatUsers.textContent = String(users.length);

    // 1. Products List
    el.adminProductsList.innerHTML = '';
    const prodFrag = document.createDocumentFragment();
    products.forEach((p) => {
      const row = document.createElement('div');
      row.className = 'admin-item-row';

      const lead = document.createElement('div');
      lead.className = 'admin-item-lead';

      const img = document.createElement('img');
      img.className = 'admin-item-thumb';
      img.src = p.image;
      img.alt = p.name;
      img.referrerPolicy = 'no-referrer';

      const meta = document.createElement('div');
      meta.className = 'admin-item-meta';

      const title = document.createElement('p');
      title.className = 'admin-item-title';
      title.textContent = p.name;

      const sub = document.createElement('p');
      sub.className = 'admin-item-sub';
      sub.textContent = `${p.category} · ${formatMad(p.price)}`;

      meta.append(title, sub);
      lead.append(img, meta);

      const actions = document.createElement('div');
      actions.className = 'admin-row-actions';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'admin-mini-btn';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => startEditingProduct(p));

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'admin-mini-btn admin-mini-btn--danger';
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', () => deleteProductFromAdmin(p.id));

      actions.append(editBtn, delBtn);
      row.append(lead, actions);
      prodFrag.appendChild(row);
    });
    el.adminProductsList.appendChild(prodFrag);

    // 2. Orders List
    el.adminOrdersList.innerHTML = '';
    if (orders.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-cart';
      empty.textContent = 'No customer orders placed yet.';
      el.adminOrdersList.appendChild(empty);
    } else {
      const ordFrag = document.createDocumentFragment();
      orders.forEach((order, index) => {
        const card = document.createElement('div');
        card.className = 'admin-order-card';

        const top = document.createElement('div');
        top.className = 'admin-order-top';

        const refSpan = document.createElement('span');
        refSpan.className = 'admin-order-ref';
        refSpan.textContent = `#${order.ref} · ${formatMad(order.totalMad)}`;

        const statusSelect = document.createElement('select');
        statusSelect.className = 'admin-status-select';
        statusSelect.setAttribute('aria-label', `Order status for ${order.ref}`);
        ['Pending', 'Confirmed', 'Dispatched', 'Delivered'].forEach((statusOpt) => {
          const opt = document.createElement('option');
          opt.value = statusOpt;
          opt.textContent = statusOpt;
          if (order.status === statusOpt) opt.selected = true;
          statusSelect.appendChild(opt);
        });
        statusSelect.addEventListener('change', () => {
          orders[index].status = statusSelect.value;
          saveJson(STORAGE_KEY_ORDERS, orders);
          showNotification(`Order #${order.ref} marked ${statusSelect.value}`);
        });

        top.append(refSpan, statusSelect);

        const body = document.createElement('div');
        body.className = 'admin-order-body';

        const customerLine = document.createElement('div');
        customerLine.textContent = `${order.customerName} · ${order.phone} · ${order.city}`;

        const addrLine = document.createElement('div');
        addrLine.textContent = `Address: ${order.address}`;

        const payLine = document.createElement('div');
        payLine.textContent = order.bankReference
          ? `Payment: ${order.paymentMethod} · Ref: ${order.bankReference}`
          : `Payment: ${order.paymentMethod}`;

        const itemsLine = document.createElement('div');
        itemsLine.textContent =
          'Items: ' +
          (order.items || [])
            .map((it) => `${it.quantity}x ${it.name} (${it.packSize}-pk)`)
            .join(', ');

        body.append(customerLine, addrLine, payLine, itemsLine);
        card.append(top, body);
        ordFrag.appendChild(card);
      });
      el.adminOrdersList.appendChild(ordFrag);
    }

    // 3. Users List
    el.adminUsersList.innerHTML = '';
    if (users.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-cart';
      empty.textContent = 'No registered accounts yet. Use Register in the navbar to create one.';
      el.adminUsersList.appendChild(empty);
    } else {
      const usrFrag = document.createDocumentFragment();
      users.forEach((u) => {
        const row = document.createElement('div');
        row.className = 'admin-user-row';

        const meta = document.createElement('div');
        meta.className = 'admin-item-meta';

        const title = document.createElement('p');
        title.className = 'admin-item-title';
        title.textContent = u.name;

        const sub = document.createElement('p');
        sub.className = 'admin-item-sub';
        sub.textContent = `${u.email} · Joined ${u.createdAt || 'Recently'}`;

        meta.append(title, sub);
        row.appendChild(meta);
        usrFrag.appendChild(row);
      });
      el.adminUsersList.appendChild(usrFrag);
    }
  }

  /* ------------------------------------------------------------------------
     11. EVENTS & INITIALIZATION
     ------------------------------------------------------------------------ */
  function bindEvents() {
    window.addEventListener(
      'scroll',
      () => el.header.classList.toggle('is-scrolled', window.scrollY > 24),
      { passive: true }
    );

    el.mobileMenuBtn.addEventListener('click', () => {
      const open = el.mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      el.mobileMenuBtn.setAttribute('aria-expanded', String(!open));
      el.mobileNavPanel.hidden = open;
    });

    el.mobileNavPanel.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) {
        el.mobileMenuBtn.setAttribute('aria-expanded', 'false');
        el.mobileNavPanel.hidden = true;
      }
    });

    // Navbar Admin & Auth Buttons
    el.adminNavBtn.addEventListener('click', () => openAdminModal('products'));
    el.mobileAdminBtn.addEventListener('click', () => openAdminModal('products'));
    el.loginNavBtn.addEventListener('click', () => openAuthModal('login'));
    el.mobileLoginBtn.addEventListener('click', () => openAuthModal('login'));
    el.registerNavBtn.addEventListener('click', () => openAuthModal('register'));
    el.mobileRegisterBtn.addEventListener('click', () => openAuthModal('register'));
    el.logoutNavBtn.addEventListener('click', handleLogout);
    el.mobileLogoutBtn.addEventListener('click', handleLogout);

    // Auth Modal Events
    el.closeAuthModal.addEventListener('click', closeAuthModal);
    el.authModal.addEventListener('click', (e) => {
      if (e.target === el.authModal) closeAuthModal();
    });
    el.authTabLogin.addEventListener('click', () => setAuthMode('login'));
    el.authTabRegister.addEventListener('click', () => setAuthMode('register'));
    el.authForm.addEventListener('submit', handleAuthSubmit);

    // Admin Modal Events
    el.closeAdminModal.addEventListener('click', closeAdminModal);
    el.adminModal.addEventListener('click', (e) => {
      if (e.target === el.adminModal) closeAdminModal();
    });
    el.adminTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => switchAdminTab(btn.dataset.adminTab));
    });
    el.adminProductForm.addEventListener('submit', handleAdminProductSubmit);
    el.adminCancelEditBtn.addEventListener('click', resetAdminProductForm);
    el.adminResetCatalogBtn.addEventListener('click', resetCatalogToDefault);
    el.adminClearOrdersBtn.addEventListener('click', () => {
      orders = [];
      saveJson(STORAGE_KEY_ORDERS, orders);
      renderAdminDashboard();
      showNotification('Orders cleared');
    });

    // Hero Interactions
    el.heroCanCard.addEventListener('click', () => openProductModal(activeHeroId));
    el.heroInspectBtn.addEventListener('click', () => openProductModal(activeHeroId));
    el.showcaseAddBtn.addEventListener('click', () => addToCart(activeHeroId, 1, 1));

    // Catalog Filters
    el.searchInput.addEventListener('input', filterAndSortProducts);
    el.categoryFilter.addEventListener('change', filterAndSortProducts);
    el.sortFilter.addEventListener('change', filterAndSortProducts);
    el.resetFiltersBtn.addEventListener('click', resetFilters);

    // Product Detail Modal
    el.closeModalBtn.addEventListener('click', closeProductModal);
    el.productModal.addEventListener('click', (e) => {
      if (e.target === el.productModal) closeProductModal();
    });

    el.modalThumbBtns.forEach((btn) => {
      btn.addEventListener('click', () => setModalGalleryView(btn.dataset.view));
    });

    el.modalPackBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        modalPackSize = Number(btn.dataset.pack);
        el.modalPackBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        updateModalPricing();
      });
    });

    el.modalQtyMinus.addEventListener('click', () => {
      modalQty = Math.max(1, modalQty - 1);
      updateModalPricing();
    });

    el.modalQtyPlus.addEventListener('click', () => {
      modalQty = Math.min(20, modalQty + 1);
      updateModalPricing();
    });

    el.modalAddCartBtn.addEventListener('click', () => {
      if (!modalProductId) return;
      addToCart(modalProductId, modalPackSize, modalQty);
      closeProductModal();
      openCart();
    });

    // Cart & Checkout
    el.cartBtn.addEventListener('click', openCart);
    el.closeCart.addEventListener('click', closeCartSidebar);
    el.cartOverlay.addEventListener('click', closeCartSidebar);

    el.checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        showNotification('Your cart is empty');
        return;
      }
      showCartView('checkout');
    });

    el.paymentOptionBtns.forEach((btn) => {
      btn.addEventListener('click', () => setPaymentMethod(btn.dataset.payment));
    });

    el.backToCartBtn.addEventListener('click', () => showCartView('cart'));
    el.checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    el.continueShoppingBtn.addEventListener('click', () => {
      closeCartSidebar();
      showCartView('cart');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!el.productModal.hidden) closeProductModal();
      if (!el.authModal.hidden) closeAuthModal();
      if (!el.adminModal.hidden) closeAdminModal();
      if (el.cartSidebar.classList.contains('active')) closeCartSidebar();
    });
  }

  function init() {
    initPreloader();
    initHeroParticles();
    initScrollStorytelling();
    initHeroMouseInteraction();
    initScrollObservers();
    renderHeroFlavorSwitcher();
    switchHeroCan(activeHeroId);
    updateAuthNavUI();
    bindEvents();
    filterAndSortProducts();
    updateCart();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
