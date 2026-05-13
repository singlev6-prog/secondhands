// ============================
// Secondhands - App Script
// Shared data, navigation, and UI logic
// ============================

// ---------- Categories ----------
const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "japanese-brand", label: "Japanese Brand" },
  { key: "street-brand", label: "Street Brand" },
  { key: "archive", label: "Archive" },
  { key: "korean-domestic", label: "Korean Domestic" },
  { key: "military-vintage", label: "Military Vintage" },
  { key: "artisan", label: "Artisan" },
  { key: "etc", label: "Etc" },
];

function categoryLabel(key) {
  const c = CATEGORIES.find((c) => c.key === key);
  return c ? c.label : key;
}

// ---------- Product data (default values; can be overridden in admin) ----------
const DEFAULT_PRODUCTS = [
  {
    id: "p001",
    brand: "ARTISAN",
    name: "Distressed Brown Crewneck",
    category: "artisan",
    price: 280000,
    condition: "Good",
    size: "L",
    year: "—",
    color: "Brown",
    seller: "Curated by Secondhands",
    description:
      "디스트레스 가공이 매력적인 브라운 컬러 크루넥. 핸드메이드 디테일과 자연스러운 페이딩이 살아 있는 아티잔 피스입니다.\n\n실측 사이즈\n- 어깨: 60cm\n- 가슴: 64cm\n- 소매: 60cm\n- 총장: 70cm",
    images: ["images/IMG_1264.jpg", "images/IMG_1265.jpg"],
  },
  {
    id: "p002",
    brand: "OUR LEGACY",
    name: "Rebels Duke 69 Sweatshirt",
    category: "street-brand",
    price: 320000,
    condition: "Very Good",
    size: "M",
    year: "2022",
    color: "Black",
    seller: "Curated by Secondhands",
    description:
      "아워레가시의 'Rebels Duke 69' 그래픽 스웻셔츠. 빈티지한 프린트 디테일이 인상적입니다.",
    images: ["images/IMG_1266.jpg"],
  },
  {
    id: "p003",
    brand: "UNDERCOVER",
    name: "Volume Skull Long Sleeve",
    category: "japanese-brand",
    price: 480000,
    condition: "Very Good",
    size: "3",
    year: "S/S 2010s",
    color: "Brown",
    seller: "Curated by Secondhands",
    description:
      "언더커버의 시그니처 스컬 그래픽 롱슬리브. 'Solid Has No Colour' 메시지가 함께 프린트된 콜렉터스 아이템.",
    images: ["images/IMG_1267.jpg"],
  },
  {
    id: "p004",
    brand: "KAPITAL",
    name: "Border Boatneck Long Sleeve",
    category: "japanese-brand",
    price: 240000,
    condition: "Excellent",
    size: "3",
    year: "—",
    color: "Orange / Khaki",
    seller: "Curated by Secondhands",
    description:
      "카피탈의 보트넥 보더 롱슬리브. 오렌지와 카키의 빈티지한 톤이 매력적이며, MADE IN JAPAN 라벨이 달려 있습니다.",
    images: ["images/IMG_1268.jpg"],
  },
  {
    id: "p005",
    brand: "OUR LEGACY",
    name: "Déjà Vu Crewneck",
    category: "street-brand",
    price: 290000,
    condition: "Excellent",
    size: "M",
    year: "2021",
    color: "Olive",
    seller: "Curated by Secondhands",
    description:
      "아워레가시의 'DEJAVU' 그래픽 크루넥. 거꾸로 프린트된 레터링이 특징입니다.",
    images: ["images/IMG_1269.jpg"],
  },
  {
    id: "p006",
    brand: "VINTAGE",
    name: "Glen Check Oversized Shirt",
    category: "etc",
    price: 95000,
    condition: "Good",
    size: "L",
    year: "—",
    color: "Brown Glen Check",
    seller: "Curated by Secondhands",
    description:
      "글렌체크 패턴의 오버사이즈 셔츠. 부드러운 패브릭과 자연스러운 핏이 매력적입니다.",
    images: ["images/IMG_1270.jpg", "images/IMG_1271.jpg"],
  },
  {
    id: "p007",
    brand: "B:MING by BEAMS",
    name: "Wide Fit Western Shirt",
    category: "korean-domestic",
    price: 145000,
    condition: "Excellent",
    size: "M (Wide Fit)",
    year: "2023",
    color: "Khaki",
    seller: "Curated by Secondhands",
    description:
      "B:MING by Beams의 와이드 핏 웨스턴 셔츠. 깔끔한 카키 컬러와 스냅 버튼 디테일.",
    images: ["images/IMG_1272.jpg"],
  },
  {
    id: "p008",
    brand: "DIOR HOMME",
    name: "Pinstripe Cotton Shirt",
    category: "archive",
    price: 380000,
    condition: "Very Good",
    size: "40",
    year: "Hedi Era",
    color: "White / Navy Stripe",
    seller: "Curated by Secondhands",
    description:
      "디올 옴므 핀스트라이프 셔츠. 헤디 슬리만 시대의 슬림한 실루엣이 살아 있는 피스입니다.",
    images: ["images/IMG_1273.jpg"],
  },
  {
    id: "p009",
    brand: "NUMBER (N)INE",
    name: "Samurai Mask Tee",
    category: "japanese-brand",
    price: 320000,
    condition: "Good",
    size: "3",
    year: "Mid 2000s",
    color: "Olive",
    seller: "Curated by Secondhands",
    description:
      "넘버나인 사무라이 마스크 그래픽 티. 타카히로 미야시타 시대의 일본 빈티지 아카이브.",
    images: ["images/IMG_1274.jpg"],
  },
  {
    id: "p010",
    brand: "YOHJI YAMAMOTO",
    name: "Black Wool Tailored Jacket",
    category: "archive",
    price: 720000,
    condition: "Very Good",
    size: "4",
    year: "—",
    color: "Black",
    seller: "Curated by Secondhands",
    description:
      "요지 야마모토의 블랙 울 테일러드 자켓. 드레이프와 실루엣이 살아있는 아카이브 피스.",
    images: ["images/IMG_1275.jpg"],
  },
  {
    id: "p011",
    brand: "NUMBER (N)INE",
    name: "Swing of Pendulum Tee",
    category: "japanese-brand",
    price: 350000,
    condition: "Good",
    size: "3",
    year: "S/S 2008",
    color: "Faded Black",
    seller: "Curated by Secondhands",
    description:
      "넘버나인의 'Swing of Pendulum' 컬렉션 티. 페이딩까지 매력적인 진짜 빈티지.",
    images: ["images/IMG_1276.jpg"],
  },
  {
    id: "p012",
    brand: "—",
    name: "Beige Coach Jacket",
    category: "etc",
    price: 120000,
    condition: "Very Good",
    size: "L",
    year: "—",
    color: "Beige",
    seller: "Curated by Secondhands",
    description:
      "베이지 컬러의 코치 자켓. 가벼운 셸 소재와 미니멀한 디자인.",
    images: ["images/IMG_1277.jpg"],
  },
  {
    id: "p013",
    brand: "VISVIM",
    name: "Back Print Shirt",
    category: "japanese-brand",
    price: 580000,
    condition: "Very Good",
    size: "3",
    year: "—",
    color: "Off White",
    seller: "Curated by Secondhands",
    description:
      "비즈빔의 백 그래픽 프린트 셔츠. 고딕 레터링과 일러스트가 특징.",
    images: ["images/IMG_1278.jpg"],
  },
  {
    id: "p014",
    brand: "OUR LEGACY",
    name: "Leather Collar Coach Jacket",
    category: "street-brand",
    price: 420000,
    condition: "Excellent",
    size: "48",
    year: "2022",
    color: "Brown / Black",
    seller: "Curated by Secondhands",
    description:
      "아워레가시의 레더 카라 코치 자켓. 매트한 셸과 광택 있는 레더 카라의 대비가 인상적입니다.",
    images: ["images/IMG_1279.jpg"],
  },
];

// ---------- Load products (admin overrides via localStorage) ----------
const PRODUCTS_STORAGE_KEY = "secondhands_products_v1";

function loadProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn("Failed to load product overrides:", e);
  }
  return DEFAULT_PRODUCTS;
}

function saveProducts(products) {
  try {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    return true;
  } catch (e) {
    console.error("Failed to save products:", e);
    return false;
  }
}

function resetProducts() {
  localStorage.removeItem(PRODUCTS_STORAGE_KEY);
}

const PRODUCTS = loadProducts();

// ---------- Utility ----------
function formatPrice(price) {
  return "₩ " + Number(price).toLocaleString("ko-KR");
}

function $(sel, root = document) {
  return root.querySelector(sel);
}
function $$(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

// ---------- Header & Footer ----------
function renderHeader(activePage = "") {
  const isLoggedIn = !!getCurrentUser();
  return `
  <header class="header">
    <div class="header-inner">
      <div class="logo"><a href="index.html">Secondhands</a></div>
      <nav class="nav">
        <a href="index.html" class="${activePage === "shop" ? "active" : ""}">Shop</a>
        <a href="index.html?category=japanese-brand">Japanese</a>
        <a href="index.html?category=street-brand">Street</a>
        <a href="index.html?category=archive">Archive</a>
        <a href="about.html" class="${activePage === "about" ? "active" : ""}">About</a>
      </nav>
      <div class="header-actions">
        ${
          isLoggedIn
            ? `<a href="profile.html">Profile</a><a href="#" id="logoutBtn">Logout</a>`
            : `<a href="login.html">Login</a><a href="signup.html">Sign Up</a>`
        }
      </div>
    </div>
  </header>`;
}

function renderFooter() {
  return `
  <footer class="footer">
    <div class="footer-inner">
      <div>
        <div class="footer-brand">Secondhands</div>
        <p class="footer-desc">
          안목 있는 사람을 위한 패션 세컨핸즈. 일본 브랜드, 스트릿, 아카이브, 밀리터리 빈티지, 아티잔 피스를 큐레이션합니다.
        </p>
      </div>
      <div>
        <div class="footer-heading">Shop</div>
        <div class="footer-links">
          <a href="index.html?category=japanese-brand">Japanese Brand</a>
          <a href="index.html?category=street-brand">Street Brand</a>
          <a href="index.html?category=archive">Archive</a>
          <a href="index.html?category=korean-domestic">Korean Domestic</a>
          <a href="index.html?category=military-vintage">Military Vintage</a>
          <a href="index.html?category=artisan">Artisan</a>
        </div>
      </div>
      <div>
        <div class="footer-heading">About</div>
        <div class="footer-links">
          <a href="about.html">About Us</a>
          <a href="#">Curation</a>
          <a href="#">Authenticity</a>
        </div>
      </div>
      <div>
        <div class="footer-heading">Contact</div>
        <div class="footer-links">
          <a href="#">Instagram</a>
          <a href="#">YouTube</a>
          <a href="#">Email</a>
        </div>
      </div>
    </div>
    <div class="container footer-bottom" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <span>© 2026 Secondhands. All rights reserved.</span>
      <a href="admin.html" style="font-size:12px;color:#999;">Admin</a>
    </div>
  </footer>`;
}

// ---------- Auth (placeholder) ----------
function getCurrentUser() {
  try {
    const raw = sessionStorage.getItem("secondhands_user");
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function setCurrentUser(user) {
  if (user) {
    sessionStorage.setItem("secondhands_user", JSON.stringify(user));
  } else {
    sessionStorage.removeItem("secondhands_user");
  }
}

function attachHeaderHandlers() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      setCurrentUser(null);
      window.location.href = "index.html";
    });
  }
}

// ---------- Product helpers ----------
function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function getProductsByCategory(category) {
  if (!category || category === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}

function renderProductCard(p) {
  return `
  <a class="product-card" href="product.html?id=${p.id}">
    <div class="product-image">
      <img src="${p.images[0]}" alt="${p.brand} ${p.name}" loading="lazy" />
      <span class="product-tag">${categoryLabel(p.category)}</span>
    </div>
    <div class="product-brand">${p.brand}</div>
    <div class="product-name">${p.name}</div>
    <div class="product-price">${formatPrice(p.price)}</div>
    <div class="product-condition">${p.condition} · ${p.size}</div>
  </a>`;
}

// ---------- URL params ----------
function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

// Expose to window
window.SH = {
  CATEGORIES,
  categoryLabel,
  PRODUCTS,
  DEFAULT_PRODUCTS,
  loadProducts,
  saveProducts,
  resetProducts,
  formatPrice,
  renderHeader,
  renderFooter,
  attachHeaderHandlers,
  getCurrentUser,
  setCurrentUser,
  getProductById,
  getProductsByCategory,
  renderProductCard,
  getQueryParam,
};
