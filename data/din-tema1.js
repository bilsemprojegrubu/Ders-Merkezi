// Din Kültürü ve Ahlak Bilgisi 9 · 1. Tema: Allah-İnsan İlişkisi (kitapta "1. Ünite")
// Konu sırası ve kavramlar MEB 9. Sınıf Din Kültürü ve Ahlak Bilgisi Ders Kitabı (Türkiye Yüzyılı Maarif Modeli), s. 10-43 ve sözlük.
// Anlatım, şekiller ve sorular kitaptan kopyalanmadan yeniden yazıldı. Ayet ve hadisler yalnız kitapta geçtiği kadarıyla, anlamca aktarıldı.
(function () {
  const { sec, karis, S, A, uret, svg, kutu, ok, dikeyAkis, hatirla, karistirma, ozet } = window.ORTAK;

  // ---- soru üreticileri ----
  const uc = (liste, haric) => karis(liste.filter(x => x !== haric)).slice(0, 3);
  // d: [doğru ifade, açıklama], y: [yanlış ifade, düzeltme]
  const dogruYanlis = (konu, d, y) => [
    () => { const q = sec(d); return S(1, `${konu} ile ilgili aşağıdakilerden hangisi doğrudur?`, [q[0], ...karis(y).slice(0, 3).map(x => x[0])], q[1]); },
    () => { const q = sec(y); return S(2, `${konu} ile ilgili aşağıdakilerden hangisi yanlıştır?`, [q[0], ...karis(d).slice(0, 3).map(x => x[0])], q[1]); }
  ];
  // c: [kavram, tanım]
  const eslestir = c => [
    () => { const q = sec(c); return S(1, `“${q[1]}” açıklaması hangisine aittir?`, [q[0], ...uc(c.map(x => x[0]), q[0])], `Bu açıklama “${q[0]}” içindir.`); },
    () => { const q = sec(c); return S(2, `“${q[0]}” için doğru açıklama hangisidir?`, [q[1], ...uc(c.map(x => x[1]), q[1])], `${q[0]}: ${q[1]}.`); }
  ];

  // ---- şekiller ----
  const asamalar = dikeyAkis("Müminun 12-14'e göre insanın yaratılış aşamaları",
    ["Çamurdan süzülmüş öz", "Nutfe (sağlam bir yerde)", "Alaka (aşılanmış yumurta)", "Bir parçacık et", "Kemikler", "Kemiklerin etle kaplanması", "Başka bir yaratışla insan"]);

  const sorumluluk = svg(150, "İnsanın sorumluluk alanları",
    kutu(105, 60, 110, 30, "İnsan", "kt") + kutu(100, 4, 120, 30, "Allah'a (cc)", "r0") + kutu(4, 60, 76, 30, "Kendine", "r1") +
    kutu(240, 60, 76, 30, "Ailesine", "r2") + kutu(70, 116, 180, 30, "Topluma ve çevreye", "r3") +
    ok(160, 60, 160, 36) + ok(105, 75, 82, 75) + ok(215, 75, 238, 75) + ok(160, 90, 160, 114));

  const bilgi = dikeyAkis("Doğru bilgiye giden yollar",
    ["Duyular: çevreyi algılar", "Akıl: değerlendirir, ayırt eder", "Vahiy: aklın ötesini bildirir"]);

  const bag = svg(150, "Allah (cc) ile bağ kurmanın yolları",
    kutu(90, 4, 140, 30, "Allah (cc)", "kt") + kutu(2, 112, 74, 30, "Dua", "r0") + kutu(82, 112, 74, 30, "İbadet", "r1") +
    kutu(164, 112, 74, 30, "Tövbe", "r2") + kutu(244, 112, 74, 30, "Kur'an", "r3") +
    ok(39, 112, 110, 36) + ok(119, 112, 140, 36) + ok(201, 112, 180, 36) + ok(281, 112, 210, 36));

  // =====================================================================
  // d1 · İnsan ve İnsanın Yaratılışı
  // =====================================================================
  const d1Dogru = [
    ["İlk insan Hz. Âdem'dir.", "Hz. Âdem ilk insandır ve ilk peygamberdir."],
    ["Kur'an'a göre insan su ve topraktan yaratılmıştır.", "Ayetler insanın su ve topraktan yaratıldığını bildirir."],
    ["İnsan en güzel biçimde yaratılmıştır.", "Tin suresi 4. ayet bunu bildirir."],
    ["İnsana akıl, ilim ve irade verilmiştir.", "Bu nimetler insanı üstün bir konuma yükseltir."],
    ["Evren ve içindekiler bir amaçla yaratılmıştır.", "Enbiya 16: gökler ve yer oyun olsun diye yaratılmadı."],
    ["İnsan yaptığı seçimlerden sorumludur.", "İnsan seçim ve eylemlerinin farkında, sorumlu davranmalıdır."],
    ["Yaratılan her şey Allah'ı (cc) tespih eder.", "İsra 44: her şey O'nu hamt ile tespih eder."],
    ["Allah (cc), Hz. Âdem'e bütün varlıkların isimlerini öğretmiştir.", "Bakara 31: insan öğrenebilen bir varlıktır."],
    ["İnsan sosyal ilişkiler kuran bir varlıktır.", "Furkan 54 soy ve hısımlık bağından söz eder."],
    ["İnsan dünyaya imtihan için gönderilmiştir.", "Kitaba göre dünya hayatı bir imtihandır."]
  ];
  const d1Yanlis = [
    ["İnsan amaçsız, tesadüfen var olmuştur.", "Her varlığın yaratılmasında bir amaç vardır."],
    ["İnsanın hiçbir sorumluluğu yoktur.", "İnsana emanet yüklenmiştir; sorumludur."],
    ["Emaneti gökler, yer ve dağlar yüklenmiştir.", "Ahzab 72: onlar kaçındı, emaneti insan yüklendi."],
    ["İnsan öğrenme yeteneği olmadan yaratılmıştır.", "İnsan öğrenebilen bir canlı olarak yaratılmıştır."],
    ["İnsan yalnızca kendisine karşı sorumludur.", "Allah'a (cc), ailesine ve topluma karşı da sorumludur."],
    ["İnsanın yaratılışı tek bir aşamada olmuştur.", "Müminun 12-14 birçok aşama sayar."],
    ["İnsanda irade ve tercih yeteneği yoktur.", "İnsan tercihte bulunabilen bir varlıktır."],
    ["Evrendeki olaylar düzensiz ve ölçüsüzdür.", "Kamer 49: her şey bir ölçüye göre yaratılmıştır."],
    ["İnsan diğer canlılardan hiçbir yönüyle ayrılmaz.", "Akıl, irade, ahlak ve medeniyet kurma onu ayırır."]
  ];
  const d1Cift = [
    ["Ahsenitakvim", "İnsanın en güzel biçimde yaratılması"],
    ["Halife", "Bakara 30'da insanın yeryüzündeki konumu için geçen sözcük"],
    ["Emanet", "Göklerin, yerin ve dağların kaçındığı, insanın yüklendiği sorumluluk"],
    ["İrade", "Seçme ve tercih etme gücü"],
    ["Nutfe", "Yaratılışta sağlam bir karargâha yerleştirilen ilk hâl"],
    ["Alaka", "Nutfeden sonraki aşama (aşılanmış yumurta)"],
    ["Hz. Âdem", "İlk insan"]
  ];
  const d1 = {
    id: "d1", ad: "İnsan ve İnsanın Yaratılışı", sayfa: "12-15",
    anlatim: `
<p>İnsan tarih boyunca “Ben kimim, nereden geldim, niçin yaratıldım?” diye sormuştur. Kitaba göre evrende hiçbir şey kendiliğinden ve amaçsız değildir. Gök cisimlerinin hareketi, gece ile gündüz ve canlıların dengesi bir <b>düzen</b> gösterir. “Her şeyi bir ölçüye göre yarattık” (Kamer 49) ve Güneş ile Ay'ın bir hesaba göre hareket ettiği (Rahman 5) bildirilir.</p>
<h3>1) İnsan nasıl yaratıldı?</h3>
<p>Kur'an'a göre insan <b>su ve topraktan</b> yaratılmıştır. İlk insan <b>Hz. Âdem</b>'dir; Allah (cc) tarafından yaratılmış ve imtihan için dünyaya gönderilmiştir.</p>
${asamalar}
<h3>2) İnsanın değeri ve özellikleri</h3>
<table><tr><th>Özellik</th><th>Kısa açıklama (kaynak)</th></tr>
<tr><td>En güzel biçim (ahsenitakvim)</td><td>İnsan en güzel şekilde yaratılmıştır (Tin 4).</td></tr>
<tr><td>Saygınlık</td><td>İnsanoğlu onurlandırılmış, rızıklandırılmış ve birçok varlıktan üstün kılınmıştır (İsra 70).</td></tr>
<tr><td>Akıl, ilim, irade</td><td>Düşünür, öğrenir, tercih yapar; ahlaki davranır, medeniyet kurar.</td></tr>
<tr><td>Halife</td><td>Yeryüzünde bir halife yaratılacağı bildirilir (Bakara 30).</td></tr>
<tr><td>Emanet</td><td>Gökler, yer ve dağlar yüklenmekten kaçındı; insan yüklendi (Ahzab 72).</td></tr>
<tr><td>Sosyal varlık</td><td>Soy ve akrabalık bağları kurar (Furkan 54); hakka saygıyı öğrenir.</td></tr>
<tr><td>Öğrenebilme</td><td>Hz. Âdem'e bütün varlıkların isimleri öğretildi (Bakara 31-33).</td></tr></table>
<h3>3) Niçin yaratıldı?</h3>
<p>Gökler ve yer oyun olsun diye yaratılmamıştır (Enbiya 16). Her şey Allah'ı (cc) <b>tespih</b> eder (İsra 44). İnsanın amacı <b>Rabbini tanımak</b>, O'na kulluk etmek ve <b>salih amel</b> (iyi ve yararlı iş) yapmaktır. Mülk 2'de ölüm ve hayatın, kimin daha güzel iş yapacağını sınamak için yaratıldığı bildirilir.</p>
${sorumluluk}
${hatirla("Salih amel", "Allah'ın (cc) rızasını kazanmak için yapılan güzel davranışlar, ibadetler ve insanlığa yararlı işler.")}
${karistirma([
  "<b>Halife</b> ve <b>emanet</b> aynı şey değil: biri insanın konumu için, öteki yüklendiği sorumluluk için geçer.",
  "Emaneti dağlar değil, <b>insan</b> yüklenmiştir.",
  "İnsanın üstünlüğü “istediğini yapabilir” demek değildir; sorumluluk getirir."])}
${ozet(["Her şey bir amaç ve ölçüyle yaratıldı.", "İlk insan Hz. Âdem; insan su ve topraktan yaratıldı.", "Akıl, ilim, irade insanı üstün kılar.", "İnsan Allah'a, kendine, ailesine ve topluma karşı sorumludur."])}`,
    basit: `<p>Sana yeni ve çok yetenekli bir araç verildiğini düşün. Onunla iyi şeyler de yapabilirsin, zarar da verebilirsin.</p>
<p>Kitaba göre insana <b>akıl</b> (düşünmek), <b>ilim</b> (öğrenmek) ve <b>irade</b> (seçmek) verilmiştir. Seçebildiği için <b>sorumludur</b>.</p>
<p>Kısacası: İnsan boşuna yaratılmadı; Rabbini tanıyacak, O'na kulluk edecek ve iyi işler yapacak.</p>`,
    maddeler: ["İnsanın su ve topraktan yaratıldığını ve ilk insanın Hz. Âdem olduğunu söyledim", "Yaratılış aşamalarından en az üçünü sırayla söyledim", "İnsanı üstün kılan akıl, ilim ve iradeyi anlattım", "Emanet ve sorumluluk ilişkisini açıkladım", "İnsanın yaratılış amacını söyledim"],
    sorular: [
      S(1, "İlk insan kimdir?", ["Hz. Âdem", "Hz. Nuh", "Hz. İbrahim", "Hz. Musa"], "İlk insan Hz. Âdem'dir."),
      S(1, "Kur'an'a göre insan hangi unsurlardan yaratılmıştır?", ["Su ve toprak", "Ateş ve hava", "Işık ve ateş", "Taş ve maden"], "Ayetler insanın su ve topraktan yaratıldığını bildirir."),
      S(2, "Müminun 12-14'te nutfeden hemen sonra gelen aşama hangisidir?", ["Alaka", "Kemikler", "Bir parçacık et", "Etle kaplanma"], "Sıra: nutfe, alaka, et, kemik, etle kaplama."),
      S(2, "Yaratılış aşamalarından hangisi kemiklerden sonra gelir?", ["Kemiklerin etle kaplanması", "Nutfe", "Alaka", "Çamurdan süzülmüş öz"], "Kemikler oluşturulur, sonra etle kaplanır."),
      S(1, "“Ahsenitakvim” neyi anlatır?", ["İnsanın en güzel biçimde yaratılmasını", "İnsanın tövbe etmesini", "Gece ile gündüzün oluşmasını", "Peygamberlere kitap verilmesini"], "Tin 4: insan en güzel biçimde yaratılmıştır."),
      S(2, "“İnsan en güzel biçimde yaratıldı” anlamındaki ayet hangi surededir?", ["Tin", "Asr", "Mülk", "Furkan"], "Tin suresi 4. ayet."),
      S(2, "Aşağıdakilerden hangisi insanı üstün kılan özelliklerden biri olarak sayılamaz?", ["Sorumsuzca davranması", "Akletmesi", "Tercihte bulunabilmesi", "Medeniyet kurabilmesi"], "Üstün özellikler akıl, tercih, ahlak ve medeniyet kurmadır."),
      S(2, "Ahzab 72'ye göre emaneti kim yüklenmiştir?", ["İnsan", "Gökler", "Dağlar", "Yeryüzü"], "Gökler, yer ve dağlar kaçındı; insan yüklendi."),
      S(1, "Metinde “emanet” sözü en çok neyle ilgilidir?", ["İnsanın sorumluluğu", "İnsanın boyu ve görünüşü", "Mevsimlerin oluşumu", "Yıldızların sayısı"], "Emanet, insanın sorumluluğunu ifade eder."),
      S(2, "Allah'ın (cc) Hz. Âdem'e bütün isimleri öğretmesi insanın hangi özelliğini gösterir?", ["Öğrenebilme", "Uyuma", "Yaşlanma", "Acıkma"], "İnsan öğrenebilen bir varlık olarak yaratılmıştır."),
      S(2, "Meleklerin, kendilerine öğretilenden başka bilgileri olmadığını söylemesi hangi olayda geçer?", ["Hz. Âdem'e isimlerin öğretilmesi", "Emanetin dağlara teklif edilmesi", "İlk vahyin gelmesi", "Gemi yapılması"], "Bakara 31-32'de anlatılır."),
      S(1, "Kamer 49'a göre her şey nasıl yaratılmıştır?", ["Bir ölçüye göre", "Rastgele", "Amaçsız olarak", "Oyun olsun diye"], "Her şey bir ölçüye göre yaratılmıştır."),
      S(2, "Enbiya 16'ya göre göklerin ve yerin yaratılışı için ne söylenebilir?", ["Boş yere, oyun olsun diye değildir", "Kendiliğinden olmuştur", "Bir düzeni yoktur", "Yalnız insanı eğlendirmek içindir"], "Evren oyun olsun diye yaratılmamıştır."),
      S(2, "“Yaratılan her şey Allah'ı (cc) tespih eder.” bilgisi hangi surede geçer?", ["İsra 44", "Tin 4", "Ahzab 72", "Asr 1"], "İsra 44'te bildirilir."),
      S(2, "Güneş ve Ay'ın bir hesaba göre hareket ettiğini bildiren ayet hangi surededir?", ["Rahman", "Asr", "Fatiha", "Furkan"], "Rahman 5."),
      S(2, "Furkan 54'te sudan yaratılan insan için neyin meydana getirildiği bildirilir?", ["Soy ve hısımlık", "Zenginlik ve makam", "Gemi ve liman", "Dil ve alfabe"], "Bu, insanın sosyal ilişki kuran bir varlık olduğunu gösterir."),
      S(3, "Aşağıdakilerden hangisi insanın sosyal bir varlık olmasıyla en doğrudan ilgilidir?", ["Başkalarının haklarına saygı göstermeyi öğrenmesi", "Nutfe aşamasından geçmesi", "Güneş'in bir hesaba göre dönmesi", "Uyuyarak dinlenmesi"], "Sosyal ilişkiler insana saygıyı ve hak gözetmeyi öğretir."),
      S(1, "Kitaba göre insanın yaratılış amacında hangisi vardır?", ["Rabbini tanıyıp O'na kulluk etmek", "Yalnızca mal biriktirmek", "Sadece eğlenmek", "Hiçbir sorumluluk almamak"], "Amaç Rabbi tanımak, kulluk ve salih ameldir."),
      S(2, "Mülk 2'ye göre ölüm ve hayat niçin yaratılmıştır?", ["Kimin daha güzel işler yapacağını sınamak için", "İnsanları zengin etmek için", "Gece ve gündüzü ayırmak için", "Dillerin farklı olması için"], "Hayat bir imtihandır."),
      S(2, "Asr suresine göre ziyandan kurtulanların özellikleri arasında hangisi yoktur?", ["Mal ve evlatla övünmek", "İman etmek", "Salih amel işlemek", "Sabrı tavsiye etmek"], "İman, salih amel, hakkı ve sabrı tavsiye sayılır."),
      S(2, "İsra 23'te kulluk emrinin yanında hangisi emredilir?", ["Anne babaya iyi davranmak", "Ticaret yapmak", "Yolculuğa çıkmak", "Ev yapmak"], "Anne babaya iyilik; onlara “öf” bile dememek."),
      S(3, "Yaşlanan anne babasına kırıcı söz söylemeyen bir genç en çok hangi sorumluluğunu yerine getirmiş olur?", ["Aileye karşı", "Hayvanlara karşı", "Ticarete karşı", "Gök cisimlerine karşı"], "İsra 23 anne babaya güzel söz söylemeyi ister."),
      S(3, "“Akıl ve irade verilen insan seçimlerinden sorumludur.” cümlesinden hangisine ulaşılır?", ["Verilen nimetler sorumluluk da getirir.", "Akıllı insan hiçbir kuraldan sorumlu değildir.", "İrade yalnız meleklere verilmiştir.", "Seçim yapmak insanın elinde değildir."], "Tercih edebilen, tercihinden sorumludur."),
      S(3, "İsra 70 ve Bakara 30 birlikte düşünülürse hangisi söylenebilir?", ["İnsan değerli ve sorumluluk verilmiş bir varlıktır.", "İnsanın diğer varlıklardan farkı yoktur.", "İnsan yeryüzünde sınırsız ve hesapsız yetkilidir.", "İnsan bilgi edinemez."], "Saygınlık ve halifelik, sorumlulukla birliktedir."),
      S(1, "Aşağıdakilerden hangisi evrendeki düzene örnektir?", ["Gece ile gündüzün birbirini takip etmesi", "Bir öğrencinin ödevini unutması", "Bir eşyanın kaybolması", "Bir oyunun yarıda kalması"], "Gece-gündüz, gök cisimlerinin hareketi düzen örneğidir."),
      S(2, "Bir varlığın yaratılışını düşünen öğrenci hangi sonuca kitaptaki anlatıma uygun olarak ulaşır?", ["Her varlığın bir amacı ve yararı vardır.", "Yalnız insanın bir amacı vardır.", "Amaç yalnız canlılarda aranır.", "Varlıkların görevi yoktur."], "Kitaba göre her varlık bir amaçla yaratılmıştır.")
    ],
    acik: [
      A("İnsanı diğer varlıklardan ayıran özellikleri yazınız ve bunların neden sorumluluk getirdiğini açıklayınız.", ["Akıl ve ilim: düşünme, öğrenme", "İrade: tercih yapabilme", "Ahlaki davranma, medeniyet kurma", "Tercih eden kişinin tercihinden sorumlu olması"]),
      A("Müminun 12-14'e göre insanın yaratılış aşamalarını sırayla anlatınız.", ["Çamurdan süzülmüş öz, ardından nutfe", "Alaka ve bir parçacık et", "Kemiklerin oluşması ve etle kaplanması", "Başka bir yaratışla insan hâline gelmesi"]),
      A("İnsanın kendine, ailesine, topluma ve Allah'a (cc) karşı birer sorumluluğunu örnekle açıklayınız.", ["Kendine karşı bir örnek", "Aileye karşı bir örnek (anne babaya iyi davranmak)", "Topluma karşı bir örnek (adalet, yardım)", "Allah'a karşı kulluk ve ibadet"])
    ],
    uret: n => uret("d1", [...dogruYanlis("İnsanın yaratılışı", d1Dogru, d1Yanlis), ...eslestir(d1Cift)], n),
    kartlar: [["İlk insan", "Hz. Âdem"], ["İnsanın yaratıldığı iki unsur", "su ve toprak"], ["En güzel biçimde yaratılış", "ahsenitakvim"], ["Seçme ve tercih etme gücü", "irade"], ["Nutfeden sonraki aşama", "alaka"], ["Gökler ve dağların kaçındığı, insanın yüklendiği", "emanet"], ["Bakara 30'da yeryüzünde yaratılacağı bildirilen", "halife"], ["İyi ve yararlı iş, davranış", "salih amel"], ["“En güzel biçim” ayetinin suresi", "Tin"], ["Hz. Âdem'e öğretilenler", "varlıkların isimleri"], ["Yaratılışta adı geçen süzülmüş özün kaynağı", "çamur"]]
  };

  // =====================================================================
  // d2 · Doğruyu Arayan Bir Varlık Olarak İnsan
  // =====================================================================
  const d2Dogru = [
    ["Bilgi edinmenin ilk kaynakları duyulardır.", "Çevremizi duyularımızla algılarız."],
    ["Akıl, duyulardan gelen verileri değerlendirir.", "Akıl muhakeme edip doğruyu yanlıştan ayırır."],
    ["İnsan bazı bilgilere yalnız vahiy yoluyla ulaşır.", "Akıl ve duyular her bilgiye ulaşamaz."],
    ["Vahiy Hz. Âdem'le başlamış, Hz. Muhammed (sav) ile tamamlanmıştır.", "Hz. Muhammed (sav) son peygamberdir."],
    ["İnsan hakikati arayabilecek bir fıtratla yaratılmıştır.", "Fıtrat doğuştan gelen yetenektir."],
    ["İnsan doğru tercih yapabildiği gibi yanlış yola da sapabilir.", "Bu yüzden vahyin rehberliğine ihtiyaç duyar."],
    ["Peygamberler müjdeleyici ve uyarıcı olarak gönderilmiştir.", "Nisa 165 ve Bakara 213."],
    ["Kur'an tefekküre ve aklı kullanmaya değer verir.", "“Akıl sahipleri” diye seslenen ayetler vardır."],
    ["İnsanın sorumluluklarından ilki Allah'a (cc) kulluktur.", "Zariyat 56 bunu bildirir."]
  ];
  const d2Yanlis = [
    ["İnsan bütün bilgilere yalnız duyularıyla ulaşır.", "Duyular sınırlıdır; akıl ve vahiy de gerekir."],
    ["Vahiy gelince akla gerek kalmaz.", "Akıl ve tefekkür Kur'an'da değerli görülür."],
    ["Fıtrat, çok çalışarak sonradan kazanılır.", "Fıtrat doğuştandır; çalışmakla elde edilmez."],
    ["İlk vahiy Hz. Muhammed (sav) ile başlamıştır.", "Vahiy Hz. Âdem'le başlamıştır."],
    ["İnsan hiçbir zaman yanlış yola sapmaz.", "Nefsin kötü isteklerine uyabilir."],
    ["Mükellef, sorumluluğu olmayan kişidir.", "Mükellef sorumluluk taşıyan kişidir."],
    ["Peygamberler yalnız geçmişi anlatmak için gönderilmiştir.", "Doğru yolu, görev ve sorumlulukları bildirirler."],
    ["Tefekkür, düşünmeden kabul etmektir.", "Tefekkür derin düşünmektir."],
    ["İnsan merak etmeyen, sorgulamayan bir varlıktır.", "İnsan merak eder, bilginin kaynağını sorgular."]
  ];
  const d2Cift = [
    ["Tefekkür", "Derin düşünme, fikir yürütme, kavramaya çalışma"],
    ["Fıtrat", "İnsanın yaratılışından, doğuştan getirdiği yetenek"],
    ["Vahiy", "Peygamberler aracılığıyla insanlara bildirilen ilahi bilgi"],
    ["Mükellef", "Dinin emir ve yasakları karşısında sorumlu kişi"],
    ["Marifet", "Hakikati anlayıp tanıma; irfan"],
    ["Hâdi", "Doğru yolu gösteren anlamında Allah'ın (cc) güzel ismi"],
    ["Alîm", "Allah'ın (cc) her şeyi bilmesini anlatan ismi"]
  ];
  const d2 = {
    id: "d2", ad: "Doğruyu Arayan Bir Varlık Olarak İnsan", sayfa: "16-20",
    anlatim: `
${hatirla("İnsanın özellikleri", "İnsana akıl, ilim ve irade verilmiştir; bu yüzden sorumludur.")}
<p>İnsan kendini tanımak ve hayatını anlamlandırmak ister. “Doğru bilgiye nasıl ulaşırım, hangi davranış doğrudur, nasıl mutlu olurum?” diye sorar.</p>
<h3>1) Tefekkür: derin düşünme</h3>
<p><b>Tefekkür</b>, bir şeyin anlamını kavramak için aklı çalıştırmak, derin düşünmektir. Allah (cc) insana yeni bilgiler edinme yeteneği vermiştir. İlk inen ayetlerde “oku” emri ve insana bilmediğinin öğretildiği geçer (Alak 1-5). Göklerin, yerin, gece ve gündüzün yaratılışında akıl sahipleri için ibretler vardır (Al-i İmran 190).</p>
<p>Endülüslü İslam düşünürü <b>İbni Tufeyl</b>'in <b>Hay bin Yakzan</b> adlı eserinde ıssız bir adada büyüyen Hay, doğayı gözlemleyip akıl yürüterek yüce bir yaratıcı olması gerektiği sonucuna varır.</p>
<h3>2) Bilgi yolları</h3>
${bilgi}
<table><tr><th>Yol</th><th>Ne yapar?</th></tr>
<tr><td>Salim (sağlam) duyular</td><td>İlk verileri toplar.</td></tr>
<tr><td>Selim (sağduyulu) akıl</td><td>Verileri değerlendirir, doğruyu yanlıştan ayırır; bilim ve teknoloji üretir.</td></tr>
<tr><td>Doğru haber (vahiy)</td><td>Aklın ve duyuların ulaşamadığı bilgileri bildirir.</td></tr></table>
<p>Rüya, keşif, sezgi ve zan gibi yollar kişiye özeldir; kitaba göre <b>herkes için kesin bilgi sayılmaz</b>.</p>
<h3>3) Fıtrat ve hidayet</h3>
<p><b>Fıtrat</b>, çalışarak elde edilmeyen, doğuştan gelen ve inanmayı da içine alan yetenektir (Rum 30). Bir hadiste her çocuğun fıtrat üzere doğduğu bildirilir. Ama insan nefsinin kötü isteklerine uyabilir, sorumluluğunu unutabilir. Samimiyetle hakikate yönelen insanı <b>Hâdi</b> olan (doğru yolu gösteren) Allah (cc) doğru yola ulaştırır. İnsana yol gösterilmiştir; ister şükreden olur ister nankör (İnsan 3).</p>
<h3>4) Vahiy ve peygamberler</h3>
<p>İnanç, ahlak, toplum düzeni ve anlam arayışında insan rehberliğe muhtaçtır. <b>Vahiy</b>, Hz. Âdem'le başlamış ve son peygamber Hz. Muhammed (sav) ile tamamlanmıştır. Peygamberler müjdeler, uyarır ve kulluğun nasıl yapılacağını gösterir (Nisa 163-165; Davud'a (as) Zebur verildiği de burada geçer).</p>
<h3>5) Sorumluluk</h3>
<p>Akıl sağlığı yerinde, ergenlik çağına ulaşmış ve dinin emir ve yasaklarından sorumlu kişiye <b>mükellef</b> denir. Kulluk için Allah'ı (cc) tanımak gerekir; bu <b>marifet</b>tir. İnsan nimete şükretmeli, sıkıntıya sabretmeli; adil ve yardımsever olmalıdır.</p>
${karistirma([
  "<b>Fıtrat</b> doğuştandır; <b>ilim</b> ise sonradan öğrenilebilir.",
  "<b>Tefekkür</b> düşünme işidir; <b>marifet</b> o yolla varılan derin tanıma ve bilgidir.",
  "<b>Vahiy</b> insanın kendi aklıyla ürettiği bilgi değildir; Allah'tan (cc) peygambere bildirilir."])}
${ozet(["İnsan hakikati arar, sorgular, düşünür.", "Bilgi yolları: duyular, akıl, doğru haber (vahiy).", "Fıtrat doğuştan inanma yeteneğini de içerir.", "Mükellef insan vahye kulak verip sorumlu davranır."])}`,
    basit: `<p>Yeni bir fotoğraf makinesi aldığını düşün. Bakarsın (<b>duyu</b>), düğmelerin ne işe yaradığını çözmeye çalışırsın (<b>akıl</b>), ama makineyi yapanın kullanım kılavuzu da işini kolaylaştırır.</p>
<p>Kitaba göre hayat için de böyledir: insan duyularını ve aklını kullanır; akılla bilemeyeceği konularda <b>vahiy</b> ona rehberlik eder.</p>`,
    maddeler: ["Tefekkürü kendi cümlemle açıkladım", "Duyu, akıl ve vahyin görevlerini söyledim", "Fıtratı örnekle anlattım", "Vahye neden ihtiyaç olduğunu açıkladım", "Mükellef kime denir söyledim"],
    sorular: [
      S(1, "Derin düşünmek, fikir yürütmek anlamına gelen kavram hangisidir?", ["Tefekkür", "Tövbe", "Hamt", "Emanet"], "Tefekkür derin düşünmektir."),
      S(1, "Bilgi edinmenin ilk kaynakları hangisidir?", ["Duyular", "Rüyalar", "Zanlar", "Söylentiler"], "Çevremizi önce duyularla algılarız."),
      S(2, "Duyularla elde edilen bilgiyi muhakeme edip doğruyu yanlıştan ayıran nedir?", ["Akıl", "Nefis", "Zan", "Alışkanlık"], "Akıl verileri değerlendirir."),
      S(2, "Aklın ve duyuların ötesindeki bilgilere hangi yolla ulaşılır?", ["Vahiy", "Deney", "Gözlem", "Tahmin"], "Bu bilgiler doğru haber olan vahiyle bildirilir."),
      S(2, "Aşağıdakilerden hangisi kitapta güvenilir bilgi kaynakları arasında sayılır?", ["Selim akıl", "Rüya", "Zan", "Kişisel his"], "Selim akıl, doğru haber ve salim duyular."),
      S(3, "Aşağıdakilerden hangisi bilgi edinmede nesnel bir yol değildir?", ["Yalnız hislerine güvenip kesin bilgiye ulaştığını söylemek", "Gözlem yapıp üzerinde düşünmek", "Duyularla elde edileni akıl süzgecinden geçirmek", "Vahyin bildirdiğine başvurmak"], "His ve içgüdü kişiye özeldir."),
      S(1, "Vahiy kimlerin aracılığıyla insanlara ulaşır?", ["Peygamberler", "Filozoflar", "Şairler", "Hükümdarlar"], "Vahiy peygamberler aracılığıyla bildirilir."),
      S(1, "Vahiy hangi peygamberle başlamıştır?", ["Hz. Âdem", "Hz. Nuh", "Hz. İbrahim", "Hz. Muhammed (sav)"], "İlk insan ve ilk peygamber Hz. Âdem'dir."),
      S(1, "Vahiy hangi peygamberle tamamlanmıştır?", ["Hz. Muhammed (sav)", "Hz. İsa", "Hz. Musa", "Hz. Davud"], "Son peygamber Hz. Muhammed'dir (sav)."),
      S(2, "Kitapta geçen ayete göre Hz. Davud'a hangi kitap verilmiştir?", ["Zebur", "Tevrat", "İncil", "Kur'an"], "Nisa 163: Davud'a Zebur verildi."),
      S(1, "İnsanın doğuştan getirdiği, inanmayı da içeren yeteneğe ne denir?", ["Fıtrat", "Tövbe", "Marifet", "Amel"], "Bu fıtrattır."),
      S(2, "Fıtratla ilgili hangisi doğrudur?", ["Çalışmakla elde edilmez, doğuştandır.", "Yalnız yetişkinlikte kazanılır.", "Yalnız peygamberlerde bulunur.", "Okulda öğretilerek oluşur."], "Fıtrat yaratılışta vardır."),
      S(2, "“Her çocuk fıtrat üzere doğar.” hadisi neyi vurgular?", ["İnsanın yaratılışındaki inanmaya yatkınlığı", "Çocukların her şeyi bilerek doğduğunu", "Çocukların mükellef olduğunu", "Öğrenmeye gerek olmadığını"], "Hadis fıtrata dikkat çeker."),
      S(2, "Doğru yolu gösteren anlamındaki güzel isim hangisidir?", ["Hâdi", "Settar", "Mucib", "Tevvab"], "Hâdi, rehberlik edendir."),
      S(2, "Alak suresinin ilk ayetleri en çok hangisini öne çıkarır?", ["Okuma ve öğrenme", "Alışveriş kuralları", "Miras paylaşımı", "Yolculuk adabı"], "“Oku” emri ve insana bilmediğinin öğretilmesi."),
      S(2, "İnsan suresi 3. ayete göre yol gösterilen insan için hangisi söylenir?", ["İster şükreden olur ister nankör", "Hiç seçim yapamaz", "Her zaman doğruyu seçer", "Sorumlu tutulmaz"], "Tercih insana bırakılmış, yol gösterilmiştir."),
      S(2, "Hay bin Yakzan adlı eserin yazarı kimdir?", ["İbni Tufeyl", "İbni Sina", "Farabi", "Gazali"], "Eser Endülüslü düşünür İbni Tufeyl'indir."),
      S(3, "Hay bin Yakzan örneği en çok neyi gösterir?", ["Gözlem ve akıl yürütmenin yaratıcıyı düşünmeye götürebileceğini", "İnsanın hiçbir şey öğrenemeyeceğini", "Bilginin yalnız kitaptan geldiğini", "Doğanın düzensiz olduğunu"], "Hay doğayı gözlemleyip yaratıcı fikrine ulaşır."),
      S(1, "Dinin emir ve yasakları karşısında sorumlu kişiye ne denir?", ["Mükellef", "Müşrik", "Müellif", "Mucib"], "Mükellef sorumluluk taşıyan kişidir."),
      S(2, "Kitaptaki tanıma göre mükellefte hangisi aranır?", ["Akli dengesinin yerinde ve ergen olması", "Zengin olması", "Yetmiş yaşını geçmesi", "Bir mesleğinin bulunması"], "Akıl sağlığı ve ergenlik çağı."),
      S(2, "Derin düşünmeyle bir şeyin hakikatini anlama, irfan anlamındaki kavram hangisidir?", ["Marifet", "Nefis", "İkrar", "Emanet"], "Marifet hakikati kavramaktır."),
      S(2, "İnsanın hakikatten sapmasına yol açabilen özellik hangisidir?", ["Nefsin kötü isteklerine uyması", "Tefekkür etmesi", "Vahye kulak vermesi", "Şükretmesi"], "Nefsin kötü istekleri insanı saptırabilir."),
      S(3, "İnsanın vahye ihtiyaç duymasının en doğru gerekçesi hangisidir?", ["Akıl ve duyuların her bilgiye ulaşamaması", "Aklın hiçbir işe yaramaması", "Duyuların her zaman yanlış olması", "Bilimle uğraşmanın yasak olması"], "Akıl ve duyular değerlidir ama sınırlıdır."),
      S(2, "Aşağıdakilerden hangisi peygamberlerin gönderiliş amaçlarından değildir?", ["İnsanların seçme gücünü ortadan kaldırmak", "Müjdelemek", "Uyarmak", "Kulluğun nasıl olacağını göstermek"], "İnsan yine tercih yapar; peygamber rehberlik eder."),
      S(3, "Zor bir durumda sabreden, nimete şükreden kişi hangi bilinçle davranmaktadır?", ["Dünya hayatının imtihan olduğu bilinciyle", "Hiçbir sorumluluğu olmadığı düşüncesiyle", "Her şeyin amaçsız olduğu düşüncesiyle", "Yalnız kendi çıkarı düşüncesiyle"], "Kitap sabır ve şükrü bu sorumlulukla anlatır."),
      S(2, "Al-i İmran 190'a göre göklerin, yerin, gece ve gündüzün yaratılışında kimler için ibretler vardır?", ["Selim akıl sahipleri", "Yalnız zenginler", "Düşünmeyenler", "Yalnız çocuklar"], "Aklını kullananlar ibret alır."),
      S(3, "“Çevremi gözlemledim, sonra düzenin nedeni üzerinde düşündüm.” diyen biri sırayla nelerden yararlanmıştır?", ["Duyular ve akıl", "Rüya ve zan", "Akıl ve rüya", "Zan ve duyular"], "Gözlem duyuyla, düşünme akılla olur.")
    ],
    acik: [
      A("İnsanın doğru bilgiye ulaşma yollarını örneklerle açıklayınız.", ["Duyular: gözlem örneği", "Akıl: muhakeme örneği", "Vahiy: akıl ve duyularla ulaşılamayan bilgi", "Kişiye özel yolların herkes için kesin bilgi olmadığı"]),
      A("İnsan akıl sahibi olduğu hâlde neden vahye ve peygamberlere ihtiyaç duyar?", ["Akıl ve duyuların sınırlı olması", "Nefsin isteklerine uyup yanılabilme", "İnanç, ahlak ve anlam konularında rehberlik", "Peygamberlerin müjdeleyip uyarması ve kulluğu göstermesi"]),
      A("Fıtrat, tefekkür ve vahiy kavramlarını kullanarak “doğruyu arayan insan” konulu kısa bir yazı yazınız.", ["Fıtratın doğuştan yetenek olduğu", "Tefekkürün derin düşünme olduğu", "Vahyin peygamberle gelen ilahi bilgi olduğu", "Üç kavramın birbiriyle ilişkisi"])
    ],
    uret: n => uret("d2", [...dogruYanlis("Doğruyu arayan insan", d2Dogru, d2Yanlis), ...eslestir(d2Cift)], n),
    kartlar: [["Derin düşünme", "tefekkür"], ["Doğuştan getirilen yetenek", "fıtrat"], ["Peygamberlerle bildirilen ilahi bilgi", "vahiy"], ["Dinen sorumlu kişi", "mükellef"], ["Hakikati derinden tanıma, irfan", "marifet"], ["Doğru yolu gösteren (güzel isim)", "Hâdi"], ["Bilginin ilk kaynakları", "duyular"], ["Verileri değerlendirip ayırt eden", "akıl"], ["İlk vahiy alan peygamber", "Hz. Âdem"], ["Son peygamber", "Hz. Muhammed (sav)"], ["Hay bin Yakzan'ın yazarı", "İbni Tufeyl"], ["Hz. Davud'a verilen kitap", "Zebur"]]
  };

  // =====================================================================
  // d3 · İbadet ve Dua Eden Bir Varlık Olarak İnsan
  // =====================================================================
  const d3Dogru = [
    ["İbadet, Allah'ın (cc) rızasına uygun bütün davranışları kapsar.", "İbadet yalnız belli vakitlerdeki görevler değildir."],
    ["Dua ister sesli ister sessiz edilebilir.", "Önemli olan samimiyettir."],
    ["Dua, ibadetin özüdür.", "Kitapta Tirmizi'den aktarılan hadis."],
    ["Kur'an okumak Allah (cc) ile iletişim kurmaktır.", "Kur'an Allah'ın (cc) kelamıdır."],
    ["Anne babaya iyi davranmak ibadet niteliği taşır.", "Güzel davranışlar da ibadet sayılır."],
    ["Tövbe, günahtan pişman olup bir daha yapmamaya karar vermektir.", "Tövbenin anlamı budur."],
    ["Duada Allah'ın (cc) güzel isimleriyle niyaz edilebilir.", "Araf 180."],
    ["Dua yalnız istemek değil, şükretmek ve övmek için de edilir.", "Dua zikir, şükür ve tövbe içerebilir."],
    ["Namaz Kur'an'da dua (salat) sözcüğüyle de anılır.", "Kitap namazın önemini böyle belirtir."],
    ["Allah (cc) ile bağ, insanlarla ilişkilere de yansır.", "Samimi kulluk ahlakı güzelleştirir."]
  ];
  const d3Yanlis = [
    ["İbadet yalnızca namazdan ibarettir.", "İbadet, Allah'ın (cc) rızasına uygun bütün davranışları kapsar."],
    ["Dua yalnız sıkıntıdayken edilmelidir.", "Yalnız zorda yalvarıp nimette yüz çevirmek kınanır (Fussilet 51)."],
    ["Dua yalnız yüksek sesle edilirse geçerlidir.", "Sessiz dua da samimi bir iletişimdir."],
    ["Tövbe, günaha devam ederken özür dilemektir.", "Tövbede günahı terk etme kararı vardır."],
    ["İnsanlara adil davranmanın ibadetle ilgisi yoktur.", "Adalet de ibadet niteliği taşır."],
    ["Bilmeden yapılan hatalar için tövbe edilmez.", "Bilerek veya bilmeyerek yapılan hatalar için tövbe edilir."],
    ["Dua yalnız insanın kendisi için bir şey istemesidir.", "Övgü, şükür ve sığınma da duadır."],
    ["Kur'an okumak ibadet sayılmaz.", "Hz. Peygamber her harfine sevap olduğunu bildirmiştir."],
    ["İbadetin insan ahlakına hiçbir etkisi yoktur.", "Kulluktaki samimiyet ahlakı güzelleştirir."]
  ];
  const d3Cift = [
    ["İbadet", "Allah'ın (cc) rızasına uygun yapılan bütün davranışlar"],
    ["Dua", "Kulun bütün benliğiyle Allah'a yönelip istek ve hâlini arz etmesi"],
    ["Tövbe", "Günahtan pişman olup onu terk etmeye karar verme"],
    ["Hamt", "Sevgi ve saygıyla Allah'ı (cc) övme ve yüceltme"],
    ["Mucib", "Dileklere karşılık veren"],
    ["Tevvab", "Tövbeleri çok kabul eden"],
    ["Settar", "Ayıpları ve kusurları örten"],
    ["Gaffar", "Bağışlaması sonsuz olan, günahları bol bol bağışlayan"],
    ["Afüv", "Hiçbir sorumluluk kalmayacak biçimde günahları affeden"]
  ];
  const d3 = {
    id: "d3", ad: "İbadet ve Dua Eden Bir Varlık Olarak İnsan", sayfa: "21-30",
    anlatim: `
<p>Evrendeki uyumu gören insan (Mülk 3) yaratıcısına hayranlık duyar; bu sevgi ve saygı kulluğa dönüşür. Allah (cc) ile bağ kurmak <b>dua, ibadet, tövbe ve Kur'an okumak</b> gibi salih amellerle olur.</p>
${bag}
<h3>1) İbadet</h3>
<p><b>İbadet</b>: boyun eğme, itaat, kulluk, tapınma demektir ve Allah'ın (cc) rızasına uygun <b>bütün davranışları</b> kapsar. Adil olmak, anne babaya iyi davranmak, iyiliği tavsiye edip kötülükten alıkoymak, büyüklere saygı, işini en güzel yapmaya çalışmak da ibadet niteliği taşır.</p>
<p><b>Hamt</b>, sevgi ve saygıyla Allah'ı (cc) anıp yüceltmek, emirlerine uyup yasaklarından kaçınmaktır. Namazda okunan <b>Fatiha</b> suresinde insan Rabbini över, “yalnız sana ibadet eder, yalnız senden yardım dileriz” anlamındaki sözlerle O'na yönelir ve doğru yolu ister.</p>
<p>Kitaptaki bir hadise göre kulun Rabbine en yakın olduğu an <b>secde</b> anıdır.</p>
<h3>2) Kur'an okumak</h3>
<p>Kur'an Allah'ın (cc) kelamıdır; dünya hayatı için ilkeler sunar, ahireti tanıtır. Bir hadiste Kur'an'dan okunan her harfe iyilik (on katı sevap) olduğu bildirilir.</p>
<h3>3) Dua</h3>
<p><b>Dua</b>, kulun bütün benliğiyle Allah'a (cc) yönelip istekte bulunması, O'nu övmesi ve şükretmesidir; bir <b>zikir ve ibadettir</b>. Hz. Peygamber “Dua, ibadetin özüdür.” buyurmuştur. Bakara 186'da Allah'ın (cc) kullarına yakın olduğu ve dua edene karşılık verdiği, Furkan 77'de duanın insana değer kazandırdığı bildirilir.</p>
<p>Kur'an'daki dua örnekleri: Fatiha suresi; dünyada da ahirette de iyilik isteme (Bakara 201); namazı devamlı kılanlardan olmayı isteme (İbrahim 40-41).</p>
<p>Dua yalnız yardım çağrısı <b>değildir</b>: şükür, tövbe, merhamet dileme ya da yalnızca Allah (cc) ile konuşmak için de edilir. Nimette yüz çevirip yalnız kötülük gelince yalvaran kişi kınanır (Fussilet 51). Afet, kayıp, hastalık gibi zorluklarda dua sabır, teselli ve ümit verir.</p>
<h3>4) Tövbe</h3>
<p><b>Tövbe</b>, bilerek ya da bilmeyerek yapılan hata ve günahtan pişman olup onu terk etmeye ve bir daha yapmamaya karar vermektir. Zulmünden sonra tövbe edip kendini düzeltenin tövbesi kabul edilir (Maide 39).</p>
<h3>5) Duada güzel isimler (esmayıhüsna)</h3>
<table><tr><th>İsim</th><th>Anlamı</th></tr>
<tr><td>Mucib</td><td>Dileklere karşılık veren</td></tr>
<tr><td>Tevvab</td><td>Tövbeleri çok kabul eden</td></tr>
<tr><td>Settar</td><td>Ayıp ve kusurları örten</td></tr>
<tr><td>Gaffar</td><td>Bağışlaması sonsuz olan, günahları bol bol bağışlayan</td></tr>
<tr><td>Afüv</td><td>Hiçbir sorumluluk kalmayacak biçimde affeden</td></tr></table>
${karistirma([
  "<b>Settar</b> kusuru <b>örter</b>; <b>Tevvab</b> tövbeyi <b>kabul eder</b>; <b>Mucib</b> duaya <b>karşılık verir</b>.",
  "<b>Dua</b> da bir ibadettir; ibadetten ayrı bir şey değildir.",
  "<b>Hamt</b> övgü ve yüceltmedir; <b>tövbe</b> günahtan dönüştür."])}
${ozet(["Bağ kurma yolları: dua, ibadet, tövbe, Kur'an okumak.", "İbadet geniştir: güzel davranışlar da girer.", "Dua ibadetin özüdür; her durumda edilir.", "Tövbe: pişmanlık, terk, bir daha yapmama kararı."])}`,
    basit: `<p>Sevdiğin biriyle bağını nasıl korursun? Onunla konuşur, sözünü dinler, teşekkür eder, hata yapınca özür dilersin.</p>
<p>Kitaba göre Allah (cc) ile bağ da böyle canlı tutulur: <b>dua</b> ile konuşmak, <b>Kur'an</b> okuyarak O'nun sözünü dinlemek, <b>hamt</b> ile şükretmek, <b>tövbe</b> ile hatadan dönmek. Güzel davranışlar da ibadettir.</p>`,
    maddeler: ["İbadetin geniş anlamını örnekle anlattım", "Duayı ve yalnız yardım istemek olmadığını açıkladım", "Tövbenin şartlarını (pişmanlık, terk, karar) söyledim", "En az üç güzel ismi anlamıyla söyledim", "İbadetin insan ilişkilerine etkisini anlattım"],
    sorular: [
      S(1, "Aşağıdakilerden hangisi Allah (cc) ile bağ kurma yollarından biri değildir?", ["Gösteriş yapmak", "Dua etmek", "Kur'an okumak", "Tövbe etmek"], "Bağ; dua, ibadet, tövbe ve Kur'an okumakla kurulur."),
      S(1, "İbadetin kapsamı için hangisi doğrudur?", ["Allah'ın (cc) rızasına uygun bütün davranışları kapsar.", "Yalnız yılda bir yapılan görevdir.", "Yalnız camide yapılanlardır.", "Yalnız yaşlılar içindir."], "İbadet geniş anlamlıdır."),
      S(2, "Aşağıdakilerden hangisi “ibadet” sözcüğünün anlamlarından değildir?", ["Büyüklenme", "Boyun eğme", "İtaat etme", "Kulluk etme"], "İbadet alçak gönüllülük ve kulluktur."),
      S(3, "Ödevini özenle yapan ve arkadaşına adil davranan bir öğrenci için kitaba göre hangisi söylenebilir?", ["Davranışları ibadet niteliği taşıyabilir.", "Bunların kullukla hiçbir ilgisi olamaz.", "Artık başka ibadet yapması gerekmez.", "Yalnız insanların övgüsü için çalışmalıdır."], "Adalet ve işi en güzel yapma ibadet niteliği taşır."),
      S(1, "Kitaptaki hadise göre kulun Rabbine en yakın olduğu an hangisidir?", ["Secde anı", "Yemek anı", "Uyku anı", "Yolculuk anı"], "Müslim'den aktarılan hadis."),
      S(2, "Fatiha suresinde kul hangisini ifade eder?", ["Yalnız Allah'a ibadet edip yalnız O'ndan yardım dilediğini", "Hiçbir yardıma muhtaç olmadığını", "Alışveriş kurallarını", "Yolculuk planını"], "Fatiha övgü, kulluk ve doğru yol isteği içerir."),
      S(2, "Fatiha suresinde Allah'tan (cc) özellikle ne istenir?", ["Doğru yola iletmesi", "Uzun yolculuk", "Şöhret", "Başkalarına üstünlük"], "“Bizi dosdoğru yola ilet” anlamındaki istek."),
      S(1, "Sevgi ve saygıyla Allah'ı (cc) övme ve yüceltme anlamındaki kavram hangisidir?", ["Hamt", "Tövbe", "Fıtrat", "İkrar"], "Hamt övgü ve yüceltmedir."),
      S(1, "Kur'an-ı Kerim okumak için hangisi doğrudur?", ["Allah (cc) ile iletişim kurmanın bir yoludur.", "İbadetle ilgisi yoktur.", "Yalnız bilim insanları okuyabilir.", "Yalnız sıkıntıda okunur."], "Kur'an Allah'ın kelamıdır; okumak ibadettir."),
      S(2, "Kitaptaki hadise göre “elif lâm mîm” okuyan kişi için kaç harf sayılır?", ["Üç", "Bir", "İki", "Dokuz"], "Elif, lâm ve mîm ayrı birer harftir."),
      S(1, "“Dua, ibadetin ... .” hadisi nasıl tamamlanır?", ["özüdür", "sonudur", "karşıtıdır", "engelidir"], "“Dua, ibadetin özüdür.” (Tirmizi)"),
      S(2, "Aşağıdakilerden hangisi duanın anlamına uygun değildir?", ["Kendini yeterli görüp Allah'tan yüz çevirmek", "Şükretmek", "O'na sığınmak", "Bağışlanma istemek"], "Dua Allah'a yönelmektir."),
      S(2, "Bakara 186'ya göre Allah (cc) için hangisi bildirilir?", ["Kullarına yakındır, dua edene karşılık verir.", "Kullarından uzaktır.", "Yalnız sesli duayı duyar.", "Yalnız peygamberleri işitir."], "Ayet yakınlık ve duaya cevap bildirir."),
      S(2, "Fussilet 51'de nasıl bir tutum kınanır?", ["Nimette yüz çevirip kötülük gelince yalvarmak", "Her durumda şükretmek", "Sessizce dua etmek", "Günahtan tövbe etmek"], "Yalnız sıkıntıda hatırlamak eleştirilir."),
      S(2, "“Dünyada da ahirette de iyilik ver” anlamındaki dua hangi ayettedir?", ["Bakara 201", "Tin 4", "Rum 22", "Asr 3"], "Bakara 201 en çok okunan dualardandır."),
      S(2, "Namazı devamlı kılanlardan olmayı isteyen dua hangi surede geçer?", ["İbrahim", "Asr", "Tin", "Rum"], "İbrahim 40-41."),
      S(1, "Günahtan pişman olup onu terk etmeye karar vermeye ne denir?", ["Tövbe", "Hamt", "Marifet", "Tefekkür"], "Tövbe dönüştür."),
      S(2, "Aşağıdakilerden hangisi tövbede bulunması gerekenlerden değildir?", ["Aynı günahı yeniden yapmayı planlamak", "Pişmanlık duymak", "Günahı bırakmak", "Bir daha yapmamaya karar vermek"], "Tövbede geri dönmeme kararı vardır."),
      S(1, "“Tövbeleri çok kabul eden” anlamındaki isim hangisidir?", ["Tevvab", "Settar", "Mucib", "Hâdi"], "Tevvab."),
      S(1, "“Ayıpları ve kusurları örten” anlamındaki isim hangisidir?", ["Settar", "Tevvab", "Mucib", "Alîm"], "Settar."),
      S(2, "“Dileklere karşılık veren” anlamındaki isim hangisidir?", ["Mucib", "Settar", "Gaffar", "Afüv"], "Mucib."),
      S(3, "Hatasının insanlar arasında açığa vurulmamasını ve örtülmesini dileyen kişi en çok hangi isimle dua eder?", ["Settar", "Mucib", "Alîm", "Hâdi"], "Settar kusurları örtendir."),
      S(3, "Doğru yolu bulmak için dua eden kişiye en uygun isim hangisidir?", ["Hâdi", "Settar", "Afüv", "Tevvab"], "Hâdi doğru yolu gösterendir."),
      S(2, "Duada Allah'ın (cc) güzel isimlerini söylemenin adı hangi kavramla ilgilidir?", ["Esmayıhüsna", "Ahsenitakvim", "Mükellef", "Nutfe"], "Güzel isimlere esmayıhüsna denir."),
      S(2, "Deprem sonrası dua eden bir kişi için duanın katkısı kitaba göre hangisidir?", ["Sabır, teselli ve ümit vermesi", "Sorumluluktan kurtarması", "Tedbiri gereksiz kılması", "Başkalarına yardımı engellemesi"], "Dua zorluklara sabretmeye destek olur."),
      S(3, "İbadet ve duanın toplumsal hayata yansıması için en uygun örnek hangisidir?", ["Kulluğunda samimi kişinin insanlara karşı adil ve saygılı olması", "İbadet eden kişinin komşularını küçük görmesi", "Dua edenin hiç çalışmaması", "İbadetin yalnız gösteriş için yapılması"], "Samimi kulluk ahlakı güzelleştirir."),
      S(3, "“Dua yalnız yardım çağrısı değildir.” sözünü en iyi destekleyen örnek hangisidir?", ["Bir isteği olmadan nimetler için şükretmek", "Sınav günü yalnız başarı istemek", "Hastalanınca yalnız şifa istemek", "Kaybolan eşyasını bulmayı istemek"], "Şükür de duadır.")
    ],
    acik: [
      A("“Dua, ibadetin özüdür.” sözünün verdiği mesajı bir örnekle açıklayınız.", ["Duada Allah'a yönelme ve teslimiyet", "Yüceltme ile isteğin birlikte bulunması", "Duanın bir ibadet ve zikir olduğu", "Uygun bir örnek"]),
      A("İbadetin yalnız belli vakitlerde yapılan görevlerden oluşmadığını örneklerle açıklayınız.", ["İbadetin geniş tanımı", "Adil olmak", "Anne babaya iyi davranmak, büyüklere saygı", "İyiliği tavsiye etmek, işini güzel yapmak"]),
      A("Tövbenin ne olduğunu ve insana ne kazandırdığını açıklayınız.", ["Pişmanlık duyma", "Günahı terk etme", "Bir daha yapmama kararı", "Yaratılıştaki temizliğe dönme fırsatı"]),
      A("İbadet ve duanın insanın hayatına katkılarını açıklayınız.", ["Allah ile bağ kurma", "Zorlukta sabır, teselli ve ümit", "Şükür bilinci", "Ahlakın ve insan ilişkilerinin güzelleşmesi"])
    ],
    uret: n => uret("d3", [...dogruYanlis("İbadet ve dua", d3Dogru, d3Yanlis), ...eslestir(d3Cift)], n),
    kartlar: [["Allah'ın rızasına uygun bütün davranışlar", "ibadet"], ["Allah'a yönelip istek ve hâlini arz etme", "dua"], ["Günahtan pişman olup dönme", "tövbe"], ["Allah'ı övme ve yüceltme", "hamt"], ["Dileklere karşılık veren", "Mucib"], ["Tövbeleri çok kabul eden", "Tevvab"], ["Kusurları örten", "Settar"], ["Günahları bol bol bağışlayan", "Gaffar"], ["Sorumluluk kalmayacak biçimde affeden", "Afüv"], ["Hadise göre ibadetin özü olan", "dua etmek"], ["Kulun Rabbine en yakın olduğu an", "secde"], ["Allah'ın güzel isimleri", "esmayıhüsna"]]
  };

  // =====================================================================
  // d4 · Kur'an'dan Mesajlar: Rum suresi 17-27
  // =====================================================================
  const d4Dogru = [
    ["Rum suresi Mekke Dönemi'nde indirilmiştir.", "Sure Mekkîdir."],
    ["Rum suresi altmış ayettir.", "30. sure, 60 ayet."],
    ["İnsanın topraktan yaratılması Allah'ın (cc) delillerindendir.", "20. ayet."],
    ["Eşler arasındaki sevgi ve merhamet Allah'ın (cc) delillerindendir.", "21. ayet."],
    ["Dillerin ve renklerin farklılığı Allah'ın (cc) delillerindendir.", "22. ayet."],
    ["Uyku ve geçim arama Allah'ın (cc) delilleri arasında anılır.", "23. ayet."],
    ["Yağmurla yeryüzünün canlanması yeniden dirilişi düşündürür.", "24. ayet."],
    ["Göklerde ve yerde bulunanlar Allah'a (cc) aittir.", "26. ayet."],
    ["Varlığı ilk kez yaratan, onu tekrar edecek olan Allah'tır (cc).", "27. ayet."],
    ["Yaratılıştan gelen farklılıklar üstünlük sebebi değildir.", "Farklılık tanışma ve kaynaşma vesilesidir."]
  ];
  const d4Yanlis = [
    ["Rum suresi Medine Dönemi'nde indirilmiştir.", "Mekke Dönemi'nde indirilmiştir."],
    ["İnsanlar renklerine göre üstünlük kazanır.", "Değer takvaya göredir."],
    ["Dil farklılığı insanların ayrışması içindir.", "Tanışma ve kaynaşma vesilesidir."],
    ["Yeniden diriltmek Allah (cc) için zordur.", "27. ayet: O'na pek kolaydır."],
    ["Rum suresi 17-27 peygamber kıssalarını sırayla anlatır.", "Ayetler Allah'ın (cc) delillerini ve dirilişi anlatır."],
    ["Aile içinde merhametin bu ayetlerle ilgisi yoktur.", "21. ayet sevgi ve merhametten söz eder."],
    ["Yeryüzü ölümünden sonra hiç canlandırılmaz.", "19 ve 24. ayetler canlandırmadan söz eder."],
    ["Ayetlerdeki delilleri düşünmeye gerek yoktur.", "Düşünen, bilen, işiten, aklını kullananlar anılır."],
    ["Çalışmak bu ayetlerde kötülenir.", "Allah'ın (cc) lütfundan nasip aramak anılır."]
  ];
  const d4Cift = [
    ["17-18. ayetler", "Akşam, sabah, gündüzün sonu ve öğle vakti Allah'ı tespih etme"],
    ["19. ayet", "Ölüden diriyi, diriden ölüyü çıkarma"],
    ["20. ayet", "İnsanın topraktan yaratılıp yeryüzüne yayılması"],
    ["21. ayet", "Eşler, huzur, sevgi ve merhamet"],
    ["22. ayet", "Göklerin ve yerin yaratılışı, dil ve renk farklılığı"],
    ["23. ayet", "Uyku ve Allah'ın lütfundan nasip arama"],
    ["24. ayet", "Şimşek, yağmur ve yeryüzünün canlanması"],
    ["27. ayet", "Yaratmayı başlatan ve tekrar eden; en yüce sıfat"]
  ];
  const d4 = {
    id: "d4", ad: "Kur'an'dan Mesajlar: Rum Suresi 17-27", sayfa: "31-36",
    anlatim: `
<p><b>Rum suresi</b> Kur'an'ın 30. suresidir, <b>60 ayettir</b>, <b>Mekke Dönemi</b>'nde indirilmiştir. Adını 2. ayetteki “Rum” sözcüğünden alır. Geçmiş inkârcı toplumlardan ibret alınmasını, ahiret inancını, Allah'ın (cc) varlığı, birliği ve kudretini; insan fıtratını, insanların yaptıklarıyla ortaya çıkan olumsuzlukları ve kıyameti konu edinir.</p>
<h3>17-27. ayetlerin mesajları</h3>
<table><tr><th>Ayet</th><th>Anlatılan</th><th>Mesaj</th></tr>
<tr><td>17-18</td><td>Akşam, sabah, gündüzün sonu, öğle vakti tespih; göklerde ve yerde hamt O'nundur.</td><td>Âlimler tespihi “namaz kılın” diye yorumlamıştır.</td></tr>
<tr><td>19</td><td>Ölüden diri, diriden ölü; ölümünden sonra canlanan yeryüzü.</td><td>Siz de diriltileceksiniz.</td></tr>
<tr><td>20</td><td>Topraktan yaratılan insanlar yeryüzüne yayıldı.</td><td>İnsanın yaratılışı delildir.</td></tr>
<tr><td>21</td><td>Kendi türünden eşler; huzur, sevgi, merhamet.</td><td>Toplumun temeli ailedir. (Düşünenler için ibret.)</td></tr>
<tr><td>22</td><td>Gökler ve yer; dil ve renk farklılığı.</td><td>Farklılık üstünlük değil, tanışma vesilesidir. (Bilenler için.)</td></tr>
<tr><td>23</td><td>Gece ve gündüz uyku; lütfundan nasip arama.</td><td>Dinlen, çalış; kazancın Allah'ın lütfu olduğunu bil. (İşitenler için.)</td></tr>
<tr><td>24</td><td>Korku ve ümit veren şimşek; yağmurla dirilen yeryüzü.</td><td>Ölüleri diriltmeye delil. (Aklını kullananlar için.)</td></tr>
<tr><td>25</td><td>Gök ve yer O'nun buyruğuyla durur; bir çağrıyla çıkılır.</td><td>Kıyamet ve diriliş.</td></tr>
<tr><td>26</td><td>Göklerde ve yerde olan her şey O'nundur, O'na boyun eğer.</td><td>Her şey O'nun emri altındadır; insan inanma konusunda imtihan edilir.</td></tr>
<tr><td>27</td><td>İlk yaratan ve tekrar edecek olan O'dur; bu O'na kolaydır.</td><td>En yüce sıfat O'nundur; mutlak galip ve hikmet sahibidir.</td></tr></table>
<h3>Kavramlar</h3>
<p><b>Tespih:</b> Allah'ın (cc) yüce ve her eksiklikten uzak olduğunu inanç, söz ve davranışla göstermek. <b>Hamt:</b> bütün yüceltme türlerini içeren, saygıyla yapılan övgü; “Elhamdülillah” sık kullanılan ifadesidir ve Fatiha suresi hamt sözcüğüyle başlar.</p>
${dikeyAkis("Ayetlerdeki diriliş benzetmesi", ["Kurumuş, ölü toprak", "Yağmur yağar", "Toprak canlanır", "İnsanlar da diriltilecek"])}
${hatirla("Fıtrat", "Aynı surenin 30. ayeti insanın üzerinde yaratıldığı fıtrattan söz eder.")}
${karistirma([
  "<b>Tespih</b>: eksiklikten uzak bilme; <b>hamt</b>: övgü ve şükran.",
  "21. ayet <b>eşler</b>, 22. ayet <b>dil ve renk</b>, 23. ayet <b>uyku ve çalışma</b>.",
  "Dil ve renk farkı üstünlük sebebi <b>değildir</b>; kitaba göre değer takvaya göredir."])}
${ozet(["Rum: 30. sure, 60 ayet, Mekke.", "17-27: Allah'ın delilleri, ibadet ve diriliş.", "İnsan, aile, diller, uyku, yağmur birer delildir.", "Delilleri düşünen, bilen, işiten, aklını kullanan kavrar."])}`,
    basit: `<p>Bir resme bakınca bir ressamı olduğunu düşünürsün. Bu ayetler de “Çevrene bak!” der: insanın topraktan yaratılması, aile sevgisi, farklı diller, uyku, yağmur...</p>
<p>Kitaba göre bunlar Allah'ın (cc) varlığının ve gücünün işaretleridir. Kuru toprağı yağmurla canlandıran, insanları da yeniden diriltebilir.</p>`,
    maddeler: ["Rum suresinin sırasını, ayet sayısını ve indiği dönemi söyledim", "17-18. ayetlerdeki tespih ve namaz mesajını anlattım", "En az üç delil saydım", "Yağmur örneğiyle yeniden dirilişi açıkladım", "Dil ve renk farklılığının mesajını söyledim"],
    sorular: [
      S(1, "Rum suresi Kur'an'ın kaçıncı suresidir?", ["30", "20", "36", "60"], "30. suredir."),
      S(1, "Rum suresi kaç ayettir?", ["60", "30", "27", "77"], "60 ayettir."),
      S(1, "Rum suresi hangi dönemde indirilmiştir?", ["Mekke Dönemi", "Medine Dönemi", "Hicretin onuncu yılı", "Veda Haccı sırasında"], "Mekkîdir."),
      S(2, "Rum suresi adını nereden alır?", ["2. ayette geçen Rum kelimesinden", "17. ayetteki namaz vaktinden", "Bir peygamberin adından", "Yağmur olayından"], "Ad, 2. ayetteki kelimeden gelir."),
      S(2, "Aşağıdakilerden hangisi Rum suresinin ağırlıklı konularından değildir?", ["Miras paylarının hesaplanması", "Ahiret inancı", "Allah'ın (cc) kudreti", "Geçmiş toplumlardan ibret alma"], "Miras hesabı sayılan konulardan değildir."),
      S(2, "17-18. ayetlerdeki “tespih edin” ifadesini İslam âlimleri nasıl yorumlamıştır?", ["Namaz kılın", "Yolculuk edin", "Ticaret yapın", "Uyuyun"], "Tespih namazla yorumlanmıştır."),
      S(1, "Allah'ı (cc) her eksiklikten uzak bilip bunu ifade etmeye ne denir?", ["Tespih", "Tövbe", "İkrar", "İrade"], "Bu tespihtir."),
      S(2, "Hangi surenin ilk ayeti hamt sözcüğüyle başlayan örnek olarak anılır?", ["Fatiha", "Asr", "Tin", "Mülk"], "Fatiha hamt ile başlar."),
      S(2, "19. ayetteki yeryüzünün canlanması örneği neye işaret eder?", ["Ahirette yeniden dirilmeye", "Dil farklılığına", "Aile kurmaya", "Ticaretin önemine"], "Diriliş mümkündür."),
      S(1, "20. ayete göre insanların yaratılışıyla ilgili hangisi delildir?", ["Topraktan yaratılmaları", "Ateşten yaratılmaları", "Işıktan yaratılmaları", "Kendiliklerinden var olmaları"], "İnsan topraktan yaratılmıştır."),
      S(1, "21. ayete göre eşler arasında ne var edilmiştir?", ["Sevgi ve merhamet", "Rekabet ve kıskançlık", "Korku ve kuşku", "Uzaklık ve ilgisizlik"], "Huzur için sevgi ve merhamet."),
      S(2, "21. ayet toplumun hangi temeline dikkat çeker?", ["Aile", "Ordu", "Pazar", "Liman"], "İslam'da toplumun temeli ailedir."),
      S(1, "22. ayette delil olarak sayılan farklılıklar hangileridir?", ["Dil ve renk", "Boy ve kilo", "Meslek ve gelir", "Ev ve eşya"], "Dillerin ve renklerin farklılığı."),
      S(3, "Farklı dil konuşan bir sınıf arkadaşına karşı 22. ayetin mesajına en uygun tutum hangisidir?", ["Onu tanımaya çalışmak ve üstünlük taslamamak", "Onunla alay etmek", "Onu gruba almamak", "Kendi dilini üstünlük sebebi saymak"], "Farklılık tanışma vesilesidir."),
      S(2, "Kitaba göre insanlar neye göre değer kazanır?", ["Takva", "Renk", "Dil", "Servet"], "Değer takvaya göredir."),
      S(2, "23. ayet hangi iki ihtiyaca değinir?", ["Dinlenme (uyku) ve çalışma", "Yemek ve giyim", "Yolculuk ve barınma", "Oyun ve spor"], "Uyku ve lütuftan nasip arama."),
      S(3, "Çalışıp başarılı olan bir kişi 23. ayetin mesajına göre nasıl düşünmelidir?", ["Emek vermeli, kazancının Allah'ın (cc) lütfu olduğunu bilmeli", "Çalışmadan beklemeli", "Dinlenmeyi tamamen bırakmalı", "Her şeyi yalnız kendinden bilip övünmeli"], "Çalışma ve lütuf birlikte anlatılır."),
      S(1, "24. ayette şimşek insanlara hangi duyguları yaşatır?", ["Korku ve ümit", "Öfke ve kin", "Utanç ve gurur", "Sıkılma ve ilgisizlik"], "Yıldırım korkusu ve yağmur ümidi."),
      S(2, "24. ayette gökten su indirilmesiyle ne olur?", ["Ölümünden sonra yeryüzü dirilir", "Diller farklılaşır", "Gece uzar", "Yıldızlar söner"], "Toprak canlanır."),
      S(2, "25. ayete göre gök ve yer nasıl durmaktadır?", ["Allah'ın (cc) buyruğuyla", "Kendiliğinden", "İnsanların çabasıyla", "Rastlantıyla"], "O'nun emriyle."),
      S(2, "26. ayete göre göklerde ve yerde bulunanlar için hangisi söylenir?", ["Hepsi Allah'a (cc) aittir ve boyun eğmiştir.", "Hiçbirinin sahibi yoktur.", "Yalnız insanlar O'na aittir.", "Kendi kanunlarını kendileri koyar."], "Her şey O'nun emri altındadır."),
      S(2, "27. ayete göre yaratmayı tekrar etmek Allah (cc) için nasıldır?", ["Pek kolaydır", "Çok zordur", "İmkânsızdır", "Başkasının yardımına bağlıdır"], "O'na pek kolaydır."),
      S(2, "27. ayetteki “mutlak galip” ve “hikmet sahibi” ifadeleri kime aittir?", ["Allah'a (cc)", "İlk insana", "Meleklere", "Eski toplumlara"], "Aziz ve Hakîm sıfatları."),
      S(3, "“Kuru toprağı yağmurla canlandıran Allah, ölüleri de diriltir.” çıkarımı hangi inançla ilgilidir?", ["Ahiret", "Kulluk vakitleri", "Dil farklılığı", "Aile düzeni"], "Ahiretteki diriliş."),
      S(3, "Aşağıdakilerden hangisi 17-27. ayetlerde değinilen konulardan değildir?", ["Orucun nasıl tutulacağı", "İnsanın yaratılışı", "Ahiret hayatının varlığı", "Düşünmenin önemi"], "Bu ayetlerde orucun ayrıntıları anlatılmaz."),
      S(3, "Ayetlerde düşünen, bilen, işiten, aklını kullanan toplumların anılması neyi gösterir?", ["Delillerin fark edilmesi için düşünüp aklı kullanmak gerektiğini", "İbretlerin yalnız bir aileye ait olduğunu", "Düşünmenin yasaklandığını", "Delillerin anlaşılamayacağını"], "Akıl ve dikkat delilleri fark ettirir.")
    ],
    acik: [
      A("Rum suresi 20-23. ayetlerde sayılan delillerden üçünü yazıp mesajlarını açıklayınız.", ["Topraktan yaratılış", "Eşler arasındaki sevgi ve merhamet", "Dil ve renk farklılığı", "Uyku ve çalışma"]),
      A("Yeryüzünün yağmurla canlanması örneği yeniden dirilişi nasıl anlatır?", ["Ölü toprağın canlanması", "Allah'ın (cc) kudreti", "İnsanların da diriltileceği", "Yaratmayı tekrar etmenin O'na kolay olması"]),
      A("22. ayetin farklılıklarla ilgili mesajını günlük hayattan bir örnekle açıklayınız.", ["Farklılığın Allah'ın delillerinden olması", "Üstünlük sebebi olmaması", "Tanışma ve kaynaşma vesilesi olması", "Uygun bir örnek"])
    ],
    uret: n => uret("d4", [...dogruYanlis("Rum suresi 17-27", d4Dogru, d4Yanlis), ...eslestir(d4Cift)], n),
    kartlar: [["Rum suresinin sıra numarası", "30"], ["Rum suresinin ayet sayısı", "60"], ["Rum suresinin indiği dönem", "Mekke"], ["Allah'ı eksiklikten uzak bilme", "tespih"], ["Saygıyla Allah'a yöneltilen övgü", "hamt"], ["21. ayette eşler arasında var edilen", "sevgi ve merhamet"], ["22. ayette sayılan insan farklılıkları", "dil ve renk"], ["23. ayetteki dinlenme yolu", "uyku"], ["24. ayette korku ve ümit veren", "şimşek"], ["Kitaba göre insana değer kazandıran", "takva"], ["17-18. ayetlerdeki tespihin yorumu", "namaz"]]
  };

  window.DERSLER.push({
    id: "din", ad: "Din Kültürü ve Ahlak Bilgisi",
    uniteler: [{ id: "din-t1", ad: "1. Tema: Allah-İnsan İlişkisi", konular: [d1, d2, d3, d4] }]
  });
})();
