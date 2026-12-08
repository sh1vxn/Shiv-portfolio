// Mobile menu: links are hidden only on small screens
const navLinks = document.getElementById("navLinks");
const menuBtn = document.getElementById("menuBtn");
const mq = window.matchMedia("(max-width: 760px)");
function syncNav() { navLinks.hidden = mq.matches; menuBtn.setAttribute("aria-expanded", "false"); }
syncNav();
mq.addEventListener("change", syncNav);
menuBtn.addEventListener("click", () => {
  navLinks.hidden = !navLinks.hidden;
  menuBtn.setAttribute("aria-expanded", String(!navLinks.hidden));
});
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { if (mq.matches) navLinks.hidden = true; }));

// Typing effect
const words = ["Data Analyst", "ML Engineer", "SQL & Python Developer", "Dashboard Builder"];
const typed = document.getElementById("typed");
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let w = 0, c = words[0].length, deleting = true;
  function type() {
    const word = words[w];
    typed.textContent = word.slice(0, c);
    if (!deleting && c < word.length) c++;
    else if (deleting && c > 0) c--;
    else if (!deleting) { deleting = true; return setTimeout(type, 1400); }
    else { deleting = false; w = (w + 1) % words.length; }
    setTimeout(type, deleting ? 45 : 90);
  }
  setTimeout(type, 1600);
}

// Copy email
const toast = document.getElementById("toast");
document.getElementById("copyEmail").addEventListener("click", () => {
  const email = document.getElementById("emailText").textContent;
  const done = () => { toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 1800); };
  const fallback = () => {
    const r = document.createRange(); r.selectNodeContents(document.getElementById("emailText"));
    const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    toast.textContent = "Email selected, press copy"; done();
  };
  try { navigator.clipboard.writeText(email).then(done, fallback); } catch (e) { fallback(); }
});
