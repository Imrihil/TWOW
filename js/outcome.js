"use strict";
/* Zakończenie walki i strona podsumowania z instrukcją po walce. */

function endFight() {
  paused = true;
  $("fight").hidden = true;
  $("outcome").hidden = true;
  $("setup").hidden = false;
  $("undoBtn").hidden = true;
  renderSetup(); save();
  if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
}
let outcomeOpenedAt = 0;
function showOutcome(kind, snap = true) {
  outcomeOpenedAt = performance.now();
  if (snap) snapshot(); // „Cofnij” wraca do walki
  outcomeKind = kind;
  renderOutcome(kind);
  $("fight").hidden = true;
  $("setup").hidden = true;
  $("outcome").hidden = false;
  $("undoBtn").hidden = false;
  $("undoBtn").disabled = false;
  $("endBtn").hidden = true;
  save();
  window.scrollTo(0, 0);
}

function renderOutcome(kind) {
  const title = kind === "win" ? "outcomeWin"
              : kind === "driven" ? "outcomeDriven" : "outcomeDefeat";
  const steps = kind === "win" ? "outcomeWinSteps"
              : kind === "driven" ? "outcomeDrivenSteps" : "outcomeDefeatSteps";
  const list = items => `<ol>${items.map(x => `<li>${x}</li>`).join("")}</ol>`;
  const lvl = fight.level || levelForHp(settings.hp);
  const newLvl = kind === "win" ? Math.min(3, lvl + 1) : lvl;
  const spawn = kind === "defeat" ? "" :
    `<p style="margin:16px 0 4px"><b>${t("outcomeSpawnTitle")}</b></p>` +
    list(t("outcomeSpawn", { level: ["I", "II", "III"][newLvl - 1], trail: settings.trail }));
  $("outcome").innerHTML = `<h2>${t(title)}</h2>${list(t(steps))}` + spawn +
    `<p style="margin:16px 0 4px"><b>${t("outcomeCommonTitle")}</b></p>` +
    list(t("outcomeCommon")) +
    `<p class="tech">${t("outcomeTech")}</p>`;
}
document.addEventListener("click", e => {
  if ($("outcome").hidden) return;
  if (performance.now() - outcomeOpenedAt < 50) return; // klik otwierający panel
  if (e.clientY <= document.querySelector(".topbar").getBoundingClientRect().bottom) return;
  if (e.target.closest(".links-footer")) return;
  endFight();
});
$("endBtn").onclick = () => {
  if (!fight) return;
  if (fight.lifePool.length === 0 && fight.revealed && fight.revealed.kind !== "attack")
    showOutcome("win");
  else // przegrana: pula 0–1 = odpędzenie, pula 2+ = całkowita porażka
    showOutcome(fight.lifePool.length <= 1 ? "driven" : "defeat");
};
