const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const openLetter = document.getElementById("openLetter");
const letterContent = document.getElementById("letterContent");
const openGift = document.getElementById("openGift");
const giftMessage = document.getElementById("giftMessage");
const giftInstruction = document.getElementById("giftInstruction");

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.classList.add("playing");
      musicLabel.textContent = "Pause song";
      musicToggle.setAttribute("aria-label", "Pause music");
    } catch (error) {
      musicLabel.textContent = "Add our-song.mp3";
    }
  } else {
    music.pause();
    musicToggle.classList.remove("playing");
    musicLabel.textContent = "Our song";
    musicToggle.setAttribute("aria-label", "Play music");
  }
});

openLetter.addEventListener("click", () => {
  const isOpen = !letterContent.hidden;
  letterContent.hidden = isOpen;
  openLetter.setAttribute("aria-expanded", String(!isOpen));
  openLetter.querySelector(".envelope-label").textContent = isOpen
    ? "Tap to open your letter"
    : "Your letter is open ♡";
  if (!isOpen) letterContent.scrollIntoView({ behavior: "smooth", block: "center" });
});

openGift.addEventListener("click", () => {
  const isOpen = openGift.classList.toggle("open");
  giftMessage.hidden = !isOpen;
  giftInstruction.textContent = isOpen ? "A little piece of my heart, just for you. ♡" : "Tap the gift to open it, Sweetu.";
  if (isOpen) {
    makeHearts(22);
    giftMessage.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

function makeHearts(count) {
  const holder = document.getElementById("floatingHearts");
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 22}px`;
    heart.style.animationDelay = `${Math.random() * 1.8}s`;
    holder.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
  }
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

// Show a graceful placeholder when a personal photo has not been added yet.
document.querySelectorAll(".photo-card img").forEach((img) => {
  img.addEventListener("error", () => {
    img.style.display = "none";
    const placeholder = document.createElement("div");
    placeholder.className = "photo-placeholder";
    placeholder.textContent = "♡  Add your photo here";
    img.parentElement.insertBefore(placeholder, img.nextSibling);
  }, { once: true });
});