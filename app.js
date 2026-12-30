(function () {
  "use strict";
  const DERSLER = window.DERSLER || [];
  const YZ_ACIK = false; // yapay zekâ düğmeleri şimdilik kapalı; true yapınca geri gelir
  const ekran = document.getElementById("ekran");

  // ---- konular ve soru kimlikleri ----
  const KONU = {};
  const SIRA = [];
  DERSLER.forEach(d => d.uniteler.forEach(u => u.konular.forEach(k => {
    k.ders = d.ad; k.unite = u.ad;
    k.sorular.forEach((q, i) => { q.id = k.id + "-" + i; q.konu = k.id; });
    k.acik.forEach((q, i) => { q.id = k.id + "-a" + i; q.konu = k.id; });
    KONU[k.id] = k; SIRA.push(k);
  })));

  // ---- kayıt (yalnızca bu cihazda) ----
  const ANAHTAR = "dersmerkezi";
  let veri = { konu: {}, yanlis: {}, hatali: {}, anlatim: {}, sinav: null, denemeler: [], seviye: {}, gorulen: [], seviyeTesti: false, ai: null };
  try { veri = Object.assign(veri, JSON.parse(localStorage.getItem(ANAHTAR) || "{}")); } catch (e) { /* kayıt yoksa boş başla */ }
  function kaydet() { try { localStorage.setItem(ANAHTAR, JSON.stringify(veri)); } catch (e) { /* depolama kapalı */ } }
  function kayit(id) { return veri.konu[id] || (veri.konu[id] = { son: [] }); }
  function sonucEkle(id, puan) { const k = kayit(id); k.son.push(puan); k.son = k.son.slice(-12); kaydet(); }
  function basari(id) { const s = (veri.konu[id] || {}).son; return s && s.length ? s.reduce((a, b) => a + b, 0) / s.length : null; }
  function durum(id) {
    const b = basari(id);
    if (b === null) return "⚪ Yeni";
    if (b < 0.6) return "🔴 Zayıf";
    if (b < 0.8 || veri.konu[id].son.length < 5) return "🟡 Çalışılıyor";
    return "🟢 Öğrendin";
  }

  // ---- yardımcılar ----
  function el(etiket, ozellik, ...cocuk) {
    const e = document.createElement(etiket);
    Object.entries(ozellik || {}).forEach(([k, v]) => {
      if (k === "html") e.innerHTML = v;                  // yalnızca kendi ders metnimiz
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) e.setAttribute(k, v === true ? "" : v);
    });
    cocuk.flat().forEach(c => c != null && e.append(c));
    return e;
  }
  const karistir = d => { const a = d.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Sayılarda eksi, virgül/nokta ve kesir çizgisi korunur ("-5" ile "5" aynı sayılmasın)
  const sade = t => t.toLocaleLowerCase("tr").replace(/−/g, "-").replace(/(\d),(?=\d)/g, "$1.")
    .replace(/-(?!\d)|([a-zçğıöşü0-9])-/g, "$1").replace(/[./](?!\d)/g, "")
    .replace(/[^a-zçğıöşü0-9 ./-]/g, "").replace(/\s+/g, " ").trim();
  function sayfa(baslik, geri, ...icerik) {
    document.getElementById("baslik").textContent = baslik;
    const g = document.getElementById("geri");
    g.hidden = !geri; g.onclick = () => { location.hash = geri; };
    ekran.replaceChildren(...icerik.flat().filter(Boolean));
    window.scrollTo(0, 0);
  }
  const bag = (yazi, adres, sinif) => el("a", { href: adres, class: "dugme " + (sinif || "") }, yazi);

  // Daha önce görülmemiş sorular öne; görülenlerde en eski önce
  function yeniler(liste) {
    return karistir(liste).sort((a, b) => veri.gorulen.lastIndexOf(a.id) - veri.gorulen.lastIndexOf(b.id));
  }
  function gorduk(q) { veri.gorulen = veri.gorulen.filter(x => x !== q.id).concat(q.id).slice(-500); kaydet(); }
  function kisaForm(q, bitti) {
    const giris = el("input", { type: "text", placeholder: "Cevabını yaz", autocomplete: "off" });
    const form = el("form", { onsubmit: e => {
      e.preventDefault();
      if (!sade(giris.value) || giris.disabled) return;
      giris.disabled = true; form.querySelector("button").disabled = true;
      bitti(q.cevaplar.some(c => sade(c) === sade(giris.value)));
    } }, giris, el("button", { class: "ana" }, "Cevapla"));
    return form;
  }
  const yanlisSorular = () => Object.entries(veri.yanlis)
    .map(([id, v]) => typeof v === "object" ? v : SIRA.flatMap(k => k.sorular).find(q => q.id === id))
    .filter(q => q && KONU[q.konu] && !veri.hatali[q.id]);

  // ---- ekranlar ----
  // sınava kalan gün (tarih yoksa ya da geçtiyse null)
  function kalanGun() {
    if (!veri.sinav || !veri.sinav.tarih) return null;
    const [y, a, g] = veri.sinav.tarih.split("-").map(Number);
    const n = Math.round((new Date(y, a - 1, g) - gunBasi(new Date())) / 864e5);
    return n >= 0 ? n : null;
  }
  // Telefonun takvimine alarm: uygulama kapalıyken de bildirim gelir
  function takvimDosyasi() {
    const [y, a, g] = veri.sinav.tarih.split("-").map(Number);
    const iki = n => String(n).padStart(2, "0");
    const damga = d => `${d.getFullYear()}${iki(d.getMonth() + 1)}${iki(d.getDate())}T${iki(d.getHours())}${iki(d.getMinutes())}00`;
    const olaylar = [[7, 17, "Sınavına 7 gün kaldı"], [3, 17, "Sınavına 3 gün kaldı"], [1, 17, "Yarın sınav! Deneme çöz, yanlışlarına bak"], [0, 7, "Bugün sınav günü. Başarılar!"]]
      .map(([once, saat, ad]) => ({ t: new Date(y, a - 1, g - once, saat), ad, once }))
      .filter(o => o.t > new Date());
    if (!olaylar.length) return null;
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ders Merkezi//TR",
      ...olaylar.flatMap(o => ["BEGIN:VEVENT", `UID:dersmerkezi-${veri.sinav.tarih}-${o.once}`, `DTSTAMP:${damga(new Date())}`, `DTSTART:${damga(o.t)}`, "DURATION:PT30M", `SUMMARY:${o.ad.replace(/,/g, "\\,")}`,
        "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${o.ad.replace(/,/g, "\\,")}`, "TRIGGER:PT0M", "END:VALARM", "END:VEVENT"]),
      "END:VCALENDAR", ""].join("\r\n");
  }
  function takvimeEkle(not) {
    const ics = veri.sinav && veri.sinav.tarih && takvimDosyasi();
    if (!ics) { not.textContent = "Önce ileri bir sınav tarihi seç."; return; }
    const a = el("a", { href: URL.createObjectURL(new Blob([ics], { type: "text/calendar" })), download: "sinav-hatirlatma.ics" });
    document.body.append(a); a.click(); a.remove();
    not.textContent = "İnen dosyayı aç ve “Takvime ekle” de. Hatırlatmalar 7, 3 ve 1 gün önce saat 17.00'de, sınav günü 07.00'de gelir.";
  }

  function dersler() {
    const parca = [];
    const kalan = kalanGun();
    if (kalan !== null) parca.push(el("a", { class: "kart oneri", href: "#/sinav" },
      el("b", {}, kalan === 0 ? "⏰ Sınav bugün, başarılar!" : `⏰ Sınavına ${kalan} gün kaldı`),
      el("div", { class: "soluk" }, "Çalışma planını aç")));
    if (!veri.seviyeTesti) parca.push(el("div", { class: "kart oneri" }, el("b", {}, "🎯 Seviye testi (önerilir)"),
      el("p", { class: "soluk" }, "Her konudan iki soru. Sonucuna göre soruların zorluğunu ayarlarım. İstemezsen geçebilirsin."),
      bag("Teste başla", "#/seviye", "ana"),
      el("button", { onclick: () => { veri.seviyeTesti = true; kaydet(); dersler(); } }, "Şimdi değil")));
    parca.push(el("h2", {}, "Dersler"));
    (window.KITAPLAR || []).forEach(x => {
      const d = DERSLER.find(y => y.ad === x.ders);
      parca.push(d ? el("a", { class: "kart", href: "#/ders/" + d.id }, el("b", {}, x.ders), el("div", { class: "soluk" }, "Anlatım, test ve deneme hazır"))
        : el("div", { class: "kart pasif" }, el("b", {}, x.ders), el("div", { class: "soluk" }, "Konular yakında · kitabı Kitaplar sekmesinde")));
    });
    parca.push(bag("🧠 Ezber çalış", "#/ezber", "ana"), bag("🎯 Seviye testi", "#/seviye"), YZ_ACIK ? bag("⚙️ Yapay zekâ ayarı", "#/ayar") : null);
    sayfa("Ders Merkezi", null, parca);
  }

  function ders(d) {
    const parca = [];
    d.uniteler.forEach(u => {
      parca.push(el("h2", {}, u.ad));
      u.konular.forEach(k => parca.push(el("a", { class: "kart", href: "#/konu/" + k.id }, el("b", {}, k.ad), el("div", { class: "soluk" }, durum(k.id)))));
    });
    parca.push(el("p", { class: "soluk" }, "Metinler MEB kitabına dayanarak yazıldı; bir şey kitapla çelişirse kitaba ve öğretmenine güven."));
    sayfa(d.ad, "#/", parca);
  }

  function kitaplar() {
    sayfa("Ders kitapları", null,
      el("p", { class: "soluk" }, "Resmi MEB PDF'leri. Büyük dosyalardır (yaklaşık 100 MB olabilir), mümkünse Wi-Fi ile aç."),
      (window.KITAPLAR || []).map(x => el("div", { class: "kart" }, el("b", {}, x.ders),
        x.kitaplar.map(k => el("a", { class: "dugme", href: k.adres, target: "_blank", rel: "noopener" }, "📕 " + k.ad)))),
      el("a", { class: "dugme", href: "https://tymm.meb.gov.tr", target: "_blank", rel: "noopener" }, "Tüm MEB kitapları"));
  }

  function seviyeSec() {
    sayfa("Seviye testi", "#/", el("p", { class: "soluk" }, "Hangi dersten? Her konudan iki soru gelir."),
      DERSLER.map(d => bag(d.ad, "#/seviye/" + d.id, "ana")));
  }

  function seviyeTesti(d) {
    const liste = d.uniteler.flatMap(u => u.konular);
    const sorular = liste.flatMap(k => [1, 2].map(z => {
      const uygun = yeniler(k.sorular.filter(q => q.z === z && !veri.hatali[q.id]));
      return uygun[0];
    }).filter(Boolean));
    const puan = {};
    let no = 0;
    function sor() {
      if (no >= sorular.length) {
        veri.seviyeTesti = true;
        liste.forEach(k => { veri.seviye[k.id] = 1 + (puan[k.id] || 0); sonucEkle(k.id, (puan[k.id] || 0) / 2); });
        kaydet();
        const zayif = liste.filter(k => !puan[k.id] || puan[k.id] < 2);
        return sayfa("Seviye sonucu", "#/",
          el("div", { class: "kart" }, el("h2", {}, `${Object.values(puan).reduce((a, b) => a + b, 0)} / ${sorular.length}`),
            el("p", {}, zayif.length ? "Önce şu konulara bakmanı öneririm:" : "Hepsi doğru! Testler zor sorulardan başlayacak.")),
          zayif.map(k => el("a", { class: "kart", href: "#/konu/" + k.id }, k.ad)), bag("Ana ekran", "#/", "ana"));
      }
      const q = sorular[no++];
      gorduk(q);
      sayfa("Seviye testi", "#/",
        el("p", { class: "soluk" }, `Soru ${no} / ${sorular.length} · Bilmiyorsan “Bilmiyorum” de.`),
        el("div", { class: "kart" }, el("b", {}, q.s)),
        q.tip === "sik" ? karistir(q.secenekler).map(s => el("button", { class: "secenek", onclick: () => { if (s === q.secenekler[0]) puan[q.konu] = (puan[q.konu] || 0) + 1; sor(); } }, s)) : kisaForm(q, d => { if (d) puan[q.konu] = (puan[q.konu] || 0) + 1; sor(); }),
        el("button", { onclick: sor }, "Bilmiyorum"));
    }
    sor();
  }

  function konu(k) {
    const kutu = el("div", { class: "kart", hidden: true }, el("h3", {}, "Bir de şöyle anlatayım"), el("div", { html: k.basit }),
      bag("Küçük sorularla kontrol et", "#/test/" + k.id, "ana"));
    sayfa(k.ad, "#/",
      el("p", { class: "soluk" }, `${k.ders} · ${k.unite} · Kitap s. ${k.sayfa}`),
      el("div", { class: "kart", html: k.anlatim }),
      bag("✅ Anladım mı, test et", "#/test/" + k.id, "ana"),
      el("button", { onclick: () => { kutu.hidden = false; kutu.scrollIntoView({ behavior: "smooth" }); } }, "🤔 Anlamadım"),
      kutu,
      YZ_ACIK ? bag("💬 Yapay zekâ öğretmene sor", "#/sohbet/" + k.id) : null,
      bag("🗣️ Sen anlat", "#/anlat/" + k.id),
      bag("🧠 Ezberle", "#/ezber/" + k.id));
  }

  // Test: doğru yapınca zorlaşır, yanlışta kolaylaşır; önce yanlış yaptıkların gelir.
  function test(baslik, havuz, geri, adet, konuId) {
    havuz = havuz.filter(q => !veri.hatali[q.id]);
    const toplam = Math.min(adet, havuz.length);
    const sorulan = new Set();
    let seviye = veri.seviye[konuId] || 1, no = 0, dogruSayisi = 0;
    if (!toplam) return sayfa(baslik, geri, el("div", { class: "kart" }, "Burada sorulacak soru kalmadı."), bag("Derslere dön", "#/", "ana"));

    function sec() {
      const kalan = yeniler(havuz.filter(q => !sorulan.has(q.id)));
      const puan = q => Math.abs(q.z - seviye) * 2 + (veri.gorulen.includes(q.id) ? 5 : 0) - (veri.yanlis[q.id] ? 1 : 0);
      return kalan.sort((a, b) => puan(a) - puan(b))[0];
    }
    function sor() {
      if (no >= toplam) {
        return sayfa(baslik, geri, el("div", { class: "kart" }, el("h2", {}, `${dogruSayisi} / ${toplam} doğru`),
          el("p", {}, dogruSayisi / toplam >= 0.8 ? "Harika! Şimdi birine anlatmayı dene." : "Yanlışların “Tekrar” bölümüne kaydedildi.")),
          konuId ? el("button", { class: "ana", onclick: () => yonlendir() }, "🔁 Devam et: yeni sorular") : null,
          bag("Konuya dön", geri), bag("Tekrar ekranı", "#/tekrar"));
      }
      const q = sec(); sorulan.add(q.id); gorduk(q); no++;
      const basla = Date.now();
      const sonuc = el("div", { "aria-live": "polite" });
      const alan = el("div");

      function bitir(dogru) {
        const sure = (Date.now() - basla) / 1000;
        if (dogru) { dogruSayisi++; delete veri.yanlis[q.id]; seviye = Math.min(3, seviye + (sure < 25 ? 1 : 0.5)); }
        else { veri.yanlis[q.id] = q; seviye = Math.max(1, seviye - 1); }
        if (konuId) veri.seviye[konuId] = Math.round(seviye);
        sonucEkle(q.konu, dogru ? 1 : 0);
        const dogruCevap = q.tip === "sik" ? q.secenekler[0] : q.cevaplar[0];
        const kutu = el("div", { class: "kart" },
          el("div", { class: dogru ? "iyi" : "kotu" }, dogru ? "Doğru!" : "Olmadı. Doğrusu: " + dogruCevap),
          el("p", {}, q.cozum),
          dogru ? null : el("a", { href: "#/konu/" + q.konu }, "Konuyu tekrar oku: " + KONU[q.konu].ad));
        const duzelt = !dogru && q.tip === "kisa" ? el("button", { onclick: e => {
          e.target.remove(); dogruSayisi++; delete veri.yanlis[q.id]; kayit(q.konu).son.pop(); sonucEkle(q.konu, 1);
        } }, "Benim cevabım da doğruydu") : null;
        sonuc.replaceChildren(kutu, ...[duzelt].filter(Boolean),
          el("button", { class: "ana", onclick: sor }, no >= toplam ? "Sonucu gör" : "Sıradaki soru"),
          el("button", { onclick: e => { veri.hatali[q.id] = 1; delete veri.yanlis[q.id]; kaydet(); e.target.textContent = "Kaydedildi, bu soru bir daha gelmeyecek"; e.target.disabled = true; } }, "Bu soru hatalı"));
      }

      if (q.tip === "sik") {
        const dugmeler = karistir(q.secenekler).map(s => el("button", { class: "secenek", onclick: e => {
          dugmeler.forEach(b => { b.disabled = true; if (b.textContent === q.secenekler[0]) b.classList.add("dogru"); });
          if (s !== q.secenekler[0]) e.currentTarget.classList.add("yanlis");
          bitir(s === q.secenekler[0]);
        } }, s));
        alan.append(...dugmeler);
      } else {
        alan.append(kisaForm(q, bitir));
      }
      sayfa(baslik, geri,
        el("p", { class: "soluk" }, `Soru ${no} / ${toplam} · ${["", "Kolay", "Orta", "Zor"][q.z]}`),
        el("div", { class: "kart" }, el("b", {}, q.s)), alan, sonuc);
    }
    sor();
  }

  function anlat(k) {
    const yazi = el("textarea", { placeholder: "Bu konuyu hiç bilmeyen bir arkadaşına anlatır gibi yaz…" });
    yazi.value = veri.anlatim[k.id] || "";
    yazi.addEventListener("input", () => { veri.anlatim[k.id] = yazi.value; kaydet(); });
    const sorular = ["Neden böyle oluyor?", "Buna günlük hayattan bir örnek verebilir misin?", "Bunu hiç bilmeyen birine tek cümleyle nasıl söylerdin?"];
    const kontrol = el("div", { class: "kart", hidden: true });
    sayfa("Sen anlat", "#/konu/" + k.id,
      el("p", { class: "soluk" }, k.ad + " · Kitaba bakmadan yaz."),
      yazi,
      el("div", { class: "kart" }, el("b", {}, "Meraklı arkadaşın soruyor:"), el("ul", {}, sorular.map(s => el("li", {}, s)))),
      el("button", { class: "ana", onclick: () => {
        if (yazi.value.trim().split(/\s+/).length < 20) { kontrol.hidden = false; kontrol.replaceChildren("Biraz daha anlat; en az 20 kelime yaz."); return; }
        const kutular = k.maddeler.map(m => el("input", { type: "checkbox" }));
        kontrol.hidden = false;
        kontrol.replaceChildren(el("h3", {}, "Kendini kontrol et"),
          el("p", { class: "soluk" }, "Yazında gerçekten anlattıklarını işaretle."),
          ...k.maddeler.map((m, i) => el("label", { class: "sec" }, kutular[i], m)),
          el("button", { onclick: e => {
            const eksik = k.maddeler.filter((m, i) => !kutular[i].checked);
            sonucEkle(k.id, 1 - eksik.length / k.maddeler.length);
            e.target.disabled = true;
            kontrol.append(el("p", { class: eksik.length ? "kotu" : "iyi" }, eksik.length ? "Eksiklerin: " + eksik.join(" · ") : "Eksik yok, süper!"),
              bag("Konu metniyle karşılaştır", "#/konu/" + k.id));
          } }, "Sonucu kaydet"));
        kontrol.scrollIntoView({ behavior: "smooth" });
      } }, "Bitirdim, kontrol et"),
      YZ_ACIK ? el("button", { onclick: () => window.YZ.degerlendir(arac, k, yazi.value, kontrol) }, "🤖 Yapay zekâ değerlendirsin") : null,
      kontrol);
  }

  function tekrar() {
    const yanlislar = yanlisSorular();
    const calisilan = SIRA.filter(k => basari(k.id) !== null).sort((a, b) => basari(a.id) - basari(b.id));
    sayfa("Tekrar", null,
      el("div", { class: "kart" }, el("b", {}, `${yanlislar.length} yanlış soru bekliyor`),
        yanlislar.length ? bag("Yanlışlarımı çöz", "#/yanlislar", "ana") : el("p", { class: "soluk" }, "Test çözdükçe yanlışların burada birikir.")),
      el("h2", {}, "Konuların (zayıftan güçlüye)"),
      calisilan.length ? calisilan.map(k => el("a", { class: "kart", href: "#/konu/" + k.id }, el("b", {}, k.ders + " · " + k.ad),
        el("div", { class: "soluk" }, `${durum(k.id)} · %${Math.round(basari(k.id) * 100)}`),
        el("div", { class: "cubuk" }, el("i", { style: `width:${Math.round(basari(k.id) * 100)}%` })))) : el("p", { class: "soluk" }, "Henüz çalışılan konu yok."));
  }

  // ---- yazılıya hazırlık ----
  const gunBasi = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  function sinavEkrani() {
    const s = veri.sinav || { tarih: "", konular: [] };
    const tarih = el("input", { type: "date", value: s.tarih });
    const kutular = SIRA.map(k => el("input", { type: "checkbox", value: k.id, checked: s.konular.includes(k.id) }));
    const cikti = el("div");
    const takvimNotu = el("p", { class: "soluk", "aria-live": "polite" });
    function secili() { return kutular.filter(c => c.checked).map(c => c.value); }
    function sakla() { veri.sinav = { tarih: tarih.value, konular: secili() }; kaydet(); }
    function plan() {
      sakla();
      const konular = secili();
      if (!tarih.value || !konular.length) return cikti.replaceChildren(el("p", { class: "kotu" }, "Sınav tarihini gir ve en az bir konu seç."));
      const [y, a, g] = tarih.value.split("-").map(Number);
      const bugun = gunBasi(new Date());
      const gun = Math.round((new Date(y, a - 1, g) - bugun) / 864e5);
      if (gun < 1) return cikti.replaceChildren(el("p", { class: "kotu" }, "Plan için ileri bir tarih seç."));
      // zayıf konular önce; hiç çalışılmayanlar ortada
      const sirali = konular.map(id => KONU[id]).sort((x, z) => (basari(x.id) ?? 0.5) - (basari(z.id) ?? 0.5));
      const calisma = Math.max(1, Math.min(gun - 1, 30));
      const gunler = Array.from({ length: calisma }, () => []);
      for (let i = 0; i < Math.max(sirali.length, calisma); i++) gunler[i % calisma].push(sirali[i % sirali.length]);
      cikti.replaceChildren(el("h2", {}, `Sınava ${gun} gün var`),
        ...gunler.map((liste, i) => {
          const t = new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate() + i);
          return el("div", { class: "kart" }, el("b", {}, i === 0 ? "Bugün" : t.toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" })),
            el("ul", {}, liste.map(k => el("li", {}, el("a", { href: "#/konu/" + k.id }, k.ad), " (oku, test çöz, anlat)"))));
        }),
        gun > 1 ? el("p", { class: "soluk" }, "Sınavdan önceki son gün: deneme çöz ve yanlışlarını tekrar et.") : null);
    }
    sayfa("Yazılıya hazırlık", null,
      el("div", { class: "kart" }, el("b", {}, "Sınav tarihi"), tarih, el("h3", {}, "Sınav konuları"),
        SIRA.map((k, i) => [i === 0 || SIRA[i - 1].ders !== k.ders ? el("h3", {}, k.ders) : null, el("label", { class: "sec" }, kutular[i], k.ad)])),
      el("button", { class: "ana", onclick: plan }, "📅 Çalışma planı çıkar"),
      el("button", { onclick: () => { sakla(); takvimeEkle(takvimNotu); } }, "🔔 Telefonuma hatırlatma kur"), takvimNotu,
      el("button", { onclick: () => { sakla(); if (secili().length) location.hash = "#/deneme"; else plan(); } }, "📝 Açık uçlu deneme çöz"),
      cikti);
    if (s.tarih) plan();
  }

  function deneme() {
    let konular = ((veri.sinav && veri.sinav.konular) || []).filter(id => KONU[id]);
    if (!konular.length) konular = SIRA.map(k => k.id);
    // her konudan sırayla birer soru, en fazla 8
    const kuyruk = karistir(konular).map(id => yeniler(KONU[id].acik.concat(window.acikUret(id))));
    const sorular = [];
    for (let tur = 0; sorular.length < 8 && kuyruk.some(k => k[tur]); tur++) kuyruk.forEach(k => { if (k[tur] && sorular.length < 8) sorular.push(k[tur]); });
    sorular.forEach(gorduk);
    const alanlar = sorular.map(() => el("textarea", { placeholder: "Cevabın…" }));
    const cevapAlani = sorular.map(() => el("div"));
    const kutular = [];
    const sonuc = el("div");
    const bitirDugme = el("button", { class: "ana", onclick: e => {
      e.target.remove();
      sorular.forEach((q, i) => {
        alanlar[i].readOnly = true;
        kutular[i] = q.noktalar.map(() => el("input", { type: "checkbox" }));
        cevapAlani[i].append(el("h3", {}, "Cevabında hangileri var?"), ...q.noktalar.map((n, j) => el("label", { class: "sec" }, kutular[i][j], n)));
      });
      sonuc.append(el("button", { class: "ana", onclick: ev => {
        ev.target.remove();
        const oranlar = sorular.map((q, i) => kutular[i].filter(c => c.checked).length / q.noktalar.length);
        sorular.forEach((q, i) => sonucEkle(q.konu, oranlar[i]));
        const not = Math.round(oranlar.reduce((a, b) => a + b, 0) / oranlar.length * 100);
        veri.denemeler.push({ t: Date.now(), not }); kaydet();
        sonuc.append(el("div", { class: "kart" }, el("h2", {}, `Tahmini notun: ${not}`),
          el("p", { class: "soluk" }, "Notu senin işaretlemelerine göre hesapladım. Dürüst işaretlersen işe yarar.")), bag("Tekrar ekranı", "#/tekrar", "ana"));
      } }, "Puanımı hesapla"));
    } }, "Bitirdim, cevapları göster");
    sayfa("Deneme sınavı", "#/sinav",
      el("p", { class: "soluk" }, `${sorular.length} açık uçlu soru. Önce hepsini yaz, sonra kontrol et.`),
      sorular.map((q, i) => el("div", { class: "kart" }, el("b", {}, `${i + 1}. ${q.s}`), alanlar[i], cevapAlani[i])),
      bitirDugme, sonuc);
  }

  function yonlendir() {
    const [, yol, id] = location.hash.split("/");
    const k = KONU[id];
    document.querySelectorAll("nav a").forEach(a => {
      const h = a.getAttribute("href");
      const sekme = { tekrar: "#/tekrar", yanlislar: "#/tekrar", sinav: "#/sinav", deneme: "#/sinav", kitaplar: "#/kitaplar", sohbet: "#/sohbet" }[yol] || "#/";
      a.classList.toggle("acik", h === sekme);
    });
    if (yol === "konu" && k) return konu(k);
    if (yol === "test" && k) return test(k.ad, k.sorular.concat(window.soruUret(k.id, 30)), "#/konu/" + k.id, 10, k.id);
    if (yol === "anlat" && k) return anlat(k);
    if (yol === "yanlislar") return test("Yanlışlarım", yanlisSorular(), "#/tekrar", 10);
    const d = DERSLER.find(x => x.id === id);
    if (yol === "ders" && d) return ders(d);
    if (yol === "kitaplar") return kitaplar();
    if (yol === "seviye") return d ? seviyeTesti(d) : seviyeSec();
    if (YZ_ACIK && yol === "sohbet") return window.YZ.sohbet(arac, k);
    if (yol === "ezber") return k ? window.EZBER.konu(arac, k) : window.EZBER.ana(arac);
    if (YZ_ACIK && yol === "baglan") return window.YZ.baglan(arac, id);
    if (YZ_ACIK && yol === "ayar") return window.YZ.ayar(arac);
    if (yol === "tekrar") return tekrar();
    if (yol === "sinav") return sinavEkrani();
    if (yol === "deneme") return deneme();
    dersler();
  }
  // yapay zekâ dosyasının kullandığı parçalar
  const arac = { el, sayfa, bag, veri, kaydet, KONU, SIRA, sonucEkle, test, ekran };
  window.addEventListener("hashchange", yonlendir);
  yonlendir();
})();
