// ============================================================
// Seasonal holiday decor — auto-switches by date.
// Add a new holiday by adding one entry to HOLIDAYS below.
// Each entry: id, name, emoji, banner text, footer text,
// banner gradient, and hero glow colors. The date window
// is computed by start/end functions that take the year.
// ============================================================
(function () {
  // --- Date helpers (all local time) ---
  function nthWeekdayOfMonth(year, month, weekday, n) {
    // month 0-11, weekday 0=Sun..6=Sat, n=1st..4th (or -1 for last)
    var d;
    if (n > 0) {
      d = new Date(year, month, 1);
      var offset = (weekday - d.getDay() + 7) % 7;
      d.setDate(1 + offset + (n - 1) * 7);
    } else {
      d = new Date(year, month + 1, 0);
      var back = (d.getDay() - weekday + 7) % 7;
      d.setDate(d.getDate() - back);
    }
    return d;
  }
  function easterSunday(year) {
    // Anonymous Gregorian algorithm
    var a = year % 19, b = Math.floor(year / 100), c = year % 100;
    var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
    var day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month, day);
  }
  function daysBefore(date, n) {
    var d = new Date(date);
    d.setDate(d.getDate() - n);
    return d;
  }
  function atMidnight(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  var HOLIDAYS = [
    {
      id: "new-year",
      emoji: "\u2728",
      falling: ["\u2728", "\u2B50", "\uD83C\uDF89"],
      banner: "Happy New Year from Lexis Sapphire Studio! New year, new app, new website. Let us build yours.",
      footer: "Happy New Year! Here is to bold ideas and bigger launches in the year ahead.",
      gradient: "linear-gradient(90deg, #0a0a2e 0%, #1a1a4e 25%, #2d1b69 50%, #1a1a4e 75%, #0a0a2e 100%)",
      glow: "rgba(147, 112, 219, 0.15)",
      window: function (y) {
        return { start: new Date(y, 11, 26), end: new Date(y + 1, 0, 1, 23, 59, 59) };
      }
    },
    {
      id: "valentines",
      emoji: "\u2764\uFE0F",
      falling: ["\u2764\uFE0F", "\uD83D\uDC95", "\uD83D\uDC97"],
      banner: "Happy Valentine's Day from Lexis Sapphire Studio! Fall in love with a website your customers adore.",
      footer: "Happy Valentine's Day! Built with love in Detroit.",
      gradient: "linear-gradient(90deg, #5c0e1e 0%, #8b1a2b 25%, #c2183b 50%, #8b1a2b 75%, #5c0e1e 100%)",
      glow: "rgba(194, 24, 59, 0.15)",
      window: function (y) {
        return { start: new Date(y, 1, 1), end: new Date(y, 1, 14, 23, 59, 59) };
      }
    },
    {
      id: "st-patricks",
      emoji: "\u2618\uFE0F",
      falling: ["\u2618\uFE0F", "\uD83C\uDF40"],
      banner: "Happy St. Patrick's Day from Lexis Sapphire Studio! A little luck, a lot of hard work, and a website that shines.",
      footer: "Happy St. Patrick's Day! Wishing you luck in business and beyond.",
      gradient: "linear-gradient(90deg, #0b3d1e 0%, #145a32 25%, #1e8449 50%, #145a32 75%, #0b3d1e 100%)",
      glow: "rgba(30, 132, 73, 0.15)",
      window: function (y) {
        return { start: new Date(y, 2, 10), end: new Date(y, 2, 17, 23, 59, 59) };
      }
    },
    {
      id: "easter",
      emoji: "\uD83D\uDC23",
      falling: ["\uD83C\uDF38", "\uD83C\uDF37", "\uD83D\uDC23"],
      banner: "Happy Easter from Lexis Sapphire Studio! Fresh ideas, fresh starts, fresh websites.",
      footer: "Happy Easter! Wishing you a bright and hopeful spring.",
      gradient: "linear-gradient(90deg, #6b4c8a 0%, #9b7bb8 25%, #c9a0dc 50%, #9b7bb8 75%, #6b4c8a 100%)",
      glow: "rgba(155, 123, 184, 0.15)",
      window: function (y) {
        var easter = easterSunday(y);
        return { start: daysBefore(easter, 14), end: new Date(easter.getFullYear(), easter.getMonth(), easter.getDate(), 23, 59, 59) };
      }
    },
    {
      id: "mothers-day",
      emoji: "\uD83D\uDC90",
      falling: ["\uD83C\uDF38", "\uD83D\uDC90", "\uD83C\uDF37"],
      banner: "Happy Mother's Day from Lexis Sapphire Studio! To every mom building a business and a family at the same time.",
      footer: "Happy Mother's Day! Honoring the moms who make it all happen.",
      gradient: "linear-gradient(90deg, #6b2d4a 0%, #9b4a72 25%, #d4789e 50%, #9b4a72 75%, #6b2d4a 100%)",
      glow: "rgba(212, 120, 158, 0.15)",
      window: function (y) {
        var md = nthWeekdayOfMonth(y, 4, 0, 2);
        return { start: new Date(y, 4, 1), end: new Date(md.getFullYear(), md.getMonth(), md.getDate(), 23, 59, 59) };
      }
    },
    {
      id: "memorial-day",
      emoji: "\uD83C\uDDFA\uD83C\uDDF8",
      falling: ["\u2B50", "\u2764\uFE0F", "\uD83D\uDC99"],
      banner: "This Memorial Day, Lexis Sapphire Studio honors those who served and gave everything.",
      footer: "Remembering and honoring our fallen heroes this Memorial Day.",
      gradient: "linear-gradient(90deg, #1a1a3e 0%, #2c3e6b 25%, #4a6fa5 50%, #2c3e6b 75%, #1a1a3e 100%)",
      glow: "rgba(74, 111, 165, 0.15)",
      window: function (y) {
        var md = nthWeekdayOfMonth(y, 4, 1, -1);
        return { start: daysBefore(md, 7), end: new Date(md.getFullYear(), md.getMonth(), md.getDate(), 23, 59, 59) };
      }
    },
    {
      id: "fathers-day",
      emoji: "\uD83D\uDCAA",
      falling: ["\uD83D\uDC99", "\u2B50", "\uD83D\uDCAA"],
      banner: "Happy Father's Day from Lexis Sapphire Studio! To every dad building a legacy for his family.",
      footer: "Happy Father's Day! Honoring the dads who build, provide, and inspire.",
      gradient: "linear-gradient(90deg, #1a2f4a 0%, #2c4a6b 25%, #4a7a9b 50%, #2c4a6b 75%, #1a2f4a 100%)",
      glow: "rgba(74, 122, 155, 0.15)",
      window: function (y) {
        var fd = nthWeekdayOfMonth(y, 5, 0, 3);
        return { start: daysBefore(fd, 10), end: new Date(fd.getFullYear(), fd.getMonth(), fd.getDate(), 23, 59, 59) };
      }
    },
    {
      id: "juneteenth",
      emoji: "\u270A\uFE0F",
      falling: ["\u2B50", "\u2764\uFE0F", "\uD83D\uDC9A"],
      banner: "Happy Juneteenth from Lexis Sapphire Studio! Celebrating freedom, resilience, and Black excellence in Detroit and beyond.",
      footer: "Happy Juneteenth! Freedom, pride, and progress.",
      gradient: "linear-gradient(90deg, #5c0e0e 0%, #8b1a1a 25%, #1a5c1a 50%, #1a1a8b 75%, #5c0e0e 100%)",
      glow: "rgba(139, 26, 26, 0.12)",
      window: function (y) {
        return { start: new Date(y, 5, 12), end: new Date(y, 5, 19, 23, 59, 59) };
      }
    },
    {
      id: "july-4th",
      emoji: "\uD83C\uDF86",
      falling: ["\uD83C\uDF86", "\u2B50", "\uD83C\uDF1F"],
      banner: "Happy Independence Day from Lexis Sapphire Studio! Built free, built bold, built in Detroit.",
      footer: "Happy 4th of July! Celebrating freedom and the American dream.",
      gradient: "linear-gradient(90deg, #0e2a5c 0%, #1a4a8b 25%, #c2183b 50%, #1a4a8b 75%, #0e2a5c 100%)",
      glow: "rgba(194, 24, 59, 0.12)",
      window: function (y) {
        return { start: new Date(y, 5, 27), end: new Date(y, 6, 4, 23, 59, 59) };
      }
    },
    {
      id: "labor-day",
      emoji: "\uD83D\uDCAA",
      falling: ["\u2B50", "\uD83D\uDCAA", "\uD83D\uDC4F"],
      banner: "Happy Labor Day from Lexis Sapphire Studio! Honoring every worker, builder, and dreamer.",
      footer: "Happy Labor Day! Rest well, you earned it.",
      gradient: "linear-gradient(90deg, #2e4a1e 0%, #4a6b2e 25%, #6b8e3e 50%, #4a6b2e 75%, #2e4a1e 100%)",
      glow: "rgba(107, 142, 62, 0.15)",
      window: function (y) {
        var ld = nthWeekdayOfMonth(y, 8, 1, 1);
        return { start: daysBefore(ld, 7), end: new Date(ld.getFullYear(), ld.getMonth(), ld.getDate(), 23, 59, 59) };
      }
    },
    {
      id: "halloween",
      emoji: "\uD83C\uDF83",
      falling: ["\uD83C\uDF83", "\uD83D\uDC7B", "\uD83E\uDD87"],
      banner: "Happy Halloween from Lexis Sapphire Studio! No tricks, just treats. A website so good it is scary.",
      footer: "Happy Halloween! Have a spooky, safe, and sweet night.",
      gradient: "linear-gradient(90deg, #1a0a2e 0%, #2e1a4a 25%, #e65100 50%, #2e1a4a 75%, #1a0a2e 100%)",
      glow: "rgba(230, 81, 0, 0.15)",
      window: function (y) {
        return { start: new Date(y, 9, 15), end: new Date(y, 9, 31, 23, 59, 59) };
      }
    },
    {
      id: "veterans-day",
      emoji: "\uD83C\uDF96\uFE0F",
      falling: ["\u2B50", "\u2764\uFE0F", "\uD83D\uDC99"],
      banner: "Happy Veterans Day from Lexis Sapphire Studio! Thank you to every veteran who served.",
      footer: "Thank you, veterans, for your service and sacrifice.",
      gradient: "linear-gradient(90deg, #1a1a3e 0%, #2c3e6b 25%, #8b1a1a 50%, #2c3e6b 75%, #1a1a3e 100%)",
      glow: "rgba(44, 62, 107, 0.15)",
      window: function (y) {
        return { start: new Date(y, 10, 4), end: new Date(y, 10, 11, 23, 59, 59) };
      }
    },
    {
      id: "thanksgiving",
      emoji: "\uD83C\uDF42",
      falling: ["\uD83C\uDF42", "\uD83C\uDF41", "\uD83C\uDF43"],
      banner: "Happy Thanksgiving from Lexis Sapphire Studio! We are grateful for every Detroit business we get to build for.",
      footer: "Happy Thanksgiving! Grateful for our clients, our community, and the city we call home.",
      gradient: "linear-gradient(90deg, #5c2e0e 0%, #8b4513 25%, #b5651d 50%, #8b4513 75%, #5c2e0e 100%)",
      glow: "rgba(181, 101, 29, 0.15)",
      window: function (y) {
        var tg = nthWeekdayOfMonth(y, 10, 4, 4);
        return { start: new Date(y, 10, 12), end: new Date(tg.getFullYear(), tg.getMonth(), tg.getDate(), 23, 59, 59) };
      }
    },
    {
      id: "christmas",
      emoji: "\uD83C\uDF84",
      falling: ["\u2744\uFE0F", "\u26C4", "\uD83C\uDF84"],
      banner: "Merry Christmas from Lexis Sapphire Studio! Wishing you joy, peace, and a brand new website under the tree.",
      footer: "Merry Christmas! Wishing you warmth, joy, and a wonderful new year.",
      gradient: "linear-gradient(90deg, #0b3d1e 0%, #145a32 25%, #8b1a1a 50%, #145a32 75%, #0b3d1e 100%)",
      glow: "rgba(20, 90, 50, 0.15)",
      window: function (y) {
        return { start: new Date(y, 10, 26), end: new Date(y, 11, 25, 23, 59, 59) };
      }
    }
  ];

  function currentHoliday() {
    var now = new Date();
    var year = now.getFullYear();
    // Check this year and last year (New Year window spans Dec-Jan)
    var years = [year - 1, year];
    var best = null;
    var bestStart = null;
    for (var i = 0; i < years.length; i++) {
      for (var j = 0; j < HOLIDAYS.length; j++) {
        var w = HOLIDAYS[j].window(years[i]);
        if (now >= w.start && now <= w.end) {
          // Most recently started holiday wins (Christmas over Thanksgiving on Nov 26)
          if (!best || w.start > bestStart) { best = HOLIDAYS[j]; bestStart = w.start; }
        }
      }
    }
    return best;
  }

  // --- Falling seasonal elements (leaves, snow, etc.) ---
  // Pure CSS animation on emoji characters: zero image downloads,
  // GPU-accelerated transforms only, so page speed is unaffected.
  // Respects prefers-reduced-motion and pauses when tab is hidden.
  function startFalling(h) {
    if (!h || !h.falling || !h.falling.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Fewer pieces on small screens for performance
    var isMobile = window.innerWidth < 700;
    var count = isMobile ? 10 : 16;
    var container = document.createElement("div");
    container.className = "falling-layer";
    container.setAttribute("aria-hidden", "true");
    for (var i = 0; i < count; i++) {
      var el = document.createElement("span");
      el.className = "falling-piece";
      el.textContent = h.falling[i % h.falling.length];
      // Randomize position, size, speed, and phase
      el.style.left = (Math.random() * 96 + 2) + "%";
      el.style.fontSize = (Math.random() * 10 + 14) + "px";
      el.style.opacity = (Math.random() * 0.4 + 0.5).toFixed(2);
      var duration = (Math.random() * 8 + 10).toFixed(1);
      el.style.animationDuration = duration + "s";
      // Negative delay spreads pieces across the screen on load
      el.style.animationDelay = (-Math.random() * parseFloat(duration)).toFixed(1) + "s";
      container.appendChild(el);
    }
    document.body.appendChild(container);
  }

  function applySeason() {
    var banner = document.querySelector(".seasonal-banner");
    var footer = document.querySelector(".seasonal-footer");
    var hero = document.querySelector(".hero");
    if (!banner) return;
    var h = currentHoliday();
    if (!h) {
      // No holiday right now: hide the banner and footer line
      banner.style.display = "none";
      if (footer) footer.style.display = "none";
      return;
    }
    // Banner text + colors
    banner.style.background = h.gradient;
    var text = banner.querySelector("p");
    if (text) text.textContent = h.banner;
    var leaves = banner.querySelectorAll(".seasonal-leaf");
    leaves.forEach(function (el) { el.textContent = h.emoji; });
    // Footer line
    if (footer) {
      footer.textContent = h.emoji + " " + h.footer + " " + h.emoji;
      footer.style.display = "";
    }
    // Hero warm glow
    if (hero) {
      hero.style.background =
        "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201, 162, 39, 0.12) 0%, transparent 70%)," +
        "radial-gradient(ellipse 50% 40% at 50% 100%, " + h.glow + " 0%, transparent 70%)," +
        "var(--bg)";
    }
    // Falling seasonal pieces (leaves for Thanksgiving, snow for Christmas, etc.)
    startFalling(h);
  }

  document.addEventListener("DOMContentLoaded", applySeason);
})();

document.addEventListener("DOMContentLoaded", function () {
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Lightbox: tap a work image to see it full size
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxClose = document.getElementById("lightbox-close");
  if (lightbox && lightboxImg) {
    document.querySelectorAll(".work-visual img").forEach(function (img) {
      img.addEventListener("click", function () {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });
    function closeLightbox() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    }
    lightbox.addEventListener("click", closeLightbox);
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });
  }

  // PopOut demo video: show a play button if autoplay fails, tap to play/pause
  var demoVideo = document.getElementById("popout-demo");
  var playBtn = document.getElementById("popout-play-btn");
  if (demoVideo && playBtn) {
    function syncPlayButton() {
      playBtn.hidden = !demoVideo.paused;
    }
    // Autoplay may be blocked; check after a short delay
    setTimeout(syncPlayButton, 500);
    demoVideo.addEventListener("play", syncPlayButton);
    demoVideo.addEventListener("pause", syncPlayButton);
    playBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      demoVideo.play();
    });
    demoVideo.addEventListener("click", function () {
      if (demoVideo.paused) {
        demoVideo.play();
      } else {
        demoVideo.pause();
      }
    });
  }
});

// Social share: copy link + floating share panel
document.addEventListener("DOMContentLoaded", function () {
  var toast = document.getElementById("share-toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2000);
  }
  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    done();
  }
  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }
  document.querySelectorAll(".js-copy-link").forEach(function (btn) {
    btn.addEventListener("click", function () {
      copyText(btn.getAttribute("data-url") || "https://lexissapphirestudio.com/", function () {
        showToast("Link copied!");
      });
    });
  });
  var floatWrap = document.getElementById("share-float");
  var floatToggle = document.getElementById("share-float-toggle");
  if (floatWrap && floatToggle) {
    floatToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = floatWrap.classList.toggle("open");
      floatToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!floatWrap.contains(e.target)) {
        floatWrap.classList.remove("open");
        floatToggle.setAttribute("aria-expanded", "false");
      }
    });
  }
});

// Bella chatbot: floating assistant for the Studio homepage
document.addEventListener("DOMContentLoaded", function () {
  var btn = document.getElementById("bella-btn");
  var win = document.getElementById("bella-window");
  var closeBtn = document.getElementById("bella-close");
  var messages = document.getElementById("bella-messages");
  var quick = document.getElementById("bella-quick");
  var form = document.getElementById("bella-form");
  var input = document.getElementById("bella-input");
  if (!btn || !win || !messages || !form || !input) return;

  var INTAKE = "https://lexissapphirestudio.com/intake/";
  var EMAIL = "hello@lexissapphirestudio.com";
  var PHONE_DISPLAY = "(248) 722-8198";
  var PHONE_LINK = "tel:+12487228198";
  var welcomed = false;
  var leadStep = null; // null, "name", "email", "service", "details"
  var lead = { name: "", email: "", service: "", details: "" };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Black Friday pricing on the homepage ends Nov 29, 2026 at midnight ET.
  var SALE_END = new Date("2026-11-30T05:00:00Z").getTime();
  function saleActive() { return Date.now() < SALE_END; }

  var DEFAULT_QUICK = [
    "What services do you offer?",
    "How much does a website cost?",
    "How much does an app cost?",
    "Get a free website audit",
    "Do you offer payment plans?",
    "I want to start a project",
    "Talk to a human"
  ];
  var SERVICE_QUICK = ["Website", "iOS App", "PopOut Video", "Social Media", "Care Plan"];

  function scrollBottom() {
    messages.scrollTop = messages.scrollHeight;
  }
  function addBot(html) {
    var div = document.createElement("div");
    div.className = "bella-msg bella-msg-bot";
    div.innerHTML = html;
    messages.appendChild(div);
    scrollBottom();
  }
  function addUser(text) {
    var div = document.createElement("div");
    div.className = "bella-msg bella-msg-user";
    div.textContent = text;
    messages.appendChild(div);
    scrollBottom();
  }
  function showTyping() {
    hideTyping();
    var div = document.createElement("div");
    div.className = "bella-msg bella-msg-bot bella-typing";
    div.id = "bella-typing";
    div.setAttribute("aria-hidden", "true");
    div.innerHTML = "<span></span><span></span><span></span>";
    messages.appendChild(div);
    scrollBottom();
  }
  function hideTyping() {
    var t = document.getElementById("bella-typing");
    if (t) t.remove();
  }
  function typingDelay(html) {
    if (reduceMotion) return 60;
    var text = html.replace(/<[^>]*>/g, "");
    return Math.min(1600, 450 + text.length * 5);
  }
  function botReply(html, chips) {
    showTyping();
    setTimeout(function () {
      hideTyping();
      addBot(html);
      renderQuick(chips === undefined ? DEFAULT_QUICK : chips);
    }, typingDelay(html));
  }
  function renderQuick(items) {
    quick.innerHTML = "";
    if (!items || !items.length) return;
    items.forEach(function (label) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "bella-chip";
      chip.textContent = label;
      chip.addEventListener("click", function () {
        handleUserText(label);
      });
      quick.appendChild(chip);
    });
    quick.scrollLeft = 0;
  }
  function intakeLink(text) {
    return '<a href="' + INTAKE + '" target="_blank" rel="noopener">' + (text || "intake form") + "</a>";
  }
  function emailLink() {
    return '<a href="mailto:' + EMAIL + '">' + EMAIL + "</a>";
  }
  function phoneLink() {
    return '<a href="' + PHONE_LINK + '">' + PHONE_DISPLAY + "</a>";
  }

  // Normalize: lowercase, punctuation to spaces, padded for phrase matching.
  function normalize(text) {
    return " " + text.toLowerCase().replace(/[^a-z0-9$ ]+/g, " ").replace(/\s+/g, " ").trim() + " ";
  }

  // Each intent: phrases to match, answer builder, follow-up chips.
  // Longer phrase matches score higher, so specific questions win.
  var INTENTS = [
    {
      id: "lead",
      phrases: ["start a project", "start my project", "i want to start", "get started", "begin a project", "hire you", "hire", "work with you", "book a project", "book", "quote", "sign up", "order", "buy", "start over"],
      answer: function () { return "__LEAD__"; }
    },
    {
      id: "contact",
      phrases: ["talk to a human", "human", "real person", "talk to someone", "contact", "phone number", "phone", "call you", "call", "email address", "email", "reach you", "reach risha", "speak to"],
      answer: function () {
        return "You can reach Risha directly at " + emailLink() + " or " + phoneLink() + ". Every serious inquiry gets a reply. You can also tell us about your project on the " + intakeLink() + ".";
      },
      chips: ["I want to start a project", "Get a free website audit", "What services do you offer?"]
    },
    {
      id: "payment",
      phrases: ["payment plan", "payment plans", "payment options", "pay over time", "pay monthly", "monthly payments", "klarna", "afterpay", "financing", "installment", "installments", "pay in parts", "buy now pay later", "apple pay", "google pay", "credit card", "debit card"],
      answer: function () {
        return "Yes! Payment plans are available on every service through Klarna and Afterpay, so you can split your project into smaller payments. We also accept Apple Pay, Google Pay, and all major credit and debit cards.";
      },
      chips: ["How much does a website cost?", "How much does an app cost?", "I want to start a project"]
    },
    {
      id: "sale",
      phrases: ["black friday", "sale", "deal", "deals", "discount", "promo", "coupon", "special offer", "save money"],
      answer: function () {
        if (saleActive()) {
          return "Our Black Friday sale ends tonight, Sunday, November 29 at midnight ET. Lock in 20% off any website or app with a $150 deposit (websites $1,200, apps $2,400), or get 3 PopOut Videos for $150. Payment plans are available at checkout through Klarna or Afterpay. Want me to help you start?";
        }
        return "The Black Friday sale has ended, but our Holiday Landing Page is $100 through December 31, and payment plans are available on every service. Want the details on the landing page?";
      },
      chips: ["Holiday landing page", "How much does a website cost?", "I want to start a project"]
    },
    {
      id: "landing",
      phrases: ["holiday landing", "landing page", "one page", "one pager", "single page"],
      answer: function () {
        return "Our Holiday Landing Page is $100 through December 31. It is a one page website for your business, built to turn visitors into calls and bookings. Payment plans are available. Tell us about your business on the " + intakeLink() + ".";
      },
      chips: ["How much does a full website cost?", "I want to start a project", "Talk to a human"]
    },
    {
      id: "audit",
      phrases: ["free website audit", "website audit", "audit", "review my website", "review my site", "check my website", "fix my website", "fix my site"],
      answer: function () {
        return "Our website audit is free. Risha reviews your current site, or your Google listing if you do not have a site yet, and sends back what to fix first in plain English. No charge, no obligation. Start yours on the " + intakeLink() + ".";
      },
      chips: ["I want to start a project", "How much does a website cost?", "What is the care plan?"]
    },
    {
      id: "careplan",
      phrases: ["care plan", "maintenance", "maintain my website", "maintain my site", "hosting", "updates", "backups", "security checks", "look after my site", "look after my website"],
      answer: function () {
        return "The Website Care Plan is $129 per month, cancel anytime. It covers hosting setup, security checks, backups, and small updates, plus up to 30 minutes of small edits each month. Add it to any website build, or bring a site you already have. Add it on the " + intakeLink() + ".";
      },
      chips: ["How much does a website cost?", "Get a free website audit", "I want to start a project"]
    },
    {
      id: "refresh",
      phrases: ["refresh", "redesign", "redesign my website", "redesign my site", "update my website", "update my site", "rebuild my website", "rebuild my site", "existing website", "already have a website", "already have a site", "migrate my website", "wordpress redesign", "website refresh"],
      answer: function () {
        return "Our Website Refresh starts at $2,500 and is ready in 3 to 6 weeks. We redesign your current site on WordPress or a modern platform, move your content over, and connect your tools like contact forms, online payments, event calendars, and donations. It is accessible, mobile first, easy for your team to run, and training is included. Payment plans are available. Tell us about your current site on the " + intakeLink() + ".";
      },
      chips: ["Get a free website audit", "What is the care plan?", "I want to start a project"]
    },
    {
      id: "website_cost",
      phrases: ["website cost", "website price", "cost of a website", "price of a website", "how much is a website", "how much for a website", "website", "web site", "new website", "build a website", "build my website"],
      answer: function () {
        var sale = saleActive() ? " Right now our Black Friday price is $1,200 with a $150 deposit, locked in until tonight at midnight ET." : "";
        return "Websites start at $1,500 and are ready in 2 to 4 weeks, built mobile first with booking, ordering, and contact built in." + sale + " Payment plans are available. Want to start one? Tell us about your project on the " + intakeLink() + ".";
      },
      chips: ["How long does a website take?", "What is the care plan?", "I want to start a project"]
    },
    {
      id: "app_cost",
      phrases: ["app cost", "app price", "cost of an app", "price of an app", "how much is an app", "how much for an app", "ios app", "iphone app", "mobile app", "app"],
      answer: function () {
        var sale = saleActive() ? " Right now our Black Friday price is $2,400 with a $150 deposit, locked in until tonight at midnight ET." : "";
        return "iOS apps start at $3,000 and are ready in 5 to 8 weeks, following our eight stage process from plan to launch." + sale + " Payment plans are available. Tell us about your app idea on the " + intakeLink() + ".";
      },
      chips: ["How long does an app take?", "How does the process work?", "I want to start a project"]
    },
    {
      id: "popout",
      phrases: ["popout", "pop out", "video", "videos", "reel", "reels"],
      answer: function () {
        var sale = saleActive() ? " Black Friday special: 3 PopOut Videos for $150 until tonight at midnight ET." : "";
        return "PopOut Videos are $75 for one or $110 for two. Your product breaks right out of the post, made from your real photos, delivered in 48 hours." + sale + " Want one? Tell us about it on the " + intakeLink() + ".";
      },
      chips: ["I want to start a project", "What services do you offer?", "Talk to a human"]
    },
    {
      id: "social",
      phrases: ["social media", "content pack", "posting", "manage my instagram", "manage my social", "instagram", "facebook", "tiktok", "captions", "content"],
      answer: function () {
        return "Social media management starts with a Content Pack from $45, and monthly management starts at $300 per month. Payment plans are available. Tell us about your business on the " + intakeLink() + ".";
      },
      chips: ["I want to start a project", "What services do you offer?", "Talk to a human"]
    },
    {
      id: "timeline",
      phrases: ["how long", "timeline", "how fast", "turnaround", "take to build", "delivery time", "when will it be ready", "how soon", "weeks", "deadline"],
      answer: function () {
        return "Websites are ready in 2 to 4 weeks, website refreshes in 3 to 6 weeks, iOS apps in 5 to 8 weeks, and PopOut Videos are delivered in 48 hours.";
      },
      chips: ["How much does a website cost?", "How much does an app cost?", "I want to start a project"]
    },
    {
      id: "services",
      phrases: ["what services do you offer", "what do you offer", "what do you do", "services", "offerings", "help with", "what can you build", "what can you do"],
      answer: function () {
        return "We build custom websites (from $1,500, ready in 2 to 4 weeks), website refreshes for existing sites (from $2,500, ready in 3 to 6 weeks), iOS apps (from $3,000, ready in 5 to 8 weeks), PopOut Videos ($75), and social media management (from $300 per month), plus a Website Care Plan at $129 per month. Payment plans are available on everything. What are you looking for?";
      },
      chips: ["How much does a website cost?", "How much does an app cost?", "Get a free website audit", "I want to start a project"]
    },
    {
      id: "process",
      phrases: ["how does it work", "how do we start", "process", "steps", "what happens", "how it works"],
      answer: function () {
        return "It is simple: fill out the " + intakeLink() + ", we talk through your project, then we plan, design, build, review, and launch. Websites are usually live in 2 to 4 weeks. App projects follow eight stages and run 5 to 8 weeks.";
      },
      chips: ["I want to start a project", "How much does a website cost?", "Talk to a human"]
    },
    {
      id: "work",
      phrases: ["your work", "portfolio", "examples", "samples", "see your sites", "past work", "clients"],
      answer: function () {
        return 'You can see our work right on this page in the <a href="#work">Selected Work</a> section. Every site we build is custom, designed from scratch for that client. Want something like that for your business?';
      },
      chips: ["I want to start a project", "How much does a website cost?", "Get a free website audit"]
    },
    {
      id: "refer",
      phrases: ["refer", "referral", "refer and earn", "earn"],
      answer: function () {
        return 'Yes, we have a <a href="https://lexissapphirestudio.com/refer/" target="_blank" rel="noopener">Refer and Earn</a> page. Send a business our way and earn when they become a client.';
      },
      chips: ["I want to start a project", "Talk to a human"]
    },
    {
      id: "hiring",
      phrases: ["hiring", "job", "jobs", "apply", "work for you", "work for", "career", "careers", "position", "positions", "opening", "openings"],
      answer: function () {
        return 'Yes, we are hiring contract Web Developers and Social Media Managers. See the roles on our <a href="https://lexissapphirestudio.com/careers/" target="_blank" rel="noopener">careers page</a>, and email your portfolio and resume to ' + emailLink() + " with the role in the subject line.";
      },
      chips: ["What services do you offer?", "Talk to a human"]
    },
    {
      id: "location",
      phrases: ["where are you", "located", "location", "detroit", "michigan", "remote", "local"],
      answer: function () {
        return "We are based in Detroit, Michigan and work with businesses locally and remotely.";
      },
      chips: ["What services do you offer?", "I want to start a project"]
    },
    {
      id: "greeting",
      phrases: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
      answer: function () {
        return "Hi there! Great to meet you. I can answer questions about our services, pricing, timelines, and payment plans, or help you start a project. What can I do for you?";
      },
      chips: DEFAULT_QUICK
    },
    {
      id: "thanks",
      phrases: ["thank you", "thanks", "thank"],
      answer: function () {
        return "You are welcome! Anything else I can help with?";
      },
      chips: ["I want to start a project", "Talk to a human", "What services do you offer?"]
    },
    {
      id: "bye",
      phrases: ["bye", "goodbye", "see you", "that is all", "thats all"],
      answer: function () {
        return "Thanks for stopping by! You can always reach us at " + EMAIL + ". Have a great day!";
      },
      chips: []
    }
  ];

  function matchIntent(text) {
    var t = normalize(text);
    var best = null;
    var bestScore = 0;
    INTENTS.forEach(function (intent) {
      var score = 0;
      intent.phrases.forEach(function (phrase) {
        if (t.indexOf(" " + phrase + " ") !== -1 || t.indexOf(" " + phrase) !== -1) {
          score += phrase.length;
        }
      });
      if (score > bestScore) { bestScore = score; best = intent; }
    });
    return bestScore > 0 ? best : null;
  }

  function startLead() {
    leadStep = "name";
    lead = { name: "", email: "", service: "", details: "" };
    botReply("Wonderful, let us get your project started! What is your name? You can also skip ahead and fill out the " + intakeLink() + " directly.", []);
  }

  function handleLead(text) {
    if (leadStep === "name") {
      lead.name = text;
      leadStep = "email";
      botReply("Nice to meet you, " + text + "! What email should we use to reach you?", []);
      return true;
    }
    if (leadStep === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text)) {
        botReply("That email does not look quite right. Could you double check it?", []);
        return true;
      }
      lead.email = text;
      leadStep = "service";
      botReply("Thanks! What do you need help with?", SERVICE_QUICK);
      return true;
    }
    if (leadStep === "service") {
      lead.service = text;
      leadStep = "details";
      botReply("Got it, a " + text.toLowerCase() + ". Tell me a little about your project, your business, and anything else that would help. Or tap Skip and we will cover it on the intake form.", ["Skip"]);
      return true;
    }
    if (leadStep === "details") {
      lead.details = text === "Skip" ? "" : text;
      leadStep = null;
      var summary = "Thank you, " + lead.name + "! Here is what I have:<br><br>Service: " + lead.service;
      if (lead.details) summary += "<br>Project: " + lead.details;
      var mailBody = encodeURIComponent("Name: " + lead.name + "\nEmail: " + lead.email + "\nService: " + lead.service + "\nProject: " + lead.details);
      summary += '<br><br>To finish up, send your details through the ' + intakeLink() + ' or <a href="mailto:' + EMAIL + "?subject=" + encodeURIComponent("New project inquiry") + "&body=" + mailBody + '">email us your details</a> and Risha will get back to you. Every serious inquiry gets a reply.';
      botReply(summary, ["Start over", "Talk to a human", "What services do you offer?"]);
      return true;
    }
    return false;
  }

  function handleUserText(text) {
    var clean = text.trim();
    if (!clean) return;
    addUser(clean);
    renderQuick([]);
    if (leadStep) {
      showTyping();
      setTimeout(function () { hideTyping(); handleLead(clean); }, reduceMotion ? 60 : 600);
      return;
    }
    var intent = matchIntent(clean);
    if (intent && intent.id === "lead") {
      showTyping();
      setTimeout(function () { hideTyping(); startLead(); }, reduceMotion ? 60 : 600);
      return;
    }
    if (intent) {
      botReply(intent.answer(), intent.chips);
      return;
    }
    botReply("I do not have that answer yet, but Risha will. You can email " + emailLink() + ", call " + phoneLink() + ", or fill out our " + intakeLink() + " and she will get back to you. In the meantime, I can help with pricing, timelines, payment plans, and starting a project.", DEFAULT_QUICK);
  }

  function openChat() {
    win.hidden = false;
    requestAnimationFrame(function () { win.classList.add("open"); });
    btn.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
    document.body.classList.add("bella-open");
    if (!welcomed) {
      welcomed = true;
      showTyping();
      setTimeout(function () {
        hideTyping();
        addBot("Hi! I am Bella, your Lexis Sapphire Studio assistant. How can I help you today?");
        renderQuick(DEFAULT_QUICK);
      }, reduceMotion ? 60 : 700);
    }
    setTimeout(function () { input.focus(); }, reduceMotion ? 60 : 300);
  }
  function closeChat() {
    win.classList.remove("open");
    btn.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("bella-open");
    setTimeout(function () { if (!win.classList.contains("open")) win.hidden = true; }, reduceMotion ? 0 : 250);
    btn.focus();
  }

  btn.addEventListener("click", function () {
    if (win.classList.contains("open")) { closeChat(); } else { openChat(); }
  });
  closeBtn.addEventListener("click", closeChat);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && win.classList.contains("open")) closeChat();
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value;
    input.value = "";
    handleUserText(text);
  });
});

/* ---------- How it works accordion ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var section = document.getElementById("process");
  var toggle = document.getElementById("process-toggle");
  var body = document.getElementById("process-body");
  if (!section || !toggle || !body) return;

  function openAccordion() {
    section.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    body.style.maxHeight = body.scrollHeight + "px";
  }
  function closeAccordion() {
    section.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    body.style.maxHeight = "";
  }
  function toggleAccordion() {
    if (section.classList.contains("open")) { closeAccordion(); } else { openAccordion(); }
  }

  toggle.addEventListener("click", toggleAccordion);
  toggle.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleAccordion(); }
  });

  window.addEventListener("resize", function () {
    if (section.classList.contains("open")) {
      body.style.maxHeight = body.scrollHeight + "px";
    }
  });

  var anchors = document.querySelectorAll('a[href="#process"]');
  anchors.forEach(function (a) {
    a.addEventListener("click", openAccordion);
  });
  if (window.location.hash === "#process") { openAccordion(); }
});

// Selected Work carousel: arrows, dots, and swipe-safe lightbox
document.addEventListener("DOMContentLoaded", function () {
  var track = document.querySelector(".work-grid");
  var dotsWrap = document.getElementById("work-dots");
  var prevBtn = document.getElementById("work-prev");
  var nextBtn = document.getElementById("work-next");
  if (!track || !dotsWrap) return;
  var cards = track.querySelectorAll(".work-card");
  var count = cards.length;
  if (!count) return;

  for (var i = 0; i < count; i++) {
    (function (index) {
      var dot = document.createElement("button");
      dot.className = "work-dot";
      dot.setAttribute("aria-label", "Go to work " + (index + 1));
      dot.addEventListener("click", function () {
        var max = track.scrollWidth - track.clientWidth;
        track.scrollTo({ left: max * index / (count - 1), behavior: "smooth" });
      });
      dotsWrap.appendChild(dot);
    })(i);
  }
  var dots = dotsWrap.querySelectorAll(".work-dot");

  function cardStep() {
    return cards[0].offsetWidth + 16;
  }
  function update() {
    var max = track.scrollWidth - track.clientWidth;
    var progress = max > 0 ? track.scrollLeft / max : 0;
    var active = Math.round(progress * (count - 1));
    dots.forEach(function (d, idx) { d.classList.toggle("active", idx === active); });
    if (prevBtn) prevBtn.disabled = track.scrollLeft <= 4;
    if (nextBtn) nextBtn.disabled = track.scrollLeft >= max - 4;
  }
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  if (prevBtn) prevBtn.addEventListener("click", function () {
    track.scrollBy({ left: -cardStep(), behavior: "smooth" });
  });
  if (nextBtn) nextBtn.addEventListener("click", function () {
    track.scrollBy({ left: cardStep(), behavior: "smooth" });
  });

  // Swiping the carousel must not open the lightbox
  var startX = 0, dragging = false;
  track.addEventListener("pointerdown", function (e) {
    startX = e.clientX; dragging = false;
  });
  track.addEventListener("pointermove", function (e) {
    if (Math.abs(e.clientX - startX) > 8) dragging = true;
  });
  track.addEventListener("click", function (e) {
    if (dragging) { e.preventDefault(); e.stopPropagation(); dragging = false; }
  }, true);
  update();
});
