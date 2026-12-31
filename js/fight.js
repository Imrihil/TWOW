"use strict";
/* Panel walki: renderowanie kart, strefy klikania, atak/obrażenia/odrzucenie, pasyw Trolla, dodawanie karty z rezerwy. */

/* ---------------- ikony (rysowane, w duchu żetonu szarża/ugryzienie) ---------------- */
const ICON_CHARGE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
  <path d="M5 3c3 5 3 11 0 18"/><path d="M12 3c3 5 3 11 0 18"/><path d="M19 3c3 5 3 11 0 18"/></svg>`;
const ICON_BITE = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path d="M3 4h18l-2.2 7L15 6.5 12 12 9 6.5 5.2 11z"/><path d="M5 20h14l-1.8-5L14 18.5 12 15l-2 3.5L6.8 15z" opacity=".65"/></svg>`;


/* ---------------- panel walki ---------------- */
function showFight() {
  $("setup").hidden = true;
  $("fight").hidden = false;
  renderFight();
}
function bannerFor() {
  const r = fight.revealed;
  if (fight.lifePool.length === 0 && r)
    return { warn: true, html: t("bannerEmpty") };
  if (!r)
    return { html: t("bannerStart") };
  if (r.card.special && r.kind === "attack")
    return { warn: true, html: t("bannerSpecial", { n: r.card.special }) };
  if (r.card.special && r.kind === "damage")
    return { warn: true, html: t("bannerPassive") };
  if (r.card.special && r.kind === "discard")
    return { html: t("bannerSpecialDiscard") };
  if (r.kind === "attack")
    return { html: r.attack === "charge"
      ? t("bannerCharge") : t("bannerBite") };
  return { html: t(r.kind === "discard" ? "bannerDiscard" : "bannerDamage") };
}
function cardFaceHTML() {
  const r = fight.revealed;
  if (!r) return `<div class="placeholder">
      <div class="half top" style="height:100%">
        <div class="big">${t("placeholderTitle")}</div>
        <div class="txt">${t("placeholderText")}</div>
      </div></div>`;
  if (r.card.special) {
    const claws = "✦".repeat(r.card.special);
    return `<div class="placeholder special">
      <div class="half top" style="height:100%">
        <div class="claws">${claws}</div>
        <div class="big">${t(r.kind === "attack" ? "specialAttack" : "specialPassive")}</div>
        <div class="txt">${r.kind === "attack"
          ? t("specialDesc", { n: r.card.special })
          : t("specialDescPassive")}</div>
      </div></div>`;
  }
  const chargeCls = r.kind === "attack" ? (r.attack === "charge" ? "active" : "dim") : "dim";
  const biteCls   = r.kind === "attack" ? (r.attack === "bite"   ? "active" : "dim") : "dim";
  const level = fight.level || levelForHp(settings.hp); // starsze zapisy bez poziomu
  return halfHTML(`top ${chargeCls}`, ICON_CHARGE, t("charge"), r.card.charge, level) +
         halfHTML(`bottom ${biteCls}`, ICON_BITE, t("bite"), r.card.bite, level);
}

/* Ikony efektów, uproszczone na wzór tych z kart: kreski obrażeń,
   poziomy potwora I/II/III, atrybuty gracza, płonąca karta.
   Tekst pod ikoną jest tylko krótkim dopiskiem; pełna treść karty
   zostaje w BASIC_CARDS i w podpowiedzi (title). */
const ATTR_ICONS = {
  "obrony": `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M24 4 40 10v14c0 11-7 17-16 20C15 41 8 35 8 24V10Z"/><path d="M24 15l2.2 5.3L32 21l-4.3 3.8L29 30l-5-3-5 3 1.3-5.2L16 21l5.8-.7Z" fill="currentColor" stroke="none"/></svg>`,
  "ataku": `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M37 5 17 25l4 4L41 9V5Z" fill="currentColor" stroke="none"/><path d="M13 27l8 8M17 23l8 8M11 37l-4 4M15 33l-6 6"/></svg>`,
  "alchemii": `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 5h8M22 5v11l-8 14a7 7 0 0 0 6 10h8a7 7 0 0 0 6-10l-8-14V5"/><circle cx="21" cy="33" r="1.8" fill="currentColor" stroke="none"/><circle cx="27" cy="28" r="1.4" fill="currentColor" stroke="none"/></svg>`,
  "zdolności specjalnej": `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M24 4 43 24 24 44 5 24Z"/><text x="24" y="32" text-anchor="middle" font-size="24" font-weight="800" fill="currentColor" stroke="none">?</text></svg>`,
};
const slashes = (n, sm) => `<span>${`<span class="slash${sm ? " sm" : ""}"></span>`.repeat(n)}</span>`;
const levelGroup = (level, inner) =>
  `<span class="lvl"><b>${ROMAN[level - 1]}</b>${inner}</span>`;
function effectHTML(effect, level) {
  const text = effect.pl; // klasyfikacja efektu po polskiej treści karty
  const pack = langPack();
  let m;
  if (/odrzuca tyle losowych kart/.test(text))
    return { ico: levelGroup(level, `<span class="mult">×${level}</span>`),
             short: pack.shortDiscard(level) };
  if (/usuwa 1 kartę/.test(text))
    return { ico: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="12" width="22" height="32" rx="3"/><path d="M15 22l10 12M25 22L15 34"/><path d="M37 4c3 5 6 7 6 12a6 6 0 0 1-12 0c0-3 2-5 3-8 1 2 2 3 3 3 0-3 0-5 0-7Z" fill="currentColor" stroke="none"/></svg>`,
             short: pack.shortRemove() };
  if ((m = text.match(/obniża swój poziom (.+?) o 1/)))
    return { ico: `${ATTR_ICONS[m[1]]}<span class="down">↓</span>` +
               levelGroup(level, level === 1 ? "–" : slashes(level - 1)),
             short: pack.shortLower(pack.attr[m[1]], level) };
  if (/3, 4 albo 5 obrażeń/.test(text))
    return { ico: levelGroup(level, slashes(level + 2)),
             short: pack.shortDmg(level + 2) };
  if ((m = text.match(/tyle obrażeń, ile wynosi jego poziom (.+?)\./)))
    return { ico: `${slashes(1)}<span class="eq">=</span>${ATTR_ICONS[m[1]]}`,
             short: pack.shortStat(pack.attr[m[1]]) };
  if ((m = text.match(/otrzymuje (\d+) obraż/)))
    return { ico: slashes(Number(m[1])),
             short: pack.shortDmg(Number(m[1])) };
  return { ico: "", short: effect[settings.lang] || text };
}
function halfHTML(cls, icon, label, effect, level) {
  const e = effectHTML(effect, level);
  return `<div class="half ${cls}" title="${effect[settings.lang] || effect.pl}">
      <div class="kind">${icon} ${label}</div>
      <div class="ico">${e.ico}</div>
      <div class="txt">${e.short}</div>
    </div>`;
}

/* Log agreguje zdarzenia w naprzemienne tury wiedźmina i potwora:
   kolejne zdarzenia tej samej strony dokładają się do bieżącej tury
   jako szczegóły (kolejne takie same łączą się w jeden), a zdarzenie
   drugiej strony zaczyna nową turę. Nagłówek tury wiedźmina podaje
   sumę obrażeń (karty odrzucone za obrażenia, w tym pasyw). */
function addLogPart(side, part) {
  const last = fight.log[fight.log.length - 1];
  if (!last || last.turn !== side) {
    fight.log.push({ turn: side, parts: [part] });
    return;
  }
  const prev = last.parts[last.parts.length - 1];
  if (prev && prev.k === part.k && ["dmg", "discard", "restored", "passive"].includes(part.k))
    prev.n = (prev.n ?? 1) + (part.n ?? 1);
  else last.parts.push(part);
}
const LOG_PART_KEYS = { dmg: "logPartDamage", discard: "logPartDiscard",
  restored: "logPartRestored", passive: "logPartPassive",
  specialDiscard: "logPartSpecialDiscard", peek: "logPartPeek",
  added: "logPartAdded", charge: "logPartCharge", bite: "logPartBite",
  special: "logPartSpecial" };
function logEntryText(entry) {
  if (!entry.turn) return t(entry.k, entry.vars); // starsze wpisy
  const details = entry.parts.map(p => {
    const label = t(LOG_PART_KEYS[p.k], p);
    // przy ataku potwora dopisujemy krótki efekt, chyba że to same obrażenia
    // (wtedy ich liczbę podaje nagłówek tury)
    return p.effect && !p.pureDmg
      ? `${label} (${effectHTML(p.effect, fight.level).short.replace(/<br>/g, "; ")})` : label;
  }).join("; ");
  if (entry.turn === "monster") {
    const known = entry.parts.reduce((sum, p) => sum + (p.dmg ?? 0), 0);
    const unknown = entry.parts.some(p =>
      ["charge", "bite", "special"].includes(p.k) && p.dmg == null);
    if (!known) return `${t("logTurnMonster")}: ${details}.`;
    const head = t(unknown ? "logTurnMonsterDamageAtLeast" : "logTurnMonsterDamage",
                   { n: known });
    return `${head}: ${details}.`;
  }
  // suma w nagłówku obejmuje wszystkie karty usunięte z puli w tej turze
  const dmg = entry.parts.reduce((sum, p) => sum +
    (["dmg", "discard", "passive", "specialDiscard"].includes(p.k) ? (p.n ?? 1)
     : p.k === "peek" ? p.d : 0), 0);
  if (!dmg) return `${t("logTurnWitcher")}: ${details}.`;
  const head = t("logTurnWitcherDamage", { n: dmg });
  return entry.parts.length === 1 ? `${head}.` : `${head}: ${details}.`;
}
/* Bieżąca seria kliknięć w ten sam róg (obrażenia / odrzucenie):
   licznik w kółeczku w rogu karty; kliknięcie gdzie indziej kasuje
   serię, a „Cofnij” przywraca poprzednią (seria jest w stanie walki). */
function seriesBadge(zone) {
  return fight.series?.zone === zone
    ? `<span class="series-badge">${fight.series.n}</span>` : "";
}
function renderFight() {
  $("fightMeta").textContent = fight.trail ? "Monster Trail" : "";
  $("undoBtn").hidden = false;
  $("undoBtn").disabled = history.length === 0;

  const b = bannerFor();
  $("banner").innerHTML = b.html;
  $("banner").classList.toggle("warn", !!b.warn);
  if (canRestore() && fight.troll === undefined) {
    $("trollText").textContent =
      t(settings.control === "player" ? "trollTextChosen" : "trollTextRandom");
    $("trollOverlay").hidden = false;
  }

  $("deckBack").innerHTML = `
    <div class="wolf">🐺</div>
    <div class="count">${fight.lifePool.length}</div>
    <div class="of">${t("deckOf")}</div>
    <div class="reserve">${t("deckReserve", { n: fight.reserve.length })}</div>`;
  $("deckCard").classList.toggle("empty", fight.lifePool.length === 0);
  $("deckCard").querySelector(".addzone")?.remove();
  $("deckCard").querySelectorAll(".endzone").forEach(el => el.remove());
  if (fight.lifePool.length === 0) {
    const obviousWin = fight.revealed && fight.revealed.kind !== "attack";
    const zones = obviousWin
      ? [["left full", "win", "endWin"]]
      : [["left", "win", "endWin"], ["right", "driven", "endDriven"]];
    for (const [side, kind, label] of zones) {
      const endZone = document.createElement("button");
      endZone.type = "button";
      endZone.className = "endzone " + side;
      endZone.textContent = t(label);
      endZone.onclick = () => showOutcome(kind);
      $("deckCard").appendChild(endZone);
    }
  }
  $("deckCard").querySelector(".peekzone")?.remove();
  if (fight.lifePool.length > 0) {
    const peekBtn = document.createElement("button");
    peekBtn.type = "button";
    peekBtn.className = "peekzone";
    peekBtn.id = "peekZone";
    peekBtn.setAttribute("aria-label", t("peekAria"));
    peekBtn.innerHTML = `<span class="eye">👁</span>`;
    peekBtn.onclick = openPeek;
    $("deckCard").appendChild(peekBtn);
  }
  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "addzone";
  addBtn.id = "addZone";
  addBtn.disabled = fight.reserve.length === 0;
  addBtn.setAttribute("aria-label", t(fight.reserve.length ? "addCard" : "addCardEmpty"));
  addBtn.innerHTML = `<span class="plus">+</span>`;
  addBtn.onclick = addCard;
  $("deckCard").appendChild(addBtn);

  const empty = fight.lifePool.length === 0;
  const player = settings.control === "player";
  $("revealedCard").innerHTML = cardFaceHTML() + `
    <button type="button" class="zone top left${fight.series?.zone === "discard" ? " has-series" : ""}" id="zoneDiscard" ${empty ? "disabled" : ""}
      aria-label="${t("zoneDiscardAria")}">${seriesBadge("discard")}<span class="zone-label">${t("discardLabel")}</span></button>
    <button type="button" class="zone bottom left${fight.series?.zone === "damage" ? " has-series" : ""}" id="zoneDamage" ${empty ? "disabled" : ""}
      aria-label="${t("zoneDamageAria")}">${seriesBadge("damage")}<span class="zone-label">${t("damageLabel")}</span></button>
    <button type="button" class="zone top right" id="zoneCharge" ${empty ? "disabled" : ""}
      aria-label="${t(player ? "zoneChargeAria" : "zoneAttackAria")}">
      <span class="zone-label">${player ? "🐾 " + t("charge") : t("randomLabel")}</span></button>
    <button type="button" class="zone bottom right" id="zoneBite" ${empty ? "disabled" : ""}
      aria-label="${t(player ? "zoneBiteAria" : "zoneAttackAria")}">
      <span class="zone-label">${player ? "🦷 " + t("bite") : t("randomLabel")}</span></button>`;
  $("zoneDiscard").onclick = () => reveal("discard");
  $("zoneDamage").onclick = () => reveal("damage");
  $("zoneCharge").onclick = () => reveal("attack", player ? "charge" : null);
  $("zoneBite").onclick = () => reveal("attack", player ? "bite" : null);

  $("hint").innerHTML = t(settings.control === "player" ? "hintPlayer" : "hintApp");
  $("endBtn").hidden = false;
  $("endBtn").textContent = t(
    fight.lifePool.length === 0 && fight.revealed && fight.revealed.kind !== "attack"
      ? "endWin"
      : fight.lifePool.length <= 1 ? "endDriven" : "end");
  $("log").innerHTML = fight.log.slice(-6).reverse()
    .map(l => `<div>${typeof l === "string" ? l : logEntryText(l)}</div>`).join("");
}
/* Ile obrażeń zadaje efekt ataku potwora: liczba, gdy da się ją ustalić
   z karty i poziomu potwora; null, gdy zależy od atrybutu gracza.
   pureDmg = efekt to same obrażenia (bez dodatkowego skutku). */
function attackDamage(effect, level) {
  const text = effect.pl;
  if (/obniża swój poziom/.test(text)) return { dmg: level - 1 };
  if (/3, 4 albo 5 obrażeń/.test(text)) return { dmg: level + 2, pureDmg: true };
  if (/tyle obrażeń, ile wynosi/.test(text)) return { dmg: null };
  const m = text.match(/otrzymuje (\d+) obraż/);
  if (m) return { dmg: Number(m[1]), pureDmg: true };
  return { dmg: 0 }; // odrzucanie / usuwanie kart z ręki
}
function reveal(kind, chosenAttack = null) {
  if (!fight || fight.lifePool.length === 0) return;
  snapshot();
  const card = fight.lifePool.pop();
  const attack = kind === "attack" && !card.special
    ? (chosenAttack || (Math.random() < 0.5 ? "charge" : "bite")) : null;
  fight.revealed = { card, kind, attack, restoreUsed: false };
  fight.discarded = fight.discarded || [];
  fight.discarded.push(card);
  if (kind === "attack") {
    fight.series = null; // kliknięcie w inną część karty kasuje serię
    addLogPart("monster", card.special
      ? { k: "special", n: card.special, dmg: null }
      : { k: attack, effect: card[attack],
          ...attackDamage(card[attack], fight.level) });
  } else {
    fight.series = fight.series?.zone === kind
      ? { zone: kind, n: fight.series.n + 1 } : { zone: kind, n: 1 };
    addLogPart("witcher", card.special
      ? { k: kind === "damage" ? "passive" : "specialDiscard", n: 1 }
      : { k: kind === "damage" ? "dmg" : "discard", n: 1 });
  }
  if (navigator.vibrate) navigator.vibrate(25);
  renderFight(); save();
  // znana odpowiedź o Trollu: przywracaj od razu, bez pytania
  if (canRestore() && fight.troll === true) restoreDiscarded();
}
$("undoBtn").onclick = () => {
  if (!history.length) return;
  fight = JSON.parse(history.pop());
  if (outcomeKind) {
    outcomeKind = null;
    $("outcome").hidden = true;
    $("fight").hidden = false;
  }
  renderFight(); save();
};

/* Pasyw Trolla (potwór III poziomu, 19 HP — tyle ma jeszcze tylko Leszy):
   po odrzuceniu karty specjalnej za obrażenia aplikacja pyta popupem, czy
   to Troll. Tak: aplikacja (solo) losuje niespecjalną kartę spośród
   odrzuconych, gracz wybiera ją sam z mini-kart. Karta wraca zawsze na
   wierzch talii walki (koniec tablicy puli = wierzch). Popup widać też
   w trybie pełnoekranowym, w przeciwieństwie do banera. */
function restorableCards() {
  return (fight?.discarded || []).filter(c => !c.special);
}
function canRestore() {
  // pytanie o Trolla pada dopiero, gdy jest niespecjalna karta do przywrócenia
  const r = fight?.revealed;
  return !!(fight && fight.hp === 19 && r && r.card.special
            && r.kind === "damage" && !r.restoreUsed && restorableCards().length);
}
function applyRestore(card) {
  snapshot();
  fight.discarded.splice(fight.discarded.indexOf(card), 1);
  fight.lifePool.push(card);
  fight.revealed.restoreUsed = true;
  addLogPart("witcher", { k: "restored", n: 1 });
  if (navigator.vibrate) navigator.vibrate(25);
  renderFight(); save();
}
function restoreDiscarded() {
  const cards = restorableCards();
  if (!cards.length) return;
  if (settings.control === "app") {
    applyRestore(cards[Math.floor(Math.random() * cards.length)]);
    return;
  }
  const level = fight.level;
  const miniHalf = (icon, label, effect) => {
    const e = effectHTML(effect, level);
    return `<div class="mhalf"><div class="kind">${icon} ${label}</div>` +
           `<div class="ico">${e.ico}</div><div class="txt">${e.short}</div></div>`;
  };
  $("discardList").innerHTML = "";
  [...cards].reverse().forEach(card => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-card";
    btn.innerHTML = miniHalf(ICON_CHARGE, t("charge"), card.charge) +
                    miniHalf(ICON_BITE, t("bite"), card.bite);
    btn.onclick = () => { $("discardOverlay").hidden = true; applyRestore(card); };
    $("discardList").appendChild(btn);
  });
  $("discardOverlay").hidden = false;
}
$("trollYesBtn").onclick = () => {
  $("trollOverlay").hidden = true;
  fight.troll = true; // odpowiedź pamiętana do końca walki
  save();
  restoreDiscarded();
};
$("trollNoBtn").onclick = () => {
  $("trollOverlay").hidden = true;
  fight.troll = false;
  save();
};
$("discardBackBtn").onclick = () => { $("discardOverlay").hidden = true; };
$("discardOverlay").addEventListener("click", e => {
  if (e.target === $("discardOverlay")) $("discardOverlay").hidden = true;
});


/* dodanie karty: „+” w dolnej połowie talii, od razu, bez potwierdzenia
   (karta losowana z rezerwy i wtasowywana w pulę; pomyłkę cofa „Cofnij”) */
function addCard() {
  if (!fight || !fight.reserve.length) return;
  snapshot();
  const card = fight.reserve.splice(Math.floor(Math.random() * fight.reserve.length), 1)[0];
  const at = Math.floor(Math.random() * (fight.lifePool.length + 1));
  fight.lifePool.splice(at, 0, card);
  fight.series = null;
  addLogPart(fight.log[fight.log.length - 1]?.turn || "monster",
             { k: "added", n: fight.lifePool.length });
  if (navigator.vibrate) navigator.vibrate(25);
  renderFight(); save();
}
