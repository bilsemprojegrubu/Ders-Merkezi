// Yumuşak geçişler: sayfa değişimi, tema değişimi ve sayfa içi yenilenmeler.
(function () {
  const kok = document.documentElement;
  const acik = () => kok.dataset.anim !== "kapali";
  let icinde = false;

  // degistir() ekranı değiştirir; tarayıcı destekliyorsa eski görüntüden yenisine yumuşakça geçilir
  function yap(degistir, tur) {
    const calistir = () => { icinde = true; try { degistir(); } finally { icinde = false; } };
    if (!acik()) return degistir();
    if (!document.startViewTransition || document.visibilityState !== "visible") {
      degistir();
      if (tur !== "tema") sayfa();
      return;
    }
    kok.dataset.gecis = tur || "sayfa";
    const g = document.startViewTransition(calistir);
    const yok = () => {};
    g.ready.catch(yok); g.updateCallbackDone.catch(e => console.error(e));
    g.finished.catch(yok).then(() => { delete kok.dataset.gecis; });
  }

  // aynı sayfada içerik yenilenince (sıradaki soru gibi) içerik süzülerek gelir
  function sayfa() {
    const e = document.getElementById("ekran");
    if (!e || icinde || !acik() || !e.animate) return;
    [...e.children].forEach((c, i) => {
      if (c.classList.contains("tampiyano")) return;
      c.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 300, delay: Math.min(i, 5) * 45, easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" });
    });
  }

  window.GECIS = { yap, sayfa };
})();
