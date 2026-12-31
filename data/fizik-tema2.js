// Fizik 9 · 2. Ünite: Kuvvet ve Hareket (1. dönem)
// Konu sırası ve tanımlar MEB 9. Sınıf Fizik Ders Kitabı s. 50-129. Anlatım, örnekler, şekiller ve sorular
// kitaptan kopyalanmadan yeniden yazıldı. Kitapta olmayan genel bilgiler "(ek bilgi)" diye işaretlendi.
// Kitaptaki sürat/hız simgesi ϑ'dır. dersler.js'ten sonra yüklenir; var olan Fizik dersine yeni ünite ekler.
(function () {
  const O = window.ORTAK;
  const { sec, karis, tam, A, svg, yazi, kutu, cizgi, daire, ok, hatirla, karistirma, ozet } = O;
  // sabit soru: seçenekler "|" ile ayrılır, ilki doğrudur
  const s = (z, soru, secenekler, cozum) => O.S(z, soru, secenekler.split(" | "), cozum);
  const k = (z, soru, cevaplar, cozum) => O.K(z, soru, [].concat(cevaplar).map(String), cozum);
  const ornek = (baslik, adimlar) => `<h3>✏️ Örnek: ${baslik}</h3><ol>${adimlar.map(x => `<li>${x}</li>`).join("")}</ol>`;
  const tablo = satirlar => `<table>${satirlar.map((r, i) => `<tr>${r.map(h => (i ? `<td>${h}</td>` : `<th>${h}</th>`)).join("")}</tr>`).join("")}</table>`;
  // [ipucu, cevap] çiftlerinden şıklı soru
  const eslestir = (ciftler, soru, z) => () => {
    const [ipucu, cevap] = sec(ciftler);
    const digerleri = karis([...new Set(ciftler.map(c => c[1]))].filter(c => c !== cevap)).slice(0, 3);
    return O.S(z, soru(ipucu), [cevap, ...digerleri], `${ipucu} → ${cevap}.`);
  };
  const sik = (z, soru, dogru, yanlislar, cozum) => O.S(z, soru, [dogru, ...karis([...new Set(yanlislar)].filter(x => x !== dogru)).slice(0, 3)], cozum);

  // =====================================================================
  // f5 · Temel ve türetilmiş nicelikler
  // =====================================================================
  const TEMEL = [["Uzunluk", "metre (m)"], ["Kütle", "kilogram (kg)"], ["Zaman", "saniye (s)"], ["Elektrik akımı", "amper (A)"], ["Sıcaklık", "kelvin (K)"], ["Işık şiddeti", "kandela (cd)"], ["Madde miktarı", "mol (mol)"]];
  const TUR = ["Alan", "Hacim", "Sürat", "Kuvvet", "Enerji", "Basınç", "Elektrik yükü", "Yoğunluk", "İvme", "Ağırlık"];

  const m5 = {
    id: "f5", ad: "Temel ve Türetilmiş Nicelikler", sayfa: "54-59",
    anlatim: `
<p>Manavda “biraz elma” demek yetmez; “2 kg” dersen herkes aynı şeyi anlar. <b>Nicelik</b>, ölçülebilen özelliktir (kütle, süre, sıcaklık…). <b>Ölçmek</b>, niceliği aynı cinsten standart bir büyüklükle karşılaştırmaktır: karpuz 8 kg ise, 1 kg'lık standardın 8 katıdır.</p>
<h3>SI: Uluslararası Birimler Sistemi</h3>
<p>Ticaret ve bilim büyüyünce herkesin aynı birimi kullanması gerekti. <b>1960'ta Paris'te</b> yapılan Ağırlıklar ve Ölçümler Konferansı'nda <b>SI</b> resmen tanımlandı. Türkiye de bu sistemi kullanır. Ölçümlerin güvencesini TÜBİTAK Ulusal Metroloji Enstitüsü (UME) sağlar.</p>
<h3>7 temel nicelik (ezberle!)</h3>
<p><b>Temel nicelik:</b> doğrudan ölçülebilen ve tek başına ifade edilebilen nicelik.</p>
${tablo([["Nicelik", "Sembol", "SI birimi", "Ölçüm aleti"],
  ["Uzunluk", "ℓ", "metre (m)", "cetvel, şerit metre, kumpas"],
  ["Kütle", "m", "kilogram (kg)", "terazi"],
  ["Zaman", "t", "saniye (s)", "kronometre, atom saati"],
  ["Elektrik akımı", "i", "amper (A)", "ampermetre"],
  ["Sıcaklık", "T", "kelvin (K)", "termometre"],
  ["Işık şiddeti", "I", "kandela (cd)", "fotometre"],
  ["Madde miktarı", "n", "mol", "doğrudan alet yok"]])}
<h3>Türetilmiş nicelikler</h3>
<p>Temel niceliklerin çarpılıp bölünmesiyle (matematiksel modelle) elde edilenlerdir.</p>
${tablo([["Nicelik", "Sembol", "SI birimi"],
  ["Alan", "A", "m²"], ["Sürat", "ϑ", "m/s"], ["Kuvvet", "F", "kg·m/s² = newton (N)"], ["Enerji", "E", "kg·m²/s² = joule (J)"], ["Basınç", "P", "kg/(m·s²) = pascal (Pa)"], ["Elektrik yükü", "q", "A·s = coulomb (C)"]])}
<p>Hacim (m³), yoğunluk (kg/m³) ve ivme (m/s²) de türetilmiş niceliktir.</p>
${ornek("Gücün birimi kg·m²/s³ ise hangi temel niceliklerden türer?", ["kg → kütle", "m → uzunluk", "s → zaman", "Cevap: <b>kütle, uzunluk, zaman</b>"])}
${ornek("Gezi duyurusu: “1100 km, 16 saat, 100 km/h, rakım 15 m, 21 °C”", ["Yol, rakım → uzunluk (temel, SI: m)", "Süre → zaman (temel, SI: s)", "Sıcaklık → temel (SI: K; °C günlük birimdir)", "Sürat → türetilmiş (SI: m/s)"])}
<h3>Birim çevirme (ek bilgi)</h3>
<ul><li>1 km = 1000 m, 1 m = 100 cm</li><li>1 saat = 3600 s, 1 ton = 1000 kg</li><li>K = °C + 273 (yaklaşık)</li></ul>
${karistirma(["Kütle (kg) <b>temel</b>, ağırlık (N) <b>türetilmiş</b> niceliktir.", "SI sıcaklık birimi °C değil <b>kelvin</b>dir.", "Kütlenin birimi gram değil <b>kilogram</b>dır (SI).", "Nicelik (uzunluk) ile birim (metre) aynı şey değildir.", "Işık şiddeti temel niceliktir; enerji türetilmiştir."])}
${ozet(["SI: 1960, Paris.", "7 temel: uzunluk, kütle, zaman, akım, sıcaklık, ışık şiddeti, madde miktarı.", "Diğerleri temel niceliklerden türetilir."])}`,
    basit: `<p>Temel nicelikleri <b>yedi ana renk</b> gibi düşün: onları karıştırarak yeni renkler (türetilmiş nicelikler) elde edersin. Uzunluk ÷ zaman = sürat gibi.</p>
<p>Ezber şifresi (ek bilgi): <b>“U-K-Z-E-S-I-M”</b>: Uzunluk, Kütle, Zaman, Elektrik akımı, Sıcaklık, Işık şiddeti, Madde miktarı.</p>`,
    maddeler: ["Nicelik ve birim farkını anlattım", "SI'nın ne olduğunu ve neden gerektiğini söyledim", "Yedi temel niceliği birimleriyle saydım", "Türetilmiş niceliğe üç örnek verdim", "Bir birime bakıp hangi temel niceliklerden türediğini buldum"],
    sorular: [
      s(1, "Aşağıdakilerden hangisi temel niceliktir?", "Kütle | Sürat | Kuvvet | Enerji", "Kütle yedi temel nicelikten biridir."),
      s(1, "Aşağıdakilerden hangisi türetilmiş niceliktir?", "Kuvvet | Zaman | Sıcaklık | Uzunluk", "Kuvvet: kg·m/s²."),
      k(1, "SI'da kaç temel nicelik vardır?", [7, "yedi"], "Yedi temel nicelik."),
      s(1, "SI'da sıcaklığın birimi hangisidir?", "Kelvin | Santigrat derece | Joule | Kandela", "Sıcaklık: K."),
      s(1, "SI'da kütlenin birimi hangisidir?", "Kilogram | Gram | Newton | Ton", "Kütle: kg."),
      s(1, "Işık şiddetinin SI birimi hangisidir?", "Kandela | Amper | Mol | Watt", "cd."),
      s(1, "Elektrik akımı hangi aletle ölçülür?", "Ampermetre | Fotometre | Dinamometre | Kronometre", "Birimi amper."),
      s(1, "Madde miktarının birimi hangisidir?", "Mol | Kilogram | Litre | Kandela", "n, mol."),
      s(2, "SI birimler sistemi hangi yıl tanımlanmıştır?", "1960 | 1923 | 1875 | 2000", "Paris'teki konferans."),
      s(2, "Newton birimi hangisine eşittir?", "kg·m/s² | kg·m²/s² | kg/(m·s²) | A·s", "Kuvvetin birimi."),
      s(2, "Joule hangi niceliğin birimidir?", "Enerji | Kuvvet | Basınç | Güç", "J."),
      s(2, "Pascal hangi niceliğin birimidir?", "Basınç | Enerji | Elektrik yükü | Kuvvet", "Pa."),
      s(2, "Coulomb (C) hangi temel niceliklerden türetilir?", "Elektrik akımı ve zaman | Kütle ve zaman | Uzunluk ve akım | Sıcaklık ve zaman", "C = A·s."),
      s(2, "Birimi kg·m²/s³ olan güç hangi temel niceliklerden türetilir?", "Kütle, uzunluk, zaman | Kütle, sıcaklık, zaman | Uzunluk, akım, zaman | Yalnız kütle ve uzunluk", "kg, m, s."),
      s(2, "Ağırlık hakkında hangisi doğrudur?", "Türetilmiş niceliktir | Temel niceliktir | Birimi kilogramdır | Terazide kütleyle aynı adlıdır", "Ağırlık bir kuvvettir (N)."),
      s(2, "Hangisinde yalnız temel nicelikler vardır?", "Zaman, sıcaklık, kütle | Kütle, hacim, zaman | Uzunluk, sürat, zaman | Kuvvet, enerji, alan", "Hacim, sürat, kuvvet türetilmiştir."),
      s(2, "Yoğunluğun SI birimi hangisidir?", "kg/m³ | g/L | kg/m² | N/m", "Kütle / hacim."),
      k(2, "2 kg ile 700 g'ın toplamı kaç gramdır?", 2700, "2000 + 700."),
      k(3, "2 saat kaç saniyedir?", 7200, "2 × 3600."),
      s(3, "Hacim hangi temel niceliğin kullanılmasıyla türetilir?", "Uzunluk | Kütle | Zaman | Madde miktarı", "m³ = m·m·m."),
      s(3, "Bir nicelik kg/(m·s²) birimiyle ölçülüyor. Bu hangisidir?", "Basınç | Kuvvet | Enerji | Yoğunluk", "Pascal.")
    ],
    acik: [
      A("Temel ve türetilmiş niceliklerin farkını ikişer örnekle açıklayınız.", ["Temel: doğrudan ölçülür, tek başına ifade edilir", "Türetilmiş: temel niceliklerden matematiksel modelle", "İki doğru temel örnek", "İki doğru türetilmiş örnek"]),
      A("Ortak bir birim sistemi olmasaydı ne gibi sorunlar çıkardı?", ["Ticarette karışıklık", "Bilim insanlarının sonuçları karşılaştıramaması", "Mühendislik/sağlık hatası örneği", "SI'nın küresel dil olması"])
    ],
    kartlar: [...TEMEL.map(([n, b]) => [`${n} → SI birimi`, b]), ["Kuvvetin birimi", "newton (N)"], ["Enerjinin birimi", "joule (J)"], ["Basıncın birimi", "pascal (Pa)"], ["Elektrik yükünün birimi", "coulomb (C)"]],
    uret: n => O.uret("f5", [
      eslestir(TEMEL, x => `${x} niceliğinin SI birimi hangisidir?`, 1),
      eslestir(TEMEL.map(([a, b]) => [b, a]), x => `SI birimi ${x} olan temel nicelik hangisidir?`, 2),
      () => sik(1, "Aşağıdakilerden hangisi temel niceliktir?", sec(TEMEL)[0], TUR, "Yedi temel nicelikten biridir."),
      () => sik(1, "Aşağıdakilerden hangisi türetilmiş niceliktir?", sec(TUR), TEMEL.map(x => x[0]), "Temel niceliklerden türetilir.")
    ], n)
  };

  // =====================================================================
  // f6 · Skaler ve vektörel
  // =====================================================================
  const SKALER = ["Kütle", "Sıcaklık", "Zaman", "Uzunluk", "Hacim", "Yoğunluk", "Enerji", "Sürat", "Alınan yol"];
  const VEKTOR = ["Kuvvet", "Hız", "İvme", "Yer değiştirme", "Ağırlık", "Konum"];

  const sekilKanepe = svg(150, "Aynı yöndeki kuvvetler toplanır, zıt yöndekiler çıkarılır",
    kutu(130, 15, 60, 30, "kanepe") + ok(190, 24, 260, 24) + ok(190, 38, 230, 38) + yazi(280, 36, "100 N →") +
    kutu(130, 85, 60, 30, "kanepe") + ok(190, 100, 250, 100) + ok(130, 100, 90, 100) + yazi(55, 104, "40 N") + yazi(280, 104, "60 N") + yazi(160, 140, "net: 20 N doğuya"));

  const m6 = {
    id: "f6", ad: "Skaler ve Vektörel Nicelikler", sayfa: "59-63",
    anlatim: `
<p>“Hazine buradan 10 km uzakta.” Güzel ama hangi tarafa? Bazı nicelikler için sayı ve birim yeter, bazıları için <b>yön</b> de gerekir.</p>
<h3>Skaler nicelik</h3>
<p>Bir <b>sayı ve bir birim</b> ile tam anlatılır. Yön istemez: 3 kg, 20 °C, 2 L, 16 saat.</p>
<h3>Vektörel nicelik</h3>
<p>Sayı ve birimin yanında <b>yön</b> de gerekir: doğuya 60 N kuvvet, kuzeye 8 m/s rüzgâr hızı.</p>
${tablo([["Skaler", "Vektörel"], ["kütle, sıcaklık, zaman", "kuvvet, hız, ivme"], ["uzunluk, alınan yol, hacim", "yer değiştirme, konum"], ["yoğunluk, enerji, sürat", "ağırlık"]])}
<h3>İşlemler farklı yapılır</h3>
<p>Skalerler bildiğin gibi toplanır: 3 kg sebze + 2 kg meyve = <b>5 kg</b>. Vektörlerde yön hesaba katılır.</p>
${sekilKanepe}
${ornek("Kanepeyi iki kişi itiyor: 60 N ve 40 N", ["İkisi de doğuya: 60 + 40 = <b>100 N doğuya</b>", "60 N doğuya, 40 N batıya: 60 − 40 = <b>20 N doğuya</b>", "Sonucun yönü büyük kuvvetin yönüdür."])}
${ornek("“İzmir'de kuzeybatıya doğru 12 km/h rüzgâr esiyor.”", ["Büyüklük: 12 km/h", "Yön: kuzeybatı", "Rüzgâr hızı <b>vektörel</b>dir."])}
<h3>İki sınıflandırma birbirinden bağımsız</h3>
<p>Zaman hem <b>temel</b> hem <b>skaler</b>; kuvvet hem <b>türetilmiş</b> hem <b>vektörel</b>; enerji türetilmiş ama skalerdir. Temel niceliklerin hepsi skalerdir (ek bilgi).</p>
${karistirma(["<b>Sürat</b> skaler, <b>hız</b> vektörel.", "<b>Alınan yol</b> skaler, <b>yer değiştirme</b> vektörel.", "<b>Kütle</b> skaler, <b>ağırlık</b> vektörel.", "Sıcaklığın eksi olması yönü olduğunu göstermez; sıcaklık skalerdir."])}
${ozet(["Skaler: sayı + birim.", "Vektörel: sayı + birim + yön.", "Vektörler yönüne göre toplanır."])}`,
    basit: `<p>Kendine sor: “<b>Nereye doğru?</b>” sorusu anlamlı mı? “5 kg nereye doğru?” saçma → skaler. “10 N nereye doğru?” mantıklı → vektörel.</p>`,
    maddeler: ["Skaler niceliği tanımlayıp örnek verdim", "Vektörel niceliği tanımlayıp örnek verdim", "Sürat-hız ve yol-yer değiştirme farkını söyledim", "Aynı ve zıt yönlü kuvvetleri topladım", "Bir niceliği temel/türetilmiş ve skaler/vektörel olarak sınıflandırdım"],
    sorular: [
      s(1, "Aşağıdakilerden hangisi skaler niceliktir?", "Kütle | Kuvvet | Hız | İvme", "Yön gerektirmez."),
      s(1, "Aşağıdakilerden hangisi vektörel niceliktir?", "Kuvvet | Zaman | Sıcaklık | Enerji", "Kuvvetin yönü vardır."),
      s(1, "Skaler niceliği ifade etmek için ne yeterlidir?", "Sayı ve birim | Yalnız yön | Sayı, birim ve yön | Yalnız birim", "Yön gerekmez."),
      s(1, "Vektörel niceliklerde skalerlerden farklı olarak ne gerekir?", "Yön | Birim | Sayı | Ölçüm aleti", "Yön bilgisi."),
      s(1, "Sürat nasıl bir niceliktir?", "Skaler | Vektörel | Temel | Yönlü", "Hızdan farkı yönsüz olmasıdır."),
      s(1, "Hız nasıl bir niceliktir?", "Vektörel | Skaler | Temel | Yönsüz", "Yönü vardır."),
      k(1, "3 kg sebze ile 2 kg meyvenin toplam kütlesi kaç kg'dır?", 5, "Skaler toplama."),
      k(2, "Aynı yönde 30 N ve 40 N'luk iki kuvvetin toplamı kaç N'dur?", 70, "30 + 40."),
      k(2, "Zıt yönde 70 N ve 50 N'luk iki kuvvetin toplamı kaç N'dur?", 20, "70 − 50."),
      s(2, "Doğuya 60 N, batıya 40 N kuvvet uygulanırsa net kuvvet nedir?", "20 N doğuya | 100 N doğuya | 20 N batıya | 100 N batıya", "Büyük olanın yönü."),
      s(2, "Hangisi hem temel hem skalerdir?", "Zaman | Kuvvet | Hız | Ağırlık", "Zaman yedi temel nicelikten."),
      s(2, "Hangisi hem türetilmiş hem skalerdir?", "Enerji | Kütle | Kuvvet | Sıcaklık", "Enerji yönsüzdür."),
      s(2, "Hangisi hem türetilmiş hem vektörel niceliktir?", "Kuvvet | Sürat | Yoğunluk | Uzunluk", "kg·m/s² ve yönlü."),
      s(2, "Alınan yol ile yer değiştirme için hangisi doğrudur?", "Yol skaler, yer değiştirme vektörel | İkisi de skaler | İkisi de vektörel | Yol vektörel, yer değiştirme skaler", "Yer değiştirmenin yönü vardır."),
      s(2, "Ağırlık ile kütle için hangisi doğrudur?", "Ağırlık vektörel, kütle skaler | İkisi de skaler | İkisi de vektörel | Kütle vektörel, ağırlık skaler", "Ağırlık bir kuvvettir."),
      s(2, "“Rüzgâr kuzeydoğu yönünde 8 m/s esiyor.” Bu nicelik nedir?", "Vektörel | Skaler | Temel | Birimsiz", "Yön belirtilmiş."),
      s(2, "“Suyun yoğunluğu 1000 kg/m³” ifadesindeki nicelik nasıldır?", "Skaler | Vektörel | Temel | Yönlü", "Yoğunluğun yönü yoktur."),
      s(3, "Hangisinde yalnız vektörel nicelikler vardır?", "Kuvvet, ivme, konum | Hız, sürat, kuvvet | Kütle, ağırlık, kuvvet | Zaman, hız, ivme", "Sürat, kütle, zaman skalerdir."),
      s(3, "Hangisinde yalnız skaler nicelikler vardır?", "Sıcaklık, hacim, enerji | Sıcaklık, hız, zaman | Yol, yer değiştirme, süre | Kütle, ağırlık, hacim", "Diğerlerinde vektörel var."),
      s(3, "Bir cisme 30 N ve 40 N'luk kuvvetler farklı deneylerde uygulanınca toplam 70 N ya da 10 N çıkıyor. Sebep nedir?", "Kuvvetlerin yönleri farklıdır | Kütle değişmiştir | Kuvvet skalerdir | Birimler farklıdır", "Vektörlerde yön sonucu değiştirir.")
    ],
    acik: [
      A("Sürat ile hız arasındaki farkı günlük bir örnekle açıklayınız.", ["Sürat skaler", "Hız vektörel (yön)", "Örnek: aynı süratle farklı yöne giden iki araç", "Varış noktalarının farklı olması"]),
      A("3 kg + 2 kg hep 5 kg eder ama 3 N + 2 N her zaman 5 N etmez. Neden?", ["Kütle skaler", "Kuvvet vektörel", "Aynı yönde 5 N", "Zıt yönde 1 N"])
    ],
    kartlar: [["Sayı + birim yeter", "skaler"], ["Sayı + birim + yön gerekir", "vektörel"], ["Sürat", "skaler"], ["Hız", "vektörel"], ["Aynı yönlü kuvvetler", "toplanır"], ["Zıt yönlü kuvvetler", "çıkarılır"]],
    uret: n => O.uret("f6", [
      () => sik(1, "Aşağıdakilerden hangisi skaler niceliktir?", sec(SKALER), VEKTOR, "Yön gerektirmez."),
      () => sik(1, "Aşağıdakilerden hangisi vektörel niceliktir?", sec(VEKTOR), SKALER, "Yön gerektirir."),
      () => { const a = tam(5, 90), b = tam(5, 90), ayni = tam(0, 1); return k(2, `${a} N ve ${b} N'luk iki kuvvet ${ayni ? "aynı" : "zıt"} yönlüdür. Toplam kuvvetin büyüklüğü kaç N'dur?`, ayni ? a + b : Math.abs(a - b), ayni ? `${a} + ${b} = ${a + b}.` : `Büyükten küçük çıkar: ${Math.abs(a - b)}.`); }
    ], n)
  };

  // =====================================================================
  // f7 · Vektörlerin özellikleri
  // =====================================================================
  const sekilVektor = svg(190, "Eşit, zıt ve gerçek sayıyla çarpılmış vektörler",
    ok(70, 30, 150, 30) + yazi(45, 34, "A") + ok(190, 30, 270, 30) + yazi(295, 34, "B = A") +
    ok(150, 75, 70, 75) + yazi(45, 79, "−A") + ok(70, 120, 230, 120) + yazi(45, 124, "2A") + ok(110, 165, 70, 165) + yazi(45, 169, "−½A") + yazi(230, 169, "1 A = 80 birim"));

  const m7 = {
    id: "f7", ad: "Vektörler ve Özellikleri", sayfa: "64-71",
    anlatim: `
<p>Vektörel nicelikleri <b>ok</b> ile çizeriz. Köprü hesabı, roket yörüngesi, uçak rotası hep bu oklarla yapılır.</p>
<h3>Vektörün parçaları</h3>
<ul><li><b>Başlangıç noktası:</b> okun çıktığı yer (uygulama noktası).</li><li><b>Büyüklük:</b> okun uzunluğu; sayı değeri. K vektörünün büyüklüğü |K| ile gösterilir.</li><li><b>Yön:</b> ok ucunun gösterdiği taraf.</li><li><b>Doğrultu:</b> okun üzerinde bulunduğu çizgi (ek bilgi): “doğu–batı doğrultusu”.</li></ul>
<p>Vektör olduğunu harfin üstüne küçük ok koyarak gösteririz (F⃗, ϑ⃗).</p>
<h3>Eşit ve zıt vektör</h3>
<ul><li><b>Eşit vektörler:</b> büyüklük ve yön aynı. Başlangıç noktaları farklı olabilir. Bu yüzden bir vektörü yönünü ve boyunu bozmadan <b>paralel taşıyabiliriz</b>.</li><li><b>Zıt vektörler:</b> büyüklük aynı, yön ters. D = −E.</li></ul>
<h3>Vektörü sayıyla çarpmak (k·A)</h3>
${tablo([["k", "Yön", "Büyüklük"], ["k > 1", "aynı", "artar"], ["0 < k < 1", "aynı", "azalır"], ["k = −1", "ters", "değişmez"], ["−1 < k < 0", "ters", "azalır"], ["k < −1", "ters", "artar"]])}
${sekilVektor}
${ornek("A batıya 2 birim, C doğuya 4 birim", ["C'nin yönü A'ya ters.", "C'nin boyu A'nın 2 katı.", "Yani <b>C = −2A</b> (ya da A = −½C)."])}
${ornek("Koliye kuvvetler: F₁ = 20 N doğuya", ["10 N doğuya olan kuvvet: F₁'in yarısı → ½F₁", "20 N batıya olan: −F₁", "10 N batıya olan: −½F₁"])}
${hatirla("Vektörel nicelik", "Büyüklüğünün yanında yönü de olan nicelik: kuvvet, hız, ivme, yer değiştirme.")}
${karistirma(["Eşit vektör için yalnız boyların aynı olması yetmez, <b>yön</b> de aynı olmalı.", "Eksiyle çarpmak vektörü küçültmez, <b>yönünü çevirir</b>.", "Büyüklük hiçbir zaman negatif olmaz.", "Zıt vektörlerin büyüklükleri eşittir ama vektörler eşit değildir."])}
${ozet(["Ok: uzunluk = büyüklük, uç = yön.", "Eşit: aynı boy, aynı yön.", "Zıt: aynı boy, ters yön.", "k ile çarpma: boy |k| katı; k negatifse yön ters."])}`,
    basit: `<p>Vektörü bir <b>yürüme komutu</b> gibi düşün: “3 adım doğuya”. Odanın neresinde yaparsan yap aynı komuttur (eşit vektör). “3 adım batıya” zıttıdır. “2 katını yap” dersen 6 adım doğuya gidersin.</p>`,
    maddeler: ["Vektörün büyüklük ve yönünü gösterdim", "Eşit vektör şartını söyledim", "Zıt vektör şartını söyledim", "Pozitif ve negatif sayıyla çarpmayı anlattım", "Bir vektörü başka bir vektör cinsinden yazdım"],
    sorular: [
      s(1, "Vektör okunun uzunluğu neyi gösterir?", "Büyüklüğü | Yönü | Birimi | Başlangıç noktasını", "Boy = büyüklük."),
      s(1, "Vektörün yönünü ne gösterir?", "Ok ucu | Okun kalınlığı | Harfi | Okun rengi", "Okun ucu."),
      s(1, "Büyüklükleri ve yönleri aynı olan vektörlere ne denir?", "Eşit vektör | Zıt vektör | Bileşke vektör | Bileşen", "Tanım."),
      s(1, "Büyüklükleri aynı, yönleri ters olan vektörlere ne denir?", "Zıt vektör | Eşit vektör | Bileşke vektör | Skaler", "Tanım."),
      s(1, "A vektörü 2 ile çarpılırsa ne olur?", "Büyüklük 2 katı, yön aynı | Büyüklük yarıya iner | Yön ters döner | Hiçbir şey değişmez", "Pozitif çarpan."),
      s(1, "A vektörü −1 ile çarpılırsa ne olur?", "Yalnız yönü ters döner | Büyüklüğü azalır | Büyüklüğü artar | Skaler olur", "Zıt vektör."),
      s(2, "Bir vektör 1/3 ile çarpılırsa ne olur?", "Yön aynı, büyüklük azalır | Yön ters, büyüklük azalır | Yön aynı, büyüklük artar | Yön ters, büyüklük artar", "0 < k < 1."),
      s(2, "Bir vektör −3 ile çarpılırsa ne olur?", "Yön ters, büyüklük 3 katı | Yön aynı, büyüklük 3 katı | Yön ters, büyüklük üçte bir | Büyüklük negatif olur", "Büyüklük |−3| katı."),
      s(2, "A batıya 2 birim, C doğuya 4 birimdir. Hangisi doğrudur?", "C = −2A | C = 2A | A = 2C | A = −2C", "Ters yön, 2 kat."),
      k(2, "|A| = 5 birim ise |−3A| kaç birimdir?", 15, "3 × 5."),
      k(2, "F₁ = 20 N ise ½F₁ vektörünün büyüklüğü kaç N'dur?", 10, "20 / 2."),
      s(2, "D = −E ise hangisi doğrudur?", "Büyüklükleri eşit, yönleri terstir | Eşit vektörlerdir | Yönleri aynıdır | D, E'den küçüktür", "Zıt vektör."),
      s(2, "Bir vektörü paralel olarak başka yere taşımak vektörü değiştirir mi?", "Değiştirmez | Yönünü değiştirir | Boyunu değiştirir | Skaler yapar", "Eşit vektör kalır."),
      s(2, "B = 2D ise D vektörü B cinsinden nasıl yazılır?", "D = ½B | D = 2B | D = −2B | D = −½B", "İki tarafı 2'ye böl."),
      s(2, "F = 30 N gösterimi neyi belirtir?", "Kuvvet vektörünün büyüklüğünü | Yalnız yönünü | Başlangıç noktasını | Kütleyi", "Sayı değeri."),
      k(3, "A doğuya 4 birim ise −½A vektörü kaç birimdir?", 2, "Batıya 2 birim."),
      s(3, "A doğuya 6 birimdir. −⅓A hangisidir?", "Batıya 2 birim | Doğuya 2 birim | Batıya 18 birim | Doğuya 18 birim", "Ters yön, üçte bir."),
      s(3, "K kuzeye 3 birim, L güneye 9 birimdir. L, K cinsinden nasıl yazılır?", "L = −3K | L = 3K | L = −⅓K | L = ⅓K", "Ters yön, 3 kat."),
      s(3, "Bir vektör k ile çarpılınca yönü ters döndü ve kısaldı. k hangisi olabilir?", "−0,5 | 0,5 | −2 | 2", "−1 < k < 0."),
      s(3, "Aşağıdakilerden hangisi her zaman doğrudur?", "Eşit vektörlerin büyüklükleri eşittir | Büyüklükleri eşit vektörler eşittir | Zıt vektörler aynı yönlüdür | Eşit vektörlerin başlangıçları aynıdır", "Eşitlik büyüklük + yön ister.")
    ],
    acik: [
      A("Eşit vektör ile zıt vektörü çizim tarifi ve günlük hayat örneğiyle anlatınız.", ["Eşit: aynı boy ve yön", "Zıt: aynı boy ters yön", "Bir örnek (halat çekme, aynı yöne yürüyen iki kişi)", "Başlangıç noktasının önemsiz olması"]),
      A("Bir vektörün 3, 1/2 ve −2 ile çarpımında yön ve büyüklük nasıl değişir?", ["3: aynı yön, 3 kat", "1/2: aynı yön, yarısı", "−2: ters yön, 2 kat", "Büyüklüğün negatif olmaması"])
    ],
    kartlar: [["Okun uzunluğu", "büyüklük"], ["Okun ucu", "yön"], ["Aynı büyüklük, aynı yön", "eşit vektör"], ["Aynı büyüklük, ters yön", "zıt vektör"], ["Negatif sayıyla çarpma", "yön ters döner"], ["0 < k < 1 ile çarpma", "aynı yön, kısalır"], ["k > 1 ile çarpma", "aynı yön, uzar"]],
    uret: n => O.uret("f7", [
      () => { const a = tam(2, 9), c = sec([2, 3, 4, 5]), yon = sec(["doğuya", "batıya", "kuzeye", "güneye"]), ters = { doğuya: "batıya", batıya: "doğuya", kuzeye: "güneye", güneye: "kuzeye" }[yon], eksiMi = tam(0, 1), son = eksiMi ? ters : yon, diger = eksiMi ? yon : ters; return sik(2, `A vektörü ${yon} ${a} birimdir. ${eksiMi ? "−" : ""}${c}A hangisidir?`, `${son} ${a * c} birim`, [`${diger} ${a * c} birim`, `${son} ${a + c} birim`, `${diger} ${a + c} birim`, `${son} ${a} birim`, `${son} ${a * c + 2} birim`, `${diger} ${a * c + 2} birim`, `${diger} ${a} birim`], `Büyüklük ${c} × ${a} = ${a * c}; ${eksiMi ? "eksi yönü çevirir" : "yön aynı kalır"}.`); },
      () => { const a = tam(2, 30), c = sec([2, 3, 4, 5]); return k(2, `|A| = ${a} birim ise |−${c}A| kaç birimdir?`, a * c, `${c} × ${a}.`); }
    ], n)
  };

  // =====================================================================
  // f8 · Vektörlerin toplanması
  // =====================================================================
  const sekilUcUca = svg(170, "Uç uca ekleme: B, A'nın ucuna taşınır; R başlangıçtan son uca",
    ok(40, 140, 180, 140) + yazi(110, 158, "A") + ok(180, 140, 260, 40) + yazi(235, 100, "B") + ok(40, 140, 260, 40) + yazi(140, 80, "R = A + B"));
  const sekilPara = svg(170, "Paralelkenar: başlangıçlar aynı noktada, köşegen bileşkedir",
    ok(40, 140, 180, 140) + yazi(110, 158, "A") + ok(40, 140, 120, 40) + yazi(65, 85, "B") + cizgi(120, 40, 260, 40, "egri2") + cizgi(180, 140, 260, 40, "egri2") + ok(40, 140, 260, 40) + yazi(175, 68, "R"));
  const sekilBilesen = svg(170, "Bileşenlere ayırma: A = Ax + Ay",
    ok(50, 140, 290, 140) + ok(50, 140, 50, 10) + ok(50, 140, 210, 50) + yazi(150, 82, "A") + cizgi(210, 50, 210, 140, "egri2") + cizgi(210, 50, 50, 50, "egri2") +
    yazi(130, 158, "Ax") + yazi(30, 95, "Ay") + yazi(295, 158, "x") + yazi(65, 18, "y"));
  const UCGEN = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [15, 20, 25], [60, 80, 100]];

  const m8 = {
    id: "f8", ad: "Vektörlerin Toplanması ve Bileşenleri", sayfa: "72-85",
    anlatim: `
<p>Uçağın motoru onu kuzeye iterken rüzgâr doğuya sürüklerse uçak iki etkinin toplamı yönünde gider. İki ya da daha çok vektörün yaptığı etkiyi <b>tek başına</b> yapan vektöre <b>bileşke vektör (R)</b> denir.</p>
<p><b>Şart:</b> yalnız aynı cins nicelikler aynı birimle toplanır. Hız hızla toplanır; hız ile kuvvet toplanmaz.</p>
<h3>1) Uç uca ekleme (üçgen) yöntemi</h3>
<ol><li>B'yi yönünü ve boyunu bozmadan A'nın <b>bitiş</b> noktasına taşı.</li><li>Varsa C'yi B'nin ucuna ekle, böyle devam et.</li><li>İlk vektörün <b>başlangıcından</b> son vektörün <b>ucuna</b> ok çiz: bileşke budur.</li></ol>
${sekilUcUca}
<p>Toplama sırası sonucu değiştirmez: A + B = B + A.</p>
<h3>2) Paralelkenar yöntemi</h3>
<ol><li>İki vektörün <b>başlangıçlarını</b> aynı noktaya getir.</li><li>Her vektörün ucundan diğerine paralel çiz.</li><li>Ortak başlangıçtan paralellerin kesiştiği köşeye ok çiz.</li></ol>
${sekilPara}
<p>Üç vektör varsa önce ikisini topla, sonucu üçüncüyle topla.</p>
<h3>3) Bileşenlerine ayırma</h3>
<p>Vektörü dik koordinat sisteminin başlangıcına (orijin) taşı; ucundan eksenlere paraleller çiz. x eksenindeki parça <b>Aₓ</b>, y eksenindeki parça <b>Aᵧ</b>'dir: A = Aₓ + Aᵧ.</p>
${sekilBilesen}
<p>Toplarken: tüm x bileşenlerini kendi aralarında, y bileşenlerini kendi aralarında topla (sağ/yukarı +, sol/aşağı −). Sonra Rₓ ile Rᵧ'yi birleştir. Çıkarmada zıt vektör eklenir: K − L = K + (−L).</p>
<h3>Özel durumlar</h3>
<ul><li>Aynı yön: R = A + B (en büyük değer, ek bilgi)</li><li>Zıt yön: R = |A − B| (en küçük değer, ek bilgi), yönü büyük olanınki</li><li>Dik: R² = A² + B² (Pisagor)</li></ul>
${ornek("80 m doğuya, sonra 60 m kuzeye", ["İki vektör dik.", "R² = 80² + 60² = 10 000", "R = <b>100 m</b> (yürünen yol ise 140 m)"])}
${ornek("Bileşenlerle K − L", ["Kₓ − Lₓ = 3 birim, Kᵧ − Lᵧ = 4 birim bulunduysa", "Sonuç: sağa 3, yukarı 4", "Büyüklüğü √(9 + 16) = <b>5 birim</b>"])}
${karistirma(["Uç uca yöntemde <b>uç-başlangıç</b>, paralelkenarda <b>başlangıç-başlangıç</b> birleşir.", "3 N ile 4 N'un bileşkesi her zaman 7 N değildir; 1 N ile 7 N arasında olabilir.", "Bileşke, toplanan vektörlerden küçük de olabilir.", "Bileşenler eksenler üzerindedir, birbirine diktir."])}
${ozet(["Bileşke: tek başına aynı etkiyi yapan vektör.", "Uç uca, paralelkenar, bileşenler: hepsi aynı sonucu verir.", "Dik vektörlerde Pisagor."])}`,
    basit: `<p><b>Hazine haritası</b> gibi: “3 adım doğu, 4 adım kuzey.” Uç uca ekleme bu adımları sırayla yürümek; bileşke ise başladığın yerden bittiğin yere gerdiğin ip (5 adım).</p>
<p>Bileşenlere ayırmak bunun tersi: çapraz bir ipi “kaç sağ, kaç yukarı” diye söylemek.</p>`,
    maddeler: ["Bileşke vektörü tanımladım", "Uç uca ekleme adımlarını anlattım", "Paralelkenar yöntemini anlattım", "Bir vektörü x ve y bileşenlerine ayırdım", "Aynı, zıt ve dik vektörlerde bileşkeyi hesapladım", "Üç vektörü bileşenlerle topladım"],
    sorular: [
      s(1, "Birden çok vektörün etkisini tek başına yapan vektöre ne denir?", "Bileşke vektör | Zıt vektör | Bileşen | Eşit vektör", "R ile gösterilir."),
      s(1, "Uç uca ekleme yönteminde ikinci vektör nereye taşınır?", "Birincinin bitiş noktasına | Birincinin başlangıcına | Orijine | Birincinin ortasına", "Uç-başlangıç."),
      s(1, "Paralelkenar yönteminde iki vektörün hangi noktaları birleştirilir?", "Başlangıç noktaları | Bitiş noktaları | Biri başlangıç biri bitiş | Orta noktaları", "Ortak başlangıç."),
      s(1, "Bir vektörün eksenler üzerindeki iz düşümlerine ne denir?", "Bileşen | Bileşke | Zıt vektör | Büyüklük", "Aₓ, Aᵧ."),
      s(1, "Hangisi toplanamaz?", "Hız vektörü ile kuvvet vektörü | İki hız vektörü | İki kuvvet vektörü | İki yer değiştirme", "Cinsleri farklı."),
      k(1, "Aynı yönde 6 N ve 8 N'un bileşkesi kaç N'dur?", 14, "6 + 8."),
      k(1, "Zıt yönde 6 N ve 8 N'un bileşkesi kaç N'dur?", 2, "8 − 6."),
      k(2, "Birbirine dik 3 N ve 4 N'un bileşkesi kaç N'dur?", 5, "√(9 + 16)."),
      k(2, "Birbirine dik 6 N ve 8 N'un bileşkesi kaç N'dur?", 10, "√(36 + 64)."),
      s(2, "A + B = R ise B + A için hangisi doğrudur?", "R'ye eşittir | −R'ye eşittir | 2R'ye eşittir | Sıfırdır", "Sıra sonucu değiştirmez."),
      s(2, "K − L işlemi hangisiyle aynıdır?", "K + (−L) | L − K | K + L | −K − L", "Zıt vektör eklenir."),
      s(2, "Doğuya 5 N ve batıya 9 N'un bileşkesi nedir?", "4 N batıya | 4 N doğuya | 14 N batıya | 14 N doğuya", "Büyüğün yönü."),
      s(2, "Büyüklükleri 3 N ve 4 N olan iki kuvvetin bileşkesi hangisi olamaz?", "8 N | 1 N | 5 N | 7 N", "Bileşke 1 ile 7 N arasındadır."),
      k(2, "Aₓ = +3, Aᵧ = +2 ve Bₓ = +1, Bᵧ = −2 ise bileşke kaç birimdir?", 4, "x: 4, y: 0."),
      s(2, "Uç uca eklemede bileşke nasıl çizilir?", "İlk vektörün başlangıcından son vektörün ucuna | Son ucun başlangıca | İki ucun arasına | Yalnız ilk vektör boyunca", "Yön başlangıçtan sona."),
      k(3, "Büyüklüğü 10 N olan A ve 10 N olan B zıt yönlüyse bileşke kaç N'dur?", [0, "sıfır"], "Birbirini yok eder."),
      k(3, "80 m doğuya, sonra 60 m kuzeye gidiliyor. Bileşke yer değiştirme kaç m'dir?", 100, "Pisagor."),
      k(3, "Doğuya 10 N, batıya 4 N ve kuzeye 8 N kuvvetlerinin bileşkesi kaç N'dur?", 10, "x: 6, y: 8 → 10."),
      s(3, "Akıntı tekneyi 50 N ile itiyor, kürekçiler akıntıya karşı 70 N uyguluyor. Bileşke nedir?", "20 N akıntıya karşı | 120 N akıntı yönünde | 20 N akıntı yönünde | 120 N akıntıya karşı", "70 − 50."),
      k(3, "Akıntı 50 N itiyor. Teknenin üzerindeki bileşkenin sıfır olması için kürekle akıntıya karşı kaç N uygulanmalıdır?", 50, "Eşit ve zıt.")
    ],
    acik: [
      A("Uç uca ekleme ve paralelkenar yöntemlerinin adımlarını ve ortak yönünü anlatınız.", ["Uç uca adımları", "Paralelkenar adımları", "Vektörlerin yön ve boyunun korunması", "İkisinin aynı bileşkeyi vermesi"]),
      A("Üç kuvveti bileşenlerine ayırarak nasıl toplarsınız?", ["Orijine taşıma", "x ve y bileşenlerini bulma", "İşaretlerle ayrı ayrı toplama", "Rₓ ve Rᵧ'den bileşkeyi kurma"])
    ],
    kartlar: [["Tek başına aynı etkiyi yapan vektör", "bileşke vektör"], ["Uç-başlangıç birleştirme", "uç uca ekleme"], ["Başlangıçları birleştirme", "paralelkenar yöntemi"], ["Eksenlere iz düşüm", "bileşen"], ["Aynı yönlü iki vektör", "büyüklükler toplanır"], ["Zıt yönlü iki vektör", "büyüklükler çıkarılır"], ["Dik iki vektör", "R² = A² + B²"]],
    uret: n => O.uret("f8", [
      () => { const [a, b, c] = sec(UCGEN); return k(2, `Birbirine dik ${a} N ve ${b} N'luk kuvvetlerin bileşkesi kaç N'dur?`, c, `√(${a}² + ${b}²) = ${c}.`); },
      () => { const a = tam(3, 40), b = tam(3, 40), ayni = tam(0, 1); return k(1, `${ayni ? "Aynı" : "Zıt"} yönlü ${a} N ve ${b} N'luk kuvvetlerin bileşkesi kaç N'dur?`, ayni ? a + b : Math.abs(a - b), ayni ? `${a} + ${b}.` : `|${a} − ${b}|.`); },
      () => { const d = tam(5, 40), b = tam(5, 40); if (d === b) return k(1, `Doğuya ${d} N, batıya ${b} N kuvvetin bileşkesi kaç N'dur?`, 0, "Eşit ve zıt."); const r = `${Math.abs(d - b)} N ${d > b ? "doğuya" : "batıya"}`; return sik(2, `Doğuya ${d} N ve batıya ${b} N kuvvetin bileşkesi nedir?`, r, [`${Math.abs(d - b)} N ${d > b ? "batıya" : "doğuya"}`, `${d + b} N doğuya`, `${d + b} N batıya`], "Büyükten küçüğü çıkar; yön büyüğün yönü."); },
      () => { const [a, b, c] = sec(UCGEN), e = tam(1, 20); return k(3, `Doğuya ${a + e} N, batıya ${e} N ve kuzeye ${b} N kuvvetlerinin bileşkesi kaç N'dur?`, c, `x: ${a}, y: ${b} → ${c} N.`); }
    ], n)
  };

  // =====================================================================
  // f9 · Doğadaki temel kuvvetler
  // =====================================================================
  const GNK = "Güçlü nükleer kuvvet", ZNK = "Zayıf nükleer kuvvet", EMK = "Elektromanyetik kuvvet", KCK = "Kütle çekim kuvveti";
  const OLAY = [["Okyanuslarda gelgit oluşması", KCK], ["Gezegenlerin Güneş etrafında dolanması", KCK], ["Daldan kopan elmanın yere düşmesi", KCK], ["Ay'ın Dünya çevresinde dolanması", KCK], ["Havaya atılan topun geri düşmesi", KCK],
    ["Pusula iğnesinin kuzeyi göstermesi", EMK], ["Mıknatısın toplu iğneleri çekmesi", EMK], ["Saça sürtülen tarağın kâğıt parçalarını çekmesi", EMK], ["Maglev treninin raydan yukarıda ilerlemesi", EMK], ["Şimşek çakması", EMK], ["Protonların birbirini elektrikle itmesi", EMK], ["Elektromıknatıslı kapı kilidinin çalışması", EMK],
    ["Proton ve nötronların çekirdekte bir arada kalması", GNK], ["Demir atomu çekirdeğinin protonlar itişmesine rağmen dağılmaması", GNK], ["Güneş'te hidrojen çekirdeklerinin birleşip helyuma dönüşmesi", GNK],
    ["Yaş tayininde kullanılan karbonun azota dönüşmesi", ZNK], ["Kararsız çekirdekte nötronun protona dönüşmesi", ZNK], ["Uranyumun radyoaktif bozunması", ZNK]];

  const sekilKuvvet = svg(176, "Dört temel kuvvet",
    kutu(20, 10, 280, 34, "Güçlü nükleer: çekirdeği bir arada tutar", "r0") + kutu(20, 52, 280, 34, "Elektromanyetik: yükler ve mıknatıslar", "r1") +
    kutu(20, 94, 280, 34, "Zayıf nükleer: çekirdekte dönüşüm", "r2") + kutu(20, 136, 280, 34, "Kütle çekim: kütleler arası", "r3"));

  const m9 = {
    id: "f9", ad: "Doğadaki Temel Kuvvetler", sayfa: "86-91",
    anlatim: `
<p><b>Kuvvet</b>; cismi harekete geçiren, hızlandıran, yavaşlatan, durduran, yönünü ya da şeklini değiştiren etkidir. Sembolü F, birimi <b>newton (N)</b>. Sürtünme, kaldırma gibi pek çok kuvvet duyarsın; hepsinin temelinde <b>dört temel kuvvet</b> vardır.</p>
<p><b>Tarihten:</b> Aristo'nun kuvvet görüşü uzun süre kabul gördü; Galileo ve Newton yanlışlığını gösterip klasik mekaniğin temelini attı. Arşimet ise kaldırma kuvveti ve kaldıraç üzerine çalıştı.</p>
${sekilKuvvet}
<h3>1) Güçlü nükleer kuvvet</h3>
<ul><li>Çekirdekteki proton ve nötronları bir arada tutar.</li><li>En güçlü kuvvettir, etki mesafesi <b>çekirdek boyutu</b> kadardır.</li><li>Güneş'te hidrojenin helyuma birleşmesinde etkilidir.</li></ul>
<h3>2) Elektromanyetik kuvvet</h3>
<ul><li>Elektrik yükleri ve mıknatıslar arasındadır.</li><li><b>Hem itme hem çekme</b> yapar.</li><li>Etki mesafesi sonsuz kabul edilir.</li></ul>
<h3>3) Zayıf nükleer kuvvet</h3>
<ul><li>Çekirdeği kararsız yapıp proton ve nötronların başka parçacıklara dönüşmesini sağlar.</li><li>Etki mesafesi çok kısadır, güçlü nükleerden de kısadır.</li></ul>
<h3>4) Kütle çekim kuvveti</h3>
<ul><li>Kütlesi olan her madde birbirini <b>çeker</b> (itmez).</li><li>Etki mesafesi sonsuz kabul edilir. Ağırlığın sebebidir.</li><li>En zayıf temel kuvvettir (ek bilgi), ama gezegenler çok büyük kütleli olduğu için etkisi görülür.</li></ul>
${tablo([["Kuvvet", "Mesafe", "Etki"], ["Güçlü nükleer", "çekirdek", "bir arada tutar"], ["Zayıf nükleer", "çekirdekten küçük ölçek", "dönüştürür"], ["Elektromanyetik", "sonsuz", "iter/çeker"], ["Kütle çekim", "sonsuz", "yalnız çeker"]])}
<p><b>Temas gerekir mi?</b> Dört temel kuvvet de cisimler birbirine değmeden etki edebilir (ek bilgi).</p>
${ornek("Elmayı düşüren ve pusulayı döndüren", ["Elma: Dünya ile elma arasında kütle çekim.", "Aslında elma da Dünya'yı aynı büyüklükte çeker; Dünya'nın kütlesi çok büyük olduğu için kıpırdadığı görülmez.", "Pusula: Dünya'nın manyetik alanı → elektromanyetik."])}
<p><b>Bir bilim insanı:</b> Pakistanlı fizikçi <b>Muhammed Abdüsselam</b>, zayıf ve elektromanyetik kuvvetleri tek teoride birleştiren çalışmasıyla <b>1979 Nobel Fizik Ödülü</b>'nü (Glashow ve Weinberg ile) aldı.</p>
${karistirma(["“Yer çekimi” kütle çekim kuvvetinin Dünya'daki adıdır.", "Kütle çekim <b>itmez</b>; elektromanyetik hem iter hem çeker.", "Güçlü nükleer <b>tutar</b>, zayıf nükleer <b>dönüştürür</b>.", "“Zayıf” nükleer kuvvet en zayıf olan değildir; kütle çekim ondan zayıftır (ek bilgi)."])}
${ozet(["Güçlü nükleer, elektromanyetik, zayıf nükleer, kütle çekim.", "Nükleer olanlar çekirdek ölçeğinde; diğer ikisi sonsuz menzilli.", "Güçlü nükleer en güçlüsü."])}`,
    basit: `<p>Dört arkadaş gibi: <b>Yapıştırıcı</b> (güçlü nükleer: çekirdeği tutar), <b>dönüştürücü</b> (zayıf nükleer), <b>mıknatısçı</b> (elektromanyetik: iter, çeker), <b>çekici</b> (kütle çekim: hep çeker).</p>
<p>İlk ikisinin kolu çok kısa (yalnız atom çekirdeğinde), son ikisinin kolu sonsuz uzun.</p>`,
    maddeler: ["Kuvvetin etkilerini ve birimini söyledim", "Dört temel kuvveti saydım", "Her birine bir olay örneği verdim", "Etki mesafelerini karşılaştırdım", "İtme-çekme özelliklerini ayırdım"],
    sorular: [
      s(1, "Doğada kaç temel kuvvet vardır?", "4 | 2 | 3 | 7", "Dört temel kuvvet."),
      s(1, "Kuvvetin SI birimi hangisidir?", "Newton | Joule | Pascal | Kilogram", "N."),
      s(1, "Temel kuvvetlerden en güçlüsü hangisidir?", "Güçlü nükleer | Elektromanyetik | Zayıf nükleer | Kütle çekim", "Adı üstünde."),
      s(1, "Gelgit olayında hangi kuvvet etkilidir?", "Kütle çekim | Elektromanyetik | Güçlü nükleer | Zayıf nükleer", "Ay'ın çekimi."),
      s(1, "Pusulanın çalışmasında hangi kuvvet etkilidir?", "Elektromanyetik | Kütle çekim | Güçlü nükleer | Zayıf nükleer", "Manyetik etkileşim."),
      s(1, "Proton ve nötronları bir arada tutan kuvvet hangisidir?", "Güçlü nükleer | Kütle çekim | Elektromanyetik | Zayıf nükleer", "Çekirdek."),
      s(1, "Bir cismin ağırlığının sebebi hangi kuvvettir?", "Kütle çekim | Elektromanyetik | Güçlü nükleer | Zayıf nükleer", "Yer çekimi."),
      s(2, "Hangi kuvvet yalnız çekme etkisi gösterir?", "Kütle çekim | Elektromanyetik | İkisi de | Hiçbiri", "İtmez."),
      s(2, "Hangi kuvvet hem itme hem çekme yapabilir?", "Elektromanyetik | Kütle çekim | Yalnız yer çekimi | Hiçbiri", "Aynı yükler iter."),
      s(2, "Etki mesafesi sonsuz kabul edilen kuvvetler hangileridir?", "Elektromanyetik ve kütle çekim | İki nükleer kuvvet | Güçlü nükleer ve kütle çekim | Yalnız kütle çekim", "Uzaktan etkirler."),
      s(2, "Etki alanı en kısa olan temel kuvvet hangisidir?", "Zayıf nükleer | Güçlü nükleer | Elektromanyetik | Kütle çekim", "Güçlüden de kısa."),
      s(2, "Atom çekirdeğini kararsız yapıp parçacıkların dönüşmesini sağlayan kuvvet hangisidir?", "Zayıf nükleer | Güçlü nükleer | Elektromanyetik | Kütle çekim", "Dönüşüm."),
      s(2, "Saça sürtülen tarağın kâğıt parçalarını çekmesi hangi kuvvetledir?", "Elektromanyetik | Kütle çekim | Güçlü nükleer | Zayıf nükleer", "Elektrik yükleri."),
      s(2, "Maglev trenlerinin hareketi hangi kuvvete dayanır?", "Elektromanyetik | Kütle çekim | Zayıf nükleer | Güçlü nükleer", "Mıknatıslar."),
      s(2, "Güneş'te hidrojen çekirdeklerinin helyuma dönüşmesinde kitaba göre hangi kuvvet etkilidir?", "Güçlü nükleer | Kütle çekim | Elektromanyetik | Sürtünme", "Çekirdekler birleşir."),
      s(2, "Hangisi temel kuvvetlerden biri değildir?", "Sürtünme kuvveti | Kütle çekim | Elektromanyetik | Zayıf nükleer", "Sürtünme temel kuvvet sayılmaz."),
      s(2, "Muhammed Abdüsselam Nobel Ödülü'nü hangi kuvvetleri birleştiren çalışmayla aldı?", "Zayıf nükleer ve elektromanyetik | Güçlü nükleer ve kütle çekim | Kütle çekim ve elektromanyetik | İki nükleer kuvvet", "1979."),
      s(3, "Protonlar birbirini elektrikle ittiği hâlde çekirdek neden dağılmaz?", "Güçlü nükleer kuvvet daha baskındır | Kütle çekim protonları tutar | Protonlar yüksüzdür | Zayıf nükleer kuvvet tutar", "Kısa mesafede çok güçlü."),
      s(3, "Havaya atılan top Dünya'ya düşerken Dünya'nın topa doğru gittiğini neden görmeyiz?", "Dünya'nın kütlesi çok büyüktür | Top Dünya'yı hiç çekmez | Kütle çekim tek yönlüdür | Aradaki kuvvet itmedir", "Kuvvet karşılıklıdır."),
      s(3, "Hangi eşleştirme yanlıştır?", "Elmanın düşmesi: elektromanyetik | Gezegen yörüngesi: kütle çekim | Pusula: elektromanyetik | Çekirdek bütünlüğü: güçlü nükleer", "Elma kütle çekimle düşer.")
    ],
    acik: [
      A("Dört temel kuvveti etki mesafesi ve örnekle karşılaştırınız.", ["Güçlü nükleer: çekirdek, bir arada tutma", "Zayıf nükleer: kısa, dönüşüm", "Elektromanyetik: sonsuz, itme-çekme örneği", "Kütle çekim: sonsuz, çekme örneği"]),
      A("Elektromanyetik kuvvet ile kütle çekim kuvvetinin benzer ve farklı yönlerini yazınız.", ["İkisi de sonsuz menzilli", "Temas gerektirmeme", "Biri yük/mıknatıs, diğeri kütle", "Biri itme ve çekme, diğeri yalnız çekme"])
    ],
    kartlar: [["Çekirdeği bir arada tutar", GNK], ["Çekirdekte dönüşüme yol açar", ZNK], ["Yükler ve mıknatıslar arasında", EMK], ["Kütleler arasında, yalnız çeker", KCK], ["Gelgit", KCK], ["Pusula", EMK], ["Kuvvetin birimi (SI)", "newton (N)"]],
    uret: n => O.uret("f9", [eslestir(OLAY, x => `“${x}” olayında hangi temel kuvvet ön plandadır?`, 2)], n)
  };

  // =====================================================================
  // f10 · Hareketin temel kavramları
  // =====================================================================
  const sekilYol = svg(180, "Alınan yol A-B-C boyunca 140 m, yer değiştirme A'dan C'ye 100 m",
    ok(50, 150, 250, 150) + ok(250, 150, 250, 30) + ok(50, 150, 250, 30) + daire(50, 150, 5, "o") +
    yazi(35, 155, "A") + yazi(265, 155, "B") + yazi(265, 30, "C") + yazi(150, 168, "80 m") + yazi(278, 95, "60 m") + yazi(120, 80, "Δx = 100 m"));

  const m10 = {
    id: "f10", ad: "Hareketin Temel Kavramları", sayfa: "92-111",
    anlatim: `
<p>Bir cisim, seçtiğin bir noktaya göre zamanla yer değiştiriyorsa <b>hareket ediyor</b> deriz. Hareketi anlatmak için şu sözcükler gerekir.</p>
<h3>Referans noktası ve konum</h3>
<ul><li><b>Referans noktası:</b> konumu tarif etmek için seçilen ve durduğu kabul edilen nokta.</li><li><b>Konum (x):</b> cismin belli bir anda referans noktasına göre yeri. Referanstan cisme çizilen okla gösterilir: <b>vektörel</b>, birimi m.</li></ul>
<h3>Alınan yol ve yer değiştirme</h3>
<ul><li><b>Alınan yol:</b> izlenen yörüngenin toplam uzunluğu. <b>Skaler</b>.</li><li><b>Yer değiştirme (Δx):</b> ilk konumdan son konuma düz ok. <b>Vektörel</b>. Δx = x<sub>son</sub> − x<sub>ilk</sub></li></ul>
${sekilYol}
<h3>Sürat ve hız</h3>
${tablo([["Kavram", "Formül", "Türü"], ["Sürat (ϑ)", "alınan yol / zaman", "skaler"], ["Ortalama sürat", "toplam yol / toplam süre", "skaler"], ["Anlık sürat", "anlık hızın büyüklüğü (hız göstergesi)", "skaler"], ["Hız", "yer değiştirme / zaman", "vektörel"], ["Ortalama hız", "toplam yer değiştirme / süre", "vektörel"], ["Anlık hız", "belli bir andaki hız + yönü", "vektörel"], ["İvme (a)", "hız değişimi / zaman", "vektörel"]])}
<p>Sürat ve hızın SI birimi <b>m/s</b>, ivmeninki <b>m/s²</b>'dir. Günlük hayatta km/h kullanılır: m/s'yi 3,6 ile çarparsan km/h olur (ek bilgi): 10 m/s = 36 km/h.</p>
<h3>İvme</h3>
<p>a = (ϑ<sub>son</sub> − ϑ<sub>ilk</sub>) / Δt. Doğrusal yolda <b>hızlanırken</b> ivme hızla aynı yönlü, <b>yavaşlarken</b> zıt yönlüdür. Hız sabitse ivme sıfırdır.</p>
${ornek("80 m git, 60 m dön (dik yol), süre 40 s", ["Alınan yol = 140 m", "Yer değiştirme = √(80² + 60²) = 100 m", "Ortalama sürat = 140 / 40 = <b>3,5 m/s</b>", "Ortalama hız = 100 / 40 = <b>2,5 m/s</b>"])}
${ornek("Odandan çıkıp gün sonunda odana döndün", ["İlk ve son konum aynı.", "Yer değiştirme = 0, ortalama hız = 0.", "Alınan yol ve ortalama sürat sıfır değil."])}
${ornek("İvme", ["Hız 4 s'de 8 m/s'den 16 m/s'ye çıkıyor: a = 8 / 4 = 2 m/s²", "Hız 4 s'de 8 m/s'den 4 m/s'ye iniyor: a = −4 / 4 = −1 m/s²"])}
<p><b>Trafikte:</b> hız sınırı anlık süratle ilgilidir ve can güvenliğini korur. “Yeşil dalga”da belli süratle giden araç ışıklara hep yeşilde denk gelir, yakıt tasarrufu sağlar.</p>
${karistirma(["Yol ≥ yer değiştirmenin büyüklüğü; yalnız <b>tek yönde düz</b> gidince eşittir.", "Ortalama sürat, süratlerin basit ortalaması değildir: <b>toplam yol / toplam süre</b>.", "Gösterge <b>anlık sürati</b> gösterir.", "Sabit süratle viraj dönen aracın hızı değişir (yön değişir), ivmesi vardır (ek bilgi).", "Yer değiştirme sıfır olabilir, alınan yol sıfır olmayabilir."])}
${ozet(["Yol, sürat: skaler.", "Konum, yer değiştirme, hız, ivme: vektörel.", "Sürat = yol/süre; hız = yer değiştirme/süre.", "İvme = hız değişimi/süre."])}`,
    basit: `<p><b>Okul turu</b> düşün: pistte bir tam tur koştun. Ayakların 400 m yürüdü (<b>yol</b>), ama başladığın yerdesin (<b>yer değiştirme 0</b>).</p>
<p>Sürat “ne kadar çabuk?”, hız “ne kadar çabuk ve nereye?”, ivme “hızım ne kadar çabuk değişiyor?” sorusudur.</p>`,
    maddeler: ["Referans noktası ve konumu anlattım", "Alınan yol ile yer değiştirmeyi ayırdım", "Sürat ve hız formüllerini yazdım", "Anlık ve ortalama değer farkını söyledim", "İvmeyi hesapladım", "Hızlanma ve yavaşlamada ivmenin yönünü söyledim"],
    sorular: [
      s(1, "Konumu belirtmek için seçilen ve durduğu kabul edilen noktaya ne denir?", "Referans noktası | Yörünge | Bitiş noktası | Bileşke", "Tanım."),
      s(1, "Cismin hareketi boyunca izlediği yolun uzunluğu hangisidir?", "Alınan yol | Yer değiştirme | Konum | İvme", "Skaler."),
      s(1, "Yer değiştirme nasıl bulunur?", "x_son − x_ilk | x_ilk + x_son | yol / zaman | hız / zaman", "İlk konumdan son konuma."),
      s(1, "Araçtaki hız göstergesi neyi gösterir?", "Anlık sürat | Ortalama sürat | Yer değiştirme | İvme", "O andaki büyüklük."),
      s(1, "İvmenin SI birimi hangisidir?", "m/s² | m/s | m | km/h", "Hız değişimi / zaman."),
      s(1, "Sürat hangisidir?", "Alınan yol / zaman | Yer değiştirme / zaman | Hız değişimi / zaman | Yol × zaman", "Skaler."),
      k(1, "Damla 35 m'yi 7 s'de koşuyor. Sürati kaç m/s'dir?", 5, "35 / 7."),
      k(2, "Sporcu doğuya 80 m, sonra batıya 30 m koşuyor. Yer değiştirmesinin büyüklüğü kaç m'dir?", 50, "80 − 30."),
      k(2, "Sporcu doğuya 80 m, sonra batıya 30 m koşuyor. Aldığı yol kaç m'dir?", 110, "80 + 30."),
      k(2, "400 m'lik pistte tam bir tur atan koşucunun yer değiştirmesi kaç m'dir?", [0, "sıfır"], "Başladığı yerde."),
      k(2, "Bir araç 2 saatte 170 km yol alıyor. Ortalama sürati kaç km/h'tir?", 85, "170 / 2."),
      k(2, "Hızı 3 s'de 0'dan 12 m/s'ye çıkan aracın ivmesi kaç m/s²'dir?", 4, "12 / 3."),
      s(2, "Araç yavaşlarken hız ve ivme için hangisi doğrudur?", "Zıt yönlüdür | Aynı yönlüdür | İvme sıfırdır | Hız sıfırdır", "İvme harekete karşı."),
      s(2, "Hız değişmiyorsa ivme ne olur?", "Sıfır | Artar | Negatif | Hıza eşit", "Δϑ = 0."),
      s(2, "Hangisi skalerdir?", "Ortalama sürat | Ortalama hız | Anlık hız | İvme", "Yönsüz."),
      k(2, "Doğrusal yolda x_ilk = 10 m, x_son = 45 m ise yer değiştirme kaç m'dir?", 35, "45 − 10."),
      k(3, "80 m doğuya, sonra 60 m kuzeye 40 s'de gidiliyor. Ortalama hızın büyüklüğü (m/s) kaçtır?", ["2,5"], "100 / 40."),
      k(3, "100 m doğuya 10 s, sonra 100 m batıya 15 s. Ortalama sürat kaç m/s'dir?", 8, "200 / 25."),
      k(3, "20 m/s hızla giden araç 4 s'de düzgün yavaşlayıp duruyor. İvmenin büyüklüğü kaç m/s²'dir?", 5, "20 / 4."),
      s(3, "Bir araçta alınan yol yer değiştirmenin büyüklüğüne eşitse hangisi doğrudur?", "Tek yönde düz bir yolda gitmiştir | Çember çizmiştir | Geri dönmüştür | Başladığı yere gelmiştir", "Yön değişmemiş."),
      s(3, "Aynı noktadan başlayıp aynı noktaya farklı yollardan aynı sürede giden iki kişi için hangisi kesinlikle aynıdır?", "Ortalama hız | Ortalama sürat | Alınan yol | Anlık sürat", "Yer değiştirme ve süre aynı.")
    ],
    acik: [
      A("Alınan yol ile yer değiştirmeyi, sürat ile hızı bir örnek üzerinde karşılaştırınız.", ["Yol skaler, yer değiştirme vektörel", "Sayılı örnek", "Sürat = yol/süre, hız = yer değiştirme/süre", "Sonuçların farklı çıkabileceği"]),
      A("İvmeli hareketi hızlanma ve yavaşlama örnekleriyle anlatınız.", ["İvme tanımı ve birimi", "Hızlanmada aynı yön", "Yavaşlamada zıt yön", "Sayılı bir hesap"])
    ],
    kartlar: [["Durduğu kabul edilen nokta", "referans noktası"], ["Referansa göre yer", "konum"], ["Yörüngenin uzunluğu", "alınan yol"], ["İlk konumdan son konuma ok", "yer değiştirme"], ["Alınan yol / zaman", "sürat"], ["Yer değiştirme / zaman", "hız"], ["Hız değişimi / zaman", "ivme"], ["Anlık hızın büyüklüğü", "anlık sürat"]],
    uret: n => O.uret("f10", [
      () => { const v = tam(2, 25), t = tam(2, 30); return k(1, `Bir koşucu ${v * t} m yolu ${t} s'de alıyor. Sürati kaç m/s'dir?`, v, `${v * t} / ${t} = ${v}.`); },
      () => { const a = tam(30, 200), b = tam(5, a - 5); return k(2, `Doğuya ${a} m, sonra batıya ${b} m giden kişinin yer değiştirmesinin büyüklüğü kaç m'dir?`, a - b, `${a} − ${b}.`); },
      () => { const a = tam(2, 8), t = tam(2, 9), ilk = tam(0, 10); return k(2, `Hızı ${t} s'de ${ilk} m/s'den ${ilk + a * t} m/s'ye çıkan aracın ivmesi kaç m/s²'dir?`, a, `(${ilk + a * t} − ${ilk}) / ${t} = ${a}.`); },
      () => { const v = tam(4, 20), t1 = tam(2, 8), t2 = tam(2, 8), v1 = v + t2, v2 = v - t1; if (v2 <= 0) return k(1, `${v * 10} m'yi 10 s'de alan aracın sürati kaç m/s'dir?`, v, `${v * 10} / 10.`); return k(3, `Araç önce ${t1} s boyunca ${v1} m/s, sonra ${t2} s boyunca ${v2} m/s süratle gidiyor. Ortalama sürati kaç m/s'dir?`, v, `Yol ${v1 * t1} + ${v2 * t2} = ${v * (t1 + t2)} m; süre ${t1 + t2} s.`); },
      () => { const m = 5 * tam(1, 8); return k(2, `${m} m/s kaç km/h eder?`, m * 36 / 10, `${m} × 3,6.`); }
    ], n)
  };

  // =====================================================================
  // f11 · Hareket türleri
  // =====================================================================
  const OT = "Öteleme", DN = "Dönme", TT = "Titreşim", OD = "Öteleme ve dönme", OTT = "Öteleme ve titreşim", DT = "Dönme ve titreşim";
  const HAREKET = [["Düz rayda giden trenin gövdesi", OT], ["Buz pistinde düz kayan patenci", OT], ["Balkondan düşen saksı", OT], ["Duvar kenarına itilen masa", OT],
    ["Tavan vantilatörünün pervanesi", DN], ["Sabit makaranın ip çekilince hareketi", DN], ["Dönme dolap", DN], ["Saatin akrebi", DN], ["Rüzgâr türbininin pervanesi", DN],
    ["Gitarın teli", TT], ["Salıncakta sallanan çocuk", TT], ["Su yüzeyindeki dalga", TT], ["Vurulan diyapazonun kolları", TT], ["Yaya asılı cismin aşağı yukarı gidip gelmesi", TT], ["Metronomun çubuğu", TT],
    ["Yerde yuvarlanan top", OD], ["Sıkılırken ilerleyen vida", OD], ["Giden bisikletin tekerleği", OD], ["Sürgülü dolap kapağının tekerleği", OD],
    ["Zıplama çubuğuyla ilerleyen çocuk", OTT], ["Atlıkarıncada inip çıkan ata binen çocuk", DT]];

  const sekilTur = svg(130, "Üç temel hareket türü",
    kutu(15, 35, 50, 30, "", "r0") + ok(68, 50, 100, 50) + yazi(55, 110, OT) +
    daire(160, 50, 28, "zar") + daire(160, 50, 4, "o") + ok(150, 18, 176, 20) + yazi(160, 110, DN) +
    cizgi(265, 12, 245, 70, "cz") + daire(245, 70, 8, "r1") + daire(285, 70, 8, "zar") + cizgi(265, 12, 285, 70, "egri2") + yazi(265, 110, TT));

  const m11 = {
    id: "f11", ad: "Hareket Türleri", sayfa: "111-116",
    anlatim: `
<p>Balkondan düşen saksı ile dönen vantilatör aynı şekilde hareket etmez. Hareket, <b>referans noktasına göre</b> incelenir ve üç temel türe ayrılır.</p>
${sekilTur}
<h3>1) Öteleme hareketi</h3>
<p>Cismin <b>bütün parçaları birlikte, aynı yönde</b> ve eşit miktarda yer değiştirir. Tren, itilen masa, düşen saksı.</p>
<h3>2) Dönme hareketi</h3>
<p>Cisim <b>sabit bir nokta ya da eksen etrafında</b> çember çizer; her parça merkeze uzaklığını korur. Fan pervanesi, akrep-yelkovan, dönme dolap.</p>
<h3>3) Titreşim hareketi</h3>
<p>Cisim bir <b>denge noktasının</b> iki yanında gidip gelir. Gitar teli, salıncak, diyapazon, su dalgası.</p>
<h3>Aynı anda birden fazla tür</h3>
${tablo([["Birleşim", "Örnek"], [OD, "yuvarlanan top, bisiklet tekerleği"], [OTT, "zıplama çubuğuyla ilerleyen çocuk"], [DT, "inip çıkan atlı karınca"]])}
${ornek("Dağ bisikleti süren biri", ["Bisiklet ve sürücü ilerliyor → öteleme", "Tekerlekler ve pedallar → dönme", "Amortisörler sıkışıp açılıyor, telefon titriyor → titreşim"])}
${karistirma(["Salıncak çember parçası çizer ama <b>gidip geldiği</b> için titreşim sayılır.", "Yolda giden tekerlek yalnız dönmez, aynı zamanda ötelenir.", "Sabit eksende dönen fan ötelenme yapmaz."])}
${ozet(["Öteleme: hep birlikte ilerleme.", "Dönme: eksen etrafında çember.", "Titreşim: denge etrafında gidip gelme.", "Bir cisim bunların birkaçını birden yapabilir."])}`,
    basit: `<p><b>Kaydır, çevir, salla.</b> Kalemi masada iterek kaydırırsan öteleme, parmağında çevirirsen dönme, ucundan tutup sağa sola sallarsan titreşim.</p>`,
    maddeler: ["Öteleme hareketini tanımlayıp örnekledim", "Dönme hareketini tanımlayıp örnekledim", "Titreşim hareketini tanımlayıp örnekledim", "İki türü birlikte yapan bir örnek verdim", "Referans noktasının önemini söyledim"],
    sorular: [
      s(1, "Cismin tüm parçalarının birlikte aynı yönde ilerlemesine ne denir?", "Öteleme | Dönme | Titreşim | İvme", "Tanım."),
      s(1, "Sabit bir nokta etrafında çember çizerek yapılan hareket hangisidir?", "Dönme | Öteleme | Titreşim | Yer değiştirme", "Tanım."),
      s(1, "Denge noktası etrafında gidip gelme hareketi hangisidir?", "Titreşim | Öteleme | Dönme | Serbest düşme", "Tanım."),
      s(1, "Gitar telinin hareketi hangi türdür?", "Titreşim | Dönme | Öteleme | Öteleme ve dönme", "Gidip gelir."),
      s(1, "Vantilatör pervanesinin hareketi hangi türdür?", "Dönme | Öteleme | Titreşim | Öteleme ve titreşim", "Eksen etrafında."),
      s(1, "Balkondan düşen saksının hareketi hangi türdür?", "Öteleme | Dönme | Titreşim | Hareketsizlik", "Aşağı doğru hep birlikte."),
      s(1, "Salıncakta sallanmak hangi harekettir?", "Titreşim | Öteleme | Dönme | İvmesiz hareket", "Denge etrafında."),
      s(1, "Akrep ve yelkovanın hareketi hangisidir?", "Dönme | Titreşim | Öteleme | Öteleme ve dönme", "Merkez etrafında."),
      s(2, "Yuvarlanan top hangi hareketleri yapar?", "Öteleme ve dönme | Yalnız öteleme | Dönme ve titreşim | Yalnız titreşim", "Hem ilerler hem döner."),
      s(2, "Tornavidayla sıkılan vida hangi hareketleri yapar?", "Öteleme ve dönme | Titreşim | Yalnız dönme | Öteleme ve titreşim", "Dönerek ilerler."),
      s(2, "Zıplama çubuğuyla ilerleyen çocuk hangi hareketleri yapar?", "Öteleme ve titreşim | Yalnız dönme | Dönme ve titreşim | Yalnız öteleme", "İlerlerken gidip gelir."),
      s(2, "Sabit makarada ip çekilince makara ne yapar?", "Dönme | Öteleme | Titreşim | Öteleme ve dönme", "Ekseni sabit."),
      s(2, "Sürgülü dolap kapağının tekerleği ne yapar?", "Öteleme ve dönme | Yalnız dönme | Yalnız öteleme | Titreşim", "Ray boyunca döner."),
      s(2, "Vurulan diyapazonun kolları hangi hareketi yapar?", "Titreşim | Dönme | Öteleme | Dönme ve öteleme", "Ses böyle oluşur."),
      s(2, "Düz rayda giden trenin gövdesi hangi hareketi yapar?", "Öteleme | Dönme | Titreşim | Dönme ve titreşim", "Parçalar birlikte ilerler."),
      s(2, "Hangisi yalnız dönme hareketi yapar?", "Yerinde çalışan rüzgâr türbini pervanesi | Giden aracın tekerleği | Yuvarlanan top | İlerleyen vida", "Ekseni yer değiştirmez."),
      s(2, "Bir cismin hareket edip etmediği neye göre belirlenir?", "Referans noktasına göre | Kütlesine göre | Rengine göre | Hacmine göre", "Referansa göre yer değiştirme."),
      s(3, "Çekiçle tahtaya çakılan (dönmeyen) çivi hangi hareketi yapar?", "Öteleme | Dönme | Titreşim | Öteleme ve dönme", "Düz ilerler."),
      s(3, "Hangi grubun tamamı titreşim örneğidir?", "Salıncak, gitar teli, diyapazon | Salıncak, dönme dolap, tren | Fan, akrep, dalga | Top, vida, tekerlek", "Hepsi gidip gelir."),
      s(3, "Otobüste oturan yolcu için hangisi doğrudur?", "Otobüse göre duruyor, yola göre ötelenme yapıyor | Her referansa göre duruyor | Her referansa göre dönüyor | Yola göre duruyor", "Referans önemlidir.")
    ],
    acik: [
      A("Üç hareket türünü tanımlayıp her birine evden bir örnek veriniz.", ["Öteleme tanımı ve örneği", "Dönme tanımı ve örneği", "Titreşim tanımı ve örneği", "Referans noktasından söz etme"]),
      A("Hareket hâlindeki bir bisiklette hangi hareket türleri görülür?", ["Gövde: öteleme", "Tekerlek ve pedal: dönme + öteleme", "Zil ya da amortisör: titreşim", "Aynı anda birden çok tür olabilmesi"])
    ],
    kartlar: [["Tüm parçalar aynı yönde ilerler", "öteleme"], ["Eksen etrafında çember", "dönme"], ["Denge etrafında gidip gelme", "titreşim"], ["Yuvarlanan top", "öteleme ve dönme"], ["Gitar teli", "titreşim"], ["Dönme dolap", "dönme"], ["Düşen saksı", "öteleme"]],
    uret: n => O.uret("f11", [eslestir(HAREKET, x => `“${x}” hangi hareket türüne örnektir?`, 2)], n)
  };

  window.DERSLER.find(d => d.id === "fizik").uniteler.push({ id: "fiz-t2", ad: "2. Ünite: Kuvvet ve Hareket", konular: [m5, m6, m7, m8, m9, m10, m11] });
})();
