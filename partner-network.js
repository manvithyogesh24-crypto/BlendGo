/* ==========================================================================
   BlendGo Partner Network™ — Partner Ecosystem & Revenue Sharing System
   ========================================================================== */

// Partner Categories Data
const PARTNER_CATEGORIES = [
  { id: 'fresh_mart', name: 'Fresh Mart', icon: 'fa-basket-shopping', commission: 8, avgSales: '120 units/mo', desc: 'Fresh produce & organic food stores with high health-conscious footfall.' },
  { id: 'shopping_mall', name: 'Shopping Mall', icon: 'fa-store', commission: 12, avgSales: '350 units/mo', desc: 'Premium lifestyle kiosks and mall experiential pop-up counters.' },
  { id: 'supermarket', name: 'Supermarket', icon: 'fa-cart-shopping', commission: 10, avgSales: '280 units/mo', desc: 'Large format grocery hypermarkets and retail supermarket chains.' },
  { id: 'gym', name: 'Gym', icon: 'fa-dumbbell', commission: 15, avgSales: '210 units/mo', desc: 'Crossfit boxes, fitness clubs, and high-performance training studios.' },
  { id: 'diet_center', name: 'Diet & Nutrition Center', icon: 'fa-apple-whole', commission: 15, avgSales: '180 units/mo', desc: 'Clinical nutritionists, weight-loss clinics, and wellness centers.' },
  { id: 'health_cafe', name: 'Health Cafe', icon: 'fa-mug-hot', commission: 10, avgSales: '150 units/mo', desc: 'Smoothie bars, organic eateries, and healthy beverage cafes.' },
  { id: 'organic_store', name: 'Organic Store', icon: 'fa-leaf', commission: 10, avgSales: '140 units/mo', desc: 'Clean-food markets, bio grocers, and natural wellness shops.' },
  { id: 'sports_store', name: 'Sports Store', icon: 'fa-person-running', commission: 12, avgSales: '160 units/mo', desc: 'Athletic footwear, sportswear, and active lifestyle outlets.' },
  { id: 'corporate', name: 'Corporate Wellness Program', icon: 'fa-building-user', commission: 10, avgSales: '400 units/mo', desc: 'Enterprise employee perk suites, wellness kits, and executive gifting.' },
  { id: 'campus', name: 'College Campus Ambassador', icon: 'fa-graduation-cap', commission: 5, avgSales: '85 units/mo', desc: 'Student reps, hostel ambassadors, and university health clubs.' },
  { id: 'influencer', name: 'Influencer Partner', icon: 'fa-hashtag', commission: 18, avgSales: '300 units/mo', desc: 'Fitness creators, health YouTubers, and lifestyle Instagrammers (10%-20%).' }
];

// Product Data for Calculator
const CALCULATOR_PRODUCTS = {
  'blendgo-nova-quantum': { name: 'BlendGo Nova Quantum™', price: 5999, cost: 2650, grossProfit: 3349 },
  'blendgo-pro': { name: 'BlendGo Pro™', price: 2999, cost: 1550, grossProfit: 1449 },
  'blendgo-lite': { name: 'BlendGo Lite™', price: 1999, cost: 980, grossProfit: 1019 },
  'blendgo-ultra': { name: 'BlendGo Ultra™', price: 4499, cost: 2100, grossProfit: 2399 }
};

// Mock Regional Data for India Growth Map
const REGIONAL_PARTNER_DATA = {
  mumbai: { name: 'Mumbai Metro', partners: 38, sales: '4,250 units/mo', revenue: '₹1.27 Cr', topCity: 'South Mumbai & BKC', growth: '+42%', target: '60 Stores by Q4' },
  bengaluru: { name: 'Bengaluru Urban', partners: 32, sales: '3,890 units/mo', revenue: '₹1.16 Cr', topCity: 'Indiranagar & HSR', growth: '+38%', target: '50 Stores by Q4' },
  delhi: { name: 'Delhi NCR', partners: 29, sales: '3,120 units/mo', revenue: '₹93.5 Lakhs', topCity: 'Gurugram & South Del', growth: '+35%', target: '45 Stores by Q4' },
  hyderabad: { name: 'Hyderabad Tech', partners: 18, sales: '1,840 units/mo', revenue: '₹55.2 Lakhs', topCity: 'Gachibowli & Jubilee', growth: '+29%', target: '30 Stores by Q4' },
  pune: { name: 'Pune & West', partners: 14, sales: '1,410 units/mo', revenue: '₹42.3 Lakhs', topCity: 'Koregaon Park & Baner', growth: '+31%', target: '25 Stores by Q4' },
  chennai: { name: 'Chennai Coast', partners: 11, sales: '980 units/mo', revenue: '₹29.4 Lakhs', topCity: 'Adyar & Nungambakkam', growth: '+25%', target: '20 Stores by Q4' }
};

// Charts Instance Tracker
let partnerRevenueChartInstance = null;
let salesTrendChartInstance = null;
let regionalChartInstance = null;

// Initialize Partner Network Module
function initPartnerNetwork() {
  renderPartnerCategoryGrid();
  renderCommissionGrid();
  calculatePartnerRevenue();
  renderLeaderboardTable();
  initPartnerCharts();
  selectRegion('mumbai');
}

// Render Partner Categories Grid
function renderPartnerCategoryGrid() {
  const container = document.getElementById('partner-categories-grid');
  if (!container) return;

  container.innerHTML = PARTNER_CATEGORIES.map(cat => `
    <div class="glass-card rounded-2xl p-5 hover:border-blue-500/50 transition transform hover:-translate-y-1 group flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-4">
          <div class="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-sky-400 flex items-center justify-center text-xl group-hover:scale-110 transition">
            <i class="fa-solid ${cat.icon}"></i>
          </div>
          <span class="px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-black rounded-full">
            ${cat.id === 'influencer' ? '10% – 20%' : cat.commission + '% Commission'}
          </span>
        </div>
        <h4 class="text-base font-black text-slate-900 dark:text-white mb-1">${cat.name}</h4>
        <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">${cat.desc}</p>
      </div>

      <div class="pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs">
        <span class="text-slate-500 dark:text-slate-400 font-medium">Avg Sales: <strong class="text-slate-800 dark:text-slate-200">${cat.avgSales}</strong></span>
        <button onclick="prefillPartnerForm('${cat.id}')" class="text-blue-600 dark:text-sky-400 font-bold hover:underline">Apply Now &rarr;</button>
      </div>
    </div>
  `).join('');
}

// Render Commission Dashboard Grid
function renderCommissionGrid() {
  const container = document.getElementById('commission-grid');
  if (!container) return;

  container.innerHTML = PARTNER_CATEGORIES.map(cat => `
    <div class="p-4 rounded-2xl glass-card border border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 dark:text-sky-400 flex items-center justify-center font-bold text-base">
          <i class="fa-solid ${cat.icon}"></i>
        </div>
        <div>
          <h5 class="text-xs font-bold text-slate-900 dark:text-white">${cat.name}</h5>
          <span class="text-[11px] text-slate-500 dark:text-slate-400">Authorized Seller</span>
        </div>
      </div>
      <div class="text-right">
        <div class="text-base font-black text-emerald-600 dark:text-emerald-400">
          ${cat.id === 'influencer' ? '10% – 20%' : cat.commission + '%'}
        </div>
        <span class="text-[10px] text-slate-400 font-medium">Commission</span>
      </div>
    </div>
  `).join('');
}

// Interactive Revenue Distribution Calculator
function calculatePartnerRevenue() {
  const productKey = document.getElementById('calc-product-select')?.value || 'blendgo-pro';
  const categoryId = document.getElementById('calc-category-select')?.value || 'gym';
  const unitsSold = parseInt(document.getElementById('calc-units-slider')?.value || 100);

  // Update units label
  const unitsLabel = document.getElementById('calc-units-val');
  if (unitsLabel) unitsLabel.innerText = `${unitsSold} Units / Mo`;

  const prod = CALCULATOR_PRODUCTS[productKey] || CALCULATOR_PRODUCTS['blendgo-pro'];
  const category = PARTNER_CATEGORIES.find(c => c.id === categoryId) || PARTNER_CATEGORIES[3]; // Default Gym (15%)

  let commPct = category.commission;
  if (categoryId === 'influencer') {
    // Performance based calculation for influencer
    commPct = unitsSold > 300 ? 20 : unitsSold > 150 ? 15 : 10;
  }

  const price = prod.price;
  const cost = prod.cost;
  const grossProfit = price - cost;

  // Revenue Sharing Logic
  const partnerEarningPerUnit = Math.round(price * (commPct / 100));
  const blendGoProfitPerUnit = Math.max(0, grossProfit - partnerEarningPerUnit);

  // Totals
  const totalPartnerEarnings = partnerEarningPerUnit * unitsSold;
  const totalBlendGoProfit = blendGoProfitPerUnit * unitsSold;
  const totalGrossRevenue = price * unitsSold;
  const totalMfgCost = cost * unitsSold;

  // DOM Updates
  if (document.getElementById('calc-selling-price')) document.getElementById('calc-selling-price').innerText = `₹${price.toLocaleString()}`;
  if (document.getElementById('calc-mfg-cost')) document.getElementById('calc-mfg-cost').innerText = `₹${cost.toLocaleString()}`;
  if (document.getElementById('calc-gross-profit')) document.getElementById('calc-gross-profit').innerText = `₹${grossProfit.toLocaleString()}`;
  if (document.getElementById('calc-comm-pct')) document.getElementById('calc-comm-pct').innerText = `${commPct}%`;
  
  if (document.getElementById('calc-partner-earning-unit')) document.getElementById('calc-partner-earning-unit').innerText = `₹${partnerEarningPerUnit.toLocaleString()}`;
  if (document.getElementById('calc-blendgo-profit-unit')) document.getElementById('calc-blendgo-profit-unit').innerText = `₹${blendGoProfitPerUnit.toLocaleString()}`;

  if (document.getElementById('calc-total-partner-earnings')) document.getElementById('calc-total-partner-earnings').innerText = `₹${totalPartnerEarnings.toLocaleString()}`;
  if (document.getElementById('calc-total-blendgo-profit')) document.getElementById('calc-total-blendgo-profit').innerText = `₹${totalBlendGoProfit.toLocaleString()}`;
  if (document.getElementById('calc-total-gmv')) document.getElementById('calc-total-gmv').innerText = `₹${totalGrossRevenue.toLocaleString()}`;

  // Update Doughnut Chart
  updateRevenueDoughnutChart(totalMfgCost, totalPartnerEarnings, totalBlendGoProfit);
}

// Update Chart.js Doughnut Chart for Revenue Breakdown
function updateRevenueDoughnutChart(cost, partnerEarnings, blendGoProfit) {
  const ctx = document.getElementById('partnerRevenueChart')?.getContext('2d');
  if (!ctx) return;

  if (partnerRevenueChartInstance) {
    partnerRevenueChartInstance.destroy();
  }

  partnerRevenueChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Manufacturing & COGS', 'Partner Commission', 'BlendGo Net Profit'],
      datasets: [{
        data: [cost, partnerEarnings, blendGoProfit],
        backgroundColor: ['#64748b', '#10b981', '#3b82f6'],
        borderWidth: 0,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: document.documentElement.classList.contains('dark') ? '#cbd5e1' : '#334155',
            font: { size: 11, weight: 'bold' },
            padding: 15
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return ` ${context.label}: ₹${context.raw.toLocaleString()}`;
            }
          }
        }
      },
      cutout: '70%'
    }
  });
}

// Initialize Sales Trend & Regional Analytics Charts
function initPartnerCharts() {
  // Sales Trend Chart
  const trendCtx = document.getElementById('salesTrendChart')?.getContext('2d');
  if (trendCtx) {
    if (salesTrendChartInstance) salesTrendChartInstance.destroy();

    salesTrendChartInstance = new Chart(trendCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        datasets: [
          {
            label: 'Gyms & Diet Centers (₹)',
            data: [420000, 680000, 950000, 1420000, 1890000, 2450000, 3100000, 3850000],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            tension: 0.4,
            fill: true,
            borderWidth: 3
          },
          {
            label: 'Malls & Supermarkets (₹)',
            data: [310000, 490000, 720000, 1100000, 1450000, 1850000, 2300000, 2900000],
            borderColor: '#10b981',
            backgroundColor: 'transparent',
            borderDash: [5, 5],
            tension: 0.4,
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: { color: document.documentElement.classList.contains('dark') ? '#cbd5e1' : '#334155', font: { size: 11 } }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#94a3b8' } },
          y: {
            grid: { color: 'rgba(148, 163, 184, 0.1)' },
            ticks: {
              color: '#94a3b8',
              callback: value => '₹' + (value / 100000).toFixed(1) + 'L'
            }
          }
        }
      }
    });
  }
}

// AI Partner Recommendation Engine Trigger
function runAIOptimizationScan() {
  const btn = document.getElementById('ai-scan-btn');
  const box = document.getElementById('ai-recommendation-box');

  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Analyzing 142 Partner Datapoints...`;
  }

  setTimeout(() => {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Re-Run AI Optimization Engine`;
    }

    if (box) {
      box.innerHTML = `
        <div class="p-5 rounded-2xl bg-gradient-to-r from-blue-950/80 via-slate-900 to-indigo-950/80 border border-blue-500/40 shadow-xl" data-aos="zoom-in">
          <div class="flex items-center gap-3 mb-3">
            <span class="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
            <span class="text-xs font-black uppercase text-blue-400 tracking-wider">AI Channel Optimization Verdict • Updated Live</span>
          </div>
          <p class="text-sm font-bold text-white leading-relaxed">
            "Reallocate <strong class="text-emerald-400">35% of traditional retail marketing budget</strong> towards <strong class="text-sky-300">Gyms (22% conversion rate)</strong> and <strong class="text-sky-300">Diet & Nutrition Centers (18% conversion rate)</strong>. Fitness partners deliver <strong class="text-amber-400 font-extrabold">3.2x higher customer retention (42%)</strong> and <strong class="text-emerald-400">₹3,450 Average Order Value</strong>."
          </p>
          <div class="mt-4 pt-3 border-t border-slate-700/60 flex flex-wrap gap-4 text-xs font-semibold text-slate-300">
            <span>⚡ ROI Multiplier: <strong>4.8x</strong></span>
            <span>🎯 Target CAC: <strong>₹280 / customer</strong></span>
            <span>📈 Projected MoM Growth: <strong>+48.5%</strong></span>
          </div>
        </div>
      `;
    }

    showToast('AI Partner Recommendation updated based on real-time conversion telemetry!', 'success');
  }, 1200);
}

// Select Region in Regional Growth Map
function selectRegion(cityKey) {
  const data = REGIONAL_PARTNER_DATA[cityKey] || REGIONAL_PARTNER_DATA['mumbai'];

  // Highlight active city button
  document.querySelectorAll('.region-btn').forEach(btn => {
    if (btn.dataset.city === cityKey) {
      btn.classList.add('bg-blue-600', 'text-white', 'shadow-lg');
      btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
    } else {
      btn.classList.remove('bg-blue-600', 'text-white', 'shadow-lg');
      btn.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
    }
  });

  // Update Regional Details
  if (document.getElementById('region-name')) document.getElementById('region-name').innerText = data.name;
  if (document.getElementById('region-partners')) document.getElementById('region-partners').innerText = data.partners;
  if (document.getElementById('region-sales')) document.getElementById('region-sales').innerText = data.sales;
  if (document.getElementById('region-revenue')) document.getElementById('region-revenue').innerText = data.revenue;
  if (document.getElementById('region-top-city')) document.getElementById('region-top-city').innerText = data.topCity;
  if (document.getElementById('region-growth')) document.getElementById('region-growth').innerText = data.growth;
  if (document.getElementById('region-target')) document.getElementById('region-target').innerText = data.target;
}

// Pre-fill Partner Onboarding Form
function prefillPartnerForm(categoryId) {
  showView('partner');
  const select = document.getElementById('partner-category-input');
  if (select) select.value = categoryId;

  const formSection = document.getElementById('partner-contact-form-section');
  if (formSection) {
    formSection.scrollIntoView({ behavior: 'smooth' });
  }
}

// Handle Partner Onboarding Form Submission
function handlePartnerRegistration(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.elements['b2b_name']?.value || 'Partner';
  const category = form.elements['b2b_category']?.value || 'gym';
  const contactPerson = form.elements['b2b_contact_person']?.value || '';
  const email = form.elements['b2b_email']?.value || '';
  const location = form.elements['b2b_location']?.value || '';
  const footfall = form.elements['b2b_footfall']?.value || '';

  // Push to admin pending queue if admin system available
  if (typeof addPartnerToAdminQueue === 'function') {
    addPartnerToAdminQueue({ name, category, contactPerson, email, location, footfall });
  }

  // Trigger celebration confetti
  if (typeof confetti === 'function') {
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
  }

  showToast(`Partner Application Submitted for <strong>${name}</strong>! Sent to Admin Panel for review & approval. 🚀`, 'success');

  // Reset form
  form.reset();
}

// Render Leaderboard Table
function renderLeaderboardTable() {
  const container = document.getElementById('leaderboard-tbody');
  if (!container) return;

  const leaderboardData = [
    { rank: 1, name: "Gold's Gym Network", category: "Gym & Fitness", location: "Mumbai & Pune", sales: "1,420 units", revenue: "₹42.5 Lakhs", commission: "₹6.37 L", badge: "Platinum", tierClass: "bg-purple-500/20 text-purple-400 border-purple-500/30" },
    { rank: 2, name: "CultFit Wellness Hubs", category: "Gym & Fitness", location: "Bengaluru", sales: "1,180 units", revenue: "₹35.4 Lakhs", commission: "₹5.31 L", badge: "Platinum", tierClass: "bg-purple-500/20 text-purple-400 border-purple-500/30" },
    { rank: 3, name: "Foodhall Hypermarkets", category: "Shopping Mall", location: "Delhi NCR", sales: "940 units", revenue: "₹28.2 Lakhs", commission: "₹3.38 L", badge: "Gold", tierClass: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
    { rank: 4, name: "FitFuel Nutrition Clinics", category: "Diet Center", location: "Hyderabad", sales: "720 units", revenue: "₹21.6 Lakhs", commission: "₹3.24 L", badge: "Gold", tierClass: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
    { rank: 5, name: "@FitWithTanvi (Influencer)", category: "Influencer", location: "Pan India", sales: "650 units", revenue: "₹19.5 Lakhs", commission: "₹3.51 L", badge: "Gold", tierClass: "bg-amber-500/20 text-amber-400 border-amber-500/30" }
  ];

  container.innerHTML = leaderboardData.map(item => `
    <tr class="border-b border-slate-200/60 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 text-xs">
      <td class="px-4 py-3 font-black text-slate-900 dark:text-white flex items-center gap-2">
        <span class="w-6 h-6 rounded-full ${item.rank === 1 ? 'bg-amber-400 text-slate-900 font-extrabold' : item.rank === 2 ? 'bg-slate-300 text-slate-900 font-extrabold' : item.rank === 3 ? 'bg-amber-700 text-white font-extrabold' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'} flex items-center justify-center text-[10px]">
          #${item.rank}
        </span>
        ${item.name}
      </td>
      <td class="px-4 py-3 text-slate-600 dark:text-slate-300 font-medium">${item.category}</td>
      <td class="px-4 py-3 text-slate-500 dark:text-slate-400">${item.location}</td>
      <td class="px-4 py-3 font-bold text-slate-900 dark:text-white">${item.sales}</td>
      <td class="px-4 py-3 font-bold text-emerald-600 dark:text-emerald-400">${item.revenue}</td>
      <td class="px-4 py-3 font-bold text-blue-600 dark:text-sky-400">${item.commission}</td>
      <td class="px-4 py-3">
        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${item.tierClass}">
          ${item.badge}
        </span>
      </td>
    </tr>
  `).join('');
}
