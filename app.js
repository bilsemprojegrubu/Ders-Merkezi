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
    const kartlar = k.kartlar || window.EZBER?.KART[k.id] || [];
    const cevaplar = [...new Set(kartlar.map(x => x[1]))];
    if (cevaplar.length >= 4) kartlar.forEach(([s, c, ipucu], i) => {
      const celdirici = cevaplar.filter(x => x !== c).sort(() => Math.random() - 0.5).slice(0, 3);
      k.sorular.push({ tip: "sik", z: 1, s, secenekler: [c, ...celdirici], cozum: ipucu ? "İpucu: " + ipucu : `${s} → ${c}`, id: k.id + "-k" + i, konu: k.id });
    });
    k.acik.forEach((q, i) => { q.id = k.id + "-a" + i; q.konu = k.id; });
    KONU[k.id] = k; SIRA.push(k);
  })));

  // ---- kayıt (yalnızca bu cihazda) ----
  const ANAHTAR = "dersmerkezi";
  let veri = { konu: {}, yanlis: {}, hatali: {}, anlatim: {}, sinav: null, denemeler: [], seviye: {}, gorulen: [], seviyeTesti: false, ai: null };
  try { veri = Object.assign(veri, JSON.parse(localStorage.getItem(ANAHTAR) || "{}")); } catch (e) { /* kayıt yoksa boş başla */ }
  function kaydet() { try { localStorage.setItem(ANAHTAR, JSON.stringify(veri)); } catch (e) { /* depolama kapalı */ } }
  function kayit(id) { return veri.konu[id] || (veri.konu[id] = { son: [] }); }
  function sonucEkle(id, puan) { window.UI.say(veri, puan >= 0.5 ? 10 : 2); const k = kayit(id); k.son.push(puan); k.son = k.son.slice(-12); kaydet(); }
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
    cocuk.flat(Infinity).forEach(c => c != null && e.append(c));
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
    window.GECIS.sayfa();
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

  function anaEkran() {
    const kalan = kalanGun();
    if (window.UI?.odakta()) return sayfa("Odak modu", null,
      el("div", { class: "kart orta" }, el("h2", {}, "🎯 Sadece ders"), el("p", { class: "soluk" }, "Oyunlar ve menü gizli. Süre yukarıda sayıyor. Bitince “Odaktan çık”a bas.")),
      bag("📚 Ders çalış", "#/dersler", "ana"), bag("🔁 Tekrar et", "#/tekrar"), bag("🧠 Ezber", "#/ezber"), bag("📝 Sınava hazırlan", "#/sinav"));
    window.KESFET.ana([window.UI.ozet(), kalan === null ? null : el("a", { class: "kart oneri", href: "#/sinav" },
      el("b", {}, kalan === 0 ? "⏰ Sınav bugün, başarılar!" : `⏰ Sınavına ${kalan} gün kaldı`),
      el("div", { class: "soluk" }, "Çalışma planını aç"))]);
  }

  function dersler() {
    const parca = [];
    if (!veri.seviyeTesti) parca.push(el("div", { class: "kart oneri" }, el("b", {}, "🎯 Seviye testi (önerilir)"),
      el("p", { class: "soluk" }, "Her konudan iki soru. Sonucuna göre soruların zorluğunu ayarlarım. İstemezsen geçebilirsin."),
      bag("Teste başla", "#/seviye", "ana"),
      el("button", { onclick: () => { veri.seviyeTesti = true; kaydet(); dersler(); } }, "Şimdi değil")));
    parca.push(el("h2", {}, "Dersler"));
    (window.KITAPLAR || []).forEach(x => {
      const d = DERSLER.find(y => y.ad === x.ders);
      if (!d) return;
      const konular = d.uniteler.flatMap(u => u.konular), biten = konular.filter(k => veri.okundu?.[k.id]).length;
      const [simge, renk] = window.UI.DERS[d.id] || ["📘", "#4f46e5"];
      parca.push(el("a", { class: "kart derskarti", href: "#/ders/" + d.id, style: "--renk:" + renk }, el("span", {}, simge),
        el("div", {}, el("b", {}, x.ders), el("div", { class: "soluk" }, `${biten} / ${konular.length} konu tamam`), el("div", { class: "cubuk" }, el("i", { style: `width:${biten / konular.length * 100}%` })))));
    });
    parca.push(bag("📕 Ders kitapları", "#/kitaplar"), bag("🎯 Seviye testi", "#/seviye"), YZ_ACIK ? bag("⚙️ Yapay zekâ ayarı", "#/ayar") : null);
    sayfa("Dersler", "#/", parca);
  }

  function ders(d, no) {
    const parca = [];
    const u = no != null ? d.uniteler[Number(no)] : null;
    if (u) {
      u.konular.forEach(k => parca.push(el("a", { class: "kart", href: "#/konu/" + k.id }, el("b", {}, k.ad), el("div", { class: "soluk" }, durum(k.id)))));
      return sayfa(u.ad, "#/ders/" + d.id, parca);
    }
    parca.push(el("h2", {}, "Üniteler"));
    d.uniteler.forEach((u, i) => {
      const biten = u.konular.filter(k => veri.okundu?.[k.id]).length;
      parca.push(el("a", { class: "kart", href: `#/ders/${d.id}/${i}` }, el("b", {}, u.ad), el("div", { class: "soluk" }, `${u.konular.length} konu · ${biten} tamam`),
        el("div", { class: "cubuk" }, el("i", { style: `width:${biten / u.konular.length * 100}%` }))));
    });
    parca.push(el("p", { class: "soluk" }, "Metinler MEB kitabına dayanarak yazıldı; bir şey kitapla çelişirse kitaba ve öğretmenine güven."));
    parca.unshift(bag("⏱️ Süreli ders sınavı", "#/sureli/" + d.id, "ana"));
    sayfa(d.ad, "#/dersler", parca);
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
    const sonraki = SIRA[SIRA.indexOf(k) + 1];
    const tamam = el("div", { class: "kart oneri", hidden: true },
      el("h2", {}, "Harika, tamam! 👏"), el("p", {}, "Anladıysan şimdi soru çözmeye geçebilirsin."),
      bag("✏️ Soru çözmeye git", "#/test/" + k.id, "ana"),
      bag("⏱️ Süreli soru çöz", "#/sureli/" + k.id),
      sonraki && sonraki.ders === k.ders ? bag("➡️ Sonraki konu: " + sonraki.ad, "#/konu/" + sonraki.id) : null,
      bag("🗣️ Sen anlat", "#/anlat/" + k.id));
    sayfa(k.ad, "#/ders/" + DERSLER.find(d => d.ad === k.ders).id,
      el("p", { class: "soluk" }, `${k.ders} · ${k.unite} · Kitap s. ${k.sayfa}`),
      el("div", { class: "ikili" }, el("button", { onclick: e => { window.SURE.calis(); e.target.textContent = "⏳ Süre başladı"; e.target.disabled = true; } }, "⏱️ Ders süresi başlat"), bag("⏱️ Süreli soru", "#/sureli/" + k.id)),
      el("div", { class: "kart", html: k.anlatim }),
      el("h3", {}, "Konuyu anladın mı?"),
      el("button", { class: "ana", onclick: () => { veri.okundu = veri.okundu || {}; if (!veri.okundu[k.id]) window.UI.elmas(veri, 5); veri.okundu[k.id] = 1; kaydet(); tamam.hidden = false; tamam.scrollIntoView({ behavior: "smooth" }); } }, "👍 Anladım"),
      bag("🤔 Anlamadım", "#/anlamadim/" + k.id),
      tamam);
  }

  // Konuyu ara başlıklarından bölümlere ayırır
  function bolumler(k) {
    const kutu = el("div", { html: k.anlatim });
    const liste = [{ ad: "Giriş", parcalar: [] }];
    [...kutu.children].forEach(e => {
      if (e.tagName === "H3") return liste.push({ ad: e.textContent, parcalar: [] });
      const son = liste[liste.length - 1].parcalar;
      // uzun listeler madde madde gelsin
      if ((e.tagName === "UL" || e.tagName === "OL") && e.children.length > 2) [...e.children].forEach((li, i) => { const l = e.cloneNode(false); if (e.tagName === "OL") l.start = i + 1; l.append(li.cloneNode(true)); son.push(l); });
      else son.push(e);
    });
    return liste.filter(b => b.parcalar.length);
  }

  function anlamadim(k) {
    const liste = bolumler(k);
    const geri = "#/konu/" + k.id;
    function sec() {
      sayfa("Neresini anlamadın?", geri, el("p", { class: "soluk" }, "Takıldığın yere dokun, yalnızca orayı parça parça anlatayım."),
        liste.map((b, i) => el("button", { class: "secenek", onclick: () => anlatBolum(i) }, b.ad)),
        el("button", { onclick: basit }, "🙋 Hiçbirini anlamadım, baştan basitçe anlat"));
    }
    function basit() {
      sayfa("Basitçe", geri, el("div", { class: "kart", html: k.basit }), bag("Küçük bir soruyla kontrol et", "#/kontrol/" + k.id, "ana"),
        el("button", { onclick: sec }, "Bir bölümü ayrıntılı anlat"));
    }
    function anlatBolum(i) {
      const b = liste[i];
      let n = 0;
      const alan = el("div", { class: "kart" });
      const son = el("div", { hidden: true }, el("h3", {}, "Şimdi oturdu mu?"),
        bag("👍 Evet, soruyla dene", "#/kontrol/" + k.id + "/" + i, "ana"),
        el("button", { onclick: basit }, "Başka bir örnekle anlat"), el("button", { onclick: sec }, "Başka bir yeri sor"));
      const ileri = el("button", { class: "ana", onclick: goster }, "Devam ▾");
      function goster() {
        const p = b.parcalar[n++].cloneNode(true);
        alan.append(p);
        if (n >= b.parcalar.length) { ileri.hidden = true; son.hidden = false; }
        if (n > 1) p.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      sayfa(b.ad, geri, el("p", { class: "soluk" }, "Her parçayı oku, kendi cümlenle içinden tekrar et, sonra devam et."), alan, ileri, son);
      goster();
    }
    sec();
  }

  // Anlatılan bölümle en çok ortak kelimesi olan sorular
  function kontrol(k, i) {
    const b = bolumler(k)[i];
    let havuz = k.sorular;
    if (b) {
      const metin = sade(b.parcalar.map(p => p.textContent).join(" "));
      const puan = q => sade(q.s + " " + (q.secenekler?.[0] || q.cevaplar[0])).split(" ").filter(w => w.length > 3 && metin.includes(w.slice(0, 5))).length;
      havuz = k.sorular.map(q => [puan(q), q]).sort((x, y) => y[0] - x[0]).slice(0, 8).map(x => x[1]);
    }
    test("Küçük kontrol", havuz, "#/anlamadim/" + k.id, 2);
  }

  // Test: doğru yapınca zorlaşır, yanlışta kolaylaşır; önce yanlış yaptıkların gelir.
  function test(baslik, havuz, geri, adet, konuId, sureSn) {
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
    const bitisAni = sureSn ? Date.now() + sureSn * 1000 : 0;
    const saat = sureSn ? el("div", { class: "kalansure", role: "timer" }) : null;
    let sureBitti = false, sayac = null;
    const yaz = () => { const sn = Math.max(0, Math.ceil((bitisAni - Date.now()) / 1000)); saat.textContent = `⏳ ${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, "0")}`; return sn; };
    function sor() {
      if (no >= toplam || sureBitti) {
        clearInterval(sayac);
        if (no >= 1 && location.hash === "#/yanlislar") { window.GOREV.tekrarOdul(veri); kaydet(); }
        if (no >= 5 && dogruSayisi >= no * 0.7) { window.UI.elmas(veri, 3); kaydet(); }
        return sayfa(baslik, geri, el("div", { class: "kart" }, el("h2", {}, `${dogruSayisi} / ${toplam} doğru`), sureBitti ? el("p", { class: "kotu" }, "Süre doldu.") : null,
          el("p", {}, dogruSayisi / toplam >= 0.8 ? "Anlamışsın, harika! 👏" : "Biraz daha tekrar lazım. Yanlışların “Tekrar” bölümünde.")),
          konuId && dogruSayisi / toplam < 0.8 ? bag("🤔 Anlamadığım yeri anlat", "#/anlamadim/" + konuId) : null,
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
          el("button", { onclick: e => { window.SORULAR.kaydetSoru(q, q.secenekler?.[0] || q.cevaplar?.[0] || "").then(() => { e.target.textContent = "⭐ Sorularım’a kaydedildi"; e.target.disabled = true; }); } }, "⭐ Soruyu kaydet"),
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
      sayfa(baslik, geri, saat,
        el("p", { class: "soluk" }, `Soru ${no} / ${toplam} · ${["", "Kolay", "Orta", "Zor"][q.z]}`),
        el("div", { class: "kart" }, el("b", {}, q.s)), alan, sonuc);
    }
    if (saat) yaz();
    sor();
    if (saat) sayac = setInterval(() => {
      if (!saat.isConnected) return clearInterval(sayac);
      if (yaz() === 0) { sureBitti = true; sor(); }
    }, 500);
  }

  function sureli(hedef, ad, havuz, geri, konuId) {
    sayfa("Süreli sorular", geri, el("p", { class: "soluk" }, ad + " · Süre dolunca test biter."),
      [[10, 5], [10, 10], [20, 15], [20, 30]].map(([n, dk]) => el("button", { class: "secenek", onclick: () => test(ad, havuz(), geri, n, konuId, dk * 60) }, `${n} soru · ${dk} dakika`)));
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
            window.UI.anlatim(veri, k.id);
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
    const calisilan = SIRA.filter(k => veri.okundu?.[k.id] || basari(k.id) !== null).sort((a, b) => (basari(a.id) ?? 0.5) - (basari(b.id) ?? 0.5));
    const testler = k => [bag("🔄 Tazele (5 soru)", "#/tazele/" + k.id), bag("🎯 Anladım mı? (10 soru)", "#/test/" + k.id, "ana")];
    sayfa("Tekrar", null,
      el("div", { class: "kart" }, el("b", {}, `${yanlislar.length} yanlış soru bekliyor`),
        yanlislar.length ? bag("Yanlışlarımı çöz", "#/yanlislar", "ana") : el("p", { class: "soluk" }, "Test çözdükçe yanlışların burada birikir.")),
      el("h2", {}, "Çalıştığın konular (zayıftan güçlüye)"),
      calisilan.length ? calisilan.map(k => el("div", { class: "kart" }, el("b", {}, k.ders + " · " + k.ad),
        el("div", { class: "soluk" }, durum(k.id) + (basari(k.id) === null ? "" : ` · %${Math.round(basari(k.id) * 100)}`)),
        testler(k), bag("📖 Konuya dön", "#/konu/" + k.id))) : el("p", { class: "soluk" }, "Bir konuda “Anladım” dediğinde ya da test çözdüğünde burada görünür."),
      el("h2", {}, "Her konudan test"),
      DERSLER.map(d => el("details", { class: "kart" }, el("summary", {}, el("b", {}, d.ad)),
        d.uniteler.flatMap(u => u.konular).map(k => el("div", {}, el("p", {}, k.ad), testler(k))))));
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
        ...(gun > 1 ? [el("p", { class: "soluk" }, "Sınavdan önceki son gün: deneme çöz ve yanlışlarını tekrar et.")] : []));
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
    const [, yol, id, ek] = location.hash.split("/");
    const k = KONU[id];
    document.querySelectorAll("nav a").forEach(a => {
      const h = a.getAttribute("href");
      const sekme = { sureli: "#/dersler", dersler: "#/dersler", ders: "#/dersler", konu: "#/dersler", test: "#/dersler", anlat: "#/dersler", anlamadim: "#/dersler", kontrol: "#/dersler", seviye: "#/dersler", kitaplar: "#/dersler", sure: "#/sure", tazele: "#/tekrar", tekrar: "#/tekrar", yanlislar: "#/tekrar", sinav: "#/sinav", deneme: "#/sinav", }[yol] || "#/";
      a.classList.toggle("acik", h === sekme);
    });
    if (yol === "konu" && k) return konu(k);
    if (yol === "test" && k) return test(k.ad, k.sorular.concat(window.soruUret(k.id, 30)), "#/konu/" + k.id, 10, k.id);
    if (yol === "anlat" && k) return anlat(k);
    if (yol === "anlamadim" && k) return anlamadim(k);
    if (yol === "kontrol" && k) return kontrol(k, ek === undefined ? -1 : Number(ek));
    if (yol === "tazele" && k) return test("Tazeleme: " + k.ad, k.sorular.concat(window.soruUret(k.id, 20)), "#/tekrar", 5);
    if (yol === "ingilizce") return window.INGILIZCE.ana(arac);
    if (yol === "sure") return window.SURE.ana();
    if (yol === "hedef") return window.UI.hedefim();
    if (yol === "profil") return window.PROFIL.ana();
    if (yol === "sorularim") return window.SORULAR.ana();
    if (yol === "tekrarsinavi") return window.GOREV.tekrarSinavi();
    if (yol === "yaris") return window.GOREV.yaris(id, DERSLER);
    if (yol === "dil") return window.DIL.ana(id);
    if (yol === "arkadas") return window.PROFIL.davet(id);
    if (yol === "dersler") return dersler();
    if (Object.hasOwn(window.KESFET.sayfalar, yol || "")) return window.KESFET.sayfalar[yol]();
    if (yol === "yanlislar") return test("Yanlışlarım", yanlisSorular(), "#/tekrar", 10);
    const d = DERSLER.find(x => x.id === id);
    if (yol === "ders" && d) return ders(d, ek);
    if (yol === "sureli" && k) return sureli(id, k.ad, () => k.sorular.concat(window.soruUret(k.id, 30)), "#/konu/" + k.id, k.id);
    if (yol === "sureli" && d) return sureli(id, d.ad, () => d.uniteler.flatMap(u => u.konular).flatMap(x => x.sorular), "#/ders/" + d.id);
    if (yol === "kitaplar") return kitaplar();
    if (yol === "seviye") return d ? seviyeTesti(d) : seviyeSec();
    if (YZ_ACIK && yol === "sohbet") return window.YZ.sohbet(arac, k);
    if (yol === "ezber") return k ? window.EZBER.konu(arac, k) : window.EZBER.ana(arac);
    if (YZ_ACIK && yol === "baglan") return window.YZ.baglan(arac, id);
    if (YZ_ACIK && yol === "ayar") return window.YZ.ayar(arac);
    if (yol === "tekrar") return tekrar();
    if (yol === "sinav") return sinavEkrani();
    if (yol === "deneme") return deneme();
    anaEkran();
  }
  // yapay zekâ dosyasının kullandığı parçalar
  const arac = { el, sayfa, bag, veri, kaydet, KONU, SIRA, sonucEkle, test, ekran };
  window.GOREV.baglan(arac);
  window.DIL.baglan(arac);
  window.UI.baglan(Object.assign({ DERSLER }, arac));
  window.addEventListener("hashchange", () => window.GECIS.yap(yonlendir));
  window.SURE.baglan(arac);
  window.SAAT.baglan(arac);
  window.PROFIL.baglan(arac);
  window.SORULAR.baglan(arac);
  window.HESAP.baglan(arac);
  window.KESFET.baglan(arac);
  yonlendir();
})();
