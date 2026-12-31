// Gentle reveal animations as each section enters the viewport.
const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
revealItems.forEach((item) => revealObserver.observe(item));

// Surprise reveal + a little burst of hearts.
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");
surpriseBtn.addEventListener("click", () => {
  surpriseMessage.hidden = false;
  surpriseBtn.textContent = "A wish, just for you ♥";
  surpriseBtn.disabled = true;
  launchHearts();
  surpriseMessage.scrollIntoView({ behavior: "smooth", block: "center" });
});

function launchHearts() {
  const symbols = ["♥", "♡", "✦", "✨"];
  for (let i = 0; i < 28; i++) {
    const heart = document.createElement("span");
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.className = "floating-heart";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDelay = `${Math.random() * 0.8}s`;
    heart.style.fontSize = `${12 + Math.random() * 18}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3200);
  }
}

// Add floating-heart styles without needing another stylesheet.
const heartStyle = document.createElement("style");
heartStyle.textContent = `.floating-heart{position:fixed;bottom:-30px;z-index:20;color:#ff9fc8;pointer-events:none;text-shadow:0 0 12px #e96ca5;animation:floatUp 3s ease-out forwards}@keyframes floatUp{to{transform:translateY(-110vh) rotate(35deg);opacity:0}}`;
document.head.appendChild(heartStyle);

// Optional music: browsers require a user gesture before audio can play.
const music = document.getElementById("music");
const musicToggle = document.getElementById("musicToggle");
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.innerHTML = "♫ <span>Pause music</span>";
    } catch {
      musicToggle.innerHTML = "♫ <span>Add music.mp3</span>";
    }
  } else {
    music.pause();
    musicToggle.innerHTML = "♫ <span>Music</span>";
  }
});

// Lightweight starfield canvas.
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
function resizeStars() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(innerWidth * dpr);
  canvas.height = Math.floor(innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({ length: Math.min(130, Math.floor(innerWidth / 9)) }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.35 + 0.25,
    a: Math.random() * 0.55 + 0.15,
    phase: Math.random() * Math.PI * 2
  }));
}
function drawStars(time = 0) {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  stars.forEach((star) => {
    const alpha = star.a * (0.65 + 0.35 * Math.sin(time / 900 + star.phase));
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,224,241,${alpha})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}
window.addEventListener("resize", resizeStars);
resizeStars();
requestAnimationFrame(drawStars);
