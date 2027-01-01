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
    try { localStorage.setItem("dersmerkezi-gorunum", JSON.stringify(ayar)); } catch (e) { /* depolama kapalı */ }
    const k = document.documentElement;
    k.dataset.anim = ayar.anim === "kapali" ? "kapali" : "acik";
    k.dataset.tema = TEMA[ayar.tema] ? ayar.tema : "turuncu";
    k.dataset.odak = ayar.odak ? "1" : "";
    k.dataset.mod = ayar.mod === "oto" ? (koyuMu.matches ? "koyu" : "acik") : ayar.mod;
    document.querySelector("meta[name=theme-color]")?.setAttribute("content", TEMA[k.dataset.tema][1]);
  }
  uygula();
  const yumusak = () => window.GECIS.yap(uygula, "tema");
  koyuMu.addEventListener?.("change", yumusak);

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
  const AKTIF = 5; // bir günün seriye sayılması için en az etkinlik
  const hedef = () => a.veri.hedef || 20;
  const sayi = ek => (a.veri.gunluk || {})[gun(ek)] || 0;
  const calisti = i => sayi(i) >= AKTIF;
  const donmus = i => !!a.veri.donuk?.[gun(i)];
  // donmuş gün seriyi bozmaz ama sayıya eklenmez
  function seri(bas) {
    let n = 0, i = bas ?? (calisti(0) ? 0 : -1);
    while (calisti(i) || donmus(i)) { if (calisti(i)) n++; i--; }
    return n;
  }
  // dünden geriye çalışılmamış günler ve ondan önceki seri
  function bosluk() {
    const gunler = [];
    let i = -1;
    while (i >= -30 && !calisti(i) && !donmus(i)) { gunler.push(gun(i)); i--; }
    const onceki = gunler.length && i >= -30 ? seri(i) : 0;
    return onceki ? { gunler, seri: onceki } : null;
  }
  function kese() {
    const v = a.veri, bedava = !v.bedavaBitti, dondurma = v.dondurma || 0;
    return { elmas: v.elmas || 0, dondurma, bedava, hak: dondurma + (bedava ? 1 : 0) };
  }
  // kaçırılan günleri dondurmayla kapat; yetmiyorsa seri bozulur, yeni serinin bedava hakkı olur
  function koru() {
    const b = bosluk();
    if (!b) return;
    const v = a.veri, m = kese();
    if (b.gunler.length > m.hak) { v.bedavaBitti = false; a.kaydet(); return; }
    let kalan = b.gunler.length;
    if (m.bedava) { v.bedavaBitti = true; kalan--; }
    v.dondurma = m.dondurma - kalan;
    v.donuk = v.donuk || {};
    b.gunler.forEach(g => { v.donuk[g] = 1; });
    a.kaydet();
    bildir("❄️ Serin donduruldu, bozulmadı!");
  }
  function harca(n) {
    if ((a.veri.elmas || 0) < n) return false;
    a.veri.elmas -= n; a.kaydet();
    return true;
  }
  function elmas(veri, n) {
    veri.elmas = (veri.elmas || 0) + n;
    bildir([`+${n} `, a.el("span", { class: "elmas", role: "img", "aria-label": "elmas" })]);
  }
  function bildir(yazi) {
    const k = a.el("div", { class: "tost", role: "status" }, ...[].concat(yazi));
    let yig = document.getElementById("tostlar");
    if (!yig) { yig = a.el("div", { id: "tostlar" }); document.body.append(yig); }
    yig.append(k); setTimeout(() => k.remove(), 3200);
  }
  // her soru/kart/ders bir adım; puan ayrı
  function say(veri, puan = 5) {
    veri.gunluk = veri.gunluk || {};
    const bugun = gun(), once = veri.gunluk[bugun] || 0, eskiPuan = veri.puan || 0;
    veri.gunluk[bugun] = once + 1; veri.puan = eskiPuan + puan;
    window.GOREV.bak(veri);
    if (once + 1 === (veri.hedef || 20) && veri.hedefOdul !== bugun) { veri.hedefOdul = bugun; bildir("🎉 Günlük hedef tamam! Harikasın."); elmas(veri, 5); }
    else if (once + 1 === AKTIF) bildir("🔥 Bugünkü seri cepte!");
    else if (Math.floor(veri.puan / 200) > Math.floor(eskiPuan / 200)) bildir(`⭐ Seviye atladın: ${Math.floor(veri.puan / 200) + 1}`);
  }
  // konuyu anlatmak en çok puanı verir (konu başına günde bir kez)
  function anlatim(veri, id) {
    veri.anlatGun = veri.anlatGun || {};
    if (veri.anlatGun[id] === gun()) return;
    veri.anlatGun[id] = gun(); veri.anlatSayi = (veri.anlatSayi || 0) + 1;
    veri.puan = (veri.puan || 0) + 50;
    bildir("🗣️ Anlattın: +50 puan");
    elmas(veri, 10);
    window.GOREV.bak(veri);
  }
  function mesaj() {
    const n = sayi(0), s = seri(), kalan = hedef() - n;
    if (kalan <= 0) return "Bugünkü hedef tamam. Yarın yine bekliyorum! 🌟";
    if (n >= AKTIF) return `Süpersin, hedefe ${kalan} adım kaldı.`;
    if (s > 0) return `⚠️ ${s} günlük serin tehlikede! ${AKTIF - n} soru çöz, koru.`;
    return "Hadi başlayalım: 5 soruyla serini başlat 🔥";
  }
  const cubuk = oran => a.el("div", { class: "hedefcubuk" }, a.el("i", { style: `width:${Math.min(100, oran * 100)}%` }));
  function ozet() {
    const saat = new Date().getHours(), puan = a.veri.puan || 0;
    const kutu = (deger, ad) => a.el("div", {}, a.el("b", {}, deger), a.el("span", {}, ad));
    return a.el("a", { class: "vitrin", href: "#/hedef" }, a.el("h2", {}, (saat < 12 ? "Günaydın" : saat < 18 ? "İyi günler" : "İyi akşamlar") + " 👋"),
      a.el("div", { class: "sayilar" }, kutu("🔥 " + seri(), "gün seri"), kutu("⭐ " + puan, "puan"), kutu([a.el("span", { class: "elmas" }), " " + (a.veri.elmas || 0)], "elmas")),
      a.el("p", {}, mesaj()), cubuk(sayi(0) / hedef()), a.el("small", {}, `Bugün ${sayi(0)} / ${hedef()} · Rozetlerim ›`));
  }

  // ---- hatırlatma: takvim, uygulama kapalıyken de uyarır ----
  function hatirlatmaZamani(saat) {
    const [s, dk] = saat.split(":").map(Number), t = new Date();
    t.setHours(s, dk, 0, 0);
    if (t < new Date()) t.setDate(t.getDate() + 1);
    const iki = n => String(n).padStart(2, "0");
    const yaz = d => `${d.getFullYear()}${iki(d.getMonth() + 1)}${iki(d.getDate())}T${iki(d.getHours())}${iki(d.getMinutes())}00`;
    return [yaz(t), yaz(new Date(t.getTime() + 15 * 60000))];
  }
  const BASLIK = "🔥 Ders zamanı! Serini koru";
  const adres = () => location.protocol === "https:" ? location.origin + location.pathname : "";
  function googleBagi(saat) {
    const [bas, son] = hatirlatmaZamani(saat);
    return "https://calendar.google.com/calendar/render?" + new URLSearchParams({ action: "TEMPLATE", text: BASLIK, dates: `${bas}/${son}`, recur: "RRULE:FREQ=DAILY", details: "Ders Merkezi: " + adres() });
  }
  function icsIndir(saat) {
    const [bas, son] = hatirlatmaZamani(saat);
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ders Merkezi//TR", "BEGIN:VEVENT", "UID:dersmerkezi-gunluk", `DTSTAMP:${bas}`, `DTSTART:${bas}`, `DTEND:${son}`, "RRULE:FREQ=DAILY", `SUMMARY:${BASLIK}`, `DESCRIPTION:${adres()}`, "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${BASLIK}`, "TRIGGER:PT0M", "END:VALARM", "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
    const l = a.el("a", { href: URL.createObjectURL(new Blob([ics], { type: "text/calendar" })), download: "ders-hatirlatma.ics" });
    document.body.append(l); l.click(); l.remove();
  }

  function hedefim() {
    const v = a.veri, soru = Object.values(v.gunluk || {}).reduce((x, y) => x + y, 0), konu = Object.keys(v.okundu || {}).length, s = seri(), ing = Object.keys(v.ing?.gecen || {}).length;
    const ROZET = [["👣", "İlk adım", "İlk sorunu çöz", soru, 1], ["🔥", "3 gün seri", "3 gün üst üste çalış", s, 3], ["🏆", "Haftalık seri", "7 gün üst üste", s, 7], ["💎", "Aylık seri", "30 gün üst üste", s, 30],
      ["💯", "100 adım", "100 soru veya kart", soru, 100], ["🚀", "500 adım", "500 soru veya kart", soru, 500], ["🗣️", "Anlatıcı", "Bir konuyu anlat", v.anlatSayi || 0, 1], ["🎓", "Usta anlatıcı", "10 kez anlat", v.anlatSayi || 0, 10],
      ["📘", "5 konu", "5 konuda “Anladım” de", konu, 5], ["📚", "20 konu", "20 konuda “Anladım” de", konu, 20], ["🗽", "İngilizce", "3 basamak geç", ing, 3], ["⭐", "1000 puan", "1000 puan topla", v.puan || 0, 1000]];
    // rozet bir kez kazanılınca seri bozulsa da kalır
    v.rozet = v.rozet || {};
    ROZET.forEach(r => { if (r[3] >= r[4] && !v.rozet[r[1]]) { v.rozet[r[1]] = 1; elmas(v, 10); } });
    a.kaydet();
    const hafta = [-6, -5, -4, -3, -2, -1, 0].map(i => { const d = new Date(); d.setDate(d.getDate() + i); return [["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"][d.getDay()], sayi(i), gun(i)]; });
    const saatAlani = a.el("input", { type: "time", value: v.hatirlatSaat || "19:00", onchange: e => { v.hatirlatSaat = e.target.value || "19:00"; a.kaydet(); hedefim(); } });
    const saat = v.hatirlatSaat || "19:00";
    a.sayfa("Hedefim ve rozetlerim", "#/", ozet(),
      a.el("h3", {}, "Bu hafta"),
      a.el("div", { class: "kart hafta" }, hafta.map(([ad, n, gunAdi]) => a.el("div", {}, a.el("span", {}, n >= AKTIF ? "🔥" : v.donuk?.[gunAdi] ? "❄️" : "▫️"), a.el("b", {}, String(n)), a.el("small", {}, ad)))),
      a.el("h3", {}, "Günlük hedefim"),
      a.el("div", { class: "karolar" }, [[10, "Rahat"], [20, "Normal"], [30, "Ciddi"], [50, "Çılgın"]].map(([n, ad]) => a.el("button", { class: "hap", "aria-pressed": String(hedef() === n), onclick: () => { v.hedef = n; a.kaydet(); hedefim(); } }, `${ad} · ${n}`))),
      a.el("h3", {}, "🔔 Her gün hatırlat"),
      a.el("div", { class: "kart" }, a.el("p", { class: "soluk" }, "Telefonun takvimi her gün bu saatte uyarır; uygulama kapalıyken de."), saatAlani,
        a.el("a", { class: "dugme ana", href: googleBagi(saat), target: "_blank", rel: "noopener" }, "Google Takvim'e ekle (Android)"),
        a.el("button", { onclick: () => icsIndir(saat) }, "iPhone / diğer takvim")),
      a.el("h3", {}, `Rozetler (${Object.keys(v.rozet).length} / ${ROZET.length})`),
      a.el("div", { class: "izgara uclu" }, ROZET.map(([simge, ad, nasil, n, gereken]) => a.el("div", { class: "rozet" + (v.rozet[ad] ? " kazanildi" : "") },
        a.el("span", {}, simge), a.el("b", {}, ad), a.el("small", {}, v.rozet[ad] ? "Kazanıldı ✓" : `${nasil} (${Math.min(n, gereken)}/${gereken})`)))));
  }

  function menu() {
    const kapat = () => { perde.hidden = true; cekmece.classList.remove("acik"); cekmece.inert = true; dugme.setAttribute("aria-expanded", "false"); };
    const ac = () => { perde.hidden = false; cekmece.classList.add("acik"); cekmece.inert = false; dugme.setAttribute("aria-expanded", "true"); cekmece.querySelector("a").focus(); };
    const bag = (yazi, adres) => a.el("a", { href: adres, onclick: kapat }, yazi);
    const secenekler = (liste, anahtar) => {
      const dugmeler = liste.map(([deger, yazi, renk]) => a.el("button", { class: anahtar === "tema" ? "renk" : "hap", style: renk ? "background:" + renk : null, "aria-label": yazi, title: yazi,
        onclick: () => { ayar[anahtar] = deger; yumusak(); dugmeler.forEach((b, i) => b.setAttribute("aria-pressed", String(liste[i][0] === deger))); } }, renk ? "" : yazi));
      dugmeler.forEach((b, i) => b.setAttribute("aria-pressed", String(liste[i][0] === ayar[anahtar])));
      return a.el("div", { class: "karolar" }, dugmeler);
    };
    const perde = a.el("div", { id: "perde", hidden: true, onclick: kapat });
    const cekmece = a.el("aside", { id: "cekmece", "aria-label": "Menü" },
      a.el("div", { class: "marka" }, a.el("img", { src: "ikon/192.png", alt: "" }), a.el("b", {}, "Ders Merkezi")),
      bag("🏠 Ana ekran", "#/"), bag("👤 Profil ve arkadaşlar", "#/profil"), bag("🏆 Hedefim ve rozetlerim", "#/hedef"), bag("📚 Dersler", "#/dersler"),
      a.el("details", {}, a.el("summary", {}, "📖 Ders seç"), a.DERSLER.map(d => bag(`${DERS[d.id]?.[0] || "📘"} ${d.ad}`, "#/ders/" + d.id))),
      bag("📸 Sorularım", "#/sorularim"), bag("⚔️ Arkadaş yarışı", "#/yaris"), bag("📓 Haftalık tekrar", "#/tekrarsinavi"), bag("🔁 Tekrar", "#/tekrar"), bag("📝 Sınav ve deneme", "#/sinav"), bag("🧠 Ezber", "#/ezber"), bag("🗽 Yabancı Dil", "#/dil"), bag("⏱️ Süre", "#/sure"),
      a.el("hr"), bag("🎹 Piyano", "#/piyano"), bag("🎨 Resim", "#/resim"), bag("🧩 Zekâ oyunları", "#/oyunlar"), bag("🫧 Rahatla", "#/rahatla"), bag("📕 Ders kitapları", "#/kitaplar"),
      a.el("hr"), a.el("p", { class: "soluk" }, "Görünüm"), secenekler([["acik", "☀️ Açık"], ["koyu", "🌙 Gece"], ["oto", "Otomatik"]], "mod"),
      a.el("p", { class: "soluk" }, "Tema rengi"), secenekler(Object.entries(TEMA).map(([k, [ad, renk]]) => [k, ad, renk]), "tema"),
      a.el("p", { class: "soluk" }, "Animasyonlar"), secenekler([["acik", "✨ Açık"], ["kapali", "Kapalı"]], "anim"));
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

  window.UI = { baglan(arac) { a = arac; menu(); koru(); document.addEventListener("visibilitychange", () => { if (!document.hidden) koru(); }); }, say, anlatim, ozet, hedefim, DERS, seri: () => seri(), kese, harca, elmas, odakta: () => !!ayar.odak };
})();
