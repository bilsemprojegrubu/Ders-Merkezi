// Matematik 9 · 2. Tema: Nicelikler ve Değişimler (1. dönem)
// Konu sırası MEB 9. Sınıf Matematik Ders Kitabı 1. kitap, s. 88-169. Anlatım, örnekler, şekiller ve sorular
// kitaptan kopyalanmadan yeniden yazıldı. Kitapta olmayan genel bilgiler "(ek bilgi)" diye işaretlendi.
// dersler.js'ten sonra, detay-*.js'ten önce yüklenir; var olan Matematik dersine yeni ünite ekler.
(function () {
  const { sec, karis, tam, S, K, A, uret, svg, yazi, cizgi, daire, ok, hatirla, karistirma, ozet } = window.ORTAK;

  // ---- küçük yardımcılar ----
  const eksi = n => String(n).replace("-", "−");
  const sifirsiz = (a, b) => { let x = 0; while (!x) x = tam(a, b); return x; };
  // sabit soru: seçenekler "|" ile ayrılır, ilki doğrudur
  const s = (z, soru, secenekler, cozum) => S(z, soru, secenekler.split(" | "), cozum);
  const k = (z, soru, cevap, cozum) => K(z, soru, [String(cevap)], cozum);
  const sik = (z, soru, dogru, yanlislar, cozum) => S(z, soru, [String(dogru), ...karis([...new Set(yanlislar.map(String))].filter(x => x !== String(dogru))).slice(0, 3)], cozum);
  const ornek = (baslik, adimlar) => `<h3>✏️ Örnek: ${baslik}</h3><ol>${adimlar.map(x => `<li>${x}</li>`).join("")}</ol>`;
  const tablo = satirlar => `<table>${satirlar.map((r, i) => `<tr>${r.map(h => (i ? `<td>${h}</td>` : `<th>${h}</th>`)).join("")}</tr>`).join("")}</table>`;
  // "2x − 3" biçiminde yazar
  const dogrusal = (a, b) => (a === 1 ? "x" : a === -1 ? "−x" : eksi(a) + "x") + (b ? (b > 0 ? " + " : " − ") + Math.abs(b) : "");
  const icAbs = b => (b ? `x ${b > 0 ? "+" : "−"} ${Math.abs(b)}` : "x");

  // ---- grafik çizimi: x ve y -5..5 arası ----
  const PX = x => 160 + x * 22, PY = y => 120 - y * 22;
  const grafik = (ad, egriler, etiketler) => svg(240, ad,
    ok(PX(-5.6), PY(0), PX(5.8), PY(0)) + ok(PX(0), PY(-5.3), PX(0), PY(5.3)) +
    [-4, -2, 2, 4].map(i => yazi(PX(i), PY(0) + 13, eksi(i)) + yazi(PX(0) - 10, PY(i) + 4, eksi(i))).join("") +
    egriler.map(([noktalar, c]) => noktalar.slice(1).map((p, i) => cizgi(PX(noktalar[i][0]), PY(noktalar[i][1]), PX(p[0]), PY(p[1]), c || "egri")).join("")).join("") +
    etiketler.map(([x, y, t]) => yazi(PX(x), PY(y), t, "koyu")).join(""));

  const sekilReferans = grafik("f(x) = x: başlangıç noktasından geçen, sağa doğru yükselen doğru", [[[[-5, -5], [5, 5]]]], [[3, 1.8, "f(x) = x"]]);
  const sekilEgim = grafik("a büyüdükçe doğru dikleşir; a negatifse sağa doğru alçalır",
    [[[[-2.5, -5], [2.5, 5]]], [[[-5, -2.5], [5, 2.5]], "egri2"], [[[-5, 5], [5, -5]], "cz"]], [[3.4, 4.6, "2x"], [4.4, 1.3, "x/2"], [-3.6, 4.4, "−x"]]);
  const sekilOteleme = grafik("y = x + 2, y = x doğrusunun 2 birim yukarı ötelenmişidir",
    [[[[-5, -5], [5, 5]], "cz"], [[[-5, -3], [3, 5]]]], [[1, 4.2, "x + 2"], [3.6, 2.4, "x"]]);
  const sekilMutlak = grafik("|x| grafiği V, −|x| grafiği ters V biçimindedir",
    [[[[-5, 5], [0, 0], [5, 5]]], [[[-5, -5], [0, 0], [5, -5]], "egri2"]], [[3.2, 4.6, "|x|"], [3.4, -4.6, "−|x|"]]);
  const sekilVKaydir = grafik("g(x) = |x − 2| − 3: tepe noktası (2, −3), sıfırları −1 ve 5",
    [[[[-3, 2], [2, -3], [5, 0], [5.5, 0.5]]]], [[2, -3.7, "(2, −3)"], [-1.3, 0.7, "−1"], [5, -0.9, "5"]]);
  const sekilKesisim = grafik("2x − 1 = −x + 5 denkleminin kökü, iki doğrunun kesiştiği noktanın x değeridir",
    [[[[-2, -5], [3, 5]]], [[[0, 5], [5, 0]], "egri2"]], [[3.4, 3, "(2, 3)"], [2.3, 5, "2x − 1"], [-1, 5, "−x + 5"]]);

  // =====================================================================
  // m11 · Doğrusal referans fonksiyon
  // =====================================================================
  const m11 = {
    id: "m11", ad: "Doğrusal Referans Fonksiyon f(x) = x", sayfa: "91-97",
    anlatim: `
<p>Sabit hızla giden bir araç her dakika 1 km yol alsın. 5. dakikada 5 km, 30. dakikada 30 km gitmiş olur. Geçen süre neyse alınan yol da odur: <b>f(x) = x</b>.</p>
<h3>Fonksiyon ne demek? (ek bilgi)</h3>
<p>Fonksiyon bir <b>makine</b> gibidir: bir x girer, <b>tek bir</b> f(x) çıkar. x <b>bağımsız değişken</b> (biz seçeriz), f(x) ya da y <b>bağımlı değişkendir</b> (x'e göre belli olur).</p>
<ul><li><b>Tanım kümesi:</b> x'in alabileceği bütün değerler.</li><li><b>Görüntü kümesi:</b> bunlara karşılık çıkan bütün f(x) değerleri.</li></ul>
<h3>Referans fonksiyon</h3>
<p>f: ℝ → ℝ, <b>f(x) = x</b> fonksiyonuna <b>doğrusal referans fonksiyon</b> denir. “Referans” denmesinin sebebi: diğer doğrusal fonksiyonları bu grafiği değiştirerek elde ederiz.</p>
${sekilReferans}
${tablo([["x", "−3", "−1", "0", "2", "4"], ["f(x)", "−3", "−1", "0", "2", "4"]])}
<h3>Nitel özellikler (fonksiyonun kimlik kartı)</h3>
${tablo([["Özellik", "Ne soruyor?", "f(x) = x için"],
  ["Tanım kümesi", "x neler olabilir?", "ℝ"],
  ["Görüntü kümesi", "y neler çıkar?", "ℝ"],
  ["Sıfır", "f(x) = 0 yapan x", "x = 0"],
  ["İşaret", "f(x) nerede + , nerede − ?", "x < 0 iken −, x > 0 iken +"],
  ["Artanlık", "x büyürken y ne yapıyor?", "artan"],
  ["Maksimum / minimum", "en büyük / en küçük değer", "yok"],
  ["Bire birlik", "farklı x, farklı y mi?", "bire bir"]])}
<h3>Artan ve azalan</h3>
<p>Her a &lt; b için f(a) &lt; f(b) ise fonksiyon <b>artan</b>, f(a) &gt; f(b) ise <b>azalandır</b>. Grafiği soldan sağa oku: çıkıyorsa artan, iniyorsa azalan.</p>
<h3>Bire birlik</h3>
<p>Farklı x değerleri her zaman farklı sonuç veriyorsa fonksiyon <b>bire birdir</b>: a ≠ b ise f(a) ≠ f(b). Grafikte yatay bir çizgi grafiği en çok bir kez keser (ek bilgi).</p>
<h3>Tanım aralığı değişirse</h3>
${ornek("f: [1, 5] → ℝ, f(x) = x", ["Görüntü kümesi [1, 5] olur.", "Minimum değer 1 (x = 1'de), maksimum değer 5 (x = 5'te).", "Aralıkta f(x) hiç 0 olmadığı için sıfırı yoktur; işareti hep pozitiftir."])}
${ornek("f: (1, 5) → ℝ, f(x) = x", ["1 ve 5 dahil değil.", "1'e istediğin kadar yaklaşırsın ama ulaşamazsın.", "Bu yüzden maksimum da minimum da <b>yoktur</b>."])}
${hatirla("Aralık gösterimi", "Köşeli parantez [ ] uç dahil, yay parantez ( ) uç dahil değil demektir.")}
${karistirma(["Sıfır (kök) bir <b>x değeridir</b>: f(x)'i 0 yapan sayı.", "İşaret için x'in değil, f(x)'in artı ya da eksi oluşuna bakılır.", "Tanım kümesi x ekseninde, görüntü kümesi y ekseninde okunur.", "Açık aralıkta uç değer maksimum ya da minimum sayılmaz."])}
${ozet(["f(x) = x: girdi neyse çıktı o.", "Tanım ve görüntü ℝ, sıfırı 0.", "Artan ve bire bir; maksimum ve minimumu yok.", "Aralık kısıtlanınca görüntü kümesi ve uç değerler değişir."])}`,
    basit: `<p>Bir <b>ayna makinesi</b> düşün: içine ne atarsan aynısı çıkar. 7 atarsın 7 çıkar, −2 atarsın −2 çıkar.</p>
<p>Grafiği de sabit eğimli bir merdiven gibi: 1 adım sağa gidersen 1 adım yukarı çıkarsın. Hep çıktığın için “artan” deriz.</p>`,
    maddeler: ["Tanım kümesi ve görüntü kümesini kendi cümlemle anlattım", "f(x) = x grafiğini çizdim", "Sıfırını ve işaretini söyledim", "Artan olmanın ne demek olduğunu örnekle anlattım", "Bire birliği açıkladım", "Tanım aralığı kapalı olunca maksimum ve minimumu buldum"],
    sorular: [
      s(1, "f(x) = x fonksiyonuna ne ad verilir?", "Doğrusal referans fonksiyon | Sabit fonksiyon | Mutlak değer fonksiyonu | Parçalı fonksiyon", "Diğer doğrusal fonksiyonlar bundan türetilir."),
      k(1, "f(x) = x ise f(9) kaçtır?", 9, "Girdi neyse çıktı odur."),
      k(1, "f(x) = x fonksiyonunun sıfırı kaçtır?", 0, "f(x) = 0 ise x = 0."),
      s(1, "f: ℝ → ℝ, f(x) = x fonksiyonunun görüntü kümesi hangisidir?", "ℝ | ℕ | [0, ∞) | {0}", "Her gerçek sayı kendisine gider."),
      s(1, "Bir fonksiyonda x'in alabileceği değerlerin kümesine ne denir?", "Tanım kümesi | Görüntü kümesi | Çözüm kümesi | Sıfır", "Girdilerin kümesi tanım kümesidir."),
      s(1, "Zamana bağlı alınan yol incelenirken bağımsız değişken hangisidir?", "Zaman | Alınan yol | Hız birimi | Grafik", "Yol, zamana göre değişir."),
      s(1, "f(x) = x fonksiyonu x < 0 için nasıl işaretlidir?", "Negatif | Pozitif | Sıfır | İşaretsiz", "x negatifse f(x) = x de negatiftir."),
      s(1, "f: ℝ → ℝ, f(x) = x için hangisi doğrudur?", "Artandır | Azalandır | Sabittir | Önce azalıp sonra artar", "x büyüdükçe f(x) de büyür."),
      s(2, "f: [−2, 6] → ℝ, f(x) = x fonksiyonunun minimum değeri kaçtır?", "−2 | 6 | 0 | Yoktur", "En küçük x = −2, değeri −2."),
      k(2, "f: [−2, 6] → ℝ, f(x) = x fonksiyonunun maksimum değeri kaçtır?", 6, "En büyük x = 6 dahil, değeri 6."),
      s(2, "f: (0, 4) → ℝ, f(x) = x için hangisi doğrudur?", "Maksimum ve minimum değeri yoktur | Minimumu 0'dır | Maksimumu 4'tür | Sıfırı 0'dır", "0 ve 4 aralığa dahil değil."),
      s(2, "f: [1, 5] → ℝ, f(x) = x fonksiyonunun görüntü kümesi hangisidir?", "[1, 5] | (1, 5) | ℝ | [0, 5]", "Çıktılar girdilerle aynıdır."),
      s(2, "“a ≠ b iken f(a) ≠ f(b)” özelliğine ne denir?", "Bire birlik | Artanlık | İşaret | Görüntü", "Farklı girdiler farklı çıktılar verir."),
      s(2, "a < b iken hep f(a) > f(b) oluyorsa f nasıl bir fonksiyondur?", "Azalan | Artan | Sabit | Referans", "x büyüyor, değer küçülüyor."),
      k(2, "f(x) = x ise f(3) + f(−3) + f(8) kaçtır?", 8, "3 + (−3) + 8 = 8."),
      s(2, "Aşağıdaki noktalardan hangisi f(x) = x grafiğinin üzerindedir?", "(−4, −4) | (4, −4) | (0, 4) | (2, 3)", "Üzerindeki noktalarda x = y'dir."),
      s(2, "Sabit hızla dakikada 1 km giden araç 120 dakika gidiyor. g(x) = x için görüntü kümesi nedir?", "[0, 120] | [0, 60] | ℝ | [1, 120]", "x ∈ [0, 120] olduğundan yol da 0 ile 120 km arasıdır."),
      s(2, "g: [0, 120] → ℝ, g(x) = x fonksiyonunun sıfırı ve maksimum değeri sırasıyla nedir?", "0 ve 120 | 120 ve 0 | 1 ve 120 | 0 ve 60", "g(0) = 0; en büyük değer g(120) = 120."),
      k(3, "f: [−3, 7] → ℝ, f(x) = x fonksiyonunun görüntü kümesinde kaç tam sayı vardır?", 11, "−3'ten 7'ye: 7 − (−3) + 1 = 11."),
      s(3, "f: ℝ → ℝ, f(x) = x için f(x) ≥ 0 olan x değerleri hangi aralıktır?", "[0, ∞) | (0, ∞) | (−∞, 0] | ℝ", "0 dahildir çünkü eşitlik var."),
      s(3, "f(x) = x için f(a + 2) = 5 ise f(a) kaçtır?", "3 | 7 | 5 | 2", "a + 2 = 5, a = 3, f(3) = 3.")
    ],
    acik: [
      A("f(x) = x fonksiyonunun neden bire bir ve artan olduğunu açıklayınız.", ["Farklı x'lerin farklı değer vermesi", "a < b iken f(a) < f(b) yazma", "Grafiğin soldan sağa yükselmesi", "Bir sayı örneği"]),
      A("Aynı f(x) = x kuralı [2, 8] ve (2, 8) aralıklarında tanımlanırsa maksimum ve minimum nasıl değişir?", ["[2, 8] için minimum 2", "[2, 8] için maksimum 8", "(2, 8) için uçların dahil olmaması", "(2, 8) için maksimum ve minimum olmaması"])
    ],
    kartlar: [["Referans doğrusal fonksiyon", "f(x) = x"], ["x'in alabileceği değerlerin kümesi", "tanım kümesi"], ["Çıkan f(x) değerlerinin kümesi", "görüntü kümesi"], ["f(x) = 0 yapan x", "fonksiyonun sıfırı"], ["x artarken f(x) artıyorsa", "artan"], ["x artarken f(x) azalıyorsa", "azalan"], ["Farklı x, farklı f(x)", "bire bir"], ["Fonksiyonun aldığı en büyük değer", "maksimum"], ["Fonksiyonun aldığı en küçük değer", "minimum"]],
    uret: n => uret("m11", [
      () => { const a = tam(-9, 3), b = a + tam(3, 12), ust = tam(0, 1); return k(2, `f: [${eksi(a)}, ${eksi(b)}] → ℝ, f(x) = x fonksiyonunun ${ust ? "maksimum" : "minimum"} değeri kaçtır?`, ust ? b : a, `${ust ? "En büyük" : "En küçük"} x değeri ${eksi(ust ? b : a)}; f(x) = x.`); },
      () => { const a = tam(-12, 5), b = a + tam(3, 15), l = tam(0, 1), r = tam(0, 1); return k(3, `f: ${l ? "[" : "("}${eksi(a)}, ${eksi(b)}${r ? "]" : ")"} → ℝ, f(x) = x fonksiyonunun görüntü kümesinde kaç tam sayı vardır?`, b - a - 1 + l + r, `Aradaki ${b - a - 1} tam sayıya dahil olan uçlar eklenir.`); },
      () => { const [a, b, c] = [tam(-9, 9), tam(-9, 9), tam(2, 20)]; return k(2, `f(x) = x ise f(${eksi(a)}) + f(${eksi(b)}) + f(${c}) kaçtır?`, a + b + c, `f(x) = x olduğundan sayılar doğrudan toplanır: ${eksi(a + b + c)}.`); }
    ], n)
  };

  // =====================================================================
  // m12 · Doğrusal fonksiyonlar
  // =====================================================================
  const m12 = {
    id: "m12", ad: "Doğrusal Fonksiyonlar ve Nitel Özellikleri", sayfa: "97-111",
    anlatim: `
<p>f(x) = x grafiğini dikleştirip yatırarak ve yukarı aşağı kaydırarak bütün <b>doğrusal fonksiyonları</b> elde ederiz. Genel hali <b>g(x) = a·x + b</b>'dir (kitapta g(x) = a·f(x ± r) ± k biçiminde de yazılır). Grafiği her zaman bir <b>doğrudur</b>.</p>
<h3>1) a ne yapar? (eğim)</h3>
<ul><li><b>a &gt; 0:</b> doğru sağa doğru yükselir, fonksiyon <b>artan</b>.</li><li><b>a &lt; 0:</b> doğru sağa doğru alçalır, <b>azalan</b>.</li><li>a'nın mutlak değeri büyüdükçe doğru dikleşir (y eksenine yaklaşır); küçüldükçe yatar (x eksenine yaklaşır).</li></ul>
${sekilEgim}
<p>Eğimi iki noktadan bulmak (ek bilgi): <b>a = (y₂ − y₁) / (x₂ − x₁)</b>, yani “y ne kadar değişti / x ne kadar değişti”.</p>
<h3>2) b ne yapar?</h3>
<p>b, doğrunun <b>y eksenini kestiği yerdir</b>: g(0) = b. b pozitifse grafik b birim yukarı, negatifse |b| birim aşağı ötelenir.</p>
${sekilOteleme}
<h3>3) Sıfır ve işaret</h3>
<p>g(x) = 0 denklemini çöz: <b>x = −b/a</b>. Bu noktanın iki yanında işaret farklıdır.</p>
${tablo([["", "sıfırın solu", "sıfırın sağı"], ["a > 0", "−", "+"], ["a < 0", "+", "−"]])}
<h3>4) Diğer özellikler (a ≠ 0)</h3>
<ul><li>Tanım ve görüntü kümesi: ℝ (aralık verilmediyse)</li><li>Maksimum ve minimum: yok</li><li>Bire birdir</li></ul>
<h3>5) Sabit fonksiyon (a = 0)</h3>
<p><b>g(x) = k</b> her x için aynı değeri verir. Grafiği yatay doğrudur. Görüntü kümesi {k}'dir; ne artar ne azalır, bire bir değildir. O da bir doğrusal fonksiyon sayılır.</p>
${ornek("g(x) = −2x + 6'nın kimlik kartı", ["a = −2 &lt; 0 → azalan", "g(0) = 6 → y eksenini (0, 6)'da keser", "−2x + 6 = 0 → x = 3 (sıfır)", "x &lt; 3 iken pozitif, x &gt; 3 iken negatif"])}
${ornek("Taksimetre: f(x) = 17x + 30, x ∈ [0, 100] km", ["30 TL başlangıç ücreti (b)", "Her km 17 TL (eğim)", "f(0) = 30, f(100) = 1730 → görüntü kümesi [30, 1730]"])}
${ornek("Depodaki benzin: g(x) = −x/10 + 20 (x: dakika)", ["Başta 20 L var.", "Eğim −1/10: dakikada 0,1 L harcanıyor.", "60 dakika sonunda g(60) = 14 L", "Benzin biter: −x/10 + 20 = 0 → x = 200 dakika"])}
${ornek("A aracı f(x) = 70x, B aracı g(x) = 130x − 260 (x: saat)", ["Eğimler hızdır: 70 km/sa ve 130 km/sa.", "g'nin sıfırı 2: B, A'dan 2 saat sonra çıkmış.", "f(6) = 420, g(6) = 520 → 6. saatte B 100 km öndedir."])}
${karistirma(["Eğim x'in katsayısıdır: y = 5 − 3x'te eğim 5 değil <b>−3</b>.", "b y eksenindeki kesişimdir; sıfır ise x eksenindeki kesişimdir.", "a &lt; 0 iken “sayı negatif” demek değildir; fonksiyon azalıyor demektir.", "Sabit fonksiyon bire bir değildir."])}
${ozet(["g(x) = ax + b: grafiği doğru.", "a: eğim (artan/azalan), b: y eksenini kestiği yer.", "Sıfır: −b/a.", "a = 0 → sabit fonksiyon."])}`,
    basit: `<p><b>Kumbara</b> düşün: içinde 30 TL var (b), her gün 5 TL atıyorsun (a). x gün sonra paran: 5x + 30.</p>
<p>Her gün para <b>atıyorsan</b> a artıdır, grafik yukarı gider. Her gün <b>harcıyorsan</b> a eksidir, grafik aşağı iner. Hiç dokunmuyorsan a = 0: çizgi dümdüz.</p>`,
    maddeler: ["Eğimin işaretinden artan/azalanı söyledim", "b'nin y eksenindeki anlamını anlattım", "Sıfırı bularak işaret tablosu yaptım", "f(x) = x grafiğinden ax + b grafiğini dönüştürerek çizdim", "Sabit fonksiyonu örnekle anlattım", "Gerçek hayat probleminde eğimin anlamını yorumladım"],
    sorular: [
      s(1, "g(x) = ax + b fonksiyonunun grafiği nedir?", "Doğru | Parabol | V şekli | Çember", "Doğrusal fonksiyonun grafiği doğrudur."),
      k(1, "g(x) = 4x − 7 fonksiyonunda eğim kaçtır?", 4, "x'in katsayısı."),
      k(1, "g(x) = 3x + 5 ise g(4) kaçtır?", 17, "3·4 + 5 = 17."),
      s(1, "g(x) = 2x − 9 grafiği y eksenini hangi noktada keser?", "(0, −9) | (−9, 0) | (0, 2) | (0, 9)", "g(0) = −9."),
      s(1, "Aşağıdakilerden hangisi azalan fonksiyondur?", "y = −x + 8 | y = x − 8 | y = 3x | y = x/2 + 1", "x'in katsayısı negatif."),
      s(1, "g(x) = 5 nasıl bir fonksiyondur?", "Sabit | Artan | Azalan | Bire bir", "Her x için aynı değer."),
      k(1, "g(x) = x − 6 fonksiyonunun sıfırı kaçtır?", 6, "x − 6 = 0."),
      s(2, "g(x) = −3x + 12 fonksiyonunun sıfırı kaçtır?", "4 | −4 | 12 | −3", "−3x = −12, x = 4."),
      s(2, "g(x) = 2x + 6 fonksiyonu hangi aralıkta negatiftir?", "(−∞, −3) | (−3, ∞) | (−∞, 3) | (0, ∞)", "Sıfır −3, a > 0 olduğundan solu negatif."),
      s(2, "y = x grafiği 3 birim aşağı ötelenirse hangi fonksiyon elde edilir?", "y = x − 3 | y = x + 3 | y = 3x | y = −3x", "Aşağı öteleme: −3."),
      s(2, "Hangisinin grafiği y eksenine en yakın (en dik) doğrudur?", "y = −5x | y = 3x | y = x | y = x/4", "|−5| = 5 en büyük."),
      k(2, "(1, 4) ve (3, 10) noktalarından geçen doğrunun eğimi kaçtır?", 3, "(10 − 4) / (3 − 1) = 3."),
      s(2, "g: [−1, 4] → ℝ, g(x) = 2x + 1 fonksiyonunun görüntü kümesi hangisidir?", "[−1, 9] | [1, 9] | [−1, 4] | [−3, 9]", "g(−1) = −1, g(4) = 9; artan."),
      s(2, "g: [0, 5] → ℝ, g(x) = 10 − 2x fonksiyonunun maksimum değeri kaçtır?", "10 | 0 | 5 | 8", "Azalan olduğundan en büyük değer x = 0'da."),
      k(2, "f(x) = 17x + 30 taksimetre fonksiyonunda 10 km'lik yolun ücreti kaç TL'dir?", 200, "170 + 30 = 200."),
      s(2, "Bir mumun boyu h(t) = 20 − 4t (cm, saat) ise eğimin anlamı nedir?", "Mum saatte 4 cm kısalıyor | Mum saatte 4 cm uzuyor | Mumun ilk boyu 4 cm | Mum 4 saatte 20 cm uzuyor", "Eksi eğim azalmayı gösterir."),
      k(2, "h(t) = 20 − 4t fonksiyonuna göre mum kaç saatte tamamen biter?", 5, "20 − 4t = 0, t = 5."),
      s(3, "g(x) = (a − 4)x + 7 sabit fonksiyon ise a kaçtır?", "4 | 0 | 7 | −4", "x'in katsayısı 0 olmalı."),
      k(3, "g(x) = ax + 3 fonksiyonunda g(2) = 11 ise a kaçtır?", 4, "2a + 3 = 11."),
      s(3, "g(x) = ax + b azalan ve y eksenini pozitif tarafta kesiyorsa hangisi doğrudur?", "a < 0 ve b > 0 | a > 0 ve b > 0 | a < 0 ve b < 0 | a > 0 ve b < 0", "Azalan: a < 0; kesişim: b > 0."),
      k(3, "Sıfırı −3 olan g(x) = 2x + b fonksiyonunda b kaçtır?", 6, "2·(−3) + b = 0."),
      s(3, "f(x) = 70x ve g(x) = 130x − 260 için hangisi doğrudur?", "g'ye ait araç daha hızlıdır | f'ye ait araç daha hızlıdır | Hızları eşittir | İki araç aynı anda yola çıkmıştır", "Eğim 130 > 70.")
    ],
    acik: [
      A("g(x) = −2x + 4 fonksiyonunun nitel özelliklerini yazınız ve grafiğinin f(x) = x'ten nasıl elde edildiğini anlatınız.", ["Tanım ve görüntü ℝ, azalan", "Sıfırı 2, işaret durumu", "Bire bir, maksimum-minimum yok", "Katsayı −2 ile dönüştürme ve 4 birim yukarı öteleme"]),
      A("Günlük hayattan bir doğrusal ilişki bulun; fonksiyonunu yazıp a ve b'nin anlamını açıklayınız.", ["Doğrusal bir durum", "Bağımlı ve bağımsız değişken", "a'nın anlamı (birim başına değişim)", "b'nin anlamı (başlangıç değeri)"])
    ],
    kartlar: [["g(x) = ax + b'de a", "eğim"], ["g(x) = ax + b'de b", "y eksenini kestiği değer"], ["a > 0", "artan"], ["a < 0", "azalan"], ["a = 0", "sabit fonksiyon"], ["ax + b'nin sıfırı", "−b/a"], ["Doğrusal fonksiyonun grafiği", "doğru"], ["b > 0 ise grafik", "yukarı ötelenir"], ["b < 0 ise grafik", "aşağı ötelenir"]],
    uret: n => uret("m12", [
      () => { const a = sifirsiz(-6, 6), b = tam(-12, 12), x = tam(-6, 6); return k(1, `g(x) = ${dogrusal(a, b)} ise g(${eksi(x)}) kaçtır?`, a * x + b, `${eksi(a)}·(${eksi(x)}) + (${eksi(b)}) = ${eksi(a * x + b)}.`); },
      () => { const a = sifirsiz(-6, 6), kok = sifirsiz(-9, 9); return k(2, `g(x) = ${dogrusal(a, -a * kok)} fonksiyonunun sıfırı kaçtır?`, kok, `${dogrusal(a, -a * kok)} = 0 denkleminden x = ${eksi(kok)}.`); },
      () => { const a = sifirsiz(-5, 5), b = tam(-9, 9), x1 = tam(-4, 2), x2 = x1 + tam(1, 5); return k(2, `(${eksi(x1)}, ${eksi(a * x1 + b)}) ve (${eksi(x2)}, ${eksi(a * x2 + b)}) noktalarından geçen doğrunun eğimi kaçtır?`, a, `Eğim = y değişimi / x değişimi = ${eksi(a * (x2 - x1))} / ${x2 - x1} = ${eksi(a)}.`); },
      () => { const a = sifirsiz(-5, 5), b = tam(-9, 9), x1 = tam(-5, 0), x2 = x1 + tam(2, 7), u = a * x1 + b, v = a * x2 + b, yaz = (p, q) => `[${eksi(p)}, ${eksi(q)}]`; return sik(3, `g: [${eksi(x1)}, ${eksi(x2)}] → ℝ, g(x) = ${dogrusal(a, b)} fonksiyonunun görüntü kümesi hangisidir?`, yaz(Math.min(u, v), Math.max(u, v)), [yaz(x1, x2), yaz(Math.min(u, v) - 1, Math.max(u, v)), yaz(Math.min(u, v), Math.max(u, v) + 2), yaz(Math.min(u, v) - b - 1, Math.max(u, v) - b), yaz(Math.min(u, v) - 2, Math.max(u, v) + 1), yaz(Math.min(u, v) + 1, Math.max(u, v) + 3)], `g(${eksi(x1)}) = ${eksi(u)}, g(${eksi(x2)}) = ${eksi(v)}.`); },
      () => { const bas = 10 * tam(2, 6), ucret = tam(8, 25), x = tam(3, 30); return k(2, `Açılış ücreti ${bas} TL, km başına ${ucret} TL olan taksiyle ${x} km gidilirse kaç TL ödenir?`, bas + ucret * x, `f(x) = ${ucret}x + ${bas}; f(${x}) = ${bas + ucret * x}.`); }
    ], n)
  };

  // =====================================================================
  // m13 · Parçalı gösterim
  // =====================================================================
  const sekilParca = svg(190, "Parçalı fonksiyon: 100 GB'a kadar sabit ücret, sonrası artan ücret",
    ok(40, 160, 300, 160) + ok(40, 160, 40, 15) + cizgi(40, 110, 150, 110, "egri") + cizgi(150, 110, 280, 45, "egri2") + daire(150, 110, 5, "uc") +
    cizgi(150, 110, 150, 160) + yazi(150, 176, "100 GB") + yazi(285, 176, "veri") + yazi(22, 114, "200") + yazi(62, 20, "TL") + yazi(92, 100, "sabit") + yazi(225, 55, "artıyor"));

  const m13 = {
    id: "m13", ad: "Fonksiyonların Parçalı Gösterimi", sayfa: "112-119",
    anlatim: `
<p>Bazı durumlarda tek bir kural yetmez. Telefon faturası belli bir kotaya kadar sabit, sonrasında artar. Buzu ısıtırsan önce sıcaklık yükselir, erirken 0 °C'ta bekler, sonra yine yükselir. Böyle fonksiyonlara <b>parçalı gösterimli fonksiyon</b> denir: tanım kümesi parçalara ayrılır ve her parçanın <b>kendi kuralı</b> vardır.</p>
<h3>Nasıl okunur?</h3>
<p>f(x) = 2x + 1, x &lt; 3 ise<br>f(x) = 10 − x, x ≥ 3 ise</p>
<ol><li>Önce x'in <b>hangi aralığa</b> girdiğine bak.</li><li>Sonra yalnızca o satırın kuralını uygula.</li></ol>
<p>f(1) = 3 (ilk kural), f(3) = 7 (ikinci kural, çünkü eşitlik orada), f(8) = 2.</p>
<h3>Nasıl yazılır?</h3>
${ornek("İnternet ücreti", ["İlk 100 GB için sabit 200 TL.", "Aşan her GB için 0,5 TL.", "0 ≤ x ≤ 100 ise f(x) = 200", "x &gt; 100 ise f(x) = 200 + 0,5·(x − 100)", "f(80) = 200 TL, f(160) = 200 + 30 = 230 TL"])}
${sekilParca}
${ornek("Isıtılan buz", ["İlk 5 dakikada sıcaklık −20 °C'tan 0 °C'a çıkıyor.", "Dakikada 4 °C artıyor.", "0 ≤ t &lt; 5 için f(t) = 4(t − 5)", "f(0) = −20, f(3) = −8", "Erime sırasında sıcaklık sabittir: o parçada f(t) = 0."])}
<h3>Grafiği</h3>
<p>Her kuralın grafiğini yalnızca kendi aralığında çiz. Uç dahilse dolu nokta, değilse boş nokta koy. Bir x değerinde iki farklı nokta dolu olamaz (ek bilgi).</p>
<h3>Özellikleri okuma</h3>
<p>Artan, azalan ve sabit olduğu aralıklar parça parça incelenir. Fonksiyon bir aralıkta artıp başka aralıkta sabit kalabilir.</p>
${hatirla("Doğrusal fonksiyon", "Her parça çoğu zaman ax + b biçimindedir: a birim başına değişim, b sabit kısımdır.")}
${karistirma(["Sınır değeri hangi satırda eşitlik (≤, ≥) varsa o kurala girer.", "Aşım ücretinde x değil, <b>x − 100</b> ücretlendirilir.", "Parçaların hepsini aynı x için hesaplamazsın; tek satır seçilir.", "Parçalı fonksiyon birden çok fonksiyon değil, tek fonksiyondur."])}
${ozet(["Aralığa göre kural değişir.", "Önce aralık, sonra hesap.", "Grafikte her parça kendi aralığında.", "Fatura, tarife, ısınma eğrisi en tipik örnekler."])}`,
    basit: `<p><b>Sinema bileti</b> gibi düşün: 12 yaş altı 50 TL, diğerleri 90 TL. Fiyatı söylemeden önce yaşa bakarsın.</p>
<p>Parçalı fonksiyon da böyle: önce “x hangi kutuda?” diye sor, sonra o kutunun kuralını uygula.</p>`,
    maddeler: ["Parçalı fonksiyonu günlük bir örnekle anlattım", "Verilen x için doğru kuralı seçtim", "Sınır noktasının hangi kurala ait olduğunu söyledim", "Sözel bir tarifeyi cebirsel yazdım", "Grafikte dolu ve boş noktayı doğru kullandım"],
    sorular: [
      s(1, "Farklı aralıklarda farklı kuralı olan fonksiyon gösterimine ne denir?", "Parçalı gösterim | Sabit gösterim | Referans gösterim | Köklü gösterim", "Tanım kümesi parçalara ayrılır."),
      k(1, "x < 2 ise f(x) = x + 5; x ≥ 2 ise f(x) = 3x. f(0) kaçtır?", 5, "0 < 2: 0 + 5."),
      k(1, "x < 2 ise f(x) = x + 5; x ≥ 2 ise f(x) = 3x. f(2) kaçtır?", 6, "2 ≥ 2: 3·2."),
      k(1, "x < 2 ise f(x) = x + 5; x ≥ 2 ise f(x) = 3x. f(10) kaçtır?", 30, "10 ≥ 2: 3·10."),
      s(1, "Parçalı fonksiyonda f(a) bulunurken ilk yapılacak iş nedir?", "a'nın hangi aralıkta olduğuna bakmak | Bütün kuralları toplamak | En büyük kuralı seçmek | Grafiği silmek", "Aralık kuralı belirler."),
      k(1, "100 GB'a kadar 200 TL, aşan her GB 0,5 TL. 90 GB kullanan kaç TL öder?", 200, "Kota aşılmadı."),
      s(1, "Grafikte aralığa dahil olmayan uç nasıl gösterilir?", "İçi boş nokta | Dolu nokta | Kalın çizgi | Ok", "Boş nokta “dahil değil” demektir."),
      k(2, "100 GB'a kadar 200 TL, aşan her GB 0,5 TL. 180 GB kullanan kaç TL öder?", 240, "200 + 0,5·80 = 240."),
      s(2, "Bu tarifede x > 100 için kural hangisidir?", "200 + 0,5·(x − 100) | 200 + 0,5x | 0,5·(x − 100) | 200x + 0,5", "Yalnız aşan kısım ücretlendirilir."),
      k(2, "Aynı tarifede 215 TL ödeyen kişi kaç GB kullanmıştır?", 130, "15 / 0,5 = 30; 100 + 30."),
      s(2, "0 ≤ t < 5 için f(t) = 4(t − 5) (°C). Başlangıç sıcaklığı kaçtır?", "−20 °C | 20 °C | −5 °C | 0 °C", "f(0) = 4·(−5)."),
      s(2, "f(t) = 4(t − 5) parçasında sıcaklık dakikada kaç derece artar?", "4 | 5 | 20 | 1", "Eğim 4."),
      s(2, "Saf su erirken sıcaklık sabit kalıyorsa o aralıkta fonksiyon nasıldır?", "Sabit | Artan | Azalan | Bire bir", "Değer değişmiyor."),
      k(2, "x ≤ 0 ise f(x) = −x; x > 0 ise f(x) = 2x. f(−4) + f(4) kaçtır?", 12, "4 + 8."),
      s(2, "x < 1 ise f(x) = 4; x ≥ 1 ise f(x) = x + 3. Bu fonksiyon x < 1 için nasıldır?", "Sabit | Artan | Azalan | Tanımsız", "Hep 4."),
      k(2, "Otopark: ilk 2 saat 40 TL, sonraki her saat 15 TL. 5 saat kalan kaç TL öder?", 85, "40 + 3·15."),
      s(3, "x < 3 ise f(x) = 2x; x ≥ 3 ise f(x) = x + 1. f(f(2)) kaçtır?", "5 | 8 | 4 | 6", "f(2) = 4; f(4) = 5."),
      k(3, "x < 0 ise f(x) = x + 9; x ≥ 0 ise f(x) = x − 1. f(a) = 7 ve a negatif ise a kaçtır?", -2, "a + 9 = 7, a = −2."),
      s(3, "x ≤ 4 ise f(x) = x + 2; x > 4 ise f(x) = 10 − x. Fonksiyonun maksimum değeri kaçtır?", "6 | 10 | 4 | Yoktur", "x = 4'te 6; sonrası 6'dan küçük."),
      k(3, "x ≤ 2 ise f(x) = 3x + k; x > 2 ise f(x) = x + 8. İki parça x = 2'de birleşiyorsa k kaçtır?", 4, "6 + k = 10."),
      s(3, "x < 0 ise f(x) = −2x; x ≥ 0 ise f(x) = x. f(x) = 6 olan x değerleri hangileridir?", "−3 ve 6 | 3 ve 6 | −6 ve 3 | Yalnız 6", "−2x = 6 → −3; x = 6.")
    ],
    acik: [
      A("Günlük hayattan parçalı fonksiyonla anlatılabilecek bir tarife uydurup kurallarını yazınız.", ["Gerçekçi bir durum", "En az iki aralık", "Her aralık için doğru kural", "Sınır değerinin hangi kurala ait olduğu"]),
      A("Buzun ısıtılıp su buharına dönüşmesi neden tek bir doğrusal fonksiyonla ifade edilemez?", ["Artış hızının evrelerde farklı olması", "Hâl değişiminde sıcaklığın sabit kalması", "Her evre için ayrı kural", "Parçalı gösterime ihtiyaç"])
    ],
    kartlar: [["Aralığa göre kuralı değişen fonksiyon", "parçalı gösterimli fonksiyon"], ["Grafikte dolu nokta", "uç dahil"], ["Grafikte boş nokta", "uç dahil değil"], ["Kota aşım miktarı (kota 100, kullanım x)", "x − 100"], ["Değişmeyen parça", "sabit"], ["Parçalı fonksiyonda ilk adım", "aralığı bulmak"]],
    uret: n => uret("m13", [
      () => { const c = tam(-2, 5), a = tam(2, 5), b = tam(1, 9), d = tam(5, 20), x = c + tam(-5, 5), r = x < c ? a * x + b : d - x; return k(2, `x < ${eksi(c)} ise f(x) = ${dogrusal(a, b)}; x ≥ ${eksi(c)} ise f(x) = ${d} − x. f(${eksi(x)}) kaçtır?`, r, `${eksi(x)} ${x < c ? "<" : "≥"} ${eksi(c)}, ${x < c ? "birinci" : "ikinci"} kural: ${eksi(r)}.`); },
      () => { const kota = 10 * tam(2, 9), sabit = 10 * tam(10, 30), birim = tam(2, 8), x = kota + tam(-10, 30); return k(2, `${kota} birime kadar ${sabit} TL, aşan her birim ${birim} TL. ${x} birim kullanan kaç TL öder?`, x <= kota ? sabit : sabit + birim * (x - kota), x <= kota ? "Kota aşılmadı, sabit ücret." : `${sabit} + ${birim}·${x - kota} = ${sabit + birim * (x - kota)}.`); },
      () => { const ilk = tam(2, 4), p = 10 * tam(3, 9), q = tam(10, 30), t = ilk + tam(1, 7); return k(2, `İlk ${ilk} saati ${p} TL, sonraki her saati ${q} TL olan otoparkta ${t} saat kalan kaç TL öder?`, p + q * (t - ilk), `${p} + ${t - ilk}·${q} = ${p + q * (t - ilk)}.`); }
    ], n)
  };

  // =====================================================================
  // m14 · Mutlak değer fonksiyonu
  // =====================================================================
  const m14 = {
    id: "m14", ad: "Mutlak Değer Fonksiyonu: |x| ve |ax + b|", sayfa: "120-127",
    anlatim: `
<p>Mutlak değer <b>uzaklıktır</b>; uzaklık eksi olmaz. Deniz seviyesinin 3 m altı da 3 m üstü de seviyeye 3 m uzaktır. <b>g(x) = |x|</b> her sayıyı sıfıra uzaklığıyla eşler.</p>
<h3>Parçalı gösterim</h3>
<p>x ≥ 0 ise |x| = x<br>x &lt; 0 ise |x| = −x</p>
<p>Yani grafik iki doğru parçasından oluşur ve <b>V</b> biçimindedir.</p>
${sekilMutlak}
<h3>|x| ile −|x|</h3>
${tablo([["Özellik", "g(x) = |x|", "h(x) = −|x|"], ["Tanım kümesi", "ℝ", "ℝ"], ["Görüntü kümesi", "[0, ∞)", "(−∞, 0]"], ["Sıfır", "0", "0"], ["İşaret (x ≠ 0)", "+", "−"], ["Azalan", "(−∞, 0]", "[0, ∞)"], ["Artan", "[0, ∞)", "(−∞, 0]"], ["Minimum / maksimum", "min 0, maks yok", "maks 0, min yok"], ["Bire bir", "değil", "değil"]])}
<h3>|ax + b| nasıl çizilir?</h3>
<ol><li>Önce y = ax + b doğrusunu çiz.</li><li>x ekseninin <b>altında kalan kısmı yukarı katla</b> (x eksenine göre yansıt).</li><li>−|ax + b| istenirse bu V'yi x eksenine göre ters çevir.</li></ol>
<p>Köşe noktası, içini sıfır yapan yerdir: <b>x = −b/a</b>.</p>
<h3>|ax + b| özellikleri (a ≠ 0)</h3>
<ul><li>Görüntü kümesi [0, ∞); minimum 0, maksimum yok.</li><li>x ≤ −b/a için azalan, x ≥ −b/a için artan.</li><li>Bire bir değildir: köşenin iki yanında aynı değerler çıkar.</li></ul>
${ornek("g(x) = |2x − 6|", ["İç sıfır: 2x − 6 = 0 → x = 3", "x ≥ 3 ise g(x) = 2x − 6", "x &lt; 3 ise g(x) = −2x + 6", "g(1) = 4 ve g(5) = 4: aynı sonuç, bire bir değil"])}
${ornek("Sıcaklık sapması: g(x) = |x − 20|, x ∈ [16, 24]", ["x ölçülen sıcaklık, g(x) ortalamadan (20 °C) sapma.", "Minimum 0: x = 20'de.", "Maksimum 4: x = 16 ve x = 24'te.", "Görüntü kümesi [0, 4]"])}
${karistirma(["|x| = x her zaman doğru değil: x negatifse |x| = −x (yani pozitif).", "|x − 5|'in köşesi −5 değil <b>5</b>'tedir.", "−|x| negatif ya da sıfırdır; |−x| ise negatif olamaz.", "Görüntü kümesi [0, ∞) iken 0 dahildir."])}
${ozet(["|x|: sıfıra uzaklık, grafiği V.", "|ax + b|: doğrunun alttaki kısmını yukarı katla.", "Köşe x = −b/a.", "Mutlak değer fonksiyonu bire bir değildir."])}`,
    basit: `<p>Mutlak değeri <b>adım sayar</b> gibi düşün: evden 5 adım sola da gitsen 5 adım sağa da gitsen eve uzaklığın 5'tir. Eksi adım diye bir uzaklık yok.</p>
<p>Grafikte bunu kâğıdı x ekseninden katlamak gibi yap: aşağıda kalan her şey yukarı çıkar, V oluşur.</p>`,
    maddeler: ["|x|'i uzaklık olarak açıkladım", "|x|'in parçalı gösterimini yazdım", "|x| ve −|x| grafiklerini çizdim", "|ax + b| grafiğini doğrudan yansıtarak çizdim", "Artan ve azalan aralıkları söyledim", "Neden bire bir olmadığını örnekle gösterdim"],
    sorular: [
      k(1, "|−8| kaçtır?", 8, "Uzaklık 8."),
      s(1, "g(x) = |x| grafiğinin şekli nasıldır?", "V biçiminde | Tek doğru | Yatay doğru | Ters V", "İki doğru parçası köşede birleşir."),
      s(1, "g(x) = |x| fonksiyonunun görüntü kümesi hangisidir?", "[0, ∞) | ℝ | (−∞, 0] | (0, ∞)", "Sonuç negatif olamaz, 0 olabilir."),
      s(1, "x < 0 ise |x| neye eşittir?", "−x | x | 0 | 1/x", "Negatif sayının eksilisi pozitiftir."),
      s(1, "h(x) = −|x| fonksiyonunun maksimum değeri kaçtır?", "0 | 1 | Yoktur | −1", "En yüksek nokta (0, 0)."),
      k(1, "g(x) = |x − 7| ise g(2) kaçtır?", 5, "|2 − 7| = 5."),
      s(1, "g(x) = |x| hangi aralıkta azalandır?", "(−∞, 0] | [0, ∞) | ℝ | Hiçbir aralıkta", "Sol kol aşağı iner."),
      s(2, "g(x) = |x − 4| grafiğinin köşe noktası hangisidir?", "(4, 0) | (−4, 0) | (0, 4) | (0, −4)", "İçi x = 4'te sıfır."),
      k(2, "g(x) = |3x + 12| fonksiyonunun sıfırı kaçtır?", -4, "3x + 12 = 0."),
      s(2, "g(x) = |2x − 6| hangi aralıkta artandır?", "[3, ∞) | (−∞, 3] | [6, ∞) | [−3, ∞)", "Köşe x = 3."),
      s(2, "x ≥ 5 için |x − 5| neye eşittir?", "x − 5 | 5 − x | x + 5 | −x − 5", "İç negatif değil."),
      s(2, "x < 2 için |x − 2| neye eşittir?", "2 − x | x − 2 | x + 2 | −x − 2", "İç negatif, işareti değişir."),
      s(2, "g(x) = |x| neden bire bir değildir?", "3 ve −3 aynı değeri verir | Sıfırı yoktur | Azalandır | Tanım kümesi ℝ değildir", "g(3) = g(−3) = 3."),
      k(2, "g(x) = |x − 1| ise g(−4) + g(6) kaçtır?", 10, "5 + 5."),
      s(2, "g(x) = |x + 2| grafiği y eksenini hangi noktada keser?", "(0, 2) | (0, −2) | (2, 0) | (−2, 0)", "g(0) = 2."),
      s(2, "h(x) = −|x − 3| fonksiyonunun görüntü kümesi hangisidir?", "(−∞, 0] | [0, ∞) | (−∞, 3] | ℝ", "Ters V, tepesi 0."),
      k(3, "g: [16, 24] → ℝ, g(x) = |x − 20| fonksiyonunun maksimum değeri kaçtır?", 4, "Uçlarda 4."),
      s(3, "g: [−1, 5] → ℝ, g(x) = |x − 2| fonksiyonunun görüntü kümesi hangisidir?", "[0, 3] | [3, 3] | [−3, 3] | [0, 5]", "g(−1) = 3, g(2) = 0, g(5) = 3."),
      k(3, "|x − 6| = 0 ve g(x) = |2x − k| fonksiyonunun sıfırı aynı ise k kaçtır?", 12, "x = 6 → 12 − k = 0."),
      s(3, "g(x) = |x + b| grafiğinin köşesi (7, 0) ise b kaçtır?", "−7 | 7 | 0 | 14", "7 + b = 0."),
      k(3, "|x − 5| = 8 eşitliğini sağlayan x değerlerinin toplamı kaçtır?", 10, "x = 13 ve x = −3; toplam 10.")
    ],
    acik: [
      A("g(x) = |2x − 4| fonksiyonunun grafiğini y = 2x − 4 doğrusundan yararlanarak nasıl çizersiniz?", ["Doğruyu çizme", "x ekseni altını yukarı yansıtma", "Köşenin (2, 0) olduğunu bulma", "Parçalı gösterimi yazma"]),
      A("|x| ile −|x| fonksiyonlarının benzer ve farklı yönlerini yazınız.", ["İkisinin de sıfırı 0 ve bire bir değil", "Görüntü kümeleri farkı", "Minimum-maksimum farkı", "Artan-azalan aralıklarının yer değiştirmesi"])
    ],
    kartlar: [["|x| neyi ölçer?", "sıfıra uzaklığı"], ["x < 0 iken |x|", "−x"], ["|x| grafiği", "V biçimi"], ["−|x| grafiği", "ters V biçimi"], ["|x|'in görüntü kümesi", "[0, ∞)"], ["−|x|'in görüntü kümesi", "(−∞, 0]"], ["|ax + b|'nin köşe apsisi", "−b/a"], ["Altta kalan kısmı yukarı alma", "x eksenine göre yansıma"]],
    uret: n => uret("m14", [
      () => { const b = sifirsiz(-9, 9), x = tam(-9, 9); return k(1, `g(x) = |${icAbs(b)}| ise g(${eksi(x)}) kaçtır?`, Math.abs(x + b), `|${eksi(x)} + (${eksi(b)})| = ${Math.abs(x + b)}.`); },
      () => { const a = tam(2, 6), kok = sifirsiz(-8, 8), b = -a * kok, yon = tam(0, 1); return sik(2, `g(x) = |${dogrusal(a, b)}| hangi aralıkta ${yon ? "artandır" : "azalandır"}?`, yon ? `[${eksi(kok)}, ∞)` : `(−∞, ${eksi(kok)}]`, [yon ? `(−∞, ${eksi(kok)}]` : `[${eksi(kok)}, ∞)`, `[${eksi(-kok)}, ∞)`, `(−∞, ${eksi(-kok)}]`, `[${eksi(b)}, ∞)`], `Köşe x = ${eksi(kok)}.`); },
      () => { const c = tam(-6, 6), l = tam(1, 6), r = tam(1, 6); return k(3, `g: [${eksi(c - l)}, ${eksi(c + r)}] → ℝ, g(x) = |${icAbs(-c)}| fonksiyonunun maksimum değeri kaçtır?`, Math.max(l, r), `Uçlardaki değerler ${l} ve ${r}; büyüğü alınır.`); }
    ], n)
  };

  // =====================================================================
  // m15 · ±|ax + b| ± c
  // =====================================================================
  const m15 = {
    id: "m15", ad: "Mutlak Değer Fonksiyonlarında Öteleme: ±|ax + b| ± c", sayfa: "128-135",
    anlatim: `
<p>Bir önceki konuda V şeklini öğrendik. Şimdi bu V'yi <b>yukarı aşağı taşıyoruz</b>. Dışarıdaki c, grafiği y ekseni boyunca öteler.</p>
<ul><li><b>|ax + b| + c</b> (c &gt; 0): c birim yukarı</li><li><b>|ax + b| − c</b>: c birim aşağı</li><li>Başında eksi varsa V ters döner: <b>−|ax + b| + c</b></li></ul>
<h3>Çizim sırası</h3>
<ol><li>y = ax + b doğrusu</li><li>Alttaki kısmı yukarı katla: |ax + b|</li><li>Baştaki eksi varsa ters çevir</li><li>En son c kadar yukarı ya da aşağı ötele</li></ol>
${sekilVKaydir}
<h3>Tepe (köşe) noktası</h3>
<p>İçini sıfır yap: x = −b/a. y değeri dışarıdaki sayıdır. <b>|x − 2| − 3</b> için köşe <b>(2, −3)</b>.</p>
<h3>Özellikler</h3>
${tablo([["Özellik", "|ax + b| + k", "−|ax + b| + k"], ["Görüntü kümesi", "[k, ∞)", "(−∞, k]"], ["Uç değer", "minimum k", "maksimum k"], ["Köşenin solu", "azalan", "artan"], ["Köşenin sağı", "artan", "azalan"], ["Bire bir", "değil", "değil"]])}
<p>Buradaki k, +c ya da −c olabilir.</p>
<h3>Kaç sıfırı var?</h3>
<ul><li>|ax + b| + k'de: k &gt; 0 → sıfır yok, k = 0 → bir sıfır, k &lt; 0 → iki sıfır.</li><li>−|ax + b| + k'de: k &gt; 0 → iki sıfır, k = 0 → bir sıfır, k &lt; 0 → sıfır yok.</li></ul>
${ornek("g(x) = |x − 2| − 3", ["Köşe (2, −3), görüntü kümesi [−3, ∞)", "|x − 2| = 3 → x = 5 ya da x = −1", "−1 ile 5 arasında negatif, dışında pozitif", "(−∞, 2] azalan, [2, ∞) artan"])}
${ornek("Parçalı yazalım: g(x) = |x − 2| − 3", ["x ≥ 2: x − 2 − 3 = x − 5", "x &lt; 2: −x + 2 − 3 = −x − 1"])}
${ornek("h: (0, 8) → ℝ, h(x) = |2x − 5| + 3", ["Köşe x = 5/2, değer 3 (minimum).", "x 0'a yaklaşırken h 8'e, 8'e yaklaşırken 14'e yaklaşır.", "Uçlar dahil olmadığından görüntü kümesi [3, 14)", "(0, 5/2] azalan, [5/2, 8) artan"])}
${karistirma(["İçerideki sayı yatay konumu, dışarıdaki sayı dikey konumu belirler.", "|x + 4|'ün köşesi x = <b>−4</b>'tedir.", "−|x| + 5'in <b>maksimumu</b> 5'tir, minimumu yoktur.", "|x − 1| + 2 asla 0 olmaz, sıfırı yoktur."])}
${ozet(["Köşe: (−b/a, k).", "Artı V: [k, ∞); ters V: (−∞, k].", "c yukarı/aşağı öteler.", "Sıfır sayısı V'nin x eksenini kaç kez kestiğidir."])}`,
    basit: `<p>V harfini bir <b>askı</b> gibi düşün. İçerideki sayı askıyı sağa sola, dışarıdaki sayı yukarı aşağı taşır. Baştaki eksi askıyı baş aşağı çevirir.</p>
<p>Askının ucu (köşe) nerede? İçini sıfır yapan x'te, dışarıdaki sayının yüksekliğinde.</p>`,
    maddeler: ["Köşe noktasını buldum", "+c ve −c ötelemelerini anlattım", "Baştaki eksinin etkisini anlattım", "Görüntü kümesini yazdım", "Sıfır sayısını grafikten açıkladım", "Parçalı gösterime çevirdim"],
    sorular: [
      s(1, "y = |x| + 4 grafiği, y = |x| grafiğinin nasıl ötelenmişidir?", "4 birim yukarı | 4 birim aşağı | 4 birim sağa | 4 birim sola", "Dışarıdaki +4 yukarı taşır."),
      s(1, "g(x) = |x − 1| + 5 grafiğinin köşe noktası hangisidir?", "(1, 5) | (−1, 5) | (5, 1) | (1, −5)", "İç x = 1'de sıfır, değer 5."),
      k(1, "g(x) = |x| − 6 fonksiyonunun minimum değeri kaçtır?", -6, "|x| en az 0."),
      k(1, "g(x) = |x − 3| + 2 ise g(0) kaçtır?", 5, "3 + 2."),
      s(1, "y = −|x| + 2 grafiğinin şekli nasıldır?", "Ters V | V | Yatay doğru | Eğik doğru", "Baştaki eksi ters çevirir."),
      s(1, "g(x) = |x| + 3 fonksiyonunun görüntü kümesi hangisidir?", "[3, ∞) | [0, ∞) | (−∞, 3] | ℝ", "En küçük değer 3."),
      s(2, "h(x) = −|x + 2| + 7 fonksiyonunun maksimum değeri kaçtır?", "7 | −2 | 2 | Yoktur", "Ters V'nin tepesi 7."),
      s(2, "h(x) = −|x + 2| + 7 grafiğinin köşesi hangisidir?", "(−2, 7) | (2, 7) | (7, −2) | (−2, −7)", "İç x = −2'de sıfır."),
      s(2, "g(x) = |x − 4| + 1 fonksiyonunun kaç sıfırı vardır?", "0 | 1 | 2 | 4", "Değer en az 1."),
      s(2, "g(x) = |x| − 5 fonksiyonunun sıfırları hangileridir?", "−5 ve 5 | Yalnız 5 | 0 ve 5 | Sıfırı yoktur", "|x| = 5."),
      k(2, "g(x) = |x − 2| − 3 fonksiyonunun sıfırlarının toplamı kaçtır?", 4, "5 + (−1)."),
      s(2, "g(x) = |x − 2| − 3 hangi aralıkta azalandır?", "(−∞, 2] | [2, ∞) | (−∞, −3] | [−1, 5]", "Köşenin solu."),
      s(2, "g(x) = −|x − 6| hangi aralıkta artandır?", "(−∞, 6] | [6, ∞) | (−∞, −6] | [0, ∞)", "Ters V sol tarafta yükselir."),
      s(2, "x ≥ 3 için g(x) = |x − 3| + 4 neye eşittir?", "x + 1 | x − 7 | 7 − x | x + 7", "x − 3 + 4."),
      s(2, "x < 3 için g(x) = |x − 3| + 4 neye eşittir?", "7 − x | x + 1 | x − 7 | 1 − x", "−x + 3 + 4."),
      k(2, "g(x) = |2x − 8| + 9 fonksiyonu en küçük değerini x kaçta alır?", 4, "2x − 8 = 0."),
      s(3, "h: (0, 8) → ℝ, h(x) = |2x − 5| + 3 fonksiyonunun görüntü kümesi hangisidir?", "[3, 14) | (8, 14) | [0, 14] | (3, 8)", "Minimum 3 (x = 5/2), x = 8'e yaklaşırken 14."),
      s(3, "g(x) = |x + a| + b grafiğinin köşesi (3, −2) ise a + b kaçtır?", "−5 | 1 | 5 | −1", "a = −3, b = −2."),
      k(3, "g(x) = |x − 5| + c fonksiyonunda g(1) = 10 ise c kaçtır?", 6, "4 + c = 10."),
      s(3, "g(x) = |x − 1| + k fonksiyonunun iki farklı sıfırı olması için hangisi gerekir?", "k < 0 | k > 0 | k = 0 | k = 1", "V'nin köşesi x ekseninin altında olmalı."),
      k(3, "g(x) = |1 − 2x| − 3 fonksiyonunun sıfırlarının toplamı kaçtır?", 1, "1 − 2x = 3 → −1; 1 − 2x = −3 → 2.")
    ],
    acik: [
      A("g(x) = |1 − 2x| − 3 fonksiyonunun görüntü kümesini, sıfırlarını, artan-azalan aralıklarını bulunuz.", ["Görüntü kümesi [−3, ∞)", "Sıfırlar −1 ve 2", "(−∞, 1/2] azalan, [1/2, ∞) artan", "Minimum −3 (x = 1/2)"]),
      A("−|x − 4| + 2 grafiğini y = x − 4 doğrusundan başlayarak adım adım nasıl elde edersiniz?", ["Doğruyu çizme", "Mutlak değer için alt kısmı yansıtma", "x eksenine göre ters çevirme", "2 birim yukarı öteleme ve köşe (4, 2)"])
    ],
    kartlar: [["|ax + b| + k'nin görüntü kümesi", "[k, ∞)"], ["−|ax + b| + k'nin görüntü kümesi", "(−∞, k]"], ["Dışarıdaki +c", "yukarı öteler"], ["Dışarıdaki −c", "aşağı öteler"], ["Baştaki eksi", "V'yi ters çevirir"], ["|x − 2| − 3'ün köşesi", "(2, −3)"], ["|x| + 1'in sıfır sayısı", "0"], ["|x| − 1'in sıfır sayısı", "2"]],
    uret: n => uret("m15", [
      () => { const p = sifirsiz(-6, 6), c = sifirsiz(-9, 9), ters = tam(0, 1), ic = icAbs(-p), f = `${ters ? "−" : ""}|${ic}| ${c > 0 ? "+" : "−"} ${Math.abs(c)}`, yaz = (a, b) => `(${eksi(a)}, ${eksi(b)})`; return sik(2, `g(x) = ${f} grafiğinin köşe noktası hangisidir?`, yaz(p, c), [yaz(-p, c), yaz(p, -c), yaz(c, p), yaz(-p, -c)], `İç x = ${eksi(p)}'de sıfır, o noktada değer ${eksi(c)}.`); },
      () => { const p = sifirsiz(-6, 6), c = tam(1, 8); return k(3, `g(x) = |${icAbs(-p)}| − ${c} fonksiyonunun sıfırlarının toplamı kaçtır?`, 2 * p, `Sıfırlar ${eksi(p - c)} ve ${eksi(p + c)}.`); },
      () => { const p = tam(-6, 6), c = tam(-9, 9), x = tam(-9, 9), r = Math.abs(x - p) + c; return k(1, `g(x) = |${icAbs(-p)}| ${c < 0 ? "−" : "+"} ${Math.abs(c)} ise g(${eksi(x)}) kaçtır?`, r, `${Math.abs(x - p)} ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${eksi(r)}.`); }
    ], n)
  };

  // =====================================================================
  // m16 · Doğrusal denklem ve eşitsizlik problemleri
  // =====================================================================
  const m16 = {
    id: "m16", ad: "Doğrusal Denklem ve Eşitsizlik Problemleri", sayfa: "136-150",
    anlatim: `
<p>“Kaçıncı ayda bitki 40 cm olur?” bir <b>denklem</b> sorusudur. “Hangi aylarda 52 cm'nin altındadır?” bir <b>eşitsizlik</b> sorusudur. İkisini de doğrusal fonksiyonla kurarız.</p>
<h3>Denklemin kökü = fonksiyonun sıfırı</h3>
<p>ax + b = 0 denkleminin kökü, f(x) = ax + b fonksiyonunun sıfırıdır; grafiğin x eksenini kestiği yerdir. f(x) = g(x) denkleminin kökü ise iki doğrunun <b>kesiştiği noktanın x değeridir</b>.</p>
${sekilKesisim}
<h3>Eşitsizlik çözme</h3>
<ul><li>Her iki tarafa aynı sayıyı ekleyip çıkarabilirsin.</li><li>Pozitif sayıyla çarpıp bölersen yön aynı kalır.</li><li><b>Negatif sayıyla çarpıp bölersen yön değişir.</b></li></ul>
<p>Örnek: −2x + 6 &gt; 0 → −2x &gt; −6 → <b>x &lt; 3</b>.</p>
<h3>Problem çözme adımları</h3>
<ol><li>Bilinmeyeni seç (x neyi gösteriyor?).</li><li>Fonksiyonu kur: sabit kısım + birim başına değişim · x.</li><li>“Eşit” diyorsa denklem; “az, çok, en az, en fazla” diyorsa eşitsizlik yaz.</li><li>Çöz ve sonucu probleme göre yorumla (kişi, adet tam sayı olmalı; süre negatif olamaz).</li></ol>
${ornek("Bitki: başta 22 cm, ayda 6 cm uzuyor", ["f(x) = 22 + 6x", "40 cm: 22 + 6x = 40 → x = 3. ay", "52 cm'den kısa: 22 + 6x &lt; 52 → x &lt; 5, yani [0, 5)"])}
${ornek("Isıtma sistemi seçimi", ["Güneş: g(x) = 57 000 + 1600x", "Elektrik: e(x) = 21 000 + 5200x", "Eşit olduğu yıl: 36 000 = 3600x → x = 10 (73 000 TL)", "10 yıldan az kullanılırsa elektrik, fazla kullanılırsa güneş ucuz."])}
${ornek("Bot fabrikası: kurulum 300 000, maliyet 1300, satış 2500 TL", ["Maliyet m(x) = 300 000 + 1300x, gelir g(x) = 2500x", "Başa baş: 1200x = 300 000 → x = 250", "Kâr için g(x) &gt; m(x) → x &gt; 250, <b>en az 251</b> bot"])}
${ornek("İki depo: f(x) = 38,4 − 1,2x ve g(x) = 30,4 − 0,8x (x: saat)", ["Başlangıç: 38,4 L ve 30,4 L", "Boşalma: f için x = 32, g için x = 38", "Eşitlenme: x = 20, kalan 14,4 L", "20 &lt; x ≤ 32 aralığında birinci depoda daha az su var."])}
${karistirma(["Negatif sayıyla bölünce eşitsizliği çevirmeyi unutma.", "“En az” ≥, “en fazla” ≤, “aşmaz” ≤ demektir.", "x &gt; 250 bulunduysa adet sorusunda cevap 251'dir.", "“Fazladan” ücret yoksa sabit kısım yalnız bir kez eklenir."])}
${ozet(["Kök = sıfır = x eksenini kesme yeri.", "İki durumun eşitliği = doğruların kesişimi.", "Negatifle çarpma/bölme yön değiştirir.", "Sonucu her zaman problemin şartlarıyla kontrol et."])}`,
    basit: `<p>İki <b>spor salonu</b> düşün: biri pahalı kayıt + ucuz aylık, öteki ucuz kayıt + pahalı aylık. “Kaçıncı ayda aynı parayı ödemiş olurum?” = denklem. “Hangisi ne zaman ucuz?” = eşitsizlik.</p>
<p>Önce iki hesabı yaz, sonra eşitle. Eşitlik noktasının öncesi ve sonrasında kazanan değişir.</p>`,
    maddeler: ["Denklem kökü ile fonksiyon sıfırı ilişkisini anlattım", "Sözel problemden fonksiyon kurdum", "Eşitsizlikte yön değiştirme kuralını söyledim", "İki seçeneğin eşitlendiği noktayı buldum", "Grafikte kesişim noktasını yorumladım", "Sonucu probleme göre kontrol ettim"],
    sorular: [
      k(1, "3x − 12 = 0 denkleminin kökü kaçtır?", 4, "3x = 12."),
      k(1, "5x + 3 = 2x + 18 ise x kaçtır?", 5, "3x = 15."),
      s(1, "x + 7 > 10 eşitsizliğinin çözüm aralığı hangisidir?", "(3, ∞) | [3, ∞) | (−∞, 3) | (17, ∞)", "x > 3."),
      s(1, "−x < 4 eşitsizliği hangisine denktir?", "x > −4 | x < −4 | x > 4 | x < 4", "−1 ile çarpınca yön değişir."),
      s(1, "f(x) = g(x) denkleminin kökü grafikte neye karşılık gelir?", "Doğruların kesişim noktasının apsisine | f'nin y eksenini kestiği noktaya | g'nin eğimine | Başlangıç noktasına", "Kesişimde iki değer eşittir."),
      k(1, "Boyu 22 cm olan bitki ayda 6 cm uzuyor. Kaçıncı ayda 40 cm olur?", 3, "22 + 6x = 40."),
      s(1, "“En fazla 40 kişi” ifadesi hangisiyle yazılır?", "x ≤ 40 | x ≥ 40 | x < 40 | x = 40", "40 dahildir."),
      s(2, "2x − 6 ≤ 0 eşitsizliğinin çözüm aralığı hangisidir?", "(−∞, 3] | [3, ∞) | (−∞, 3) | (−∞, 6]", "x ≤ 3."),
      s(2, "−3x + 9 ≥ 0 eşitsizliğinin çözüm aralığı hangisidir?", "(−∞, 3] | [3, ∞) | (−∞, −3] | [−3, ∞)", "−3x ≥ −9 → x ≤ 3."),
      k(2, "Kurulum 1500, aylık 200 TL olan M ile kurulum 600, aylık 250 TL olan N programı kaç ayda eşit ödemeye gelir?", 18, "900 = 50x."),
      s(2, "Bu M ve N programları 12 ay kullanılacaksa hangisi ucuzdur?", "N, 3600 TL | M, 3900 TL | İkisi eşittir | M, 3600 TL", "M = 3900, N = 3600."),
      k(2, "Asansör en çok 720 kg taşıyor. 80 kg'lık bir yetişkinle, 30'ar kg'lık en çok kaç çocuk binebilir?", 21, "30x ≤ 640 → x ≤ 21,33."),
      k(2, "57 000 + 1600x = 21 000 + 5200x denkleminin kökü kaçtır?", 10, "36 000 = 3600x."),
      s(2, "f(t) = 120 − 0,8t (L, dk) depodaki su. Su kaç dakikada biter?", "150 | 96 | 120 | 100", "120 / 0,8 = 150."),
      s(2, "Fadime f(t) = 70t, Derya d(t) = 90t − 360 (m, dk). Derya kaç dakika sonra yola çıkmıştır?", "4 | 12 | 6 | 18", "d(t) = 0 → t = 4."),
      k(2, "f(t) = 70t ve d(t) = 90t − 360 ise Derya, Fadime'ye evden kaç metre uzakta yetişir?", 1260, "20t = 360 → t = 18; 70·18."),
      k(3, "Kurulum 300 000 TL, birim maliyet 1300 TL, satış 2500 TL. Kâr için en az kaç ürün satılmalıdır?", 251, "250'de başa baş."),
      s(3, "Gecelik 8000 TL, sabit yol gideri 2000 TL, bütçe 35 000 TL ise en fazla kaç gece kalınır?", "4 | 5 | 3 | 6", "8000x ≤ 33 000 → x ≤ 4,125."),
      k(3, "A aracı 1 200 000 TL, yılda 12 000 TL; B aracı 1 320 000 TL, yılda 20 000 TL değer kaybediyor. Kaç yıl sonra değerleri eşitlenir?", 15, "8000x = 120 000."),
      s(3, "A firması 2000 TL + km başı 3 TL, B firması 1500 TL + km başı 5 TL alıyor. A hangi durumda daha ucuzdur?", "250 km'den fazla yolda | 250 km'den az yolda | 500 km'den fazla yolda | Hiçbir zaman", "2000 + 3x < 1500 + 5x → x > 250."),
      s(3, "−5 < 2x − 1 ≤ 7 eşitsizliğinin çözüm aralığı hangisidir?", "(−2, 4] | [−2, 4) | (−3, 3] | (−4, 8]", "−4 < 2x ≤ 8.")
    ],
    acik: [
      A("İki farklı internet paketinden (sabit ücret + GB ücreti) hangisinin ne zaman ucuz olduğunu bir örnek uydurup çözünüz.", ["İki fonksiyonu yazma", "Eşitleme denklemi", "Eşitsizlikle ucuz olan aralık", "Sonucu sözle yorumlama"]),
      A("−2x + 8 ≥ 0 eşitsizliğini hem cebirsel olarak hem grafik üzerinde açıklayınız.", ["−2'ye bölünce yön değişmesi", "Çözüm (−∞, 4]", "f(x) = −2x + 8'in sıfırının 4 olması", "Grafiğin x ekseninde ve üstünde kaldığı kısım"])
    ],
    kartlar: [["ax + b = 0'ın kökü", "f'nin sıfırı"], ["f(x) = g(x)'in kökü", "kesişimin apsisi"], ["Negatif sayıyla bölünce", "eşitsizlik yön değiştirir"], ["en az", "≥"], ["en fazla", "≤"], ["Gelir = maliyet noktası", "başa baş"], ["Kâr şartı", "gelir > maliyet"], ["mx + n = 0 (m ≠ 0) çözümü", "x = −n/m"]],
    uret: n => uret("m16", [
      () => { const x = tam(-8, 12), a = tam(3, 9), c = tam(1, a - 1), b = tam(-15, 15), d = (a - c) * x + b; return k(2, `${dogrusal(a, b)} = ${dogrusal(c, d)} denkleminin kökü kaçtır?`, x, `${a - c}x = ${eksi(d - b)} → x = ${eksi(x)}.`); },
      () => { const a = -tam(2, 6), x = sifirsiz(-8, 8), kucuk = tam(0, 1), b = -a * x, isaret = kucuk ? "<" : ">"; const dogru = kucuk ? `(${eksi(x)}, ∞)` : `(−∞, ${eksi(x)})`; return sik(2, `${dogrusal(a, b)} ${isaret} 0 eşitsizliğinin çözüm aralığı hangisidir?`, dogru, [kucuk ? `(−∞, ${eksi(x)})` : `(${eksi(x)}, ∞)`, `(${eksi(-x)}, ∞)`, `(−∞, ${eksi(-x)})`, `[${eksi(x)}, ∞)`], `Sıfır ${eksi(x)}; negatif sayıya bölünce yön değişir.`); },
      () => { const ay = tam(3, 24), fark = 10 * tam(2, 9), m = 10 * tam(10, 30), sabit = 100 * tam(2, 9); return k(3, `A: ${sabit + fark * ay} TL kayıt + aylık ${m} TL. B: ${sabit} TL kayıt + aylık ${m + fark} TL. Kaç ay sonunda toplamlar eşit olur?`, ay, `Fark ${fark * ay} TL, ayda ${fark} TL kapanır: ${ay} ay.`); },
      () => { const birim = tam(2, 9) * 100, kar = tam(2, 9) * 100, adet = tam(20, 200); return k(3, `Sabit gideri ${kar * adet} TL, birim maliyeti ${birim} TL, satış fiyatı ${birim + kar} TL olan üründe kâra geçmek için en az kaç adet satılmalıdır?`, adet + 1, `${adet} adette başa baş; ${adet + 1}. adette kâr başlar.`); }
    ], n)
  };

  // =====================================================================
  // m17 · Mutlak değerli denklem ve eşitsizlik problemleri
  // =====================================================================
  const sekilTolerans = svg(120, "|x − 1350| ≤ 50: tahmin 1300 ile 1400 arasında olmalı",
    cizgi(20, 60, 300, 60) + cizgi(80, 60, 240, 60, "egri") + daire(80, 60, 6, "uc") + daire(160, 60, 5, "o") + daire(240, 60, 6, "uc") +
    yazi(80, 86, "1300") + yazi(160, 86, "1350") + yazi(240, 86, "1400") + yazi(120, 45, "50") + yazi(200, 45, "50") + yazi(160, 112, "aralık dışı: |x − 1350| > 50"));

  const m17 = {
    id: "m17", ad: "Mutlak Değerli Denklem ve Eşitsizlik Problemleri", sayfa: "151-160",
    anlatim: `
<p>Fabrikada bir rulmanın çapı 60 mm olmalı ama en çok 0,05 mm hata kabul ediliyor. Buna <b>tolerans</b> denir. “Hata en fazla şu kadar” cümlesi mutlak değerli eşitsizliktir: <b>|x − 60| ≤ 0,05</b>.</p>
<h3>Temel kalıplar (d &gt; 0)</h3>
${tablo([["İfade", "Anlamı", "Çözüm"], ["|x − a| = d", "a'ya uzaklık tam d", "x = a − d ya da a + d"], ["|x − a| ≤ d", "uzaklık en fazla d", "[a − d, a + d]"], ["|x − a| < d", "uzaklık d'den az", "(a − d, a + d)"], ["|x − a| ≥ d", "uzaklık en az d", "(−∞, a − d] ∪ [a + d, ∞)"], ["|x − a| > d", "uzaklık d'den fazla", "(−∞, a − d) ∪ (a + d, ∞)"]])}
<p>d negatifse: |…| = d ve |…| ≤ d için çözüm yoktur; |…| ≥ d her x için doğrudur.</p>
<h3>Tahmin oyunu</h3>
<p>Gerçek kütle 1350 g, en fazla 50 g yanılma serbest.</p>
${sekilTolerans}
<ul><li>Kazanan tahmin: |x − 1350| ≤ 50 → [1300, 1400]</li><li>Kaybeden tahmin: |x − 1350| &gt; 50 (aralığın dışı)</li><li>En küçük ve en büyük kazanan sayı: |x − 1350| = 50 → 1300 ve 1400</li></ul>
${ornek("Rulman: |x − 60| ≤ 0,05", ["−0,05 ≤ x − 60 ≤ 0,05", "59,95 ≤ x ≤ 60,05", "Bu aralığın dışındaki parça uygun değildir."])}
<h3>İki tarafta x varsa: parçala ve kontrol et</h3>
${ornek("|2x + 3| = 3x − 1", ["x ≥ −3/2 ise: 2x + 3 = 3x − 1 → x = 4 ✔ (şartı sağlar)", "x &lt; −3/2 ise: −2x − 3 = 3x − 1 → x = −2/5 ✘ (şartı sağlamaz)", "Çözüm kümesi {4}"])}
<p>Aynı sonucu grafikle de görürsün: y = |2x + 3| ile y = 3x − 1 yalnız (4, 11) noktasında kesişir.</p>
${hatirla("Parçalı gösterim", "İç kısım ≥ 0 ise mutlak değeri olduğu gibi kaldır; negatifse işaretini değiştir.")}
${karistirma(["≤ iki sayının <b>arasını</b>, ≥ <b>dışını</b> verir.", "|x − a| = d'nin genelde <b>iki</b> çözümü vardır.", "Parçalı çözümde bulduğun kök, o parçanın şartına uymuyorsa atılır.", "|x + 3| “x'in 3'e” değil “x'in <b>−3</b>'e uzaklığıdır”."])}
${ozet(["Tolerans: |ölçü − hedef| ≤ hata.", "Küçükse arası, büyükse dışı.", "Eşitlik iki kök verir.", "Sağda x'li ifade varsa şartları kontrol et."])}`,
    basit: `<p>Bir <b>hedef</b> ve bir <b>ip</b> düşün. İpin boyu d. “≤ d” demek ipi koparmadan gidebildiğin her yer: hedefin d solundan d sağına kadar.</p>
<p>“&gt; d” demek ipin yetmediği yerler: iki uçtan da dışarısı.</p>`,
    maddeler: ["|x − a|'yı uzaklık olarak yorumladım", "≤ ve ≥ eşitsizliklerinin çözümünü ayırdım", "Tolerans problemini eşitsizlikle yazdım", "Sayı doğrusunda çözümü gösterdim", "İki tarafı x'li denklemde şartları kontrol ettim", "Negatif sağ taraf durumunu açıkladım"],
    sorular: [
      s(1, "|x| = 7 denkleminin çözüm kümesi hangisidir?", "{−7, 7} | {7} | {−7} | ∅", "Sıfıra uzaklığı 7 olan iki sayı."),
      s(1, "|x| = −3 denkleminin çözüm kümesi hangisidir?", "∅ | {3} | {−3} | {−3, 3}", "Mutlak değer negatif olamaz."),
      s(1, "|x| ≤ 4 eşitsizliğinin çözüm aralığı hangisidir?", "[−4, 4] | (−4, 4) | (−∞, 4] | [0, 4]", "Sıfıra uzaklık en fazla 4."),
      s(1, "|x| > 2 eşitsizliğinin çözümü hangisidir?", "(−∞, −2) ∪ (2, ∞) | (−2, 2) | (2, ∞) | [−2, 2]", "Sıfırdan 2'den uzak sayılar."),
      k(1, "|x − 3| = 5 denkleminin büyük kökü kaçtır?", 8, "x − 3 = 5."),
      k(1, "|x − 3| = 5 denkleminin küçük kökü kaçtır?", -2, "x − 3 = −5."),
      s(1, "Bir ölçünün hedeften sapmasının en fazla ne kadar olabileceğine ne denir?", "Tolerans | Eğim | Kök | Görüntü", "Kabul edilen hata payı."),
      s(2, "|x − 10| ≤ 3 eşitsizliğinin çözüm aralığı hangisidir?", "[7, 13] | [−13, −7] | (7, 13) | [3, 10]", "10 ∓ 3."),
      s(2, "Tahmin gerçek değer 1350 g'dan en çok 50 g farklı olabilir. Hangisi bunu anlatır?", "|x − 1350| ≤ 50 | |x − 50| ≤ 1350 | |x − 1350| ≥ 50 | x − 1350 = 50", "Fark en fazla 50."),
      k(2, "180 mL'lik süt kutusunda hata en fazla 5 mL'dir. Kabul edilen en küçük hacim kaç mL'dir?", 175, "180 − 5."),
      s(2, "680 ohm'luk dirençte hata payı ±%5 ise gerçek değer hangi aralıktadır?", "[646, 714] | [675, 685] | [630, 730] | [660, 700]", "680'in %5'i 34."),
      k(2, "|x − 4| < 3 eşitsizliğini sağlayan kaç tam sayı vardır?", 5, "1 < x < 7: 2, 3, 4, 5, 6."),
      k(2, "|x + 1| ≤ 4 eşitsizliğini sağlayan kaç tam sayı vardır?", 9, "[−5, 3]."),
      s(2, "[2, 12] aralığı hangi eşitsizlikle yazılır?", "|x − 7| ≤ 5 | |x − 5| ≤ 7 | |x + 7| ≤ 5 | |x − 7| ≥ 5", "Merkez 7, yarıçap 5."),
      s(2, "|2x − 6| = 10 denkleminin çözüm kümesi hangisidir?", "{−2, 8} | {2, 8} | {−8, 2} | {8}", "2x = 16 ya da 2x = −4."),
      s(2, "|x − 5| ≥ −1 eşitsizliğinin çözümü hangisidir?", "ℝ | ∅ | [4, 6] | {5}", "Mutlak değer hep −1'den büyüktür."),
      k(3, "|2x + 3| = 3x − 1 denkleminin çözümü olan x kaçtır?", 4, "x = −2/5 şartı sağlamaz."),
      s(3, "|3x − 1| ≤ 8 eşitsizliğinin çözüm aralığı hangisidir?", "[−7/3, 3] | [−3, 7/3] | [−9, 9] | (−∞, 3]", "−8 ≤ 3x − 1 ≤ 8."),
      s(3, "|x − 2| = 2x + 1 denkleminin çözüm kümesi hangisidir?", "{1/3} | {−3, 1/3} | {−3} | ∅", "x = −3 için sağ taraf negatif, atılır."),
      s(3, "Doruk 1,2 km uzaktaki okula 16 dakikada yürüyüp hiç beklemeden aynı hızla dönüyor. Okula uzaklığı kaçıncı dakikalar arasında 0,4 km'den azdır? d(t) = |1,2 − 0,075t|", "(32/3, 64/3) | (8, 24) | (16/3, 80/3) | (0, 32/3)", "|1,2 − 0,075t| < 0,4 → 0,8 < 0,075t < 1,6 → 32/3 < t < 64/3."),
      s(3, "|x − 6| < |x − 2| eşitsizliğini sağlayan x değerleri hangisidir?", "x > 4 | x < 4 | x > 6 | 2 < x < 6", "6'ya 2'den daha yakın olanlar: orta nokta 4'ün sağı.")
    ],
    acik: [
      A("Gerçek hayattan bir tolerans problemi kurup mutlak değerli eşitsizlikle çözünüz.", ["Hedef değer ve hata payı", "|x − hedef| ≤ hata yazımı", "Aralığın bulunması", "Aralık dışının anlamı"]),
      A("|x − 2| = 2x + 1 denklemini çözerken neden köklerden birini atarız?", ["İki duruma ayırma", "x ≥ 2 ve x < 2 şartları", "x = −3'ün şartı/denklemi sağlamaması", "Çözüm kümesi {1/3} ve yerine koyarak kontrol"])
    ],
    kartlar: [["|x − a| neyi anlatır? (problem)", "x'in a'ya uzaklığını"], ["|x − a| ≤ d", "[a − d, a + d]"], ["|x − a| < d", "(a − d, a + d)"], ["|x − a| ≥ d", "(−∞, a − d] ∪ [a + d, ∞)"], ["|x| = −2'nin çözümü", "∅"], ["Kabul edilen hata payı", "tolerans"], ["[a − d, a + d]'nin merkezi", "a"], ["|x| = d (d > 0) çözümü", "{−d, d}"]],
    uret: n => uret("m17", [
      () => { const a = sifirsiz(-9, 9), d = tam(2, 9), buyuk = tam(0, 1); return k(1, `|${icAbs(-a)}| = ${d} denkleminin ${buyuk ? "büyük" : "küçük"} kökü kaçtır?`, buyuk ? a + d : a - d, `Kökler ${eksi(a - d)} ve ${eksi(a + d)}.`); },
      () => { const a = tam(-10, 10), d = tam(2, 12), l = tam(0, 1); return k(2, `|${icAbs(-a)}| ${l ? "≤" : "<"} ${d} eşitsizliğini sağlayan kaç tam sayı vardır?`, l ? 2 * d + 1 : 2 * d - 1, `${eksi(a - d)} ile ${eksi(a + d)} arası (uçlar ${l ? "dahil" : "hariç"}).`); },
      () => { const h = 10 * tam(20, 90), t = tam(2, 25), alt = tam(0, 1); return k(2, `Hedef ölçü ${h} mm, tolerans ${t} mm. Kabul edilen en ${alt ? "küçük" : "büyük"} ölçü kaç mm'dir?`, alt ? h - t : h + t, `|x − ${h}| ≤ ${t} → [${h - t}, ${h + t}].`); },
      () => { const a = tam(-6, 6), d = tam(2, 8), dis = tam(0, 1), ic = `[${eksi(a - d)}, ${eksi(a + d)}]`, dd = `(−∞, ${eksi(a - d)}] ∪ [${eksi(a + d)}, ∞)`; return sik(2, `|${icAbs(-a)}| ${dis ? "≥" : "≤"} ${d} eşitsizliğinin çözümü hangisidir?`, dis ? dd : ic, [dis ? ic : dd, `[${eksi(-a - d)}, ${eksi(-a + d)}]`, `(−∞, ${eksi(-a - d)}] ∪ [${eksi(-a + d)}, ∞)`, `(−∞, ${eksi(a + d)}]`, `[${eksi(a + d)}, ∞)`, `(−∞, ${eksi(a - d)}]`], `Merkez ${eksi(a)}, uzaklık ${d}.`); }
    ], n)
  };

  window.DERSLER.find(d => d.id === "matematik").uniteler.push({ id: "mat-t2", ad: "2. Tema: Nicelikler ve Değişimler", konular: [m11, m12, m13, m14, m15, m16, m17] });
})();
