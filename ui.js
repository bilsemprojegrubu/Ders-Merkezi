// Tema, gece modu, yan menü ve ana ekrandaki özet.
(function () {
  let a = null;
  const TEMA = { turuncu: ["Turuncu", "#c2410c"], mor: ["Mor", "#4f46e5"], mavi: ["Mavi", "#0369a1"], yesil: ["Yeşil", "#047857"], pembe: ["Pembe", "#be185d"] };
  const DERS = { biyoloji: ["🧬", "#16a34a"], matematik: ["📐", "#2563eb"], fizik: ["🧲", "#7c3aed"], kimya: ["⚗️", "#db2777"], edebiyat: ["🖋️", "#b45309"], din: ["🕌", "#0d9488"], tarih: ["🏛️", "#a16207"], ingilizce: ["🗽", "#dc2626"], cografya: ["🌍", "#0891b2"] };
  const koyuMu = window.matchMedia("(prefers-color-scheme: dark)");
  let ayar = { tema: "turuncu", mod: "oto" };
  try { ayar = Object.assign(ayar, JSON.parse(localStorage.getItem("dersmerkezi-gorunum") || "{}")); } catch (e) { /* kayıt yok */ }

  if (ayar.surum !== 2) { if (ayar.tema === "mor") ayar.tema = "turuncu"; ayar.surum = 2; }

  function uygula() {
    const k = document.documentElement;
    k.dataset.tema = TEMA[ayar.tema] ? ayar.tema : "turuncu";
    k.dataset.odak = ayar.odak ? "1" : "";
    k.dataset.mod = ayar.mod === "oto" ? (koyuMu.matches ? "koyu" : "acik") : ayar.mod;
    try { localStorage.setItem("dersmerkezi-gorunum", JSON.stringify(ayar)); } catch (e) { /* depolama kapalı */ }
  }
  uygula();
  koyuMu.addEventListener?.("change", uygula);

  const OYUN = ["piyano", "resim", "oyunlar", "hafiza", "sudoku", "sira", "rahatla"];
  function odak(acik, sureli) {
    ayar.odak = acik; uygula();
    const d = document.getElementById("odakdugme");
    d.textContent = acik ? "✖ Odaktan çık" : "🎯 Odak";
    d.setAttribute("aria-pressed", String(acik));
    if (acik && sureli) window.SURE.calis();
    if (acik && OYUN.includes(location.hash.split("/")[1])) location.hash = "#/dersler";
    if (location.hash === "" || location.hash === "#/") window.dispatchEvent(new HashChangeEvent("hashchange"));
  }
  const gun = (ek = 0) => { const d = new Date(); d.setDate(d.getDate() + ek); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  function say(veri) { veri.gunluk = veri.gunluk || {}; veri.gunluk[gun()] = (veri.gunluk[gun()] || 0) + 1; }
  function ozet() {
    const g = a.veri.gunluk || {};
    let seri = 0, i = g[gun()] ? 0 : -1;
    while (g[gun(i)]) { seri++; i--; }
    const saat = new Date().getHours();
    const kutu = (sayi, ad) => a.el("div", {}, a.el("b", {}, String(sayi)), a.el("span", {}, ad));
    return a.el("div", { class: "vitrin" }, a.el("h2", {}, (saat < 12 ? "Günaydın" : saat < 18 ? "İyi günler" : "İyi akşamlar") + " 👋"),
      a.el("div", { class: "sayilar" }, kutu(g[gun()] || 0, "bugün soru"), kutu(seri, "gün seri 🔥"), kutu(Object.keys(a.veri.okundu || {}).length, "anlaşılan konu")));
  }

  function menu() {
    const kapat = () => { perde.hidden = true; cekmece.classList.remove("acik"); cekmece.inert = true; dugme.setAttribute("aria-expanded", "false"); };
    const ac = () => { perde.hidden = false; cekmece.classList.add("acik"); cekmece.inert = false; dugme.setAttribute("aria-expanded", "true"); cekmece.querySelector("a").focus(); };
    const bag = (yazi, adres) => a.el("a", { href: adres, onclick: kapat }, yazi);
    const secenekler = (liste, anahtar) => {
      const dugmeler = liste.map(([deger, yazi, renk]) => a.el("button", { class: anahtar === "tema" ? "renk" : "hap", style: renk ? "background:" + renk : null, "aria-label": yazi, title: yazi,
        onclick: () => { ayar[anahtar] = deger; uygula(); dugmeler.forEach((b, i) => b.setAttribute("aria-pressed", String(liste[i][0] === deger))); } }, renk ? "" : yazi));
      dugmeler.forEach((b, i) => b.setAttribute("aria-pressed", String(liste[i][0] === ayar[anahtar])));
      return a.el("div", { class: "karolar" }, dugmeler);
    };
    const perde = a.el("div", { id: "perde", hidden: true, onclick: kapat });
    const cekmece = a.el("aside", { id: "cekmece", "aria-label": "Menü" },
      a.el("div", { class: "marka" }, a.el("img", { src: "ikon/192.png", alt: "" }), a.el("b", {}, "Ders Merkezi")),
      bag("🏠 Ana ekran", "#/"), bag("📚 Dersler", "#/dersler"),
      a.el("details", {}, a.el("summary", {}, "📖 Ders seç"), a.DERSLER.map(d => bag(`${DERS[d.id]?.[0] || "📘"} ${d.ad}`, "#/ders/" + d.id))),
      bag("🔁 Tekrar", "#/tekrar"), bag("📝 Sınav ve deneme", "#/sinav"), bag("🧠 Ezber", "#/ezber"), bag("🗽 İngilizce yolu", "#/ingilizce"), bag("⏱️ Süre", "#/sure"),
      a.el("hr"), bag("🎹 Piyano", "#/piyano"), bag("🎨 Resim", "#/resim"), bag("🧩 Zekâ oyunları", "#/oyunlar"), bag("🫧 Rahatla", "#/rahatla"), bag("📕 Ders kitapları", "#/kitaplar"),
      a.el("hr"), a.el("p", { class: "soluk" }, "Görünüm"), secenekler([["acik", "☀️ Açık"], ["koyu", "🌙 Gece"], ["oto", "Otomatik"]], "mod"),
      a.el("p", { class: "soluk" }, "Tema rengi"), secenekler(Object.entries(TEMA).map(([k, [ad, renk]]) => [k, ad, renk]), "tema"));
    cekmece.inert = true;
    const dugme = a.el("button", { id: "menudugme", "aria-label": "Menüyü aç", "aria-expanded": "false", onclick: ac }, "☰");
    document.querySelector("header").prepend(dugme);
    document.body.append(perde, cekmece);
    document.querySelector("header").append(a.el("button", { id: "odakdugme", onclick: () => odak(!ayar.odak, true) }));
    window.addEventListener("hashchange", () => { if (ayar.odak && OYUN.includes(location.hash.split("/")[1])) location.hash = "#/dersler"; });
    odak(!!ayar.odak, false);
    document.addEventListener("keydown", e => { if (e.key === "Escape") kapat(); });
    window.addEventListener("hashchange", kapat);
  }

  window.UI = { baglan(arac) { a = arac; menu(); }, say, ozet, DERS, odakta: () => !!ayar.odak };
})();
