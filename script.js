const canvas = document.querySelector("#orb-canvas");
const ctx = canvas.getContext("2d");
const particles = [];
const particleCount = 34;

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
      radius: random(80, 280),
      speedX: random(-0.12, 0.12),
      speedY: random(-0.1, 0.1),
      hue: random(190, 245),
      alpha: random(0.06, 0.16),
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((particle) => {
    particle.x += particle.speedX;
    particle.y += particle.speedY;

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

function animateCounters() {
  const counters = document.querySelectorAll("[data-count]");

  counters.forEach((counter) => {
    const target = Number(counter.getAttribute("data-count")) || 0;
    let current = 0;
    const step = Math.max(1, Math.floor(target / 30));
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = `${target}+`;
        clearInterval(interval);
        return;
      }
      counter.textContent = `${current}+`;
    }, 28);
  });
}

function init() {
  if (!canvas || !ctx) return;
  resizeCanvas();
  initParticles();
  drawParticles();
  animateCounters();
}

window.addEventListener("resize", () => {
  resizeCanvas();
  initParticles();
});

init();
