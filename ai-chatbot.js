/* BlendGo AI™ - AI Assistant Chatbot Widget ("Blendy AI") */

const CHAT_KNOWLEDGE_BASE = [
  { keywords: ["price", "cost", "how much", "rate"], response: "BlendGo blenders start at just ₹1,999 for BlendGo Lite, ₹2,999 for BlendGo Pro (Our Bestseller!), and ₹3,999 for BlendGo Ultra. Use code <strong>BLENDGO100</strong> for an extra ₹100 off!" },
  { keywords: ["battery", "charge", "mah", "charging"], response: "BlendGo Pro features a 4000mAh dual battery giving up to 25+ blends per charge! It recharges in 1.5 hours via magnetic USB-C. BlendGo Ultra has 5000mAh & doubles as a phone powerbank!" },
  { keywords: ["warranty", "guarantee", "repair", "replacement"], response: "Every BlendGo blender comes with a 1-Year Comprehensive Replacement Warranty & 7-day money-back guarantee. Zero questions asked!" },
  { keywords: ["ice", "crush", "frozen", "hard"], response: "Yes! Our TurboBlend™ 6-leaf 304 laser blades spin at 22,000 RPM and crush solid ice cubes, frozen berries, and hard nuts in just 20 seconds." },
  { keywords: ["recipe", "smoothie", "protein", "shake"], response: "Try our <strong>Blend Simulator</strong> tool on the homepage! My personal favorite: 1 Banana + 1 Scoop Protein + Almond Milk + Chia seeds blended in BlendGo Pro." },
  { keywords: ["shipping", "delivery", "track", "time"], response: "We offer FREE Express Shipping across India! Orders are delivered within 48-72 hours with real-time SMS tracking." }
];

function toggleChatWidget() {
  const windowEl = document.getElementById("chat-window");
  if (windowEl) {
    windowEl.classList.toggle("hidden");
    windowEl.classList.toggle("flex");
  }
}

function handleSendChatMessage(e) {
  if (e) e.preventDefault();
  const input = document.getElementById("chat-input");
  if (!input) return;
  const userText = input.value.trim();
  if (!userText) return;

  // Add User Message
  appendChatMessage(userText, "user");
  input.value = "";

  // Find AI Answer
  setTimeout(() => {
    let reply = "I'm Blendy AI! I can help you select the ideal blender, explain battery & motor specs, or share healthy smoothie recipes. Ask me anything!";
    const lower = userText.toLowerCase();

    for (let item of CHAT_KNOWLEDGE_BASE) {
      if (item.keywords.some(kw => lower.includes(kw))) {
        reply = item.response;
        break;
      }
    }

    appendChatMessage(reply, "bot");
  }, 600);
}

function appendChatMessage(text, sender) {
  const container = document.getElementById("chat-messages-container");
  if (!container) return;

  const isUser = sender === "user";
  const msgHtml = `
    <div class="flex items-start gap-2.5 ${isUser ? 'justify-end' : ''}">
      ${!isUser ? `
        <div class="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
          <i class="fa-solid fa-robot"></i>
        </div>
      ` : ''}
      <div class="p-3 rounded-2xl text-xs max-w-[80%] ${isUser ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200/60 dark:border-slate-700/60'}">
        ${text}
      </div>
    </div>
  `;

  container.insertAdjacentHTML('beforeend', msgHtml);
  container.scrollTop = container.scrollHeight;
}
