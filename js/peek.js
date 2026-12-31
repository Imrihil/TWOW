"use strict";
/* Podejrzenie kart z wierzchu talii: wybór liczby, odrzucanie i kolejność drag&drop. */

/* Podejrzenie kart z wierzchu talii (eliksiry, szkoła Żmii): kliknięcie
   zaznacza kartę do odrzucenia (maks. 2, bez ataku pasywnego — także
   Trolla), przeciąganie za uchwyt ustawia kolejność pozostałych. */
let peek = null; // [{card, discard}] od wierzchu talii
function openPeek() {
  if (!fight || !fight.lifePool.length) return;
  const max = Math.min(4, fight.lifePool.length);
  $("peekCount").innerHTML = "";
  for (let n = 1; n <= max; n++) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = n;
    b.onclick = () => setPeekCount(n);
    $("peekCount").appendChild(b);
  }
  setPeekCount(1);
  $("peekOverlay").hidden = false;
}
function setPeekCount(n) {
  peek = fight.lifePool.slice(-n).reverse().map(card => ({ card, discard: false }));
  [...$("peekCount").children].forEach((b, i) =>
    b.classList.toggle("active", i + 1 === n));
  renderPeek();
}
function peekCardHTML(card) {
  if (card.special)
    return `<div class="mhalf"><div class="kind">✦ ${t("specialAttack")}</div>` +
           `<div class="txt">${t("specialDesc", { n: card.special })}</div></div>`;
  const level = fight.level;
  const half = (icon, label, effect) => {
    const e = effectHTML(effect, level);
    return `<div class="mhalf"><div class="kind">${icon} ${label}</div>` +
           `<div class="ico">${e.ico}</div><div class="txt">${e.short}</div></div>`;
  };
  return half(ICON_CHARGE, t("charge"), card.charge) +
         half(ICON_BITE, t("bite"), card.bite);
}
function renderPeek() {
  const list = $("peekList");
  document.querySelector(".peek-wrap").dataset.count = peek.length;
  list.innerHTML = "";
  peek.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "peek-row" + (item.discard ? " discarded" : "");
    row.innerHTML =
      `<button type="button" class="mini-card">${peekCardHTML(item.card)}</button>`;
    row.addEventListener("pointerdown", e => {
      const startX = e.clientX, startY = e.clientY;
      const centers = [...list.children].map(el => {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
      let target = idx, dragged = false;
      row.setPointerCapture(e.pointerId);
      const move = ev => {
        if (!dragged && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 8) return;
        dragged = true;
        row.classList.add("dragging");
        row.style.transform =
          `translate(${ev.clientX - startX}px, ${ev.clientY - startY}px)`;
        let best = Infinity;
        centers.forEach((c, i) => {
          const d = Math.hypot(ev.clientX - c.x, ev.clientY - c.y);
          if (d < best) { best = d; target = i; }
        });
        [...list.children].forEach((el, i) =>
          el.classList.toggle("drop-target", i === target && i !== idx));
      };
      const up = () => {
        row.removeEventListener("pointermove", move);
        row.removeEventListener("pointerup", up);
        row.style.transform = "";
        if (dragged) {
          if (target !== idx)
            peek.splice(target, 0, peek.splice(idx, 1)[0]);
        } else {
          if (!item.discard && peek.filter(x => x.discard).length >= 2) return;
          item.discard = !item.discard;
        }
        renderPeek();
      };
      row.addEventListener("pointermove", move);
      row.addEventListener("pointerup", up);
    });
    list.appendChild(row);
  });
}
$("peekBackBtn").onclick = () => { $("peekOverlay").hidden = true; peek = null; };
$("peekOverlay").addEventListener("click", e => {
  if (e.target === $("peekOverlay")) { $("peekOverlay").hidden = true; peek = null; }
});
$("peekConfirmBtn").onclick = () => {
  if (!peek) return;
  snapshot();
  fight.lifePool.splice(fight.lifePool.length - peek.length, peek.length);
  const kept = peek.filter(x => !x.discard).map(x => x.card);
  fight.discarded = fight.discarded || [];
  const dropped = peek.filter(x => x.discard).map(x => x.card);
  dropped.forEach(card => fight.discarded.push(card));
  if (dropped.length)
    fight.revealed = { card: dropped[dropped.length - 1], kind: "discard",
                       attack: null, restoreUsed: false };
  fight.lifePool.push(...kept.reverse()); // pierwsza na liście = wierzch talii
  fight.series = null;
  addLogPart("witcher", { k: "peek", n: peek.length,
                          d: peek.filter(x => x.discard).length });
  peek = null;
  $("peekOverlay").hidden = true;
  if (navigator.vibrate) navigator.vibrate(25);
  renderFight(); save();
};
