// Sürüklenebilen flamingo: dokununca süre penceresi açılır, "küçült" ile yine simge olur.
(function () {
  let a = null, dugme, pano, yazi, sonDurum = "";
  const iki = n => String(n).padStart(2, "0");
  const bicim = sn => `${iki(Math.floor(sn / 60))}:${iki(sn % 60)}`;
  let yer = null;
  try { yer = JSON.parse(localStorage.getItem("dersmerkezi-flamingo")); } catch (e) { /* kayıt yok */ }

  function yerlestir(x, y) {
    x = Math.max(4, Math.min(x, innerWidth - 64)); y = Math.max(60, Math.min(y, innerHeight - 150));
    dugme.style.left = x + "px"; dugme.style.top = y + "px";
    return { x, y };
  }
  function kapat() { pano.hidden = true; dugme.setAttribute("aria-expanded", "false"); sonDurum = ""; }

  function ciz() {
    const s = window.SURE.durum();
    yazi.textContent = s ? (s.durdu ? "⏸ " : "") + bicim(s.kalan) : "";
    yazi.hidden = !s;
    if (pano.hidden) return;
    const anahtar = s ? s.ad + s.durdu : "bos";
    if (anahtar !== sonDurum) {
      sonDurum = anahtar;
      const dugmeler = s
        ? [a.el("button", { class: "ana", onclick: () => { if (s.durdu) window.SURE.devam(); else window.SURE.duraklat(); ciz(); } }, s.durdu ? "▶️ Devam et" : "⏸ Beklet"),
          a.el("div", { class: "ikili" }, a.el("button", { onclick: () => { window.SURE.ekle(5); ciz(); } }, "+5 dk"), a.el("button", { onclick: () => { window.SURE.bitir(); ciz(); } }, "⏹ Bitir"))]
        : [a.el("div", { class: "ikili" }, [10, 25, 45].map(dk => a.el("button", { class: "ana", onclick: () => { window.SURE.basla(dk, "Çalışma"); ciz(); } }, dk + " dk")),
          a.el("button", { onclick: () => { window.SURE.basla(5, "Mola"); ciz(); } }, "☕ Mola 5"))];
      pano.replaceChildren(a.el("div", { class: "panobas" }, a.el("b", {}, "🦩 " + (s ? s.ad + (s.durdu ? " (beklemede)" : "") : "Ders süresi")), a.el("button", { "aria-label": "Küçült", onclick: kapat }, "➖")),
        ...(s ? [a.el("div", { class: "saat orta", id: "flsaat" })] : []), ...dugmeler, a.el("a", { class: "soluk", href: "#/sure", onclick: kapat }, "Alarm ve kronometre ›"));
    }
    const saat = document.getElementById("flsaat");
    if (saat && s) saat.textContent = bicim(s.kalan);
  }

  function kur() {
    yazi = a.el("span", { class: "flyazi", hidden: true });
    dugme = a.el("button", { id: "flamingo", "aria-label": "Süre penceresini aç", "aria-expanded": "false" }, "🦩", yazi);
    pano = a.el("div", { id: "flpano", class: "kart", hidden: true, role: "dialog", "aria-label": "Ders süresi" });
    document.body.append(dugme, pano);
    yerlestir(yer?.x ?? innerWidth - 72, yer?.y ?? innerHeight - 170);
    let bas = null, tasindi = false;
    dugme.addEventListener("pointerdown", e => { const r = dugme.getBoundingClientRect(); bas = { x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top }; tasindi = false; dugme.setPointerCapture(e.pointerId); });
    dugme.addEventListener("pointermove", e => {
      if (!bas || (!tasindi && Math.hypot(e.clientX - bas.x, e.clientY - bas.y) < 8)) return;
      tasindi = true; kapat(); yer = yerlestir(e.clientX - bas.dx, e.clientY - bas.dy);
    });
    const birak = () => { if (bas && tasindi) try { localStorage.setItem("dersmerkezi-flamingo", JSON.stringify(yer)); } catch (e) { /* depolama kapalı */ } bas = null; };
    dugme.addEventListener("pointerup", birak); dugme.addEventListener("pointercancel", birak);
    dugme.addEventListener("click", () => {
      if (tasindi) { tasindi = false; return; }
      if (!pano.hidden) return kapat();
      pano.hidden = false; dugme.setAttribute("aria-expanded", "true"); ciz();
    });
    addEventListener("resize", () => yerlestir(yer?.x ?? innerWidth - 72, yer?.y ?? innerHeight - 170));
    setInterval(ciz, 500); ciz();
  }

  window.FLAMINGO = { baglan(arac) { a = arac; kur(); } };
})();
