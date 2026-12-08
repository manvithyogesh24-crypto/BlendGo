/* BlendGo AI™ - Interactive Blend Simulator & Recipe Mixologist */

const INGREDIENTS_DATA = {
  fruits: [
    { name: "Strawberry", cal: 50, protein: 1, fiber: 3, icon: "🍓" },
    { name: "Banana", cal: 105, protein: 1.3, fiber: 3.1, icon: "🍌" },
    { name: "Mango", cal: 99, protein: 1.4, fiber: 2.6, icon: "🥭" },
    { name: "Spinach", cal: 15, protein: 1.5, fiber: 1.2, icon: "🥬" },
    { name: "Blueberry", cal: 84, protein: 1.1, fiber: 3.6, icon: "🫐" }
  ],
  liquids: [
    { name: "Almond Milk", cal: 40, protein: 1.5, fiber: 0.5, icon: "🥛" },
    { name: "Coconut Water", cal: 45, protein: 0.5, fiber: 1.0, icon: "🥥" },
    { name: "Greek Yogurt", cal: 100, protein: 10, fiber: 0, icon: "🍦" },
    { name: "Protein Shake", cal: 140, protein: 25, fiber: 1.0, icon: "🥤" }
  ],
  addins: [
    { name: "Chia Seeds", cal: 60, protein: 2.5, fiber: 4.5, icon: "🌱" },
    { name: "Whey Scoop", cal: 120, protein: 24, fiber: 0, icon: "⚡" },
    { name: "Raw Honey", cal: 64, protein: 0.1, fiber: 0, icon: "🍯" }
  ]
};

let selectedIngredients = {
  fruit: INGREDIENTS_DATA.fruits[0],
  liquid: INGREDIENTS_DATA.liquids[0],
  addin: INGREDIENTS_DATA.addins[0]
};

function selectIngredient(type, name) {
  if (type === 'fruit') {
    selectedIngredients.fruit = INGREDIENTS_DATA.fruits.find(i => i.name === name);
  } else if (type === 'liquid') {
    selectedIngredients.liquid = INGREDIENTS_DATA.liquids.find(i => i.name === name);
  } else if (type === 'addin') {
    selectedIngredients.addin = INGREDIENTS_DATA.addins.find(i => i.name === name);
  }

  updateSimulatorUI();
}

function updateSimulatorUI() {
  const totalCal = selectedIngredients.fruit.cal + selectedIngredients.liquid.cal + selectedIngredients.addin.cal;
  const totalProtein = (selectedIngredients.fruit.protein + selectedIngredients.liquid.protein + selectedIngredients.addin.protein).toFixed(1);
  const totalFiber = (selectedIngredients.fruit.fiber + selectedIngredients.liquid.fiber + selectedIngredients.addin.fiber).toFixed(1);

  document.getElementById("sim-cal-val").innerText = `${totalCal} kcal`;
  document.getElementById("sim-protein-val").innerText = `${totalProtein} g`;
  document.getElementById("sim-fiber-val").innerText = `${totalFiber} g`;

  // Display selected icons inside jar
  const jarContent = document.getElementById("sim-jar-contents");
  if (jarContent) {
    jarContent.innerText = `${selectedIngredients.fruit.icon} ${selectedIngredients.liquid.icon} ${selectedIngredients.addin.icon}`;
  }

  // Recommender
  let recModel = "BlendGo Pro™ (22,000 RPM)";
  if (totalCal > 280 || totalProtein > 20) {
    recModel = "BlendGo Ultra™ (25,000 RPM)";
  } else if (totalCal < 150) {
    recModel = "BlendGo Lite™ (18,000 RPM)";
  }
  const recEl = document.getElementById("sim-rec-model");
  if (recEl) recEl.innerText = recModel;
}

function triggerSimulateBlendAnimation() {
  const jar = document.getElementById("sim-jar-body");
  const blade = document.getElementById("sim-blade-icon");
  const statusText = document.getElementById("sim-blend-status");

  if (!jar || !blade) return;

  jar.classList.add("animate-bounce");
  blade.classList.add("animate-spin");
  if (statusText) statusText.innerText = "Blending at 22,000 RPM... 🌀";

  setTimeout(() => {
    jar.classList.remove("animate-bounce");
    blade.classList.remove("animate-spin");
    if (statusText) statusText.innerText = "Smoothie Ready! Perfectly Blended ✨";
    
    showToast(`Smoothie Blended! Recommended blender: <strong>${document.getElementById("sim-rec-model").innerText}</strong>`, "success");
  }, 2500);
}

// Nova Quantum Advanced Mode Simulator
function triggerNovaQuantumBrewAnimation(mode = 'sonic') {
  const jar = document.getElementById("sim-jar-body");
  const blade = document.getElementById("sim-blade-icon");
  const statusText = document.getElementById("sim-blend-status");

  if (mode === 'thermal') {
    if (statusText) statusText.innerText = "🔥 Induction Heating active... Warming to 85°C for Latte/Soup!";
    if (jar) jar.classList.add("border-amber-500", "shadow-amber-500/50");
    showToast("Induction Ring Activated: Heating & Blending warm beverage at 85°C 🔥", "warning");
  } else if (mode === 'uvc') {
    if (statusText) statusText.innerText = "🧼 275nm UV-C Sterilizing & 40kHz Ultrasonic Wash Active...";
    if (jar) jar.classList.add("border-purple-500", "shadow-purple-500/50");
    showToast("UV-C Sterilization Active: 99.99% Bacterial destruction complete 🧼", "info");
  } else {
    if (statusText) statusText.innerText = "⚡ MagLev Sonic Motor Active at 30,000 RPM...";
    if (jar) jar.classList.add("animate-pulse");
    if (blade) blade.classList.add("animate-spin");
    showToast("30,000 RPM MagLev Sonic Motor: Ice crushed to micro-velvet in 8 seconds! ⚡", "success");
  }

  setTimeout(() => {
    if (jar) jar.classList.remove("animate-pulse", "border-amber-500", "shadow-amber-500/50", "border-purple-500", "shadow-purple-500/50");
    if (blade) blade.classList.remove("animate-spin");
    if (statusText) statusText.innerText = "Nova Quantum™ Cycle Complete ✨";
  }, 2500);
}
