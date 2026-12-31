"use strict";
/* Tryb równoległy (dowolna liczba graczy, polecany 4+): strona zasad i instrukcje faz I/II/III.
   Przyciski faz w górnym pasku; kliknięcie prawej części ekranu (ok. 25%,
   ze strzałką przy krawędzi) przechodzi dalej — tak samo na podsumowaniu walki. */

let infoKind = null; // "rules" | 1 | 2 | 3
/* Kroki kolejno numerowane; bloki {icon, items} to zasady uniwersalne —
   oddzielone kreską z ikoną, bez numerów, numeracja kroków trwa dalej. */
function infoList(items) {
  let html = "", n = 0, open = false;
  for (const x of items) {
    if (typeof x === "string") {
      if (!open) { html += `<ol start="${n + 1}">`; open = true; }
      html += `<li>${x}</li>`; n++;
    } else {
      if (open) { html += "</ol>"; open = false; }
      html += `<div class="rule-sep"><span>${x.icon}</span></div>` +
        `<ul class="rule-items">${x.items.map(i => `<li>${i}</li>`).join("")}</ul>`;
    }
  }
  if (open) html += "</ol>";
  return html;
}
const infoSection = (title, steps) =>
  `<h2>${t(title)}</h2>${infoList(t(steps))}`;

function renderInfo() {
  if (!infoKind) return;
  const el = $("info");
  if (infoKind === "rules") {
    el.innerHTML = `<h2>${t("rulesTitle")}</h2><p>${t("parallelIntro")}</p>` +
      infoSection("prepTitle", "prepSteps") +
      infoSection("goalTitle", "goalSteps") +
      infoSection("phase1Title", "phase1Steps") +
      infoSection("phase2Title", "phase2Steps") +
      infoSection("phase3Title", "phase3Steps") +
      `<p class="tech">${t("nextHint")}</p>` +
      `<div class="sticky-start"><button type="button" class="start" id="startGameBtn">${t("startGame")}</button></div>`;
    $("startGameBtn").onclick = () => {
      settings.parallel = true; save(); renderParallelBar(); showInfo(1);
    };
  } else {
    el.innerHTML = infoSection(`phase${infoKind}Title`, `phase${infoKind}Steps`) +
      (infoKind === 2
        ? `<div class="sticky-start"><button type="button" class="start" id="fightBtn">${t("fightAction")}</button></div>`
        : "") +
      `<p class="tech">${t("nextHint")}</p>`;
    if (infoKind === 2) $("fightBtn").onclick = () => hideInfo();
  }
  document.querySelectorAll("#phaseSwitch button").forEach(b =>
    b.classList.toggle("active", Number(b.dataset.phase) === infoKind));
}
function showInfo(kind) {
  infoKind = kind;
  document.querySelector(".links-footer").open = false; // stopka nie zasłania przycisku startu
  renderInfo();
  $("setup").hidden = true;
  $("fight").hidden = true;
  $("outcome").hidden = true;
  $("info").hidden = false;
  $("undoBtn").hidden = true;
  $("endBtn").hidden = true;
  renderParallelBar();
  window.scrollTo(0, 0);
}
function hideInfo() {
  infoKind = null;
  $("info").hidden = true;
  document.querySelectorAll("#phaseSwitch button").forEach(b =>
    b.classList.remove("active"));
  $("setup").hidden = false;
  renderParallelBar();
  renderSetup();
}
document.querySelectorAll("#phaseSwitch button").forEach(b =>
  b.onclick = () => {
    settings.parallel = true; save(); renderParallelBar();
    showInfo(Number(b.dataset.phase));
  });
/* Przycisk trybu równoległego (gdy tryb wyłączony, zamiast faz I/II/III):
   prowadzi do instrukcji trybu, a na niej samej — uruchamia tryb,
   więc podwójne kliknięcie w to samo miejsce szybko włącza grę. */
$("parallelBtn").onclick = () => {
  if (infoKind === "rules" && !$("info").hidden) {
    settings.parallel = true; save(); renderParallelBar(); showInfo(1);
  } else showInfo("rules");
};

/* „Dalej”: kliknięcie prawej ćwiartki ekranu (poniżej paska, poza stopką
   i elementami klikalnymi) na stronie zasad/faz i na podsumowaniu walki. */
document.addEventListener("click", e => {
  const onInfo = !$("info").hidden;
  const onOutcome = !$("outcome").hidden;
  if (!onInfo && !onOutcome) return;
  if (e.clientX < window.innerWidth * 0.75) return;
  if (e.clientY <= document.querySelector(".topbar").getBoundingClientRect().bottom) return;
  if (e.target.closest(".links-footer, a, button")) return;
  if (onOutcome) {
    if (performance.now() - outcomeOpenedAt < 50) return; // klik otwierający panel
    endFight(); return;
  }
  if (infoKind === "rules") hideInfo();
  else if (infoKind === 3) settings.parallel ? showInfo(1) : hideInfo();
  else showInfo(infoKind + 1);
});

/* Wyjście z trybu równoległego: osobny przycisk w górnym pasku,
   widoczny tylko, gdy tryb jest włączony. */
function renderParallelBar() {
  const onRules = infoKind === "rules" && !$("info").hidden;
  $("parallelBtnIcon").textContent = onRules ? "▶" : "🔀";
  $("parallelBtnLabel").textContent = t(onRules ? "parallelStart" : "parallelBtn");
  $("parallelBtn").hidden = settings.parallel;
  $("phaseSwitch").hidden = !settings.parallel;
  const btn = $("exitParallelBtn");
  btn.hidden = !settings.parallel;
  btn.title = t("exitParallel");
  btn.setAttribute("aria-label", t("exitParallel"));
}
$("exitParallelBtn").onclick = () => {
  settings.parallel = false; save(); renderParallelBar();
  if (!$("info").hidden) hideInfo();
  else if (!$("outcome").hidden && outcomeKind) renderOutcome(outcomeKind);
};
