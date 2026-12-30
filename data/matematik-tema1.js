// Matematik 9 · 1. Tema: Sayılar
// Konu sırası, tanımlar ve gösterim MEB 9. Sınıf Matematik Ders Kitabı 1. kitap (Türkiye Yüzyılı Maarif Modeli), s. 10-87.
// Anlatım, örnekler, şekiller ve sorular kitaptan kopyalanmadan yeniden yazıldı.
// Not: s, secenekler, cozum, cevaplar düz metindir (HTML yok). K cevapları yalnızca negatif olmayan tam sayı ya da sözcüktür,
// çünkü uygulama cevabı karşılaştırırken eksi, virgül, kesir ve kök işaretlerini siler.
(function () {
  const { sec, karis, tam, S, K, A, uret, svg, yazi, cizgi, daire, ok, hatirla, karistirma, ozet } = window.ORTAK;

  // ---- küçük yardımcılar ----
  const UST = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  const us = n => String(n).split("").map(c => UST[c]).join("");
  const eksi = n => String(n).replace("-", "−");               // metinde gerçek eksi işareti
  const par = n => (n < 0 ? "(" + eksi(n) + ")" : String(n));
  const sifirsiz = (a, b) => { let x = 0; while (!x) x = tam(a, b); return x; };
  // doğru seçenek + yanlış adaylardan birbirinden farklı üç tanesi
  const sik = (z, s, dogru, yanlislar, cozum) => S(z, s, [String(dogru), ...karis([...new Set(yanlislar.map(String))].filter(x => x !== String(dogru))).slice(0, 3)], cozum);
  const kisa = (z, s, cevap, cozum) => K(z, s, Array.isArray(cevap) ? cevap.map(String) : [String(cevap)], cozum);
  const ornek = (baslik, adimlar) => `<h3>✏️ Örnek: ${baslik}</h3><ol>${adimlar.map(x => `<li>${x}</li>`).join("")}</ol>`;
  const kok = (k, x) => (k === 2 ? "" : us(k)) + "√" + x;      // kok(3, 5) → ³√5
  const KARESIZ = [2, 3, 5, 6, 7];

  // ---- şekiller ----
  const kutucuk = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}"/>`;

  const sekilUs = svg(176, "Üs bir azalınca sonuç tabana bölünür (taban 2)",
    [["2³", "8"], ["2²", "4"], ["2¹", "2"], ["2⁰", "1"], ["2⁻¹", "1/2"], ["2⁻²", "1/4"]].map((s, i) =>
      kutucuk(40, 4 + i * 29, 90, 23, "r" + (i % 4)) + yazi(85, 20 + i * 29, s[0], "koyu") + yazi(175, 20 + i * 29, "= " + s[1], "sol") +
      (i < 5 ? ok(245, 18 + i * 29, 245, 41 + i * 29) + yazi(272, 34 + i * 29, "÷ 2") : "")).join(""));

  const sekilKok = svg(190, "Karenin alanı 10 ise bir kenarı √10 birimdir",
    kutucuk(90, 20, 135, 135, "r0") + yazi(157, 92, "Alan = 10", "koyu") + yazi(157, 14, "√10") + yazi(245, 92, "√10") +
    yazi(157, 178, "√9 = 3 < √10 < √16 = 4"));

  // sayı doğrusu parçası: y yüksekliği, a ve b noktaları, uçlar dolu mu
  const ucNokta = (x, y, dolu) => daire(x, y, 6, dolu ? "uc" : "zar");
  const aralikCiz = (y, etiket, sol, sag) => cizgi(20, y, 74, y) + `<line x1="86" y1="${y}" x2="214" y2="${y}" class="egri"/>` + cizgi(226, y, 280, y) +
    ucNokta(80, y, sol) + ucNokta(220, y, sag) + yazi(80, y + 22, "a") + yazi(220, y + 22, "b") + yazi(150, y - 10, etiket);
  const sekilAralik = svg(230, "Dolu nokta: uç dâhil. Boş nokta: uç dâhil değil.",
    aralikCiz(26, "(a, b): a < x < b", false, false) + aralikCiz(84, "[a, b]: a ≤ x ≤ b", true, true) +
    aralikCiz(142, "[a, b): a ≤ x < b", true, false) + aralikCiz(200, "(a, b]: a < x ≤ b", false, true));

  const sekilKume = svg(200, "A ve B kümeleri: ortadaki bölüm kesişimdir",
    daire(120, 95, 78, "zar") + daire(200, 95, 78, "zar") + yazi(78, 99, "A \\ B") + yazi(160, 99, "A ∩ B") + yazi(242, 99, "B \\ A") +
    yazi(65, 28, "A") + yazi(255, 28, "B") + yazi(160, 194, "İki dairenin tamamı: A ∪ B"));

  const sekilSayilar = svg(226, "Sayı kümeleri iç içedir: ℕ ⊆ ℤ ⊆ ℚ ⊆ ℝ",
    `<rect x="6" y="6" width="308" height="214" rx="12" class="zar"/>` + yazi(30, 24, "ℝ") +
    `<rect x="16" y="32" width="200" height="178" rx="12" class="zar"/>` + yazi(36, 50, "ℚ") + yazi(120, 52, "1/2   −0,7") +
    `<rect x="28" y="62" width="174" height="134" rx="12" class="zar"/>` + yazi(46, 80, "ℤ") + yazi(124, 86, "−3   −1") +
    `<rect x="44" y="102" width="142" height="80" rx="12" class="zar"/>` + yazi(66, 122, "ℕ") + yazi(115, 148, "0, 1, 2, 3, …") +
    yazi(265, 90, "ℚ′") + yazi(265, 118, "√2") + yazi(265, 140, "π") + yazi(265, 162, "−√5"));

  const sekilMutlak = svg(126, "|x − 2| ≤ 3: x sayısı 2'ye en fazla 3 birim uzakta",
    cizgi(15, 70, 305, 70) + `<line x1="70" y1="70" x2="250" y2="70" class="egri"/>` +
    daire(70, 70, 6, "uc") + daire(160, 70, 5, "o") + daire(250, 70, 6, "uc") +
    yazi(70, 96, "−1") + yazi(160, 96, "2 (merkez)") + yazi(250, 96, "5") +
    ok(155, 45, 73, 45) + ok(165, 45, 247, 45) + yazi(113, 36, "3 birim") + yazi(207, 36, "3 birim"));

  const sekilOzdeslik = svg(260, "(a + b)² karesi dört parçadan oluşur",
    kutucuk(60, 30, 140, 140, "r0") + kutucuk(200, 30, 70, 140, "r1") + kutucuk(60, 170, 140, 70, "r1") + kutucuk(200, 170, 70, 70, "r2") +
    yazi(130, 104, "a²", "koyu") + yazi(235, 104, "a·b", "koyu") + yazi(130, 209, "a·b", "koyu") + yazi(235, 209, "b²", "koyu") +
    yazi(130, 20, "a") + yazi(235, 20, "b") + yazi(45, 104, "a") + yazi(45, 209, "b"));

  const sekilKareFarki = svg(212, "a² − b²: büyük kareden küçük kare çıkınca kalan bölge",
    kutucuk(70, 20, 160, 100, "r0") + kutucuk(70, 120, 100, 60, "r3") + `<rect x="170" y="120" width="60" height="60" class="zar"/>` +
    yazi(150, 74, "a · (a − b)", "koyu") + yazi(120, 154, "b · (a − b)", "koyu") + yazi(200, 154, "b²") +
    yazi(150, 14, "a") + yazi(55, 74, "a − b") + yazi(55, 154, "b") + yazi(120, 196, "a − b") + yazi(200, 196, "b"));

  const sekilVirgul = svg(122, "45 000 = 4,5 · 10⁴: virgül 4 basamak sola gider",
    ["4", "5", "0", "0", "0"].map((r, i) => yazi(95 + i * 26, 30, r)).join("") + [0, 1, 2, 3].map(i => `<path d="M ${212 - i * 26} 44 q -13 26 -26 0" class="egri2"/>`).join("") +
    ok(130, 45, 108, 44) + yazi(160, 88, "4 adım → 10⁴") + yazi(160, 112, "4,5 · 10⁴"));

  const sekilYaklasik = svg(108, "√5 sayısı 2 ile 3 arasında, 2'ye daha yakın",
    cizgi(20, 55, 300, 55) + [[40, "2"], [160, "2,5"], [280, "3"]].map(p => cizgi(p[0], 47, p[0], 63) + yazi(p[0], 82, p[1])).join("") +
    daire(97, 55, 6, "o") + yazi(97, 36, "√5 ≈ 2,2") + yazi(160, 102, "4 < 5 < 9"));

  const sekilArada = svg(150, "Arada olma: her adımda ortalama alıp yeni bir sayı bulunur",
    [[30, "0", "1", "1/2"], [80, "0", "1/2", "1/4"], [130, "0", "1/4", "1/8"]].map(r =>
      cizgi(40, r[0], 280, r[0]) + daire(40, r[0], 5, "uc") + daire(280, r[0], 5, "uc") + daire(160, r[0], 6, "o") +
      yazi(40, r[0] - 10, r[1]) + yazi(280, r[0] - 10, r[2]) + yazi(160, r[0] - 10, r[3])).join(""));

  // =====================================================================
  // m1 · Üslü gösterim
  // =====================================================================
  const m1 = {
    id: "m1", ad: "Üslü Gösterim", sayfa: "13-15",
    anlatim: `
<p>Çok büyük ya da çok küçük sayıları uzun uzun yazmak zordur. Bir milyarı <b>1 000 000 000</b> diye yazmak yerine <b>10⁹</b> yazarız. Buna <b>üslü gösterim</b> denir. Fizik, kimya, biyoloji, astronomi ve bilgisayar alanlarında çok kullanılır.</p>
<h3>Tanım</h3>
<p><b>a</b> bir gerçek sayı, <b>n</b> pozitif tam sayı olsun. n tane a'nın çarpımına <b>a'nın n. kuvveti</b> denir:</p>
<p><b>aⁿ = a · a · a · … · a</b> (n tane)</p>
<ul><li><b>a</b>: taban (çarpılan sayı)</li><li><b>n</b>: üs (kaç tane çarpılacağı)</li></ul>
<p>Örnek: 3⁴ = 3 · 3 · 3 · 3 = 81. Burada taban 3, üs 4'tür. 3 · 4 = 12 değildir!</p>
<h3>Üs 1 ve üs 0</h3>
<ul>
<li>a¹ = a</li>
<li>a ≠ 0 ise <b>a⁰ = 1</b>. Örnek: 7⁰ = 1, (−6)⁰ = 1.</li>
<li>n pozitif ise 0ⁿ = 0. (0⁰ tanımsızdır.)</li>
</ul>
<h3>Negatif üs</h3>
<p>a ≠ 0 için <b>a⁻¹ = 1/a</b> ve <b>a⁻ⁿ = 1/aⁿ</b> olur. Negatif üs sayıyı negatif yapmaz; sayıyı <b>ters çevirir</b>.</p>
<ul><li>2⁻³ = 1/2³ = 1/8</li><li>(1/5)⁻² = 5² = 25</li><li>(2/3)⁻¹ = 3/2</li></ul>
<p>Neden böyle? Şekle bak: üs her 1 azaldığında sonuç tabana bölünüyor. Bu düzen sıfırdan sonra da sürer.</p>
${sekilUs}
<h3>Negatif taban</h3>
<p>Taban negatifse üssün tek mi çift mi olduğuna bakarız:</p>
<ul><li><b>Çift üs</b> → sonuç pozitif: (−2)⁴ = 16</li><li><b>Tek üs</b> → sonuç negatif: (−2)⁵ = −32</li></ul>
<p>Parantez çok önemlidir: <b>(−3)⁴ = 81</b> ama <b>−3⁴ = −81</b>. İkincisinde üs yalnızca 3'e aittir, eksi dışarıda bekler.</p>
${hatirla("Negatif sayılarla çarpma", "Eksi · eksi = artı, eksi · artı = eksi. Bu yüzden eksi sayıları çift sayıda çarparsan sonuç artı, tek sayıda çarparsan eksi olur.")}
${ornek("Adım adım hesaplama: 2⁻² + (−1/3)⁻¹ + 4⁰ − (−2)", [
  "2⁻² = 1/2² = 1/4",
  "(−1/3)⁻¹ = −3 (sayıyı ters çevir, işaret kalır)",
  "4⁰ = 1",
  "−(−2) = +2",
  "Topla: 1/4 − 3 + 1 + 2 = <b>1/4</b>"])}
${ornek("(−5)⁻² kaçtır?", ["Üs negatif: ters çevir → 1/(−5)²", "Üs 2 çift olduğu için (−5)² = +25", "Cevap: <b>1/25</b>"])}
${ornek("(3/4)⁻² kaçtır?", ["Negatif üs: kesri ters çevir → (4/3)²", "4² = 16 ve 3² = 9", "Cevap: <b>16/9</b>"])}
${ornek("(−1)¹⁰⁰ + (−1)⁷ + 0⁵", ["100 çift → (−1)¹⁰⁰ = 1", "7 tek → (−1)⁷ = −1", "0⁵ = 0", "Toplam: 1 − 1 + 0 = <b>0</b>"])}
<h3>Ezberlemesi işine yarayanlar</h3>
<table><tr><th>Taban</th><th>Kuvvetleri</th></tr>
<tr><td>2</td><td>2, 4, 8, 16, 32, 64, 128, 256, 512, 1024</td></tr>
<tr><td>3</td><td>3, 9, 27, 81, 243</td></tr>
<tr><td>5</td><td>5, 25, 125, 625</td></tr></table>
${karistirma([
  "3⁴ = 81'dir, 3 · 4 = 12 değil.",
  "a⁰ = 1'dir, 0 değil (a ≠ 0).",
  "2⁻³ = 1/8'dir; −8 ya da −6 değil.",
  "−3² = −9, (−3)² = 9. Paranteze dikkat.",
  "(−1)ⁿ: n çiftse 1, tekse −1."])}
${ozet(["aⁿ: n tane a'nın çarpımı.", "a⁰ = 1 (a ≠ 0).", "a⁻ⁿ = 1/aⁿ: ters çevir.", "Negatif taban: çift üs artı, tek üs eksi."])}`,
    basit: `<p>Üssü “<b>kopyalama sayısı</b>” gibi düşün. 5³ demek: 5'ten 3 kopya al ve <b>çarp</b>: 5 · 5 · 5 = 125.</p>
<p>Bir mesajı 3 arkadaşına yolluyorsun, her biri de 3 kişiye yolluyor. İlk adımda 3, ikincide 9, üçüncüde 27 kişi: 3¹, 3², 3³.</p>
<p>Geri geri gidersen her adımda 3'e bölersin: 27 → 9 → 3 → <b>1</b> → 1/3 → 1/9. İşte 3⁰ = 1 ve 3⁻² = 1/9 buradan gelir.</p>`,
    maddeler: ["aⁿ ifadesinde taban ve üssü söyledim", "Sıfırıncı kuvvetin 1 olduğunu (taban 0 değilken) söyledim", "Negatif üssün sayıyı ters çevirdiğini örnekle anlattım", "Negatif tabanda tek ve çift üs farkını anlattım", "(−3)² ile −3² farkını anlattım"],
    sorular: [
      S(1, "4³ kaçtır?", ["64", "12", "81", "16"], "1) 4³ = 4 · 4 · 4. 2) 4 · 4 = 16. 3) 16 · 4 = 64."),
      K(1, "9⁰ + 1⁵ kaçtır?", ["2"], "1) 9⁰ = 1 (sıfırıncı kuvvet). 2) 1⁵ = 1. 3) 1 + 1 = 2."),
      S(1, "5⁻² neye eşittir?", ["1/25", "−25", "−10", "25"], "1) Negatif üs ters çevirir: 5⁻² = 1/5². 2) 5² = 25. 3) Sonuç 1/25."),
      S(2, "(−2)⁴ − 2⁴ işleminin sonucu kaçtır?", ["0", "32", "−32", "−16"], "1) (−2)⁴ = 16 (çift üs). 2) 2⁴ = 16. 3) 16 − 16 = 0."),
      K(2, "(1/3)⁻³ kaçtır?", ["27"], "1) Negatif üs: kesri ters çevir → 3³. 2) 3³ = 27."),
      S(2, "Hangisinin sonucu negatiftir?", ["−4²", "(−4)²", "4⁻²", "(−4)⁰"], "−4² = −(4 · 4) = −16. (−4)² = 16, 4⁻² = 1/16, (−4)⁰ = 1 pozitiftir."),
      K(3, "2ˣ = 32 ise x kaçtır?", ["5"], "1) 32'yi 2'nin kuvveti olarak yaz: 2 · 2 · 2 · 2 · 2 = 2⁵. 2) Tabanlar aynı, o hâlde x = 5."),
      S(3, "2⁻¹ + 4⁻¹ toplamı kaçtır?", ["3/4", "1/6", "1/8", "6"], "1) 2⁻¹ = 1/2. 2) 4⁻¹ = 1/4. 3) 1/2 + 1/4 = 2/4 + 1/4 = 3/4. Tabanlar ya da üsler toplanmaz."),
      S(3, "a = (−3)², b = −3², c = (1/3)⁻¹ ise a + b + c kaçtır?", ["3", "21", "−15", "1"], "1) a = 9. 2) b = −9. 3) c = 3. 4) 9 − 9 + 3 = 3.")
    ],
    acik: [
      A("2⁻³ ifadesinin neden 1/8 olduğunu, 2'nin kuvvetleri arasındaki düzenden yararlanarak açıklayınız.", ["Üs 1 azalınca sonuç 2'ye bölünür", "2⁰ = 1 basamağını gösterme", "2⁻¹ = 1/2, 2⁻² = 1/4, 2⁻³ = 1/8 sırasını yazma", "Sonucun negatif bir sayı olmadığını belirtme"]),
      A("(−5)² ile −5² arasındaki farkı açıklayınız ve negatif tabanda işaretin nasıl belirlendiğini yazınız.", ["(−5)² = 25: taban −5", "−5² = −25: taban 5, eksi dışarıda", "Negatif tabanda çift üs pozitif sonuç verir", "Negatif tabanda tek üs negatif sonuç verir"])
    ],
    uret: n => uret("m1", [
      () => { const a = tam(2, 6), k = tam(2, a < 4 ? 4 : 3); return kisa(1, `${a}${us(k)} kaçtır?`, a ** k, `${a}${us(k)} = ${Array(k).fill(a).join(" · ")} = ${a ** k}.`); },
      () => { const a = tam(2, 9), k = tam(2, 3); return sik(2, `${a}${us(-k)} neye eşittir?`, `1/${a ** k}`, [`−${a ** k}`, `${a ** k}`, `−${a * k}`, `1/${a * k}`, `−1/${a ** k}`], `1) Negatif üs ters çevirir: ${a}${us(-k)} = 1/${a}${us(k)}. 2) ${a}${us(k)} = ${a ** k}. 3) Sonuç 1/${a ** k}.`); },
      () => { const a = tam(2, 5), k = tam(2, 4), disarida = Math.random() < 0.5, d = disarida ? -(a ** k) : (-a) ** k; const ifade = disarida ? `−${a}${us(k)}` : `(−${a})${us(k)}`; return sik(2, `${ifade} kaçtır?`, eksi(d), [eksi(-d), eksi(a * k), eksi(-a * k), eksi(d + a), eksi(-d + a)], disarida ? `Parantez yok: üs yalnız ${a} sayısına aittir. ${a}${us(k)} = ${a ** k}, önüne eksi gelir: ${eksi(d)}.` : `Taban −${a}. Üs ${k} ${k % 2 ? "tek olduğu için sonuç negatif" : "çift olduğu için sonuç pozitif"}: ${eksi(d)}.`); },
      () => { const a = tam(2, 5), k = tam(2, 3); return kisa(2, `(1/${a})${us(-k)} kaçtır?`, a ** k, `1) Negatif üs kesri ters çevirir: (1/${a})${us(-k)} = ${a}${us(k)}. 2) Sonuç ${a ** k}.`); },
      () => { const a = tam(2, 5), k = tam(2, a === 2 ? 8 : 4); return kisa(2, `${a}ˣ = ${a ** k} ise x kaçtır?`, k, `${a ** k} = ${a}${us(k)} olduğundan x = ${k}.`); },
      () => { const a = tam(2, 9), b = tam(2, 5), c = tam(2, 3), t = a ** 0 + b ** c - 1; return kisa(3, `${a}⁰ + ${b}${us(c)} + (−1)⁹ işleminin sonucu kaçtır?`, t, `1) ${a}⁰ = 1. 2) ${b}${us(c)} = ${b ** c}. 3) (−1)⁹ = −1. 4) 1 + ${b ** c} − 1 = ${t}.`); },
      () => { const a = tam(2, 6), b = tam(2, 5); if (a === b) return kisa(1, `${a}¹ + ${b}⁰ kaçtır?`, a + 1, `${a}¹ = ${a}, ${b}⁰ = 1; toplam ${a + 1}.`); const t = a * a + b * b * b; return kisa(3, `(1/${a})⁻² + (−${b})² · ${b} kaçtır?`, t, `1) (1/${a})⁻² = ${a}² = ${a * a}. 2) (−${b})² = ${b * b}, ${b} ile çarp: ${b ** 3}. 3) Toplam ${t}.`); }
    ], n),
    kartlar: [["aⁿ ifadesinde a'nın adı", "taban"], ["aⁿ ifadesinde n'nin adı", "üs"], ["a⁰ (a ≠ 0)", "1"], ["a⁻ⁿ (a ≠ 0)", "1/aⁿ"], ["2⁻³", "1/8"], ["(−2)⁵", "−32"], ["(−3)⁴", "81"], ["−3⁴", "−81", "Parantez yoksa eksi dışarıda bekler"], ["2¹⁰", "1024"], ["3⁵", "243"], ["5⁴", "625"], ["(2/5)⁻¹", "5/2", "Negatif üs = takla attır"]]
  };

  // =====================================================================
  // m2 · Üslü gösterimlerle işlemler
  // =====================================================================
  const m2 = {
    id: "m2", ad: "Üslü Sayılarla İşlemler ve Bilimsel Gösterim", sayfa: "15-24",
    anlatim: `
${hatirla("Üslü gösterim", "aⁿ, n tane a'nın çarpımıdır. a⁰ = 1 (a ≠ 0) ve a⁻ⁿ = 1/aⁿ.")}
<h3>1) Toplama ve çıkarma</h3>
<p>Ancak <b>tabanı ve üssü aynı</b> olan terimler toplanıp çıkarılır. O ortak terimi parantez dışına alırız; yalnız <b>katsayılar</b> toplanır:</p>
<p><b>a·xⁿ + b·xⁿ − c·xⁿ = (a + b − c)·xⁿ</b></p>
<p>“3 elma + 4 elma = 7 elma” gibi: 3·5⁸ + 4·5⁸ = 7·5⁸.</p>
${ornek("6·7⁵ − 2·7⁵ + 7⁵", ["Ortak çarpan 7⁵", "Katsayılar: 6 − 2 + 1 = 5 (yalnız duran 7⁵'in katsayısı 1'dir)", "Sonuç: <b>5·7⁵</b>"])}
${ornek("2⁵ + 2⁵", ["İki tane 2⁵ var: 2·2⁵", "2 = 2¹ olduğundan 2¹·2⁵", "Sonuç: <b>2⁶</b> (2¹⁰ değil!)"])}
<h3>2) Tabanlar aynıysa çarpma ve bölme</h3>
<ul><li><b>xᵐ · xⁿ = x<sup>m+n</sup></b> (çarparken üsler toplanır)</li><li><b>xᵐ / xⁿ = x<sup>m−n</sup></b> (bölerken üsler çıkarılır)</li></ul>
<p>Neden? 2³ · 2⁴ = (2·2·2)·(2·2·2·2) = toplam 7 tane 2 = 2⁷.</p>
${ornek("3⁶ · 3⁻⁴", ["Tabanlar aynı: üsleri topla", "6 + (−4) = 2", "3² = <b>9</b>"])}
${ornek("5⁴ / 5⁻²", ["Bölmede üsleri çıkar", "4 − (−2) = 4 + 2 = 6", "Sonuç <b>5⁶</b>"])}
<h3>3) Üsler aynıysa çarpma ve bölme</h3>
<ul><li><b>xᵐ · yᵐ = (x·y)ᵐ</b></li><li><b>xᵐ / yᵐ = (x/y)ᵐ</b></li></ul>
<p>2³ · 5³ = (2·5)³ = 10³ = 1000. Tabanlar çarpılır, üs aynı kalır.</p>
${ornek("12⁵ / 4⁵", ["Üsler aynı: tabanları böl", "(12/4)⁵ = <b>3⁵</b> = 243"])}
<h3>4) Üssün üssü</h3>
<p><b>(xᵐ)ⁿ = x<sup>m·n</sup></b> (üsler çarpılır). (5²)³ = 5²·5²·5² = 5⁶.</p>
<p>Bu kural tabanları eşitlemeye yarar: 8 = 2³, 9 = 3², 25 = 5², 27 = 3³.</p>
${ornek("4³ · 8² ifadesini 2'nin kuvveti yap", ["4³ = (2²)³ = 2⁶", "8² = (2³)² = 2⁶", "2⁶ · 2⁶ = <b>2¹²</b>"])}
${ornek("3ˣ = 5 ise 9<sup>x+1</sup> kaçtır?", ["9<sup>x+1</sup> = 9ˣ · 9", "9ˣ = (3²)ˣ = (3ˣ)² = 5² = 25", "25 · 9 = <b>225</b>"])}
<h3>5) Bir sayının kaç basamaklı olduğunu bulmak</h3>
<p>Sayıyı <b>10'un kuvveti</b> cinsinden yazarız. 10 = 2·5 olduğundan 2 ile 5'leri eşleştiririz.</p>
${ornek("A = 7 · 2⁹ · 5⁷ kaç basamaklıdır?", ["2⁹ = 2² · 2⁷", "2⁷ · 5⁷ = 10⁷", "A = 7 · 4 · 10⁷ = 28 · 10⁷", "28'in yanında 7 sıfır: 2 + 7 = <b>9 basamak</b>"])}
<h3>6) Üslü sayıları sıralamak</h3>
<p>10'un kuvvetlerini <b>eşitle</b>, sonra katsayılara bak.</p>
${ornek("A = 2,4·10⁵, B = 31·10⁴, C = 0,19·10⁶", ["Hepsini 10⁵ yap: A = 2,4·10⁵", "B = 3,1·10⁵", "C = 1,9·10⁵", "1,9 &lt; 2,4 &lt; 3,1 olduğundan <b>C &lt; A &lt; B</b>"])}
<h3>7) Bilimsel gösterim</h3>
<p>n tam sayı, <b>1 ≤ |a| &lt; 10</b> olmak üzere <b>a·10ⁿ</b> yazımına bilimsel gösterim denir. Yani virgülden önce sıfır olmayan <b>tek rakam</b> kalır.</p>
<ul><li>45 000 000 = 4,5·10⁷ (virgül 7 basamak sola)</li><li>0,000032 = 3,2·10⁻⁵ (virgül 5 basamak sağa)</li></ul>
${sekilVirgul}
<p>Büyük sayıda üs <b>pozitif</b>, 1'den küçük sayıda üs <b>negatif</b> olur.</p>
<p>Kural: Katsayıyı 10 kat <b>küçültürsen</b> üssü 1 <b>artır</b>; 10 kat büyütürsen üssü 1 azalt. 123·10⁴ = 1,23·10⁶.</p>
${ornek("(4·10⁷) · (6·10⁻³)", ["Katsayıları çarp: 4·6 = 24", "10'ları çarp: 10⁷ · 10⁻³ = 10⁴", "24·10⁴ bilimsel gösterim değil (24 ≥ 10)", "<b>2,4·10⁵</b>"])}
${ornek("(9·10⁸) / (3·10²)", ["9/3 = 3", "10⁸/10² = 10⁶", "<b>3·10⁶</b>"])}
<h3>Kural tablosu</h3>
<table><tr><th>İşlem</th><th>Kural</th></tr>
<tr><td>Toplama, çıkarma</td><td>a·xⁿ ± b·xⁿ = (a ± b)·xⁿ</td></tr>
<tr><td>Aynı taban, çarpma</td><td>üsleri topla</td></tr>
<tr><td>Aynı taban, bölme</td><td>üsleri çıkar</td></tr>
<tr><td>Aynı üs, çarpma/bölme</td><td>tabanları çarp/böl</td></tr>
<tr><td>Üssün üssü</td><td>üsleri çarp</td></tr></table>
${ornek("(1/3)⁻⁴ · 9⁻¹ kaç eder?", ["(1/3)⁻⁴ = 3⁴", "9⁻¹ = (3²)⁻¹ = 3⁻²", "3⁴ · 3⁻² = 3² = <b>9</b>"])}
${ornek("(2<sup>a+1</sup> + 2ᵃ) / 2<sup>a−1</sup>", ["2<sup>a+1</sup> = 2·2ᵃ olduğundan pay 3·2ᵃ", "Payda 2ᵃ/2", "2ᵃ'lar sadeleşir: 3·2 = <b>6</b>"])}
<h3>Hangi kuralı seçeceğim?</h3>
<ol><li>İşlem toplama/çıkarma mı? → Aynı ortak terimi ara, parantezine al.</li><li>Çarpma/bölme mi? → Tabanlar aynı mı, değilse aynı yapılabilir mi (4 = 2²)?</li><li>Tabanlar aynı yapılamıyorsa üsler aynı mı? → Tabanları çarp ya da böl.</li></ol>
${karistirma([
  "2³ + 2⁴ toplamında üsler toplanmaz: 8 + 16 = 24.",
  "2³ · 2⁴ = 2⁷ (2¹² değil). (2³)⁴ = 2¹² (2⁷ değil).",
  "2³ · 5³ = 10³ (10⁶ değil): aynı üs olunca üs değişmez.",
  "12·10⁵ bilimsel gösterim değildir; doğrusu 1,2·10⁶."])}
${ozet(["Toplarken: taban ve üs aynı olmalı, katsayılar toplanır.", "Çarpma/bölme: tabanlar aynıysa üsler toplanır/çıkar.", "Üssün üssü: üsler çarpılır.", "Bilimsel gösterim: a·10ⁿ, 1 ≤ |a| < 10."])}`,
    basit: `<p>Üslü sayıyı <b>kutu</b> gibi düşün. 10³, içinde 1000 bilye olan bir kutu.</p>
<p><b>Toplama:</b> 2 kutu + 5 kutu = 7 kutu (2·10³ + 5·10³ = 7·10³). Kutular aynı boy değilse sayamazsın.</p>
<p><b>Çarpma:</b> 10³ · 10² demek 3 tane 10'un yanına 2 tane daha 10 koymak: 5 tane 10, yani 10⁵.</p>
<p><b>Üssün üssü:</b> (10²)³ demek “ikişerlik paketten 3 tane”: 6 tane 10, yani 10⁶.</p>`,
    maddeler: ["Toplama ve çıkarmanın hangi şartta yapıldığını söyledim", "Aynı tabanlı çarpma ve bölme kuralını örnekle anlattım", "Aynı üslü çarpma ve bölme kuralını anlattım", "Üssün üssü kuralını anlattım", "Bilimsel gösterimin şartını söyledim"],
    sorular: [
      S(1, "7² · 7⁵ işleminin sonucu hangisidir?", ["7⁷", "7¹⁰", "49⁷", "14⁷"], "Tabanlar aynı: üsler toplanır. 2 + 5 = 7, sonuç 7⁷."),
      S(1, "5·3⁴ + 2·3⁴ neye eşittir?", ["7·3⁴", "7·3⁸", "10·3⁴", "7·6⁴"], "1) Ortak çarpan 3⁴. 2) 5 + 2 = 7. 3) Sonuç 7·3⁴."),
      K(1, "(2²)³ kaçtır?", ["64"], "1) Üssün üssünde üsler çarpılır: 2⁶. 2) 2⁶ = 64."),
      S(2, "Hangisi bilimsel gösterimle yazılmıştır?", ["6,3·10⁻⁸", "63·10⁻⁹", "0,63·10⁻⁷", "10·10⁵"], "Katsayının mutlak değeri 1 ile 10 arasında (10 hariç) olmalı. Yalnız 6,3 uygundur."),
      K(2, "6⁵ / (2⁵ · 3³) kaçtır?", ["9"], "1) 6⁵ = 2⁵ · 3⁵. 2) 2⁵ sadeleşir. 3) 3⁵/3³ = 3² = 9."),
      S(2, "3⁵ + 3⁵ + 3⁵ toplamı neye eşittir?", ["3⁶", "3¹⁵", "9⁵", "3⁸"], "1) Üç tane 3⁵ = 3·3⁵. 2) 3¹·3⁵ = 3⁶."),
      K(3, "2³ · 3 · 5⁵ sayısı kaç basamaklıdır?", ["5"], "1) 2³·5⁵ = 2³·5³·5² = 10³·25. 2) 3 ile çarp: 75·10³ = 75000. 3) 2 + 3 = 5 basamak."),
      S(3, "2ˣ = 7 ise 8ˣ + 4ˣ kaçtır?", ["392", "84", "63", "350"], "1) 8ˣ = (2ˣ)³ = 343. 2) 4ˣ = (2ˣ)² = 49. 3) 343 + 49 = 392."),
      S(3, "A = 45·10⁶, B = 0,5·10⁸, C = 4,8·10⁷ için doğru sıralama hangisidir?", ["A < C < B", "C < A < B", "B < C < A", "A < B < C"], "1) 10⁷ ile yaz: A = 4,5·10⁷, B = 5·10⁷, C = 4,8·10⁷. 2) 4,5 < 4,8 < 5, yani A < C < B.")
    ],
    acik: [
      A("Aynı tabanlı üslü sayılar çarpılırken üslerin neden toplandığını ve üssün üssü alınırken neden çarpıldığını açıklayınız.", ["xᵐ'yi m tane x'in çarpımı olarak yazma", "xᵐ·xⁿ içinde toplam m + n tane x olduğunu gösterme", "(xᵐ)ⁿ içinde xᵐ'nin n kez yazıldığını gösterme", "Toplam m·n tane x olduğunu belirtme"]),
      A("A = 4·10⁹ ve B = 2·10⁶ olmak üzere A·B ve A/B işlemlerini yapıp sonuçları bilimsel gösterimle yazınız.", ["A·B için 8·10¹⁵ bulma", "A/B için 2·10³ bulma", "10'un üslerini toplama ve çıkarmayı gösterme", "Katsayıların 1 ile 10 arasında olduğunu kontrol etme"]),
      A("5¹² · 2¹⁴ sayısının kaç basamaklı olduğunu sayıyı hesaplamadan bulunuz.", ["2¹⁴ = 2¹²·2² yazma", "2¹²·5¹² = 10¹² bulma", "Sayıyı 4·10¹² biçiminde yazma", "13 basamaklı olduğunu söyleme"])
    ],
    uret: n => uret("m2", [
      () => { const t = sec([2, 3, 5, 7]), m = tam(3, 9), k = tam(2, 8), bol = Math.random() < 0.5 && m !== k; const e = bol ? m - k : m + k; return sik(1, `${t}${us(m)} ${bol ? "/" : "·"} ${t}${us(k)} işleminin sonucu hangisidir?`, `${t}${us(e)}`, [`${t}${us(m * k)}`, `${t}${us(bol ? m + k : m - k)}`, `${t}${us(e + 1)}`, `${t}${us(e - 1)}`, `${t}${us(e + 2)}`], `Tabanlar aynı: üsler ${bol ? "çıkarılır" : "toplanır"}. ${m} ${bol ? "−" : "+"} ${k} = ${eksi(e)}, sonuç ${t}${us(e)}.`); },
      () => { const t = sec([3, 5, 7, 11]), k = tam(3, 12), a = tam(4, 9), b = tam(2, 9), c = tam(1, 3), r = a + b - c; return kisa(2, `${a}·${t}${us(k)} + ${b}·${t}${us(k)} − ${c}·${t}${us(k)} = x·${t}${us(k)} ise x kaçtır?`, r, `Ortak çarpan ${t}${us(k)}. Katsayılar: ${a} + ${b} − ${c} = ${r}.`); },
      () => { const [t, a, b] = sec([[2, 4, 8], [2, 8, 16], [3, 9, 27], [2, 4, 16]]), m = tam(2, 5), k = tam(2, 4), ea = Math.round(Math.log(a) / Math.log(t)), eb = Math.round(Math.log(b) / Math.log(t)), e = ea * m + eb * k; return kisa(2, `${a}${us(m)} · ${b}${us(k)} = ${t}ˣ ise x kaçtır?`, e, `1) ${a}${us(m)} = (${t}${us(ea)})${us(m)} = ${t}${us(ea * m)}. 2) ${b}${us(k)} = (${t}${us(eb)})${us(k)} = ${t}${us(eb * k)}. 3) Üsleri topla: x = ${e}.`); },
      () => { const k = tam(5, 14), f = tam(1, 3), c = sec([3, 7, 9, 11, 13]), s = c * 2 ** f, bas = String(s).length + k; return kisa(3, `${c} · 2${us(k + f)} · 5${us(k)} sayısı kaç basamaklıdır?`, bas, `1) 2${us(k + f)} = 2${us(f)} · 2${us(k)}. 2) 2${us(k)} · 5${us(k)} = 10${us(k)}. 3) Sayı ${s}·10${us(k)} olur. 4) ${String(s).length} + ${k} = ${bas} basamak.`); },
      () => { const d = tam(1, 9) * 10 + tam(1, 9), e = sifirsiz(-9, 9), kucuk = d % 10 ? `${Math.floor(d / 10)},${d % 10}` : String(d / 10), ks = Math.random() < 0.5; const soru = ks ? `${d}·10${us(e)}` : `0,${d}·10${us(e)}`, u = ks ? e + 1 : e - 1; return sik(2, `${soru} sayısının bilimsel gösterimi hangisidir?`, `${kucuk}·10${us(u)}`, [`${kucuk}·10${us(e)}`, `${kucuk}·10${us(ks ? e - 1 : e + 1)}`, `${d}·10${us(u)}`, `0,${d}·10${us(u)}`, `${kucuk}·10${us(u + 3)}`], `Katsayı ${kucuk} olmalı. Katsayıyı ${ks ? "10'a bölünce üs 1 artar" : "10 ile çarpınca üs 1 azalır"}: ${kucuk}·10${us(u)}.`); },
      () => { const a = tam(4, 9), b = tam(3, 9), m = tam(3, 9), k = sifirsiz(-6, 6), p = a * b; if (p < 10) return null; const kat = p % 10 ? `${Math.floor(p / 10)},${p % 10}` : String(p / 10), e = m + k + 1; return sik(3, `(${a}·10${us(m)}) · (${b}·10${us(k)}) işleminin bilimsel gösterimi hangisidir?`, `${kat}·10${us(e)}`, [`${kat}·10${us(e - 1)}`, `${p}·10${us(e)}`, `${kat}·10${us(m * k)}`, `${kat}·10${us(e + 1)}`, `${p}·10${us(m * k)}`], `1) ${a}·${b} = ${p}. 2) 10${us(m)}·10${us(k)} = 10${us(m + k)}. 3) ${p}·10${us(m + k)} = ${kat}·10${us(e)}.`) || null; },
      () => { const x = tam(2, 7), [t, T] = sec([[2, 8], [3, 27], [2, 4], [3, 9], [5, 25]]), k = Math.round(Math.log(T) / Math.log(t)), r = x ** k; return kisa(3, `${t}ˣ = ${x} ise ${T}ˣ kaçtır?`, r, `${T}ˣ = (${t}${us(k)})ˣ = (${t}ˣ)${us(k)} = ${x}${us(k)} = ${r}.`); }
    ].map(f => () => f() || kisaYedek()), n),
    kartlar: [["xᵐ · xⁿ", "xᵐ⁺ⁿ (üsler toplanır)"], ["xᵐ / xⁿ", "üsler çıkarılır"], ["(xᵐ)ⁿ", "üsler çarpılır"], ["xᵐ · yᵐ", "(x·y)ᵐ"], ["xᵐ / yᵐ", "(x/y)ᵐ"], ["a·xⁿ + b·xⁿ", "(a + b)·xⁿ"], ["a·10ⁿ bilimsel gösterimse |a| aralığı", "1 ≤ |a| < 10", "1 dâhil, 10 hariç"], ["5 200 000'in bilimsel gösterimi", "5,2·10⁶"], ["0,0004'ün bilimsel gösterimi", "4·10⁻⁴"], ["2⁵ + 2⁵", "2⁶"], ["10¹² kaç basamaklıdır?", "13"]]
  };
  // uret içinde bir üretici boş dönerse kullanılan basit soru
  function kisaYedek() { const a = tam(2, 9), b = tam(2, 9); return kisa(1, `10${us(a)} · 10${us(b)} = 10ˣ ise x kaçtır?`, a + b, `Üsler toplanır: ${a} + ${b} = ${a + b}.`); }

  // =====================================================================
  // m3 · Köklü gösterim ve işlemler
  // =====================================================================
  const m3 = {
    id: "m3", ad: "Köklü Gösterim ve Köklü Sayılarla İşlemler", sayfa: "24-29",
    anlatim: `
<p>Alanı 10 br² olan karenin bir kenarı kaçtır? Karesi 10 olan pozitif sayı gerekir. Bunu <b>√10</b> diye yazarız. Bu bir <b>köklü gösterim</b>dir.</p>
${sekilKok}
<h3>Rasyonel (kesirli) üs = kök</h3>
<p>m, n pozitif tam sayı, n ≥ 2 ve x pozitif gerçek sayı olmak üzere:</p>
<p><b>x<sup>m/n</sup> = ⁿ√(xᵐ)</b></p>
<ul><li><b>n</b>: kökün derecesi (kesrin paydası)</li><li><b>m</b>: içerideki sayının üssü (kesrin payı)</li></ul>
<p>Okunuşu: “n. dereceden kök x üzeri m”. Derece 2 ise sayı yazılmaz: <b>karekök</b>.</p>
<ul><li>7<sup>1/2</sup> = √7</li><li>5<sup>2/3</sup> = ³√(5²) = ³√25</li><li>⁵√8 = ⁵√(2³) = 2<sup>3/5</sup></li></ul>
<h3>Kök ne zaman gerçek sayıdır?</h3>
<ul><li><b>Tek</b> dereceli kök (3, 5, 7 …): her gerçek sayı için olur. ³√(−8) = −2.</li><li><b>Çift</b> dereceli kök (2, 4, 6 …): içerisi <b>a ≥ 0</b> olmalı. √(−4) gerçek sayı değildir.</li></ul>
<h3>ⁿ√(aⁿ) kaçtır?</h3>
<ul><li>n <b>tek</b> ise a</li><li>n <b>çift</b> ise <b>|a|</b></li></ul>
<p>Örnek: ³√((−5)³) = −5 ama √((−5)²) = √25 = 5.</p>
${hatirla("Mutlak değer", "|a|, a sayısının sayı doğrusunda 0'a uzaklığıdır; negatif olamaz. |−5| = 5 ve |5| = 5.")}
<h3>Kökten sayı çıkarmak ve içeri almak</h3>
<p>İçeriyi “tam kare × kalan” diye ayır: √72 = √(36·2) = 6√2. Tersine: 3√5 = √(9·5) = √45.</p>
<h3>Toplama ve çıkarma</h3>
<p><b>a·ⁿ√x + b·ⁿ√x − c·ⁿ√x = (a + b − c)·ⁿ√x</b>. Kök derecesi <b>ve</b> kök içi aynı olmalı.</p>
${ornek("√50 − √18 + √8", ["√50 = √(25·2) = 5√2", "√18 = 3√2", "√8 = 2√2", "(5 − 3 + 2)√2 = <b>4√2</b>"])}
<h3>Çarpma ve bölme (dereceler aynıyken)</h3>
<ul><li><b>ⁿ√x · ⁿ√y = ⁿ√(x·y)</b></li><li><b>ⁿ√x / ⁿ√y = ⁿ√(x/y)</b></li></ul>
${ornek("³√4 · ³√16", ["Dereceler aynı: içerileri çarp → ³√64", "64 = 4³", "Sonuç <b>4</b>"])}
${ornek("√75 / √3", ["Tek kök altında böl: √25", "Sonuç <b>5</b>"])}
<h3>Kökün kökü</h3>
<p><b>ᵐ√(ⁿ√x) = <sup>m·n</sup>√x</b>: dereceler çarpılır. √(³√64) = ⁶√64 = 2.</p>
${ornek("⁴√81 + ³√(−27) + √49", ["⁴√81 = ⁴√(3⁴) = 3", "³√(−27) = −3", "√49 = 7", "3 − 3 + 7 = <b>7</b>"])}
<h3>Nereden geliyor?</h3>
<p>Kök, kesirli üs olduğu için üs kuralları aynen geçerlidir: √x · √y = x<sup>1/2</sup>·y<sup>1/2</sup> = (x·y)<sup>1/2</sup> = √(x·y).</p>
<h3>Kökü hangi sayılara ayırmalı?</h3>
<p>Karekökte şu tam kareleri ara: <b>4, 9, 16, 25, 36, 49, 64, 81, 100</b>. Küpkökte şu tam küpleri: <b>8, 27, 64, 125</b>. En büyüğünü seçersen tek adımda biter.</p>
${ornek("³√54 + ³√16", ["54 = 27·2 → ³√54 = 3·³√2", "16 = 8·2 → ³√16 = 2·³√2", "Toplam <b>5·³√2</b>"])}
${ornek("√2 · (√8 + √18)", ["Dağıt: √16 + √36", "4 + 6 = <b>10</b>"])}
${ornek("16<sup>3/4</sup> kaçtır?", ["Payda 4: dördüncü kök → ⁴√16 = 2", "Pay 3: küpünü al → 2³ = <b>8</b>"])}
${karistirma([
  "√(9 + 16) = √25 = 5'tir; √9 + √16 = 7 değil. Toplama kökün içinde ayrılmaz!",
  "√2 + √3, √5 etmez.",
  "√((−3)²) = 3'tür, −3 değil.",
  "√16 = 4'tür (±4 değil). Karekök sembolü negatif olmayan sonucu verir.",
  "x^(1/3) demek 3. dereceden kök demektir; x'i 3'e bölmek değil."])}
${ozet(["x^(m/n) = ⁿ√(xᵐ).", "Çift kökün içi negatif olamaz.", "ⁿ√(aⁿ): n tekse a, çiftse |a|.", "Toplarken kökler aynı olmalı; çarparken dereceler aynı olmalı."])}`,
    basit: `<p>Kök, üs almanın <b>geri sar</b> tuşudur. 6'nın karesi 36 ise √36 = 6. 2'nin küpü 8 ise ³√8 = 2.</p>
<p>√45'i sadeleştirmek için içeride “çift” ara: 45 = 3 · 3 · 5. Üçlerden bir <b>çift</b> oluştu; çift, kökten <b>tek</b> 3 olarak çıkar: 3√5.</p>
<p>Toplamada kökü bir nesne say: 2√5 + 4√5 = 6√5 (2 top + 4 top = 6 top).</p>`,
    maddeler: ["Kesirli üssün köke nasıl çevrildiğini anlattım", "Kökün derecesini gösterdim", "Çift ve tek dereceli kökte içerinin işaretini anlattım", "Kökten sayı çıkarmayı örnekle anlattım", "Toplama ile çarpmanın şartlarını ayırdım"],
    sorular: [
      S(1, "8^(1/3) kaçtır?", ["2", "8/3", "4", "24"], "8^(1/3) = ³√8 = ³√(2³) = 2."),
      K(1, "√144 kaçtır?", ["12"], "12 · 12 = 144 olduğundan √144 = 12."),
      S(1, "√32 ifadesinin sade hâli hangisidir?", ["4√2", "2√4", "16√2", "8√2"], "1) 32 = 16 · 2. 2) √16 = 4. 3) Sonuç 4√2."),
      S(2, "√((−7)²) + ³√((−7)³) kaçtır?", ["0", "14", "−14", "49"], "1) Çift derece: √((−7)²) = |−7| = 7. 2) Tek derece: ³√((−7)³) = −7. 3) 7 − 7 = 0."),
      K(2, "√12 · √3 kaçtır?", ["6"], "1) Dereceler aynı: √36. 2) √36 = 6."),
      S(2, "√27 + √48 − √12 işleminin sonucu hangisidir?", ["5√3", "√63", "9√3", "3√5"], "1) √27 = 3√3, √48 = 4√3, √12 = 2√3. 2) 3 + 4 − 2 = 5. 3) Sonuç 5√3."),
      K(3, "³√(√729) kaçtır?", ["3"], "1) Kökün kökünde dereceler çarpılır: ⁶√729. 2) 729 = 3⁶. 3) Sonuç 3."),
      S(3, "a < 0 < b ise √(a²) + √(b²) − ³√(a³) neye eşittir?", ["b − 2a", "b", "2a + b", "−b"], "1) √(a²) = |a| = −a. 2) √(b²) = b. 3) ³√(a³) = a. 4) −a + b − a = b − 2a."),
      S(3, "Hangisi gerçek sayı değildir?", ["⁴√(−16)", "³√(−8)", "⁵√(−1)", "√((−4)²)"], "Çift dereceli kökün içi negatif olamaz; ⁴√(−16) gerçek sayı değildir.")
    ],
    acik: [
      A("√(a²) ifadesinin neden her zaman a'ya eşit olmadığını bir örnekle açıklayınız.", ["a negatif için örnek verme (ör. a = −3)", "(−3)² = 9 ve √9 = 3 hesabını gösterme", "Karekökün sonucunun negatif olamayacağını söyleme", "Genel sonucu |a| olarak yazma"]),
      A("√20 + √45 − √5 işlemini adım adım yapınız ve neden önce kökleri sadeleştirdiğinizi açıklayınız.", ["√20 = 2√5 yazma", "√45 = 3√5 yazma", "Sonucu 4√5 bulma", "Toplama için kök içlerinin aynı olması gerektiğini söyleme"])
    ],
    uret: n => uret("m3", [
      () => { const t = sec(KARESIZ), k = tam(2, 9); return sik(1, `√${k * k * t} ifadesinin sade hâli hangisidir?`, `${k}√${t}`, [`${t}√${k}`, `${k * k}√${t}`, `${k + 1}√${t}`, `${k - 1 || 9}√${t}`, `${k}√${t + 1}`], `${k * k * t} = ${k * k} · ${t} ve √${k * k} = ${k}. Sonuç ${k}√${t}.`); },
      () => { const t = sec(KARESIZ), a = tam(2, 6), b = tam(2, 6), c = tam(1, a + b - 1), r = a + b - c; return kisa(2, `√${a * a * t} + √${b * b * t} − √${c * c * t} = x·√${t} ise x kaçtır?`, r, `1) √${a * a * t} = ${a}√${t}, √${b * b * t} = ${b}√${t}, √${c * c * t} = ${c}√${t}. 2) ${a} + ${b} − ${c} = ${r}.`); },
      () => { const t = sec(KARESIZ), a = tam(1, 5), b = tam(1, 5); return kisa(2, `√${a * a * t} · √${b * b * t} kaçtır?`, a * b * t, `√${a * a * t} = ${a}√${t} ve √${b * b * t} = ${b}√${t}. Çarpım ${a}·${b}·${t} = ${a * b * t}.`); },
      () => { const [k, t] = sec([[3, 2], [3, 3], [3, 4], [3, 5], [3, 6], [4, 2], [4, 3], [4, 5], [5, 2], [5, 3], [6, 2], [2, 7], [2, 11], [2, 9], [2, 12]]); const m = tam(1, 2), ic = m === 1 ? t : t * t; return K(1, `${kok(k, "")}${ic} = ${ic}^(1/x) ise x kaçtır?`, [String(k)], `Kökün derecesi kesirli üssün paydasıdır: ${kok(k, ic)} = ${ic}^(1/${k}), x = ${k}.`); },
      () => { const t = tam(2, 9), k = sec([3, 5]), a = tam(2, 9), r = a - t; return sik(3, `√((−${a})²) + ${kok(k, "")}(−${t ** k}) kaçtır?`, eksi(r), [eksi(a + t), eksi(-a - t), eksi(t - a), eksi(r + 1), eksi(r - 1), eksi(a * t)], `1) √((−${a})²) = |−${a}| = ${a}. 2) ${kok(k, "")}(−${t ** k}) = −${t}. 3) ${a} − ${t} = ${eksi(r)}.`); },
      () => { const t = sec([2, 3, 5]), k = tam(2, 8); return kisa(2, `√${k * k * t} / √${t} kaçtır?`, k, `Tek kök altında böl: √(${k * k * t}/${t}) = √${k * k} = ${k}.`); },
      () => { const [t, k] = sec([[2, 4], [3, 4], [5, 4], [2, 6], [3, 6], [4, 4], [6, 4]]); const ic = t ** k; return kisa(3, k === 4 ? `√(√${ic}) kaçtır?` : `√(³√${ic}) kaçtır?`, t, `Dereceler çarpılır: ${kok(k, ic)} = ${t}.`); },
      () => { const [t, k, p] = sec([[2, 3, 2], [3, 3, 2], [4, 3, 2], [5, 3, 2], [2, 4, 3], [3, 4, 3], [2, 5, 2], [2, 5, 3], [3, 2, 3], [5, 2, 3], [4, 2, 3], [2, 3, 4]]); return kisa(3, `${t ** k}^(${p}/${k}) kaçtır?`, t ** p, `${t ** k}^(1/${k}) = ${t}. Sonra ${p}. kuvvet: ${t}${us(p)} = ${t ** p}.`); }
    ], n),
    kartlar: [["x^(m/n) köklü gösterimi", "ⁿ√(xᵐ)"], ["ⁿ√x ifadesinde n'nin adı", "kökün derecesi"], ["ⁿ√(aⁿ), n çift", "|a|"], ["ⁿ√(aⁿ), n tek", "a"], ["Çift dereceli kökte içerinin şartı", "negatif olamaz (a ≥ 0)"], ["ⁿ√x · ⁿ√y", "ⁿ√(x·y)"], ["ⁿ√x / ⁿ√y", "ⁿ√(x/y)"], ["ᵐ√(ⁿ√x)", "ᵐ·ⁿ dereceden kök x"], ["√50'nin sade hâli", "5√2"], ["³√(−64)", "−4"], ["√169", "13"], ["√225", "15"]]
  };

  // =====================================================================
  // m4 · Farklı dereceli kökler, eşlenik, yaklaşık değer
  // =====================================================================
  const m4 = {
    id: "m4", ad: "Kök Derecesi Eşitleme, Eşlenik ve Yaklaşık Değer", sayfa: "30-36",
    anlatim: `
${hatirla("Köklü gösterim", "ⁿ√(xᵐ) = x^(m/n). Aynı dereceli kökler tek kök altında çarpılıp bölünebilir.")}
<h3>Genişletme ve sadeleştirme</h3>
<p>Kökün derecesi ve içerideki üs <b>aynı sayıyla</b> çarpılır (genişletme) ya da bölünürse (sadeleştirme) değer değişmez. Çünkü kesirli üs aynı kalır: 3^(1/2) = 3^(3/6).</p>
<p><b>ⁿ√(xᵐ) = <sup>n·k</sup>√(x<sup>m·k</sup>)</b></p>
<ul><li>√3 = ⁶√(3³) = ⁶√27</li><li>⁶√(5⁴) = ³√(5²) = ³√25</li></ul>
<h3>Dereceleri farklı köklerle çarpma ve bölme</h3>
<p>Önce dereceleri <b>ortak katta (EKOK)</b> eşitle, sonra içerileri çarp ya da böl.</p>
${hatirla("EKOK", "İki sayının en küçük ortak katı. 2 ve 3 için 6; 4 ve 6 için 12.")}
${ornek("√2 · ³√3", ["Dereceler 2 ve 3 → ortak derece 6", "√2 = ⁶√(2³) = ⁶√8", "³√3 = ⁶√(3²) = ⁶√9", "Çarp: <b>⁶√72</b>"])}
${ornek("⁴√8 / √2", ["Ortak derece 4: √2 = ⁴√(2²) = ⁴√4", "⁴√8 / ⁴√4 = <b>⁴√2</b>"])}
<h3>Köklü sayıları sıralama</h3>
<p>Dereceler eşitse <b>içi büyük olan daha büyüktür</b>.</p>
${ornek("a = √3, b = ³√4, c = ⁶√20", ["Ortak derece 6", "a = ⁶√27", "b = ⁶√16", "c = ⁶√20", "16 &lt; 20 &lt; 27 → <b>b &lt; c &lt; a</b>"])}
<p>Negatif sayılarda sıra tersine döner: ⁶√16 &lt; ⁶√27 ise −⁶√16 &gt; −⁶√27.</p>
<h3>Paydayı rasyonel yapmak</h3>
<p>Paydada kök kalmasın diye kesri uygun bir sayıyla <b>genişletiriz</b> (pay ve paydayı aynı sayıyla çarparız; değer değişmez).</p>
<p><b>Tek terim:</b> 1/√a, √a ile genişletilir, çünkü √a·√a = a.</p>
${ornek("6/√3", ["Pay ve paydayı √3 ile çarp", "6√3 / 3", "<b>2√3</b>"])}
<h3>Eşlenik</h3>
<p>İki terimli paydada <b>eşlenik</b> kullanılır: aradaki işaret değişir.</p>
<table><tr><th>İfade</th><th>Eşleniği</th></tr><tr><td>√a + √b</td><td>√a − √b</td></tr><tr><td>√a − √b</td><td>√a + √b</td></tr><tr><td>√5 − 2</td><td>√5 + 2</td></tr></table>
<p><b>(√a − √b)·(√a + √b) = a − b</b>. Kökler yok olur!</p>
<p>Açılımı gör: (√7 − √3)(√7 + √3) = 7 + √21 − √21 − 3 = 4.</p>
${ornek("4/(√5 − 1)", ["Eşlenik: √5 + 1", "Pay: 4(√5 + 1)", "Payda: 5 − 1 = 4", "4'ler sadeleşir: <b>√5 + 1</b>"])}
${ornek("1/(√3 + √2) + 1/(√3 − √2)", ["Birinci: eşleniği √3 − √2; payda 1 → √3 − √2", "İkinci: eşleniği √3 + √2; payda 1 → √3 + √2", "Topla: <b>2√3</b>"])}
<h3>Kökün yaklaşık değeri</h3>
<p>Kökü, onu kıstıran sayılar arasında daraltırız.</p>
${ornek("√5'in yaklaşık değeri", ["4 &lt; 5 &lt; 9 → 2 &lt; √5 &lt; 3", "5, 4'e daha yakın → √5, 2 ile 2,5 arasında", "2,2² = 4,84 ve 2,3² = 5,29", "5, 4,84'e daha yakın → √5 ≈ <b>2,2</b>"])}
${sekilYaklasik}
<p>≈ işareti “yaklaşık eşit” demektir. Bu yöntem “kaç panel çit gerekir?” gibi gerçek hayat problemlerinde işe yarar.</p>
${ornek("Alanı 300 m² olan kare bahçenin çevresi", ["Kenar √300 = √(100·3) = 10√3 m", "√3 ≈ 1,7 → kenar ≈ 17 m", "Çevre ≈ 4·17 = <b>68 m</b>"])}
<h3>Genişletme ne zaman gerekir?</h3>
<ul><li>Dereceler zaten aynıysa: hemen çarp ya da böl.</li><li>Biri diğerinin katıysa (2 ve 4): yalnız küçüğü genişlet.</li><li>Katı değilse (2 ve 3): ikisini de genişlet.</li></ul>
${ornek("⁴√25 sadeleşir mi?", ["25 = 5²", "⁴√(5²) = 5<sup>2/4</sup> = 5<sup>1/2</sup>", "<b>√5</b>"])}
${ornek("5/(2√5)", ["√5 ile genişlet: 5√5 / (2·5)", "Sadeleştir: <b>√5/2</b>"])}
${karistirma([
  "Dereceler farklıyken içleri doğrudan çarpma: √2 · ³√3 ≠ √6.",
  "Genişletirken yalnız dereceyi değil, içerideki üssü de çarp.",
  "Eşlenikte yalnız aradaki işaret değişir: √5 − 2'nin eşleniği √5 + 2'dir, −√5 − 2 değil.",
  "Paydayı çarpıp payı unutma."])}
${ozet(["Farklı dereceler: önce EKOK ile eşitle.", "1/√a için √a ile genişlet.", "a ± b kökleri için eşlenikle genişlet: sonuç a − b.", "Yaklaşık değer: iki tam kare arasına sıkıştır."])}`,
    basit: `<p>Farklı dereceli kökler, farklı paydalı kesirler gibidir: 1/2 ile 1/3'ü toplamadan önce paydayı 6 yaparsın. √5 ile ³√2'yi çarpmadan önce de dereceyi 6 yaparsın: ⁶√125 · ⁶√4 = ⁶√500.</p>
<p>Eşlenik ise bir <b>ayna ikizi</b>: √11 + 3'ün ikizi √11 − 3. İkisi çarpışınca kökler kaybolur: 11 − 9 = 2.</p>`,
    maddeler: ["Kök derecesini genişletmeyi anlattım", "Farklı dereceli kökleri çarpmadan önce eşitlemek gerektiğini söyledim", "Eşleniğin ne olduğunu örnekle anlattım", "Paydayı rasyonel yapmayı adım adım gösterdim", "Yaklaşık değer bulmayı anlattım"],
    sorular: [
      S(1, "√7 − √2 ifadesinin eşleniği hangisidir?", ["√7 + √2", "√2 − √7", "−√7 − √2", "√9"], "Eşlenikte yalnızca aradaki işaret değişir: √7 + √2."),
      K(1, "(√6 − √2)·(√6 + √2) kaçtır?", ["4"], "(√a − √b)(√a + √b) = a − b. 6 − 2 = 4."),
      S(1, "10/√5 ifadesinin eşiti hangisidir?", ["2√5", "√2", "5√2", "10√5"], "1) √5 ile genişlet: 10√5/5. 2) Sadeleştir: 2√5."),
      S(2, "√3 · ³√2 işleminin sonucu hangisidir?", ["⁶√108", "⁶√6", "⁵√6", "⁶√12"], "1) √3 = ⁶√27. 2) ³√2 = ⁶√4. 3) ⁶√(27·4) = ⁶√108."),
      K(2, "√40 hangi ardışık iki doğal sayı arasındadır? Küçük olanı yazınız.", ["6"], "36 < 40 < 49 olduğundan 6 < √40 < 7."),
      S(2, "8/(√7 − √3) ifadesinin eşiti hangisidir?", ["2(√7 + √3)", "2(√7 − √3)", "8(√7 + √3)", "√7 + √3"], "1) Eşlenikle genişlet: 8(√7 + √3)/(7 − 3). 2) 8/4 = 2. Sonuç 2(√7 + √3)."),
      S(3, "x = √2, y = ³√3, z = ⁶√7 için sıralama hangisidir?", ["z < x < y", "x < y < z", "y < x < z", "z < y < x"], "1) Ortak derece 6: x = ⁶√8, y = ⁶√9, z = ⁶√7. 2) 7 < 8 < 9: z < x < y."),
      K(3, "1/(√2 + 1) + 1/(√2 − 1) = x·√2 ise x kaçtır?", ["2"], "1) Birincisi eşlenikle √2 − 1 olur. 2) İkincisi √2 + 1 olur. 3) Toplam 2√2, x = 2."),
      S(3, "⁴√8 / √2 işleminin sonucu hangisidir?", ["⁴√2", "⁴√4", "⁴√6", "√2"], "1) √2 = ⁴√4. 2) ⁴√8 / ⁴√4 = ⁴√2.")
    ],
    acik: [
      A("3/(√10 − √7) ifadesinin paydasını rasyonel yapınız ve eşleniği neden kullandığınızı açıklayınız.", ["Pay ve paydayı √10 + √7 ile çarpma", "Paydayı 10 − 7 = 3 bulma", "Sonucu √10 + √7 olarak yazma", "Eşlenikle çarpınca köklerin yok olduğunu söyleme"]),
      A("√5, ³√11 ve ⁶√130 sayılarını küçükten büyüğe sıralayınız ve yönteminizi açıklayınız.", ["Ortak dereceyi 6 seçme", "√5 = ⁶√125 ve ³√11 = ⁶√121 yazma", "Dereceler eşitken kök içlerini karşılaştırma", "³√11 < √5 < ⁶√130 sıralamasını yazma"])
    ],
    uret: n => uret("m4", [
      () => { const k = tam(3, 150), a = Math.floor(Math.sqrt(k)), kucuk = tam(0, 1); if (a * a === k) return null; return kisa(1, `√${k} hangi ardışık iki doğal sayı arasındadır? ${kucuk ? "Küçük" : "Büyük"} olanı yazınız.`, kucuk ? a : a + 1, `${a * a} < ${k} < ${(a + 1) ** 2} olduğundan √${k}, ${a} ile ${a + 1} arasındadır.`); },
      () => { const a = sec([2, 3, 5, 6, 7, 10, 11]), k = tam(2, 9), c = k * a; return sik(2, `${c}/√${a} ifadesinin eşiti hangisidir?`, `${k}√${a}`, [`${c}√${a}`, `√${k}`, `${a}√${k}`, `${k + 1}√${a}`, `${k * a * a}√${a}`, `√${a}/${k}`], `√${a} ile genişlet: ${c}√${a}/${a} = ${k}√${a}.`); },
      () => { const b = sec([2, 3, 5, 6]), f = tam(1, 6), a = b + f, k = tam(2, 7), arti = Math.random() < 0.5; const is1 = arti ? "+" : "−", is2 = arti ? "−" : "+"; return sik(3, `${k * f}/(√${a} ${is1} √${b}) ifadesinin eşiti hangisidir?`, `${k}(√${a} ${is2} √${b})`, [`${k}(√${a} ${is1} √${b})`, `${k * f}(√${a} ${is2} √${b})`, `${k + 1}(√${a} ${is2} √${b})`, `√${a} ${is2} √${b}`, `${k}(√${a * b})`], `1) Eşlenik √${a} ${is2} √${b} ile genişlet. 2) Payda ${a} − ${b} = ${f}. 3) ${k * f}/${f} = ${k}, sonuç ${k}(√${a} ${is2} √${b}).`); },
      () => { const a = tam(5, 30), b = tam(2, a - 1); return kisa(1, `(√${a} − √${b})·(√${a} + √${b}) kaçtır?`, a - b, `(√a − √b)(√a + √b) = a − b. ${a} − ${b} = ${a - b}.`); },
      () => { const t = tam(2, 7), u = tam(2, 7); return sik(2, `√${t} · ³√${u} işleminin sonucu hangisidir?`, `⁶√${t ** 3 * u ** 2}`, [`⁶√${t * u}`, `⁵√${t * u}`, `⁶√${t ** 2 * u ** 3}`, `⁵√${t ** 3 * u ** 2}`, `⁶√${t ** 3 + u ** 2}`, `⁶√${t ** 3 * u}`], `1) √${t} = ⁶√${t ** 3}. 2) ³√${u} = ⁶√${u ** 2}. 3) Çarpım ⁶√${t ** 3 * u ** 2}.`); },
      () => { const a = tam(2, 20), b = tam(2, 30), c = tam(30, 200), v = [Math.sqrt(a), Math.cbrt(b), Math.pow(c, 1 / 6)]; if (new Set([a ** 3, b ** 2, c]).size < 3) return null; const ad = ["x", "y", "z"], sira = [0, 1, 2].sort((i, j) => v[i] - v[j]).map(i => ad[i]).join(" < "); return sik(3, `x = √${a}, y = ³√${b}, z = ⁶√${c} için doğru sıralama hangisidir?`, sira, ["x < y < z", "x < z < y", "y < x < z", "y < z < x", "z < x < y", "z < y < x"], `Ortak derece 6: x = ⁶√${a ** 3}, y = ⁶√${b ** 2}, z = ⁶√${c}. İçleri büyük olan büyüktür: ${sira}.`); },
      () => { const k = tam(2, 9), t = sec([2, 3, 5, 7]); return kisa(2, `⁶√${t ** 3} = √x ise x kaçtır?`, t, `Derece 6 ve üs 3, ikisi de 3'e bölünür: ⁶√(${t}³) = √${t}.`); },
      () => { const d = 5 * tam(1, 8), cevre = 68 * d / 10; return kisa(3, `Alanı ${3 * d * d} m² olan kare bahçenin çevresi yaklaşık kaç metredir? (√3 ≈ 1,7 alınız.)`, cevre, `Kenar √${3 * d * d} = ${d}√3 ≈ ${d}·1,7 m. Çevre = 4·kenar ≈ ${cevre} m.`); }
    ].map(f => () => f() || eslenikYedek()), n),
    kartlar: [["ⁿ√(xᵐ) genişletilirse", "derece ve üs aynı k ile çarpılır"], ["√a + √b'nin eşleniği", "√a − √b"], ["(√a − √b)(√a + √b)", "a − b"], ["1/√a'nın paydasını rasyonel yapmak için", "√a ile genişlet"], ["√2 = ⁶√?", "8"], ["³√3 = ⁶√?", "9"], ["√2 yaklaşık değeri", "1,41"], ["√3 yaklaşık değeri", "1,73"], ["√5 yaklaşık değeri", "2,24"], ["Farklı dereceli köklerde ilk adım", "dereceleri eşitle (EKOK)"]]
  };
  function eslenikYedek() { const a = tam(5, 40), b = tam(2, a - 1); return kisa(1, `(√${a} + √${b})·(√${a} − √${b}) kaçtır?`, a - b, `İki kare farkı: ${a} − ${b} = ${a - b}.`); }

  // =====================================================================
  // m5 · Sayı kümeleri ve küme işlemleri
  // =====================================================================
  const m5 = {
    id: "m5", ad: "Sayı Kümeleri ve Küme İşlemleri", sayfa: "37-41",
    anlatim: `
<p><b>Küme</b>, belli nesnelerin topluluğudur. Büyük harfle adlandırılır (A, B, C). Kümedeki her nesneye <b>eleman</b> denir; her eleman <b>bir kez</b> yazılır.</p>
<h3>Gösterim yöntemleri</h3>
<ul>
<li><b>Listeleme:</b> A = {1, 2, 3, 4}. Elemanlar küme parantezinde, virgülle.</li>
<li><b>Ortak özellik:</b> A = {x | 0 &lt; x &lt; 5, x ∈ ℤ}. “|” işareti “<b>öyle ki</b>” diye okunur.</li>
</ul>
<h3>Semboller</h3>
<table><tr><th>Sembol</th><th>Anlamı</th></tr>
<tr><td>∈</td><td>elemanıdır</td></tr><tr><td>∉</td><td>elemanı değildir</td></tr>
<tr><td>s(A)</td><td>A'nın eleman sayısı</td></tr><tr><td>∅</td><td>boş küme (elemanı yok)</td></tr>
<tr><td>⊆</td><td>alt küme</td></tr><tr><td>∪</td><td>birleşim</td></tr>
<tr><td>∩</td><td>kesişim</td></tr><tr><td>\\</td><td>fark</td></tr><tr><td>A′</td><td>A'nın tümleyeni</td></tr></table>
<h3>Sayı kümeleri</h3>
<ul>
<li><b>Doğal sayılar:</b> ℕ = {0, 1, 2, 3, …}</li>
<li><b>Tam sayılar:</b> ℤ = {…, −2, −1, 0, 1, 2, …}</li>
<li><b>Rasyonel sayılar (ℚ):</b> a ve b tam sayı, b ≠ 0 olmak üzere a/b biçiminde yazılabilenler. 3/4, −2, 0,5 gibi.</li>
<li><b>İrrasyonel sayılar (ℚ′):</b> a/b biçiminde yazılamayanlar: √2, √3, π.</li>
<li><b>Gerçek sayılar (ℝ):</b> rasyonel ve irrasyonellerin tamamı.</li>
</ul>
${sekilSayilar}
<p>Ortak özellikle örnekler: çift tam sayılar {x | x = 2k, k ∈ ℤ}; tek rakamlar {x | x = 2k + 1, 0 ≤ k ≤ 4, k ∈ ℤ} = {1, 3, 5, 7, 9}; 3'ün katı olan doğal sayılar {x | x = 3k, k ∈ ℕ}.</p>
<h3>Küme işlemleri</h3>
${sekilKume}
<ul>
<li><b>A ∪ B</b>: A'da <b>veya</b> B'de olanlar (hepsi, tekrar yazmadan).</li>
<li><b>A ∩ B</b>: hem A'da <b>hem</b> B'de olanlar.</li>
<li><b>A \\ B</b>: A'da olup B'de olmayanlar.</li>
<li><b>A′</b>: evrensel kümede olup A'da olmayanlar.</li>
<li><b>A ⊆ B</b>: A'nın her elemanı B'de de var. (İki küme eşitse de yazılır.)</li>
</ul>
<p><b>Evrensel küme</b>, üzerinde çalışılan bütün elemanları kapsayan en geniş kümedir. Sayı kümeleri için evrensel küme ℝ alınabilir.</p>
${ornek("A = {1, 2, 3, 4, 6}, B = {2, 4, 5, 8}", ["A ∪ B = {1, 2, 3, 4, 5, 6, 8}", "A ∩ B = {2, 4}", "A \\ B = {1, 3, 6}", "B \\ A = {5, 8}", "s(A ∪ B) = 7"])}
${ornek("E = {1, 2, …, 10} evrensel küme, A = çift olanlar", ["A = {2, 4, 6, 8, 10}", "A′ = {1, 3, 5, 7, 9}", "s(A) + s(A′) = s(E) = 10"])}
${ornek("A = {x | x² < 20, x ∈ ℕ}", ["Kare 20'den küçük olmalı", "0, 1, 4, 9, 16 uygun; 25 değil", "A = {0, 1, 2, 3, 4}, s(A) = <b>5</b>"])}
<p>İki kümenin birleşimini sayarken ortak elemanları iki kez saymamak için: <b>s(A ∪ B) = s(A) + s(B) − s(A ∩ B)</b>.</p>
${karistirma([
  "0 doğal sayıdır.",
  "A \\ B ile B \\ A aynı değildir.",
  "∈ eleman için, ⊆ küme için kullanılır: 2 ∈ A ama {2} ⊆ A.",
  "∅ boş kümedir; {0} boş değildir, 1 elemanlıdır.",
  "Her tam sayı rasyoneldir (5 = 5/1). √4 = 2 olduğu için √4 irrasyonel değildir."])}
${ozet(["İki yöntem: listeleme ve ortak özellik.", "ℕ ⊆ ℤ ⊆ ℚ ⊆ ℝ; ℚ′ ayrı durur.", "∪ veya, ∩ ve, \\ fark, ′ dışında kalanlar."])}`,
    basit: `<p>İki arkadaşın çalma listesi olsun. <b>A ∪ B</b>: iki listeyi birleştir (aynı şarkı bir kez). <b>A ∩ B</b>: ikinizde de olan şarkılar. <b>A \\ B</b>: sende olup onda olmayanlar. <b>A′</b>: uygulamadaki tüm şarkılardan sende olmayanlar.</p>
<p>Sayı kümeleri de iç içe klasör gibi: ℕ klasörü ℤ'nin içinde, o ℚ'nun, o da ℝ'nin içinde.</p>`,
    maddeler: ["Kümeyi iki yöntemle gösterdim", "ℕ, ℤ, ℚ, ℚ′ ve ℝ'yi örnekle anlattım", "Birleşim, kesişim ve farkı örnekle anlattım", "Tümleyen ve evrensel kümeyi açıkladım", "∈ ile ⊆ farkını söyledim"],
    sorular: [
      S(1, "Hangisi irrasyonel sayıdır?", ["√7", "√16", "−5", "2/9"], "√16 = 4 tam sayıdır. √7 ise a/b biçiminde yazılamaz."),
      K(1, "A = {2, 3, 5, 7, 11} ise s(A) kaçtır?", ["5"], "Elemanları say: 2, 3, 5, 7, 11 → 5 tane."),
      S(1, "“A kümesinde olup B kümesinde olmayan elemanlar” hangisiyle gösterilir?", ["A \\ B", "A ∩ B", "A ∪ B", "B \\ A"], "Bu A fark B'dir: A \\ B."),
      S(2, "A = {1, 3, 5, 7} ve B = {3, 4, 5} ise A ∩ B hangisidir?", ["{3, 5}", "{1, 7}", "{1, 3, 4, 5, 7}", "{4}"], "İki kümede de bulunanlar 3 ve 5'tir."),
      K(2, "s(A) = 8, s(B) = 6 ve s(A ∩ B) = 3 ise s(A ∪ B) kaçtır?", ["11"], "s(A ∪ B) = 8 + 6 − 3 = 11."),
      S(2, "Hangisi yanlıştır?", ["ℤ ⊆ ℕ", "ℕ ⊆ ℤ", "ℤ ⊆ ℚ", "ℚ ⊆ ℝ"], "−1 tam sayıdır ama doğal sayı değildir; ℤ, ℕ'nin alt kümesi olamaz."),
      K(3, "A = {x | −3 ≤ x < 5, x ∈ ℤ} kümesinin eleman sayısı kaçtır?", ["8"], "Elemanlar −3, −2, −1, 0, 1, 2, 3, 4 → 8 tane. 5 dâhil değil."),
      S(3, "Evrensel küme ℤ ve T tek tam sayılar kümesi ise T′ hangisidir?", ["{x | x = 2k, k ∈ ℤ}", "{x | x = 2k + 1, k ∈ ℤ}", "∅", "{x | x < 0, x ∈ ℤ}"], "Tek olmayan tam sayılar çift sayılardır: x = 2k."),
      S(3, "ℤ \\ ℕ kümesi hangisidir?", ["Negatif tam sayılar", "Pozitif tam sayılar", "Yalnız {0}", "Boş küme"], "Tam sayılardan 0, 1, 2, … çıkarılınca negatif tam sayılar kalır.")
    ],
    acik: [
      A("ℕ, ℤ, ℚ ve ℝ kümeleri arasındaki ilişkiyi, her geçişte yeni eklenen sayılara örnek vererek açıklayınız.", ["ℕ ⊆ ℤ ⊆ ℚ ⊆ ℝ sırasını yazma", "ℤ'de negatif tam sayıların eklendiğine örnek", "ℚ'da kesirlerin eklendiğine örnek", "ℝ'de irrasyonel sayıların da bulunduğuna örnek"]),
      A("A = {x | x < 25 ve x, 4'ün katı olan doğal sayı} ile B = {x | x < 25 ve x, 6'nın katı olan doğal sayı} için A ∩ B ve A \\ B kümelerini bulunuz.", ["A = {0, 4, 8, 12, 16, 20, 24}", "B = {0, 6, 12, 18, 24}", "A ∩ B = {0, 12, 24}", "A \\ B = {4, 8, 16, 20}"])
    ],
    uret: n => uret("m5", [
      () => { const [A1, B1] = ikiKume(), bul = sec(["∩", "∪", "\\"]); const kes = A1.filter(x => B1.includes(x)), bir = [...new Set([...A1, ...B1])].sort((a, b) => a - b), fark = A1.filter(x => !B1.includes(x)), farkB = B1.filter(x => !A1.includes(x)); const r = { "∩": kes, "∪": bir, "\\": fark }[bul]; return sik(2, `A = ${kume(A1)} ve B = ${kume(B1)} ise A ${bul} B hangisidir?`, kume(r), [kume(kes), kume(bir), kume(fark), kume(farkB), kume(A1), kume(B1)], `${bul === "∩" ? "Ortak elemanlar" : bul === "∪" ? "İki kümenin tüm elemanları (tekrarsız)" : "A'da olup B'de olmayanlar"}: ${kume(r)}.`); },
      () => { const [A1, B1] = ikiKume(), bul = sec(["∩", "∪", "\\"]); const r = bul === "∩" ? A1.filter(x => B1.includes(x)) : bul === "∪" ? [...new Set([...A1, ...B1])] : A1.filter(x => !B1.includes(x)); return kisa(2, `A = ${kume(A1)}, B = ${kume(B1)} ise s(A ${bul} B) kaçtır?`, r.length, `A ${bul} B = ${kume(r.sort((a, b) => a - b))}, eleman sayısı ${r.length}.`); },
      () => { const a = tam(-9, 3), b = a + tam(3, 12), s1 = sec(["<", "≤"]), s2 = sec(["<", "≤"]); const c = b - a - 1 + (s1 === "≤") + (s2 === "≤"); return kisa(2, `A = {x | ${eksi(a)} ${s1} x ${s2} ${eksi(b)}, x ∈ ℤ} kümesinin eleman sayısı kaçtır?`, c, `${s1 === "≤" ? eksi(a) + " dâhil" : eksi(a) + " dâhil değil"}, ${s2 === "≤" ? eksi(b) + " dâhil" : eksi(b) + " dâhil değil"}. Aradaki tam sayıları say: ${c}.`); },
      () => { const sa = tam(5, 20), sb = tam(5, 20), k = tam(1, Math.min(sa, sb) - 1), s = sa + sb - k; return kisa(2, `s(A) = ${sa}, s(B) = ${sb}, s(A ∩ B) = ${k} ise s(A ∪ B) kaçtır?`, s, `s(A ∪ B) = ${sa} + ${sb} − ${k} = ${s}.`); },
      () => { const e = tam(8, 15), A1 = karis(Array.from({ length: e }, (_, i) => i + 1)).slice(0, tam(3, e - 3)).sort((a, b) => a - b); return kisa(1, `E = {1, 2, …, ${e}} evrensel küme ve A = ${kume(A1)} ise s(A′) kaçtır?`, e - A1.length, `s(A′) = s(E) − s(A) = ${e} − ${A1.length} = ${e - A1.length}.`); },
      () => { const irr = sec(["√2", "√3", "√5", "√11", "π", "−√7", "√20"]), ras = karis(["√9", "√25", "−4", "0", "3/7", "0,25", "−11/2", "√49", "12"]); return sik(1, "Aşağıdakilerden hangisi irrasyonel sayıdır?", irr, ras, `${irr} sayısı a/b (a, b tam sayı) biçiminde yazılamaz. Diğerleri rasyoneldir.`); },
      () => { const m = tam(2, 9), ust = tam(20, 90), c = Math.floor((ust - 1) / m) + 1; return kisa(3, `A = {x | x = ${m}k, x < ${ust}, k ∈ ℕ} ise s(A) kaçtır?`, c, `k = 0'dan başlar: 0, ${m}, ${2 * m}, …, ${(c - 1) * m}. Toplam ${c} eleman.`); }
    ], n),
    kartlar: [["∈ sembolü", "elemanıdır"], ["∉ sembolü", "elemanı değildir"], ["∪ sembolü", "birleşim"], ["∩ sembolü", "kesişim"], ["A \\ B", "A'da olup B'de olmayanlar"], ["A′", "A'nın tümleyeni"], ["⊆ sembolü", "alt küme"], ["∅", "boş küme"], ["s(A)", "A'nın eleman sayısı"], ["ℚ′", "irrasyonel sayılar"], ["ℤ", "tam sayılar", "Z: Almanca Zahlen (sayılar)"], ["ℚ", "rasyonel sayılar"], ["Listeleme dışındaki küme gösterimi", "ortak özellik yöntemi"]]
  };
  const kume = d => (d.length ? "{" + d.join(", ") + "}" : "∅");
  function ikiKume() {
    const hepsi = karis([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), ort = tam(1, 3), a = tam(2, 3), b = tam(2, 3), sira = d => d.sort((x, y) => x - y);
    return [sira(hepsi.slice(0, ort + a)), sira([...hepsi.slice(0, ort), ...hepsi.slice(ort + a, ort + a + b)])];
  }

  // =====================================================================
  // m6 · Gerçek sayı aralıkları
  // =====================================================================
  const m6 = {
    id: "m6", ad: "Gerçek Sayı Aralıkları ve Aralıklarla İşlemler", sayfa: "42-49",
    anlatim: `
<p>“Boyu 140 ile 180 cm arasında olanlar” dediğimizde sonsuz tane değer vardır: 150,5 da, 172,31 de olur. Bunları tek tek yazamayız. <b>Aralık</b> kullanırız: sayı doğrusunun iki nokta arasındaki parçası.</p>
<h3>Dört gösterim</h3>
<ol><li><b>Cebirsel:</b> 140 ≤ x ≤ 180 (x ∈ ℝ)</li><li><b>Sayı doğrusu:</b> iki nokta arası boyanır</li><li><b>Aralık:</b> [140, 180]</li><li><b>Küme:</b> A = {x | 140 ≤ x ≤ 180, x ∈ ℝ}</li></ol>
<h3>Uçlar dâhil mi?</h3>
${sekilAralik}
<table><tr><th>Aralık</th><th>Anlamı</th><th>Adı</th></tr>
<tr><td>(a, b)</td><td>a &lt; x &lt; b</td><td>açık aralık</td></tr>
<tr><td>[a, b]</td><td>a ≤ x ≤ b</td><td>kapalı aralık</td></tr>
<tr><td>[a, b)</td><td>a ≤ x &lt; b</td><td>yarı açık</td></tr>
<tr><td>(a, b]</td><td>a &lt; x ≤ b</td><td>yarı açık</td></tr></table>
<p><b>Köşeli parantez [ ]</b>: uç dâhil (dolu nokta, ≤). <b>Normal parantez ( )</b>: uç dâhil değil (boş nokta, &lt;).</p>
<h3>Sonsuz aralıklar</h3>
<table><tr><th>Aralık</th><th>Anlamı</th></tr>
<tr><td>(−∞, a)</td><td>x &lt; a</td></tr><tr><td>(−∞, a]</td><td>x ≤ a</td></tr>
<tr><td>(b, ∞)</td><td>x &gt; b</td></tr><tr><td>[b, ∞)</td><td>x ≥ b</td></tr></table>
<p>∞ bir sayı değildir; bu yüzden yanında <b>her zaman normal parantez</b> vardır.</p>
<h3>Sözden sembole</h3>
<ul><li>“en az 5” → x ≥ 5</li><li>“en fazla 5” → x ≤ 5</li><li>“5'ten fazla” → x &gt; 5</li><li>“5'i aşamaz” → x ≤ 5</li><li>“5'ten az” → x &lt; 5</li></ul>
${ornek("Lunaparka giriş: boy en az 110, en fazla 150 cm", ["İki uç da dâhil", "110 ≤ x ≤ 150", "Aralık: [110, 150]", "Küme: {x | 110 ≤ x ≤ 150, x ∈ ℝ}"])}
<h3>Aralıklarla küme işlemleri</h3>
${hatirla("Küme işlemleri", "∩: ikisinde de olan. ∪: en az birinde olan. A \\ B: A'da olup B'de olmayan. A′: A'da olmayan bütün gerçek sayılar (evrensel küme ℝ).")}
<p>Sayı doğrusuna iki aralığı alt alta çiz; çakışan yer kesişim, boyalı her yer birleşimdir.</p>
${ornek("A = [2, 8], B = (5, 11)", ["A ∩ B: ikisinde de olan → (5, 8] (5, B'de yok; 8 ikisinde de var)", "A ∪ B → [2, 11)", "A \\ B → [2, 5] (5, B'de olmadığı için kalır)", "B \\ A → (8, 11)", "A′ → (−∞, 2) ∪ (8, ∞)"])}
<p>Dikkat: Farkta sınır noktası “ters döner”. Çıkarılan aralıkta uç <b>dâhil değilse</b> sonuçta <b>dâhil olur</b>, dâhilse dâhil olmaz.</p>
${ornek("Trafik: şehir içi hız en çok 50, şehir dışı en çok 90 km/sa", ["Şehir içi A = [0, 50]", "Şehir dışı B = [0, 90]", "Tüm yolda tek sabit hız ise iki kurala da uymalı: A ∩ B = [0, 50]"])}
${karistirma([
  "(3, 7) içinde 3 ve 7 yoktur; [3, 7] içinde vardır.",
  "(3, 7) aralığı {4, 5, 6} değildir: 3,1 ve 6,99 da içindedir.",
  "∞ yanına köşeli parantez konmaz.",
  "A′ yazarken iki tarafı da unutma: sol ∪ sağ."])}
${ozet(["[ ] dâhil, ( ) hariç.", "Dolu nokta dâhil, boş nokta hariç.", "“en az” ≥, “en fazla” ≤.", "Kesişim: çakışan yer. Birleşim: toplam boyalı yer."])}`,
    basit: `<p>Aralığı bir <b>otopark saati</b> gibi düşün: “09.00'da açılır, 18.00'de kapanır”. Kapıdaki [ ] köşeli parantez “o an da içeri girebilirsin” demektir; ( ) yuvarlak parantez “o ana çok yaklaşabilirsin ama tam o an olmaz”.</p>
<p>Sen 10-14 arası boşsun, arkadaşın 12-16 arası. Buluşabileceğiniz saatler kesişim: 12-14. En az birinizin boş olduğu saatler birleşim: 10-16.</p>`,
    maddeler: ["Açık, kapalı ve yarı açık aralığı anlattım", "Bir aralığı dört gösterimle yazdım", "Sonsuz aralıkta parantez kuralını söyledim", "İki aralığın kesişim ve birleşimini örnekle buldum", "Fark ve tümleyende uçların durumunu anlattım"],
    sorular: [
      S(1, "−2 < x ≤ 5 eşitsizliğinin aralık gösterimi hangisidir?", ["(−2, 5]", "[−2, 5)", "[−2, 5]", "(−2, 5)"], "−2 dâhil değil: normal parantez. 5 dâhil: köşeli parantez."),
      S(1, "“En az 18” ifadesi hangisiyle gösterilir?", ["[18, ∞)", "(18, ∞)", "(−∞, 18]", "(−∞, 18)"], "En az 18: x ≥ 18, 18 dâhil: [18, ∞)."),
      K(1, "[3, 9] aralığında kaç tam sayı vardır?", ["7"], "3, 4, 5, 6, 7, 8, 9 → 7 tane (uçlar dâhil)."),
      S(2, "A = [1, 6) ve B = [4, 9] ise A ∩ B hangisidir?", ["[4, 6)", "[4, 6]", "[1, 9]", "(6, 9]"], "Ortak kısım 4'ten 6'ya. 4 ikisinde de var; 6, A'da yok."),
      S(2, "A = [1, 6) ve B = [4, 9] ise A ∪ B hangisidir?", ["[1, 9]", "[1, 9)", "[4, 6)", "(1, 9]"], "En küçük uç 1 (dâhil), en büyük uç 9 (dâhil)."),
      S(2, "A = (−3, 7] ve B = (2, 10) ise A \\ B hangisidir?", ["(−3, 2]", "(−3, 2)", "(7, 10)", "(2, 7]"], "A'dan B ile çakışan (2, 7] atılır. 2, B'de olmadığı için kalır: (−3, 2]."),
      K(3, "(−4, 3] ∩ [−1, 8) kesişiminde kaç tam sayı vardır?", ["5"], "Kesişim [−1, 3]. Tam sayılar −1, 0, 1, 2, 3 → 5 tane."),
      S(3, "A = [−2, 5) ise A′ hangisidir?", ["(−∞, −2) ∪ [5, ∞)", "(−∞, −2] ∪ (5, ∞)", "(−∞, −2) ∪ (5, ∞)", "(−2, 5]"], "A'da −2 var, 5 yok. Tümleyende −2 olmaz, 5 olur."),
      S(3, "Hangisi (2, 4) aralığının elemanı değildir?", ["4", "2,001", "π", "7/2"], "4 uç noktadır ve açık aralığa dâhil değildir.")
    ],
    acik: [
      A("Bir kursun açık olduğu saatler [9, 15), bir kütüphanenin açık olduğu saatler [13, 18] aralığıdır. A ∩ B, A ∪ B ve A \\ B kümelerini bulup günlük hayattaki anlamlarını yazınız.", ["A ∩ B = [13, 15): ikisi de açık", "A ∪ B = [9, 18]: en az biri açık", "A \\ B = [9, 13): yalnız kurs açık", "Uç noktaların dâhil olup olmadığını doğru gösterme"]),
      A("“Asansöre en az 2, en fazla 6 kişi binebilir” ile “Sıcaklık 2 °C'tan büyük, 6 °C'tan küçük” durumlarının aralıkla gösterimlerini karşılaştırınız.", ["Kişi sayısının doğal sayı olduğunu, aralık değil {2, 3, 4, 5, 6} kümesi olduğunu söyleme", "Sıcaklığın gerçek sayı değerleri alabildiğini söyleme", "Sıcaklığı (2, 6) açık aralığıyla yazma", "Uçların dâhil olup olmamasını açıklama"])
    ],
    uret: n => uret("m6", [
      () => { const a = tam(-9, 5), b = a + tam(2, 9), l = tam(0, 1), r = tam(0, 1); const cebir = `${eksi(a)} ${l ? "≤" : "<"} x ${r ? "≤" : "<"} ${eksi(b)}`; return sik(1, `${cebir} eşitsizliğinin aralık gösterimi hangisidir?`, ar(a, b, l, r), [ar(a, b, 0, 0), ar(a, b, 0, 1), ar(a, b, 1, 0), ar(a, b, 1, 1)], `≤ olan uçta köşeli, < olan uçta normal parantez: ${ar(a, b, l, r)}.`); },
      () => { const [a, b, c, d] = dortSayi(), la = tam(0, 1), ra = tam(0, 1), lb = tam(0, 1), rb = tam(0, 1), A1 = ar(a, c, la, ra), B1 = ar(b, d, lb, rb), bul = sec(["∩", "∪", "A\\B", "B\\A"]); const bilgi = { "∩": [ar(b, c, lb, ra), "Çakışan kısım; her uç, o ucun geldiği aralıktaki durumunu korur"], "∪": [ar(a, d, la, rb), "En soldaki uçtan en sağdaki uca kadar"], "A\\B": [ar(a, b, la, 1 - lb), "A'nın B ile çakışmayan sol parçası; sınır noktasının durumu tersine döner"], "B\\A": [ar(c, d, 1 - ra, rb), "B'nin A ile çakışmayan sağ parçası; sınır noktasının durumu tersine döner"] }[bul]; const ad = bul.length > 1 ? bul.replace("\\", " \\ ") : "A " + bul + " B"; const u = bul === "∩" ? [b, c] : bul === "∪" ? [a, d] : bul === "A\\B" ? [a, b] : [c, d]; return sik(bul.length > 1 ? 3 : 2, `A = ${A1} ve B = ${B1} ise ${ad} hangisidir?`, bilgi[0], [ar(u[0], u[1], 0, 0), ar(u[0], u[1], 0, 1), ar(u[0], u[1], 1, 0), ar(u[0], u[1], 1, 1), ar(b, c, lb, ra), ar(a, d, la, rb)], `${bilgi[1]}: ${bilgi[0]}.`); },
      () => { const a = tam(-12, 6), b = a + tam(3, 12), l = tam(0, 1), r = tam(0, 1), c = b - a - 1 + l + r; return kisa(2, `${ar(a, b, l, r)} aralığında kaç tam sayı vardır?`, c, `${l ? "Sol uç dâhil" : "Sol uç hariç"}, ${r ? "sağ uç dâhil" : "sağ uç hariç"}. Tam sayıları sayınca ${c} tane.`); },
      () => { const [a, b, c, d] = dortSayi(), la = tam(0, 1), ra = tam(0, 1), lb = tam(0, 1), rb = tam(0, 1), say = c - b - 1 + lb + ra; return kisa(3, `${ar(a, c, la, ra)} ∩ ${ar(b, d, lb, rb)} kümesinde kaç tam sayı vardır?`, say, `Kesişim ${ar(b, c, lb, ra)} aralığıdır; içinde ${say} tam sayı var.`); },
      () => { const a = tam(-8, 8), t = sec([["en az", "[", 1], ["en fazla", "]", 1], ["fazla", "(", 0], ["küçük", ")", 0]]); const e = eksi(a), d = { "en az": `[${e}, ∞)`, "en fazla": `(−∞, ${e}]`, fazla: `(${e}, ∞)`, küçük: `(−∞, ${e})` }; const soz = { "en az": "en az x = ", "en fazla": "en fazla x = ", fazla: "", küçük: "" }; return sik(1, t[0] === "fazla" ? `“x sayısı ${e} sayısından büyüktür” hangi aralıktır?` : t[0] === "küçük" ? `“x sayısı ${e} sayısından küçüktür” hangi aralıktır?` : `“x sayısı ${t[0]} ${e} olabilir” hangi aralıktır?`, d[t[0]], Object.values(d), `Doğru gösterim ${d[t[0]]}. “En az” ve “en fazla” ucu dâhil eder; “büyük/küçük” etmez.`); },
      () => { const a = tam(-9, 4), b = a + tam(2, 8), l = tam(0, 1), r = tam(0, 1); const yaz = (p, q) => `(−∞, ${eksi(a)}${p ? "]" : ")"} ∪ ${q ? "[" : "("}${eksi(b)}, ∞)`; return sik(3, `A = ${ar(a, b, l, r)} ise A′ hangisidir?`, yaz(1 - l, 1 - r), [yaz(0, 0), yaz(0, 1), yaz(1, 0), yaz(1, 1), ar(a, b, 1 - l, 1 - r)], `Tümleyen, A'nın dışıdır; uçların durumu tersine döner: ${yaz(1 - l, 1 - r)}.`); }
    ], n),
    kartlar: [["(a, b)", "a < x < b"], ["[a, b]", "a ≤ x ≤ b"], ["[a, b)", "a ≤ x < b"], ["(a, b]", "a < x ≤ b"], ["(−∞, a]", "x ≤ a"], ["(b, ∞)", "x > b"], ["Uçların ikisi de dâhil olan aralık", "kapalı aralık"], ["Uçların ikisi de dâhil olmayan aralık", "açık aralık"], ["Sayı doğrusunda boş nokta", "uç dâhil değil"], ["“en az 7”", "x ≥ 7"], ["“en fazla 7”", "x ≤ 7"]]
  };
  const ar = (a, b, l, r) => `${l ? "[" : "("}${eksi(a)}, ${eksi(b)}${r ? "]" : ")"}`;
  function dortSayi() { const a = tam(-12, 0), b = a + tam(2, 6), c = b + tam(2, 7), d = c + tam(2, 6); return [a, b, c, d]; }

  // =====================================================================
  // m7 · Aralıkların mutlak değer gösterimi
  // =====================================================================
  const m7 = {
    id: "m7", ad: "Aralıkların Mutlak Değer Gösterimi", sayfa: "50-56",
    anlatim: `
<p>Bir köprünün uzunluğu sıcakla en fazla 2 m uzayıp kısalabiliyorsa, “normal uzunluktan sapma en fazla 2” deriz. Bunu <b>mutlak değerli eşitsizlik</b> ile yazarız.</p>
${hatirla("Mutlak değer = uzaklık", "|x| sayının 0'a uzaklığıdır. |x − c| ise x ile c arasındaki uzaklıktır. |3 − 8| = 5: 3 ile 8 arası 5 birim.")}
<p>|x + 2| ifadesi |x − (−2)| demektir: x'in <b>−2</b>'ye uzaklığı.</p>
<h3>İçeride mi, dışarıda mı?</h3>
<ul>
<li><b>|x − a| &lt; b</b> → a'ya uzaklık b'den az: <b>(a − b, a + b)</b></li>
<li><b>|x − a| ≤ b</b> → <b>[a − b, a + b]</b></li>
<li><b>|x − a| &gt; b</b> → a'dan uzakta: <b>(−∞, a − b) ∪ (a + b, ∞)</b></li>
<li><b>|x − a| ≥ b</b> → <b>(−∞, a − b] ∪ [a + b, ∞)</b></li>
</ul>
<p>(x, a gerçek sayı; b pozitif gerçek sayı.) Kısacası: <b>küçük → arada</b>, <b>büyük → dışarıda</b>.</p>
${sekilMutlak}
<h3>Aralıktan mutlak değere</h3>
<p>(a, b) ya da [a, b] aralığı için:</p>
<ul><li><b>Merkez:</b> c = (a + b)/2 (orta nokta)</li><li><b>Yarıçap (sapma):</b> d = |a − b|/2 (uzunluğun yarısı)</li></ul>
<p>Açık aralık: <b>|x − c| &lt; d</b>. Kapalı aralık: <b>|x − c| ≤ d</b>. Aralığın <b>dışı</b> için &gt; ya da ≥ kullanılır.</p>
${ornek("[4, 10] aralığını yaz", ["c = (4 + 10)/2 = 7", "d = (10 − 4)/2 = 3", "<b>|x − 7| ≤ 3</b>"])}
${ornek("(−9, 1) aralığını yaz", ["c = (−9 + 1)/2 = −4", "d = 10/2 = 5", "|x − (−4)| &lt; 5 → <b>|x + 4| &lt; 5</b>"])}
${ornek("|x − 3| ≤ 5 eşitsizliğini aralık yap", ["Merkez 3, sapma 5", "3 − 5 = −2 ve 3 + 5 = 8", "<b>[−2, 8]</b>"])}
${ornek("|x + 1| > 4", ["Merkez −1, sapma 4", "Uç noktalar −5 ve 3", "Dışarısı: <b>(−∞, −5) ∪ (3, ∞)</b>"])}
${ornek("(−∞, 2] ∪ [8, ∞) kümesi", ["2 ile 8'in ortası 5, yarı uzunluk 3", "Dışarısı ve uçlar dâhil", "<b>|x − 5| ≥ 3</b>"])}
${ornek("İdeal sıcaklık 22 °C, 3 dereceden fazla fark olursa klima çalışır", ["Fark: |x − 22|", "3'ten fazla: <b>|x − 22| > 3</b>", "Yani x &lt; 19 ya da x &gt; 25"])}
<h3>Adım adım yöntem</h3>
<ol><li>Mutlak değerin içini x − (merkez) biçiminde oku.</li><li>Sağdaki sayı sapmadır: merkezden sola ve sağa o kadar git.</li><li>İşarete bak: &lt;, ≤ arası; &gt;, ≥ dışarısı.</li><li>≤, ≥ ise uçlar köşeli, &lt;, &gt; ise normal parantez.</li></ol>
${ornek("Sağlama yap: |x − 7| ≤ 3", ["İçeriden bir sayı: x = 5 → |−2| = 2 ≤ 3 ✔", "Uç: x = 10 → |3| = 3 ≤ 3 ✔", "Dışarıdan: x = 11 → 4 ≤ 3 ✘"])}
${karistirma([
  "|x + 6| ≤ 1'de merkez −6'dır, 6 değil.",
  "“<” aralığın içi, “>” dışıdır.",
  "≤ ya da ≥ varsa uçlar dâhil: köşeli parantez.",
  "Sapma, aralık uzunluğunun yarısıdır; tamamı değil.",
  "Mutlak değer negatif olamaz: |x| < −2 hiçbir sayı için sağlanmaz."])}
${ozet(["|x − a| = x'in a'ya uzaklığı.", "c = (a + b)/2, d = |a − b|/2.", "Küçük: [a − b, a + b]. Büyük: iki dış parça."])}`,
    basit: `<p>Bir <b>direğe iple bağlı keçi</b> düşün. Direk 6'da, ip 2 metre. Keçi 4 ile 8 arasında dolaşabilir: |x − 6| ≤ 2. İpin yetişemediği yerler ise |x − 6| &gt; 2, yani 4'ten solda ve 8'den sağda kalan yerler.</p>`,
    maddeler: ["|x − a| ifadesinin uzaklık olduğunu söyledim", "Merkez ve sapmayı bulmayı anlattım", "Küçük ve büyük eşitsizliklerin farkını anlattım", "Bir aralığı mutlak değerli eşitsizliğe çevirdim", "Gerçek hayattan bir sapma örneği verdim"],
    sorular: [
      S(1, "|x − 4| ≤ 3 eşitsizliğinin aralık gösterimi hangisidir?", ["[1, 7]", "(1, 7)", "[−7, −1]", "[3, 4]"], "4 − 3 = 1, 4 + 3 = 7; ≤ olduğundan uçlar dâhil: [1, 7]."),
      K(1, "[5, 17] aralığı |x − c| ≤ d biçiminde yazılırsa c kaç olur?", ["11"], "c = (5 + 17)/2 = 11."),
      K(1, "[5, 17] aralığı |x − c| ≤ d biçiminde yazılırsa d kaç olur?", ["6"], "d = (17 − 5)/2 = 6."),
      S(2, "(−3, 9) aralığının mutlak değerli eşitsizlik gösterimi hangisidir?", ["|x − 3| < 6", "|x + 3| < 6", "|x − 6| < 3", "|x − 3| > 6"], "c = (−3 + 9)/2 = 3, d = 12/2 = 6; açık aralık: |x − 3| < 6."),
      S(2, "|x + 2| > 5 eşitsizliğinin çözüm aralığı hangisidir?", ["(−∞, −7) ∪ (3, ∞)", "(−7, 3)", "(−∞, −3) ∪ (7, ∞)", "[−7, 3]"], "Merkez −2, sapma 5: uçlar −7 ve 3. “>” dışarısı demektir."),
      S(2, "Boy şartı en az 160, en fazla 190 cm ise hangisi doğrudur?", ["|x − 175| ≤ 15", "|x − 175| < 15", "|x − 15| ≤ 175", "|x − 175| ≥ 15"], "c = 175, d = 15; uçlar dâhil: ≤."),
      K(3, "|x − 2| < 6 eşitsizliğini sağlayan kaç tam sayı vardır?", ["11"], "Aralık (−4, 8). Tam sayılar −3'ten 7'ye: 11 tane."),
      S(3, "(−∞, −1] ∪ [7, ∞) kümesi hangisiyle gösterilir?", ["|x − 3| ≥ 4", "|x − 3| ≤ 4", "|x + 3| ≥ 4", "|x − 4| ≥ 3"], "Merkez (−1 + 7)/2 = 3, sapma 4; dışarısı ve uçlar dâhil: ≥."),
      K(3, "|x − a| ≤ b eşitsizliğinin çözümü [−2, 12] ise a + b kaçtır?", ["12"], "a = (−2 + 12)/2 = 5, b = 14/2 = 7, a + b = 12.")
    ],
    acik: [
      A("[−8, 2] aralığını mutlak değerli eşitsizlik olarak yazınız; merkez ve sapmanın ne anlama geldiğini açıklayınız.", ["c = −3 bulma", "d = 5 bulma", "|x + 3| ≤ 5 yazma", "c'nin orta nokta, d'nin uçlara uzaklık olduğunu söyleme"]),
      A("Bir paketin ağırlığı 500 g olmalı, en fazla 8 g sapabilir. Kabul edilen ve edilmeyen ağırlıkları mutlak değerli eşitsizlik ve aralıkla yazınız.", ["Kabul: |x − 500| ≤ 8", "Kabul aralığı [492, 508]", "Ret: |x − 500| > 8", "Ret aralığı (−∞, 492) ∪ (508, ∞) (ağırlık için pozitif değerler)"])
    ],
    uret: n => uret("m7", [
      () => { const c = sifirsiz(-9, 9), d = tam(1, 8), l = tam(0, 1); const ic = `|x ${c > 0 ? "−" : "+"} ${Math.abs(c)}| ${l ? "≤" : "<"} ${d}`; return sik(2, `${ic} eşitsizliğinin aralık gösterimi hangisidir?`, ar(c - d, c + d, l, l), [ar(c - d, c + d, 1 - l, 1 - l), ar(-c - d, -c + d, l, l), ar(c - d - 1, c + d + 1, l, l), ar(c - d, c + d, l, 1 - l), ar(-c - d, -c + d, 1 - l, 1 - l)], `Merkez ${eksi(c)}, sapma ${d}. Uçlar ${eksi(c - d)} ve ${eksi(c + d)}: ${ar(c - d, c + d, l, l)}.`); },
      () => { const c = sifirsiz(-9, 9), d = tam(1, 8), tur = sec(["<", "≤", ">", "≥"]); const ic = (m, t) => `|x ${m > 0 ? "−" : m < 0 ? "+" : "−"} ${Math.abs(m)}| ${t} ${d}`; const kapali = tur === "≤" || tur === "≥"; const kume1 = tur === "<" || tur === "≤" ? ar(c - d, c + d, kapali, kapali) : `(−∞, ${eksi(c - d)}${kapali ? "]" : ")"} ∪ ${kapali ? "[" : "("}${eksi(c + d)}, ∞)`; return sik(2, `${kume1} kümesi hangi eşitsizlikle gösterilir?`, ic(c, tur), [ic(-c, tur), ic(c, "<"), ic(c, "≤"), ic(c, ">"), ic(c, "≥"), ic(-c, tur === "<" ? ">" : "<")], `Merkez (${eksi(c - d)} + ${par(c + d)})/2 = ${eksi(c)}, sapma ${d}. ${tur === "<" || tur === "≤" ? "İçerisi: küçük" : "Dışarısı: büyük"}, ${kapali ? "uçlar dâhil" : "uçlar hariç"}: ${ic(c, tur)}.`); },
      () => { const a = tam(0, 20), d = tam(2, 12), b = a + 2 * d, hangi = tam(0, 1); return kisa(1, `[${a}, ${b}] aralığı |x − c| ≤ d biçiminde yazılırsa ${hangi ? "c" : "d"} kaç olur?`, hangi ? a + d : d, hangi ? `c = (${a} + ${b})/2 = ${a + d}.` : `d = (${b} − ${a})/2 = ${d}.`); },
      () => { const c = sifirsiz(-12, 12), d = tam(2, 12), l = tam(0, 1), say = l ? 2 * d + 1 : 2 * d - 1; return kisa(3, `|x ${c > 0 ? "−" : "+"} ${Math.abs(c)}| ${l ? "≤" : "<"} ${d} eşitsizliğini sağlayan kaç tam sayı vardır?`, say, `Aralık ${ar(c - d, c + d, l, l)}. İçindeki tam sayı sayısı ${say}.`); },
      () => { const d = tam(2, 9), c = d + tam(1, 15), buyuk = tam(0, 1); return kisa(2, `|x − ${c}| ≤ ${d} eşitsizliğini sağlayan ${buyuk ? "en büyük" : "en küçük"} x değeri kaçtır?`, buyuk ? c + d : c - d, `Aralık [${c - d}, ${c + d}]; ${buyuk ? "en büyük " + (c + d) : "en küçük " + (c - d)}.`); },
      () => { const c = tam(10, 40), d = tam(2, 8); return sik(2, `İdeal sıcaklık ${c} °C. Fark ${d} °C'tan fazla olursa cihaz çalışıyor. Cihazın çalıştığı sıcaklıklar hangisidir?`, `|x − ${c}| > ${d}`, [`|x − ${c}| < ${d}`, `|x − ${c}| ≤ ${d}`, `|x − ${d}| > ${c}`, `|x + ${c}| > ${d}`, `|x − ${c}| ≥ ${d}`], `Fark |x − ${c}|. “${d}'den fazla” demek > ${d}.`); }
    ], n),
    kartlar: [["|x − a| neyi anlatır?", "x'in a'ya uzaklığını"], ["[a, b] için merkez c", "(a + b)/2"], ["[a, b] için sapma d", "|a − b|/2"], ["|x − a| < b aralığı", "(a − b, a + b)"], ["|x − a| ≤ b aralığı", "[a − b, a + b]"], ["|x − a| > b aralığı", "(−∞, a − b) ∪ (a + b, ∞)"], ["|x − a| ≥ b aralığı", "(−∞, a − b] ∪ [a + b, ∞)"], ["|x + 3| ifadesinde merkez", "−3"], ["Mutlak değerde “küçüktür”", "aralığın içi"], ["Mutlak değerde “büyüktür”", "aralığın dışı", "Büyük olan dışarı taşar"]]
  };

  // =====================================================================
  // m8 · Sayı kümelerinin özellikleri
  // =====================================================================
  const m8 = {
    id: "m8", ad: "Sıralama, Arada Olma ve Kapalılık", sayfa: "57-66",
    anlatim: `
${hatirla("Sayı kümeleri", "ℕ = {0, 1, 2, …}, ℤ tam sayılar, ℚ kesir biçiminde yazılabilenler, ℚ′ irrasyoneller, ℝ hepsi.")}
<p>İnsanlık sayıları ihtiyaca göre geliştirdi: çentik atarak saymaktan Mısır'ın birim kesirlerine, Babil'in 60'lık basamaklı sistemine. Her yeni küme yeni bir ihtiyacı karşıladı.</p>
<h3>1) Sıralı olma</h3>
<p>ℕ, ℤ, ℚ ve ℝ <b>sıralı kümelerdir</b>: elemanları karşılaştırılıp dizilebilir. Özellikler (a, b, c bu kümeden):</p>
<table><tr><th>Özellik</th><th>Örnek</th></tr>
<tr><td>a ≤ a</td><td>4 ≤ 4</td></tr>
<tr><td>a ≤ b veya b ≤ a</td><td>her iki sayı karşılaştırılır</td></tr>
<tr><td>a ≤ b ve b ≤ a ise a = b</td><td></td></tr>
<tr><td>a ≤ b ve b ≤ c ise a ≤ c</td><td>2 ≤ 5, 5 ≤ 9 → 2 ≤ 9</td></tr>
<tr><td>a ≤ b ise a + c ≤ b + c</td><td>2 ≤ 5 → 12 ≤ 15</td></tr>
<tr><td>a ≤ b ve c ≥ 0 ise a·c ≤ b·c</td><td>2 ≤ 5 → 6 ≤ 15</td></tr>
<tr><td>a ≤ b ve c ≤ 0 ise a·c ≥ b·c</td><td>2 ≤ 5 → −6 ≥ −15</td></tr>
<tr><td>0 &lt; a &lt; b veya a &lt; b &lt; 0 ise 1/a &gt; 1/b</td><td>2 &lt; 5 → 1/2 &gt; 1/5</td></tr>
<tr><td>0 &lt; a &lt; b ise aⁿ &lt; bⁿ (n ∈ ℤ⁺)</td><td>2 &lt; 3 → 8 &lt; 27</td></tr></table>
<p>En kritik kural: eşitsizliği <b>negatif sayıyla çarpınca yön döner</b>.</p>
${ornek("−2 < x ≤ 3 ise 5 − 2x hangi aralıkta?", ["−2 ile çarp, yön döner: −6 ≤ −2x &lt; 4", "Her tarafa 5 ekle: −1 ≤ 5 − 2x &lt; 9", "<b>[−1, 9)</b>"])}
<h3>2) Arada olma özelliği</h3>
<p>Bir kümedeki <b>herhangi iki farklı eleman</b> arasında aynı kümeden başka bir eleman bulunuyorsa küme arada olma özelliğine sahiptir.</p>
<ul><li><b>ℕ ve ℤ: yoktur.</b> 3 ile 4 arasında tam sayı yok.</li><li><b>ℚ ve ℝ: vardır.</b> İki sayının ortalaması daima aradadır; bunu tekrarlayarak istediğin kadar sayı bulursun.</li></ul>
${sekilArada}
${ornek("1/3 ile 1/2 arasında bir rasyonel sayı", ["Ortalama: (1/3 + 1/2)/2", "= (5/6)/2 = <b>5/12</b>", "4/12 &lt; 5/12 &lt; 6/12 ✔"])}
${ornek("Ortalamanın arada olduğunu ispatla (b < a)", ["b &lt; a'nın iki tarafına b ekle: 2b &lt; a + b → b &lt; (a + b)/2", "Aynı eşitsizliğe a ekle: a + b &lt; 2a → (a + b)/2 &lt; a", "Sonuç: <b>b &lt; (a + b)/2 &lt; a</b>"])}
<h3>3) Kapalılık</h3>
<p>Kümeden alınan <b>herhangi iki</b> elemanla yapılan işlemin sonucu yine o kümedeyse, küme o işleme göre <b>kapalıdır</b>.</p>
<table><tr><th>İşlem</th><th>Kapalı olan</th></tr>
<tr><td>Toplama</td><td>ℕ, ℤ, ℚ, ℝ</td></tr>
<tr><td>Çıkarma</td><td>ℤ, ℚ, ℝ (ℕ değil: 3 − 8 = −5)</td></tr>
<tr><td>Çarpma</td><td>ℕ, ℤ, ℚ, ℝ</td></tr>
<tr><td>Bölme</td><td>hiçbiri (0'a bölme yapılamaz; ℕ ve ℤ'de 1/2 de dışarı çıkar)</td></tr></table>
<h3>Karşıt örnek</h3>
<p>“Her zaman doğru” diyen bir önermeyi çürütmek için <b>tek bir uymayan örnek</b> yeterlidir. Doğru olduğunu göstermek için ise örnek yetmez, genel ispat gerekir.</p>
${ornek("ℚ′ çarpmaya göre kapalı mı?", ["√2 ve √8 irrasyonel", "√2·√8 = √16 = 4 rasyonel", "<b>Kapalı değil</b> (karşıt örnek bulundu)"])}
${ornek("A = {x | x = 5k, k ∈ ℤ} toplamaya göre kapalı mı?", ["İki eleman: 5a ve 5b", "Toplam 5a + 5b = 5(a + b), a + b tam sayı", "Toplam yine A'da: <b>kapalı</b>"])}
<p>Aynı A kümesi çıkarma ve çarpmaya göre de kapalıdır, bölmeye göre değildir (5/15 = 1/3 ∉ A). Tek sayılar kümesi ise toplamaya göre kapalı değildir: 3 + 5 = 8 çift.</p>
${karistirma([
  "Negatifle çarparken eşitsizlik yönünü çevirmeyi unutma.",
  "Arada olma: ℤ'de 1 ile 5 arasında sayı olması yetmez; HER iki eleman için olmalı (4 ile 5 arasında yok).",
  "Kapalılık için tek uygun örnek ispat değildir; tek uymayan örnek ise çürütür.",
  "İrrasyonel kümesi toplamaya göre de kapalı değildir: √2 + (−√2) = 0."])}
${ozet(["ℕ, ℤ, ℚ, ℝ sıralıdır.", "Arada olma: yalnız ℚ ve ℝ (bu dördü içinde).", "Kapalılık: ℕ toplama-çarpma; ℤ, ℚ, ℝ toplama-çıkarma-çarpma.", "Karşıt örnek çürütür."])}`,
    basit: `<p><b>Arada olma:</b> Merdivende (tam sayılar) 2. basamak ile 3. basamak arasında basamak yoktur. Rampada (rasyonel, gerçek sayılar) ise her iki noktanın arasında yine bir nokta vardır.</p>
<p><b>Kapalılık:</b> Bir odaya benzet. İki kişi (sayı) bir işlem yapıyor; sonuç hâlâ odanın içindeyse oda o işleme kapalı. 2 − 7 = −5, doğal sayılar odasından dışarı kaçtı!</p>`,
    maddeler: ["Negatif sayıyla çarpınca eşitsizliğin döndüğünü söyledim", "Arada olma özelliğini hangi kümelerin sağladığını söyledim", "İki sayının ortalamasının arada olduğunu anlattım", "Kapalılığı tanımlayıp bir örnek verdim", "Karşıt örneğin ne işe yaradığını anlattım"],
    sorular: [
      S(1, "Hangi küme çıkarma işlemine göre kapalı değildir?", ["ℕ", "ℤ", "ℚ", "ℝ"], "2 − 5 = −3 doğal sayı değildir."),
      S(1, "Arada olma özelliği olan küme hangisidir?", ["ℚ", "ℕ", "ℤ", "{0, 1}"], "İki rasyonel sayının ortalaması yine rasyoneldir ve aradadır."),
      K(1, "3 ile 4 arasında kaç tam sayı vardır?", ["0", "sıfır", "yok"], "Ardışık iki tam sayı arasında tam sayı yoktur."),
      S(2, "a < b ve c < 0 ise hangisi doğrudur?", ["a·c > b·c", "a·c < b·c", "a + c > b + c", "a − c > b − c"], "Negatif sayıyla çarpınca eşitsizlik yön değiştirir."),
      S(2, "ℚ′ kümesinin çarpmaya göre kapalı olmadığını hangisi gösterir?", ["√3 · √3 = 3", "√2 · √3 = √6", "2 · √5 = 2√5", "√2 · √5 = √10"], "İki irrasyonelin çarpımı 3, yani rasyonel çıktı: karşıt örnek."),
      K(2, "0 < x < y ise 1/x mi yoksa 1/y mi büyüktür? Büyük olanın paydasındaki harfi yazınız.", ["x"], "Pozitif sayılarda küçük sayının tersi büyüktür: 1/x > 1/y."),
      S(3, "Tek tam sayılar kümesi hangi işleme göre kapalıdır?", ["Çarpma", "Toplama", "Çıkarma", "Bölme"], "Tek · tek = tek. Toplam ve fark çift olur; bölüm kümede olmayabilir."),
      K(3, "−1 < x ≤ 4 ise 3 − x ifadesinin alabileceği kaç tam sayı değeri vardır?", ["5"], "−4 ≤ −x < 1 → −1 ≤ 3 − x < 4. Değerler −1, 0, 1, 2, 3: 5 tane."),
      S(3, "“Her iki tam sayının bölümü tam sayıdır” önermesini hangisi çürütür?", ["3/2", "6/3", "8/4", "10/5"], "3 ve 2 tam sayı ama 3/2 tam sayı değil.")
    ],
    acik: [
      A("ℤ'de arada olma özelliği olmadığını, ℚ'da olduğunu örneklerle açıklayınız.", ["ℤ için ardışık iki sayı örneği verme (arada tam sayı yok)", "ℚ'da iki sayının ortalamasını alma", "Ortalamanın yine rasyonel olduğunu söyleme", "İşlem tekrarlanarak istenen sayıda eleman bulunacağını belirtme"]),
      A("B = {x | x = 3k, k ∈ ℤ} kümesinin dört işleme göre kapalılığını inceleyiniz.", ["Toplama: 3a + 3b = 3(a + b), kapalı", "Çıkarma: 3(a − b), kapalı", "Çarpma: 9ab = 3(3ab), kapalı", "Bölme: karşıt örnek (3/6 = 1/2), kapalı değil"])
    ],
    uret: n => uret("m8", [
      () => { const a = tam(-6, 3), b = a + tam(2, 7), k = tam(2, 5), m = tam(-9, 9), l = tam(0, 1), r = tam(0, 1); const alt = m - k * b, ust = m - k * a; return sik(3, `${eksi(a)} ${l ? "≤" : "<"} x ${r ? "≤" : "<"} ${eksi(b)} ise ${eksi(m)} − ${k}x ifadesi hangi aralıktadır?`, ar(alt, ust, r, l), [ar(alt, ust, 0, 0), ar(alt, ust, 0, 1), ar(alt, ust, 1, 0), ar(alt, ust, 1, 1), ar(m + k * a, m + k * b, l, r)], `1) −${k} ile çarp, yön döner. 2) ${eksi(m)} ekle. 3) Sınırlar ${eksi(alt)} ve ${eksi(ust)}; dâhil olma durumları yer değiştirir: ${ar(alt, ust, r, l)}.`); },
      () => { const a = tam(1, 30), f = 2 * tam(1, 8), b = a + f; return kisa(1, `${a} ile ${b} sayılarının ortalaması kaçtır? (Bu sayı ikisinin arasındadır.)`, a + f / 2, `(${a} + ${b})/2 = ${a + f / 2}.`); },
      () => { const soru = sec([["toplama", "ℕ, ℤ, ℚ, ℝ", 1], ["çarpma", "ℕ, ℤ, ℚ, ℝ", 1], ["çıkarma", "ℤ, ℚ, ℝ", 0]]), ornekSayi = [tam(2, 9), tam(10, 20)]; return sik(2, `ℕ, ℤ, ℚ, ℝ kümelerinden hangileri ${soru[0]} işlemine göre kapalıdır?`, soru[1], ["ℕ, ℤ, ℚ, ℝ", "ℤ, ℚ, ℝ", "Yalnız ℚ, ℝ", "Yalnız ℝ", "Yalnız ℕ, ℤ"], soru[2] ? `Bu dört kümede ${soru[0]} sonucu kümede kalır.` : `ℕ'de ${ornekSayi[0]} − ${ornekSayi[1]} = ${eksi(ornekSayi[0] - ornekSayi[1])} doğal sayı değildir; diğerleri kapalıdır.`); },
      () => { const a = tam(1, 9), b = a + tam(1, 9), c = tam(2, 9), neg = tam(0, 1); const k = neg ? -c : c, dogru = neg ? `${a}·(${eksi(k)}) > ${b}·(${eksi(k)})` : `${a}·${k} < ${b}·${k}`; const y = neg ? `${a}·(${eksi(k)}) < ${b}·(${eksi(k)})` : `${a}·${k} > ${b}·${k}`; return sik(2, `${a} < ${b} eşitsizliğinin iki tarafı ${eksi(k)} ile çarpılırsa hangisi doğru olur?`, dogru, [y, dogru.replace(/[<>]/, "="), `${a} + ${c} > ${b} + ${c}`, `${a} − ${c} > ${b} − ${c}`], neg ? "Negatif sayıyla çarpınca yön döner." : "Pozitif sayıyla çarpınca yön korunur."); },
      () => { const a = tam(-9, 4), g = tam(2, 9), b = a + g + 1; return kisa(2, `${eksi(a)} ile ${eksi(b)} arasında (uçlar hariç) kaç tam sayı vardır?`, g, `${eksi(a + 1)}'den ${eksi(b - 1)}'e kadar ${g} tam sayı vardır. Sonlu sayıdadır; ℤ'de arada olma özelliği yoktur.`); },
      () => { const a = tam(-5, 2), b = a + tam(2, 6), k = tam(2, 4), m = tam(1, 9), say = k * (b - a) - 1; return kisa(3, `${eksi(a)} < x < ${eksi(b)} (x ∈ ℝ) ise ${k}x + ${m} ifadesi kaç farklı tam sayı değeri alır?`, say, `${k} ile çarp ve ${m} ekle: ${eksi(k * a + m)} < ${k}x + ${m} < ${eksi(k * b + m)}. Aradaki tam sayılar ${say} tane.`); }
    ], n),
    kartlar: [["Negatif sayıyla çarpınca eşitsizlik", "yön değiştirir"], ["a ≤ b ve b ≤ c ise", "a ≤ c"], ["Arada olma özelliği olan sayı kümeleri (ℕ, ℤ, ℚ, ℝ içinden)", "ℚ ve ℝ"], ["ℕ'nin kapalı olduğu işlemler", "toplama ve çarpma"], ["ℤ'nin kapalı olduğu işlemler", "toplama, çıkarma, çarpma"], ["Bir önermeyi çürüten tek örnek", "karşıt örnek"], ["İki sayının arasında kesin bulunan değer", "ortalama"], ["0 < a < b ise 1/a ile 1/b", "1/a > 1/b"], ["ℕ çıkarmaya kapalı mı?", "hayır"]]
  };

  // =====================================================================
  // m9 · Önermeler ve işlem özellikleri
  // =====================================================================
  const m9 = {
    id: "m9", ad: "Önermeler, Niceleyiciler ve İşlem Özellikleri", sayfa: "67-74",
    anlatim: `
<h3>Önerme nedir?</h3>
<p><b>Kesin doğru ya da kesin yanlış</b> bir hüküm bildiren ifadeye <b>önerme</b> denir.</p>
<ul><li>“8 çift sayıdır.” → önerme (doğru)</li><li>“5 &lt; 2” → önerme (yanlış)</li><li>“Kaç yaşındasın?” → önerme değil (soru)</li><li>“Matematik zevklidir.” → önerme değil (kişiden kişiye değişir)</li></ul>
<h3>Önermenin değili (olumsuzu)</h3>
<p>Hükmü tersine çevrilmiş önermedir. Biri doğruysa diğeri yanlıştır. Sembollerin de değili vardır:</p>
<table><tr><th>Sembol</th><th>Değili</th></tr>
<tr><td>=</td><td>≠</td></tr><tr><td>∈</td><td>∉</td></tr>
<tr><td>&lt;</td><td>≥</td></tr><tr><td>&gt;</td><td>≤</td></tr>
<tr><td>≤</td><td>&gt;</td></tr><tr><td>≥</td><td>&lt;</td></tr>
<tr><td>∀</td><td>∃</td></tr><tr><td>∧</td><td>∨</td></tr></table>
<p>(Tablo iki yönlüdür: ≠'nin değili =, ∃'in değili ∀, ∨'nin değili ∧.)</p>
<h3>Niceleyiciler ve mantık bağlaçları</h3>
<table><tr><th>Sembol</th><th>Okunuşu</th></tr>
<tr><td>∀</td><td>her</td></tr><tr><td>∃</td><td>bazı (en az bir)</td></tr>
<tr><td>∧</td><td>ve</td></tr><tr><td>∨</td><td>veya</td></tr>
<tr><td>⊻</td><td>ya da</td></tr><tr><td>⇒</td><td>ise</td></tr>
<tr><td>⇔</td><td>ancak ve ancak</td></tr></table>
<p><b>“veya” (∨):</b> en az biri, ikisi de olabilir. <b>“ya da” (⊻):</b> yalnız biri.</p>
<p>Örnek: ∀a, b ∈ ℝ için a·b = 0 ⇔ (a = 0 ∨ b = 0). Okunuşu: “Her a, b gerçek sayısı için çarpım sıfırdır ancak ve ancak a veya b sıfırdır.”</p>
<p>Örnek: a·b &lt; 0 ⇒ (a &lt; 0 ⊻ b &lt; 0).</p>
${ornek("∀x ∈ ℝ, x² ≥ 0 önermesinin değili", ["∀ → ∃", "≥ → &lt;", "<b>∃x ∈ ℝ, x² &lt; 0</b> (bu yanlıştır, asıl önerme doğrudur)"])}
<h3>Hipotez, hüküm, ispat</h3>
<p>“p ⇒ q” önermesinde <b>p hipotez</b> (verilen), <b>q hüküm</b> (gösterilecek olan). İspat, hipotezden hükme adım adım gitmektir.</p>
${ornek("Her çift doğal sayının karesi çifttir", ["Sembolle: ∀x ∈ ℕ, x çift ⇒ x² çift", "Hipotez: x çift, yani x = 2a (a ∈ ℕ)", "x² = 4a² = 2·(2a²)", "2'nin katı olduğu için <b>x² çifttir</b>"])}
${ornek("İki tek sayının toplamı çifttir", ["Hipotez: x = 2a + 1, y = 2b + 1", "x + y = 2a + 2b + 2", "= 2(a + b + 1)", "Hüküm: toplam <b>çifttir</b>"])}
<h3>Gerçek sayılarda işlem özellikleri</h3>
<table><tr><th>Özellik</th><th>Toplama</th><th>Çarpma</th></tr>
<tr><td>Değişme</td><td>a + b = b + a</td><td>a·b = b·a</td></tr>
<tr><td>Birleşme</td><td>a + (b + c) = (a + b) + c</td><td>a(bc) = (ab)c</td></tr>
<tr><td>Birim (etkisiz) eleman</td><td>0</td><td>1</td></tr>
<tr><td>Ters eleman</td><td>−a</td><td>1/a (a ≠ 0)</td></tr>
<tr><td>Yutan eleman</td><td>yok</td><td>0</td></tr></table>
<p><b>Dağılma:</b> a·(b + c) = a·b + a·c ve a·(b − c) = a·b − a·c.</p>
<p>Çıkarma ve bölmenin değişme, birleşme, birim eleman, ters eleman ve yutan eleman özellikleri <b>yoktur</b>.</p>
${ornek("Dağılma ile kolay hesap: 47·102", ["102 = 100 + 2", "47·100 + 47·2", "4700 + 94 = <b>4794</b>"])}
${ornek("(x − 4)·(x + 7) = 0 ise x?", ["Çarpım sıfırsa çarpanlardan en az biri sıfırdır", "x − 4 = 0 veya x + 7 = 0", "<b>x = 4 veya x = −7</b>"])}
<p>Aynı büyüklük farklı biçimde yazılabilir: dikdörtgenin çevresi 2a + 2b = 2(a + b). Bunlar dağılma özelliği sayesinde eşittir.</p>
<h3>Sözel cümleyi sembole çevirme</h3>
<table><tr><th>Cümle</th><th>Sembol</th></tr>
<tr><td>Her gerçek sayının karesi negatif değildir.</td><td>∀x ∈ ℝ, x² ≥ 0</td></tr>
<tr><td>Karesi 9 olan bir tam sayı vardır.</td><td>∃x ∈ ℤ, x² = 9</td></tr>
<tr><td>a pozitif ve b pozitif ise çarpım pozitiftir.</td><td>(a &gt; 0 ∧ b &gt; 0) ⇒ a·b &gt; 0</td></tr></table>
${ornek("(x > 2) ∧ (x ≤ 7) ifadesinin değili", ["∧ → ∨", "x &gt; 2'nin değili x ≤ 2", "x ≤ 7'nin değili x &gt; 7", "<b>(x ≤ 2) ∨ (x &gt; 7)</b>"])}
${karistirma([
  "“<” işaretinin değili “>” değil “≥”dir.",
  "∀'in değili ∃'dir; “her”in tersi “hiçbiri” değil, “en az biri değil”dir.",
  "Çarpmaya göre ters 1/a'dır, toplamaya göre ters −a.",
  "0'ın çarpmaya göre tersi yoktur.",
  "5 − 3 ≠ 3 − 5: çıkarmada değişme yok."])}
${ozet(["Önerme: kesin doğru ya da yanlış.", "Değil alırken ∀↔∃, ∧↔∨, <↔≥, >↔≤.", "Toplamada birim 0, çarpmada 1; yutan 0.", "İspat: hipotezden hükme."])}`,
    basit: `<p>Önermeyi bir <b>doğru/yanlış sorusu</b> gibi düşün: cevap verilebiliyorsa önermedir.</p>
<p>“Sınıftaki herkes gözlüklü.” Bunun yanlış olduğunu söylemek için “kimse gözlüklü değil” demene gerek yok; “<b>en az biri</b> gözlüksüz” yeter. İşte ∀'in değili ∃.</p>
<p>İşlem özellikleri de günlük hayatta var: çorap ile ayakkabının sırası değişmez mi? Değişir! Ama 3 + 9 ile 9 + 3 aynıdır: toplamada değişme var.</p>`,
    maddeler: ["Önermeyi tanımlayıp örnek verdim", "Bir önermenin değilini doğru yazdım", "∀, ∃, ∧, ∨, ⇒, ⇔ sembollerini okudum", "Hipotez ve hükmü bir örnekte ayırdım", "Birim, ters ve yutan elemanı anlattım", "Dağılma özelliğini örnekle gösterdim"],
    sorular: [
      S(1, "Hangisi bir önermedir?", ["9 asal sayıdır.", "Saat kaç?", "Kapıyı kapat.", "Ne güzel bir gün!"], "“9 asal sayıdır” kesin olarak yanlıştır; yanlış da olsa önermedir."),
      K(1, "Gerçek sayılarda çarpma işleminin yutan elemanı kaçtır?", ["0", "sıfır"], "Her a için a·0 = 0."),
      S(1, "∀ sembolü nasıl okunur?", ["her", "bazı", "ve", "ise"], "∀ “her”, ∃ “bazı (en az bir)” demektir."),
      S(2, "“x ≥ 3” ifadesinin değili hangisidir?", ["x < 3", "x ≤ 3", "x > 3", "x ≠ 3"], "≥ işaretinin değili <'dir."),
      S(2, "6·(10 − 2) = 6·10 − 6·2 eşitliği hangi özelliktir?", ["Çarpmanın çıkarma üzerine dağılması", "Değişme", "Birleşme", "Ters eleman"], "Çarpan, parantezdeki her terime dağıtılmıştır."),
      S(2, "∃x ∈ ℕ, x + 5 = 2 önermesinin değili hangisidir?", ["∀x ∈ ℕ, x + 5 ≠ 2", "∃x ∈ ℕ, x + 5 ≠ 2", "∀x ∈ ℕ, x + 5 = 2", "∀x ∉ ℕ, x + 5 = 2"], "∃ → ∀ ve = → ≠. Küme (x ∈ ℕ) aynı kalır."),
      K(3, "(x − 3)·(x − 8) = 0 eşitliğini sağlayan x değerlerinin toplamı kaçtır?", ["11"], "x = 3 veya x = 8; toplam 11."),
      S(3, "a = √5'in toplamaya göre tersi ile çarpmaya göre tersinin çarpımı kaçtır?", ["−1", "1", "0", "−5"], "Toplamaya göre ters −√5, çarpmaya göre ters 1/√5. Çarpımları −1."),
      S(3, "“x tek ise x² tektir” ispatında doğru başlangıç hangisidir?", ["x = 2a + 1 (a ∈ ℤ) almak", "x = 2a almak", "x = 3 için denemek", "x² = 2a almak"], "Hipotez x'in tek olmasıdır. Tek sayı 2a + 1 biçimindedir; tek bir örnek ispat olmaz.")
    ],
    acik: [
      A("“Her tek doğal sayı ile her çift doğal sayının toplamı tektir” önermesini sembollerle yazıp ispatlayınız.", ["∀ sembolü ve ℕ kümesini kullanma", "x = 2a + 1 ve y = 2b yazma", "x + y = 2(a + b) + 1 bulma", "2k + 1 biçiminde olduğu için tek olduğunu söyleme"]),
      A("Gerçek sayılarda toplama ve çıkarma işlemlerini değişme ve birleşme özellikleri bakımından karşılaştırınız.", ["Toplamada değişme özelliğine örnek", "Toplamada birleşme özelliğine örnek", "Çıkarmada değişme olmadığına karşıt örnek", "Çıkarmada birleşme olmadığına karşıt örnek"])
    ],
    uret: n => uret("m9", [
      () => { const t = tam(2, 30), [a, b] = sec([["<", "≥"], [">", "≤"], ["≤", ">"], ["≥", "<"], ["=", "≠"], ["≠", "="]]); return sik(1, `“x ${a} ${t}” ifadesinin değili hangisidir?`, `x ${b} ${t}`, ["<", ">", "≤", "≥", "=", "≠"].map(s => `x ${s} ${t}`), `${a} sembolünün değili ${b} sembolüdür.`); },
      () => { const [q1, q2] = sec([["∀", "∃"], ["∃", "∀"]]), [a, b] = sec([["<", "≥"], [">", "≤"], ["≤", ">"], ["≥", "<"], ["=", "≠"], ["≠", "="]]), k = sec(["ℕ", "ℤ", "ℝ"]), t = tam(2, 25), ifd = sec(["x²", "2x", "x + 3", "x − 5", "3x"]); const y = (q, s) => `${q}x ∈ ${k}, ${ifd} ${s} ${t}`; return sik(2, `${y(q1, a)} önermesinin değili hangisidir?`, y(q2, b), [y(q1, b), y(q2, a), y(q1, a), y(q2, a === "<" ? ">" : "<"), y(q2, a === "=" ? "<" : "=")], `${q1} → ${q2} ve ${a} → ${b}. Küme değişmez.`); },
      () => { const a = tam(2, 30), b = tam(2, 30), c = tam(2, 9); const [ifade, ad] = sec([[`${a} + ${b} = ${b} + ${a}`, "Değişme özelliği"], [`${a} · (${b} · ${c}) = (${a} · ${b}) · ${c}`, "Birleşme özelliği"], [`${c} · (${a} + ${b}) = ${c} · ${a} + ${c} · ${b}`, "Dağılma özelliği"], [`${a} + 0 = ${a}`, "Birim (etkisiz) eleman"], [`${a} + (−${a}) = 0`, "Ters eleman"], [`${a} · 0 = 0`, "Yutan eleman"]]); return sik(1, `${ifade} eşitliği hangi özelliğe örnektir?`, ad, ["Değişme özelliği", "Birleşme özelliği", "Dağılma özelliği", "Birim (etkisiz) eleman", "Ters eleman", "Yutan eleman"], `Bu eşitlik: ${ad}.`); },
      () => { const c = tam(12, 49), d = tam(2, 9), arti = tam(0, 1), s = c * (100 + (arti ? d : -d)); return kisa(2, `Dağılma özelliğiyle hesaplayın: ${c} · ${100 + (arti ? d : -d)}`, s, `${c}·100 ${arti ? "+" : "−"} ${c}·${d} = ${c * 100} ${arti ? "+" : "−"} ${c * d} = ${s}.`); },
      () => { const a = tam(1, 20), b = tam(1, 20), topla = tam(0, 1); if (topla) return kisa(3, `(x − ${a})·(x − ${a + b}) = 0 eşitliğini sağlayan x değerlerinin toplamı kaçtır?`, 2 * a + b, `x = ${a} veya x = ${a + b}; toplam ${2 * a + b}.`); return kisa(3, `(x − ${a})·(x + ${b}) = 0 ve x > 0 ise x kaçtır?`, a, `x = ${a} veya x = −${b}. Pozitif olan ${a}.`); },
      () => { const a = tam(2, 30), carp = tam(0, 1); return sik(2, `${a} sayısının ${carp ? "çarpmaya" : "toplamaya"} göre tersi hangisidir?`, carp ? `1/${a}` : `−${a}`, [`1/${a}`, `−${a}`, `−1/${a}`, `${a}`, "0", "1"], carp ? `${a} · 1/${a} = 1.` : `${a} + (−${a}) = 0.`); },
      () => { const [soru, c, y] = sec([["∃", "bazı (en az bir)", 0], ["∀", "her", 0], ["∧", "ve", 0], ["∨", "veya", 0], ["⊻", "ya da", 0], ["⇒", "ise", 0], ["⇔", "ancak ve ancak", 0]]); return sik(1, `${soru} sembolünün anlamı hangisidir?`, c, ["bazı (en az bir)", "her", "ve", "veya", "ya da", "ise", "ancak ve ancak"], `${soru} : ${c}.`); }
    ], n),
    kartlar: [["Kesin doğru ya da yanlış hüküm bildiren ifade", "önerme"], ["∀", "her"], ["∃", "bazı (en az bir)"], ["∧", "ve"], ["∨", "veya"], ["⊻", "ya da"], ["⇒", "ise"], ["⇔", "ancak ve ancak"], ["< işaretinin değili", "≥"], ["> işaretinin değili", "≤"], ["Toplamanın birim elemanı", "0"], ["Çarpmanın birim elemanı", "1"], ["a'nın toplamaya göre tersi", "−a"], ["a'nın (a ≠ 0) çarpmaya göre tersi", "1/a"], ["p ⇒ q'da p'nin adı", "hipotez"], ["p ⇒ q'da q'nun adı", "hüküm"]]
  };

  // =====================================================================
  // m10 · Özdeşlikler
  // =====================================================================
  const m10 = {
    id: "m10", ad: "Özdeşlikler", sayfa: "74-81",
    anlatim: `
<p>Bir eşitlik, değişkenlerin alacağı <b>tüm gerçek sayı değerleri</b> için doğruysa buna <b>özdeşlik</b> denir.</p>
<ul><li>2(x + 3) = 2x + 6 → özdeşlik (her x için doğru)</li><li>x + 3 = 8 → özdeşlik değil (yalnız x = 5 için doğru; bu bir denklem)</li></ul>
${hatirla("Dağılma özelliği", "a·(b + c) = a·b + a·c. Özdeşlikler bu kuralın arka arkaya kullanılmasıyla çıkar.")}
<h3>1) İki terim toplamının karesi</h3>
<p><b>(a + b)² = a² + 2ab + b²</b></p>
<p>Açılımı: (a + b)(a + b) = a² + ab + ba + b².</p>
${sekilOzdeslik}
<p>Şekilde kenarı a + b olan karenin alanı dört parçanın toplamıdır: a² + ab + ab + b².</p>
<h3>2) İki terim farkının karesi</h3>
<p><b>(a − b)² = a² − 2ab + b²</b></p>
<p>Geometrik olarak: a² kareden iki tane a·b şeridi çıkarırsan köşedeki b² iki kez çıkar; bir kez geri eklersin.</p>
<h3>3) İki kare farkı</h3>
<p><b>a² − b² = (a − b)(a + b)</b></p>
${sekilKareFarki}
<p>Alanı a² olan kareden alanı b² olan köşe çıkınca iki dikdörtgen kalır: a(a − b) + b(a − b) = (a − b)(a + b).</p>
<h3>Açma ve çarpanlara ayırma</h3>
${ornek("(x + 5)²", ["a = x, b = 5", "x² + 2·x·5 + 25", "<b>x² + 10x + 25</b>"])}
${ornek("(3x − 2)²", ["(3x)² = 9x²", "2·3x·2 = 12x", "<b>9x² − 12x + 4</b>"])}
${ornek("x² − 14x + 49 neyin karesi?", ["49 = 7², 14x = 2·x·7", "İşaret eksi", "<b>(x − 7)²</b>"])}
${ornek("25x² − 16", ["25x² = (5x)², 16 = 4²", "İki kare farkı", "<b>(5x − 4)(5x + 4)</b>"])}
<h3>Hızlı hesap</h3>
${ornek("103², 98² ve 61·59", ["103² = (100 + 3)² = 10000 + 600 + 9 = <b>10609</b>", "98² = (100 − 2)² = 10000 − 400 + 4 = <b>9604</b>", "61·59 = (60 + 1)(60 − 1) = 3600 − 1 = <b>3599</b>"])}
${ornek("x + y = 9 ve x·y = 14 ise x² + y²", ["(x + y)² = x² + 2xy + y²", "81 = x² + y² + 28", "x² + y² = <b>53</b>"])}
${ornek("Köklerle: (√7 + √3)²", ["7 + 2·√21 + 3", "<b>10 + 2√21</b>"])}
<p>Yararlı bir özdeşlik daha: (a + b)² − (a − b)² = 4ab.</p>
<h3>Hangi özdeşlik? İpucu</h3>
<ul><li>İki terim ve arada eksi, ikisi de kare → iki kare farkı.</li><li>Üç terim, baş ve son kare, ortadaki bunların köklerinin çarpımının 2 katı → tam kare.</li></ul>
${ornek("Katsayılı bir açılım: (x − 1/3)² = Ax² + Bx + C ise A + B + C?", ["x² − (2/3)x + 1/9", "A = 1, B = −2/3, C = 1/9", "Toplam <b>4/9</b>"])}
${ornek("x² + 9 = 6x ise x kaçtır?", ["x² − 6x + 9 = 0", "(x − 3)² = 0", "<b>x = 3</b>"])}
${karistirma([
  "(a + b)² ≠ a² + b². Ortadaki 2ab unutulmaz!",
  "(a − b)²'de son terim +b²'dir.",
  "a² − b² ile (a − b)² farklıdır.",
  "a² + b² iki kare farkı gibi çarpanlara ayrılmaz.",
  "(3x)² = 9x²'dir, 3x² değil."])}
${ozet(["(a + b)² = a² + 2ab + b²", "(a − b)² = a² − 2ab + b²", "a² − b² = (a − b)(a + b)"])}`,
    basit: `<p>(10 + 3)² yani 13²'yi bir <b>bahçe</b> gibi böl: 10'a 10'luk büyük kare (100), iki tane 10'a 3'lük şerit (30 + 30), köşede 3'e 3'lük küçük kare (9). Toplam 169.</p>
<p>Sadece 100 + 9 dersen iki şeridi unutmuş olursun. İşte o şeritler <b>2ab</b>'dir.</p>`,
    maddeler: ["Özdeşlik ile denklem farkını anlattım", "(a + b)² açılımını yazıp şekille açıkladım", "(a − b)² açılımını yazdım", "İki kare farkını çarpanlarına ayırdım", "Özdeşlikle hızlı hesap örneği verdim"],
    sorular: [
      S(1, "(x + 4)² ifadesinin özdeşi hangisidir?", ["x² + 8x + 16", "x² + 16", "x² + 4x + 16", "x² + 8x + 8"], "x² + 2·x·4 + 4² = x² + 8x + 16."),
      S(1, "x² − 36 ifadesinin çarpanlara ayrılmış hâli hangisidir?", ["(x − 6)(x + 6)", "(x − 6)²", "(x + 6)²", "(x − 18)(x + 18)"], "36 = 6²; iki kare farkı."),
      K(1, "21 · 19 işlemini iki kare farkıyla hesaplayınız.", ["399"], "(20 + 1)(20 − 1) = 400 − 1 = 399."),
      S(2, "(2x − 5)² ifadesinin özdeşi hangisidir?", ["4x² − 20x + 25", "4x² − 10x + 25", "2x² − 20x + 25", "4x² − 25"], "(2x)² − 2·2x·5 + 5² = 4x² − 20x + 25."),
      K(2, "x² + 12x + k ifadesi tam kare ise k kaçtır?", ["36"], "12x = 2·x·6 olduğundan k = 6² = 36."),
      K(2, "57² − 43² kaçtır?", ["1400"], "(57 − 43)(57 + 43) = 14 · 100 = 1400."),
      K(3, "x − y = 5 ve x·y = 6 ise x² + y² kaçtır?", ["37"], "(x − y)² = x² + y² − 2xy → 25 = x² + y² − 12 → 37."),
      S(3, "(√5 − √2)² neye eşittir?", ["7 − 2√10", "3", "7", "7 − √10"], "5 − 2·√5·√2 + 2 = 7 − 2√10."),
      K(3, "a + b = 12 ve a² − b² = 48 ise a kaçtır?", ["8"], "(a − b)(a + b) = 48 → a − b = 4. a + b = 12 ile a = 8.")
    ],
    acik: [
      A("(a + b)² = a² + 2ab + b² özdeşliğini hem cebirsel olarak hem de alan modeliyle gösteriniz.", ["(a + b)(a + b) yazıp dağılma özelliğini uygulama", "ab + ba = 2ab birleştirmesi", "Kenarı a + b olan kare çizme", "Dört parçanın alanlarını a², ab, ab, b² olarak yazıp toplama"]),
      A("(a + b)² − (a − b)² = 4ab olduğunu gösteriniz.", ["(a + b)² açılımı", "(a − b)² açılımı", "Çıkarırken işaretleri doğru dağıtma", "a² ve b²'nin sadeleşip 4ab kaldığını yazma"])
    ],
    uret: n => uret("m10", [
      () => { const k = tam(1, 5), m = tam(2, 9), arti = tam(0, 1), is = arti ? "+" : "−", kx = k === 1 ? "x" : k + "x", x2 = k === 1 ? "x²" : k * k + "x²"; const kk = k === 1 ? "x²" : k + "x²"; return sik(2, `(${kx} ${is} ${m})² ifadesinin özdeşi hangisidir?`, `${x2} ${is} ${2 * k * m}x + ${m * m}`, [`${x2} + ${m * m}`, `${x2} ${is} ${k * m}x + ${m * m}`, `${x2} ${arti ? "−" : "+"} ${2 * k * m}x + ${m * m}`, `${x2} ${is} ${2 * k * m}x − ${m * m}`, `${x2} ${is} ${2 * k * m}x + ${2 * m}`], `(${kx})² ${is} 2·${kx}·${m} + ${m}² = ${x2} ${is} ${2 * k * m}x + ${m * m}.`); },
      () => { const k = tam(1, 6), m = tam(2, 11), kx = k === 1 ? "x" : k + "x", x2 = k === 1 ? "x²" : k * k + "x²"; return sik(2, `${x2} − ${m * m} ifadesinin çarpanlara ayrılmış hâli hangisidir?`, `(${kx} − ${m})(${kx} + ${m})`, [`(${kx} − ${m})²`, `(${kx} + ${m})²`, `(${kx} − ${m * m})(${kx} + 1)`, `(${kx} − ${m})(${kx} + ${m + 1})`, `(${kx} − ${m + 1})(${kx} + ${m})`], `${x2} = (${kx})² ve ${m * m} = ${m}². İki kare farkı.`); },
      () => { const b = tam(20, 90), f = tam(1, 9); return kisa(2, `${b + f} · ${b - f} işlemini iki kare farkıyla hesaplayınız.`, b * b - f * f, `(${b} + ${f})(${b} − ${f}) = ${b * b} − ${f * f} = ${b * b - f * f}.`); },
      () => { const a = tam(30, 99), b = tam(11, a - 1); return kisa(2, `${a}² − ${b}² kaçtır?`, (a - b) * (a + b), `(${a} − ${b})(${a} + ${b}) = ${a - b} · ${a + b} = ${a * a - b * b}.`); },
      () => { const y = tam(1, 9), x = y + tam(1, 9), arti = tam(0, 1); return arti ? kisa(3, `x + y = ${x + y} ve x·y = ${x * y} ise x² + y² kaçtır?`, x * x + y * y, `x² + y² = (x + y)² − 2xy = ${(x + y) ** 2} − ${2 * x * y} = ${x * x + y * y}.`) : kisa(3, `x − y = ${x - y} ve x·y = ${x * y} ise x² + y² kaçtır?`, x * x + y * y, `x² + y² = (x − y)² + 2xy = ${(x - y) ** 2} + ${2 * x * y} = ${x * x + y * y}.`); },
      () => { const m = tam(2, 15), arti = tam(0, 1); return kisa(2, `x² ${arti ? "+" : "−"} ${2 * m}x + k ifadesi tam kare ise k kaçtır?`, m * m, `${2 * m}x = 2·x·${m} olduğundan k = ${m}² = ${m * m}.`); },
      () => { const [a, b] = karis([2, 3, 5, 7, 11]).slice(0, 2), arti = tam(0, 1), t = a + b, p = a * b; return sik(3, `(√${a} ${arti ? "+" : "−"} √${b})² neye eşittir?`, `${t} ${arti ? "+" : "−"} 2√${p}`, [`${t}`, `${t} ${arti ? "−" : "+"} 2√${p}`, `${t} ${arti ? "+" : "−"} √${p}`, `${Math.abs(a - b)}`, `${p} ${arti ? "+" : "−"} 2√${t}`], `${a} ${arti ? "+" : "−"} 2·√${a}·√${b} + ${b} = ${t} ${arti ? "+" : "−"} 2√${p}.`); }
    ], n),
    kartlar: [["Her değer için doğru olan eşitlik", "özdeşlik"], ["(a + b)²", "a² + 2ab + b²"], ["(a − b)²", "a² − 2ab + b²"], ["a² − b²", "(a − b)(a + b)"], ["(a + b)² − (a − b)²", "4ab"], ["x² + 6x + 9", "(x + 3)²"], ["x² − 10x + 25", "(x − 5)²"], ["x² − 49", "(x − 7)(x + 7)"], ["(a + b)² açılımında ortadaki terim", "2ab", "Şekildeki iki şerit"]]
  };

  window.DERSLER.push({
    id: "matematik", ad: "Matematik",
    uniteler: [{ id: "mat-t1", ad: "1. Tema: Sayılar", konular: [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10] }]
  });
})();
