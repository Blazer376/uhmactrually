const SITE = {
  logo: "img/logo.png",
  name: "Uhm, Actrually",
  tagline: "Practice English speaking with AI, from our group's own experience.",
  group: "Group A, Interactional and Institutional Conversation, Universitas Airlangga",
  pages: [["index.html","Home"],["practice.html","Practice"],["experiences.html","Experiences"],
    ["tips.html","Speaking tips"],["tutorials.html","Tutorials"],["reflection.html","Reflection"]]
};
const here = location.pathname.split("/").pop() || "index.html";
const $ = (s) => document.querySelector(s);
const title = document.body.dataset.title;
document.title = title || SITE.name;
$("#site-header").innerHTML = `<nav aria-label="Main"><a class="brand${SITE.logo ? " has-logo" : ""}" href="index.html">${SITE.logo ? `<img class="logo" src="${SITE.logo}" alt="">` : ""}${SITE.name}</a>` +
  SITE.pages.map(([h, t]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ""}>${t}</a>`).join("") + `</nav>`;
if (SITE.logo) document.head.insertAdjacentHTML("beforeend", `<link rel="icon" href="${SITE.logo}">`);
$("#site-footer").textContent = SITE.group;
document.querySelectorAll("[data-site-name]").forEach((e) => (e.textContent = SITE.name));
document.querySelectorAll("[data-site-tagline]").forEach((e) => (e.textContent = SITE.tagline));

const video = (embed, label) => embed
  ? `<div class="video"><iframe src="${embed}" title="${label}" allowfullscreen loading="lazy"></iframe></div>`
  : `<div class="video">Video not uploaded yet</div>`;
const members = (window.CONTENT || { members: [] }).members;

const audio = (src, label) => !src ? `<div class="video">Audio not uploaded yet</div>`
  : /drive\.google|youtube/.test(src) ? `<iframe class="audio-embed" src="${src}" title="${label}" loading="lazy"></iframe>`
  : `<audio controls preload="none" src="${src}" aria-label="${label}"></audio>`;
const practice = $("#practice-list");
if (practice) {
  const R = ((window.CONTENT || {}).practice || { recordings: [] }).recordings;
  practice.innerHTML = `<div class="grid">${R.map((r) => `<div class="card"><h3>${r.ai}: ${r.topic}</h3>
  <p class="meta">${[r.by, r.date].filter(Boolean).join(", ") || "Recorder and date not added yet"}</p>${audio(r.audio, r.ai + " " + r.topic)}</div>`).join("")}</div>`;
}
const refl = $("#reflection-video");
if (refl) { const f = (window.CONTENT || {}).reflection || {}; refl.innerHTML = video(f.embed, "Spoken self-reflection") + (f.by ? `<p class="meta">${f.by}</p>` : ""); }

const exp = $("#experience-list");
if (exp) {
  const E = (window.CONTENT || {}).experience || { paragraphs: [], proof: [] };
  exp.innerHTML = `<div class="prose"><h2>${E.title || ""}</h2>${E.paragraphs.map((p) => `<p>${p}</p>`).join("") || "<p>Our experience will appear here.</p>"}</div>` +
  (E.proof.length ? `<h2>Proof</h2><div class="proof">${E.proof.map((p) => `<img src="${p}" alt="Proof of our AI practice" loading="lazy">`).join("")}</div>` : "");
}

const who = $("#member-list");
if (who) who.innerHTML = members.map((m) => {
  const pic = m.photo ? `<img class="avatar" src="${m.photo}" alt="Photo of ${m.name}">`
    : `<span class="avatar ph" aria-hidden="true">${m.name.charAt(0)}</span>`;
  const link = m.instagram ? `<a href="${m.instagram}" target="_blank" rel="noopener" title="Open ${m.name}'s Instagram" aria-label="Open ${m.name}'s Instagram">${pic}</a>` : pic;
  return `<li class="card person">${link}<h3>${m.name}</h3><p class="meta">${m.role || ""}</p><p>${m.bio || ""}</p></li>`;
}).join("");

const toTop = document.createElement("button");
toTop.className = "top"; toTop.type = "button"; toTop.hidden = true; toTop.textContent = "\u2191";
toTop.setAttribute("aria-label", "Back to top"); document.body.append(toTop);
addEventListener("scroll", () => { toTop.hidden = scrollY < 400; }, { passive: true });
toTop.onclick = () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
