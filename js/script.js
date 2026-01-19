/* ===============================================
   SIP-MBG Bandar Lampung - JavaScript Utilities
   =============================================== */

// BMI Calculator Function
function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const resultDiv = document.getElementById("bmiResult");

  if (!weight || !height || weight <= 0 || height <= 0) {
    resultDiv.innerHTML =
      '<p style="color: red;">Silakan masukkan nilai yang valid</p>';
    return;
  }

  // BMI = weight (kg) / (height (m))^2
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  let status = "";
  let statusColor = "";

  if (bmi < 18.5) {
    status = "Kurus";
    statusColor = "#3498db";
  } else if (bmi >= 18.5 && bmi < 25) {
    status = "Normal";
    statusColor = "#27ae60";
  } else if (bmi >= 25 && bmi < 30) {
    status = "Gemuk";
    statusColor = "#f39c12";
  } else {
    status = "Obesitas";
    statusColor = "#e74c3c";
  }

  resultDiv.innerHTML = `
    <div class="calculator-result" style="background-color: ${statusColor};">
      <div class="bmi-result">${bmi.toFixed(1)}</div>
      <div class="bmi-status">Status: ${status}</div>
      <p style="margin-top: 1rem; opacity: 0.9;">Konsultasikan dengan ahli gizi untuk rekomendasi lebih lanjut</p>
    </div>
  `;
}

// Impact Counter Animation
function animateCounter(element, target, duration = 2000) {
  let current = 0;
  const increment = target / (duration / 16); // 60fps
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

// Initialize counters on page load
document.addEventListener("DOMContentLoaded", function () {
  // Animate impact counters
  const counters = document.querySelectorAll(".counter-number");
  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute("data-target")) || 0;
    if (target > 0) {
      animateCounter(counter, target);
    }
  });

  // Mobile menu toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("nav ul");

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      navMenu.style.display =
        navMenu.style.display === "flex" ? "none" : "flex";
    });
  }

  // Active navigation link
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    if (link.getAttribute("href").includes(currentPage.replace(".html", ""))) {
      link.style.borderBottom = "3px solid var(--secondary-color)";
      link.style.paddingBottom = "5px";
    }
  });
});

// Form Validation
function validateContactForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;

  const email = form.querySelector('input[type="email"]');
  const message = form.querySelector("textarea");

  if (!email.value || !message.value) {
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

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Add animation to cards on page load
document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".card, .news-card");
  cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "opacity 0.3s ease, transform 0.3s ease";
    observer.observe(card);
  });
});

// Format currency for transparency dashboard
function formatCurrency(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}

// District data for dynamic content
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

// Export functions for use in other scripts
window.SipMbg = {
  calculateBMI: calculateBMI,
  animateCounter: animateCounter,
  validateContactForm: validateContactForm,
  formatCurrency: formatCurrency,
  bandarLampungDistricts: bandarLampungDistricts,
};
