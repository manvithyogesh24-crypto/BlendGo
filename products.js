/* BlendGo AI™ - Products Dataset, Filtering & Presentation Engine */

const PRODUCTS_DATA = [
  {
    id: "blendgo-nova-quantum",
    name: "BlendGo Nova Quantum™",
    tagline: "World's 1st Self-Cleaning, Induction-Heating & Bio-Scanning Blender",
    category: "portable-blender",
    mfgCost: 2650,
    price: 5999,
    originalPrice: 7999,
    discountPercent: 25,
    rating: 5.0,
    reviewCount: 489,
    battery: "6000 mAh (Wireless Qi2 MagSafe)",
    batteryNum: 6000,
    jarCapacity: "550 ml",
    jarCapacityNum: 550,
    blades: 6,
    rpm: "30,000 RPM (MagLev Sonic Cavitation)",
    weight: "510 grams",
    chargingTime: "1.0 Hour (Qi2 Fast Charge)",
    chargingPort: "Qi2 Wireless + Type-C 45W",
    warranty: "2 Years Replacement Warranty",
    warrantyMonths: 24,
    available: true,
    colors: [
      { name: "Quantum Obsidian", hex: "#0f172a", bgClass: "bg-slate-900" },
      { name: "Cyber Titanium", hex: "#64748b", bgClass: "bg-slate-500" },
      { name: "Rose Gold Quantum", hex: "#f43f5e", bgClass: "bg-rose-500" }
    ],
    image: "assets/images/ultra.png",
    description: "The ultimate breakthrough in personal nutrition tech. Combines 30,000 RPM MagLev sonic ice-crushing with wireless induction heating up to 85°C, 275nm UV-C self-sterilization, and built-in optical spectrometer bio-nutrient scanning.",
    features: [
      "🔥 Wireless Induction Heating Ring (Blend & heat warm soups & lattes to 85°C)",
      "⚡ 30,000 RPM MagLev Sonic Cavitation Motor (Crushes solid ice in 8 secs)",
      "🧼 275nm UV-C Sterilization + 40kHz Ultrasonic Auto-Wash",
      "📊 Optical Spectrometer Bio-Nutrient Scanner & OLED Touch Screen",
      "🔋 6,000 mAh Qi2 MagSafe Reverse Wireless Power Bank (30+ Blends)",
      "💎 Diamond-Coated Titanium 6-Leaf Ice Disruptor Blades"
    ],
    isBestseller: true,
    badge: "🚀 WORLD'S FIRST"
  },
  {
    id: "blendgo-lite",
    name: "BlendGo Lite™",
    tagline: "Ultra-Light Everyday Smoothie Companion",
    category: "portable-blender",
    mfgCost: 1100,
    price: 1999,
    originalPrice: 2499,
    discountPercent: 20,
    rating: 4.6,
    reviewCount: 342,
    battery: "2000 mAh",
    batteryNum: 2000,
    jarCapacity: "350 ml",
    jarCapacityNum: 350,
    blades: 4,
    rpm: "18,000 RPM",
    weight: "380 grams",
    chargingTime: "2.0 Hours (USB-C)",
    chargingPort: "Type-C Waterproof",
    warranty: "6 Months Comprehensive",
    warrantyMonths: 6,
    available: true,
    colors: [
      { name: "Sky Blue", hex: "#38bdf8", bgClass: "bg-sky-400" },
      { name: "Mint Fresh", hex: "#34d399", bgClass: "bg-emerald-400" },
      { name: "Pure White", hex: "#ffffff", bgClass: "bg-slate-100" }
    ],
    image: "assets/images/lite.png",
    description: "Compact 350ml personal blender built for quick morning shakes, fruit juices, and protein mixes. Lightweight Tritan™ bottle with leakproof lid.",
    features: [
      "BPA-Free Food Grade Tritan™ Jar",
      "4-Leaf 304 Stainless Steel Blades",
      "12 Blends Per Single Charge",
      "One-Touch Pulse Cleaning Mechanism",
      "Magnetic Safety Switch Lock"
    ],
    isBestseller: false,
    badge: "Budget Friendly"
  },
  {
    id: "blendgo-pro",
    name: "BlendGo Pro™",
    tagline: "Our Flagship Smart Turbo Blender",
    category: "portable-blender",
    mfgCost: 1550,
    price: 2999,
    originalPrice: 3999,
    discountPercent: 25,
    rating: 4.9,
    reviewCount: 1280,
    battery: "4000 mAh",
    batteryNum: 4000,
    jarCapacity: "450 ml",
    jarCapacityNum: 450,
    blades: 6,
    rpm: "22,000 RPM",
    weight: "490 grams",
    chargingTime: "1.5 Hours Fast Charge",
    chargingPort: "Magnetic USB-C Dual Port",
    warranty: "1 Year Replacement Warranty",
    warrantyMonths: 12,
    available: true,
    colors: [
      { name: "Royal Blue", hex: "#1d4ed8", bgClass: "bg-blue-700" },
      { name: "Slate Black", hex: "#1e293b", bgClass: "bg-slate-800" },
      { name: "Rose Gold", hex: "#f43f5e", bgClass: "bg-rose-500" },
      { name: "Ice White", hex: "#f8fafc", bgClass: "bg-slate-50" }
    ],
    image: "assets/images/pro-hero.png",
    description: "Our bestselling 22,000 RPM powerhouse with 6 3D stainless blades. Crushes ice, frozen fruits, nuts, and leafy greens effortlessly.",
    features: [
      "TurboBlend™ 6-Leaf Laser Blades",
      "Crushes Solid Ice & Hard Nuts in 20 Seconds",
      "25+ Blends Per Charge with 4000mAh Battery",
      "IPX7 Fully Washable & Waterproof Body",
      "Smart LED Battery Indicator Ring"
    ],
    isBestseller: true,
    badge: "🔥 Most Popular"
  },
  {
    id: "blendgo-ultra",
    name: "BlendGo Ultra™",
    tagline: "Extreme Power with AI Smart Display & Powerbank",
    category: "portable-blender",
    mfgCost: 2100,
    price: 3999,
    originalPrice: 5499,
    discountPercent: 27,
    rating: 4.9,
    reviewCount: 654,
    battery: "5000 mAh + Powerbank Out",
    batteryNum: 5000,
    jarCapacity: "600 ml",
    jarCapacityNum: 600,
    blades: 6,
    rpm: "25,000 RPM",
    weight: "580 grams",
    chargingTime: "1.0 Hour PD Fast Charge",
    chargingPort: "USB-C + USB-A Reverse Charging",
    warranty: "1 Year Premium VIP Warranty",
    warrantyMonths: 12,
    available: true,
    colors: [
      { name: "Midnight Blue", hex: "#0f172a", bgClass: "bg-slate-900" },
      { name: "Carbon Fiber", hex: "#334155", bgClass: "bg-slate-700" },
      { name: "Neon Lime", hex: "#84cc16", bgClass: "bg-lime-500" }
    ],
    image: "assets/images/ultra.png",
    description: "Commercial-grade 25,000 RPM motor with digital battery percentage display. Doubles as a 5000mAh powerbank to charge your phone on the go!",
    features: [
      "6 Titanium Coated Ice-Crushing Blades",
      "Digital OLED RPM & Battery % Display",
      "Reverse Powerbank Function to Charge Phones",
      "600ml Extra-Large Sports Tumbler Lid",
      "Acoustic Noise Reduction Motor Housing"
    ],
    isBestseller: false,
    badge: "👑 Heavy Duty"
  },
  {
    id: "blendgo-pod",
    name: "BlendGo Travel Pod™",
    tagline: "Insulated Thermal Sleeve & Extra Jar",
    category: "accessory",
    mfgCost: 300,
    price: 799,
    originalPrice: 1199,
    discountPercent: 33,
    rating: 4.8,
    reviewCount: 210,
    battery: "N/A",
    batteryNum: 0,
    jarCapacity: "450 ml",
    jarCapacityNum: 450,
    blades: 0,
    rpm: "N/A",
    weight: "150 grams",
    chargingTime: "N/A",
    chargingPort: "N/A",
    warranty: "6 Months",
    warrantyMonths: 6,
    available: true,
    colors: [
      { name: "Royal Blue", hex: "#1d4ed8", bgClass: "bg-blue-700" },
      { name: "Matte Black", hex: "#1e293b", bgClass: "bg-slate-800" }
    ],
    image: "assets/images/lite.png",
    description: "Double-walled neoprene thermal insulation sleeve with shoulder strap. Keeps smoothies cold for up to 8 hours.",
    features: [
      "8-Hour Cold Thermal Insulation",
      "Scratch & Drop Resistant Neoprene",
      "Detachable Shoulder Strap for Hiking",
      "BPA-Free Extra Storage Lid"
    ],
    isBestseller: false,
    badge: "Accessory"
  }
];

// State filter state
let currentFilters = {
  priceMax: 5000,
  color: "all",
  ratingMin: 0,
  batteryMin: 0,
  capacityMin: 0,
  discountMin: 0,
  search: ""
};

// Function to render products in catalog
function renderProductsCatalog() {
  const container = document.getElementById("products-grid");
  if (!container) return;

  const filtered = PRODUCTS_DATA.filter(product => {
    if (product.price > currentFilters.priceMax) return false;
    if (currentFilters.ratingMin > 0 && product.rating < currentFilters.ratingMin) return false;
    if (currentFilters.batteryMin > 0 && product.batteryNum < currentFilters.batteryMin) return false;
    if (currentFilters.capacityMin > 0 && product.jarCapacityNum < currentFilters.capacityMin) return false;
    if (currentFilters.discountMin > 0 && product.discountPercent < currentFilters.discountMin) return false;
    if (currentFilters.color !== "all") {
      const hasColor = product.colors.some(c => c.name.toLowerCase().includes(currentFilters.color.toLowerCase()));
      if (!hasColor) return false;
    }
    if (currentFilters.search) {
      const q = currentFilters.search.toLowerCase();
      const match = product.name.toLowerCase().includes(q) || product.description.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  document.getElementById("filtered-count").innerText = `${filtered.length} products found`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-16 glass-card rounded-3xl p-8">
        <i class="fa-solid fa-filter-circle-xmark text-5xl text-blue-500 mb-4"></i>
        <h3 class="text-xl font-bold text-slate-800 dark:text-white">No blenders match your active filters</h3>
        <p class="text-slate-500 dark:text-slate-400 mt-2 mb-6">Try resetting filters to discover all BlendGo models.</p>
        <button onclick="resetFilters()" class="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full shadow-lg transition">Reset All Filters</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(product => {
    const profit = product.price - product.mfgCost;
    const margin = ((profit / product.price) * 100).toFixed(1);

    return `
      <div class="glass-card rounded-3xl p-6 relative flex flex-col justify-between group" data-aos="fade-up">
        <!-- Top Badge -->
        <div class="flex items-center justify-between mb-4">
          <span class="px-3 py-1 text-xs font-bold rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300">
            ${product.badge}
          </span>
          <button onclick="toggleWishlist('${product.id}')" class="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-rose-500 transition shadow-sm" title="Add to Wishlist">
            <i class="fa-heart fa-regular text-sm" id="wish-icon-${product.id}"></i>
          </button>
        </div>

        <!-- Product Image Showcase -->
        <div class="relative py-4 cursor-pointer" onclick="openProductModal('${product.id}')">
          <img src="${product.image}" alt="${product.name}" class="w-full h-56 object-contain mx-auto group-hover:scale-105 transition-transform duration-500">
          <span class="absolute bottom-2 left-2 bg-slate-900/80 text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg backdrop-blur-md">
            <i class="fa-solid fa-cube text-sky-400 mr-1"></i> Click for 360° View
          </span>
        </div>

        <!-- Details -->
        <div>
          <div class="flex items-center gap-1 text-amber-400 text-sm mb-1">
            <i class="fa-solid fa-star"></i>
            <span class="font-bold text-slate-800 dark:text-white ml-1">${product.rating}</span>
            <span class="text-xs text-slate-400">(${product.reviewCount} reviews)</span>
          </div>

          <h3 class="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 transition cursor-pointer" onclick="openProductModal('${product.id}')">
            ${product.name}
          </h3>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">${product.tagline}</p>

          <!-- Specifications Tags -->
          <div class="grid grid-cols-2 gap-2 my-4 text-xs">
            <div class="bg-slate-100 dark:bg-slate-800/80 p-2 rounded-xl flex items-center gap-2">
              <i class="fa-solid fa-battery-full text-emerald-500 text-sm"></i>
              <div>
                <span class="text-slate-400 block text-[10px]">Battery</span>
                <span class="font-bold text-slate-700 dark:text-slate-200">${product.battery}</span>
              </div>
            </div>
            <div class="bg-slate-100 dark:bg-slate-800/80 p-2 rounded-xl flex items-center gap-2">
              <i class="fa-solid fa-flask text-sky-500 text-sm"></i>
              <div>
                <span class="text-slate-400 block text-[10px]">Capacity</span>
                <span class="font-bold text-slate-700 dark:text-slate-200">${product.jarCapacity}</span>
              </div>
            </div>
          </div>

          <!-- Color options preview -->
          <div class="flex items-center justify-between my-3">
            <span class="text-xs text-slate-400 font-medium">Colors:</span>
            <div class="flex items-center gap-1.5">
              ${product.colors.map(color => `
                <span class="w-4 h-4 rounded-full border border-white dark:border-slate-700 shadow-sm ${color.bgClass}" title="${color.name}"></span>
              `).join('')}
            </div>
          </div>

          <!-- D2C Profit & Manufacturing Transparency tag -->
          <div class="mt-2 mb-4 p-2 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 rounded-xl text-[11px] flex justify-between items-center text-emerald-700 dark:text-emerald-400">
            <span><i class="fa-solid fa-industry mr-1"></i> Mfg: ₹${product.mfgCost}</span>
            <span class="font-semibold">Profit: ₹${profit} (${margin}%)</span>
          </div>

          <!-- Price & Discount -->
          <div class="flex items-baseline gap-2 mb-4">
            <span class="text-2xl font-black text-slate-900 dark:text-white">₹${product.price.toLocaleString()}</span>
            <span class="text-sm line-through text-slate-400">₹${product.originalPrice.toLocaleString()}</span>
            <span class="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/50 px-2 py-0.5 rounded-md">
              ${product.discountPercent}% OFF
            </span>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button onclick="openProductModal('${product.id}')" class="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            <i class="fa-solid fa-eye mr-1"></i> Details
          </button>
          <button onclick="addToCart('${product.id}')" class="px-3 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-lg shadow-blue-500/25 transition">
            <i class="fa-solid fa-cart-shopping mr-1"></i> Add to Cart
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// Filter Listeners Setup
function setupFilterListeners() {
  const priceSlider = document.getElementById("filter-price");
  const priceVal = document.getElementById("filter-price-val");
  if (priceSlider) {
    priceSlider.addEventListener("input", (e) => {
      currentFilters.priceMax = parseInt(e.target.value);
      if (priceVal) priceVal.innerText = `₹${currentFilters.priceMax}`;
      renderProductsCatalog();
    });
  }

  const ratingSel = document.getElementById("filter-rating");
  if (ratingSel) {
    ratingSel.addEventListener("change", (e) => {
      currentFilters.ratingMin = parseFloat(e.target.value);
      renderProductsCatalog();
    });
  }

  const batterySel = document.getElementById("filter-battery");
  if (batterySel) {
    batterySel.addEventListener("change", (e) => {
      currentFilters.batteryMin = parseInt(e.target.value);
      renderProductsCatalog();
    });
  }

  const capacitySel = document.getElementById("filter-capacity");
  if (capacitySel) {
    capacitySel.addEventListener("change", (e) => {
      currentFilters.capacityMin = parseInt(e.target.value);
      renderProductsCatalog();
    });
  }

  const discountSel = document.getElementById("filter-discount");
  if (discountSel) {
    discountSel.addEventListener("change", (e) => {
      currentFilters.discountMin = parseInt(e.target.value);
      renderProductsCatalog();
    });
  }

  const colorSel = document.getElementById("filter-color");
  if (colorSel) {
    colorSel.addEventListener("change", (e) => {
      currentFilters.color = e.target.value;
      renderProductsCatalog();
    });
  }

  const searchInput = document.getElementById("filter-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentFilters.search = e.target.value;
      renderProductsCatalog();
    });
  }
}

function resetFilters() {
  currentFilters = {
    priceMax: 5000,
    color: "all",
    ratingMin: 0,
    batteryMin: 0,
    capacityMin: 0,
    discountMin: 0,
    search: ""
  };
  const priceSlider = document.getElementById("filter-price");
  const priceVal = document.getElementById("filter-price-val");
  if (priceSlider) priceSlider.value = 5000;
  if (priceVal) priceVal.innerText = "₹5000";

  ["filter-rating", "filter-battery", "filter-capacity", "filter-discount", "filter-color"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = el.options[0].value;
  });

  const searchInput = document.getElementById("filter-search");
  if (searchInput) searchInput.value = "";

  renderProductsCatalog();
}

// Product Details & 360 View Modal
function openProductModal(productId) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("product-detail-modal");
  const body = document.getElementById("product-detail-content");
  if (!modal || !body) return;

  const profit = product.price - product.mfgCost;
  const margin = ((profit / product.price) * 100).toFixed(1);

  body.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Left Column: 360 Visualizer & Thumbnails -->
      <div class="flex flex-col items-center">
        <div class="relative w-full bg-slate-50 dark:bg-slate-800/60 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700/60 text-center">
          <span class="absolute top-4 left-4 px-3 py-1 bg-blue-600 text-white font-bold text-xs rounded-full shadow">
            360° Interactive View
          </span>
          <img id="modal-360-img" src="${product.image}" alt="${product.name}" class="w-full h-80 object-contain mx-auto transition-transform duration-300">
          <div class="mt-4 flex items-center justify-center gap-3">
            <button onclick="rotateModalImage(-15)" class="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 text-xs font-bold rounded-lg text-slate-700 dark:text-white hover:bg-blue-600 hover:text-white transition">
              <i class="fa-solid fa-rotate-left mr-1"></i> Rotate Left
            </button>
            <span class="text-xs text-slate-400 font-medium">Drag or click buttons</span>
            <button onclick="rotateModalImage(15)" class="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 text-xs font-bold rounded-lg text-slate-700 dark:text-white hover:bg-blue-600 hover:text-white transition">
              Rotate Right <i class="fa-solid fa-rotate-right ml-1"></i>
            </button>
          </div>
        </div>

        <!-- Video Demo Trigger Card -->
        <div class="w-full mt-4 p-4 glass-card rounded-2xl flex items-center justify-between cursor-pointer border border-blue-500/30 hover:border-blue-500 transition" onclick="showDemoVideoModal()">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg">
              <i class="fa-solid fa-play text-sm"></i>
            </div>
            <div>
              <h5 class="text-sm font-bold text-slate-900 dark:text-white">Watch 4K Video Demo</h5>
              <p class="text-xs text-slate-500 dark:text-slate-400">See 20-sec ice crushing in action</p>
            </div>
          </div>
          <i class="fa-solid fa-chevron-right text-slate-400 text-xs"></i>
        </div>
      </div>

      <!-- Right Column: Product Specs & Direct Order -->
      <div>
        <div class="flex items-center gap-2 mb-2">
          <span class="px-3 py-1 bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-300 text-xs font-extrabold rounded-full">${product.badge}</span>
          <span class="text-xs text-amber-500 font-bold"><i class="fa-solid fa-star"></i> ${product.rating} (${product.reviewCount} verified reviews)</span>
        </div>

        <h2 class="text-3xl font-black text-slate-900 dark:text-white">${product.name}</h2>
        <p class="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-4">${product.description}</p>

        <!-- Pricing Transparency Card -->
        <div class="p-4 bg-slate-100 dark:bg-slate-800/80 rounded-2xl mb-6">
          <div class="flex items-baseline gap-3">
            <span class="text-3xl font-black text-slate-900 dark:text-white">₹${product.price.toLocaleString()}</span>
            <span class="text-lg line-through text-slate-400">₹${product.originalPrice.toLocaleString()}</span>
            <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/60 px-2.5 py-1 rounded-lg">Save ${product.discountPercent}%</span>
          </div>
          <p class="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1">
            <i class="fa-solid fa-truck-fast mr-1"></i> Free Express Shipping & 7-Day Replacement Guarantee
          </p>
        </div>

        <!-- Technical Specification Matrix -->
        <h4 class="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-3">Technical Specifications</h4>
        <div class="grid grid-cols-2 gap-3 text-xs mb-6">
          <div class="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            <span class="text-slate-400 block">Battery Capacity</span>
            <span class="font-bold text-slate-800 dark:text-white text-sm">${product.battery}</span>
          </div>
          <div class="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            <span class="text-slate-400 block">Motor Speed</span>
            <span class="font-bold text-slate-800 dark:text-white text-sm">${product.rpm}</span>
          </div>
          <div class="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            <span class="text-slate-400 block">Jar Capacity</span>
            <span class="font-bold text-slate-800 dark:text-white text-sm">${product.jarCapacity}</span>
          </div>
          <div class="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            <span class="text-slate-400 block">Warranty</span>
            <span class="font-bold text-slate-800 dark:text-white text-sm">${product.warranty}</span>
          </div>
        </div>

        <!-- Key Benefits Bullet list -->
        <h4 class="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-3">Key Features</h4>
        <ul class="space-y-2 text-xs text-slate-600 dark:text-slate-300 mb-6">
          ${product.features.map(f => `
            <li class="flex items-center gap-2">
              <i class="fa-solid fa-circle-check text-blue-500"></i> ${f}
            </li>
          `).join('')}
        </ul>

        <!-- Direct Actions -->
        <div class="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
          <button onclick="addToCart('${product.id}'); closeModal('product-detail-modal');" class="flex-1 py-3.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-2xl transition text-sm">
            <i class="fa-solid fa-cart-plus mr-2"></i> Add To Cart
          </button>
          <button onclick="buyNow('${product.id}');" class="flex-1 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl shadow-xl shadow-blue-500/30 transition text-sm">
            <i class="fa-solid fa-bolt mr-2"></i> Buy Now
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

let modalRotationAngle = 0;
function rotateModalImage(deg) {
  modalRotationAngle += deg;
  const img = document.getElementById("modal-360-img");
  if (img) {
    img.style.transform = `rotate(${modalRotationAngle}deg)`;
  }
}

// Render Side-by-side Blender Comparison Tool
function renderComparisonTable() {
  const container = document.getElementById("comparison-table-container");
  if (!container) return;

  const blenders = PRODUCTS_DATA.filter(p => p.category === "portable-blender");

  container.innerHTML = `
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm">
        <thead>
          <tr class="border-b border-slate-200 dark:border-slate-800">
            <th class="p-4 text-slate-400 font-bold uppercase text-xs">Features</th>
            ${blenders.map(b => `
              <th class="p-4 text-center min-w-[200px]">
                <img src="${b.image}" alt="${b.name}" class="w-24 h-24 object-contain mx-auto mb-2">
                <h4 class="font-extrabold text-slate-900 dark:text-white text-base">${b.name}</h4>
                <span class="text-blue-600 dark:text-sky-400 font-black text-lg">₹${b.price}</span>
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 dark:divide-slate-800/60">
          <tr>
            <td class="p-4 font-semibold text-slate-700 dark:text-slate-300">Battery Capacity</td>
            ${blenders.map(b => `<td class="p-4 text-center font-bold text-slate-900 dark:text-white">${b.battery}</td>`).join('')}
          </tr>
          <tr>
            <td class="p-4 font-semibold text-slate-700 dark:text-slate-300">Motor Speed (RPM)</td>
            ${blenders.map(b => `<td class="p-4 text-center font-bold text-slate-900 dark:text-white">${b.rpm}</td>`).join('')}
          </tr>
          <tr>
            <td class="p-4 font-semibold text-slate-700 dark:text-slate-300">Stainless Blades</td>
            ${blenders.map(b => `<td class="p-4 text-center font-bold text-slate-900 dark:text-white">${b.blades} Blades</td>`).join('')}
          </tr>
          <tr>
            <td class="p-4 font-semibold text-slate-700 dark:text-slate-300">Jar Capacity</td>
            ${blenders.map(b => `<td class="p-4 text-center font-bold text-slate-900 dark:text-white">${b.jarCapacity}</td>`).join('')}
          </tr>
          <tr>
            <td class="p-4 font-semibold text-slate-700 dark:text-slate-300">Charging Port</td>
            ${blenders.map(b => `<td class="p-4 text-center text-xs text-slate-600 dark:text-slate-400">${b.chargingPort}</td>`).join('')}
          </tr>
          <tr>
            <td class="p-4 font-semibold text-slate-700 dark:text-slate-300">Warranty</td>
            ${blenders.map(b => `<td class="p-4 text-center text-xs font-bold text-emerald-600 dark:text-emerald-400">${b.warranty}</td>`).join('')}
          </tr>
          <tr>
            <td class="p-4 font-semibold text-slate-700 dark:text-slate-300">Unit Profit Margin</td>
            ${blenders.map(b => {
              const profit = b.price - b.mfgCost;
              const margin = ((profit / b.price) * 100).toFixed(1);
              return `<td class="p-4 text-center text-xs font-bold text-blue-600 dark:text-sky-400">₹${profit} (${margin}%)</td>`;
            }).join('')}
          </tr>
          <tr>
            <td class="p-4"></td>
            ${blenders.map(b => `
              <td class="p-4 text-center">
                <button onclick="addToCart('${b.id}')" class="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md transition">
                  Choose ${b.name.split(' ')[1]}
                </button>
              </td>
            `).join('')}
          </tr>
        </tbody>
      </table>
    </div>
  `;
}
