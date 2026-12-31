// Haftalık görev, haftalık yanlış tekrarı ve arkadaş yarışı (yapay zekâ ve sunucu gerekmez).
(function () {
  let a = null;
  const tarih = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  function hafta() {
    const d = new Date(), pazartesi = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7);
    return Array.from({ length: 7 }, (_, i) => tarih(new Date(pazartesi.getFullYear(), pazartesi.getMonth(), pazartesi.getDate() + i)));
  }

  // ---- haftalık görev: 3 gün çalış + 1 konu anlat = 20 elmas ----
  function durum(veri) {
    const g = hafta();
    return { gun: g.filter(x => (veri.gunluk?.[x] || 0) >= 5).length, anlat: Object.values(veri.anlatGun || {}).some(x => g.includes(x)), alindi: veri.gorevOdul === g[0] };
  }
  function bak(veri) {
    const s = durum(veri);
    if (s.alindi || s.gun < 3 || !s.anlat) return;
    veri.gorevOdul = hafta()[0];
    window.UI.elmas(veri, 20);
  }
  function kart() {
    const s = durum(a.veri);
    return a.el("div", { class: "kart" }, a.el("b", {}, "📋 Haftalık görev"),
      a.el("div", {}, `${s.gun >= 3 ? "✅" : "⬜"} 3 gün çalış (${Math.min(s.gun, 3)}/3)`),
      a.el("div", {}, `${s.anlat ? "✅" : "⬜"} 1 konu anlat (Sen anlat)`),
      a.el("div", { class: "soluk" }, s.alindi ? "Bu haftanın ödülü alındı 🎉" : ["Ödül: 20 ", a.el("span", { class: "elmas", role: "img", "aria-label": "elmas" })]));
  }
  // haftada bir: yanlışlarını tekrar ettiğinde
  function tekrarOdul(veri) {
    const bu = hafta()[0];
    if (veri.tekrarOdul === bu) return;
    veri.tekrarOdul = bu;
    window.UI.elmas(veri, 5);
  }

  function anaKartlar() {
    const haftaSonu = [0, 6].includes(new Date().getDay());
    const yanlis = Object.keys(a.veri.yanlis || {}).length;
    return [kart(),
      haftaSonu && a.veri.tekrarOdul !== hafta()[0] ? a.bag(`📓 Hafta sonu tekrarı${yanlis ? ` · ${yanlis} yanlış` : ""}`, "#/tekrarsinavi", "ana") : null,
      a.bag("⚔️ Arkadaş yarışı", "#/yaris")];
  }

  async function tekrarSinavi() {
    const yanlis = Object.keys(a.veri.yanlis || {}).length;
    const foto = await window.SORULAR.yanlisSayisi().catch(() => 0);
    if (location.hash !== "#/tekrarsinavi") return;
    a.sayfa("Haftalık tekrar", "#/",
      a.el("p", { class: "soluk" }, "Yanlış yaptıklarını bir daha dene. Haftada bir kez 5 elmas kazanırsın."),
      yanlis ? a.bag(`✏️ Yanlış sorularımı çöz (${yanlis})`, "#/yanlislar", "ana") : a.el("p", {}, "Uygulama testlerinde bekleyen yanlışın yok."),
      foto ? a.el("button", { class: "ana", onclick: () => window.SORULAR.tekrar() }, `📸 Fotoğraflı yanlışlarım (${foto})`) : a.el("p", {}, "“Yanlış” işaretli fotoğraflı sorun yok."));
  }

  // ---- arkadaş yarışı: aynı 10 soru; doğru sayısı, eşitse süre ----
  const kodla = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  function coz(yazi) {
    try {
      const k = yazi.trim().split("/").pop().replace(/-/g, "+").replace(/_/g, "/");
      const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(k), c => c.charCodeAt(0))));
      const kisi = x => ({ ad: String(x.ad).slice(0, 24), n: Math.max(0, Math.min(10, Math.floor(x.n) || 0)), t: Math.max(1, Math.min(36000, Math.floor(x.t) || 1)) });
      if (!Array.isArray(o.ids) || o.ids.length !== 10 || typeof o.id !== "string") return null;
      return Object.assign(kisi(o), { id: o.id.slice(0, 20), ids: o.ids.map(String), r: o.r ? kisi(o.r) : null });
    } catch (e) { return null; }
  }
  const tumSorular = d => d.uniteler.flatMap(u => u.konular).flatMap(k => k.sorular).filter(q => q.tip === "sik");
  const karis = d => { const x = d.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  const benAd = () => a.veri.profil?.ad || "Ben";
  // önde olan önce yazılır: "Mehmet 1 – 0 Ahmet"
  function sonucKarti(x, y) {
    const fark = x.n - y.n || y.t - x.t;
    const [once, sonra] = fark >= 0 ? [x, y] : [y, x];
    return a.el("div", { class: "kart orta" }, a.el("h2", {}, fark === 0 ? `${x.ad} 0 – 0 ${y.ad}` : `${once.ad} 1 – 0 ${sonra.ad}`),
      a.el("p", {}, `${once.ad}: ${once.n}/10 · ${once.t} sn`), a.el("p", {}, `${sonra.ad}: ${sonra.n}/10 · ${sonra.t} sn`),
      fark === 0 ? a.el("p", {}, "Berabere!") : null);
  }
  function paylas(o, not) {
    const link = (location.protocol === "https:" ? location.origin + location.pathname : "") + "#/yaris/" + kodla(o);
    return a.el("button", { class: "ana", onclick: async () => {
      try {
        if (navigator.share) await navigator.share({ title: "Ders Merkezi yarışı", text: `${o.ad}: ${o.n}/10, ${o.t} saniye. Geçebilir misin?`, url: link });
        else { await navigator.clipboard.writeText(link); not.textContent = "Kopyalandı, arkadaşına gönder."; }
      } catch (e) { if (e.name !== "AbortError") { not.textContent = "Bu yazıyı kopyalayıp gönder:"; not.after(a.el("textarea", { readonly: true }, link)); } }
    } }, "📤 Arkadaşıma gönder");
  }

  function oyna(sorular, rakip, id) {
    let no = 0, dogru = 0;
    const bas = Date.now();
    function sor() {
      if (location.hash.split("/")[1] !== "yaris") return;
      if (no >= sorular.length) return bitir();
      const q = sorular[no++];
      let cevaplandi = false;
      a.sayfa("Arkadaş yarışı", "#/", a.el("p", { class: "soluk" }, `Soru ${no} / ${sorular.length}` + (rakip ? ` · ${rakip.ad}: ${rakip.n}/10, ${rakip.t} sn` : "")),
        a.el("div", { class: "kart" }, a.el("b", {}, q.s)),
        karis(q.secenekler).map(s => a.el("button", { class: "secenek", onclick: e => {
          if (cevaplandi) return;
          cevaplandi = true;
          if (s === q.secenekler[0]) { dogru++; e.currentTarget.classList.add("dogru"); } else e.currentTarget.classList.add("yanlis");
          window.UI.say(a.veri, s === q.secenekler[0] ? 10 : 2); a.kaydet();
          setTimeout(sor, 600);
        } }, s)));
    }
    function bitir() {
      const ben = { ad: benAd(), n: dogru, t: Math.max(1, Math.round((Date.now() - bas) / 1000)) };
      a.veri.yarislar = a.veri.yarislar || {};
      a.veri.yarislar[id] = { ben, rakip }; a.kaydet();
      sonucEkrani(id, sorular.map(q => q.id));
    }
    sor();
  }

  function sonucEkrani(id, ids) {
    const { ben, rakip } = a.veri.yarislar[id];
    const not = a.el("p", { class: "soluk", "aria-live": "polite" }, rakip ? "Sonucu gönder ki arkadaşın da görsün." : "Kodu gönder; arkadaşın aynı 10 soruyu çözsün.");
    a.sayfa("Yarış sonucu", "#/yaris",
      rakip ? sonucKarti(ben, rakip) : a.el("div", { class: "kart orta" }, a.el("h2", {}, `${ben.n}/10 doğru · ${ben.t} sn`)),
      paylas(Object.assign({ id, ids, r: rakip }, ben), not), not, a.bag("Yeni yarış", "#/yaris"));
  }

  function yaris(kod, DERSLER) {
    if (kod) {
      const o = coz(kod);
      if (!o) return a.sayfa("Arkadaş yarışı", "#/yaris", a.el("p", { class: "kotu" }, "Bu yarış kodu okunamadı."), a.bag("Yeni yarış", "#/yaris", "ana"));
      const eski = a.veri.yarislar?.[o.id];
      // kendi gönderdiğim yarışa cevap geldi
      if (eski && o.r) return a.sayfa("Yarış sonucu", "#/yaris", sonucKarti({ ad: o.ad, n: o.n, t: o.t }, o.r), a.bag("Yeni yarış", "#/yaris", "ana"));
      if (eski) return sonucEkrani(o.id, o.ids);
      const hepsi = new Map(DERSLER.flatMap(tumSorular).map(q => [q.id, q]));
      const sorular = o.ids.map(i => hepsi.get(i)).filter(Boolean);
      if (sorular.length !== 10) return a.sayfa("Arkadaş yarışı", "#/yaris", a.el("p", { class: "kotu" }, "Sorular bulunamadı. İkiniz de uygulamayı kapatıp açın (güncel sürüm)."));
      const rakip = { ad: o.ad, n: o.n, t: o.t };
      return a.sayfa("Arkadaş yarışı", "#/yaris",
        a.el("div", { class: "kart orta" }, a.el("h2", {}, `⚔️ ${rakip.ad} seni yarışa çağırdı`), a.el("p", {}, `${rakip.n}/10 doğru, ${rakip.t} saniye. Geçebilir misin?`)),
        a.el("button", { class: "ana", onclick: () => oyna(sorular, rakip, o.id) }, "Başla (süre işleyecek)"));
    }
    const kodAlani = a.el("input", { type: "text", placeholder: "Arkadaşının yarış kodunu yapıştır" });
    a.sayfa("Arkadaş yarışı", "#/",
      a.el("p", { class: "soluk" }, "Bir ders seç, 10 soru çöz, gönder. Arkadaşın aynı soruları çözer. Doğrusu çok olan kazanır; eşitse hızlı olan."),
      DERSLER.filter(d => tumSorular(d).length >= 10).map(d => a.el("button", { class: "secenek", onclick: () => oyna(karis(tumSorular(d)).slice(0, 10), null, Date.now().toString(36) + Math.random().toString(36).slice(2, 6)) }, d.ad)),
      kodAlani, a.el("button", { onclick: () => { const k = kodAlani.value.trim().split("/").pop(); if (k) location.hash = "#/yaris/" + k; } }, "Yarışa katıl"));
  }

  window.GOREV = { baglan(arac) { a = arac; }, bak, anaKartlar, tekrarOdul, tekrarSinavi, yaris };
})();
