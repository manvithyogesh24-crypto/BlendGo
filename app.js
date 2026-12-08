/* BlendGo AI™ - Core Application Router, State & UI System */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initRouter();
  renderProductsCatalog();
  renderComparisonTable();
  calculateROISavings();
  initGamification();
  renderManufacturingTimeline();
  renderUnitEconomicsBOM("blendgo-pro");
  initInvestorDashboard();
  if (typeof initPartnerNetwork === 'function') initPartnerNetwork();
  if (typeof initAdminPanel === 'function') initAdminPanel();

  // Initialize AOS animations
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 800, once: true });
  }

  // Setup Flash Sale Notification Interval
  setupFlashSaleToasts();

  // Setup Exit Intent Popup
  setupExitIntent();

  // Setup Filter Listeners
  setupFilterListeners();
});

// View Switcher Router
function showView(viewId) {
  const views = document.querySelectorAll(".view-section");
  views.forEach(v => {
    v.classList.remove("active");
  });

  const target = document.getElementById(`view-${viewId}`);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Refresh charts if switching views
    if (viewId === 'investor') {
      setTimeout(() => initInvestorDashboard(), 100);
    } else if (viewId === 'partner') {
      setTimeout(() => { if (typeof initPartnerNetwork === 'function') initPartnerNetwork(); }, 100);
    } else if (viewId === 'admin') {
      setTimeout(() => { if (typeof initAdminPanel === 'function') initAdminPanel(); }, 100);
    }
  }

  // Update navbar active button tabs
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    if (link.dataset.view === viewId) {
      link.classList.add("bg-blue-600", "text-white", "shadow-lg", "shadow-blue-500/30", "glow-royal", "font-extrabold");
      link.classList.remove("glass-card", "text-slate-700", "dark:text-slate-200", "hover:bg-slate-200/60", "dark:hover:bg-slate-800");
    } else {
      link.classList.remove("bg-blue-600", "text-white", "shadow-lg", "shadow-blue-500/30", "glow-royal", "font-extrabold");
      link.classList.add("glass-card", "text-slate-700", "dark:text-slate-200", "hover:bg-slate-200/60", "dark:hover:bg-slate-800");
    }
  });

  // Close mobile drawer if open
  closeMobileMenu();

  // Re-trigger AOS animations
  if (typeof AOS !== 'undefined') {
    setTimeout(() => AOS.refresh(), 200);
  }
}

// Mobile Navigation Menu Controller
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-nav-drawer');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}

function closeMobileMenu() {
  const menu = document.getElementById('mobile-nav-drawer');
  if (menu) {
    menu.classList.add('hidden');
  }
}

// Dark Mode Controller
function initTheme() {
  const savedTheme = localStorage.getItem("blendgo_theme") || "dark"; // Default dark mode
  if (savedTheme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}

function toggleDarkMode() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("blendgo_theme", isDark ? "dark" : "light");
  showToast(isDark ? "Switched to Dark Mode 🌙" : "Switched to Light Mode ☀️", "info");
}

function initRouter() {
  const navLinks = document.querySelectorAll("[data-view]");
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const view = link.dataset.view;
      showView(view);
    });
  });
}

// Modal Helpers
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
}

// Toast Notifications Manager
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast px-4 py-3 rounded-2xl glass-card border text-xs shadow-xl flex items-center gap-3 min-w-[280px] max-w-sm ${
    type === 'success' ? 'border-emerald-500/40 text-emerald-800 dark:text-emerald-300' :
    type === 'warning' ? 'border-amber-500/40 text-amber-800 dark:text-amber-300' :
    'border-blue-500/40 text-slate-800 dark:text-slate-200'
  }`;

  const icon = type === 'success' ? 'fa-circle-check text-emerald-500' :
               type === 'warning' ? 'fa-triangle-exclamation text-amber-500' : 'fa-circle-info text-blue-500';

  toast.innerHTML = `
    <i class="fa-solid ${icon} text-base"></i>
    <div class="flex-1">${message}</div>
    <button onclick="this.parentElement.remove()" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark"></i></button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Flash Sale Buyer Toast Generator
const MOCK_BUYERS = [
  { name: "Rahul S.", city: "Mumbai", product: "BlendGo Pro™" },
  { name: "Ananya M.", city: "Bengaluru", product: "BlendGo Ultra™" },
  { name: "Karan P.", city: "Delhi", product: "BlendGo Pro™" },
  { name: "Priya V.", city: "Hyderabad", product: "BlendGo Lite™" },
  { name: "Vikram K.", city: "Pune", product: "BlendGo Travel Pod™" }
];

function setupFlashSaleToasts() {
  setInterval(() => {
    const randomBuyer = MOCK_BUYERS[Math.floor(Math.random() * MOCK_BUYERS.length)];
    showToast(`<strong>${randomBuyer.name}</strong> from ${randomBuyer.city} just purchased <strong>${randomBuyer.product}</strong>! 🔥`, "info");
  }, 22000);
}

// Exit Intent Popup Setup
let exitIntentShown = false;
function setupExitIntent() {
  document.addEventListener("mouseleave", (e) => {
    if (e.clientY <= 0 && !exitIntentShown) {
      exitIntentShown = true;
      const modal = document.getElementById("exit-intent-modal");
      if (modal) {
        modal.classList.remove("hidden");
        modal.classList.add("flex");
      }
    }
  });
}

// Demo Video Modal Trigger & Video Control
function showDemoVideoModal() {
  const modal = document.getElementById("demo-video-modal");
  const video = document.getElementById("demo-video-element");
  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    if (video) {
      video.currentTime = 0;
      video.play().catch(e => console.log("Autoplay handled:", e));
    }
  }
}

function closeDemoVideoModal() {
  const modal = document.getElementById("demo-video-modal");
  const video = document.getElementById("demo-video-element");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    if (video) {
      video.pause();
    }
  }
}
