"use strict";
/* Ekran główny: opcje gry, wybór HP i start walki. */

/* ---------------- ekran ustawień ---------------- */
function renderSetup() {
  if (!HP_VALUES.includes(settings.hp)) // ostatnio użyta pula (starsze zapisy: 16, 20)
    settings.hp = HP_VALUES.reduce((a, b) =>
      Math.abs(b - (settings.hp || 10)) < Math.abs(a - (settings.hp || 10)) ? b : a);
  $("trailSwitch").setAttribute("aria-checked", settings.trail);
  $("controlSwitch").querySelectorAll("button").forEach(b => {
    b.classList.toggle("active", b.dataset.control === settings.control);
    b.setAttribute("aria-pressed", String(b.dataset.control === settings.control));
  });
  $("poolInfo").textContent = t(settings.trail ? "poolInfoTrail" : "poolInfoBase");
  $("optionsSummary").textContent = "— " +
    [t(settings.control === "player" ? "controlPlayer" : "controlApp"),
     settings.trail ? "Monster Trail" : null]
    .filter(Boolean).join(" · ");
  document.querySelectorAll(".hp-btn").forEach(b =>
    b.classList.toggle("last", Number(b.dataset.hp) === settings.hp));
  $("resumeBtn").hidden = !fight;
  $("undoBtn").hidden = true; // na ekranie głównym nie ma czego cofać
  $("endBtn").hidden = true;
  if (fight) $("resumeBtn").innerHTML =
    `${t("resume")}<span class="resume-sub">${t("resumePoolSub", { n: fight.lifePool.length })}</span>`;
}
$("controlSwitch").querySelectorAll("button").forEach(b =>
  b.onclick = () => { settings.control = b.dataset.control; renderSetup(); save(); });
$("trailSwitch").onclick  = () => { settings.trail = !settings.trail; renderSetup(); save(); };

function startFight(hp) {
  settings.hp = hp;
  const deck = buildDeck(hp);
  fight = {
    lifePool: deck.slice(0, hp),   // wierzch puli = koniec tablicy
    reserve: deck.slice(hp),
    revealed: null, discarded: [], hp,
    trail: settings.trail,
    level: levelForHp(hp),
    log: [{ k: "logStart", vars: { hp } }],
  };
  history = [];
  paused = false;
  outcomeKind = null;
  showFight();
  save();
  requestWakeLock();
}
// Kliknięcie liczby od razu rozpoczyna nową walkę, także gdy poprzednią
// można by jeszcze wznowić — bez pytania o potwierdzenie zastąpienia.
document.querySelectorAll(".hp-btn").forEach(btn => {
  btn.onclick = () => startFight(Number(btn.dataset.hp));
});
$("resumeBtn").onclick = () => {
  paused = false;
  if (outcomeKind) showOutcome(outcomeKind, false);
  else showFight();
  save();
  requestWakeLock();
};
