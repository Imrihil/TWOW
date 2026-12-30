"use strict";
/* Dane aplikacji: treść kart podstawowych i pakiety językowe.
   Logika jest w app.js. */

/* =====================================================================
   TREŚĆ KART PODSTAWOWYCH (przepisana z fizycznych kart)
   Każda z 20 kart występuje raz (dwie pary kart mają identyczną treść:
   szarża 3 / ugryzienie 5 oraz odrzucanie kart / ugryzienie 4).
   Kolejność na liście jest dowolna, talia i tak jest tasowana.
   Karty specjalne (Monster Trail) nie potrzebują treści — ich efekt
   czyta się z dużej karty potwora, apka pokazuje tylko numer ataku.
   Treść każdej karty jest w językach z pakietów I18N poniżej; nowy język
   to nowy pakiet I18N + tłumaczenia w tej liście.
   ===================================================================== */
const BASIC_CARDS = [
  { charge: { pl: "Gracz odrzuca tyle losowych kart ze swojej ręki, ile wynosi poziom potwora (jeśli nie ma kart na ręce, odrzuca wierzchnie karty ze swojej talii wytrzymałości).", en: "The player discards as many random cards from their hand as the monster's level (if they have no cards in hand, they discard the top cards of their endurance deck)." }, bite: { pl: "Gracz otrzymuje 3, 4 albo 5 obrażeń w zależności od poziomu potwora.", en: "The player takes 3, 4 or 5 damage depending on the monster's level." } },
  { charge: { pl: "Gracz odrzuca tyle losowych kart ze swojej ręki, ile wynosi poziom potwora (jeśli nie ma kart na ręce, odrzuca wierzchnie karty ze swojej talii wytrzymałości).", en: "The player discards as many random cards from their hand as the monster's level (if they have no cards in hand, they discard the top cards of their endurance deck)." }, bite: { pl: "Gracz otrzymuje 3 obrażenia.", en: "The player takes 3 damage." } },
  { charge: { pl: "Gracz otrzymuje 3 obrażenia.", en: "The player takes 3 damage." }, bite: { pl: "Gracz otrzymuje tyle obrażeń, ile wynosi jego poziom obrony.", en: "The player takes damage equal to their defense level." } },
  { charge: { pl: "Gracz otrzymuje 2 obrażenia.", en: "The player takes 2 damage." }, bite: { pl: "Gracz otrzymuje 3 obrażenia.", en: "The player takes 3 damage." } },
  { charge: { pl: "Gracz otrzymuje 5 obrażeń.", en: "The player takes 5 damage." }, bite: { pl: "Gracz otrzymuje 2 obrażenia.", en: "The player takes 2 damage." } },
  { charge: { pl: "Gracz otrzymuje 3 obrażenia.", en: "The player takes 3 damage." }, bite: { pl: "Gracz otrzymuje 5 obrażeń.", en: "The player takes 5 damage." } },
  { charge: { pl: "Gracz usuwa 1 kartę ze swojej ręki (jeśli nie ma kart na ręce, usuwa wierzchnią kartę ze swojej talii wytrzymałości).", en: "The player removes 1 card from their hand (if they have no cards in hand, they remove the top card of their endurance deck)." }, bite: { pl: "Gracz otrzymuje 2 obrażenia.", en: "The player takes 2 damage." } },
  { charge: { pl: "Gracz usuwa 1 kartę ze swojej ręki (jeśli nie ma kart na ręce, usuwa wierzchnią kartę ze swojej talii wytrzymałości).", en: "The player removes 1 card from their hand (if they have no cards in hand, they remove the top card of their endurance deck)." }, bite: { pl: "Gracz otrzymuje 3 obrażenia.", en: "The player takes 3 damage." } },
  { charge: { pl: "Gracz otrzymuje 4 obrażenia.", en: "The player takes 4 damage." }, bite: { pl: "Gracz otrzymuje tyle obrażeń, ile wynosi jego poziom zdolności specjalnej.", en: "The player takes damage equal to their special ability level." } },
  { charge: { pl: "Gracz otrzymuje 2 obrażenia.", en: "The player takes 2 damage." }, bite: { pl: "Gracz otrzymuje 4 obrażenia.", en: "The player takes 4 damage." } },
  { charge: { pl: "Gracz otrzymuje 3 obrażenia.", en: "The player takes 3 damage." }, bite: { pl: "Gracz otrzymuje 5 obrażeń.", en: "The player takes 5 damage." } },
  { charge: { pl: "Gracz otrzymuje 3, 4 albo 5 obrażeń w zależności od poziomu potwora.", en: "The player takes 3, 4 or 5 damage depending on the monster's level." }, bite: { pl: "Gracz obniża swój poziom obrony o 1 oraz otrzymuje 0, 1 albo 2 obrażenia w zależności od poziomu potwora.", en: "The player lowers their defense level by 1 and takes 0, 1 or 2 damage depending on the monster's level." } },
  { charge: { pl: "Gracz otrzymuje 5 obrażeń.", en: "The player takes 5 damage." }, bite: { pl: "Gracz otrzymuje tyle obrażeń, ile wynosi jego poziom alchemii.", en: "The player takes damage equal to their alchemy level." } },
  { charge: { pl: "Gracz odrzuca tyle losowych kart ze swojej ręki, ile wynosi poziom potwora (jeśli nie ma kart na ręce, odrzuca wierzchnie karty ze swojej talii wytrzymałości).", en: "The player discards as many random cards from their hand as the monster's level (if they have no cards in hand, they discard the top cards of their endurance deck)." }, bite: { pl: "Gracz otrzymuje 4 obrażenia.", en: "The player takes 4 damage." } },
  { charge: { pl: "Gracz odrzuca tyle losowych kart ze swojej ręki, ile wynosi poziom potwora (jeśli nie ma kart na ręce, odrzuca wierzchnie karty ze swojej talii wytrzymałości).", en: "The player discards as many random cards from their hand as the monster's level (if they have no cards in hand, they discard the top cards of their endurance deck)." }, bite: { pl: "Gracz otrzymuje 4 obrażenia.", en: "The player takes 4 damage." } },
  { charge: { pl: "Gracz otrzymuje 4 obrażenia.", en: "The player takes 4 damage." }, bite: { pl: "Gracz obniża swój poziom ataku o 1 oraz otrzymuje 0, 1 albo 2 obrażenia w zależności od poziomu potwora.", en: "The player lowers their attack level by 1 and takes 0, 1 or 2 damage depending on the monster's level." } },
  { charge: { pl: "Gracz otrzymuje 2 obrażenia.", en: "The player takes 2 damage." }, bite: { pl: "Gracz obniża swój poziom alchemii o 1 oraz otrzymuje 0, 1 albo 2 obrażenia w zależności od poziomu potwora.", en: "The player lowers their alchemy level by 1 and takes 0, 1 or 2 damage depending on the monster's level." } },
  { charge: { pl: "Gracz otrzymuje 4 obrażenia.", en: "The player takes 4 damage." }, bite: { pl: "Gracz otrzymuje 2 obrażenia.", en: "The player takes 2 damage." } },
  { charge: { pl: "Gracz usuwa 1 kartę ze swojej ręki (jeśli nie ma kart na ręce, usuwa wierzchnią kartę ze swojej talii wytrzymałości).", en: "The player removes 1 card from their hand (if they have no cards in hand, they remove the top card of their endurance deck)." }, bite: { pl: "Gracz otrzymuje tyle obrażeń, ile wynosi jego poziom ataku.", en: "The player takes damage equal to their attack level." } },
  { charge: { pl: "Gracz otrzymuje 3 obrażenia.", en: "The player takes 3 damage." }, bite: { pl: "Gracz otrzymuje 4 obrażenia.", en: "The player takes 4 damage." } },
];

/* =====================================================================
   JĘZYKI — pakiety tłumaczeń. Nowy język: dopisz pakiet tutaj (te same
   klucze), tłumaczenia kart w BASIC_CARDS i gotowe; przełącznik PL/ENG
   buduje się sam z kluczy tego obiektu. Napisy z {nazwa} podstawia t(),
   a krótkie opisy efektów to funkcje (odmiana zależy od języka).
   ===================================================================== */
const I18N = {
  pl: {
    label: "PL", htmlLang: "pl",
    title: "Wiedźmin: Stary Świat — talia walki potwora",
    heading: "Wiedźmin: Stary Świat",
    sub: "Talia walki potwora — każdy walczy na własnym telefonie",
    expansion: "Dodatek",
    optionsTitle: "Opcje gry",
    controlLabel: "Kto kontroluje potwora",
    controlApp: "Aplikacja (solo)", controlPlayer: "Gracz",
    linksTitle: "Instrukcje i FAQ",
    linkBaseFiles: "Instrukcja gry podstawowej (PDF, Rebel)",
    linkTrailFiles: "Instrukcja Na tropie potworów (PDF, Rebel)",
    linkFaq: "FAQ i wyjaśnienia zasad (BGG Wiki)",
    linkRulesForum: "Forum zasad na BGG",
    trollTitle: "Czy walczysz z Trollem?",
    trollTextRandom: "Atak pasywny Trolla przywraca losową odrzuconą kartę na wierzch talii walki.",
    trollTextChosen: "Atak pasywny Trolla przywraca wybraną odrzuconą kartę na wierzch talii walki.",
    no: "Nie",
    restoreTitle: "Przywróć odrzuconą kartę",
    restoreHint: "Wybrana karta wróci na wierzch talii walki.",
    logRestored: "Przywrócono odrzuconą kartę na wierzch talii walki.",
    peekTitle: "Podejrzyj karty",
    peekHint: "Kliknij karty, które odrzucasz (maks. 2). Kolejność pozostałych ustaw przeciąganiem kart — pierwsza karta będzie na wierzchu talii. Odrzucenie nie aktywuje ataku pasywnego.",
    peekConfirm: "Zatwierdź", peekAria: "Podejrzyj karty z wierzchu talii",
    peekTop: "góra talii", peekBottom: "dół",
    logPeek: vars => `Podejrzano ${vars.n} kart z wierzchu talii, odrzucono ${vars.d} (bez ataku pasywnego).`,
    trailDesc: "4 karty ataków specjalnych w talii walki",
    hpLabel: "Punkty życia potwora — kliknij, aby rozpocząć walkę",
    hpAria: "Rozpocznij walkę: potwór poziomu {level} ma {hp} punktów życia",
    resume: "▶ Wznów walkę",
    resumePoolSub: "{n} kart w puli",
    poolInfoBase: "Talia walki: 20 kart zwykłych. Z niej losowana jest pula życia potwora, reszta czeka w rezerwie.",
    poolInfoTrail: "Talia walki: przy puli 10–15 kart 12 zwykłych + 4 specjalne = 16, " +
      "przy puli 17–19 kart 16 zwykłych + 4 specjalne = 20. " +
      "W rezerwie do dokładania kart są też karty spoza talii.",
    undo: "↩ Cofnij", end: "Przegrana", endWin: "Pokonanie", endDriven: "Odpędzenie",
    outcomeWin: "🏆 Pokonanie potwora",
    outcomeDriven: "💨 Odpędzenie potwora",
    outcomeDefeat: "💀 Całkowita porażka",
    outcomeWinSteps: [
      "Weź kartę potwora i <b>2 złota</b>.",
      "Odwróć kartę i przeczytaj opis walki (możesz na głos).",
      "Przesuń się o 1 pole na torze trofeów i ponieś <b>zmęczenie</b>: usuń z gry tyle kart akcji (z talii, ręki i stosu odrzuconych), ile wynosi wartość zmęczenia na nowym polu.",
      "Wsuń kartę potwora pod planszę gracza tak, by zdolność trofeum była widoczna.",
      "<b>Wystaw nowego potwora</b> (kroki poniżej).",
    ],
    outcomeDrivenSteps: [
      "Zostałeś znokautowany, ale pula życia potwora spadła do 1 lub 0 — potwór ucieka.",
      "Zyskaj <b>2 złota</b>.",
      "Odrzuć kartę i żeton potwora.",
      "Dodaj <b>kartę akcji o koszcie 0</b> na swój stos odrzuconych: weź ją z odkrytej puli i uzupełnij pulę; jeśli w puli nie ma karty o koszcie 0, odkrywaj karty z wierzchu talii akcji, aż trafisz na kartę o koszcie 0 — ją połóż na <b>swoim</b> stosie kart odrzuconych, a pozostałe odkryte karty odrzuć na wspólny stos odrzuconych.",
      "<b>Wystaw nowego potwora</b> (kroki poniżej).",
    ],
    outcomeDefeatSteps: [
      "Zostałeś znokautowany, a w puli życia potwora zostały co najmniej 2 karty.",
      "Weź <b>1 żeton tropu</b> terenu potwora (jeśli jeszcze takiego nie masz).",
      "Dodaj <b>kartę akcji o koszcie 0</b> na swój stos odrzuconych: weź ją z odkrytej puli i uzupełnij pulę; jeśli w puli nie ma karty o koszcie 0, odkrywaj karty z wierzchu talii akcji, aż trafisz na kartę o koszcie 0 — ją połóż na <b>swoim</b> stosie kart odrzuconych, a pozostałe odkryte karty odrzuć na wspólny stos odrzuconych.",
      "W tej turze w fazie III dobierasz <b>do 2 kart</b>.",
      "Potwór zostaje na planszy i przy kolejnej walce zaczyna z pełną pulą życia.",
    ],
    outcomeCommon: [
      "Potasuj wszystkie karty walki potwora w nową talię.",
      "Potasuj swoje karty akcji z talii, stosu odrzuconych i ręki w nową talię, po czym przejdź do fazy III swojej tury.",
      "Podnieś poziom tarczy do poziomu obrony.",
    ],
    outcomeSpawnTitle: "Wystawienie nowego potwora:",
    outcomeSpawn: ({ level, trail }) => [
      `Wylosuj żeton potwora <b>poziomu ${level}</b>.`,
      "Gracze odrzucają żetony tropów i zadania tropów tego potwora" +
        (trail ? " oraz żetony jego słabości (wracają do puli i są tasowane)" : "") + ".",
      "Dobierz nowy żeton lokacji tego samego terenu, a dopiero potem odrzuć obecny żeton lokacji — dzięki temu nowy potwór nie pojawi się w tym samym miejscu co poprzedni.",
      "Połóż kartę nowego potwora na planszy i ustaw jego figurkę na lokacji wskazanej przez żeton terenu.",
    ],
    outcomeCommonTitle: "Niezależnie od wyniku:",
    outcomeTech: "Kliknij w dowolne miejsce tej instrukcji, aby wrócić na ekran główny. Przycisk „Cofnij” wraca do walki.",
    poolCap: "Pula życia potwora", revealedCap: "Odkryta karta",
    hintApp: "Talia walki: <b>👁 w górnej połowie</b> = podejrzyj karty z wierzchu (eliksir, szkoła Żmii), " +
      "<b>„+” w dolnej połowie</b> = dodaj kartę do puli życia.<br>" +
      "Odkryta karta: <b>lewy górny róg</b> = odrzucenie karty bez obrażeń (gdy efekt eliksiru lub zdolności każe odrzucić kartę z talii walki) — bez ataku pasywnego, " +
      "<b>lewy dolny róg</b> = odrzuć kartę za obrażenia, " +
      "<b>prawa strona</b> = atak potwora (losuje szarżę / ugryzienie).",
    hintPlayer: "Talia walki: <b>👁 w górnej połowie</b> = podejrzyj karty z wierzchu (eliksir, szkoła Żmii), " +
      "<b>„+” w dolnej połowie</b> = dodaj kartę do puli życia.<br>" +
      "Odkryta karta: <b>lewy górny róg</b> = odrzucenie karty bez obrażeń (gdy efekt eliksiru lub zdolności każe odrzucić kartę z talii walki) — bez ataku pasywnego, " +
      "<b>lewy dolny róg</b> = odrzuć kartę za obrażenia, " +
      "<b>prawy górny róg</b> = szarża, <b>prawy dolny róg</b> = ugryzienie.",
    modalTitle: "Talia walki", yes: "Tak", back: "Wróć",
    fullscreen: "Pełny ekran — tylko talia i karty",
    exitFullscreen: "Wróć do normalnego widoku",
    charge: "Szarża", bite: "Ugryzienie",
    placeholderTitle: "Brak odrzuconej karty",
    placeholderText: "Kliknij róg tej karty, aby odkryć kartę z talii walki.",
    specialAttack: "Atak specjalny", specialPassive: "Atak pasywny",
    specialDesc: "nr {n} — opis na dużej karcie potwora",
    specialDescPassive: "opis na dużej karcie potwora",
    bannerEmpty: "Pula życia potwora jest pusta — <b>potwór pokonany</b> (o ile to Ty zadałeś ostatnie obrażenia). Rozpatrz jeszcze efekt odkrytej karty, jeśli jakiś działa.",
    bannerStart: "Kliknij <b>górną połowę</b> karty po prawej, żeby wykonać atak potwora, albo <b>dolną</b>, żeby odrzucić kartę za obrażenia.",
    bannerSpecial: "<b>Atak specjalny nr {n}</b> — działa niezależnie od szarży/ugryzienia. Rozpatrz opis z dużej karty potwora.",
    bannerPassive: "<b>Atak pasywny!</b> Rozpatrz go z dużej karty potwora, a potem kontynuuj odrzucanie kart za pozostałe obrażenia.",
    bannerCharge: "Potwór wykonuje <b>szarżę</b> — rozpatrz górny efekt karty.",
    bannerBite: "Potwór wykonuje <b>ugryzienie</b> — rozpatrz dolny efekt karty.",
    bannerDamage: "Karta odrzucona w wyniku <b>obrażeń</b> — bez efektu ataku.",
    bannerDiscard: "Karta odrzucona <b>bez obrażeń</b> (eliksir / zdolność) — bez efektu ataku.",
    bannerSpecialDiscard: "Karta specjalna odrzucona <b>bez obrażeń</b> — atak pasywny się nie aktywuje.",
    discardLabel: "✕ odrzucenie", damageLabel: "⚔ obrażenia",
    deckOf: "kart w puli życia", deckReserve: "rezerwa: {n}",
    addCard: "Dodaj kartę do puli życia",
    addCardEmpty: "Dodaj kartę do puli życia — rezerwa jest pusta",
    zoneAttackAria: "Atak potwora — odkryj kartę i wylosuj szarżę albo ugryzienie",
    zoneChargeAria: "Szarża — odkryj kartę, atak szarży",
    zoneBiteAria: "Ugryzienie — odkryj kartę, atak ugryzienia",
    randomLabel: "🎲 losowy atak",
    zoneDamageAria: "Obrażenia — odkryj i odrzuć kartę bez ataku",
    zoneDiscardAria: "Odrzucenie — odrzuć kartę bez obrażeń i bez ataku pasywnego",
    logStart: "Walka rozpoczęta. Pula życia: {hp} kart.",
    logSpecial: "Atak specjalny nr {n}.",
    logPassive: "Atak pasywny (karta specjalna odrzucona za obrażenia).",
    logSpecialDiscard: "Karta specjalna odrzucona bez obrażeń — bez ataku pasywnego.",
    logDiscard: vars => { const n = vars?.n ?? 1;
      return `Potwór odrzucił ${n} ${n === 1 ? "kartę" : n < 5 ? "karty" : "kart"} bez obrażeń (eliksir / zdolność).`; },
    logAttackCharge: "Atak potwora: szarża.",
    logAttackBite: "Atak potwora: ugryzienie.",
    logDamage: vars => { const n = vars?.n ?? 1;
      return `Potwór odrzucił ${n} ${n === 1 ? "kartę" : n < 5 ? "karty" : "kart"} w wyniku obrażeń.`; },
    logAdded: "Dodano kartę do puli życia (teraz {n}).",
    endTitle: "Zakończyć walkę?",
    endText: "Wrócisz do ekranu głównego. Tę walkę będzie można jeszcze wznowić przyciskiem „Wznów walkę”, dopóki nie rozpoczniesz nowej.",
    endConfirm: "Tak, zakończ walkę",
    attr: { "obrony": "obrony", "ataku": "ataku", "alchemii": "alchemii",
            "zdolności specjalnej": "zdolności specjalnej" },
    shortDiscard: level => `odrzuć ${level} ${level === 1 ? "losową kartę" : "losowe karty"} z ręki`,
    shortRemove: () => "usuń 1 kartę z ręki",
    shortLower: (attr, level) => `obniż poziom ${attr} o 1` +
      (level === 1 ? "" : `<br>${level - 1} ${level === 2 ? "obrażenie" : "obrażenia"}`),
    shortDmg: n => `${n} ${n === 5 ? "obrażeń" : "obrażenia"}`,
    shortStat: attr => `obrażenia = poziom ${attr}`,
  },
  en: {
    label: "ENG", htmlLang: "en",
    title: "The Witcher: Old World — monster fight deck",
    heading: "The Witcher: Old World",
    sub: "Monster fight deck — everyone fights on their own phone",
    expansion: "Expansion",
    optionsTitle: "Game options",
    controlLabel: "Who controls the monster",
    controlApp: "App (solo)", controlPlayer: "Player",
    linksTitle: "Rulebooks and FAQ",
    linkBaseFiles: "Base game rulebook (RulesPal)",
    linkTrailFiles: "Monster Trail rulebook (RulesPal)",
    linkFaq: "FAQ and rules clarifications (BGG Wiki)",
    linkRulesForum: "Rules forum on BGG",
    trollTitle: "Are you fighting the Troll?",
    trollTextRandom: "The Troll's passive attack returns a random discarded card to the top of the fight deck.",
    trollTextChosen: "The Troll's passive attack returns a chosen discarded card to the top of the fight deck.",
    no: "No",
    restoreTitle: "Return a discarded card",
    restoreHint: "The chosen card returns to the top of the fight deck.",
    logRestored: "A discarded card was returned to the top of the fight deck.",
    peekTitle: "Peek at cards",
    peekHint: "Tap the cards you discard (max. 2). Drag the cards to reorder the rest — the first card will be on top of the deck. Discarding does not trigger a passive attack.",
    peekConfirm: "Confirm", peekAria: "Peek at cards from the top of the deck",
    peekTop: "top", peekBottom: "bottom",
    logPeek: vars => `Peeked at ${vars.n} cards from the top of the deck, discarded ${vars.d} (no passive attack).`,
    trailDesc: "4 special attack cards in the fight deck",
    hpLabel: "Monster hit points — tap to start the fight",
    hpAria: "Start the fight: level {level} monster with {hp} hit points",
    resume: "▶ Resume fight",
    resumePoolSub: "{n} cards in the pool",
    poolInfoBase: "Fight deck: 20 regular cards. The monster's life pool is drawn from it, the rest waits in reserve.",
    poolInfoTrail: "Fight deck: for a pool of 10–15 cards, 12 regular + 4 special = 16; " +
      "for a pool of 17–19 cards, 16 regular + 4 special = 20. " +
      "The reserve for adding cards also holds cards from outside the deck.",
    undo: "↩ Undo", end: "Defeat", endWin: "Victory", endDriven: "Repelled",
    outcomeWin: "🏆 Defeating the Monster",
    outcomeDriven: "💨 Driving the Monster Away",
    outcomeDefeat: "💀 Complete Defeat",
    outcomeWinSteps: [
      "Take the Monster Card and gain <b>2 Gold</b>.",
      "Turn the card over and read the fight description (you may read it out loud).",
      "Move up by 1 on the Trophy Track and suffer <b>Fatigue</b>: trash as many Action Cards (from your deck, hand and discard pile) as the Fatigue value on your new spot.",
      "Slide the Monster Card under your Player Board so the Trophy ability is visible.",
      "<b>Spawn a new Monster</b> (steps below).",
    ],
    outcomeDrivenSteps: [
      "You were knocked out, but the Monster's Life Pool dropped to 1 or 0 — it flees.",
      "Gain <b>2 Gold</b>.",
      "Discard the Monster Card and Token.",
      "Add a <b>0-cost Action Card</b> to your discard pile: take it from the revealed pool and replenish the pool; if the pool has no 0-cost card, reveal cards from the top of the Action Deck until you find a 0-cost card — put that one on <b>your</b> discard pile and the other revealed cards on a common discard pile.",
      "<b>Spawn a new Monster</b> (steps below).",
    ],
    outcomeDefeatSteps: [
      "You were knocked out with at least 2 cards left in the Monster's Life Pool.",
      "Take <b>1 Trail Token</b> matching the Monster's terrain (if you do not already have one).",
      "Add a <b>0-cost Action Card</b> to your discard pile: take it from the revealed pool and replenish the pool; if the pool has no 0-cost card, reveal cards from the top of the Action Deck until you find a 0-cost card — put that one on <b>your</b> discard pile and the other revealed cards on a common discard pile.",
      "This turn, in Phase III, draw <b>up to 2 cards</b> only.",
      "The Monster stays on the board and starts the next fight against it with a full Life Pool.",
    ],
    outcomeCommon: [
      "Shuffle all Monster Fight Cards together to form a new deck.",
      "Shuffle your Action Cards from your deck, discard pile and hand together to form a new deck, then proceed to Phase III of your turn.",
      "Raise your Shield level up to your Defense level.",
    ],
    outcomeSpawnTitle: "Spawning a new Monster:",
    outcomeSpawn: ({ level, trail }) => [
      `Draw a random Monster Token of <b>level ${level}</b>.`,
      "Players discard the Trail Tokens and Trail Quests of this Monster" +
        (trail ? " and its Weakness Tokens (they return to the pool and are shuffled)" : "") + ".",
      "Draw a new Location Token of the same terrain, and only then discard the current Location Token — so the new Monster does not appear in the same place as the previous one.",
      "Place the new Monster's card on the board and its miniature at the location shown by the terrain token.",
    ],
    outcomeCommonTitle: "Regardless of the outcome:",
    outcomeTech: "Tap anywhere on these instructions to return to the main screen. The “Undo” button returns to the fight.",
    poolCap: "Monster life pool", revealedCap: "Revealed card",
    hintApp: "Fight deck: <b>👁 in the top half</b> = peek at cards from the top (potion, Viper school), " +
      "<b>“+” in the bottom half</b> = add a card to the life pool.<br>" +
      "Revealed card: <b>top-left corner</b> = discard a card without damage (when a potion or ability effect tells you to discard a card from the fight deck) — no passive attack, " +
      "<b>bottom-left corner</b> = discard a card for damage, " +
      "<b>right side</b> = monster attack (draws charge / bite).",
    hintPlayer: "Fight deck: <b>👁 in the top half</b> = peek at cards from the top (potion, Viper school), " +
      "<b>“+” in the bottom half</b> = add a card to the life pool.<br>" +
      "Revealed card: <b>top-left corner</b> = discard a card without damage (when a potion or ability effect tells you to discard a card from the fight deck) — no passive attack, " +
      "<b>bottom-left corner</b> = discard a card for damage, " +
      "<b>top-right corner</b> = charge, <b>bottom-right corner</b> = bite.",
    modalTitle: "Fight deck", yes: "Yes", back: "Back",
    fullscreen: "Full screen — deck and cards only",
    exitFullscreen: "Back to normal view",
    charge: "Charge", bite: "Bite",
    placeholderTitle: "No discarded card yet",
    placeholderText: "Tap a corner of this card to reveal a card from the fight deck.",
    specialAttack: "Special attack", specialPassive: "Passive attack",
    specialDesc: "no. {n} — see the large monster card",
    specialDescPassive: "see the large monster card",
    bannerEmpty: "The monster's life pool is empty — <b>monster defeated</b> (if you dealt the last damage). Resolve the revealed card's effect if it still applies.",
    bannerStart: "Tap the <b>top half</b> of the card on the right to make the monster attack, or the <b>bottom half</b> to discard a card for damage.",
    bannerSpecial: "<b>Special attack no. {n}</b> — applies regardless of charge/bite. Resolve it from the large monster card.",
    bannerPassive: "<b>Passive attack!</b> Resolve it from the large monster card, then keep discarding cards for the remaining damage.",
    bannerCharge: "The monster <b>charges</b> — resolve the card's top effect.",
    bannerBite: "The monster <b>bites</b> — resolve the card's bottom effect.",
    bannerDamage: "Card discarded for <b>damage</b> — no attack effect.",
    bannerDiscard: "Card discarded <b>without damage</b> (potion / ability) — no attack effect.",
    bannerSpecialDiscard: "Special card discarded <b>without damage</b> — the passive attack does not trigger.",
    discardLabel: "✕ discard", damageLabel: "⚔ damage",
    deckOf: "cards in the life pool", deckReserve: "reserve: {n}",
    addCard: "Add a card to the life pool",
    addCardEmpty: "Add a card to the life pool — the reserve is empty",
    zoneAttackAria: "Monster attack — reveal a card and draw charge or bite",
    zoneChargeAria: "Charge — reveal a card, charge attack",
    zoneBiteAria: "Bite — reveal a card, bite attack",
    randomLabel: "🎲 random attack",
    zoneDamageAria: "Damage — reveal and discard a card without an attack",
    zoneDiscardAria: "Discard — discard a card without damage and without a passive attack",
    logStart: "Fight started. Life pool: {hp} cards.",
    logSpecial: "Special attack no. {n}.",
    logPassive: "Passive attack (special card discarded for damage).",
    logSpecialDiscard: "Special card discarded without damage — no passive attack.",
    logDiscard: vars => { const n = vars?.n ?? 1;
      return `Monster discarded ${n} card${n === 1 ? "" : "s"} without damage (potion / ability).`; },
    logAttackCharge: "Monster attack: charge.",
    logAttackBite: "Monster attack: bite.",
    logDamage: vars => { const n = vars?.n ?? 1;
      return `Monster discarded ${n} card${n === 1 ? "" : "s"} due to damage.`; },
    logAdded: "Card added to the life pool (now {n}).",
    endTitle: "End the fight?",
    endText: "You will return to the main screen. This fight can still be resumed with the “Resume fight” button until you start a new one.",
    endConfirm: "Yes, end the fight",
    attr: { "obrony": "defense", "ataku": "attack", "alchemii": "alchemy",
            "zdolności specjalnej": "special ability" },
    shortDiscard: level => `discard ${level} random card${level === 1 ? "" : "s"} from your hand`,
    shortRemove: () => "remove 1 card from your hand",
    shortLower: (attr, level) => `lower your ${attr} level by 1` +
      (level === 1 ? "" : `<br>${level - 1} damage`),
    shortDmg: n => `${n} damage`,
    shortStat: attr => `damage = ${attr} level`,
  },
};
