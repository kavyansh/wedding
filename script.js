// Wedding date — change this to your actual date/time.
const WEDDING_DATE = new Date("2027-02-20T18:00:00+05:30");

function updateCountdown() {
  const diff = Math.max(0, WEDDING_DATE - new Date());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const mins = Math.floor((diff / 60000) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  document.getElementById("cd-days").textContent = days;
  document.getElementById("cd-hours").textContent = hours;
  document.getElementById("cd-mins").textContent = mins;
  document.getElementById("cd-secs").textContent = secs;
}
updateCountdown();
setInterval(updateCountdown, 1000);

// RSVP: no backend — responses are kept in this browser's localStorage.
// Swap this for a form service (Formspree, Google Forms, etc.) to collect them for real.
document.getElementById("rsvp-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const all = JSON.parse(localStorage.getItem("rsvps") || "[]");
  all.push({ ...data, at: new Date().toISOString() });
  localStorage.setItem("rsvps", JSON.stringify(all));
  document.getElementById("rsvp-status").textContent =
    data.attending === "yes"
      ? `Thank you, ${data.name}! We can't wait to see you.`
      : `Thank you, ${data.name}. You'll be missed!`;
  e.target.reset();
});
