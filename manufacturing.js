/* BlendGo AI™ - Manufacturing Transparency & Unit Economics Breakdown */

const MANUFACTURING_STAGES = [
  {
    step: 1,
    title: "CAD & Fluid Dynamics Design",
    icon: "fa-compass-drafting",
    desc: "Engineered in 3D CAD software with CFD (Computational Fluid Dynamics) simulations to eliminate dead zones and maximize blending vortex speed."
  },
  {
    step: 2,
    title: "Tritan™ Material Sourcing",
    icon: "fa-leaf",
    desc: "100% BPA-Free EastMan Tritan™ copolymer imported directly for shatterproof, crystal-clear, baby-food grade safety."
  },
  {
    step: 3,
    title: "High-Torque Motor Winding",
    icon: "fa-gears",
    desc: "Pure copper coil winding delivering 22,000 RPM high torque with acoustic vibration-dampening silicone mounts."
  },
  {
    step: 4,
    title: "4000mAh Li-ion Battery Integration",
    icon: "fa-battery-charging",
    desc: "Dual 2000mAh Grade-A Lithium-ion cells with BMS (Battery Management System) overcharge & thermal protection."
  },
  {
    step: 5,
    title: "304 Stainless Blade Calibration",
    icon: "fa-screwdriver-wrench",
    desc: "Laser-sharpened 6-leaf stainless steel blades angled at 15° & 45° to pulverize ice blocks in under 20 seconds."
  },
  {
    step: 6,
    title: "IPX7 Pressure Chamber Testing",
    icon: "fa-droplet",
    desc: "100% submersion testing under 1 meter water pressure for 30 minutes to guarantee complete leakproof safety."
  },
  {
    step: 7,
    title: "Recyclable Packaging & D2C Dispatch",
    icon: "fa-box-open",
    desc: "Packed in 100% biodegradable corrugated boxes and dispatched directly from factory floor to customer doorstep within 48 hours."
  }
];

const UNIT_COST_BREAKDOWN = {
  "blendgo-lite": {
    name: "BlendGo Lite™",
    mfg: [
      { component: "18,000 RPM Motor Assembly", cost: 280 },
      { component: "2000 mAh Li-ion Battery Cell", cost: 250 },
      { component: "350ml Tritan™ Bottle Body", cost: 110 },
      { component: "4-Leaf Stainless Blade Assembly", cost: 90 },
      { component: "Eco Packaging & Accessories", cost: 70 },
      { component: "Express Shipping & Fulfillment", cost: 120 },
      { component: "Customer Acquisition Cost (CAC)", cost: 180 }
    ],
    totalCost: 1100,
    price: 1999
  },
  "blendgo-pro": {
    name: "BlendGo Pro™",
    mfg: [
      { component: "22,000 RPM High-Torque Copper Motor", cost: 350 },
      { component: "4000 mAh Dual Battery Pack", cost: 450 },
      { component: "450ml Tritan™ Sports Jar", cost: 150 },
      { component: "6-Leaf 3D Laser Blade Assembly", cost: 120 },
      { component: "Magnetic USB Cable & Premium Packaging", cost: 80 },
      { component: "Express Shipping & Fulfillment", cost: 150 },
      { component: "Marketing & Ad CAC", cost: 250 }
    ],
    totalCost: 1550,
    price: 2999
  },
  "blendgo-ultra": {
    name: "BlendGo Ultra™",
    mfg: [
      { component: "25,000 RPM Commercial Motor + LED Display", cost: 520 },
      { component: "5000 mAh Powerbank Battery Module", cost: 580 },
      { component: "600ml Extra-Large Sports Jar", cost: 190 },
      { component: "6 Titanium Coated Blade Assembly", cost: 180 },
      { component: "PD Fast Charger & Carry Strap Packaging", cost: 110 },
      { component: "Express Priority Shipping", cost: 170 },
      { component: "Targeted Ad CAC", cost: 350 }
    ],
    totalCost: 2100,
    price: 3999
  }
};

function renderManufacturingTimeline() {
  const container = document.getElementById("mfg-timeline-wrapper");
  if (!container) return;

  container.innerHTML = MANUFACTURING_STAGES.map(stage => `
    <div class="relative flex items-start gap-4 p-5 glass-card rounded-2xl border-l-4 border-l-blue-600" data-aos="fade-right">
      <div class="w-12 h-12 rounded-2xl bg-blue-600/10 text-blue-600 dark:text-sky-400 flex items-center justify-center font-black text-lg shrink-0">
        <i class="fa-solid ${stage.icon}"></i>
      </div>
      <div>
        <div class="flex items-center gap-2 mb-1">
          <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-extrabold text-[10px] rounded-md">STEP ${stage.step}</span>
          <h4 class="text-base font-extrabold text-slate-900 dark:text-white">${stage.title}</h4>
        </div>
        <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${stage.desc}</p>
      </div>
    </div>
  `).join('');
}

function renderUnitEconomicsBOM(modelKey = "blendgo-pro") {
  const container = document.getElementById("bom-breakdown-container");
  if (!container) return;

  const data = UNIT_COST_BREAKDOWN[modelKey];
  const profit = data.price - data.totalCost;
  const marginPercent = ((profit / data.price) * 100).toFixed(1);

  container.innerHTML = `
    <div class="glass-card rounded-3xl p-6">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h4 class="text-xl font-extrabold text-slate-900 dark:text-white">${data.name} Unit Economics</h4>
          <p class="text-xs text-slate-500">Transparent Bill of Materials & Direct Margin</p>
        </div>
        <div class="flex items-center gap-2">
          ${Object.keys(UNIT_COST_BREAKDOWN).map(key => `
            <button onclick="renderUnitEconomicsBOM('${key}')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${key === modelKey ? 'bg-blue-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">
              ${UNIT_COST_BREAKDOWN[key].name.split(' ')[1]}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="space-y-3 mb-6">
        ${data.mfg.map(item => `
          <div class="flex justify-between items-center text-xs p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            <span class="font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <i class="fa-solid fa-microchip text-sky-500 text-[10px]"></i> ${item.component}
            </span>
            <span class="font-bold text-slate-900 dark:text-white">₹${item.cost}</span>
          </div>
        `).join('')}
      </div>

      <div class="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 rounded-2xl flex flex-wrap justify-between items-center text-emerald-800 dark:text-emerald-300 text-xs">
        <div>
          <span class="block text-[10px] opacity-80">Total Manufacturing & CAC</span>
          <span class="text-lg font-black">₹${data.totalCost}</span>
        </div>
        <div>
          <span class="block text-[10px] opacity-80">Selling Price</span>
          <span class="text-lg font-black">₹${data.price}</span>
        </div>
        <div>
          <span class="block text-[10px] opacity-80">Net Unit Profit</span>
          <span class="text-xl font-black text-emerald-600 dark:text-emerald-400">₹${profit} (${marginPercent}%)</span>
        </div>
      </div>
    </div>
  `;
}
