// Fizik 9 · 1. Tema: Fizik Bilimi ve Kariyer Keşfi
// Kaynak: MEB 9. Sınıf Fizik Ders Kitabı (Türkiye Yüzyılı Maarif Modeli), 1. Ünite, s. 12-49.
// Anlatımlar, şekiller ve sorular kitaba dayanarak sade dille yeniden yazıldı.
(function () {
  const O = window.ORTAK;
  const { S, K, A, sec, karis, svg, yazi, kutu, cizgi, daire, ok, hatirla, karistirma, ozet } = O;

  // ---- soru üretme kalıpları ----
  // d: doğru cümleler, y: [yanlış cümle, doğrusu]
  const dogruSec = (konu, d, y, z) => () => {
    const dogru = sec(d), yanlislar = karis(y).slice(0, 3);
    return S(z || 2, `${konu} ile ilgili hangisi DOĞRUDUR?`, [dogru, ...yanlislar.map(x => x[0])],
      "Doğrusu: " + dogru + " Diğerleri yanlış, çünkü: " + yanlislar.map(x => x[1]).join(" "));
  };
  const yanlisSec = (konu, d, y, z) => () => {
    const yanlis = sec(y);
    return S(z || 2, `${konu} ile ilgili hangisi YANLIŞTIR?`, [yanlis[0], ...karis(d).slice(0, 3)],
      "Bu cümle yanlış. " + yanlis[1]);
  };
  // ciftler: [ipucu, cevap]; aynı cevap birden fazla ipucunda olabilir, her ipucu tek cevaba aittir.
  const eslestir = (ciftler, soru, z) => () => {
    const [ipucu, cevap] = sec(ciftler);
    const digerleri = karis([...new Set(ciftler.map(c => c[1]))].filter(c => c !== cevap)).slice(0, 3);
    return S(z || 1, soru(ipucu), [cevap, ...digerleri], `Doğru eşleşme: ${ipucu} → ${cevap}.`);
  };
  const tersEslestir = (ciftler, soru, z) => () => {
    const [ipucu, cevap] = sec(ciftler);
    const digerleri = karis(ciftler.filter(c => c[1] !== cevap)).slice(0, 3);
    return S(z || 2, soru(cevap), [ipucu, ...digerleri.map(c => c[0])],
      `${ipucu} → ${cevap}. Diğerleri: ` + digerleri.map(c => `${c[0]} → ${c[1]}`).join("; ") + ".");
  };
  // olaylar: [olay, yıl] (yıllar farklı)
  const siraSor = olaylar => () => {
    const dort = karis(olaylar).slice(0, 4).sort((a, b) => a[1] - b[1]);
    const enEski = Math.random() < 0.5;
    const dogru = enEski ? dort[0] : dort[3];
    return S(3, `Aşağıdaki olaylardan hangisi ${enEski ? "EN ÖNCE" : "EN SON"} olmuştur?`, [dogru[0], ...dort.filter(x => x !== dogru).map(x => x[0])],
      "Sıralama: " + dort.map(x => `${x[1]}: ${x[0]}`).join(" → ") + ".");
  };
  const kisaSor = liste => () => { const [s, cevaplar, cozum, z] = sec(liste); return K(z || 2, s, cevaplar, cozum); };

  // =====================================================================
  // f1 · Fizik Bilimi
  // =====================================================================
  const sekilOlcek = svg(150, "Fizik çok küçükten çok büyüğe her ölçekte doğayı inceler",
    cizgi(20, 70, 300, 70) + ok(160, 70, 302, 70) + ok(160, 70, 18, 70)
    + daire(40, 70, 6, "o") + daire(100, 70, 11, "r1") + daire(160, 70, 17, "r2") + daire(218, 70, 23, "h") + daire(280, 70, 29, "r0")
    + yazi(40, 30, "atom altı") + yazi(100, 115, "atom") + yazi(160, 30, "insan") + yazi(218, 115, "gezegen") + yazi(280, 30, "galaksi")
    + yazi(160, 140, "küçük ölçek ← fizik → büyük ölçek"));

  const sekilTanim = svg(235, "Fizik tanımının yapı taşları",
    kutu(95, 97, 130, 40, "FİZİK", "r1")
    + kutu(10, 10, 90, 30, "kuvvet", "r0") + kutu(115, 10, 90, 30, "madde", "r2") + kutu(220, 10, 90, 30, "enerji", "r3")
    + kutu(10, 190, 90, 30, "uzay", "h") + kutu(220, 190, 90, 30, "zaman", "kt")
    + cizgi(55, 40, 120, 97) + cizgi(160, 40, 160, 97) + cizgi(265, 40, 200, 97) + cizgi(55, 190, 120, 137) + cizgi(265, 190, 200, 137)
    + yazi(160, 165, "gözlem + matematik"));

  const sekilFoto = svg(175, "Fotosentez: aynı olayı üç disiplin birlikte açıklar",
    daire(40, 35, 22, "r1") + yazi(40, 75, "Güneş") + ok(66, 45, 130, 70)
    + `<ellipse cx="160" cy="80" rx="38" ry="24" class="r2"/>` + yazi(160, 84, "yaprak", "koyu")
    + cizgi(160, 104, 160, 125) + kutu(8, 135, 96, 30, "Fizik", "r0") + kutu(112, 135, 96, 30, "Kimya", "r1") + kutu(216, 135, 96, 30, "Biyoloji", "r2")
    + yazi(250, 45, "ışık soğurulur,") + yazi(250, 61, "enerji dönüşür"));

  const tanimD = [
    "Fizik, evreni ve evrende gerçekleşen olayları açıklamayı amaçlar.",
    "Fizik, deney ve gözlemle elde edilen bilgilerden yararlanır.",
    "Fizik, bağıntı ve yasalarını ifade ederken genellikle matematik dilini kullanır.",
    "Fizik alanındaki bilimsel çalışmalar teknolojinin gelişmesine katkı sağlar.",
    "Eski Çağ'da fizik araştırmaları doğa felsefesinin sınırları içinde yürütülüyordu.",
    "Aristo, Physica adlı eserinde hareket, mekân, boşluk ve zaman kavramlarını açıklamaya çalışmıştır.",
    "Doğadaki bazı olaylar birden fazla disiplinin inceleme alanıyla ilişkili olabilir.",
    "Fizik hem atom altı parçacıklar kadar küçük hem galaksiler kadar büyük ölçekte doğayı inceler."
  ];
  const tanimY = [
    ["Fizik yalnızca canlıların yapısını ve işleyişini inceler.", "Fizik kuvvet, madde, enerji, uzay ve zaman ilişkileriyle evreni inceler; canlıları inceleyen biyolojidir."],
    ["Fizik deney ve gözlemden yararlanmaz, yalnızca tahmine dayanır.", "Fizik deney ve gözlemle elde edilen bilgilerden yararlanır."],
    ["Fizik yasaları ifade edilirken matematik hiç kullanılmaz.", "Fizik bağıntı ve yasalarında genellikle matematik dilini kullanır."],
    ["Fizik diğer disiplinlerden tamamen bağımsız çalışır.", "Disiplinler çoğu zaman iç içedir ve iş birliği yapar."],
    ["Bir doğa olayı her zaman yalnızca tek bir disiplinle açıklanır.", "Örneğin su döngüsünü fizik, kimya, biyoloji ve coğrafya birlikte inceler."],
    ["Fizik yalnızca gözle görülebilen büyüklükteki cisimleri inceler.", "Atom altı parçacıklardan galaksilere kadar inceler."],
    ["Eski Çağ'da fizik, mühendislik bilimlerinin bir alt dalıydı.", "Eski Çağ'da fizik doğa felsefesi içinde yürütülüyordu."],
    ["Fizikteki çalışmaların teknolojiyle bir ilgisi yoktur.", "Fizik çalışmaları teknolojinin ve insanlığın gelişmesine katkı sağlar."]
  ];
  const iliskiC = [
    ["Tsunaminin oluşup yayılmasını dalgalar konusuyla açıklamak", "Coğrafya"],
    ["Telli çalgılarda titreşen tellerin sesini incelemek", "Müzik"],
    ["Potaya atılan topun atış açısı ile hızını ilişkilendirmek", "Spor"],
    ["Resim yaparken ışık ve renk bilgisinden yararlanmak", "Görsel sanatlar"],
    ["Teleskopla yıldız ve gezegen hareketlerini gözlemlemek", "Astronomi"],
    ["Mikroskopla bitki ve hayvan dokularını görüntülemek", "Biyoloji"],
    ["Atom ve moleküllerin davranışını hareket ve enerjiyle açıklamak", "Kimya"]
  ];
  const olayC = [
    ["Gökkuşağının oluşması", "ışığın kırılması"],
    ["Kaykaycının rampadan hızlanıp havada süzülmesi", "enerji dönüşümü"],
    ["GPS cihazı ve LED lambanın çalışması", "elektrik ve manyetizma"],
    ["Telli çalgıda akort vidasıyla telin gerginliğinin ayarlanması", "esneklik"],
    ["Dev dalgaların (tsunami) kıyıya doğru yayılması", "dalgalar"]
  ];

  const f1 = {
    id: "f1", ad: "Fizik Bilimi", sayfa: "14-22",
    anlatim: `
<p>Sabah telefonunun alarmı çalıyor, sesi duyuyorsun, ışığı açıyorsun, dışarıda yağmurdan sonra gökkuşağı var. Bunların hepsinin arkasında <b>fizik</b> var.</p>
<h3>1) Fizik bilimi nedir?</h3>
<p><b>Fizik bilimi</b>; evreni <b>kuvvet, madde, enerji, uzay ve zaman</b> ilişkileri çerçevesinde, <b>matematiksel hesaplamalar</b> ve <b>gözlem</b> yoluyla inceleyen <b>yasalar ve teoriler bütünüdür</b>.</p>
<p>Tanımı parçalayalım:</p>
<ul>
<li><b>Neyi inceler?</b> Evreni ve içinde olan olayları.</li>
<li><b>Hangi açıdan?</b> Kuvvet, madde, enerji, uzay, zaman ilişkileri.</li>
<li><b>Nasıl?</b> Deney, gözlem ve matematik.</li>
<li><b>Sonunda ne çıkar?</b> Yasalar ve teoriler.</li>
</ul>
${sekilTanim}
<p><b>Amacı:</b> evreni ve evrendeki olayları açıklamak. Fizik bunu yaparken deney ve gözlemle elde edilen bilgileri kullanır; bulduğu <b>bağıntı</b> (büyüklükler arasındaki ilişkiyi gösteren formül) ve yasaları genellikle <b>matematik diliyle</b> yazar. Yapılan çalışmalar teknolojinin ve insanlığın gelişmesine katkı sağlar.</p>
<h3>2) Küçükten büyüğe her ölçek</h3>
<p>Fizik hem <b>atom altı parçacıklar</b> kadar küçük şeyleri hem de <b>galaksiler</b> kadar büyük yapıları inceler.</p>
${sekilOlcek}
<h3>3) Geçmişte fizik</h3>
<p>İnsanlar tekrar eden doğa olaylarını gözlemleyerek, sonra deney yaparak bilgi biriktirdi. Bilgi arttıkça fen bilimleri <b>disiplinlere</b> (fizik, kimya, biyoloji gibi bilim alanlarına), disiplinler de <b>alt dallara</b> ayrıldı.</p>
<p>Eski Çağ'da fizik araştırmaları <b>doğa felsefesinin</b> içindeydi. <b>Aristo</b>, <i>Physica</i> (Fizika) adlı eserinde değişimin genel ilkelerini belirlemiş; <b>hareket, mekân, boşluk, zaman</b> gibi kavramları açıklamaya çalışmıştır.</p>
<h3>4) Fizik başka disiplinlerle nasıl çalışır?</h3>
<p>Fen bilimlerindeki alanlar çoğu zaman <b>iç içedir</b>. Tek bir olayı birkaç disiplin birlikte açıklayabilir.</p>
<p><b>Örnek 1: Fotosentez.</b> Güneş ışığının bitkide soğurulması (emilmesi) ve enerjinin dönüşmesi <b>fizikle</b>; karbondioksitin besine dönüşmesi <b>kimya ve biyolojiyle</b>; bitkinin büyümesi, oksijen sağlanması ve karbondioksit döngüsü <b>biyolojiyle</b> incelenir.</p>
${sekilFoto}
<table><tr><th>Disiplin</th><th>Fizikle ortak örnek</th></tr>
<tr><td>Matematik</td><td>Araç süratinin grafikle analizi, formüller</td></tr>
<tr><td>Biyoloji</td><td>Mikroskopta ışıkla doku görüntüleme</td></tr>
<tr><td>Kimya</td><td>Atom ve moleküllerin davranışı (hareket, enerji)</td></tr>
<tr><td>Coğrafya</td><td>Tsunami (dalgalar), iklim olayları</td></tr>
<tr><td>Astronomi</td><td>Teleskopla gözlem, yörünge hesabı</td></tr>
<tr><td>Müzik</td><td>Tellerin titreşimi (dalgalar), akort (esneklik)</td></tr>
<tr><td>Spor</td><td>Basket atışı (kuvvet, hareket, enerji)</td></tr>
<tr><td>Görsel sanatlar</td><td>Resimde ışık ve renk</td></tr></table>
<p>Bazı olayları birden çok alan inceler:</p>
<ul><li><b>Güneş'in hareketleri:</b> fizik, astronomi ve uzay bilimleri, coğrafya</li>
<li><b>İklim olayları:</b> fizik, coğrafya</li>
<li><b>Su döngüsü:</b> fizik, kimya, biyoloji, coğrafya</li></ul>
<h3>5) Hayattan fizik örnekleri</h3>
<p><b>Örnek 2: Gökkuşağı.</b> Havadaki su damlalarında ışık kırılır. Açıklaması fizik yasalarıyla yapılır.</p>
<p><b>Örnek 3: Kaykaycı.</b> Rampadan aşağı hızlanıp platformun sonunda havada süzülür. <b>Enerji dönüşümüyle</b> açıklanır.</p>
<p><b>Örnek 4: GPS ve LED lamba.</b> Çalışma ilkeleri <b>elektrik ve manyetizma</b> konularıyla açıklanır. Mikrodalga fırın ve akıllı telefon da fizik yasalarından yararlanan cihazlardır.</p>
<p><b>Örnek 5: İşitme.</b> Ses kulak kepçesinde toplanır, kulak kanalından geçip <b>kulak zarını</b> titreştirir. Titreşim <b>çekiç, örs, üzengi</b> kemiklerinden <b>salyangoza</b> gider; tüy hücreleri uyarı üretir, sinirler beyne taşır. Titreşim kısmı fizik, yapılar biyoloji konusudur.</p>
<p><b>Örnek 6: Tarihten.</b> Antik açık hava tiyatrolarında oturma yerleri sahneye göre eğimli yapıldı; böylece ses iyi yayıldı (<b>akustik</b>). Oyuncular maskelerini megafon gibi kullandı. <b>Mimar Sinan</b> Süleymaniye Camisi'nde hava akımını yönlendirip kandillerin <b>isini</b> bir odada topladı; bu isten mürekkep yapıldı.</p>
<p><b>Örnek 7: Teknoloji.</b> <b>da Vinci robotik cerrahi sistemi</b> ile cerrah, kolları yöneterek ameliyat yapar ve bölgeyi üç boyutlu, net görür. <b>İnsansız hava araçlarının</b> uçmasında hava sürtünmesi, havanın kaldırma kuvveti ve enerji dönüşümleri etkilidir. <b>Biyonik uzuvlar</b> (yapay kol, bacak) kaslardaki elektriksel etkinliği algılayan sensörlerle çalışır. <b>Elektrikli yılan balığından</b> ilham alan bilim insanları daha ekonomik piller geliştirmeye çalışıyor.</p>
<p><b>Uzay:</b> Kitap XXI. yüzyılı "uzay çağı" diye anar. Türkiye'nin insanlı ilk uzay görevi <b>Alper Gezeravcı</b> tarafından gerçekleştirildi.</p>
${karistirma([
  "<b>Fizik ≠ yalnızca formül.</b> Formül (matematik) fiziğin dilidir; fiziğin temeli gözlem ve deneydir.",
  "“Fotosentez sadece biyolojidir” demek eksiktir: ışığın soğurulması ve enerji dönüşümü fiziktir.",
  "Tanımda <b>kuvvet, madde, enerji, uzay, zaman</b> geçer. “Canlılık” tanımın parçası değildir.",
  "<b>Astronomi</b> gök cisimlerini inceleyen ayrı bir disiplindir; fizikle çok yakın çalışır ama fiziğin kendisi değildir."
])}
${ozet([
  "Fizik: evreni kuvvet, madde, enerji, uzay ve zaman ilişkileriyle, gözlem ve matematikle inceleyen yasa ve teoriler bütünü.",
  "Amaç: evreni ve olayları açıklamak. Yöntem: deney, gözlem. Dil: matematik.",
  "Ölçek: atom altı parçacıktan galaksiye.",
  "Eski Çağ: doğa felsefesi; Aristo'nun Physica'sı.",
  "Fizik; kimya, biyoloji, coğrafya, astronomi, matematik, müzik, spor, sanat ile iş birliği yapar."
])}`,
    basit: `<p>Fiziği bir <b>dedektif</b> gibi düşün. Olay yeri bütün evren. Dedektif önce <b>bakar</b> (gözlem), sonra <b>dener</b> (deney), ipuçlarını <b>sayılarla</b> yazar (matematik) ve sonunda “bu hep böyle oluyor” diyeceği kurala ulaşır (yasa).</p>
<p>Örnek: Mutfakta mikrodalgada süt ısıtıyorsun. Süt neden ısındı, ne kadar sürede, ne kadar enerji gitti? Bunları soran fiziktir. Sütün içindeki maddelere bakan kimya, sütü yapan canlıya bakan biyolojidir. Yani aynı bardağa üç dedektif bakabilir.</p>`,
    maddeler: [
      "Fiziğin tanımını kuvvet, madde, enerji, uzay ve zaman sözcükleriyle söyledim",
      "Fiziğin deney, gözlem ve matematikten nasıl yararlandığını anlattım",
      "Fiziğin küçükten büyüğe her ölçeği incelediğini örnekledim",
      "En az üç disiplinle ortak çalışmasına örnek verdim",
      "Fotosentez gibi bir olayda fiziğin payını açıkladım",
      "Eski Çağ'da fiziğin doğa felsefesi içinde olduğunu ve Aristo'yu söyledim"
    ],
    sorular: [
      S(1, "Fizik bilimi evreni hangi ilişkiler çerçevesinde inceler?", ["Kuvvet, madde, enerji, uzay ve zaman", "Hücre, doku, organ ve sistem", "Asit, baz, tuz ve çözelti", "İklim, nüfus, göç ve harita"], "Tanımın anahtarı bu beş sözcüktür."),
      K(1, "Physica (Fizika) adlı eseri yazan Eski Çağ düşünürü kimdir?", ["aristo", "aristoteles"], "Aristo; hareket, mekân, boşluk ve zaman kavramlarını açıklamaya çalıştı."),
      K(1, "Fizik, bağıntı ve yasalarını genellikle hangi dersin diliyle ifade eder?", ["matematik", "matematiğin", "matematik dili"], "Fiziğin dili matematiktir."),
      S(2, "Fotosentezde aşağıdakilerden hangisi doğrudan fiziğin açıkladığı kısımdır?", ["Güneş ışığının soğurulması ve enerjinin dönüşümü", "Bitkinin büyüyüp gelişmesi", "Ekosistemde canlılığın devam etmesi", "Bitki türlerinin sınıflandırılması"], "Işık ve enerji dönüşümü fizik konusudur; diğerleri biyolojiye aittir."),
      S(2, "Telli bir çalgıda telin gerginliğini akort vidasıyla ayarlamayı açıklamak için hangi fizik konusundan yararlanılır?", ["Esneklik", "Radyoaktivite", "Işığın kırılması", "Hâl değişimi"], "Gerilen telin davranışı esneklikle açıklanır; çıkan ses ise dalgalarla."),
      S(2, "Eski Çağ'da fizik alanındaki araştırmalar hangisinin sınırları içinde yürütülüyordu?", ["Doğa felsefesi", "Tıp", "Mühendislik", "Coğrafya"], "O dönemde fizik henüz ayrı bir disiplin değildi."),
      S(3, "Bir araştırmacı su döngüsünü tüm yönleriyle incelemek istiyor. Hangi grup en uygundur?", ["Fizik, kimya, biyoloji ve coğrafya", "Yalnızca fizik", "Yalnızca coğrafya", "Müzik ve görsel sanatlar"], "Su döngüsü birden çok disiplinin ortak konusudur."),
      S(3, "“Fizikçi önce bir olayı gözlemledi, sonra deneyle sınadı ve sonucu bir bağıntıyla yazdı.” Bu metinde fiziğin hangi özellikleri vurgulanmıştır?", ["Gözlem-deney ve matematik dilini kullanması", "Yalnızca büyük ölçekte çalışması", "Diğer disiplinlerden bağımsız olması", "Doğa felsefesiyle sınırlı kalması"], "Gözlem, deney ve bağıntı (matematik) fiziğin yöntem ve dilini gösterir.")
    ],
    acik: [
      A("Fizik bilimini kendi cümlelerinle tanımla ve günlük hayattan iki örnek ver.", ["Evreni ve evrendeki olayları inceleyip açıklaması", "Kuvvet, madde, enerji, uzay ve zaman ilişkileri", "Gözlem, deney ve matematik kullanması", "İki doğru örnek (gökkuşağı, kaykay, GPS, LED vb.)"]),
      A("Fotosentez olayında fizik, kimya ve biyolojinin ayrı ayrı neyi açıkladığını yaz.", ["Fizik: ışığın soğurulması ve enerji dönüşümü", "Kimya ve biyoloji: karbondioksitin besine dönüşmesi", "Biyoloji: büyüme, oksijen ve karbondioksit döngüsü", "Disiplinlerin iç içe olduğu"]),
      A("İnsansız hava aracı yapılırken fiziğin hangi konularından yararlanılır? Başka hangi alanlar katkı sağlayabilir?", ["Hava sürtünmesi", "Havanın kaldırma kuvveti", "Enerji dönüşümü", "Farklı disiplinlerin/mühendisliklerin iş birliği (ör. matematik, bilgisayar programlama)"])
    ],
    uret: n => O.uret("f1", [
      dogruSec("Fizik bilimi", tanimD, tanimY),
      yanlisSec("Fizik bilimi", tanimD, tanimY),
      eslestir(iliskiC, x => `“${x}” fiziğin hangi alanla iş birliğine örnektir?`, 1),
      tersEslestir(iliskiC, a => `Fiziğin “${a}” alanıyla iş birliğine örnek hangisidir?`, 2),
      eslestir(olayC, x => `“${x}” en çok hangisiyle açıklanır?`, 2)
    ], n),
    kartlar: [
      ["Fizik evreni hangi beş şeyin ilişkileriyle inceler?", "Kuvvet, madde, enerji, uzay, zaman", "Şifre: KuME-UZ"],
      ["Fiziğin amacı nedir?", "Evreni ve evrendeki olayları açıklamak"],
      ["Fizik bilgiyi hangi yollarla elde eder?", "Deney ve gözlemle"],
      ["Fiziğin yasalarını yazdığı dil hangisidir?", "Matematik"],
      ["Fiziğin incelediği en küçük ve en büyük ölçek örneği?", "Atom altı parçacıklar ve galaksiler"],
      ["Eski Çağ'da fizik neyin içindeydi?", "Doğa felsefesinin"],
      ["Physica adlı eser kimindir?", "Aristo"],
      ["Gökkuşağı hangi olayla açıklanır?", "Işığın kırılması"],
      ["Fotosentezde fiziğin payı nedir?", "Işığın soğurulması ve enerji dönüşümü"],
      ["GPS ve LED lamba hangi konularla açıklanır?", "Elektrik ve manyetizma"],
      ["Kaykaycının hareketi ne ile açıklanır?", "Enerji dönüşümü"],
      ["Süleymaniye'de toplanan isle ne yapıldı?", "Mürekkep", "Mimar Sinan'ın hava akımı çözümü"],
      ["Türkiye'nin ilk astronotu kimdir?", "Alper Gezeravcı"]
    ]
  };

  // =====================================================================
  // f2 · Alt dallar
  // =====================================================================
  const MEK = "Mekanik", EM = "Elektromanyetizma", TER = "Termodinamik", OPT = "Optik",
    KHF = "Katı hâl fiziği", ATOM = "Atom fiziği", NUK = "Nükleer fizik", YEP = "Yüksek enerji ve plazma fiziği";
  const DALLAR = [MEK, EM, TER, OPT, KHF, ATOM, NUK, YEP];
  // [örnek, dal, karıştırılabileceği için şıkka konmayacak dallar]
  const dalC = [
    ["Kuvvet, hareket ve denge şartları", MEK], ["Bisikletin hareket etmesi", MEK], ["Kaykay yapımı ve hareketi", MEK], ["Rüzgârgülünün tasarlanması", MEK], ["Yıldız ve gezegenlerin hareketi", MEK], ["Sesin oluşumu", MEK],
    ["Pusula ile yön bulma", EM], ["Metal atıkların mıknatısla ayrıştırılması", EM], ["Mıknatıs çevresinde oluşan manyetik alan", EM, [KHF]], ["Elektrik akımı ile ilgili çalışmalar", EM, [KHF]], ["Yüklü parçacıkların etkileşimi", EM, [YEP, ATOM, NUK]],
    ["Isı ve sıcaklık", TER], ["Binada ısı yalıtımı", TER], ["Termometre ile sıcaklık ölçümü", TER], ["Hâl değişimi ve ısıl denge", TER], ["Isıtma ve soğutma sistemleri", TER], ["Isı aktarım yolları", TER],
    ["Aynada görüntü oluşumu", OPT], ["Gözlükte ışığın kırılması", OPT], ["Gölge ve renk oluşumu", OPT], ["Dürbün yapımı", OPT], ["Fiber optik kablolar", OPT, [KHF]], ["Gökkuşağının oluşması", OPT],
    ["Kristal yapılı katıların atom dizilişi", KHF, [ATOM]], ["Süper iletkenlik", KHF, [EM]], ["Hafızalı metaller", KHF], ["Şarjlı piller", KHF, [EM]], ["LCD (sıvı kristal ekran) televizyon", KHF, [OPT, EM]], ["Manyetik kaldırma destekli tren", KHF, [EM, MEK]],
    ["Atomun enerji düzeyleri", ATOM, [NUK, YEP]], ["Atomdaki elektron dizilimi", ATOM, [KHF]], ["Lazer", ATOM, [OPT, YEP]], ["Elektron mikroskobu", ATOM, [OPT]], ["Kuantum bilgisayarları", ATOM, [KHF, YEP]],
    ["Atom çekirdeği ve çekirdek tepkimeleri", NUK, [ATOM, YEP]], ["Karbon-14 ile yaş tayini", NUK], ["Nükleer enerji üretimi", NUK, [YEP, TER]], ["Gıdaların raf ömrünün uzatılması", NUK, [TER]], ["Proton ve nötronları bir arada tutan kuvvetler", NUK, [ATOM, YEP, MEK]],
    ["Maddenin plazma hâli", YEP, [TER, ATOM]], ["Neon ve floresan lambalar", YEP, [OPT, EM, ATOM]], ["Atom altı parçacıklar ve aralarındaki ilişkiler", YEP, [NUK, ATOM]], ["Kutup ışıkları", YEP, [OPT, EM, ATOM]]
  ];
  const dalSecenek = (dogru, haric) => [dogru, ...karis(DALLAR.filter(d => d !== dogru && !(haric || []).includes(d))).slice(0, 3)];
  const dalSor = () => { const [x, d, h] = sec(dalC); return S(1, `“${x}” fiziğin hangi alt dalıyla en çok ilişkilidir?`, dalSecenek(d, h), `${x} → ${d}.`); };
  const dalTers = () => {
    const d = sec(DALLAR);
    const dogru = sec(dalC.filter(c => c[1] === d));
    const yanlis = karis(DALLAR.filter(x => x !== d)).map(x => dalC.filter(c => c[1] === x && !(c[2] || []).includes(d))).filter(l => l.length).slice(0, 3).map(sec);
    return S(2, `Aşağıdakilerden hangisi “${d}” alt dalının konusu ya da uygulamasıdır?`, [dogru[0], ...yanlis.map(c => c[0])],
      `${dogru[0]} → ${d}. Diğerleri: ` + yanlis.map(c => `${c[0]} → ${c[1]}`).join("; ") + ".");
  };
  const dalFarkli = () => {
    const d = sec(DALLAR);
    const uc = karis(dalC.filter(c => c[1] === d)).slice(0, 3);
    const diger = sec(dalC.filter(c => c[1] !== d && !(c[2] || []).includes(d)));
    return S(3, `Hangisi “${d}” alt dalına AİT DEĞİLDİR?`, [diger[0], ...uc.map(c => c[0])], `${diger[0]} → ${diger[1]}. Diğer üçü ${d} konusudur.`);
  };

  const agac = svg(360, "Fizik biliminin sekiz alt dalı",
    kutu(90, 8, 140, 34, "FİZİK", "r1") + cizgi(160, 42, 160, 328)
    + [["Mekanik", "Termodinamik"], ["Elektromanyetizma", "Optik"], ["Katı hâl", "Atom"], ["Nükleer", "Yüksek e. ve plazma"]].map(([a, b], i) => {
      const y = 68 + i * 74;
      return cizgi(80, y + 17, 240, y + 17) + kutu(4, y, 150, 36, a, "r" + (i % 4)) + kutu(166, y, 150, 36, b, "r" + ((i + 2) % 4));
    }).join(""));

  const isiksekil = svg(150, "Optik: yansıma ve kırılma",
    cizgi(20, 90, 140, 90) + ok(35, 30, 80, 90) + ok(80, 90, 125, 30) + yazi(80, 120, "yansıma (ayna)")
    + `<rect x="175" y="80" width="130" height="50" class="h"/>` + ok(195, 25, 235, 80) + ok(235, 80, 255, 130) + yazi(280, 60, "hava") + yazi(285, 110, "su", "koyu") + yazi(240, 147, "kırılma"));

  const atomsekil = svg(190, "Atom fiziği ile nükleer fiziğin baktığı yer",
    daire(100, 95, 75, "zar") + daire(100, 95, 45, "zar") + daire(100, 95, 20, "o") + daire(100, 50, 6, "h") + daire(100, 170, 6, "h") + daire(145, 95, 6, "h")
    + ok(208, 58, 152, 88) + yazi(260, 34, "Atom fiziği:") + yazi(260, 50, "elektron dizilimi,") + yazi(260, 66, "enerji düzeyleri")
    + ok(212, 142, 122, 102) + yazi(260, 145, "Nükleer fizik:") + yazi(260, 161, "çekirdek,") + yazi(260, 177, "proton-nötron"));

  const altD = [
    "Mekanik; kuvvet, hareket, enerji ilişkilerini ve denge şartlarını inceler.",
    "Termodinamik ısı ve sıcaklık konularıyla ilgilenir.",
    "Elektromanyetizma elektrik ve manyetizma konularıyla ilgilenir.",
    "Optik ışığı ve ışık olaylarını inceler.",
    "Katı hâl fiziği kristal yapılı katıların oluşumu ve atom dizilişiyle ilgilenir.",
    "Atom fiziği atomun yapısını ve enerji düzeylerini inceler.",
    "Nükleer fizik, çekirdek fiziği olarak da adlandırılır.",
    "Yüksek enerji ve plazma fiziği maddenin plazma hâlini de inceler.",
    "Bilgi birikiminin artması, alt dalların ortaya çıkma nedenlerinden biridir.",
    "Farabi, bilimlerin sınıflandırılması üzerine çalışmalar yapmıştır."
  ];
  const altY = [
    ["Termodinamik ışığın yansıması ve kırılmasını inceler.", "Yansıma ve kırılma optiğin konusudur."],
    ["Optik ısı alışverişini inceler.", "Isı alışverişi termodinamiğin konusudur."],
    ["Mekanik atom çekirdeğindeki tepkimeleri inceler.", "Çekirdek tepkimeleri nükleer fiziğin konusudur."],
    ["Nükleer fizik yalnızca aynalar ve merceklerle ilgilenir.", "Nükleer fizik atom çekirdeğini inceler."],
    ["Atom fiziği yalnızca gök cisimlerinin hareketini inceler.", "Atom fiziği atomun yapısını ve enerji düzeylerini inceler."],
    ["Katı hâl fiziği yalnızca gaz hâlindeki maddeleri inceler.", "Katı hâl fiziği kristal yapılı katıları inceler."],
    ["Plazma, maddenin üçüncü hâlidir.", "Kitaba göre plazma maddenin dördüncü hâlidir."],
    ["Elektromanyetizma binalarda ısı yalıtımını temel konu edinir.", "Isı yalıtımı termodinamiğin konusudur."],
    ["Fiziğin alt dalları bilgi birikimi azaldığı için oluşmuştur.", "Bilgi arttığı, konular genişlediği ve karmaşıklığı gidermek gerektiği için oluşmuştur."],
    ["Fiziğin alt dalları hiçbir başka disiplinle ortak çalışmaz.", "Örneğin optik; astronomi ve tıpla ortak çalışmalar yapar."]
  ];
  const DALK = {
    [MEK]: ["mekanik"], [EM]: ["elektromanyetizma"], [TER]: ["termodinamik"], [OPT]: ["optik"],
    [KHF]: ["katı hâl fiziği", "katı hal fiziği", "katı hâl", "katı hal"], [ATOM]: ["atom fiziği", "atom"], [NUK]: ["nükleer fizik", "nükleer", "çekirdek fiziği"],
    [YEP]: ["yüksek enerji ve plazma fiziği", "yüksek enerji ve plazma", "plazma fiziği", "plazma"]
  };
  const dalTanim = [
    ["kuvvet, hareket ve denge şartlarını", MEK], ["elektrik yükleri, akım ve mıknatısları", EM], ["ısı, sıcaklık ve ısıl dengeyi", TER], ["yansıma, kırılma ve gölge gibi ışık olaylarını", OPT],
    ["kristal yapılı katıları", KHF], ["atomun elektron dizilimini ve enerji düzeylerini", ATOM], ["atom çekirdeğini ve çekirdek tepkimelerini", NUK], ["atom altı parçacıkları ve maddenin plazma hâlini", YEP]
  ];
  const dalKisa = () => { const [t, d] = sec(dalTanim); return K(2, `Fiziğin ${t} inceleyen alt dalının adı nedir?`, DALK[d], `Bu alt dal: ${d}.`); };

  const f2 = {
    id: "f2", ad: "Fizik Biliminin Alt Dalları", sayfa: "22-28",
    anlatim: `
<p>Fizik çok geniş bir alan. Mıknatıstan gökkuşağına, atom çekirdeğinden gezegenlere kadar her şeye bakıyor. Bu yüzden fizik de kendi içinde <b>alt dallara</b> ayrıldı.</p>
${hatirla("fizik bilimi", "Evreni kuvvet, madde, enerji, uzay ve zaman ilişkileriyle; gözlem ve matematik yoluyla inceler.")}
<h3>Neden alt dallar var?</h3>
<ul><li><b>Bilgi birikimi</b> arttı.</li><li>Çalışılan konular çok <b>geniş</b>.</li><li><b>Karmaşıklığı gidermek</b> gerekti.</li></ul>
<p>Bilimleri sınıflandırma fikri eskidir: ünlü Türk bilgini <b>Farabi</b>; fizik, mantık, müzik, tıp gibi alanlarda eserler yazmış, bilimlerin sınıflandırılmasına da önemli katkı sağlamıştır. Saydığı ana başlıklar: dil, mantık, matematik, tabiat bilimi, metafizik, siyaset bilimi.</p>
${agac}
<h3>1) Mekanik ⚙️</h3>
<p><b>Kuvvet, hareket ve enerji</b> arasındaki ilişkileri; cisimlerin hareket ve <b>denge</b> şartlarını inceler. Yıldız ve gezegenlerin hareketi, sesin oluşumu, yanardağ patlamaları mekaniğin ilkeleriyle açıklanabilir.</p>
<p>Uygulamalar: bisiklet, kaykay, rüzgârgülü, insansız hava aracı, robot, çeşitli makineler.</p>
<p><b>Örnek:</b> Bisikletin zincir-çark sistemiyle ilerlemesi → mekanik.</p>
<h3>2) Elektromanyetizma 🧲</h3>
<p><b>Elektrik ve manyetizma</b>: yüklü parçacıkların etkileşimi ve hareketi, maddelerin manyetik özellikleri, mıknatıslar ve çevrelerindeki <b>manyetik alan</b> (mıknatısın etkisinin hissedildiği bölge).</p>
<p><b>Örnek:</b> Pusulayla yön bulmak; metal atıkları mıknatısla ayırmak.</p>
<h3>3) Termodinamik 🌡️</h3>
<p><b>Isı ve sıcaklık.</b> Sıcaklık değişimleri, ısı alışverişi, genleşme, hâl değişimi, ısıl denge, ısı aktarım yolları. Isıtma-soğutma ve enerji üretim sistemleri, binalarda <b>ısı yalıtımı</b> bu dala girer.</p>
<p><b>Örnek:</b> Çatıya yalıtım yapılınca evin ısı kaybının azalması → termodinamik.</p>
<h3>4) Optik 🌈</h3>
<p><b>Işık ve ışık olayları:</b> yansıma, kırılma, gölge, renk oluşumu. Dürbün, gözlük, fiber optik kablo uygulamalarıdır. Astronomi, uzay bilimleri ve tıpla ortak çalışır.</p>
${isiksekil}
<p><b>Örnek (gökkuşağı):</b> Güneş ışığı yağmur damlasına girerken <b>kırılır</b>, içeride <b>yansır</b>, çıkarken <b>yine kırılır</b>; beyaz ışık renklerine ayrılır → optik.</p>
<h3>5) Katı hâl fiziği 💎</h3>
<p><b>Kristal yapılı</b> (atomları düzenli dizilmiş) katıların oluşumu ve atom dizilişi. Bunların manyetik, elektriksel, esneklik, optik ve <b>termal</b> (ısıyla ilgili) özellikleri. Yarı iletkenler de buradadır.</p>
<p>Uygulamalar: dayanıklı malzeme, nanoteknoloji, süper iletkenlik (elektriğe direnç göstermeden iletme), hafızalı metaller, şarjlı piller, LCD ekran, manyetik kaldırma destekli tren.</p>
<h3>6) Atom fiziği ⚛️</h3>
<p>Atomun yapısı ve <b>enerji düzeyleri</b>, elektron dizilimi, atom ve moleküllerin etkileşimi.</p>
<p>Uygulamalar: elektron mikroskobu, lazer, nanoteknoloji, kuantum bilgisayarı, yapay zekâ çalışmaları, 3D yazıcı.</p>
<h3>7) Nükleer fizik (çekirdek fiziği) ☢️</h3>
<p>Atomun <b>çekirdeği</b>, temel taneciklerin etkileşimi, <b>çekirdek tepkimeleri</b>, proton ve nötronları bir arada tutan kuvvetler, çekirdek ışımaları ve etkileri.</p>
<p>Uygulamalar: nükleer enerji, nükleer silah teknolojisi, nükleer tıp, BT (bilgisayarlı tomografi) cihazı, <b>karbon-14 ile yaş tayini</b>, gıdaların raf ömrünü uzatma.</p>
${atomsekil}
<h3>8) Yüksek enerji ve plazma fiziği ⚡</h3>
<p>Madde ve radyasyonu oluşturan parçacıklar, <b>atom altı parçacıklar</b> ve aralarındaki ilişkiler; maddenin temel yapı taşları. <b>Plazma</b> yani maddenin <b>dördüncü hâli</b> de burada incelenir.</p>
<p>Uygulamalar: floresan, neon, xenon ve sodyum lambaları; uzay ve roket teknolojileri; nükleer ve tıbbi atıkların arıtılması.</p>
<h3>Hepsi bir tabloda</h3>
<table><tr><th>Alt dal</th><th>Anahtar sözcük</th><th>Örnek</th></tr>
<tr><td>Mekanik</td><td>kuvvet, hareket</td><td>bisiklet</td></tr>
<tr><td>Elektro&shy;manyetizma</td><td>elektrik, mıknatıs</td><td>pusula</td></tr>
<tr><td>Termodinamik</td><td>ısı, sıcaklık</td><td>yalıtım</td></tr>
<tr><td>Optik</td><td>ışık</td><td>gözlük</td></tr>
<tr><td>Katı hâl</td><td>kristal</td><td>LCD ekran</td></tr>
<tr><td>Atom</td><td>elektron, enerji düzeyi</td><td>lazer</td></tr>
<tr><td>Nükleer</td><td>çekirdek</td><td>yaş tayini</td></tr>
<tr><td>Yüksek enerji ve plazma</td><td>atom altı, plazma</td><td>neon lamba</td></tr></table>
<h3>Bir olayda birden çok dal olabilir</h3>
<p><b>Örnek (doğa gezisi):</b> derenin akışı → mekanik; teleskop → optik; kamp ateşi → termodinamik; pusula → elektromanyetizma. Bu gezide <b>nükleer fizik</b> örneği yoktur.</p>
<p><b>Örnek (mühendislik):</b> Makine mühendisliğinde “mukavemet” (dayanıklılık) ve “dinamik” → mekanik; “ısı transferi” → termodinamik; “nanoteknolojiye giriş” → katı hâl fiziği.</p>
${karistirma([
  "<b>Atom fiziği</b> atomun yapısı, elektron dizilimi ve enerji düzeyleri; <b>nükleer fizik</b> yalnızca <b>çekirdek</b>.",
  "<b>Termodinamik</b> ısı-sıcaklıktır. Elektrikli bir ısıtıcıda bile “ısı alışverişi” soruluyorsa cevap termodinamiktir.",
  "<b>Pusula</b> yön gösterir ama mekanik değil, <b>elektromanyetizma</b> örneğidir.",
  "<b>Kristal</b> deyince katı hâl; <b>plazma</b> deyince yüksek enerji ve plazma fiziği.",
  "Mıknatıs deyince elektromanyetizma; ama kitap <b>manyetik kaldırmalı treni</b> katı hâl fiziği uygulaması olarak verir."
])}
${ozet([
  "8 dal: mekanik, elektromanyetizma, termodinamik, optik, katı hâl, atom, nükleer, yüksek enerji ve plazma.",
  "Alt dallar; bilgi arttığı, konular genişlediği ve karmaşıklığı gidermek için oluştu.",
  "Ezber şifresi: <b>ME TO KAN Y</b> → MEkanik, Termodinamik, Optik, Katı hâl, Atom, Nükleer, Yüksek enerji (+ Elektromanyetizma)."
])}`,
    basit: `<p>Fiziği büyük bir <b>hastane</b> gibi düşün. Hastanede her doktor her şeye bakmaz; göz doktoru, kalp doktoru ayrıdır. Fizikte de öyle:</p>
<ul><li>Top yuvarlanıyor mu? → <b>mekanik</b> bölümü</li><li>Çay soğuyor mu? → <b>termodinamik</b></li><li>Gözlüğün mü var? → <b>optik</b></li><li>Buzdolabı magneti → <b>elektromanyetizma</b></li><li>Telefonun şarjlı pili → <b>katı hâl</b></li><li>Lazer → <b>atom</b></li><li>Atomun tam ortası → <b>nükleer</b></li><li>Işıl ışıl neon tabela → <b>yüksek enerji ve plazma</b></li></ul>`,
    maddeler: [
      "Sekiz alt dalın hepsini saydım",
      "Alt dalların neden oluştuğunu söyledim",
      "Her dal için en az bir örnek verdim",
      "Atom fiziği ile nükleer fiziğin farkını açıkladım",
      "Plazmanın maddenin dördüncü hâli olduğunu söyledim",
      "Gökkuşağının neden optik konusu olduğunu anlattım"
    ],
    sorular: [
      S(1, "Isı ve sıcaklık konularıyla ilgilenen alt dal hangisidir?", ["Termodinamik", "Optik", "Mekanik", "Nükleer fizik"], "Isı, sıcaklık, hâl değişimi termodinamiğin konusudur."),
      K(1, "Işığın yansıma ve kırılmasını inceleyen alt dal nedir?", ["optik"], "Işık olayları optiğin konusudur."),
      K(1, "Maddenin dördüncü hâlinin adı nedir?", ["plazma", "plazma hali", "plazma hâli"], "Plazma, yüksek enerji ve plazma fiziğinde incelenir."),
      S(2, "Karbon-14 yöntemiyle bir fosilin yaşını belirlemek hangi alt dalla ilgilidir?", ["Nükleer fizik", "Optik", "Termodinamik", "Mekanik"], "Karbon-14 ile yaş tayini nükleer (çekirdek) fiziğin uygulamasıdır."),
      S(2, "Kristal yapılı maddelerin atom dizilişini inceleyen araştırmacı hangi alt dalda çalışır?", ["Katı hâl fiziği", "Nükleer fizik", "Elektromanyetizma", "Termodinamik"], "Kristal yapı = katı hâl fiziği."),
      S(2, "Aşağıdakilerden hangisi fiziğin alt dallara ayrılma nedenlerinden biri DEĞİLDİR?", ["Deney ve gözleme artık gerek kalmaması", "Bilgi birikiminin artması", "Çalışılan konuların geniş olması", "Karmaşıklığı giderme ihtiyacı"], "Deney ve gözlem fiziğin vazgeçilmezidir."),
      S(3, "Bir grup piknikte derenin akışını, teleskopla gökyüzünü, kamp ateşini ve pusulayı inceliyor. Hangi alt dalla ilgili bir gözlem yapılmamıştır?", ["Nükleer fizik", "Mekanik", "Optik", "Elektromanyetizma"], "Dere → mekanik, teleskop → optik, ateş → termodinamik, pusula → elektromanyetizma."),
      S(3, "Makine mühendisliğinde “dayanıklılık (mukavemet)” ve “ısı transferi” dersleri sırasıyla hangi alt dallarla ilgilidir?", ["Mekanik – Termodinamik", "Optik – Mekanik", "Atom fiziği – Nükleer fizik", "Termodinamik – Elektromanyetizma"], "Kuvvet altında dayanıklılık mekanik, ısı iletimi termodinamiktir.")
    ],
    acik: [
      A("Gökkuşağının oluşumu hangi alt dalla ilişkilidir? Gerekçesiyle açıkla.", ["Optik", "Işık yağmur damlasına girerken kırılır", "Damla içinde yansır ve çıkarken tekrar kırılır", "Beyaz ışık renklerine ayrılır"]),
      A("Bir evde fiziğin en az üç farklı alt dalına ait örnek bul ve her birini gerekçelendir.", ["Üç farklı alt dal adı", "Her dala uygun bir örnek (ör. yalıtım-termodinamik, ayna-optik, buzdolabı mıknatısı-elektromanyetizma)", "Her örnek için konu gerekçesi"]),
      A("Atom fiziği ile nükleer fiziği karşılaştır.", ["Atom fiziği: atomun yapısı, enerji düzeyleri, elektron dizilimi", "Nükleer fizik: çekirdek, çekirdek tepkimeleri, proton-nötron", "Her birine birer uygulama (lazer; nükleer enerji/yaş tayini)"])
    ],
    uret: n => O.uret("f2", [dalSor, dalSor, dalTers, dalFarkli, dalKisa, dogruSec("Fiziğin alt dalları", altD, altY), yanlisSec("Fiziğin alt dalları", altD, altY)], n),
    kartlar: [
      ["Kuvvet, hareket, denge hangi dal?", "Mekanik"],
      ["Elektrik yükü, akım, mıknatıs hangi dal?", "Elektromanyetizma"],
      ["Isı ve sıcaklık hangi dal?", "Termodinamik"],
      ["Işık olayları hangi dal?", "Optik"],
      ["Kristal yapılı katılar hangi dal?", "Katı hâl fiziği"],
      ["Elektron dizilimi ve enerji düzeyleri hangi dal?", "Atom fiziği"],
      ["Çekirdek tepkimeleri hangi dal?", "Nükleer fizik", "Diğer adı: çekirdek fiziği"],
      ["Atom altı parçacıklar ve maddenin 4. hâli hangi dal?", "Yüksek enerji ve plazma fiziği"],
      ["Elektromanyetizmaya yön bulmadan bir örnek?", "Pusula", "Mıknatıslı iğne"],
      ["Termodinamiğin binalardaki uygulaması?", "Isı yalıtımı"],
      ["Optiğin kablo uygulaması?", "Fiber optik kablo"],
      ["Nükleer fizikte yaş tayini yöntemi?", "Karbon-14"],
      ["Katı hâl fiziğinin ekran uygulaması?", "LCD ekran"],
      ["Yüksek enerji ve plazma fiziğinden bir lamba örneği?", "Neon lamba"],
      ["Bilimlerin sınıflandırılmasına katkı yapan Türk bilgini?", "Farabi"]
    ]
  };

  // =====================================================================
  // f3 · Fiziğe yön verenler
  // =====================================================================
  const bilimC = [
    ["Batlamyus'un astronomi çalışmalarını eleştiren bir eser yazdı", "İbnülheysem"],
    ["Görmenin, cisimden gelen ışığın göze ulaşmasıyla olduğunu açıkladı", "İbnülheysem"],
    ["Maddelerin yoğunluklarını ölçtü, hassas terazilerin ilk örneklerini icat etti", "Hazini"],
    ["Dinamiğin üç yasasını ve evrensel kütle çekim yasasını buldu", "Isaac Newton"],
    ["Özel ve Genel Görelilik teorilerini yayımladı", "Albert Einstein"],
    ["Radyum ve polonyum elementlerinin keşfinde Pierre Curie ile çalıştı", "Marie Curie"],
    ["Atom çekirdeğindeki nükleer kabuk yapısı çalışmalarıyla Nobel Ödülü aldı", "Maria Goeppert Mayer"],
    ["Eğitim alamadığı hâlde kitapçıda kendini yetiştirip deneyler yaptı", "Michael Faraday"],
    ["Faraday'ın matematikle ifade edemediği teorilerdeki boşluğu doldurdu", "James Maxwell"],
    ["ALS hastalığına rağmen evrenle ilgili çalışmalarını sürdürdü", "Stephen Hawking"]
  ];
  const bilimKisa = [
    ["Fi'ş-Şükûk Alâ Batlamyus (Batlamyus'a şüpheler) eserini yazan bilim insanı kimdir?", ["ibnülheysem", "ibnül heysem", "ibni heysem", "ibn heysem", "ibnülheysam", "ibnulheysem"], "İbnülheysem bu eserinde eleştirel düşüncenin ve şüphenin önemini vurgular."],
    ["XII. yüzyılda yoğunluk ölçümü ve teraziler üzerine çalışan bilim insanı kimdir?", ["hazini", "el hazini", "elhazini", "hâzinî"], "Hazini'nin terazileri hassas terazilerin ilk örneklerindendir."],
    ["“Daha ileriyi görebildiysem omuzlarından baktığım devler sayesinde” anlamındaki sözü kim söyledi? (soyadını yaz)", ["newton", "isaac newton", "ısaac newton", "nevton"], "Newton, Galileo ve Kepler gibi öncülere borcunu belirtti."],
    ["E = m·c² bağıntısıyla tanınan bilim insanı kimdir? (soyadını yaz)", ["einstein", "albert einstein", "aynştayn"], "Albert Einstein."],
    ["Fizik ve kimya alanlarında Nobel Ödülü alan kadın bilim insanı kimdir? (soyadını yaz)", ["curie", "marie curie", "küri", "marie küri", "madam curie"], "Marie Curie."],
    ["Matematik eksiği yüzünden teorilerini formülle yazamayan, kendi kendini yetiştiren bilim insanı kimdir? (soyadını yaz)", ["faraday", "michael faraday"], "Michael Faraday; boşluğu James Maxwell doldurdu."],
    ["1963'te ALS hastalığına yakalanan fizikçi kimdir? (soyadını yaz)", ["hawking", "stephen hawking", "havking"], "Stephen Hawking."]
  ];
  const bilimD = [
    "İbnülheysem bilgi edinirken eleştirel düşünce ve şüphenin önemini vurgulamıştır.",
    "Hazini maddelerin yoğunluklarının ölçülmesiyle ilgilenmiştir.",
    "Newton, Galileo ve Kepler'in yasalarından yararlanmıştır.",
    "Einstein bazı denklemlerinde matematikçilerden ve meslektaşlarından yardım almıştır.",
    "Faraday bilimsel eğitim almadığı hâlde kendi olanaklarıyla deneyler yapmıştır.",
    "Feza Gürsey, Asım Orhan Barut ve Behram Kurşunoğlu teorik çalışmalarıyla dünyada tanınmıştır.",
    "Bilim insanları farklı ülke, kültür ve ekonomik koşullardan gelebilir.",
    "Bilim insanları gerektiğinde çalışmalarını baştan ele alır."
  ];
  const bilimY = [
    ["İbnülheysem, görmenin gözden çıkan ışınlarla olduğunu savunmuştur.", "Bu görüşe karşı çıkmıştır: öyle olsaydı karanlıkta da görebilirdik."],
    ["Hazini'nin yoğunluk ölçümleri bugünkü değerlerden tamamen farklıdır.", "Günümüzde cihazlarla bulunan değerlere çok yakındır."],
    ["Newton hiçbir bilim insanının çalışmasından yararlanmadığını söylemiştir.", "Başarısını omuzlarından baktığı devlere borçlu olduğunu söylemiştir."],
    ["Einstein üniversiteden mezun olur olmaz kendi alanında iş bulmuştur.", "Uzun süre kendi alanında iş bulamamıştır."],
    ["Faraday çok iyi bir matematik eğitimi almıştır.", "Matematik bilgisi eksikti; teorilerini matematikle ifade edemedi."],
    ["Bilim insanı olmak için mutlaka zengin bir aileden gelmek gerekir.", "Araştırma tutkusu ve çalışma azmiyle güçlükler aşılabilir."],
    ["Bilim insanı eleştiriye kapalı olmalıdır.", "Bilim insanı eleştiriye açık, objektif ve sorgulayıcıdır."],
    ["Stephen Hawking hastalandıktan sonra bilimsel çalışmayı bırakmıştır.", "Çalışmaya devam etti, kitapları çok sattı."]
  ];
  const yillar = [
    ["Curie'lerin radyum ve polonyumu keşfetmesi", 1898], ["Einstein'ın üniversiteden mezun olması", 1900], ["Einstein'ın Özel Görelilik makalesini yayımlaması", 1905],
    ["Einstein'ın Genel Görelilik teorisini yayımlaması", 1915], ["Hawking'in ALS hastalığına yakalanması", 1963]
  ];
  const ozellikler = ["Meraklı", "Kararlı", "Çalışkan", "Sabırlı", "Açık fikirli", "Azimli", "Eleştiriye açık", "Objektif (tarafsız)", "Sorgulayıcı", "Evrensel düşünen"];
  const zitlar = ["Ön yargılı", "Vazgeçmeye hazır", "Eleştiriye kapalı", "Sorgulamadan kabul eden", "Meraksız", "Sabırsız", "Taraflı", "Kendi fikrine körü körüne bağlı"];
  const ozellikSor = () => S(1, "Hangisi bir bilim insanında beklenen özelliklerden DEĞİLDİR?", [sec(zitlar), ...karis(ozellikler).slice(0, 3)], "Bilim insanı meraklı, sabırlı, kararlı, objektif, sorgulayıcı ve eleştiriye açıktır.");

  const zaman = svg(230, "Zaman çizgisi: kitapta geçen bazı tarihler",
    cizgi(70, 12, 70, 215) + [["XII. yy", "Hazini: yoğunluk, teraziler"], ["1898", "Curie'ler: radyum, polonyum"], ["1905", "Einstein: Özel Görelilik"], ["1915", "Einstein: Genel Görelilik"], ["1963", "Hawking: ALS tanısı"]]
      .map(([y, t], i) => { const h = 25 + i * 45; return daire(70, h, 6, "r" + (i % 4)) + yazi(58, h + 4, y, "sag") + yazi(84, h + 4, t, "sol"); }).join(""));

  const gorme = svg(180, "İbnülheysem'e göre görme: ışık cisimden sekip göze gelir",
    daire(40, 40, 20, "r1") + yazi(40, 78, "ışık") + ok(62, 50, 140, 118) + `<rect x="125" y="120" width="40" height="40" class="r2"/>` + yazi(145, 176, "cisim")
    + ok(166, 122, 262, 72) + `<ellipse cx="282" cy="62" rx="24" ry="15" class="zar"/>` + daire(282, 62, 7, "uc") + yazi(282, 100, "göz"));

  const f3 = {
    id: "f3", ad: "Fizik Bilimine Yön Verenler", sayfa: "29-35",
    anlatim: `
<p>Bugün bildiğimiz fizik, merak eden ve vazgeçmeyen insanların emeğiyle oluştu. Bir bilim insanını anlamak için yaşamına, yaşadığı döneme, çalışmalarına ve çalışma biçimine bakarız.</p>
${hatirla("alt dallar", "Optik = ışık; atom fiziği = atomun yapısı; nükleer fizik = çekirdek; mekanik = kuvvet ve hareket.")}
<h3>İbnülheysem 👁️</h3>
<p><i>Makale Fi'ş-Şükûk Alâ Batlamyus</i> adlı eserinde <b>Batlamyus'un</b> astronomi çalışmalarını eleştirir. Ona göre gerçek bilgiye ulaşmak için metni <b>sorgulamak</b>, ayrıntıları titizlikle incelemek ve <b>kendi düşüncelerinin etkisinde kalmamak</b> gerekir. Yani: <b>eleştirel düşünce ve şüphe</b>.</p>
<p><b>Görme örneği:</b> Antik Dönem'de “gözden ışın çıkar, nesnelere değince görürüz” deniyordu. İbnülheysem karşı çıktı: Öyle olsaydı <b>karanlıkta da görebilirdik</b>. Ona göre ışık cisimden <b>sekip göze ulaşınca</b> görürüz. Bu, optikte büyük ilerleme sağladı.</p>
${gorme}
<h3>Hazini ⚖️</h3>
<p><b>XII. yüzyılda</b> maddelerin <b>yoğunluklarının</b> ölçülmesiyle ilgilendi. İcat ettiği teraziler, bugün kimya laboratuvarlarındaki <b>hassas terazilerin</b> ilk örnekleridir. Hesapları günümüzde cihazlarla bulunan değerlere çok yakındır. “Terazinin doğruluğu, fizik gözlemlerine ve ispatlara dayanır.” diyerek <b>gözlem ve kanıtın</b> önemini anlatmıştır.</p>
<h3>Isaac Newton 🍎</h3>
<p><b>Galileo Galilei</b> ve <b>Johannes Kepler'in</b> yasalarından hareketle <b>dinamiğin üç yasasını</b> ve <b>evrensel kütle çekim yasasını</b> buldu. “Daha ileriyi görebildiysem bunu omuzlarından baktığım devlere borçluyum.” sözü, bilimin <b>birikerek</b> ilerlediğini ve alçak gönüllülüğü gösterir.</p>
<h3>Albert Einstein 🧠</h3>
<ul>
<li>Çocukken yaşıtlarından geç konuştu; ilk yıllarda okula alışmakta zorlandı.</li>
<li>Mühendis amcası sayesinde cebir ve geometriyi sevdi, derslerinde başarılı oldu.</li>
<li>Küçükken hediye gelen bir <b>pusula</b> onu çok etkiledi: iğne görünür bir mekanizma olmadan neden hep kuzeyi gösteriyordu?</li>
<li><b>1900</b>'de üniversiteyi bitirdi, bir süre iş teklifi almadı.</li>
<li><b>1905</b>: Özel Görelilik ve kuantum mekaniğinin temellerine dair makaleler; ünlü <b>E = m · c²</b> bağıntısı.</li>
<li><b>1915</b>: Genel Görelilik. Hızlanan asansörler gibi durumları hayal ederek <b>düşünce deneyleri</b> yaptı, sonra denklemlere döktü.</li>
<li>Fikirlerine direnenler olsa da yılmadı; matematikçilerden yardım aldı, başkalarına da yardım etti.</li>
</ul>
<p>Sözü: “Bende özel yetenek arayanlar yanılıyorlar, sadece derin bir anlama merakım var.” → vurgu <b>merak</b>.</p>
<h3>Marie Curie ve diğerleri ☢️</h3>
<p><b>Marie Curie</b> ve eşi <b>Pierre Curie</b>, radyoaktivite araştırırken <b>1898</b>'de <b>radyum</b> ve <b>polonyum</b> elementlerini keşfetti. Marie Curie <b>fizik ve kimya</b> alanlarında Nobel Ödülü aldı.</p>
<p><b>Maria Goeppert Mayer</b>, atom çekirdeğindeki <b>nükleer kabuk</b> yapısı çalışmalarıyla fizik Nobel'i alan <b>ikinci kadın</b> oldu.</p>
<h3>Türk bilim insanları 🇹🇷</h3>
<p><b>Feza Gürsey</b>, <b>Asım Orhan Barut</b> ve <b>Behram Kurşunoğlu</b>, atom fiziği konusunda çalıştı; teorik araştırmalarıyla <b>dünya çapında tanındı</b> ve genç araştırmacılara ilham verdi.</p>
<h3>Faraday ve Maxwell 🤝</h3>
<p><b>Michael Faraday</b> yoksul bir ailenin çocuğuydu; 13 yaşında çalışmaya başladı, eğitimine devam edemedi. Çalıştığı kitapçıda okuyarak kendini yetiştirdi, kendi olanaklarıyla deney yaptı. Matematiği eksik olduğu için teorilerini matematiksel yazamadı. Bu boşluğu iyi eğitim almış <b>James Maxwell</b> doldurdu.</p>
<h3>Stephen Hawking 🌌</h3>
<p>Oxford'da doğa bilimleri okudu, Cambridge'de doktora yaptı, profesör oldu. <b>1963</b>'te <b>ALS</b> hastalığına yakalandı; hastalık sinir sistemini yavaş yavaş felç etti ve yıllarca tekerlekli sandalye kullandı. Yine de çalıştı; kitapları çok sattı. Özellikleri: hedefinin peşinden gitme, sabır, kararlılık, azim, çalışkanlık.</p>
${zaman}
<h3>Bilim insanının genel özellikleri</h3>
<table><tr><th>Özellik</th><th>Ne demek?</th></tr>
<tr><td>Meraklı</td><td>“Neden?” diye sorar</td></tr>
<tr><td>Sorgulayıcı</td><td>Hazır bilgiyi hemen kabul etmez</td></tr>
<tr><td>Sabırlı, kararlı, azimli</td><td>Uzun süren işi bırakmaz</td></tr>
<tr><td>Çalışkan</td><td>Daha fazla bilgi için uğraşır</td></tr>
<tr><td>Objektif</td><td>Tarafsız, kanıta bakar</td></tr>
<tr><td>Açık fikirli, eleştiriye açık</td><td>Yanlışını kabul edebilir</td></tr>
<tr><td>Evrensel düşünen</td><td>Bilgiyi bütün insanlık için düşünür</td></tr></table>
<p>Bilim insanı önceki çalışmaları inceler, probleme odaklanır, olası çözümleri gözden geçirir ve <b>deneye dayalı</b> yöntemlerle yeni çözümler üretir.</p>
${karistirma([
  "<b>İbnülheysem</b> = ışık/görme ve şüphe; <b>Hazini</b> = yoğunluk/terazi.",
  "<b>Newton</b> dinamik ve kütle çekim; <b>Einstein</b> görelilik.",
  "<b>Faraday</b> kendi kendini yetiştiren deneyci; <b>Maxwell</b> teoriyi matematiğe döken.",
  "<b>Marie Curie</b> radyum-polonyum; <b>Maria Goeppert Mayer</b> nükleer kabuk. İkisinin adı benziyor!"
])}
${ozet([
  "İbnülheysem: şüphe, eleştiri, görme açıklaması. Hazini: yoğunluk ve hassas terazi.",
  "Newton: üç hareket (dinamik) yasası + kütle çekim. Einstein: görelilik, E = m·c².",
  "Curie: radyum, polonyum. Goeppert Mayer: çekirdek kabukları.",
  "Gürsey, Barut, Kurşunoğlu: dünyaca tanınan Türk fizikçiler.",
  "Faraday + Maxwell: merak ve eğitim birbirini tamamladı. Hawking: engele rağmen azim."
])}`,
    basit: `<p>Fiziği uzun bir <b>bayrak yarışı</b> gibi düşün. Her bilim insanı bayrağı biraz ileri taşıyıp sonrakine verir.</p>
<p>Örnek: Faraday deneyle “bakın, böyle bir şey oluyor!” dedi ama matematiğini yazamadı. Maxwell bayrağı aldı, matematiğini yazdı. Newton da “önümdeki devlerin omzundan baktım” diyerek aynı şeyi anlattı.</p>
<p>Koşuculardan beklenen: merak, sabır ve “emin miyim?” diye sormak.</p>`,
    maddeler: [
      "İbnülheysem'in şüpheci yaklaşımını ve görme açıklamasını anlattım",
      "Hazini'nin yoğunluk ve terazi çalışmalarını söyledim",
      "Newton ile Einstein'ın birer büyük çalışmasını söyledim",
      "Marie Curie'nin keşfettiği iki elementi söyledim",
      "Faraday ile Maxwell'in birbirini nasıl tamamladığını anlattım",
      "En az iki Türk fizikçisinin adını söyledim",
      "Bilim insanının en az beş özelliğini saydım"
    ],
    sorular: [
      S(1, "Dinamiğin üç yasasını ve evrensel kütle çekim yasasını kim bulmuştur?", ["Isaac Newton", "Albert Einstein", "Michael Faraday", "Hazini"], "Newton, Galileo ve Kepler'in çalışmalarından hareket etti."),
      K(1, "Marie ve Pierre Curie'nin keşfettiği iki elementten birini yaz.", ["radyum", "polonyum", "radyum ve polonyum", "polonyum ve radyum"], "1898'de radyum ve polonyum keşfedildi."),
      S(1, "Hazini daha çok hangi konudaki çalışmalarıyla bilinir?", ["Yoğunluk ölçümü ve teraziler", "Görelilik", "Kara delikler", "Parçacık hızlandırıcılar"], "Terazileri hassas terazilerin ilk örneklerindendir."),
      S(2, "İbnülheysem, “gözden çıkan ışınlarla görürüz” görüşüne hangi gerekçeyle karşı çıkmıştır?", ["Bu doğru olsaydı karanlıkta da görebilirdik", "Gözde hiç sıvı bulunmaz", "Işık yalnızca suda yayılır", "Teleskop henüz icat edilmemişti"], "Karanlıkta göremiyorsak görmek için cisimden ışık gelmelidir."),
      S(2, "Einstein'ın “özel yetenek değil, derin bir anlama merakı” sözü hangi özelliği vurgular?", ["Meraklı olmak", "Zengin olmak", "Ön yargılı olmak", "Tek başına çalışmak"], "Vurgu meraktır."),
      S(2, "Faraday'ın teorilerindeki matematiksel boşluğu kim doldurmuştur?", ["James Maxwell", "Stephen Hawking", "Feza Gürsey", "Johannes Kepler"], "Maxwell aldığı iyi eğitimle teoriyi matematiğe döktü."),
      S(3, "Newton'ın “devlerin omuzlarından baktım” sözünden en uygun çıkarım hangisidir?", ["Bilim, önceki çalışmaların üzerine birikerek ilerler", "Bilim insanı başkalarının çalışmalarını okumamalıdır", "Yeni buluş yalnızca tesadüfle olur", "Eski bilgiler her zaman yanlıştır"], "Devler: Galileo ve Kepler gibi öncüler."),
      S(3, "Bir öğrenci okuduğu bilgiyi hemen kabul etmiyor, kanıt arıyor ve kendi ön yargısını da sorguluyor. Bu tutum en çok kimin vurguladığı yaklaşıma uyar?", ["İbnülheysem", "Hawking'in ALS ile mücadelesi", "Hazini'nin terazi yapımı", "Curie'nin element keşfi"], "İbnülheysem eleştirel düşünce ve şüpheyi vurgular.")
    ],
    acik: [
      A("Faraday'ın yaşamından hareketle onun kişilik özellikleri hakkında çıkarımlar yap.", ["Yoksulluk ve eğitim eksikliğine rağmen vazgeçmemesi (azim)", "Okuyarak kendini yetiştirmesi (öğrenme isteği)", "Kendi olanaklarıyla deney yapması (merak, çalışkanlık)", "Matematik eksiğinin bir boşluk oluşturması ve Maxwell'in doldurması"]),
      A("İki bilim insanı seç; çalışmalarını ve bilime etkilerini yaz.", ["İki bilim insanının adı", "Her birinin doğru bir çalışması", "Çalışmaların bilime ya da topluma etkisi"]),
      A("Bir bilim insanında bulunması gereken dört özelliği örnek kişilerle açıkla.", ["Dört özellik (merak, sabır, sorgulama, azim vb.)", "Her özelliğe uygun örnek kişi", "Özelliğin bilimsel çalışmaya neden gerekli olduğu"])
    ],
    uret: n => O.uret("f3", [
      eslestir(bilimC, x => `“${x}.” Bu kimdir?`, 1),
      tersEslestir(bilimC, a => `Hangisi ${a} için söylenebilir?`, 2),
      dogruSec("Bilim insanları", bilimD, bilimY),
      yanlisSec("Bilim insanları", bilimD, bilimY),
      siraSor(yillar), ozellikSor, kisaSor(bilimKisa)
    ], n),
    kartlar: [
      ["Fi'ş-Şükûk Alâ Batlamyus kimin eseri?", "İbnülheysem", "Şüphe = Şükûk"],
      ["İbnülheysem'e göre nasıl görürüz?", "Işık cisimden sekip göze gelince"],
      ["XII. yüzyılda yoğunluk ve terazi çalışan bilim insanı?", "Hazini", "Hazini → hassas terazi"],
      ["Dinamiğin üç yasasını kim buldu?", "Isaac Newton"],
      ["Newton'ın yararlandığı iki “dev”?", "Galileo ve Kepler"],
      ["Özel Görelilik makalesinin yılı?", "1905"],
      ["Genel Görelilik teorisinin yılı?", "1915"],
      ["Einstein'ı çocukken etkileyen hediye?", "Pusula"],
      ["Radyum ve polonyumu kimler keşfetti?", "Marie ve Pierre Curie"],
      ["Nükleer kabuk çalışmalarıyla Nobel alan kadın?", "Maria Goeppert Mayer"],
      ["Dünyaca tanınan üç Türk fizikçi?", "Feza Gürsey, Asım Orhan Barut, Behram Kurşunoğlu", "Feza – Barut – Kurşun"],
      ["Kitapçıda kendi kendini yetiştiren bilim insanı?", "Michael Faraday"],
      ["Faraday'ın matematik boşluğunu kim doldurdu?", "James Maxwell"],
      ["ALS'ye rağmen çalışmayı sürdüren fizikçi?", "Stephen Hawking"]
    ]
  };

  // =====================================================================
  // f4 · Kurumlar ve kariyer
  // =====================================================================
  const kurumC = [
    ["Araştırma-geliştirme çalışmaları için burs, ödül ve proje fonu sağlar; bilim kitapları ve dergileri yayımlar", "TÜBİTAK"],
    ["Nükleer santrallerin tasarımı ve güvenliği, radyoaktif atık yönetimi üzerine çalışan Türk kurumu", "TENMAK"],
    ["Türkiye'de maden ve enerji arama, jeoloji ve jeofizik çalışmaları yapar", "MTA"],
    ["Türkiye'nin uzay ve havacılık alanındaki devlet kuruluşu", "TUA"],
    ["1975'te Türk Silahlı Kuvvetlerinin haberleşme ihtiyacını millî imkânlarla karşılamak için kuruldu", "ASELSAN"],
    ["Büyük Hadron Çarpıştırıcısı'nın bulunduğu parçacık fiziği laboratuvarı", "CERN"],
    ["ABD'nin uzay çalışmalarını yürüten araştırma merkezi", "NASA"],
    ["Merkezi Paris'te kurulan, hükûmetler arası uzay organizasyonu", "ESA"]
  ];
  const ACILIM = [
    ["TÜBİTAK", "Türkiye Bilimsel ve Teknolojik Araştırma Kurumu"],
    ["TENMAK", "Türkiye Enerji, Nükleer ve Maden Araştırma Kurumu"],
    ["MTA", "Maden Tetkik ve Arama Genel Müdürlüğü"],
    ["TUA", "Türkiye Uzay Ajansı"],
    ["ASELSAN", "Askerî Elektronik Sanayi"],
    ["CERN", "Avrupa Nükleer Araştırma Merkezi"],
    ["NASA", "Amerika Ulusal Havacılık ve Uzay Dairesi"],
    ["ESA", "Avrupa Uzay Ajansı"]
  ];
  const kariyerC = [
    ["Üniversite ve enstitülerde öğretim üyesi ya da araştırmacı olmak", "Akademik kariyer"],
    ["Yazılım geliştirme, sistem analizi, veri bilimi alanında çalışmak", "Bilgi teknolojileri"],
    ["Radyoloji, nükleer tıp ve radyoterapi alanında çalışmak", "Medikal fizik"],
    ["Ortaöğretim kurumlarında fizik öğretmenliği yapmak", "Eğitim alanı"],
    ["Savunma, enerji, malzeme bilimi alanında özel sektör ya da kamuda araştırmacı olmak", "Araştırma geliştirme (AR-GE)"]
  ];
  const kurumD = [
    "Bilimsel araştırma merkezlerinde farklı disiplinlerden uzmanlar birlikte çalışır.",
    "Bilimsel araştırma merkezlerinin amaçlarından biri bilimi yaygınlaştırmaktır.",
    "CERN atom altı parçacıkları incelemek için parçacık hızlandırıcıları kullanır.",
    "Büyük Hadron Çarpıştırıcısı yaklaşık 27 km uzunluğunda halka şeklindedir.",
    "World Wide Web (WWW) CERN'de geliştirilmiştir.",
    "ASELSAN'da fizikçiler ve fizik mühendisleri de çalışır.",
    "Fizik bölümü mezunları yüksek lisans ya da doktora yaparak farklı sektörlerde çalışabilir.",
    "Kurum ziyaretleri ve çalışanlarla söyleşiler kariyer planlamasında yararlıdır."
  ];
  const kurumY = [
    ["CERN, 1975'te Türk Silahlı Kuvvetleri için kurulmuştur.", "Bu ASELSAN'dır; CERN 1954'te kurulmuştur."],
    ["Büyük Hadron Çarpıştırıcısı yerin 100 km üstündeki bir uydudadır.", "Yerin yaklaşık 100 metre altındadır."],
    ["Bilimsel araştırma merkezlerinde yalnızca fizikçiler çalışır.", "Farklı disiplinler ve mühendislik alanları birlikte çalışır."],
    ["MTA'nın asıl görevi parçacık çarpıştırmaktır.", "MTA yer bilimleri ve madencilik alanında arama ve araştırma yapar."],
    ["TUA yalnızca maden arayan bir kuruluştur.", "TUA uzay ve havacılık alanında çalışır."],
    ["ESA, ABD'ye bağlı bir uzay kuruluşudur.", "ESA Avrupa Uzay Ajansı'dır; ABD'ninki NASA'dır."],
    ["Fizik okuyan biri yalnızca öğretmen olabilir.", "Akademi, AR-GE, medikal fizik, bilgi teknolojileri gibi alanlar da vardır."],
    ["TÜBİTAK bilim alanındaki yayın çıkarmaz.", "TÜBİTAK'ın kitap ve dergi gibi yayınları vardır."]
  ];
  const kurumYil = [["CERN fikrinin Louis de Broglie tarafından ortaya atılması", 1949], ["CERN'ün 12 ülkeyle resmen kurulması", 1954], ["ASELSAN'ın kurulması", 1975],
    ["Curie'lerin radyumu keşfetmesi", 1898], ["Einstein'ın Genel Göreliliği yayımlaması", 1915]];
  const acilimSor = () => {
    const [k, a] = sec(ACILIM);
    return Math.random() < 0.5
      ? S(1, `${k} kısaltmasının açılımı hangisidir?`, [a, ...karis(ACILIM.filter(x => x[0] !== k)).slice(0, 3).map(x => x[1])], `${k}: ${a}.`)
      : K(2, `“${a}” kuruluşunun kısaltması nedir?`, [k.toLocaleLowerCase("tr"), ...(k === "TÜBİTAK" ? ["tubitak"] : [])], `Kısaltması ${k}.`);
  };

  const cern = svg(215, "Büyük Hadron Çarpıştırıcısı: yer altında dev bir halka (temsilî)",
    cizgi(10, 40, 310, 40) + yazi(60, 30, "yer yüzeyi") + ok(160, 42, 160, 88) + ok(160, 88, 160, 42) + yazi(215, 70, "≈ 100 m derin")
    + `<ellipse cx="160" cy="135" rx="120" ry="45" class="egri"/>` + daire(60, 110, 7, "o") + daire(260, 110, 7, "h") + daire(160, 180, 11, "r1")
    + yazi(160, 130, "halka ≈ 27 km") + yazi(160, 148, "protonlar çarpıştırılır") + yazi(160, 208, "çarpışma noktası"));

  const yol = O.dikeyAkis("Kariyer keşfi için bir yol", ["İlgini ve merakını belirle", "Kurum ve meslekleri araştır", "Ziyaret, söyleşi, danışmanlık", "Üniversite bölümünü seç", "Yüksek lisans / doktora"]);

  const f4 = {
    id: "f4", ad: "Fizikle İlgili Kurumlar ve Kariyer Keşfi", sayfa: "36-44",
    anlatim: `
<p>“Fizik okursam ne olurum?” sorusunun cevabı bu konuda. Önce fizik çalışmalarının yapıldığı yerlere bakalım.</p>
<h3>1) Bilimsel araştırma merkezi nedir?</h3>
<p>Bilim insanlarının <b>deney yapabildiği</b>, birlikte çalıştığı, bilgi, tecrübe ve yöntem paylaşıp fikir alışverişi yaptığı yerlerdir.</p>
<p><b>Amaçları:</b> bilimi yaygınlaştırmak, teknolojiyi anlaşılır ve ulaşılabilir kılmak, uygulamalı etkinliklerle bilim-teknoloji farkındalığı oluşturmak.</p>
<h3>2) Türkiye'deki kurumlar 🇹🇷</h3>
<p><b>TÜBİTAK</b> (Türkiye Bilimsel ve Teknolojik Araştırma Kurumu): araştırma-geliştirmeyi (<b>AR-GE</b>) destekler ve koordine eder; kitap-dergi yayımlar; <b>burs, ödül, proje fonu</b> verir. Fizikçileri temel ve uygulamalı araştırma yapar.</p>
<p><b>TENMAK</b> (Türkiye Enerji, Nükleer ve Maden Araştırma Kurumu): enerji, maden, iyonlaştırıcı radyasyon, parçacık hızlandırıcı ve nükleer teknoloji. Fizikçiler <b>nükleer santral</b> tasarımı-güvenliği, radyasyondan korunma, <b>radyoaktif atık</b> yönetimiyle uğraşır.</p>
<p><b>MTA</b> (Maden Tetkik ve Arama Genel Müdürlüğü): yer bilimleri ve madencilik; maden ve enerji arama, jeoloji-<b>jeofizik</b>, deniz araştırmaları. Verileri doğal afet risklerini belirlemeye de yarar.</p>
<p><b>TUA</b> (Türkiye Uzay Ajansı): uzay ve havacılık bilimi ve teknolojisi; nitelikli insan yetiştirmeyi ve uluslararası iş birliğini hedefler.</p>
<p><b>ASELSAN</b> (Askerî Elektronik Sanayi): <b>1975</b>'te TSK'nin haberleşme ihtiyacını millî imkânlarla karşılamak için kuruldu. Haberleşme, radar, insansız sistemler, hava savunma, güvenlik, ulaştırma, sağlık teknolojileri. 10.000'e yakın çalışanı arasında fizikçi ve fizik mühendisleri vardır. Sağlık alanında <b>MR cihazı</b> geliştirmiş, solunum cihazı üretimine katkı vermiştir.</p>
<h3>3) Uluslararası kurumlar 🌍</h3>
<p><b>CERN</b> (Avrupa Nükleer Araştırma Merkezi): dünyanın en büyük <b>parçacık fiziği</b> laboratuvarı. II. Dünya Savaşı'ndan sonra Avrupa'da bilim gelişsin diye kuruldu. Fikir <b>1949</b>'da <b>Louis de Broglie</b>'den geldi; <b>1954</b>'te <b>12 ülke</b> ile resmen kuruldu. <b>Cenevre</b> yakınında, <b>Fransa-İsviçre sınırındadır</b>.</p>
<p>En ünlü cihazı <b>Büyük Hadron Çarpıştırıcısı (LHC)</b>: protonları ışık süratine yakın süratlerde çarpıştırır; yeni ortaya çıkan parçacıklar incelenir.</p>
${cern}
<p>CERN'den günlük hayata: <b>World Wide Web</b>, dokunmatik ekran, tıbbi görüntüleme teknolojileri. Türkiye'nin CERN ile <b>ortak üyelik anlaşması</b> vardır.</p>
<p><b>NASA</b> (Amerika Ulusal Havacılık ve Uzay Dairesi): ABD'de uzay programlarını yürütür. <b>ESA</b> (Avrupa Uzay Ajansı): uzayı keşfetmek için Paris'te kurulmuş, hükûmetler arası kuruluştur. Buralarda fizikçi ve <b>astrofizikçiler</b> gezegen, yıldız, galaksi ve kara delik araştırır.</p>
<h3>4) Disiplinler birlikte çalışır</h3>
${hatirla("disiplin", "Fizik, kimya, biyoloji gibi bilim alanlarının her biri bir disiplindir. Büyük projelerde birlikte çalışırlar.")}
<p>Bu kurumlarda fizik, kimya, biyoloji ve mühendislikler birbirine katkı sağlar. Uzmanlar farklı alanlarda da eğitim alıp uzmanlığını genişletebilir.</p>
<h3>5) Kariyer olanakları 💼</h3>
<table><tr><th>Alan</th><th>Ne yapılır?</th></tr>
<tr><td>Akademik kariyer</td><td>Üniversite/enstitüde öğretim üyesi, araştırmacı</td></tr>
<tr><td>Bilgi teknolojileri</td><td>Yazılım, sistem analizi, veri bilimi, yapay zekâ</td></tr>
<tr><td>Medikal fizik</td><td>Radyoloji, nükleer tıp, radyoterapi</td></tr>
<tr><td>Eğitim</td><td>Ortaöğretimde fizik öğretmenliği</td></tr>
<tr><td>AR-GE</td><td>Savunma, enerji, malzeme bilimi, biyofizik</td></tr></table>
<p>Fizik bölümü mezunları <b>yüksek lisans</b> veya <b>doktora</b> yapıp farklı sektörlerde çalışabilir. Kariyer planlarken kurum <b>ziyaretleri</b>, çalışanlarla <b>söyleşiler</b> ve <b>kariyer planlama merkezleri</b> çok işe yarar. Bilgiyi <b>güvenilir kaynaktan</b> al.</p>
${yol}
<p><b>Örnek 1:</b> İnsan sağlığına ve elektronik düzeneklere meraklı bir öğrenci → medikal fizik ya da biyomedikal alanı düşünebilir.</p>
<p><b>Örnek 2:</b> “Evren nasıl oluştu?” diye merak edip teleskopla gözlem yapan biri → fizik, astronomi ve uzay bilimleri; hedef kurum TUA, ESA, NASA olabilir.</p>
<p><b>Örnek 3:</b> Makine mühendisi olmak isteyen biri özellikle <b>mekanik, termodinamik ve katı hâl fiziği</b> bilmelidir.</p>
<p><b>Neden önemli?</b> Yerli teknoloji geliştirmek dışa bağımlılığı azaltır ve rekabet gücünü artırır. Araştırmaları desteklemek <b>beyin göçünü</b> (yetişmiş insanların başka ülkeye gitmesi) önlemeye yardım eder.</p>
${karistirma([
  "<b>TUA</b> Türkiye, <b>ESA</b> Avrupa, <b>NASA</b> ABD uzay kurumu.",
  "<b>MTA</b> maden <i>arama</i>; <b>TENMAK</b> enerji, nükleer ve maden <i>araştırma</i> (nükleer teknoloji).",
  "<b>CERN</b>'ün adında “nükleer” geçer ama bugün bilinen işi <b>parçacık fiziği</b> araştırmasıdır.",
  "“100” LHC'nin derinliği (metre), “27” halkanın uzunluğudur (km)."
])}
${ozet([
  "Araştırma merkezleri: deney, iş birliği, bilimi yaygınlaştırma.",
  "Türkiye: TÜBİTAK, TENMAK, MTA, TUA, ASELSAN. Dünya: CERN, NASA, ESA.",
  "CERN: 1954, Cenevre yakını, LHC (27 km, 100 m derin), WWW.",
  "Kariyer: akademi, bilgi teknolojileri, medikal fizik, eğitim, AR-GE."
])}`,
    basit: `<p>Kurumları bir <b>mahallenin dükkânları</b> gibi düşün:</p>
<ul><li><b>TÜBİTAK</b>: projene destek ve burs veren yer</li><li><b>TENMAK</b>: enerji ve nükleer uzmanı</li><li><b>MTA</b>: yerin altında maden arayan</li><li><b>ASELSAN</b>: radar, haberleşme yapan elektronik atölyesi</li><li><b>TUA, NASA, ESA</b>: uzaya bakanlar</li><li><b>CERN</b>: minicik parçacıkları dev bir pistte çarpıştıran yer</li></ul>
<p>Kariyer keşfi de ayakkabı denemeye benzer: araştır, ziyaret et, konuş; hangisi sana uyuyor bak.</p>`,
    maddeler: [
      "Bilimsel araştırma merkezinin ne olduğunu ve amaçlarını anlattım",
      "En az üç Türk kurumunu göreviyle söyledim",
      "CERN'ün yerini, kuruluş yılını ve LHC'yi anlattım",
      "CERN, NASA ve ESA'yı birbirinden ayırdım",
      "Fizikle ilgili en az dört kariyer alanı saydım",
      "Kendi ilgime uygun bir meslek ve fizikle ilişkisini söyledim"
    ],
    sorular: [
      S(1, "Büyük Hadron Çarpıştırıcısı hangi kurumdadır?", ["CERN", "MTA", "ASELSAN", "TÜBİTAK"], "LHC, CERN'ün en ünlü cihazıdır."),
      K(1, "Türkiye Uzay Ajansı'nın kısaltması nedir?", ["tua"], "TUA."),
      S(1, "Yer bilimleri ve madencilik alanında arama yapan Türk kurumu hangisidir?", ["MTA", "ESA", "NASA", "CERN"], "MTA: Maden Tetkik ve Arama."),
      S(2, "Radyoterapi ve nükleer tıp alanında çalışmak isteyen bir fizikçi hangi kariyer alanını seçer?", ["Medikal fizik", "Eğitim alanı", "Bilgi teknolojileri", "Jeofizik araştırması"], "Medikal fizik hastanelerdeki fizik uygulamalarıdır."),
      K(2, "World Wide Web (WWW) hangi araştırma merkezinde geliştirildi?", ["cern", "sörn"], "WWW, CERN'de geliştirildi."),
      S(2, "Aşağıdakilerden hangisi bilimsel araştırma merkezlerinin amaçlarından biri değildir?", ["Bilimsel bilgiyi herkesten gizlemek", "Bilimi yaygınlaştırmak", "Teknolojiyi anlaşılabilir ve ulaşılabilir kılmak", "Bilim ve teknoloji farkındalığı oluşturmak"], "Amaç paylaşmak ve yaymaktır."),
      S(3, "Nükleer santral güvenliği ve radyoaktif atık yönetimi üzerine çalışmak isteyen bir fizikçi Türkiye'de öncelikle hangi kuruma başvurmalıdır?", ["TENMAK", "TUA", "MTA", "ESA"], "Bu konular TENMAK'ın çalışma alanıdır."),
      S(3, "“Yerli teknoloji üreten araştırma merkezleri güçlendikçe ...” cümlesi en uygun nasıl tamamlanır?", ["dışa bağımlılık azalır, rekabet gücü artar", "bilim insanlarına gerek kalmaz", "disiplinler arası çalışma sona erer", "beyin göçü kesinlikle artar"], "Yerli teknoloji dışa bağımlılığı azaltır.")
    ],
    acik: [
      A("CERN'de fizikçiler dışında hangi meslekler çalışabilir? Neden?", ["Mühendislik alanları (makine, elektrik-elektronik vb.)", "Bilgisayar/yazılım uzmanları", "Disiplinlerin iş birliği içinde çalışması", "Her mesleğin katkısının gerekçesi"]),
      A("İlgi duyduğun bir mesleği seç; fizikle ilişkisini ve çalışabileceğin bir kurumu gerekçesiyle yaz.", ["Bir meslek", "Fizikle ilişkili alt dal ya da konu", "Uygun bir kurum", "Hangi üniversite eğitimi gerektiği"]),
      A("Ülkemizde bir araştırma kurumu kuracak olsan hangi alanda kurardın? Kimler çalışırdı?", ["Çalışma alanı ve gerekçesi", "Fizikle ilişkisi", "Farklı disiplinlerden meslekler", "Topluma ya da ülkeye katkısı"])
    ],
    uret: n => O.uret("f4", [
      eslestir(kurumC, x => `Hangi kurum? “${x}.”`, 1),
      tersEslestir(kurumC, a => `Hangisi ${a} ile ilgili doğru bir bilgidir?`, 2),
      eslestir(kariyerC, x => `“${x}” hangi kariyer alanına girer?`, 1),
      acilimSor,
      dogruSec("Bilim kurumları ve kariyer", kurumD, kurumY),
      yanlisSec("Bilim kurumları ve kariyer", kurumD, kurumY),
      siraSor(kurumYil)
    ], n),
    kartlar: [
      ["AR-GE için burs, ödül, proje fonu veren kurum?", "TÜBİTAK"],
      ["Enerji, nükleer ve maden araştırma kurumu?", "TENMAK"],
      ["Maden ve enerji arayan, jeofizik çalışan kurum?", "MTA"],
      ["Türkiye'nin uzay kurumu?", "TUA"],
      ["1975'te kurulan savunma elektroniği kuruluşu?", "ASELSAN"],
      ["LHC hangi kurumda?", "CERN"],
      ["ABD'nin uzay kurumu?", "NASA"],
      ["Paris'te kurulan Avrupa uzay kurumu?", "ESA"],
      ["CERN kaç yılında resmen kuruldu?", "1954"],
      ["CERN fikrini 1949'da ortaya atan fizikçi?", "Louis de Broglie"],
      ["LHC halkasının uzunluğu?", "27 km"],
      ["LHC yerin yaklaşık kaç metre altında?", "100 metre"],
      ["Radyoterapi, nükleer tıp hangi kariyer alanı?", "Medikal fizik"],
      ["Fizik öğretmenliği hangi kariyer alanı?", "Eğitim alanı"]
    ]
  };

  window.DERSLER.push({ id: "fizik", ad: "Fizik", uniteler: [{ id: "fiz-t1", ad: "1. Tema: Fizik Bilimi ve Kariyer Keşfi", konular: [f1, f2, f3, f4] }] });
})();
