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

/* REAL PHOTO TO BLACK & WHITE ASCII ART */

const asciiToggle = document.getElementById("asciiToggle");
const asciiContainer = document.getElementById("asciiContainer");
const asciiPhoto = document.getElementById("asciiPhoto");
const originalPhoto = document.querySelector(
  '.photo-card img[src="photo1.jpeg"]'
);

let asciiGenerated = false;
let asciiAnimation = null;

asciiToggle.addEventListener("click", async function () {

  if (!asciiContainer.hidden) {
    asciiContainer.hidden = true;
    asciiToggle.textContent = "View as ASCII Art ♡";

    if (asciiAnimation) {
      clearInterval(asciiAnimation);
    }
    return;
  }

  asciiContainer.hidden = false;
  asciiToggle.textContent = "Hide ASCII Art ♡";

  if (!asciiGenerated) {
    await generateAsciiPhoto();
  }
});

async function generateAsciiPhoto() {

  if (!originalPhoto.complete || !originalPhoto.naturalWidth) {
    await new Promise((resolve, reject) => {
      originalPhoto.addEventListener("load", resolve, { once: true });
      originalPhoto.addEventListener("error", reject, { once: true });
    });
  }

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", {
    willReadFrequently: true
  });

  const isMobile = window.innerWidth <= 600;

  // More columns = more image detail
  const columns = isMobile ? 85 : 160;

  const aspectRatio =
    originalPhoto.naturalHeight / originalPhoto.naturalWidth;

  const rows = Math.floor(columns * aspectRatio * 0.5);

  canvas.width = columns;
  canvas.height = rows;

  ctx.drawImage(
    originalPhoto,
    0,
    0,
    columns,
    rows
  );

  const imageData = ctx.getImageData(
    0,
    0,
    columns,
    rows
  );

  const pixels = imageData.data;

  // Dark to bright character gradient
  const characters = " .:-=+*#%@";

  const lines = [];

  for (let y = 0; y < rows; y++) {

    let line = "";

    for (let x = 0; x < columns; x++) {

      const index = (y * columns + x) * 4;

      const red = pixels[index];
      const green = pixels[index + 1];
      const blue = pixels[index + 2];

      // Convert original pixels to grayscale
      const brightness =
        0.299 * red +
        0.587 * green +
        0.114 * blue;

      const characterIndex = Math.floor(
        (brightness / 255) * (characters.length - 1)
      );

      line += characters[characterIndex];
    }

    lines.push(line);
  }

  // Animate the image row by row
  asciiPhoto.textContent = "";

  let currentRow = 0;

  asciiAnimation = setInterval(() => {

    const nextRows = 3;

    asciiPhoto.textContent +=
      lines.slice(currentRow, currentRow + nextRows).join("\n") + "\n";

    currentRow += nextRows;

    if (currentRow >= rows) {
      clearInterval(asciiAnimation);
      asciiAnimation = null;
      asciiGenerated = true;
    }

  }, 15);
}
