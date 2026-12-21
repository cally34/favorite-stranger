/* ========== CUSTOMIZE: landing page ========== */
const site = { greeting: "for my favorite stranger", subtitle: "i grew our favorite—lily flowers. like my devotion and love, the will never wilt", button: "open your letter" };

/* ========== CUSTOMIZE: letters (add as many as you like) ========== */
const letters = [
  { title: "a letter for you", date: "december 21, 2026", content: `
      write your personal message here.

      another paragraph goes here.` },
  { title: "things i never said", date: "another special day", content: `
      write another personal message here.` },
  { title: "when you miss me", date: "any night at all", content: `
      write something to be read on a hard day.` }
];

/* ========== CUSTOMIZE: songs ========== */
const playlist = [
  { title: "Apocalypse", artist: "Cigarettes After Sex", cover: "images/album-covers/CAS.jpg", audio: "music/Apocalypse.mp3" },
  { title: "Thoroughfare", artist: "Ethel Cain", cover: "images/album-covers/ethel.jpg", audio: "music/Thoroughfare.mp3" },
  { title: "Fade Into You", artist: "Mazzy Star", cover: "images/album-covers/mazzy.jpg", audio: "music/Fade Into You.mp3" }
];

/* ========== CUSTOMIZE: collage  [type, position, text or image path] ==========
   your own cut-out: ["img", "right:3%;top:50%", "images/decorations/skull.png"] */
const decorations = [
  ["news","left:-40px;top:5%;--r:-8deg"], ["news","right:-50px;bottom:18%;--r:7deg"],
  ["check","right:-40px;top:-30px;--r:12deg"], ["check","left:-50px;bottom:8%;--r:-14deg"],
  ["moon","left:5%;bottom:26%"], ["vinyl","right:-70px;top:34%"],
  ["card","left:3%;top:42%;--r:-16deg","A♠︎"], ["card","left:7%;top:44%;--r:8deg","A♥︎"],
  ["glyph","right:8%;top:12%","♄"], ["glyph","left:14%;top:6%","☽"], ["glyph","right:10%;bottom:20%","☠︎"],
  ["star","left:20%;bottom:16%"], ["star","right:19%;top:24%"], ["moth","left:12%;top:24%"], ["moth","right:12%;top:60%"]
];

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const make = (tag, text = "", cls = "") => Object.assign(document.createElement(tag), { textContent: text, className: cls });
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- collage + stars ---------- */
const scrap = "and i kept every small thing you said, folded between these pages where the lilies dried and the clocks forgot to move. ".repeat(3);
for (const [type, pos, value] of decorations) {
  const el = make(type === "img" ? "img" : "div", type === "news" ? scrap : type === "img" ? "" : value, type);
  el.style.cssText = pos;
  if (type === "img") { el.alt = ""; el.onerror = () => el.remove(); el.src = value; }
  $("#collage").append(el);
}
for (let i = 0; i < 45; i++) {
  const s = make("i");
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:-${Math.random()*9}s`;
  $("#collage").append(s);
}

/* ---------- ASCII lilies ----------
   Shapes are painted on a tiny canvas, then cut into characters by a text mask.
   The tiny canvas, blurred, doubles as the glow. */
const W = 90, H = 112, S = 8;
const glow = $("#glow"), out = $("#ascii");
glow.width = W; glow.height = H; out.width = W*S; out.height = H*S;
const a = glow.getContext("2d"), o = out.getContext("2d");
const masks = [0, 1].map(() => {
  const m = document.createElement("canvas"); m.width = W*S; m.height = H*S;
  const c = m.getContext("2d");
  Object.assign(c, { font: `bold ${S*1.4}px monospace`, textAlign: "center", textBaseline: "middle", fillStyle: "#fff" });
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) c.fillText("@#%&8*+=$"[Math.random()*9|0], x*S+S/2, y*S+S/2);
  return m;
});
const ease = v => { v = Math.max(0, Math.min(1, v)); return v*v*(3-2*v); };

function line(x, y, cx, cy, ex, ey, width, color, grow = 1) {
  const q = 1-grow;
  a.beginPath(); a.moveTo(x, y);
  a.quadraticCurveTo(x+(cx-x)*grow, y+(cy-y)*grow, q*q*x+2*q*grow*cx+grow*grow*ex, q*q*y+2*q*grow*cy+grow*grow*ey);
  a.lineWidth = width; a.strokeStyle = color; a.lineCap = "round"; a.stroke();
}
function petal(angle, len, wid) {
  a.save(); a.rotate(angle);
  const g = a.createLinearGradient(0, 0, len || 1, 0);
  [[0,"#e6e2ae"],[.25,"#e4a5ba"],[.55,"#9d2c5a"],[1,"#d67b9c"]].forEach(s => g.addColorStop(...s));
  a.beginPath(); a.moveTo(0, 0);
  a.bezierCurveTo(len*.25, -wid, len*.7, -wid*.8, len, 0);
  a.bezierCurveTo(len*.7, wid*.8, len*.25, wid, 0, 0);
  a.fillStyle = g; a.fill();
  a.lineWidth = 1; a.strokeStyle = "#ffe3ee"; a.stroke();
  line(0, 0, len*.5, wid*.12, len*.82, 0, .8, "#ffd0de");
  a.fillStyle = "#4f0c2c";
  for (let i = 1; i < 7; i++) a.fillRect(len*(.2+i*.06), ((i*37)%7-3)*wid*.1, 1, 1);
  a.restore();
}
function lily(x, y, r, turn, t, delay) {
  const size = ease((t-delay+.5)/.9), open = ease((t-delay)/2.8);
  if (!size) return;
  a.save(); a.translate(x, y); a.scale(size, size*.92); a.rotate(Math.sin(t*.8+delay)*.035);
  for (const i of [0,2,4,1,3,5]) {
    const goal = turn + i*Math.PI/3 + Math.PI/2;
    const spread = Math.atan2(Math.sin(goal), Math.cos(goal));
    petal(-Math.PI/2 + spread*(.08+.92*open), r*(.65+.35*open), r*(i%2 ? .3 : .42)*(.45+.55*open));
  }
  a.fillStyle = "#e59a55";
  for (let i = -2; i < 3; i++) {
    const ex = i*r*.14 + Math.sin(t*1.3+i), ey = (Math.abs(i)*.07-.46)*r*open;
    line(0, 0, ex*.2, ey*.8, ex, ey, .6, "#dde3ae"); a.fillRect(ex-1, ey-1, 2, 2);
  }
  a.restore();
}
function draw(t) {
  a.setTransform(W/100, 0, 0, H/124, 0, 0); a.clearRect(0, 0, 100, 124);
  for (let i = 0; i < 8; i++) {                       // smoke
    const x = 50+Math.sin(t*.25+i*2.1)*38, y = 60+Math.cos(t*.18+i*1.3)*46, g = a.createRadialGradient(x,y,0,x,y,24);
    g.addColorStop(0, "rgba(135,55,80,.24)"); g.addColorStop(1, "rgba(135,55,80,0)");
    a.fillStyle = g; a.fillRect(x-24, y-24, 48, 48);
  }
  const grow = ease(t/1.8), sway = Math.sin(t*.9)*1.6, green = "#8fa87c", pale = "#bac79c";
  line(57,124, 55,75, 50+sway,32, 2.4, green, grow);
  line(56,124, 52,90, 30+sway*.7,68, 1.8, green, grow);
  line(58,124, 58,104, 44+sway*.5,97, 1.8, green, grow);
  line(58,124, 66,98, 79+sway,78, 2, green, grow);
  [[30,92],[40,80],[86,96],[70,58],[92,112],[24,112]].forEach(([x,y], i) =>
    line(57,122, (57+x)/2+(x<57?6:-6), y, x+sway*(i%3)*.5, y, 2.2, i%2 ? green : pale, grow));
  lily(50+sway, 32, 30, .12, t, 1.4);
  lily(30+sway*.7, 68, 28, -.45, t, 2);
  a.save(); a.translate(79+sway, 79); a.rotate(.03*Math.sin(t)); // closed bud
  petal(-1.32, 34*grow, 11*grow); a.restore();
  lily(44+sway*.5, 97, 24, .5, t, 2.6);
  a.fillStyle = "#fff0f4";                            // sparkles
  for (let i = 0; i < 20; i++) if (Math.sin(t*2+i*7) > .5) {
    const x = (i*53)%96+2, y = (i*71)%112+3; a.fillRect(x-1.5, y, 4, 1); a.fillRect(x, y-1.5, 1, 4);
  }
  o.globalCompositeOperation = "source-over"; o.clearRect(0, 0, out.width, out.height);
  o.imageSmoothingEnabled = false; o.drawImage(glow, 0, 0, out.width, out.height);
  o.globalCompositeOperation = "destination-in"; o.drawImage(masks[(t*3|0)%2], 0, 0);
}
let begin, last = 0;
function loop(now) {
  if (!$("#landing").classList.contains("on")) return;
  requestAnimationFrame(loop);
  if (now - last < 40) return;                        // ~24fps, easy on phones
  last = now; begin ??= now; draw((now-begin)/1000);
}
still ? draw(20) : requestAnimationFrame(loop);

/* ---------- pages ---------- */
function show(id) {
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("on", v.id === id));
  scrollTo(0, 0);

  // Restart the lily animation whenever the landing page is shown again.
  if (id === "landing") {
    $("#landing").classList.remove("leaving");
    begin = undefined;
    last = 0;
    still ? draw(20) : requestAnimationFrame(loop);
  }
}
$("#subtitle").textContent = site.subtitle; $("#enter").textContent = site.button;
let typed = still ? site.greeting.length : 0;
(function type() { $("#greeting").textContent = site.greeting.slice(0, typed); if (typed++ < site.greeting.length) setTimeout(type, 110); })();
$("#enter").onclick = () => { $("#landing").classList.add("leaving"); setTimeout(() => show("archive"), still ? 0 : 600); };
$("#back").onclick = () => show("archive");

// Return button on the envelope/archive page.
const homeButton = make("button", "back to the lily flowers", "home-button");
homeButton.type = "button";
homeButton.style.cssText = [
  "display:block",
  "margin:28px auto 0",
  "padding:12px 22px",
  "background:rgba(20,12,14,.88)",
  "color:#e8d9c5",
  "border:1px solid #9d6577",
  "outline:1px solid rgba(232,217,197,.45)",
  "outline-offset:4px",
  "font:inherit",
  "font-size:14px",
  "letter-spacing:.04em",
  "cursor:pointer",
  "transition:background .25s ease, color .25s ease"
].join(";");
homeButton.onmouseenter = () => {
  homeButton.style.background = "#542238";
  homeButton.style.color = "#fff0e6";
};
homeButton.onmouseleave = () => {
  homeButton.style.background = "rgba(20,12,14,.88)";
  homeButton.style.color = "#e8d9c5";
};
homeButton.onclick = () => show("landing");
$("#list").insertAdjacentElement("afterend", homeButton);

function roman(n) {
  let r = "";
  for (const [v, s] of [[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]]) while (n >= v) { r += s; n -= v; }
  return r;
}
letters.forEach((l, i) => {
  const card = make("button", "", "env");
  card.style.setProperty("--r", ((i*37)%5-2) + "deg");
  card.append(make("i", roman(i+1)), make("span", l.title), make("small", l.date));
  card.onclick = () => {
    $("#l-title").textContent = l.title; $("#l-date").textContent = l.date;
    $("#l-body").textContent = l.content.split("\n").map(s => s.trim()).join("\n").trim();
    show("letter");
  };
  $("#list").append(card);
});

/* ---------- music ---------- */
const audio = new Audio();
let current = 0, started = false, wanted = false, fails = 0;
function load(i) {
  current = (i + playlist.length) % playlist.length;
  const song = playlist[current], cover = $("#cover");
  audio.src = song.audio; $("#song").textContent = song.title; $("#artist").textContent = song.artist; $("#seek").value = 0;
  cover.hidden = false; cover.style.opacity = 0;
  cover.onload = () => cover.style.opacity = 1; cover.onerror = () => cover.hidden = true; cover.src = song.cover;
}
function play() {
  wanted = true; $("#ask").hidden = true;
  audio.play().catch(e => { if (e.name === "NotAllowedError") $("#ask").hidden = false; });
}
function skip(step) { const on = !audio.paused; fails = 0; load(current + step); if (on) play(); }
function state() {
  $("#player").classList.toggle("playing", !audio.paused);
  $("#play").textContent = audio.paused ? "▶︎" : "❚❚";
}
if (playlist.length) {
  audio.onplay = audio.onpause = state;
  audio.onplaying = () => { started = true; fails = 0; $("#ask").hidden = true; };
  audio.onended = () => { load(current+1); play(); };
  audio.onerror = () => {
    $("#artist").textContent = "missing file: " + playlist[current].audio; state();
    if (wanted && ++fails < playlist.length) { load(current+1); play(); }
  };
  audio.ontimeupdate = () => $("#seek").value = audio.currentTime / audio.duration * 100 || 0;
  $("#seek").oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; };
  audio.volume = .7;
  if (audio.volume !== .7) $("#vol").hidden = true;    // iPhone only allows the side buttons
  $("#vol").oninput = e => audio.volume = e.target.value;
  $("#play").onclick = () => { fails = 0; audio.paused ? play() : audio.pause(); };
  $("#prev").onclick = () => skip(-1); $("#next").onclick = () => skip(1);
  addEventListener("click", e => { if (!started && !e.target.closest("#player")) play(); });
  load(0); play();                                     // autoplay attempt
} else $("#player").hidden = true;

/* ---------- little hearts ---------- */
addEventListener("pointerdown", e => {
  if (still || !e.target.closest("button")) return;
  const h = make("span", "♥︎", "pop"); h.style.left = e.clientX+"px"; h.style.top = e.clientY+"px";
  document.body.append(h); setTimeout(() => h.remove(), 900);
});
