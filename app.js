(() => {
  "use strict";

  /* --------------------------------------------------------------------------
     Data grounded directly in Devansh Saini's resume (devansh_resume_v2.pdf)
     -------------------------------------------------------------------------- */
  const TYPED_LINES = [
    "Backend — FastAPI, REST APIs, JWT & API-key auth, rate limiting",
    "AI / LLM — LangGraph, LangChain, OpenRouter, prompt versioning",
    "Async — Inngest jobs, HTTP 202 status tracking, cron scheduling",
    "Data — PostgreSQL, Docker Compose, Pydantic, Playwright PDFs",
    "Foundations — Python, C++, SQL, DSA, OOP, DBMS"
  ];

  const PROJECTS = [
    {
      id: "code-review-agent",
      title: "AI Code Review Agent",
      shortLabel: "AI Code Review",
      status: "In progress",
      statusBadge: "IN PROGRESS",
      isWip: true,
      context: "Personal project",
      subtitle: "Autonomous PR bug & security review with human approval",
      image: "./assets/proj-agent.jpg",
      repoLabel: "github.com/DEVANSH1-svd/ai-code-review-agent",
      github: "https://github.com/DEVANSH1-svd/ai-code-review-agent",
      stackLabel: "Planned stack",
      stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "Docker Compose", "GitHub API"],
      description:
        "Developing an agent designed to review GitHub pull requests for bugs and security issues, enforcing human approval before any review comments are posted back to the repository.",
      highlights: [
        "LangGraph workflow that analyses code diffs and structures findings",
        "Dedicated verification pass evaluates each candidate finding before surfacing it",
        "Human-in-the-loop approval gate prevents noisy or false-positive PR comments"
      ],
      arch: [
        {
          step: "01",
          title: "PR Webhook",
          tech: "GitHub API",
          detail: "Ingests pull request events and fetches changed file diffs for targeted inspection."
        },
        {
          step: "02",
          title: "Diff Analyzer",
          tech: "LangGraph",
          detail: "Traverses changed hunks inside a stateful graph to flag candidate bugs and security issues."
        },
        {
          step: "03",
          title: "Verifier Node",
          tech: "LLM Check",
          detail: "Cross-checks each finding against surrounding code context to prune low-confidence alerts."
        },
        {
          step: "04",
          title: "Approval Gate",
          tech: "Human-in-Loop",
          detail: "Holds verified comments in PostgreSQL until a developer approves posting to GitHub."
        }
      ]
    },
    {
      id: "widget-platform",
      title: "Embeddable Widget & Lead-Capture Platform",
      shortLabel: "Widget Platform",
      status: "Completed",
      statusBadge: "CAPSTONE",
      isWip: false,
      context: "FlyRank Capstone",
      subtitle: "Multi-tenant backend with hashed API keys & token-bucket limiting",
      image: "./assets/proj-widget.jpg",
      repoLabel: "github.com/DEVANSH1-svd/flyrank-capstone-widgetplatform",
      github: "https://github.com/DEVANSH1-svd/flyrank-capstone-widgetplatform",
      stackLabel: "Stack",
      stack: ["Python", "FastAPI", "PostgreSQL", "Docker Compose", "pytest"],
      description:
        "A hardened multi-tenant lead-capture backend engineered for safe public embedding across customer websites, with strict tenant isolation, abuse protection, and background email alerts.",
      highlights: [
        "Hashed per-tenant API-key authentication guaranteeing strict tenant isolation",
        "Public submission endpoint secured with CORS, size limits, honeypot spam check, and idempotency",
        "Custom token-bucket rate limiter paired with retried background email notifications and alert logging"
      ],
      arch: [
        {
          step: "01",
          title: "Public Edge",
          tech: "CORS + Limits",
          detail: "Validates allowed origins, enforces payload size caps, and rejects bots via a honeypot field."
        },
        {
          step: "02",
          title: "Rate Limiter",
          tech: "Token Bucket",
          detail: "Custom per-tenant token bucket throttles burst traffic with predictable HTTP 429 responses."
        },
        {
          step: "03",
          title: "Tenant Auth",
          tech: "Hashed Keys",
          detail: "Matches hashed API keys against PostgreSQL records to enforce strict tenant isolation."
        },
        {
          step: "04",
          title: "Idempotent Sink",
          tech: "Email + Alerts",
          detail: "Deduplicates submissions and triggers background email notifications with retries and alert logs."
        }
      ]
    },
    {
      id: "taskforge",
      title: "TaskForge: AI-Enriched Task Management API",
      shortLabel: "TaskForge API",
      status: "Completed",
      statusBadge: "SHIPPED",
      isWip: false,
      context: "FlyRank.ai / Independent",
      subtitle: "RESTful CRUD API, Supabase JWT auth & resilient web scraping",
      image: "./assets/proj-taskforge.jpg",
      repoLabel: "github.com/DEVANSH1-svd/Internship",
      github: "https://github.com/DEVANSH1-svd/Internship",
      stackLabel: "Stack",
      stack: ["Python", "FastAPI", "PostgreSQL", "Docker Compose", "Supabase", "OpenRouter"],
      description:
        "Individually built RESTful CRUD API evolving from in-memory operations into a containerized PostgreSQL backend protected by Supabase JWT auth, feeding scraped content into a validated LLM enrichment pipeline.",
      highlights: [
        "FastAPI endpoints protected by Supabase JWT authentication via dependency injection",
        "Web scraper built with retry logic, encoding handling, and Pydantic schema validation",
        "Structured data flow feeding downstream OpenRouter LLM enrichment and PDF reporting"
      ],
      arch: [
        {
          step: "01",
          title: "Auth Guard",
          tech: "Supabase JWT",
          detail: "FastAPI dependency injection validates Supabase JWT tokens on every protected route."
        },
        {
          step: "02",
          title: "Scraper Layer",
          tech: "Retry + Encode",
          detail: "Fetches external pages with retries, safe character encoding handling, and Pydantic parsing."
        },
        {
          step: "03",
          title: "LLM Pipeline",
          tech: "OpenRouter",
          detail: "Versioned prompts enrich task metadata with strict schema validation, repair, and cost logs."
        },
        {
          step: "04",
          title: "Store & Jobs",
          tech: "Postgres / PDF",
          detail: "Persists records in PostgreSQL on Docker Compose with async Inngest tasks and PDF exports."
        }
      ]
    }
  ];

  const SKILL_GROUPS = [
    {
      name: "Languages",
      color: "var(--accent)",
      items: ["Python", "C++", "SQL"]
    },
    {
      name: "Backend",
      color: "var(--amber)",
      items: [
        "FastAPI",
        "REST API Design",
        "JWT & API-Key Auth",
        "Input Validation",
        "Error Handling",
        "Rate Limiting",
        "Idempotent APIs",
        "Background Jobs",
        "Web Scraping"
      ]
    },
    {
      name: "AI / LLM",
      color: "var(--ice)",
      items: [
        "LLMs",
        "LangChain",
        "LangGraph",
        "OpenAI SDK (OpenRouter)",
        "Prompt Engineering",
        "Prompt Versioning",
        "LLM Output Validation",
        "Cost Logging"
      ]
    },
    {
      name: "Databases & Tools",
      color: "var(--accent)",
      items: [
        "PostgreSQL",
        "SQLite",
        "Docker",
        "Docker Compose",
        "Git",
        "GitHub",
        "Playwright",
        "Inngest",
        "curl"
      ]
    },
    {
      name: "Libraries",
      color: "var(--amber)",
      items: ["Pydantic", "Jinja2", "pytest"]
    },
    {
      name: "CS Fundamentals",
      color: "var(--ice)",
      items: ["Data Structures & Algorithms", "OOP", "DBMS"]
    }
  ];

  const EXPERIENCE = [
    {
      role: "Backend AI Engineering Intern",
      company: "FlyRank.ai",
      period: "Jul 2026 – Nov 2026",
      shortDate: "JUL – NOV 2026",
      bullets: [
        "Developed the TaskForge FastAPI backend, evolving it from in-memory CRUD to PostgreSQL on Docker Compose with Supabase JWT authentication, web scraping, and an AI workflow builder.",
        "Built an LLM enrichment pipeline (OpenRouter, OpenAI SDK) with prompt versioning, Pydantic schema validation, repair-and-retry, quarantine logging, and cost tracking.",
        "Delivered an idempotent PDF report service (SQL aggregation, Jinja2, Playwright) and Inngest background jobs with HTTP 202 responses, status tracking, retries, and cron scheduling."
      ]
    },
    {
      role: "Software Engineering Intern",
      company: "Visao Solutions",
      period: "Jun 2026 – Jul 2026",
      shortDate: "JUN – JUL 2026",
      bullets: [
        "Debugged Python code, identifying and resolving runtime and logic errors collaboratively as part of the engineering team.",
        "Tested code systematically to verify expected behavior and catch defects before release."
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     Helpers
     -------------------------------------------------------------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const toastEl = $("#toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-open"), 2200);
  }

  function nowTime() {
    const d = new Date();
    return d.toTimeString().slice(0, 8);
  }

  function appendLog(container, text, cls = "") {
    const row = document.createElement("div");
    row.className = "log-line";
    const ts = document.createElement("span");
    ts.className = "log-time";
    ts.textContent = nowTime();
    const body = document.createElement("span");
    if (cls) body.className = cls;
    body.textContent = text;
    row.append(ts, body);
    container.prepend(row);
    while (container.children.length > 36) {
      container.lastChild.remove();
    }
  }

  /* --------------------------------------------------------------------------
     Preloader
     -------------------------------------------------------------------------- */
  const preloader = $("#preloader");
  function dismissPreloader() {
    if (!preloader || preloader.classList.contains("is-done")) return;
    preloader.classList.add("is-done");
    setTimeout(() => preloader.remove(), 600);
  }
  preloader?.addEventListener("click", dismissPreloader);
  window.addEventListener("load", () => setTimeout(dismissPreloader, 750));
  setTimeout(dismissPreloader, 1400);

  /* --------------------------------------------------------------------------
     Theme Toggle
     -------------------------------------------------------------------------- */
  const htmlEl = document.documentElement;
  const themeToggle = $("#themeToggle");
  const metaTheme = $('meta[name="theme-color"]');

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("ds-theme", theme);
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#070a0d" : "#f3f6f8");
  }

  const savedTheme = localStorage.getItem("ds-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  }

  function toggleTheme() {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(`Switched to ${next} mode`);
  }
  themeToggle?.addEventListener("click", toggleTheme);

  /* --------------------------------------------------------------------------
     Custom Pointer Halo (desktop fine pointer)
     -------------------------------------------------------------------------- */
  const cursorHalo = $("#cursorHalo");
  if (cursorHalo && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let hx = -100, hy = -100, tx = -100, ty = -100;
    window.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      cursorHalo.classList.add("is-visible");
    });
    window.addEventListener("pointerleave", () => cursorHalo.classList.remove("is-visible"));

    const hoverTargets = "a, button, input, [role='tab'], .exp-card:not(.is-active)";
    document.addEventListener("pointerover", (e) => {
      cursorHalo.classList.toggle("is-hover", Boolean(e.target.closest(hoverTargets)));
    });

    (function animateHalo() {
      hx += (tx - hx) * 0.2;
      hy += (ty - hy) * 0.2;
      const size = cursorHalo.classList.contains("is-hover") ? 24 : 14;
      cursorHalo.style.transform = `translate3d(${hx - size}px, ${hy - size}px, 0)`;
      requestAnimationFrame(animateHalo);
    })();
  }

  /* --------------------------------------------------------------------------
     Mobile Drawer
     -------------------------------------------------------------------------- */
  const mobileBtn = $("#mobileMenuBtn");
  const mobileDrawer = $("#mobileDrawer");

  function setDrawer(open) {
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileBtn.setAttribute("aria-expanded", String(open));
  }

  mobileBtn?.addEventListener("click", () => {
    setDrawer(!mobileDrawer.classList.contains("is-open"));
  });
  $$("#mobileDrawer a").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  /* --------------------------------------------------------------------------
     Scroll Rail, Active Nav Spy & Section Reveal
     -------------------------------------------------------------------------- */
  const scrollRail = $("#scrollRail");
  const navLinks = $$(".primary-nav a[data-nav]");
  const trackedSections = navLinks.map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    scrollRail.style.width = `${Math.min(100, (window.scrollY / maxScroll) * 100)}%`;

    const spyY = window.scrollY + window.innerHeight * 0.28;
    let activeId = "";
    for (const sec of trackedSections) {
      if (sec.offsetTop <= spyY) activeId = sec.id;
    }
    navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === activeId));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  /* --------------------------------------------------------------------------
     Hero Typing Readout & Subtle Artifact Parallax
     -------------------------------------------------------------------------- */
  const typedText = $("#typedText");
  if (typedText && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let lineIdx = 0;
    let charIdx = TYPED_LINES[0].length;
    let deleting = true;

    function tickType() {
      const line = TYPED_LINES[lineIdx];
      if (deleting) {
        charIdx--;
        typedText.textContent = line.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          lineIdx = (lineIdx + 1) % TYPED_LINES.length;
          return setTimeout(tickType, 320);
        }
        return setTimeout(tickType, 22);
      } else {
        charIdx++;
        typedText.textContent = line.slice(0, charIdx);
        if (charIdx === line.length) {
          deleting = true;
          return setTimeout(tickType, 2400);
        }
        return setTimeout(tickType, 36);
      }
    }
    setTimeout(tickType, 2000);
  }

  const heroArtifact = $("#heroArtifact");
  const heroSection = $("#hero");
  if (heroArtifact && heroSection && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    heroSection.addEventListener("pointermove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      heroArtifact.style.transform = `perspective(900px) rotateY(${nx * 6}deg) rotateX(${-ny * 6}deg) translate3d(${nx * 8}px, ${ny * 6}px, 0)`;
    });
    heroSection.addEventListener("pointerleave", () => {
      heroArtifact.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
  }

  /* --------------------------------------------------------------------------
     03. Selected Work Showcase Deck
     -------------------------------------------------------------------------- */
  const deckTabs = $("#deckTabs");
  const workDeck = $("#workDeck");
  const modeVisualBtn = $("#modeVisualBtn");
  const modeArchBtn = $("#modeArchBtn");
  const stageVisual = $("#stageVisual");
  const stageArch = $("#stageArch");
  const stageLabel = $("#stageLabel");
  const archFlow = $("#archFlow");
  const archInspectorText = $("#archInspectorText");

  let currentProject = 0;
  let stageMode = "visual";

  function setStageMode(mode) {
    stageMode = mode;
    const isVisual = mode === "visual";
    modeVisualBtn.classList.toggle("is-active", isVisual);
    modeVisualBtn.setAttribute("aria-selected", String(isVisual));
    modeArchBtn.classList.toggle("is-active", !isVisual);
    modeArchBtn.setAttribute("aria-selected", String(!isVisual));
    stageVisual.classList.toggle("is-active", isVisual);
    stageArch.classList.toggle("is-active", !isVisual);
    stageLabel.textContent = isVisual ? "System visual" : "Interactive flow";
    $("#toggleArchQuick").textContent = isVisual ? "Inspect flow" : "Show visual";
  }

  function renderProject(index) {
    currentProject = (index + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[currentProject];

    // Tabs
    $$(".deck-tab", deckTabs).forEach((btn, i) => {
      btn.classList.toggle("is-active", i === currentProject);
      btn.setAttribute("aria-selected", String(i === currentProject));
    });

    // Visual (cross-fade preloaded slides)
    $$(".project-slide-img").forEach((img, i) => {
      img.classList.toggle("is-active", i === currentProject);
    });
    const badge = $("#projectStatusBadge");
    badge.textContent = p.statusBadge;
    badge.classList.toggle("is-wip", p.isWip);
    $("#projectRepoLabel").textContent = p.repoLabel;

    // Architecture Flow
    archFlow.innerHTML = "";
    p.arch.forEach((node, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `arch-node${i === 0 ? " is-active" : ""}`;
      btn.innerHTML = `
        <span class="arch-node-step">${node.step}</span>
        <span class="arch-node-title">${node.title}</span>
        <span class="arch-node-tech">${node.tech}</span>
      `;
      btn.addEventListener("click", () => {
        $$(".arch-node", archFlow).forEach((n) => n.classList.remove("is-active"));
        btn.classList.add("is-active");
        archInspectorText.textContent = `${node.title} (${node.tech}) — ${node.detail}`;
      });
      archFlow.appendChild(btn);
    });
    const first = p.arch[0];
    archInspectorText.textContent = `${first.title} (${first.tech}) — ${first.detail}`;

    // Right Details
    const dot = $("#projectStatusDot");
    dot.classList.toggle("is-wip", p.isWip);
    $("#projectStatusText").textContent = p.status;
    $("#projectContext").textContent = p.context;
    $("#projectTitle").textContent = p.title;
    $("#projectSubtitle").textContent = p.subtitle;
    $("#projectDescription").textContent = p.description;

    const hl = $("#projectHighlights");
    hl.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");

    $("#projectStackLabel").textContent = p.stackLabel;
    $("#projectStack").innerHTML = p.stack.map((s) => `<span class="tag-chip">${s}</span>`).join("");

    const gh = $("#projectGithubLink");
    gh.href = p.github;

    // Counter & Progress
    const numStr = String(currentProject + 1).padStart(2, "0");
    const totalStr = String(PROJECTS.length).padStart(2, "0");
    $("#workCounter").textContent = `${numStr} / ${totalStr}`;
    $("#workProgressFill").style.width = `${((currentProject + 1) / PROJECTS.length) * 100}%`;
  }

  PROJECTS.forEach((p, idx) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "deck-tab";
    tab.setAttribute("role", "tab");
    tab.textContent = `0${idx + 1} · ${p.shortLabel}`;
    tab.addEventListener("click", () => renderProject(idx));
    deckTabs.appendChild(tab);
  });

  modeVisualBtn.addEventListener("click", () => setStageMode("visual"));
  modeArchBtn.addEventListener("click", () => setStageMode("arch"));
  $("#toggleArchQuick").addEventListener("click", () => {
    setStageMode(stageMode === "visual" ? "arch" : "visual");
  });
  $("#workPrev").addEventListener("click", () => renderProject(currentProject - 1));
  $("#workNext").addEventListener("click", () => renderProject(currentProject + 1));
  workDeck.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") renderProject(currentProject - 1);
    if (e.key === "ArrowRight") renderProject(currentProject + 1);
  });

  renderProject(0);

  /* --------------------------------------------------------------------------
     04. Live Architecture Sandbox
     -------------------------------------------------------------------------- */
  $$(".sandbox-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.sim;
      $$(".sandbox-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      $("#paneLimiter").classList.toggle("is-active", target === "limiter");
      $("#panePipeline").classList.toggle("is-active", target === "pipeline");
    });
  });

  // --- Sim A: Token-Bucket Rate Limiter ---
  let bucketCap = 5;
  let refillRate = 1.0; // tokens per sec
  let tokens = 5;
  let okCount = 0;
  let limitCount = 0;
  let reqSeq = 0;

  const bucketSlots = $("#bucketSlots");
  const bucketReadout = $("#bucketReadout");
  const limiterStats = $("#limiterStats");
  const limiterLog = $("#limiterLog");
  const capSlider = $("#capSlider");
  const refillSlider = $("#refillSlider");

  function renderBucket() {
    bucketSlots.innerHTML = "";
    const filled = Math.floor(tokens);
    for (let i = 0; i < bucketCap; i++) {
      const slot = document.createElement("span");
      slot.className = `token-slot${i < filled ? " is-filled" : ""}`;
      bucketSlots.appendChild(slot);
    }
    bucketReadout.textContent = `${tokens.toFixed(1)} / ${bucketCap} tokens`;
    limiterStats.textContent = `200: ${okCount} · 429: ${limitCount}`;
  }

  function sendLimiterRequest() {
    reqSeq++;
    if (tokens >= 1) {
      tokens -= 1;
      okCount++;
      appendLog(limiterLog, `REQ #${reqSeq} → 200 OK (remaining: ${Math.floor(tokens)})`, "log-ok");
    } else {
      limitCount++;
      const wait = ((1 - tokens) / refillRate).toFixed(1);
      appendLog(limiterLog, `REQ #${reqSeq} → 429 RATE_LIMITED (retry-after: ${wait}s)`, "log-err");
    }
    renderBucket();
  }

  capSlider.addEventListener("input", () => {
    bucketCap = Number(capSlider.value);
    tokens = Math.min(tokens, bucketCap);
    $("#capVal").textContent = String(bucketCap);
    renderBucket();
  });

  refillSlider.addEventListener("input", () => {
    refillRate = Number(refillSlider.value) / 10;
    $("#refillVal").textContent = `${refillRate.toFixed(1)}/s`;
  });

  $("#sendOneBtn").addEventListener("click", sendLimiterRequest);
  $("#sendBurstBtn").addEventListener("click", () => {
    for (let i = 0; i < 6; i++) {
      setTimeout(sendLimiterRequest, i * 65);
    }
  });
  $("#resetLimiterBtn").addEventListener("click", () => {
    tokens = bucketCap;
    okCount = 0;
    limitCount = 0;
    reqSeq = 0;
    limiterLog.innerHTML = "";
    appendLog(limiterLog, "Bucket reset — ready for tenant requests.");
    renderBucket();
  });

  setInterval(() => {
    if (tokens < bucketCap) {
      tokens = Math.min(bucketCap, tokens + refillRate * 0.25);
      renderBucket();
    }
  }, 250);

  appendLog(limiterLog, "Token bucket active — click Send burst (×6) to trigger 429.");
  renderBucket();

  // --- Sim B: LLM Enrichment Pipeline ---
  const pipelineLog = $("#pipelineLog");
  const pipelineStatus = $("#pipelineStatus");
  const pipeNodes = $$("#pipelineSteps .pipe-node");
  let selectedCase = "valid";
  let pipelineBusy = false;

  $$(".payload-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      if (pipelineBusy) return;
      selectedCase = pill.dataset.case;
      $$(".payload-pill").forEach((p) => p.classList.toggle("is-selected", p === pill));
    });
  });

  function clearPipeNodes() {
    pipeNodes.forEach((n) => n.classList.remove("is-running", "is-pass", "is-fail"));
  }

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function runPipelineSim() {
    if (pipelineBusy) return;
    pipelineBusy = true;
    clearPipeNodes();
    pipelineStatus.textContent = "running";
    pipelineLog.innerHTML = "";

    const steps = {
      valid: [
        { idx: 0, state: "is-pass", msg: "Compiled template task_enrich:v2.1 (142 tokens).", cls: "" },
        { idx: 1, state: "is-pass", msg: "OpenRouter responded in 610ms (finish_reason=stop).", cls: "log-ok" },
        { idx: 2, state: "is-pass", msg: "Pydantic schema EnrichedTask matched 100%.", cls: "log-ok" },
        { idx: 3, state: "is-pass", msg: "Repair loop skipped (0 retries needed).", cls: "" },
        { idx: 4, state: "is-pass", msg: "Saved to PostgreSQL · cost logged ($0.00041).", cls: "log-ok" }
      ],
      repair: [
        { idx: 0, state: "is-pass", msg: "Compiled template task_enrich:v2.1 (158 tokens).", cls: "" },
        { idx: 1, state: "is-pass", msg: "OpenRouter responded with trailing markdown prose.", cls: "log-warn" },
        { idx: 2, state: "is-fail", msg: "Pydantic ValidationError: priority expected int, got str.", cls: "log-err" },
        { idx: 3, state: "is-pass", msg: "Repair prompt sent → valid JSON recovered on retry #1.", cls: "log-warn" },
        { idx: 4, state: "is-pass", msg: "Saved to PostgreSQL · 2-call cost logged ($0.00079).", cls: "log-ok" }
      ],
      quarantine: [
        { idx: 0, state: "is-pass", msg: "Compiled template task_enrich:v2.1 (151 tokens).", cls: "" },
        { idx: 1, state: "is-pass", msg: "OpenRouter responded with truncated JSON stream.", cls: "log-warn" },
        { idx: 2, state: "is-fail", msg: "Pydantic ValidationError: unexpected EOF at pos 84.", cls: "log-err" },
        { idx: 3, state: "is-fail", msg: "Repair retry #1 & #2 exhausted max attempts.", cls: "log-err" },
        { idx: 4, state: "is-fail", msg: "Payload written to quarantine_log · cost tracked ($0.00105).", cls: "log-warn" }
      ]
    };

    const plan = steps[selectedCase];
    for (const s of plan) {
      pipeNodes[s.idx].classList.add("is-running");
      await sleep(380);
      pipeNodes[s.idx].classList.remove("is-running");
      pipeNodes[s.idx].classList.add(s.state);
      appendLog(pipelineLog, s.msg, s.cls);
    }

    pipelineStatus.textContent = selectedCase === "quarantine" ? "quarantined" : "completed";
    pipelineBusy = false;
  }

  $("#runPipelineBtn").addEventListener("click", runPipelineSim);
  $("#resetPipelineBtn").addEventListener("click", () => {
    if (pipelineBusy) return;
    clearPipeNodes();
    pipelineLog.innerHTML = "";
    pipelineStatus.textContent = "idle";
    appendLog(pipelineLog, "Select a payload scenario and click Run pipeline.");
  });
  appendLog(pipelineLog, "Select a payload scenario and click Run pipeline.");

  /* --------------------------------------------------------------------------
     05. Skills Grid + Instant Filter
     -------------------------------------------------------------------------- */
  const skillsGrid = $("#skillsGrid");
  SKILL_GROUPS.forEach((group) => {
    const card = document.createElement("article");
    card.className = "glass-card skill-group";
    card.innerHTML = `
      <div class="skill-group-head">
        <span class="skill-dot" style="background:${group.color}"></span>
        <h3>${group.name}</h3>
      </div>
      <div class="skill-chips">
        ${group.items.map((item) => `<span class="skill-chip" data-skill="${item.toLowerCase()}">${item}</span>`).join("")}
      </div>
    `;
    skillsGrid.appendChild(card);
  });

  $("#skillSearch").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    $$(".skill-chip", skillsGrid).forEach((chip) => {
      if (!q) {
        chip.classList.remove("is-dim", "is-match");
        return;
      }
      const match = chip.dataset.skill.includes(q);
      chip.classList.toggle("is-match", match);
      chip.classList.toggle("is-dim", !match);
    });
  });

  /* --------------------------------------------------------------------------
     06. Experience Interactive Timeline
     -------------------------------------------------------------------------- */
  const expDeck = $("#experienceDeck");
  const timelineStops = $("#timelineStops");
  let currentExp = 0;

  EXPERIENCE.forEach((item, idx) => {
    const stop = document.createElement("button");
    stop.type = "button";
    stop.className = "timeline-stop";
    stop.innerHTML = `<span class="timeline-stop-dot"></span><span>${item.company} &middot; ${item.shortDate}</span>`;
    stop.addEventListener("click", () => renderExp(idx));
    timelineStops.appendChild(stop);

    const card = document.createElement("article");
    card.className = "glass-card exp-card";
    card.innerHTML = `
      <span class="exp-collapsed-label">${item.company} · ${item.shortDate}</span>
      <div class="exp-body">
        <div class="exp-head">
          <h3>${item.role}</h3>
          <span class="exp-date">${item.period}</span>
        </div>
        <p class="exp-company">${item.company}</p>
        <ul class="exp-bullets">
          ${item.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </div>
    `;
    card.addEventListener("click", () => {
      if (currentExp !== idx) renderExp(idx);
    });
    expDeck.appendChild(card);
  });

  function renderExp(index) {
    currentExp = (index + EXPERIENCE.length) % EXPERIENCE.length;
    $$(".exp-card", expDeck).forEach((c, i) => c.classList.toggle("is-active", i === currentExp));
    $$(".timeline-stop", timelineStops).forEach((s, i) => s.classList.toggle("is-active", i === currentExp));
    $("#expCounter").textContent = `0${currentExp + 1} / 0${EXPERIENCE.length}`;
    $("#expProgressFill").style.width = `${((currentExp + 1) / EXPERIENCE.length) * 100}%`;
  }

  $("#expPrev").addEventListener("click", () => renderExp(currentExp - 1));
  $("#expNext").addEventListener("click", () => renderExp(currentExp + 1));
  renderExp(0);

  /* --------------------------------------------------------------------------
     Copy Email
     -------------------------------------------------------------------------- */
  async function copyEmail() {
    const email = "devanshsaini035@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      showToast(email);
    }
  }
  $("#copyEmailBtn")?.addEventListener("click", copyEmail);

  /* --------------------------------------------------------------------------
     Command Palette (⌘K / Ctrl+K)
     -------------------------------------------------------------------------- */
  const cmdBackdrop = $("#cmdBackdrop");
  const cmdInput = $("#cmdInput");
  const cmdList = $("#cmdList");
  let cmdActiveIdx = 0;

  const COMMANDS = [
    { label: "Jump to About", group: "Section", action: () => location.hash = "#about" },
    { label: "Jump to Engineering Focus", group: "Section", action: () => location.hash = "#focus" },
    { label: "Jump to Selected Work", group: "Section", action: () => location.hash = "#work" },
    { label: "Jump to Live Sandbox", group: "Section", action: () => location.hash = "#sandbox" },
    { label: "Jump to Skills & Tools", group: "Section", action: () => location.hash = "#skills" },
    { label: "Jump to Experience", group: "Section", action: () => location.hash = "#experience" },
    { label: "Jump to Certifications", group: "Section", action: () => location.hash = "#certs" },
    { label: "Jump to Contact", group: "Section", action: () => location.hash = "#contact" },
    { label: "Open Project: AI Code Review Agent", group: "Project", action: () => { renderProject(0); location.hash = "#work"; } },
    { label: "Open Project: Widget & Lead-Capture Platform", group: "Project", action: () => { renderProject(1); location.hash = "#work"; } },
    { label: "Open Project: TaskForge API", group: "Project", action: () => { renderProject(2); location.hash = "#work"; } },
    { label: "Toggle Dark / Light Theme", group: "Action", action: toggleTheme },
    { label: "Copy Email (devanshsaini035@gmail.com)", group: "Action", action: copyEmail },
    { label: "Download Resume PDF", group: "Action", action: () => { const a = document.createElement("a"); a.href = "./devansh_resume_v2.pdf"; a.download = "Devansh_Saini_Resume.pdf"; a.click(); } },
    { label: "Open GitHub (@DEVANSH1-svd)", group: "Link", action: () => window.open("https://github.com/DEVANSH1-svd", "_blank", "noopener") },
    { label: "Open LinkedIn", group: "Link", action: () => window.open("https://www.linkedin.com/in/devansh-saini-0b7442241", "_blank", "noopener") },
    { label: "Open Codeforces (@jojo01)", group: "Link", action: () => window.open("https://codeforces.com/profile/jojo01", "_blank", "noopener") },
    { label: "Open CodeChef (@soon_score_86)", group: "Link", action: () => window.open("https://www.codechef.com/users/soon_score_86", "_blank", "noopener") }
  ];

  let filteredCmds = COMMANDS;

  function renderCmdList() {
    cmdList.innerHTML = "";
    filteredCmds.forEach((cmd, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cmd-item${idx === cmdActiveIdx ? " is-active" : ""}`;
      btn.innerHTML = `<span>${cmd.label}</span><span class="cmd-item-group">${cmd.group}</span>`;
      btn.addEventListener("click", () => {
        closeCmd();
        cmd.action();
      });
      li.appendChild(btn);
      cmdList.appendChild(li);
    });
  }

  function openCmd() {
    cmdBackdrop.hidden = false;
    cmdInput.value = "";
    filteredCmds = COMMANDS;
    cmdActiveIdx = 0;
    renderCmdList();
    setTimeout(() => cmdInput.focus(), 10);
  }

  function closeCmd() {
    cmdBackdrop.hidden = true;
  }

  $("#cmdTrigger")?.addEventListener("click", openCmd);
  $("#cmdClose")?.addEventListener("click", closeCmd);
  cmdBackdrop?.addEventListener("click", (e) => {
    if (e.target === cmdBackdrop) closeCmd();
  });

  cmdInput?.addEventListener("input", () => {
    const q = cmdInput.value.trim().toLowerCase();
    filteredCmds = COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
    cmdActiveIdx = 0;
    renderCmdList();
  });

  cmdInput?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      cmdActiveIdx = Math.min(filteredCmds.length - 1, cmdActiveIdx + 1);
      renderCmdList();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      cmdActiveIdx = Math.max(0, cmdActiveIdx - 1);
      renderCmdList();
    } else if (e.key === "Enter" && filteredCmds[cmdActiveIdx]) {
      e.preventDefault();
      const target = filteredCmds[cmdActiveIdx];
      closeCmd();
      target.action();
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdBackdrop.hidden) openCmd();
      else closeCmd();
    } else if (e.key === "Escape") {
      if (!cmdBackdrop.hidden) closeCmd();
      if (mobileDrawer.classList.contains("is-open")) setDrawer(false);
    }
  });
})();
