// Countdown to the first ceremony: Haldi, 9 February 2027, 11:00 AM IST.
const CELEBRATIONS_START = new Date("2027-02-09T11:00:00+05:30");

function updateCountdown() {
  const diff = CELEBRATIONS_START - new Date();
  if (diff <= 0) {
    document.querySelector(".countdown").hidden = true;
    document.getElementById("cd-done").hidden = false;
    return false;
  }
  document.getElementById("cd-days").textContent = Math.floor(diff / 86400000);
  document.getElementById("cd-hours").textContent = Math.floor((diff / 3600000) % 24);
  document.getElementById("cd-mins").textContent = Math.floor((diff / 60000) % 60);
  document.getElementById("cd-secs").textContent = Math.floor((diff / 1000) % 60);
  return true;
}
if (updateCountdown()) {
  const timer = setInterval(() => updateCountdown() || clearInterval(timer), 1000);
}

// Fade sections in as they scroll into view.
const revealTargets = document.querySelectorAll(".frame, .day, .venue-wrap, .countdown-section > *");
revealTargets.forEach((el) => el.classList.add("reveal"));
const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); }
  }),
  { threshold: 0.15 }
);
revealTargets.forEach((el) => observer.observe(el));

// Gentle shower of marigold and rose petals.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) {
  const container = document.querySelector(".petals");
  const colours = ["#f29f1c", "#f5c518", "#e8731a", "#c2185b", "#f29f1c"];
  const rand = (min, max) => Math.random() * (max - min) + min;

  function dropPetal() {
    if (document.hidden) return;
    const p = document.createElement("span");
    p.className = "petal";
    p.style.left = `${rand(0, 100)}vw`;
    p.style.setProperty("--c", colours[Math.floor(Math.random() * colours.length)]);
    p.style.setProperty("--drift", `${rand(-120, 120)}px`);
    p.style.setProperty("--spin", `${rand(-540, 540)}deg`);
    p.style.animationDuration = `${rand(8, 14)}s`;
    const size = rand(8, 14);
    p.style.width = `${size}px`;
    p.style.height = `${size * 1.3}px`;
    p.addEventListener("animationend", () => p.remove());
    container.appendChild(p);
  }
  for (let i = 0; i < 6; i++) setTimeout(dropPetal, i * 400);
  setInterval(dropPetal, 1400);
}

// Background music. Starts only from a tap (the music button or "Open the invitation"),
// fades in gently, and remembers if the guest turned it off.
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-toggle");
const MUSIC_VOLUME = 0.6;
let fadeTimer;

function fadeTo(target, done) {
  clearInterval(fadeTimer);
  fadeTimer = setInterval(() => {
    const step = target > music.volume ? 0.05 : -0.08;
    const next = music.volume + step;
    if ((step > 0 && next >= target) || (step < 0 && next <= target)) {
      music.volume = target; clearInterval(fadeTimer); done && done();
    } else music.volume = next;
  }, 60);
}
function setPlaying(on) {
  musicBtn.classList.toggle("playing", on);
  musicBtn.setAttribute("aria-pressed", String(on));
  musicBtn.setAttribute("aria-label", on ? "Pause music" : "Play music");
}
function playMusic() {
  music.volume = 0;
  music.play().then(() => { setPlaying(true); fadeTo(MUSIC_VOLUME); }).catch(() => setPlaying(false));
}
function pauseMusic() {
  setPlaying(false);
  fadeTo(0, () => music.pause());
}
musicBtn.addEventListener("click", () => {
  if (music.paused || !musicBtn.classList.contains("playing")) {
    sessionStorage.removeItem("musicOff"); playMusic();
  } else {
    sessionStorage.setItem("musicOff", "1"); pauseMusic();
  }
});
document.querySelector(".hero .btn").addEventListener("click", () => {
  if (music.paused && !sessionStorage.getItem("musicOff")) playMusic();
});
// Pause when the tab is hidden, resume when it comes back (if it was playing).
document.addEventListener("visibilitychange", () => {
  if (!musicBtn.classList.contains("playing")) return;
  if (document.hidden) music.pause(); else music.play().catch(() => {});
});

// Load the Google Map only when the guest scrolls near it (it is ~400 KB, too heavy to fetch up front on slow networks).
const mapFrame = document.querySelector(".map iframe[data-src]");
if (mapFrame) {
  const loadMap = () => { mapFrame.src = mapFrame.dataset.src; mapFrame.removeAttribute("data-src"); };
  if ("IntersectionObserver" in window) {
    const mapObserver = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { loadMap(); mapObserver.disconnect(); }
    }, { rootMargin: "300px 0px" });
    mapObserver.observe(mapFrame);
  } else loadMap();
}

// Opening envelope. The tap that opens it counts as a user gesture, so the music can start right away.
const cover = document.getElementById("envelope-cover");
const envelopeBtn = document.getElementById("envelope-open");
if (cover && envelopeBtn) {
  const noMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Enter or Space anywhere opens it, without forcing a focus ring onto the envelope.
  const onKey = (e) => {
    if (!document.getElementById("envelope-cover")) return document.removeEventListener("keydown", onKey);
    if ((e.key === "Enter" || e.key === " ") && document.activeElement !== envelopeBtn) { e.preventDefault(); envelopeBtn.click(); }
  };
  document.addEventListener("keydown", onKey);
  envelopeBtn.addEventListener("click", () => {
    if (cover.classList.contains("opening")) return;
    if (!sessionStorage.getItem("musicOff")) playMusic();
    cover.classList.add("opening");
    setTimeout(() => {
      cover.classList.add("gone");
      document.documentElement.classList.remove("envelope-closed");
      musicBtn.focus({ preventScroll: true });
      setTimeout(() => cover.remove(), 900);
    }, noMotion ? 50 : 1500);
  }, { once: false });
}
