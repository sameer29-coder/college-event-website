
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
});

// =========================
// Hamburger toggle
// =========================
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", () =>
  navLinks.classList.toggle("active")
);

// =========================
// Smooth scroll
// =========================
document.querySelectorAll("nav ul li a").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document
      .querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// =========================
// Countdown Timer
// =========================
const countdownDate = new Date("Nov 18, 2025 09:00:00").getTime();
setInterval(() => {
  const now = new Date().getTime();
  const distance = countdownDate - now;
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
}, 1000);

// =========================
// Event Filter
// =========================
const filterButtons = document.querySelectorAll(".event-filter button");
const eventCards = document.querySelectorAll(".event-card");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    eventCards.forEach((card) => {
      if (filter === "all" || card.classList.contains(filter))
        card.style.display = "block";
      else card.style.display = "none";
    });
  });
});

// =========================
// Gallery Lightbox
// =========================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
document.querySelectorAll(".gallery-img").forEach((img) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});
document.querySelector(".close").addEventListener("click", () => (lightbox.style.display = "none"));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.style.display = "none";
});

// =========================
// Timeline Animation on Scroll
// =========================
const timelineItems = document.querySelectorAll(".timeline-item");
window.addEventListener("scroll", () => {
  timelineItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) item.classList.add("visible");
  });
});

// =========================
// Registration Form Submission with Confetti
// =========================
const form = document.getElementById("registration-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("🎉 Registration Successful! See you at Youthopia 2025!");
  form.reset();
  launchConfetti();
});

// =========================
// Confetti animation
// =========================
// Multi-Burst Fireworks Animation 🎆
// =========================
function launchConfetti() {
  const canvas = document.createElement("canvas");
  canvas.classList.add("fireworks");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#ff00ff", "#00ffff", "#ffcc00", "#00ff99", "#ffffff"];

  function createBurst(x, y) {
    const particles = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: x,
        y: y,
        size: Math.random() * 3 + 1,
        speedX:
          Math.cos(Math.random() * 2 * Math.PI) * (Math.random() * 7 + 2),
        speedY:
          Math.sin(Math.random() * 2 * Math.PI) * (Math.random() * 7 + 2),
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 1,
      });
    }

    function animateBurst() {
      ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity -= 0.015;
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      if (particles.some((p) => p.opacity > 0)) {
        requestAnimationFrame(animateBurst);
      }
    }
    animateBurst();
  }

  // Create 3 bursts at random positions
  const positions = [
    [canvas.width / 2, canvas.height / 2], // center
    [Math.random() * canvas.width * 0.4, Math.random() * canvas.height * 0.5],
    [
      canvas.width * 0.6 + Math.random() * canvas.width * 0.4,
      Math.random() * canvas.height * 0.5,
    ],
  ];

  positions.forEach(([x, y], i) => {
    setTimeout(() => createBurst(x, y), i * 600); // staggered timing
  });

  // Remove canvas after animation
  setTimeout(() => canvas.remove(), 4000);
}


// =========================
// Hero Typewriter Animation
// =========================
window.addEventListener("load", () => {
  const title = document.querySelector(".hero h1");
  const subtitle = document.querySelector(".hero p");
  const btn = document.querySelector(".hero .btn");

  const text = title.textContent;
  title.textContent = "";
  let i = 0;

  function typeWriter() {
    if (i < text.length) {
      title.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    } else {
      title.classList.add("glow");
      subtitle.style.opacity = "1";
      btn.style.opacity = "1";
      subtitle.classList.add("fadeInUp");
      btn.classList.add("fadeInUp");
    }
  }

  title.style.opacity = "1";
  typeWriter();
});

// =========================
// Scroll reveal for sections
// =========================
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100)
      section.classList.add("show-section");
  });
});

// =========================
// Entry animation control
// =========================
window.addEventListener("load", () => {
  const entry = document.getElementById("entry-animation");
  setTimeout(() => {
    entry.style.display = "none";
  }, 4000);
});

// =========================
// ⚡ Futuristic Plasma Particle Cursor
// =========================
const plasmaColors = [
  "#ff00ff", // neon pink
  "#00ffff", // electric cyan
  "#8a2be2", // vivid purple
  "#00ffcc", // aqua green
  "#ffffff"  // white glow
];

document.addEventListener("mousemove", (e) => {
  const particle = document.createElement("div");
  particle.classList.add("plasma-particle");
  document.body.appendChild(particle);

  const size = Math.random() * 10 + 6;
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.left = `${e.clientX - size / 2}px`;
  particle.style.top = `${e.clientY - size / 2}px`;
  particle.style.background = plasmaColors[Math.floor(Math.random() * plasmaColors.length)];

  // Animate particle
  particle.animate(
    [
      { opacity: 1, transform: "scale(1)" },
      {
        opacity: 0,
        transform: `scale(${Math.random() * 2 + 1}) translateY(-25px)`,
      },
    ],
    {
      duration: 700 + Math.random() * 300,
      easing: "ease-out",
      fill: "forwards",
    }
  );

  setTimeout(() => particle.remove(), 900);
});