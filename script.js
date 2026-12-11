/* ==========================================================================
   AMAN KUMAR PORTFOLIO — CONFIGURATION & INTERACTIVE LOGIC
   Edit PORTFOLIO_CONFIG below to customize contact details, projects,
   timeline entries, social links, and Ability Card skill items.
   ========================================================================== */

const PORTFOLIO_CONFIG = {
  owner: {
    name: "Aman Kumar",
    location: "India",
    education: "B.Tech Computer Science and Engineering — First Year",
    // Replace these placeholders with your real contact details anytime:
    emailPlaceholder: "your.email@example.com",
    phonePlaceholder: "+91 00000 00000"
  },

  // Social links shown in the footer (replace "#" with your actual profile URLs)
  socials: [
    { label: "GitHub", url: "#", isPlaceholder: true },
    { label: "LinkedIn", url: "#", isPlaceholder: true },
    { label: "Instagram", url: "#", isPlaceholder: true },
    { label: "YouTube", url: "#", isPlaceholder: true }
  ],

  // Hero Flip-Calendar Roles
  calendarRoles: [
    "Web Developer",
    "App Developer",
    "UI/UX Designer",
    "Graphic Designer",
    "Photographer"
  ],

  // 5 Interactive Skill Doors (hover checklist + inside-the-door room projects)
  doors: {
    web: {
      title: "Web Development",
      eyebrow: "01 // Web Developer Door",
      tagline: "RESPONSIVE INTERFACES, CONCEPTS & CAMPUS PLATFORMS",
      description:
        "Designing and coding clean, responsive web experiences and practical student-first platforms using HTML5, CSS3, JavaScript, and modern UI craft.",
      checklist: [
        "Responsive multi-device web layouts",
        "Interactive frontend architecture & motion",
        "Campus SaaS & utility platform concepts",
        "Clean semantic HTML5, CSS3 & Vanilla JS",
        "Performance-minded visual storytelling"
      ],
      projects: [
        {
          name: "PrintGo",
          tag: "Campus Membership Platform",
          summary: "Smart campus printing membership platform designed for college students to upload files, skip queues, and manage print plans.",
          highlights: [
            "Student membership & quick print-pass workflow",
            "Campus pickup queue reduction concept",
            "Clean responsive web dashboard interface"
          ]
        },
        {
          name: "KisanSmart Web Console",
          tag: "Smart Farming Concept",
          summary: "Web monitoring view concept pairing affordable agricultural sensor readings with clear actionable farm alerts.",
          highlights: [
            "Sensor telemetry & moisture trend overview",
            "Simple status alerts tailored for accessibility",
            "Built around low-cost hardware practicality"
          ]
        }
      ]
    },
    app: {
      title: "App Development",
      eyebrow: "02 // App Developer Door",
      tagline: "PRACTICAL MOBILE CONCEPTS & AI-ASSISTED FLOWS",
      description:
        "Exploring mobile application concepts focused on health, entertainment, and daily student convenience with intuitive user journeys.",
      checklist: [
        "AI-assisted fitness & habit app concepts",
        "Interactive booking & ticketing prototypes",
        "Real-time alert & sensor companion flows",
        "Mobile-first ergonomics & navigation",
        "Structured user-flow thinking"
      ],
      projects: [
        {
          name: "HomeFit",
          tag: "AI Home Fitness Application Concept",
          summary: "AI-powered home fitness application concept with guided workouts, habit tracking, daily reminders, and Indian nutrition planning.",
          highlights: [
            "Personalized no-equipment home workout routines",
            "Daily streak tracking and smart reminders",
            "Localized Indian meal & nutrition planning"
          ]
        },
        {
          name: "CineBook",
          tag: "Movie Ticket Booking Prototype",
          summary: "Movie ticket booking application prototype featuring movie discovery, theatre listings, visual seat selection, and QR tickets.",
          highlights: [
            "Curated movie discovery & showtime filtering",
            "Interactive theatre & seat-map selection",
            "Instant digital QR ticket pass generation"
          ]
        }
      ]
    },
    uiux: {
      title: "UI/UX Design",
      eyebrow: "03 // UI/UX Designer Door",
      tagline: "WIREFRAMES, INTERACTION SYSTEMS & PROTOTYPES",
      description:
        "Crafting clear visual hierarchy, tactile interactive flows, and user-centered product interfaces from initial wireframe to polished prototype.",
      checklist: [
        "User journey mapping & wireframing",
        "Component systems & typography hierarchy",
        "Interactive ticketing & onboarding flows",
        "Micro-interactions & motion prototypes",
        "Accessible contrast & responsive breakpoints"
      ],
      projects: [
        {
          name: "CineBook UX System",
          tag: "Interactive Booking Flow",
          summary: "End-to-end UX flow from browsing trailers to selecting seats and generating a scannable QR pass in minimal taps.",
          highlights: [
            "Friction-free seat tier & screen layout UI",
            "Clear visual hierarchy for showtimes",
            "Mobile-first thumb-friendly controls"
          ]
        },
        {
          name: "HomeFit Interface Concept",
          tag: "Health & Nutrition UI",
          summary: "Clean daily dashboard balancing workout timers, hydration/habit reminders, and Indian macro breakdowns.",
          highlights: [
            "Calm card hierarchy for daily workout focus",
            "Regional Indian meal card patterns",
            "Gentle reminder & progress feedback"
          ]
        }
      ]
    },
    graphic: {
      title: "Graphic Design",
      eyebrow: "04 // Graphic Designer Door",
      tagline: "VISUAL IDENTITY, POSTERS & CREATIVE DIRECTION",
      description:
        "Combining layout balance, bold typography, and color discipline to create compelling digital graphics, thumbnails, and visual concepts.",
      checklist: [
        "Editorial & poster typography layouts",
        "Product concept visual branding",
        "Social media & digital creative systems",
        "Color harmony & composition studies",
        "Visual storytelling for tech ideas"
      ],
      projects: [
        {
          name: "PrintGo Visual Identity Study",
          tag: "Brand & Campus Visuals",
          summary: "Clean campus-friendly identity study, badge system, and print-station signage concepts for the PrintGo platform.",
          highlights: [
            "Minimal geometric mark & high-contrast typography",
            "Student pass & membership tier graphics",
            "Consistent digital + campus poster style"
          ]
        },
        {
          name: "KisanSmart Field Alert Graphics",
          tag: "Iconography & Visual Clarity",
          summary: "Icon-driven visual language designed so sensor status alerts are immediately understandable at a glance.",
          highlights: [
            "High-legibility visual status indicators",
            "Color-coded soil & weather alert cards",
            "Clean iconography for mobile screens"
          ]
        }
      ]
    },
    photo: {
      title: "Photography & Video",
      eyebrow: "05 // Photographer & Video Editor Door",
      tagline: "FRAMING, LIGHT, COLOR & VIDEO PACING",
      description:
        "Capturing authentic moments through photography and shaping mood, rhythm, and narrative through thoughtful video editing.",
      checklist: [
        "Portrait & candid framing",
        "Natural light & shadow observation",
        "Video editing, cuts & visual pacing",
        "Color grading & tone consistency",
        "Visual storytelling for digital media"
      ],
      projects: [
        {
          name: "Photography Portfolio Slot",
          tag: "Ready for Your Shots",
          summary: "Add your favorite street, portrait, or campus photography series inside assets/images/ and display them right inside this room.",
          highlights: [
            "Drop images into assets/images/ anytime",
            "Clean gallery layout ready for expansion",
            "Pairs directly with your video editing reels"
          ]
        },
        {
          name: "Video Editing Showcase Slot",
          tag: "Motion & Storytelling",
          summary: "Space reserved for your short films, reels, and creative edits — link local clips or embed reels when ready.",
          highlights: [
            "Rhythm-focused cuts & sound sync",
            "Color grading & mood continuity",
            "No invented client credits — 100% yours"
          ]
        }
      ]
    }
  },

  // Quick-access project cards (Aman's 4 real concepts)
  projects: [
    {
      name: "HomeFit",
      door: "app",
      category: "AI & Fitness App Concept",
      summary: "AI-powered home fitness application concept with workouts, tracking, reminders and Indian nutrition planning."
    },
    {
      name: "CineBook",
      door: "app",
      category: "Ticket Booking Prototype",
      summary: "Movie ticket booking application prototype with movie discovery, theatre listings, seat selection and QR tickets."
    },
    {
      name: "KisanSmart",
      door: "web",
      category: "Smart Farming Concept",
      summary: "Affordable smart farming concept using sensors, data and app-based alerts."
    },
    {
      name: "PrintGo",
      door: "web",
      category: "Campus Membership Platform",
      summary: "Smart campus printing membership platform for students."
    }
  ],

  // E. My Story Timeline (Strictly truthful entries)
  timeline: [
    {
      num: "01",
      year: "2026",
      period: "Present",
      title: "B.Tech CSE Student",
      subtitle: "First Year · Computer Science and Engineering, India",
      points: [
        "Currently studying Computer Science and Engineering and developing practical skills through projects.",
        "Building strong foundations in programming, web technologies, and software problem-solving."
      ]
    },
    {
      num: "02",
      year: "2026",
      period: "Present",
      title: "Independent Creative Freelancer",
      subtitle: "Remote-first · India",
      points: [
        "Interested in web development, photography, video editing and digital creative work.",
        "Combining clean frontend execution with visual design and storytelling."
      ]
    },
    {
      num: "03",
      year: "2025",
      period: "Previous",
      title: "Personal Projects",
      subtitle: "Concept Design, Prototyping & Exploration",
      points: [
        "Building projects involving web applications, UI/UX and technology.",
        "Created product concepts including HomeFit, CineBook, KisanSmart, and PrintGo."
      ]
    }
  ],

  // F. Interactive 3D Ability Card Skills (NO invented proficiency percentages — edit labels freely)
  abilityCardSkills: [
    { name: "Web Development", value: "Core Focus", note: "HTML5, CSS3, JavaScript & responsive layouts" },
    { name: "App Development", value: "Building", note: "HomeFit & CineBook mobile concepts" },
    { name: "UI/UX Design", value: "Active", note: "Prototyping, wireframes & motion flows" },
    { name: "Photography", value: "Creative", note: "Framing, lighting & visual composition" },
    { name: "Video Editing", value: "Creative", note: "Pacing, cuts & visual storytelling" },
    { name: "Graphic Design", value: "Active", note: "Typography, layouts & brand visuals" }
  ],

  // G. Multi-Step Enquiry Currency Tiers (INR default)
  budgetTiers: {
    INR: ["Under ₹15,000", "₹15,000 – ₹45,000", "₹45,000 – ₹1.25 lakh", "₹1.25 lakh+"],
    USD: ["Under $250", "$250 – $600", "$600 – $1,500", "$1,500+"],
    GBP: ["Under £200", "£200 – £500", "£500 – £1,200", "£1,200+"]
  }
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initClocks();
  initPullCord();
  initNavigation();
  initHeroCalendar();
  initDoors();
  renderConceptsStrip();
  initTimeline();
  initAbilityCard();
  initHireModal();
  initBackToTop();
  initScrollReveals();
});

/* --------------------------------------------------------------------------
   A. Opening Loader & Entrance
   -------------------------------------------------------------------------- */
function initLoader() {
  const loader = document.getElementById("pageLoader");
  const countEl = document.getElementById("loaderCount");
  const barEl = document.getElementById("loaderBar");
  const pills = document.querySelectorAll(".loader__pill");

  const finish = () => {
    document.body.classList.remove("is-loading");
    document.body.classList.add("ready");
    if (loader) loader.classList.add("done");
    document.querySelectorAll(".hero .rv").forEach((el) => el.classList.add("is-in"));
  };

  if (!loader || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    finish();
    return;
  }

  let progress = 0;
  const duration = 1250;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const t = Math.min(1, elapsed / duration);
    progress = Math.round(t * 100);

    if (countEl) countEl.textContent = String(progress).padStart(3, "0");
    if (barEl) barEl.style.width = `${progress}%`;

    const activePill = Math.min(pills.length - 1, Math.floor(t * pills.length));
    pills.forEach((pill, i) => pill.classList.toggle("lit", i <= activePill));

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      setTimeout(finish, 240);
    }
  }

  requestAnimationFrame(step);
}

/* --------------------------------------------------------------------------
   Live Local Time (India IST)
   -------------------------------------------------------------------------- */
function initClocks() {
  const headerClock = document.getElementById("headerClock");
  const headerDate = document.getElementById("headerDate");
  const footerClock = document.getElementById("footerClock");

  const update = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    }).toLowerCase().replace(" ", "");

    const dateStr = now.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    if (headerClock) headerClock.textContent = timeStr;
    if (headerDate) headerDate.textContent = dateStr;
    if (footerClock) footerClock.textContent = timeStr;
  };

  update();
  setInterval(update, 30000);
}

/* --------------------------------------------------------------------------
   Hanging Pull-Cord Light / Dark Mode Switch
   -------------------------------------------------------------------------- */
function initPullCord() {
  const cord = document.getElementById("pullCord");
  if (!cord) return;

  const toggleMode = () => {
    cord.classList.add("pulled");
    setTimeout(() => cord.classList.remove("pulled"), 240);

    const html = document.documentElement;
    const next = html.getAttribute("data-mode") === "dark" ? "light" : "dark";

    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(() => html.setAttribute("data-mode", next));
    } else {
      html.setAttribute("data-mode", next);
    }
  };

  cord.addEventListener("click", toggleMode);
}

/* --------------------------------------------------------------------------
   B. Navigation & Full-Screen Menu Overlay
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navOverlay = document.getElementById("navOverlay");
  const menuCloseBtn = document.getElementById("menuCloseBtn");
  const navItems = document.querySelectorAll(".primary-nav .nav-item[data-nav]");

  const openMenu = () => {
    if (!navOverlay) return;
    navOverlay.hidden = false;
    menuToggle?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    menuCloseBtn?.focus();
  };

  const closeMenu = () => {
    if (!navOverlay) return;
    navOverlay.hidden = true;
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  menuToggle?.addEventListener("click", openMenu);
  menuCloseBtn?.addEventListener("click", closeMenu);
  navOverlay?.querySelectorAll("[data-close-menu], [data-menu-link]").forEach((el) => {
    el.addEventListener("click", closeMenu);
  });

  document.getElementById("menuHireBtn")?.addEventListener("click", () => {
    closeMenu();
    openHireModal();
  });

  document.getElementById("menuAbilityBtn")?.addEventListener("click", () => {
    closeMenu();
    openAbilityCard();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navOverlay && !navOverlay.hidden) closeMenu();
  });

  // Render footer social links
  const socialsHost = document.getElementById("footerSocials");
  if (socialsHost) {
    PORTFOLIO_CONFIG.socials.forEach((s) => {
      const a = document.createElement("a");
      a.href = s.url;
      a.className = "footer-social-link";
      a.textContent = s.label;
      if (s.isPlaceholder) {
        a.addEventListener("click", (e) => {
          e.preventDefault();
          showToast(`Add your ${s.label} URL inside PORTFOLIO_CONFIG in script.js.`);
        });
      } else {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      socialsHost.appendChild(a);
    });
  }

  // Active nav highlight & sticky header state
  const sections = [
    { id: "home", key: "home" },
    { id: "story", key: "story" },
    { id: "contact", key: "contact" }
  ];

  const onScroll = () => {
    header?.classList.toggle("scrolled", window.scrollY > 24);
    const y = window.scrollY + 180;
    let currentKey = "home";
    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el && y >= el.offsetTop) currentKey = sec.key;
    });
    navItems.forEach((item) => {
      item.classList.toggle("active", item.dataset.nav === currentKey);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   C. Hero 3D Flip Calendar
   -------------------------------------------------------------------------- */
function initHeroCalendar() {
  const cal = document.getElementById("heroCalendar");
  const wordEl = document.getElementById("calWord");
  const numEl = document.getElementById("calNum");
  const leafWord = document.getElementById("calLeafWord");
  const leafNum = document.getElementById("calLeafNum");
  const roles = PORTFOLIO_CONFIG.calendarRoles;
  if (!cal || !wordEl || roles.length === 0) return;

  let idx = 0;

  const flipToNext = () => {
    if (cal.classList.contains("flipping")) return;
    const prevIdx = idx;
    idx = (idx + 1) % roles.length;

    if (leafWord) leafWord.textContent = roles[prevIdx];
    if (leafNum) leafNum.textContent = `${String(prevIdx + 1).padStart(2, "0")} / ${String(roles.length).padStart(2, "0")}`;

    wordEl.textContent = roles[idx];
    if (numEl) numEl.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(roles.length).padStart(2, "0")}`;

    cal.classList.add("flipping");
    setTimeout(() => cal.classList.remove("flipping"), 560);
  };

  cal.addEventListener("click", flipToNext);
  setInterval(flipToNext, 2800);
}

/* --------------------------------------------------------------------------
   D. Interactive Wall of 5 Doors + Swipe/Drag + Work Room View
   -------------------------------------------------------------------------- */
function initDoors() {
  const wall = document.getElementById("doorsWall");
  const units = document.querySelectorAll(".unit");
  const infoPanel = document.getElementById("doorInfoPanel");
  const dinfoTitle = document.getElementById("dinfoTitle");
  const dinfoTag = document.getElementById("dinfoTag");
  const dinfoPoints = document.getElementById("dinfoPoints");
  const prevBtn = document.getElementById("doorsPrevBtn");
  const nextBtn = document.getElementById("doorsNextBtn");

  if (!wall) return;

  const showDoorInfo = (unit) => {
    const id = unit.dataset.doorId;
    const data = PORTFOLIO_CONFIG.doors[id];
    if (!data || !infoPanel) return;

    wall.classList.add("focus");
    units.forEach((u) => u.classList.toggle("on", u === unit));

    dinfoTitle.textContent = data.title;
    dinfoTag.textContent = data.tagline;
    dinfoPoints.innerHTML = "";
    data.checklist.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      dinfoPoints.appendChild(li);
    });

    const accent = getComputedStyle(unit).getPropertyValue("--dinfo-accent").trim();
    infoPanel.style.setProperty("--dinfo-accent", accent || "#1A1818");

    const rect = unit.getBoundingClientRect();
    const wallRect = wall.getBoundingClientRect();
    const spaceRight = wallRect.right - rect.right;
    if (spaceRight > 360) {
      infoPanel.style.left = `${rect.right - wallRect.left + wall.scrollLeft + 34}px`;
      infoPanel.style.right = "auto";
    } else {
      infoPanel.style.left = `${Math.max(16, rect.left - wallRect.left + wall.scrollLeft - 370)}px`;
      infoPanel.style.right = "auto";
    }
    infoPanel.classList.add("on");
  };

  const clearDoorFocus = () => {
    wall.classList.remove("focus");
    units.forEach((u) => u.classList.remove("on"));
    infoPanel?.classList.remove("on");
  };

  units.forEach((unit) => {
    const btn = unit.querySelector(".doorway");
    unit.addEventListener("mouseenter", () => showDoorInfo(unit));
    btn?.addEventListener("focus", () => showDoorInfo(unit));
    btn?.addEventListener("click", () => {
      if (wall.dataset.dragMoved === "true") return;
      openDoorRoom(unit.dataset.doorId);
    });
  });

  wall.addEventListener("mouseleave", clearDoorFocus);

  // Drag / Swipe horizontal interaction
  let isDragging = false;
  let startX = 0;
  let startScroll = 0;

  wall.addEventListener("pointerdown", (e) => {
    isDragging = true;
    wall.dataset.dragMoved = "false";
    startX = e.clientX;
    startScroll = wall.scrollLeft;
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) {
      wall.dataset.dragMoved = "true";
      wall.scrollLeft = startScroll - dx;
    }
  });

  window.addEventListener("pointerup", () => {
    if (!isDragging) return;
    isDragging = false;
    setTimeout(() => {
      wall.dataset.dragMoved = "false";
    }, 40);
  });

  prevBtn?.addEventListener("click", () => wall.scrollBy({ left: -260, behavior: "smooth" }));
  nextBtn?.addEventListener("click", () => wall.scrollBy({ left: 260, behavior: "smooth" }));

  // Global triggers for opening any door from nav / footer / concepts
  document.querySelectorAll("[data-open-door]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      document.getElementById("navOverlay")?.setAttribute("hidden", "");
      document.body.style.overflow = "";
      openDoorRoom(trigger.dataset.openDoor);
    });
  });
}

function openDoorRoom(doorId) {
  const room = document.getElementById("doorRoom");
  const data = PORTFOLIO_CONFIG.doors[doorId];
  if (!room || !data) return;

  document.getElementById("roomEyebrow").textContent = data.eyebrow;
  document.getElementById("roomTitle").textContent = data.title;
  document.getElementById("roomDesc").textContent = data.description;

  const projectsHost = document.getElementById("roomProjects");
  projectsHost.innerHTML = "";
  data.projects.forEach((proj) => {
    const card = document.createElement("article");
    card.className = "room-card";
    const listHtml = proj.highlights.map((h) => `<li>${h}</li>`).join("");
    card.innerHTML = `
      <span class="room-card__tag">${proj.tag}</span>
      <h3>${proj.name}</h3>
      <p>${proj.summary}</p>
      <ul class="room-card__highlights">${listHtml}</ul>
    `;
    projectsHost.appendChild(card);
  });

  const switcher = document.getElementById("roomSwitcher");
  switcher.innerHTML = "";
  Object.entries(PORTFOLIO_CONFIG.doors).forEach(([key, item]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `room-switch-pill ${key === doorId ? "active" : ""}`;
    btn.textContent = item.title;
    btn.addEventListener("click", () => openDoorRoom(key));
    switcher.appendChild(btn);
  });

  room.hidden = false;
  room.classList.add("entering");
  document.body.style.overflow = "hidden";
  setTimeout(() => room.classList.remove("entering"), 650);
}

document.getElementById("backToDoorsBtn")?.addEventListener("click", () => {
  const room = document.getElementById("doorRoom");
  if (room) room.hidden = true;
  document.body.style.overflow = "";
});

document.getElementById("roomHireBtn")?.addEventListener("click", () => {
  const room = document.getElementById("doorRoom");
  if (room) room.hidden = true;
  openHireModal();
});

function renderConceptsStrip() {
  const host = document.getElementById("conceptsGrid");
  if (!host) return;
  host.innerHTML = "";

  PORTFOLIO_CONFIG.projects.forEach((proj, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "concept-card";
    btn.innerHTML = `
      <div class="concept-card__top">
        <span>0${i + 1}</span>
        <span>${proj.category}</span>
      </div>
      <h3>${proj.name}</h3>
      <p>${proj.summary}</p>
    `;
    btn.addEventListener("click", () => openDoorRoom(proj.door));
    host.appendChild(btn);
  });
}

/* --------------------------------------------------------------------------
   E. My Story — Interactive Odometer Timeline
   -------------------------------------------------------------------------- */
function initTimeline() {
  const rail = document.getElementById("storyRail");
  const dot = document.getElementById("storyDot");
  const yearWrap = document.getElementById("storyYear");
  const dateEl = document.getElementById("storyActiveDate");
  const counterEl = document.getElementById("storyCounter");
  const barFill = document.getElementById("storyBarFill");
  const prevBtn = document.getElementById("storyPrevBtn");
  const nextBtn = document.getElementById("storyNextBtn");

  const entries = PORTFOLIO_CONFIG.timeline;
  if (!rail || entries.length === 0) return;

  entries.forEach((entry, i) => {
    const art = document.createElement("article");
    art.className = `story-entry ${i === 0 ? "active" : ""}`;
    art.dataset.index = String(i);
    const pts = entry.points.map((p) => `<li>${p}</li>`).join("");
    art.innerHTML = `
      <div class="story-entry__top">
        <span class="story-entry__num">${entry.num}</span>
        <span>${entry.period}</span>
      </div>
      <h3>${entry.title}</h3>
      <p class="story-entry__sub">${entry.subtitle}</p>
      <ul class="story-entry__points">${pts}</ul>
    `;
    art.addEventListener("click", () => setActiveEntry(i, true));
    rail.appendChild(art);
  });

  const entryEls = rail.querySelectorAll(".story-entry");
  const digitCols = yearWrap ? yearWrap.querySelectorAll(".dg__c") : [];
  let activeIndex = 0;

  function setActiveEntry(index, scrollIntoView = false) {
    activeIndex = Math.max(0, Math.min(entries.length - 1, index));
    const current = entries[activeIndex];

    entryEls.forEach((el, i) => el.classList.toggle("active", i === activeIndex));

    const yearDigits = current.year.split("");
    digitCols.forEach((col, i) => {
      col.style.setProperty("--d", yearDigits[i] || "0");
    });

    if (dateEl) dateEl.textContent = `${current.period.toUpperCase()} — ${current.title.toUpperCase()}`;
    if (counterEl) {
      counterEl.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(entries.length).padStart(2, "0")}`;
    }
    if (barFill) {
      barFill.style.width = `${((activeIndex + 1) / entries.length) * 100}%`;
    }

    if (dot && entryEls[activeIndex]) {
      const top = entryEls[activeIndex].offsetTop + 26;
      dot.style.top = `${top}px`;
    }

    if (prevBtn) prevBtn.disabled = activeIndex === 0;
    if (nextBtn) nextBtn.disabled = activeIndex === entries.length - 1;

    if (scrollIntoView && entryEls[activeIndex]) {
      entryEls[activeIndex].scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  prevBtn?.addEventListener("click", () => setActiveEntry(activeIndex - 1, true));
  nextBtn?.addEventListener("click", () => setActiveEntry(activeIndex + 1, true));

  // Sync on scroll
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (items) => {
        items.forEach((item) => {
          if (item.isIntersecting) {
            setActiveEntry(Number(item.target.dataset.index || 0), false);
          }
        });
      },
      { rootMargin: "-38% 0px -38% 0px" }
    );
    entryEls.forEach((el) => obs.observe(el));
  }

  setActiveEntry(0, false);
}

/* --------------------------------------------------------------------------
   F. Interactive 3D Ability Card (Tilt, Drag, Flip, Close)
   -------------------------------------------------------------------------- */
function initAbilityCard() {
  const overlay = document.getElementById("abilityOverlay");
  const openBtn = document.getElementById("openAbilityCardBtn");
  const footerOpenBtn = document.getElementById("footerAbilityBtn");
  const closeBtn = document.getElementById("abilityCloseBtn");
  const loader = document.getElementById("abilityLoader");
  const stage = document.getElementById("abilityStage");
  const card = document.getElementById("abilityCard");
  const skillsList = document.getElementById("abilitySkillsList");

  if (!overlay || !card) return;

  // Populate back-of-card skills from config
  if (skillsList) {
    skillsList.innerHTML = "";
    PORTFOLIO_CONFIG.abilityCardSkills.forEach((skill) => {
      const li = document.createElement("li");
      li.className = "hc__skill-row";
      li.innerHTML = `
        <div class="hc__skill-top">
          <span>${skill.name}</span>
          <span class="hc__skill-val">${skill.value}</span>
        </div>
        <p class="hc__skill-note">${skill.note}</p>
      `;
      skillsList.appendChild(li);
    });
  }

  window.openAbilityCard = () => {
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    if (loader) loader.hidden = false;
    if (stage) stage.hidden = true;
    card.classList.remove("is-flipped");

    setTimeout(() => {
      if (loader) loader.hidden = true;
      if (stage) stage.hidden = false;
      closeBtn?.focus();
    }, 450);
  };

  const closeCard = () => {
    overlay.hidden = true;
    document.body.style.overflow = "";
    card.style.transform = "";
  };

  openBtn?.addEventListener("click", window.openAbilityCard);
  footerOpenBtn?.addEventListener("click", window.openAbilityCard);
  closeBtn?.addEventListener("click", closeCard);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeCard();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) closeCard();
  });

  // Pointer Tilt + Drag + Tap-to-Flip
  let dragging = false;
  let moved = false;
  let startX = 0;
  let startY = 0;

  const setTilt = (rx, ry, gx, gy) => {
    card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    card.style.setProperty("--gx", `${gx}%`);
    card.style.setProperty("--gy", `${gy}%`);
  };

  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    if (dragging) {
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 6) moved = true;
      setTilt(Math.max(-22, Math.min(22, -dy * 0.14)), Math.max(-28, Math.min(28, dx * 0.16)), px * 100, py * 100);
      return;
    }

    const rx = (0.5 - py) * 18;
    const ry = (px - 0.5) * 22;
    setTilt(rx, ry, px * 100, py * 100);
  });

  card.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
  });

  window.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    if (!moved) {
      card.classList.toggle("is-flipped");
    }
    setTilt(0, 0, 50, 50);
  });

  card.addEventListener("pointerleave", () => {
    if (!dragging) setTilt(0, 0, 50, 50);
  });

  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.classList.toggle("is-flipped");
    }
  });
}

/* --------------------------------------------------------------------------
   G. Multi-Step Hire Me Enquiry Modal
   -------------------------------------------------------------------------- */
function initHireModal() {
  const modal = document.getElementById("hireModal");
  const closeBtn = document.getElementById("hireCloseBtn");
  const formWrap = document.getElementById("hireFormWrap");
  const successWrap = document.getElementById("hireSuccess");
  const form = document.getElementById("hireForm");
  const steps = form ? Array.from(form.querySelectorAll(".qz")) : [];
  const stepLabel = document.getElementById("qzStepLabel");
  const progressBar = document.getElementById("qzProgressBar");
  const prevBtn = document.getElementById("qzPrevBtn");
  const nextBtn = document.getElementById("qzNextBtn");
  const nextLabel = document.getElementById("qzNextLabel");
  const replyNote = document.getElementById("qzReplyNote");
  const errorEl = document.getElementById("qzError");
  const budgetHost = document.getElementById("budgetOptions");
  const currencyBtns = document.querySelectorAll(".currency-btn");

  if (!modal || steps.length === 0) return;

  let currentStep = 1;
  let currency = "INR";

  const renderBudgets = () => {
    if (!budgetHost) return;
    const tiers = PORTFOLIO_CONFIG.budgetTiers[currency] || PORTFOLIO_CONFIG.budgetTiers.INR;
    budgetHost.innerHTML = "";
    tiers.forEach((tier) => {
      const lbl = document.createElement("label");
      lbl.className = "qc";
      lbl.innerHTML = `<input type="radio" name="budget" value="${tier} (${currency})" /><span>${tier}</span>`;
      budgetHost.appendChild(lbl);
    });
  };

  currencyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currencyBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currency = btn.dataset.currency || "INR";
      renderBudgets();
    });
  });

  renderBudgets();

  const updateStepUI = () => {
    steps.forEach((fs) => {
      fs.hidden = Number(fs.dataset.step) !== currentStep;
    });

    if (stepLabel) stepLabel.textContent = `${currentStep} of ${steps.length}`;
    if (progressBar) progressBar.style.width = `${(currentStep / steps.length) * 100}%`;
    if (prevBtn) prevBtn.hidden = currentStep === 1;
    if (replyNote) replyNote.hidden = currentStep !== 1;
    if (nextLabel) nextLabel.textContent = currentStep === steps.length ? "Send enquiry" : "Next";
    if (errorEl) errorEl.textContent = "";
  };

  const validateCurrentStep = () => {
    const fs = steps[currentStep - 1];
    if (currentStep < 5) {
      const checked = fs.querySelector('input[type="radio"]:checked');
      if (!checked) {
        errorEl.textContent = "Please choose an option to continue.";
        return false;
      }
      return true;
    }

    const name = document.getElementById("qName").value.trim();
    const email = document.getElementById("qEmail").value.trim();
    const notes = document.getElementById("qNotes").value.trim();

    if (!name || !email || !notes || !email.includes("@")) {
      errorEl.textContent = "Please enter your name, a valid email address, and brief project notes.";
      return false;
    }
    return true;
  };

  const showConfirmation = () => {
    const data = new FormData(form);
    const summaryText = [
      `Need: ${data.get("need")}`,
      `Budget: ${data.get("budget")}`,
      `Start: ${data.get("timeline")}`,
      `For: ${data.get("clientType")}`,
      `Name: ${data.get("clientName")}`,
      `Email: ${data.get("clientEmail")}`,
      `Phone: ${data.get("clientPhone") || "Not provided"}`,
      `Notes: ${data.get("clientNotes")}`
    ].join("\n");

    document.getElementById("successName").textContent = String(data.get("clientName") || "there");
    document.getElementById("successSummary").innerHTML = summaryText.replace(/\n/g, "<br>");

    const recipient = PORTFOLIO_CONFIG.owner.emailPlaceholder;
    const mailtoHref = `mailto:${recipient}?subject=${encodeURIComponent(
      `Portfolio Enquiry from ${data.get("clientName")}`
    )}&body=${encodeURIComponent(summaryText)}`;

    const mailLink = document.getElementById("mailtoSendLink");
    if (mailLink) mailLink.href = mailtoHref;

    document.getElementById("copySummaryBtn")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(summaryText);
        showToast("Enquiry summary copied to clipboard!");
      } catch {
        showToast("Unable to copy automatically.");
      }
    }, { once: true });

    formWrap.hidden = true;
    successWrap.hidden = false;
  };

  window.openHireModal = () => {
    currentStep = 1;
    formWrap.hidden = false;
    successWrap.hidden = true;
    updateStepUI();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-hire]").forEach((btn) => {
    btn.addEventListener("click", window.openHireModal);
  });

  closeBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  prevBtn?.addEventListener("click", () => {
    if (currentStep > 1) {
      currentStep -= 1;
      updateStepUI();
    }
  });

  nextBtn?.addEventListener("click", () => {
    if (!validateCurrentStep()) return;
    if (currentStep < steps.length) {
      currentStep += 1;
      updateStepUI();
    } else {
      showConfirmation();
    }
  });

  document.getElementById("resetEnquiryBtn")?.addEventListener("click", () => {
    form.reset();
    renderBudgets();
    currentStep = 1;
    formWrap.hidden = false;
    successWrap.hidden = true;
    updateStepUI();
  });
}

/* --------------------------------------------------------------------------
   H. Back to Top & Scroll Progress Ring
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const floatBtn = document.getElementById("floatTopBtn");
  const footerBtn = document.getElementById("footerTopBtn");
  const arc = document.getElementById("floatTopArc");

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  floatBtn?.addEventListener("click", scrollTop);
  footerBtn?.addEventListener("click", scrollTop);

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    floatBtn?.classList.toggle("visible", window.scrollY > 360);
    if (arc) {
      arc.style.strokeDashoffset = String(126 - 126 * ratio);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   Scroll Reveals (GSAP ScrollTrigger if loaded + IntersectionObserver fallback)
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  const targets = document.querySelectorAll(".rv");

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    targets.forEach((el) => {
      if (el.closest(".hero")) return;
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: () => el.classList.add("is-in")
      });
    });
    return;
  }

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => {
      if (!el.closest(".hero")) obs.observe(el);
    });
  } else {
    targets.forEach((el) => el.classList.add("is-in"));
  }
}

/* --------------------------------------------------------------------------
   Toast Helper
   -------------------------------------------------------------------------- */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}
