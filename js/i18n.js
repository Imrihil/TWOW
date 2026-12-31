"use strict";
/* Języki: pakiety tłumaczeń są w data.js, tu ich obsługa i przełącznik. */

function langPack() { return I18N[settings.lang] || I18N.pl; }
function t(key, vars) {
  let text = langPack()[key] ?? I18N.pl[key] ?? key;
  if (typeof text === "function") return text(vars);
  if (vars) for (const [k, v] of Object.entries(vars))
    text = text.replaceAll(`{${k}}`, v);
  return text;
}
function renderLang() {
  document.documentElement.lang = langPack().htmlLang;
  document.title = t("title");
  const pl = settings.lang === "pl";
  $("linkBase").href = pl
    ? "https://repository.rebel.pl/files/instrukcje/Instrukcja_Wiedzmin-Stary-Swiat.pdf"
    : "https://www.rulespal.com/witcher-old-world/rulebook";
  $("linkTrail").href = pl
    ? "https://repository.rebel.pl/files/instrukcje/Instrukcja_Wiedzmin-Stary-Swiat-Na-tropie-potworow.pdf"
    : "https://www.rulespal.com/the-witcher-old-world-monster-trail/rulebook";
  $("linkParallel").href = pl
    ? "sciaga-tryb-rownolegly.pdf" : "cheatsheet-parallel-mode.pdf";
  $("linkFaqA").href = pl
    ? "https://boardgamegeek.com/wiki/page/thing:331106"
    : "https://www.rulespal.com/witcher-old-world/faq";
  document.querySelectorAll("[data-i18n]").forEach(el =>
    el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-html]").forEach(el =>
    el.innerHTML = t(el.dataset.i18nHtml));
  document.querySelectorAll(".hp-btn").forEach(b =>
    b.setAttribute("aria-label", t("hpAria",
      { level: ROMAN[levelForHp(Number(b.dataset.hp)) - 1], hp: b.dataset.hp })));
  $("langSwitch").innerHTML = Object.entries(I18N).map(([code, pack]) =>
    `<button type="button" data-lang="${code}" class="${code === settings.lang ? "active" : ""}"
       aria-pressed="${code === settings.lang}">${pack.label}</button>`).join("");
  $("langSwitch").querySelectorAll("button").forEach(b =>
    b.onclick = () => setLang(b.dataset.lang));
  $("fsBtn").setAttribute("aria-label",
    t(document.body.classList.contains("focus") ? "exitFullscreen" : "fullscreen"));
}
function setLang(lang) {
  if (!I18N[lang]) return;
  settings.lang = lang;
  renderLang();
  renderSetup();
  if (fight) renderFight();
  if (!$("outcome").hidden && outcomeKind) renderOutcome(outcomeKind);
  if (!$("info").hidden) renderInfo();
  renderParallelBar();
  save();
}
