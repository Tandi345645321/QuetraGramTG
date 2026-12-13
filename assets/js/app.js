(() => {
  const root = document.documentElement;
  const languageToggle = document.getElementById("languageToggle");
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const currentYear = document.getElementById("currentYear");

  // Every QuetraGram wordmark is a direct, predictable return-to-top control.
  document.querySelectorAll(".brand").forEach(brand => {
    brand.addEventListener("click", event => {
      const href = brand.getAttribute("href");
      if (href === "#top" || href === "./" || href === "/") {
        event.preventDefault();
        primaryNav?.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
      }
    });
  });

  const translations = {
    en: {
      "skip":"Skip to content",
      "nav.features":"Features","nav.bot":"Bot Account","nav.roadmap":"Roadmap","nav.faq":"FAQ","nav.download":"Download",
      "hero.title":"Your Telegram.<br><span>Your rules.</span>",
      "hero.lead":"QuetraGram is a Telegram-based client for Android. The project is focused on flexible interface customisation, additional privacy tools and new ways to manage conversations. Windows is the next major platform planned.",
      "hero.download":"Download for Android","hero.explore":"Explore features","hero.android":"Android — available","hero.windows":"Windows — coming soon",
      "hero.artCaption":"More possibilities. Your style.","hero.coming":"soon","hero.noteTop":"Choose your own look","hero.noteBottom":"A project in progress",
      "strip.one":"Android is the first platform","strip.two":"Windows is planned","strip.three":"Open-source project",
      "features.eyebrow":"MADE WITH YOU IN MIND","features.title":"More control.<br><span>Less friction.</span>","features.lead":"QuetraGram is built around three principles: privacy, personalisation and everyday comfort.",
      "features.privacyTitle":"Ghost mode","features.privacyText":"Ghost mode and additional activity-visibility settings are part of QuetraGram's privacy roadmap.","features.privacyFoot":"PRIVACY",
      "features.customTitle":"Themes and personalisation","features.customText":"Different themes and appearance options let you make the client feel like your own.","features.customFoot":"CHOOSE YOUR STYLE",
      "features.focusTitle":"Message history","features.focusText":"Preserving deleted messages and edit history are among the ideas being explored for the client. A calmer interface without ad noise is another project goal.","features.focusFoot":"IN DEVELOPMENT",
      "features.disclaimer":"Some of these capabilities are part of the development roadmap and may not be available in the current build. Check the notes for a specific version before installing it.",
      "bot.eyebrow":"A SEPARATE MODE / BOT ACCOUNT",
      "bot.title":"More than a chat client.<br><span>A dedicated mode for bots.</span>",
      "bot.lead":"QuetraGram plans a dedicated Telegram bot management mode, separate from signing in to a personal account.",
      "bot.status":"In development",
      "bot.cardTitle":"Bot Account",
      "bot.cardText":"Connect a bot with a Telegram Bot API token and work with its available chats and profile in a dedicated interface. This is a planned capability, not a promise that it is already available in the current build.",
      "bot.link":"Follow development",
      "bot.point1Title":"Chats and messages",
      "bot.point1Text":"Work with available conversations and send text or media within the capabilities of the Telegram Bot API.",
      "bot.point2Title":"Bot profile",
      "bot.point2Text":"Manage the display name, description, short description and profile photo.",
      "bot.point3Title":"Commands and settings",
      "bot.point3Text":"Commands, menu button, inline mode, groups, privacy mode and topic settings where Telegram supports them.",
      "bot.note":"This direction is part of the development roadmap. Available actions will depend on the limits and capabilities of the official Telegram Bot API.",
      "faq.q6":"Which capabilities are planned next?",
      "faq.a6":"Development areas include additional privacy tools, message history and a dedicated Bot Account mode. Availability will depend on the client version and Telegram capabilities.",
      "roadmap.eyebrow":"WHAT'S NEXT","roadmap.title":"Android today.<br><span>Windows next.</span>","roadmap.text":"QuetraGram starts with Android. A Windows version is the next planned step. Follow the news to hear when it launches.","roadmap.link":"Follow project updates","roadmap.available":"Available","roadmap.soon":"Coming soon",
      "download.eyebrow":"START WITH QUETRAGRAM","download.title":"Try a different<br><span>Telegram experience.</span>","download.text":"Get the Android client, explore the source code or join the project's community.","download.android":"Download for Android","download.source":"View source code","download.windows":"Windows version is in development","download.channel":"Project channel",
      "community.eyebrow":"STAY CONNECTED","community.title":"QuetraGram<br><span>on Telegram.</span>","community.text":"Project news, important changes and new version announcements are shared in the channel.","community.channel":"Telegram channel","community.bot":"Project bot","community.github":"GitHub repository",
      "faq.eyebrow":"ANY QUESTIONS?","faq.title":"The essentials<br><span>at a glance.</span>",
      "faq.q1":"Is QuetraGram the official Telegram app?","faq.a1":"No. QuetraGram is an independent third-party client. It is not affiliated with or endorsed by Telegram Messenger Inc.",
      "faq.q2":"Which devices does QuetraGram support?","faq.a2":"Android is the current primary platform. A Windows version is planned for a later stage.",
      "faq.q3":"Where can I download the Android client?","faq.a3":"Visit the QuetraGram GitHub repository. Project information and available download materials are published there.",
      "faq.q4":"Where can I find the source code?","faq.a4":"The project's source code is hosted in the GitHub repository. You can find the link in the download section.",
      "faq.q5":"Where can I follow project news?","faq.a5":"Follow the Telegram channel at @quetragram for news, changes and project announcements.",
      "footer.tagline":"Your Telegram. Your rules.","footer.independent":"An independent project, not affiliated with Telegram.","footer.privacy":"Privacy"
    },
    ru: null
  };
  translations.ru = Object.fromEntries([...document.querySelectorAll("[data-i18n]")].map(el => [el.dataset.i18n, el.innerHTML]));

  function applyLanguage(language) {
    const lang = language === "en" ? "en" : "ru";
    root.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const value = translations[lang]?.[el.dataset.i18n];
      if (value !== undefined) el.innerHTML = value;
    });
    languageToggle.textContent = lang === "ru" ? "EN" : "RU";
    languageToggle.setAttribute("aria-label", lang === "ru" ? "Switch language to English" : "Переключить язык на русский");
    document.title = lang === "ru" ? "Скачать QuetraGram — альтернативный Telegram-клиент для Android" : "Download QuetraGram — alternative Telegram client for Android";
    try { localStorage.setItem("quetra-language", lang); } catch (_) {}
  }

  function applyTheme(theme) {
    const value = theme === "light" ? "light" : "dark";
    root.dataset.theme = value;
    themeToggle.setAttribute("aria-label", value === "dark" ? "Switch to light theme" : "Переключить на тёмную тему");
    try { localStorage.setItem("quetra-theme", value); } catch (_) {}
  }

  let storedLanguage = "ru";
  let storedTheme = "dark";
  try {
    storedLanguage = localStorage.getItem("quetra-language") || "ru";
    storedTheme = localStorage.getItem("quetra-theme") || "dark";
  } catch (_) {}
  applyLanguage(storedLanguage);
  applyTheme(storedTheme);

  languageToggle?.addEventListener("click", () => applyLanguage(root.lang === "ru" ? "en" : "ru"));
  themeToggle?.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    primaryNav.classList.toggle("open", !isOpen);
  });
  primaryNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    primaryNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }));

  const header = document.querySelector(".site-header");
  const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 12);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("is-visible"));
  }

  if (currentYear) currentYear.textContent = String(new Date().getFullYear());
})();