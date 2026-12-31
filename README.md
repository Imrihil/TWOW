# The Witcher: Old World — monster fight deck

[Wersja polska](README_PL.md)

A small static app (`index.html` + `style.css` + `data.js` + the scripts
in `js/`, plain HTML + CSS + JS, no build step) that
replaces the physical monster fight deck. Each player opens it on their own
phone and gets their own full, independent deck — so fights can run in
parallel instead of waiting for the one deck at the table. (The same card
can therefore appear in different players' parallel fights; that is a
deliberate choice, not a bug.)

## Publishing

Drop the files (including the `js/` folder) into a repository and enable
GitHub Pages — that's it. It also works locally by opening `index.html`
in a browser (keep the files together).

## Card contents

In `data.js` there is a `BASIC_CARDS` list with
the charge and bite effects of the 20 basic cards, transcribed from the
physical cards. The special cards from Monster Trail need no contents —
the app shows the special attack number / passive attack, and the
description is read from the large monster card.

## How it works

1. On the main screen you can enable Monster Trail — the setting is
   remembered in the browser.
   You start a fight with a single tap on a button with the monster's hit
   points, grouped by monster level: I = 10–12, II = 13–15, III = 17–19
  .
   There is no choice of who starts: you reveal the first card however the
   fight plays out.
2. The monster's life pool is drawn from the fight deck (as many cards as
   it has HP); the remaining cards wait in reserve.
3. The fight panel:
   - on the left, the face-down life pool with a card counter,
   - on the right, the most recently revealed card (charge on top, bite at
     the bottom). Each effect is shown mainly as an icon in the style of
     the cards (damage slashes, attributes, a burning card) with a small
     text description below it. Cards that depend on the monster's level
     show only the variant for that monster's level, with an I/II/III badge.
   - The revealed card has four tap zones: **top-left corner** = discard
     a card without damage (when a potion or ability effect tells you to discard a card from the fight deck) — no passive attack,
     **bottom-left corner** = discard a card for damage,
     **top-right corner** = charge (player control) / random (app),
     **bottom-right corner** = bite (player) / random (app).
   - **👁 in the top half of the deck** = peek at 1–4 cards from the top
     (potions, Viper school): tap to mark a card for discarding (max. 2,
     no passive attack), drag the cards to reorder the rest on top.
   - Repeated taps on the same left corner count as a series — a circled
     number in the card corner shows its length; tapping elsewhere clears
     it, and "Undo" restores the previous one. The log below the cards
     aggregates events into alternating witcher and monster turns, with
     the damage total and details, e.g. "The witcher dealt 6 damage:
     2 cards discarded; 2 damage; 1 card returned; 2 damage."
     The monster's turn also states the attack damage, e.g. "Monster dealt
     3 damage: charge." (when it depends on the player's attribute or is
     a special attack, the log states the effect itself).
   - **"+" in the bottom half of the deck** = add a card to the pool
     (drawn from the reserve and shuffled into the pool; "Undo" fixes
     mistakes). When the reserve is empty, "+" is inactive.
   - **"Defeat"** in the header shows the fight outcome: with 1 card left
     in the life pool it is driving the monster away, with 2+ a complete
     defeat. When the pool is empty, the top half of the deck splits into
     **"Defeating the Monster"** (left) and **"Driving the Monster Away"**
     (right). Each outcome shows step-by-step instructions; tapping them
     returns to the main screen, "Undo" returns to the fight. After ending, the main screen has a
     **"Resume fight"** button that returns to the same fight (with its
     undo history) until you start a new one.
4. A special card revealed during an attack = the special attack with that
   number (regardless of charge/bite); discarded for damage = passive attack.
   The Troll's passive (19 HP): when a special card is discarded for damage,
   the app asks "Are you fighting the Troll without using a dimeritium bomb?"
   (the bomb lasts the whole fight, so "No" disables the passive until it ends). On "Yes" a non-special
   discarded card returns to the top of the deck — random when the app
   controls the monster (solo, a setting on the main screen), or picked by
   the player from mini-cards when a player controls it.

With Monster Trail, the deck composition depends only on the life pool:
a pool of 10–15 cards is drawn from a deck of 12 regular + 4 special = 16,
and a pool of 17–19 cards from a deck of 16 regular + 4 special = 20 (as
after adding the set-aside cards for a level III monster). The deck is
assembled anew before every fight: the cards entering the deck are drawn
each time from all 20 basic cards, so no attacks drop out for the whole
game. Regular cards from outside the deck — including the ones set aside
into the box in the physical game — go to the reserve, so the "+" button
can add any card to the pool.

The interface and card language is switched with the PL/ENG buttons in the
bar at the top of the page (the choice is remembered in the browser; on
first launch the language is taken from the browser language). A new
language is added as another pack in the `I18N` object in `data.js`
(the same keys) together with card text translations in the `BASIC_CARDS`
list — the switcher builds itself from the packs.

The full-screen button in the top bar (next to "Undo" and the language
switcher) switches to full screen: during a fight only
the deck and the revealed card remain, and on the main screen only the
resume button and the HP button rows — stretched to the full height of
the screen (the inward-arrows button in the same bar returns to the normal view).

Extras: an "Undo" button for mistakes, fight state saved in the browser
(refreshing the page does not erase the fight), and the screen stays awake
during a fight (if the browser allows it).

## Parallel mode

A house variant for any number of players (solo included), especially
recommended with 4 or more, so the game fits in 90–120 minutes: everyone
plays phases simultaneously and fights monsters in this app. The
"Parallel mode" button in the top bar opens the mode's instructions;
clicking it again there starts the mode, and the I / II / III buttons then
show each phase's instructions. A printable one-page cheat sheet (PDF) is
linked in the footer, under "House rules (home rule)".
