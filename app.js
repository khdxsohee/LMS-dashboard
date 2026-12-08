/* ═══════════════════════════════════════════
   MENTORA LMS — app.js
═══════════════════════════════════════════ */
"use strict";

const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* ───────────────────────── DATA ───────────────────────── */
const COURSES = [
  { id:1, title:"Advanced JavaScript Patterns",   instructor:"Sarah Mitchell", tag:"Development", cls:"dev",      done:24, total:35, hours:"12.5h", status:"progress",  next:"Lesson 13 · Fri" },
  { id:2, title:"UI/UX Design Systems",           instructor:"Daniel Okafor",  tag:"Design",      cls:"design",   done:17, total:40, hours:"9h",    status:"progress",  next:"Lesson 18 · Mon" },
  { id:3, title:"Data Analysis with Python",      instructor:"Priya Sharma",   tag:"Data",        cls:"data",     done:29, total:36, hours:"14h",   status:"progress",  next:"Lesson 30 · Wed" },
  { id:4, title:"Cloud Computing Basics (AWS)",   instructor:"Lena Fischer",   tag:"Development", cls:"dev",      done:8,  total:34, hours:"6h",    status:"progress",  next:"Lesson 9 · Sat"  },
  { id:5, title:"Digital Marketing Fundamentals", instructor:"Emma Torres",    tag:"Marketing",   cls:"marketing",done:28, total:28, hours:"10h",   status:"completed", next:"Certificate ready" },
  { id:6, title:"Public Speaking Mastery",        instructor:"Marcus Lee",     tag:"Soft Skills", cls:"soft",     done:0,  total:22, hours:"5h",    status:"saved",     next:"Start anytime" },
];

const ACTIVITY = {
  week:  { labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"], values:[1.5,2.2,0.8,3.1,1.9,2.6,0.9], goal:2 },
  month: { labels:["Week 1","Week 2","Week 3","Week 4"],        values:[8.2,11.4,6.1,9.8],           goal:9 },
};

const RESUME = {
  total: 35,
  lessons: ["Promises & Async Flow","The Event Loop","Prototypes & Classes","Functional Patterns",
            "Error Handling Strategies","Design Patterns I","Design Patterns II","Performance Tuning",
            "Testing Essentials","Final Project Kickoff","Course Review"],
};
let lessonsDone = 24;
const savedBooks = new Set();
const state = { tab: "all", q: "" };

/* ───────────────────────── TOASTS ───────────────────────── */
function toast(title, sub = "", tone = "amber") {
  const stack = $("#toastStack");
  const el = document.createElement("div");
  el.className = "toast";
  el.style.borderLeftColor = tone === "coral" ? "var(--coral)" : "var(--amber)";
  el.innerHTML = `
    <svg class="toast-icon" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>
    <div><p class="toast-title">${title}</p>${sub ? `<p class="toast-sub">${sub}</p>` : ""}</div>
    <span class="toast-bar"></span>`;
  stack.appendChild(el);
  setTimeout(() => { el.classList.add("leaving"); setTimeout(() => el.remove(), 380); }, 3600);
}

/* ─────────────────── GREETING / CLOCK ─────────────────── */
function initClock() {
  const n = new Date();
  const h = n.getHours();
  const g = h < 12 ? "morning" : h < 17 ? "afternoon" : "evening";
  $("#greeting").textContent = `Good ${g}, Aisha`;
  $("#todayDate").textContent = n.toLocaleDateString("en-US", { weekday:"long", month:"long", day:"numeric" });
  const tick = () => { $("#clock").textContent = new Date().toLocaleTimeString("en-US", { hour:"numeric", minute:"2-digit" }); };
  tick(); setInterval(tick, 30000);
}

/* ─────────────────── COURSE CARDS ─────────────────── */
function courseCard(c, i) {
  const pct = Math.round(c.done / c.total * 100);
  const btn = c.status === "completed" ? "Review" : c.status === "saved" ? "Start" : "Continue";
  const cls = c.status === "completed" ? "btn-line" : "btn-pine";
  return `
  <article class="course-card" data-status="${c.status}" data-search="${(c.title + " " + c.instructor).toLowerCase()}" style="animation-delay:${i * 60}ms">
    <div class="cc-top">
      <span class="tag tag-${c.cls}">${c.tag}</span>
      <button class="bookmark" data-id="${c.id}" aria-pressed="${savedBooks.has(c.id)}" aria-label="Bookmark course">
        <svg viewBox="0 0 24 24"><path d="M6 4h12v17l-6-4-6 4z"/></svg>
      </button>
    </div>
    <h3 class="cc-title">${c.title}</h3>
    <p class="cc-by">by ${c.instructor}</p>
    <div class="cc-meta">
      <span><svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5"/></svg>${c.done}/${c.total} lessons</span>
      <span><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${c.hours}</span>
    </div>
    <div class="cc-progress">
      <div class="cc-bar"><i data-w="${pct}"></i></div>
      <span class="cc-pct">${pct}%</span>
    </div>
    <div class="cc-foot">
      <span class="cc-next">${c.next}</span>
      <button class="btn btn-sm ${cls}" data-open="${c.title}">${btn}</button>
    </div>
  </article>`;
}

function renderCourses() {
  $("#courseGrid").innerHTML = COURSES.map(courseCard).join("");
  requestAnimationFrame(() =>
    $$("#courseGrid .cc-bar i").forEach(b => (b.style.width = b.dataset.w + "%"))
  );
  applyFilters();
}

function applyFilters() {
  let visible = 0;
  $$("#courseGrid .course-card").forEach(card => {
    const okTab = state.tab === "all" || card.dataset.status === state.tab;
    const okQ   = card.dataset.search.includes(state.q);
    const show  = okTab && okQ;
    card.style.display = show ? "" : "none";
    if (show) visible++;
  });
  $("#emptyCourses").hidden = visible > 0;
}

/* ─────────────────── RESUME + RING ─────────────────── */
const RING_C = 2 * Math.PI * 54;
function updateResume() {
  const pct = Math.round(lessonsDone / RESUME.total * 100);
  $("#resumeFill").style.width = pct + "%";
  $("#ringFg").style.strokeDashoffset = RING_C * (1 - pct / 100);
  $("#ringPct").textContent = pct + "%";
  if (lessonsDone < RESUME.total) {
    const name = lessonsDone === 12 ? "Closures Deep Dive" : RESUME.lessons[Math.min(lessonsDone - 12, RESUME.lessons.length - 1)];
    $("#resumeLesson").innerHTML = `Lesson ${lessonsDone + 1} · ${name} &nbsp;·&nbsp; ${18 - (lessonsDone - 24)} min left`;
  } else {
    $("#resumeLesson").innerHTML = `All ${RESUME.total} lessons complete — certificate unlocked 🎉`;
  }
}

function burst(origin) {
  const colors = ["#F5A524", "#FFFFFF", "#7CE0BC", "#FFC65C"];
  const r = origin.getBoundingClientRect();
  for (let i = 0; i < 12; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    p.style.background = colors[i % colors.length];
    p.style.position = "fixed";
    p.style.left = r.left + r.width / 2 + "px";
    p.style.top  = r.top + r.height / 2 + "px";
    document.body.appendChild(p);
    const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 60;
    p.animate(
      [{ transform: "translate(0,0) scale(1)", opacity: 1 },
       { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d - 20}px) scale(0)`, opacity: 0 }],
      { duration: 600 + Math.random() * 350, easing: "cubic-bezier(.2,.7,.3,1)" }
    ).onfinish = () => p.remove();
  }
}

/* ─────────────────── COUNTERS ─────────────────── */
function animateCount(el) {
  const target = parseFloat(el.dataset.count), dec = +(el.dataset.decimals || 0), dur = 1300, t0 = performance.now();
  (function tick(t) {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = (target * e).toFixed(dec);
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

/* ─────────────────── CHART ─────────────────── */
function renderChart(period) {
  const d = ACTIVITY[period];
  const W = 640, H = 240, P = { l: 34, r: 10, t: 16, b: 26 };
  const max = Math.max(...d.values, d.goal) * 1.18;
  const iw = W - P.l - P.r, ih = H - P.t - P.b;
  const step = iw / d.values.length;
  const bw = Math.min(46, step * 0.5);
  const y = v => P.t + ih - (v / max) * ih;
  const todayIdx = period === "week" ? (new Date().getDay() + 6) % 7 : 3;

  let grid = "";
  for (let g = 0; g <= 4; g++) {
    const yy = P.t + (ih * g) / 4;
    grid += `<line x1="${P.l}" x2="${W - P.r}" y1="${yy}" y2="${yy}" class="grid-line"/>
             <text x="${P.l - 8}" y="${yy + 3.5}" text-anchor="end" class="grid-num">${(max * (1 - g / 4)).toFixed(1)}</text>`;
  }
  let bars = "";
  d.values.forEach((v, i) => {
    const cx = P.l + step * i + step / 2;
    bars += `<g class="bar-g" style="animation-delay:${i * 70}ms">
               <rect class="bar ${i === todayIdx ? "bar-today" : ""}" data-i="${i}"
                 x="${cx - bw / 2}" y="${y(v)}" width="${bw}" height="${P.t + ih - y(v)}" rx="6"></rect>
               <text x="${cx}" y="${H - 8}" text-anchor="middle" class="bar-label">${d.labels[i]}</text>
             </g>`;
  });
  const goal = `<line x1="${P.l}" x2="${W - P.r}" y1="${y(d.goal)}" y2="${y(d.goal)}" class="goal-line"/>
                <text x="${W - P.r}" y="${y(d.goal) - 6}" text-anchor="end" class="goal-num">goal ${d.goal}h</text>`;

  $("#chart").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Study hours chart">${grid}${goal}${bars}</svg>`;

  const total = d.values.reduce((a, b) => a + b, 0);
  const best = d.labels[d.values.indexOf(Math.max(...d.values))];
  $("#activitySummary").textContent = `${total.toFixed(1)}h total · best: ${best}`;

  // Tooltip
  const tip = $("#chartTip"), wrap = $(".chart-wrap");
  $$("#chart .bar").forEach(bar => {
    bar.addEventListener("mouseenter", () => {
      const i = +bar.dataset.i;
      tip.textContent = `${d.labels[i]} · ${d.values[i]}h`;
      const br = bar.getBoundingClientRect(), wr = wrap.getBoundingClientRect();
      tip.style.left = br.left - wr.left + br.width / 2 + "px";
      tip.style.top  = br.top - wr.top - 34 + "px";
      tip.classList.add("show");
    });
    bar.addEventListener("mouseleave", () => tip.classList.remove("show"));
  });
}

/* ─────────────────── NOW LINE (Today schedule 09:00–18:00) ─────────────────── */
function positionNowLine() {
  const n = new Date(), hrs = n.getHours() + n.getMinutes() / 60;
  const line = $("#nowLine");
  if (hrs < 8.5 || hrs > 18.5) { line.style.display = "none"; return; }
  const pct = Math.min(98, Math.max(2, ((hrs - 8.5) / 10) * 100));
  line.style.display = "flex";
  line.style.top = pct + "%";
}

/* ─────────────────── THEME ─────────────────── */
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("mentora-theme", t); } catch (e) {}
}
function initTheme() {
  let t = null;
  try { t = localStorage.getItem("mentora-theme"); } catch (e) {}
  if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  applyTheme(t);
}

/* ───────────────────────── INIT ───────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initClock();
  renderCourses();
  renderChart("week");
  positionNowLine();
  setInterval(positionNowLine, 60000);

  // Resume ring (animate in after paint)
  requestAnimationFrame(() => setTimeout(updateResume, 250));

  // Scroll reveal + counters
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      if (en.target.id === "statsBand") $$("[data-count]").forEach(animateCount);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(el => io.observe(el));

  /* Topbar */
  $("#themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    toast(next === "dark" ? "Dark mode on" : "Light mode on", "Preference saved for next visit");
  });

  // Notifications
  const drop = $("#notifDrop");
  $("#bellBtn").addEventListener("click", e => { e.stopPropagation(); drop.classList.toggle("open"); });
  document.addEventListener("click", e => { if (!e.target.closest(".bell-wrap")) drop.classList.remove("open"); });
  $("#markRead").addEventListener("click", () => {
    $$(".dd-item").forEach(i => i.classList.remove("unread"));
    $("#bellBadge").remove();
    toast("All caught up", "Notifications marked as read");
  });

  /* Search + shortcut */
  const search = $("#searchInput");
  search.addEventListener("input", () => { state.q = search.value.trim().toLowerCase(); applyFilters(); });
  document.addEventListener("keydown", e => {
    if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); search.focus(); }
    if (e.key === "Escape") { drop.classList.remove("open"); $("#sidebar").classList.remove("open"); $("#backdrop").classList.remove("show"); search.blur(); }
  });

  /* Course tabs */
  $("#courseTabs").addEventListener("click", e => {
    const btn = e.target.closest(".tab"); if (!btn) return;
    $$("#courseTabs .tab").forEach(t => t.classList.remove("active"));
    btn.classList.add("active");
    state.tab = btn.dataset.filter;
    applyFilters();
  });

  /* Course grid delegation: bookmark + open */
  $("#courseGrid").addEventListener("click", e => {
    const bm = e.target.closest(".bookmark");
    if (bm) {
      const id = +bm.dataset.id, on = !savedBooks.has(id);
      on ? savedBooks.add(id) : savedBooks.delete(id);
      bm.setAttribute("aria-pressed", on);
      toast(on ? "Saved for later" : "Removed from saved", COURSES.find(c => c.id === id).title);
      return;
    }
    const open = e.target.closest("[data-open]");
    if (open) toast(`Opening “${open.dataset.open}”…`, "Loading your next lesson");
  });

  /* Chart period toggle */
  $("#periodSeg").addEventListener("click", e => {
    const btn = e.target.closest(".seg-btn"); if (!btn) return;
    $$("#periodSeg .seg-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderChart(btn.dataset.period);
  });

  /* Resume actions */
  $("#resumeBtn").addEventListener("click", e => {
    burst(e.currentTarget);
    toast("Resuming lesson", "Advanced JavaScript · streaming audio on");
  });
  $("#completeBtn").addEventListener("click", e => {
    if (lessonsDone >= RESUME.total) return;
    lessonsDone++;
    burst(e.currentTarget);
    updateResume();
    if (lessonsDone === RESUME.total) {
      toast("Course completed! 🎉", "Certificate unlocked · +200 XP");
      e.currentTarget.disabled = true;
      e.currentTarget.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg> Completed';
    } else {
      toast("Lesson marked complete", "+30 XP · streak extended 🔥");
    }
  });

  /* Sidebar: nav + mobile */
  $$(".nav-item").forEach(item => item.addEventListener("click", e => {
    e.preventDefault();
    if (item.classList.contains("logout")) { toast("Logging out…", "See you tomorrow, Aisha 👋"); return; }
    $$(".nav-item").forEach(n => n.classList.remove("active"));
    item.classList.add("active");
    if (item.dataset.view !== "Dashboard") toast(item.dataset.view, "Demo section — wire this view up here");
    $("#sidebar").classList.remove("open"); $("#backdrop").classList.remove("show");
  }));
  $("#menuBtn").addEventListener("click", () => { $("#sidebar").classList.add("open"); $("#backdrop").classList.add("show"); });
  $("#backdrop").addEventListener("click", () => { $("#sidebar").classList.remove("open"); $("#backdrop").classList.remove("show"); });
});