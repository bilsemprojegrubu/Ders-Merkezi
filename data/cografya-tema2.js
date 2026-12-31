// Coğrafya 9 · 2. Tema: Mekânsal Bilgi Teknolojileri · 3. Tema: Doğal Sistemler ve Süreçler (iklim)
// Konu sırası ve bilgiler MEB 9. Sınıf Coğrafya Ders Kitabı (Türkiye Yüzyılı Maarif Modeli), 2. ve 3. ünite, s. 32-131.
// Anlatım, şekiller ve sorular kitaptan kopyalanmadan yeniden yazıldı. Kitapta olmayan genel bilgiler "ek bilgi" diye belirtildi.
// cografya-tema1.js dosyasından SONRA yüklenir: aynı "cografya" dersine iki yeni ünite ekler.
(function () {
  const { sec, karis, S, K, A, uret, svg, yazi, kutu, cizgi, daire, ok, hatirla, karistirma, ozet } = window.ORTAK;

  // ---- küçük yardımcılar ----
  // bankadan: [ipucu, karşılık] eşleştirmesi (çeldiriciler diğer karşılıklar)
  const eslestir = (z, banka, soru) => () => {
    const [a, b] = sec(banka);
    return S(z, soru(a), [b, ...karis([...new Set(banka.map(x => x[1]))].filter(x => x !== b)).slice(0, 3)], `${a}: ${b}.`);
  };
  // iki gruplu bankalar için: doğru gruptan bir, öteki gruptan üç çeldirici
  const grup = (z, banka) => () => {
    const [a, b] = sec(banka);
    return S(z, `Aşağıdakilerden hangisi “${b}” grubundandır?`, [a, ...karis(banka.filter(x => x[1] !== b)).slice(0, 3).map(x => x[0])], `${a}: ${b}.`);
  };
  // [zorluk, banka, soru] · soru verilmezse gruplu soru kurulur
  const uretici = (id, ...bankalar) => n => uret(id, bankalar.map(([z, banka, soru]) => soru ? eslestir(z, banka, soru) : grup(z, banka)), n);
  const tablo = (basliklar, satirlar) => `<table><tr>${basliklar.map(x => `<th>${x}</th>`).join("")}</tr>${satirlar.map(r => `<tr>${r.map((x, i) => `<td>${i ? x : `<b>${x}</b>`}</td>`).join("")}</tr>`).join("")}</table>`;
  const alan = (noktalar, c) => `<polygon points="${noktalar}" class="${c}"/>`;
  // dolgulu kutu üstünde okunacak (koyu renkli) yazı
  const ky = (x, y, t) => yazi(x, y, t, "koyu kucuk");

  // =====================================================================
  // Şekiller (hepsi şematiktir; viewBox genişliği 320)
  // =====================================================================
  const sekilElemanlar = svg(200, "Şematik harita: bir haritada bulunması gereken elemanlar",
    `<rect x="6" y="6" width="308" height="188" rx="6" class="zar"/>` + yazi(160, 24, "BAŞLIK: A İli Fiziki Haritası") +
    alan("40,60 100,42 170,55 200,100 160,150 80,145 30,105", "r2") + alan("80,80 120,65 140,100 100,115", "r1") +
    cizgi(40, 40, 210, 40, "nokta") + cizgi(40, 40, 40, 170, "nokta") + yazi(70, 37, "40° K", "kucuk") + yazi(58, 165, "30° D", "kucuk") +
    ok(285, 75, 285, 40) + yazi(285, 90, "K (yön oku)", "kucuk") +
    kutu(215, 105, 90, 62, "", "kt") + ky(260, 120, "Lejant") + daire(228, 135, 4, "uc") + ky(266, 139, "şehir") + cizgi(222, 153, 236, 153, "egri") + ky(266, 157, "akarsu") +
    cizgi(90, 175, 180, 175) + cizgi(90, 169, 90, 181) + cizgi(135, 171, 135, 179) + cizgi(180, 169, 180, 181) + yazi(135, 190, "çizgi ölçek: 0 – 50 – 100 km", "kucuk") +
    yazi(285, 188, "çerçeve", "kucuk"));

  const sekilKoordinat = svg(220, "Şematik küre: paraleller (enlem) ve meridyenler (boylam)",
    daire(160, 110, 95, "h") +
    [["70", "97,45 223,45"], ["110", "65,110 255,110"], ["p", "97,175 223,175"]].map(([, p]) => { const [a, b] = p.split(" ").map(x => x.split(",")); return cizgi(a[0], a[1], b[0], b[1]); }).join("") +
    `<ellipse cx="160" cy="110" rx="48" ry="95" class="zar"/>` + cizgi(160, 15, 160, 205, "egri2") +
    yazi(160, 11, "Kuzey Kutbu (90° K)", "kucuk") + ky(105, 105, "Ekvator 0°") + ky(160, 60, "paralel") +
    yazi(284, 90, "enlem:", "kucuk") + yazi(284, 104, "Ekvator'dan", "kucuk") + yazi(284, 118, "uzaklık", "kucuk") +
    yazi(38, 140, "boylam:", "kucuk") + yazi(38, 154, "0° meridyene", "kucuk") + yazi(38, 168, "uzaklık", "kucuk") +
    ky(181, 148, "0° (Greenwich)") + yazi(160, 217, "Güney Kutbu (90° G)", "kucuk"));

  const sekilProjeksiyon = svg(168, "Şematik: üç projeksiyon yöntemi ve bozulmanın en az olduğu yer",
    [0, 1, 2].map(i => daire(55 + i * 105, 68, 32, "h")).join("") +
    `<rect x="23" y="26" width="64" height="84" class="zar"/>` + cizgi(23, 68, 87, 68, "egri2") +
    `<polygon points="160,8 117,98 203,98" class="zar"/>` + cizgi(130, 50, 190, 50, "egri2") +
    cizgi(225, 36, 305, 36, "egri2") +
    [["Silindirik", "Ekvator"], ["Konik", "orta kuşak"], ["Düzlem", "kutuplar"]].map(([a, b], i) => yazi(55 + i * 105, 128, a) + yazi(55 + i * 105, 144, "az bozulma:", "kucuk") + yazi(55 + i * 105, 158, b, "kucuk")).join(""));

  const sekilIzohips = svg(212, "Şematik izohips: çizgiler sıksa eğim fazla, seyrekse eğim az",
    `<ellipse cx="150" cy="100" rx="135" ry="80" class="r2"/><ellipse cx="165" cy="98" rx="105" ry="64" class="r1"/><ellipse cx="185" cy="96" rx="72" ry="48" class="kt"/><ellipse cx="200" cy="94" rx="40" ry="30" class="r3"/>` +
    [[150, 100, 135, 80], [165, 98, 105, 64], [185, 96, 72, 48], [200, 94, 40, 30]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" class="zar"/>`).join("") +
    ky(30, 104, "0 m") + ky(75, 104, "100") + ky(125, 104, "200") + ky(200, 100, "▲ 300") +
    yazi(70, 196, "seyrek: az eğim", "kucuk") + ok(70, 184, 62, 140) + yazi(250, 196, "sık: çok eğim", "kucuk") + ok(262, 184, 262, 110));

  // Türkiye'nin şematik taslağı: x = 10 + (boylam-26)*15.8 · y = 20 + (42.2-enlem)*20.4
  const TR = "10,47 16,30 42,24 59,40 95,41 121,26 154,22 174,38 200,47 231,46 255,34 276,37 290,48 291,66 308,71 299,106 307,122 269,124 247,124 200,132 179,130 165,149 160,139 165,128 146,130 118,144 89,130 80,140 64,133 32,126 15,100 29,83 19,79 16,62 10,64";
  const sekilTurkiyeKonum = svg(188, "Şematik: Türkiye'nin mutlak konumu (36°–42° Kuzey, 26°–45° Doğu)",
    alan(TR, "r1") + cizgi(6, 24, 314, 24, "nokta") + cizgi(6, 146, 314, 146, "nokta") + cizgi(10, 16, 10, 160, "nokta") + cizgi(310, 16, 310, 160, "nokta") +
    yazi(290, 18, "42° K", "kucuk") + yazi(290, 160, "36° K", "kucuk") + yazi(28, 174, "26° D", "kucuk") + yazi(292, 174, "45° D", "kucuk") +
    ky(160, 90, "TÜRKİYE") + yazi(160, 14, "Karadeniz", "kucuk") + yazi(90, 166, "Akdeniz", "kucuk") + yazi(160, 185, "batı–doğu: 19 boylam = 76 dakika", "kucuk"));

  const sekilTurkiyeIklim = svg(250, "Şematik Türkiye iklim haritası (sınırlar kesin değildir, geçişler derecelidir)",
    alan(TR, "r1") +
    // Akdeniz iklimi: güney ve Ege kıyıları, Güney Marmara
    alan("15,100 29,83 19,79 16,62 32,64 52,62 46,74 52,88 45,100 56,116 82,122 118,128 146,116 172,120 186,124 179,130 165,149 160,139 165,128 146,130 118,144 89,130 80,140 64,133 32,126", "o") +
    // Akdeniz - Karadeniz geçişi: Trakya ve Marmara
    alan("10,47 16,30 42,24 59,40 78,41 76,58 52,62 32,64 16,62 10,64", "r3") +
    // Karadeniz iklimi: kuzey kıyı şeridi
    alan("59,40 95,41 121,26 154,22 174,38 200,47 231,46 255,34 276,37 270,53 232,62 196,63 168,56 150,42 122,45 96,60 62,57", "h") +
    // karasaldan sert karasala geçiş: kuzeydoğu ve güneydoğu ucu
    alan("232,62 270,53 276,37 290,48 291,66 308,71 299,106 276,98 268,80 236,82", "r0") + alan("299,106 307,122 280,123 276,112", "r0") +
    `<ellipse cx="54" cy="55" rx="17" ry="6" class="h"/>` +
    ky(150, 92, "KARASAL") + ky(215, 58, "Karadeniz") + yazi(150, 156, "Akdeniz") + ky(30, 48, "Geçiş") + ky(268, 72, "Sert k.") +
    cizgi(150, 143, 150, 126) +
    [["h", "Karadeniz: kuzey kıyıları, her mevsim yağışlı"], ["o", "Akdeniz: Akdeniz ve Ege kıyıları"], ["r1", "Karasal: İç, Doğu, Güneydoğu Anadolu"], ["r0", "Sert karasala geçiş: Erzurum–Kars çevresi"], ["r3", "Akdeniz–Karadeniz geçişi: Marmara"]]
      .map(([c, t], i) => `<rect x="14" y="${164 + i * 17}" width="14" height="11" rx="2" class="${c}"/>` + `<text x="34" y="${174 + i * 17}" class="sol kucuk">${t}</text>`).join(""));

  const IKLIM_SATIR = [
    ["70–90°", ["Kutup iklimi", "kt", 3]],
    ["60–70°", ["Tundra (kutup altı)", "h", 3]],
    ["50–60°", ["Okyanusal", "r2", 1], ["Sert karasal", "r0", 2]],
    ["40–50°", ["Okyanusal", "r2", 1], ["Karasal / step", "r1", 2]],
    ["30–40°", ["Akdeniz", "o", 1], ["Step – çöl", "r1", 1], ["Muson*", "h", 1]],
    ["20–30°", ["Çöl", "r1", 2], ["Muson*", "h", 1]],
    ["10–20°", ["Savan", "r3", 2], ["Muson*", "h", 1]],
    ["0–10°", ["Ekvatoral", "r2", 3]]
  ];
  const sekilKusak = svg(276, "Şematik kıta (Kuzey Yarım Küre): hangi enlemde, hangi kıyıda hangi iklim?",
    yazi(95, 12, "Batı kıyı", "kucuk") + yazi(181, 12, "İç kesim", "kucuk") + yazi(267, 12, "Doğu kıyı", "kucuk") +
    IKLIM_SATIR.map(([enlem, ...hucre], i) => {
      let x = 52; const y = 18 + i * 29;
      return yazi(26, y + 18, enlem, "kucuk") + hucre.map(([t, c, en]) => { const w = en * 86; const h = `<rect x="${x}" y="${y}" width="${w - 2}" height="27" rx="4" class="${c}"/>` + ky(x + w / 2, y + 17, t); x += w; return h; }).join("");
    }).join("") +
    yazi(160, 262, "*Muson: Güney ve Güneydoğu Asya gibi yerlerde.", "kucuk") + yazi(160, 274, "Yüksek dağ iklimi: her enlemde çok yüksek yerler.", "kucuk"));

  const sekilDunyaYer = svg(196, "Şematik dünya: iklimlerden örnek yerler (ölçekli harita değildir)",
    alan("14,26 84,20 100,42 78,66 66,86 50,70 30,56", "kt") + alan("72,94 104,102 112,124 90,168 80,172 70,120", "kt") +
    alan("140,30 176,24 172,52 142,58", "kt") + alan("140,68 180,66 198,92 178,108 170,150 156,148 150,104 134,86", "kt") +
    alan("178,22 300,22 308,48 280,66 262,96 248,78 232,104 220,78 194,70 176,52", "kt") + alan("258,128 298,124 306,148 280,156 260,148", "kt") +
    cizgi(6, 101, 314, 101, "nokta") + yazi(24, 98, "Ekvator", "kucuk") +
    [[88, 112, 1], [164, 100, 1], [276, 104, 1], [162, 74, 2], [202, 70, 2], [282, 138, 2], [38, 55, 3], [154, 62, 3], [82, 164, 3], [146, 40, 4], [236, 74, 5], [240, 32, 6], [56, 34, 6]]
      .map(([x, y, n]) => daire(x, y, 8, ["r2", "r1", "o", "h", "r3", "r0"][n - 1]) + ky(x, y + 4, n)).join("") +
    ["1 Ekvatoral", "2 Çöl", "3 Akdeniz", "4 Okyanusal", "5 Muson", "6 Sert karasal"].map((t, i) => yazi(55 + (i % 3) * 105, 180 + Math.floor(i / 3) * 14, t, "kucuk")).join(""));

  const sekilKatman = svg(232, "Atmosferin katmanları (şematik; yerden yukarıya doğru)",
    [["Ekzosfer", "uzaya geçiş; üst sınır belirsiz", "kt"], ["Termosfer", "kutup ışıkları, iletişim", "r3"], ["Mezosfer", "gök taşları burada parçalanır", "r0"], ["Stratosfer", "ozon tabakası, jet uçakları", "r2"], ["Troposfer", "hava olayları, su buharı", "h"]]
      .map(([ad, ne, c], i) => { const y = 4 + i * 42; return `<rect x="10" y="${y}" width="290" height="40" rx="5" class="${c}"/>` + yazi(155, y + 17, ad, "koyu") + ky(155, y + 32, ne); }).join("") +
    cizgi(10, 219, 300, 219) + yazi(155, 230, "yeryüzü", "kucuk"));

  const sekilMevsim = svg(150, "Eksen eğikliği ve 21 Haziran (şematik): kuzey yarım küre Güneş'e dönük",
    daire(40, 70, 30, "r1") + ky(40, 74, "Güneş") + ok(78, 55, 170, 55) + ok(78, 70, 170, 70) + ok(78, 85, 170, 85) +
    daire(230, 75, 52, "h") + cizgi(251, 11, 209, 139, "egri2") + cizgi(181, 55, 279, 95) +
    ky(222, 52, "Kuzey: yaz") + ky(236, 108, "Güney: kış") + yazi(286, 22, "23° 27′", "kucuk") + yazi(296, 112, "Ekvator", "kucuk") + yazi(100, 40, "güneş ışınları", "kucuk"));

  const sekilBasinc = svg(262, "Sürekli basınç kuşakları ve rüzgârlar (şematik; sapmalar oklarda basit gösterildi)",
    [["90° TYB · yüksek (soğuk, kuru)", "kt"], ["60° DAB · alçak (yağışlı)", "h"], ["30° DYB · yüksek (kurak)", "r1"], ["0° TAB · alçak (yağışlı)", "r2"], ["30° DYB · yüksek (kurak)", "r1"], ["60° DAB · alçak (yağışlı)", "h"], ["90° TYB · yüksek (soğuk, kuru)", "kt"]]
      .map(([t, c], i) => `<rect x="10" y="${4 + i * 40}" width="300" height="18" rx="4" class="${c}"/>` + ky(160, 17 + i * 40, t)).join("") +
    [["Kutup rüzgârı", 24, 40], ["Batı rüzgârı", 80, 64], ["Alize", 104, 120], ["Alize", 160, 144], ["Batı rüzgârı", 184, 200], ["Kutup rüzgârı", 240, 224]]
      .map(([t, a, b]) => ok(70, a, 70, b) + yazi(160, (a + b) / 2 + 4, t)).join(""));

  const sekilMeltem = svg(150, "Deniz ve kara meltemi (şematik)",
    [0, 160].map((x, i) => `<rect x="${x + 6}" y="96" width="70" height="26" class="h"/><rect x="${x + 76}" y="96" width="72" height="26" class="r1"/>` +
      ky(x + 41, 113, "deniz") + ky(x + 112, 113, "kara") + yazi(x + 41, 88, i ? "alçak" : "yüksek", "kucuk") + yazi(x + 112, 88, i ? "yüksek" : "alçak", "kucuk") +
      (i ? ok(x + 118, 62, x + 36, 62) : ok(x + 36, 62, x + 118, 62)) + yazi(x + 77, 24, i ? "GECE" : "GÜNDÜZ") + yazi(x + 77, 46, i ? "kara meltemi" : "deniz meltemi", "kucuk") +
      yazi(x + 77, 142, i ? "karadan denize" : "denizden karaya", "kucuk")).join(""));

  const bulut = (x, y) => daire(x, y, 10, "kt") + daire(x + 12, y - 4, 12, "kt") + daire(x + 25, y, 10, "kt");
  const sekilYagisTur = svg(152, "Üç yağış oluşum şekli (şematik)",
    cizgi(6, 122, 314, 122) +
    ok(45, 116, 45, 56) + ok(66, 116, 66, 56) + bulut(42, 36) +
    alan("150,122 185,60 214,122", "r2") + ok(116, 112, 168, 66) + bulut(148, 36) +
    alan("222,122 312,122 312,62", "h") + ky(290, 112, "soğuk") + ok(222, 110, 278, 66) + yazi(232, 76, "sıcak", "kucuk") + bulut(262, 36) +
    yazi(52, 138, "Yükselim") + yazi(52, 150, "ısınıp yükselme", "kucuk") + yazi(162, 138, "Yamaç") + yazi(162, 150, "dağa çarpma", "kucuk") + yazi(266, 138, "Cephe") + yazi(266, 150, "iki hava karşılaşır", "kucuk"));

  const sekilSera = svg(176, "Sera etkisi (şematik)",
    daire(36, 30, 20, "r1") + `<rect x="0" y="66" width="320" height="30" class="r0"/>` + ky(160, 85, "sera gazları: CO₂, su buharı, metan") +
    `<rect x="0" y="150" width="320" height="24" class="r2"/>` + ky(160, 166, "yeryüzü ısınır ve ısı yayar") +
    ok(30, 52, 46, 148) + ok(170, 148, 170, 98) + ok(230, 98, 230, 148) + ok(285, 66, 285, 20) +
    yazi(120, 36, "Güneş ışını girer", "kucuk") + yazi(232, 44, "az ısı uzaya kaçar", "kucuk") + yazi(272, 126, "geri döner", "kucuk"));

  // =====================================================================
  // 2. TEMA
  // c6 · Harita, harita elemanları ve ölçek
  // =====================================================================
  const ELEMAN = [["Haritanın konusunu ve gösterdiği yeri belirtir", "başlık"], ["Renk ve sembollerin anlamını gösterir", "lejant"], ["Küçültme oranını gösterir", "ölçek"], ["Haritada yönleri gösterir", "yön oku"], ["Paralel ve meridyenlerle yer belirtir", "coğrafi koordinatlar"], ["Haritayı kenardan sınırlar", "çerçeve"]];
  const HTUR = [["Fiziki harita", "genel harita"], ["Siyasi harita", "genel harita"], ["Topoğrafya haritası", "genel harita"], ["Nüfus haritası", "tematik harita"], ["İklim haritası", "tematik harita"], ["Toprak haritası", "tematik harita"], ["Ulaşım haritası", "tematik harita"]];

  const c6 = {
    id: "c6", ad: "Harita, Harita Elemanları ve Ölçek", sayfa: "35-36, 42-44",
    anlatim: `
<p><b>Harita</b>, Dünya'nın (ya da Ay, Mars gibi bir gök cisminin) tamamının veya bir bölümünün <b>kuş bakışı</b> görünümle, <b>belli bir oranda küçültülerek düzleme</b> çizilmesidir.</p>
<h3>Bir çizim ne zaman harita sayılır?</h3>
<ul>
<li><b>Kuş bakışı</b> (tam tepeden, dik açıyla) çizilmeli.</li>
<li><b>Ölçekli</b> olmalı. Ölçeksiz kabataslak çizime <b>kroki</b> denir; krokide uzunluk ve alan hesaplanamaz.</li>
<li><b>Düzleme</b> aktarılmalı (kâğıt, kabartma yüzey ya da ekran).</li>
</ul>
<h3>Harita elemanları</h3>
<p>Harita okumak, haritanın sembol dilini çözmektir. Başlıca elemanlar: <b>başlık, çerçeve, coğrafi koordinatlar, lejant (harita işaretleri), yön oku, ölçek</b>.</p>
${sekilElemanlar}
<h3>Harita türleri (kullanım amacına göre)</h3>
${tablo(["Genel haritalar", "Tematik haritalar (tek konu)"], [["Fiziki, siyasi, topoğrafya", "Jeoloji, jeomorfoloji, iklim, toprak, bitki örtüsü, nüfus, ulaşım, turizm, ekonomi"]])}
<h3>Ölçek</h3>
<p>Gerçek uzunlukların haritaya aktarılırken küçültülme oranıdır. İki türü vardır:</p>
<ul>
<li><b>Kesir ölçek:</b> 1/100.000 gibi. Pay her zaman 1'dir, birim cm'dir. 1/100.000 ölçekte haritadaki 1 cm, gerçekte 100.000 cm = <b>1 km</b> eder.</li>
<li><b>Çizgi ölçek:</b> Bölmelere ayrılmış bir çizgiyle gösterilir. Harita büyütülüp küçültülünce çizgi de aynı oranda değiştiği için doğru kalır; bu yüzden daha çok tercih edilir.</li>
</ul>
<p><b>Hesap (ek bilgi):</b> Gerçek uzunluk = haritadaki uzunluk × ölçeğin paydası. Örnek: 1/500.000 ölçekli haritada 4 cm → 4 × 500.000 = 2.000.000 cm = <b>20 km</b> (cm'yi km yapmak için 100.000'e böl).</p>
<h3>Büyük ölçek – küçük ölçek</h3>
${tablo(["Özellik", "Büyük ölçekli", "Küçük ölçekli"], [["Payda", "küçük (1/25.000)", "büyük (1/5.000.000)"], ["Küçültme", "az", "çok"], ["Gösterdiği alan", "dar", "geniş"], ["Ayrıntı", "fazla", "az"]])}
<p>Dijital haritalarda (ör. Harita Genel Müdürlüğünün <b>HGM Küre</b> uygulaması) uzunluk ve alan kolayca ölçülebilir.</p>
${karistirma(["<b>Büyük ölçek</b> = büyük alan DEĞİL; dar alan, çok ayrıntı.", "<b>Kroki</b> ölçeksizdir, harita ölçeklidir.", "<b>Lejant</b> işaretleri açıklar; <b>başlık</b> konuyu söyler."])}
${ozet(["Harita: kuş bakışı + ölçek + düzlem.", "Elemanlar: başlık, çerçeve, koordinat, lejant, yön oku, ölçek.", "Genel ve tematik haritalar.", "Ölçek: kesir ve çizgi."])}`,
    basit: `<p>Odanı tavandan çektiğin bir fotoğraf düşün: her şeyi <b>tepeden</b> görürsün. Harita da böyledir, ama çok <b>küçültülmüş</b> ve sembollerle çizilmiş.</p>
<p>“1 cm = 1 km” demek ölçektir. Yakınlaştırınca (büyük ölçek) evleri görürsün ama az yer görürsün; uzaklaştırınca (küçük ölçek) bütün ülkeyi görürsün ama evler kaybolur.</p>`,
    maddeler: ["Haritanın tanımını yaptım", "Kroki ile haritanın farkını söyledim", "Harita elemanlarını saydım", "Genel ve tematik haritaya örnek verdim", "Ölçekle gerçek uzunluk hesapladım", "Büyük ve küçük ölçeği karşılaştırdım"],
    sorular: [
      S(1, "Ölçek kullanılmadan yapılan kabataslak çizime ne denir?", ["Kroki", "Harita", "Plan", "Profil"], "Ölçeksiz çizim krokidir."),
      S(1, "Harita üzerindeki işaretlerin anlamını gösteren bölüm hangisidir?", ["Lejant", "Başlık", "Çerçeve", "Yön oku"], "Lejant = harita işaretleri."),
      S(1, "Haritada küçültme oranını gösteren eleman hangisidir?", ["Ölçek", "Lejant", "Başlık", "Koordinat"], "Ölçek küçültme oranıdır."),
      S(1, "Haritalar hangi görünümle çizilir?", ["Kuş bakışı", "Yandan", "Alttan", "Eğik"], "Tam tepeden, kuş bakışı."),
      S(1, "Aşağıdakilerden hangisi tematik haritadır?", ["Nüfus haritası", "Fiziki harita", "Siyasi harita", "Topoğrafya haritası"], "Nüfus haritası tek bir konuyu gösterir."),
      S(1, "Aşağıdakilerden hangisi genel haritadır?", ["Siyasi harita", "Toprak haritası", "Turizm haritası", "İklim haritası"], "Fiziki, siyasi ve topoğrafya haritaları genel haritadır."),
      S(2, "Bir çizimin harita sayılması için aşağıdakilerden hangisi gerekli değildir?", ["Renkli olması", "Ölçekli olması", "Kuş bakışı çizilmesi", "Düzleme aktarılması"], "Renk şart değildir."),
      S(2, "1/100.000 ölçekli haritada 1 cm gerçekte ne kadardır?", ["1 km", "10 km", "100 m", "100 km"], "100.000 cm = 1 km."),
      S(2, "1/500.000 ölçekli haritada 4 cm ölçülen yol gerçekte kaç km'dir?", ["20 km", "2 km", "200 km", "8 km"], "4 × 500.000 = 2.000.000 cm = 20 km."),
      S(2, "Harita büyütülüp küçültüldüğünde de doğru kalan ölçek türü hangisidir?", ["Çizgi ölçek", "Kesir ölçek", "Yazılı ölçek", "Hiçbiri"], "Çizgi de haritayla birlikte büyür ya da küçülür."),
      S(2, "Kesir ölçekte pay her zaman kaçtır?", ["1", "10", "100", "Paydaya eşit"], "Pay 1'dir; payda küçültmeyi gösterir."),
      S(2, "Küçük ölçekli haritanın özelliği hangisidir?", ["Geniş alanı az ayrıntıyla gösterir", "Dar alanı çok ayrıntıyla gösterir", "Küçültme oranı azdır", "Paydası küçüktür"], "Küçük ölçek: çok küçültme, geniş alan."),
      S(2, "Bir mahalledeki binaları ayrıntılı göstermek için hangi harita uygundur?", ["Büyük ölçekli", "Küçük ölçekli", "Dünya siyasi haritası", "Ölçeksiz harita"], "Ayrıntı için büyük ölçek."),
      S(3, "Aşağıdaki ölçeklerden hangisiyle çizilen harita en fazla ayrıntıyı gösterir?", ["1/10.000", "1/100.000", "1/500.000", "1/2.000.000"], "Paydası en küçük olan en büyük ölçeklidir."),
      S(3, "1/200.000 ölçekli haritada arası gerçekte 30 km olan iki yer kaç cm görünür?", ["15 cm", "6 cm", "60 cm", "1,5 cm"], "30 km = 3.000.000 cm; 3.000.000 / 200.000 = 15 cm."),
      S(3, "Aynı büyüklükte kâğıda çizilen Türkiye haritası ile bir ilçe haritası için hangisi doğrudur?", ["İlçe haritasının ölçeği daha büyüktür", "Türkiye haritasında ayrıntı daha fazladır", "İlçe haritasında küçültme daha fazladır", "İkisinin ölçeği aynıdır"], "Dar alan aynı kâğıda daha az küçültülür: büyük ölçek.")
    ],
    acik: [
      A("Bir haritada bulunması gereken elemanları ve her birinin görevini yazınız.", ["Başlık: konu ve yer", "Lejant: işaretlerin anlamı", "Ölçek: küçültme oranı", "Yön oku, koordinat ve çerçeve"]),
      A("Büyük ölçekli ve küçük ölçekli haritaları karşılaştırınız.", ["Payda farkı", "Küçültme oranı", "Gösterilen alan", "Ayrıntı miktarı"]),
      A("Harita ile kroki arasındaki farkları açıklayınız.", ["Harita ölçeklidir", "Kroki kabataslaktır", "Krokide uzunluk/alan hesaplanamaz", "Haritada kuş bakışı görünüm"])
    ],
    uret: uretici("c6", [1, ELEMAN, a => `“${a}” görevi hangi harita elemanınındır?`], [1, HTUR]),
    kartlar: [["Kuş bakışı, ölçekli, düzleme çizim", "harita"], ["Ölçeksiz kabataslak çizim", "kroki"], ["İşaretlerin açıklandığı bölüm", "lejant"], ["Küçültme oranı", "ölçek"], ["Grafikle gösterilen ölçek", "çizgi ölçek"], ["Pay ve paydayla gösterilen ölçek", "kesir ölçek"], ["Tek konuyu gösteren harita", "tematik harita"], ["Ayrıntısı fazla, alanı dar harita", "büyük ölçekli harita"], ["Geniş alanı az ayrıntıyla gösteren", "küçük ölçekli harita"]]
  };

  // =====================================================================
  // c7 · Koordinatlar, saat ve projeksiyon
  // =====================================================================
  const ZAMAN = [["Bir yerde Güneş'in en yükseğe çıktığı anı 12.00 sayan saat", "yerel saat"], ["Ülkede ortak kullanılan saat", "ulusal saat"], ["Dünya'nın 15'er derecelik 24 parçası", "saat dilimleri"], ["180° meridyeni boyunca uzanan zikzaklı çizgi", "tarih değiştirme çizgisi"]];

  const c7 = {
    id: "c7", ad: "Koordinat Sistemi, Saat ve Projeksiyon", sayfa: "37-41",
    anlatim: `
<p>Dünya'daki bir noktanın yerini kesin söylemek için <b>coğrafi koordinat sistemi</b> kullanılır. İki başlangıç çizgisi vardır: <b>Ekvator</b> ve <b>başlangıç meridyeni (0°)</b>.</p>
<h3>Enlem ve boylam</h3>
<ul>
<li><b>Enlem:</b> Bir noktanın <b>Ekvator'a</b> olan uzaklığının açı değeridir (Kuzey ya da Güney).</li>
<li><b>Boylam:</b> Bir noktanın <b>başlangıç meridyenine</b> olan uzaklığının açı değeridir (Doğu ya da Batı).</li>
<li>Birimler: derece (°), dakika (′), saniye (″). Örnek: Çanakkale Şehitler Abidesi 40° 03′ Kuzey, 26° 13′ Doğu.</li>
</ul>
${sekilKoordinat}
<p><b>Ek bilgi:</b> Ekvator'dan kutuplara 90'ar paralel, toplam 360 meridyen vardır. İki paralel arası yaklaşık 111 km'dir.</p>
<p>Koordinatlar bugün <b>GPS</b> ile ulaşım, sağlık, mühendislik, havacılık gibi pek çok alanda kullanılır.</p>
<h3>Saat</h3>
<ul>
<li><b>Yerel saat:</b> Güneş'in gökyüzünde en yükseğe çıktığı an öğle (12.00) sayılır. Namaz, iftar, sahur vakitleri buna göre belirlenir.</li>
<li><b>Ulusal (ortak) saat:</b> Karışıklık olmasın diye ülkede seçilen meridyenin saati kullanılır. Türkiye <b>45° Doğu</b> meridyenini esas alır ve <b>+3.</b> saat dilimindedir.</li>
<li><b>Saat dilimleri:</b> Dünya 15'er derecelik <b>24 dilime</b> ayrılmıştır. Doğu yarım küredekiler +1, +2…; batıdakiler −1, −2… diye gösterilir. Sınırlar ülke sınırlarına göre zikzaklıdır.</li>
<li>Kanada, ABD, Rusya, Avustralya gibi doğu–batı yönünde geniş ülkeler birden fazla ortak saat kullanır.</li>
<li><b>Tarih değiştirme çizgisi:</b> 180° meridyeni. Batısında (Doğu Yarım Küre) tarih bir gün ileride, doğusunda (Batı Yarım Küre) bir gün geridedir.</li>
</ul>
<p><b>Ek bilgi:</b> Dünya batıdan doğuya döndüğü için <b>doğuda saat ileridir</b>. 1 boylam = 4 dakika, 15 boylam = 1 saat.</p>
<h3>Projeksiyon yöntemleri</h3>
<p>Küre şeklindeki Dünya düz kâğıda aktarılırken <b>şekil ve alan bozulmaları</b> olur. Bunu azaltmak için kullanılan yöntemlere <b>projeksiyon</b> denir.</p>
${sekilProjeksiyon}
${tablo(["Yöntem", "Az bozulma", "Bozulma artar"], [["Silindirik", "Ekvator çevresi", "kutuplara doğru"], ["Konik", "orta kuşak", "Ekvator'a ve kutuplara doğru"], ["Düzlem", "kutup çevresi", "Ekvator'a doğru"]])}
${karistirma(["<b>Enlem</b> Ekvator'a, <b>boylam</b> 0° meridyenine göredir.", "<b>Yerel saat</b> her meridyende farklıdır; <b>ulusal saat</b> ülkede aynıdır."])}
${ozet(["Koordinat = enlem + boylam.", "Türkiye ortak saati: 45° D, +3.", "24 saat dilimi; 180° tarih değiştirme çizgisi.", "Silindirik: Ekvator, konik: orta kuşak, düzlem: kutup."])}`,
    basit: `<p>Sinema biletindeki “sıra ve koltuk” gibi: <b>enlem</b> kaçıncı sıra (Ekvator'dan ne kadar yukarı/aşağı), <b>boylam</b> kaçıncı koltuk (0° çizgisinden ne kadar sağa/sola).</p>
<p>Portakal kabuğunu yırtmadan masaya düzleştiremezsin. Haritacılar da Dünya'yı düzleştirirken bir yerleri <b>bozmak zorunda</b>; projeksiyon “nereyi az bozayım” seçimidir.</p>`,
    maddeler: ["Enlem ve boylamı tanımladım", "Yerel saat ile ulusal saati ayırdım", "Saat dilimlerini ve tarih değiştirme çizgisini anlattım", "Boylam farkından saat farkı hesapladım", "Üç projeksiyonu karşılaştırdım"],
    sorular: [
      S(1, "Bir noktanın Ekvator'a uzaklığının açı değerine ne denir?", ["Enlem", "Boylam", "Ölçek", "Yükselti"], "Ekvator'a göre olan enlemdir."),
      S(1, "Bir noktanın başlangıç meridyenine uzaklığının açı değeri nedir?", ["Boylam", "Enlem", "Eğim", "Bakı"], "0° meridyenine göre olan boylamdır."),
      S(1, "Türkiye'nin ortak saat meridyeni hangisidir?", ["45° Doğu", "30° Doğu", "26° Doğu", "0°"], "45° D, yani +3. saat dilimi."),
      S(1, "Dünya kaç saat dilimine ayrılmıştır?", ["24", "12", "15", "360"], "15'er derecelik 24 dilim."),
      S(1, "Tarih değiştirme çizgisi hangi meridyen çevresindedir?", ["180°", "0°", "90°", "45°"], "Başlangıç meridyeninin tam karşısı."),
      S(1, "Küre biçimindeki Dünya'yı düzleme aktarma yöntemlerine ne denir?", ["Projeksiyon", "Ölçek", "Lejant", "Profil"], "Projeksiyon yöntemleri."),
      S(2, "Ekvator çevresinde bozulmanın en az olduğu projeksiyon hangisidir?", ["Silindirik", "Konik", "Düzlem", "Hiçbiri"], "Silindir, küreye Ekvator boyunca değer."),
      S(2, "Orta kuşaktaki bir ülkeyi en az bozulmayla göstermek için hangisi seçilmeli?", ["Konik projeksiyon", "Silindirik projeksiyon", "Düzlem projeksiyon", "Kroki"], "Konik orta enlemlerde iyidir."),
      S(2, "Grönland ya da Antarktika gibi kutup çevresi için hangisi daha uygundur?", ["Düzlem projeksiyon", "Silindirik projeksiyon", "Çizgi ölçek", "Koroplet"], "Düzlem, kutba değer; orada bozulma azdır."),
      S(2, "Saat dilimleri kaçar derecelik aralıklarla oluşturulmuştur?", ["15°", "4°", "10°", "30°"], "360 / 24 = 15."),
      S(2, "Aşağıdakilerden hangisi yerel saate göre belirlenir?", ["İftar vakti", "Uçak bileti saati", "Banka açılışı", "Televizyon yayını"], "Namaz, iftar, sahur yerel saate bağlıdır."),
      S(2, "Aşağıdaki ülkelerden hangisi birden fazla ortak saat kullanır?", ["Kanada", "Türkiye", "Yunanistan", "Bulgaristan"], "Doğu–batı yönünde çok geniştir."),
      S(3, "Aralarında 30° boylam farkı olan iki yerin yerel saat farkı kaçtır?", ["2 saat", "30 dakika", "1 saat", "4 saat"], "30 × 4 = 120 dakika."),
      S(3, "30° Doğu'da yerel saat 12.00 iken 45° Doğu'da kaçtır?", ["13.00", "11.00", "12.15", "14.00"], "15° doğuda 1 saat ileri."),
      S(3, "40° K, 30° D koordinatındaki yer için hangisi doğrudur?", ["Kuzey ve Doğu yarım küredir", "Güney ve Doğu yarım küredir", "Kuzey ve Batı yarım küredir", "Ekvator üzerindedir"], "K = kuzey, D = doğu."),
      S(3, "Silindirik projeksiyonla çizilen haritada Grönland'ın olduğundan büyük görünmesinin nedeni nedir?", ["Kutuplara doğru alan bozulmasının artması", "Ölçeğin olmaması", "Grönland'ın Ekvator'da olması", "Lejantın yanlış olması"], "Bozulma kutuplara doğru artar.")
    ],
    acik: [
      A("Enlem ve boylam kavramlarını örnek bir koordinatla açıklayınız.", ["Enlem Ekvator'a göre", "Boylam 0° meridyenine göre", "Yön harfleri (K/G, D/B)", "Örnek koordinat"]),
      A("Ülkelerin neden ortak saat ve saat dilimi kullandığını açıklayınız.", ["Yerel saatler farklıdır", "Ulaşım, bankacılık, iletişimde karışıklık", "15°'lik 24 dilim", "Türkiye: 45° D, +3"]),
      A("Üç projeksiyon yöntemini, hangi bölgeler için uygun olduklarıyla karşılaştırınız.", ["Silindirik: Ekvator", "Konik: orta kuşak", "Düzlem: kutup", "Bozulmanın nedeni: küre düzleme aktarılıyor"])
    ],
    uret: uretici("c7", [1, ZAMAN, a => `“${a}” hangisidir?`]),
    kartlar: [["Ekvator'a açısal uzaklık", "enlem"], ["0° meridyenine açısal uzaklık", "boylam"], ["Türkiye'nin ortak saat meridyeni", "45° Doğu"], ["Saat dilimi sayısı", "24"], ["180° meridyeni", "tarih değiştirme çizgisi"], ["Ekvator için uygun projeksiyon", "silindirik"], ["Orta kuşak için uygun projeksiyon", "konik"], ["Kutuplar için uygun projeksiyon", "düzlem"], ["1 boylam farkı (ek bilgi)", "4 dakika"]]
  };

  // =====================================================================
  // c8 · Haritalama teknikleri ve yer şekillerinin gösterimi
  // =====================================================================
  const TEKNIK = [["Dünyadaki iklim türlerinin renklerle dağılışı", "korokromatik"], ["İllere göre mısır üretiminin renk tonlarıyla gösterimi", "koroplet"], ["Eş sıcaklık eğrileriyle sıcaklık dağılışı", "izoplet / izometrik"], ["Bir noktanın 1 milyon kişiyi gösterdiği harita", "noktalama"], ["Üretim miktarına göre büyüyen daireler", "oransal sembol"], ["Göç yollarının yön ve miktarını gösteren oklar", "akış"], ["İl alanlarının nüfusa göre büyütülüp küçültülmesi", "kartogram"]];
  const IZO = [["İzohips", "eş yükselti"], ["İzobat", "eş derinlik"], ["İzoterm", "eş sıcaklık"], ["İzobar", "eş basınç"], ["İzoseist", "eş sismik (deprem şiddeti)"]];

  const c8 = {
    id: "c8", ad: "Haritalama Teknikleri ve Yer Şekilleri", sayfa: "45-55",
    anlatim: `
<p>Haritada her şey üç sembol türüyle gösterilir: <b>nokta</b> (zirve, kuyu, şehir), <b>çizgi</b> (sınır, yol, akarsu, fay), <b>alan</b> (ülke, göl, orman).</p>
<h3>7 haritalama tekniği</h3>
${tablo(["Teknik", "Nasıl gösterir?", "Örnek"], [
      ["Korokromatik", "farklı renk/desen; miktar belirtmez", "iklim türleri, büyükşehirler"],
      ["Koroplet", "sınırlar (il, ülke) miktara göre ton ton boyanır", "illere göre mısır üretimi"],
      ["İzoplet / izometrik", "eşit değerleri birleştiren eğriler", "sıcaklık, yükselti"],
      ["Noktalama", "her nokta belli bir miktar", "nüfus dağılışı"],
      ["Oransal sembol", "değere göre büyüyen sembol", "sulanan alan daireleri"],
      ["Akış", "hareketin yönü ve miktarı (oklar)", "göç, ticaret, savaş"],
      ["Kartogram", "alanın kendisi veriye göre büyür/küçülür", "nüfusa göre il büyüklükleri"]])}
<p><b>Tarihten örnek:</b> 1854'te Londra'da Dr. John Snow, kolera ölümlerini haritada noktalarla işaretledi; vakaların bir su pompasının çevresinde toplandığını gördü. Pompa kapatılınca salgın sona erdi.</p>
<p><b>Eş değer eğrileri:</b> izohips (yükselti), izobat (derinlik), izoterm (sıcaklık), izobar (basınç), izoseist (deprem şiddeti).</p>
<h3>Yükselti ve yer şekilleri nasıl gösterilir?</h3>
<p><b>1. Renklendirme:</b> Yükselti arttıkça yeşil → sarı → turuncu → kahverengi. Denizde mavi koyulaştıkça derinlik artar.</p>
<p><b>2. İzohips (eş yükselti):</b> Yükseltisi aynı noktaları birleştiren iç içe kapalı eğrilerdir. Bu haritalara <b>topoğrafya haritası</b> denir.</p>
${sekilIzohips}
<ul>
<li>Eğriler birbirini kesmez (falez, şelale gibi dik yerlerde üst üste gelebilir).</li>
<li>Aynı eğri üzerindeki her nokta aynı yükseltidedir; bir haritada iki eğri arasındaki yükselti farkı hep aynıdır.</li>
<li>Kıyı çizgisi <b>0 m</b> eğrisidir.</li>
<li>Eğriler <b>sık</b> ise eğim fazla, <b>seyrek</b> ise azdır.</li>
<li>En içteki halka en yüksek yeri gösterir (çukurlarda tersi).</li>
</ul>
<p>İki nokta arasındaki arazinin yandan görünüşünü veren grafiğe <b>profil</b> denir (yol yapımı, hafriyat hesabı gibi işlerde kullanılır).</p>
<p><b>Yer şekilleri:</b> <b>zirve</b> en yüksek nokta, <b>sırt</b> iki yamacın birleştiği yüksek hat, <b>boyun</b> iki tepe arasındaki alçak yer, <b>vadi</b> akarsu/buzulun açtığı eğimli oluk, <b>çanak</b> çevresi yüksek çukur, <b>delta</b> akarsu alüvyonuyla denize doğru çıkan ova, <b>falez</b> dalgaların oyduğu dik kıyı.</p>
<p><b>3. Kabartma:</b> Üç boyutlu maket harita; anlaşılması kolaydır, görme engellilerin öğrenmesine de yardım eder.</p>
${karistirma(["<b>Koroplet</b> miktarı ton ile gösterir; <b>korokromatik</b> yalnızca tür/yayılış gösterir.", "<b>İzobat</b> derinlik, <b>izobar</b> basınç."])}
${ozet(["Semboller: nokta, çizgi, alan.", "7 teknik: korokromatik, koroplet, izoplet, noktalama, oransal sembol, akış, kartogram.", "Yer şekli: renklendirme, izohips, kabartma."])}`,
    basit: `<p>Haritacı “Neyi anlatacağım?” diye sorar. <b>Tür</b> ise boyar (korokromatik), <b>ne kadar</b> ise ton verir (koroplet) ya da daire büyütür, <b>nereden nereye</b> ise ok çizer (akış).</p>
<p>İzohips için bir tepeyi suya batır: su her yükseldiğinde tepede bir çizgi kalır. Tepeden bakınca iç içe halkalar görürsün.</p>`,
    maddeler: ["Nokta, çizgi, alan sembollerine örnek verdim", "Yedi haritalama tekniğini ayırt ettim", "İzohipsin özelliklerini saydım", "İzohipsten eğim yorumu yaptım", "Başlıca yer şekillerini tanımladım"],
    sorular: [
      S(1, "Yükseltileri aynı olan noktaları birleştiren eğriye ne denir?", ["İzohips", "İzoterm", "İzobar", "İzobat"], "Eş yükselti = izohips."),
      S(1, "Akarsu haritada genellikle hangi sembol türüyle gösterilir?", ["Çizgi", "Nokta", "Alan", "Daire"], "Akarsu, yol, sınır çizgiyle gösterilir."),
      S(1, "Kıyı çizgisi hangi izohipstir?", ["0 m", "10 m", "100 m", "−10 m"], "Deniz seviyesi 0 m."),
      S(1, "Renklendirme yönteminde en alçak kara alanları hangi renktedir?", ["Yeşil", "Kahverengi", "Turuncu", "Mavi"], "Yeşil alçak, kahverengi yüksek."),
      S(1, "Göç hareketlerini yön ve miktarıyla göstermek için hangisi uygundur?", ["Akış haritası", "Korokromatik harita", "İzoplet harita", "Kabartma harita"], "Hareket akış haritasıyla gösterilir."),
      S(2, "İllere göre nüfus yoğunluğunu renk tonlarıyla gösteren teknik hangisidir?", ["Koroplet", "Korokromatik", "Akış", "Noktalama"], "Sınırlar miktara göre tonlanır."),
      S(2, "Miktar ya da yoğunluk belirtmeden yalnızca yayılış alanlarını gösteren teknik hangisidir?", ["Korokromatik", "Koroplet", "Oransal sembol", "Kartogram"], "Korokromatik renk/desenle yayılış gösterir."),
      S(2, "Alanların istatistiksel veriye göre büyütülüp küçültüldüğü harita hangisidir?", ["Kartogram", "Koroplet", "Noktalama", "İzoplet"], "Kartogramda alan veriye göre boyutlanır."),
      S(2, "Dr. John Snow kolera haritasında hangi yöntemden yararlandı?", ["Noktalama", "Akış", "Kartogram", "İzohips"], "Her nokta bir ölümü gösterdi."),
      S(2, "İzohipslerin sıklaştığı yerde ne söylenebilir?", ["Eğim fazladır", "Eğim azdır", "Yükselti sıfırdır", "Orada deniz vardır"], "Sık eğri = dik yamaç."),
      S(2, "İki tepe arasında kalan alçak yere ne denir?", ["Boyun", "Sırt", "Zirve", "Delta"], "Boyun."),
      S(2, "Akarsuyun getirdiği alüvyonların kıyıda birikmesiyle oluşan şekil hangisidir?", ["Delta", "Falez", "Vadi", "Sırt"], "Delta ovası."),
      S(2, "Yer şekillerini üç boyutlu maket gibi gösteren yöntem hangisidir?", ["Kabartma", "Renklendirme", "Korokromatik", "Akış"], "Kabartma harita."),
      S(3, "Aşağıdakilerden hangisi izohips özelliği değildir?", ["Eğriler çoğu yerde birbirini keser", "Kapalı eğrilerdir", "Aynı eğride yükselti aynıdır", "Kıyı çizgisi 0 m eğrisidir"], "İzohipsler birbirini kesmez."),
      S(3, "Yeni yapılacak bir yolun eğimini incelemek için arazinin yandan görünüşünü veren çizim nedir?", ["Profil", "Lejant", "Kroki", "Kartogram"], "Profil yandan görünüştür."),
      S(3, "Aşağıdaki eşleştirmelerden hangisi yanlıştır?", ["İzobat – eş sıcaklık", "İzobar – eş basınç", "İzohips – eş yükselti", "İzoterm – eş sıcaklık"], "İzobat eş derinliktir.")
    ],
    acik: [
      A("Koroplet ve korokromatik haritaları örnek vererek karşılaştırınız.", ["Koroplet: miktar, ton", "Korokromatik: tür/yayılış", "Koroplet örneği", "Korokromatik örneği"]),
      A("İzohips yönteminin genel özelliklerini yazınız.", ["Kapalı, kesişmeyen eğriler", "Aynı eğride aynı yükselti", "Sıklık = eğim", "0 m kıyı çizgisi"]),
      A("Haritaların toplumsal bir sorunu çözmede nasıl yardımcı olabileceğini kolera örneğiyle açıklayınız.", ["Vakaların noktalarla işaretlenmesi", "Yoğunlaşmanın görülmesi", "Su pompasıyla ilişki", "Dağılış bilgisinin karar vermeyi sağlaması"])
    ],
    uret: uretici("c8", [2, TEKNIK, a => `“${a}” hangi haritalama tekniğidir?`], [1, IZO, a => `${a} neyi gösterir?`]),
    kartlar: [["Eş yükselti eğrisi", "izohips"], ["Eş derinlik eğrisi", "izobat"], ["Eş sıcaklık eğrisi", "izoterm"], ["Eş basınç eğrisi", "izobar"], ["Ton ton boyanan miktar haritası", "koroplet"], ["Alanın veriye göre boyutlandığı harita", "kartogram"], ["Oklarla hareket gösteren harita", "akış haritası"], ["Arazinin yandan görünüş grafiği", "profil"], ["İki tepe arasındaki alçak yer", "boyun"]]
  };

  // =====================================================================
  // c9 · Türkiye'nin coğrafi konumu
  // =====================================================================
  const KONUM = [["36°–42° Kuzey paralelleri arasında olması", "mutlak konum"], ["26°–45° Doğu meridyenleri arasında olması", "mutlak konum"], ["Kuzey Yarım Küre'de, orta kuşakta olması", "mutlak konum"], ["Asya ile Avrupa'yı birbirine bağlaması", "göreceli konum"], ["Boğazlara sahip olması", "göreceli konum"], ["Enerji boru hatlarının geçiş yolunda olması", "göreceli konum"], ["Üç tarafının denizlerle çevrili olması", "göreceli konum"]];
  const VATAN = [["Denizlerdeki egemenlik ve yetki alanlarımız", "Mavi Vatan"], ["Kara ve deniz alanlarımız üzerindeki hava sahamız", "Gök Vatan"], ["Akdeniz'in üçüncü büyük adası", "Kıbrıs"], ["Karadeniz'i Akdeniz'e bağlayan su yolları", "Türk boğazları"]];

  const c9 = {
    id: "c9", ad: "Türkiye'nin Coğrafi Konumu", sayfa: "59-65",
    anlatim: `
<p>Bir ülkenin Dünya'daki yeri <b>mutlak</b> ve <b>göreceli</b> konumla anlatılır. Konum; iklimi, kültürü, ekonomiyi, ulaşımı ve jeopolitik önemi etkiler.</p>
<h3>Mutlak konum</h3>
<p>Bir yerin <b>Ekvator'a ve başlangıç meridyenine</b> göre konumudur; kesindir, değişmez, navigasyonda kullanılır.</p>
${sekilTurkiyeKonum}
<ul>
<li><b>36°–42° Kuzey</b> → Kuzey Yarım Küre.</li>
<li><b>26°–45° Doğu</b> → Doğu Yarım Küre.</li>
<li>Orta enlemlerde olduğu için <b>dört mevsim</b> belirgin yaşanır.</li>
<li>En doğusu ile en batısı arasında yaklaşık <b>76 dakika</b> yerel saat farkı vardır.</li>
</ul>
<h3>Göreceli konum</h3>
<p>Bir yerin <b>başka yerlerle ilişkisine</b> göre konumudur (denizlere, komşulara, yollara yakınlık). Daha özneldir ve <b>zamanla değişebilir</b>.</p>
<ul>
<li>Asya ve Avrupa'yı bağlar; Asya, Avrupa ve Afrika'nın yaklaştığı yerdedir.</li>
<li><b>İstanbul ve Çanakkale boğazları</b> Karadeniz'i Akdeniz'e bağlar.</li>
<li>Orta Doğu ve Kafkasya enerjisini Avrupa'ya taşıyan <b>enerji koridorudur</b>.</li>
<li>Ticaret yollarının kesişimindedir; İstanbul önemli bir finans ve ticaret merkezidir.</li>
<li>Zengin kültür mirası ve iklim çeşitliliği turizmi ve tarımı güçlendirir.</li>
</ul>
<p><b>Kara komşuları:</b> Yunanistan, Bulgaristan (batı); Gürcistan, Ermenistan, Azerbaycan (Nahçıvan), İran (doğu); Irak, Suriye (güney).</p>
<p><b>Karadeniz'de deniz komşuları:</b> Bulgaristan, Romanya, Ukrayna, Rusya, Gürcistan.</p>
<h3>Mavi Vatan ve Gök Vatan</h3>
<ul>
<li><b>Mavi Vatan:</b> Türkiye'nin uluslararası hukuka uygun olarak egemenlik ve hak ileri sürdüğü deniz yetki alanlarıdır (ticaret, güvenlik, enerji kaynakları).</li>
<li><b>Gök Vatan:</b> Kara ve deniz alanlarımızın üzerindeki ulusal hava sahasıdır. İHA'lar, uydular (Göktürk-2, İMECE) ve yerli uçak-helikopter projeleri bu alandaki gücü artırır.</li>
</ul>
<h3>Kıbrıs</h3>
<p>9.251 km² ile Sicilya ve Sardinya'dan sonra Akdeniz'in <b>üçüncü büyük adasıdır</b>. 1869'da <b>Süveyş Kanalı</b> açılınca Akdeniz'in ve Kıbrıs'ın önemi arttı. KKTC, Türkiye'nin güvenliği ve enerji politikası için stratejiktir.</p>
${karistirma(["<b>Mutlak</b> konum koordinattır; <b>göreceli</b> konum ilişkidir.", "<b>Mavi Vatan</b> deniz, <b>Gök Vatan</b> hava."])}
${ozet(["36–42 K, 26–45 D; 76 dakika.", "Asya–Avrupa köprüsü, boğazlar, enerji koridoru.", "Mavi Vatan, Gök Vatan, KKTC."])}`,
    basit: `<p>Evinin <b>adresini</b> “40. sokak, 26 numara” diye söylersen <b>mutlak</b> konum; “okulun karşısı” dersen <b>göreceli</b> konum. Okul taşınırsa ikinci tarif değişir.</p>
<p>Türkiye de Avrupa ile Asya'nın kapısında, üç yanı deniz olan “köşe başı bir dükkân” gibidir: herkes önünden geçer.</p>`,
    maddeler: ["Mutlak ve göreceli konumu ayırdım", "Türkiye'nin enlem-boylam sınırlarını söyledim", "Mutlak konumun sonuçlarını yazdım", "Göreceli konumun önemini örneklerle anlattım", "Mavi Vatan, Gök Vatan ve Kıbrıs'ı açıkladım"],
    sorular: [
      S(1, "Türkiye hangi paraleller arasındadır?", ["36°–42° Kuzey", "26°–45° Kuzey", "36°–42° Güney", "30°–36° Kuzey"], "36–42 kuzey enlemleri."),
      S(1, "Türkiye hangi meridyenler arasındadır?", ["26°–45° Doğu", "36°–42° Doğu", "26°–45° Batı", "0°–19° Doğu"], "26–45 doğu boylamları."),
      S(1, "Bir yerin Ekvator ve başlangıç meridyenine göre konumuna ne denir?", ["Mutlak konum", "Göreceli konum", "Jeopolitik konum", "Yerel konum"], "Mutlak (matematik) konum."),
      S(1, "Türkiye'nin denizlerdeki yetki alanlarını anlatan kavram hangisidir?", ["Mavi Vatan", "Gök Vatan", "Karasal alan", "Hava sahası"], "Deniz = Mavi Vatan."),
      S(1, "Türkiye'nin ulusal hava sahasına ne ad verilir?", ["Gök Vatan", "Mavi Vatan", "Atmosfer", "Stratosfer"], "Gök Vatan."),
      S(1, "Aşağıdakilerden hangisi Türkiye'nin kara komşusudur?", ["Gürcistan", "Romanya", "Ukrayna", "Mısır"], "Diğerleri yalnızca deniz komşusudur."),
      S(2, "Aşağıdakilerden hangisi Türkiye'nin mutlak konumunun sonucudur?", ["Dört mevsimin belirgin yaşanması", "Boğazlara sahip olması", "Enerji koridoru olması", "Üç kıtaya yakın olması"], "Orta enlemde olmak mutlak konumla ilgilidir."),
      S(2, "Aşağıdakilerden hangisi göreceli konumla ilgilidir?", ["Asya ile Avrupa'yı bağlaması", "Kuzey Yarım Küre'de olması", "26° D meridyeninin doğusunda olması", "36° K paralelinin kuzeyinde olması"], "Başka yerlerle ilişki göreceli konumdur."),
      S(2, "Göreceli konum için hangisi doğrudur?", ["Zamanla değişebilir", "Hiç değişmez", "Yalnızca koordinatla söylenir", "Ekonomiyi etkilemez"], "Çevre değiştikçe değişir."),
      S(2, "Türkiye'nin doğusu ile batısı arasında yaklaşık kaç dakikalık yerel saat farkı vardır?", ["76", "19", "60", "24"], "19 boylam × 4 = 76."),
      S(2, "Karadeniz'i Akdeniz'e bağlayan su yolları hangileridir?", ["İstanbul ve Çanakkale boğazları", "Süveyş ve Panama kanalları", "Cebelitarık ve Hürmüz boğazları", "Kerç Boğazı ve Süveyş Kanalı"], "Türk boğazları."),
      S(2, "1869'da açılıp Akdeniz'in önemini artıran kanal hangisidir?", ["Süveyş", "Panama", "Korint", "Kiel"], "Süveyş Kanalı."),
      S(2, "Kıbrıs, Akdeniz'in büyüklükte kaçıncı adasıdır?", ["Üçüncü", "Birinci", "İkinci", "Dördüncü"], "Sicilya ve Sardinya'dan sonra."),
      S(3, "Aşağıdakilerden hangisi Türkiye'nin Karadeniz'deki deniz komşularından biri değildir?", ["Yunanistan", "Romanya", "Ukrayna", "Rusya"], "Yunanistan'ın Karadeniz'e kıyısı yoktur."),
      S(3, "“Orta Doğu ve Kafkasya'nın enerjisi Türkiye üzerinden Avrupa'ya taşınıyor.” Bu durum neyi artırır?", ["Jeopolitik önemi", "Yerel saat farkını", "Enlem değerini", "Yüz ölçümünü"], "Enerji koridoru olmak stratejik önem verir."),
      S(3, "Aşağıdaki özelliklerden hangisi mutlak konumla açıklanamaz?", ["İstanbul'un ticaret merkezi olması", "Güneş ışınlarının yıl boyunca dik gelmemesi", "Güneyden kuzeye sıcaklığın genel olarak azalması", "Yerel saat farkının olması"], "Ticaret merkezi olmak göreceli konumla ilgilidir.")
    ],
    acik: [
      A("Türkiye'nin mutlak konumunu ve sonuçlarını açıklayınız.", ["36–42 K, 26–45 D", "Orta kuşak, dört mevsim", "76 dakika saat farkı", "Güneyden kuzeye sıcaklık azalışı"]),
      A("Türkiye'nin göreceli konumunun jeopolitik ve ekonomik önemini örneklerle anlatınız.", ["Asya–Avrupa bağlantısı", "Boğazlar", "Enerji koridoru", "Ticaret/turizm"]),
      A("Mavi Vatan ve Gök Vatan kavramlarının Türkiye için önemini açıklayınız.", ["Mavi Vatan tanımı", "Gök Vatan tanımı", "Güvenlik", "Ekonomi/enerji kaynakları"])
    ],
    uret: uretici("c9", [2, KONUM], [1, VATAN, a => `“${a}” hangisidir?`]),
    kartlar: [["Türkiye'nin enlemleri", "36°–42° K"], ["Türkiye'nin boylamları", "26°–45° D"], ["Doğu–batı yerel saat farkı", "76 dakika"], ["Koordinata göre konum", "mutlak konum"], ["Çevresiyle ilişkiye göre konum", "göreceli konum"], ["Deniz yetki alanları", "Mavi Vatan"], ["Ulusal hava sahası", "Gök Vatan"], ["Akdeniz'in üçüncü büyük adası", "Kıbrıs"]]
  };

  // =====================================================================
  // c10 · Mekânsal bilgi teknolojileri
  // =====================================================================
  const CBS = [["Sistemi yöneten ve sorunlara çözüm üreten kişi", "kullanıcı"], ["Uydu görüntüsü, hava fotoğrafı, anket", "veri"], ["Bilgisayar, tablet, tarayıcı, yazıcı", "donanım"], ["Verileri işleyip harita üreten program", "yazılım"], ["Verinin nasıl toplanıp analiz edileceği", "yöntem"]];
  const TEKNO = [["Katmanlarla veri depolayıp analiz eden bilgisayar sistemi", "CBS"], ["Uydulardan Dünya'ya dokunmadan görüntü alma", "uzaktan algılama"], ["Uydu sinyaliyle konum ve zaman bulma", "GPS"], ["Harita Genel Müdürlüğünün sanal küre uygulaması", "HGM Küre"]];

  const c10 = {
    id: "c10", ad: "Mekânsal Bilgi Teknolojileri: CBS, Uzaktan Algılama, GPS", sayfa: "66-70",
    anlatim: `
<p><b>Mekânsal veri</b>, konumu olan (haritada gösterilebilen) her türlü coğrafi veridir.</p>
<h3>Coğrafi Bilgi Sistemleri (CBS)</h3>
<p>Doğa, insan ve zamana ait verileri <b>toplayan, depolayan, analiz eden</b> ve harita, tablo, grafik olarak gösteren bilgisayar tabanlı sistemdir. Farklı bilgiler <b>katman katman</b> haritalanır.</p>
<p><b>Yararları:</b> hızlı veri toplama ve yönetme, sözel bilgiyle konumu birleştirme, uzunluk-alan-eğim ve yakınlık analizi, değişimi zaman içinde izleme, kolay güncelleme ve paylaşma, planlama.</p>
<h3>CBS'nin 5 bileşeni</h3>
${tablo(["Bileşen", "Ne demek?"], [["Kullanıcı", "sistemi yöneten, karar veren kişi"], ["Veri", "uydu görüntüsü, hava fotoğrafı, anket, saha araştırması"], ["Donanım", "bilgisayar, telefon, tablet, tarayıcı, yazıcı"], ["Yazılım", "veriyi işleyen, harita ve analiz yapan programlar"], ["Yöntem", "veriyi bilgiye çevirme yolu: nasıl toplanacak, analiz edilecek"]])}
<p><b>Örnek:</b> Bartın'da orman yangını riski için arazi kullanımı, yükseklik, eğim, bakı, sıcaklık, nem ve itfaiye/su kaynağına yakınlık katmanları birleştirilip <b>risk haritası</b> yapıldı.</p>
<p><b>Etik:</b> Kaynak belirtilmeli, kişisel veriler korunmalı, izinsiz ve güvenliği tehlikeye atan paylaşım yapılmamalı.</p>
<h3>Uzaktan algılama</h3>
<p>Yörüngedeki <b>uyduların</b> Dünya'dan yansıyan elektromanyetik dalgaları algılayıp görüntü üretmesidir. Uydular gözümüzün göremediği <b>kızılötesi ve morötesi</b> ışınları da algılar. Sıcaklık, kirlilik, deniz seviyesi, bitki örtüsü, toprak nemi, kentleşme, tarım izlenebilir. Farklı tarihli görüntüler karşılaştırılarak <b>değişim</b> görülür.</p>
<h3>Küresel Konumlandırma Sistemi (GPS)</h3>
<p>Uydu sinyalleriyle bir noktanın <b>enlem, boylam, yükselti</b> ve saat bilgisini verir; hız da hesaplanır. Her havada, her yerde, 24 saat çalışır. <b>3 bileşeni:</b></p>
<ol><li><b>Uydu ağı:</b> konum ve zaman içeren radyo sinyali yollar.</li><li><b>Yer kontrol ağı:</b> uyduları izler ve düzeltir.</li><li><b>GPS alıcıları:</b> telefon, saat, araç navigasyonu.</li></ol>
<p><b>Kullanım:</b> navigasyon, arama-kurtarma, araç takibi, İHA, yaban hayvanı izleme, altyapı hizmetleri.</p>
<p><b>Meslek bağlantısı:</b> Harita Genel Müdürlüğü (harita.gov.tr) ülkemizin ulusal harita kurumudur.</p>
${karistirma(["<b>GPS</b> “neredeyim?” sorusunu, <b>CBS</b> “bu veriler ne anlatıyor?” sorusunu cevaplar.", "<b>Yazılım</b> program, <b>donanım</b> cihaz, <b>yöntem</b> izlenen yol."])}
${ozet(["CBS: kullanıcı, veri, donanım, yazılım, yöntem.", "Uzaktan algılama: uydudan görüntü.", "GPS: uydu ağı, yer kontrol, alıcı."])}`,
    basit: `<p><b>Uydu fotoğraf çeker</b> (uzaktan algılama), <b>telefonun nerede olduğunu bulur</b> (GPS), <b>bilgisayar da bu bilgileri üst üste saydam kâğıtlar gibi koyup karar vermene yardım eder</b> (CBS).</p>`,
    maddeler: ["CBS'yi tanımladım", "Beş bileşeni örnekle saydım", "Uzaktan algılamayı anlattım", "GPS'nin üç bileşenini söyledim", "Günlük hayattan kullanım örneği verdim"],
    sorular: [
      S(1, "Konuma bağlı verileri toplayıp analiz eden ve haritalayan bilgisayar tabanlı sistem hangisidir?", ["CBS", "GPS", "Lejant", "Projeksiyon"], "Coğrafi Bilgi Sistemleri."),
      S(1, "Uydu sinyalleriyle konum belirleyen sistem hangisidir?", ["GPS", "CBS", "İzohips", "Kartogram"], "Küresel Konumlandırma Sistemi."),
      S(1, "Uydulardan Dünya'ya ait görüntü elde edilmesine ne denir?", ["Uzaktan algılama", "Saha çalışması", "Anket", "Kroki"], "Nesneye dokunmadan bilgi toplama."),
      S(1, "Aşağıdakilerden hangisi CBS'nin bileşenlerinden biri değildir?", ["Lejant", "Veri", "Yazılım", "Donanım"], "Bileşenler: kullanıcı, veri, donanım, yazılım, yöntem."),
      S(1, "CBS'de bilgisayar ve yazıcı hangi bileşendir?", ["Donanım", "Yazılım", "Veri", "Yöntem"], "Cihazlar donanımdır."),
      S(1, "CBS'de harita üretmeye yarayan programlar hangi bileşendir?", ["Yazılım", "Donanım", "Kullanıcı", "Veri"], "Program = yazılım."),
      S(2, "Aşağıdakilerden hangisi CBS'de “veri” bileşenine örnektir?", ["Uydu görüntüsü", "Tablet", "Analiz programı", "Haritacı"], "Uydu görüntüsü veridir."),
      S(2, "CBS'de farklı coğrafi bilgiler nasıl bir arada kullanılır?", ["Katmanlar hâlinde", "Yalnızca yazıyla", "Tek renkle", "Ölçeksiz olarak"], "Her konu bir katmandır."),
      S(2, "Aşağıdakilerden hangisi GPS'nin bileşenidir?", ["Yer kontrol ağı", "Projeksiyon", "Lejant", "Koroplet"], "Uydu ağı, yer kontrol ağı, alıcılar."),
      S(2, "GPS ile aşağıdakilerden hangisi doğrudan elde edilemez?", ["Toprağın mineral yapısı", "Enlem", "Boylam", "Yükselti"], "GPS konum ve zaman bilgisi verir."),
      S(2, "Uyduların insan gözünün göremediği hangi ışınları algılayabildiği bilinir?", ["Kızılötesi ve morötesi", "Yalnızca görünür ışık", "Yalnızca ses dalgaları", "Yalnızca deprem dalgaları"], "Kızılötesi ve morötesi algılayıcılar vardır."),
      S(2, "CBS kullanırken etik davranış hangisidir?", ["Kişisel verilerin gizliliğini korumak", "Kaynağı gizlemek", "Verileri izinsiz kullanmak", "Güvenlik verilerini herkese açmak"], "Gizlilik ve kaynak gösterme."),
      S(3, "Bir ormanın 10 yılda ne kadar küçüldüğünü görmek için en uygun veri hangisidir?", ["Farklı yıllara ait uydu görüntüleri", "Tek bir anket", "Bir yön oku", "Siyasi harita"], "Zaman içindeki değişim uydu görüntüleriyle izlenir."),
      S(3, "“Yangın riski için eğim, bakı, nem katmanları hangi sırayla birleştirilecek?” sorusu CBS'nin hangi bileşeniyle ilgilidir?", ["Yöntem", "Donanım", "Yazıcı", "Uydu ağı"], "Analizin nasıl yapılacağı yöntemdir."),
      S(3, "Aşağıdakilerden hangisinde GPS'den yararlanılır?", ["Kaybolan bir dağcının konumunu bulmada", "Kayaç yaşını ölçmede", "Havanın neminin ölçülmesinde", "Toprağın tuzluluğunu ölçmede"], "Arama-kurtarmada konum gerekir."),
      S(3, "Yeni bir hastane yeri seçerken yollar, nüfus ve arazi verilerini birlikte analiz etmek için hangisi en uygundur?", ["CBS", "Barometre", "Kesir ölçek", "Kabartma harita"], "CBS mekânsal planlama yapar.")
    ],
    acik: [
      A("CBS'nin beş bileşenini bir örnek proje üzerinden açıklayınız.", ["Kullanıcı ve veri", "Donanım ve yazılım", "Yöntem", "Örnek projeyle ilişki kurma"]),
      A("GPS'nin nasıl çalıştığını ve nerelerde kullanıldığını anlatınız.", ["Uydu ağı", "Yer kontrol ağı", "Alıcı", "En az iki kullanım örneği"]),
      A("Uzaktan algılamanın çevre sorunlarını izlemedeki yararlarını yazınız.", ["Uydu görüntüsü", "Geniş alanı hızlı izleme", "Zaman içinde karşılaştırma", "Örnek: orman, buzul, kirlilik"])
    ],
    uret: uretici("c10", [1, CBS, a => `“${a}” CBS'nin hangi bileşenidir?`], [1, TEKNO, a => `“${a}” hangisidir?`]),
    kartlar: [["Konumlu coğrafi veri", "mekânsal veri"], ["Katmanlı analiz sistemi", "CBS"], ["Uydudan görüntüyle bilgi toplama", "uzaktan algılama"], ["Uydu sinyaliyle konum bulma", "GPS"], ["CBS'nin programları", "yazılım"], ["CBS'nin cihazları", "donanım"], ["Verinin işlenme yolu", "yöntem"], ["Sistemi yöneten kişi", "kullanıcı"]]
  };

  // =====================================================================
  // 3. TEMA
  // c11 · Hava olayları
  // =====================================================================
  const ALET = [["Hava sıcaklığı", "termometre"], ["Hava basıncı", "barometre"], ["Rüzgâr hızı", "anemometre"], ["Nem", "higrometre"], ["Yağış miktarı", "plüviyometre"]];
  const ASIRI = [["Mevsime göre çok sıcak havanın en az 5 gün sürmesi", "sıcak hava dalgası"], ["Yağışın uzun süre normalin çok altında kalması", "kuraklık"], ["Kısa sürede normalin çok üstünde yağış", "şiddetli yağış"], ["Yağan yağmurun ani soğukla her yerde buz tabakası yapması", "buz fırtınası"], ["Ani ve büyük sıcaklık düşüşü", "soğuk hava dalgası"]];

  const c11 = {
    id: "c11", ad: "Hava Olayları, Aşırı Hava ve Hava Tahmini", sayfa: "77-88",
    anlatim: `
<p><b>Hava olayları</b>; belli bir yer ve zamandaki sıcaklık, rüzgâr, nem, sis, yağış gibi koşullardır. Tarımı, ulaşımı, sağlığı, enerji tüketimini etkiler.</p>
<h3>Hava durumu mu, iklim mi?</h3>
${tablo(["", "Hava durumu", "İklim"], [["Süre", "kısa (saat, gün)", "çok uzun yıllar"], ["Alan", "dar", "geniş"], ["İnceleyen bilim", "meteoroloji", "klimatoloji"], ["Örnek", "“Yarın kar yağacak.”", "“Kışlar ılık ve yağışlı geçer.”"]])}
<p><b>İklim</b>, hava olaylarının uzun süreli ortalamaları ve uç değerleridir.</p>
<h3>Ölçülen değerler ve aletler</h3>
${tablo(["Eleman", "Alet", "Birim"], [["Sıcaklık", "termometre", "°C"], ["Basınç", "barometre", "mb (hPa)"], ["Rüzgâr hızı", "anemometre", "m/sn, km/sa"], ["Nem", "higrometre", "% (ek bilgi)"], ["Yağış", "plüviyometre", "mm"]])}
<p>Termometre doğrudan güneş görmeyen, hava alan, yerden <b>1,5–2 m</b> yüksekteki ahşap bir kutuya konur.</p>
<h3>Aşırı hava olayları</h3>
<p>Normalin çok üstüne ya da altına çıkan, şiddetli ve çoğu zaman beklenmedik olaylardır: sıcak ve soğuk hava dalgası, fırtına, yıldırım, dolu, kuraklık, aşırı yağış.</p>
<ul>
<li><b>Sıcak hava dalgası:</b> Sıcaklığın ortalama en yüksek değerlerin 3–5 derece üstünde, art arda <b>5 gün</b> ya da daha uzun sürmesi.</li>
<li><b>Fırtına:</b> Rüzgâr hızı saatte 62–117 km; yağış, dolu, yıldırım getirebilir.</li>
<li><b>Şiddetli yağış:</b> Çoğu yerde 24 saatte <b>50 mm</b>'den fazlası.</li>
<li><b>Kuraklık:</b> Yavaş gelişir. <b>Tarımsal</b> kuraklıkta toprak nemi bitkiye yetmez; <b>hidrolojik</b> kuraklıkta göl, nehir, yer altı suyu düşer.</li>
</ul>
<h3>Hava tahmini</h3>
<p>İstasyon, radar ve meteoroloji uydusu verileri yorumlanarak belli bir süre için yapılan öngörüdür. Türkiye'de <b>Meteoroloji Genel Müdürlüğü (mgm.gov.tr)</b> gözlem yapar, tahmin ve erken uyarı verir, iklim değişikliğini izler.</p>
<h3>Halk meteorolojisi</h3>
<p>Halkın rüzgâra, buluta, hayvan ve bitkilere bakarak deneyimle yaptığı yerel tahminlerdir; zamanla <b>halk takvimi</b> oluşmuştur. Tarım ve hayvancılığı düzenlemeye yaramıştır.</p>
<p>Hava olayları tarihi bile etkileyebilir: 1788'deki kuraklık, dolu ve sert kış Fransa'da kıtlığı artırarak <b>Fransız İhtilali</b> sürecini hızlandırmıştır.</p>
${karistirma(["<b>Meteoroloji</b> hava durumuna, <b>klimatoloji</b> iklime bakar.", "<b>Barometre</b> basınç, <b>anemometre</b> rüzgâr, <b>higrometre</b> nem."])}
${ozet(["Hava durumu kısa, iklim uzun süre.", "Aşırı olaylar: dalgalar, fırtına, dolu, kuraklık, sel.", "Tahmin: istasyon + radar + uydu."])}`,
    basit: `<p><b>Hava durumu</b> bugün ne giyeceğini, <b>iklim</b> ise dolabında hangi kıyafetlerin olduğunu belirler. Biri “bugün”, öbürü “burada genelde nasıl olur” demektir.</p>`,
    maddeler: ["Hava durumu ile iklimi ayırdım", "Ölçüm aletlerini eşleştirdim", "Aşırı hava olaylarını örnekledim", "Hava tahmininin nasıl yapıldığını anlattım", "Halk meteorolojisini açıkladım"],
    sorular: [
      S(1, "Hava basıncını ölçen alet hangisidir?", ["Barometre", "Termometre", "Anemometre", "Higrometre"], "Barometre."),
      S(1, "Rüzgâr hızı hangi aletle ölçülür?", ["Anemometre", "Barometre", "Plüviyometre", "Higrometre"], "Anemometre (yelölçer)."),
      S(1, "Nemi ölçen alet hangisidir?", ["Higrometre", "Termometre", "Barometre", "Plüviyometre"], "Higrometre (nemölçer)."),
      S(1, "Yağış miktarı hangi aletle ölçülür?", ["Plüviyometre", "Anemometre", "Barometre", "Pusula"], "Yağışölçer; birim mm."),
      S(1, "Uzun yıllara ait hava koşullarının genel durumuna ne denir?", ["İklim", "Hava durumu", "Mevsim", "Hava tahmini"], "İklim."),
      S(1, "Aşağıdakilerden hangisi hava durumu ifadesidir?", ["Bu akşam sağanak bekleniyor", "Burada yazlar sıcak ve kurak geçer", "Karadeniz her mevsim yağışlıdır", "Kutuplar yıl boyu soğuktur"], "Kısa süreli durum."),
      S(1, "Türkiye'de hava gözlemi ve tahmini yapan kurum hangisidir?", ["Meteoroloji Genel Müdürlüğü", "Harita Genel Müdürlüğü", "Karayolları", "TÜİK"], "MGM."),
      S(2, "İklimi inceleyen bilim dalı hangisidir?", ["Klimatoloji", "Jeomorfoloji", "Hidrografya", "Pedoloji"], "Klimatoloji."),
      S(2, "Art arda en az 5 gün mevsim normalinin belirgin üstünde sıcaklık yaşanması nedir?", ["Sıcak hava dalgası", "Kuraklık", "Sera etkisi", "Kentsel ısı adası"], "Dünya Meteoroloji Örgütü tanımı."),
      S(2, "Göl ve nehir seviyelerinde belirgin düşüş hangi kuraklık türüdür?", ["Hidrolojik", "Tarımsal", "Meteorolojik tahmin", "Buz"], "Su kaynaklarıyla ilgili olan hidrolojik kuraklıktır."),
      S(2, "Toprak neminin bitkilere yetmeyecek kadar azalması hangisidir?", ["Tarımsal kuraklık", "Hidrolojik kuraklık", "Don olayı", "Sel"], "Tarımsal kuraklık."),
      S(2, "Termometre nereye konmalıdır?", ["Doğrudan güneş almayan, hava alan, 1,5–2 m yükseğe", "Güneşte, yere", "Kapalı bir odaya", "Asfalt üzerine"], "Doğru ölçüm için gölge ve hava akımı gerekir."),
      S(2, "Aşağıdakilerden hangisi aşırı hava olayı sayılmaz?", ["Hafif çiseleme", "Dolu fırtınası", "Soğuk hava dalgası", "Kuraklık"], "Çiseleme olağan bir olaydır."),
      S(2, "Halkın gözlem ve deneyime dayanarak hava tahmini yapmasına ne denir?", ["Halk meteorolojisi", "Klimatoloji", "Uzaktan algılama", "Radar tahmini"], "Halk takvimleri de buradan doğmuştur."),
      S(3, "İlkbaharda don olayının Malatya'daki kayısılara zarar vermesi neyi gösterir?", ["Hava olaylarının ekonomiyi etkilemesini", "İklimin hiç değişmemesini", "Depremin tarımı etkilemesini", "Haritaların önemini"], "Don, üretimi ve geliri düşürür."),
      S(3, "Aşağıdakilerden hangisi hava tahmininde doğrudan kullanılmaz?", ["Nüfus piramidi", "Radar görüntüsü", "Uydu görüntüsü", "İstasyon ölçümleri"], "Nüfus piramidi hava verisi değildir.")
    ],
    acik: [
      A("Hava durumu ile iklim arasındaki farkları örneklerle açıklayınız.", ["Süre farkı", "Alan farkı", "İnceleyen bilim", "Birer örnek"]),
      A("Bir aşırı hava olayı seçip etkilerini ve alınabilecek önlemleri yazınız.", ["Olayın tanımı", "Ekonomik etkisi", "İnsan sağlığı/günlük hayata etkisi", "En az iki önlem"]),
      A("Hava tahmininin nasıl yapıldığını ve günlük hayattaki önemini anlatınız.", ["İstasyon verileri", "Radar ve uydu", "Tarım/ulaşım örneği", "Erken uyarı"])
    ],
    uret: uretici("c11", [1, ALET, a => `${a} hangi aletle ölçülür?`], [2, ASIRI, a => `“${a}” hangi olaydır?`]),
    kartlar: [["Sıcaklık ölçer", "termometre"], ["Basınç ölçer", "barometre"], ["Rüzgâr hızı ölçer", "anemometre"], ["Nem ölçer", "higrometre"], ["Yağış ölçer", "plüviyometre"], ["Kısa süreli atmosfer durumu", "hava durumu"], ["Uzun yılların ortalaması", "iklim"], ["Hava olaylarını inceleyen bilim", "meteoroloji"], ["İklimi inceleyen bilim", "klimatoloji"]]
  };

  // =====================================================================
  // c12 · İklim sistemi ve atmosfer
  // =====================================================================
  const BILESEN = [["Güneş enerjisini en çok depolayan, okyanus akıntılarını taşıyan bileşen", "hidrosfer"], ["Levha hareketleri ve dağlarla çok yavaş etki eden bileşen", "litosfer"], ["Kar ve buzla Güneş ışığını yansıtan bileşen", "kriyosfer"], ["Bitkilerin karbondioksit depoladığı bileşen", "biyosfer"], ["İklim sisteminin en hareketli ve değişken bileşeni", "atmosfer"]];
  const KATMAN = [["Hava olaylarının yaşandığı katman", "troposfer"], ["Ozon tabakasının bulunduğu katman", "stratosfer"], ["Gök taşlarının çoğunun parçalandığı katman", "mezosfer"], ["Kutup ışıklarının görüldüğü katman", "termosfer"], ["En dıştaki, uzaya geçiş katmanı", "ekzosfer"]];

  const c12 = {
    id: "c12", ad: "İklim Sistemi ve Atmosfer", sayfa: "78, 89-93",
    anlatim: `
<p>İklimi yalnız atmosfer belirlemez. İklim; beş <b>bileşenin</b> birbirini etkilediği bir <b>sistemdir</b>. Havanın sıcaklık, basınç, rüzgâr, nem ve yağış gibi özellikleri ise sistemin <b>değişkenleridir</b>.</p>
<h3>Atmosfer</h3>
<p>Dünya'yı saran gaz karışımıdır. Yaklaşık <b>%78 azot, %21 oksijen</b>, %1 diğer gazlar (argon, karbondioksit, metan vb.); ayrıca su buharı, su damlacıkları, buz kristalleri ve toz bulunur.</p>
<ul><li>Hava olaylarını oluşturur.</li><li>Zararlı güneş ışınlarını emer.</li><li>Gök taşlarının büyük kütle hâlinde düşmesini engeller.</li><li>Aşırı ısınma ve soğumayı önler.</li><li>Işığı dağıtır; gölgeler de aydınlanır.</li></ul>
<h3>Atmosferin katmanları</h3>
${sekilKatman}
<ul>
<li><b>Troposfer:</b> Gazların yaklaşık %80'i ve su buharının tamamına yakını burada. Yükseldikçe sıcaklık <b>azalır</b>.</li>
<li><b>Stratosfer:</b> Ozon tabakası zararlı morötesi ışınları süzer. Yükseldikçe sıcaklık <b>artar</b>; dikey hava hareketi yoktur.</li>
<li><b>Mezosfer:</b> Yükseldikçe sıcaklık azalır.</li>
<li><b>Termosfer:</b> Sıcaklık artar; iyonlaşma sayesinde iletişim sağlanır.</li>
<li><b>Ekzosfer:</b> Yer çekimi azalır, bazı gazlar uzaya kaçar.</li>
</ul>
<h3>Beş bileşen</h3>
${tablo(["Bileşen", "İklime etkisi"], [
      ["Atmosfer (hava küre)", "ısı, nem ve bulut taşır; enerji dengesini düzenler; sera gazları ısıyı tutar"],
      ["Hidrosfer (su küre)", "çok enerji depolar, yavaş verir; buharlaşmayla yağış; akıntılarla ısı taşır"],
      ["Kriyosfer (buz küre)", "yüksek <b>albedo</b> ile ışığı yansıtır; erirse deniz yükselir; donmuş toprak çözülünce CO₂ ve metan çıkar"],
      ["Litosfer (taş küre)", "levhalar ve dağlar; rüzgârı ve yağışın yerini belirler; volkanlar atmosferi etkiler"],
      ["Biyosfer (canlılar)", "bitkiler CO₂ depolar, albedoyu ve rüzgârı etkiler; insan sera gazı salar"]])}
<p><b>Albedo:</b> Bir yüzeyin gelen güneş ışığını yansıtma oranı. Kar ve buzda yüksek, koyu asfaltta düşüktür.</p>
<p><b>Amazon örneği:</b> Yıl boyu 25–30 °C, 2.000–4.000 mm yağış, yüksek nem. Alize rüzgârları nem taşır; Sahra'dan gelen tozlar toprağa demir ve fosfor ekler. Canlı çeşitliliği çok yüksektir.</p>
${karistirma(["<b>Bileşen</b>: küreler. <b>Değişken</b>: sıcaklık, basınç, rüzgâr, nem, yağış.", "Troposferde yükseldikçe sıcaklık azalır, <b>stratosferde artar</b>."])}
${ozet(["Bileşenler: atmosfer, hidrosfer, kriyosfer, litosfer, biyosfer.", "%78 azot, %21 oksijen.", "Katmanlar: tropo, strato, mezo, termo, ekzo."])}`,
    basit: `<p>İklim bir <b>takım oyunu</b>: hava koşturur, deniz enerjiyi saklar, buz ışığı geri atar, dağlar yol keser, canlılar gaz alıp verir. Biri değişirse oyun değişir.</p>
<p>Katmanları “<b>Tro-Stra-Me-Ter-Ek</b>” diye aşağıdan yukarı ezberle.</p>`,
    maddeler: ["Beş bileşeni ve etkisini anlattım", "Bileşen ile değişken farkını söyledim", "Atmosferin gazlarını ve yararlarını saydım", "Katmanları sırayla ve özellikleriyle anlattım", "Albedoyu örnekle açıkladım"],
    sorular: [
      S(1, "Atmosferde en çok bulunan gaz hangisidir?", ["Azot", "Oksijen", "Karbondioksit", "Argon"], "Yaklaşık %78 azot."),
      S(1, "Hava olayları atmosferin hangi katmanında yaşanır?", ["Troposfer", "Stratosfer", "Mezosfer", "Ekzosfer"], "Su buharı buradadır."),
      S(1, "Ozon tabakası hangi katmandadır?", ["Stratosfer", "Troposfer", "Termosfer", "Ekzosfer"], "Stratosferde."),
      S(1, "Aşağıdakilerden hangisi iklim sisteminin bileşenlerindendir?", ["Kriyosfer", "Sıcaklık", "Basınç", "Yağış"], "Diğerleri değişkendir."),
      S(1, "Aşağıdakilerden hangisi iklim değişkenidir?", ["Rüzgâr", "Litosfer", "Hidrosfer", "Biyosfer"], "Diğerleri bileşendir."),
      S(2, "Güneş'ten gelen enerjiyi en fazla depolayan bileşen hangisidir?", ["Hidrosfer", "Atmosfer", "Litosfer", "Biyosfer"], "Okyanuslar enerjiyi depolayıp yavaş verir."),
      S(2, "İklim sisteminin en hareketli bileşeni hangisidir?", ["Atmosfer", "Litosfer", "Kriyosfer", "Hidrosfer"], "Atmosfer."),
      S(2, "Bir yüzeyin güneş ışığını yansıtma oranına ne denir?", ["Albedo", "Ölçek", "Bakı", "Nem"], "Albedo."),
      S(2, "Aşağıdakilerden hangisinin albedosu en yüksektir?", ["Taze kar", "Asfalt", "Orman", "Koyu toprak"], "Beyaz yüzey çok yansıtır."),
      S(2, "Donmuş toprakların (permafrost) çözülmesi neye yol açar?", ["Atmosfere sera gazı salınmasına", "Albedonun artmasına", "Deniz seviyesinin düşmesine", "Levhaların durmasına"], "CO₂ ve metan açığa çıkar."),
      S(2, "Gök taşlarının büyük çoğunluğu hangi katmanda parçalanır?", ["Mezosfer", "Troposfer", "Stratosfer", "Ekzosfer"], "Mezosferde."),
      S(2, "Jet uçakları neden stratosferin alt kısımlarını tercih eder?", ["Hava akışı daha az çalkantılıdır", "Oksijen orada daha çoktur", "Orada yer çekimi yoktur", "Orada yağış daha boldur"], "Dikey hava hareketi yoktur."),
      S(3, "Aşağıdaki katmanlardan hangisinde yükseldikçe sıcaklık artar?", ["Stratosfer", "Troposfer", "Mezosfer", "Hiçbirinde"], "Stratosferde (termosferde de) artar."),
      S(3, "Levha hareketlerinin iklime etkisi için hangisi doğrudur?", ["Milyonlarca yılda ortaya çıkar", "Bir günde görülür", "Yalnız kışın olur", "İklimi hiç etkilemez"], "Litosferin etkisi çok yavaştır."),
      S(3, "Kutuplardaki buzulların erimesi enerji dengesini nasıl etkiler?", ["Yansıma azalır, daha çok ısı tutulur", "Yansıma artar, hava soğur", "Albedo değişmez", "Güneş ışını azalır"], "Koyu deniz yüzeyi daha çok ısı emer."),
      S(3, "Atmosfer olmasaydı aşağıdakilerden hangisi beklenirdi?", ["Gece-gündüz sıcaklık farkının çok büyümesi", "Yağışın artması", "Gölgelerin daha aydınlık olması", "Zararlı ışınların azalması"], "Atmosfer aşırı ısınma-soğumayı engeller.")
    ],
    acik: [
      A("İklim sisteminin bileşenlerinden ikisinin birbirini nasıl etkilediğini açıklayınız.", ["İki bileşeni adlandırma", "Etki yönü", "Bir örnek", "İklime sonucu"]),
      A("Atmosferin yaşam için önemini anlatınız.", ["Gazlar", "Zararlı ışınları tutma", "Sıcaklığı dengeleme", "Hava olayları"]),
      A("Atmosferin katmanlarını birer özellikleriyle sıralayınız.", ["Doğru sıra", "Troposfer ve stratosfer özellikleri", "Mezosfer ve termosfer", "Ekzosfer"])
    ],
    uret: uretici("c12", [2, BILESEN, a => `“${a}” hangisidir?`], [1, KATMAN, a => `“${a}” hangisidir?`]),
    kartlar: [["Atmosferin en bol gazı", "azot"], ["Hava olaylarının katmanı", "troposfer"], ["Ozon tabakasının katmanı", "stratosfer"], ["Gök taşlarının parçalandığı katman", "mezosfer"], ["Kutup ışıklarının katmanı", "termosfer"], ["Yansıtma oranı", "albedo"], ["En çok enerji depolayan bileşen", "hidrosfer"], ["Buz küre", "kriyosfer"], ["Canlılar küresi", "biyosfer"]]
  };

  // =====================================================================
  // c13 · Sıcaklık
  // =====================================================================
  const SICAK = [["Ekvator'dan kutuplara sıcaklığın azalması", "enlem (Dünya'nın şekli)"], ["Gün içinde sabah-öğle sıcaklık farkı", "günlük hareket (dönme)"], ["Mevsimlerin oluşması", "eksen eğikliği ve yıllık hareket"], ["Güney yamacın kuzey yamaçtan sıcak olması", "bakı"], ["Kaçkarlar'da zirveye çıktıkça soğuma", "yükselti"], ["Şehir merkezinin kırdan sıcak olması", "kentsel ısı adası"], ["Kıyıda sıcaklık farklarının az olması", "kara ve deniz etkisi"]];
  const TARIH = [["21 Haziran", "Güneş ışınları Yengeç Dönencesi'ne dik gelir"], ["21 Aralık", "Güneş ışınları Oğlak Dönencesi'ne dik gelir"], ["21 Mart", "Ekinoks; Kuzey'de ilkbahar başlar"], ["23 Eylül", "Ekinoks; Kuzey'de sonbahar başlar"]];

  const c13 = {
    id: "c13", ad: "Sıcaklık ve Dağılışı", sayfa: "94-105",
    anlatim: `
<p><b>Sıcaklık</b> en önemli iklim değişkenidir; basıncı, rüzgârı, nemi ve yağışı etkiler. Kaynağı <b>Güneş</b>'tir. Güneş ışınlarının bir bölümü uzaya yansır, bir bölümü atmosferde tutulur, bir bölümü yere ulaşır.</p>
<h3>1) Güneş ışınlarının geliş açısı</h3>
<p>Işın ne kadar <b>dik</b> gelirse o yer o kadar ısınır. Açıyı etkileyenler:</p>
<ul>
<li><b>Enlem:</b> Dünya'nın geoit şekli yüzünden Ekvator'dan kutuplara açı küçülür, sıcaklık azalır.</li>
<li><b>Günlük hareket:</b> Dünya 24 saatte batıdan doğuya döner; gün içinde sıcaklık değişir.</li>
<li><b>Yıllık hareket + eksen eğikliği (23° 27′):</b> 365 gün 6 saatlik dolanma ile <b>mevsimler</b> oluşur. Güneş'e uzaklığın değişmesi sıcaklığı belirgin etkilemez.</li>
<li><b>Eğim ve bakı:</b> Yamacın Güneş'e dönük olması. Türkiye'de <b>güney yamaçlar</b> daha sıcaktır.</li>
</ul>
${sekilMevsim}
${tablo(["Tarih", "Işınların dik geldiği yer", "Kuzey Yarım Küre"], [["21 Haziran", "Yengeç Dönencesi", "yaz başlar, en uzun gündüz"], ["23 Eylül", "Ekvator", "sonbahar; gece = gündüz"], ["21 Aralık", "Oğlak Dönencesi", "kış başlar, en uzun gece"], ["21 Mart", "Ekvator", "ilkbahar; gece = gündüz"]])}
<p>Güney Yarım Küre'de mevsimler tam tersidir. <b>Matematik iklim kuşakları:</b> dönenceler arası tropikal, dönence–kutup dairesi arası orta, kutup dairesi–kutup arası kutup kuşağı.</p>
<h3>2) Diğer etkenler</h3>
<ul>
<li><b>Yükselti:</b> Troposferde yükseldikçe sıcaklık düşer (ek bilgi: ortalama her 200 m'de yaklaşık 1 °C).</li>
<li><b>Güneşlenme süresi:</b> Uzunsa sıcaklık artar.</li>
<li><b>Okyanus akıntıları:</b> Ekvator tarafından gelen <b>sıcak</b>, kutup tarafından gelen <b>soğuk</b> akıntıdır.</li>
<li><b>Nem:</b> Nemli yerde sıcaklık farkı az; çölde ve yüksekte fazladır.</li>
<li><b>Rüzgâr:</b> Kuzey Yarım Küre'de güneyden esen ısıtır, kuzeyden esen soğutur.</li>
<li><b>Kara–deniz:</b> Deniz geç ısınır, geç soğur; karada fark büyüktür.</li>
<li><b>Bitki örtüsü:</b> Gündüz aşırı ısınmayı, gece aşırı soğumayı azaltır.</li>
<li><b>Kentsel ısı adası:</b> Beton, asfalt, ısıtma, sanayi ve trafik yüzünden şehir kırdan sıcaktır.</li>
</ul>
<h3>Dünya'da sıcaklık</h3>
<p><b>Sıcaklık kuşakları:</b> sıcak (ortalama 20 °C üstü), ılıman (0–20 °C), soğuk (0 °C altı). Haritalarda eş sıcaklık eğrisi <b>izoterm</b> kullanılır; yükselti etkisi silinmişse <b>indirgenmiş izoterm haritası</b> denir.</p>
<p>En yüksek sıcaklıklar Ekvator'da değil, <b>Kuzey Yarım Küre'nin dönence çevresindeki çöllerde</b> görülür. Karalar fazla olduğu için Kuzey Yarım Küre ortalaması daha yüksektir.</p>
<h3>Türkiye'de sıcaklık</h3>
<ul>
<li>Güneyden kuzeye azalır → <b>enlem</b>.</li>
<li>Batıdan doğuya azalır → <b>yükselti</b>.</li>
<li>Güneşlenme en çok <b>Şanlıurfa ve Mardin</b>'de, en az <b>Trabzon, Rize, Artvin</b>'de.</li>
</ul>
${karistirma(["Mevsimlerin nedeni uzaklık değil <b>eksen eğikliği + yıllık hareket</b>tir.", "Gece–gündüz oluşumu <b>dönme</b>, mevsimler <b>dolanma</b> ile ilgilidir."])}
${ozet(["Açı dikse sıcaklık yüksek.", "Enlem, yükselti, deniz, nem, rüzgâr, akıntı, bitki, şehir.", "Türkiye: güneyden kuzeye ve batıdan doğuya azalır."])}`,
    basit: `<p>El fenerini yere <b>dik</b> tutarsan küçük ve parlak bir daire, <b>eğik</b> tutarsan geniş ve soluk bir leke olur. Güneş de dik geldiği yeri daha çok ısıtır.</p>`,
    maddeler: ["Enlem-sıcaklık ilişkisini anlattım", "Dört önemli tarihi açıkladım", "Bakı ve yükselti etkisini örnekledim", "Kara-deniz farkını açıkladım", "Türkiye'de sıcaklık dağılışını yorumladım"],
    sorular: [
      S(1, "Atmosferdeki sıcaklığın asıl kaynağı nedir?", ["Güneş", "Yer altı", "Rüzgâr", "Ay"], "Güneş."),
      S(1, "Ekvator'dan kutuplara doğru sıcaklık genel olarak nasıl değişir?", ["Azalır", "Artar", "Değişmez", "Önce artar, sonra sabit kalır"], "Işınların geliş açısı küçülür."),
      S(1, "Troposferde yükseldikçe sıcaklık nasıl değişir?", ["Azalır", "Artar", "Aynı kalır", "Gündüz artar"], "Yerden uzaklaştıkça hava soğur."),
      S(1, "Mevsimlerin oluşmasında hangisi etkilidir?", ["Eksen eğikliği ve yıllık hareket", "Güneş'e uzaklık", "Dünya'nın günlük hareketi", "Ay'ın çekimi"], "23° 27′ eğiklik ve dolanma."),
      S(1, "Eş sıcaklık eğrisine ne denir?", ["İzoterm", "İzobar", "İzohips", "İzobat"], "İzoterm."),
      S(2, "21 Haziran'da Güneş ışınları öğle vakti nereye dik gelir?", ["Yengeç Dönencesi", "Oğlak Dönencesi", "Ekvator", "Kutup Dairesi"], "Kuzey'de yaz başlangıcı."),
      S(2, "21 Aralık'ta Türkiye için hangisi doğrudur?", ["En uzun gece yaşanır", "En uzun gündüz yaşanır", "Gece ve gündüz eşittir", "Yaz başlar"], "Kışın başlangıcıdır."),
      S(2, "Türkiye'de dağların genellikle hangi yamacı daha sıcaktır?", ["Güney", "Kuzey", "Doğu", "Hepsi aynı"], "Kuzey Yarım Küre'de güney yamaç Güneş'e dönüktür."),
      S(2, "Denizlerin karalara göre sıcaklığı nasıl değişir?", ["Daha yavaş ısınıp yavaş soğur", "Daha hızlı ısınıp hızlı soğur", "Hiç ısınmaz", "Gece daha hızlı soğur"], "Özgül ısısı yüksektir."),
      S(2, "Şehirlerin çevresindeki kırlardan daha sıcak olmasına ne denir?", ["Kentsel ısı adası", "Sera tarımı", "Fön etkisi", "Bakı"], "Beton, asfalt ve insan faaliyeti."),
      S(2, "Sıcaklık kuşaklarından ılıman kuşağın ortalaması hangi aralıktadır?", ["0 – 20 °C", "20 – 40 °C", "−20 – 0 °C", "10 – 40 °C"], "Sıcak >20, soğuk <0."),
      S(2, "Türkiye'de sıcaklığın batıdan doğuya azalmasının temel nedeni nedir?", ["Yükseltinin artması", "Enlemin büyümesi", "Gece süresinin artması", "Okyanus akıntıları"], "Doğu Anadolu çok yüksektir."),
      S(2, "Türkiye'de güneşlenme süresi en az hangi ilde olabilir?", ["Rize", "Şanlıurfa", "Mardin", "Konya"], "Bulutlu gün çoktur."),
      S(3, "Aynı enlemdeki iki yerden biri 100 m, öteki 2.000 m yükseltidedir. Ne beklenir?", ["Yüksekteki daha soğuktur", "Yüksekteki daha sıcaktır", "İkisi aynıdır", "Alçaktaki daima karlıdır"], "Yükselti arttıkça sıcaklık azalır."),
      S(3, "Aşağıdakilerden hangisinde gece-gündüz sıcaklık farkının en fazla olması beklenir?", ["Çölde", "Okyanus adasında", "Yağmur ormanında", "Deniz kıyısında"], "Nem ve bitki az, fark büyük."),
      S(3, "En yüksek sıcaklıkların Ekvator yerine dönence çöllerinde görülmesinde hangisi etkilidir?", ["Bulut ve nemin az olması", "Güneş'e daha yakın olmaları", "Yükseltinin fazla olması", "Soğuk rüzgârlar"], "Açık gökyüzünde yer daha çok ısınır.")
    ],
    acik: [
      A("Güneş ışınlarının geliş açısını etkileyen faktörleri açıklayınız.", ["Enlem", "Günlük hareket", "Yıllık hareket ve eksen eğikliği", "Eğim ve bakı"]),
      A("Türkiye'de sıcaklık dağılışını nedenleriyle yorumlayınız.", ["Güney-kuzey: enlem", "Batı-doğu: yükselti", "Kıyı-iç fark: denizellik", "Bir örnek yer"]),
      A("Kentsel ısı adasının nedenlerini ve azaltma yollarını yazınız.", ["Beton ve asfalt", "Isıtma, sanayi, trafik", "Yeşil alan", "Rüzgâra açık şehir planı"])
    ],
    uret: uretici("c13", [2, SICAK, a => `“${a}” olayında en etkili faktör hangisidir?`], [2, TARIH, a => `${a} için hangisi doğrudur?`]),
    kartlar: [["Eş sıcaklık eğrisi", "izoterm"], ["Yamacın Güneş'e göre konumu", "bakı"], ["Yengeç Dönencesi'ne dik ışın", "21 Haziran"], ["Oğlak Dönencesi'ne dik ışın", "21 Aralık"], ["Gece-gündüz eşitliği", "ekinoks"], ["Eksen eğikliği", "23° 27′"], ["Şehrin kırdan sıcak olması", "kentsel ısı adası"], ["Türkiye'de güneyden kuzeye soğumanın nedeni", "enlem"]]
  };

  // =====================================================================
  // c14 · Basınç ve rüzgârlar
  // =====================================================================
  const MERKEZ = [["Kışın Türkiye'ye batıdan yağış getiren", "İzlanda alçak basıncı"], ["Kışın soğuk ve yağışsız hava getiren", "Sibirya yüksek basıncı"], ["Yazın Türkiye'yi sıcak ve kurak yapan, Atlas Okyanusu kökenli", "Asor yüksek basıncı"], ["Yazın güneydoğudan genişleyip bunaltıcı sıcak getiren", "Basra alçak basıncı"]];
  const YEREL = [["Gündüz denizden karaya esen", "deniz meltemi"], ["Gece karadan denize esen", "kara meltemi"], ["Gece dağdan vadiye esen", "dağ meltemi"], ["Gündüz vadiden dağa esen", "vadi meltemi"], ["Dağdan alçalırken ısınıp kurutan", "fön"], ["Güneybatıdan ılık esip yağmur getiren", "lodos"], ["Güneydoğudan sıcak, kuru ve tozlu esen", "keşişleme"]];

  const c14 = {
    id: "c14", ad: "Basınç ve Rüzgârlar", sayfa: "106-114",
    anlatim: `
<p>Gazların birim yüzeye yaptığı kuvvet <b>hava basıncıdır</b>. Standart basınç <b>1013 mb</b>'dır (45° enlem, deniz seviyesi, 15 °C). Üstü <b>yüksek</b>, altı <b>alçak</b> basınç sayılır. Eş basınç eğrisi <b>izobar</b>dır.</p>
<h3>Basıncı etkileyenler</h3>
<ul>
<li><b>Yer çekimi:</b> Kutuplara doğru artar, basınç da artar.</li>
<li><b>Yükselti:</b> Yükseldikçe basınç azalır.</li>
<li><b>Sıcaklık:</b> Isınan hava yükselir → alçak basınç. Soğuyan hava çöker → yüksek basınç (<b>termik</b>).</li>
<li><b>Dünya'nın dönmesi:</b> 30° çevresinde hava yığılıp alçalır (yüksek), 60° çevresinde yükselir (alçak) → <b>dinamik</b>.</li>
</ul>
${tablo(["", "Alçak basınç (siklon)", "Yüksek basınç (antisiklon)"], [["Yatay hava", "çevreden merkeze", "merkezden çevreye"], ["Dikey hava", "yükselir", "alçalır"], ["Hava", "bulutlu, yağışlı", "açık, kuru"]])}
<h3>Rüzgâr</h3>
<p>Havanın <b>yüksek basınçtan alçak basınca</b> yatay hareketidir. Basınç farkı büyükse ve yüzey pürüzsüzse hızlı eser; merkezler uzaksa ve sürtünme fazlaysa yavaşlar. Dünya'nın dönmesiyle Kuzey Yarım Küre'de <b>sağa</b>, Güney'de <b>sola</b> sapar. En sık estiği yön <b>hâkim rüzgâr yönüdür</b> (ör. sanayi tesisi, dumanı şehre taşımayacak yere kurulmalı).</p>
<h3>Sürekli rüzgârlar</h3>
${sekilBasinc}
<ul>
<li><b>Alize:</b> 30°'den Ekvator'a; kıtaların <b>doğu</b> kıyılarına yağış.</li>
<li><b>Batı rüzgârları:</b> 30°'den 60°'ye; kıtaların <b>batı</b> kıyılarına yağış.</li>
<li><b>Kutup rüzgârları:</b> Kutuptan 60°'ye; soğuktur.</li>
</ul>
<h3>Tropikal ve mevsimlik rüzgârlar</h3>
<p>Sıcak kuşakta okyanusta oluşan şiddetli rüzgârlar: Doğu Asya'da <b>tayfun</b>, Meksika Körfezi'nde <b>harikeyn</b>, Avustralya'da <b>willy willy</b>.</p>
<p><b>Muson:</b> Yazın okyanustan karaya eser, bol yağış getirir; kışın karadan denize eser, kurudur. En çok Güney ve Güneydoğu Asya'da görülür.</p>
<h3>Yerel rüzgârlar</h3>
${sekilMeltem}
<p><b>Dağ meltemi</b> gece dağdan vadiye, <b>vadi meltemi</b> gündüz vadiden dağa eser. <b>Fön</b>, dağdan alçalırken ısınan kuru rüzgârdır (karı eritir, yangın riski yaratır).</p>
<p><b>Türkiye'de:</b> Kuzeyden <b>yıldız, poyraz (kuzeydoğu), karayel (kuzeybatı)</b> soğutur. Güneyden <b>lodos (güneybatı), kıble, keşişleme (güneydoğu)</b> ısıtır. Gün doğusu doğudan, gün batısı batıdan eser.</p>
<h3>Türkiye'yi etkileyen basınç merkezleri</h3>
${tablo(["Merkez", "Etkisi"], [["İzlanda (dinamik alçak)", "kışın yağış"], ["Sibirya (termik yüksek)", "kışın soğuk, kuru"], ["Asor (dinamik yüksek)", "yazın sıcak-kurak; kışın sıcaklığı yükseltir"], ["Basra (termik alçak)", "yazın sıcak, bunaltıcı, yağışsız"]])}
${ozet(["Yüksekten alçağa eser.", "Alçak: yağışlı; yüksek: açık.", "0° alçak, 30° yüksek, 60° alçak, 90° yüksek."])}`,
    basit: `<p>Şişirilmiş balonun ağzını açınca hava <b>çok olan yerden az olan yere</b> fışkırır. Rüzgâr da yüksek basınçtan alçak basınca eser.</p>`,
    maddeler: ["Basıncı etkileyen etkenleri saydım", "Alçak ve yüksek basıncı karşılaştırdım", "Basınç kuşaklarını ve sürekli rüzgârları yerleştirdim", "Meltem, muson ve fönü açıkladım", "Türkiye'yi etkileyen merkezleri ve yerel rüzgârları söyledim"],
    sorular: [
      S(1, "Rüzgâr hangi yöne doğru eser?", ["Yüksek basınçtan alçak basınca", "Alçak basınçtan yüksek basınca", "Her zaman kuzeye", "Her zaman doğuya"], "Yüksekten alçağa."),
      S(1, "Standart hava basıncı kaç mb'dır?", ["1013", "1000", "760", "1500"], "45° enlem, 0 m, 15 °C."),
      S(1, "Yükselti arttıkça hava basıncı nasıl değişir?", ["Azalır", "Artar", "Değişmez", "İki katına çıkar"], "Üstte gaz azdır."),
      S(1, "Eş basınç eğrisine ne denir?", ["İzobar", "İzoterm", "İzohips", "İzobat"], "İzobar."),
      S(1, "Gündüz denizden karaya esen rüzgâr hangisidir?", ["Deniz meltemi", "Kara meltemi", "Fön", "Dağ meltemi"], "Kara alçak basınç olur."),
      S(2, "Alçak basınç merkezinde hangisi görülür?", ["Yükselici hava hareketi", "Alçalıcı hava hareketi", "Merkezden çevreye hava akışı", "Daima açık hava"], "Yükselen hava bulut ve yağış yapar."),
      S(2, "Ekvator'da sürekli alçak basınç olmasının nedeni nedir?", ["Sürekli ısınma (termik)", "Yer çekiminin çok olması", "Yükseltinin fazla olması", "Soğuk hava çökmesi"], "Isınan hava yükselir."),
      S(2, "30° enlemleri çevresindeki basınç kuşağı hangisidir?", ["Dinamik yüksek basınç", "Termik alçak basınç", "Dinamik alçak basınç", "Termik yüksek basınç"], "Alçalan hava; kurak."),
      S(2, "Kuzey Yarım Küre'de rüzgârlar dönme etkisiyle hangi yöne sapar?", ["Sağa", "Sola", "Sapmaz", "Yukarı"], "Coriolis etkisi."),
      S(2, "30° ile 60° enlemleri arasında esen sürekli rüzgâr hangisidir?", ["Batı rüzgârları", "Alize", "Kutup rüzgârları", "Muson"], "Orta kuşak."),
      S(2, "Yaz musonu için hangisi doğrudur?", ["Denizden karaya eser, bol yağış getirir", "Karadan denize eser, kurudur", "Yalnız kutuplarda görülür", "Gün içinde yön değiştirir"], "Yazın kara alçak basınçtır."),
      S(2, "Dağ yamacından alçalırken ısınan kuru rüzgâr hangisidir?", ["Fön", "Meltem", "Alize", "Karayel"], "Fön."),
      S(2, "Kışın Sibirya yüksek basıncı Türkiye'ye nasıl bir hava getirir?", ["Soğuk ve yağışsız", "Sıcak ve yağışlı", "Nemli ve ılık", "Bunaltıcı sıcak"], "Termik yüksek basınç."),
      S(2, "Aşağıdakilerden hangisi kuzeyden esip sıcaklığı düşüren rüzgârlardandır?", ["Poyraz", "Lodos", "Kıble", "Keşişleme"], "Poyraz kuzeydoğudan eser."),
      S(3, "İki merkez arasındaki basınç farkı artarsa rüzgâr nasıl olur?", ["Hızlanır", "Yavaşlar", "Durur", "Yönü hep tersine döner"], "Fark büyükse hız büyür."),
      S(3, "Bir şehrin hâkim rüzgârı kuzeybatıdan esiyorsa duman çıkaran sanayi şehrin hangi yönüne kurulmalı?", ["Güneydoğusuna", "Kuzeybatısına", "Tam kuzeybatı yakınına", "Fark etmez"], "Rüzgâr dumanı şehirden uzağa, güneydoğuya taşır."),
      S(3, "Kıtaların batı kıyılarına orta kuşakta bol yağış getiren rüzgâr hangisidir?", ["Batı rüzgârları", "Alizeler", "Kutup rüzgârları", "Kara meltemi"], "Okyanustan nem taşır.")
    ],
    acik: [
      A("Alçak ve yüksek basınç merkezlerinin özelliklerini karşılaştırınız.", ["Yatay hava yönü", "Dikey hava hareketi", "Bulut ve yağış", "Sapma ya da örnek"]),
      A("Kara ve deniz meltemlerinin nasıl oluştuğunu açıklayınız.", ["Kara ve denizin farklı ısınması", "Basınç farkı", "Gündüz yönü", "Gece yönü"]),
      A("Türkiye'yi etkileyen basınç merkezlerinin yaz ve kıştaki etkilerini yazınız.", ["İzlanda", "Sibirya", "Asor", "Basra"])
    ],
    uret: uretici("c14", [2, MERKEZ, a => `“${a}” basınç merkezi hangisidir?`], [1, YEREL, a => `“${a}” rüzgâr hangisidir?`]),
    kartlar: [["Eş basınç eğrisi", "izobar"], ["Standart basınç", "1013 mb"], ["0° kuşağı", "termik alçak basınç"], ["30° kuşağı", "dinamik yüksek basınç"], ["60° kuşağı", "dinamik alçak basınç"], ["30°'den Ekvator'a esen", "alize"], ["Mevsime göre yön değiştiren", "muson"], ["Isınıp kurutan yamaç rüzgârı", "fön"], ["Güneybatıdan ılık esen", "lodos"]]
  };

  // =====================================================================
  // c15 · Nem ve yağış
  // =====================================================================
  const HAL = [["Su buharının sıvıya dönüşmesi", "yoğuşma"], ["Su buharının doğrudan buza dönüşmesi", "kırağılaşma"], ["Havadaki su buharı", "nem"], ["Havanın neme doyması için soğuması gereken sıcaklık", "çiy (doyma) noktası"], ["Suyun küreler arasında sürekli yer değiştirmesi", "su döngüsü"]];

  const c15 = {
    id: "c15", ad: "Nem ve Yağış", sayfa: "79-80, 115-117",
    anlatim: `
<p>Su; atmosfer, litosfer, hidrosfer ve biyosfer arasında dolaşır: <b>su döngüsü</b>. Buharlaşma, süblimleşme ve terlemeyle atmosfere geçen su buharına <b>nem</b> denir. Nem sıcaklığı dengeler; fazla nem <b>hissedilen sıcaklığı</b> artırır.</p>
<h3>Doyma ve yoğuşma</h3>
<p>Hava her sıcaklıkta en fazla belli miktarda nem taşır (sıcak hava daha çok). Doyması için soğuması gereken sıcaklık <b>çiy (doyma) noktası</b>dır. Sonrasında su buharı damlaya (<b>yoğuşma</b>) ya da doğrudan buza (<b>kırağılaşma</b>) dönüşür; sis, bulut ve yağış oluşur.</p>
<p><b>Sis:</b> Sıcak-soğuk havanın karşılaşması ya da nemli havanın soğuk yüzeye değmesiyle oluşur; İstanbul ve Çanakkale boğazlarında ulaşımı aksatır.</p>
<p>Atmosferde sıcaklık ve nemi benzer büyük hava parçasına <b>hava kütlesi</b> denir; geldiği yerin özelliğini taşır (Sahra'dan gelen ısıtır).</p>
<h3>Üç yağış türü</h3>
${sekilYagisTur}
${tablo(["Tür", "Nasıl?", "Nerede sık?"], [["Yükselim", "ısınan hava yükselir, sağanak olur; sel yapabilir", "Ekvator çevresi (yıl boyu), karasal bölgeler (mevsimlik)"], ["Yamaç", "nemli hava dağa çarpıp yükselir", "Kuzey Anadolu ve Toros dağlarının denize bakan yamaçları; Himalayaların güneyi"], ["Cephe", "sıcak hava soğuk havanın üstüne çıkar", "orta kuşak"]])}
<h3>Dünya'da yağış</h3>
<p><b>Ek bilgi:</b> Çok yağış alan yerler Ekvator çevresi, muson Asyası ve orta kuşağın batı kıyıları; az yağış alanlar 30° çevresindeki çöller, kıtaların iç kesimleri ve kutuplardır.</p>
<h3>Türkiye'de yağış</h3>
<p>Dağların uzanışı, yükselti, denizler, bakı ve basınç merkezleri etkiler.</p>
<ul>
<li><b>Çok:</b> Doğu ve Batı Karadeniz kıyıları, Akdeniz'in dağlık güneye bakan yamaçları, Kıyı Ege dağları. <b>En çok: Rize.</b></li>
<li><b>Az:</b> İç Anadolu, Doğu Anadolu'nun çukur yerleri, Şanlıurfa çevresi. <b>En az: Iğdır ve Tuz Gölü çevresi.</b></li>
</ul>
${karistirma(["<b>Yamaç</b> yağışı dağla, <b>cephe</b> yağışı iki hava kütlesiyle, <b>yükselim</b> ısınmayla oluşur.", "Yağış <b>mm</b> ile ölçülür."])}
${ozet(["Nem soğuyunca yoğuşur.", "Yükselim, yamaç, cephe.", "Türkiye: en çok Rize, en az Iğdır–Tuz Gölü."])}`,
    basit: `<p>Buzlu bardağın dışı terler: havadaki görünmez su <b>soğuyunca damla olur</b>. Bulut da böyle oluşur. Havayı yukarı çıkaran üç şey var: <b>ısınmak, dağ, başka bir hava</b>.</p>`,
    maddeler: ["Nem ve su döngüsünü açıkladım", "Çiy noktası ve yoğuşmayı anlattım", "Üç yağış türünü ayırdım", "Türkiye'de çok ve az yağış alan yerleri söyledim", "Yağışın az ya da çok olmasının nedenini yorumladım"],
    sorular: [
      S(1, "Atmosferdeki su buharına ne denir?", ["Nem", "Sis", "Dolu", "Kırağı"], "Nem."),
      S(1, "Isınan havanın yükselmesiyle oluşan yağış hangisidir?", ["Yükselim yağışı", "Yamaç yağışı", "Cephe yağışı", "Muson"], "Konveksiyonel yağış."),
      S(1, "Nemli havanın dağa çarpıp yükselmesiyle oluşan yağış hangisidir?", ["Yamaç yağışı", "Cephe yağışı", "Yükselim yağışı", "Çiy"], "Orografik yağış."),
      S(1, "Sıcak ve soğuk hava kütlelerinin karşılaşmasıyla oluşan yağış hangisidir?", ["Cephe yağışı", "Yamaç yağışı", "Yükselim yağışı", "Kırağı"], "Frontal yağış."),
      S(1, "Türkiye'de en fazla yağış alan il hangisidir?", ["Rize", "Konya", "Iğdır", "Şanlıurfa"], "Rize."),
      S(1, "Yağış miktarı hangi birimle ifade edilir?", ["mm", "mb", "°C", "km/sa"], "Milimetre."),
      S(2, "Havanın neme doyması için soğuması gereken sıcaklığa ne denir?", ["Çiy noktası", "Donma noktası", "Kaynama noktası", "İndirgenmiş sıcaklık"], "Doyma (çiy) noktası."),
      S(2, "Su buharının doğrudan buza dönüşmesine ne denir?", ["Kırağılaşma", "Yoğuşma", "Buharlaşma", "Terleme"], "Kırağılaşma."),
      S(2, "Orta kuşakta yaygın olan yağış türü hangisidir?", ["Cephe", "Yalnız yükselim", "Yalnız kırağı", "Muson"], "Farklı hava kütleleri burada karşılaşır."),
      S(2, "Türkiye'de en az yağış alan yerlerden biri hangisidir?", ["Tuz Gölü çevresi", "Rize kıyıları", "Antalya'nın dağlık kesimi", "Batı Karadeniz kıyıları"], "Iğdır ve Tuz Gölü çevresi."),
      S(2, "Ekvator çevresinde yıl boyu hangi yağış görülür?", ["Yükselim", "Cephe", "Kar", "Yalnız kırağı"], "Sürekli ısınma havayı yükseltir."),
      S(2, "Havadaki nem oranı yüksek olunca hissedilen sıcaklık ne olur?", ["Artar", "Azalır", "Değişmez", "Sıfır olur"], "Ter zor buharlaşır."),
      S(3, "Kuzey Anadolu Dağları'nın denize bakan yamaçlarının çok yağış almasının nedeni nedir?", ["Nemli havanın dağlara çarpıp yükselmesi", "Çöl rüzgârları", "Yükseltinin olmaması", "Sürekli yüksek basınç"], "Yamaç yağışı."),
      S(3, "İç Anadolu'nun az yağış almasında hangisi en etkilidir?", ["Dağların deniz etkisinin içeriye girmesini engellemesi", "Ekvator'a yakın olması", "Okyanus akıntıları", "Yükseltisinin deniz seviyesinde olması"], "Nemli hava dağların dış yamacına yağış bırakır."),
      S(3, "Aynı miktarda nem içeren hava soğutulursa ne beklenir?", ["Doymaya yaklaşır ve yoğuşabilir", "Daha fazla nem isteyip kurur", "Basıncı yok olur", "Su buharı oksijene döner"], "Soğuk hava daha az nem taşır."),
      S(3, "Aşağıdakilerden hangisinde yoğuşma görülmez?", ["Buharlaşan gölün suyunun azalması", "Sis oluşması", "Soğuk bardağın buğulanması", "Bulut oluşması"], "Buharlaşma, yoğuşmanın tersidir.")
    ],
    acik: [
      A("Yağış oluşum türlerini birer örnek yerle açıklayınız.", ["Yükselim", "Yamaç", "Cephe", "Örnek yerler"]),
      A("Türkiye'de yağışın dağılışını nedenleriyle yorumlayınız.", ["Çok yağış alan yerler", "Az yağış alan yerler", "Dağların uzanışı", "Denizellik ve nem"]),
      A("Su buharının yağışa dönüşme sürecini anlatınız.", ["Buharlaşma", "Yükselme ve soğuma", "Çiy noktası ve yoğuşma", "Bulut ve yağış"])
    ],
    uret: uretici("c15", [2, HAL, a => `“${a}” neye denir?`]),
    kartlar: [["Havadaki su buharı", "nem"], ["Doyma sıcaklığı", "çiy noktası"], ["Buharın damlaya dönmesi", "yoğuşma"], ["Buharın doğrudan buza dönmesi", "kırağılaşma"], ["Isınmayla oluşan yağış", "yükselim yağışı"], ["Dağ yamacında oluşan yağış", "yamaç yağışı"], ["İki hava karşılaşınca oluşan yağış", "cephe yağışı"], ["En çok yağış alan ilimiz", "Rize"]]
  };

  // =====================================================================
  // c16 · İklim türleri ve dağılışı
  // =====================================================================
  const NEREDE = [["Ekvatoral iklim", "Amazon ve Kongo havzaları, Endonezya"], ["Çöl iklimi", "Sahra, Arabistan, Avustralya'nın içi"], ["Akdeniz iklimi", "Akdeniz çevresi, Kaliforniya, Orta Şili"], ["Okyanusal iklim", "Batı Avrupa, Yeni Zelanda"], ["Muson iklimi", "Hindistan ve Güneydoğu Asya"], ["Sert karasal iklim", "Sibirya ve Kanada'nın içleri"], ["Kutup iklimi", "Grönland ve Antarktika"], ["Savan iklimi", "Ekvator ormanlarının kuzey ve güneyi (Sudan, Brezilya içleri)"]];
  const OZELLIK = [["Her mevsim sıcak ve çok yağışlı", "ekvatoral iklim"], ["Bir yağışlı, bir kurak dönemi olan sıcak iklim; uzun ot toplulukları", "savan iklimi"], ["Yazı sıcak-kurak, kışı ılık-yağışlı", "Akdeniz iklimi"], ["Her mevsim yağışlı, serin yazlı, ılık kışlı", "okyanusal iklim"], ["Yağış çok az, gece-gündüz farkı büyük", "çöl iklimi"], ["Çok uzun ve çok soğuk kış, iğne yapraklı orman", "sert karasal iklim"], ["Kısa serin yaz, yosun ve likenler", "tundra iklimi"]];
  const TRIKLIM = [["Rize", "Karadeniz iklimi"], ["Trabzon", "Karadeniz iklimi"], ["Antalya", "Akdeniz iklimi"], ["İzmir", "Akdeniz iklimi"], ["Konya", "karasal iklim"], ["Şanlıurfa", "karasal iklim"], ["Kars", "sert karasala geçiş / sert karasal"], ["Erzurum", "sert karasala geçiş / sert karasal"]];

  const c16 = {
    id: "c16", ad: "İklim Türleri: Hangi İklim Nerede?", sayfa: "118-120",
    anlatim: `
<p>Sıcaklık, basınç, rüzgâr, nem ve yağışın uzun yıllık ortalamaları benzer olan geniş alanlar aynı <b>iklim bölgesidir</b> (makroklima). Küçük bir alanın özel iklimine <b>mikroklima</b> denir. İklimi enlem, karasallık–denizellik, akıntılar ve yer şekilleri farklılaştırır.</p>
<h3>Üç büyük grup</h3>
${tablo(["Grup", "İklimler"], [["Sıcak (tropikal kuşak)", "ekvatoral, savan, çöl, muson"], ["Ilıman (30°–60°)", "Akdeniz, okyanusal, ılıman karasal (step), sert karasal"], ["Soğuk", "tundra (kutup altı), kutup, yüksek dağ"]])}
<h3>Enleme ve kıyıya göre nerede?</h3>
<p>Aşağıdaki şekil ezber için basitleştirilmiştir. Güney Yarım Küre'de sıra Ekvator'dan güneye benzer biçimde tekrarlanır; ama orada tundra ve sert karasal için yeterli kara yoktur.</p>
${sekilKusak}
<h3>Dünya üzerinde örnek yerler</h3>
${sekilDunyaYer}
<h3>Tek tek iklimler</h3>
<p>Kitap iklimlerin adlarını ve haritasını verir; sıcaklık, yağış ve bitki örtüsü ayrıntıları <b>ek bilgidir</b>.</p>
${tablo(["İklim", "Nerede?", "Sıcaklık – yağış", "Bitki"], [
      ["Ekvatoral", "0–10°: Amazon, Kongo, Endonezya", "yıl boyu sıcak (25 °C üstü), her mevsim bol yağış", "yağmur ormanı"],
      ["Savan", "yaklaşık 10–20°: Afrika, Brezilya, Kuzey Avustralya", "sıcak; yaz yağışlı, kış kurak", "uzun otlar (savan)"],
      ["Muson", "Hindistan, Güneydoğu Asya", "yaz çok yağışlı, kış kurak", "muson ormanı"],
      ["Çöl", "dönenceler çevresi: Sahra, Arabistan, İç Avustralya, Atacama; iç Asya", "yağış çok az (250 mm altı), gece-gündüz farkı büyük", "kaktüs, seyrek ot"],
      ["Akdeniz", "30–40° batı kıyıları: Akdeniz çevresi, Kaliforniya, Orta Şili, Güney Afrika ucu, Güneybatı Avustralya", "yaz sıcak-kurak, kış ılık-yağışlı", "maki"],
      ["Okyanusal", "40–60° batı kıyıları: Batı Avrupa, Kanada'nın batı kıyısı, Güney Şili, Yeni Zelanda", "her mevsim yağışlı, yaz serin, kış ılık", "yayvan yapraklı orman"],
      ["Karasal (step)", "orta kuşağın iç kesimleri: Orta Asya, ABD iç ovaları", "yaz sıcak, kış soğuk, az yağış", "bozkır"],
      ["Sert karasal", "Sibirya, Kanada", "kış çok soğuk ve uzun", "iğne yapraklı orman (tayga)"],
      ["Tundra", "Kuzey Buz Denizi kıyıları", "kısa serin yaz", "yosun, liken"],
      ["Kutup", "Grönland içleri, Antarktika", "yıl boyu 0 °C altı", "bitki yok denecek kadar az"],
      ["Yüksek dağ", "Himalaya–Tibet, And, Kayalık Dağları", "yükseltiyle soğuk", "yükseldikçe orman → çayır → kar"]])}
<h3>Türkiye'de iklimler</h3>
<p>Türkiye konumca Akdeniz iklim kuşağındadır; ama kısa mesafede değişen yükselti, denizellik–karasallık ve dağların uzanışı farklı iklimler oluşturur. Üç büyük tür: <b>Akdeniz, Karadeniz, karasal</b>. Aralarında dereceli <b>geçiş bölgeleri</b> vardır; kesin sınır çizilemez.</p>
${sekilTurkiyeIklim}
${tablo(["İklim", "Nerede?", "Özellik (ek bilgi)"], [
      ["Akdeniz", "Akdeniz ve Ege kıyıları, Güney Marmara kıyıları", "yaz sıcak-kurak, kış ılık-yağışlı; maki"],
      ["Karadeniz", "Karadeniz kıyıları", "her mevsim yağışlı, yaz-kış farkı az; gür orman"],
      ["Karasal", "İç, Doğu ve Güneydoğu Anadolu", "yaz sıcak, kış soğuk, az yağış; bozkır. Güneydoğu'da yaz çok sıcak"],
      ["Sert karasala geçiş", "Erzurum–Kars çevresi, Güneydoğu ucunun dağlık kesimi", "uzun, karlı, çok soğuk kış"],
      ["Geçiş alanları", "Marmara; Uşak–Afyon–Kütahya (Akdeniz–karasal)", "iki iklimin özelliği birlikte"]])}
<h3>İklim grafiği okuma</h3>
<p>Çizgi genellikle <b>sıcaklığı</b> (°C), sütunlar <b>yağışı</b> (mm) gösterir. En sıcak-soğuk ayı, yıllık sıcaklık farkını ve yağışın mevsimlere dağılışını oku. Örnek: Girne'de sıcaklık yaklaşık 10–27 °C, yağış kışın çok, yazın az → Akdeniz iklimi.</p>
${karistirma(["<b>Akdeniz</b>: yaz kurak. <b>Okyanusal/Karadeniz</b>: yaz da yağışlı.", "<b>Savan</b> ve <b>muson</b> ikisi de yaz yağışlıdır; muson Asya'daki mevsimlik rüzgârla oluşur."])}
${ozet(["Sıcak: ekvatoral, savan, çöl, muson.", "Ilıman: Akdeniz, okyanusal, step, sert karasal.", "Soğuk: tundra, kutup, yüksek dağ.", "Türkiye: Akdeniz, Karadeniz, karasal + geçişler."])}`,
    basit: `<p>Ekvator'dan yukarı yürü: <b>orman</b> (hep yağmur) → <b>savan</b> (yarı yıl yağmur) → <b>çöl</b> → <b>Akdeniz</b> (yazı kuru) → <b>okyanusal / karasal</b> → <b>tayga</b> → <b>tundra</b> → <b>buz</b>.</p>
<p>Türkiye'de ise: <b>kuzey kıyı</b> hep yağmurlu, <b>güney ve batı kıyı</b> yazın kuru, <b>içerisi</b> yazın sıcak kışın soğuk, <b>kuzeydoğu</b> buz gibi.</p>`,
    maddeler: ["İklimleri üç gruba ayırdım", "Her iklimin Dünya'da görüldüğü yeri söyledim", "Akdeniz, okyanusal ve karasalı karşılaştırdım", "Türkiye'de iklim türlerini haritada gösterdim", "Bir iklim grafiğini yorumladım"],
    sorular: [
      S(1, "Her mevsim sıcak ve bol yağışlı iklim hangisidir?", ["Ekvatoral", "Akdeniz", "Tundra", "Çöl"], "Ekvator çevresi."),
      S(1, "Yazı sıcak-kurak, kışı ılık-yağışlı iklim hangisidir?", ["Akdeniz", "Okyanusal", "Ekvatoral", "Kutup"], "Akdeniz iklimi."),
      S(1, "Sahra'da hangi iklim görülür?", ["Çöl", "Muson", "Okyanusal", "Tundra"], "Dünyanın en büyük sıcak çölü."),
      S(1, "Muson iklimi en belirgin nerede görülür?", ["Güney ve Güneydoğu Asya", "Kuzey Avrupa", "Grönland", "Sahra"], "Hindistan ve çevresi."),
      S(1, "Aşağıdakilerden hangisi soğuk iklimlerdendir?", ["Tundra", "Savan", "Muson", "Akdeniz"], "Tundra = kutup altı."),
      S(1, "Türkiye'nin Karadeniz kıyılarındaki iklim için hangisi doğrudur?", ["Her mevsim yağışlıdır", "Yazları tamamen kuraktır", "Yıl boyu karlıdır", "Çöl iklimidir"], "Karadeniz iklimi."),
      S(2, "Okyanusal iklim genellikle kıtaların hangi kıyılarında görülür?", ["Orta kuşağın batı kıyıları", "Orta kuşağın doğu kıyıları", "Ekvator'un doğu kıyıları", "Kutup kıyıları"], "Batı rüzgârları nem getirir (Batı Avrupa)."),
      S(2, "Aşağıdakilerden hangisinde Akdeniz iklimi görülür?", ["Kaliforniya", "Sibirya", "Kongo Havzası", "Grönland"], "Orta Şili ve Güney Afrika ucu da örnektir."),
      S(2, "Sert karasal iklim en çok nerede görülür?", ["Sibirya ve Kanada", "Amazon Havzası", "Arabistan", "Endonezya"], "Kıta içleri, yüksek enlemler."),
      S(2, "Aşağıdakilerden hangisi ılıman iklim değildir?", ["Savan", "Okyanusal", "Akdeniz", "Step"], "Savan sıcak iklimdir."),
      S(2, "Türkiye'de Erzurum–Kars çevresinde hangi özellik görülür?", ["Uzun ve çok soğuk kış", "Her mevsim yağmur ormanı", "Ilık kış, kurak yaz", "Yıl boyu sıcak"], "Yükselti fazla; sert karasala geçiş."),
      S(2, "Konya'da görülen iklim hangisidir?", ["Karasal", "Karadeniz", "Akdeniz", "Ekvatoral"], "İç Anadolu."),
      S(2, "Küçük bir alanda çevresinden farklı görülen özel iklime ne denir?", ["Mikroklima", "Makroklima", "Ekinoks", "Albedo"], "Mikroklima."),
      S(2, "Aşağıdakilerden hangisi Türkiye'deki üç büyük iklim türünden biri değildir?", ["Okyanusal", "Akdeniz", "Karadeniz", "Karasal"], "Üç tür: Akdeniz, Karadeniz, karasal."),
      S(3, "Bir merkezde sıcaklık yıl boyu 25 °C üstünde, yazın çok yağış var, kış belirgin kurak. Hangisi olabilir?", ["Savan", "Ekvatoral", "Akdeniz", "Okyanusal"], "Ekvatoralde kurak mevsim yoktur."),
      S(3, "Grafikte yağışın çoğu kışın, temmuz-ağustos neredeyse yağışsız, ocak ortalaması 10 °C. İklim hangisidir?", ["Akdeniz", "Karadeniz", "Sert karasal", "Ekvatoral"], "Kışı ılık, yazı kurak."),
      S(3, "Türkiye'de kısa mesafede farklı iklimler görülmesinin nedeni hangisidir?", ["Yükselti, dağların uzanışı ve denizellik", "Ülkenin çok geniş enlem aralığı", "Okyanus akıntıları", "Kutuplara yakınlık"], "Yer şekilleri iklimi hızla değiştirir.")
    ],
    acik: [
      A("Sıcak, ılıman ve soğuk iklimlere birer örnek vererek nerede görüldüklerini yazınız.", ["Sıcak iklim ve yeri", "Ilıman iklim ve yeri", "Soğuk iklim ve yeri", "Enlemle ilişki"]),
      A("Türkiye'deki üç büyük iklim türünü görüldükleri yerlerle karşılaştırınız.", ["Akdeniz", "Karadeniz", "Karasal", "Geçiş bölgeleri"]),
      A("Akdeniz iklimi ile okyanusal iklimi karşılaştırınız.", ["Yaz yağışı farkı", "Sıcaklık farkı", "Görüldüğü enlem", "Bitki örtüsü"])
    ],
    uret: uretici("c16", [2, NEREDE, a => `${a} en belirgin olarak nerede görülür?`], [2, OZELLIK, a => `“${a}” hangi iklimdir?`], [1, TRIKLIM, a => `${a} çevresinde hangi iklim etkilidir?`]),
    kartlar: [["Amazon ve Kongo'nun iklimi", "ekvatoral"], ["Sahra'nın iklimi", "çöl"], ["Hindistan'ın mevsimlik yağışlı iklimi", "muson"], ["Yazı kurak, kışı ılık-yağışlı", "Akdeniz"], ["Batı Avrupa'nın iklimi", "okyanusal"], ["Sibirya'nın iklimi", "sert karasal"], ["Yosun-likenli iklim", "tundra"], ["Grönland içlerinin iklimi", "kutup"], ["Küçük alanın özel iklimi", "mikroklima"]]
  };

  // =====================================================================
  // c17 · İklim değişikliği
  // =====================================================================
  const NEDEN = [["Güneş'ten alınan enerjideki değişim (yörünge, eksen eğikliği)", "doğal etken"], ["Levha hareketleri", "doğal etken"], ["Volkanik patlamalar", "doğal etken"], ["Fosil yakıt kullanan sanayi", "insan faaliyeti"], ["Ormanların yok edilmesi", "insan faaliyeti"], ["Motorlu taşıt kullanımı", "insan faaliyeti"]];
  const SONUC = [["Buzulların ve deniz buzlarının erimesi", "kriyosfer"], ["Okyanusların ısınması ve deniz seviyesi", "hidrosfer"], ["Bitkilerin erken çiçek açması", "biyosfer"], ["Sıcak hava dalgalarının sıklaşması", "atmosfer"]];

  const c17 = {
    id: "c17", ad: "Küresel İklim Değişikliği", sayfa: "121-131",
    anlatim: `
<p>İklim sistemindeki değişimler sonucu iklimin <b>dünya ölçeğinde</b> değişmesine <b>küresel iklim değişikliği</b> denir. Nedenleri doğal ve beşerîdir. Bilim insanları geçmişi fosiller, ağaç halkaları, buzul örnekleri, göl-deniz tortulları gibi kanıtlarla araştırır.</p>
<h3>Doğal nedenler</h3>
<ul>
<li><b>Işınımsal etkenler:</b> Güneş'ten alınan-uzaya verilen enerji dengesinin değişmesi. Eksen eğikliği on binlerce yılda 22,1°–24,5° arasında oynar.</li>
<li><b>Sera gazlarındaki değişim:</b> volkanlar, canlı etkinlikleri.</li>
<li><b>Tektonik hareketler:</b> Kıtaların yeri değişir (Hindistan soğuk güneyden kuzeye kayıp ısındı); Panama'nın kapanması okyanus akıntılarını değiştirdi.</li>
</ul>
<h3>Sera etkisi</h3>
<p>Su buharı, karbondioksit, metan gibi <b>sera gazları</b> ısıyı tutar. Doğal sera etkisi olmasaydı Dünya'nın ortalaması 15 °C değil yaklaşık <b>−18 °C</b> olurdu. Sorun, etkinin <b>aşırı güçlenmesidir</b>.</p>
${sekilSera}
<h3>İnsan faaliyetleri</h3>
<p><b>Sanayi Devrimi</b>'nden sonra fosil yakıtlar, sanayi, ulaşım, tarım, kentleşme ve orman tahribi sera gazlarını artırdı. İnsanın baskın etkisinin görüldüğü döneme <b>Antroposen</b> denir. 2019 salımının yaklaşık %33'ü enerji, %24'ü sanayi, %22'si tarım-ormancılık, %15'i ulaşım, %6'sı binalardandır.</p>
<h3>Geçmişte</h3>
<p>Dünya defalarca sıcak çağ ve buzul çağı yaşadı. Son buzul çağı yaklaşık 10 bin yıl önce bitti; o dönemde deniz seviyesi düşüktü, bitkilerin yayılış alanları farklıydı.</p>
<h3>Bugünkü etkiler</h3>
<ul>
<li>20. yüzyılda sıcaklık yaklaşık <b>0,74 °C</b> arttı.</li>
<li>Her 1 °C ısınma havadaki nemi yaklaşık %7 artırır; yağış düzeni değişir.</li>
<li>Buzullar, deniz buzu, donmuş toprak azalır; deniz seviyesi yükselir.</li>
<li>Bitkiler erken yapraklanıp çiçek açar.</li>
<li>Sel, kuraklık, sıcak hava dalgası, kasırga artar.</li>
</ul>
<h3>Gelecek öngörüleri</h3>
<ul>
<li>Deniz seviyesi yükselir; Maldivler gibi alçak adalar risk altında.</li>
<li>Türkiye'de sıcaklık 2070'lerde 1961–1990'a göre 4–5 °C artabilir; Ege ve Akdeniz'de yağış azalıp Karadeniz'de artabilir.</li>
<li>Su sıkıntısı, hastalık taşıyan canlıların yayılması, <b>iklim göçleri</b>.</li>
</ul>
<p><b>Ne yapabiliriz? (ek bilgi)</b> Enerji ve su tasarrufu, yenilenebilir enerji, toplu taşıma, ağaçlandırma, daha az israf.</p>
${karistirma(["<b>Sera etkisi</b> doğaldır ve gereklidir; sorun güçlenmesidir.", "<b>Ozon incelmesi</b> ile <b>küresel ısınma</b> aynı şey değildir (ek bilgi)."])}
${ozet(["Nedenler: doğal + insan.", "Sera gazları: su buharı, CO₂, metan.", "Sonuç: ısınma, erime, deniz yükselmesi, aşırı olaylar, göç."])}`,
    basit: `<p>Güneşte park etmiş kapalı araba gibi: ışık girer, ısı zor çıkar. Dünya'nın “camı” sera gazlarıdır. Cam ne kadar kalınlaşırsa içerisi o kadar ısınır.</p>`,
    maddeler: ["Doğal ve beşerî nedenleri ayırdım", "Sera etkisini açıkladım", "İklim değişikliğinin kürelere etkisini anlattım", "Türkiye için öngörüleri söyledim", "Bireysel ve toplumsal önlem yazdım"],
    sorular: [
      S(1, "Aşağıdakilerden hangisi sera gazıdır?", ["Metan", "Azot", "Argon", "Neon"], "Metan, CO₂ ve su buharı ısıyı tutar."),
      S(1, "İklim değişikliğinin insan kaynaklı nedenlerinden biri hangisidir?", ["Fosil yakıt kullanımı", "Eksen eğikliğinin değişmesi", "Levha hareketleri", "Güneş enerjisindeki doğal değişim"], "Diğerleri doğaldır."),
      S(1, "Aşağıdakilerden hangisi doğal nedendir?", ["Tektonik hareketler", "Sanayi", "Ulaşım", "Orman kesimi"], "Levha hareketleri doğaldır."),
      S(1, "Sera gazlarının ısıyı tutmasına ne denir?", ["Sera etkisi", "Albedo", "Ekinoks", "Fön"], "Sera etkisi."),
      S(1, "İnsan etkisinin öne çıktığı döneme verilen ad hangisidir?", ["Antroposen", "Buzul çağı", "Orta Çağ", "Ekinoks"], "İnsan Çağı."),
      S(2, "Sera etkisi hiç olmasaydı Dünya'nın ortalama sıcaklığı yaklaşık ne olurdu?", ["−18 °C", "15 °C", "0 °C", "30 °C"], "Sera etkisi yaşam için gereklidir."),
      S(2, "İnsan etkisinin küresel boyuta ulaşmasında dönüm noktası hangisidir?", ["Sanayi Devrimi", "Yazının icadı", "Coğrafi keşifler", "Tarımın başlaması"], "Fosil yakıt kullanımı arttı."),
      S(2, "2019 verilerine göre sera gazı salımında en büyük pay hangi sektördedir?", ["Enerji", "Ulaşım", "Konut", "Turizm"], "Yaklaşık %33."),
      S(2, "Küresel ısınmanın kriyosfere etkisi hangisidir?", ["Buzulların küçülmesi", "Deniz buzlarının artması", "Permafrostun genişlemesi", "Kar süresinin uzaması"], "Erime."),
      S(2, "Aşağıdakilerden hangisi geçmiş iklimleri araştırmada kanıt olarak kullanılır?", ["Ağaç yaş halkaları", "Siyasi haritalar", "Nüfus sayımı tahminleri", "Navigasyon"], "Halka genişliği o yılın koşullarını gösterir."),
      S(2, "Küresel ısınmayla deniz seviyesinin yükselmesinden en çok kim etkilenir?", ["Alçak adalar", "Yüksek platolar", "Dağ köyleri", "Kıta içi şehirler"], "Maldivler gibi."),
      S(2, "Aşağıdakilerden hangisi iklim değişikliğini azaltmaya yardım eder?", ["Yenilenebilir enerji kullanmak", "Ormanları tarlaya çevirmek", "Daha çok kömür yakmak", "Tek kişilik araç kullanımını artırmak"], "Sera gazı salımı azalır."),
      S(3, "Buzullar eridikçe ısınmanın daha da hızlanmasının nedeni nedir?", ["Yansıtma azalır, yüzey daha çok ısı emer", "Güneş yaklaşır", "Sera gazları yok olur", "Deniz seviyesi düşer"], "Albedo azalır."),
      S(3, "Öngörülere göre Türkiye'de yağış 2080'e doğru nasıl değişebilir?", ["Ege-Akdeniz'de azalıp Karadeniz'de artabilir", "Her yerde aynı oranda artar", "Karadeniz'de azalıp Akdeniz'de artar", "Hiç değişmez"], "Bölgeden bölgeye farklıdır."),
      S(3, "Sıcaklık artarsa yüksek dağların zirvesine yakın yaşayan bitkiler için ne beklenir?", ["Gidecek daha yüksek yer bulamayıp yok olabilirler", "Daha yükseğe kolayca çıkarlar", "Sayıları kesin artar", "Kutuplara bir günde taşınırlar"], "Dağ zirvesinin üstü yoktur."),
      S(3, "Aşağıdakilerden hangisi iklim değişikliğinin beşerî sonucudur?", ["İklim göçleri", "Buzulların erimesi", "Okyanusun asitliğinin değişmesi", "Çiçeklenmenin erkene kayması"], "İnsanların yer değiştirmesi beşerîdir.")
    ],
    acik: [
      A("İklim değişikliğinin doğal ve insan kaynaklı nedenlerini karşılaştırınız.", ["En az iki doğal neden", "En az iki insan kaynaklı neden", "Zaman ölçeği farkı", "Sera gazlarıyla ilişki"]),
      A("İklim değişikliğinin iklim sistemi bileşenlerine etkilerini yazınız.", ["Kriyosfer", "Hidrosfer", "Biyosfer", "Atmosfer"]),
      A("İklim değişikliğine karşı alınabilecek önlemleri açıklayınız.", ["Bireysel önlem", "Toplumsal/devlet önlemi", "Enerji", "Orman ve su"])
    ],
    uret: uretici("c17", [1, NEDEN], [2, SONUC, a => `“${a}” en çok hangi bileşenle ilgilidir?`]),
    kartlar: [["Isıyı tutan gazlar", "sera gazları"], ["İnsan Çağı", "Antroposen"], ["Sera etkisi olmasa ortalama", "−18 °C"], ["20. yüzyıldaki artış", "0,74 °C"], ["Levha hareketi hangi etken?", "doğal"], ["Fosil yakıtın artmaya başladığı dönem", "Sanayi Devrimi"], ["Donmuş toprak", "permafrost"], ["Kuraklaşan yerlerden ayrılma", "iklim göçü"]]
  };

  // =====================================================================
  const uniteler = [
    { id: "cog-t2", ad: "2. Tema: Mekânsal Bilgi Teknolojileri", konular: [c6, c7, c8, c9, c10] },
    { id: "cog-t3", ad: "3. Tema: Doğal Sistemler ve Süreçler (İklim)", konular: [c11, c12, c13, c14, c15, c16, c17] }
  ];
  const ders = window.DERSLER.find(d => d.id === "cografya");
  if (ders) ders.uniteler.push(...uniteler);
  else window.DERSLER.push({ id: "cografya", ad: "Coğrafya", uniteler });
})();
