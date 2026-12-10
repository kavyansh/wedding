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
