/* ============================================================
   Lev Yesayan — Personal Landing · interactions
   ============================================================ */
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* ---------- Theme ---------- */
function setupTheme() {
  const root = document.documentElement;
  const toggle = document.querySelector("#theme-toggle");
  const stored = localStorage.getItem("theme");
  const initial =
    stored ||
    (window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark");

  const apply = (theme) => {
    root.setAttribute("data-theme", theme);
    if (toggle) toggle.setAttribute("aria-pressed", String(theme === "light"));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#eef2fb" : "#060a16");
  };

  apply(initial);

  if (toggle) {
    toggle.addEventListener("click", () => {
      const next =
        root.getAttribute("data-theme") === "light" ? "dark" : "light";
      apply(next);
      localStorage.setItem("theme", next);
    });
  }
}

/* ---------- Mobile navigation ---------- */
function setupMobileNav() {
  const toggle = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#mobile-nav");
  const scrim = document.querySelector("#nav-scrim");
  if (!toggle || !nav || !scrim) return;

  const close = () => {
    toggle.classList.remove("open");
    nav.classList.remove("open");
    scrim.classList.remove("show");
    toggle.setAttribute("aria-expanded", "false");
    nav.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const open = () => {
    toggle.classList.add("open");
    nav.classList.add("open");
    scrim.classList.add("show");
    toggle.setAttribute("aria-expanded", "true");
    nav.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  toggle.addEventListener("click", () =>
    toggle.classList.contains("open") ? close() : open()
  );
  scrim.addEventListener("click", close);
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* ---------- Scroll progress + header state + back to top ---------- */
function setupScrollUI() {
  const bar = document.querySelector(".scroll-progress span");
  const header = document.querySelector(".site-header");
  const toTop = document.querySelector("#to-top");

  const onScroll = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (bar) bar.style.width = `${progress * 100}%`;
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
    if (toTop) toTop.classList.toggle("show", window.scrollY > 600);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" })
    );
  }
}

/* ---------- Scroll spy for nav ---------- */
function setupScrollSpy() {
  const links = Array.from(document.querySelectorAll(".nav-desktop a"));
  const sections = links
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) =>
            l.classList.toggle(
              "active",
              l.getAttribute("href") === `#${entry.target.id}`
            )
          );
        }
      });
    },
    { threshold: 0.4, rootMargin: "-20% 0px -60% 0px" }
  );

  sections.forEach((s) => observer.observe(s));
}

/* ---------- Typed role effect ---------- */
function setupTyped() {
  const el = document.querySelector("#typed");
  if (!el) return;
  const words = [
    "scalable platforms.",
    "microservice systems.",
    "delightful frontends.",
    "AI-accelerated tools.",
    "products people love.",
  ];

  if (prefersReducedMotion) {
    el.textContent = words[0];
    return;
  }

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const word = words[wordIndex];
    charIndex += deleting ? -1 : 1;
    el.textContent = word.slice(0, charIndex);

    let delay = deleting ? 45 : 90;
    if (!deleting && charIndex === word.length) {
      delay = 1600;
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 350;
    }
    setTimeout(tick, delay);
  };

  tick();
}

/* ---------- Animated counters ---------- */
function animateCounter(counter) {
  if (counter.dataset.animated === "true") return;
  counter.dataset.animated = "true";

  const target = Number(counter.getAttribute("data-count")) || 0;
  const suffix = counter.getAttribute("data-suffix") || "";
  const duration = 1100;
  const start = performance.now();

  const update = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = `${Math.round(target * eased)}${suffix}`;
    if (progress < 1) requestAnimationFrame(update);
  };

  requestAnimationFrame(update);
}

function setupCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => observer.observe(c));
}

/* ---------- Reveal on scroll ---------- */
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((i) => i.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries, io) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
  );
  items.forEach((i) => observer.observe(i));
}

/* ---------- Interactive tilt + glow cards ---------- */
function setupInteractiveCards() {
  if (window.matchMedia("(hover: none)").matches) return;
  const cards = document.querySelectorAll(".interactive-card");

  cards.forEach((card) => {
    const isTilt = card.classList.contains("tilt") || card.classList.contains("hero-card");
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
      card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
      if (isTilt) {
        card.style.setProperty("--ry", `${((x / rect.width - 0.5) * 9).toFixed(2)}deg`);
        card.style.setProperty("--rx", `${((0.5 - y / rect.height) * 9).toFixed(2)}deg`);
      }
    });
    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--mx", "50%");
      card.style.setProperty("--my", "50%");
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--rx", "0deg");
    });
  });
}

/* ---------- Magnetic buttons ---------- */
function setupMagnetic() {
  if (window.matchMedia("(hover: none)").matches) return;
  document.querySelectorAll(".btn, .hero-socials a").forEach((el) => {
    el.addEventListener("mousemove", (event) => {
      const rect = el.getBoundingClientRect();
      const dx = event.clientX - rect.left - rect.width / 2;
      const dy = event.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${dx * 0.18}px, ${dy * 0.22 - 3}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

/* ---------- Pointer glow + custom cursor ---------- */
function setupCursor() {
  const root = document.documentElement;
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (fine && dot && ring) document.body.classList.add("cursor-enabled");

  let ringX = window.innerWidth / 2;
  let ringY = window.innerHeight / 2;
  let mouseX = ringX;
  let mouseY = ringY;

  window.addEventListener(
    "pointermove",
    (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
      if (fine && dot) {
        dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      }
    },
    { passive: true }
  );

  if (fine && ring) {
    const loop = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    };
    loop();

    document
      .querySelectorAll("a, button, .interactive-card, .filter-chip, input, textarea")
      .forEach((el) => {
        el.addEventListener("mouseenter", () =>
          document.body.classList.add("cursor-hover")
        );
        el.addEventListener("mouseleave", () =>
          document.body.classList.remove("cursor-hover")
        );
      });
  }
}

/* ---------- Project filter ---------- */
function setupFilter() {
  const chips = document.querySelectorAll(".filter-chip");
  const cards = document.querySelectorAll(".project-card");
  if (!chips.length) return;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      const filter = chip.dataset.filter;
      cards.forEach((card) => {
        const tags = card.dataset.tags || "";
        const show = filter === "all" || tags.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });
}

/* ---------- Copy email ---------- */
function setupCopyEmail() {
  const btn = document.querySelector("#copy-email");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const email = btn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch (_) {
      const tmp = document.createElement("textarea");
      tmp.value = email;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      tmp.remove();
    }
    btn.classList.add("copied");
    setTimeout(() => btn.classList.remove("copied"), 1800);
  });
}

/* ---------- Contact form ---------- */
function setupContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;
  const status = document.querySelector("#form-status");

  const setError = (id, message) => {
    const field = document.querySelector(`#${id}`).closest(".field");
    const error = document.querySelector(`.field-error[data-for="${id}"]`);
    field.classList.toggle("invalid", Boolean(message));
    if (error) error.textContent = message || "";
  };

  const validate = () => {
    let ok = true;
    const name = document.querySelector("#cf-name");
    const email = document.querySelector("#cf-email");
    const message = document.querySelector("#cf-message");

    if (!name.value.trim()) {
      setError("cf-name", "Please enter your name.");
      ok = false;
    } else setError("cf-name", "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      setError("cf-email", "Enter a valid email address.");
      ok = false;
    } else setError("cf-email", "");

    if (message.value.trim().length < 10) {
      setError("cf-message", "Message should be at least 10 characters.");
      ok = false;
    } else setError("cf-message", "");

    return ok;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validate()) {
      if (status) status.textContent = "";
      return;
    }
    const name = document.querySelector("#cf-name").value.trim();
    const email = document.querySelector("#cf-email").value.trim();
    const message = document.querySelector("#cf-message").value.trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:levyesayandev@gmail.com?subject=${subject}&body=${body}`;
    if (status)
      status.textContent = "Opening your email client… thanks for reaching out!";
    form.reset();
  });

  form.querySelectorAll("input, textarea").forEach((el) => {
    el.addEventListener("input", () => {
      const field = el.closest(".field");
      if (field.classList.contains("invalid")) validate();
    });
  });
}

/* ---------- Particle background ---------- */
function setupParticles() {
  const canvas = document.querySelector("#orb-canvas");
  if (!canvas || prefersReducedMotion) {
    if (canvas) canvas.style.display = "none";
    return;
  }
  const ctx = canvas.getContext("2d");
  const particles = [];
  const count = window.innerWidth < 640 ? 22 : 38;
  const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  const random = (min, max) => Math.random() * (max - min) + min;

  const init = () => {
    particles.length = 0;
    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: random(0, canvas.width),
        y: random(0, canvas.height),
        radius: random(90, 260),
        speedX: random(-0.16, 0.16),
        speedY: random(-0.13, 0.13),
        hue: random(188, 270),
        alpha: random(0.04, 0.13),
      });
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.speedX;
      p.y += p.speedY;
      if (pointer.active) {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.max(160, Math.hypot(dx, dy));
        p.x += (dx / dist) * 0.3;
        p.y += (dy / dist) * 0.3;
      }
      if (p.x < -p.radius) p.x = canvas.width + p.radius;
      if (p.x > canvas.width + p.radius) p.x = -p.radius;
      if (p.y < -p.radius) p.y = canvas.height + p.radius;
      if (p.y > canvas.height + p.radius) p.y = -p.radius;

      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
      g.addColorStop(0, `hsla(${p.hue}, 100%, 70%, ${p.alpha})`);
      g.addColorStop(1, `hsla(${p.hue}, 100%, 70%, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };

  window.addEventListener("pointermove", (e) => {
    pointer.active = true;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });
  window.addEventListener("resize", () => {
    resize();
    init();
  });

  resize();
  init();
  draw();
}

/* ---------- Misc ---------- */
function setupMisc() {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------- Init ---------- */
function init() {
  document.body.classList.add("js-ready");
  setupTheme();
  setupMobileNav();
  setupScrollUI();
  setupScrollSpy();
  setupTyped();
  setupCounters();
  setupReveal();
  setupInteractiveCards();
  setupMagnetic();
  setupCursor();
  setupFilter();
  setupCopyEmail();
  setupContactForm();
  setupParticles();
  setupMisc();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
