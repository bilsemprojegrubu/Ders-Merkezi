// Tarih 9 · 1. Tema: Geçmişin İnşa Sürecinde Tarih
// Konu sırası ve bilgiler MEB Ortaöğretim Tarih 9. Sınıf Ders Kitabı (Türkiye Yüzyılı Maarif Modeli), s. 10-65.
// Anlatım, örnekler, şekiller ve sorular kitaptan kopyalanmadan yeniden yazıldı.
// Not: s, secenekler, cozum, cevaplar düz metindir (HTML yok). K cevaplarında şapkalı harf (â, î) kullanılmaz,
// çünkü uygulama cevabı karşılaştırırken bu harfleri siler.
(function () {
  const { sec, karis, tam, S, K, A, uret, svg, yazi, kutu, cizgi, daire, ok, dikeyAkis, hatirla, karistirma, ozet } = window.ORTAK;

  // ---- küçük yardımcılar ----
  const tablo = (basliklar, satirlar) => `<table><tr>${basliklar.map(x => `<th>${x}</th>`).join("")}</tr>${satirlar.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
  const ornek = (baslik, ic) => `<h3>✏️ Örnek: ${baslik}</h3>${ic}`;
  const uc = liste => karis(liste).slice(0, 3);

  // ---- doğru/yanlış bankasından soru üreticileri ----
  // d: [doğru cümle, açıklama] · y: [yanlış cümle, doğrusu]
  const bankaUreticileri = (ad, b) => [
    () => { const d = sec(b.d); return S(2, `${ad} ile ilgili aşağıdakilerden hangisi doğrudur?`, [d[0], ...uc(b.y).map(x => x[0])], d[1]); },
    () => { const y = sec(b.y); return S(2, `${ad} ile ilgili aşağıdakilerden hangisi yanlıştır?`, [y[0], ...uc(b.d).map(x => x[0])], "Yanlış olan bu. Doğrusu: " + y[1]); },
    () => { const dogru = tam(0, 1), c = sec(dogru ? b.d : b.y); return K(1, `Doğru mu, yanlış mı? “${c[0]}”`, dogru ? ["doğru", "d"] : ["yanlış", "y"], (dogru ? "Doğru. " : "Yanlış. ") + c[1]); }
  ];
  // eşleştirme: [kavram, tanım]
  const eslesmeUreticileri = liste => [
    () => { const p = sec(liste); return S(1, `“${p[1]}” açıklaması hangisine aittir?`, [p[0], ...uc(liste.filter(x => x !== p)).map(x => x[0])], `${p[0]}: ${p[1]}.`); },
    () => { const p = sec(liste); return S(2, `“${p[0]}” için doğru açıklama hangisidir?`, [p[1], ...uc(liste.filter(x => x !== p)).map(x => x[1])], `${p[0]}: ${p[1]}.`); }
  ];
  // sıralı adımlar
  const siraUreticileri = (ad, adim) => {
    const tumu = adim.map((x, i) => `${i + 1}. ${x}`).join(" → ");
    const komsu = (yon) => () => {
      const i = yon > 0 ? tam(0, adim.length - 2) : tam(1, adim.length - 1);
      return S(2, `${ad} içinde “${adim[i]}” aşamasından hemen ${yon > 0 ? "sonra" : "önce"} hangisi gelir?`,
        [adim[i + yon], ...uc(adim.filter((x, j) => j !== i && j !== i + yon))], `Sıra: ${tumu}.`);
    };
    return [komsu(1), komsu(-1),
      () => { const i = tam(0, adim.length - 1); return S(1, `${ad} içinde ${i + 1}. aşama hangisidir?`, [adim[i], ...uc(adim.filter((x, j) => j !== i))], `Sıra: ${tumu}.`); },
      () => { const secilen = karis(adim.map((x, i) => i)).slice(0, 4).sort((a, b) => a - b);
        const yaz = d => d.map(i => adim[i]).join(" → "), dogru = yaz(secilen), yanlis = new Set();
        while (yanlis.size < 3) { const t = yaz(karis(secilen)); if (t !== dogru) yanlis.add(t); }
        return S(3, `${ad}: Aşağıdakilerden hangisinde adımlar doğru sırada verilmiştir?`, [dogru, ...yanlis], `Sıra: ${tumu}.`); }
    ];
  };

  // ---- şekiller ----
  const merkez = (ad, orta, dallar) => svg(232, ad,
    [[70, 50], [250, 50], [70, 182], [250, 182]].map(p => cizgi(160, 116, p[0], p[1])).join("") +
    kutu(95, 100, 130, 32, orta, "r1") +
    [[6, 30], [170, 30], [6, 164], [170, 164]].map((p, i) =>
      `<rect x="${p[0]}" y="${p[1]}" width="144" height="42" rx="8" class="${["r0", "r2", "r3", "h"][i]}"/>` +
      yazi(p[0] + 72, p[1] + 18, dallar[i][0], "koyu") + yazi(p[0] + 72, p[1] + 34, dallar[i][1], "koyu")).join(""));

  // iki satırlı kutulardan dikey akış
  const akis2 = (ad, adimlar) => svg(adimlar.length * 58 - 12, ad, adimlar.map((t, i) =>
    `<rect x="20" y="${i * 58 + 2}" width="280" height="42" rx="8" class="r${i % 4}"/>` + yazi(160, i * 58 + 20, t[0], "koyu") + yazi(160, i * 58 + 36, t[1], "koyu") +
    (i < adimlar.length - 1 ? ok(160, i * 58 + 44, 160, i * 58 + 60) : "")).join(""));

  // =====================================================================
  // t1 · Tarih öğrenmenin faydaları
  // =====================================================================
  const T1D = {
    d: [
      ["Tarih, bireylerin kimlik kazanmasına yardımcı olur.", "Kişi kökenini ve toplumunun geçmişini tarihle öğrenir."],
      ["Ortak değerlerin benimsenmesi için tarihi bilmek gerekir.", "Ortak kimlik ortak değerlerle, ortak değerler de tarih bilgisiyle oluşur."],
      ["Geçmişi bilmek, gelecekle ilgili öngörüde bulunmaya yardım eder.", "Geçmişte olanları bilen, gelecekte olabilecekleri daha iyi tahmin eder."],
      ["Tarih, sorgulama ve empati becerilerini geliştirir.", "Olayları nedenleriyle ve o günün şartlarıyla düşünmek bu becerileri artırır."],
      ["Tarih, olaylara tek taraflı bakmamayı öğretir.", "Araştıran kişi olayların farklı neden ve sonuçları olduğunu görür."],
      ["Geçmişteki bir olay o günün şartlarına göre değerlendirilmelidir.", "Siyasi, sosyal, kültürel ve ekonomik koşullar dikkate alınır."],
      ["Millî bilinç, toplumun birlik ve ortak duygusuyla ilgilidir.", "Vatan sevgisi, dayanışma ve fedakârlık bu bilinci güçlendirir."],
      ["Kültürel mirası tanımak onu koruma isteğini artırır.", "Tanınan ve benimsenen eser sahiplenilir."],
      ["Atatürk, gençlerin millî tarih bilinciyle yetişmesini istemiştir.", "Atatürk, Türk çocuğunun atalarını tanıdıkça kendinde daha büyük güç bulacağını söylemiştir."]
    ],
    y: [
      ["Tarih yalnızca geçmişteki savaşların adlarını ezberlemeye yarar.", "Tarih kimlik kazandırır, düşünme becerilerini geliştirir ve bugünü anlamayı sağlar."],
      ["Tarih bilgisinin bugünü anlamaya hiçbir katkısı yoktur.", "Tarih bugünü anlamlandırmada çok önemlidir."],
      ["Geçmişteki her olay bugünün kurallarıyla yargılanmalıdır.", "Her olay kendi döneminin şartlarına göre değerlendirilmelidir."],
      ["Tarihini bilmeyen toplumlar daha uzun süre varlığını sürdürür.", "Ortak değerlerini bilmeyen toplumun devamlılığı zorlaşır."],
      ["Tarih öğrenmek insanın bakış açısını daraltır.", "Tarih dünyaya daha geniş bir çerçeveden bakmayı sağlar."],
      ["Tarih yalnızca topluma fayda sağlar, bireye faydası yoktur.", "Tarih hem bireye hem topluma fayda sağlar."],
      ["Bir olayın yalnızca tek bir bakış açısıyla değerlendirilmesi tarihin amacıdır.", "Tarih farklı fikir ve bakış açılarını dikkate almayı öğretir."],
      ["Toprakları korumak için millî bilince gerek yoktur.", "Atatürk toprakların düşünce ve millî bilinçle de korunacağını belirtmiştir."]
    ]
  };

  const t1 = {
    id: "t1", ad: "Tarih Öğrenmenin Faydaları", sayfa: "12-19",
    anlatim: `
<p><b>Tarih</b>, bugünkü insanı geçmişiyle birlikte anlamaya çalışan bir uğraştır. İnsanların yaptıklarına bakar, bunlar üzerinde düşünür ve olanları sorgular. Peki bunu öğrenmek bize ne kazandırır?</p>
<h3>1. Hafıza gibidir</h3>
<p>Kitapta hafızasını kaybeden Mehmet Bey'in röportajı vardır: kim olduğunu, neyi sevdiğini, yakınlarını hatırlamayınca kendini boşlukta ve yalnız hisseder. <b>Geçmişini bilmeyen toplum da buna benzer:</b> kim olduğunu ve değerlerinin nereden geldiğini bilemez. Tarih, insanlığın ortak hafızasını oluşturur.</p>
<h3>2. Bireye faydaları</h3>
<ul>
<li><b>Kimlik kazandırır:</b> Kişi ailesini, kökenini tanır.</li>
<li><b>Bugünü anlamlandırır:</b> Bugünkü durumların nereden geldiği görülür.</li>
<li><b>Geleceğe hazırlar:</b> Gelecek hakkında öngörüde bulunmak için geçmişte olanları bilmek gerekir.</li>
<li><b>Becerileri geliştirir:</b> sorgulama, yorumlama, <b>empati</b> (kendini başkasının yerine koyma).</li>
<li><b>Bakış açısını genişletir:</b> Olaylara tek taraflı bakmamayı öğretir.</li>
<li><b>Zevk verir:</b> Her tarih kitabında bir hikâye vardır; merakı doyurur.</li>
</ul>
<h3>3. Topluma faydaları</h3>
<ul>
<li><b>Millî bilinç:</b> Birlik ve ortak duygudan doğar. Vatan ve bayrak sevgisi, bağımsızlık, dayanışma, cesaret, kahramanlık, fedakârlık onu güçlendirir.</li>
<li><b>Ortak kimlik:</b> Toplum olmak için ortak değerleri benimsemek, bunun için de tarihi bilmek gerekir.</li>
<li><b>Aidiyet</b> (bir yere ait olma duygusu): Sevinci ve gururu birlikte yaşayan toplumda canlı kalır.</li>
<li><b>Devamlılık:</b> Tarihini bilmeyen toplumların varlığını sürdürmesi zorlaşır.</li>
<li><b>Kültürel mirası koruma:</b> Tarihî eserlerimize sahip çıkarız.</li>
</ul>
${merkez("Tarih öğrenmek bize ne kazandırır?", "Tarih", [["Kimlik", "ben kimim?"], ["Millî bilinç", "birlik, dayanışma"], ["Düşünme becerisi", "sorgulama, empati"], ["Kültürel miras", "koruma, sahiplenme"]])}
<h3>Geçmiş → bugün → gelecek</h3>
<p>Yaşadığımız her an hemen geçmişe dönüşür. İnsan hayatını geçmiş ile gelecek arasında sürdürür.</p>
${svg(96, "Geçmiş, bugün ve gelecek aynı çizgi üzerindedir", ok(20, 48, 300, 48) + daire(65, 48, 6, "uc") + daire(160, 48, 8, "o") + daire(255, 48, 6, "uc") + yazi(65, 28, "Geçmiş") + yazi(160, 28, "Bugün") + yazi(255, 28, "Gelecek") + yazi(65, 76, "ders alırız") + yazi(160, 76, "anlarız") + yazi(255, 76, "öngörürüz"))}
<h3>Kitaptaki örnekler</h3>
${tablo(["Örnek", "Ne öğretir?"], [
  ["<b>Çanakkale Şehitler Abidesi</b> (1960'ta tamamlandı)", "Kahramanlığın ve millî birliğin hatırasını yaşatır."],
  ["<b>Hiroşima'daki Endüstriyel Tanıtım Salonu</b>", "1945'teki atom bombasından kalan yapıdır; barış anıtı olarak korunur."],
  ["<b>1939 Erzincan</b> ve <b>2023 Kahramanmaraş</b> depremleri", "Dayanışma ve yardımlaşma; neden-sonuçları bilerek ders çıkarma."],
  ["<b>Piri Reis</b>", "Osmanlı denizcisi; dünya haritası ve <i>Kitab-ı Bahriye</i> ile tanınır."],
  ["<b>Jale İnan</b>", "Arkeolog; Perge ve Side gibi antik yerlerde kazılar yaptı."],
  ["<b>Kanatlı Denizatı Broşu</b>", "Yurt dışına kaçırıldı, 2013'te geri geldi; Uşak'ta sergilenir."],
  ["<b>Çingene Kızı Mozaiği</b>", "Zeugma'nın simgesi; kayıp parçaları geri getirildi, Gaziantep'te sergilenir."]
])}
<p><b>Atatürk</b>, toprakların yalnızca silahla değil, düşünce ve millî bilinçle de korunacağını; Türk çocuğunun atalarını tanıdıkça daha büyük işler yapacak gücü kendinde bulacağını söylemiştir.</p>
${ornek("Sınavda nasıl sorulur?", "<p>“Bir öğrenci dedesinin Kurtuluş Savaşı anılarını dinleyince bayrak töreninde daha çok duygulandı.” → Vurgulanan: <b>millî bilinç</b> ve <b>aidiyet</b>.</p><p>“Bir olayda iki tarafın da neden öyle davrandığını düşündü.” → <b>empati</b> ve çok yönlü düşünme.</p>")}
${karistirma(["<b>Millî bilinç</b> toplumsal bir kazanımdır; <b>empati</b> ise karşındakini anlama becerisidir.", "Tarih geleceği <b>kesin bildirmez</b>; yalnızca öngörüde bulunmaya yardım eder.", "Eski bir olayı bugünün şartlarıyla değil, <b>kendi döneminin şartlarıyla</b> değerlendiririz."])}
${ozet(["Tarih ortak hafızadır.", "Bireye: kimlik, düşünme becerisi, geniş bakış.", "Topluma: millî bilinç, ortak değerler, devamlılık, mirası koruma."])}`,
    basit: `<p>Bir sabah uyandığını ve hiçbir şeyi hatırlamadığını düşün: adını, aileni, sevdiğin yemeği… Ne yapacağını bilemezsin.</p>
<p>Bir <b>toplumun hafızası da tarihtir</b>. Tarih sayesinde “Biz kimiz, bu günlere nasıl geldik, neye dikkat etmeliyiz?” sorularına cevap veririz.</p>
<p>Aile albümüne bakmak gibi: kökenini görürsün (kimlik), büyüklerini anlarsın (empati), o hatıraları korumak istersin (kültürel miras).</p>`,
    maddeler: ["Tarihin toplumun hafızası olduğunu anlattım", "Bireye en az üç faydasını söyledim", "Topluma en az üç faydasını söyledim", "Millî bilincin ne olduğunu açıkladım", "Kültürel mirasla ilgili bir örnek verdim"],
    sorular: [
      S(1, "Tarih, hafızaya benzetilirse aşağıdakilerden hangisi söylenebilir?", ["Toplumun kim olduğunu hatırlamasını sağlar", "Yalnızca sayıları akılda tutmayı sağlar", "Geleceği kesin olarak bildirir", "Geçmişi unutmayı kolaylaştırır"], "Hafıza insana kimliğini hatırlatır; tarih de topluma."),
      S(1, "Aşağıdakilerden hangisi tarih öğrenmenin bireye faydasıdır?", ["Sorgulama ve empati becerisini geliştirmesi", "Yağışları önceden bildirmesi", "Vücut direncini artırması", "Madenlerin yerini göstermesi"], "Tarih sorgulama, yorumlama ve empati becerilerini geliştirir."),
      S(1, "Vatan sevgisi, dayanışma, fedakârlık gibi değerler en çok neyin gelişmesine katkı sağlar?", ["Millî bilinç", "Kronoloji", "Veri madenciliği", "Nümismatik"], "Bu değerler millî bilinci güçlendirir."),
      S(1, "Kanatlı Denizatı Broşu ve Çingene Kızı Mozaiği'nin Türkiye'ye getirilmesi neye sahip çıkıldığını gösterir?", ["Kültürel miras", "Ticaret yolları", "Tarım arazileri", "Deniz sınırları"], "İkisi de Anadolu'nun tarihî eserleridir."),
      S(1, "Piri Reis en çok hangisiyle tanınır?", ["Dünya haritası ve Kitab-ı Bahriye", "Perge ve Side kazıları", "Çanakkale Abidesi'nin projesi", "Güneş takvimini düzenlemesi"], "Piri Reis Osmanlı denizcisi ve haritacısıdır."),
      S(1, "Antik yerleşimlerde kazı yapan ve Türkiye'nin önde gelen arkeologlarından olan bilim insanı hangisidir?", ["Jale İnan", "Afet İnan", "Gertrude Bell", "Piri Reis"], "Jale İnan Perge ve Side gibi yerlerde kazı yapmıştır."),
      S(1, "Hiroşima'daki Endüstriyel Tanıtım Salonu günümüzde ne olarak korunur?", ["Barış anıtı", "Saray", "Kervansaray", "Su sarnıcı"], "Atom bombasından sonra ayakta kalan bu yapı barış anıtıdır."),
      K(1, "Kendini başka bir insanın yerine koyup onu anlamaya ne denir?", ["empati"], "Tarih empati becerisini geliştirir."),
      K(1, "Çanakkale Şehitler Abidesi hangi yıl tamamlandı?", ["1960"], "21 Ağustos 1960'ta tamamlanmıştır."),
      S(2, "“Gelecek hakkında öngörüde bulunabilmek için geçmişte yaşananları bilmek gerekir.” sözü tarihin hangi yönünü vurgular?", ["Geçmişten ders çıkararak geleceğe hazırlamasını", "Yalnızca eğlenceli olmasını", "Laboratuvarda denenebilmesini", "Geleceği kesin olarak bilmesini"], "Öngörü, kesin bilgi değil, bilgiye dayalı tahmindir."),
      S(2, "Bir tarih araştırmacısı aynı olayın farklı neden ve sonuçları olabileceğini fark ediyor. Bu durum ona en çok ne kazandırır?", ["Olaylara tek taraflı bakmamayı", "Olayları ezberleyerek hızlı okumayı", "Kaynak kullanmadan yazmayı", "Her olayı bugünün şartlarıyla yargılamayı"], "Tarih çok yönlü düşünmeyi sağlar."),
      S(2, "Geçmişteki bir karar değerlendirilirken hangisi yapılmalıdır?", ["O günün siyasi, sosyal ve ekonomik şartları dikkate alınmalı", "Yalnızca bugünün kurallarına bakılmalı", "Tek bir kaynağın görüşü yeterli sayılmalı", "Kişisel beğeniye göre karar verilmeli"], "Olaylar kendi döneminin koşulları içinde değerlendirilir."),
      S(2, "Aşağıdakilerden hangisi tarih öğrenmenin topluma faydalarından biri değildir?", ["Kişinin boyunun uzamasını sağlaması", "Ortak kimlik oluşmasına katkı sağlaması", "Aidiyet duygusunu güçlendirmesi", "Kültürel mirasın korunmasını desteklemesi"], "Diğer üçü tarihin toplumsal faydalarındandır."),
      S(2, "Toplumun oluşması için bireylerin ortak bir kimlik etrafında toplanmasını sağlayan temel etken hangisidir?", ["Ortak değerlerin benimsenmesi", "Aynı boyda olmaları", "Aynı mesleği yapmaları", "Aynı evde oturmaları"], "Ortak kimlik ortak değerlerle oluşur; değerler de tarih bilinerek benimsenir."),
      S(2, "Alt-Üst Soy Raporu uygulamasına yoğun ilgi gösterilmesi en çok neyle açıklanır?", ["İnsanların kökenlerini merak etmesiyle", "İnsanların takvimleri merak etmesiyle", "Arkeolojik kazı yapma isteğiyle", "Para koleksiyonu yapma isteğiyle"], "Bireyler aileleri ve kökenleri hakkında bilgi edinmek ister."),
      S(2, "Bir sınıf, Erzincan (1939) ve Kahramanmaraş (2023) depremlerindeki yardım kampanyalarını inceliyor. En çok hangi değer görülür?", ["Dayanışma", "Rekabet", "Tarafsızlık", "Bireysellik"], "Her iki depremden sonra halk yardım için seferber olmuştur."),
      S(2, "“Tarih, kimliğin oluşmasında hafızayı destekler.” görüşüne göre hangisi doğrudur?", ["Tarih ile kimlik arasında yakın bir ilişki vardır", "Kimlik yalnızca coğrafyayla oluşur", "Hafızanın tarihle ilgisi yoktur", "Tarih kimliği ortadan kaldırır"], "Tarih, hafızayı aktararak kimliğe hizmet eder."),
      K(2, "Bir toplumun ortak duygusundan doğan, vatan ve bayrak sevgisiyle güçlenen bilince ne denir? (iki kelime)", ["millî bilinç", "milli bilinç", "millî şuur", "milli şuur"], "Buna millî bilinç denir."),
      K(2, "Kişinin kendini bir aileye ya da topluma bağlı hissetmesine ne denir?", ["aidiyet", "aidiyet duygusu"], "Tarih aidiyet duygusunu geliştirir."),
      S(2, "Aşağıdaki davranışlardan hangisi kültürel mirasa sahip çıkmaktır?", ["Kaçırılan bir eserin geri getirilmesi için çalışmak", "Tarihî duvara isim kazımak", "Kazıda bulunan parayı gizlice satmak", "Eski binayı yıkıp otopark yapmak"], "Diğerleri mirasa zarar verir."),
      S(3, "Mimar Sinan'ın eserlerini gezen Elif, “Bunları yapan bir milletin parçasıyım, onları korumalıyım.” diyor. Elif'te öne çıkanlar hangisidir?", ["Aidiyet ve mirası koruma bilinci", "Sayısallaştırma ve veri analizi", "Kronoloji ve takvim bilgisi", "Deney ve gözlem becerisi"], "“Parçasıyım” aidiyeti, “korumalıyım” koruma bilincini gösterir."),
      S(3, "I. Kimlik kazandırır.  II. Geleceği kesin olarak bildirir.  III. Ortak değerlerin benimsenmesine katkı sağlar.  Tarih öğrenmeyle ilgili hangileri doğrudur?", ["I ve III", "Yalnız II", "I ve II", "I, II ve III"], "Tarih geleceği kesin bildirmez; öngörüye yardım eder."),
      S(3, "Japon eğitimcilerin öğrencileri hem teknoloji harikalarına hem de yıkılan yerlere götürmesinin amacı ne olabilir?", ["Geçmişten ders çıkararak millî bilinç ve çalışma isteği kazandırmak", "Yalnızca gezi ve eğlence sağlamak", "Öğrencilere takvim hesabı öğretmek", "Arkeolojik kazı tekniklerini göstermek"], "Atalarının başarısını ve yaşanan yıkımı gören genç, birlik ve çalışmanın önemini anlar."),
      S(3, "“Tarihini bilmeyen toplumların devamlılık göstermesi zordur.” yargısının gerekçesi hangisidir?", ["Ortak değerler ve kimlik zayıflar", "Takvim kullanılamaz hâle gelir", "Yazı tamamen unutulur", "Bütün kaynaklar kaybolur"], "Toplumu bir arada tutan ortak kimlik tarih bilgisiyle beslenir."),
      S(3, "Aşağıdakilerden hangisi Atatürk'ün tarih bilinci hakkındaki düşüncesiyle en çok uyuşur?", ["Atalarını tanıyan gençler daha büyük işler yapacak gücü bulur", "Tarih yalnızca uzmanları ilgilendirir", "Toprakları korumak için bilgi gerekmez", "Geçmişi unutmak ilerlemeyi hızlandırır"], "Atatürk gençlerin millî tarih bilinciyle yetişmesini istemiştir."),
      K(3, "Tarih, geçmişle gelecek arasında yaşayan insanın hangi zamanı anlamlandırmasına yardım eder?", ["bugün", "bugünü", "şimdiki zaman", "günümüz"], "Tarih bugünü anlamlandırmak açısından önemlidir."),
      K(3, "“Çingene Kızı” mozaiği hangi antik kentle özdeşleşmiştir?", ["zeugma", "zeugma antik kenti"], "Zeugma, Gaziantep'tedir.")
    ],
    acik: [
      A("Hafızasını kaybeden bir insan ile tarihini bilmeyen bir toplum arasında nasıl bir benzerlik vardır?", ["İkisi de kim olduğunu bilmekte zorlanır", "Geçmiş deneyimlerden ders çıkaramaz", "Yönünü belirlemekte ve geleceği planlamakta zorlanır", "Tarihin toplumun hafızası olduğunu söyledim"]),
      A("Tarih öğrenmenin bireye ve topluma faydalarını birer örnekle açıklayınız.", ["Bireye: kimlik, empati ya da sorgulama", "Topluma: millî bilinç, birlik ya da miras", "Her biri için örnek verdim"]),
      A("Geçmişteki bir olayı neden kendi döneminin şartlarına göre değerlendirmeliyiz?", ["O dönemin siyasi, sosyal, ekonomik şartları farklıydı", "Bugünün bakışıyla yargılamak yanıltır", "Olayın neden ve sonuçları o şartlarla anlaşılır"]),
      A("Kültürel mirasın korunması için bir lise öğrencisi neler yapabilir?", ["Eserleri ve müzeleri tanımak", "Zarar vermemek ve verenleri yetkililere bildirmek", "Başkalarını bilgilendirmek (afiş, slogan, sunum)"])
    ],
    uret: n => uret("t1", bankaUreticileri("Tarih öğrenmenin faydaları", T1D).concat(eslesmeUreticileri([
      ["Millî bilinç", "Bir milletin birliğinden ve ortak duygusundan doğan bilinç"],
      ["Empati", "Kendini başkasının yerine koyarak onu anlama"],
      ["Aidiyet", "Kendini bir topluluğa bağlı hissetme"],
      ["Kültürel miras", "Geçmişten bize kalan eser ve değerler"],
      ["Piri Reis", "Kitab-ı Bahriye adlı eseri yazan Osmanlı denizcisi"],
      ["Jale İnan", "Perge ve Side gibi antik yerlerde kazı yapan arkeolog"],
      ["Çingene Kızı", "Zeugma ile özdeşleşen ünlü mozaik"],
      ["Kanatlı Denizatı", "2013'te Türkiye'ye iade edilip Uşak'ta sergilenen broş"],
      ["Çanakkale Şehitler Abidesi", "Dört sütunlu, 1960'ta tamamlanan anıt"]
    ])), n),
    kartlar: [["Toplumun ortak hafızasını oluşturan alan", "tarih"], ["Ortak duygu ve birlikten doğan bilinç", "millî bilinç"], ["Başkasını onun yerine geçerek anlama", "empati"], ["Kendini bir yere ait hissetme", "aidiyet"], ["Geçmişten kalan eser ve değerlerimiz", "kültürel miras"], ["Kitab-ı Bahriye'nin yazarı", "Piri Reis"], ["Perge ve Side kazılarıyla tanınan arkeolog", "Jale İnan"], ["Zeugma'nın simge mozaiği", "Çingene Kızı"], ["Uşak'ta sergilenen Lidya eseri broş", "Kanatlı Denizatı"], ["Çanakkale Şehitler Abidesi'nin tamamlandığı yıl", "1960"], ["Hiroşima'daki yapının bugünkü anlamı", "barış anıtı"]]
  };

  // =====================================================================
  // t2 · Tarihin doğası
  // =====================================================================
  const T2D = {
    d: [
      ["Tarihin konusu insan ve insan faaliyetleridir.", "Güneş sistemi ya da yanardağın kendi geçmişi tarihçilerin alanı değildir."],
      ["Tarihsel olaylar deneyle tekrar edilemez.", "Geçmiş bir kez yaşanır."],
      ["Tarihsel bilgi yeni belge ve bulgularla değişebilir.", "Göbeklitepe gibi buluntular eski görüşleri değiştirebilir."],
      ["Tarihçiler geçmişi kaynaklar ve kanıtlar üzerinden yeniden kurgular.", "Geçmiş doğrudan gözlenemez; geriye kalan izler incelenir."],
      ["Tarihsel bilgide tarihçinin yorumu ve bakış açısı etkilidir.", "Aynı kaynaklardan farklı yorumlar çıkabilir."],
      ["Tarih araştırmaları belli yöntemlere dayandığı için bilimsel nitelik taşır.", "Farklı kaynaklardan kanıt toplanır ve sorgulanır."],
      ["Çok eski dönemler için genellikle daha az kanıta ulaşılır.", "Pek çok kanıt zamanla kaybolmuştur."],
      ["Geçmişe ait kanıtlar çoğu zaman eksik ve parça parçadır.", "Tarihçi boşlukları olgulara uygun çıkarımlarla doldurur."],
      ["Tarihsel olgular fen bilimlerindeki gibi kesin yasalara dayanmaz.", "Kaynaklardan çıkarılan sonuçlara ve yorumlara dayanır."]
    ],
    y: [
      ["Tarihsel olaylar laboratuvarda tekrar edilerek incelenir.", "Tarihsel olaylar tekrar edilemez."],
      ["Tarihsel bilgi bir kez yazıldıktan sonra asla değişmez.", "Yeni kaynak, bulgu ve sorularla değişebilir."],
      ["Tarihçi geçmişin tamamını eksiksiz olarak araştırabilir.", "Her olayı araştırmak mümkün değildir; konu seçilir ve sınırlandırılır."],
      ["Tarih, gezegenlerin oluşumunu konu alan bir doğa bilimidir.", "Tarihin konusu insandır."],
      ["Tarihsel bilgi üretmek için kaynağa ihtiyaç yoktur.", "Tarih kaynaklara ve kanıtlara dayanmalıdır."],
      ["Tarih, tarihçinin yaşanmış olayları doğrudan gözlemlemesiyle yazılır.", "Tarihçi geçmişi değil, geçmişten kalan izleri inceler."],
      ["Aynı olay yeni sorularla bir daha incelenemez.", "Olaylar farklı dönemlerde yeni sorularla yeniden ele alınır."],
      ["Tarih çalışmaları yalnızca olayları sıralar, nedenlerle ilgilenmez.", "Olayların neden, sonuç ve etkileri de incelenir."]
    ]
  };

  const t2 = {
    id: "t2", ad: "Tarihin Doğası ve Tarihsel Bilgi", sayfa: "20-27",
    anlatim: `
<h3>Tarih nedir?</h3>
<p><b>Tarih</b>, tarihçilerin <b>kanıtlara ve belgelere dayanarak</b> geçmişi yeniden kurmaya çalıştığı bir disiplindir (bilim alanıdır). Amaç; geçmiş yaşantıları anlaşılır biçimde anlatarak bugünü anlamak ve geleceğe yön vermektir.</p>
<p>Dikkat: Tarihçi <b>geçmişin kendisini göremez</b>. Onun elinde yalnızca geçmişten <b>artakalan izler</b> vardır: bir sikke, bir mektup, bir yapı… Tarihçi bunlara sorular sorar ve yorumlar.</p>
<h3>Tarihin kapsamı: neyin tarihi?</h3>
<ul>
<li>Tarihin konusu <b>insandır</b>. Yazılı metinlerin ve kurumların arkasında da insanlar aranır.</li>
<li>Güneş sisteminin ya da bir yanardağın da geçmişi vardır, ama bunlar <b>doğa bilimlerinin</b> işidir.</li>
<li>Toplumdaki süreklilik, siyasi ve sosyal değişimler, düşünce sistemleri, kültür ve ekonomi tarihin alanına girer.</li>
</ul>
<h3>Konu nasıl seçilir? (Tarihsel önem)</h3>
<p>Her şeyi araştırmak imkânsızdır. Tarihçi şunları sorar: <b>Olay o dönemdeki insanlar için ne kadar önemliydi? Hayatlarını nasıl etkiledi? Etkisi bugüne kadar sürdü mü?</b></p>
<h3>Tarihsel bilginin üç temel unsuru</h3>
${dikeyAkis("Üç unsur birleşince tarihsel bilgi oluşur", ["1) İnsan (yaptıkları)", "2) Kaynaklar (kalan izler)", "3) Tarihçi (inceler, yorumlar)", "Tarihsel bilgi"])}
<h3>Tarihsel bilginin özellikleri</h3>
${tablo(["Özellik", "Ne demek?"], [
  ["<b>Tekrar edilemez</b>", "Geçmiş laboratuvarda yeniden yaşatılamaz, gözlenemez."],
  ["<b>Kaynağa ve kanıta dayanır</b>", "Belge, arkeolojik buluntu, anlatı, görgü tanıklığı, önceki çalışmalar kullanılır."],
  ["<b>Yeniden kurgulanır</b>", "Tarihçi izlerden yola çıkarak geçmişi yeniden inşa eder."],
  ["<b>Kanıtlar eksik olabilir</b>", "Uzak geçmişte daha az kanıt vardır. Örnek: Osmanlı Beyliği'nin kuruluş yıllarından az belge kalmıştır."],
  ["<b>Yorum içerir</b>", "Kaynağa ve tarihçinin bakış açısına göre farklı yorumlar çıkabilir."],
  ["<b>Değişebilir</b>", "Yeni belge, bulgu ve sorular eski bilgiyi yenileyebilir."],
  ["<b>Bilimseldir</b>", "Belli yöntemler kullanılır, çok sayıda kanıt karşılaştırılır."],
  ["<b>Başka bilimlerden yararlanır</b>", "Kronoloji, coğrafya, arkeoloji, nümismatik, diplomatik gibi."]
])}
<h3>Tarih ile fen bilimlerinin farkı</h3>
${tablo(["", "Fen bilimleri", "Tarih"], [
  ["Deney", "Tekrar edilebilir", "Olay tekrar edilemez"],
  ["Sonuç", "Kesin yasalara ulaşabilir", "Kanıta dayalı çıkarım ve yorum"],
  ["Ortak yön", "Sistemli yöntem", "Sistemli yöntem"]
])}
<h3>Yeni bulgular bilgiyi değiştirir: Göbeklitepe</h3>
<p>Şanlıurfa'daki <b>Göbeklitepe</b> ve çevresindeki kazılar, <b>Neolitik Çağ</b> (Yeni Taş Çağı) hakkındaki eski düşünceleri sorgulattı; “yerleşik avcı-toplayıcılar” gibi yeni kavramlar gündeme geldi. T biçimli dikili taşları ünlüdür.</p>
<h3>Aynı olay neden yeniden incelenir?</h3>
<p>Yeni kaynaklar bulunur, yeni sorular sorulur, eski anlatımlar bugünün ihtiyacını karşılamayabilir. Tarihçiler bir soruya “bundan sonra asla değişmez” diye bakmaz.</p>
${hatirla("Tarih ortak hafızadır", "Bir önceki konuda tarihin kimlik ve millî bilinç kazandırdığını gördük. Bunun sağlam olması için bilginin kanıta dayanması gerekir.")}
${karistirma(["<b>Geçmiş</b> yaşanıp biten zamandır; <b>tarih</b> onun kanıtlarla yapılan anlatımıdır.", "Bilginin <b>değişebilmesi</b> onu uydurma yapmaz; yeni kanıtla gelişir.", "Yorum vardır ama tarihçi <b>keyfine göre</b> yazamaz; kanıta bağlıdır."])}
${ozet(["Konu: insan.", "Unsurlar: insan + kaynak + tarihçi.", "Tekrar edilemez, kanıta dayanır, yorum içerir, değişebilir, yöntemli olduğu için bilimseldir."])}`,
    basit: `<p>Okulda dün kırılan bir cam düşün. Sen olayı görmedin ve <b>geri sarıp izleyemezsin</b>. Yerdeki top, cam parçaları ve arkadaşların anlattıkları <b>kanıtlardır</b>.</p>
<p>Sen de bunları birleştirip “büyük ihtimalle şöyle oldu” dersin. Sonradan kamera kaydı çıkarsa fikrin <b>değişebilir</b>.</p>
<p>Tarihçi de aynen böyle çalışır: yaşanmışı izlerden yeniden kurar.</p>`,
    maddeler: ["Tarihin konusunun insan olduğunu söyledim", "İnsan, kaynak, tarihçi unsurlarını saydım", "Tarihsel olayın tekrar edilemediğini açıkladım", "Bilginin neden değişebildiğini örnekle anlattım", "Fen bilimleriyle farkını söyledim"],
    sorular: [
      S(1, "Tarihin temel konusu hangisidir?", ["İnsan ve insan faaliyetleri", "Gezegenlerin hareketi", "Kayaçların yapısı", "Hücrelerin bölünmesi"], "Tarih insanı ve yaptıklarını inceler."),
      S(1, "Tarihsel olaylarla ilgili hangisi doğrudur?", ["Deneyle tekrar edilemez", "İstendiği zaman yeniden yaşatılır", "Yalnızca laboratuvarda incelenir", "Doğrudan gözlemle yazılır"], "Her tarihsel olay bir kez yaşanır."),
      S(1, "Tarihçi geçmiş hakkında bilgiye nasıl ulaşır?", ["Geçmişten kalan kaynakları inceleyip yorumlayarak", "Olayı yeniden canlandıran deney yaparak", "Yalnızca tahmin yürüterek", "Geleceği gözlemleyerek"], "Tarih kanıtlara ve belgelere dayanır."),
      S(1, "Aşağıdakilerden hangisi tarihsel bilginin oluşması için gereken üç temel unsurdan biri değildir?", ["Laboratuvar deneyi", "İnsan", "Kaynak", "Tarihçi"], "Üç unsur: insan, kaynak ve tarihçi."),
      S(1, "Neolitik Çağ'a ait T biçimli dikili taşlarıyla bilinen ören yeri hangisidir?", ["Göbeklitepe", "Hattuşaş", "Zeugma", "Dara"], "Göbeklitepe Şanlıurfa'dadır."),
      S(1, "Aşağıdakilerden hangisi tarih araştırmasının konusu olmaya en uygundur?", ["Bir dönemde insanların ticaret yapma biçimi", "Güneş'in yapısındaki gazlar", "Bir yanardağdaki magmanın sıcaklığı", "Bir atomun çekirdeği"], "İnsan faaliyeti olan tek seçenek ticarettir."),
      K(1, "Tarihsel bilginin unsurlarından olan, kaynakları inceleyip yorumlayan kişiye ne denir?", ["tarihçi"], "Tarihçi kaynakları yöntemle inceler."),
      K(1, "Tarihin konusu en temelde kimdir?", ["insan", "insanlar"], "Tarihin konusu insandır."),
      S(2, "Göbeklitepe kazılarının Neolitik Çağ hakkındaki görüşleri değiştirmesi tarihsel bilginin hangi özelliğini gösterir?", ["Yeni bulgularla değişebilmesini", "Deneyle tekrar edilebilmesini", "Hiç yorum içermemesini", "Kesin yasalara dayanmasını"], "Yeni bulgu geçmişin yeniden yorumlanmasını sağlar."),
      S(2, "İki tarihçi aynı belgelere bakıp farklı sonuçlara varıyor. Bunun en uygun açıklaması hangisidir?", ["Bakış açısı ve yorum farklılığı", "Olayın iki kez yaşanması", "Belgelerin laboratuvarda değişmesi", "Tarihin yöntem kullanmaması"], "Tarihsel bilgi yorum içerir."),
      S(2, "Osmanlı Beyliği'nin kuruluş yıllarını araştıran tarihçi az belge buluyor. Bu durum hangisini gösterir?", ["Uzak geçmiş için kanıtların sınırlı olabileceğini", "Kuruluşun hiç yaşanmadığını", "Tarihin bilim olmadığını", "Kaynağa gerek olmadığını"], "Kaynak azlığı çalışma alanını sınırlar."),
      S(2, "Tarih araştırmalarına bilimsel nitelik kazandıran hangisidir?", ["Belli yöntemlerle farklı kaynaklardan kanıt toplanması", "Sonuçların istenen biçimde yazılması", "Tek bir söylentiye güvenilmesi", "Olayların süslenerek anlatılması"], "Yöntem ve kanıt bilimsellik sağlar."),
      S(2, "Bir olayın tarihsel önemini belirlerken hangisi sorulmaz?", ["Olayı anlatan kitabın kapağı ne renk?", "İnsanların yaşamını nasıl etkiledi?", "Etkileri bugüne kadar sürdü mü?", "Dönemin insanları için ne kadar önemliydi?"], "Önem; etki ve süreklilikle ilgilidir."),
      S(2, "Tarihsel olguların fen bilimlerinden farkı hangisidir?", ["Kesin yasalara değil, kaynaklardan yapılan çıkarımlara dayanması", "Hiçbir kanıta dayanmaması", "Yalnızca deneyle kanıtlanması", "Zamanla hiç ilgisinin olmaması"], "Tarihte çıkarım ve yorum önemlidir."),
      S(2, "“Güneş sisteminin de bir geçmişi vardır ama bu tarihçinin alanı değildir.” sözü neyi vurgular?", ["Tarihin insanla ilgilendiğini", "Güneş sisteminin geçmişi olmadığını", "Tarihin yalnızca savaşları incelediğini", "Astronominin bilim olmadığını"], "Güneş sisteminin geçmişi astronominin konusudur."),
      S(2, "Tarihçilerin aynı konuyu yıllar sonra yeniden araştırmasının nedeni olamaz?", ["Geçmişteki olayın yeniden yaşanacak olması", "Yeni belgelerin bulunması", "Yeni soruların sorulması", "Eski anlatımların yetersiz görülmesi"], "Olay yeniden yaşanmaz; kaynak ve soru yenilenir."),
      K(2, "Belge, kalıntı ve anlatılardan yola çıkarak geçmişi yeniden kurmaya “geçmişi yeniden … etmek” denir. Boşluğa ne gelir?", ["inşa"], "Tarihçi geçmişi yeniden inşa eder."),
      K(2, "Göbeklitepe hangi ilimizdedir?", ["şanlıurfa", "urfa"], "Göbeklitepe Şanlıurfa'dadır."),
      S(2, "Bir tarihçi araştırma konusunu neden zaman ve mekân bakımından sınırlandırır?", ["Her olayı ve kişiyi araştırmak mümkün olmadığı için", "Geçmişte çok az olay yaşandığı için", "Kaynak kullanmak istemediği için", "Sonucu önceden bildiği için"], "Sınırlandırma araştırmayı yapılabilir kılar."),
      S(3, "I. Tekrar edilemez.  II. Yeni belgelerle değişebilir.  III. Kesin ve değişmez yasalara dayanır.  Tarihsel bilgiyle ilgili hangileri doğrudur?", ["I ve II", "Yalnız III", "II ve III", "I, II ve III"], "III yanlıştır; tarih kesin yasalara dayanmaz."),
      S(3, "“Kanıtların bir kısmı kaybolmuş, kalanlar da soluk ve çarpık olabilir.” diyen yazara göre tarih hangisidir?", ["Geçmişin birebir kopyası olduğundan emin olunamayan bir yeniden kurgu", "Geçmişin eksiksiz video kaydı", "Deneyle doğrulanan bir yasa", "Kanıta ihtiyaç duymayan bir hikâye"], "Tarih gerçeğe yaklaşır ama geçmişin tam kopyası değildir."),
      S(3, "Orta Çağ'daki bir salgını araştıran tarihçi yeni bulunan bir günlükle eski sonucunu düzeltiyor. Hangi iki özellik öne çıkar?", ["Kanıta dayanma ve değişebilirlik", "Tekrar edilebilirlik ve deney", "Kesin yasa ve değişmezlik", "Söylentiye dayanma ve yöntemsizlik"], "Yeni kanıt sonucu değiştirmiştir."),
      S(3, "“Geçmiş ve izleri tarihin ham maddesidir.” cümlesine göre hangisi söylenebilir?", ["Tarih, bu izlerin tarihçi tarafından işlenmesiyle oluşur", "Geçmiş ile tarih tamamen aynı şeydir", "İz olmadan da tarih yazılır", "Tarihçiye gerek yoktur"], "Ham madde işlenince ürün olur: tarihsel anlatı."),
      S(3, "Kimya deneyinde neden-sonuç tekrar tekrar ölçülebilir. Tarihçi bunun yerine neye güvenir?", ["Tanık anlatımları ve döneme ait nesneler gibi kanıtlara", "Olayı yeniden yaptırmaya", "Matematik formüllerine", "Geleceğe dair kehanetlere"], "Geçmiş olay yinelenemez; kanıtlar rehber olur."),
      S(3, "Aşağıdakilerden hangisi tarih ile fen bilimlerinin ortak yönüdür?", ["Sistemli yöntem kullanarak veri incelemek", "Olayları deneyle tekrar etmek", "Değişmez yasalar koymak", "Yalnızca doğayı incelemek"], "İkisi de veri toplar ve yöntemle analiz eder."),
      S(3, "Bir tarihçi “Bu konuda son söz söylenmiştir, bir daha araştırılamaz.” diyor. Neden yanılıyor?", ["Yeni kaynak ve sorular yeni yorumlar doğurabilir", "Tarihte hiç bilgi üretilemez", "Olay yakında yeniden yaşanacaktır", "Kaynaklar tarihte kullanılmaz"], "Tarihsel bilgi yenilenen bir süreçtir."),
      K(3, "Göbeklitepe hangi çağa (Taş Devri dönemine) aittir?", ["neolitik", "neolitik çağ", "yeni taş çağı", "cilalı taş", "cilalı taş devri"], "Neolitik Çağ."),
      K(3, "Geçmişte yaşanan olaylar deneyle … edilemez. Boşluğa ne gelir?", ["tekrar"], "Tarihsel olaylar tekrar edilemez.")
    ],
    acik: [
      A("Tarihçiler geçmişi yaşandığı gibi aynen yeniden kurabilir mi? Gerekçeleriyle açıklayınız.", ["Olaylar tekrar edilemez", "Kanıtlar eksik ya da çarpık olabilir", "Yorum ve bakış açısı etkilidir", "Kanıtlarla gerçeğe yaklaşılır ama tam kopya değildir"]),
      A("Tarihsel bilgi neden değişebilir? Bir örnek veriniz.", ["Yeni belge ve bulgular", "Yeni sorular ve bakış açıları", "Göbeklitepe gibi bir örnek"]),
      A("Tarih ile fen bilimleri arasındaki benzerlik ve farkları yazınız.", ["Benzerlik: sistemli yöntem ve veri analizi", "Fark: tarihsel olay tekrar edilemez", "Fark: tarihte kesin yasalar yoktur, çıkarım ve yorum vardır"]),
      A("Bir olayın tarihsel önem taşıdığına nasıl karar verilir?", ["Dönem insanları için önemi", "Yaşamı nasıl etkilediği", "Etkisinin ne kadar sürdüğü"])
    ],
    uret: n => uret("t2", bankaUreticileri("Tarihin doğası", T2D), n),
    kartlar: [["Tarihin temel konusu", "insan"], ["Kaynakları yorumlayıp geçmişi yeniden kuran kişi", "tarihçi"], ["Bilginin üç unsuru", "insan, kaynak, tarihçi"], ["Tarihte deney yapılamamasının nedeni", "olaylar tekrar edilemez"], ["Yeni bulgular tarihsel bilgiye ne yapar?", "değiştirebilir"], ["Tarihe bilimsel nitelik veren", "yöntem ve kanıt"], ["T biçimli taşlarıyla ünlü ören yeri", "Göbeklitepe"], ["Göbeklitepe'nin çağı", "Neolitik"], ["Tarihçiye göre tarihin ham maddesi", "geçmiş ve izleri"], ["Çok eski dönemlerde kanıt sayısı genelde nasıldır?", "azdır"]]
  };

  // =====================================================================
  // t3 · Temel kavramlar, zaman, takvim, çağlar
  // =====================================================================
  const sekilCaglar = svg(286, "Yazılı tarihin çağları (Avrupa merkezli sınıflandırma)",
    [["Tarih öncesi (yazı yok)", "kt"], ["İlk Çağ (Eski Çağ)", "r0"], ["Orta Çağ", "r1"], ["Yeni Çağ", "r2"], ["Yakın Çağ → günümüz", "r3"]].map((c, i) => kutu(70, 4 + i * 58, 180, 30, c[0], c[1])).join("") +
    ["Yazının icadı (yak. MÖ 3200)", "Batı Roma'nın yıkılışı (476)", "İstanbul'un Fethi (1453)", "Fransız İhtilali (1789)"].map((t, i) => yazi(160, 52 + i * 58, "▼ " + t)).join(""));

  const OLAYLAR = [["Malazgirt Meydan Muharebesi", 1071], ["Orhan Bey vakfiyesi", 1324], ["İstanbul'un Fethi", 1453], ["Mohaç Meydan Savaşı", 1526], ["Gregoryen takvimin düzenlenmesi", 1582], ["James Watt'ın buhar makinesi", 1769], ["Fransız İhtilali", 1789], ["I. Dünya Savaşı'nın başlaması", 1914], ["Büyük Taarruz", 1922], ["Dünya Ekonomik Bunalımı", 1929], ["Erzincan depremi", 1939], ["Çanakkale Şehitler Abidesi'nin tamamlanması", 1960]];
  const cagAdi = y => y < 476 ? "İlk Çağ" : y < 1453 ? "Orta Çağ" : y < 1789 ? "Yeni Çağ" : "Yakın Çağ";
  const CAGLAR = ["İlk Çağ", "Orta Çağ", "Yeni Çağ", "Yakın Çağ"];

  const T3D = {
    d: [
      ["Olay, belirli bir zamanda yaşanan somut ve özel gelişmedir.", "Örnek: Hicret."],
      ["Olgu, uzun süreye yayılan genel bir süreci anlatır.", "Örnek: İslamiyet'in yayılışı."],
      ["Kanıt, kaynaklarda tarihçinin sorusuna cevap veren bilgidir.", "Kaynağa soru sorulunca cevap veren bilgi kanıt olur."],
      ["Geçmiş, bugüne göre geride kalan zamandır.", "Tarih ise geçmişin incelenip anlatılmasıdır."],
      ["Kronoloji, olayları zaman sırasına dizer.", "Öncelik-sonralık ilişkisini gösterir."],
      ["Tarihte değişim ve süreklilik birlikte bulunabilir.", "Bir şeyin bazı yönleri değişirken bazıları sürer."],
      ["İlk ay takvimini Sümerler hazırlamıştır.", "Bir yıl 12 ay, 354 gün sayılmıştır."],
      ["İlk güneş takvimini Eski Mısırlılar kullanmıştır.", "Sonra Julius Caesar döneminde yeniden düzenlenmiştir."],
      ["Bir olayın birden fazla nedeni olabilir.", "Tetikleyici ve arka plandaki nedenler vardır."],
      ["Yazının icadından önceki dönemlere tarih öncesi denir.", "Yazılı kaynakların olmadığı dönemlerdir."]
    ],
    y: [
      ["Olgu, tek bir günde yaşanan özel bir gelişmedir.", "Bu tanım olaya aittir; olgu genel bir süreçtir."],
      ["Geçmiş ile tarih tamamen aynı anlama gelir.", "Geçmiş ham maddedir; tarih onun bugün yapılan anlatımıdır."],
      ["Tarihte her şey aynı kaldığı için değişimden söz edilemez.", "Tarih hem değişimi hem sürekliliği inceler."],
      ["İlk güneş takvimini Sümerler hazırlamıştır.", "Sümerler ay takvimini, Eski Mısırlılar güneş takvimini hazırlamıştır."],
      ["Yazı yaklaşık MS 3200 yıllarında icat edilmiştir.", "Yaklaşık MÖ 3200."],
      ["Kronoloji, resmî mühür ve armaları inceler.", "Mühür ve armaları heraldik inceler; kronoloji tarihlendirir."],
      ["Neden-sonuç ilişkisi tarih araştırmalarında kullanılmaz.", "Tarihin temel kavramlarındandır."],
      ["Miladi takvim ay yılına dayanan 354 günlük bir takvimdir.", "Miladi (Gregoryen) takvim güneş takvimidir."]
    ]
  };

  const t3 = {
    id: "t3", ad: "Temel Kavramlar, Zaman ve Çağlar", sayfa: "28-36",
    anlatim: `
<p>Tarihi anlamak için bu kavramları iyi bilmek gerekir. Sınavda en çok buradan soru gelir.</p>
${tablo(["Kavram", "Anlamı"], [
  ["<b>Tarih</b>", "İnsanın geçmişini yer ve zaman belirterek, belgelere dayanıp neden-sonuç ilişkisiyle inceleyen disiplin"],
  ["<b>Tarihçi</b>", "Geçmişi araştırıp elde ettiği bilgilerle tarihi inşa eden kişi"],
  ["<b>Tarihsel bilgi</b>", "Tarihsel önemi olan, seçilmiş konulara dair bilgi; kaynakların niteliği, niceliği ve tarihçinin bakışıyla sınırlıdır"],
  ["<b>Kanıt</b>", "Kaynaklarda, tarihçinin sorusuna cevap veren bilgi"],
  ["<b>Geçmiş</b>", "Bugüne göre geride kalan zaman"],
  ["<b>Zaman</b>", "Olayların oluş ve akış sırasını belirleyen soyut kavram"],
  ["<b>Yöntem</b>", "Araştırmada izlenen bilimsel yol"],
  ["<b>Olay</b>", "Belli zamanda yaşanan önemli, somut ve özel gelişme"],
  ["<b>Olgu</b>", "Soyut, genel, süreç bildiren ve belgelerle doğrulanabilen durum"],
  ["<b>Neden-sonuç</b>", "Olay ve olgular arasındaki bağlantı"],
  ["<b>Değişim ve süreklilik</b>", "Zaman içinde neyin değiştiği, neyin sürdüğü"]
])}
<h3>Tarihçinin çalışma sırası</h3>
<p>Araştırma sorusu sorar → kaynaklardan bilgi toplar → inceler ve eleştirir → olguları belirler → ilişki kurar → yorumlar ve sentezler.</p>
<h3>Olay mı, olgu mu?</h3>
${tablo(["Olay (tek, somut)", "Olgu (genel, süreç)"], [
  ["Mekke'den Medine'ye Hicret", "İslamiyet'in yayılışı"],
  ["James Watt'ın 1769'da buhar makinesi yapması", "Sanayi Devrimi"]
])}
<p>Kolay test: “<b>Ne zaman oldu?</b>” sorusuna tek bir tarih verebiliyorsan büyük ihtimalle olaydır; yıllarca süren bir gidişatsa olgudur.</p>
<h3>Neden ve sonuç</h3>
<p>Bir olayın çoğu zaman tek nedeni olmaz. <b>Tetikleyici neden</b> olayı hemen başlatır ve açıkça görülür. <b>Arka plandaki nedenler</b> uzun sürede birikir ve fark edilmesi zordur. Örnek: 28 Haziran 1914'te Saraybosna'daki suikast, I. Dünya Savaşı'nın <b>tetikleyici</b> nedenidir.</p>
<h3>Değişim ve süreklilik</h3>
<p>Gemiler Fenike gemisinden yelkenli Osmanlı gemisine, buharlı gemiye, bugünkü yük gemisine dönüştü: <b>değişim</b>. Ama insanlar hâlâ denizde yük ve yolcu taşıyor: <b>süreklilik</b>.</p>
${dikeyAkis("Gemide değişim: taşıma işi ise sürüyor", ["Fenike gemisi (MÖ 1500-700)", "Osmanlı kalyetesi (XVI. yy)", "Buharlı gemi (XIX. yy)", "Günümüz yük gemisi"])}
<h3>Zaman ve takvim</h3>
<p>Takvim zamanı yıl, ay ve gün olarak bölme yöntemidir. Güneş'in ve Ay'ın hareketleri gözlenerek hazırlanmıştır. <b>Tarihsel zaman</b> ile tarihçi, toplumları etkileyen olayları belirleyip kronolojik sıraya koyar.</p>
${akis2("Takvimin yolculuğu", [["Sümerler: ay takvimi", "12 ay, 354 gün"], ["Eski Mısırlılar: güneş takvimi", "ilk güneş takvimi"], ["Julius Caesar dönemi", "Mısır takvimi yeniden düzenlendi"], ["1582, Papa XIII. Gregorius", "Gregoryen = miladi takvim"]])}
<p>Miladi takvimin başlangıcı <b>Hz. İsa'nın doğumu</b> (milat) kabul edilir. Öncesi <b>MÖ</b>, sonrası <b>MS</b>. MÖ yıllarda sayı <b>büyüdükçe</b> olay <b>daha eskidir</b>: MÖ 3200, MÖ 1200'den öncedir.</p>
<div class="dikkat"><b>⚠️ Kitaptaki bir noktaya dikkat</b><p>Kitap milat yılını “0” diye ve yüzyılları “0-99, 100-199…” diye yazar. Gerçekte miladi takvimde <b>0 yılı yoktur</b> (MÖ 1'den sonra MS 1 gelir); 1. yüzyıl 1-100 yıllarıdır. 1453 gibi yıllarda iki yöntem de aynı sonucu verir: <b>15. yüzyıl</b>.</p></div>
<h3>Yüzyıl nasıl bulunur?</h3>
<p>Sonu 00 olmayan bir yılda: yüzler kısmına <b>1 ekle</b>. 1453 → 14 + 1 = <b>15. yüzyıl</b>. 1071 → 11. yüzyıl. 1922 → 20. yüzyıl.</p>
<h3>Çağlar</h3>
<p><b>Çağ</b>, kendine özgü özelliği olan zaman parçasıdır (asır, dönem, devir). İncelemeyi kolaylaştırmak için kullanılır. <b>Yüzyıl</b> ise yüz yıllık süredir. Yazıdan önceki dönemlere <b>tarih öncesi (prehistorya)</b> denir.</p>
${sekilCaglar}
<p>Bazıları Orta Çağ'ın sonunu 1453 yerine Amerika'nın keşfi <b>1492</b> ile gösterir. Bu bölümleme <b>Avrupa'daki gelişmelere göre</b> yapılmıştır (XVII. yüzyıldan itibaren); Avrupalı tarihçiler kendi coğrafyalarını merkeze almıştır. Her toplum için aynı anlamı taşımaz.</p>
${karistirma(["<b>Kaynak</b> izin kendisidir (mektup); <b>kanıt</b> sorumuza cevap veren bilgidir.", "Sümer → <b>ay</b>, Mısır → <b>güneş</b> takvimi.", "<b>Olay</b> somut ve özel, <b>olgu</b> soyut ve genel."])}
${ozet(["Olay: tek; olgu: süreç.", "Sümer ay, Mısır güneş, 1582 Gregoryen.", "İlk, Orta, Yeni, Yakın: yazı – 476 – 1453 – 1789."])}`,
    basit: `<p><b>Olay</b> bir fotoğraf karesi gibidir: “Okulun ilk günü.” <b>Olgu</b> ise uzun bir film: “Senin büyümen.”</p>
<p><b>Değişim</b>: eskiden mektup, şimdi mesaj. <b>Süreklilik</b>: insanlar hâlâ haberleşiyor.</p>
<p><b>Kaynak</b> bir fiş; <b>kanıt</b> o fişten “saat 8'de simit almış” cevabını bulman.</p>
<p>Çağları dört kapı gibi düşün: <b>yazı</b> İlk Çağ'ı açar, <b>476</b> Orta Çağ'ı, <b>1453</b> Yeni Çağ'ı, <b>1789</b> Yakın Çağ'ı.</p>`,
    maddeler: ["Olay ile olguyu örnekle ayırdım", "Geçmiş ile tarihin farkını söyledim", "Değişim ve sürekliliğe örnek verdim", "Takvimlerin kimlere ait olduğunu söyledim", "Çağları başlangıç olaylarıyla sıraladım"],
    sorular: [
      S(1, "Aşağıdakilerden hangisi olaydır?", ["Hicret", "İslamiyet'in yayılışı", "Sanayileşme", "Şehirleşme"], "Hicret belli bir zamanda yaşanan özel bir gelişmedir."),
      S(1, "Aşağıdakilerden hangisi olgudur?", ["Sanayi Devrimi", "İstanbul'un 1453'te fethi", "Mohaç Meydan Savaşı", "Büyük Taarruz'un başlaması"], "Sanayi Devrimi uzun bir süreçtir."),
      S(1, "Bugüne göre geride kalan zamana ne denir?", ["Geçmiş", "Kanıt", "Yöntem", "Takvim"], "Geçmiş, tarihin ham maddesidir."),
      S(1, "İlk ay takvimini hazırlayan uygarlık hangisidir?", ["Sümerler", "Eski Mısırlılar", "Romalılar", "Hititler"], "Sümer ay takvimi 354 günlüktür."),
      S(1, "İlk güneş takvimini kullananlar kimlerdir?", ["Eski Mısırlılar", "Sümerler", "Asurlular", "Fenikeliler"], "Güneş takvimi Eski Mısır'da kullanılmıştır."),
      S(1, "İlk Çağ hangi gelişmeyle başlatılır?", ["Yazının icadı", "İstanbul'un Fethi", "Fransız İhtilali", "Amerika'nın keşfi"], "Tarih devirleri yazıyla başlar."),
      K(1, "Yazı yaklaşık MÖ kaç yılında icat edildi?", ["3200"], "Yaklaşık MÖ 3200'de, Sümerler zamanında."),
      K(1, "İstanbul'un Fethi (1453) hangi yüzyıldadır? (sayı yazın)", ["15", "15.", "15. yüzyıl", "XV"], "14 + 1 = 15."),
      S(2, "Tarihçinin sorusuna cevap veren, kaynaklardaki bilgiye ne denir?", ["Kanıt", "Olgu", "Kronoloji", "Süreklilik"], "Kaynaktaki cevap kanıttır."),
      S(2, "1582'de yapılan düzenlemeyle oluşan ve günümüzde kullandığımız takvim hangisidir?", ["Gregoryen (miladi) takvim", "Sümer ay takvimi", "Eski Mısır takvimi", "Jülyen takvimi"], "Papa XIII. Gregorius dönemindeki düzenlemedir."),
      S(2, "Aşağıdakilerden hangisi süreklilik örneğidir?", ["Gemiler değişse de denizde yük taşınmaya devam etmesi", "Yelkenli yerine buharlı geminin geçmesi", "Analog yerine dijital fotoğrafın geçmesi", "Mektup yerine e-postanın geçmesi"], "Süreklilik, devam eden yöndür."),
      S(2, "Avrupa merkezli çağ sınıflandırmasının nedeni hangisidir?", ["Avrupalı tarihçilerin kendi coğrafyalarını merkez görmesi", "Yazının Avrupa'da icat edilmesi", "Takvimin yalnızca Avrupa'da kullanılması", "Başka kıtalarda hiç olay yaşanmaması"], "Sınıflandırmada Avrupa'daki gelişmeler esas alınmıştır."),
      S(2, "Orta Çağ'ın bitişi ve Yeni Çağ'ın başlangıcı olarak en çok hangi olay gösterilir?", ["İstanbul'un Fethi", "Fransız İhtilali", "Malazgirt Savaşı", "I. Dünya Savaşı"], "1453 (bazılarına göre 1492)."),
      S(2, "Yeni Çağ'ı bitirip Yakın Çağ'ı başlatan olay hangisidir?", ["Fransız İhtilali", "İstanbul'un Fethi", "Batı Roma'nın yıkılışı", "Yazının icadı"], "1789 Fransız İhtilali."),
      S(2, "Aşağıdaki MÖ tarihlerinden hangisi en eskidir?", ["MÖ 3200", "MÖ 1700", "MÖ 1200", "MÖ 700"], "MÖ'de sayı büyüdükçe tarih eskidir."),
      S(2, "Bir savaşın hemen başlamasına yol açan, açıkça görülen nedene ne denir?", ["Tetikleyici neden", "Arka plan nedeni", "Süreklilik", "Tarihsel olgu"], "Tetikleyici ya da hızlandırıcı neden."),
      K(2, "Sümer ay takvimine göre bir yıl kaç gündür?", ["354"], "12 ay, 354 gün."),
      K(2, "Olayları zaman sırasına dizmeye ve tarihlendirmeye ne denir?", ["kronoloji"], "Kronoloji."),
      K(2, "Yazının icadından önceki döneme “tarih …” denir. Boşluğa ne gelir?", ["öncesi"], "Tarih öncesi (prehistorya)."),
      S(2, "“Tarih, geçmişin bugünde yapılan anlatımıdır.” sözüne göre hangisi doğrudur?", ["Geçmiş ile tarih aynı şey değildir", "Tarih yalnızca gelecekle ilgilidir", "Geçmiş her gün yeniden yaşanır", "Anlatım için iz gerekmez"], "Geçmiş yaşanandır, tarih onun anlatımıdır."),
      S(3, "“28 Haziran 1914 suikastı I. Dünya Savaşı'nı başlattı.” cümlesi hangi kavramla en çok ilgilidir?", ["Neden-sonuç", "Süreklilik", "Takvim", "Olgu ile olay farkı"], "Bir olayın başka bir sonuca yol açması anlatılıyor."),
      S(3, "Hangi eşleştirmede birinci olay, ikinci olgudur?", ["Watt'ın buhar makinesi – Sanayi Devrimi", "Sanayi Devrimi – Watt'ın buhar makinesi", "İslamiyet'in yayılışı – Hicret", "Şehirleşme – Mohaç Savaşı"], "Önce somut olay, sonra genel süreç verilmiştir."),
      S(3, "“Eskiden yün iğ ile eğirilirdi, bugün makinelerle iplik üretiliyor.” cümlesi öncelikle hangisini vurgular?", ["Değişim ve süreklilik", "Takvim türleri", "Tetikleyici neden", "Avrupa merkezli çağlar"], "Araç değişmiş, iplik üretimi sürmüştür."),
      S(3, "Aşağıdakilerden hangisi Orta Çağ'da yaşanmıştır?", ["Malazgirt Meydan Muharebesi (1071)", "Mohaç Meydan Savaşı (1526)", "Fransız İhtilali (1789)", "Büyük Taarruz (1922)"], "1071, 476 ile 1453 arasındadır."),
      S(3, "MÖ 100 yılında doğup MÖ 40 yılında ölen biri kaç yıl yaşamıştır?", ["60", "140", "40", "100"], "MÖ'de yıllar geriye sayılır: 100 − 40 = 60."),
      K(3, "1071 yılı hangi yüzyıldadır? (sayı yazın)", ["11", "11.", "11. yüzyıl", "XI"], "10 + 1 = 11."),
      K(3, "Gregoryen takvim hangi yıl oluşturuldu?", ["1582"], "1582."),
      S(3, "Tarihsel bilgiyi sınırlayanlar arasında hangisi gösterilemez?", ["Kitabın sayfa rengi", "Tarihçinin bakış açısı", "Belgelerin niteliği", "Belgelerin sayısı"], "Bilgi; bakış açısı ile belgelerin niteliği ve niceliğiyle sınırlıdır.")
    ],
    acik: [
      A("Olay ile olgu arasındaki farkı birer örnekle açıklayınız.", ["Olay somut, özel, zamanı belli", "Olgu soyut, genel, süreç", "Her birine doğru örnek"]),
      A("Geçmiş ile tarih arasındaki fark nedir?", ["Geçmiş yaşanıp biten her şeydir", "Tarih kanıtlarla yapılan seçilmiş anlatımdır", "Tarihçinin yorumu vardır"]),
      A("Kendi yaşamından bir değişim ve süreklilik örneği veriniz.", ["Değişen yönü söyledim", "Süren yönü söyledim", "İkisinin birlikte olabildiğini belirttim"]),
      A("Tarihin Avrupa merkezli çağlara bölünmesi hangi sorunu doğurabilir?", ["Sınırlar Avrupa'daki olaylara göre belirlenmiştir", "Başka toplumların dönüm noktaları göz ardı edilebilir", "Her toplum için aynı anlamı taşımaz"])
    ],
    uret: n => uret("t3", bankaUreticileri("Tarihin temel kavramları", T3D).concat(eslesmeUreticileri([
      ["Kanıt", "Tarihçinin sorusuna cevap veren kaynaktaki bilgi"],
      ["Olay", "Belli zamanda yaşanan somut ve özel gelişme"],
      ["Olgu", "Genel, soyut ve süreç bildiren durum"],
      ["Kronoloji", "Olayları zaman sırasına göre tarihlendirme"],
      ["Geçmiş", "Bugüne göre geride kalan zaman"],
      ["Yöntem", "Araştırmada izlenen bilimsel yol"],
      ["Süreklilik", "Zaman geçse de devam eden durum"],
      ["Takvim", "Zamanı yıl, ay ve günlere bölme yöntemi"],
      ["Çağ", "Kendine özgü özelliği olan zaman parçası"],
      ["Yüzyıl", "Yüz yıllık zaman dilimi"],
      ["Tarih öncesi", "Yazılı kaynakların olmadığı dönem"]
    ]), [
      // kronoloji sıralama
      () => { const d = karis(OLAYLAR).slice(0, 4).sort((a, b) => a[1] - b[1]), yeni = tam(0, 1), dogru = yeni ? d[3] : d[0];
        return S(2, `Aşağıdakilerden hangisi ${yeni ? "en son" : "en önce"} gerçekleşmiştir?`, [dogru[0], ...d.filter(x => x !== dogru).map(x => x[0])], d.map(x => `${x[0]} (${x[1]})`).join(" → ")); },
      () => { const d = karis(OLAYLAR).slice(0, 3), yaz = l => l.map(x => x[0]).join(" → "), sirali = d.slice().sort((a, b) => a[1] - b[1]), dogru = yaz(sirali), y = new Set();
        while (y.size < 3) { const t = yaz(karis(d)); if (t !== dogru) y.add(t); }
        return S(3, "Hangi seçenekte olaylar eskiden yeniye doğru sıralanmıştır?", [dogru, ...y], sirali.map(x => `${x[0]} (${x[1]})`).join(" → ")); },
      // yüzyıl (sonu 00 olmayan yıllar)
      () => { const y = tam(5, 20) * 100 + tam(1, 99), yy = Math.floor(y / 100) + 1; return K(2, `${y} yılı hangi yüzyıldadır? (sayı yazın)`, [String(yy), yy + ".", yy + ". yüzyıl"], `${Math.floor(y / 100)} + 1 = ${yy}. yüzyıl.`); },
      // çağ
      () => { const o = sec(OLAYLAR.filter(x => x[1] !== 1453 && x[1] !== 1789)), c = cagAdi(o[1]); return S(2, `${o[0]} (${o[1]}) hangi çağda yaşanmıştır?`, [c, ...CAGLAR.filter(x => x !== c)], `${o[1]} yılı ${c} içindedir. Sınırlar: 476, 1453, 1789.`); }
    ]), n),
    kartlar: [["Sorumuza cevap veren kaynak bilgisi", "kanıt"], ["Somut, özel, zamanı belli gelişme", "olay"], ["Genel süreç bildiren durum", "olgu"], ["Olayları zaman sırasına dizen bilgi alanı", "kronoloji"], ["İlk ay takvimini yapanlar", "Sümerler"], ["İlk güneş takvimini kullananlar", "Eski Mısırlılar"], ["Gregoryen takvimin yılı", "1582"], ["İlk Çağ'ı başlatan gelişme", "yazının icadı"], ["Orta Çağ'ı başlatan olay", "Batı Roma'nın yıkılışı"], ["Yeni Çağ'ı başlatan olay", "İstanbul'un Fethi"], ["Yakın Çağ'ı başlatan olay", "Fransız İhtilali"], ["Yazıdan önceki dönem", "tarih öncesi"], ["Sümer ay yılının gün sayısı", "354"]]
  };

  // =====================================================================
  // t4 · Kaynaklar ve tarihe yardımcı bilimler
  // =====================================================================
  const BILIMLER = [
    ["Arkeoloji", "Toprak ya da su altındaki eski uygarlık kalıntılarını inceler"],
    ["Sosyoloji", "Toplumları ve toplumsal olayların neden ve etkilerini inceler"],
    ["Diplomatik", "Resmî belgeleri şekil ve içerik yönünden inceler"],
    ["Heraldik", "Resmî belgelerdeki mühür, arma ve özel işaretleri inceler"],
    ["Coğrafya", "Yeryüzünü fiziki, ekonomik, beşerî ve siyasi yönlerden inceler"],
    ["Paleografi", "Geçmişte kullanılan yazı çeşitlerini ve özelliklerini inceler"],
    ["Epigrafi", "Kitabeleri ve üzerlerindeki yazıları inceler"],
    ["Etnografya", "Toplumların yaşayış biçimini, örf ve âdetlerini inceler"],
    ["Antropoloji", "İnsanı biyolojik ve kültürel yönleriyle inceler"],
    ["Filoloji", "Geçmişte ve bugün konuşulan dilleri ve gelişimlerini inceler"],
    ["Nümismatik", "Eski para ve madalyaları inceler"],
    ["Kimya", "Maddenin yapısını inceler; karbon-14 ile yaş belirlemeye yardım eder"],
    ["Kronoloji", "Olayları tarihlendirip sıralar"]
  ];
  const KAYNAKLAR = [
    ["Oğuz Kağan Destanı", "Sözlü"], ["Dede Korkut Hikâyeleri", "Sözlü"], ["Manas Destanı", "Sözlü"], ["Satuk Buğra Han Menkıbesi", "Sözlü"],
    ["Kil tablet", "Yazılı"], ["Kitabe", "Yazılı"], ["Ferman", "Yazılı"], ["Mektup", "Yazılı"], ["Gazete", "Yazılı"],
    ["Fotoğraf", "Sesli ve görüntülü"], ["Belgesel", "Sesli ve görüntülü"], ["Ses kaydı", "Sesli ve görüntülü"], ["Film", "Sesli ve görüntülü"],
    ["Savaşta kullanılmış kılıç", "Eşya ve nesne"], ["Eski bir süs eşyası", "Eşya ve nesne"], ["Kazıda bulunan çanak çömlek", "Eşya ve nesne"]
  ];
  const TURLER = ["Sözlü", "Yazılı", "Sesli ve görüntülü", "Eşya ve nesne"];

  const T4D = {
    d: [
      ["Birinci elden kaynaklar olayın yaşandığı dönemde ya da hemen sonrasında oluşur.", "Döneme ait özgün kaynaklardır."],
      ["İkinci elden kaynaklar sonradan, birinci elden kaynaklara dayanılarak hazırlanır.", "Örnek: bugün yazılan bir tarih kitabı."],
      ["Destan ve menkıbeler sözlü kaynaklar arasında sayılır.", "Ağızdan ağıza aktarılmışlardır."],
      ["Kitabeler yazılı kaynaklardandır.", "Üzerlerindeki yazıları epigrafi inceler."],
      ["Arkeolojik buluntular eşya ve nesne türünden kaynaklardır.", "Maddi kalıntılardır."],
      ["Yazılı belgelere yansımayan birçok bilgiye arkeolojiyle ulaşılabilir.", "Maddi kalıntılar somut veri sunar."],
      ["Fotoğraf, resim ve minyatürler tarih kaynağı olabilir.", "Görsel kaynaklardır."],
      ["Tarihsel araştırmalarda farklı bilim dallarından yararlanılır.", "Her kaynak türü ayrı uzmanlık ister."]
    ],
    y: [
      ["Yıllar sonra yazılan araştırma kitabı birinci elden kaynaktır.", "İkinci elden kaynaktır."],
      ["Nümismatik mühür ve armaları inceler.", "Mühür ve arma heraldiğin, eski para nümismatiğin konusudur."],
      ["Paleografi eski paraları inceler.", "Paleografi eski yazı çeşitlerini inceler."],
      ["Destanlar eşya ve nesne türünden kaynaklardır.", "Destanlar sözlü kaynaktır."],
      ["Tarih araştırmasında yalnızca yazılı belgeler kullanılabilir.", "Sözlü, görsel kaynaklar ve eşyalar da kullanılır."],
      ["Diplomatik eski paraları ve madalyaları inceler.", "Diplomatik resmî belgeleri, nümismatik para ve madalyaları inceler."],
      ["Karbon-14 yöntemi eski dilleri okumaya yarar.", "Karbon-14 buluntuların yaşını belirlemeye yarar."],
      ["Antropoloji yalnızca kitabelerdeki yazıları inceler.", "Antropoloji insanı inceler; kitabeler epigrafinin konusudur."]
    ]
  };

  const t4 = {
    id: "t4", ad: "Tarihin Kaynakları ve Yardımcı Bilimler", sayfa: "38-39",
    anlatim: `
<h3>Kaynak nedir?</h3>
<p>Olaylar yaşanırken geride izler bırakır. Bu izleri taşıyan her şey <b>tarihin kaynağıdır</b>: tablet, mektup, destan, fotoğraf, kılıç, yapı…</p>
<h3>1) Zamanına göre: birinci ve ikinci elden</h3>
${tablo(["", "Birinci elden", "İkinci elden"], [
  ["Ne zaman?", "Olayın döneminde ya da hemen sonrasında", "Çok daha sonra"],
  ["Nasıl?", "Özgün kaynak", "Birinci elden kaynaklara dayanır"],
  ["Örnek", "Ferman, döneme ait mektup, sikke", "Bugün yazılmış tarih kitabı"]
])}
<h3>2) Türüne göre</h3>
${tablo(["Tür", "Örnekler"], [
  ["<b>Sözlü</b>", "Efsane, destan (Oğuz Kağan, Manas, Gılgamış, İlyada, Ramayana), menkıbe (Satuk Buğra Han), Dede Korkut Hikâyeleri"],
  ["<b>Yazılı</b>", "Kil tablet, kitabe, kronik (yıllık), ferman, berat, arşiv belgesi, para, kitap, mektup, gazete"],
  ["<b>Sesli ve görüntülü</b>", "Resim, fotoğraf, film, video ve ses kaydı, belgesel, harita"],
  ["<b>Eşya ve nesne</b>", "Arkeolojik kalıntılar, silahlar, süs eşyaları"]
])}
<h3>Tarihe yardımcı bilimler</h3>
<p>Tarihçi her şeyi tek başına çözemez; eski bir yazıyı okumak, paranın dönemini bulmak ya da kemiğin yaşını ölçmek için başka bilimlerden yardım alır.</p>
${tablo(["Bilim", "Ne inceler?", "Aklında tut"], [
  ["<b>Arkeoloji</b>", "Toprak/su altındaki eski kalıntılar", "kazı"],
  ["<b>Coğrafya</b>", "Yeryüzü (fiziki, beşerî, ekonomik, siyasi)", "olay <i>nerede?</i>"],
  ["<b>Kronoloji</b>", "Olayların tarihi ve sırası", "<i>ne zaman?</i>"],
  ["<b>Paleografi</b>", "Eski yazı çeşitleri", "eski yazıyı okuma"],
  ["<b>Epigrafi</b>", "Kitabeler", "taştaki yazı"],
  ["<b>Filoloji</b>", "Diller ve gelişimi", "dil"],
  ["<b>Diplomatik</b>", "Resmî belgelerin şekli ve içeriği", "belge"],
  ["<b>Heraldik</b>", "Mühür, arma, özel işaretler", "arma"],
  ["<b>Nümismatik</b>", "Eski para ve madalya", "para"],
  ["<b>Antropoloji</b>", "İnsanın fiziki ve kültürel yönü", "insan"],
  ["<b>Etnografya</b>", "Yaşayış, örf ve âdetler", "gelenek"],
  ["<b>Sosyoloji</b>", "Toplum ve toplumsal olaylar", "toplum"],
  ["<b>Kimya</b>", "Maddenin yapısı; <b>karbon-14</b>", "yaş tayini"]
])}
${ornek("Kültepe tableti", "<p>Kültepe-Kaniş'te (Kayseri) Asurlu tüccarların çivi yazılı, mühürlü kil tabletleri bulunmuştur. Bunları incelerken: kazı → <b>arkeoloji</b>, eski yazı → <b>paleografi</b>, dil → <b>filoloji</b>, mühür → <b>heraldik</b>, yer → <b>coğrafya</b>.</p>")}
<h3>Yalnızca yazılı belge yeter mi?</h3>
<p>Hayır. Arşiv belgeleri her şeyi anlatmayabilir. Yıkıntılar ve maddi kalıntılar yazıya hiç geçmemiş noktaları aydınlatabilir. Tarihçi <b>farklı kaynakları karşılaştırır</b>.</p>
${hatirla("Kaynak ve kanıt", "Kaynak izi taşıyan şeydir; o kaynaktan sorumuza aldığımız cevap kanıttır.")}
${karistirma(["<b>Paleografi</b> = eski yazı · <b>Epigrafi</b> = kitabe · <b>Filoloji</b> = dil.", "<b>Diplomatik</b> = belge · <b>Heraldik</b> = mühür, arma · <b>Nümismatik</b> = para.", "<b>Antropoloji</b> = insan · <b>Etnografya</b> = örf ve âdet · <b>Sosyoloji</b> = toplum."])}
${ozet(["Birinci el: dönemin kendisinden. İkinci el: sonradan.", "Türler: sözlü, yazılı, sesli-görüntülü, eşya-nesne.", "Yardımcı bilimler tarihçinin uzman arkadaşlarıdır."])}`,
    basit: `<p>Dedenin gençliğini araştırıyorsun: onun o yıllarda yazdığı mektup <b>birinci elden</b>, senin yıllar sonra bunlara bakıp yazdığın ödev <b>ikinci elden</b> kaynaktır.</p>
<p>Dedenin anlattığı hikâye <b>sözlü</b>, mektup <b>yazılı</b>, fotoğraf <b>görüntülü</b>, cep saati <b>eşya</b> kaynağıdır.</p>
<p>Yardımcı bilimler doktorun uzmanları gibidir: paraya <b>nümismatik</b>, taştaki yazıya <b>epigrafi</b>, kazıya <b>arkeoloji</b> bakar.</p>`,
    maddeler: ["Birinci ve ikinci elden kaynağı örnekle ayırdım", "Dört kaynak türünü örnekleriyle saydım", "En az altı yardımcı bilimi görevleriyle söyledim", "Paleografi, epigrafi, filolojiyi ayırdım", "Farklı kaynak kullanmanın nedenini açıkladım"],
    sorular: [
      S(1, "Eski para ve madalyaları inceleyen bilim hangisidir?", ["Nümismatik", "Heraldik", "Epigrafi", "Etnografya"], "Nümismatik = para bilimi."),
      S(1, "Toprak ya da su altındaki eski kalıntıları inceleyen bilim hangisidir?", ["Arkeoloji", "Sosyoloji", "Filoloji", "Diplomatik"], "Arkeoloji kazılarla çalışır."),
      S(1, "Kitabeler üzerindeki yazıları inceleyen bilim hangisidir?", ["Epigrafi", "Nümismatik", "Antropoloji", "Coğrafya"], "Epigrafi kitabe bilimidir."),
      S(1, "Aşağıdakilerden hangisi sözlü kaynaktır?", ["Manas Destanı", "Kil tablet", "Fotoğraf", "Kılıç"], "Destanlar sözlü kaynaktır."),
      S(1, "Aşağıdakilerden hangisi yazılı kaynaktır?", ["Ferman", "Efsane", "Süs eşyası", "Ses kaydı"], "Ferman yazılı resmî belgedir."),
      S(1, "Olayın yaşandığı dönemde oluşturulan özgün kaynaklara ne denir?", ["Birinci elden kaynak", "İkinci elden kaynak", "Dijital veri", "Kronoloji"], "Döneme ait kaynaklar birinci eldendir."),
      K(1, "Eski yazı çeşitlerini inceleyen bilim hangisidir?", ["paleografi"], "Paleografi."),
      K(1, "Buluntuların yaşını belirlemede kullanılan yöntem karbon kaçtır? (sayı)", ["14", "karbon14", "karbon 14", "c14"], "Karbon-14."),
      S(2, "Bir tarihçi resmî bir belgenin şeklini ve içeriğini inceliyor. Hangi bilimden yararlanır?", ["Diplomatik", "Nümismatik", "Etnografya", "Arkeoloji"], "Diplomatik resmî belge bilimidir."),
      S(2, "Bir belgedeki mühür ve armayı inceleyen bilim hangisidir?", ["Heraldik", "Epigrafi", "Kronoloji", "Sosyoloji"], "Heraldik mühür ve armaları inceler."),
      S(2, "Bir köyün düğün gelenekleri ve yaşayış biçimini araştıran bilim hangisidir?", ["Etnografya", "Paleografi", "Kimya", "Diplomatik"], "Etnografya örf ve âdetleri inceler."),
      S(2, "Kazıda çıkan insan iskeletlerini biyolojik yönden inceleyen bilim hangisidir?", ["Antropoloji", "Filoloji", "Heraldik", "Nümismatik"], "Antropoloji insanı inceler."),
      S(2, "Aşağıdakilerden hangisi ikinci elden kaynaktır?", ["Günümüz tarihçisinin Kadeş Savaşı üzerine yazdığı kitap", "Kadeş Savaşı'nı gösteren dönemin rölyefi", "Asurlu tüccarın yazdığı tablet", "Gertrude Bell'in babasına yazdığı mektup"], "Diğerleri kendi döneminde üretilmiştir."),
      S(2, "Aşağıdakilerden hangisi eşya ve nesne türünden kaynaktır?", ["Kazıda bulunan pişmiş toprak oyuncak", "Dede Korkut Hikâyeleri", "Gazete haberi", "Belgesel"], "Oyuncak maddi bir nesnedir."),
      S(2, "Geçmişte ve bugün konuşulan dillerin gelişimini inceleyen bilim hangisidir?", ["Filoloji", "Paleografi", "Coğrafya", "Antropoloji"], "Filoloji dil bilimidir."),
      S(2, "Bir savaşın yapıldığı arazinin yer şekillerini anlamak isteyen tarihçi neye başvurur?", ["Coğrafya", "Heraldik", "Nümismatik", "Filoloji"], "Coğrafya yeryüzünü inceler."),
      S(2, "Aşağıdaki eşleştirmelerden hangisi yanlıştır?", ["Nümismatik – kitabeler", "Heraldik – armalar", "Arkeoloji – kalıntılar", "Sosyoloji – toplum"], "Kitabeleri epigrafi inceler."),
      K(2, "Toplumları ve toplumsal olayların neden ve etkilerini inceleyen bilim hangisidir?", ["sosyoloji"], "Sosyoloji."),
      K(2, "Olayları tarihlendirip sıralayan bilim hangisidir?", ["kronoloji"], "Kronoloji."),
      S(2, "Arifî Çelebi'nin Süleymanname adlı eserindeki cülus (tahta çıkış) töreni minyatürü tarihçi için ne olabilir?", ["Görsel bir kaynak", "Sözlü bir kaynak", "Bir yardımcı bilim", "Bir takvim"], "Minyatür görsel kaynaktır."),
      S(3, "Kil tablete yazılmış eski bir dildeki mektubu okuyup anlamak için en gerekli ikili hangisidir?", ["Paleografi ve filoloji", "Nümismatik ve heraldik", "Etnografya ve coğrafya", "Sosyoloji ve kimya"], "Yazı için paleografi, dil için filoloji."),
      S(3, "Bir kazıda eski paralar, taş kitabe ve insan kemikleri bulunuyor. Sırasıyla hangi bilimler inceler?", ["Nümismatik – epigrafi – antropoloji", "Heraldik – filoloji – etnografya", "Diplomatik – paleografi – sosyoloji", "Epigrafi – nümismatik – coğrafya"], "Para: nümismatik; kitabe: epigrafi; kemik: antropoloji."),
      S(3, "“Osmanlı tarihini yalnız resmî belgelerle anlamak zordur; arkeoloji de kullanılmalıdır.” görüşünün gerekçesi hangisidir?", ["Maddi kalıntılar yazıya geçmemiş bilgiler sunabilir", "Arşiv belgelerinin tamamı sahtedir", "Arkeoloji yazılı belgeleri yok eder", "Kazılar kaynak sayılmaz"], "Farklı kaynaklar birbirini tamamlar."),
      S(3, "Vinland Haritası'nın sahte olduğunun anlaşılmasında hangisi etkili olmuştur?", ["Mürekkep ve parşömenin bilimsel analizleri", "Halk arasındaki söylentiler", "Bir destandaki anlatım", "Haritanın renginin beğenilmemesi"], "Parşömen eski, mürekkep ise 20. yüzyıl başına ait çıktı."),
      S(3, "Fotoğrafçılık icat edilmeden önceki bir olay için hangisi birinci elden görsel kaynak olabilir?", ["O dönemde yapılmış bir rölyef", "Bugün çizilen temsilî resim", "Günümüzde çekilen bir film", "Ders kitabındaki şema"], "Döneme ait olan rölyeftir."),
      S(3, "Aşağıdakilerin hangisinde iki kaynak da aynı türdedir?", ["Ferman – berat", "Destan – kitabe", "Fotoğraf – kılıç", "Mektup – efsane"], "Ferman ve berat yazılı kaynaktır."),
      K(3, "Ebu Simbel Tapınağı'ndaki rölyefte II. Ramses kendini kazanan gibi gösterir. Kadeş Savaşı hangi devletle Mısır arasında yapılmıştır?", ["hititler", "hitit", "hitit imparatorluğu", "hitit devleti"], "Hititler ile Mısır."),
      K(3, "Resmî belgelerdeki mühür ve armaları inceleyen bilim hangisidir?", ["heraldik"], "Heraldik.")
    ],
    acik: [
      A("Birinci elden ve ikinci elden kaynakları karşılaştırıp örnek veriniz.", ["Birinci el: dönemin özgün kaynağı", "İkinci el: sonradan, birinci ellere dayanarak", "İkisine de örnek"]),
      A("Tarihçi neden farklı bilim dallarından yararlanır? İki örnek veriniz.", ["Her kaynak farklı uzmanlık ister", "Bilgiyi doğrulamayı sağlar", "İki bilim ve görevi"]),
      A("II. Ramses'in kendisini kazanan gösterdiği rölyef tek başına güvenilir mi?", ["Savaşta kesin üstünlük sağlanamamıştır", "Rölyef yaptıranın bakış açısını yansıtır, propaganda olabilir", "Hitit kaynakları gibi başka kaynaklarla karşılaştırılmalı"]),
      A("Ailenizin geçmişini araştırsanız hangi tür kaynakları kullanırdınız?", ["Sözlü kaynak", "Yazılı kaynak", "Görsel kaynak ya da eşya", "Karşılaştırma yapacağımı belirttim"])
    ],
    uret: n => uret("t4", bankaUreticileri("Kaynaklar ve yardımcı bilimler", T4D).concat(eslesmeUreticileri(BILIMLER), [
      () => { const k = sec(KAYNAKLAR); return S(1, `“${k[0]}” hangi tür kaynağa örnektir?`, [k[1], ...TURLER.filter(x => x !== k[1])], `${k[0]}: ${k[1].toLocaleLowerCase("tr")} kaynak.`); },
      () => { const t = sec(TURLER), d = sec(KAYNAKLAR.filter(x => x[1] === t)); return S(2, `Aşağıdakilerden hangisi “${t.toLocaleLowerCase("tr")}” türünden bir kaynaktır?`, [d[0], ...uc(KAYNAKLAR.filter(x => x[1] !== t)).map(x => x[0])], `${d[0]}: ${t.toLocaleLowerCase("tr")} kaynak.`); }
    ]), n),
    kartlar: [["Eski para ve madalya bilimi", "nümismatik"], ["Kitabe bilimi", "epigrafi"], ["Eski yazı bilimi", "paleografi"], ["Dil bilimi", "filoloji"], ["Resmî belge bilimi", "diplomatik"], ["Mühür ve arma bilimi", "heraldik"], ["Kazı bilimi", "arkeoloji"], ["İnsanı biyolojik ve kültürel yönden inceleyen", "antropoloji"], ["Örf ve âdetleri inceleyen", "etnografya"], ["Toplumu inceleyen", "sosyoloji"], ["Karbon-14 ile yaş tayinine yardım eden", "kimya"], ["Döneminde oluşan özgün kaynak", "birinci elden"], ["Sonradan hazırlanan kaynak", "ikinci elden"], ["Destan ve menkıbe hangi tür kaynak?", "sözlü"]]
  };

  // =====================================================================
  // t5 · Tarihsel bilginin üretim süreci
  // =====================================================================
  const ASAMALAR = ["Konu veya sorun belirleme", "Kaynaklardan bilgi toplama", "Kaynağı inceleme", "Kaynağı sorgulama", "Kaynağı yorumlama", "Kanıta dayalı ürün oluşturma"];

  const T5D = {
    d: [
      ["Araştırmanın ilk adımı konu ya da sorun belirlemektir.", "Sınırlar zaman, mekân ve içerik bakımından çizilir."],
      ["Toplanan bilgiler sınırlıysa farklı kaynaklara başvurulur.", "Yeterli bilgiye ulaşmak gerekir."],
      ["Kaynağı incelerken türü, yazarı ve tarihi belirlenir.", "Oluşum şekli ve bulunduğu yer de incelenir."],
      ["Kaynak sorgulanırken çelişki, ön yargı ve propaganda aranır.", "Geçerlilik ve güvenilirlik denetlenir."],
      ["Kaynaklar yorumlanırken dönemin şartları dikkate alınır.", "Bilgiler kendi bağlamında değerlendirilir."],
      ["Yararlanılan kaynaklara atıf yapılır ve kaynakça yazılır.", "Hem güvenilirliği artırır hem etik bir zorunluluktur."],
      ["Tarihçi nesnel davranmaya çalışmalıdır.", "Kanıtı çarpıtmamalı, görmezden gelmemelidir."],
      ["Delilsiz yaygın bilgiler sorgulanmadan kabul edilmemelidir.", "Kaynak ve kanıt aranır."]
    ],
    y: [
      ["Araştırmaya önce kitap yazılarak başlanır, konu sonra belirlenir.", "Önce konu ya da sorun belirlenir."],
      ["Tarihçi görüşüne uymayan belgeleri görmezden gelmelidir.", "Bu, etik dışıdır ve sonucu çarpıtır."],
      ["Kaynakça yazmak isteğe bağlıdır ve güvenilirlikle ilgisi yoktur.", "Kaynakça güvenilirliği artırır ve etik olarak zorunludur."],
      ["Genel ağda bulunan her bilgi sorgulanmadan kullanılabilir.", "Her kaynak güvenilirlik açısından sorgulanır."],
      ["Tek bir kaynak her zaman kesin sonuca ulaşmak için yeterlidir.", "Farklı kaynaklar karşılaştırılır."],
      ["Kaynaklar yorumlanırken dönemin şartları yok sayılmalıdır.", "Dönemin şartları göz önünde tutulur."],
      ["Kaynağı sorgulama, kaynağın kapağını ve rengini beğenme işidir.", "Sınırlılık, geçerlilik ve güvenilirlik sorgulanır."],
      ["Siyasi propaganda için hazırlanan yazılar sorgulanmadan kanıt sayılır.", "Propaganda amaçlı yazılar dikkatle sorgulanmalıdır."]
    ]
  };

  const t5 = {
    id: "t5", ad: "Tarihsel Bilginin Üretim Süreci", sayfa: "37, 40-49",
    anlatim: `
<p>Tarihçi bir <b>dedektif</b> gibidir: kim, ne, nerede, ne zaman, nasıl, neden diye sorar; ipuçlarını birleştirir ve sonuca <b>kanıtla</b> ulaşır. Bu iş rastgele değil, <b>aşama aşama</b> yapılır.</p>
${akis2("Tarihsel bilginin 6 aşaması", [["1. Konu veya sorun belirleme", "neyi, ne zamanı, nereyi?"], ["2. Kaynaklardan bilgi toplama", "kütüphane, arşiv, müze, genel ağ"], ["3. Kaynağı inceleme", "tür, yazar, tarih, yer"], ["4. Kaynağı sorgulama", "güvenilir mi? taraflı mı?"], ["5. Kaynağı yorumlama", "dönemin şartlarıyla anlamlandır"], ["6. Kanıta dayalı ürün", "makale, bildiri, kitap + kaynakça"]])}
<h3>1. Konu veya sorun belirleme</h3>
<p>Araştırılacak problem seçilir; zaman, mekân ve içerik bakımından sorularla sınırlandırılır. Örnek: “Oyunlar” çok geniş; “Eski Yunan ve Roma'da çocuklar ne oynardı?” sınırlı bir konudur.</p>
<h3>2. Kaynaklardan bilgi toplama</h3>
<p>Kaynaklar taranır: kütüphaneler, arşivler, müzeler, tarihî mekânlar, genel ağ siteleri. Bilgiler sınıflandırılır ve eleştirel gözle ele alınır. Yetmezse <b>başka kaynaklara</b> gidilir.</p>
<h3>3. Kaynağı inceleme</h3>
<p>Kaynağın <b>kimliği</b> çıkarılır: türü ne, kim yazdı, ne zaman ve nasıl oluştu, nerede bulunuyor, dijital kimliği/genel ağ adresi ne?</p>
<h3>4. Kaynağı sorgulama</h3>
<p>Çelişki, tutarsızlık, belirsizlik, boşluk, <b>propaganda</b>, ön yargı ya da yönlendirme var mı? Kaynak <b>sınırlılık, geçerlilik ve güvenilirlik</b> açısından sorgulanır. Farklı bakış açıları karşılaştırılır.</p>
<h3>5. Kaynağı yorumlama</h3>
<p>Ana fikir, kişiler, yer ve zaman belirlenir. Kanıtlar <b>o dönemin şartları</b> göz önünde tutularak eleştirel biçimde yorumlanır.</p>
<h3>6. Kanıta dayalı ürün oluşturma</h3>
<p>Bilgiler birleştirilip <b>özgün</b> bir eser yazılır. Kullanılan kaynaklara <b>atıf</b> yapılır ve sonunda <b>kaynakça</b> verilir.</p>
${ornek("Vinland Haritası", "<p>1959'da Yale Üniversitesine bağışlanan harita, uzun süre Kuzey Amerika kıyısını gösteren çok eski bir Avrupa haritası sanıldı. Uzmanlar şüphelendi (Grönland fazla doğru çizilmişti). Testler: parşömen 15. yüzyıldan, ama mürekkep <b>20. yüzyıl başından</b>. Sonuç: harita sahte!</p><p><b>Ders:</b> Kaynağı sorgulamadan kullanma.</p>")}
<h3>Tarihçinin etik (ahlaki) ilkeleri</h3>
<ul>
<li><b>Nesnellik:</b> İsteğine göre değil, kanıta göre yaz.</li>
<li><b>Dürüstlük:</b> Çarpıtma, algı oluşturma, yönlendirme, görmezden gelme yok.</li>
<li><b>Atıf ve kaynakça:</b> Başkasının emeğini kendinin gibi gösterme.</li>
<li><b>Sorgulama:</b> “Herkes böyle diyor” kanıt değildir.</li>
</ul>
<p>Kitaptaki örnek: “Matbaa 90 bin hattat yüzünden geç geldi” anlatısını bir tarihçi, İstanbul'da o kadar hattat olmasının mümkün olmadığını ve “günah diye geciktirildi” iddiasının delili bulunmadığını söyleyerek sorgular.</p>
<h3>Yorum cümlesini fark etmek</h3>
<p>“Sultan 1162'de İstanbul'a gitti.” → bilgi. “<b>Bana göre</b> imparator barışı satın almış, demek <b>mümkün görünüyor</b>.” → tarihçinin <b>yorumu</b>.</p>
<h3>Kaynaktan çıkarım</h3>
<p>Bir mozaikte yapım tarihi yazmıyorsa tarihçi, resmedilen kişilerin yaşam ve tahta çıkış tarihlerine bakarak bir <b>tarih aralığı</b> çıkarabilir.</p>
${hatirla("Birinci ve ikinci elden", "Toplama aşamasında önce hangi kaynağın dönemin kendisinden olduğuna bak.")}
${karistirma(["<b>İnceleme</b> = kimlik kartı (kim, ne zaman, ne tür). <b>Sorgulama</b> = güven testi (taraflı mı, çelişkili mi). <b>Yorumlama</b> = anlamlandırma.", "<b>Atıf</b> metnin içinde kaynağı göstermek; <b>kaynakça</b> sondaki kaynak listesi."])}
${ozet(["Belirle → topla → incele → sorgula → yorumla → ürün oluştur.", "Güvenilirlik için karşılaştır.", "Etik: nesnel ol, çarpıtma, kaynak göster."])}
<p>Şifre: <b>Ko-To-İn-So-Yo-Ü</b> (Konu, Toplama, İnceleme, Sorgulama, Yorumlama, Ürün).</p>`,
    basit: `<p>Sınıfta kaybolan bir kalem kutusunu arıyorsun:</p>
<ol><li><b>Sorun:</b> Kutu nerede?</li><li><b>Topla:</b> Arkadaşlara sor, çantalara bak.</li><li><b>İncele:</b> Kim söyledi, ne zaman gördü?</li><li><b>Sorgula:</b> Doğru mu söylüyor, başkasıyla çelişiyor mu?</li><li><b>Yorumla:</b> İpuçları neyi gösteriyor?</li><li><b>Sonuç:</b> Kanıtlarınla anlat.</li></ol>
<p>Tarihçi de aynısını yapar; bir de “bunu kimden öğrendim” diye <b>kaynakça</b> yazar.</p>`,
    maddeler: ["Altı aşamayı sırayla saydım", "İnceleme ile sorgulamanın farkını anlattım", "Güvenilirliği nasıl anlayacağımı söyledim", "Kaynakça ve atfın önemini açıkladım", "En az iki etik ilke söyledim"],
    sorular: [
      S(1, "Tarihsel bilgi üretiminin ilk aşaması hangisidir?", ["Konu veya sorun belirleme", "Kaynağı yorumlama", "Kaynakça yazma", "Kaynağı sorgulama"], "Önce neyin araştırılacağı belirlenir."),
      S(1, "Sürecin son aşaması hangisidir?", ["Kanıta dayalı ürün oluşturma", "Kaynaklardan bilgi toplama", "Kaynağı inceleme", "Konu belirleme"], "Sonunda makale, bildiri, kitap gibi bir ürün çıkar."),
      S(1, "Tarihçiler, yaptıkları iş bakımından en çok kime benzetilebilir?", ["İpuçlarını birleştiren dedektife", "Hava tahmini yapan uzmana", "Makine tamir eden ustaya", "Bina çizen mimara"], "İkisi de soru sorar ve kanıtla sonuca ulaşır."),
      S(1, "Çalışmanın sonunda yararlanılan kaynakların listelendiği bölüme ne denir?", ["Kaynakça", "İçindekiler", "Önsöz", "Kronik"], "Kaynakça güvenilirliği artırır."),
      S(1, "Bilgi toplama sırasında aşağıdakilerden hangisini yapmak yanlıştır?", ["Delilsiz bir söylentiyi kesin doğru saymak", "Arşivleri taramak", "Kütüphanede araştırma yapmak", "Müzeleri incelemek"], "Söylenti sorgulanmadan doğru sayılmaz."),
      K(1, "Başkasının bilgisini kullanırken metinde kaynağını göstermeye ne yapmak denir?", ["atıf", "atıf yapmak"], "Atıf."),
      K(1, "Üretim süreci kaç temel aşamadan oluşur? (kitaptaki bilgi görseline göre)", ["6", "altı"], "Altı aşama."),
      S(2, "Bir tarihçi kaynağın yazarını, tarihini ve türünü belirliyor. Hangi aşamadadır?", ["Kaynağı inceleme", "Konu belirleme", "Kanıta dayalı ürün oluşturma", "Kaynağı yorumlama"], "Kaynağın temel unsurları inceleme aşamasında belirlenir."),
      S(2, "Bir tarihçi kaynakta propaganda ve ön yargı olup olmadığına bakıyor. Hangi aşamadadır?", ["Kaynağı sorgulama", "Kaynaklardan bilgi toplama", "Konu belirleme", "Kaynakça yazma"], "Güvenilirlik sorgulama aşamasında denetlenir."),
      S(2, "Kanıtları dönemin şartlarını göz önünde tutarak anlamlandırmak hangi aşamadır?", ["Kaynağı yorumlama", "Kaynağı inceleme", "Konu belirleme", "Bilgi toplama"], "Anlamlandırma yorumlamadır."),
      S(2, "Araştırmacı bulduğu bilgilerin yetersiz olduğunu görüyor. Ne yapmalıdır?", ["Başka kaynaklara başvurup yeniden bilgi toplamalı", "Boşlukları kafasından uydurmalı", "Sonucu istediği gibi yazmalı", "Kaynakçayı silmeli"], "Yeterli bilgiye ulaşana dek toplama sürer."),
      S(2, "Konuyu sınırlandırırken hangisi temel alınmaz?", ["Kitabın satış fiyatı", "Zaman", "Mekân", "İçerik"], "Sınırlar zaman, mekân ve içeriktir."),
      S(2, "Vinland Haritası örneği en çok hangisinin önemini gösterir?", ["Kaynağın sorgulanıp bilimsel olarak incelenmesinin", "Haritaların hiç kullanılmaması gerektiğinin", "Eski görünen her şeyin gerçek olduğunun", "Kaynakça yazmanın gereksiz olduğunun"], "Analizler haritanın sahte olduğunu gösterdi."),
      S(2, "Aşağıdakilerden hangisi tarihçinin yorumunu gösteren bir ifadedir?", ["“Bana göre imparator bu barışı bir bakıma satın almıştır.”", "“Sultan 1162 yılında İstanbul'a gitmiştir.”", "“Belge arşivde bulunmaktadır.”", "“Eserin ikinci baskısı yapılmıştır.”"], "“Bana göre” yorum bildirir."),
      S(2, "Bir yazar ikinci baskıda, daha önce ulaşamadığı yazma eserleri de inceliyor. Bunun en olası sonucu hangisidir?", ["Eksik ve yanlışların düzeltilmesi", "Bilginin güvenilirliğinin yok olması", "Kaynakça gereğinin kalkması", "Olayın yeniden yaşanması"], "Yeni kaynak, bilgiyi düzeltir ve zenginleştirir."),
      S(2, "Kaynakça yazmanın en önemli gerekçesi hangisidir?", ["Güvenilirlik ve bilimsel etik", "Sayfa sayısını artırmak", "Kitabı süslemek", "Konuyu değiştirmek"], "Kaynaklar denetlenebilir ve emek gözetilir."),
      K(2, "Kaynakta bir görüşü yaymak için yapılan taraflı anlatıma ne denir?", ["propaganda"], "Propaganda, sorgulama aşamasında aranır."),
      K(2, "Kaynağın türü, yazarı ve tarihinin belirlendiği aşama “kaynağı …” aşamasıdır. Boşluğa ne gelir?", ["inceleme"], "Kaynağı inceleme."),
      S(2, "Bir mozaikte yapım tarihi yazmıyor. Tarihçi ne yapabilir?", ["Resmedilen kişilerin tarihlerinden bir aralık çıkarabilir", "İstediği bir yılı seçebilir", "Mozaiği yok sayabilir", "Bugün yapıldığını kabul edebilir"], "Diğer bilgilerden çıkarım yapılır."),
      S(3, "I. Kaynakları karşılaştırma  II. Konu belirleme  III. Makale yazma  Bu işlerin doğru sırası hangisidir?", ["II – I – III", "I – II – III", "III – I – II", "II – III – I"], "Önce konu, sonra karşılaştırma, en son ürün."),
      S(3, "“Bu arşivde tasnif bitince yeni belgeler çıkabilir; İngiliz arşivinde çalışamadık.” diyen yazar neyi belirtmektedir?", ["Araştırmasının sınırlılığını", "Kaynakların tamamen sahte olduğunu", "Konunun önemsiz olduğunu", "Kaynakçaya gerek olmadığını"], "Ulaşılamayan kaynaklar çalışmayı sınırlar."),
      S(3, "Hititlerden önceki Anadolu için Asurlu tüccar tabletleri siyasi olaylardan yalnız yüzeysel söz ediyor. Hangisi söylenebilir?", ["Kaynaklar bu konuda sınırlıdır", "Kaynaklar arasında büyük savaş raporları vardır", "Siyasi tarih eksiksiz biliniyor", "Tabletler kaynak sayılmaz"], "Tüccarlar ancak işlerini etkileyince siyasetten söz etmiştir."),
      S(3, "Zeynep ve Ali, kaynaklarda birbiriyle çelişen bilgiler buluyor. En doğru adım hangisidir?", ["Kaynakları tarih, yazar ve güvenilirlik açısından karşılaştırıp sorgulamak", "Hoşlarına giden bilgiyi seçmek", "Araştırmayı bırakmak", "İki bilgiyi de sorgulamadan yazmak"], "Çelişki sorgulama ile çözülür."),
      S(3, "“Matbaa 90 bin hattat yüzünden gecikti.” iddiasını İstanbul'un nüfusuna ve elde kalan yazma sayısına bakarak sınayan tarihçi ne yapmıştır?", ["Bilgiyi mantık ve kanıtla sorgulamıştır", "Söylentiyi olduğu gibi aktarmıştır", "Takvim hesabı yapmıştır", "Propaganda üretmiştir"], "Yaygın anlatı eleştirel süzgeçten geçirilmiştir."),
      S(3, "Gertrude Bell hakkında yeni kitap yazan yazar önce eski çalışmaları inceleyip eksikleri belirliyor. Amacı ne olabilir?", ["Belgeye dayalı özgün bir çalışma yapmak", "Eski bilgileri aynen kopyalamak", "Kaynak kullanmamak", "Bir roman uydurmak"], "Bilimsel çalışma özgün ve belgeye dayalı olmalıdır."),
      S(3, "İbn Haldun'un nakledilen bilgilerle ilgili tutumu hangisidir?", ["Bilgiler eleştiri süzgecinden geçirilmelidir", "Duyulan her şey doğru kabul edilmelidir", "Tarihte neden aranmamalıdır", "Yalnızca olaylar art arda dizilmelidir"], "İbn Haldun nakledilenin gerçeğe uygunluğunu araştırmayı savunur."),
      K(3, "“Mukaddime” adlı eserin yazarı olan, nakledilen bilgileri eleştirmeyi savunan düşünür kimdir?", ["ibn haldun", "ibni haldun"], "İbn Haldun."),
      K(3, "Kaynağın sınırlılık, geçerlilik ve … açısından sorgulanması gerekir. Boşluğa ne gelir?", ["güvenilirlik"], "Güvenilirlik.")
    ],
    acik: [
      A("Tarihsel bilginin üretim aşamalarını sırayla yazıp her birini bir cümleyle açıklayınız.", ["Konu belirleme ve bilgi toplama", "İnceleme ve sorgulama", "Yorumlama", "Kanıta dayalı ürün ve kaynakça"]),
      A("Bir kaynağın güvenilir olup olmadığını nasıl sorgularsınız?", ["Kim, ne zaman, ne amaçla oluşturdu?", "Taraflılık, propaganda, çelişki var mı?", "Başka kaynaklarla karşılaştırma"]),
      A("Bilginin çarpıtılması ya da görmezden gelinmesi toplumlara ne zarar verir?", ["Yanlış algı ve ön yargı oluşur", "Toplumlar arasında anlaşmazlık artabilir", "Gerçek öğrenilemez ve bilime güven azalır"]),
      A("Tarihçinin uyması gereken üç etik ilke yazıp birini açıklayınız.", ["Nesnellik/tarafsızlık", "Dürüstlük: çarpıtmama", "Kaynak gösterme", "Birini örnekle açıkladım"])
    ],
    uret: n => uret("t5", bankaUreticileri("Tarihsel bilginin üretimi", T5D).concat(siraUreticileri("Tarihsel bilginin üretim süreci", ASAMALAR), [
      () => { const c = sec([
          ["Araştırmacı hangi dönemi ve bölgeyi çalışacağına karar veriyor.", 0], ["Araştırmacı merak ettiği problemi sorularla sınırlandırıyor.", 0],
          ["Araştırmacı arşiv, kütüphane ve müzeleri tarıyor.", 1], ["Araştırmacı konuyla ilgili kaynakları bulup bilgileri derliyor.", 1],
          ["Araştırmacı bir mektubun kim tarafından, ne zaman yazıldığını belirliyor.", 2], ["Araştırmacı elindeki kaynağın türünü ve bulunduğu yeri saptıyor.", 2],
          ["Araştırmacı bir gazetenin taraflı yazıp yazmadığını denetliyor.", 3], ["Araştırmacı iki belgedeki çelişkiyi ve güvenilirliği tartıyor.", 3],
          ["Araştırmacı kanıtları o dönemin şartlarına göre anlamlandırıyor.", 4], ["Araştırmacı belgedeki ana fikri eleştirel gözle açıklıyor.", 4],
          ["Araştırmacı bulgularını makale olarak yazıp kaynakça ekliyor.", 5], ["Araştırmacı ulaştığı sonuçları bir kitapta topluyor.", 5]]);
        return S(2, `“${c[0]}” Bu hangi aşamadır?`, [ASAMALAR[c[1]], ...uc(ASAMALAR.filter((x, i) => i !== c[1]))], `${c[1] + 1}. aşama: ${ASAMALAR[c[1]]}.`); }
    ]), n),
    kartlar: [["1. aşama", "konu veya sorun belirleme"], ["2. aşama", "kaynaklardan bilgi toplama"], ["3. aşama", "kaynağı inceleme"], ["4. aşama", "kaynağı sorgulama"], ["5. aşama", "kaynağı yorumlama"], ["6. aşama", "kanıta dayalı ürün oluşturma"], ["Sondaki kaynak listesi", "kaynakça"], ["Metin içinde kaynağı gösterme", "atıf"], ["Taraflı yayma amaçlı anlatım", "propaganda"], ["Sahte çıktığı anlaşılan harita", "Vinland Haritası"], ["Mukaddime'nin yazarı", "İbn Haldun"]]
  };

  // =====================================================================
  // t6 · Dijital dönüşüm
  // =====================================================================
  const DSUREC = ["Araştırma ve veri toplama", "Verileri dijitalleştirme", "Verileri düzenleme ve kataloglama", "Verileri analiz etme ve yorumlama", "Sonuçları paylaşma ve sunma"];

  const T6D = {
    d: [
      ["Dijitalleştirme, kaynaklara erişimi kolaylaştırmıştır.", "Belgelere uzaktan ulaşılabilir."],
      ["Taranarak bilgisayara aktarılan belge sonradan dijitalleştirilmiş kaynaktır.", "Aslı fiziksel ortamdadır."],
      ["Genel ağ siteleri ve çevrim içi forumlar doğuştan dijital kaynaklardır.", "İlk hâlleri dijitaldir."],
      ["Dijital tarih, geleneksel tarih yazımını tamamlar.", "Onun yerine geçen bir seçenek gibi görülmemelidir."],
      ["Yapay zekâ uygulamaları büyük veriyi incelemede araştırmacıya yardım edebilir.", "İş yükünü azaltabilir."],
      ["Dijital ortamda tarihçiler aynı metin üzerinde birlikte çalışabilir.", "Bulut tabanlı ortamlar buna imkân verir."],
      ["Coğrafi bilgi sistemleri verileri harita üzerinde göstermeye yarar.", "Kısaltması CBS'dir."],
      ["Dijital çalışmalarda da telif hakları ve etik kurallara uyulmalıdır.", "Kaynak gösterilir, özel bilgiler korunur."]
    ],
    y: [
      ["Taranmış bir Osmanlı belgesi doğuştan dijital kaynaktır.", "Sonradan dijitalleştirilmiş kaynaktır."],
      ["Dijital tarih, geleneksel tarih yazımını tamamen gereksiz kılmıştır.", "İki yöntem birbirini tamamlar."],
      ["Genel ağ kullanımı tarih araştırmalarını hiç etkilememiştir.", "1990'lardan itibaren önemli ölçüde etkilemiştir."],
      ["Dijital ortamdaki her eser kaynak göstermeden kullanılabilir.", "Telif ve etik kurallara uyulmalıdır."],
      ["Dijitalleştirme kaynaklara ulaşmayı zorlaştırmıştır.", "Ulaşmayı kolaylaştırmıştır."],
      ["Dijital tarihte veriler düzenlenmeden doğrudan sonuç yazılır.", "Veriler ayıklanır, kataloglanır, analiz edilir."],
      ["Meta veri, silinmesi gereken hatalı bilgilerin adıdır.", "Meta veri, verileri sınıflandırmaya yarayan ek bilgidir."],
      ["Yapay zekâ sayesinde tarihçinin değerlendirme yapmasına hiç gerek kalmamıştır.", "Sonuçların geçerliliği dikkatle değerlendirilmelidir."]
    ]
  };

  const t6 = {
    id: "t6", ad: "Tarihte Dijital Dönüşüm", sayfa: "50-59",
    anlatim: `
<p>Bilgi işlem teknolojisi tarihçiler için bir <b>dönüm noktası</b> oldu. <b>1990'larda</b> yaygınlaşan genel ağ sayesinde akademik bilgi daha çok kişiye ulaştı; kaynaklar dijitalleştikçe erişim kolaylaştı.</p>
<p>Fotoğraf bunu iyi anlatır: analog makineler ağır, çekim yavaş, saklama zordu; dijital fotoğrafta görüntü anında elde edilir.</p>
<h3>İki tür dijital kaynak</h3>
${tablo(["", "Doğuştan dijital", "Sonradan dijitalleştirilmiş"], [
  ["Anlamı", "İlk hâli dijital üretilmiş", "Kâğıt vb. aslı taranıp aktarılmış"],
  ["Örnek", "Web sitesi, forum, e-kitap, elektronik kayıt, dijital ses kaydı, konum verisi", "Taranmış arşiv belgesi, eski fotoğraf, basılı kitap"]
])}
<h3>Temel kavramlar</h3>
${tablo(["Kavram", "Basit anlamı"], [
  ["<b>Sayısallaştırma</b>", "Fiziksel belgeyi dijital biçime çevirme"],
  ["<b>Etiketleme</b>", "Veriye bulunabilsin diye kod/etiket ekleme"],
  ["<b>Meta veri</b>", "Veri hakkında bilgi: ad, yazar, konu, tarih…"],
  ["<b>Büyük veri</b>", "Elle incelenemeyecek kadar çok ve çeşitli veri"],
  ["<b>Veri madenciliği</b>", "Büyük veride gizli ilişki ve örüntüleri bulma"],
  ["<b>Veri analizi</b>", "Veriyi inceleyip anlam çıkarma"],
  ["<b>Yapılandırılmış veri</b>", "Tablo, alan gibi belli düzene sokulmuş veri"],
  ["<b>Yakın okuma</b>", "Az sayıda metni ayrıntılı, dikkatle okuma"],
  ["<b>Uzak okuma</b>", "Çok sayıda metni bilgisayarla topluca inceleme"],
  ["<b>Hiper metin</b>", "Birbirine bağlantılı yazı, görsel, video"],
  ["<b>Yapay zekâ</b>", "Bilgisayarın akıllı canlılara özgü görünen işleri yapabilmesi"]
])}
<h3>Dijital tarih çalışmasının 5 süreci</h3>
${akis2("Dijital tarih süreci (çay araştırması örneği)", [["1. Araştırma ve veri toplama", "konu: çayın yolculuğu"], ["2. Verileri dijitalleştirme", "tara; PDF, JPEG, TIFF"], ["3. Düzenleme ve kataloglama", "hatayı ayıkla, meta veri ekle"], ["4. Analiz ve yorumlama", "CBS ile çay haritası"], ["5. Paylaşma ve sunma", "harita, grafik, dergi, web"]])}
<h3>Geleneksel ve dijital tarih</h3>
${tablo(["", "Geleneksel", "Dijital"], [
  ["Veri", "Analog", "Doğuştan dijital ve taranmış"],
  ["Tarama", "Arşiv ve kütüphanede", "Çevrim içi"],
  ["Okuma", "Yakın okuma öne çıkar", "Uzak okuma da yapılır"],
  ["Yazma", "Çoğunlukla bireysel", "İş birlikli olabilir"],
  ["Metin", "Düz metin", "Hiper metin"]
])}
<p>Dijital tarih geleneksel tarihin <b>rakibi değil, tamamlayıcısıdır</b>.</p>
<h3>Örnek projeler</h3>
${tablo(["Proje", "Ne yapar?"], [
  ["<b>Kültür Envanteri</b>", "Türkiye ve Balkanlar'daki kültür varlıklarını haritada tanıtır (30.000'den fazla varlık)"],
  ["<b>Mektup Cumhuriyetinin Haritasını Çıkarmak</b>", "Stanford Üniversitesi; Avrupalı aydınların yazışma ağını görselleştirir"],
  ["<b>Francis Bacon'un Altı Derecesi</b>", "XVI-XVII. yüzyılda yaşamış kişiler arasındaki ilişki ağını gösterir"],
  ["<b>Enslaved.org</b>", "Köleleştirilen insanlar ve köle ticaretiyle ilgili arşiv kayıtlarını dijitalleştirir"]
])}
<h3>Güçlü yanlar ve dikkat edilecekler</h3>
<ul>
<li><b>Güçlü:</b> hızlı erişim, büyük veriyi inceleme, gizli ilişkileri görme, görselleştirme, iş birliği, yeni sorular.</li>
<li><b>Dikkat:</b> güvenilir olmayan siteler, hatalı veri, telif ve özel bilgi ihlali, çok büyük verinin iş yükü.</li>
</ul>
${hatirla("Kaynağı sorgulama", "Dijital kaynak da sorgulanır: kim hazırlamış, ne zaman, güvenilir mi? Kaynak gösterilir.")}
${karistirma(["<b>Taranmış</b> belge doğuştan dijital <b>değildir</b>.", "<b>Yakın okuma</b> az metin-ayrıntı; <b>uzak okuma</b> çok metin-genel görünüm.", "<b>Veri</b> incelenen şey; <b>meta veri</b> onun tanıtım bilgisi."])}
${ozet(["Kaynaklar: doğuştan dijital / sonradan dijitalleştirilmiş.", "Süreç: topla, dijitalleştir, düzenle, analiz et, paylaş.", "Dijital ve geleneksel tarih birbirini tamamlar."])}`,
    basit: `<p>Telefonunla çektiğin fotoğraf <b>doğuştan dijital</b>. Ninenin albümündeki fotoğrafı taratırsan <b>sonradan dijitalleştirilmiş</b> olur.</p>
<p><b>Meta veri</b> fotoğrafın arkasına yazılan not gibidir: kim, nerede, ne zaman.</p>
<p>Bir mektubu satır satır okumak <b>yakın okuma</b>; on bin mektupta hangi kelimenin ne kadar geçtiğini bilgisayara saydırmak <b>uzak okumadır</b>.</p>`,
    maddeler: ["Doğuştan dijital ile sonradan dijitalleştirilmişi örnekle ayırdım", "Beş süreci sırayla söyledim", "Yakın ve uzak okumayı açıkladım", "Dijital tarihin bir güçlü ve bir zayıf yönünü söyledim", "Bir dijital tarih projesi anlattım"],
    sorular: [
      S(1, "Aşağıdakilerden hangisi doğuştan dijital kaynaktır?", ["Çevrim içi forum yazısı", "Taranmış ferman", "Taranmış eski fotoğraf", "Müzedeki kil tablet"], "Forum yazısı ilk kez dijital ortamda üretilmiştir."),
      S(1, "Kâğıttaki arşiv belgesinin taranıp bilgisayara aktarılmasıyla ne elde edilir?", ["Sonradan dijitalleştirilmiş kaynak", "Doğuştan dijital kaynak", "Sözlü kaynak", "Meta veri"], "Aslı fiziksel olan belge sonradan dijitalleşmiştir."),
      S(1, "Genel ağ kullanımı hangi yıllarda yaygınlaşmaya başlamıştır?", ["1990'lı yıllar", "1890'lı yıllar", "1920'li yıllar", "1950'li yıllar"], "1990'lardan itibaren tarih araştırmalarını da etkilemiştir."),
      S(1, "Dijital tarih sürecinin ilk adımı hangisidir?", ["Araştırma ve veri toplama", "Sonuçları paylaşma", "Kataloglama", "Analiz etme"], "Önce konu belirlenip veri toplanır."),
      S(1, "Dijitalleştirmenin tarih araştırmasına en belirgin katkısı hangisidir?", ["Kaynaklara erişimi kolaylaştırması", "Kaynak sorgulamayı gereksiz kılması", "Tarihsel olayları tekrar yaşatması", "Telif haklarını kaldırması"], "Belgelere uzaktan ulaşılabilir."),
      K(1, "Coğrafi bilgi sistemlerinin kısaltması nedir?", ["cbs", "c.b.s."], "CBS."),
      K(1, "Verileri sınıflandırmaya yarayan ek bilgilere “… veri” denir. Boşluğa ne gelir?", ["meta"], "Meta veri."),
      S(2, "Kitapları adına, yazarına ve konusuna göre tasnif etmeye benzeyen dijital işlem hangisidir?", ["Verileri meta veri hâline getirip kataloglama", "Verileri silme", "Fotoğraf çekme", "Sonuçları toplantıda sunma"], "Meta veriler sınıflandırmaya yarar."),
      S(2, "Araştırmacı taradığı verilerdeki hatalı ve eksik bilgileri ayıklıyor. Hangi süreçtedir?", ["Verileri düzenleme ve kataloglama", "Araştırma ve veri toplama", "Sonuçları paylaşma ve sunma", "Konu belirleme"], "Ayıklama düzenleme sürecindedir."),
      S(2, "Elde edilen bulguların grafik ve haritayla dergide yayımlanması hangi süreçtir?", ["Sonuçları paylaşma ve sunma", "Verileri dijitalleştirme", "Veri toplama", "Düzenleme ve kataloglama"], "Son süreç paylaşmadır."),
      S(2, "Yüz binlerce belgede bilgisayarla gizli ilişkileri aramaya ne denir?", ["Veri madenciliği", "Yakın okuma", "Heraldik", "Etiketsiz tarama"], "Veri madenciliği büyük veride örüntü bulur."),
      S(2, "Tek bir mektubu her cümlesi üzerinde durarak incelemek hangisidir?", ["Yakın okuma", "Uzak okuma", "Sayısallaştırma", "Veri madenciliği"], "Ayrıntılı okuma yakın okumadır."),
      S(2, "Birbirine bağlantılı yazı, görsel ve videolardan oluşan metin düzeni hangisidir?", ["Hiper metin", "Kronik", "Kitabe", "Ferman"], "Genel ağ bir hiper metin sistemidir."),
      S(2, "Geleneksel ve dijital tarih yazımı ilişkisi için hangisi doğrudur?", ["Birbirini tamamlarlar", "Biri diğerini tamamen yok etmiştir", "Hiçbir ortak noktaları yoktur", "Dijital tarih kaynak kullanmaz"], "Dijital tarih alternatif değil, tamamlayıcıdır."),
      S(2, "Stanford Üniversitesinin Avrupalı aydınların yazışma ağını gösteren projesi hangisidir?", ["Mektup Cumhuriyetinin Haritasını Çıkarmak", "Kültür Envanteri", "Enslaved.org", "Alt-Üst Soy Raporu"], "Mektuplaşma ağı görselleştirilmiştir."),
      S(2, "Türkiye ve Balkanlar'daki kültür varlıklarını tanıtan proje hangisidir?", ["Kültür Envanteri", "Francis Bacon'un Altı Derecesi", "Enslaved.org", "Mektup Cumhuriyeti"], "Kültür Envanteri."),
      S(2, "Köle ticaretiyle ilgili arşiv kayıtlarını dijitalleştiren proje hangisidir?", ["Enslaved.org", "Kültür Envanteri", "Francis Bacon'un Altı Derecesi", "Mektup Cumhuriyeti"], "Enslaved.org."),
      K(2, "Fiziksel bir belgeyi dijital biçime çevirmeye ne denir?", ["sayısallaştırma", "dijitalleştirme"], "Sayısallaştırma (dijitalleştirme)."),
      K(2, "Çok sayıda metni bilgisayarla topluca incelemeye “… okuma” denir. Boşluğa ne gelir?", ["uzak"], "Uzak okuma."),
      S(2, "Büyük veriyi incelemenin iş yükünü azaltmak için hangisi önerilebilir?", ["Ortak çalışma ve yapay zekâ uygulamaları", "Verilerin yarısını atmak", "Kaynak göstermemek", "Yalnız bir belge okumak"], "Ulusal ve uluslararası iş birliği ile yapay zekâ yardımcı olur."),
      S(3, "Bir araştırmacı 5.000 gazetede “salgın” kelimesinin yıllara göre sıklığını bilgisayarla çıkarıyor. Bu en çok hangisine örnektir?", ["Uzak okuma", "Yakın okuma", "Epigrafi", "Sözlü tarih"], "Çok metin, genel eğilim: uzak okuma."),
      S(3, "I. Web sitesi  II. Taranmış tapu defteri  III. Telefonun konum verisi  Hangileri doğuştan dijitaldir?", ["I ve III", "Yalnız II", "I ve II", "I, II ve III"], "Taranmış defter sonradan dijitalleştirilmiştir."),
      S(3, "Aşağıdakilerden hangisi dijitalleşmenin tarih araştırması için bir tehdidi olabilir?", ["Güvenilirliği belli olmayan içeriklerin hızla yayılması", "Arşivlere uzaktan erişilmesi", "Verilerin haritalanabilmesi", "Araştırmacıların birlikte çalışabilmesi"], "Diğerleri fırsattır."),
      S(3, "Bir öğrenci blog yazısında başkasının haritasını kullanacak. Ne yapmalıdır?", ["Telif şartlarına uyup kaynağını belirtmeli", "Haritayı kendi çizmiş gibi göstermeli", "Kaynağı bilerek yanlış yazmalı", "Özel bilgileri izinsiz eklemeli"], "Bilimsel etik ve telif hakları gözetilmelidir."),
      S(3, "Hitit tabletleri ve Osmanlı arşivleri dijital ortama aktarıldıkça ne beklenir?", ["Yeni bağlantıların ve yorumların ortaya çıkması", "Tarihsel bilginin artık hiç değişmemesi", "Yardımcı bilimlerin gereksizleşmesi", "Geçmişin yeniden yaşanması"], "Büyük veri daha kapsamlı analiz sağlar."),
      S(3, "2019'da başlayan COVID-19 salgınını araştıran tarihçi, 1918 İspanyol gribine göre hangi durumla daha çok karşılaşır?", ["Çok büyük miktarda dijital veriyi ayıklama gereği", "Hiçbir kayıt bulamama", "Yalnız taş kitabelerle çalışma", "Yazının henüz bulunmamış olması"], "Günümüzde veri çok ve büyük ölçüde dijitaldir."),
      K(3, "Bilgisayarın akıllı varlıklara özgü görünen görevleri yerine getirme yeteneğine ne denir? (iki kelime)", ["yapay zeka", "yapay zekâ"], "Yapay zekâ."),
      K(3, "Francis Bacon projesinde bağlantılar hangi “veri …” yöntemiyle araştırılmıştır? Boşluğa ne gelir?", ["madenciliği"], "Veri madenciliği.")
    ],
    acik: [
      A("Dijitalleşme öncesi ve sonrası tarih araştırmalarını karşılaştırınız.", ["Erişim: arşive gitmek / çevrim içi tarama", "Okuma: yakın / uzak okuma da", "Yazma: bireysel / iş birlikli", "Birbirini tamamladıklarını belirttim"]),
      A("Dijital tarih çalışmasının süreçlerini kendi seçtiğiniz bir konu üzerinden anlatınız.", ["Veri toplama", "Dijitalleştirme", "Düzenleme ve kataloglama", "Analiz, yorum ve paylaşma"]),
      A("Dijitalleşmenin tarih yazımına bir olumlu, bir olumsuz etkisini gerekçesiyle yazınız.", ["Olumlu etki ve gerekçesi", "Olumsuz etki ve gerekçesi", "Buna karşı alınacak önlem"]),
      A("Yapay zekâdan yararlanan bir tarih araştırmacısı nelere dikkat etmelidir?", ["Çıkan bilgiyi kaynaklardan doğrulamak", "Ön yargı ve hata olabileceğini düşünmek", "Kaynak gösterme ve etik kurallar"])
    ],
    uret: n => uret("t6", bankaUreticileri("Dijital tarih", T6D).concat(siraUreticileri("Dijital tarih çalışması", DSUREC), eslesmeUreticileri([
      ["Sayısallaştırma", "Fiziksel belgeyi dijital biçime çevirme"],
      ["Meta veri", "Veriyi tanıtan ve sınıflandırmaya yarayan ek bilgi"],
      ["Büyük veri", "Elle incelenemeyecek kadar çok ve çeşitli veri"],
      ["Veri madenciliği", "Büyük veride gizli ilişki ve örüntüleri bulma"],
      ["Yakın okuma", "Az sayıda metni ayrıntılı ve dikkatli okuma"],
      ["Uzak okuma", "Çok sayıda metni bilgisayarla topluca inceleme"],
      ["Hiper metin", "Birbirine bağlantılı yazı, görsel ve video düzeni"],
      ["Doğuştan dijital veri", "İlk hâli dijital ortamda üretilmiş veri"],
      ["Yapay zekâ", "Bilgisayarın akıllı işleri yerine getirme yeteneği"]
    ])), n),
    kartlar: [["Belgeyi dijital biçime çevirme", "sayısallaştırma"], ["İlk hâli dijital olan veri", "doğuştan dijital"], ["Veriyi tanıtan ek bilgi", "meta veri"], ["Büyük veride örüntü bulma", "veri madenciliği"], ["Az metni ayrıntılı okuma", "yakın okuma"], ["Çok metni bilgisayarla inceleme", "uzak okuma"], ["Bağlantılı metin düzeni", "hiper metin"], ["Coğrafi verileri haritalayan sistem", "CBS"], ["Kültür varlıklarını haritada tanıtan proje", "Kültür Envanteri"], ["Köle ticareti kayıtlarını toplayan proje", "Enslaved.org"], ["Genel ağın yaygınlaştığı yıllar", "1990'lar"]]
  };

  window.DERSLER.push({
    id: "tarih", ad: "Tarih",
    uniteler: [{ id: "tar-t1", ad: "1. Tema: Geçmişin İnşa Sürecinde Tarih", konular: [t1, t2, t3, t4, t5, t6] }]
  });
})();
