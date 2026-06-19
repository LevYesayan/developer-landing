const canvas = document.querySelector("#orb-canvas");
const ctx = canvas.getContext("2d");
const particles = [];
const particleCount = 38;
const pointer = {
  x: window.innerWidth / 2,
  y: window.innerHeight / 2,
  active: false,
};

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function initParticles() {
  particles.length = 0;
  for (let i = 0; i < particleCount; i += 1) {
    particles.push({
      x: random(0, canvas.width),
      y: random(0, canvas.height),
      radius: random(90, 260),
      speedX: random(-0.16, 0.16),
      speedY: random(-0.13, 0.13),
      hue: random(188, 260),
      alpha: random(0.05, 0.15),
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((particle) => {
    particle.x += particle.speedX;
    particle.y += particle.speedY;

    if (pointer.active) {
      const dx = pointer.x - particle.x;
      const dy = pointer.y - particle.y;
      const distance = Math.max(140, Math.hypot(dx, dy));
      particle.x += (dx / distance) * 0.32;
      particle.y += (dy / distance) * 0.32;
    }

    if (particle.x < -particle.radius) particle.x = canvas.width + particle.radius;
    if (particle.x > canvas.width + particle.radius) particle.x = -particle.radius;
    if (particle.y < -particle.radius) particle.y = canvas.height + particle.radius;
    if (particle.y > canvas.height + particle.radius) particle.y = -particle.radius;

    const gradient = ctx.createRadialGradient(
      particle.x,
      particle.y,
      0,
      particle.x,
      particle.y,
      particle.radius
    );

    gradient.addColorStop(0, `hsla(${particle.hue}, 100%, 70%, ${particle.alpha})`);
    gradient.addColorStop(1, `hsla(${particle.hue}, 100%, 70%, 0)`);

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(drawParticles);
}

function animateCounter(counter) {
  if (counter.dataset.animated === "true") return;
  counter.dataset.animated = "true";

  const target = Number(counter.getAttribute("data-count")) || 0;
  const duration = 900;
  const start = performance.now();

  function update(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    counter.textContent = `${value}+`;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

function setupCounterObservers() {
  const counters = document.querySelectorAll("[data-count]");
  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.45 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

function setupRevealAnimations() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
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
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function setupInteractiveCards() {
  const cards = document.querySelectorAll(".interactive-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const mx = (x / rect.width) * 100;
      const my = (y / rect.height) * 100;
      const ry = ((x / rect.width) - 0.5) * 10;
      const rx = (0.5 - (y / rect.height)) * 10;

      card.style.setProperty("--mx", `${mx}%`);
      card.style.setProperty("--my", `${my}%`);
      card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--mx", "50%");
      card.style.setProperty("--my", "50%");
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--rx", "0deg");
    });
  });
}

function setupMagneticButtons() {
  const buttons = document.querySelectorAll(".btn");

  buttons.forEach((button) => {
    button.addEventListener("mousemove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const dx = x - rect.width / 2;
      const dy = y - rect.height / 2;
      button.style.transform = `translate(${dx * 0.08}px, ${dy * 0.09 - 4}px)`;
    });

    button.addEventListener("mouseleave", () => {
      button.style.transform = "";
    });
  });
}

function setupPointerGlow() {
  const root = document.documentElement;
  window.addEventListener("pointermove", (event) => {
    pointer.active = true;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    root.style.setProperty("--cursor-x", `${event.clientX}px`);
    root.style.setProperty("--cursor-y", `${event.clientY}px`);
  });

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });
}

function init() {
  if (!canvas || !ctx) return;
  document.body.classList.add("js-ready");
  resizeCanvas();
  initParticles();
  drawParticles();
  setupPointerGlow();
  setupInteractiveCards();
  setupMagneticButtons();
  setupCounterObservers();
  setupRevealAnimations();
}

window.addEventListener("resize", () => {
  resizeCanvas();
  initParticles();
});

init();
