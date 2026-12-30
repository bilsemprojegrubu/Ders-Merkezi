// Yapay zekâ (isteğe bağlı). API anahtarı burada YOKTUR: Supabase fonksiyonunda saklanır (bkz. YAPAY-ZEKA.md).
(function () {
  const sohbetler = {};
  const ADRES = "https://pnmyvaefukgjccoezztu.supabase.co/functions/v1/ogretmen";
  const duz = html => { const d = document.createElement("div"); d.innerHTML = html.replace(/<figure>[\s\S]*?<\/figure>/g, ""); return d.textContent.replace(/\n\s*\n+/g, "\n"); };

  async function iste(a, govde) {
    const r = await fetch(a.veri.ai.adres, { method: "POST", headers: { "content-type": "application/json", "x-uygulama-sifresi": a.veri.ai.sifre }, body: JSON.stringify(govde) });
    const v = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(v.hata || "Bağlantı hatası (" + r.status + ")");
    return v;
  }
  const bagli = a => a.veri.ai && a.veri.ai.adres;
  const kurUyari = a => a.el("div", { class: "kart" }, a.el("b", {}, "Yapay zekâ bağlı değil (zorunlu değil)"),
    a.el("p", {}, "Anlatım, testler ve denemeler onsuz çalışır. Sohbet için bir kez bağlantı kurmak gerekir."), a.bag("Nasıl bağlanır?", "#/ayar", "ana"));

  // Tek dokunuşla bağlanma: site/#/baglan/SIFRE (şifre depoda yazmaz, yalnızca linkte)
  function baglan(a, sifre) {
    if (sifre) { a.veri.ai = { adres: ADRES, sifre }; a.kaydet(); }
    history.replaceState(null, "", "#/baglandi");
    a.sayfa("Yapay zekâ", "#/", a.el("div", { class: "kart" }, a.el("h2", {}, "Bağlandı ✅"), a.el("p", {}, "Bu cihazda yapay zekâ öğretmen açıldı.")), a.bag("Sohbete git", "#/sohbet", "ana"));
  }

  function ayar(a) {
    const adres = a.el("input", { type: "text", placeholder: "https://…supabase.co/functions/v1/ogretmen", autocomplete: "off" });
    const sifre = a.el("input", { type: "text", placeholder: "Uygulama şifresi", autocomplete: "off" });
    adres.value = a.veri.ai?.adres || ""; sifre.value = a.veri.ai?.sifre || "";
    const not = a.el("p", { "aria-live": "polite" });
    a.sayfa("Yapay zekâ ayarı", "#/",
      a.el("div", { class: "kart" }, a.el("p", {}, "Supabase fonksiyonunun adresini ve belirlediğin şifreyi yaz. API anahtarını BURAYA YAZMA; o yalnızca Supabase'de durur."),
        adres, a.el("br"), sifre,
        a.el("button", { class: "ana", onclick: () => {
          const u = adres.value.trim();
          if (u && !u.startsWith("https://")) { not.textContent = "Adres https:// ile başlamalı."; return; }
          a.veri.ai = u ? { adres: u, sifre: sifre.value.trim() } : null; a.kaydet();
          not.textContent = u ? "Kaydedildi." : "Bağlantı kaldırıldı.";
        } }, "Kaydet"), not,
        a.el("a", { href: "https://github.com/bilsemprojegrubu/Ders-Merkezi/blob/main/YAPAY-ZEKA.md", target: "_blank", rel: "noopener" }, "Kurulum adımları")));
  }

  function sohbet(a, k) {
    if (!bagli(a)) return a.sayfa("Sohbet", k ? "#/konu/" + k.id : null, kurUyari(a));
    const anahtar = k ? k.id : "genel";
    const gecmis = sohbetler[anahtar] || (sohbetler[anahtar] = []);
    const liste = a.el("div", { "aria-live": "polite" });
    const balon = (rol, t) => a.el("div", { class: "balon" + (rol === "user" ? " ben" : "") }, t);
    liste.append(balon("assistant", k ? `“${k.ad}” konusunda neresi takıldı? Yaz, başka bir örnekle anlatayım.` : "Derslerden neyi sormak istersin?"), ...gecmis.map(m => balon(m.role, m.content)));
    const giris = a.el("textarea", { placeholder: "Sorunu yaz…" });
    const dugme = a.el("button", { class: "ana", onclick: async () => {
      const soru = giris.value.trim();
      if (!soru) return;
      gecmis.push({ role: "user", content: soru }); liste.append(balon("user", soru)); giris.value = ""; dugme.disabled = true;
      const bekle = balon("assistant", "Düşünüyorum…"); liste.append(bekle);
      try {
        const kaynak = k ? duz(k.anlatim) : a.SIRA.map(x => x.ad + ": " + duz(x.anlatim).slice(0, 1500)).join("\n\n");
        const v = await iste(a, { islem: "sohbet", kaynak, mesajlar: gecmis.slice(-12) });
        gecmis.push({ role: "assistant", content: v.metin }); bekle.textContent = v.metin;
      } catch (e) { gecmis.pop(); giris.value = soru; bekle.textContent = "Olmadı: " + e.message; }
      dugme.disabled = false;
    } }, "Gönder");
    a.sayfa("Yapay zekâ öğretmen", k ? "#/konu/" + k.id : null,
      a.el("p", { class: "soluk" }, "Yapay zekâ yanılabilir; emin olmadığın şeyi kitaptan kontrol et. Adını, adresini gibi kişisel bilgileri yazma."),
      liste, giris, dugme,
      k ? a.el("button", { onclick: async e => {
        e.target.disabled = true; e.target.textContent = "Soru hazırlanıyor ve kontrol ediliyor…";
        try {
          const v = await iste(a, { islem: "soru", kaynak: duz(k.anlatim), zorluk: a.veri.seviye[k.id] || 2, onceki: k.sorular.map(q => q.s).slice(0, 20) });
          const q = { tip: "sik", z: v.soru.zorluk, s: v.soru.soru, secenekler: [v.soru.dogru, ...v.soru.yanlislar], cozum: v.soru.cozum, konu: k.id, id: "yz-" + Date.now() };
          a.test("Yapay zekâ sorusu", [q], "#/sohbet/" + k.id, 1);
        } catch (err) { e.target.disabled = false; e.target.textContent = "Olmadı: " + err.message + " (tekrar dene)"; }
      } }, "🎲 Bana yeni bir soru sor") : null);
  }

  async function degerlendir(a, k, metin, kutu) {
    kutu.hidden = false;
    if (!bagli(a)) return kutu.replaceChildren(kurUyari(a));
    if (metin.trim().split(/\s+/).length < 20) return kutu.replaceChildren("Biraz daha anlat; en az 20 kelime yaz.");
    kutu.replaceChildren("Okuyorum…");
    try {
      const v = await iste(a, { islem: "anlat", kaynak: duz(k.anlatim), metin });
      kutu.replaceChildren(a.el("div", { class: "balon" }, v.metin));
    } catch (e) { kutu.replaceChildren("Olmadı: " + e.message); }
  }

  window.YZ = { ayar, sohbet, degerlendir, baglan };
})();
