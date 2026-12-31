// Hesap ve canlı arkadaş listesi. Sunucu hazır değilse profildeki kodla ekleme görünür.
(function () {
  const ADRES = "https://pnmyvaefukgjccoezztu.supabase.co/functions/v1/hesap";
  const KAYIT = "dersmerkezi-hesap";
  let a = null;
  const jeton = () => { try { return localStorage.getItem(KAYIT); } catch (e) { return null; } };
  const sakla = j => { try { if (j) localStorage.setItem(KAYIT, j); else localStorage.removeItem(KAYIT); } catch (e) { /* depolama kapalı */ } };
  async function sor(govde) {
    const r = await fetch(ADRES, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(govde) });
    const v = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(v.hata || "Bağlanılamadı."), { durum: r.status });
    return v;
  }
  const benim = () => ({ islem: "ben", jeton: jeton(), puan: a.veri.puan || 0, seri: window.UI.seri() });

  const buyut = s => s.split(" ").map(w => w.charAt(0).toLocaleUpperCase("tr") + w.slice(1)).join(" ");

  function girisFormu(kutu, mesaj) {
    const kad = a.el("input", { type: "text", maxlength: 24, placeholder: "Adın", autocomplete: "username", autocapitalize: "words" });
    const sifre = a.el("input", { type: "password", maxlength: 64, placeholder: "Şifre (en az 6)", autocomplete: "current-password" });
    const davet = a.el("input", { type: "text", maxlength: 12, placeholder: "Davet kodu (yalnız yeni hesap için)", autocapitalize: "characters" });
    const not = a.el("p", { class: "kotu", "aria-live": "polite" }, mesaj || "");
    const gonder = async islem => {
      not.textContent = "Bekle…";
      try {
        const v = await sor({ islem, kad: kad.value, sifre: sifre.value, davet: davet.value });
        sakla(v.jeton); doldur(kutu);
      } catch (e) { not.textContent = e.durum ? e.message : "İnternete bağlanılamadı."; }
    };
    kutu.replaceChildren(a.el("div", { class: "kart" }, a.el("b", {}, "Hesabınla arkadaş ekle"), kad, sifre,
      a.el("button", { class: "ana", onclick: () => gonder("giris") }, "Giriş yap"), davet,
      a.el("button", { onclick: () => gonder("kayit") }, "Yeni hesap aç"), not,
      a.el("p", { class: "soluk" }, "Sunucuda yalnızca adın, şifrenin şifrelenmiş hali, puan, seri ve arkadaş listesi tutulur. E-posta istenmez. Şifreni unutursan geri getirilemez.")));
  }

  function listele(kutu, v, mesaj) {
    const yap = async (govde, basari) => {
      try { listele(kutu, Object.assign({ kad: v.kad }, await sor(Object.assign({ jeton: jeton() }, govde))), basari); }
      catch (e) { listele(kutu, v, e.message); }
    };
    const hedef = a.el("input", { type: "text", maxlength: 24, placeholder: "Arkadaşının adı (aynı yazılışla)", autocapitalize: "words" });
    const ben = { kad: v.kad, puan: a.veri.puan || 0, seri: window.UI.seri(), ben: true };
    const sirali = [ben, ...v.arkadaslar].sort((x, y) => y.puan - x.puan);
    const sifre = a.el("input", { type: "password", placeholder: "Silmek için şifreni yaz" });
    kutu.replaceChildren(
      a.el("p", { class: "soluk", "aria-live": "polite" }, mesaj || `Hesabın: ${buyut(v.kad)}`),
      v.gelen.length ? a.el("div", { class: "kart" }, a.el("b", {}, "Gelen istekler"), v.gelen.map(x => a.el("div", { class: "satir" }, a.el("span", { style: "flex:1" }, buyut(x)),
        a.el("button", { class: "ana", onclick: () => yap({ islem: "kabul", hedef: x }, buyut(x) + " eklendi 🎉") }, "Kabul"),
        a.el("button", { "aria-label": x + " isteğini reddet", onclick: () => yap({ islem: "sil", hedef: x }) }, "✕")))) : null,
      a.el("div", { class: "kart" }, sirali.map((x, i) => a.el("div", { class: "sira" + (x.ben ? " benim" : "") },
        a.el("b", {}, String(i + 1)), a.el("span", { class: "harf" }, x.kad[0].toLocaleUpperCase("tr")), a.el("div", {}, x.ben ? buyut(x.kad) + " (sen)" : buyut(x.kad)), a.el("b", {}, "⭐ " + x.puan), a.el("span", {}, "🔥" + x.seri),
        x.ben ? a.el("span", {}) : a.el("button", { class: "sil", "aria-label": x.kad + " adlı arkadaşı sil", onclick: () => { if (confirm(buyut(x.kad) + " silinsin mi?")) yap({ islem: "sil", hedef: x.kad }); } }, "✕")))),
      hedef,
      a.el("button", { class: "ana", onclick: () => yap({ islem: "istek", hedef: hedef.value }, "İstek gönderildi. Kabul edince listede görünür.") }, "➕ Arkadaşlık isteği gönder"),
      v.giden.length ? a.el("p", { class: "soluk" }, "Cevap bekleyen: " + v.giden.map(buyut).join(", ")) : null,
      a.el("button", { onclick: async () => { await sor({ islem: "cikis", jeton: jeton() }).catch(() => {}); sakla(null); doldur(kutu); } }, "Çıkış yap"),
      a.el("details", { class: "kart" }, a.el("summary", {}, "Hesabımı sil"), sifre,
        a.el("button", { onclick: async () => { try { await sor({ islem: "hesap_sil", jeton: jeton(), sifre: sifre.value }); sakla(null); doldur(kutu); } catch (e) { listele(kutu, v, e.message); } } }, "Kalıcı olarak sil")));
  }

  async function doldur(kutu) {
    try { if (!(await sor({ islem: "durum" })).hazir) return; } catch (e) { return; } // eski (kodla) ekleme kalır
    if (!jeton()) return girisFormu(kutu);
    try { listele(kutu, await sor(benim())); }
    catch (e) { if (e.durum === 401) { sakla(null); girisFormu(kutu, e.message); } else kutu.replaceChildren(a.el("p", { class: "kotu" }, e.message)); }
  }

  window.HESAP = { doldur, baglan(arac) { a = arac; if (jeton()) sor(benim()).catch(() => {}); } };
})();
