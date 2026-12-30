"use strict";
/* Stan aplikacji: ustawienia, talia, zapis i odtwarzanie walki. */

/* Skład talii walki, z której losowana jest pula życia potwora.
   Podstawowa: 20 zwykłych.
   Monster Trail: pula 10–15 kart losowana jest z talii 12 zwykłych
   + 4 specjalne = 16, a pula 17–19 z talii 16 zwykłych + 4 specjalne = 20
   (jak po dołożeniu odłożonych kart przy potworze III poziomu).
   Karty zwykłe, które nie weszły do talii, nie znikają: trafiają do
   rezerwy, z której przycisk „+” dokłada karty do puli życia. */
function deckComposition(trail, hp) {
  if (!trail) return { basic: 20, special: 0 };
  return hp > 16 ? { basic: 16, special: 4 } : { basic: 12, special: 4 };
}


/* ---------------- stan ---------------- */
const $ = id => document.getElementById(id);
const settings = { hp: 10, trail: false, lang: "pl", control: "app" };
/* Poziom potwora wynika z puli życia: I = 10–12, II = 13–15, III = 17–19. */
function levelForHp(hp) { return hp <= 12 ? 1 : hp <= 15 ? 2 : 3; }
const HP_VALUES = [10, 11, 12, 13, 14, 15, 17, 18, 19];
const ROMAN = ["I", "II", "III"];
let fight = null;      // { lifePool:[], reserve:[], revealed:null|{card,kind,attack}, log:[], trail }
let history = [];      // migawki do cofania
let paused = false;    // walka zakończona przyciskiem, ale możliwa do wznowienia z ekranu głównego
let outcomeKind = null; // wybrane rozstrzygnięcie walki (strona podsumowania)
let confirmAction = null;
let wakeLock = null;

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function buildDeck(hp) {
  const { basic, special } = deckComposition(settings.trail, hp);
  /* Talia składana od nowa przed każdą walką, zgodnie z przygotowaniem
     z instrukcji: z 20 kart podstawowych losowo wybieramy te, które wchodzą
     do talii (przy puli 10–15: 12, przy puli 17–19: 16). Pozostałe karty
     podstawowe — także te „odłożone do pudełka” — trafiają do rezerwy,
     więc przycisk „+” może dołożyć do puli każdą kartę. W kolejnej walce
     losowanie zaczyna się od pełnych 20 kart, więc żadne ataki nie
     wypadają na całą rozgrywkę.
     Zwraca tablicę: najpierw potasowana talia walki, potem rezerwa
     z kart spoza talii. */
  const allBasic = shuffle(BASIC_CARDS.map((c, i) => ({ id: "B" + (i + 1), special: 0, ...c })));
  const deck = allBasic.slice(0, basic);
  for (let n = 1; n <= special; n++) deck.push({ id: "S" + n, special: n, charge: { pl: "", en: "" }, bite: { pl: "", en: "" } });
  return shuffle(deck).concat(allBasic.slice(basic));
}
function snapshot() { history.push(JSON.stringify(fight)); if (history.length > 60) history.shift(); }
function save() {
  try {
    localStorage.setItem("witcher-fight", JSON.stringify({ settings, fight, history, paused, outcomeKind }));
  } catch (e) { /* tryb prywatny itp. — gra działa dalej bez zapisu */ }
}
function restore() {
  try {
    const raw = localStorage.getItem("witcher-fight");
    if (!raw) return;
    const data = JSON.parse(raw);
    Object.assign(settings, data.settings || {});
    delete settings.starter; // starsze zapisy
    delete settings.level3;  // usunięta opcja potwora III poziomu
    if (!["app", "player"].includes(settings.control)) settings.control = "app";
    if (!I18N[settings.lang])
      settings.lang = (navigator.language || "pl").startsWith("pl") ? "pl" : "en";
    fight = data.fight || null;
    outcomeKind = data.outcomeKind || null;
    if (fight) { // starsze zapisy: treść kart jako sam polski tekst
      const byPl = new Map(BASIC_CARDS.flatMap(c => [[c.charge.pl, c.charge], [c.bite.pl, c.bite]]));
      const fix = card => { for (const side of ["charge", "bite"])
        if (typeof card[side] === "string") card[side] = byPl.get(card[side]) || { pl: card[side] }; };
      fight.discarded = fight.discarded || [];
      if (!fight.hp) fight.hp =
        fight.log?.find(e => e.k === "logStart")?.vars?.hp || settings.hp;
      [...fight.lifePool, ...fight.reserve, ...fight.discarded].forEach(fix);
      if (fight.revealed) fix(fight.revealed.card);
    }
    history = data.history || [];
    paused = !!data.paused;
  } catch (e) { fight = null; }
}
