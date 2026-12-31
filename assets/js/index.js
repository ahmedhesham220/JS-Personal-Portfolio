const header = document.querySelector("#header");
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

function updateActiveLink() {
  const triggerLine = header.offsetHeight + 100;
  let currentLink = navLinks[0];

  navLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section.getBoundingClientRect().top <= triggerLine) {
      currentLink = link;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link === currentLink);
  });
}

const html = document.documentElement;
const themeToggleButton = document.querySelector("#theme-toggle-button");

function setDarkMode(isDark) {
  html.classList.toggle("dark", isDark);
  themeToggleButton.setAttribute("aria-pressed", isDark);
}

themeToggleButton.addEventListener("click", () => {
  const isDark = !html.classList.contains("dark");
  setDarkMode(isDark);
  localStorage.setItem("mode", isDark ? "dark" : "light");
});

setDarkMode(localStorage.getItem("mode") !== "light");

const filterButtons = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");
const FILTER_DURATION = 300;
let filterTimeout;

const activeFilterClasses =
  "active bg-linear-to-r from-primary to-secondary text-white shadow-lg shadow-primary/50".split(" ");
const inactiveFilterClasses =
  "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700".split(" ");

function setActiveFilter(activeButton) {
  filterButtons.forEach((button) => {
    const isActive = button === activeButton;
    button.classList.remove(...activeFilterClasses, ...inactiveFilterClasses);
    button.classList.add(...(isActive ? activeFilterClasses : inactiveFilterClasses));
    button.setAttribute("aria-pressed", isActive);
  });
}

function filterPortfolio(category) {
  clearTimeout(filterTimeout);

  portfolioItems.forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "scale(0.8)";
  });

  filterTimeout = setTimeout(() => {
    portfolioItems.forEach((item) => {
      const isMatch = category === "all" || item.dataset.category === category;
      item.style.display = isMatch ? "block" : "none";
      if (isMatch) {
        item.offsetHeight;
        item.style.opacity = "1";
        item.style.transform = "scale(1)";
      }
    });
  }, FILTER_DURATION);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveFilter(button);
    filterPortfolio(button.dataset.filter);
  });
});

const carousel = document.querySelector("#testimonials-carousel");
const testimonialCards = carousel.querySelectorAll(".testimonial-card");
const indicators = [...document.querySelectorAll(".carousel-indicator")];
let currentSlide = 0;

while (indicators.length < testimonialCards.length) {
  const indicator = indicators[1].cloneNode();
  indicator.dataset.index = indicators.length;
  indicator.setAttribute("aria-label", `التوصية ${indicators.length + 1}`);
  indicators[0].parentElement.append(indicator);
  indicators.push(indicator);
}

function getVisibleCards() {
  return Math.round(carousel.offsetWidth / testimonialCards[0].offsetWidth);
}

function goToSlide(index) {
  const visibleCards = getVisibleCards();
  const lastSlide = testimonialCards.length - visibleCards;

  if (index > lastSlide) index = 0;
  if (index < 0) index = lastSlide;
  currentSlide = index;

  carousel.style.transform = `translateX(${(currentSlide * 100) / visibleCards}%)`;

  indicators.forEach((indicator, i) => {
    const isActive = i === currentSlide;
    indicator.classList.toggle("hidden", i > lastSlide);
    indicator.classList.toggle("bg-accent", isActive);
    indicator.classList.toggle("scale-125", isActive);
    indicator.classList.toggle("bg-slate-400", !isActive);
    indicator.classList.toggle("dark:bg-slate-600", !isActive);
    indicator.setAttribute("aria-selected", isActive);
  });
}

document.querySelector("#next-testimonial").addEventListener("click", () => goToSlide(currentSlide + 1));
document.querySelector("#prev-testimonial").addEventListener("click", () => goToSlide(currentSlide - 1));
indicators.forEach((indicator, i) => {
  indicator.addEventListener("click", () => goToSlide(i));
});

goToSlide(0);

const carouselObserver = new ResizeObserver(() => {
  goToSlide(Math.min(currentSlide, testimonialCards.length - getVisibleCards()));
});
carouselObserver.observe(testimonialCards[0]);

const settingsToggle = document.querySelector("#settings-toggle");
const settingsSidebar = document.querySelector("#settings-sidebar");

function setSidebarOpen(isOpen) {
  settingsSidebar.classList.toggle("translate-x-full", !isOpen);
  settingsSidebar.setAttribute("aria-hidden", !isOpen);
  settingsSidebar.inert = !isOpen;
  settingsToggle.setAttribute("aria-expanded", isOpen);
  settingsToggle.style.right = isOpen ? "20rem" : "0";
}

function isSidebarOpen() {
  return !settingsSidebar.classList.contains("translate-x-full");
}

settingsToggle.addEventListener("click", () => setSidebarOpen(!isSidebarOpen()));
document.querySelector("#close-settings").addEventListener("click", () => setSidebarOpen(false));

document.addEventListener("click", (e) => {
  if (!settingsSidebar.contains(e.target) && !settingsToggle.contains(e.target)) {
    setSidebarOpen(false);
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setSidebarOpen(false);
});

setSidebarOpen(false);

const DEFAULT_FONT = "tajawal";
const fontButtons = document.querySelectorAll(".font-option");
const fonts = [...fontButtons].map((button) => button.dataset.font);

function setFont(font) {
  if (!fonts.includes(font)) font = DEFAULT_FONT;

  document.body.classList.remove(...fonts.map((name) => `font-${name}`));
  document.body.classList.add(`font-${font}`);

  fontButtons.forEach((button) => {
    const isActive = button.dataset.font === font;
    button.classList.toggle("active", isActive);
    button.classList.toggle("border-primary", isActive);
    button.classList.toggle("border-slate-200", !isActive);
    button.classList.toggle("dark:border-slate-700", !isActive);
    button.setAttribute("aria-checked", isActive);
  });
}

fontButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setFont(button.dataset.font);
    localStorage.setItem("font", button.dataset.font);
  });
});

const DEFAULT_COLOR = "purple";
const themeColors = [
  { name: "purple", label: "بنفسجي", primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
  { name: "pink", label: "وردي", primary: "#ec4899", secondary: "#f97316", accent: "#fb923c" },
  { name: "green", label: "أخضر", primary: "#10b981", secondary: "#059669", accent: "#34d399" },
  { name: "blue", label: "أزرق", primary: "#3b82f6", secondary: "#06b6d4", accent: "#22d3ee" },
  { name: "red", label: "أحمر", primary: "#ef4444", secondary: "#f43f5e", accent: "#fb7185" },
  { name: "amber", label: "برتقالي", primary: "#f59e0b", secondary: "#ea580c", accent: "#fbbf24" },
];
const activeColorClasses =
  "ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-slate-900".split(" ");

const colorButtons = themeColors.map((color) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className =
    "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 shadow-sm";
  button.style.background = `linear-gradient(135deg, ${color.primary}, ${color.secondary})`;
  button.title = color.label;
  button.setAttribute("aria-label", color.label);
  button.addEventListener("click", () => {
    setThemeColor(color.name);
    localStorage.setItem("color", color.name);
  });
  return button;
});
document.querySelector("#theme-colors-grid").append(...colorButtons);

function setThemeColor(name) {
  const color =
    themeColors.find((c) => c.name === name) || themeColors.find((c) => c.name === DEFAULT_COLOR);

  html.style.setProperty("--color-primary", color.primary);
  html.style.setProperty("--color-secondary", color.secondary);
  html.style.setProperty("--color-accent", color.accent);

  colorButtons.forEach((button, i) => {
    const isActive = themeColors[i] === color;
    activeColorClasses.forEach((className) => button.classList.toggle(className, isActive));
    button.setAttribute("aria-pressed", isActive);
  });
}

document.querySelector("#reset-settings").addEventListener("click", () => {
  localStorage.removeItem("font");
  localStorage.removeItem("color");
  setFont(DEFAULT_FONT);
  setThemeColor(DEFAULT_COLOR);
});

setFont(localStorage.getItem("font"));
setThemeColor(localStorage.getItem("color"));

const scrollToTopButton = document.querySelector("#scroll-to-top");

function updateScrollToTopButton() {
  const isVisible = window.scrollY > 300;
  scrollToTopButton.classList.toggle("opacity-0", !isVisible);
  scrollToTopButton.classList.toggle("invisible", !isVisible);
}

scrollToTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function handleScroll() {
  updateActiveLink();
  updateScrollToTopButton();
}

window.addEventListener("scroll", handleScroll);
handleScroll();
