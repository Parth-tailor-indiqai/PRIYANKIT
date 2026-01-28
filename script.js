const overlay = document.getElementById("overlay");
const openBtn = document.getElementById("openBtn");
const envelope = document.getElementById("envelope");
const audio = document.getElementById("bgAudio");
const audioToggle = document.getElementById("audioToggle");
const countdownDays = document.getElementById("countdownDays");
const countdownTime = document.getElementById("countdownTime");

// Update wedding date here (IST)
const weddingDate = new Date(Date.UTC(2026, 1, 6, 14, 30, 0));

function updateCountdown() {
  const now = new Date();
  const diff = weddingDate - now;
  const safeDiff = Math.max(0, diff);
  const days = Math.floor(safeDiff / (1000 * 60 * 60 * 24));
  const totalHours = Math.floor(safeDiff / (1000 * 60 * 60));
  const minutes = Math.floor((safeDiff / (1000 * 60)) % 60);
  const seconds = Math.floor((safeDiff / 1000) % 60);
  countdownDays.textContent = String(days);
  if (countdownTime) {
    const pad = (n) => String(n).padStart(2, "0");
    countdownTime.textContent = `${totalHours} : ${pad(minutes)} : ${pad(seconds)}`;
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Scroll reveal
const animatedItems = document.querySelectorAll("[data-animate]");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute("data-delay");
        if (delay) {
          entry.target.style.setProperty("--delay", `${delay}ms`);
        }
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

animatedItems.forEach((item) => observer.observe(item));

openBtn.addEventListener("click", async () => {
  overlay.classList.add("opened");
  setTimeout(() => {
    document.body.classList.add("opened");
    setTimeout(() => {
      overlay.classList.add("fading");
    }, 500);
    overlay.setAttribute("aria-hidden", "true");
  }, 500);
  try {
    await audio.play();
    audioToggle.textContent = "❚❚";
  } catch (err) {
    audioToggle.textContent = "▶";
  }
});

let isPlaying = false;

audioToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      audioToggle.textContent = "❚❚";
      isPlaying = true;
    } catch (err) {
      audioToggle.textContent = "▶";
      isPlaying = false;
    }
  } else {
    audio.pause();
    audioToggle.textContent = "▶";
    isPlaying = false;
  }
});

// Simple slider
const slides = document.getElementById("slides");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
let slideIndex = 0;
const totalSlides = slides.children.length;

function updateSlider() {
  slides.style.transform = `translateX(-${slideIndex * 100}%)`;
}

prevBtn.addEventListener("click", () => {
  slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
  updateSlider();
});

nextBtn.addEventListener("click", () => {
  slideIndex = (slideIndex + 1) % totalSlides;
  updateSlider();
});

setInterval(() => {
  slideIndex = (slideIndex + 1) % totalSlides;
  updateSlider();
}, 5000);
