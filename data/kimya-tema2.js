// Kimya 9 · 2. Tema: Çeşitlilik
// Kaynak: MEB 9. Sınıf Kimya Ders Kitabı (Türkiye Yüzyılı Maarif Modeli), s. 104-211.
// Metinler, şekiller ve sorular kitaba dayanarak sade dille yeniden yazıldı. Kitapta olmayan bilgiler "ek bilgi" diye işaretlendi.
(function () {
  const { sec, karis, S, K, A, uret, svg, yazi, kutu, cizgi, daire, ok, dikeyAkis, hatirla, karistirma, ozet } = window.ORTAK;
  // ---- ek soru üretimi: d = doğru cümleler, y = [yanlış cümle, doğrusu] ----
  function ifade(ad, d, y) {
    const hangisiDogru = () => {
      const dogru = sec(d), yanlis = karis(y).slice(0, 3);
      return S(1, `${ad}: Aşağıdakilerden hangisi doğrudur?`, [dogru, ...yanlis.map(x => x[0])], `Doğru cümle: ${dogru} Diğerleri yanlış.`);
    };
    const hangisiYanlis = () => {
      const x = sec(y);
      return S(2, `${ad}: Aşağıdakilerden hangisi YANLIŞTIR?`, [x[0], ...karis(d).slice(0, 3)], `Doğrusu: ${x[1]}`);
    };
    const dyDogru = () => { const c = sec(d); return K(1, `Doğru mu, yanlış mı? “${c}”`, ["doğru", "dogru", "d"], `Doğru. ${c}`); };
    const dyYanlis = () => { const x = sec(y); return K(2, `Doğru mu, yanlış mı? “${x[0]}”`, ["yanlış", "yanlis", "y"], `Yanlış. ${x[1]}`); };
    return [hangisiDogru, hangisiYanlis, dyDogru, dyYanlis];
  }
  const tablo = (baslik, satirlar) => `<table><tr>${baslik.map(x => `<th>${x}</th>`).join("")}</tr>${satirlar.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
  const konular = [];

  // ================= k11: Metalik bağ =================
  konular.push({
    id: "k11", ad: "Kimyasal Bağ ve Metalik Bağ", sayfa: "108-112",
    anlatim: `
<p><b>Kimyasal bağ</b>, tanecikleri bir arada tutan <b>elektrostatik kuvvettir</b>: zıt yükler çeker, aynı yükler iter.</p>
<p>İki atom yaklaşınca çekirdek-elektron <b>çekmesi</b>, elektron-elektron ve çekirdek-çekirdek <b>itmesi</b> aynı anda olur. Çekme baskınsa potansiyel enerji azalır ve bağ oluşur. Bağ oluşunca itme ve çekme dengelenir.</p>
<h3>Metaller neden böyle?</h3>
<p>Metaller dövülür, tel olur, ısı ve elektriği iletir, parlaktır; oda koşullarında genellikle katıdır. Metal atomlarının çapı büyük, <b>iyonlaşma enerjisi ve elektronegatifliği düşüktür</b>; valans elektronlarını gevşek tutar.</p>
<h3>Elektron denizi modeli</h3>
<p>Valans elektronlar atomdan ayrılıp serbestçe dolaşır (<b>elektron denizi</b>). Atomlar <b>katyona</b> dönüşür. <b>Metalik bağ</b>, metal katyonları ile serbest valans elektronları arasındaki elektrostatik çekimdir.</p>
${svg(140, "Elektron denizi: artı yüklü iyonlar arasında dolaşan elektronlar", [60, 130, 200, 270].map(x => daire(x, 40, 20, "r1") + yazi(x, 44, "+", "koyu") + daire(x, 100, 20, "r1") + yazi(x, 104, "+", "koyu")).join("") + [[95, 70], [165, 45], [165, 95], [235, 72], [35, 70], [100, 20], [240, 122]].map(([x, y]) => daire(x, y, 5, "h")).join(""))}
<h3>Bağın kuvveti</h3>
<p>Katyonun <b>yükü</b> ve <b>serbest elektron sayısı</b> arttıkça metalik bağ güçlenir.</p>
${tablo(["Metal", "İyon", "Atom başına serbest elektron"], [["Na (11)", "Na⁺", "1"], ["Mg (12), Ca (20)", "Mg²⁺, Ca²⁺", "2"], ["Al (13)", "Al³⁺", "3"]])}
<p>Bu yüzden kuvvet Na &lt; Mg &lt; Al sırasındadır. <i>Ek bilgi:</i> Yükleri aynıysa küçük iyonlu metalde bağ daha güçlüdür (Mg &gt; Ca).</p>
<p><i>Ek bilgi:</i> Elektronlar serbest olduğu için akım iletilir; katmanlar kayarken bağ kopmadığı için metal dövülür.</p>
${karistirma(["Metalik bağda elektron bir atoma <b>verilmez</b> (o iyonik), iki atom arasında <b>sabit paylaşılmaz</b> (o kovalent); hepsine ortaktır.", "Metal katı elektrikçe <b>nötrdür</b>: artı iyonların yükü elektronlarla dengelenir (ek bilgi)."])}`,
    basit: `<p>Bir top havuzu düşün: artı yüklü iyonlar havuzdaki büyük sabit toplar, elektronlar aralarında dolaşan küçük bilyeler. Bilyeler her topu yapıştırıcı gibi bir arada tutar.</p>`,
    maddeler: ["Kimyasal bağı elektrostatik çekimle açıkladım", "Elektron denizi modelini anlattım", "Bağ kuvvetini etkileyen iki şeyi söyledim", "Na, Mg, Al bağ kuvvetini sıraladım", "Metallerin iletkenliğini serbest elektronla açıkladım"],
    sorular: [
      S(1, "Metalik bağ hangi tanecikler arasındaki çekimdir?", ["Metal katyonları ile serbest valans elektronları", "İki ametal atomu", "Katyon ile anyon", "İki molekül"], "Elektron denizi modeli."),
      S(1, "Metaldeki serbest elektronların oluşturduğu yapıya ne denir?", ["Elektron denizi", "Bağ elektron çifti", "Kristal su", "Dipol"], "Elektron denizi."),
      S(1, "Kimyasal bağ temelde hangi kuvvete dayanır?", ["Elektrostatik kuvvet", "Kütle çekimi", "Sürtünme", "Kaldırma kuvveti"], "Yüklü taneciklerin etkileşimi."),
      S(1, "Metalik bağa hangi elektronlar katılır?", ["Valans (son katman) elektronları", "Çekirdekteki protonlar", "En iç katman elektronları", "Nötronlar"], "Valans elektronlar serbest dolaşır."),
      S(2, "Metallerin valans elektronlarını gevşek tutmasının nedeni hangisidir?", ["İyonlaşma enerjisi ve elektronegatifliklerinin düşük olması", "Elektronegatifliklerinin çok yüksek olması", "Çekirdeklerinin olmaması", "Atom çaplarının çok küçük olması"], "Zayıf çekim."),
      S(2, "Hangisinde metalik bağ en güçlüdür?", ["Al", "Na", "Mg", "K"], "Al³⁺ ve 3 serbest elektron."),
      S(2, "Na ve Mg karşılaştırılınca hangisi doğrudur?", ["Mg'de bağ daha güçlü; iyon yükü ve serbest elektron fazla", "Na'da bağ daha güçlü; elektronu az", "İkisinde bağ eşittir", "Mg'de serbest elektron yoktur"], "Mg²⁺ ve 2 elektron."),
      S(2, "Metallerin elektriği iletmesini en iyi ne açıklar?", ["Serbest hareket eden elektronlar", "Sabit bağ elektron çiftleri", "Anyonların hareketi", "Moleküller arası boşluk"], "Elektronlar yük taşır."),
      S(2, "Aşağıdakilerden hangisi metallerin genel özelliği değildir?", ["Kırılgan olup toz hâline gelme", "Tel hâline çekilebilme", "Dövülebilme", "Isıyı iyi iletme"], "Kırılganlık iyonik katılara özgüdür."),
      S(2, "Elektrik kablosunda bakır kullanılmasının nedeni hangisidir?", ["İletken ve tel hâline çekilebilir olması", "Yalıtkan olması", "Kolay kırılması", "Suda çözünmesi"], "Metalik özellikler."),
      S(3, "Bağ oluşurken potansiyel enerji için hangisi doğrudur?", ["Kararlı bağ uzaklığında en düşüktür", "Sürekli artar", "Bağ uzaklığında en yüksektir", "Hiç değişmez"], "Sistem düşük enerjiyle kararlı olur."),
      S(3, "Metal katyonunun yükü artarsa metalik bağ nasıl değişir?", ["Güçlenir", "Zayıflar", "Değişmez", "İyonik bağa döner"], "Çekim artar."),
      S(2, "Aşağıdaki maddelerden hangisinde metalik bağ vardır?", ["Ca", "NaCl", "H₂O", "Cl₂"], "Ca bir metaldir."),
      S(3, "“Metalik bağ, elektronların iki atom arasında ortak kullanılmasıyla oluşur.” cümlesi neden yanlıştır?", ["Elektronlar iki atoma değil bütün katyonlara ortaktır, serbesttir", "Metalde elektron yoktur", "Metaller anyon oluşturur", "Bağ yalnız protonlar arasındadır"], "Paylaşım kovalent bağdır."),
      S(2, "Metal atomları metalik örgüde hangi iyona dönüşür?", ["Katyon", "Anyon", "Çok atomlu anyon", "Nötr molekül"], "Elektronu serbest bırakınca artı olur."),
      S(2, "Birbirine yaklaşan iki atomda hangileri birbirini çeker?", ["Bir atomun çekirdeği ile diğerinin elektronu", "İki çekirdek", "İki elektron", "İki proton"], "Zıt yükler çeker."),
      S(1, "Aynı işaretli iki yük birbirine ne yapar?", ["İter", "Çeker", "Etkilemez", "Bağ kurar"], "Aynı yükler iter."),
      S(3, "X: atom başına 1, Y: 2, Z: 3 serbest elektron veriyor; diğer etkenler benzer. Bağ kuvveti sırası nedir?", ["Z > Y > X", "X > Y > Z", "Y > Z > X", "X = Y = Z"], "Serbest elektron ve yük arttıkça güçlenir."),
      K(1, "Metal atomlarını bir arada tutan bağın adı nedir?", ["metalik bağ", "metalik"], "Metalik bağ."),
      K(2, "Al³⁺ oluşturan alüminyum atomu başına kaç elektron denize katılır?", ["3", "üç"], "3."),
      K(2, "Bağ kuvveti Mg'de mi Na'da mı daha büyüktür?", ["mg", "magnezyum", "mg'de"], "Magnezyum."),
      K(1, "Metalik bağın açıklandığı modelin adı: elektron ... modeli.", ["denizi", "deniz", "elektron denizi"], "Elektron denizi.")
    ],
    acik: [
      A("Metalik bağın nasıl oluştuğunu tanecik düzeyinde anlatınız.", ["Valans elektronların serbest kalması", "Metal atomlarının katyon olması", "Katyonlar ile elektron denizi arasında elektrostatik çekim"]),
      A("Alüminyumdaki metalik bağ neden sodyumdakinden güçlüdür?", ["Al³⁺ yükü Na⁺'dan büyük", "Serbest elektron sayısı 3'e karşı 1", "Elektrostatik çekim artar"])
    ],
    kartlar: [["Tanecikleri tutan kuvvet türü", "elektrostatik kuvvet"], ["Metalde serbest elektron topluluğu", "elektron denizi"], ["Katyon ile serbest elektron çekimi", "metalik bağ"], ["Metalde atomların dönüştüğü iyon", "katyon"], ["Na, Mg, Al içinde en güçlü bağ", "Al"], ["Bağa katılan elektronlar", "valans elektronları"]],
    uret: n => uret("k11", ifade("Metalik bağ", ["Metalik bağ katyonlarla serbest elektronlar arasındadır.", "Serbest elektron sayısı arttıkça metalik bağ güçlenir.", "Metallerin iyonlaşma enerjisi düşüktür.", "Metaller elektriği serbest elektronlarla iletir.", "Kimyasal bağlar elektrostatik kuvvetlerdir.", "Al'de metalik bağ Na'dakinden güçlüdür."],
      [["Metalik bağ iki ametal arasında kurulur.", "Metal atomları arasında kurulur."], ["Metalde elektronlar belirli iki atom arasında sabittir.", "Serbest dolaşır."], ["Metal atomları örgüde anyon olur.", "Katyon olur."], ["Katyon yükü arttıkça bağ zayıflar.", "Güçlenir."], ["Metallerin elektronegatifliği çok yüksektir.", "Düşüktür."]]), n)
  });

  // ================= k12: İyonik bağ =================
  konular.push({
    id: "k12", ad: "İyonik Bağ", sayfa: "113-123",
    anlatim: `
<p>Metallerin iyonlaşma enerjisi düşük (elektron vermeye yatkın), ametallerin elektronegatifliği yüksektir (elektron almaya yatkın). Metalden ametale <b>elektron aktarılır</b>, iyonlar oluşur.</p>
<h3>NaCl'nin oluşumu</h3>
<p>Sodyum suyla hızlı tepkiyen bir metal, klor zehirli bir gazdır; birleşince yenilebilen sofra tuzu olur. Isıtılan sodyum klorla parlak sarı ışık ve ısı vererek tepkir.</p>
${dikeyAkis("Aşamalar", ["Na katısı → Na gazı", "Cl₂ molekülü → Cl atomları", "Na → Na⁺ + e⁻", "Cl + e⁻ → Cl⁻", "Na⁺ ve Cl⁻ → NaCl kristali"])}
<p><b>İyonik bağ</b>, zıt yüklü iyonlar arasındaki güçlü elektrostatik çekimdir. Katyonun çapı atomundan küçük, anyonunki büyüktür (<i>ek bilgi</i>).</p>
<h3>Kristal örgü</h3>
<p>İyonlar, zıt yüklerin çekimi en çok, aynı yüklerin itmesi en az olacak şekilde dizilir. NaCl'de her Na⁺ <b>6</b> Cl⁻ ile, her Cl⁻ <b>6</b> Na⁺ ile çevrilidir. Ayrı “NaCl molekülü” yoktur.</p>
<h3>Formül yazmak</h3>
<p>Toplam yük <b>sıfır</b> olmalıdır. Formül iyonların en küçük oranını verir.</p>
${tablo(["İyonlar", "Formül", "Oran"], [["Na⁺, Cl⁻", "NaCl", "1:1"], ["Ca²⁺, Cl⁻", "CaCl₂", "1:2"], ["Mg²⁺, O²⁻", "MgO", "1:1"], ["Al³⁺, S²⁻", "Al₂S₃", "2:3"], ["Mg²⁺, PO₄³⁻", "Mg₃(PO₄)₂", "3:2"]])}
<p><b>Çok atomlu iyonlar:</b> OH⁻ hidroksit, NO₃⁻ nitrat, CO₃²⁻ karbonat, SO₄²⁻ sülfat, PO₄³⁻ fosfat, NH₄⁺ amonyum, HCO₃⁻ bikarbonat, CH₃COO⁻ asetat, CN⁻ siyanür. Birden fazlası gerekiyorsa paranteze alınır: Ca(OH)₂.</p>
${karistirma(["İyonik bağ yalnız elektron veren-alan iki iyon arasında değildir; her iyon çevresindeki bütün zıt yüklüleri çeker.", "NH₄⁺ metal içermez ama katyondur: NH₄Cl iyoniktir."])}`,
    basit: `<p>Sodyumun fazladan bir elektronu var, klorun bir eksiği. Sodyum elektronu <b>verir</b> (artı olur), klor <b>alır</b> (eksi olur). Artı ile eksi mıknatıs gibi yapışır.</p><p>Formülde kural: artılar ile eksiler birbirini sıfırlasın.</p>`,
    maddeler: ["İyonik bağın hangi elementler arasında ve nasıl oluştuğunu söyledim", "NaCl oluşumunu aşamalarıyla anlattım", "Kristal örgüyü açıkladım", "Yük denkliğiyle formül yazdım", "En az dört çok atomlu iyonu söyledim"],
    sorular: [
      S(1, "İyonik bağ genellikle hangi elementler arasında oluşur?", ["Metal ile ametal", "İki ametal", "İki soy gaz", "İki metal"], "Elektron aktarımı."),
      S(1, "NaCl oluşurken sodyum ne yapar?", ["Bir elektron verir", "Bir elektron alır", "Elektronunu ortak kullanır", "Proton verir"], "Na⁺ olur."),
      S(1, "Elektron alan atom neye dönüşür?", ["Anyon", "Katyon", "Nötron", "Molekül"], "Eksi yüklü iyon."),
      S(2, "NaCl kristalinde bir Na⁺ iyonu kaç Cl⁻ ile çevrilidir?", ["6", "1", "2", "8"], "6:6 düzeni."),
      S(2, "Ca²⁺ ile Cl⁻ iyonlarının bileşiği hangisidir?", ["CaCl₂", "CaCl", "Ca₂Cl", "Ca₂Cl₂"], "+2 için iki tane −1."),
      S(2, "Al³⁺ ile O²⁻ iyonlarının bileşiği hangisidir?", ["Al₂O₃", "AlO", "Al₃O₂", "AlO₂"], "+6 ve −6."),
      S(2, "Mg²⁺ ile NO₃⁻ iyonlarının formülü hangisidir?", ["Mg(NO₃)₂", "MgNO₃", "Mg₂NO₃", "MgN₂O₃"], "İki nitrat gerekir."),
      S(2, "NH₄⁺ ile SO₄²⁻ bileşiği hangisidir?", ["(NH₄)₂SO₄", "NH₄SO₄", "NH₄(SO₄)₂", "(NH₄)₄SO₄"], "İki amonyum."),
      S(2, "PO₄³⁻ iyonunun adı nedir?", ["Fosfat", "Sülfat", "Nitrat", "Karbonat"], "Fosfat."),
      S(1, "OH⁻ iyonunun adı nedir?", ["Hidroksit", "Hidrür", "Oksit", "Siyanür"], "Hidroksit."),
      S(1, "Aşağıdakilerden hangisi iyonik bileşiktir?", ["KI", "CO₂", "H₂O", "Cl₂"], "Metal + ametal."),
      S(2, "İyonik bağ nedir?", ["Zıt yüklü iyonlar arasındaki elektrostatik çekim", "Elektronların ortak kullanılması", "Elektron denizi ile katyon çekimi", "Moleküller arası zayıf çekim"], "Tanım."),
      S(3, "Aşağıdakilerden hangisi doğrudur?", ["İyonik bileşik formülü iyonların en küçük oranını verir", "NaCl ayrı ikili moleküllerden oluşur", "Bir Na⁺ yalnız bir Cl⁻ çeker", "İyonik bileşikler net artı yüklüdür"], "Kristal örgü, toplam yük sıfır."),
      S(3, "X elementi 2 elektron veriyor, Y elementi 1 elektron alıyor. Formül?", ["XY₂", "X₂Y", "XY", "X₂Y₃"], "X²⁺, Y⁻."),
      S(3, "Na (İE düşük) ile Cl (elektronegatifliği yüksek) arasında neden iyonik bağ oluşur?", ["Na elektronunu kolay verir, Cl güçlü çeker", "İkisi de elektron vermek ister", "Elektronegatiflikleri eşittir", "İkisi de soy gazdır"], "Fark büyüktür."),
      S(2, "CaCl₂ bileşiğinde katyon:anyon oranı kaçtır?", ["1:2", "2:1", "1:1", "1:3"], "Bir Ca²⁺, iki Cl⁻."),
      S(2, "Sodyum ile klor tepkimesinde ne gözlenir?", ["Parlak sarı ışık ve ısı açığa çıkar", "Ortam soğur ve buz oluşur", "Hiçbir değişim olmaz", "Mavi bir sıvı oluşur"], "Ekzotermik tepkime."),
      S(3, "İyonik kristalde iyonların dizilişi neye göredir?", ["Zıt yük çekimi en çok, aynı yük itmesi en az olacak şekilde", "Rastgele", "Aynı yükler yan yana olacak şekilde", "Yalnız kütlelerine göre"], "En kararlı düzen."),
      K(1, "Sofra tuzunun formülü nedir?", ["nacl"], "NaCl."),
      K(2, "Mg²⁺ ve O²⁻ iyonlarından oluşan bileşiğin formülü nedir?", ["mgo"], "MgO."),
      K(1, "Artı yüklü iyona ne ad verilir?", ["katyon"], "Katyon."),
      K(2, "CO₃²⁻ iyonunun adı nedir?", ["karbonat", "karbonat iyonu"], "Karbonat.")
    ],
    acik: [
      A("Sodyum ve klordan NaCl kristali oluşumunu anlatınız.", ["Na'nın elektron verip Na⁺ olması", "Cl'nin elektron alıp Cl⁻ olması", "Zıt yüklerin çekimi ve kristal örgü"]),
      A("Kalsiyum klorürün formülü neden CaCl değil CaCl₂ olur?", ["Ca²⁺ yükü +2", "Cl⁻ yükü −1", "Toplam yük sıfır olmalı"])
    ],
    kartlar: [["NH₄⁺", "amonyum"], ["NO₃⁻", "nitrat"], ["SO₄²⁻", "sülfat"], ["CO₃²⁻", "karbonat"], ["PO₄³⁻", "fosfat"], ["OH⁻", "hidroksit"], ["CN⁻", "siyanür"], ["HCO₃⁻", "bikarbonat"], ["CH₃COO⁻", "asetat"]],
    uret: n => uret("k12", ifade("İyonik bağ", ["İyonik bağda elektron aktarımı olur.", "Metal atomu elektron verip katyon olur.", "İyonik bileşiğin toplam yükü sıfırdır.", "NaCl'de her iyon 6 zıt iyonla çevrilidir.", "NH₄⁺ çok atomlu bir katyondur.", "CaCl₂'de iyon oranı 1:2'dir."],
      [["İyonik bağ elektronların ortak kullanılmasıdır.", "Elektron aktarılır."], ["Anyon artı yüklüdür.", "Eksi yüklüdür."], ["NaCl ayrı moleküllerden oluşur.", "Kristal örgüdür."], ["SO₄²⁻ fosfat iyonudur.", "Sülfat iyonudur."], ["Magnezyum oksidin formülü MgO₂'dir.", "MgO'dur."]]), n)
  });

  // ================= k13: Kovalent bağ =================
  konular.push({
    id: "k13", ad: "Kovalent Bağ: Apolar ve Polar", sayfa: "124-131",
    anlatim: `
<p>Ametallerin iyonlaşma enerjisi ve elektronegatifliği yüksektir; birbirlerinden elektron koparamazlar. Bunun yerine elektronlarını <b>ortak kullanırlar</b>.</p>
<p><b>Kovalent bağ</b>: ortak elektronlar ile iki atomun çekirdekleri arasındaki güçlü çekimdir. Ortak iki elektron <b>bağ elektron çifti</b>, çekirdekler arası uzaklık <b>bağ uzunluğu</b>, kovalent bağlı atom grubu <b>molekül</b>dür.</p>
<h3>H₂ örneği: enerji</h3>
<ul><li>Uzaktaki atomlar etkileşmez (enerji sıfır kabul edilir).</li>
<li>Yaklaştıkça çekme baskındır; potansiyel enerji azalır.</li>
<li>Yaklaşık <b>74 pm</b>'de enerji en düşüktür (−432 kJ/mol): bağ burada kurulur.</li>
<li>Daha da yaklaşınca çekirdek itmesi artar, enerji yükselir.</li></ul>
${svg(150, "H₂ için enerji – uzaklık grafiği", cizgi(30, 10, 30, 140) + cizgi(30, 60, 300, 60) + `<path d="M45 12 C55 120 70 125 95 125 C130 125 160 65 290 61" class="egri"/>` + yazi(95, 142, "74 pm: bağ") + yazi(250, 52, "uzaklık") + yazi(75, 18, "enerji"))}
<h3>İki çeşit kovalent bağ</h3>
${tablo(["", "Apolar (kutupsuz)", "Polar (kutuplu)"], [["Atomlar", "Aynı elektronegatiflik", "Farklı elektronegatiflik"], ["Ortak elektron", "Eşit çekilir", "Elektronegatifi büyük olan daha çok çeker"], ["Kısmi yük", "Yok", "δ⁻ ve δ⁺"], ["Örnek", "H₂, O₂, N₂, Cl₂", "HCl, H₂O, NH₃, HF"]])}
<p>Elektronegatiflik farkı büyüdükçe bağın polarlığı artar. Değerler: H 2,20 · C 2,55 · N 3,04 · Cl 3,16 · O 3,44 · F 4,00.</p>
${karistirma(["Polar bağda elektron tamamen <b>aktarılmaz</b>; yalnız bir tarafa daha yakın durur.", "δ⁻ tam eksi yük (−1) demek değildir; <b>kısmi</b> yüktür."])}`,
    basit: `<p>İki arkadaş tek kulaklığı paylaşır: <b>kovalent bağ</b>. Güçleri eşitse kulaklık ortada kalır (<b>apolar</b>). Biri daha kuvvetli çekerse kulaklık ona yaklaşır (<b>polar</b>).</p>`,
    maddeler: ["Kovalent bağı tanımladım", "H₂'nin enerji–uzaklık ilişkisini anlattım", "Apolar ve polar bağı ayırdım", "δ⁺ ve δ⁻ uçlarını belirledim", "Polarlığın elektronegatiflik farkıyla ilişkisini söyledim"],
    sorular: [
      S(1, "Kovalent bağ nasıl oluşur?", ["Elektronların ortak kullanılmasıyla", "Elektron aktarılmasıyla", "Elektron denizi ile", "Proton paylaşımıyla"], "Ortaklaşa kullanım."),
      S(1, "Kovalent bağ genellikle hangi atomlar arasındadır?", ["İki ametal", "Metal-ametal", "İki metal", "İki soy gaz"], "Ametaller."),
      S(1, "Hangisinde apolar kovalent bağ vardır?", ["Cl₂", "HCl", "H₂O", "HF"], "Aynı atomlar."),
      S(1, "Hangisinde polar kovalent bağ vardır?", ["HF", "H₂", "O₂", "N₂"], "Farklı elektronegatiflik."),
      S(2, "H₂O'da bağ elektronlarını daha çok hangisi çeker?", ["Oksijen", "Hidrojen", "Eşit çekerler", "Hiçbiri"], "O daha elektronegatif."),
      S(2, "HCl molekülünde kısmi negatif (δ⁻) uç hangisidir?", ["Cl", "H", "İkisi de", "Hiçbiri"], "Cl 3,16 > H 2,20."),
      S(2, "Aşağıdaki bağlardan hangisi en polardır?", ["H–F", "H–Cl", "H–N", "H–H"], "Fark H–F'de en büyük."),
      S(2, "Kovalent bağlarla bağlı atom grubuna ne denir?", ["Molekül", "İyon", "Kristal örgü noktası", "Takson"], "Molekül."),
      S(2, "Bağ uzunluğu nedir?", ["Bağlı iki atomun çekirdekleri arasındaki uzaklık", "Elektronun dolaştığı yol", "Molekülün boyu", "İki molekül arası uzaklık"], "Çekirdekler arası."),
      S(2, "H₂ oluşurken potansiyel enerjinin en düşük olduğu uzaklık yaklaşık kaçtır?", ["74 pm", "300 pm", "0 pm", "1000 pm"], "74 pm."),
      S(3, "H atomları 74 pm'den daha da yaklaştırılırsa ne olur?", ["İtme baskın olur, enerji artar", "Enerji sürekli azalır", "Hiçbir kuvvet kalmaz", "İyon oluşur"], "Çekirdek itmesi."),
      S(3, "Bağ kurulduğu uzaklıkta hangisi doğrudur?", ["Sistem en düşük enerjili ve kararlıdır", "Yalnız itme vardır", "Yalnız çekme vardır", "Enerji en yüksektir"], "Denge."),
      S(3, "Ametaller neden birbirinden elektron alıp iyonik bağ yapmaz?", ["İkisinin de iyonlaşma enerjisi ve elektronegatifliği yüksektir", "Elektronları yoktur", "Hepsi soy gazdır", "Çapları çok büyüktür"], "Elektron koparmak zordur."),
      S(3, "X–Y bağında X: 2,1; Y: 2,1. Bağ türü nedir?", ["Apolar kovalent", "Polar kovalent", "İyonik", "Metalik"], "Fark yok."),
      S(2, "NH₃'te kısmi pozitif (δ⁺) olan atomlar hangileridir?", ["H atomları", "N atomu", "Hepsi", "Hiçbiri"], "H elektronegatifliği küçük."),
      S(2, "Hangisi kovalent bağlı moleküler bileşiktir?", ["CO₂", "NaF", "CaO", "Mg"], "İki ametal."),
      S(1, "Ortak kullanılan iki elektrona ne ad verilir?", ["Bağ elektron çifti", "Serbest elektron denizi", "Valans kabuğu", "Proton çifti"], "Bağ çifti."),
      S(2, "Elektronegatiflik farkı arttıkça kovalent bağ nasıl olur?", ["Daha polar", "Daha apolar", "Metalik", "Değişmez"], "Polarlık artar."),
      K(1, "Aynı tür iki atom arasındaki kovalent bağa ... kovalent bağ denir.", ["apolar", "kutupsuz", "apolar kovalent"], "Apolar."),
      K(2, "HF'de δ⁺ yüklü atom hangisidir?", ["h", "hidrojen"], "Hidrojen."),
      K(2, "Farklı elektronegatiflikte iki ametal arasındaki bağ: ... kovalent.", ["polar", "kutuplu", "polar kovalent"], "Polar.")
    ],
    acik: [
      A("İki hidrojen atomu yaklaşırken kuvvetleri ve enerjiyi anlatınız.", ["Çekirdek-elektron çekmesi", "Elektron-elektron ve çekirdek-çekirdek itmesi", "Enerji azalır, bağ uzunluğunda en düşük, daha yakında artar"]),
      A("Polar ve apolar kovalent bağı birer örnekle karşılaştırınız.", ["Apolar: aynı atomlar, eşit paylaşım (H₂)", "Polar: farklı elektronegatiflik (HCl)", "Kısmi yükler"])
    ],
    kartlar: [["Elektron ortaklığı ile bağ", "kovalent bağ"], ["Eşit paylaşımlı bağ", "apolar kovalent"], ["Eşit olmayan paylaşımlı bağ", "polar kovalent"], ["Çekirdekler arası uzaklık", "bağ uzunluğu"], ["Kovalent bağlı atom grubu", "molekül"], ["Kısmi eksi yük işareti", "δ⁻"]],
    uret: n => uret("k13", ifade("Kovalent bağ", ["Kovalent bağda elektronlar ortak kullanılır.", "Cl₂'deki bağ apolardır.", "HCl'deki bağ polardır.", "Suda oksijen kısmi negatiftir.", "Bağ oluşunca potansiyel enerji azalır.", "Kovalent bağlı atom grubuna molekül denir."],
      [["O₂'deki bağ polar kovalenttir.", "Apolardır."], ["Kovalent bağ metal ile ametal arasında elektron aktarımıdır.", "Ametaller arasında ortaklaşmadır."], ["HF'de hidrojen kısmi negatiftir.", "Flor kısmi negatiftir."], ["Atomlar ne kadar yaklaşırsa enerji o kadar azalır.", "Bağ uzunluğundan sonra artar."], ["Elektronegatiflik farkı arttıkça polarlık azalır.", "Artar."]]), n)
  });

  // ================= k14: Lewis ve polarlık =================
  konular.push({
    id: "k14", ad: "Lewis Nokta Yapısı ve Molekül Polarlığı", sayfa: "132-138",
    anlatim: `
<h3>Lewis nokta yapısı</h3>
<p>Element sembolünün çevresine <b>valans elektronları</b> nokta olarak konur. Önce dört yana tek tek, dörtten fazlaysa eşlenerek yerleştirilir. N: 5 nokta, Al: 3 nokta.</p>
<p><b>Dublet:</b> son katmanı 2'ye tamamlamak (H, He gibi). <b>Oktet:</b> 8'e tamamlamak. Bağa katılmayan çiftlere <b>ortaklanmamış elektron çifti</b> denir.</p>
${tablo(["Molekül", "Yapı", "Bağ sayısı", "Merkezde ortaklanmamış çift"], [["H₂", "H–H", "1", "—"], ["O₂", "O=O", "ikili", "—"], ["N₂", "N≡N", "üçlü", "—"], ["CH₄", "C'ye 4 H", "4 tekli", "0"], ["NH₃", "N'ye 3 H", "3 tekli", "1"], ["H₂O", "O'ya 2 H", "2 tekli", "2"], ["CO₂", "O=C=O", "2 ikili", "0"]])}
<p>(<i>ek bilgi:</i> BH₃'te bor 6 elektronla kalır; oktet kuralının istisnasıdır.)</p>
<h3>Molekül polar mı?</h3>
<p><b>Dipol moment</b> molekülün kutupluluk ölçüsüdür.</p>
<ul><li><b>Apolar molekül:</b> yük dağılımı dengeli, dipol moment sıfır. H₂, N₂, F₂, CH₄, CCl₄, CO₂, CS₂, BH₃, CF₄</li>
<li><b>Polar molekül:</b> bir yanı δ⁻, diğer yanı δ⁺. H₂O, NH₃, HF, HBr, H₂S, PH₃, PF₃</li></ul>
<p><b>Kitaptaki ölçüt:</b> Merkez atomda ortaklanmamış elektron çifti varsa molekül polar; yoksa ve uçlar aynıysa apolar. <i>Ek bilgi:</i> Uçtaki atomlar farklıysa (CH₃Cl) merkezde çift olmasa da molekül polardır.</p>
${svg(130, "CO₂ düz ve apolar; H₂O kırık ve polar", daire(35, 60, 16, "o") + daire(80, 60, 16, "kt") + daire(125, 60, 16, "o") + yazi(80, 110, "CO₂ apolar") + daire(240, 45, 20, "o") + daire(205, 80, 12, "h") + daire(275, 80, 12, "h") + yazi(240, 49, "δ⁻", "koyu") + yazi(240, 118, "H₂O polar"))}
${karistirma(["CO₂'de <b>bağlar polar</b> ama <b>molekül apolar</b>: çekimler zıt yönde ve eşit.", "Apolar bağlı küçük iki atomlu molekül apolardır."])}`,
    basit: `<p>Lewis yapısı, atomun “dış cebindeki” elektronları nokta nokta göstermektir. Atomlar ceplerini 8'e (H için 2'ye) tamamlamak ister.</p><p>Polarlık halat çekmedir: iki taraf eşit ve zıt çekerse halat kıpırdamaz (apolar).</p>`,
    maddeler: ["Valans elektron sayısından Lewis yapısı çizdim", "Dublet ve okteti açıkladım", "Ortaklanmamış çiftleri saydım", "Polar ve apolar molekülü ayırdım", "CO₂'nin neden apolar olduğunu açıkladım"],
    sorular: [
      S(1, "Lewis nokta yapısında noktalar neyi gösterir?", ["Valans elektronlarını", "Protonları", "Nötronları", "Bütün elektronları"], "Son katman."),
      S(1, "Son katmanı 8 elektrona tamamlama kuralı hangisidir?", ["Oktet", "Dublet", "Hund", "Coulomb"], "Oktet."),
      S(1, "Azotun (7N) Lewis simgesinde kaç nokta olur?", ["5", "7", "3", "2"], "Valans 5."),
      S(2, "Alüminyumun (13Al) valans elektron sayısı kaçtır?", ["3", "13", "1", "5"], "3s² 3p¹."),
      S(2, "H₂O'da oksijen üzerinde kaç ortaklanmamış elektron çifti vardır?", ["2", "1", "0", "4"], "İki çift."),
      S(2, "NH₃'te azot üzerinde kaç ortaklanmamış çift vardır?", ["1", "0", "2", "3"], "Bir çift."),
      S(2, "N₂ molekülünde atomlar arasında nasıl bağ vardır?", ["Üçlü", "Tekli", "İkili", "Dörtlü"], "N≡N."),
      S(2, "O₂ molekülünde atomlar arasında nasıl bağ vardır?", ["İkili", "Tekli", "Üçlü", "İyonik"], "O=O."),
      S(1, "Aşağıdakilerden hangisi apolar moleküldür?", ["CH₄", "H₂O", "NH₃", "HF"], "Dengeli dağılım."),
      S(1, "Aşağıdakilerden hangisi polar moleküldür?", ["H₂S", "CO₂", "CCl₄", "F₂"], "S üzerinde çift var."),
      S(2, "CO₂ için hangisi doğrudur?", ["Bağları polar, molekülü apolar", "Bağları apolar, molekülü polar", "Bağları ve molekülü polar", "İyonik bileşiktir"], "Zıt yönlü eşit çekim."),
      S(2, "Apolar molekülün dipol momenti kaçtır?", ["Sıfır", "Sıfırdan büyük", "Sekiz", "Sonsuz"], "Dengeli."),
      S(3, "Hangi molekül çiftinin ikisi de apolardır?", ["CF₄ ve CS₂", "PH₃ ve BH₃", "H₂O ve CO₂", "HBr ve CCl₄"], "Merkezde çift yok, uçlar aynı."),
      S(3, "Hangi molekül çiftinin ikisi de polardır?", ["PF₃ ve HBr", "CO₂ ve NH₃", "BH₃ ve H₂S", "CH₄ ve HF"], "PF₃ merkezde çift; HBr farklı atom."),
      S(3, "BH₃ apolar, PH₃ polar. Fark nereden gelir?", ["P üzerinde ortaklanmamış çift vardır, B üzerinde yoktur", "BH₃ iyoniktir", "PH₃'te H yoktur", "B metal olduğu için molekül oluşmaz"], "Merkez atomun çifti."),
      S(2, "Hidrojenin son katmanını 2 elektrona tamamlaması hangi kurala uyar?", ["Dublet", "Oktet", "Aufbau", "Pauli"], "Dublet."),
      S(2, "CH₄'te merkez atom hangisidir?", ["C", "H", "Merkez atom yok", "Hepsi"], "Diğerleri C'ye bağlıdır."),
      S(3, "HF'de flor atomunun çevresinde toplam kaç elektron bulunur (oktet)?", ["8", "2", "6", "10"], "1 bağ çifti + 3 ortaklanmamış çift."),
      K(1, "Son katmanı 2'ye tamamlama kuralının adı nedir?", ["dublet", "dublet kuralı"], "Dublet."),
      K(2, "CCl₄ molekülü polar mı apolar mı?", ["apolar"], "Apolar."),
      K(2, "Molekülün kutupsallığının ölçüsüne ne denir?", ["dipol moment", "dipol momenti"], "Dipol moment.")
    ],
    acik: [
      A("Su molekülü neden polardır?", ["O–H bağları polardır", "O üzerinde iki ortaklanmamış çift bağları iter, molekül kırık olur", "Yükler dengelenmez: O tarafı δ⁻"]),
      A("CO₂ ile H₂O'yu molekül polarlığı bakımından karşılaştırınız.", ["İkisinde bağlar polar", "CO₂ düz, çekimler birbirini götürür: apolar", "H₂O kırık: polar"])
    ],
    kartlar: [["Valans elektronlarını nokta ile gösterme", "Lewis yapısı"], ["8'e tamamlama", "oktet"], ["2'ye tamamlama", "dublet"], ["Bağa katılmayan çift", "ortaklanmamış çift"], ["Kutupluluk ölçüsü", "dipol moment"], ["CO₂ molekülü", "apolar"], ["H₂O molekülü", "polar"]],
    uret: n => uret("k14", ifade("Lewis ve polarlık", ["Lewis yapısında noktalar valans elektronlarıdır.", "CH₄ apolar bir moleküldür.", "NH₃ polar bir moleküldür.", "CO₂'nin dipol momenti sıfırdır.", "N₂'de üçlü bağ vardır.", "Suda oksijen üzerinde iki ortaklanmamış çift vardır."],
      [["CCl₄ polar bir moleküldür.", "Apolardır."], ["Polar bağlı her molekül polardır.", "CO₂ gibi istisnalar vardır."], ["Hidrojen oktete ulaşır.", "Dublete ulaşır."], ["Azotun Lewis simgesinde 7 nokta vardır.", "5 nokta vardır."], ["O₂'de tekli bağ vardır.", "İkili bağ vardır."]]), n)
  });

  // ================= k15: Adlandırma =================
  konular.push({
    id: "k15", ad: "Bileşiklerin Adlandırılması", sayfa: "139-144",
    anlatim: `
<p>Önce bileşiğin türüne bak: <b>metal (ya da NH₄⁺) + ametal → iyonik</b>; <b>ametal + ametal → moleküler</b>. Kurallar farklıdır.</p>
<h3>İyonik bileşikler</h3>
<p><b>Katyon adı + anyon adı.</b> Formüldeki sayılar söylenmez. Na₂S: sodyum sülfür · CaCO₃: kalsiyum karbonat · (NH₄)₂SO₄: amonyum sülfat.</p>
<p>Anyon adları: F⁻ florür, Cl⁻ klorür, Br⁻ bromür, I⁻ iyodür, O²⁻ oksit, S²⁻ sülfür, N³⁻ nitrür, H⁻ hidrür, C⁴⁻ karbür.</p>
<h3>Birden fazla yükü olan metaller</h3>
<p>Metalin yükü <b>Romen rakamıyla</b> yazılır: FeCl₂ demir(II) klorür, FeCl₃ demir(III) klorür, Cu₂O bakır(I) oksit, CuO bakır(II) oksit.</p>
${tablo(["Metal", "Yaygın değerler"], [["Demir, kobalt", "+2, +3"], ["Bakır", "+1, +2"], ["Kurşun, kalay", "+2, +4"], ["Krom", "+2, +3, +6"], ["Mangan", "+2, +4, +7"], ["Gümüş", "+1, +2 (+1 yazılmaz: AgF gümüş florür)"]])}
<h3>Moleküler bileşikler</h3>
<p>Atom sayıları Latince ön ekle söylenir: <b>1 mono, 2 di, 3 tri, 4 tetra, 5 penta, 6 hekza, 7 hepta, 8 okta</b>. İkinci elemente “-ür / oksit” biçimindeki anyon adı verilir.</p>
<ul><li>İlk elemente “mono” <b>söylenmez</b>; ikinciye söylenir: CO karbon monoksit</li>
<li>N₂O diazot monoksit · N₂O₃ diazot trioksit · SO₃ kükürt trioksit · CS₂ karbon disülfür · CCl₄ karbon tetraklorür</li>
<li>N₂O₅: diazot pentaoksit (pentoksit de denir)</li></ul>
<p>Formülde genellikle elektronegatifliği küçük olan önce yazılır (PCl₃, CS₂). H₂O “su”, NH₃ “amonyak” diye geleneksel adıyla anılır.</p>
${karistirma(["<b>İyonik</b> bileşikte di-, tri- <b>kullanılmaz</b>: CaCl₂ “kalsiyum klorür”.", "Romen rakamı atom sayısı değil <b>metalin yüküdür</b>."])}`,
    basit: `<p>İki yol var. <b>Metalli</b> ise sadece adları yan yana söyle: “sodyum klorür”. <b>İki ametalli</b> ise say: “karbon <b>di</b>oksit”.</p><p>Demir gibi “kararsız yüklü” metalde parantez içinde yükünü yaz.</p>`,
    maddeler: ["Bileşiğin iyonik mi moleküler mi olduğunu belirledim", "İyonik bileşik adlandırdım", "Romen rakamı gereken metali adlandırdım", "1'den 8'e Latince ön ekleri saydım", "Moleküler bileşik adlandırdım"],
    sorular: [
      S(1, "Na₂S bileşiğinin adı nedir?", ["Sodyum sülfür", "Disodyum monosülfür", "Sodyum sülfat", "Sodyum(II) sülfür"], "İyonikte sayı söylenmez."),
      S(1, "MgBr₂ bileşiğinin adı nedir?", ["Magnezyum bromür", "Magnezyum dibromür", "Mangan bromür", "Magnezyum(II) brom"], "Katyon + anyon."),
      S(2, "Al₂S₃ bileşiğinin adı nedir?", ["Alüminyum sülfür", "Dialüminyum trisülfür", "Alüminyum sülfat", "Alüminyum(III) sülfat"], "İyonik."),
      S(2, "CaCO₃ bileşiğinin adı nedir?", ["Kalsiyum karbonat", "Kalsiyum karbür", "Kalsiyum bikarbonat", "Karbon kalsiyum oksit"], "CO₃²⁻ karbonat."),
      S(2, "K₃PO₄ bileşiğinin adı nedir?", ["Potasyum fosfat", "Potasyum fosfür", "Tripotasyum fosfit", "Fosfor potasyum"], "PO₄³⁻ fosfat."),
      S(2, "FeCl₃ bileşiğinin adı nedir?", ["Demir(III) klorür", "Demir(II) klorür", "Demir triklorat", "Demir klorür(III)"], "Fe +3."),
      S(2, "CuO bileşiğinin adı nedir?", ["Bakır(II) oksit", "Bakır(I) oksit", "Bakır monoksit(I)", "Bakır dioksit"], "O −2, Cu +2."),
      S(3, "Cu₂O bileşiğinin adı nedir?", ["Bakır(I) oksit", "Bakır(II) oksit", "Dibakır monoksit(II)", "Bakır dioksit"], "İki Cu toplam +2: her biri +1."),
      S(1, "CO bileşiğinin adı nedir?", ["Karbon monoksit", "Monokarbon monoksit", "Karbon oksit(II)", "Karbon dioksit"], "İlk elemente mono denmez."),
      S(2, "N₂O₃ bileşiğinin adı nedir?", ["Diazot trioksit", "Azot(III) oksit dimer", "Triazot dioksit", "Azot trioksit"], "2 N, 3 O."),
      S(2, "CCl₄ bileşiğinin adı nedir?", ["Karbon tetraklorür", "Karbon klorür", "Tetrakarbon klorür", "Karbon pentaklorür"], "4 = tetra."),
      S(2, "SF₆ bileşiğinin adı nedir?", ["Kükürt hekzaflorür", "Kükürt heptaflorür", "Kükürt florür", "Hekzakükürt florür"], "6 = hekza."),
      S(2, "CS₂ bileşiğinin adı nedir?", ["Karbon disülfür", "Karbon sülfat", "Dikarbon sülfür", "Karbon dioksit"], "İki S."),
      S(1, "“Penta” kaç demektir?", ["5", "4", "6", "8"], "Penta = 5."),
      S(1, "“Hepta” kaç demektir?", ["7", "6", "8", "3"], "Hepta = 7."),
      S(3, "Demir(II) sülfat formülü hangisidir?", ["FeSO₄", "Fe₂(SO₄)₃", "FeS", "Fe₂SO₄"], "Fe²⁺ ile SO₄²⁻."),
      S(3, "Difosfor pentaoksit formülü hangisidir?", ["P₂O₅", "P₅O₂", "PO₅", "P₂O₄"], "2 P, 5 O."),
      S(2, "Hangisi moleküler bileşiktir?", ["N₂O", "FeO", "NH₄Br", "MgH₂"], "İki ametal."),
      S(3, "Hangi bileşiğin adında Romen rakamı kullanılır?", ["CuCl", "NaCl", "CaO", "Al₂O₃"], "Bakır birden fazla yük alır."),
      K(1, "NaCl'nin sistematik adı nedir?", ["sodyum klorür", "sodyum klorur"], "Sodyum klorür."),
      K(2, "AgF bileşiğinin adı nedir?", ["gümüş florür", "gumus florur"], "Gümüşte +1 yazılmaz."),
      K(2, "SO₃ bileşiğinin adı nedir?", ["kükürt trioksit", "kukurt trioksit"], "Kükürt trioksit.")
    ],
    acik: [
      A("FeO ve Fe₂O₃ bileşiklerini adlandırıp Romen rakamının nedenini açıklayınız.", ["Demir(II) oksit", "Demir(III) oksit", "Demir birden fazla yük alabilir"]),
      A("İyonik ve moleküler bileşik adlandırmasının farkını birer örnekle anlatınız.", ["İyonik: sayı ön eki yok (CaCl₂ kalsiyum klorür)", "Moleküler: Latince ön ek (CO₂ karbon dioksit)", "İlk elemente mono denmez"])
    ],
    kartlar: [["mono", "1"], ["di", "2"], ["tri", "3"], ["tetra", "4"], ["penta", "5"], ["hekza", "6"], ["hepta", "7"], ["okta", "8"]],
    uret: n => uret("k15", ifade("Adlandırma", ["NaCl sodyum klorür olarak adlandırılır.", "FeCl₂ demir(II) klorürdür.", "CO₂ karbon dioksittir.", "İyonik bileşikte atom sayıları söylenmez.", "N₂O diazot monoksittir.", "CaO kalsiyum oksittir."],
      [["CaCl₂ kalsiyum diklorür diye adlandırılır.", "Kalsiyum klorür."], ["CO monokarbon monoksittir.", "Karbon monoksit."], ["FeCl₃ demir(II) klorürdür.", "Demir(III) klorür."], ["Tetra 5 demektir.", "4 demektir."], ["Na₂S sodyum sülfattır.", "Sodyum sülfürdür."]]), n)
  });

  // ================= k16: Moleküller arası etkileşimler =================
  konular.push({
    id: "k16", ad: "Moleküller Arası Etkileşimler", sayfa: "145-157",
    anlatim: `
<p>Maddeyi sıvı ya da katı hâlde bir arada tutan, moleküller (tanecikler) arasındaki çekimlerdir. Metalik, iyonik ve kovalent bağlardan <b>zayıftır</b>.</p>
<p><b>Kalıcı dipol:</b> polar molekül. <b>İndüklenmiş (geçici) dipol:</b> apolar molekül ya da soy gazda elektronların anlık kaymasıyla veya komşunun etkisiyle oluşan kutup.</p>
<h3>Türler</h3>
${tablo(["Etkileşim", "Kimler arasında", "Örnek"], [["İyon–dipol", "iyon + polar molekül", "Na⁺…H₂O"], ["Dipol–dipol", "polar + polar", "HCl…HCl"], ["Dipol–indüklenmiş dipol", "polar + apolar/soy gaz", "HCl…He"], ["İyon–indüklenmiş dipol", "iyon + apolar/soy gaz", "Mg²⁺…CO₂"], ["London (indüklenmiş dipol–indüklenmiş dipol)", "apolar/soy gaz (aslında her molekülde var)", "He…He, N₂…O₂"]])}
<p>London, dipol–dipol ve dipol–indüklenmiş dipol kuvvetlerine <b>van der Waals kuvvetleri</b> denir. Elektron sayısı arttıkça London kuvveti büyür.</p>
<h3>Hidrojen bağı</h3>
<p>H atomu <b>F, O veya N</b>'ye bağlıysa, komşu molekülün ortaklanmamış çiftli F, O, N atomuyla güçlü bir çekim kurar. Örnek: H₂O, HF, NH₃; DNA'da A–T ve G–C bazları.</p>
${svg(110, "İki su molekülü arasındaki hidrojen bağı (kesikli)", daire(70, 55, 20, "o") + daire(52, 25, 11, "h") + daire(103, 55, 11, "h") + cizgi(116, 55, 190, 55, "cz") + yazi(155, 45, "- - - - - -") + daire(210, 55, 20, "o") + daire(236, 30, 11, "h") + daire(236, 80, 11, "h") + yazi(155, 100, "hidrojen bağı"))}
<p><b>Güç (kitaptaki tablo, kJ/mol):</b> London 0,05–20 · dipol–dipol 3–20 · hidrojen bağı 10–40. Saf maddelerde moleküller arası en güçlü etkileşim hidrojen bağıdır.</p>
<p><i>Ek bilgi:</i> DNA'da G–C arasında 3, A–T arasında 2 hidrojen bağı vardır.</p>
${karistirma(["H₂O içindeki O–H bağı <b>kovalent</b>, su molekülleri <b>arasındaki</b> çekim <b>hidrojen bağıdır</b>.", "CH₄'te H vardır ama C'ye bağlıdır: hidrojen bağı <b>yapmaz</b>."])}`,
    basit: `<p>Moleküller arası çekim, sınıftaki arkadaşlıklar gibidir: molekül içindeki bağ (kardeşlik) çok güçlü, moleküller arası bağ daha gevşektir.</p><p>Hidrojen bağı için şifre: <b>“H, FON'a bağlıysa”</b>.</p>`,
    maddeler: ["Kalıcı ve indüklenmiş dipolü ayırdım", "Beş etkileşim türünü örnekledim", "Hidrojen bağının koşulunu söyledim", "London kuvvetinin neye bağlı olduğunu söyledim", "Molekül içi bağ ile moleküller arası etkileşimi ayırdım"],
    sorular: [
      S(1, "Hidrojen bağı için H hangi atomlardan birine bağlı olmalıdır?", ["F, O, N", "C, S, P", "Na, K, Li", "He, Ne, Ar"], "FON."),
      S(1, "He atomları arasında hangi etkileşim vardır?", ["London kuvveti", "Hidrojen bağı", "Dipol–dipol", "İyon–dipol"], "Soy gaz."),
      S(1, "Tuz suda çözününce Na⁺ ile H₂O arasında hangi etkileşim oluşur?", ["İyon–dipol", "London yalnız", "Kovalent bağ", "Metalik bağ"], "İyon + polar."),
      S(2, "HCl molekülleri arasında belirleyici olan hangisidir?", ["Dipol–dipol", "Hidrojen bağı", "İyon–dipol", "Metalik bağ"], "Polar, H Cl'ye bağlı."),
      S(2, "Aşağıdakilerden hangisi kendi molekülleri arasında hidrojen bağı yapar?", ["NH₃", "CH₄", "HCl", "H₂S"], "N–H bağı."),
      S(2, "Hangisi hidrojen bağı yapmaz?", ["CH₄", "H₂O", "HF", "NH₃"], "H karbona bağlı."),
      S(2, "Polar molekül ile soy gaz atomu arasındaki etkileşim hangisidir?", ["Dipol–indüklenmiş dipol", "Dipol–dipol", "İyon–dipol", "Hidrojen bağı"], "Geçici dipol oluşturur."),
      S(2, "Mg²⁺ ile CO₂ arasındaki etkileşim hangisidir?", ["İyon–indüklenmiş dipol", "İyon–dipol", "Dipol–dipol", "London"], "CO₂ apolar."),
      S(2, "N₂ ile O₂ arasında hangi etkileşim vardır?", ["London", "Dipol–dipol", "Hidrojen bağı", "İyon–dipol"], "İkisi de apolar."),
      S(2, "CH₄ ile HF arasındaki etkileşim hangisidir?", ["Dipol–indüklenmiş dipol", "Hidrojen bağı", "Dipol–dipol", "İyon–indüklenmiş dipol"], "Apolar + polar."),
      S(2, "Elektron sayısı arttıkça London kuvveti nasıl değişir?", ["Artar", "Azalır", "Sıfır olur", "Değişmez"], "Kutuplanabilirlik artar."),
      S(2, "London kuvveti hangi taneciklerde bulunur?", ["Bütün moleküllerde ve soy gaz atomlarında", "Yalnız polar moleküllerde", "Yalnız iyonlarda", "Yalnız metallerde"], "Her yerde vardır."),
      S(1, "Aşağıdakilerden hangisi van der Waals kuvveti sayılmaz?", ["İyonik bağ", "London", "Dipol–dipol", "Dipol–indüklenmiş dipol"], "İyonik bağ kimyasal bağdır."),
      S(3, "H₂O'da hangi iki çekim doğru eşlenmiştir?", ["Molekül içi: kovalent; moleküller arası: hidrojen bağı", "Molekül içi: hidrojen; arası: kovalent", "Molekül içi: iyonik; arası: London yalnız", "Molekül içi: metalik; arası: iyonik"], "İkisini karıştırma."),
      S(3, "Hangi karışımda farklı moleküller arasında hidrojen bağı oluşur?", ["H₂O – NH₃", "CH₄ – Cl₂", "HCl – CH₄", "CO₂ – N₂"], "İkisinde de FON'a bağlı H."),
      S(3, "Hangisinin moleküller arası etkileşimi en zayıftır?", ["CH₄", "H₂O", "HF", "NH₃"], "Yalnız London."),
      S(2, "İndüklenmiş dipol nedir?", ["Apolar tanecikte oluşan geçici kutuplanma", "Kalıcı kutuplu molekül", "Yüklü iyon", "Ortak elektron çifti"], "Geçicidir."),
      S(3, "CH₂O (formaldehit) polar; H atomları C'ye bağlı. Kendi molekülleri arasında hangisi baskındır (London dışında)?", ["Dipol–dipol", "Hidrojen bağı", "İyon–dipol", "İyonik bağ"], "H O'ya bağlı değil."),
      K(1, "Su molekülleri arasındaki güçlü etkileşimin adı nedir?", ["hidrojen bağı", "hidrojen bagi"], "Hidrojen bağı."),
      K(2, "Apolar moleküller arasındaki kuvvete hangi bilim insanının adı verilir?", ["london", "london kuvveti"], "London."),
      K(2, "İyonlarla polar moleküller arasındaki etkileşim: iyon–...", ["dipol", "iyon dipol", "iyon-dipol"], "İyon–dipol."),
      K(2, "Moleküller arası etkileşimler kovalent bağdan güçlü müdür? (evet/hayır)", ["hayır", "hayir"], "Zayıftır.")
    ],
    acik: [
      A("Hidrojen bağının oluşma koşullarını örnekle açıklayınız.", ["H'nin F, O, N'ye bağlı olması", "Komşuda ortaklanmamış çiftli F, O, N", "Su, HF ya da NH₃ örneği"]),
      A("He, HCl ve H₂O'da kendi tanecikleri arasındaki etkileşimleri karşılaştırınız.", ["He: London", "HCl: dipol–dipol (ve London)", "H₂O: hidrojen bağı, en güçlüsü"])
    ],
    kartlar: [["Polar + polar", "dipol-dipol"], ["İyon + polar molekül", "iyon-dipol"], ["Apolar + apolar", "London kuvveti"], ["H, F-O-N'ye bağlıysa", "hidrojen bağı"], ["Polar + apolar", "dipol-indüklenmiş dipol"], ["İyon + apolar", "iyon-indüklenmiş dipol"]],
    uret: n => uret("k16", ifade("Etkileşimler", ["He atomları arasında London kuvveti vardır.", "NH₃ molekülleri hidrojen bağı yapar.", "Na⁺ ile su arasında iyon-dipol etkileşimi olur.", "London kuvveti elektron sayısıyla artar.", "Moleküller arası etkileşimler kimyasal bağlardan zayıftır.", "HCl molekülleri arasında dipol-dipol etkileşimi vardır."],
      [["CH₄ molekülleri hidrojen bağı yapar.", "Yapmaz; London vardır."], ["London kuvveti yalnız polar moleküllerde bulunur.", "Bütün moleküllerde bulunur."], ["Su içindeki O–H bağı hidrojen bağıdır.", "Kovalent bağdır."], ["Apolar moleküller kalıcı dipole sahiptir.", "Geçici dipol oluşur."], ["Mg²⁺ ile He arasında dipol-dipol etkileşimi vardır.", "İyon-indüklenmiş dipoldür."]]), n)
  });

  // ================= k17: Katılar =================
  konular.push({
    id: "k17", ad: "Katılar ve Özellikleri", sayfa: "158-165",
    anlatim: `
<p>Katı, maddenin en düzenli ve en az enerjili hâlidir: tanecikler yalnız <b>titreşir</b>, belirli şekil ve hacmi vardır, sıkıştırılamaz, ısınınca genleşir.</p>
<h3>Amorf ve kristal</h3>
<ul><li><b>Amorf:</b> düzensiz dizilim, belirli erime noktası yok. Cam, lastik, plastik, mum, tereyağı.</li>
<li><b>Kristal:</b> üç boyutlu düzenli örgü, belirli erime noktası var. En küçük tekrar eden parça <b>birim hücre</b>.</li></ul>
<h3>Dört kristal katı</h3>
${tablo(["Tür", "Örgüdeki tanecik / çekim", "Özellik", "Örnek"], [["İyonik", "iyonlar / iyonik bağ", "sert, kırılgan, yüksek erime; katıyken iletmez", "NaCl, KI, CaO"], ["Moleküler", "moleküller / H bağı, dipol, London", "yumuşak, düşük erime, iletmez", "buz, kuru buz, I₂, P₄, naftalin, şeker (glikoz)"], ["Kovalent", "atomlar / kovalent bağ ağı", "çok yüksek erime; genellikle sert ve yalıtkan", "elmas, grafit, kuvars"], ["Metalik", "katyon + elektron denizi", "parlak, iletken; sertlik ve erime değişir", "Na, Mg, Al, Fe, Cu"]])}
<h3>Kitaptaki veriler</h3>
${tablo(["Katı", "Erime (°C)", "Elektrik"], [["Elmas", "3550", "iletmez"], ["Grafit", "3927", "iletir (istisna)"], ["CaO", "2572", "iletmez"], ["NaCl", "801", "iletmez"], ["Al", "660", "iletir"], ["Na", "98", "iletir"], ["Kuru buz", "−79", "iletmez"]])}
<p><i>Ek bilgi:</i> İyonik katılar eriyince ya da suda çözününce iletir, çünkü iyonlar serbest kalır.</p>
${karistirma(["Buz ve kuru buz <b>moleküler</b> katıdır; elmas <b>kovalent</b>.", "Cam parlak ve sert görünse de <b>amorftur</b>."])}`,
    basit: `<p>Kristal katı, sırayla dizilmiş askerler gibidir; amorf katı ise rastgele duran kalabalık. Kristal belli bir sıcaklıkta erir; amorf yavaş yavaş yumuşar (tereyağı gibi).</p>`,
    maddeler: ["Amorf ve kristal farkını söyledim", "Dört kristal katı türünü saydım", "Her türe iki örnek verdim", "Erime noktasını çekim kuvvetiyle ilişkilendirdim", "Grafitin iletkenliğini istisna olarak belirttim"],
    sorular: [
      S(1, "Aşağıdakilerden hangisi amorf katıdır?", ["Cam", "Elmas", "Sofra tuzu", "Alüminyum"], "Cam düzensizdir."),
      S(1, "Kristal katıların en küçük tekrar eden parçasına ne denir?", ["Birim hücre", "Molekül", "İyon", "Elektron denizi"], "Birim hücre."),
      S(1, "NaCl hangi tür katıdır?", ["İyonik", "Moleküler", "Kovalent", "Metalik"], "İyonlardan oluşur."),
      S(1, "Kuru buz (katı CO₂) hangi tür katıdır?", ["Moleküler", "İyonik", "Kovalent", "Metalik"], "Örgüde moleküller."),
      S(1, "Elmas hangi tür katıdır?", ["Kovalent", "Metalik", "İyonik", "Amorf"], "C atomları kovalent ağ."),
      S(1, "Magnezyum katısı hangi türdendir?", ["Metalik", "Moleküler", "İyonik", "Kovalent"], "Metal."),
      S(2, "Katıda tanecikler hangi hareketi yapar?", ["Titreşim", "Öteleme", "Serbest uçuş", "Hiç hareket etmez"], "Yalnız titreşim."),
      S(2, "Amorf katılar için hangisi doğrudur?", ["Belirli erime noktaları yoktur", "Düzenli örgüleri vardır", "Birim hücreleri vardır", "Hepsi iletkendir"], "Düzensizdir."),
      S(2, "Buzdaki molekülleri bir arada tutan başlıca kuvvet hangisidir?", ["Hidrojen bağı", "İyonik bağ", "Metalik bağ", "Kovalent ağ"], "Su molekülleri."),
      S(2, "Hangisi katı hâlde elektriği iletir?", ["Cu", "NaCl", "Buz", "Elmas"], "Serbest elektron."),
      S(2, "Elektriği ileten kovalent katı hangisidir?", ["Grafit", "Elmas", "Kuvars", "Kuru buz"], "İstisna."),
      S(2, "Hangisinin erime noktası en düşüktür?", ["Kuru buz", "NaCl", "CaO", "Elmas"], "Zayıf moleküller arası kuvvet."),
      S(3, "Sert, kırılgan, 801 °C'de eriyen ve katıyken iletmeyen madde hangi türdendir?", ["İyonik katı", "Metalik katı", "Moleküler katı", "Amorf katı"], "NaCl örneği."),
      S(3, "Kovalent katıların erime noktaları neden çok yüksektir?", ["Atomlar güçlü kovalent bağ ağıyla bağlıdır", "Zayıf London kuvvetleri vardır", "Serbest elektronları çoktur", "Molekülleri küçüktür"], "Bağ kırmak gerekir."),
      S(2, "Aşağıdakilerden hangisi moleküler katıdır?", ["İyot (I₂)", "Kuvars", "Demir", "Kalsiyum oksit"], "I₂ molekülleri."),
      S(2, "Aşağıdakilerden hangisi kristal katı DEĞİLDİR?", ["Plastik", "Buz", "Grafit", "Potasyum iyodür"], "Plastik amorftur."),
      S(3, "X: parlak, iletken, dövülebilir. X için en uygun örnek hangisidir?", ["Al", "Kuvars", "Naftalin", "KI"], "Metalik özellikler."),
      S(2, "Katılar neden sıkıştırılamaz sayılır?", ["Tanecikler arasında boşluk yok denecek kadar azdır", "Tanecikleri yoktur", "Tanecikler çok hızlı ötelenir", "Hep metaldir"], "Sık dizilim."),
      S(3, "Hangi sıralama erime noktasına göre küçükten büyüğedir?", ["Kuru buz < Na < NaCl < elmas", "Elmas < NaCl < Na < kuru buz", "Na < kuru buz < elmas < NaCl", "NaCl < elmas < kuru buz < Na"], "−79, 98, 801, 3550 °C."),
      K(1, "Düzensiz yapılı katılara ne denir?", ["amorf", "amorf katı"], "Amorf."),
      K(2, "Elmas ve grafit hangi elementten oluşur?", ["karbon", "c"], "Karbon."),
      K(2, "CaO hangi tür kristal katıdır?", ["iyonik", "iyonik katı"], "İyonik.")
    ],
    acik: [
      A("Amorf ve kristal katıları karşılaştırınız.", ["Düzen farkı", "Erime noktası belirli / belirsiz", "Birer örnek"]),
      A("Dört kristal katı türünü tanecik ve çekim kuvvetiyle açıklayınız.", ["İyonik: iyonlar, iyonik bağ", "Moleküler: moleküller, moleküller arası kuvvet", "Kovalent: atomlar, kovalent bağ", "Metalik: katyon ve elektron denizi"])
    ],
    kartlar: [["Düzensiz katı", "amorf"], ["Düzenli örgülü katı", "kristal"], ["En küçük tekrar eden parça", "birim hücre"], ["NaCl katısının türü", "iyonik"], ["Buzun katı türü", "moleküler"], ["Elmasın katı türü", "kovalent"], ["Demirin katı türü", "metalik"]],
    uret: n => uret("k17", ifade("Katılar", ["Cam amorf katıdır.", "Buz moleküler katıdır.", "Elmas kovalent katıdır.", "Kristal katıların belirli erime noktası vardır.", "İyonik katılar kırılgandır.", "Grafit elektriği iletir."],
      [["Naftalin kovalent katıdır.", "Moleküler katıdır."], ["Amorf katıların belirli erime noktası vardır.", "Yoktur."], ["NaCl katıyken elektriği iletir.", "İletmez."], ["Gümüş London kuvvetiyle bir arada durur.", "Metalik bağla."], ["Kuru buz iyonik katıdır.", "Moleküler katıdır."]]), n)
  });

  // ================= k18: Buharlaşma, buhar basıncı, kaynama =================
  konular.push({
    id: "k18", ad: "Buharlaşma, Buhar Basıncı ve Kaynama", sayfa: "166-185",
    anlatim: `
<h3>Buharlaşma</h3>
<p>Sıvının yüzeyinden yeterli enerjili moleküllerin gaz hâline geçmesidir; <b>her sıcaklıkta</b> olur. Hızı; sıcaklık ve yüzey alanı arttıkça, moleküller arası çekim zayıfladıkça artar.</p>
<h3>Denge buhar basıncı</h3>
<p>Kapalı kapta buharlaşma ile yoğuşma hızı eşitlenince <b>denge</b> kurulur (ikisi de sürer). Bu andaki buhar basıncı <b>denge buhar basıncıdır</b>. Saf suda 25 °C'de 23,8 mmHg, 40 °C'de 55,3 mmHg.</p>
${tablo(["Bağlıdır", "Bağlı değildir"], [["Sıvının cinsi", "Sıvı miktarı"], ["Sıcaklık", "Kabın şekli"], ["Saflık", "Kabın hacmi (buhar hacmi), yüzey alanı"]])}
<p>Çekimi zayıf sıvının buhar basıncı büyüktür: <b>daha uçucudur</b>.</p>
<h3>Kaynama</h3>
<p>Buhar basıncı <b>dış basınca eşit</b> olunca sıvının içinde de kabarcıklar oluşur. Bu sıcaklık <b>kaynama noktasıdır</b>. Saf sıvı kaynarken sıcaklığı değişmez.</p>
<ul><li>Dış basınç artarsa kaynama noktası yükselir (düdüklü tencere: <i>ek bilgi</i>); azalırsa düşer (dağda su 100 °C'den düşükte kaynar).</li>
<li>Uçucu olmayan madde çözünürse (tuzlu su) kaynama noktası yükselir.</li>
<li>Isıtıcının gücü, sıvı miktarı ve kabın şekli kaynama noktasını <b>değiştirmez</b>.</li></ul>
<h3>Etkileşim ve kaynama noktası</h3>
<p>Çekim güçlüyse kaynama noktası yüksektir: CH₄ (London) 112 K &lt; H₂S (dipol) 213 K &lt; H₂O (H bağı) 373 K.</p>
<p>H₂O 100 °C, HF 19,5 °C, NH₃ −33,3 °C. Su molekülü <b>4</b> komşuyla hidrojen bağı kurabildiği için (HF 2) en yüksektir.</p>
${karistirma(["<b>Buharlaşma</b> yüzeyde ve her sıcaklıkta; <b>kaynama</b> her yerde ve belirli sıcaklıkta.", "Aynı dış basınçta kaynayan bütün sıvıların buhar basıncı <b>eşittir</b>."])}`,
    basit: `<p>Kapaklı kavanozda su: bazı moleküller havaya fırlar, bazıları geri döner. Giden–dönen eşitlenince buharın bir basıncı olur. Bu basınç dışarıdaki havanın basıncına yetişirse su <b>kaynar</b>. Dağda hava baskısı az olduğundan yetişmek kolaydır.</p>`,
    maddeler: ["Buharlaşma ile kaynamayı ayırdım", "Denge buhar basıncını tanımladım", "Buhar basıncını etkileyen ve etkilemeyenleri söyledim", "Dış basıncın kaynamaya etkisini açıkladım", "Hidrojen bağının kaynama noktasını neden yükselttiğini anlattım"],
    sorular: [
      S(1, "Kaynama ne zaman başlar?", ["Sıvının buhar basıncı dış basınca eşit olunca", "Sıvı buharlaşmaya başlayınca", "Sıvı 100 °C'ye gelince, her ortamda", "Buhar basıncı sıfır olunca"], "Eşitlik koşulu."),
      S(1, "Buharlaşma nerede ve ne zaman olur?", ["Yüzeyde, her sıcaklıkta", "Yalnız içte, kaynama noktasında", "Yalnız 100 °C'de", "Yalnız kapalı kapta"], "Her sıcaklıkta."),
      S(1, "Dağın zirvesinde suyun kaynama noktası nasıldır?", ["Deniz seviyesinden düşük", "Deniz seviyesinden yüksek", "Aynı", "Su kaynamaz"], "Dış basınç az."),
      S(2, "Denge durumunda hangisi doğrudur?", ["Buharlaşma hızı yoğuşma hızına eşittir", "Buharlaşma durmuştur", "Yoğuşma durmuştur", "Buhar kalmamıştır"], "Dinamik denge."),
      S(2, "Saf sıvının denge buhar basıncını hangisi değiştirir?", ["Sıcaklık", "Sıvı miktarı", "Kabın şekli", "Kabın hacmi"], "Sıcaklık, cins, saflık."),
      S(2, "Hangisi denge buhar basıncını değiştirmez?", ["Kaba daha çok sıvı koymak", "Sıvıyı ısıtmak", "Başka bir sıvı kullanmak", "Sıvıda madde çözmek"], "Miktar etkisizdir."),
      S(2, "Aynı sıcaklıkta buhar basıncı büyük olan sıvı için hangisi doğrudur?", ["Daha uçucudur", "Kaynama noktası daha yüksektir", "Çekim kuvveti daha büyüktür", "Buharlaşmaz"], "Uçuculuk."),
      S(2, "Saf suya tuz eklenirse kaynama noktası?", ["Yükselir", "Düşer", "Değişmez", "Sıfır olur"], "Uçucu olmayan çözünen."),
      S(2, "Hangisi kaynama noktasını değiştirmez?", ["Isıtıcının gücü", "Dış basınç", "Sıvının cinsi", "Çözünen madde"], "Yalnız ne kadar hızlı kaynadığını etkiler."),
      S(2, "Saf sıvı kaynarken verilen ısı ne olur?", ["Moleküller arası çekimi yenip gaza geçmeye harcanır", "Sıcaklığı hızla yükseltir", "Kovalent bağları koparır", "Kaybolur"], "Sıcaklık sabit."),
      S(2, "H₂O'nun kaynama noktasının H₂S'den yüksek olmasının nedeni nedir?", ["Su molekülleri arasında hidrojen bağı vardır", "H₂S iyoniktir", "Suyun mol kütlesi büyüktür", "H₂S'de elektron yoktur"], "Hidrojen bağı."),
      S(3, "Hangi sıralama kaynama noktasına göre doğrudur?", ["CH₄ < H₂S < H₂O", "H₂O < H₂S < CH₄", "H₂S < CH₄ < H₂O", "CH₄ < H₂O < H₂S"], "London < dipol < H bağı."),
      S(3, "Aynı ortamda kaynayan su ve etanolün kaynama anındaki buhar basınçları için ne söylenir?", ["Eşittir (dış basınca)", "Suyunki büyüktür", "Etanolünki büyüktür", "İkisi de sıfırdır"], "Kaynama koşulu."),
      S(3, "25 °C'de X'in buhar basıncı 95 mmHg, Y'ninki 24 mmHg. Hangisi doğrudur?", ["X'in çekim kuvvetleri daha zayıftır", "Y daha uçucudur", "X'in kaynama noktası daha yüksektir", "Y'nin çekimi daha zayıftır"], "Büyük buhar basıncı = zayıf çekim."),
      S(3, "Buhar hacmi iki katına çıkarılan kapta (sıcaklık sabit, sıvı kalmış) yeni denge buhar basıncı?", ["Aynı kalır", "Yarıya iner", "İki katı olur", "Sıfır olur"], "Daha çok sıvı buharlaşır, basınç aynı."),
      S(1, "Hangisi buharlaşma hızını artırır?", ["Sıcaklığı yükseltmek", "Yüzeyi küçültmek", "Soğutmak", "Çekimi güçlendirmek"], "Kinetik enerji artar."),
      S(2, "Şırınganın ucunu kapatıp pistonu çekince ılık su neden kaynar?", ["Su üstündeki basınç azalır", "Su aniden ısınır", "Sudaki moleküller parçalanır", "Basınç artar"], "Dış basınç düşer."),
      S(3, "HF 2, H₂O 4 hidrojen bağı kurabiliyor. Bu neyi açıklar?", ["Suyun kaynama noktasının HF'den yüksek olmasını", "HF'nin iyonik olmasını", "Suyun apolar olmasını", "HF'nin katı olmasını"], "Bağ sayısı."),
      K(1, "Sıvının buhar basıncının dış basınca eşit olduğu sıcaklığa ne denir?", ["kaynama noktası", "kaynama sıcaklığı"], "Kaynama noktası."),
      K(2, "Buharlaşma hızına eşit olunca dengeyi kuran hız hangisidir?", ["yoğuşma", "yoğuşma hızı", "yogusma"], "Yoğuşma."),
      K(2, "Dış basınç artınca kaynama noktası artar mı azalır mı?", ["artar", "yükselir"], "Artar."),
      K(2, "Buhar basıncı büyük sıvıya ne denir? (daha ...)", ["uçucu", "ucucu"], "Uçucu.")
    ],
    acik: [
      A("Kaynama ile buharlaşma arasındaki farkları yazınız.", ["Buharlaşma her sıcaklıkta, kaynama belirli sıcaklıkta", "Buharlaşma yüzeyde, kaynama sıvının her yerinde kabarcıkla", "Kaynamada buhar basıncı dış basınca eşit"]),
      A("Yüksek dağda yemek neden geç pişer?", ["Dış basınç düşük", "Su daha düşük sıcaklıkta kaynar", "Düşük sıcaklıkta pişme yavaşlar"])
    ],
    kartlar: [["Yüzeyden gaza geçiş", "buharlaşma"], ["Buhardan sıvıya dönüş", "yoğuşma"], ["Buhar basıncı = dış basınç sıcaklığı", "kaynama noktası"], ["Buhar basıncı yüksek sıvı", "uçucu"], ["Dengedeki buharın basıncı", "denge buhar basıncı"], ["25 °C suyun buhar basıncı", "23,8 mmHg"]],
    uret: n => uret("k18", ifade("Buharlaşma ve kaynama", ["Buharlaşma her sıcaklıkta olur.", "Sıcaklık arttıkça buhar basıncı artar.", "Denge buhar basıncı sıvı miktarına bağlı değildir.", "Dış basınç azalınca kaynama noktası düşer.", "Hidrojen bağı kaynama noktasını yükseltir.", "Tuzlu su saf sudan yüksek sıcaklıkta kaynar."],
      [["Kaynama yalnız sıvı yüzeyinde olur.", "Sıvının içinde de olur."], ["Isıtıcı güçlendikçe kaynama noktası yükselir.", "Değişmez."], ["Geniş kapta denge buhar basıncı daha büyüktür.", "Değişmez."], ["Denge kurulunca buharlaşma durur.", "Sürer; hızlar eşittir."], ["Uçucu sıvının moleküller arası çekimi güçlüdür.", "Zayıftır."]]), n)
  });

  // ================= k19: Viskozite =================
  konular.push({
    id: "k19", ad: "Viskozite (Akmaya Karşı Direnç)", sayfa: "186-194",
    anlatim: `
<p><b>Viskozite</b>, sıvının akmaya karşı gösterdiği dirençtir. SI birimi <b>Pa·s</b>. Viskozitesi büyük sıvı ağır akar (akışkanlığı az). Ölçme aletine <b>viskozimetre</b> (Ostwald) denir; akma süresi ya da düşen bilyenin süresi de kullanılır.</p>
${tablo(["Sıvı (20 °C)", "Viskozite (Pa·s)"], [["Aseton", "0,0003"], ["Su", "0,001"], ["Etanol", "0,0012"], ["Zeytinyağı", "0,081"], ["Gliserin", "1,49"], ["Bal", "2–10"]])}
<h3>Neler etkiler?</h3>
<ul><li><b>Moleküller arası çekim</b> güçlüyse viskozite büyük. Gliserin (3 OH) &gt; etilen glikol (2 OH) &gt; su: hidrojen bağı sayısı ve gücü önemlidir.</li>
<li><b>Apolar</b> sıvılarda elektron sayısı arttıkça London güçlenir: pentan &lt; hekzan &lt; heptan &lt; oktan.</li>
<li><b>Molekül şekli ve büyüklüğü:</b> uzun zincirli, büyük moleküller ağır akar. Propil alkol etil alkolden daha viskozdur.</li>
<li><b>Sıcaklık</b> artarsa çekim zayıflar, viskozite <b>azalır</b> (balı ısıtmak, asfalt için zifti ısıtmak).</li></ul>
<p>Günlük hayat: motor yağı, boya, şampuan, şurup, sos kalitesi.</p>
${karistirma(["Viskozite <b>yoğunluk değildir</b>. Zeytinyağı sudan az yoğun ama daha viskozdur.", "Viskozite artarsa akışkanlık <b>azalır</b>."])}`,
    basit: `<p>Bardağa su ve bal dök: su hemen akar, bal ağır ağır süzülür. “Ağır akmak” = yüksek viskozite. Balı ılıtırsan daha kolay akar.</p>`,
    maddeler: ["Viskoziteyi tanımladım", "Akışkanlıkla ters ilişkisini söyledim", "Etkileşim kuvvetinin etkisini örnekledim", "Sıcaklığın etkisini açıkladım", "Günlük hayattan iki örnek verdim"],
    sorular: [
      S(1, "Viskozite nedir?", ["Sıvının akmaya karşı direnci", "Sıvının kaynama sıcaklığı", "Sıvının yoğunluğu", "Sıvının buhar basıncı"], "Tanım."),
      S(1, "Hangisinin viskozitesi en büyüktür?", ["Bal", "Su", "Aseton", "Etanol"], "Bal ağır akar."),
      S(1, "Sıcaklık artınca sıvının viskozitesi?", ["Azalır", "Artar", "Değişmez", "Önce artar"], "Çekim zayıflar."),
      S(1, "Viskozitesi yüksek sıvının akışkanlığı nasıldır?", ["Azdır", "Fazladır", "Sıfırdan büyükse fazladır", "Değişmez"], "Ters ilişki."),
      S(2, "Viskozitenin SI birimi hangisidir?", ["Pa·s", "N/m", "kJ/mol", "mmHg"], "Paskal saniye."),
      S(2, "Viskoziteyi ölçen alet hangisidir?", ["Viskozimetre", "Barometre", "Termometre", "Stalagmometre"], "Ostwald viskozimetresi."),
      S(2, "Gliserinin sudan viskoz olmasının nedeni nedir?", ["Daha çok hidrojen bağı kurması ve büyük molekül olması", "Apolar olması", "İyonik olması", "Daha kolay buharlaşması"], "Üç OH grubu."),
      S(2, "Bu düz zincirli apolar sıvılardan hangisi en viskozdur?", ["Oktan", "Pentan", "Hekzan", "Heptan"], "En çok elektron."),
      S(2, "Pentandan oktana viskozite neden artar?", ["London kuvvetleri güçlenir", "Hidrojen bağı sayısı artar", "İyonik bağ oluşur", "Moleküller küçülür"], "Apolar, elektron sayısı artar."),
      S(2, "Asfalt dökülürken zift neden ısıtılır?", ["Viskozitesi azalsın, kolay yayılsın", "Viskozitesi artsın", "Kaynasın", "Katılaşsın"], "Sıcaklık etkisi."),
      S(2, "Aşağıdakilerden hangisi viskoziteyle ilgilidir?", ["Motor yağının seçimi", "Suyun dağda erken kaynaması", "Tuzun kristallenmesi", "Metalin elektriği iletmesi"], "Akışkanlık."),
      S(3, "Aynı delikten aynı hacim: X 10 s, Y 40 s, Z 25 s'de akıyor. Viskozite sırası?", ["Y > Z > X", "X > Z > Y", "Z > Y > X", "X > Y > Z"], "Uzun süre = büyük viskozite."),
      S(3, "Özdeş tüplerde aynı anda bırakılan bilye 10 s'de A'da 8 cm, B'de 3 cm yol alıyor. Hangisi daha viskoz?", ["B", "A", "Eşit", "Bilinemez"], "Bilye yavaş ilerliyorsa viskoz."),
      S(3, "Sıcaklığın etkisini incelemek için hangi tüp çifti uygundur?", ["25 °C gliserin ve 60 °C gliserin", "25 °C su ve 60 °C gliserin", "25 °C gliserin ve 25 °C su", "15 °C bal ve 60 °C su"], "Yalnız sıcaklık değişmeli."),
      S(2, "Etil alkol (46 g/mol) ile propil alkol (60 g/mol) için hangisi doğrudur?", ["Propil alkol daha viskozdur", "Etil alkol daha viskozdur", "İkisi eşittir", "İkisi de akmaz"], "Büyük molekül."),
      S(2, "Sıvıların akabilmesinin nedeni nedir?", ["Taneciklerin öteleme hareketiyle birbiri üzerinden kayması", "Taneciklerin yalnız titreşmesi", "Taneciklerin olmaması", "Elektron denizi"], "Öteleme."),
      S(3, "Zeytinyağının viskozitesini suyunkine yaklaştırmak için ne yapılır?", ["Zeytinyağı ısıtılır", "Zeytinyağı soğutulur", "Daha büyük kaba konur", "Miktarı artırılır"], "Sıcaklık artınca azalır."),
      S(1, "Hangisinin viskozitesi en küçüktür?", ["Aseton", "Gliserin", "Bal", "Zeytinyağı"], "Aseton çok akıcı."),
      K(1, "Sıvının akmaya karşı direncine ne denir?", ["viskozite"], "Viskozite."),
      K(2, "Sıcaklık azalınca viskozite artar mı azalır mı?", ["artar"], "Artar."),
      K(2, "Viskozite birimi: paskal x ?", ["saniye", "s"], "Pa·s.")
    ],
    acik: [
      A("Sıvıların viskozitesini etkileyen üç etkeni örneklerle yazınız.", ["Moleküller arası çekim", "Sıcaklık", "Molekül büyüklüğü ve şekli"]),
      A("Sıcaklığın akışkanlığa etkisini gösteren bir deney tasarlayınız.", ["Aynı sıvı, aynı hacim, aynı kap", "Bağımsız değişken: sıcaklık", "Bağımlı değişken: akma süresi ya da bilyenin yolu"])
    ],
    kartlar: [["Akmaya karşı direnç", "viskozite"], ["Viskozite ölçen alet", "viskozimetre"], ["Viskozite birimi", "Pa·s"], ["Isınınca viskozite", "azalır"], ["Çekim güçlenince viskozite", "artar"], ["Su, bal, gliserinden en akıcısı", "su"]],
    uret: n => uret("k19", ifade("Viskozite", ["Viskozite akmaya karşı dirençtir.", "Sıcaklık artınca viskozite azalır.", "Bal sudan daha viskozdur.", "Gliserin sudan daha viskozdur.", "Oktanın viskozitesi pentandan büyüktür.", "Viskozitenin birimi Pa·s'dir."],
      [["Viskozitesi büyük sıvı daha hızlı akar.", "Daha yavaş akar."], ["Isıtılan bal daha zor akar.", "Daha kolay akar."], ["Viskozite ile yoğunluk aynı şeydir.", "Farklıdır."], ["Moleküller arası çekim arttıkça viskozite azalır.", "Artar."], ["Aseton gliserinden daha viskozdur.", "Gliserin daha viskozdur."]]), n)
  });

  // ================= k20: Adezyon, kohezyon, yüzey gerilimi =================
  konular.push({
    id: "k20", ad: "Adezyon, Kohezyon ve Yüzey Gerilimi", sayfa: "195-211",
    anlatim: `
<p><b>Kohezyon:</b> aynı tür moleküller arasındaki çekim. <b>Adezyon:</b> farklı maddelerin tanecikleri arasındaki çekim. Yapraktaki damlanın yuvarlaklığı kohezyon, yaprağa yapışması adezyondur.</p>
<h3>Islatma ve yüzey şekli</h3>
${tablo(["Durum", "Damla", "Tüpte yüzey", "Örnek"], [["Adezyon > kohezyon", "yayılır, ıslatır", "içbükey (çukur)", "su – cam"], ["Kohezyon > adezyon", "damlacık kalır, ıslatmaz", "dışbükey (kubbe)", "cıva – cam"]])}
<p><b>Kılcallık:</b> İnce boruda adezyon yeterince büyükse sıvı yükselir. Kâğıt havlunun suyu çekmesi, parmaktan kan alınması, bitkide suyun yükselmesi.</p>
<h3>Yüzey gerilimi</h3>
<p>İçteki molekül her yandan çekilir (net kuvvet sıfır). Yüzeydeki molekül yalnız yana ve aşağıya çekilir; yüzey küçülmek ister. Böylece gergin bir zar gibi davranır: ataş ve su böceği batmaz.</p>
${svg(120, "Yüzeydeki molekül içe doğru çekilir, içteki dengededir", cizgi(20, 30, 300, 30) + daire(90, 36, 10, "h") + ok(90, 46, 90, 75) + ok(80, 36, 55, 36) + ok(100, 36, 125, 36) + daire(220, 80, 10, "h") + ok(220, 68, 220, 46) + ok(220, 92, 220, 114) + ok(208, 80, 183, 80) + ok(232, 80, 257, 80))}
<h3>Neler etkiler?</h3>
<ul><li><b>Sıvının cinsi:</b> çekim güçlüyse büyük. 20 °C (dyn/cm): hekzan 18, etanol 22, gliserin 63, su 73; cıva (25 °C) 480.</li>
<li><b>Sıcaklık</b> artarsa azalır.</li>
<li><b>Çözünen madde:</b> tuz suyun yüzey gerilimini artırır; <b>sabun ve deterjan</b> (yüzey aktif madde) azaltır.</li></ul>
<p>Sabun molekülünün <b>hidrofil</b> (suyu seven) ve <b>hidrofob</b> (suyu sevmeyen) uçları vardır. Ebruda boya batmasın, yayılsın diye suyun yüzey gerilimi ayarlanır (öd).</p>
${karistirma(["Ko-hezyon = <b>kendi</b> türü; ad-hezyon = <b>yabancıya</b> yapışma.", "Damla ne kadar <b>bombeliyse</b> yüzey gerilimi o kadar büyüktür."])}`,
    basit: `<p>Su molekülleri el ele tutuşur (<b>kohezyon</b>), cama da tutunur (<b>adezyon</b>). Yüzeydekiler sıkı tutuştuğu için ince bir “deri” oluşur. Sabun bu elleri gevşetir.</p>`,
    maddeler: ["Kohezyon ve adezyonu örnekledim", "Islatma ve menisküs şeklini açıkladım", "Kılcallığa iki örnek verdim", "Yüzey geriliminin nedenini anlattım", "Sıcaklık ve sabunun etkisini söyledim"],
    sorular: [
      S(1, "Aynı tür moleküller arasındaki çekime ne denir?", ["Kohezyon", "Adezyon", "Kılcallık", "Viskozite"], "Kohezyon."),
      S(1, "Farklı maddelerin tanecikleri arasındaki çekime ne denir?", ["Adezyon", "Kohezyon", "Yoğuşma", "Buharlaşma"], "Adezyon."),
      S(1, "Ataşın su üzerinde batmadan durmasını sağlayan nedir?", ["Yüzey gerilimi", "Viskozite", "Buhar basıncı", "Ataşın sudan az yoğun olması"], "Yüzey zar gibidir."),
      S(2, "Cam tüpte suyun yüzeyi nasıldır?", ["İçbükey", "Dışbükey", "Tam düz", "Sivri"], "Adezyon büyük."),
      S(2, "Cam tüpte cıvanın yüzeyi neden dışbükeydir?", ["Kohezyon adezyondan büyüktür", "Adezyon kohezyondan büyüktür", "Cıva suda çözünür", "Cam cıvayı iter ve eritir"], "Kohezyon baskın."),
      S(2, "Bir sıvı yüzeyi ıslatıyorsa hangisi doğrudur?", ["Adezyon > kohezyon", "Kohezyon > adezyon", "Adezyon sıfırdır", "Yüzey gerilimi sonsuzdur"], "Yayılır."),
      S(2, "Kâğıt havlunun suyu çekmesi hangisine örnektir?", ["Kılcallık", "Kaynama", "Yoğuşma", "Viskozite"], "Kapiler etki."),
      S(2, "Sıcaklık artınca yüzey gerilimi?", ["Azalır", "Artar", "Değişmez", "İki katına çıkar"], "Kohezyon zayıflar."),
      S(2, "Suya deterjan eklenirse yüzey gerilimi?", ["Azalır", "Artar", "Değişmez", "Önce sıfır sonra artar"], "Yüzey aktif madde."),
      S(2, "Suya sofra tuzu eklenirse yüzey gerilimi?", ["Artar", "Azalır", "Sıfır olur", "Deterjanla aynı olur"], "İyon–su çekimi güçlüdür."),
      S(2, "Aşağıdakilerden hangisinin yüzey gerilimi en büyüktür?", ["Cıva", "Su", "Etanol", "Hekzan"], "480 dyn/cm."),
      S(2, "Hangisinin yüzey gerilimi en küçüktür?", ["Hekzan", "Su", "Gliserin", "Cıva"], "18 dyn/cm."),
      S(3, "Aynı para üzerine en çok hangi sıvının damlası sığar (20 °C)?", ["Saf su", "Etanol", "Sabunlu su", "Hekzan"], "Yüzey gerilimi en büyük."),
      S(3, "Sütteki gıda boyaları deterjan damlayınca neden dağılır?", ["Deterjan yüzey gerilimini bozar", "Süt kaynar", "Boya buharlaşır", "Viskozite sonsuz olur"], "Yüzey gerilimi azalır."),
      S(3, "Yağlı kâğıtta (apolar) hangisi en kolay yayılır?", ["Hekzan", "Su", "Gliserin", "Cıva"], "Apolar–apolar uyumu, zayıf kohezyon."),
      S(2, "Sabun molekülünün suyu seven ucuna ne denir?", ["Hidrofil", "Hidrofob", "Apolar kuyruk", "Katyon örgüsü"], "Hidrofil."),
      S(2, "Bitkide suyun köklerden yukarı taşınmasında hangisi etkilidir?", ["Adezyon ve kohezyon", "Yalnız viskozite", "Kaynama", "İyonik bağ"], "Kılcal hareket."),
      S(3, "Yüzeydeki sıvı molekülleri için hangisi doğrudur?", ["Net kuvvet sıvının içine doğrudur", "Her yönden eşit çekilir", "Hiç çekilmez", "Net kuvvet yukarıyadır"], "Dengesiz çekim."),
      S(3, "Su geçirmez kumaş tasarlanırken ne istenir?", ["Su–kumaş adezyonu suyun kohezyonundan zayıf olsun", "Adezyon çok büyük olsun", "Kumaş suyu kılcallıkla çeksin", "Suyun kaynaması"], "Islatmaz."),
      K(1, "Sabun, deterjan gibi yüzey gerilimini düşüren maddelere ne denir?", ["yüzey aktif madde", "yüzey aktif", "yuzey aktif madde"], "Yüzey aktif madde."),
      K(2, "İnce boruda sıvının kendiliğinden yükselmesine ne denir?", ["kılcallık", "kapiler etki", "kılcal hareket"], "Kılcallık."),
      K(2, "Ağzına kadar dolu bardakta suyun kubbe yapması hangi kuvvettendir?", ["kohezyon"], "Kohezyon.")
    ],
    acik: [
      A("Adezyon ve kohezyonu kullanarak suyun camı ıslatıp cıvanın ıslatmamasını açıklayınız.", ["Suda adezyon > kohezyon", "Cıvada kohezyon > adezyon", "Yayılma ve damlacık / içbükey ve dışbükey"]),
      A("Yüzey gerilimini etkileyen üç etkeni yazınız.", ["Sıvının cinsi (çekim gücü)", "Sıcaklık", "Çözünen madde (tuz artırır, sabun azaltır)"])
    ],
    kartlar: [["Aynı tür molekül çekimi", "kohezyon"], ["Farklı tür molekül çekimi", "adezyon"], ["İnce boruda yükselme", "kılcallık"], ["Yüzeyin gergin zar gibi olması", "yüzey gerilimi"], ["Suyu seven uç", "hidrofil"], ["Suyu sevmeyen uç", "hidrofob"], ["Camda cıva yüzeyi", "dışbükey"], ["Camda su yüzeyi", "içbükey"]],
    uret: n => uret("k20", ifade("Yüzey olayları", ["Kohezyon aynı tür moleküller arasındadır.", "Su cam tüpte içbükey yüzey yapar.", "Sıcaklık artınca yüzey gerilimi azalır.", "Sabun suyun yüzey gerilimini azaltır.", "Cıvanın yüzey gerilimi sudan büyüktür.", "Kohezyon büyükse sıvı yüzeyi ıslatmaz."],
      [["Adezyon aynı tür moleküller arasındaki çekimdir.", "Farklı maddeler arasındadır."], ["Deterjan yüzey gerilimini artırır.", "Azaltır."], ["Cıva camda içbükey yüzey yapar.", "Dışbükey."], ["İçteki moleküle etki eden net kuvvet içe doğrudur.", "Sıfırdır."], ["Hekzanın yüzey gerilimi suyunkinden büyüktür.", "Küçüktür."]]), n)
  });

  window.DERSLER.find(d => d.id === "kimya").uniteler.push({ id: "kim-t2", ad: "2. Tema: Çeşitlilik", konular });
})();
