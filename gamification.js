/* BlendGo AI™ - Gamification, Spin & Win, BlendCoins™ & Referral Engine */

let blendCoins = parseInt(localStorage.getItem("blendgo_coins")) || 500; // 500 Welcome coins
let referralCode = localStorage.getItem("blendgo_ref_code") || "BLENDGO100";
let referralEarnings = parseInt(localStorage.getItem("blendgo_ref_earnings")) || 300; // Mock 3 successful invites
let spinWonReward = localStorage.getItem("blendgo_spin_reward") || null;

// Initialize Gamification Data
function initGamification() {
  updateBlendCoinsUI();
  updateReferralUI();
  drawSpinWheel();
}

function updateBlendCoinsUI() {
  const coinElements = document.querySelectorAll(".blendcoins-balance");
  coinElements.forEach(el => el.innerText = blendCoins.toLocaleString());

  const historyTable = document.getElementById("coins-history-table");
  if (historyTable) {
    historyTable.innerHTML = `
      <tr class="border-b border-slate-200 dark:border-slate-800">
        <td class="py-2.5 text-slate-700 dark:text-slate-300">Welcome Bonus</td>
        <td class="py-2.5 text-right font-bold text-emerald-500">+500 Coins</td>
      </tr>
      <tr class="border-b border-slate-200 dark:border-slate-800">
        <td class="py-2.5 text-slate-700 dark:text-slate-300">Friend Referral (Ankit M.)</td>
        <td class="py-2.5 text-right font-bold text-emerald-500">+100 Coins</td>
      </tr>
    `;
  }
}

function addBlendCoins(amount, reason) {
  blendCoins += amount;
  localStorage.setItem("blendgo_coins", blendCoins);
  updateBlendCoinsUI();
  showToast(`Earned <strong>+${amount} BlendCoins™</strong>!`, "success");
}

function redeemCoins(coinsCost, couponCode, discountValue) {
  if (blendCoins < coinsCost) {
    showToast(`Insufficient BlendCoins. You need ${coinsCost} coins.`, "warning");
    return;
  }

  blendCoins -= coinsCost;
  localStorage.setItem("blendgo_coins", blendCoins);
  updateBlendCoinsUI();

  activeCoupon = { code: couponCode, type: "fixed", value: discountValue };
  localStorage.setItem("blendgo_active_coupon", JSON.stringify(activeCoupon));

  showToast(`Redeemed ${coinsCost} Coins for <strong>${couponCode}</strong>! Applied to cart.`, "success");
  openCartDrawer();
}

function updateReferralUI() {
  const codeEl = document.getElementById("ref-code-display");
  if (codeEl) codeEl.innerText = referralCode;

  const earningsEl = document.getElementById("ref-earnings-display");
  if (earningsEl) earningsEl.innerText = `₹${referralEarnings}`;
}

function copyReferralLink() {
  const link = `https://blendgo.ai/?ref=${referralCode}`;
  navigator.clipboard.writeText(link);
  showToast("Referral link copied to clipboard! 🚀", "success");
}

// Spin & Win Wheel Implementation
const wheelSlices = [
  { label: "5% OFF", color: "#1d4ed8", code: "SPIN5", type: "percent", val: 5 },
  { label: "Free Shipping", color: "#38bdf8", code: "FREESHIP", type: "fixed", val: 0 },
  { label: "15% OFF", color: "#06b6d4", code: "SPINWIN15", type: "percent", val: 15 },
  { label: "₹200 Coupon", color: "#3b82f6", code: "WELCOME200", type: "fixed", val: 200 },
  { label: "10% OFF", color: "#0284c7", code: "SPIN10", type: "percent", val: 10 },
  { label: "Free Bottle", color: "#2563eb", code: "FREEBOTTLE", type: "fixed", val: 0 }
];

let wheelAngle = 0;
let isSpinning = false;

function drawSpinWheel() {
  const canvas = document.getElementById("wheelCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const numSlices = wheelSlices.length;
  const sliceAngle = (2 * Math.PI) / numSlices;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < numSlices; i++) {
    const angle = i * sliceAngle;
    ctx.beginPath();
    ctx.fillStyle = wheelSlices[i].color;
    ctx.moveTo(150, 150);
    ctx.arc(150, 150, 140, angle, angle + sliceAngle);
    ctx.lineTo(150, 150);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    // Text label
    ctx.save();
    ctx.translate(150, 150);
    ctx.rotate(angle + sliceAngle / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px Plus Jakarta Sans, sans-serif";
    ctx.fillText(wheelSlices[i].label, 125, 5);
    ctx.restore();
  }
}

function spinFortuneWheel() {
  if (isSpinning) return;
  if (spinWonReward) {
    showToast(`You already spun! Active Reward: <strong>${spinWonReward}</strong>`, "info");
    return;
  }

  isSpinning = true;
  const spinBtn = document.getElementById("spin-wheel-btn");
  if (spinBtn) spinBtn.disabled = true;

  const randomSliceIndex = Math.floor(Math.random() * wheelSlices.length);
  const sliceAngle = 360 / wheelSlices.length;
  // Calculate total rotation: 5 full turns + slice offset
  const stopAngle = 360 * 5 + (360 - (randomSliceIndex * sliceAngle + sliceAngle / 2));

  const canvas = document.getElementById("wheelCanvas");
  if (canvas) {
    canvas.style.transform = `rotate(${stopAngle}deg)`;
  }

  setTimeout(() => {
    isSpinning = false;
    const won = wheelSlices[randomSliceIndex];
    spinWonReward = won.label;
    localStorage.setItem("blendgo_spin_reward", spinWonReward);

    // Apply won coupon
    activeCoupon = { code: won.code, type: won.type, value: won.val };
    localStorage.setItem("blendgo_active_coupon", JSON.stringify(activeCoupon));

    if (typeof confetti === 'function') {
      confetti({ particleCount: 80, spread: 60 });
    }

    showToast(`🎉 Congratulations! You won <strong>${won.label}</strong>! Coupon ${won.code} applied.`, "success");
    openCartDrawer();
  }, 4000);
}
