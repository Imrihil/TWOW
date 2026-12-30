"use strict";
/* Zakończenie walki i strona podsumowania z instrukcją po walce. */

function endFight() {
  paused = true;
  $("fight").hidden = true;
  $("outcome").hidden = true;
  $("setup").hidden = false;
  $("undoBtn").hidden = true;
  renderSetup(); save();
  if (settings.parallel) showInfo(3); // tryb równoległy: po walce faza III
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
  const par = x => !settings.parallel ? x
    : /Wystaw nowego potwora|Spawn a new Monster/.test(x) ? null
    : /koszcie 0|cost 0/.test(x) ? t("outcomeCost0Parallel")
    : /Odrzuć kartę i żeton potwora|Discard the Monster Card and Token/.test(x) ? t("outcomeDrivenParallel")
    : /Potwór zostaje na planszy|stays on the board/.test(x) ? t("outcomeDefeatParallel") : x;
  const list = items => `<ol>${items.map(par).filter(Boolean)
    .map(x => `<li>${x}</li>`).join("")}</ol>`;
  const lvl = fight.level || levelForHp(settings.hp);
  const newLvl = kind === "win" ? Math.min(3, lvl + 1) : lvl;
  const spawn = kind === "defeat" || settings.parallel ? "" :
    `<p style="margin:16px 0 4px"><b>${t("outcomeSpawnTitle")}</b></p>` +
    list(t("outcomeSpawn", { level: ["I", "II", "III"][newLvl - 1], trail: settings.trail }));
  $("outcome").innerHTML = `<h2>${t(title)}</h2>${list(t(steps))}` + spawn +
    `<p style="margin:16px 0 4px"><b>${t("outcomeCommonTitle")}</b></p>` +
    list(t("outcomeCommon")) +
    `<p class="tech">${t("outcomeTech")}</p>`;
}
$("endBtn").onclick = () => {
  if (!fight) return;
  if (fight.lifePool.length === 0 && fight.revealed && fight.revealed.kind !== "attack")
    showOutcome("win");
  else // przegrana: pula 0–1 = odpędzenie, pula 2+ = całkowita porażka
    showOutcome(fight.lifePool.length <= 1 ? "driven" : "defeat");
};
