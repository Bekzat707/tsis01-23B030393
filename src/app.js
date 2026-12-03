(() => {
  "use strict";

  const SUPPORTED_LANGS = ["kk", "ru", "en"];
  const DEFAULT_LANG = "en";
  const STORAGE_KEY = "tsis01_lang";

  const LIMITS = {
    work: { min: 1, max: 3600 },
    rest: { min: 0, max: 3600 },
    rounds: { min: 1, max: 99 }
  };

  const FALLBACK_TIMER_ERRORS = {
    invalidWork: "Enter a whole number of work seconds between 1 and 3600.",
    invalidRest: "Enter a whole number of rest seconds between 0 and 3600.",
    invalidRounds: "Enter a whole number of rounds between 1 and 99."
  };

  const localeCache = Object.create(null);
  let currentLang = DEFAULT_LANG;
  let currentDict = null;

  const navEl = document.getElementById("primary-nav");
  const menuBtn = document.querySelector('[data-testid="menu"]');
  const langButtons = Array.from(document.querySelectorAll("[data-lang]"));
  const metaDescription = document.getElementById("meta-description");

  const workInput = document.getElementById("timer-work");
  const restInput = document.getElementById("timer-rest");
  const roundsInput = document.getElementById("timer-rounds");
  const errorEl = document.getElementById("timer-error");
  const readoutEl = document.querySelector(".timer-readout");
  const phaseEl = document.getElementById("timer-phase");
  const displayEl = document.getElementById("timer-display");
  const roundEl = document.getElementById("timer-round-display");
  const liveEl = document.getElementById("timer-live");
  const startBtn = document.getElementById("timer-start");
  const pauseBtn = document.getElementById("timer-pause");
  const resetBtn = document.getElementById("timer-reset");

  const timerState = {
    status: "idle", // idle | running | paused | done
    phase: "work",  // work | rest
    workSec: 30,
    restSec: 10,
    totalRounds: 4,
    currentRound: 1,
    remainingMs: 30000,
    phaseEndTime: 0,
    intervalId: null,
    activeErrorKey: null
  };

  function getSavedLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (_) {
      // Ignore storage restrictions (e.g., private browsing)
    }
    return DEFAULT_LANG;
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors safely
    }
  }

  function getNestedValue(obj, dottedKey) {
    if (!obj || !dottedKey) return null;
    return dottedKey.split(".").reduce((acc, part) => {
      if (acc && Object.prototype.hasOwnProperty.call(acc, part)) {
        return acc[part];
      }
      return null;
    }, obj);
  }

  function t(dottedKey, vars) {
    const template = getNestedValue(currentDict, dottedKey);
    if (typeof template !== "string") return "";
    if (!vars) return template;
    return template.replace(/\{(\w+)\}/g, (_, key) => {
      return Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : `{${key}}`;
    });
  }

  function formatSeconds(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function updateMenuAccessibility(isOpen) {
    if (!menuBtn) return;
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    const labelKey = isOpen ? "a11y.menuClose" : "a11y.menuOpen";
    const translated = t(labelKey);
    if (translated) {
      menuBtn.setAttribute("aria-label", translated);
    }
  }

  function setMenuOpen(isOpen) {
    if (!navEl || !menuBtn) return;
    navEl.classList.toggle("is-open", isOpen);
    updateMenuAccessibility(isOpen);
  }

  function getPhaseLabel() {
    if (timerState.status === "idle") return t("timer.phaseReady") || "Ready";
    if (timerState.status === "paused") return t("timer.phasePaused") || "Paused";
    if (timerState.status === "done") return t("timer.phaseDone") || "Complete";
    return timerState.phase === "rest"
      ? t("timer.phaseRest") || "Rest"
      : t("timer.phaseWork") || "Work";
  }

  function renderTimer() {
    const displaySec = timerState.status === "idle"
      ? timerState.workSec
      : Math.ceil(timerState.remainingMs / 1000);

    displayEl.textContent = formatSeconds(displaySec);
    phaseEl.textContent = getPhaseLabel();

    const roundWord = t("timer.roundPrefix") || "Round";
    roundEl.textContent = `${roundWord} ${timerState.currentRound} / ${timerState.totalRounds}`;

    const visualPhase = timerState.status === "running"
      ? timerState.phase
      : timerState.status;
    readoutEl.setAttribute("data-phase", visualPhase === "idle" ? "ready" : visualPhase);

    const isLocked = timerState.status === "running" || timerState.status === "paused";
    workInput.disabled = isLocked;
    restInput.disabled = isLocked;
    roundsInput.disabled = isLocked;

    startBtn.disabled = timerState.status === "running";
    pauseBtn.disabled = timerState.status !== "running";

    if (timerState.activeErrorKey) {
      errorEl.textContent =
        t(`timer.errors.${timerState.activeErrorKey}`) ||
        FALLBACK_TIMER_ERRORS[timerState.activeErrorKey] ||
        "";
      errorEl.hidden = false;
    } else {
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
  }

  function announce(messageKey, vars) {
    if (!liveEl) return;
    const msg = t(messageKey, vars);
    if (!msg) return;
    // Clear first so repeated identical announcements are still picked up by screen readers
    liveEl.textContent = "";
    window.setTimeout(() => {
      liveEl.textContent = msg;
    }, 20);
  }

  function parseIntegerInput(inputEl, min, max) {
    const raw = inputEl.value.trim();
    if (!/^\d+$/.test(raw)) return null;
    const num = Number(raw);
    if (!Number.isSafeInteger(num) || num < min || num > max) return null;
    return num;
  }

  function clearInputInvalidState() {
    [workInput, restInput, roundsInput].forEach((input) => {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    });
  }

  function validateInputs() {
    clearInputInvalidState();

    const work = parseIntegerInput(workInput, LIMITS.work.min, LIMITS.work.max);
    if (work === null) {
      timerState.activeErrorKey = "invalidWork";
      workInput.setAttribute("aria-invalid", "true");
      workInput.setAttribute("aria-describedby", "timer-error");
      renderTimer();
      return null;
    }

    const rest = parseIntegerInput(restInput, LIMITS.rest.min, LIMITS.rest.max);
    if (rest === null) {
      timerState.activeErrorKey = "invalidRest";
      restInput.setAttribute("aria-invalid", "true");
      restInput.setAttribute("aria-describedby", "timer-error");
      renderTimer();
      return null;
    }

    const rounds = parseIntegerInput(roundsInput, LIMITS.rounds.min, LIMITS.rounds.max);
    if (rounds === null) {
      timerState.activeErrorKey = "invalidRounds";
      roundsInput.setAttribute("aria-invalid", "true");
      roundsInput.setAttribute("aria-describedby", "timer-error");
      renderTimer();
      return null;
    }

    timerState.activeErrorKey = null;
    return { work, rest, rounds };
  }

  function stopTicker() {
    if (timerState.intervalId !== null) {
      window.clearInterval(timerState.intervalId);
      timerState.intervalId = null;
    }
  }

  function tick() {
    if (timerState.status !== "running") return;

    const now = performance.now();
    timerState.remainingMs = timerState.phaseEndTime - now;

    while (timerState.remainingMs <= 0 && timerState.status === "running") {
      if (timerState.phase === "work") {
        if (timerState.currentRound >= timerState.totalRounds) {
          timerState.status = "done";
          timerState.remainingMs = 0;
          stopTicker();
          announce("timer.announceDone", { total: timerState.totalRounds });
          break;
        }
        if (timerState.restSec > 0) {
          timerState.phase = "rest";
          timerState.phaseEndTime += timerState.restSec * 1000;
          timerState.remainingMs = timerState.phaseEndTime - now;
          announce("timer.announceRest", {
            round: timerState.currentRound,
            total: timerState.totalRounds
          });
        } else {
          timerState.currentRound += 1;
          timerState.phase = "work";
          timerState.phaseEndTime += timerState.workSec * 1000;
          timerState.remainingMs = timerState.phaseEndTime - now;
          announce("timer.announceWork", {
            round: timerState.currentRound,
            total: timerState.totalRounds
          });
        }
      } else {
        timerState.currentRound += 1;
        timerState.phase = "work";
        timerState.phaseEndTime += timerState.workSec * 1000;
        timerState.remainingMs = timerState.phaseEndTime - now;
        announce("timer.announceWork", {
          round: timerState.currentRound,
          total: timerState.totalRounds
        });
      }
    }

    renderTimer();
  }

  function handleStart() {
    if (timerState.status === "running") return;

    if (timerState.status === "paused") {
      timerState.status = "running";
      timerState.phaseEndTime = performance.now() + timerState.remainingMs;
      stopTicker();
      timerState.intervalId = window.setInterval(tick, 100);
      announce("timer.announceResumed", {
        phase: getPhaseLabel(),
        round: timerState.currentRound,
        total: timerState.totalRounds
      });
      renderTimer();
      return;
    }

    const parsed = validateInputs();
    if (!parsed) {
      const invalidField = document.querySelector('.timer-inputs input[aria-invalid="true"]');
      if (invalidField) invalidField.focus();
      return;
    }

    timerState.workSec = parsed.work;
    timerState.restSec = parsed.rest;
    timerState.totalRounds = parsed.rounds;
    timerState.currentRound = 1;
    timerState.phase = "work";
    timerState.status = "running";
    timerState.remainingMs = parsed.work * 1000;
    timerState.phaseEndTime = performance.now() + timerState.remainingMs;

    stopTicker();
    timerState.intervalId = window.setInterval(tick, 100);
    announce("timer.announceStarted", {
      round: timerState.currentRound,
      total: timerState.totalRounds
    });
    renderTimer();
  }

  function handlePause() {
    if (timerState.status !== "running") return;
    timerState.remainingMs = Math.max(0, timerState.phaseEndTime - performance.now());
    timerState.status = "paused";
    stopTicker();
    announce("timer.announcePaused");
    renderTimer();
  }

  function handleReset() {
    stopTicker();
    timerState.status = "idle";
    timerState.phase = "work";
    timerState.currentRound = 1;

    const parsed = validateInputs();
    if (parsed) {
      timerState.workSec = parsed.work;
      timerState.restSec = parsed.rest;
      timerState.totalRounds = parsed.rounds;
    } else {
      clearInputInvalidState();
      timerState.activeErrorKey = null;
      workInput.value = String(timerState.workSec);
      restInput.value = String(timerState.restSec);
      roundsInput.value = String(timerState.totalRounds);
    }

    timerState.remainingMs = timerState.workSec * 1000;
    announce("timer.announceReset", { seconds: timerState.workSec });
    renderTimer();
  }

  function applyTranslations(lang, dict) {
    currentLang = lang;
    currentDict = dict;

    document.documentElement.lang = lang;

    const titleText = t("meta.title");
    if (titleText) document.title = titleText;

    const descText = t("meta.description");
    if (metaDescription && descText) {
      metaDescription.setAttribute("content", descText);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const text = t(key);
      if (text) el.textContent = text;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const label = t(key);
      if (label) el.setAttribute("aria-label", label);
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateMenuAccessibility(navEl ? navEl.classList.contains("is-open") : false);
    renderTimer();
  }

  async function loadLanguage(lang, shouldPersist) {
    const targetLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;

    if (localeCache[targetLang]) {
      applyTranslations(targetLang, localeCache[targetLang]);
      if (shouldPersist) saveLang(targetLang);
      return;
    }

    try {
      const response = await window.fetch(`./i18n/${targetLang}.json`, { cache: "no-cache" });
      if (!response.ok) {
        throw new Error(`Failed to load locale ${targetLang}`);
      }
      const dict = await response.json();
      localeCache[targetLang] = dict;
      applyTranslations(targetLang, dict);
      if (shouldPersist) saveLang(targetLang);
    } catch (err) {
      if (targetLang !== DEFAULT_LANG) {
        await loadLanguage(DEFAULT_LANG, false);
      } else {
        // Keep static HTML fallback if fetch is unavailable
        console.error(err);
      }
    }
  }

  function bindEvents() {
    langButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-lang");
        loadLanguage(chosen, true);
      });
    });

    if (menuBtn && navEl) {
      menuBtn.addEventListener("click", () => {
        const nextOpen = !navEl.classList.contains("is-open");
        setMenuOpen(nextOpen);
      });

      navEl.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          setMenuOpen(false);
        });
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navEl.classList.contains("is-open")) {
          const wasInsideNav = navEl.contains(document.activeElement);
          setMenuOpen(false);
          if (wasInsideNav) menuBtn.focus();
        }
      });
    }

    [workInput, restInput, roundsInput].forEach((inputEl) => {
      inputEl.addEventListener("input", () => {
        if (timerState.status !== "idle" && timerState.status !== "done") return;
        const parsed = validateInputs();
        if (parsed) {
          timerState.workSec = parsed.work;
          timerState.restSec = parsed.rest;
          timerState.totalRounds = parsed.rounds;
          if (timerState.status === "idle") {
            timerState.remainingMs = parsed.work * 1000;
          }
          renderTimer();
        }
      });
    });

    startBtn.addEventListener("click", handleStart);
    pauseBtn.addEventListener("click", handlePause);
    resetBtn.addEventListener("click", handleReset);
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    const initialLang = getSavedLang();
    loadLanguage(initialLang, false);
  });
})();
