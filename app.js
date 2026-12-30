(function () {
  "use strict";
  const DERSLER = window.DERSLER || [];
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
  let veri = { konu: {}, yanlis: {}, hatali: {}, anlatim: {}, sinav: null, denemeler: [] };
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
  const sade = t => t.toLocaleLowerCase("tr").replace(/[^a-zçğıöşü0-9 ]/g, "").replace(/\s+/g, " ").trim();
  function sayfa(baslik, geri, ...icerik) {
    document.getElementById("baslik").textContent = baslik;
    const g = document.getElementById("geri");
    g.hidden = !geri; g.onclick = () => { location.hash = geri; };
    ekran.replaceChildren(...icerik.flat().filter(Boolean));
    window.scrollTo(0, 0);
  }
  const bag = (yazi, adres, sinif) => el("a", { href: adres, class: "dugme " + (sinif || "") }, yazi);

  // ---- ekranlar ----
  function dersler() {
    const parca = [];
    DERSLER.forEach(d => {
      parca.push(el("h2", {}, d.ad));
      d.uniteler.forEach(u => {
        parca.push(el("p", { class: "soluk" }, u.ad));
        u.konular.forEach(k => parca.push(el("a", { class: "kart", href: "#/konu/" + k.id }, el("b", {}, k.ad), el("div", { class: "soluk" }, durum(k.id)))));
      });
    });
    parca.push(el("p", { class: "soluk" }, "Diğer dersler sonra eklenecek. Metinler MEB 9. sınıf kitabından sadeleştirildi; bir şey kitapla çelişirse kitaba ve öğretmenine güven."));
    sayfa("Ders Merkezi", null, parca);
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
      bag("🗣️ Sen anlat", "#/anlat/" + k.id));
  }

  // Test: doğru yapınca zorlaşır, yanlışta kolaylaşır; önce yanlış yaptıkların gelir.
  function test(baslik, havuz, geri, adet) {
    havuz = havuz.filter(q => !veri.hatali[q.id]);
    const toplam = Math.min(adet, havuz.length);
    const sorulan = new Set();
    let seviye = 1, no = 0, dogruSayisi = 0;
    if (!toplam) return sayfa(baslik, geri, el("div", { class: "kart" }, "Burada sorulacak soru kalmadı."), bag("Derslere dön", "#/", "ana"));

    function sec() {
      const kalan = karistir(havuz.filter(q => !sorulan.has(q.id)));
      const puan = q => Math.abs(q.z - seviye) * 2 - (veri.yanlis[q.id] ? 1 : 0);
      return kalan.sort((a, b) => puan(a) - puan(b))[0];
    }
    function sor() {
      if (no >= toplam) {
        return sayfa(baslik, geri, el("div", { class: "kart" }, el("h2", {}, `${dogruSayisi} / ${toplam} doğru`),
          el("p", {}, dogruSayisi / toplam >= 0.8 ? "Harika! Şimdi birine anlatmayı dene." : "Yanlışların “Tekrar” bölümüne kaydedildi.")),
          bag("Devam", geri, "ana"), bag("Tekrar ekranı", "#/tekrar"));
      }
      const q = sec(); sorulan.add(q.id); no++;
      const basla = Date.now();
      const sonuc = el("div", { "aria-live": "polite" });
      const alan = el("div");

      function bitir(dogru) {
        const sure = (Date.now() - basla) / 1000;
        if (dogru) { dogruSayisi++; delete veri.yanlis[q.id]; seviye = Math.min(3, seviye + (sure < 25 ? 1 : 0.5)); }
        else { veri.yanlis[q.id] = 1; seviye = Math.max(1, seviye - 1); }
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
        const giris = el("input", { type: "text", placeholder: "Cevabını yaz", autocomplete: "off" });
        const form = el("form", { onsubmit: e => {
          e.preventDefault();
          if (!sade(giris.value) || giris.disabled) return;
          giris.disabled = true; form.querySelector("button").disabled = true;
          bitir(q.cevaplar.some(c => sade(c) === sade(giris.value)));
        } }, giris, el("button", { class: "ana" }, "Cevapla"));
        alan.append(form);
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
          el("p", { class: "soluk" }, "Yazında gerçekten anlattıklarını işaretle. (Yazını okuyup değerlendiren yapay zekâ henüz bağlı değil.)"),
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
      kontrol);
  }

  function tekrar() {
    const yanlislar = SIRA.flatMap(k => k.sorular).filter(q => veri.yanlis[q.id] && !veri.hatali[q.id]);
    const calisilan = SIRA.filter(k => basari(k.id) !== null).sort((a, b) => basari(a.id) - basari(b.id));
    sayfa("Tekrar", null,
      el("div", { class: "kart" }, el("b", {}, `${yanlislar.length} yanlış soru bekliyor`),
        yanlislar.length ? bag("Yanlışlarımı çöz", "#/yanlislar", "ana") : el("p", { class: "soluk" }, "Test çözdükçe yanlışların burada birikir.")),
      el("h2", {}, "Konuların (zayıftan güçlüye)"),
      calisilan.length ? calisilan.map(k => el("a", { class: "kart", href: "#/konu/" + k.id }, el("b", {}, k.ad),
        el("div", { class: "soluk" }, `${durum(k.id)} · %${Math.round(basari(k.id) * 100)}`),
        el("div", { class: "cubuk" }, el("i", { style: `width:${Math.round(basari(k.id) * 100)}%` })))) : el("p", { class: "soluk" }, "Henüz çalışılan konu yok."));
  }

  // ---- yazılıya hazırlık ----
  const gunBasi = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  function sinavEkrani() {
    const s = veri.sinav || { tarih: "", konular: SIRA.map(k => k.id) };
    const tarih = el("input", { type: "date", value: s.tarih });
    const kutular = SIRA.map(k => el("input", { type: "checkbox", value: k.id, checked: s.konular.includes(k.id) }));
    const cikti = el("div");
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
        SIRA.map((k, i) => el("label", { class: "sec" }, kutular[i], k.ad))),
      el("button", { class: "ana", onclick: plan }, "📅 Çalışma planı çıkar"),
      el("button", { onclick: () => { sakla(); if (secili().length) location.hash = "#/deneme"; else plan(); } }, "📝 Açık uçlu deneme çöz"),
      cikti);
    if (s.tarih) plan();
  }

  function deneme() {
    const konular = (veri.sinav && veri.sinav.konular.filter(id => KONU[id])) || SIRA.map(k => k.id);
    // her konudan sırayla birer soru, en fazla 8
    const kuyruk = karistir(konular).map(id => karistir(KONU[id].acik));
    const sorular = [];
    for (let tur = 0; sorular.length < 8 && kuyruk.some(k => k[tur]); tur++) kuyruk.forEach(k => { if (k[tur] && sorular.length < 8) sorular.push(k[tur]); });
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
      a.classList.toggle("acik", yol === "tekrar" || yol === "yanlislar" ? h === "#/tekrar" : yol === "sinav" || yol === "deneme" ? h === "#/sinav" : h === "#/");
    });
    if (yol === "konu" && k) return konu(k);
    if (yol === "test" && k) return test(k.ad, k.sorular, "#/konu/" + k.id, 6);
    if (yol === "anlat" && k) return anlat(k);
    if (yol === "yanlislar") return test("Yanlışlarım", SIRA.flatMap(x => x.sorular).filter(q => veri.yanlis[q.id]), "#/tekrar", 10);
    if (yol === "tekrar") return tekrar();
    if (yol === "sinav") return sinavEkrani();
    if (yol === "deneme") return deneme();
    dersler();
  }
  window.addEventListener("hashchange", yonlendir);
  yonlendir();
})();
