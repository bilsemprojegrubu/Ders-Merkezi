// Ezber: kart, yazarak hatırlama, eşleştirme. Aralıklı tekrar: bildiğin seyrekleşir, bilemediğin yarın gelir.
(function () {
  // [soru, cevap, hazır ipucu]
  const KART = {
    b1: [["Penisilini kim keşfetti? (1928)", "Fleming"], ["Kalıtım kurallarını bezelyelerle kim inceledi?", "Mendel"], ["Mikroskopla gözlemler (1665)", "Robert Hooke"], ["DNA çift sarmal modeli (1953)", "Watson ve Crick"], ["PCR tekniği (1985)", "Mullis"], ["Koyun Dolly hangi yıl klonlandı?", "1996"], ["CRISPR-Cas ne işe yarar?", "gen düzenleme"], ["Bulaşma fikrini ileri süren hekim", "Akşemseddin"]],
    b2: [["Sınanabilen geçici açıklama", "hipotez"], ["Bilerek değiştirilen değişken", "bağımsız değişken"], ["Ölçülen değişken", "bağımlı değişken"], ["Hipotezden çıkan “eğer… ise…” sonucu", "tahmin"], ["Etken uygulanmayan grup", "kontrol grubu"], ["“Nasıl?” sorusuna cevap veren", "kanun"], ["“Neden?” sorusuna cevap veren", "teori"]],
    b3: [["Kaynak göstermeden alıntı", "intihal", "İntihal = izinsiz alma"], ["Riskleri bilerek gönüllü kabul etme", "gönüllü onam"], ["Katkısı olmayanı yazar yapmak", "haksız yazarlık"], ["Sonucu istediğin gibi değiştirmek", "veriyle oynama"]],
    b4: [["Çekirdeği olmayan hücre", "prokaryot"], ["Kendi besinini yapan canlı", "ototrof", "oto = kendi"], ["Besinini hazır alan canlı", "heterotrof"], ["Yapım tepkimeleri", "anabolizma"], ["Yıkım tepkimeleri", "katabolizma"], ["İç dengeyi koruma", "homeostazi"], ["Tür içi farklılık", "varyasyon"], ["Hayatta kalmayı sağlayan kalıtsal özellik", "adaptasyon"], ["Hücrelerde enerji molekülü", "ATP"]],
    b5: [["Su–su çekimi", "kohezyon"], ["Suyun başka moleküle tutunması", "adezyon"], ["Suyun elektronu kendine çeken atomu", "oksijen"], ["Canlının üretemediği inorganik maddeler", "mineraller"], ["Sıcaklığın geç değişmesini sağlayan özellik", "yüksek ısı kapasitesi"]],
    b6: [["Yağda çözünen vitaminler", "A, D, E, K", "Şifre: ADEK"], ["Suda çözünen vitaminler", "B ve C"], ["Pürin bazları", "adenin ve guanin", "Şifre: AG pürin; kalanlar pirimidin"], ["Maltoz", "glikoz + glikoz"], ["Sükroz", "glikoz + fruktoz"], ["Laktoz", "glikoz + galaktoz", "Laktoz süt şekeri: GG (glikoz + galaktoz)"], ["Hayvanda depo karbonhidrat", "glikojen"], ["Bitkide depo karbonhidrat", "nişasta"], ["Proteinin yapı taşı", "amino asit"], ["Nükleik asidin yapı taşı", "nükleotit"], ["DNA'da olup RNA'da olmayan baz", "timin"], ["Enzimin protein kısmı", "apoenzim"]],
    b7: [["Nişasta + iyot rengi", "mavi-mor"], ["Glikojen + iyot rengi", "kahverengi-kırmızı"], ["Glikoz + Benedict rengi", "kiremit kırmızısı"], ["Protein ayıracı", "biüret"], ["Yağ ayıracı", "Sudan III"], ["Amino asit ayıracı", "ninhidrin"]],
    b8: [["Midede çalışan, asit seven enzim", "pepsin", "Pepsin = mide"], ["Bağırsakta bazik ortamda çalışan enzim", "tripsin"], ["H₂O₂'yi parçalayan enzim", "katalaz"], ["Enzimin en hızlı çalıştığı değer", "optimum"], ["Yüksek sıcaklıkta yapının bozulması", "denatürasyon"]]
  };
  const YONTEM = { kart: ["🃏 Kartlar", "Soruyu gör, aklından söyle, kartı çevir."], yaz: ["✍️ Yazarak hatırla", "Cevabı yaz, sonra karşılaştır."], esle: ["🧩 Eşleştirme", "Oyun gibi: soruyla cevabını eşle."] };
  const ARALIK = [1, 1, 3, 7, 14, 30]; // gün
  const gun = (ek = 0) => { const d = new Date(); d.setDate(d.getDate() + ek); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const karis = d => { const x = d.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  const liste_ = id => KART[id] || (window.DERSLER || []).flatMap(d => d.uniteler.flatMap(u => u.konular)).find(x => x.id === id)?.kartlar || [];
  const kartlar = id => liste_(id).map(([s, c, ipucu]) => ({ id: id + "|" + s, s, c, ipucu }));

  function durumlar(a) { a.veri.kart = a.veri.kart || {}; a.veri.ipucu = a.veri.ipucu || {}; return a.veri.kart; }
  const bekleyen = (a, liste) => liste.filter(k => !durumlar(a)[k.id] || durumlar(a)[k.id].tarih <= gun());
  function isle(a, kart, bildi) {
    const d = durumlar(a), kutu = bildi ? Math.min(5, (d[kart.id]?.kutu || 0) + 1) : 0;
    d[kart.id] = { kutu, tarih: gun(ARALIK[kutu]) }; window.UI.say(a.veri, 2); a.kaydet();
  }

  function yontemSec(a, sonra) {
    a.sayfa("Nasıl ezberlemek istersin?", "#/",
      a.el("p", { class: "soluk" }, "İstediğin zaman değiştirebilirsin."),
      Object.entries(YONTEM).map(([k, [ad, aciklama]]) => a.el("button", { class: "secenek" + (a.veri.yontem === k ? " dogru" : ""), onclick: () => { a.veri.yontem = k; a.kaydet(); sonra(); } },
        a.el("b", {}, ad), a.el("div", { class: "soluk" }, aciklama))));
  }

  function ana(a) {
    if (!a.veri.yontem) return yontemSec(a, () => ana(a));
    a.sayfa("Ezber", "#/",
      a.el("div", { class: "kart" }, a.el("b", {}, "Yöntemin: " + YONTEM[a.veri.yontem][0]), a.el("button", { onclick: () => yontemSec(a, () => ana(a)) }, "Yöntemi değiştir")),
      a.SIRA.filter(k => liste_(k.id).length).map(k => a.el("a", { class: "kart", href: "#/ezber/" + k.id }, a.el("b", {}, k.ad),
        a.el("div", { class: "soluk" }, `Bugün ${bekleyen(a, kartlar(k.id)).length} / ${liste_(k.id).length} kart`))));
  }

  // ipucu / kendi şifren
  function ipucu(a, kart) {
    const kutu = a.el("input", { type: "text", placeholder: "Kendi şifreni ya da hikâyeni yaz (kaydedilir)" });
    kutu.value = a.veri.ipucu[kart.id] || "";
    kutu.addEventListener("input", () => { a.veri.ipucu[kart.id] = kutu.value; a.kaydet(); });
    return a.el("div", {}, kart.ipucu ? a.el("p", {}, "💡 " + kart.ipucu) : null, kutu);
  }

  function konu(a, k, hepsi) {
    if (!a.veri.yontem) return yontemSec(a, () => konu(a, k, hepsi));
    const tum = kartlar(k.id), liste = karis(hepsi ? tum : bekleyen(a, tum));
    const degistir = () => a.el("button", { onclick: () => yontemSec(a, () => konu(a, k, hepsi)) }, "Yöntemi değiştir (" + YONTEM[a.veri.yontem][0] + ")");
    const bitti = not => a.sayfa("Ezber: " + k.ad, "#/ezber", a.el("div", { class: "kart" }, a.el("h2", {}, not)),
      a.bag("Diğer konular", "#/ezber", "ana"), a.el("button", { onclick: () => konu(a, k, true) }, "Bu konuyu yine çalış"), degistir());
    if (!liste.length) return bitti("Bugünlük tamam 🎉 Kartların günü gelince yine gelecek.");
    if (a.veri.yontem === "esle") return esle(a, k, liste, bitti, degistir);

    const kuyruk = liste.slice(), yanlis = new Set();
    let biten = 0;
    function sira() {
      const kart = kuyruk.shift();
      if (!kart) return bitti(`${liste.length} kart bitti. ${yanlis.size ? yanlis.size + " tanesi yarın tekrar gelecek." : "Hepsini bildin!"}`);
      const arka = a.el("div");
      const yazim = a.veri.yontem === "yaz" ? a.el("input", { type: "text", placeholder: "Cevabını yaz", autocomplete: "off" }) : null;
      const cevapla = bildi => {
        if (!yanlis.has(kart.id)) isle(a, kart, bildi);
        if (bildi) biten++; else { yanlis.add(kart.id); kuyruk.push(kart); }
        sira();
      };
      const goster = a.el("button", { class: "ana", onclick: () => {
        goster.remove(); if (yazim) yazim.readOnly = true;
        arka.append(a.el("div", { class: "kart" }, a.el("h2", {}, kart.c), yazim ? a.el("p", { class: "soluk" }, "Senin cevabın: " + (yazim.value || "(boş)")) : null, ipucu(a, kart)),
          a.el("button", { class: "dogru", onclick: () => cevapla(true) }, "✅ Bildim"), a.el("button", { class: "yanlis", onclick: () => cevapla(false) }, "❌ Bilemedim"));
      } }, yazim ? "Karşılaştır" : "Kartı çevir");
      a.sayfa("Ezber: " + k.ad, "#/ezber",
        a.el("p", { class: "soluk" }, `${biten} / ${liste.length} tamam`),
        a.el("div", { class: "kart buyuk" }, kart.s), yazim, goster, arka, degistir());
    }
    sira();
  }

  function esle(a, k, liste, bitti, degistir) {
    let bas = 0;
    const yanlis = new Set();
    function tur() {
      // aynı cevabı olan iki kart aynı turda yok (cevaplar listede zaten farklı)
      const grup = liste.slice(bas, bas + 4);
      if (!grup.length) return bitti(`${liste.length} kart bitti. ${yanlis.size ? yanlis.size + " tanesi yarın tekrar gelecek." : "Hiç hata yok!"}`);
      let secili = null, kalan = grup.length;
      const sol = grup.map(kart => a.el("button", { class: "secenek", onclick: e => {
        sol.forEach(b => b.classList.remove("secili")); e.currentTarget.classList.add("secili"); secili = { kart, dugme: e.currentTarget };
      } }, kart.s));
      const sag = karis(grup).map(kart => a.el("button", { onclick: e => {
        const b = e.currentTarget;
        if (!secili) return;
        if (secili.kart === kart) {
          if (!yanlis.has(kart.id)) isle(a, kart, true);
          [b, secili.dugme].forEach(x => { x.disabled = true; x.classList.remove("secili", "yanlis"); x.classList.add("dogru"); });
          secili = null;
          if (!--kalan) { bas += 4; setTimeout(tur, 600); }
        } else {
          yanlis.add(secili.kart.id); isle(a, secili.kart, false);
          b.classList.add("yanlis"); setTimeout(() => b.classList.remove("yanlis"), 600);
        }
      } }, kart.c));
      a.sayfa("Eşleştir: " + k.ad, "#/ezber", a.el("p", { class: "soluk" }, "Önce üstten birini, sonra alttan cevabını seç."),
        a.el("div", { class: "kart" }, sol), a.el("div", { class: "kart" }, sag), degistir());
    }
    tur();
  }

  window.EZBER = { ana, konu, KART };
})();
