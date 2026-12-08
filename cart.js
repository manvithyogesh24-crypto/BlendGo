/* BlendGo AI™ - LocalStorage Cart & Transparent Pricing System Engine */

let cartItems = JSON.parse(localStorage.getItem("blendgo_cart")) || [
  { id: "blendgo-pro", qty: 1, color: "Royal Blue" }
];

let wishlistItems = JSON.parse(localStorage.getItem("blendgo_wishlist")) || [];
let activeCoupon = JSON.parse(localStorage.getItem("blendgo_active_coupon")) || null;
let blendCoinsRedeemed = 0;

function saveCart() {
  localStorage.setItem("blendgo_cart", JSON.stringify(cartItems));
  updateCartBadge();
  renderCartDrawer();
}

function saveWishlist() {
  localStorage.setItem("blendgo_wishlist", JSON.stringify(wishlistItems));
  updateWishlistBadge();
}

function updateCartBadge() {
  const badge = document.getElementById("cart-badge-count");
  const totalQty = cartItems.reduce((acc, item) => acc + item.qty, 0);
  if (badge) {
    badge.innerText = totalQty;
    badge.style.display = totalQty > 0 ? "flex" : "none";
  }
}

function updateWishlistBadge() {
  const badge = document.getElementById("wishlist-badge-count");
  if (badge) {
    badge.innerText = wishlistItems.length;
    badge.style.display = wishlistItems.length > 0 ? "flex" : "none";
  }
}

function addToCart(productId, selectedColor = null) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  const color = selectedColor || product.colors[0].name;
  const existing = cartItems.find(item => item.id === productId && item.color === color);

  if (existing) {
    existing.qty += 1;
  } else {
    cartItems.push({ id: productId, qty: 1, color: color });
  }

  saveCart();
  showToast(`Added <strong>${product.name}</strong> to your cart!`, "success");
}

function buyNow(productId) {
  addToCart(productId);
  openCartDrawer();
}

function removeFromCart(index) {
  const removed = cartItems[index];
  cartItems.splice(index, 1);
  saveCart();
  if (removed) {
    const product = PRODUCTS_DATA.find(p => p.id === removed.id);
    showToast(`Removed <strong>${product ? product.name : 'item'}</strong>`, "info");
  }
}

function updateCartQty(index, delta) {
  cartItems[index].qty += delta;
  if (cartItems[index].qty <= 0) {
    cartItems.splice(index, 1);
  }
  saveCart();
}

function toggleWishlist(productId) {
  const idx = wishlistItems.indexOf(productId);
  const icon = document.getElementById(`wish-icon-${productId}`);

  if (idx > -1) {
    wishlistItems.splice(idx, 1);
    if (icon) {
      icon.classList.remove("fa-solid", "text-rose-500");
      icon.classList.add("fa-regular");
    }
    showToast("Removed from Wishlist", "info");
  } else {
    wishlistItems.push(productId);
    if (icon) {
      icon.classList.remove("fa-regular");
      icon.classList.add("fa-solid", "text-rose-500");
    }
    showToast("Saved to Wishlist ❤️", "success");
  }
  saveWishlist();
}

// Calculate Transparent Pricing Breakdown
function calculateCartTotals() {
  let originalTotal = 0;
  let festivalDiscountTotal = 0;
  let sellingSubtotal = 0;

  cartItems.forEach(item => {
    const p = PRODUCTS_DATA.find(prod => prod.id === item.id);
    if (p) {
      originalTotal += p.originalPrice * item.qty;
      sellingSubtotal += p.price * item.qty;
      festivalDiscountTotal += (p.originalPrice - p.price) * item.qty;
    }
  });

  let couponDiscount = 0;
  if (activeCoupon) {
    if (activeCoupon.type === "fixed") {
      couponDiscount = activeCoupon.value;
    } else if (activeCoupon.type === "percent") {
      couponDiscount = Math.round((sellingSubtotal * activeCoupon.value) / 100);
    }
  }

  // Cap coupon discount so price isn't negative
  if (couponDiscount > sellingSubtotal) couponDiscount = sellingSubtotal;

  let coinDiscount = blendCoinsRedeemed * 1; // 1 Coin = ₹1
  if (coinDiscount > (sellingSubtotal - couponDiscount)) {
    coinDiscount = sellingSubtotal - couponDiscount;
  }

  const finalPrice = Math.max(0, sellingSubtotal - couponDiscount - coinDiscount);

  return {
    originalTotal,
    festivalDiscountTotal,
    sellingSubtotal,
    couponDiscount,
    coinDiscount,
    finalPrice
  };
}

// Render Cart Drawer HTML
function renderCartDrawer() {
  const container = document.getElementById("cart-drawer-items");
  const summaryContainer = document.getElementById("cart-transparent-summary");
  if (!container) return;

  if (cartItems.length === 0) {
    container.innerHTML = `
      <div class="text-center py-16">
        <i class="fa-solid fa-basket-shopping text-5xl text-slate-300 dark:text-slate-600 mb-3"></i>
        <h4 class="text-lg font-bold text-slate-700 dark:text-slate-200">Your cart is empty</h4>
        <p class="text-xs text-slate-400 mt-1 mb-6">Discover our high-torque portable blenders.</p>
        <button onclick="closeCartDrawer(); showView('store');" class="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-full text-xs shadow-md">
          Explore Catalog
        </button>
      </div>
    `;
    if (summaryContainer) summaryContainer.innerHTML = "";
    return;
  }

  container.innerHTML = cartItems.map((item, index) => {
    const product = PRODUCTS_DATA.find(p => p.id === item.id);
    if (!product) return "";

    return `
      <div class="flex items-center gap-4 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
        <img src="${product.image}" alt="${product.name}" class="w-16 h-16 object-contain bg-white dark:bg-slate-900 rounded-xl p-1">
        <div class="flex-1 min-w-0">
          <h5 class="text-sm font-bold text-slate-900 dark:text-white truncate">${product.name}</h5>
          <span class="text-xs text-slate-400 block">${item.color}</span>
          <div class="flex items-center gap-2 mt-1">
            <span class="text-sm font-extrabold text-blue-600 dark:text-sky-400">₹${product.price}</span>
            <span class="text-xs line-through text-slate-400">₹${product.originalPrice}</span>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <div class="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg">
            <button onclick="updateCartQty(${index}, -1)" class="px-2 py-0.5 text-xs text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-l-lg">-</button>
            <span class="px-2 text-xs font-bold text-slate-900 dark:text-white">${item.qty}</span>
            <button onclick="updateCartQty(${index}, 1)" class="px-2 py-0.5 text-xs text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-r-lg">+</button>
          </div>
          <button onclick="removeFromCart(${index})" class="text-slate-400 hover:text-rose-500 p-1 text-xs">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');

  // Transparent Pricing Summary
  const totals = calculateCartTotals();
  if (summaryContainer) {
    summaryContainer.innerHTML = `
      <div class="p-4 bg-slate-100 dark:bg-slate-800/80 rounded-2xl space-y-2 text-xs">
        <h5 class="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] mb-3">
          <i class="fa-solid fa-receipt text-blue-500 mr-1"></i> Transparent Pricing System
        </h5>
        
        <div class="flex justify-between text-slate-600 dark:text-slate-300">
          <span>Original Total Price:</span>
          <span class="font-bold line-through text-slate-400">₹${totals.originalTotal.toLocaleString()}</span>
        </div>
        
        <div class="flex justify-between text-emerald-600 dark:text-emerald-400">
          <span>Festival Offer Discount:</span>
          <span class="font-bold">-₹${totals.festivalDiscountTotal.toLocaleString()}</span>
        </div>

        ${totals.couponDiscount > 0 ? `
          <div class="flex justify-between text-sky-600 dark:text-sky-400">
            <span>Coupon Discount (${activeCoupon.code}):</span>
            <span class="font-bold">-₹${totals.couponDiscount.toLocaleString()}</span>
          </div>
        ` : ''}

        ${totals.coinDiscount > 0 ? `
          <div class="flex justify-between text-amber-600 dark:text-amber-400">
            <span>BlendCoins Redeemed:</span>
            <span class="font-bold">-₹${totals.coinDiscount.toLocaleString()}</span>
          </div>
        ` : ''}

        <div class="flex justify-between text-slate-600 dark:text-slate-300">
          <span>Express Shipping:</span>
          <span class="font-bold text-emerald-500">FREE</span>
        </div>

        <div class="pt-3 border-t border-slate-200 dark:border-slate-700 flex justify-between items-baseline">
          <span class="text-sm font-extrabold text-slate-900 dark:text-white">Final Net Price:</span>
          <span class="text-2xl font-black text-blue-600 dark:text-sky-400">₹${totals.finalPrice.toLocaleString()}</span>
        </div>
      </div>

      <!-- Coupon Apply Input -->
      <div class="mt-4 flex gap-2">
        <input type="text" id="cart-coupon-input" placeholder="Enter Promo Code (e.g. BLENDGO100)" class="flex-1 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs uppercase font-bold focus:outline-none focus:border-blue-500">
        <button onclick="applyCouponCode()" class="px-4 py-2 bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 text-white text-xs font-bold rounded-xl transition">
          Apply
        </button>
      </div>

      <!-- Action Button -->
      <button onclick="openCheckoutModal()" class="w-full mt-4 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl shadow-xl shadow-blue-500/30 transition text-sm flex items-center justify-center gap-2">
        Proceed To Checkout <i class="fa-solid fa-arrow-right"></i>
      </button>
    `;
  }
}

function applyCouponCode() {
  const input = document.getElementById("cart-coupon-input");
  if (!input) return;
  const code = input.value.trim().toUpperCase();

  const VALID_COUPONS = {
    "BLENDGO100": { code: "BLENDGO100", type: "fixed", value: 100 },
    "FESTIVE25": { code: "FESTIVE25", type: "percent", value: 25 },
    "WELCOME200": { code: "WELCOME200", type: "fixed", value: 200 },
    "SPINWIN15": { code: "SPINWIN15", type: "percent", value: 15 }
  };

  if (VALID_COUPONS[code]) {
    activeCoupon = VALID_COUPONS[code];
    localStorage.setItem("blendgo_active_coupon", JSON.stringify(activeCoupon));
    showToast(`Coupon <strong>${code}</strong> applied successfully!`, "success");
    renderCartDrawer();
  } else {
    showToast("Invalid coupon code. Try <strong>BLENDGO100</strong>", "warning");
  }
}

function openCartDrawer() {
  renderCartDrawer();
  const drawer = document.getElementById("cart-drawer");
  if (drawer) drawer.classList.remove("translate-x-full");
}

function closeCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  if (drawer) drawer.classList.add("translate-x-full");
}

// Checkout Modal & Confetti Celebration
function openCheckoutModal() {
  closeCartDrawer();
  const modal = document.getElementById("checkout-modal");
  const summaryBox = document.getElementById("checkout-order-summary");
  if (!modal || !summaryBox) return;

  const totals = calculateCartTotals();
  summaryBox.innerHTML = `
    <div class="space-y-2 text-xs">
      <div class="flex justify-between text-slate-500">
        <span>Items Total:</span>
        <span class="font-bold text-slate-800 dark:text-slate-200">₹${totals.sellingSubtotal.toLocaleString()}</span>
      </div>
      ${totals.couponDiscount > 0 ? `
        <div class="flex justify-between text-sky-600">
          <span>Coupon (${activeCoupon.code}):</span>
          <span>-₹${totals.couponDiscount}</span>
        </div>
      ` : ''}
      <div class="flex justify-between text-slate-500">
        <span>Express Delivery:</span>
        <span class="text-emerald-500 font-bold">FREE</span>
      </div>
      <div class="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between font-black text-sm text-slate-900 dark:text-white">
        <span>Total Payable:</span>
        <span class="text-blue-600 dark:text-sky-400">₹${totals.finalPrice.toLocaleString()}</span>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function processOrder(e) {
  e.preventDefault();
  const totals = calculateCartTotals();

  // Award BlendCoins (1 ₹ spent = 1 Coin)
  const earnedCoins = totals.finalPrice;
  addBlendCoins(earnedCoins, `Purchased BlendGo Order`);

  // Clear Cart
  cartItems = [];
  saveCart();
  closeModal('checkout-modal');

  // Launch Confetti
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
  }

  // Show Success Receipt Modal
  const successModal = document.getElementById("order-success-modal");
  const coinNotice = document.getElementById("earned-coins-notice");
  if (coinNotice) coinNotice.innerText = `+${earnedCoins} BlendCoins™ added to your wallet!`;

  if (successModal) {
    successModal.classList.remove("hidden");
    successModal.classList.add("flex");
  }
}
