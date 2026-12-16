/* =====================================================
   script.js: all the content lives in the DATA section.
   Edit the lists below to personalise your portfolio.
   ===================================================== */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

/* ================= 1. DATA (EDIT THIS) ================= */

// Skills: n = name, l = how confident you feel (0-100). Delete lines you haven't learned.
const skills = {
  "Programming Languages": [{n:"C",l:40},{n:"Python",l:35},{n:"Java",l:25},{n:"JavaScript",l:30}],
  "Web Development": [{n:"HTML",l:55},{n:"CSS",l:45},{n:"JavaScript (Web)",l:30}],
  "CS Fundamentals": [{n:"Data Structures & Algorithms",l:15},{n:"Object-Oriented Programming",l:20},{n:"Database Management Systems",l:15},{n:"Computer Networks",l:10},{n:"Operating Systems",l:10}],
  "Tools & Platforms": [{n:"Git & GitHub",l:25},{n:"VS Code",l:60},{n:"MySQL",l:15},{n:"Linux basics",l:15}]
};

// Achievements: link is optional (use "" if none). img = path to proof image, e.g. "images/proof1.jpg".
const achievements = [
  {cat:"Academic", title:"[SAMPLE] Good semester result", desc:"Replace with your real result or academic recognition.", date:"Semester 1", link:"", img:""},
  {cat:"Programming", title:"[SAMPLE] HackerRank problems solved", desc:"Add the number of problems you solved and your profile link.", date:"2026", link:"", img:""},
  {cat:"Projects", title:"[SAMPLE] Built a personal portfolio", desc:"This website! Add your GitHub link once it is uploaded.", date:"2026", link:"", img:""},
  {cat:"Technical Events", title:"[SAMPLE] Attended a technical workshop", desc:"Add the workshop name, organiser and what you learned.", date:"Add date", link:"", img:""},
  {cat:"Learning", title:"[SAMPLE] Completed an online course", desc:"Add the course name (for example NPTEL) and platform.", date:"Add date", link:"", img:""},
  {cat:"Leadership", title:"[SAMPLE] Volunteered at a college event", desc:"Describe your role in a tech event, club or peer-learning session.", date:"Add date", link:"", img:""}
];

// Projects: gh and demo are links. Use "" if not ready yet.
const projects = [
  {t:"Personal Portfolio Website", d:"A responsive portfolio built to showcase my learning journey.", tech:["HTML","CSS","JavaScript"], gh:"", demo:""},
  {t:"Simple Calculator", d:"Performs basic arithmetic with a clean button layout.", tech:["HTML","CSS","JavaScript"], gh:"", demo:""},
  {t:"Student Record Management", d:"Add, search, update and delete student records from the console.", tech:["Python"], gh:"", demo:""},
  {t:"To-Do List App", d:"Add, complete and delete daily tasks in the browser.", tech:["JavaScript"], gh:"", demo:""},
  {t:"Library Management System", d:"Tracks books and members using a database.", tech:["Python","MySQL"], gh:"", demo:""},
  {t:"Number Guessing Game", d:"The computer picks a number and gives hints as you guess.", tech:["Python"], gh:"", demo:""},
  {t:"Tic-Tac-Toe Game", d:"A two-player game with win and draw detection.", tech:["HTML","CSS","JavaScript"], gh:"", demo:""}
];

// Certificates: img = path to certificate image (optional)
const certs = [
  {t:"[SAMPLE] Programming Certificate", org:"Issuing organisation", date:"Add date", img:""},
  {t:"[SAMPLE] Python Certification", org:"Issuing organisation", date:"Add date", img:""},
  {t:"[SAMPLE] Web Development Certificate", org:"Issuing organisation", date:"Add date", img:""},
  {t:"[SAMPLE] Database Certificate", org:"Issuing organisation", date:"Add date", img:""},
  {t:"[SAMPLE] Technical Workshop Certificate", org:"Issuing organisation", date:"Add date", img:""},
  {t:"[SAMPLE] Online Course Completion", org:"Issuing organisation", date:"Add date", img:""}
];

// Workshops and activities timeline
const activities = [
  {when:"Add date", t:"[SAMPLE] College workshop", d:"Name of the workshop and what you learned."},
  {when:"Add date", t:"[SAMPLE] Technical seminar or tech fest", d:"Describe your participation."},
  {when:"Add date", t:"[SAMPLE] Hackathon or coding bootcamp", d:"Add only if you really took part."},
  {when:"Add date", t:"[SAMPLE] Volunteering / peer learning", d:"Describe your role."}
];

// Education timeline
const education = [
  {when:"2026 – 2029 (expected)", t:"Bachelor of Computer Applications (BCA), First Year", d:"Jain University Kochi"},
  {when:"Add years", t:"Previous qualification (Higher Secondary)", d:"Add your school, board and stream."}
];

/* ================= 2. RENDER FUNCTIONS ================= */

// Skills (with edit mode so unlearned skills can be removed)
function renderSkills() {
  let html = "";
  for (const group in skills) {
    html += `<div class="skill-group"><h3>${group}</h3><div class="skills">`;
    skills[group].forEach((s, i) => {
      html += `<div class="skill"><strong>${s.n}</strong>
        <button data-g="${group}" data-i="${i}" aria-label="Remove ${s.n}">✕</button>
        <div class="bar"><i style="width:${s.l}%"></i></div></div>`;
    });
    html += `</div></div>`;
  }
  $("#skillList").innerHTML = html;
}
$("#editSkills").onclick = () => {
  const on = $("#skillList").classList.toggle("editing");
  $("#editSkills").textContent = on ? "Done" : "Edit skills";
};
$("#skillList").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  skills[b.dataset.g].splice(b.dataset.i, 1); // remove the skill
  renderSkills();
};

// Achievements with category filter
let activeCat = "All";
function renderAchievements() {
  const cats = ["All", ...new Set(achievements.map((a) => a.cat))];
  $("#achFilters").innerHTML = cats.map((c) => `<button class="${c === activeCat ? "on" : ""}" data-c="${c}">${c}</button>`).join("");
  $("#achList").innerHTML = achievements.map((a, i) => (activeCat === "All" || a.cat === activeCat) ? `
    <article class="card ach"><span class="badge">${a.cat}</span>
      <h3>${a.title}</h3><p class="muted">${a.desc}</p><p class="meta">${a.date}</p>
      <button class="ph" data-proof="${i}">Proof / certificate image</button>
      ${a.link ? `<a href="${a.link}" target="_blank" rel="noopener">View link</a>` : `<span class="meta">No link added yet</span>`}
    </article>` : "").join("");
}
$("#achFilters").onclick = (e) => {
  if (e.target.dataset.c) { activeCat = e.target.dataset.c; renderAchievements(); }
};
$("#achList").onclick = (e) => {
  const b = e.target.closest("[data-proof]");
  if (b) { const a = achievements[b.dataset.proof]; openModal(a.title, a.img); }
};

// Projects (click a card to open or close details)
function renderProjects() {
  $("#projList").innerHTML = projects.map((p) => `
    <article class="card proj" tabindex="0">
      <div class="ph" role="img" aria-label="${p.t} preview placeholder"><span>Preview image</span></div>
      <h3>${p.t}</h3>
      <div class="tags">${p.tech.map((t) => `<span>${t}</span>`).join("")}</div>
      <p class="more">${p.d}</p>
      <div class="btn-row">
        <a class="btn small ghost" href="${p.gh || "#projects"}" ${p.gh ? 'target="_blank" rel="noopener"' : 'data-empty="GitHub link"'}>GitHub</a>
        <a class="btn small" href="${p.demo || "#projects"}" ${p.demo ? 'target="_blank" rel="noopener"' : 'data-empty="Live demo link"'}>Live Demo</a>
      </div>
    </article>`).join("");
}
$("#projList").onclick = (e) => {
  const empty = e.target.closest("[data-empty]");
  if (empty) { e.preventDefault(); alert(empty.dataset.empty + " not added yet. Add it in js/script.js."); return; }
  if (e.target.closest("a")) return;
  const card = e.target.closest(".proj");
  if (card) card.classList.toggle("open");
};

// Certificates
function renderCerts() {
  $("#certList").innerHTML = certs.map((c, i) => `
    <article class="card cert"><h3>${c.t}</h3>
      <p class="muted">${c.org}</p><p class="meta">${c.date}</p>
      <button class="btn small" data-cert="${i}">View Certificate</button></article>`).join("");
}
$("#certList").onclick = (e) => {
  const b = e.target.closest("[data-cert]");
  if (b) { const c = certs[b.dataset.cert]; openModal(c.t, c.img); }
};

// Timelines
function renderTimeline(el, items) {
  el.innerHTML = items.map((x) => `<li><b>${x.t}</b><span class="meta">${x.when}</span><p class="muted">${x.d}</p></li>`).join("");
}

/* ================= 3. PREVIEW MODAL ================= */
function openModal(title, img) {
  $("#modalTitle").textContent = title;
  $("#modalBody").innerHTML = img
    ? `<img src="${img}" alt="${title}" style="width:100%;border-radius:12px">`
    : `<div class="ph">No image added yet</div><p class="muted">Add an image path in js/script.js.</p>`;
  $("#modal").showModal();
}
$("#closeModal").onclick = () => $("#modal").close();
$("#modal").onclick = (e) => { if (e.target.id === "modal") $("#modal").close(); };

/* ================= 4. NAVIGATION, SCROLL, THEME ================= */
$("#burger").onclick = () => {
  const open = $("#menu").classList.toggle("open");
  $("#burger").setAttribute("aria-expanded", open);
};
$$("#menu a").forEach((a) => a.addEventListener("click", () => $("#menu").classList.remove("open")));

const sections = $$("main section[id]");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.width = (scrollY / max) * 100 + "%";        // progress line
  $("#toTop").classList.toggle("show", scrollY > 500);              // back-to-top
  let current = "home";                                             // active nav link
  sections.forEach((s) => { if (scrollY >= s.offsetTop - 120) current = s.id; });
  $$("#menu a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});
$("#toTop").onclick = () => scrollTo({ top: 0, behavior: "smooth" });

// Dark / light mode (remembered in the browser)
try { const saved = localStorage.getItem("theme"); if (saved) document.documentElement.dataset.theme = saved; } catch (e) {}
$("#themeBtn").onclick = () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
};

// Scroll reveal
function setupReveal() {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("show"); io.unobserve(en.target); }
  }), { threshold: 0.08 });
  $$(".reveal").forEach((el) => io.observe(el));
}

/* ================= 5. TYPING ANIMATION ================= */
const words = ["BCA Student", "Full-Stack Learner", "Problem Solver", "Future Developer"];
let w = 0, ch = 0, deleting = false;
function type() {
  const word = words[w];
  ch += deleting ? -1 : 1;
  $("#typed").textContent = word.slice(0, ch);
  let delay = deleting ? 50 : 100;
  if (!deleting && ch === word.length) { deleting = true; delay = 1400; }
  else if (deleting && ch === 0) { deleting = false; w = (w + 1) % words.length; delay = 400; }
  setTimeout(type, delay);
}

/* ================= 6. CONTACT FORM VALIDATION ================= */
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = { name: $("#fName"), email: $("#fEmail"), subject: $("#fSubject"), msg: $("#fMsg") };
  const errors = {
    name: f.name.value.trim().length < 2 ? "Enter your name (at least 2 letters)." : "",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value) ? "" : "Enter a valid email like name@example.com.",
    subject: f.subject.value.trim() ? "" : "Enter a subject.",
    msg: f.msg.value.trim().length < 10 ? "Write a message of at least 10 characters." : ""
  };
  let ok = true;
  for (const k in f) {
    f[k].parentElement.querySelector(".err").textContent = errors[k];
    if (errors[k]) ok = false;
  }
  if (!ok) { $("#formNote").textContent = "Please fix the errors above."; return; }
  // No backend here, so we open the visitor's email app instead of pretending to send.
  const body = `${f.msg.value}\n\nFrom: ${f.name.value} (${f.email.value})`;
  location.href = `mailto:your.email@example.com?subject=${encodeURIComponent(f.subject.value)}&body=${encodeURIComponent(body)}`;
  $("#formNote").textContent = "Your email app should open. This site has no server, so nothing is sent automatically.";
});

/* ================= 7. START EVERYTHING ================= */
$("#year").textContent = new Date().getFullYear();
renderSkills(); renderAchievements(); renderProjects(); renderCerts();
renderTimeline($("#actTimeline"), activities);
renderTimeline($("#eduTimeline"), education);
setupReveal(); type();
