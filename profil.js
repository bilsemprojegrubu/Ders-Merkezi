// Profil, turuncu elmas dükkânı ve arkadaş listesi (sunucu yok: arkadaş kodu paylaşılır).
(function () {
  let a = null;
  const DONDURMA = 50;
  const elmas = () => a.el("span", { class: "elmas", role: "img", "aria-label": "elmas" });
  const ben = () => { const v = a.veri; v.profil = v.profil || { ad: "" }; return v.profil; };

  // arkadaş kodu: takma ad, puan, seri. Sunucuya gitmez; kodu kime verirsen o görür.
  const kodla = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  function coz(yazi) {
    try {
      const k = yazi.trim().split("/").pop().replace(/-/g, "+").replace(/_/g, "/");
      const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(k), c => c.charCodeAt(0))));
      if (typeof o.id !== "string" || typeof o.ad !== "string") return null;
      const sayi = x => Math.max(0, Math.min(1e7, Math.floor(Number(x)) || 0));
      return { id: o.id.slice(0, 20), ad: o.ad.slice(0, 16), puan: sayi(o.puan), seri: sayi(o.seri) };
    } catch (e) { return null; }
  }
  function kendim() {
    const p = ben();
    if (!p.id) { p.id = Math.random().toString(36).slice(2, 10); a.kaydet(); }
    return { id: p.id, ad: p.ad || "Ben", puan: a.veri.puan || 0, seri: window.UI.seri() };
  }
  function ekle(kod) {
    const x = coz(kod);
    if (!x) return "Bu kod okunamadı.";
    if (x.id === kendim().id) return "Bu senin kendi kodun 🙂";
    a.veri.arkadas = a.veri.arkadas || {};
    const vardi = !!a.veri.arkadas[x.id];
    if (!vardi && Object.keys(a.veri.arkadas).length >= 30) return "En fazla 30 arkadaş eklenebilir.";
    a.veri.arkadas[x.id] = Object.assign(x, { tarih: new Date().toLocaleDateString("tr-TR") });
    a.kaydet();
    return `${x.ad} ${vardi ? "güncellendi" : "eklendi"} 🎉`;
  }

  function ana(mesaj) {
    const p = ben(), v = a.veri, m = window.UI.kese();
    const not = a.el("p", { class: "soluk", "aria-live": "polite" }, mesaj || "");
    const kutu = (deger, ad) => a.el("div", {}, a.el("b", {}, deger), a.el("span", {}, ad));
    const adAlani = a.el("input", { type: "text", maxlength: 16, placeholder: "Takma ad (gerçek adını yazma)", value: p.ad, onchange: e => { p.ad = e.target.value.trim(); a.kaydet(); ana(); } });
    const liste = [Object.assign(kendim(), { benim: true }), ...Object.values(v.arkadas || {})].sort((x, y) => y.puan - x.puan);
    const kodAlani = a.el("input", { type: "text", placeholder: "Arkadaşının kodunu yapıştır" });
    const paylas = async () => {
      const link = (location.protocol === "https:" ? location.origin + location.pathname : "") + "#/arkadas/" + kodla(kendim());
      try {
        if (navigator.share) await navigator.share({ title: "Ders Merkezi", text: "Beni arkadaş ekle!", url: link });
        else { await navigator.clipboard.writeText(link); not.textContent = "Kodun kopyalandı, arkadaşına gönder."; }
      } catch (e) { if (e.name !== "AbortError") { kodAlani.value = link; not.textContent = "Kutudaki yazıyı kopyalayıp gönder."; } }
    };

    const arkadasKutusu = a.el("div", {},
      a.el("div", { class: "kart" }, liste.map((x, i) => a.el("div", { class: "sira" + (x.benim ? " benim" : "") },
        a.el("b", {}, String(i + 1)), a.el("span", { class: "harf" }, (x.ad[0] || "?").toLocaleUpperCase("tr")), a.el("div", {}, x.benim ? x.ad + " (sen)" : x.ad, x.benim ? null : a.el("small", { class: "soluk" }, " · " + x.tarih)),
        a.el("b", {}, "⭐ " + x.puan), a.el("span", {}, "🔥" + x.seri),
        x.benim ? a.el("span", {}) : a.el("button", { class: "sil", "aria-label": x.ad + " adlı arkadaşı sil", onclick: () => { delete v.arkadas[x.id]; a.kaydet(); ana(); } }, "✕")))),
      a.el("button", { class: "ana", onclick: paylas }, "📤 Arkadaş kodumu gönder"),
      kodAlani,
      a.el("button", { onclick: () => ana(ekle(kodAlani.value)) }, "➕ Arkadaş ekle"),
      a.el("p", { class: "soluk" }, "Puanlar kendiliğinden güncellenmez: arkadaşın yeni kod gönderince güncellenir."));

    a.sayfa("Profilim", "#/",
      a.el("div", { class: "vitrin orta" }, a.el("h2", {}, p.ad || "Adını yaz"), a.el("p", {}, "Seviye " + (Math.floor((v.puan || 0) / 200) + 1)),
        a.el("div", { class: "sayilar dortlu" }, kutu("⭐ " + (v.puan || 0), "puan"), kutu("🔥 " + window.UI.seri(), "seri"), kutu([elmas(), " " + m.elmas], "elmas"), kutu("🏅 " + Object.keys(v.rozet || {}).length, "rozet"))),
      not, adAlani,
      a.el("h3", {}, "❄️ Seri koruma"),
      a.el("div", { class: "kart" },
        a.el("p", {}, `Hakkın: ${m.hak} dondurma` + (m.bedava ? " (1'i bu serinin bedava hakkı)" : "")),
        a.el("p", { class: "soluk" }, "Bir gün çalışmazsan dondurma kendiliğinden kullanılır ve serin bozulmaz."),
        a.el("button", { disabled: m.dondurma >= 3, onclick: () => { if (!window.UI.harca(DONDURMA)) return ana(`Dondurma ${DONDURMA} elmas. Ders çalışarak kazan.`); v.dondurma = (v.dondurma || 0) + 1; a.kaydet(); ana("❄️ Dondurma alındı."); } },
          m.dondurma >= 3 ? "En fazla 3 tane biriktirebilirsin" : ["Dondurma al · " + DONDURMA + " ", elmas()])),
      a.el("p", { class: "soluk" }, "Elmas kazan: “Anladım” de +5 · testte 7/10 ve üstü +3 · konuyu anlat +10 · günlük hedef +5 · rozet +10 · İngilizce basamağı +10. Elmasla yalnızca dondurma alınır; gerçek para yok."),
      a.el("h3", {}, "👥 Arkadaşlar"),
      arkadasKutusu);
    window.HESAP.doldur(arkadasKutusu);
  }

  window.PROFIL = { baglan(arac) { a = arac; }, ana, davet(kod) { const sonuc = ekle(kod || ""); history.replaceState(null, "", "#/profil"); ana(sonuc); } };
})();
