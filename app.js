// Builds the page from content.js — you normally don't need to touch this file.
const C = CONTENT;
const $ = (s) => document.querySelector(s);
const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// simple text fields
document.querySelectorAll("[data-fill]").forEach((el) => (el.textContent = C[el.dataset.fill] || ""));
document.title = `${C.name} — Portfolio`;
$("#year").textContent = new Date().getFullYear();
$("#status").textContent = C.status || "";
$("#photo").src = C.photo; $("#photo").alt = `Portrait of ${C.name}`;
if (C.cvLink) $("#heroBtns").insertAdjacentHTML("beforeend", `<a href="${esc(C.cvLink)}" target="_blank" rel="noopener" class="btn btn-soft">Download CV</a>`);
$("#heroBtns").insertAdjacentHTML("beforeend", `<a href="#contact" class="btn btn-soft">Contact me</a>`);

// typing role rotator
(() => {
  const el = $("#role"); let r = 0, i = 0, del = false;
  const tick = () => {
    const word = C.roles[r];
    el.textContent = word.slice(0, i);
    if (!del && i++ === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && i-- === 0) { del = false; r = (r + 1) % C.roles.length; i = 0; }
    setTimeout(tick, del ? 45 : 90);
  };
  tick();
})();

// marquee
const mq = [...C.roles, ...C.skills[0].items.slice(0, 5)].map((w) => `<span>${esc(w)}</span><i>✿</i>`).join("");
$("#marquee").innerHTML = mq + mq;

// about
$("#aboutText").innerHTML = C.about.map((p) => `<p>${esc(p)}</p>`).join("");
$("#stats").innerHTML = C.stats.map((s) => `<div class="stat"><b>${esc(s.number)}</b><span>${esc(s.label)}</span></div>`).join("");
$("#facts").innerHTML = C.funFacts.map((f) => `<li><span>${f.emoji}</span>${esc(f.text)}</li>`).join("");

// journey
$("#work").innerHTML = C.experience.map((e) => `
  <article class="entry rv">
    <div><div class="date">${esc(e.date)}</div>${e.current ? '<span class="now">● Current</span>' : ""}</div>
    <div><h3>${esc(e.role)}</h3><p class="org">${esc(e.org)}</p>
    <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
  </article>`).join("");
$("#edu").innerHTML = C.education.map((e) => `
  <article class="entry"><div class="date">${esc(e.date)}</div>
  <div><h3>${esc(e.degree)}</h3><p class="org">${esc(e.school)}</p><p>${esc(e.note)}</p></div></article>`).join("");
$("#awards").innerHTML =
  C.awards.map((a) => `<article class="entry"><div class="date">${esc(a.year)}</div><div><h3>${esc(a.title)}</h3><p class="org">${esc(a.org)}</p></div></article>`).join("") +
  `<article class="entry"><div class="date">Research</div><div><h3>Publications & talks</h3><ul>${C.research.map((r) => `<li><b>${esc(r.title)}</b> — ${esc(r.note)}</li>`).join("")}</ul></div></article>`;

document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => {
  document.querySelectorAll(".tab, .panel").forEach((x) => x.classList.remove("active"));
  t.classList.add("active"); $("#" + t.dataset.tab).classList.add("active");
}));

// projects + filters
$("#filters").innerHTML = C.projectFilters.map((f, i) => `<button class="filter${i ? "" : " active"}" data-f="${esc(f)}">${esc(f)}</button>`).join("");
$("#projectGrid").innerHTML = C.projects.map((p) => `
  <article class="project rv" data-cat="${esc(p.category)}">
    <div class="thumb" data-img="${esc(p.image)}" data-cap="${esc(p.title)}">
      <img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" />
      ${p.highlight ? `<span class="badge">${esc(p.highlight)}</span>` : ""}
    </div>
    <div class="pbody"><span class="cat">${esc(p.category)}</span><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
      <div class="tags">${p.tools.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      ${p.link ? `<a class="plink" href="${esc(p.link)}" target="_blank" rel="noopener">View project →</a>` : ""}
    </div>
  </article>`).join("");
$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest(".filter"); if (!b) return;
  document.querySelectorAll(".filter").forEach((x) => x.classList.toggle("active", x === b));
  document.querySelectorAll(".project").forEach((p) => p.classList.toggle("hide", b.dataset.f !== "All" && p.dataset.cat !== b.dataset.f));
});

// gallery
$("#galleryGrid").innerHTML = C.gallery.map((g) => `
  <figure class="gitem" data-img="${esc(g.image)}" data-cap="${esc(g.caption)}"><img src="${esc(g.image)}" alt="${esc(g.caption)}" loading="lazy" /><p>${esc(g.caption)}</p></figure>`).join("");

// skills
$("#skillList").innerHTML = C.skills.map((s) => `<div class="sk rv"><h3>${esc(s.group)}</h3><div>${s.items.map((i) => `<span>${esc(i)}</span>`).join("")}</div></div>`).join("");

// contact
const eb = $("#emailBtn"); eb.textContent = `✉ ${C.email}`;
eb.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(C.email); eb.textContent = "Copied! ♡"; }
  catch { location.href = "mailto:" + C.email; }
  setTimeout(() => (eb.textContent = `✉ ${C.email}`), 1800);
});
$("#socials").innerHTML = C.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("");

// lightbox
const lb = $("#lightbox");
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-img]");
  if (t) { lb.querySelector("img").src = t.dataset.img; lb.querySelector("p").textContent = t.dataset.cap; lb.classList.add("open"); }
  else if (e.target === lb || e.target.closest(".lightbox button")) lb.classList.remove("open");
});
document.addEventListener("keydown", (e) => e.key === "Escape" && lb.classList.remove("open"));

// mobile menu
const bg = $(".burger"), menu = $("#menu");
bg.addEventListener("click", () => { const o = menu.classList.toggle("open"); bg.classList.toggle("x", o); bg.setAttribute("aria-expanded", o); });
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.classList.remove("open"); bg.classList.remove("x"); }));

// reveal + active nav
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.1 });
document.querySelectorAll(".rv, .title, .about, .gitem").forEach((el) => { el.classList.add("rv"); io.observe(el); });
const links = [...menu.querySelectorAll("a")];
const spy = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting &&
  links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id))), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));
