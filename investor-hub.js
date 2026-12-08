/* BlendGo AI™ - Investor & Business Growth Dashboard Engine */

let monthlySalesChartInstance = null;
let funnelChartInstance = null;
let unitCostChartInstance = null;
let sentimentChartInstance = null;

function initInvestorDashboard() {
  renderMonthlySalesChart();
  renderConversionFunnelChart();
  renderUnitCostDoughnut();
  renderReviewSentimentChart();
  renderGrowthEngineCampaigns();
}

function renderMonthlySalesChart() {
  const ctx = document.getElementById("monthlySalesChartCanvas");
  if (!ctx) return;

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug (YTD)"];
  const revenueData = [2.4, 3.8, 4.5, 5.2, 6.8, 8.1, 9.4, 12.6]; // In Lakhs ₹
  const unitsData = [110, 175, 205, 240, 310, 370, 430, 580];

  if (monthlySalesChartInstance) monthlySalesChartInstance.destroy();

  monthlySalesChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [
        {
          label: 'Revenue (Lakhs ₹)',
          data: revenueData,
          borderColor: '#1d4ed8',
          backgroundColor: 'rgba(29, 78, 216, 0.15)',
          fill: true,
          tension: 0.4,
          yAxisID: 'y'
        },
        {
          label: 'Units Sold',
          data: unitsData,
          borderColor: '#38bdf8',
          backgroundColor: 'rgba(56, 189, 248, 0.1)',
          fill: false,
          tension: 0.4,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      scales: {
        x: { grid: { display: false } },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          title: { display: true, text: 'Revenue (₹ Lakhs)' }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          grid: { drawOnChartArea: false },
          title: { display: true, text: 'Units' }
        }
      }
    }
  });
}

function renderConversionFunnelChart() {
  const ctx = document.getElementById("funnelChartCanvas");
  if (!ctx) return;

  if (funnelChartInstance) funnelChartInstance.destroy();

  funnelChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Visitors', 'Product Views', 'Add To Cart', 'Checkout', 'Purchased'],
      datasets: [{
        label: 'Conversion Funnel Count',
        data: [124000, 68000, 18400, 8200, 6100],
        backgroundColor: [
          'rgba(59, 130, 246, 0.9)',
          'rgba(14, 165, 233, 0.85)',
          'rgba(6, 182, 212, 0.8)',
          'rgba(16, 185, 129, 0.85)',
          'rgba(34, 197, 94, 0.95)'
        ],
        borderRadius: 8
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { x: { grid: { display: false } } }
    }
  });
}

function renderUnitCostDoughnut() {
  const ctx = document.getElementById("unitCostChartCanvas");
  if (!ctx) return;

  if (unitCostChartInstance) unitCostChartInstance.destroy();

  unitCostChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Motor (₹350)', 'Battery (₹450)', 'Tritan Jar (₹150)', 'Blades (₹120)', 'Packaging (₹80)', 'Shipping (₹150)', 'CAC (₹250)', 'Net Profit (₹1,449)'],
      datasets: [{
        data: [350, 450, 150, 120, 80, 150, 250, 1449],
        backgroundColor: [
          '#1e40af', '#3b82f6', '#0284c7', '#06b6d4', '#64748b', '#94a3b8', '#f59e0b', '#10b981'
        ]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 10 } } } }
    }
  });
}

function renderReviewSentimentChart() {
  const ctx = document.getElementById("sentimentChartCanvas");
  if (!ctx) return;

  if (sentimentChartInstance) sentimentChartInstance.destroy();

  sentimentChartInstance = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Positive (87%)', 'Neutral/Constructive (13%)'],
      datasets: [{
        data: [87, 13],
        backgroundColor: ['#10b981', '#f59e0b']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom' } }
    }
  });
}

function renderGrowthEngineCampaigns() {
  const container = document.getElementById("campaigns-grid-wrapper");
  if (!container) return;

  const campaigns = [
    { name: "Independence Day Sale", offer: "25% OFF Flat", expectedGrowth: "+35%", status: "Active", icon: "fa-flag" },
    { name: "Dasara Mega Sale", offer: "Buy Blender Get Bottle Free", expectedGrowth: "+28%", status: "Upcoming", icon: "fa-gift" },
    { name: "Diwali Festival Sale", offer: "Scratch & Win Coupons", expectedGrowth: "+45%", status: "Scheduled", icon: "fa-star" },
    { name: "New Year Fitness Sale", offer: "Up to 30% OFF Combo", expectedGrowth: "+52%", status: "Scheduled", icon: "fa-dumbbell" }
  ];

  container.innerHTML = campaigns.map(c => `
    <div class="glass-card rounded-2xl p-5 border-l-4 border-l-sky-500">
      <div class="flex items-center justify-between mb-3">
        <span class="px-2.5 py-1 text-[10px] font-extrabold rounded-full ${c.status === 'Active' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}">
          ${c.status}
        </span>
        <i class="fa-solid ${c.icon} text-sky-500 text-lg"></i>
      </div>
      <h4 class="text-sm font-extrabold text-slate-900 dark:text-white">${c.name}</h4>
      <p class="text-xs text-blue-600 dark:text-sky-400 font-bold mt-1">${c.offer}</p>
      <div class="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between text-xs">
        <span class="text-slate-400">Expected Sales Growth:</span>
        <span class="font-extrabold text-emerald-500">${c.expectedGrowth}</span>
      </div>
    </div>
  `).join('');
}
