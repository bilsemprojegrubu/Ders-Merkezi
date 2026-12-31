// Sürüklenebilen saat düğmesi: dokun → seç → süreyi ayarla → başlat.
(function () {
  let a = null, dugme, pano, yazi, ekran = "menu", cizilen = "";
  const iki = n => String(n).padStart(2, "0");
  const bicim = sn => `${iki(Math.floor(sn / 60))}:${iki(sn % 60)}`;
  const TUR = { pomodoro: ["🍅 Pomodoro", 25, "Çalışma"], ders: ["📚 Ders süresi", 40, "Ders"], mola: ["☕ Mola", 5, "Mola"] };
  let sureler = { pomodoro: 25, ders: 40, mola: 5 }, yer = null;
  const oku = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const sakla = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* depolama kapalı */ } };

  function yerlestir(x, y) {
    x = Math.max(4, Math.min(x, innerWidth - 56)); y = Math.max(60, Math.min(y, innerHeight - 140));
    dugme.style.left = x + "px"; dugme.style.top = y + "px";
    return { x, y };
  }
  const varsayilan = () => yerlestir(yer?.x ?? innerWidth - 64, yer?.y ?? innerHeight - 160);
  function kapat() { pano.hidden = true; dugme.setAttribute("aria-expanded", "false"); }
  function git(yeni) { ekran = yeni; cizilen = ""; ciz(); }

  // pencere düğmenin yanında açılır
  function konumla() {
    const r = dugme.getBoundingClientRect(), g = pano.offsetWidth, y = pano.offsetHeight;
    pano.style.left = Math.max(8, Math.min(r.right - g, innerWidth - g - 8)) + "px";
    pano.style.top = (r.top - y - 8 > 56 ? r.top - y - 8 : Math.min(r.bottom + 8, innerHeight - y - 8)) + "px";
  }

  function ciz() {
    const s = window.SURE.durum(), k = window.SURE.kronoDurum();
    yazi.textContent = s ? (s.durdu ? "⏸ " : "") + bicim(s.kalan) : k.calisiyor ? bicim(k.sn) : "";
    yazi.hidden = !yazi.textContent;
    if (pano.hidden) return;
    const gorunum = s ? "sayac" : ekran;
    const anahtar = gorunum + (s ? s.ad + s.durdu : "") + (gorunum === "krono" ? k.calisiyor : "") + (TUR[gorunum] ? sureler[gorunum] : "");
    if (anahtar !== cizilen) {
      cizilen = anahtar;
      const bas = (ad, geri) => a.el("div", { class: "panobas" }, geri ? a.el("button", { "aria-label": "Geri", onclick: () => git("menu") }, "‹") : null, a.el("b", {}, ad), a.el("button", { "aria-label": "Küçült", onclick: kapat }, "✕"));
      const saat = a.el("div", { class: "plsaat", id: "plsaat" });
      let icerik;
      if (gorunum === "sayac") {
        icerik = [bas(s.ad + (s.durdu ? " (beklemede)" : ""), false), saat,
          a.el("button", { class: "ana", onclick: () => { if (s.durdu) window.SURE.devam(); else window.SURE.duraklat(); ciz(); } }, s.durdu ? "▶️ Devam et" : "⏸ Beklet"),
          a.el("div", { class: "ikili" }, a.el("button", { onclick: () => { window.SURE.ekle(5); ciz(); } }, "+5 dk"), a.el("button", { onclick: () => { window.SURE.bitir(); git("menu"); } }, "⏹ Bitir"))];
      } else if (gorunum === "krono") {
        icerik = [bas("⏱️ Kronometre", true), saat,
          a.el("button", { class: "ana", onclick: () => { window.SURE.kronoBasDur(); ciz(); } }, k.calisiyor ? "⏸ Duraklat" : "▶️ Başlat"),
          a.el("button", { onclick: () => { window.SURE.kronoSifirla(); ciz(); } }, "Sıfırla")];
      } else if (TUR[gorunum]) {
        const [ad, , sayacAdi] = TUR[gorunum];
        const degis = fark => { sureler[gorunum] = Math.max(1, Math.min(180, sureler[gorunum] + fark)); sakla("dersmerkezi-sureler", sureler); ciz(); };
        icerik = [bas(ad, true),
          a.el("div", { class: "ayarla" }, a.el("button", { "aria-label": "5 dakika azalt", onclick: () => degis(-5) }, "−5"), a.el("button", { "aria-label": "1 dakika azalt", onclick: () => degis(-1) }, "−1"),
            a.el("b", {}, sureler[gorunum] + " dk"), a.el("button", { "aria-label": "1 dakika artır", onclick: () => degis(1) }, "+1"), a.el("button", { "aria-label": "5 dakika artır", onclick: () => degis(5) }, "+5")),
          a.el("button", { class: "ana", onclick: () => { window.SURE.basla(sureler[gorunum], sayacAdi); ciz(); } }, "▶️ Başlat")];
      } else {
        icerik = [bas("🕒 Süre", false), ...Object.entries(TUR).map(([anahtarAd, [ad]]) => a.el("button", { class: "secenek", onclick: () => git(anahtarAd) }, ad)),
          a.el("button", { class: "secenek", onclick: () => git("krono") }, "⏱️ Kronometre")];
      }
      pano.replaceChildren(...icerik);
      konumla();
    }
    const gosterge = document.getElementById("plsaat");
    if (gosterge) gosterge.textContent = bicim(s ? s.kalan : k.sn);
  }

  function kur() {
    sureler = Object.assign(sureler, oku("dersmerkezi-sureler"));
    yer = oku("dersmerkezi-saat");
    yazi = a.el("span", { class: "plyazi", hidden: true });
    dugme = a.el("button", { id: "saatdugme", "aria-label": "Süre penceresini aç", "aria-expanded": "false" }, "🕒", yazi);
    pano = a.el("div", { id: "saatpano", class: "kart", hidden: true, role: "dialog", "aria-label": "Süre" });
    document.body.append(dugme, pano);
    varsayilan();
    let bas = null, tasindi = false;
    dugme.addEventListener("pointerdown", e => { const r = dugme.getBoundingClientRect(); bas = { x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top }; tasindi = false; dugme.setPointerCapture(e.pointerId); });
    dugme.addEventListener("pointermove", e => {
      if (!bas || (!tasindi && Math.hypot(e.clientX - bas.x, e.clientY - bas.y) < 8)) return;
      tasindi = true; kapat(); yer = yerlestir(e.clientX - bas.dx, e.clientY - bas.dy);
    });
    const birak = () => { if (bas && tasindi) sakla("dersmerkezi-saat", yer); bas = null; };
    dugme.addEventListener("pointerup", birak); dugme.addEventListener("pointercancel", birak);
    dugme.addEventListener("click", () => {
      if (tasindi) { tasindi = false; return; }
      if (!pano.hidden) return kapat();
      pano.hidden = false; dugme.setAttribute("aria-expanded", "true");
      ekran = window.SURE.kronoDurum().calisiyor ? "krono" : "menu"; cizilen = ""; ciz();
    });
    addEventListener("resize", () => { varsayilan(); if (!pano.hidden) konumla(); });
    setInterval(ciz, 500); ciz();
  }

  window.SAAT = { baglan(arac) { a = arac; kur(); } };
})();
