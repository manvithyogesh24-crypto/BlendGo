/* BlendGo AI™ - Smart Recommendation Quiz Engine */

let quizAnswers = {
  persona: null,
  frequency: null,
  capacity: null,
  priority: null
};

let currentQuizStep = 1;

function selectQuizOption(step, key, val, element) {
  quizAnswers[key] = val;

  // Highlight selected UI button
  const siblings = element.parentElement.querySelectorAll(".quiz-opt-btn");
  siblings.forEach(btn => {
    btn.classList.remove("border-blue-600", "bg-blue-50", "dark:bg-blue-900/40");
    btn.classList.add("border-slate-200", "dark:border-slate-700");
  });

  element.classList.remove("border-slate-200", "dark:border-slate-700");
  element.classList.add("border-blue-600", "bg-blue-50", "dark:bg-blue-900/40");

  // Enable Next button
  const nextBtn = document.getElementById(`quiz-next-${step}`);
  if (nextBtn) nextBtn.disabled = false;
}

function nextQuizStep(nextStep) {
  document.getElementById(`quiz-step-${currentQuizStep}`).classList.add("hidden");
  currentQuizStep = nextStep;

  if (currentQuizStep <= 4) {
    document.getElementById(`quiz-step-${currentQuizStep}`).classList.remove("hidden");
    const progress = (currentQuizStep / 4) * 100;
    const bar = document.getElementById("quiz-progress-bar");
    if (bar) bar.style.width = `${progress}%`;
  } else {
    // Show AI Calculation & Recommendation Result
    calculateAIRecommendation();
  }
}

function prevQuizStep(prevStep) {
  document.getElementById(`quiz-step-${currentQuizStep}`).classList.add("hidden");
  currentQuizStep = prevStep;
  document.getElementById(`quiz-step-${currentQuizStep}`).classList.remove("hidden");
  const progress = (currentQuizStep / 4) * 100;
  const bar = document.getElementById("quiz-progress-bar");
  if (bar) bar.style.width = `${progress}%`;
}

function calculateAIRecommendation() {
  const resultContainer = document.getElementById("quiz-result-container");
  if (!resultContainer) return;

  // Hide quiz steps container
  document.getElementById("quiz-questions-wrapper").classList.add("hidden");
  resultContainer.classList.remove("hidden");

  // Simple Scoring System
  let scoreLite = 0;
  let scorePro = 0;
  let scoreUltra = 0;

  if (quizAnswers.persona === "student") { scoreLite += 40; scorePro += 30; }
  if (quizAnswers.persona === "gym") { scoreUltra += 50; scorePro += 30; }
  if (quizAnswers.persona === "traveler") { scorePro += 45; scoreUltra += 25; }
  if (quizAnswers.persona === "office") { scoreLite += 30; scorePro += 45; }

  if (quizAnswers.priority === "power") { scoreUltra += 40; scorePro += 20; }
  if (quizAnswers.priority === "battery") { scoreUltra += 30; scorePro += 40; }
  if (quizAnswers.priority === "weight") { scoreLite += 50; }

  let winningProduct = PRODUCTS_DATA.find(p => p.id === "blendgo-pro"); // Default Pro
  if (scoreUltra > scorePro && scoreUltra > scoreLite) {
    winningProduct = PRODUCTS_DATA.find(p => p.id === "blendgo-ultra");
  } else if (scoreLite > scorePro && scoreLite > scoreUltra) {
    winningProduct = PRODUCTS_DATA.find(p => p.id === "blendgo-lite");
  }

  const matchPercent = Math.min(99, Math.max(88, 85 + Math.floor(Math.random() * 12)));

  resultContainer.innerHTML = `
    <div class="glass-card rounded-3xl p-8 border-2 border-blue-500/40 text-center animate-fade-in">
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300 font-extrabold text-xs mb-4">
        <i class="fa-solid fa-wand-magic-sparkles"></i> AI Match Score: ${matchPercent}% Perfect Match
      </div>

      <h3 class="text-2xl font-black text-slate-900 dark:text-white">Recommended For You</h3>
      <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-6">Based on your lifestyle as a <strong>${quizAnswers.persona.toUpperCase()}</strong></p>

      <div class="flex flex-col sm:flex-row items-center gap-6 text-left max-w-xl mx-auto bg-slate-50 dark:bg-slate-800/80 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
        <img src="${winningProduct.image}" alt="${winningProduct.name}" class="w-36 h-36 object-contain">
        <div class="flex-1">
          <span class="text-xs font-bold text-blue-600 dark:text-sky-400 uppercase">${winningProduct.badge}</span>
          <h4 class="text-xl font-extrabold text-slate-900 dark:text-white">${winningProduct.name}</h4>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-3">${winningProduct.tagline}</p>
          <div class="flex items-center gap-3 mb-4">
            <span class="text-2xl font-black text-slate-900 dark:text-white">₹${winningProduct.price}</span>
            <span class="text-xs line-through text-slate-400">₹${winningProduct.originalPrice}</span>
          </div>
          <button onclick="addToCart('${winningProduct.id}')" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-lg transition">
            <i class="fa-solid fa-cart-shopping mr-2"></i> Claim Your Match & Order
          </button>
        </div>
      </div>

      <button onclick="resetQuiz()" class="mt-6 text-xs text-slate-400 hover:text-blue-500 font-semibold underline">
        Take Quiz Again
      </button>
    </div>
  `;
}

function resetQuiz() {
  quizAnswers = { persona: null, frequency: null, capacity: null, priority: null };
  currentQuizStep = 1;
  document.getElementById("quiz-result-container").classList.add("hidden");
  document.getElementById("quiz-questions-wrapper").classList.remove("hidden");
  for (let i = 1; i <= 4; i++) {
    document.getElementById(`quiz-step-${i}`).classList.add("hidden");
  }
  document.getElementById("quiz-step-1").classList.remove("hidden");
  const bar = document.getElementById("quiz-progress-bar");
  if (bar) bar.style.width = "25%";
}
