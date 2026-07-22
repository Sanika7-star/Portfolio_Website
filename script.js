// ---------- Data ----------
const CATEGORIES = [
  { id: "all", name: "All" },
  { id: "shortform", name: "Short-form" },
  { id: "longform", name: "Long-form" },
  { id: "gaming", name: "Gaming" },
  { id: "football", name: "Football" },
  { id: "ecommerce", name: "eCommerce" },
  { id: "documentary", name: "Documentary" },
  { id: "colorgrade", name: "Color grading" },
  { id: "anime", name: "Anime" },
  { id: "ads", name: "Ads" },
];
 
const DEMO_VIDEOS = ["aqz-KE-bpKQ", "eRsGyueVLvQ", "R6MlUcmOul8", "TLkA0RELQ1g"];
 
const WORK = [
  { title: "Reel Rush", cat: "shortform", dur: "0:15" },
  { title: "Swipe-Stop Series", cat: "shortform", dur: "0:22" },
  { title: "The Founder's Story", cat: "longform", dur: "11:40" },
  { title: "Studio Sessions", cat: "longform", dur: "18:05" },
  { title: "Clutch Moments", cat: "gaming", dur: "3:20" },
  { title: "Ranked Rewind", cat: "gaming", dur: "4:45" },
  { title: "Matchday Mania", cat: "football", dur: "2:10" },
  { title: "Tunnel to Final Whistle", cat: "football", dur: "5:00" },
  { title: "Unbox & Convert", cat: "ecommerce", dur: "0:30" },
  { title: "Cart to Checkout", cat: "ecommerce", dur: "0:45" },
  { title: "Behind the Craft", cat: "documentary", dur: "9:30" },
  { title: "Field Notes", cat: "documentary", dur: "7:15" },
  { title: "Cinematic Grade", cat: "colorgrade", dur: "1:05" },
  { title: "Golden Hour Pass", cat: "colorgrade", dur: "0:50" },
  { title: "Rhythm & Motion", cat: "anime", dur: "2:35" },
  { title: "Frame by Frame", cat: "anime", dur: "3:00" },
  { title: "Brand Spot", cat: "ads", dur: "0:30" },
  { title: "Launch Day Teaser", cat: "ads", dur: "0:20" },
];
 
const catMeta = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
const ROW_COLORS = ["#FF4B2B", "#FF7A47", "#E8391B"];
 
// ---------- Render filter tabs ----------
const filterRow = document.getElementById("filterRow");
CATEGORIES.forEach(cat => {
  const count = cat.id === "all" ? WORK.length : WORK.filter(w => w.cat === cat.id).length;
  const btn = document.createElement("button");
  btn.className = "filter-tab" + (cat.id === "all" ? " active" : "");
  btn.dataset.filter = cat.id;
  btn.setAttribute("role", "tab");
  btn.innerHTML = cat.id === "all"
    ? `<span>${cat.name}</span>`
    : `<span>${cat.name}</span><span class="count">${count}</span>`;
  btn.addEventListener("click", () => setFilter(cat.id));
  filterRow.appendChild(btn);
});
 
// ---------- Render work list ----------
const workList = document.getElementById("workList");
const emptyState = document.getElementById("emptyState");
const cursorPreview = document.getElementById("cursorPreview");
 
function renderList(filter) {
  workList.innerHTML = "";
  const items = WORK.filter(w => filter === "all" || w.cat === filter);
  emptyState.hidden = items.length !== 0;
 
  items.forEach((item, i) => {
    const meta = catMeta[item.cat];
    const color = ROW_COLORS[i % ROW_COLORS.length];
    const row = document.createElement("div");
    row.className = "work-row reveal";
    row.innerHTML = `
      <div class="work-row-left">
        <span class="work-index">${String(i + 1).padStart(2, "0")}</span>
        <span class="work-title">${item.title}</span>
      </div>
      <div class="work-row-right">
        <span class="work-cat">${meta.name}</span>
        <span class="work-dur">${item.dur}</span>
      </div>
    `;
    row.addEventListener("mouseenter", () => {
      cursorPreview.style.setProperty("--row-color", color);
      cursorPreview.classList.add("visible");
      workList.dataset.hovering = "true";
      document.querySelectorAll(".work-row").forEach(r => r.classList.remove("is-active"));
      row.classList.add("is-active");
    });
    row.addEventListener("mouseleave", () => {
      cursorPreview.classList.remove("visible");
      workList.dataset.hovering = "false";
      row.classList.remove("is-active");
    });
    row.addEventListener("click", () => openLightbox(item, meta, i));
    workList.appendChild(row);
  });
}
 
function setFilter(filterId) {
  document.querySelectorAll(".filter-tab").forEach(el => {
    el.classList.toggle("active", el.dataset.filter === filterId);
  });
  renderList(filterId);
  observeReveals();
}
 
renderList("all");
 
// ---------- Scroll reveal ----------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
 
function observeReveals() {
  document.querySelectorAll(".reveal:not(.in-view)").forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i * 0.05, 0.3)}s`;
    revealObserver.observe(el);
  });
}
observeReveals();
 
// ---------- Lightbox ----------
const lightbox = document.getElementById("lightbox");
const lightboxMedia = document.getElementById("lightboxMedia");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxMeta = document.getElementById("lightboxMeta");
const lightboxClose = document.getElementById("lightboxClose");
 
function openLightbox(item, meta, index) {
  const videoId = DEMO_VIDEOS[index % DEMO_VIDEOS.length];
  lightboxMedia.innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0" title="${item.title}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  lightboxTitle.textContent = item.title;
  lightboxMeta.textContent = `${meta.name} · ${item.dur}`;
  lightbox.classList.add("open");
  cursorPreview.classList.remove("visible");
}
 
function closeLightbox() {
  lightbox.classList.remove("open");
  lightboxMedia.innerHTML = "";
}
 
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });
 
// ---------- Custom cursor ----------
const customCursor = document.getElementById("customCursor");
document.addEventListener("mousemove", (e) => {
  customCursor.style.left = `${e.clientX}px`;
  customCursor.style.top = `${e.clientY}px`;
});
document.querySelectorAll("a, button").forEach(el => {
  el.addEventListener("mouseenter", () => customCursor.classList.add("hovering"));
  el.addEventListener("mouseleave", () => customCursor.classList.remove("hovering"));
});
 
// ---------- Magnetic buttons ----------
function attachMagnetic(el, strength = 0.3) {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${relX * strength}px, ${relY * strength}px)`;
  });
  el.addEventListener("mouseleave", () => { el.style.transform = ""; });
}
document.querySelectorAll(".filter-tab").forEach(el => attachMagnetic(el, 0.25));
document.querySelectorAll(".contact-link, .nav-cta").forEach(el => attachMagnetic(el, 0.35));
 
// ---------- Live local time ----------
const localTimeEl = document.getElementById("localTime");
function updateLocalTime() {
  if (!localTimeEl) return;
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false
  });
  localTimeEl.textContent = `India · ${timeStr} IST`;
}
updateLocalTime();
setInterval(updateLocalTime, 30000);
 
// ---------- Hero video fallback ----------
const heroVideo = document.getElementById("heroVideo");
if (heroVideo) {
  const tryPlay = () => heroVideo.play().catch(() => {
    heroVideo.style.display = "none";
  });
  heroVideo.addEventListener("loadeddata", tryPlay);
  heroVideo.addEventListener("error", () => { heroVideo.style.display = "none"; });
  tryPlay();
}
 
// ---------- Back to top ----------
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 600);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
 
// ---------- Mobile nav ----------
const navToggle = document.getElementById("navToggle");
const mainNav = document.querySelector(".main-nav");
navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});
