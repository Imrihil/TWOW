"use strict";
/* Elementy interfejsu niezależne od walki: popup potwierdzenia, pełny ekran, blokada wygaszania ekranu. */

/* ---------------- popup potwierdzenia ---------------- */
function closeModal() { $("overlay").hidden = true; }
$("overlay").addEventListener("click", e => { if (e.target === $("overlay")) closeModal(); });
function openConfirm(title, text, confirmLabel, action) {
  $("modalTitle").textContent = title;
  $("modalText").textContent = text;
  $("confirmBtn").textContent = confirmLabel;
  confirmAction = action;
  $("overlay").hidden = false;
}
$("backBtn").onclick = closeModal;
$("confirmBtn").onclick = () => {
  const action = confirmAction;
  confirmAction = null;
  closeModal();
  if (action) action();
};

/* tryb pełnoekranowy: maksymalizuje okno i zostawia tylko talię i karty
   (plus pasek z tytułem i przyciskiem powrotu). Tam, gdzie przeglądarka
   nie pozwala na fullscreen elementu (np. iPhone), działa sam widok skupienia. */
const FS_ICON_EXPAND = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>`;
const FS_ICON_COMPRESS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/></svg>`;
function setFocus(on) {
  document.body.classList.toggle("focus", on);
  $("fsBtn").innerHTML = on ? FS_ICON_COMPRESS : FS_ICON_EXPAND;
  $("fsBtn").setAttribute("aria-label", t(on ? "exitFullscreen" : "fullscreen"));
  if (on) {
    const el = document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
  } else if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}
$("fsBtn").innerHTML = FS_ICON_EXPAND;
$("fsBtn").onclick = () => setFocus(!document.body.classList.contains("focus"));
document.addEventListener("fullscreenchange", () => {
  // wyjście z fullscreen poza przyciskiem (Esc, gest) kończy też widok skupienia
  if (!document.fullscreenElement && document.body.classList.contains("focus"))
    setFocus(false);
});

/* ekran nie gaśnie w trakcie walki (jeśli przeglądarka pozwala) */
async function requestWakeLock() {
  try { wakeLock = await navigator.wakeLock.request("screen"); } catch (e) { /* opcjonalne */ }
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && fight && !paused) requestWakeLock();
});
