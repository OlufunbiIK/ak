{
/* ---------- sections ---------- */
const VIEWS = [
  ["home", "Now", "What's happening"],
  ["programme", "Programme", "Order of service"],
  ["seat", "Find your seat", "Your table"],
  ["story", "Our story", "And in loving memory"],
  ["people", "Who's who", "Bridal party, MC, DJ"],
  ["location", "Location", "Chapel & hall, directions"],
  ["menu", "Menu", "What we're eating"],
  ["gift", "Bless the couple", "Send a gift"]
];

/* ---------- the day ---------- */
const TEXTS = {
  hymn: { kind: "Opening hymn · all stand", title: "Amazing Grace", src: "John Newton, 1779. Final verse traditional.", verses: [
    "Amazing grace! How sweet the sound\nThat saved a wretch like me!\nI once was lost, but now am found;\nWas blind, but now I see.",
    "’Twas grace that taught my heart to fear,\nAnd grace my fears relieved;\nHow precious did that grace appear\nThe hour I first believed!",
    "Through many dangers, toils, and snares,\nI have already come;\n’Tis grace hath brought me safe thus far,\nAnd grace will lead me home.",
    "The Lord has promised good to me,\nHis word my hope secures;\nHe will my shield and portion be,\nAs long as life endures.",
    "Yea, when this flesh and heart shall fail,\nAnd mortal life shall cease,\nI shall possess, within the veil,\nA life of joy and peace.",
    "When we’ve been there ten thousand years,\nBright shining as the sun,\nWe’ve no less days to sing God’s praise\nThan when we’d first begun."] },
  ruth: { kind: "First reading · read by Mama Nkechi", title: "Ruth 1:16–17", src: "King James Version.", numbered: 16, verses: [
    "And Ruth said, Intreat me not to leave thee, or to return from following after thee: for whither thou goest, I will go; and where thou lodgest, I will lodge: thy people shall be my people, and thy God my God:",
    "Where thou diest, will I die, and there will I be buried: the LORD do so to me, and more also, if ought but death part thee and me."] },
  cor: { kind: "Second reading · read by Chiamaka", title: "1 Corinthians 13:4–8", src: "King James Version.", numbered: 4, verses: [
    "Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up,",
    "Doth not behave itself unseemly, seeketh not her own, is not easily provoked, thinketh no evil;",
    "Rejoiceth not in iniquity, but rejoiceth in the truth;",
    "Beareth all things, believeth all things, hopeth all things, endureth all things.",
    "Charity never faileth."] },
  vows: { kind: "Say it with them", title: "The vows", src: "Traditional wording. Couples can use their own.", verses: [
    "I, Kunle, take you, Adaeze, to be my wedded wife, to have and to hold from this day forward, for better, for worse, for richer, for poorer, in sickness and in health, to love and to cherish, till death do us part.",
    "I, Adaeze, take you, Kunle, to be my wedded husband, to have and to hold from this day forward, for better, for worse, for richer, for poorer, in sickness and in health, to love and to cherish, till death do us part."] }
};
const DAY = {
  vows: [
    [570, "Guests arrive and are seated", "Ushers in emerald", "Doors close at 10:15, so come early."],
    [600, "Processional", "The bridal train, then Adaeze with her uncle", "Instrumental: Pachelbel’s Canon in D."],
    [610, "Opening prayer and hymn", "Led by the choir", "", "hymn"],
    [620, "First reading", "Ruth 1:16–17 · Mama Nkechi", "", "ruth"],
    [625, "Second reading", "1 Corinthians 13:4–8 · Chiamaka", "", "cor"],
    [630, "The homily", "Rev. Fr. Michael Eze"],
    [650, "Exchange of vows", "Adaeze & Kunle", "Phones down for this one 💚 Our photographer has it covered.", "vows"],
    [660, "Exchange of rings", "With the best man, Seun"],
    [670, "Signing of the register", "Families and witnesses", "Family photos follow at the chapel steps."],
    [690, "Recessional", "Mr & Mrs Adeyemi", "Follow them out with your loudest cheer."]
  ],
  party: [
    [840, "Guests arrive · small chops", "Find your seat from the menu ☰", "Puff-puff, peppered gizzard and mosa are going round."],
    [885, "Introduction of families", "The Okeke and Adeyemi families"],
    [900, "The grand entrance", "Adaeze & Kunle, with the bridal train", "Get your naira and your best dance move ready 💸"],
    [920, "Opening prayer and toast", "MC Gbenga"],
    [940, "Lunch is served", "See the menu"],
    [980, "Cutting of the cake", "The couple"],
    [1000, "First dance", "Adaeze & Kunle"],
    [1020, "Spraying and dance floor opens", "DJ Ozzy on the decks", "Aunties first, then everybody 🕺🏾"],
    [1110, "Vote of thanks", "Both families"],
    [1140, "The couple’s exit", "Line up with your sparklers", "Sparklers are at the door. Form a tunnel and make noise!"]
  ]
};
const ENDS = { vows: 720, party: 1230 };
const STARTS = [["Processional", 600], ["Exchange of vows", 652], ["Grand entrance", 901], ["First dance", 1001], ["The exit", 1141]];
const PEOPLE = [["C","Chiamaka Obi","Chief bridesmaid","chiamaka"],["S","Seun Adeyemi","Best man","seun"],["M","Rev. Fr. Michael Eze","Officiating minister","michael"],["G","MC Gbenga","Master of ceremonies","gbenga"],["O","DJ Ozzy","On the decks","ozzy"],["N","Mama Nkechi","Head of ushers","nkechi"]];
const MENU = [["SMALL CHOPS","Puff-puff, peppered gizzard and mosa"],["MAINS","Native jollof · fried rice and turkey · nkwobi · ofada with ayamase"],["SOMETHING SWEET","Red velvet wedding cake"],["DRINKS","Chapman, zobo and palm wine"]];
/* the seven tables: photo, spot on the hall photo (x%, y%), napkin colour, where to find it, guests */
const TABLES = [
  { name: "Rose", img: "rose", x: 21, y: 74, c: "#e8a9b4", where: "Front left, first table you see", guests: ["Chinedu Okafor", "Aunty Bola", "Ifeoma", "Tayo"] },
  { name: "Gold", img: "gold", x: 84, y: 74, c: "#c9a96e", where: "Front right, by the entrance", guests: ["Uncle Emeka", "Funke", "Dami", "Amaka"] },
  { name: "Ivory", img: "ivory", x: 36, y: 66, c: "#efe6d2", where: "Middle left, by the dance floor", guests: ["Pastor Femi", "Mrs. Adeyemi", "Kelechi", "Bisola"] },
  { name: "Emerald", img: "emerald", x: 68, y: 64, c: "#0f4d3f", where: "Middle right, by the dance floor", guests: ["Ngozi", "Obinna", "Toyin", "Femi Bankole"] },
  { name: "Palm", img: "palm", x: 14, y: 60, c: "#a7c4b5", where: "Back left, near the stage", guests: ["Chioma", "Segun", "Halima", "Uche"] },
  { name: "Champagne", img: "champagne", x: 87, y: 66, c: "#e3cfae", where: "Far right, beside the DJ", guests: ["Tobi", "Bayo", "Lanre", "Ebuka"] },
  { name: "Fern", img: "fern", x: 8, y: 70, c: "#7d8a4a", where: "Far left, along the wall", guests: ["Grandma Okeke", "Aunty Nneka", "Chuka", "Ada"] }
];
const RX = ["🙌", "🥹", "🔥"];

const $ = (s) => document.querySelector(s);
const all = [...DAY.vows.map((x) => ({ part: "vows", m: x[0], title: x[1], who: x[2], note: x[3], text: x[4] })),
             ...DAY.party.map((x) => ({ part: "party", m: x[0], title: x[1], who: x[2], note: x[3], text: x[4] }))];
all.forEach((x, i) => { const n = all[i + 1]; x.end = n && n.part === x.part ? n.m : ENDS[x.part]; x.i = i; });

/* ---------- wedding clock: printed times; the demo plays the day live from the moment you pick ---------- */
let startAt = 652, t0 = Date.now(), skip = 0;
const virt = () => startAt + (Date.now() - t0) / 60000 + skip;
const hm = (m) => { m = Math.floor(m); const h = Math.floor(m / 60) % 24; return `${(h % 12) || 12}:${String(m % 60).padStart(2, "0")}`; };
const ap = (m) => (Math.floor(m / 60) % 24 < 12 ? "am" : "pm");
const fmt = (m) => `${hm(m)} ${ap(m)}`;
const counts = {};

function state(m) {
  if (m < all[0].m) return { pre: true };
  if (m >= ENDS.party) return { over: true };
  const cur = all.find((x) => m >= x.m && m < x.end);
  if (!cur) return { gap: true, next: all.find((x) => x.m > m) };
  return { cur, next: all[cur.i + 1] };
}

function renderList() {
  const m = virt(), s = state(m);
  for (const part of ["vows", "party"]) {
    $("#tl-" + part).innerHTML = all.filter((x) => x.part === part).map((x) => {
      const st = x.end <= m ? "done" : s.cur === x ? "now" : "";
      const pct = st === "now" ? Math.min(100, ((m - x.m) / (x.end - x.m)) * 100) : 0;
      return `<li class="it ${st}" id="it-${x.i}">
        <div class="tm">${hm(x.m)}<small>${ap(x.m)}</small></div>
        <div class="card">
          <h3>${x.title}${st === "now" ? '<span class="badge">Live</span>' : ""}</h3>
          <p class="who">${x.who}</p>${x.note ? `<p class="note">${x.note}</p>` : ""}
          ${st === "now" ? `<div class="mbar"><i style="width:${pct}%"></i></div>` : ""}
          <div class="row">${x.text ? `<button type="button" class="sing" data-text="${x.text}">${x.text === "hymn" ? "Sing along" : x.text === "vows" ? "Say the vows" : "Read along"}</button>` : ""}
          ${RX.map((e, j) => `<button type="button" class="rx" data-k="${x.i}-${j}" data-e="${e}">${e} <span>${counts[x.i + "-" + j] || 0}</span></button>`).join("")}</div>
        </div></li>`;
    }).join("");
  }
  $("#gapNote").innerHTML = s.gap ? `<p class="gap">Break time · head to the Atrium. Small chops start at ${fmt(840)}.</p>` : "";
}

function renderLive() {
  const m = virt(), s = state(m), clock = fmt(m), live = !!s.cur;
  let title, who = "", left = "", where = "", pct = 0, nx = s.next;
  if (s.pre) { title = "The day begins soon"; who = "Guests arrive at the chapel"; nx = all[0]; $("#lcState").textContent = "Coming up"; }
  else if (s.over) { title = "That’s a wrap 🤍"; who = "Thank you for celebrating with us"; $("#lcState").textContent = "All done"; }
  else if (s.gap) { title = "Break · on to the party"; who = "Make your way to the Atrium, Victoria Island"; $("#lcState").textContent = "In between"; pct = ((m - 720) / 120) * 100; left = `${Math.ceil(840 - m)} min to the party`; where = "The Atrium"; }
  else {
    title = s.cur.title; who = s.cur.who; $("#lcState").textContent = "Happening now";
    pct = ((m - s.cur.m) / (s.cur.end - s.cur.m)) * 100;
    left = `${Math.max(1, Math.ceil(s.cur.end - m))} min left`;
    where = s.cur.part === "vows" ? "St. Lumen Chapel" : "The Atrium";
  }
  $("#clock").textContent = clock;
  $("#lcTitle").textContent = title; $("#lcWho").textContent = who;
  $("#lcRing").style.strokeDashoffset = 326.7 * (1 - Math.max(0, Math.min(100, pct)) / 100);
  const mm = left.match(/^(\d+)/);
  $("#lcMin").textContent = mm ? mm[1] : s.over ? "✓" : "…";
  $("#lcUnit").textContent = mm ? left.replace(/^\d+\s*/, "") : s.over ? "all done" : "starting soon";
  $("#lcWhere").textContent = where ? "📍 " + where : "";
  const pv = s.cur ? all[s.cur.i - 1] : all.filter((x) => x.m <= m).pop();
  $("#pvTitle").textContent = pv && (!s.cur || pv.part === s.cur.part || s.cur.i > 0) ? pv.title : "–";
  $("#nwTitle").textContent = s.cur ? s.cur.title : title;
  $("#nxT").textContent = nx ? "Next · " + fmt(nx.m) : "Next";
  $("#nxTitle").textContent = nx ? nx.title : "Safe journey home";
  const short = live ? "Now · " + s.cur.title : title;
  $("#mNow").textContent = `${short} · ${clock}`; $("#dNow").textContent = short; $("#dClock").textContent = clock;
  ["#dot", "#mDot", "#dDot"].forEach((id) => $(id).classList.toggle("off", !live));
  return s.cur ? s.cur.i : -1;
}

let lastCur = null;
function tick(force) {
  const cur = renderLive();
  if (force || cur !== lastCur) { renderList(); lastCur = cur; }
  else if (cur >= 0) { const x = all[cur], bar = document.querySelector(`#it-${cur} .mbar i`); if (bar) bar.style.width = Math.min(100, ((virt() - x.m) / (x.end - x.m)) * 100) + "%"; }
}

$("#starts").innerHTML = STARTS.map(([l, m]) => `<button type="button" class="chip${m === startAt ? " on" : ""}" data-m="${m}">${l}</button>`).join("") + `<button type="button" class="chip skip" id="skip">Skip 5 min ›</button>`;
$("#starts").addEventListener("click", (e) => {
  const b = e.target.closest(".chip"); if (!b) return;
  if (b.id === "skip") { skip += 5; tick(true); return; }
  startAt = +b.dataset.m; t0 = Date.now(); skip = 0;
  document.querySelectorAll("#starts .chip[data-m]").forEach((c) => c.classList.toggle("on", c === b));
  tick(true);
});

/* ---------- navigation: one section at a time ---------- */
const drawer = $("#drawer"), burger = $("#burger"), appbar = $("#appbar");
let pendingScroll = null;
$("#nav").innerHTML = VIEWS.map(([id, label, sub], i) => `<li><a href="#${id}" data-v="${id}"><span class="n">${String(i + 1).padStart(2, "0")}</span><span><b>${label}</b><small>${sub}</small></span></a></li>`).join("");
const openDrawer = (o) => { drawer.classList.toggle("open", o); drawer.setAttribute("aria-hidden", String(!o)); burger.setAttribute("aria-expanded", String(o)); document.body.style.overflow = o ? "hidden" : ""; };
burger.addEventListener("click", () => openDrawer(true));
drawer.addEventListener("click", (e) => { if (e.target.closest("[data-close]") || e.target.closest("a")) openDrawer(false); });

function show() {
  const id = VIEWS.some((v) => v[0] === location.hash.slice(1)) ? location.hash.slice(1) : "home";
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("on", v.id === "v-" + id));
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("on", a.dataset.v === id));
  const v = VIEWS.find((x) => x[0] === id);
  $("#abTitle").textContent = v[1];
  appbar.classList.toggle("clear", id === "home" && scrollY < 200);
  // a "next section" card at the bottom of each page
  const i = VIEWS.findIndex((x) => x[0] === id), nx = VIEWS[i + 1];
  document.querySelectorAll(".nextp").forEach((n) => n.remove());
  if (nx && id !== "home") document.querySelector(`#v-${id} main`).insertAdjacentHTML("beforeend", `<a class="nextp" href="#${nx[0]}"><span><small>Next</small><b>${nx[1]}</b></span><span class="arrow">›</span></a>`);
  if (pendingScroll) { const el = document.getElementById(pendingScroll); pendingScroll = null; requestAnimationFrame(() => el && el.scrollIntoView({ block: "center" })); }
  else window.scrollTo(0, 0);
}
addEventListener("hashchange", show);
addEventListener("scroll", () => appbar.classList.toggle("clear", $("#v-home").classList.contains("on") && scrollY < 200), { passive: true });
$("#go").addEventListener("click", () => {
  const n = document.querySelector(".it.now") || document.querySelector(".it:not(.done)");
  pendingScroll = n ? n.id : null;
  if (location.hash === "#programme") show(); else location.hash = "programme";
});
document.querySelectorAll("[data-scroll]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); document.getElementById(a.dataset.scroll).scrollIntoView({ behavior: "smooth" }); }));

/* reactions with floating emoji */
document.addEventListener("click", (e) => {
  const b = e.target.closest(".rx"); if (!b) return;
  const k = b.dataset.k; counts[k] = (counts[k] || 0) + 1;
  b.querySelector("span").textContent = counts[k];
  b.classList.add("hit"); setTimeout(() => b.classList.remove("hit"), 250);
  const r = b.getBoundingClientRect(), f = document.createElement("span");
  f.className = "float"; f.textContent = b.dataset.e; f.style.left = r.left + 8 + "px"; f.style.top = r.top - 10 + "px";
  f.style.setProperty("--x", (Math.random() * 60 - 30) + "px");
  document.body.appendChild(f); setTimeout(() => f.remove(), 1200);
});

/* lyrics and readings sheet */
const sheet = $("#sheet");
document.addEventListener("click", (e) => {
  const b = e.target.closest(".sing"); if (!b) return;
  const t = TEXTS[b.dataset.text];
  $("#shKind").textContent = t.kind; $("#shTitle").textContent = t.title; $("#shSrc").textContent = t.src;
  $("#shBody").innerHTML = t.verses.map((v, i) => t.numbered
    ? `<p class="vs"><sup>${t.numbered + i}</sup>${v}</p>`
    : `<p class="vs" style="white-space:pre-line"><span class="n">${b.dataset.text === "vows" ? (i ? "The bride" : "The groom") : "Verse " + (i + 1)}</span>${v}</p>`).join("");
  sheet.classList.add("open"); document.body.style.overflow = "hidden"; $("#shX").focus();
});
const close = () => { sheet.classList.remove("open"); document.body.style.overflow = ""; };
$("#shX").addEventListener("click", close);
sheet.addEventListener("click", (e) => { if (e.target === sheet) close(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { close(); openDrawer(false); } });

/* seat finder with the hall map */
const pins = $("#pins");
pins.innerHTML = TABLES.map((t, i) => `<button type="button" class="pin" data-i="${i}" style="left:${t.x}%;top:${t.y}%;--c:${t.c}"><i></i>${t.name}</button>`).join("");
function showTable(i, guest) {
  const t = TABLES[i];
  pins.querySelectorAll(".pin").forEach((p) => p.classList.toggle("me", +p.dataset.i === i));
  const mates = t.guests.filter((g) => g !== guest).slice(0, 3).join(", ");
  $("#seatOut").innerHTML = `<div class="tcard"><img src="img/tables/${t.img}.jpg" alt="Table ${t.name}"><div class="tb">
    <small>${guest ? `Welcome, ${guest}! You’re seated at` : "This is"}</small><div class="tn">Table ${t.name}</div>
    <p>${guest ? "with " + mates : "Seated here: " + t.guests.join(", ")}</p><span class="where">📍 ${t.where}</span></div></div>`;
}
pins.addEventListener("click", (e) => { const p = e.target.closest(".pin"); if (p) showTable(+p.dataset.i); });
$("#seatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = $("#seatIn").value.trim().toLowerCase(), out = $("#seatOut");
  if (!q) { out.innerHTML = ""; return; }
  for (let i = 0; i < TABLES.length; i++) {
    const hit = TABLES[i].guests.find((n) => n.toLowerCase().includes(q));
    if (hit) { showTable(i, hit); $("#seatOut").scrollIntoView({ behavior: "smooth", block: "nearest" }); return; }
  }
  pins.querySelectorAll(".pin").forEach((p) => p.classList.remove("me"));
  out.innerHTML = `<div class="place"><small>We couldn’t find that name</small><div class="tn" style="font-size:34px">Ask Mama Nkechi</div><p>She’s at the door with the full seating list.</p></div>`;
});

$("#peopleList").innerHTML = PEOPLE.map((p) => `<div class="p"><div class="av">${p[0]}${p[3] ? `<img src="img/people/${p[3]}.jpg" alt="" onerror="this.remove()">` : ""}</div><b>${p[1]}</b><span>${p[2]}</span></div>`).join("");
$("#menuList").innerHTML = MENU.map((m) => `<h3>${m[0]}</h3><p>${m[1]}</p>`).join("");

tick(true);
show();
const ticker = setInterval(() => tick(false), 5000);
}
