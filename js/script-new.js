/* ===============================================
   SIP-MBG Bandar Lampung - Modern JS with Chat Widget
   =============================================== */

// ===============================================
// CHAT WIDGET FUNCTIONALITY
// ===============================================

class ChatWidget {
  constructor() {
    this.messages = [];
    this.isOpen = false;
    this.init();
  }

  init() {
    this.createChatHTML();
    this.attachEventListeners();
    this.initializeGreeting();
  }

  createChatHTML() {
    const chatHTML = `
      <div class="chat-widget">
        <button class="chat-bubble" id="chatBubble" title="Chat dengan kami">
          💬
        </button>
        <div class="chat-window" id="chatWindow">
          <div class="chat-header">
            <span>SIP-MBG Live Chat</span>
            <button class="chat-close" id="chatClose">✕</button>
          </div>
          <div class="chat-messages" id="chatMessages"></div>
          <div class="chat-input">
            <input type="text" id="chatInput" placeholder="Ketik pesan Anda...">
            <button id="chatSend">Kirim</button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", chatHTML);
  }

  attachEventListeners() {
    const bubble = document.getElementById("chatBubble");
    const closeBtn = document.getElementById("chatClose");
    const sendBtn = document.getElementById("chatSend");
    const input = document.getElementById("chatInput");

    bubble.addEventListener("click", () => this.toggleChat());
    closeBtn.addEventListener("click", () => this.toggleChat());
    sendBtn.addEventListener("click", () => this.sendMessage());
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.sendMessage();
    });
  }

  toggleChat() {
    const chatWindow = document.getElementById("chatWindow");
    this.isOpen = !this.isOpen;
    chatWindow.classList.toggle("active");
    if (this.isOpen) {
      document.getElementById("chatInput").focus();
    }
  }

  initializeGreeting() {
    setTimeout(() => {
      this.addBotMessage(
        "Halo! 👋 Selamat datang di SIP-MBG Bandar Lampung. Ada yang bisa kami bantu?"
      );
    }, 1000);
  }

  addBotMessage(text) {
    this.messages.push({ type: "bot", text });
    this.renderMessages();
  }

  addUserMessage(text) {
    this.messages.push({ type: "user", text });
    this.renderMessages();
    this.generateResponse(text);
  }

  generateResponse(userMessage) {
    setTimeout(() => {
      const responses = {
        laporan:
          'Anda bisa membuat laporan di halaman "Kontak & Aduan". Kami akan segera memprosesnya.',
        gizi: 'Cek status gizi Anda dengan BMI Calculator di halaman "Layanan Gizi".',
        distribusi:
          "Informasi distribusi makanan tersedia di dashboard transparansi kami.",
        nomor:
          "Hubungi kami di +62 812 3456 789 (Senin-Jumat, 08:00-16:00 WIB)",
        email: "Email kami: info@sip-mbg.id",
        profil: 'Pelajari lebih lanjut tentang SIP-MBG di halaman "Profil".',
        berita: 'Baca berita terbaru di halaman "Berita & Artikel".',
        default:
          "Terima kasih atas pertanyaan Anda. Tim kami akan merespons lebih lanjut. Apakah ada yang lain?",
      };

      let response = responses.default;
      const lowerMessage = userMessage.toLowerCase();

      for (const keyword in responses) {
        if (lowerMessage.includes(keyword)) {
          response = responses[keyword];
          break;
        }
      }

      this.addBotMessage(response);
    }, 800);
  }

  renderMessages() {
    const messagesDiv = document.getElementById("chatMessages");
    messagesDiv.innerHTML = this.messages
      .map(
        (msg) => `
      <div class="chat-message ${msg.type}">
        <div class="message-text ${msg.type}">${msg.text}</div>
      </div>
    `
      )
      .join("");
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }

  sendMessage() {
    const input = document.getElementById("chatInput");
    const text = input.value.trim();
    if (text) {
      this.addUserMessage(text);
      input.value = "";
    }
  }
}

// Initialize chat widget when DOM is ready
let chatWidget;
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    chatWidget = new ChatWidget();
  });
} else {
  chatWidget = new ChatWidget();
}

// ===============================================
// BMI CALCULATOR FUNCTION
// ===============================================

function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const resultDiv = document.getElementById("bmiResult");

  if (!weight || !height || weight <= 0 || height <= 0) {
    resultDiv.innerHTML =
      '<p style="color: #EF4444; text-align: center; font-weight: 600;">Silakan masukkan nilai yang valid</p>';
    return;
  }

  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  let status = "";
  let statusColor = "";
  let statusDescription = "";

  if (bmi < 18.5) {
    status = "Kurus";
    statusColor = "#3498db";
    statusDescription = "Tingkatkan asupan kalori dan nutrisi seimbang";
  } else if (bmi >= 18.5 && bmi < 25) {
    status = "Normal";
    statusColor = "#2E8B57";
    statusDescription = "Pertahankan gaya hidup sehat";
  } else if (bmi >= 25 && bmi < 30) {
    status = "Gemuk";
    statusColor = "#f39c12";
    statusDescription = "Mulai program diet dan olahraga teratur";
  } else {
    status = "Obesitas";
    statusColor = "#e74c3c";
    statusDescription = "Konsultasi dengan dokter atau ahli gizi";
  }

  resultDiv.innerHTML = `
    <div class="calculator-result" style="background: linear-gradient(135deg, ${statusColor}, #1A365D);">
      <div class="bmi-result">${bmi.toFixed(1)}</div>
      <div class="bmi-status">Status: <strong>${status}</strong></div>
      <p style="margin-top: 1rem; opacity: 0.95; font-size: 0.95rem;">${statusDescription}</p>
      <p style="margin-top: 0.75rem; opacity: 0.9; font-size: 0.85rem;">Konsultasikan dengan ahli gizi untuk rekomendasi lebih lanjut</p>
    </div>
  `;
}

// ===============================================
// IMPACT COUNTER ANIMATION
// ===============================================

function animateCounter(element, target, duration = 2000) {
  let current = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target.toLocaleString("id-ID");
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString("id-ID");
    }
  }, 16);
}

// ===============================================
// NAVIGATION ACTIVE STATE
// ===============================================

function setActiveNavigation() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll("nav a");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    const isActive =
      href.includes(currentPage.replace(".html", "")) ||
      (currentPage === "" && href.includes("index")) ||
      (currentPage === "index.html" && href.includes("index"));

    if (isActive) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// ===============================================
// SMOOTH SCROLLING & ANIMATIONS
// ===============================================

document.addEventListener("DOMContentLoaded", function () {
  // Animate counters when visible
  const counters = document.querySelectorAll(".counter-number");
  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px 0px -50px 0px",
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (
        entry.isIntersecting &&
        !entry.target.classList.contains("animated")
      ) {
        const target = parseInt(entry.target.getAttribute("data-target")) || 0;
        if (target > 0) {
          animateCounter(entry.target, target);
          entry.target.classList.add("animated");
        }
      }
    });
  }, observerOptions);

  counters.forEach((counter) => counterObserver.observe(counter));

  // Mobile menu toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const menuClose = document.querySelector(".menu-close");
  const navMenu = document.querySelector("nav ul");

  if (menuToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove("open");
      document.body.classList.remove("nav-open");
    };

    menuToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("open");
      document.body.classList.toggle("nav-open", isOpen);
    });

    // Close menu on button click
    if (menuClose) {
      menuClose.addEventListener("click", closeMenu);
    }

    navMenu
      .querySelectorAll("a")
      .forEach((link) => link.addEventListener("click", closeMenu));

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (
        !e.target.closest("nav") &&
        !e.target.closest(".menu-toggle") &&
        navMenu.classList.contains("open")
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) {
        closeMenu();
      }
    });
  }

  // Set active navigation
  setActiveNavigation();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Intersection observer for fade-in animations
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Apply animations to cards
  const cards = document.querySelectorAll(".card, .news-card");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = `opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${
      index * 0.1
    }s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
    fadeObserver.observe(card);
  });

  // News card hover animations
  const newsCards = document.querySelectorAll(".news-card");
  newsCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px)";
    });
    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });
});

// ===============================================
// FORM VALIDATION
// ===============================================

function validateContactForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;

  const email = form.querySelector('input[type="email"]');
  const message = form.querySelector("textarea");

  if (!email || !email.value || !message || !message.value) {
    alert("Silakan isi semua kolom yang diperlukan");
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    alert("Format email tidak valid");
    return false;
  }

  return true;
}

// ===============================================
// CURRENCY FORMATTER
// ===============================================

function formatCurrency(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}

// ===============================================
// DISTRICT DATA
// ===============================================

const bandarLampungDistricts = [
  "Kedaton",
  "Tanjungkarang Pusat",
  "Tanjungkarang Timur",
  "Tanjungkarang Barat",
  "Teluk Betung Utara",
  "Teluk Betung Selatan",
  "Teluk Betung Barat",
  "Panjang",
  "Sukarame",
  "Labuhan Ratu",
  "Bukit Kemuning",
];

// ===============================================
// EXPORT FUNCTIONS
// ===============================================

window.SipMbg = {
  calculateBMI: calculateBMI,
  animateCounter: animateCounter,
  validateContactForm: validateContactForm,
  formatCurrency: formatCurrency,
  bandarLampungDistricts: bandarLampungDistricts,
  ChatWidget: ChatWidget,
};

// ===============================================
// LAZY LOADING IMAGES
// ===============================================

if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add("loaded");
        imageObserver.unobserve(img);
      }
    });
  });

  document
    .querySelectorAll("img[data-src]")
    .forEach((img) => imageObserver.observe(img));
}

// ===============================================
// ACCESSIBILITY: SKIP TO CONTENT
// ===============================================

const skipLink = document.createElement("a");
skipLink.href = "#main-content";
skipLink.className = "skip-link";
skipLink.textContent = "Skip to main content";
skipLink.style.cssText = `
  position: absolute;
  top: -40px;
  left: 0;
  background: #2E8B57;
  color: white;
  padding: 8px;
  z-index: 100;
  border-radius: 4px;
`;

skipLink.addEventListener("focus", function () {
  this.style.top = "0";
});

skipLink.addEventListener("blur", function () {
  this.style.top = "-40px";
});

if (document.body) {
  document.body.insertBefore(skipLink, document.body.firstChild);
}
