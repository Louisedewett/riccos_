const navbar = document.getElementById("navbar");
const hero = document.getElementById("hero");
const burgerMenu = document.getElementById("burgerMenu");
const navLinks = document.getElementById("navLinks");

function updateNavbar() {
  if (!hero) return;
  const heroBottom = hero.getBoundingClientRect().bottom;

  if (heroBottom <= navbar.offsetHeight) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", updateNavbar, { passive: true });
window.addEventListener("resize", updateNavbar);
updateNavbar();

// Åbn/luk burgermenu
burgerMenu.addEventListener("click", () => {
  burgerMenu.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Luk burgermenu ved klik på et menupunkt
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    burgerMenu.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// Luk burgermenu ved klik udenfor
document.addEventListener("click", (e) => {
  if (!burgerMenu.contains(e.target) && !navLinks.contains(e.target)) {
    burgerMenu.classList.remove("active");
    navLinks.classList.remove("active");
  }
});

// Luk med Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    burgerMenu.classList.remove("active");
    navLinks.classList.remove("active");
  }
});

// ==========================================
// SPROGSKIFTER: DANSK / ENGELSK (DK / EN)
// ==========================================
const translations = {
  da: {
    nav_cafes: "KAFFEBARER",
    nav_menu: "MENU",
    nav_coffee: "KAFFE",
    nav_jobs: "JOB",
    nav_climate: "KLIMA",
    nav_contact: "KONTAKT",
    hero_title: 'FIND DIN<br>NÆRMESTE<br><span id="heroRiccos">RICCOS</span>',
    hero_text: "God kaffe, friskbagte favoritter og plads til de lange samtaler. Kig forbi din nærmeste Riccos.",
    btn_find_riccos: "Find din Riccos",
    btn_see_menu: "Se menukort",
    about_title: "NYD RICCOS",
    about_p1: "Kaffen er ikke en religion eller en videnskab eller en livsstil, men en pause uden støj, som er simpel, ren og ukompliceret.",
    about_p2: "Nyd den.",
    locations_text: "Hos Riccos finder du ni hyggelige caféer fordelt rundt på Sjælland. Hver café har sin egen charme og atmosfære, men fælles for dem alle er kærligheden til god kaffe og hyggelige øjeblikke.",
    climate_text: "Hos Riccos vælger vi ansvarlige råvarer og leverandører og driver vores egen kaffefarm i Mexico med fokus på bæredygtighed.",
    btn_greener_coffee: "Grønnere kaffe",
    variants_title: "RICCOS KAFFEVARIANTER",
    btn_coffee: "Kaffe",
    insta_title: "INSTAGRAM HIGHLIGHTS",
    insta_view: "Se opslag &rarr;",
    footer_hq: "Hovedkontor Riccos Kaffe",
    footer_smiley: "Se fødevarekontrol",
    footer_follow: "Følg med via.",
  },
  en: {
    nav_cafes: "COFFEE BARS",
    nav_menu: "MENU",
    nav_coffee: "COFFEE",
    nav_jobs: "JOBS",
    nav_climate: "CLIMATE",
    nav_contact: "CONTACT",
    hero_title: 'FIND YOUR<br>NEAREST<br><span id="heroRiccos">RICCOS</span>',
    hero_text: "Great coffee, freshly baked favourites and room for long conversations. Stop by your nearest Riccos.",
    btn_find_riccos: "Find your Riccos",
    btn_see_menu: "See menu",
    about_title: "ENJOY RICCOS",
    about_p1: "Coffee is not a religion, a science, or a lifestyle, but a quiet pause that is simple, pure, and uncomplicated.",
    about_p2: "Enjoy it.",
    locations_text: "At Riccos you will find nine cosy cafés across Zealand. Each café has its own charm and atmosphere, united by a love of great coffee and cosy moments.",
    climate_text: "At Riccos we choose responsible ingredients and suppliers and run our own coffee farm in Mexico with a focus on sustainability.",
    btn_greener_coffee: "Greener coffee",
    variants_title: "RICCOS COFFEE VARIETIES",
    btn_coffee: "Coffee",
    insta_title: "INSTAGRAM HIGHLIGHTS",
    insta_view: "View post &rarr;",
    footer_hq: "Head Office Riccos Kaffe",
    footer_smiley: "Food inspection report",
    footer_follow: "Follow us on",
  },
};

const langButtons = document.querySelectorAll(".lang-btn");

function setLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang;
  localStorage.setItem("riccos_lang", lang);

  // Opdater stregen under DK / EN
  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  // Opdater al tekst med data-i18n
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Opdater elementer der indeholder HTML (fx <br>, <span> eller &rarr;)
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setLanguage(btn.dataset.lang);
  });
});

// Indlæs gemt sprog ved sideindlæsning (standard: dansk)
const savedLang = localStorage.getItem("riccos_lang") || "da";
if (savedLang !== "da") {
  setLanguage(savedLang);
}

// ==========================================
// SCROLL-ANIMATION: "RICCOS" FRA HERO -> VENSTRE SIDE
// ==========================================
const footer = document.querySelector(".footer");

if (document.getElementById("heroRiccos")) {
  const floatingRiccos = document.createElement("span");
  floatingRiccos.textContent = "RICCOS";
  floatingRiccos.className = "floating-riccos";
  floatingRiccos.setAttribute("aria-hidden", "true");
  document.body.appendChild(floatingRiccos);

  let smoothScrollY = window.scrollY;
  const ease = 0.22;

  function animateFloatingRiccos() {
    const currentHeroRiccos = document.getElementById("heroRiccos");
    if (!currentHeroRiccos) return;

    // Kun på desktop
    if (window.innerWidth < 768) {
      currentHeroRiccos.style.opacity = "1";
      floatingRiccos.style.opacity = "0";
      requestAnimationFrame(animateFloatingRiccos);
      return;
    }

    const targetScrollY = window.scrollY;
    smoothScrollY += (targetScrollY - smoothScrollY) * ease;

    if (Math.abs(targetScrollY - smoothScrollY) < 0.1) {
      smoothScrollY = targetScrollY;
    }

    const maxScroll = 380;
    const rawProgress = Math.min(Math.max(smoothScrollY / maxScroll, 0), 1);
    const progress = 1 - Math.pow(1 - rawProgress, 3);

    const rect = currentHeroRiccos.getBoundingClientRect();
    const computedFontSize = parseFloat(window.getComputedStyle(currentHeroRiccos).fontSize);
    floatingRiccos.style.fontSize = `${computedFontSize}px`;

    // Startposition (midten af "Riccos" i hero-overskriften)
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;

    // Slutposition ude i venstre side af skærmen (på højkant)
    const targetScale = 0.58;
    const targetX = 32;
    const targetY = window.innerHeight * 0.52;

    const currentX = startX + (targetX - startX) * progress;
    const currentY = startY + (targetY - startY) * progress;
    const currentRotation = -90 * progress;
    const currentScale = 1 + (targetScale - 1) * progress;

    const floatWidth = floatingRiccos.offsetWidth || rect.width;
    const floatHeight = floatingRiccos.offsetHeight || rect.height;

    floatingRiccos.style.transform = `translate3d(${(currentX - floatWidth / 2).toFixed(2)}px, ${(currentY - floatHeight / 2).toFixed(2)}px, 0) rotate(${currentRotation.toFixed(2)}deg) scale(${currentScale.toFixed(4)})`;

    if (targetScrollY <= 1 && smoothScrollY <= 1) {
      currentHeroRiccos.style.opacity = "1";
      floatingRiccos.style.opacity = "0";
    } else {
      currentHeroRiccos.style.opacity = "0";

      // Fade ud hvis man når helt ned til den mørke footer
      if (footer) {
        const footerTop = footer.getBoundingClientRect().top;
        const fadeStart = window.innerHeight * 0.65;
        const fadeEnd = window.innerHeight * 0.42;
        if (footerTop < fadeStart) {
          const footerOpacity = Math.max(0, Math.min(1, (footerTop - fadeEnd) / (fadeStart - fadeEnd)));
          floatingRiccos.style.opacity = String(footerOpacity);
        } else {
          floatingRiccos.style.opacity = "1";
        }
      } else {
        floatingRiccos.style.opacity = "1";
      }
    }

    requestAnimationFrame(animateFloatingRiccos);
  }

  requestAnimationFrame(animateFloatingRiccos);
}
