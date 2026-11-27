/* ==========================================================
   EDIT EVERYTHING HERE
   ----------------------------------------------------------
   LINKS: paste your links between the quotes.
     clarity   → Google Calendar booking page for the FREE career clarity call
     resume    → Cashfree payment link for "Resume + LinkedIn review"
     hr        → Cashfree payment link for "HR round prep"
     tech      → Cashfree payment link for "Technical round prep"
     mock      → Cashfree payment link for "Full mock interview"
     liveQA    → where people get the next live Q&A date (Instagram or a signup form)
     checklist → the resume checklist PDF (put the file in assets/)
   An empty link (or one still containing "YOUR") shows a friendly
   "not set yet" message instead of a broken button.
   ========================================================== */
const LINKS = {
  clarity: "https://calendar.app.google/4nunLgsjAb9zieGu8",
  resume: "",
  hr: "",
  tech: "",
  mock: "",
  liveQA: "https://www.instagram.com/growwith.paviarul/",
  checklist: "assets/resume-checklist.pdf",
};

const CONFIG = {
  instagramUrl: "https://www.instagram.com/growwith.paviarul/",
  instagramHandle: "@growwith.paviarul",

  // FAQ: "Can I reschedule or cancel?"
  rescheduleHours: 12,
  refundPolicy: "",   // e.g. "If you cancel at least 24 hours before, we'll refund you in full."

  // Mentor photos (optional): put the files in assets/ with these names.
  photos: { pavi: "assets/pavi.jpg", arul: "assets/arul.jpg" },

  // Seminar / workshop photos. src can be a file in assets/gallery/ or a full URL.
  // These currently load from Arul's website. The first photo is shown large.
  // Optional: pos ("50% 30%") moves the crop, fit: "contain" shows the whole photo.
  // The section stays hidden if none of the photos load.
  gallery: [
    { src: "https://arulmozhi-karunagaran.github.io/photos/esec-2.jpg", caption: "Campus to Corporate · Erode Sengunthar Engineering College" },
    { src: "https://arulmozhi-karunagaran.github.io/photos/esec-1.jpg", caption: "Campus to Corporate workshop" },
    { src: "https://arulmozhi-karunagaran.github.io/photos/esec-3.jpg", caption: "Q&A with final-year students" },
    { src: "https://arulmozhi-karunagaran.github.io/photos/circle-1.jpg", caption: "Mentoring circle · Coimbatore", pos: "30% 70%" },
    { src: "https://arulmozhi-karunagaran.github.io/photos/workshop-1.jpg", caption: "Student workshop" },
    { src: "https://arulmozhi-karunagaran.github.io/photos/webinar-1.jpg", caption: "Campus to Corporate, online · Google Meet", fit: "contain" },
  ],

  // Testimonials. Add real feedback here once students share it (ask their permission).
  // Until this list has entries, a "coming soon" card is shown instead.
  // Example:
  // { quote: "The mock interview showed me exactly what to fix...", name: "Student name",
  //   detail: "Final-year CSE · placed at Company", photo: "assets/testimonials/name.jpg" },
  testimonials: [],

  // Sessions, in page order. price: 0 means free.
  // link: which entry in LINKS the button uses.
  sessions: [
    {
      id: "clarity",
      name: "Career clarity call",
      mentor: "Arulmozhi Karunagaran",
      duration: 30,
      price: 0,
      description: "Confused about IT roles? Understand how the industry actually works, which role fits you, and how to prepare for it.",
      button: "Book free call",
      link: "clarity",
    },
    {
      id: "resume",
      name: "Resume + LinkedIn review",
      mentor: "Pavithraa Velliangiri",
      duration: 30,
      price: 49,
      description: "Get your resume and LinkedIn reviewed live. Learn what recruiters notice first and fix what's holding you back from getting shortlisted.",
      button: "Book this session",
      link: "resume",
    },
    {
      id: "hr",
      name: "HR round prep",
      mentor: "Pavithraa Velliangiri",
      duration: 30,
      price: 49,
      description: "Practise the HR round with someone who runs them. Learn how screening really works and how to handle the salary question.",
      button: "Book this session",
      link: "hr",
    },
    {
      id: "tech",
      name: "Technical round prep",
      mentor: "Arulmozhi Karunagaran",
      duration: 45,
      price: 49,
      description: "A mock technical round with honest feedback on your answers and on how you explain your projects, from someone who sits on interview panels.",
      button: "Book this session",
      link: "tech",
    },
    {
      id: "mock",
      name: "Full mock interview",
      mentor: "Pavithraa + Arulmozhi",
      duration: 60,
      price: 149,
      description: "An HR round and a technical round back to back, then honest feedback from both of us on what to fix before the real thing.",
      button: "Book this session",
      link: "mock",
      featured: true,
      badge: "Most complete",
    },
  ],
};

/* ==========================================================
   Page logic (no need to edit)
   ========================================================== */
(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const isPlaceholder = (v) => !v || /YOUR|\[|\]/i.test(String(v));
  const PAID_KEYS = new Set(CONFIG.sessions.filter((s) => s.price > 0).map((s) => s.link));

  const UNSET_MESSAGES = {
    clarity: "Booking link not set yet. Please message us on Instagram to book.",
    liveQA: "Next date coming soon. Follow us on Instagram for updates.",
    checklist: "The checklist is coming soon. Check back in a few days.",
    paid: "Payment link not set yet. Please message us on Instagram to book.",
  };

  // ---------- Toast ----------
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  // Resolves with the src if the image loads, null otherwise.
  function probe(src) {
    return new Promise((resolve) => {
      if (!src) return resolve(null);
      const img = new Image();
      img.onload = () => resolve(src);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  // ---------- Links ----------
  // Wires an <a> to LINKS[key]: sets href/target, or a "not set yet" message.
  function wireLink(a, key) {
    const url = LINKS[key];
    if (isPlaceholder(url)) {
      a.href = "#";
      a.setAttribute("aria-disabled", "true");
      a.dataset.unset = PAID_KEYS.has(key) ? "paid" : key;
      return;
    }
    a.href = url;
    a.removeAttribute("aria-disabled");
    delete a.dataset.unset;
    if (PAID_KEYS.has(key)) {
      a.removeAttribute("target");          // Cashfree opens in the same tab
    } else if (/^https?:/i.test(url)) {
      a.target = "_blank";                  // calendar / Instagram open in a new tab
      a.rel = "noopener";
    }
    if (a.hasAttribute("data-download")) a.setAttribute("download", "");
  }

  // The checklist PDF is a local file: if it isn't uploaded yet, treat it as not set.
  async function checkChecklist() {
    const url = LINKS.checklist;
    if (isPlaceholder(url) || /^https?:/i.test(url) || location.protocol === "file:") return;
    try {
      const res = await fetch(url, { method: "HEAD", cache: "no-store" });
      if (!res.ok) throw new Error(res.status);
    } catch (_) {
      document.querySelectorAll('[data-link="checklist"]').forEach((a) => {
        a.href = "#";
        a.removeAttribute("download");
        a.setAttribute("aria-disabled", "true");
        a.dataset.unset = "checklist";
      });
    }
  }

  // One click handler for every "not set yet" button on the page.
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-unset]");
    if (!a) return;
    e.preventDefault();
    const msg = UNSET_MESSAGES[a.dataset.unset] || UNSET_MESSAGES.paid;
    const note = a.parentElement.querySelector(".inline-note");
    if (note) note.textContent = msg;
    toast(msg.split(".")[0]);
  });

  // ---------- Mentor photos ----------
  function setupPhotos() {
    document.querySelectorAll(".avatar").forEach(async (el) => {
      el.textContent = el.dataset.initials || "";
      const src = await probe(CONFIG.photos && CONFIG.photos[el.dataset.photoKey]);
      if (!src) return;
      el.style.backgroundImage = `url("${src}")`;
      el.textContent = "";
      el.classList.add("has-photo");
    });
  }

  // ---------- Workshop gallery ----------
  async function setupGallery() {
    const items = CONFIG.gallery || [];
    const loaded = await Promise.all(items.map((g) => probe(g.src)));
    const ok = items.filter((_, i) => loaded[i]);
    if (!ok.length) return;
    const wrap = $("#gallery");
    ok.forEach((g) => {
      const fig = document.createElement("figure");
      const style = [g.pos ? `object-position:${g.pos}` : "", g.fit ? `object-fit:${g.fit}` : ""].filter(Boolean).join(";");
      fig.innerHTML = `<div class="gallery-img"><img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption || "Pavi and Arul at a workshop")}" loading="lazy"${style ? ` style="${escapeHtml(style)}"` : ""}></div>` +
        (g.caption ? `<figcaption>${escapeHtml(g.caption)}</figcaption>` : "");
      wrap.appendChild(fig);
    });
    $("#workshops").hidden = false;
    observeReveal(wrap.querySelectorAll("figure"));
  }

  // ---------- Testimonials ----------
  function renderTestimonials() {
    const list = $("#testimonial-list");
    const items = CONFIG.testimonials || [];
    if (!items.length) {
      list.innerHTML = `
        <div class="testimonial-empty">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 11H6a4 4 0 0 1 4-4V5a6 6 0 0 0-6 6v6h6zM20 11h-4a4 4 0 0 1 4-4V5a6 6 0 0 0-6 6v6h6z"/></svg>
          <div>
            <h3>Student stories are coming soon</h3>
            <p>We're just getting started. Book a free call, and your story could be one of the first here.</p>
          </div>
          <a class="btn btn-primary" data-link="clarity" href="#">Book free call</a>
          <p class="inline-note" aria-live="polite"></p>
        </div>`;
      wireLink(list.querySelector("[data-link]"), "clarity");
      return;
    }
    items.forEach((t) => {
      const fig = document.createElement("figure");
      fig.className = "testimonial";
      const initial = escapeHtml((t.name || "?").trim().charAt(0).toUpperCase());
      fig.innerHTML = `
        <blockquote><p>${escapeHtml(t.quote)}</p></blockquote>
        <figcaption>
          <span class="t-avatar"${t.photo ? ` style="background-image:url('${escapeHtml(t.photo)}')"` : ""}>${t.photo ? "" : initial}</span>
          <span><strong>${escapeHtml(t.name)}</strong>${t.detail ? `<span class="t-detail">${escapeHtml(t.detail)}</span>` : ""}</span>
        </figcaption>`;
      list.appendChild(fig);
    });
  }

  // ---------- Motion ----------
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canObserve = "IntersectionObserver" in window;
  let revealObserver = null;

  // Fades and slides elements in as they scroll into view.
  function setupReveal() {
    if (reduceMotion || !canObserve) return;
    document.documentElement.classList.add("motion");
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        revealObserver.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    observeReveal(document.querySelectorAll([
      ".section h2", ".section-intro", ".heading-row", ".mentor", ".checklist li", ".not-us",
      ".session", ".trust-line", ".resource", ".steps li", ".testimonial", ".testimonial-empty",
      "#faq details", ".stat",
    ].join(",")));
  }

  function observeReveal(nodes) {
    if (!revealObserver) return;
    nodes.forEach((el) => {
      if (el.classList.contains("reveal")) return;
      // stagger siblings: each card in a row comes in a little later
      const sibs = [...el.parentElement.children].filter((c) => c.tagName === el.tagName);
      el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 5) * 80}ms`);
      el.classList.add("reveal");
      revealObserver.observe(el);
    });
  }

  // Counts the stats up from 0 when they come into view.
  function setupCounters() {
    const nums = document.querySelectorAll("[data-count]");
    if (reduceMotion || !canObserve) return;
    nums.forEach((n) => (n.textContent = "0"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        const el = en.target, end = Number(el.dataset.count), dur = 1400, t0 = performance.now();
        const step = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    nums.forEach((n) => io.observe(n));
  }

  // Adds a shadow to the header once the page is scrolled.
  function setupHeader() {
    const h = document.querySelector(".site-header");
    const onScroll = () => h.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // ---------- Sessions ----------
  function renderSessions() {
    const list = $("#session-list");
    list.innerHTML = "";

    CONFIG.sessions.forEach((s) => {
      const free = !s.price;
      const card = document.createElement("article");
      card.className = "session" + (s.featured ? " featured" : "") + (free ? " is-free" : "");
      card.setAttribute("aria-labelledby", `title-${s.id}`);

      card.innerHTML = `
        ${s.featured ? `<span class="badge">${escapeHtml(s.badge || "Recommended")}</span>` : ""}
        <h3 id="title-${s.id}">${escapeHtml(s.name)}</h3>
        <div class="session-meta">
          <span>With <strong>${escapeHtml(s.mentor)}</strong></span>
          <span><strong>${s.duration} min</strong> · Google Meet</span>
        </div>
        <p class="desc">${escapeHtml(s.description)}</p>
        <p class="price">${free
          ? `<span class="price-free">Free</span>`
          : `₹${Number(s.price).toLocaleString("en-IN")}`}</p>
        <a class="btn btn-book" href="#">${escapeHtml(s.button)}<span class="sr-only">: ${escapeHtml(s.name)}${free ? "" : `, ₹${s.price}`}</span></a>
        <p class="inline-note" aria-live="polite"></p>
      `;
      list.appendChild(card);
      wireLink(card.querySelector(".btn-book"), s.link);
    });
  }

  // ---------- Small bits ----------
  function setupResources() {
    document.querySelectorAll(".resource [data-link]").forEach((a) => wireLink(a, a.dataset.link));
  }

  function setupFaq() {
    const hours = document.querySelector('[data-config="rescheduleHours"]');
    if (hours) hours.textContent = CONFIG.rescheduleHours;
    const refund = document.querySelector('[data-config="refundPolicy"]');
    if (refund) refund.textContent = CONFIG.refundPolicy ? " " + CONFIG.refundPolicy : "";
  }

  function setupFooter() {
    $("#insta-link").href = CONFIG.instagramUrl;
    $("#insta-handle").textContent = CONFIG.instagramHandle;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // ---------- Init ----------
  setupPhotos();
  renderSessions();
  renderTestimonials();
  setupResources();
  checkChecklist();
  setupFaq();
  setupFooter();
  setupHeader();
  setupReveal();
  setupCounters();
  setupGallery();
})();
