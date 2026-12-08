/* BlendGo AI™ - Business Value & Savings ROI Calculator */

let roiChartInstance = null;

function calculateROISavings() {
  const dailyCostInput = document.getElementById("roi-daily-cost");
  if (!dailyCostInput) return;

  const dailyOutsideCost = parseFloat(dailyCostInput.value) || 150;
  const dailyHomemadeCost = 40; // Average fruit + milk cost per smoothie

  const monthlyOutside = dailyOutsideCost * 30;
  const monthlyHomemade = dailyHomemadeCost * 30;

  const monthlySavings = monthlyOutside - monthlyHomemade;
  const annualSavings = monthlySavings * 12;

  const blenderPrice = 2999; // BlendGo Pro
  const breakevenDays = Math.ceil(blenderPrice / (dailyOutsideCost - dailyHomemadeCost));

  // Update DOM elements
  document.getElementById("roi-daily-val").innerText = `₹${dailyOutsideCost}`;
  document.getElementById("roi-monthly-outside").innerText = `₹${monthlyOutside.toLocaleString()}`;
  document.getElementById("roi-monthly-savings").innerText = `₹${monthlySavings.toLocaleString()}`;
  document.getElementById("roi-annual-savings").innerText = `₹${annualSavings.toLocaleString()}`;
  document.getElementById("roi-breakeven-days").innerText = `${breakevenDays} Days`;

  updateROIChart(dailyOutsideCost, dailyHomemadeCost, blenderPrice);
}

function updateROIChart(outsideDaily, homemadeDaily, blenderCost) {
  const ctx = document.getElementById("roiChartCanvas");
  if (!ctx) return;

  const months = ["Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6", "Month 7", "Month 8", "Month 9", "Month 10", "Month 11", "Month 12"];

  const outsideCumulative = months.map((_, i) => (i + 1) * outsideDaily * 30);
  const blendGoCumulative = months.map((_, i) => blenderCost + ((i + 1) * homemadeDaily * 30));

  if (roiChartInstance) {
    roiChartInstance.destroy();
  }

  roiChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [
        {
          label: 'Buying Outside Juice Shops (₹)',
          data: outsideCumulative,
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          fill: true,
          tension: 0.3
        },
        {
          label: 'Using BlendGo AI™ (₹)',
          data: blendGoCumulative,
          borderColor: '#38bdf8',
          backgroundColor: 'rgba(56, 189, 248, 0.15)',
          fill: true,
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: document.documentElement.classList.contains('dark') ? '#f8fafc' : '#0f172a' }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: document.documentElement.classList.contains('dark') ? '#94a3b8' : '#64748b' }
        },
        y: {
          grid: { color: 'rgba(148, 163, 184, 0.1)' },
          ticks: { color: document.documentElement.classList.contains('dark') ? '#94a3b8' : '#64748b' }
        }
      }
    }
  });
}
