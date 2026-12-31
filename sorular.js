// Sorularım: fotoğraf ya da uygulama sorusu kaydet, kategorilere ayır, yıldızla.
// Fotoğraftaki yazı cihazda okunur (Tesseract); hiçbir şey internete gönderilmez.
(function () {
  let a = null, db = null, secili = "Hepsi", okuyucu = null, ilerleme = null;

  // ---- depo ----
  const vt = () => db || (db = new Promise((ok, hata) => {
    const i = indexedDB.open("dersmerkezi-sorular", 1);
    i.onupgradeneeded = () => i.result.createObjectStore("sorular", { keyPath: "id" });
    i.onsuccess = () => ok(i.result); i.onerror = () => hata(i.error);
  }));
  const islem = async (mod, f) => { const d = await vt(); return new Promise((ok, hata) => { const t = d.transaction("sorular", mod), r = f(t.objectStore("sorular")); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => hata(t.error); }); };
  const hepsi = () => islem("readonly", s => s.getAll());
  const yaz = k => islem("readwrite", s => s.put(k));
  const sil = id => islem("readwrite", s => s.delete(id));
  const kategoriler = () => (a.veri.kategoriler = a.veri.kategoriler || ["Sorularım", "Hatalarım", "Kritik sorular"]);
  const yeniId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  // ---- analiz: yazıya bakarak soru mu, kaç soru? ----
  function analiz(metin) {
    const t = metin.toLocaleLowerCase("tr");
    const kelime = (t.match(/[a-zçğıöşü]{2,}/g) || []).length;
    const aSik = (metin.match(/(^|\s)A\s?[)\]]/g) || []).length;
    const sikTuru = new Set((metin.match(/(^|\s)[A-E]\s?[)\]]/g) || []).map(x => x.trim()[0])).size;
    const ipucu = /hangisi|hangileri|hangisidir|kaçtır|kaç |nedir|neden|nasıl|bulunuz|hesaplayınız|yazınız|açıklayınız|işaretleyiniz|aşağıdaki|yukarıdaki|buna göre|verilenlerden|doldurunuz|eşleştiriniz/.test(t);
    const soruImi = (metin.match(/\?/g) || []).length;
    const islemli = /\d\s*[-+x×*÷/^]\s*\(?\d[^=]{0,30}=|[a-z]\s*[-+]\s*\d+\s*=\s*\d/.test(t);
    const numarali = new Set((metin.match(/^\s*\d{1,2}\s*[.)]\s+\S/gm) || []).map(x => parseInt(x, 10))).size;
    const sayili = /\d/.test(t);
    const soruMu = sikTuru >= 3 || (ipucu && (kelime >= 4 || sayili)) || (soruImi > 0 && (kelime >= 3 || (sayili && kelime >= 1))) || islemli || (numarali >= 2 && kelime >= 8 && sikTuru >= 2);
    if (!soruMu) return { soruMu: false, kelime, adet: 0 };
    const adet = Math.max(1, Math.min(60, aSik || numarali || soruImi || (metin.match(/=/g) || []).length || 1));
    return { soruMu: true, kelime, adet };
  }

  function betikYukle(src) {
    return new Promise((ok, hata) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); hata(new Error("Okuyucu indirilemedi")); }; document.head.append(s); });
  }
  async function oku(tuval) {
    if (!window.Tesseract) await betikYukle("ocr/tesseract.min.js");
    const kok = new URL("ocr/", location.href).href;
    if (!okuyucu) okuyucu = window.Tesseract.createWorker("tur", 1, { workerPath: kok + "worker.min.js", corePath: kok.slice(0, -1), langPath: kok.slice(0, -1), workerBlobURL: false,
      logger: m => { if (ilerleme && m.status === "recognizing text") ilerleme.textContent = `Fotoğraf okunuyor… %${Math.round(m.progress * 100)}`; } }).catch(e => { okuyucu = null; throw e; });
    return (await (await okuyucu).recognize(tuval)).data;
  }
  async function kucult(dosya) {
    const resim = await createImageBitmap(dosya);
    const olcek = Math.min(1, 1800 / Math.max(resim.width, resim.height));
    const tuval = document.createElement("canvas");
    tuval.width = Math.round(resim.width * olcek); tuval.height = Math.round(resim.height * olcek);
    tuval.getContext("2d").drawImage(resim, 0, 0, tuval.width, tuval.height);
    return tuval;
  }
  async function ozetle(dosya) {
    try { return [...new Uint8Array(await crypto.subtle.digest("SHA-256", await dosya.arrayBuffer()))].map(x => x.toString(16).padStart(2, "0")).join(""); }
    catch (e) { return dosya.name + ":" + dosya.size; }
  }

  async function fotoEkle(dosya, durum, alan) {
    alan.replaceChildren();
    durum.textContent = "Fotoğraf hazırlanıyor… (ilk seferde okuyucu indirilir, biraz sürebilir)";
    ilerleme = durum;
    try {
      const hash = await ozetle(dosya);
      if ((await hepsi()).some(k => k.hash === hash)) { durum.textContent = "Bu fotoğraf zaten kayıtlı."; return; }
      const tuval = await kucult(dosya);
      const veri = await oku(tuval);
      const s = analiz(veri.text);
      if (!s.soruMu) { durum.textContent = "❌ Bu fotoğrafta soru göremedim, eklemedim. Yazı net ve düz görünsün; ışık iyi olsun."; return; }
      durum.textContent = "✅ Soru bulundu. Sayıları kontrol et, yanlışsa düzelt.";
      const resim = await new Promise(ok => tuval.toBlob(ok, "image/jpeg", 0.8));
      const sayi = (deger) => a.el("input", { type: "number", inputmode: "numeric", min: 0, max: 60, value: deger });
      const adet = sayi(s.adet), cozulen = sayi(0), yanlis = sayi(0);
      const kat = a.el("select", {}, kategoriler().map(k => a.el("option", { value: k, selected: k === secili }, k)));
      const not = a.el("input", { type: "text", maxlength: 120, placeholder: "Not (istersen)" });
      const yildiz = a.el("input", { type: "checkbox" });
      alan.replaceChildren(a.el("div", { class: "kart" },
        a.el("label", {}, "Fotoğraftaki soru sayısı", adet), a.el("label", {}, "Kaçını çözdün?", cozulen), a.el("label", {}, "Kaçı yanlış?", yanlis),
        a.el("label", {}, "Kategori", kat), not, a.el("label", { class: "sec" }, yildiz, "⭐ Yıldızlı"),
        a.el("button", { class: "ana", onclick: async e => {
          e.target.disabled = true;
          const n = x => Math.max(0, Math.min(60, Math.round(Number(x.value)) || 0));
          const N = Math.max(1, n(adet)), c = Math.min(N, n(cozulen)), y = Math.min(c, n(yanlis));
          try { await yaz({ id: yeniId(), tarih: Date.now(), hash, resim, adet: N, cozulen: c, yanlis: y, kategori: kat.value, not: not.value.trim(), yildiz: yildiz.checked }); }
          catch (err) { durum.textContent = "Kaydedilemedi: cihazda yer kalmamış olabilir."; e.target.disabled = false; return; }
          for (let i = 0; i < Math.min(c, 10); i++) window.UI.say(a.veri, 5);
          a.kaydet(); ana();
        } }, "Kaydet")));
    } catch (e) {
      durum.textContent = "Fotoğraf okunamadı. İlk kullanımda internet gerekir; bağlantını kontrol edip tekrar dene.";
    }
  }

  // uygulamadaki bir soruyu sakla
  async function kaydetSoru(q, cevap) {
    const id = "s-" + q.id;
    kategoriler();
    await yaz({ id, tarih: Date.now(), metin: q.s, cevap, adet: 1, cozulen: 1, yanlis: 0, kategori: "Sorularım", not: "", yildiz: true });
  }

  // fotoğraflı yanlışları tek tek yeniden dene
  const yanlisSayisi = async () => (await hepsi()).filter(k => k.resim && k.yanlis > 0).length;
  async function tekrar() {
    const liste = (await hepsi()).filter(k => k.resim && k.yanlis > 0);
    let i = 0;
    const sor = () => {
      if (location.hash !== "#/tekrarsinavi") return;
      if (i >= liste.length) { window.GOREV.tekrarOdul(a.veri); a.kaydet(); return a.sayfa("Haftalık tekrar", "#/", a.el("div", { class: "kart orta" }, a.el("h2", {}, "Tekrar bitti 🎉")), a.bag("Ana ekran", "#/", "ana")); }
      const k = liste[i++];
      a.sayfa("Haftalık tekrar", "#/", a.el("p", { class: "soluk" }, `Fotoğraf ${i} / ${liste.length} · kâğıda yeniden çöz`),
        a.el("div", { class: "kart" }, a.el("img", { src: URL.createObjectURL(k.resim), class: "sorufoto buyuk", alt: "Soru fotoğrafı" }), k.not ? a.el("p", {}, "📝 " + k.not) : null),
        a.el("button", { class: "ana", onclick: async () => { k.yanlis = 0; await yaz(k); window.UI.say(a.veri, 5); a.kaydet(); sor(); } }, "✅ Bu sefer çözdüm"),
        a.el("button", { onclick: sor }, "❌ Yine yapamadım"));
    };
    sor();
  }

  async function ana() {
    let liste = [];
    try { liste = (await hepsi()).sort((x, y) => y.tarih - x.tarih); } catch (e) { return a.sayfa("Sorularım", "#/", a.el("p", { class: "kotu" }, "Bu tarayıcı kayıt tutamıyor (gizli sekme olabilir).")); }
    if (location.hash !== "#/sorularim") return;
    const kats = kategoriler();
    if (secili !== "Hepsi" && secili !== "Yıldızlı" && !kats.includes(secili)) secili = "Hepsi";
    const gorunen = liste.filter(k => secili === "Hepsi" || (secili === "Yıldızlı" ? k.yildiz : k.kategori === secili));
    const top = alan => gorunen.reduce((t, k) => t + k[alan], 0);
    const durum = a.el("p", { class: "soluk", "aria-live": "polite" }), alan = a.el("div");
    const dosya = a.el("input", { type: "file", accept: "image/*", hidden: true, onchange: e => { const f = e.target.files[0]; e.target.value = ""; if (f) fotoEkle(f, durum, alan); } });
    const yeniKat = a.el("input", { type: "text", maxlength: 24, placeholder: "Yeni kategori adı" });
    const hap = k => a.el("button", { class: "hap", "aria-pressed": String(secili === k), onclick: () => { secili = k; ana(); } }, k === "Yıldızlı" ? "⭐ Yıldızlı" : k);

    const kart = k => {
      const adres = k.resim ? URL.createObjectURL(k.resim) : null;
      const resim = adres ? a.el("img", { src: adres, class: "sorufoto", alt: "Soru fotoğrafı", onclick: e => e.target.classList.toggle("buyuk") }) : null;
      return a.el("div", { class: "kart" }, resim,
        k.metin ? a.el("p", {}, a.el("b", {}, k.metin)) : null,
        k.cevap ? a.el("details", {}, a.el("summary", {}, "Cevabı göster"), a.el("p", {}, k.cevap)) : null,
        k.resim ? a.el("p", { class: "soluk" }, `${k.adet} soru · ${k.cozulen} çözüldü · ${k.yanlis} yanlış`) : null,
        k.not ? a.el("p", {}, "📝 " + k.not) : null,
        a.el("div", { class: "satir" },
          a.el("button", { "aria-label": "Yıldız", "aria-pressed": String(!!k.yildiz), onclick: async () => { k.yildiz = !k.yildiz; await yaz(k); ana(); } }, k.yildiz ? "⭐" : "☆"),
          a.el("select", { "aria-label": "Kategori", onchange: async e => { k.kategori = e.target.value; await yaz(k); ana(); } }, kats.map(x => a.el("option", { value: x, selected: x === k.kategori }, x))),
          a.el("button", { "aria-label": "Sil", onclick: async () => { if (confirm("Bu soru silinsin mi?")) { await sil(k.id); ana(); } } }, "🗑️")));
    };

    a.sayfa("Sorularım", "#/",
      a.el("button", { class: "ana", onclick: () => dosya.click() }, "📸 Soru fotoğrafı ekle"), dosya, durum, alan,
      a.el("div", { class: "karolar" }, ["Hepsi", "Yıldızlı", ...kats].map(hap)),
      a.el("p", { class: "soluk" }, `${top("adet")} soru · ${top("cozulen")} çözüldü · ${top("yanlis")} yanlış`),
      gorunen.length ? gorunen.map(kart) : a.el("p", { class: "soluk" }, "Burada henüz soru yok."),
      a.el("details", { class: "kart" }, a.el("summary", {}, "Kategorileri düzenle"),
        yeniKat,
        a.el("button", { onclick: () => { const ad = yeniKat.value.trim(); if (!ad || ["Hepsi", "Yıldızlı"].includes(ad) || kats.includes(ad) || kats.length >= 15) return; kats.push(ad); a.kaydet(); secili = ad; ana(); } }, "➕ Kategori ekle"),
        kats.slice(1).map(x => a.el("button", { class: "secenek", onclick: async () => {
          if (!confirm(`“${x}” silinsin mi? İçindeki sorular “${kats[0]}” kategorisine geçer.`)) return;
          for (const k of liste.filter(k => k.kategori === x)) { k.kategori = kats[0]; await yaz(k); }
          kats.splice(kats.indexOf(x), 1); a.kaydet(); ana();
        } }, "🗑️ " + x))),
      a.el("p", { class: "soluk" }, "Fotoğraflar yalnızca bu cihazda durur, hiçbir yere gönderilmez. Uygulama sorunun cevabını ya da doğruluğunu kontrol etmez."));
  }

  window.SORULAR = { baglan(arac) { a = arac; }, ana, tekrar, yanlisSayisi, kaydetSoru, analiz };
})();
