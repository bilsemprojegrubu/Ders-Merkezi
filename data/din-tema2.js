// Din Kültürü ve Ahlak Bilgisi 9 · 2. Tema: İslam'da İnanç Esasları (kitapta "2. Ünite")
// Konu sırası ve kavramlar MEB 9. Sınıf Din Kültürü ve Ahlak Bilgisi Ders Kitabı (Türkiye Yüzyılı Maarif Modeli), s. 44-70.
// Anlatım, şekiller ve sorular kitaptan kopyalanmadan yeniden yazıldı. Ayet ve hadisler yalnız kitapta geçtiği kadarıyla, anlamca aktarıldı.
// Kitapta olmayan genel bilgiler "ek bilgi" diye işaretlidir.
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
  const imanYolu = dikeyAkis("İmandan davranışa",
    ["Kalp ile tasdik (imanın geçerliliği)", "Dil ile ikrar (mümin olarak bilinme)", "Salih amel (imanın hayata yansıması)", "Allah (cc) ile bağ güçlenir"]);

  const esaslar = svg(150, "İman esasları: altı esas bir bütündür",
    kutu(100, 60, 120, 30, "İman", "kt") +
    kutu(4, 4, 96, 30, "Allah (cc)", "r0") + kutu(112, 4, 96, 30, "Melekler", "r1") + kutu(220, 4, 96, 30, "Kitaplar", "r2") +
    kutu(4, 116, 96, 30, "Peygamberler", "r3") + kutu(112, 116, 96, 30, "Ahiret", "r0") + kutu(220, 116, 96, 30, "Kader-kaza", "r1") +
    ok(120, 60, 70, 36) + ok(160, 60, 160, 36) + ok(200, 60, 250, 36) +
    ok(120, 90, 70, 114) + ok(160, 90, 160, 114) + ok(200, 90, 250, 114));

  const ahiretSirasi = dikeyAkis("Ahirete giden aşamalar (kitaptaki sıra)",
    ["Ölüm ve kabir hayatı", "Kıyamet (sûra ilk üfleyiş)", "Baas (yeniden diriliş)", "Haşir (toplanma)", "Hesap ve mizan (terazi)", "Sırat", "Cennet ya da cehennem"]);

  const birr = svg(150, "Bakara 177'de iyiliğin (birr) alanları",
    kutu(100, 60, 120, 30, "Birr (iyilik)", "kt") +
    kutu(4, 4, 130, 30, "İman", "r0") + kutu(186, 4, 130, 30, "İbadet", "r1") +
    kutu(4, 116, 130, 30, "Sosyal ahlak", "r2") + kutu(186, 116, 130, 30, "Bireysel ahlak", "r3") +
    ok(120, 60, 80, 36) + ok(200, 60, 240, 36) + ok(120, 90, 80, 114) + ok(200, 90, 240, 114));

  // =====================================================================
  // d5 · İman ve İmanın Mahiyeti
  // =====================================================================
  const d5Dogru = [
    ["İnanma duygusu insanda doğuştan (fıtri) bulunan bir ihtiyaçtır.", "Allah (cc) insanı O'na iman edebilecek kabiliyette yaratmıştır."],
    ["İmanın geçerli olması için kalp ile tasdik yeterlidir.", "İkrar, kişinin mümin olarak bilinmesi için gerekir."],
    ["İkrar, kalpteki imanın sözle açıklanmasıdır.", "Mümin muamelesi görmek için imanın ikrar edilmesi gerekir."],
    ["İman edilmesi gereken hususların hepsi tasdik edilmelidir.", "Bir kısmını kabul etmek yetmez."],
    ["İman ile salih amel arasında güçlü bir bağ vardır.", "İman iyi işlere yönlendirir, iyi işler de imanı kuvvetlendirir."],
    ["Kötü ameller imanın zayıflamasına sebep olur.", "Ameller imanı güçlendirebilir ya da zayıflatabilir."],
    ["Tahkiki iman delile, araştırmaya ve kavramaya dayanır.", "Naklî ve aklî delillerle bilinçli inanmaktır."],
    ["Taklidi iman, delile dayanmadan çevreyi taklitle oluşur.", "Bu iman itiraz karşısında sarsılabilir."],
    ["Bütün peygamberler tevhit inancını tebliğ etmiştir.", "Enbiya 25: Benden başka ilah yoktur, bana ibadet edin."],
    ["Din olgusu Hz. Âdem'den bu yana bütün topluluklarda var olmuştur.", "Geçmiş toplumların ibadet yerleri bunu gösterir."]
  ];
  const d5Yanlis = [
    ["İnanma ihtiyacı yalnız bazı toplumlara özgüdür.", "Kitaba göre her toplumda yüce bir varlık inancı görülür."],
    ["İmanın geçerliliği için dil ile söylemek tek başına yeter, kalbin önemi yoktur.", "İmanın geçerliliği kalp ile tasdike bağlıdır."],
    ["İman esaslarından yalnız birkaçını kabul eden kişi mümin olur.", "Hepsini tasdik etmek gerekir."],
    ["İman ile davranışların hiçbir ilişkisi yoktur.", "İman salih amele yönlendirir."],
    ["Taklidi iman, araştırma ve delile dayanan imandır.", "Bu tanım tahkiki imanındır."],
    ["Tahkiki iman sahibi hiçbir konuda düşünmez.", "Tahkiki iman tefekkür ve bilgiye dayanır."],
    ["Peygamberler birbirinden farklı tanrılara çağırmıştır.", "Hepsi tevhide çağırmıştır."],
    ["İnsanı yaratılışındaki inanma kabiliyetinden hiçbir şey uzaklaştıramaz.", "Bazı etkenler insanı bundan uzaklaştırabilir."],
    ["Kötü ameller imanı kuvvetlendirir.", "Kötü ameller imanın zayıflamasına sebep olur."]
  ];
  const d5Cift = [
    ["İman", "Allah'a (cc) ve peygamberlerin kesin olarak bildirdiklerine inanıp onaylamak"],
    ["Mümin", "İman eden, güvende olan ve güven veren kişi"],
    ["Tasdik", "Doğruluğunu kalpten kabul etmek"],
    ["İkrar", "Kalpteki imanı sözle açıklamak"],
    ["Fıtrat", "İnsanın doğuştan getirdiği yaratılış özelliği"],
    ["Amel", "Yapılan iş ve davranış"],
    ["Salih amel", "Allah'ın (cc) rızasını kazandıran iyi ve faydalı iş"],
    ["Taklidi iman", "Delile dayanmadan çevreyi taklit ederek inanmak"],
    ["Tahkiki iman", "Araştırıp delillerini kavrayarak inanmak"]
  ];
  const d5 = {
    id: "d5", ad: "İman ve İmanın Mahiyeti", sayfa: "46-49",
    anlatim: `
<p>İnsanın yeme, içme, uyuma gibi ihtiyaçları olduğu gibi <b>güvenme, sığınma ve inanma</b> ihtiyacı da vardır. Allah (cc) insanı, O'nun varlığını ve birliğini kavrayabilecek şekilde yaratmıştır. Bu yaratılış özelliğine <b>fıtrat</b> denir (Rum 30). Şanlıurfa'daki <b>Göbeklitepe</b> gibi eski ibadet yerleri bu ihtiyacın tarih boyunca var olduğunu gösterir.</p>
<p>Fıtrat inanmaya uygundur, ama bazı etkenler insanı ondan uzaklaştırabilir. Bu yüzden Allah (cc) peygamberler göndermiştir. Hepsi aynı şeye çağırmıştır: “Benden başka ilah yoktur, bana ibadet edin.” (Enbiya 25)</p>
<h3>1) İman ne demek?</h3>
<p><b>İman</b> sözlükte inanmak, tasdik etmek, güvende olmak anlamlarına gelir. Dinde: Allah'ın (cc) varlığına ve birliğine, peygamberlerin O'ndan alıp kesin olarak bildirdiklerine inanmak ve onları onaylamaktır. İman eden kişiye <b>mümin</b> denir. Mümin kendisi güvendedir ve başkalarına da güven verir. “El-Mümin” aynı zamanda Allah'ın (cc) güzel isimlerindendir.</p>
<p><b>Kur'an'da müminlerin özelliklerinden bazıları:</b> Allah anılınca kalpleri ürperir, ayetler imanlarını artırır, Rablerine güvenip dayanır (tevekkül eder); namaz kılar, zekât verir; iyiliği emredip kötülükten sakındırır; israftan ve cimrilikten kaçınır, ağırbaşlı ve alçak gönüllü olurlar.</p>
<h3>2) Tasdik, ikrar ve amel</h3>
${imanYolu}
<table><tr><th>Kavram</th><th>Anlamı</th></tr>
<tr><td>Tasdik</td><td>Kalben onaylamak. İmanın geçerli olması için bu yeterlidir.</td></tr>
<tr><td>İkrar</td><td>İmanı sözle açıklamak. Kişinin mümin bilinip ona göre muamele görmesi için gerekir.</td></tr>
<tr><td>Amel</td><td>Yapılan iş ve davranış. İnanan kişi imanının gereğini yapmakla yükümlüdür.</td></tr></table>
<p>İman kişiyi <b>salih amele</b> yönlendirir; salih amel de imanı kuvvetlendirir. Kötü ameller ise imanı zayıflatır. Kur'an'da “iman edip salih amel işleyenler” cennetle müjdelenir.</p>
<p>Kitapta verilen Cibril hadisine benzer başka bir hadiste İslam'ın esasları da sayılır: kelimeişehadet, namaz, zekât, ramazan orucu ve gücü yetene hac.</p>
<h3>3) Taklidi ve tahkiki iman</h3>
<table><tr><th></th><th>Taklidi iman</th><th>Tahkiki iman</th></tr>
<tr><td>Nasıl oluşur?</td><td>Çevresini taklit ederek</td><td>Araştırarak, delilleri kavrayarak</td></tr>
<tr><td>Delil</td><td>Yok</td><td>Naklî (Kur'an, sünnet) ve aklî deliller</td></tr>
<tr><td>Şüphe karşısında</td><td>Sarsılabilir</td><td>Daha sağlam durur</td></tr></table>
${karistirma([
  "<b>Tasdik</b> kalple, <b>ikrar</b> dille olur.",
  "<b>Taklidi</b> = taklit ederek; <b>tahkiki</b> = tahkik ederek (araştırarak).",
  "<b>Amel</b> her türlü davranıştır; <b>salih amel</b> iyi ve faydalı olanıdır."])}
${ozet(["İnanma ihtiyacı fıtridir.", "İman kalple tasdik, sözle ikrar edilir.", "İman ve salih amel birbirini güçlendirir.", "Hedef tahkiki imandır."])}`,
    basit: `<p>Bir arkadaşına güvendiğini düşün. İçinden güvenirsin (<b>tasdik</b>), “Sana güveniyorum” dersin (<b>ikrar</b>) ve davranışların da bunu gösterir (<b>amel</b>).</p>
<p>İman da böyledir: kalpte başlar, dille söylenir, davranışa yansır.</p>
<p>“Herkes inanıyor diye inanmak” taklididir; “Araştırdım, anladım, inanıyorum” demek tahkikidir.</p>`,
    maddeler: ["İnanmanın fıtri bir ihtiyaç olduğunu örnekle anlattım", "İman ve mümin kavramlarını açıkladım", "Tasdik ile ikrar farkını söyledim", "İman-amel ilişkisini açıkladım", "Taklidi ve tahkiki imanı karşılaştırdım"],
    sorular: [
      S(1, "İman eden kişiye ne denir?", ["Mümin", "Müşrik", "Münker", "Mürsel"], "İman eden kişi mümindir."),
      S(1, "İmanın sözlük anlamlarından biri hangisidir?", ["Tasdik etmek", "Unutmak", "Ertelemek", "Tartışmak"], "İman: inanmak, tasdik etmek, güvende olmak."),
      S(1, "Kalpteki imanı sözle açıklamaya ne denir?", ["İkrar", "Tasdik", "Amel", "Tefekkür"], "Bu ikrardır."),
      S(2, "İmanın Allah (cc) katında geçerli olması için yeterli olan hangisidir?", ["Kalp ile tasdik", "Yalnız dil ile söylemek", "Çevresine benzemek", "Çok kitap okumak"], "Geçerlilik için kalp ile tasdik yeterlidir."),
      S(2, "Bir kişinin mümin olarak bilinip ona göre muamele görmesi için ne gerekir?", ["İmanını ikrar etmesi", "Bir ibadet yeri yaptırması", "Zengin olması", "Uzun yolculuk yapması"], "Toplumda bilinmesi ikrarla olur."),
      S(1, "İnsandaki inanma duygusu kitapta nasıl nitelenir?", ["Fıtri bir ihtiyaç", "Sonradan uydurulan bir alışkanlık", "Yalnız yaşlılara özgü bir duygu", "Gereksiz bir istek"], "Allah (cc) insanı iman edebilecek kabiliyette yaratmıştır."),
      S(2, "İnsanın inanma ihtiyacını gösteren tarihî örnek olarak kitapta hangisi verilir?", ["Göbeklitepe", "Mount Fuji", "Ayasofya'nın avlusu", "Çanakkale Boğazı"], "Göbeklitepe arkeolojik alanı örnek verilir."),
      S(2, "Enbiya 25'e göre bütün peygamberlere ne vahyedilmiştir?", ["Allah'tan (cc) başka ilah olmadığı ve yalnız O'na ibadet edileceği", "Her toplumun ayrı bir ilahı olduğu", "Ticaretin kuralları", "Yalnız yolculuk duaları"], "Ortak çağrı tevhittir."),
      S(1, "Delile dayanmadan, çevreyi taklit ederek oluşan imana ne denir?", ["Taklidi iman", "Tahkiki iman", "İkrar", "Takva"], "Bu taklidi imandır."),
      S(1, "Araştırmaya, naklî ve aklî delillere dayanan imana ne denir?", ["Tahkiki iman", "Taklidi iman", "Şirk", "Zan"], "Bu tahkiki imandır."),
      S(3, "Aşağıdaki öğrencilerden hangisinin tutumu tahkiki imana yöneliktir?", ["Yaratılış üzerine düşünüp Kur'an ve sünnetten bilgi edinen", "“Herkes böyle yapıyor” deyip merak etmeyen", "Soru sormayı yanlış bulan", "Duyduğunu araştırmadan tekrarlayan"], "Tahkik: düşünmek ve delil öğrenmek."),
      S(3, "Taklidi imanın zayıf yönü hangisidir?", ["İtiraz ve inkârla karşılaşınca şüpheye düşebilmesi", "Çok fazla delile dayanması", "Araştırma gerektirmesi", "Yalnız âlimlerde bulunması"], "Yeterli bilgi olmayınca şüphe kolaylaşır."),
      S(2, "“Allah'ın (cc) rızasını kazanmaya sebep olan hayırlı ve faydalı işler” neyi tanımlar?", ["Salih amel", "İkrar", "Taklit", "Gayb"], "Salih amel."),
      S(2, "İman ve amel ilişkisi için hangisi doğrudur?", ["Salih ameller imanı kuvvetlendirir.", "Ameller imanı hiç etkilemez.", "Kötü ameller imanı artırır.", "İman davranıştan kaçınmayı gerektirir."], "İkisi birbirini besler."),
      S(2, "Aşağıdakilerden hangisi Kur'an'da sayılan mümin özelliklerinden değildir?", ["Gösteriş için israf etmek", "Tevekkül etmek", "İyiliği emretmek", "Alçak gönüllü olmak"], "Mümin israf ve cimrilikten kaçınır."),
      S(2, "Hucurat 14'e göre “İman ettik” diyen bedevilere ne söylenmiştir?", ["İmanın henüz gönüllerine yerleşmediği", "İmanlarının en üstün olduğu", "İbadet etmelerine gerek olmadığı", "Sözün tek başına yettiği"], "İman kalbe yerleşmelidir."),
      S(1, "“El-Mümin” Allah'ın (cc) hangi özelliğini anlatır?", ["Güven veren, emin kılan", "Acıkan, yorulan", "Unutan", "Sonradan var olan"], "Allah (cc) kullarını güvene kavuşturur."),
      S(2, "İlk insandan beri din olgusu için hangisi söylenir?", ["Bütün topluluklarda var olmuştur.", "Yalnız son yüzyılda ortaya çıkmıştır.", "Sadece şehirlerde görülür.", "Hiçbir toplumda kalıcı olmamıştır."], "Din Hz. Âdem'den bu yana vardır."),
      S(3, "“Ali doğru olduğuna inanıyor ama bunu henüz kimseye söylemedi.” Ali'de hangisi vardır?", ["Tasdik", "İkrar", "Gösteriş", "Şirk"], "İçten onaylama tasdiktir; söylemediği için ikrar yok."),
      S(3, "İman eden birinin verdiği sözü tutup çevresine güven vermesi en çok neyi gösterir?", ["İmanın davranışlara yansıdığını", "İmanın yalnız sözden ibaret olduğunu", "Davranışın imanla ilgisiz olduğunu", "Güvenin korkudan doğduğunu"], "Mümin güven verir."),
      S(2, "İmanın gerektirdiği sorumluluk için hangisi doğrudur?", ["İnanan kişi imanının gereği olan amelleri yapmakla mükelleftir.", "İnanan kişinin hiçbir görevi yoktur.", "Görevler yalnız peygamberlere aittir.", "Akıl sahibi olmayanlar en çok sorumludur."], "İman hayatı düzenlemeyi gerektirir.")
    ],
    acik: [
      A("Taklidi iman ile tahkiki imanı karşılaştırınız ve tahkiki imana nasıl ulaşılabileceğini yazınız.", ["Taklidi: delilsiz, çevreyi taklit", "Tahkiki: naklî ve aklî delil", "Tefekkür etmek", "Kur'an ve sünnetten bilgi edinmek"]),
      A("İman ile salih amel arasındaki ilişkiyi günlük hayattan örneklerle açıklayınız.", ["İman iyi işe yönlendirir", "Salih amel imanı güçlendirir", "Kötü amel zayıflatır", "Uygun bir örnek"]),
      A("İnanma ihtiyacının fıtri olduğunu gerekçeleriyle anlatınız.", ["Güvenme ve sığınma ihtiyacı", "Her toplumda inanç bulunması", "Eski ibadet yerleri", "Rum 30: fıtrat"])
    ],
    uret: n => uret("d5", [...dogruYanlis("İman", d5Dogru, d5Yanlis), ...eslestir(d5Cift)], n),
    kartlar: [["İman eden kişi", "mümin"], ["Kalben onaylama", "tasdik"], ["İmanı sözle açıklama", "ikrar"], ["Doğuştan gelen yaratılış özelliği", "fıtrat"], ["Yapılan iş ve davranış", "amel"], ["İyi ve faydalı davranış", "salih amel"], ["Delilsiz, çevreye bakarak inanma", "taklidi iman"], ["Delile dayalı bilinçli inanma", "tahkiki iman"], ["Eski ibadet alanı örneği (Şanlıurfa)", "Göbeklitepe"], ["Allah'a güvenip dayanma", "tevekkül"]]
  };

  // =====================================================================
  // d6 · İslam'da İman Esasları
  // =====================================================================
  const d6Dogru = [
    ["İman esaslarının temeli tevhittir.", "Yalnız Allah'a (cc) kulluk edilir, O'na ortak koşulmaz."],
    ["İman esasları bir bütündür; birini reddeden iman etmiş olmaz.", "Hepsine birlikte inanmak gerekir."],
    ["İman esasları zamana ve topluma göre değişmez.", "Kur'an ve hadise dayandığı için kesindir."],
    ["İman konusunda dinde zorlama yoktur.", "İnsan tercihte serbest, sonucundan sorumludur."],
    ["Melekler nurdan yaratılmıştır.", "Duyularla algılanamayan nurani varlıklardır."],
    ["Melekler Allah'a (cc) isyan etmez.", "Emirleri eksiksiz yerine getirirler."],
    ["Melekler gaybı bilemez.", "Kitapta meleklerin özelliklerinden biri budur."],
    ["Zebur Hz. Davud'a, İncil Hz. İsa'ya indirilmiştir.", "Tevrat Hz. Musa'ya, Kur'an Hz. Muhammed'e (sav) indirilmiştir."],
    ["Peygamberler arasında iman bakımından ayrım yapılmaz.", "Bakara 285 bunu bildirir."],
    ["Hz. Muhammed (sav) son peygamberdir.", "Nübüvvet onunla sona ermiştir."],
    ["Ölüm, İslam inancına göre yok oluş değildir.", "Asıl ve ebedi hayat ahirettir."],
    ["Kader inancı insanın sorumluluğunu ortadan kaldırmaz.", "İnsan iradesiyle doğru davranmalı, tedbir almalıdır."]
  ];
  const d6Yanlis = [
    ["İman esaslarından istenen birine inanıp ötekileri reddetmek yeterlidir.", "Esaslar bir bütündür."],
    ["Melekler yer, içer ve uyur.", "Melekler bu özelliklerden uzaktır."],
    ["Melekler insandan sonra yaratılmıştır.", "İnsandan önce yaratılmışlardır."],
    ["Tevrat Hz. İsa'ya indirilmiştir.", "Tevrat Hz. Musa'ya indirilmiştir."],
    ["Müslüman yalnız Kur'an'ın indirildiğine inanır, önceki kitapları reddeder.", "Bütün ilahi kitapların indirildiği hâline iman edilir."],
    ["Peygamberler melek türünden varlıklardır.", "Peygamberler vahiy alan insanlardır."],
    ["Mucize, peygamberin kendi gücüyle yaptığı bir gösteridir.", "Mucize Allah'ın (cc) izniyle gerçekleşir."],
    ["Ahiret hayatı geçicidir, dünya hayatı ebedidir.", "Tersi doğrudur."],
    ["Kadere inanan kişinin tedbir almasına gerek yoktur.", "Gayret ve tedbirden sonra sonuç Allah'a (cc) bırakılır."],
    ["Tevhit, Allah'a (cc) ortak koşmak demektir.", "Ortak koşmak şirktir."],
    ["Kur'an'ın hükmü yalnız bir dönem için geçerlidir.", "Kıyamete kadar devam eder."]
  ];
  const d6Cift = [
    ["Tevhit", "Allah'ı (cc) zatında, sıfatlarında ve fiillerinde bir bilmek"],
    ["Şirk", "Allah'a (cc) ortak koşmak"],
    ["Melek", "Nurdan yaratılan, Allah'ın (cc) emirlerini yerine getiren görünmez varlık"],
    ["Cebrail", "Peygamberlere vahyi ulaştıran melek"],
    ["Mikail", "Tabiat olayları ve rızıklarla görevli melek"],
    ["Azrail", "Eceli gelenlerin ruhlarını almakla görevli melek"],
    ["İsrafil", "Sûra üflemekle görevli melek"],
    ["Kiramen Katibin", "İnsanın iyi ve kötü işlerini kaydeden melekler"],
    ["Münker ve Nekir", "Kabirde sorgu ile görevli melekler"],
    ["Suhuf", "Bazı peygamberlere gönderilen sayfalar hâlindeki vahiyler"],
    ["Mucize", "Peygamberin Allah'ın (cc) izniyle gösterdiği olağanüstü olay"],
    ["Mizan", "Hesap günü amellerin değerlendirileceği terazi"],
    ["Haşir", "Diriltilenlerin hesap için toplanması"],
    ["Kader", "Allah'ın (cc) olacakları ezelî ilmiyle bilip takdir etmesi"],
    ["Kaza", "Takdir edilen şeyin vakti gelince gerçekleşmesi"]
  ];
  const d6 = {
    id: "d6", ad: "İslam'da İman Esasları", sayfa: "50-60",
    anlatim: `
<p>Kitapta verilen <b>Cibril hadisinde</b> iman şöyle özetlenir: Allah'a, meleklerine, kitaplarına, peygamberlerine, ahiret gününe ve kadere (hayrıyla şerriyle) inanmak.</p>
${esaslar}
<p><b>İman esaslarının özellikleri:</b> tevhide dayanır; fıtrata uygundur; sade ve anlaşılırdır; insanın özgür tercihidir (dinde zorlama yoktur); kesindir, zamana göre değişmez; bir bütündür.</p>
<h3>1) Allah'a (cc) iman</h3>
<p>Bütün esasların temelidir. <b>Tevhit</b>: Allah'ı (cc) zatında, sıfatlarında ve fiillerinde bir bilmek, yalnız O'na ibadet etmek ve ortak koşmamaktır. Zıddı <b>şirktir</b>; Allah'ın bağışlamayacağı bildirilen bir günahtır. <b>İhlas suresi</b> tevhidi özetler: Allah birdir; Samed'dir (her şey O'na muhtaç, O hiçbir şeye muhtaç değil); doğurmamış ve doğmamıştır; dengi yoktur.</p>
<h3>2) Meleklere iman</h3>
<p>Melekler nurdan ve insandan önce yaratılmıştır; isyan etmez, gaybı bilmez; yemez, içmez, uyumaz, yorulmaz; erkek-dişi değildir. Allah'ın (cc) izniyle insan suretinde görünebilirler.</p>
<table><tr><th>Melek</th><th>Görevi</th></tr>
<tr><td>Cebrail (as)</td><td>Peygamberlere vahiy getirmek</td></tr>
<tr><td>Mikail (as)</td><td>Tabiat olayları ve rızıklar</td></tr>
<tr><td>Azrail (as)</td><td>Ruhları almak (ölüm meleği)</td></tr>
<tr><td>İsrafil (as)</td><td>Sûra üflemek</td></tr>
<tr><td>Kiramen Kâtibin</td><td>İyi ve kötü işleri yazmak</td></tr>
<tr><td>Münker ve Nekir</td><td>Kabirde sorgu</td></tr>
<tr><td>Hafaza</td><td>İnsanı korumak</td></tr>
<tr><td>Hamele-i Arş</td><td>Arşı taşımak</td></tr></table>
<h3>3) Kitaplara iman</h3>
<p>Kutsal kitaplar, Allah'ın (cc) insanlara yol göstermek için peygamberlerine vahyettikleridir. Küçük olanlara <b>suhuf</b> (sayfalar) denir.</p>
<table><tr><th>Kitap</th><th>Peygamber</th></tr>
<tr><td>Tevrat</td><td>Hz. Musa</td></tr>
<tr><td>Zebur</td><td>Hz. Davud</td></tr>
<tr><td>İncil</td><td>Hz. İsa</td></tr>
<tr><td>Kur'an-ı Kerim</td><td>Hz. Muhammed (sav)</td></tr></table>
<p>Kur'an son kitaptır, hükmü kıyamete kadar sürer ve Allah (cc) tarafından korunur (Hicr 9).</p>
<h3>4) Peygamberlere iman</h3>
<p>Peygamber “haber getiren, elçi” demektir; <b>nebi</b> ve <b>resul</b> de denir. Görevleri: vahyi ulaştırmak, açıklamak, örnek olmak, müjdelemek ve uyarmak. Kur'an'da <b>25</b> peygamberin adı geçer.</p>
<table><tr><th>Ortak özellik</th><th>Anlamı</th></tr>
<tr><td>Sıdk</td><td>Doğruluk, yalan söylememek</td></tr>
<tr><td>Emanet</td><td>Güvenilir olmak</td></tr>
<tr><td>Fetanet</td><td>Akıllı ve anlayışlı olmak</td></tr>
<tr><td>İsmet</td><td>Günahtan korunmuş olmak</td></tr>
<tr><td>Tebliğ</td><td>Vahyi eksiksiz ulaştırmak</td></tr></table>
<p><b>Mucize</b> Allah'ın (cc) izniyle peygamberin gösterdiği olağanüstü olaydır. Örnek: Hz. Musa'nın asası, Hz. İsa'nın doğuştan körü iyileştirmesi.</p>
<h3>5) Ahirete iman</h3>
<p>Dünya hayatı geçici, ahiret ebedîdir. İnsan yaptıklarından hesaba çekileceğini bilerek yaşar. Akıl da iyilik ve haksızlığın karşılıksız kalmaması gerektiğini düşünür.</p>
${ahiretSirasi}
<h3>6) Kadere ve kazaya iman</h3>
<p><b>Kader</b>: Allah'ın (cc) olacakları ezelî ilmiyle bilip takdir etmesi. <b>Kaza</b>: takdir edilenin zamanı gelince gerçekleşmesi. Her şey bir ölçüyle yaratılmıştır (Kamer 49). Kader inancı tembellik değildir: insan iradesini kullanır, gayret eder, tedbir alır, sonra sonucu Allah'a (cc) bırakır.</p>
${karistirma([
  "<b>Kader</b> = takdir, <b>kaza</b> = gerçekleşme.",
  "Vahyi <b>Cebrail</b> getirir; sûra <b>İsrafil</b> üfler.",
  "<b>Zebur</b> Davud'a, <b>Tevrat</b> Musa'ya, <b>İncil</b> İsa'ya.",
  "<b>Emanet</b> burada peygamberlerin “güvenilir olma” özelliğidir."])}
${ozet(["6 iman esası: Allah, melek, kitap, peygamber, ahiret, kader-kaza.", "Temel: tevhit.", "Esaslar bir bütündür, değişmez.", "İman özgür tercihtir; insan sonucundan sorumludur."])}`,
    basit: `<p>İman esaslarını birbirine bağlı bir zincir gibi düşün:</p>
<p><b>Allah</b> (cc) vardır ve birdir → vahyini <b>melekle</b> gönderir → vahiy <b>kitapta</b> toplanır → onu bize <b>peygamber</b> ulaştırır → yaptıklarımızın hesabı <b>ahirette</b> görülür → her şey O'nun bilgisi ve ölçüsü içindedir (<b>kader</b>).</p>
<p>Bir halkayı koparırsan zincir bozulur.</p>`,
    maddeler: ["Altı iman esasını saydım", "Tevhit ve şirki açıkladım", "Dört büyük meleğin görevini söyledim", "Dört kitabı peygamberleriyle eşleştirdim", "Peygamberlerin ortak özelliklerini saydım", "Kader ile kaza farkını ve insanın sorumluluğunu anlattım"],
    sorular: [
      S(1, "İslam'ın iman esaslarının temelinde hangi ilke vardır?", ["Tevhit", "Ticaret", "Taklit", "Şirk"], "İman esasları tevhide dayanır."),
      S(1, "Allah'a (cc) ortak koşmaya ne denir?", ["Şirk", "Tevhit", "İhlas", "İsmet"], "Şirk tevhidin zıddıdır."),
      S(2, "Tevhidi özlü biçimde anlatan ve kitapta örnek verilen sure hangisidir?", ["İhlas", "Kevser", "Fil", "Kureyş"], "İhlas suresi: Allah birdir, dengi yoktur."),
      S(1, "Melekler neden yaratılmıştır?", ["Nurdan", "Topraktan", "Sudan", "Çamurdan"], "Melekler nurdan yaratılmıştır."),
      S(2, "Aşağıdakilerden hangisi meleklerin özelliklerinden değildir?", ["Yorulup uyumaları", "Allah'a (cc) isyan etmemeleri", "Gaybı bilememeleri", "İnsandan önce yaratılmaları"], "Melekler uyumaz ve yorulmaz."),
      S(1, "Peygamberlere vahiy getirmekle görevli melek hangisidir?", ["Cebrail (as)", "Mikail (as)", "İsrafil (as)", "Azrail (as)"], "Cebrail vahiy meleğidir."),
      S(2, "Sûra üflemekle görevli melek hangisidir?", ["İsrafil (as)", "Cebrail (as)", "Mikail (as)", "Azrail (as)"], "İsrafil sûra iki kez üfleyecektir."),
      S(2, "İnsanın iyi ve kötü davranışlarını kaydeden melekler hangileridir?", ["Kiramen Kâtibin", "Münker ve Nekir", "Hamele-i Arş", "Hafaza"], "Yazıcı melekler Kiramen Kâtibin'dir."),
      S(2, "Hz. Davud'a indirilen kitap hangisidir?", ["Zebur", "Tevrat", "İncil", "Kur'an"], "Zebur Hz. Davud'a indirilmiştir."),
      S(2, "Bazı peygamberlere sayfalar hâlinde gönderilen vahiylere ne denir?", ["Suhuf", "Sünnet", "Sûr", "Sırat"], "Suhuf: sayfalar."),
      S(2, "Peygamberlerin doğru sözlü olmasını anlatan özellik hangisidir?", ["Sıdk", "Fetanet", "İsmet", "Tebliğ"], "Sıdk doğruluktur."),
      S(2, "“Fetanet” ne demektir?", ["Akıllı, zeki ve anlayışlı olmak", "Güvenilir olmak", "Günahtan korunmak", "Vahyi ulaştırmak"], "Fetanet ince kavrayıştır."),
      S(2, "Peygamberlerin Allah'ın (cc) izniyle gösterdiği olağanüstü olaya ne denir?", ["Mucize", "Tebliğ", "Vahiy", "Kıssa"], "Bu mucizedir."),
      S(1, "Kur'an-ı Kerim'de kaç peygamberin adı geçer?", ["25", "4", "10", "114"], "Kitapta 25 peygamberin adı verilir."),
      S(1, "Son peygamber kimdir?", ["Hz. Muhammed (sav)", "Hz. İsa", "Hz. Musa", "Hz. İbrahim"], "Nübüvvet Hz. Muhammed (sav) ile sona ermiştir."),
      S(2, "Ahiret gününde ölülerin yeniden diriltilmesine ne denir?", ["Baas", "Haşir", "Mizan", "Sırat"], "Baas badelmevt: ölümden sonra diriliş."),
      S(2, "Amellerin değerlendirileceği teraziye ne denir?", ["Mizan", "Sırat", "Haşir", "Arş"], "Mizan terazidir."),
      S(3, "Aşağıdakilerden hangisinde ahiret aşamaları doğru sıradadır?", ["Kıyamet – diriliş – toplanma – hesap", "Hesap – kıyamet – diriliş – toplanma", "Diriliş – kıyamet – hesap – toplanma", "Toplanma – diriliş – kıyamet – hesap"], "Önce kıyamet, sonra diriliş, haşir ve hesap."),
      S(2, "Takdir edilen olayların vakti gelince gerçekleşmesine ne denir?", ["Kaza", "Kader", "Tevekkül", "İrade"], "Kader takdir, kaza gerçekleşmedir."),
      S(3, "Kader inancına uygun davranan öğrenci hangisidir?", ["Sınava çalışıp sonucu Allah'a (cc) bırakan", "“Kaderde varsa geçerim” deyip hiç çalışmayan", "Başarısızlıkta sorumluluğu hiç üstlenmeyen", "Tedbir almayı gereksiz gören"], "Önce gayret ve tedbir, sonra tevekkül."),
      S(3, "Kitaplara inandığını söyleyip ahireti reddeden kişi için hangisi doğrudur?", ["İman esasları bir bütün olduğu için iman etmiş sayılmaz.", "Bir esas yeterli olduğu için mümindir.", "Ahiret iman esaslarından değildir.", "İman esasları kişiye göre seçilir."], "Nisa 136: bunları inkâr eden derin sapkınlığa düşer."),
      S(3, "“İnsan iman edip etmemekte serbesttir ama tercihinden sorumludur.” cümlesi neyi vurgular?", ["İmanın özgür iradeyle yapılan bir tercih olduğunu", "İmanın zorla yaptırılabileceğini", "Tercihin hiçbir sonucu olmadığını", "İradenin bulunmadığını"], "Dinde zorlama yoktur; sorumluluk vardır.")
    ],
    acik: [
      A("İman esaslarını sayınız ve “bir bütündür” ifadesini açıklayınız.", ["Altı esas doğru sayıldı", "Birini reddetmek imanı geçersiz kılar", "Esaslar arasında bağ örneği (peygamber-kitap gibi)"]),
      A("Peygamberlerin ortak özelliklerinden üçünü açıklayıp bunların tebliğ için neden gerekli olduğunu yazınız.", ["Sıdk", "Emanet", "Fetanet / ismet / tebliğ", "İnsanların güvenmesi için gerekli olması"]),
      A("Kader inancının insanın sorumluluğunu neden ortadan kaldırmadığını örnekle açıklayınız.", ["İnsanın iradesi vardır", "Tercihlerinden sorumludur", "Tedbir ve gayret gerekir", "Uygun örnek"])
    ],
    uret: n => uret("d6", [...dogruYanlis("İman esasları", d6Dogru, d6Yanlis), ...eslestir(d6Cift)], n),
    kartlar: [["Allah'ı bir ve eşsiz bilme", "tevhit"], ["Allah'a ortak koşma", "şirk"], ["Vahiy meleği", "Cebrail"], ["Rızık ve tabiat olaylarıyla görevli melek", "Mikail"], ["Ölüm meleği", "Azrail"], ["Sûra üfleyen melek", "İsrafil"], ["Kabirde sorgu melekleri", "Münker ve Nekir"], ["Hz. Musa'ya indirilen kitap", "Tevrat"], ["Hz. Davud'a indirilen kitap", "Zebur"], ["Hz. İsa'ya indirilen kitap", "İncil"], ["Peygamberlerde güvenilirlik", "emanet"], ["Peygamberlerin günahtan korunması", "ismet"], ["Diriltilenlerin toplanması", "haşir"], ["Amel terazisi", "mizan"], ["Takdir edilenin gerçekleşmesi", "kaza"]]
  };

  // =====================================================================
  // d7 · İmanın Bireye ve Topluma Kazandırdıkları
  // =====================================================================
  const d7Dogru = [
    ["İman ahlaki erdemleri geliştirir.", "Hz. Peygamber imanı en olgun müminin ahlakı en güzel olan olduğunu bildirir."],
    ["İman kişiye sabır, cesaret ve tevekkül kazandırır.", "Zorluk karşısında ümitsizliğe düşmez."],
    ["Allah'ı (cc) anmak kalbe huzur verir.", "Rad 28 bunu bildirir."],
    ["Mümin, davranışlarından hesap vereceğinin bilinciyle yaşar.", "Bu bilinç iyi davranışları sürekli kılar."],
    ["İman toplumda yardımlaşma ve dayanışmayı artırır.", "İhtiyaç sahiplerini gözetmek imanın gereğidir."],
    ["Mümin haksızlık karşısında tepkisiz kalmamaya çalışır.", "İyiliği yaymak ve adaleti sağlamak görevidir."],
    ["İman kişiyi yalnızlık duygusundan kurtarır.", "Allah'ın (cc) kuluna yakın olduğunu bilir (Bakara 186)."],
    ["Allah (cc) kibirlenen ve övünen kimseleri sevmez.", "Nisa 36 bunu bildirir."]
  ];
  const d7Yanlis = [
    ["İman yalnız kişinin iç dünyasını ilgilendirir, topluma etkisi yoktur.", "Birlik, düzen ve yardımlaşmayı güçlendirir."],
    ["Mümin zorlukla karşılaşınca hemen umudunu keser.", "İman sabır ve kararlılık verir."],
    ["Mümin yalnız kendisi görülürken dürüst davranır.", "Yaptıklarının kaydedildiğini bilir."],
    ["İman, komşuyla bağları koparmayı gerektirir.", "Yakın ve uzak komşuya iyilik istenir."],
    ["Yardımlaşma imanla ilgisiz bir iştir.", "İhtiyaç sahibine yardım imanın gereğidir."],
    ["Merhamet yalnız akrabalara gösterilmelidir.", "Yeryüzündekilere merhamet istenir."],
    ["Allah (cc) kibirli kimseleri sever.", "Kibirlenen ve övünenleri sevmez."],
    ["Toplumun huzurunun bireylerin davranışıyla ilgisi yoktur.", "Toplum mutluluğu bireylere bağlıdır."]
  ];
  const d7Cift = [
    ["Sabır", "Zorluk karşısında dayanıp ümidi yitirmemek"],
    ["Tevekkül", "Elinden geleni yapıp Allah'a (cc) güvenmek"],
    ["Takva", "Sorumluluk bilinciyle kötülükten sakınmak"],
    ["Merhamet", "Başkalarına acıyıp şefkat göstermek"],
    ["Cömertlik", "Sahip olduklarını başkalarının yararına sunmak"],
    ["Dayanışma", "İnsanların birbirine destek olması"],
    ["Adalet", "Herkese hakkını vermek"],
    ["Huzur", "Kalbin dinginlik ve güven içinde olması"]
  ];
  const d7 = {
    id: "d7", ad: "İmanın Bireye ve Topluma Kazandırdıkları", sayfa: "61-66",
    anlatim: `
<p>İman yalnız “inanıyorum” demek değildir; kişinin ahlakını ve ilişkilerini etkileyen bir güçtür. Yaratılış amacını bilen mümin ona uygun yaşamaya çalışır. <b>İyi kul olmak, iyi insan olmayı gerektirir.</b></p>
<table><tr><th>Bireye kazandırdıkları</th><th>Topluma kazandırdıkları</th></tr>
<tr><td>Güzel ahlak</td><td>Birlik, düzen ve istikrar</td></tr>
<tr><td>Kaygıdan uzaklaşma</td><td>İyilik ve merhamet</td></tr>
<tr><td>Yalnızlık hissinden kurtulma</td><td>Yardımlaşma ve dayanışma</td></tr>
<tr><td>Huzur ve güven</td><td>Adalet ve güven ortamı</td></tr></table>
<h3>1) Bireye etkisi</h3>
<ul><li><b>Ahlak:</b> Hz. Peygamber'e göre imanı en olgun müminler ahlakı en güzel olanlardır. Doğruluk, adalet, merhamet gibi davranışlar imanla süreklilik kazanır.</li>
<li><b>Sabır, cesaret, tevekkül:</b> Sıkıntıların geçici olduğunu bilir, umudunu kesmez. Âl-i İmran 173'te müminler “Allah bize yeter, O ne güzel vekildir” der.</li>
<li><b>Huzur:</b> “Kalpler ancak Allah'ı anmakla huzur bulur.” (Rad 28)</li>
<li><b>Yakınlık:</b> Allah (cc) kullarına yakındır, duaya karşılık verir (Bakara 186).</li></ul>
<p>Kitap, Çanakkale Savaşı'ndaki zaferi imanın verdiği sabır ve cesarete örnek gösterir.</p>
<h3>2) Topluma etkisi</h3>
<p>Müminler yakınlarla ve komşularla bağı koparmaz, haksızlığa sessiz kalmaz, ihtiyaç sahiplerine yardım eder. Nisa 36'da ana babaya, akrabaya, yetimlere, yoksullara, yakın ve uzak komşuya, arkadaşa ve yolcuya iyilik emredilir. Kitap toplumu bedene benzetir: organlar uyumlu çalışınca beden sağlıklı olur; insanlar da birlik ve düzeni koruyunca toplum huzurlu olur.</p>
<h3>3) Hadislerden bazıları (anlamca)</h3>
<ul><li>Allah'a ve ahirete inanan misafirine ikram etsin, komşusunu rahatsız etmesin, ya hayır söylesin ya sussun.</li>
<li>Müslüman, elinden ve dilinden diğer Müslümanların güvende olduğu kimsedir.</li>
<li>Kötülüğün ardından iyilik yap ki onu yok etsin; insanlara güzel ahlakla davran.</li>
<li>Müslüman'ın Müslüman üzerindeki beş hakkı: selamı almak, hastayı ziyaret etmek, cenazeye katılmak, davete gitmek, aksırana dua etmek.</li></ul>
${karistirma(["<b>Tevekkül</b> hiçbir şey yapmadan beklemek değildir; çabadan sonra güvenmektir.", "İmanın etkisi yalnız <b>bireyde</b> kalmaz, <b>topluma</b> da yansır."])}
${ozet(["Birey: ahlak, sabır, cesaret, huzur.", "Toplum: birlik, adalet, merhamet, yardımlaşma.", "Hesap bilinci iyiliği sürekli kılar."])}`,
    basit: `<p>Kimsenin görmediği bir yerde cüzdan bulduğunu düşün. İnanan kişi “Allah (cc) görüyor” diyerek onu sahibine vermeye çalışır.</p>
<p>Herkes böyle davranırsa insanlar birbirine güvenir. Yani iman önce <b>kişiyi</b>, sonra <b>toplumu</b> güzelleştirir.</p>`,
    maddeler: ["İmanın bireye kazandırdığı en az üç şeyi saydım", "İmanın topluma kazandırdığı en az üç şeyi saydım", "İman-ahlak ilişkisini anlattım", "Konuyla ilgili bir hadisi anlamıyla söyledim", "Toplum-beden benzetmesini açıkladım"],
    sorular: [
      S(1, "İmanın bireye kazandırdıklarından biri hangisidir?", ["İç huzur", "Kibir", "Umutsuzluk", "Cimrilik"], "İman kalbe huzur verir."),
      S(1, "İmanın topluma kazandırdıklarından biri hangisidir?", ["Dayanışma", "Güvensizlik", "Düşmanlık", "İlgisizlik"], "Yardımlaşma ve dayanışma artar."),
      S(2, "Hz. Peygamber'e göre iman bakımından en olgun müminler hangileridir?", ["Ahlakı en güzel olanlar", "Malı en çok olanlar", "En güçlü olanlar", "En çok konuşanlar"], "İman-ahlak bağı."),
      S(2, "Kalplerin ancak neyle huzur bulacağı bildirilir (Rad 28)?", ["Allah'ı (cc) anmakla", "Mal biriktirmekle", "Övülmekle", "Yalnız kalmakla"], "Kalpler Allah'ı anmakla huzur bulur."),
      S(2, "Düşman toplandı denilince müminlerin imanı artar ve ne derler?", ["Allah bize yeter, O ne güzel vekildir.", "Artık hiçbir şey yapamayız.", "Herkes kendi başının çaresine baksın.", "Sözümüzden dönelim."], "Âl-i İmran 173: teslimiyetten güç alırlar."),
      S(1, "Kitapta imanın verdiği sabır ve cesarete örnek olarak hangisi gösterilir?", ["Çanakkale zaferi", "Göbeklitepe kazıları", "İstanbul'un kuruluşu", "Matbaanın icadı"], "Çanakkale Şehitleri Abidesi ile örneklenir."),
      S(2, "Bakara 186'ya göre Allah (cc) kulları için ne bildirir?", ["Onlara çok yakın olduğunu ve duaya karşılık verdiğini", "Onlardan uzak olduğunu", "Dualarını duymadığını", "Yalnız bazı günlerde yakın olduğunu"], "Mümin yalnız olmadığını bilir."),
      S(1, "Aşağıdakilerden hangisi imanın gereği olan bir davranıştır?", ["İhtiyaç sahibine yardım etmek", "Komşuyu rahatsız etmek", "Haksızlığa ortak olmak", "Verdiği sözü bozmak"], "Yardım imanın gereğidir."),
      S(2, "Nisa 36'da iyilik edilmesi istenenler arasında hangisi yoktur?", ["Kibirlenip övünenler", "Yetimler", "Yakın komşu", "Yolcu"], "Kibirlenen ve övünenleri Allah (cc) sevmez."),
      S(2, "Hadise göre Allah'a (cc) ve ahirete inanan kişi ne yapmalıdır?", ["Ya hayır söylemeli ya da susmalı", "Her duyduğunu anlatmalı", "Misafirden kaçınmalı", "Komşusuyla ilgisini kesmeli"], "Dile dikkat etmek imanın gereğidir."),
      S(2, "Hadiste Müslüman nasıl tanımlanır?", ["Elinden ve dilinden diğerlerinin güvende olduğu kimse", "En çok malı olan kimse", "Herkesten ayrı yaşayan kimse", "Yalnız kendini düşünen kimse"], "Güven vermek esastır."),
      S(2, "Aşağıdakilerden hangisi Müslüman'ın Müslüman üzerindeki haklarından sayılan biridir?", ["Hastalanınca ziyaret etmek", "Evini satın almak", "Borcunu her zaman ödemek", "Onun yerine sınava girmek"], "Hasta ziyareti beş haktan biridir."),
      S(2, "Hadise göre bir Müslüman'ın din kardeşine kaç günden fazla küs kalması helal değildir?", ["Üç", "On", "Otuz", "Kırk"], "Üç günden fazla küslük uygun görülmez."),
      S(3, "Kimse görmediği hâlde kopya çekmeyen öğrencinin davranışı en çok neyle ilgilidir?", ["Hesap verme bilinci", "Ceza korkusunun olmaması", "Rekabet isteği", "Gösteriş"], "Mümin yaptıklarının kayıtlı olduğunu bilir."),
      S(3, "Kitaptaki toplum-beden benzetmesinden hangi sonuca ulaşılır?", ["Bireyler uyumlu davranırsa toplum huzurlu olur.", "Yalnız yöneticiler sorumludur.", "Bir kişinin davranışı kimseyi etkilemez.", "Herkes aynı işi yapmalıdır."], "Organların uyumu gibi insanların uyumu."),
      S(3, "Sınavı kötü geçen bir öğrencinin imanın kazandırdığı tutuma uygun davranışı hangisidir?", ["Umudunu kesmeyip eksiklerini çalışmak", "Her şeyi bırakmak", "Başkalarını suçlamak", "Bir daha denememek"], "Sabır ve kararlılık."),
      S(2, "Takva sahibi bireylerden oluşan toplum için hangisi söylenir?", ["Kötülük azalır, iyilik yaygınlaşır.", "Bağlar zayıflar.", "Adalet gereksizleşir.", "Herkes kendi içine kapanır."], "Takva toplumu yaşanabilir kılar."),
      S(1, "İman, kişiye hangisini kazandırır?", ["Tevekkül", "Kıskançlık", "Haset", "Kibir"], "Sabır, cesaret ve tevekkül."),
      S(2, "Müminin tüm varlıklara karşı tutumu nasıl olmalıdır?", ["Merhametli ve nazik", "Sert ve ilgisiz", "Yalnız çıkarına göre", "Küçümseyici"], "Yerdekilere merhamet edene merhamet edilir."),
      S(3, "Aşağıdakilerden hangisi imanın hem bireye hem topluma etkisine örnektir?", ["Dürüst davranan esnaf sayesinde alışverişte güven oluşması", "Birinin odasının rengini seçmesi", "Havanın yağmurlu olması", "Bir aracın hızlı gitmesi"], "Kişisel dürüstlük toplumsal güven doğurur.")
    ],
    acik: [
      A("İmanın bireye kazandırdığı üç özelliği örneklerle açıklayınız.", ["Güzel ahlak", "Sabır / cesaret / tevekkül", "Huzur ve güven", "Her biri için örnek"]),
      A("İman sahibi bireyler toplumu nasıl etkiler? Açıklayınız.", ["Yardımlaşma ve dayanışma", "Adalet", "Merhamet", "Birlik ve güven"]),
      A("“Nerede olursan ol, sorumluluğunun bilincinde ol.” öğüdünü günlük hayattan bir olayla açıklayınız.", ["Allah'ın (cc) her yerde gördüğü bilinci", "Gizli de olsa dürüstlük", "Kötülüğün ardından iyilik yapmak", "Uygun örnek"])
    ],
    uret: n => uret("d7", [...dogruYanlis("İmanın kazandırdıkları", d7Dogru, d7Yanlis), ...eslestir(d7Cift)], n),
    kartlar: [["Zorluk karşısında dayanma", "sabır"], ["Çabadan sonra Allah'a güvenme", "tevekkül"], ["Kötülükten sakınma bilinci", "takva"], ["Kalpleri huzura kavuşturan", "Allah'ı anmak"], ["İmanı en olgun müminde en güzel olan", "ahlak"], ["İnsanların birbirine destek olması", "dayanışma"], ["Başkalarına şefkat gösterme", "merhamet"], ["İmanın verdiği sabra tarihî örnek", "Çanakkale zaferi"]]
  };

  // =====================================================================
  // d8 · Kur'an'dan Mesajlar: Bakara 177
  // =====================================================================
  const d8Dogru = [
    ["Bakara suresi Medine döneminde inmiştir.", "Medeni bir suredir."],
    ["Bakara, Kur'an'ın en uzun suresidir (286 ayet).", "Kitapta böyle verilir."],
    ["177. ayete göre iyilik yalnız yüzü doğuya ya da batıya çevirmek değildir.", "İman, ibadet ve ahlak birlikte gerekir."],
    ["Birr, iyilik ve erdemlilik demektir.", "Ahlaki güzelliklerin hepsini kapsar."],
    ["Ayette sevilen maldan harcama övülür.", "Yakınlar, yetimler, yoksullar gibi kimselere verilir."],
    ["Ayette verilen sözü tutmak iyiliğin parçasıdır.", "Antlaşmaya bağlılık sayılır."],
    ["Ayette sıkıntı ve hastalıkta sabır övülür.", "Sabır bireysel ahlakın parçasıdır."],
    ["Ayette doğru olanlar ve müttakiler bu özellikleri taşıyanlardır.", "Ayet bu ifadeyle biter."]
  ];
  const d8Yanlis = [
    ["Bakara suresi Mekke döneminde inmiştir.", "Medine döneminde inmiştir."],
    ["Bakara, Kur'an'ın en kısa suresidir.", "En uzun suredir."],
    ["177. ayete göre iyilik yalnız şekle uymaktır.", "İman, ibadet ve ahlak gerekir."],
    ["Ayette meleklere iman sayılmaz.", "Melekler de sayılır."],
    ["Ayette yardım yalnız akrabalara yapılır.", "Yetim, yoksul, yolda kalmış gibi kimseler de sayılır."],
    ["Ayete göre söz yalnız kolay zamanda tutulur.", "Antlaşmaya bağlılık övülür."],
    ["Birr yalnız ticarette kazanç demektir.", "İyilik ve erdemlilik demektir."],
    ["Ayette namazdan söz edilmez.", "Namaz ve zekât sayılır."]
  ];
  const d8Cift = [
    ["Birr", "İyiliğin ve erdemliliğin her çeşidi"],
    ["İnfak", "Allah (cc) rızası için sahip olduklarından harcamak"],
    ["Zekât", "Ayette namazla birlikte anılan malî ibadet"],
    ["Ahde vefa", "Verilen söze ve antlaşmaya bağlı kalmak"],
    ["Müttaki", "Takva sahibi, sorumluluk bilinciyle sakınan kişi"],
    ["İhlas", "İbadeti yalnız Allah (cc) için içtenlikle yapmak"],
    ["Yetim", "Babasını kaybetmiş çocuk"]
  ];
  const d8 = {
    id: "d8", ad: "Kur'an'dan Mesajlar: Bakara Suresi 177", sayfa: "67-70",
    anlatim: `
<h3>1) Bakara suresi</h3>
<table><tr><th>Özellik</th><th>Bilgi</th></tr>
<tr><td>İndiği dönem</td><td>Medine</td></tr>
<tr><td>Uzunluk</td><td>286 ayet, Kur'an'ın en uzun suresi</td></tr>
<tr><td>Adı</td><td>67-73. ayetlerde geçen “bakara” (sığır, inek) sözcüğünden</td></tr>
<tr><td>Konuları</td><td>İman esasları, yaratılış, kıble, namaz, oruç, hac, sadaka, aile hukuku, borcun yazılması…</td></tr></table>
<h3>2) 177. ayet ne diyor? (anlamca)</h3>
<p>İyilik, yüzü doğuya ya da batıya çevirmekten ibaret değildir. Asıl iyilik: Allah'a, ahiret gününe, meleklere, kitaplara ve peygamberlere inanmak; sevdiği maldan yakınlara, yetimlere, yoksullara, yolda kalmışlara, isteyenlere ve kölelikten kurtulacaklara harcamak; namaz kılmak, zekât vermek; verdiği sözü tutmak; sıkıntıda, hastalıkta ve savaş zamanında sabretmektir. Doğru olanlar ve müttakiler bunlardır.</p>
<h3>3) Birr: iyiliğin dört alanı</h3>
${birr}
<table><tr><th>Alan</th><th>Ayetten örnek</th></tr>
<tr><td>İman</td><td>Allah, ahiret, melek, kitap, peygamber inancı</td></tr>
<tr><td>İbadet</td><td>Namaz, zekât</td></tr>
<tr><td>Sosyal ahlak</td><td>İhtiyaç sahiplerine yardım, sözünde durmak</td></tr>
<tr><td>Bireysel ahlak</td><td>Sabır, doğruluk</td></tr></table>
<p>Hz. Peygamber “Birr, ahlak güzelliğidir.” buyurur; doğruluğun birre, birrin de cennete ulaştırdığını bildirir. Ayet; <b>iyilik, doğruluk ve takvanın</b> birbirini tamamladığını gösterir.</p>
<p><b>Ek bilgi:</b> Zekât belli ölçüde mala sahip olanlara farz bir ibadettir; sadaka ise gönüllü yapılan yardımları da kapsar.</p>
${karistirma(["<b>Bakara</b> Medine'de, birinci temadaki <b>Rum</b> suresi Mekke'de inmiştir.", "Ayette sayılan inanç esaslarında <b>kader</b> geçmez; kader, Cibril hadisinde sayılır."])}
${ozet(["İyilik şekilden ibaret değildir.", "İman + ibadet + ahlak = birr.", "Sevdiğinden vermek, sözünde durmak, sabretmek önemlidir."])}`,
    basit: `<p>Ayet şunu öğretir: “İyi insan” olmak yalnız dıştan doğru görünmek değildir.</p>
<p>Üç soru sor: <b>Neye inanıyorum?</b> <b>Nasıl ibadet ediyorum?</b> <b>İnsanlara nasıl davranıyorum?</b> Üçü birlikte <b>birr</b> yani gerçek iyiliktir.</p>`,
    maddeler: ["Bakara suresinin indiği dönemi, uzunluğunu ve adının kaynağını söyledim", "Ayetteki inanç esaslarını saydım", "Yardım edilecek kimselerden en az dördünü saydım", "Ayetteki ibadet ve ahlak davranışlarını ayırdım", "Birr kavramını açıkladım"],
    sorular: [
      S(1, "Bakara suresi hangi dönemde inmiştir?", ["Medine", "Mekke", "Taif", "Hicretten çok önce Habeşistan"], "Bakara Medine döneminde inmiştir."),
      S(1, "Bakara suresi kaç ayettir?", ["286", "60", "114", "200"], "286 ayettir."),
      S(1, "Surenin adındaki “bakara” ne demektir?", ["Sığır, inek", "Arı", "Karınca", "Örümcek"], "67-73. ayetlerdeki sözcükten gelir."),
      S(2, "Bakara suresi için hangisi doğrudur?", ["Kur'an'ın en uzun suresidir.", "Kur'an'ın en kısa suresidir.", "Yalnız tek bir konuyu işler.", "Mekke'de inen ilk suredir."], "En uzun suredir."),
      S(1, "177. ayette geçen ve iyilik-erdemlilik anlamındaki kelime hangisidir?", ["Birr", "Şirk", "Sûr", "Kaza"], "Birr kelimesidir."),
      S(2, "Ayete göre hangisi tek başına asıl iyilik sayılmaz?", ["Yüzü doğuya veya batıya çevirmek", "Allah'a (cc) inanmak", "Yetimlere yardım etmek", "Sözünü tutmak"], "Şekil tek başına yetmez."),
      S(2, "Aşağıdakilerden hangisi 177. ayette sayılan inanç esaslarından değildir?", ["Kadere iman", "Meleklere iman", "Kitaplara iman", "Ahiret gününe iman"], "Ayette Allah, ahiret, melek, kitap, peygamber sayılır."),
      S(2, "Ayette mal nasıl bir maldan verilmeye övgüyle anılır?", ["Sevdiği maldan", "Artık işe yaramayan maldan", "Başkasına ait maldan", "Zorla alınan maldan"], "Sevdiği maldan harcar."),
      S(2, "Aşağıdakilerden hangisi ayette yardım edilecekler arasında sayılır?", ["Yolda kalmışlar", "Zengin tüccarlar", "Kibirlenenler", "Yöneticiler"], "Yakın, yetim, yoksul, yolcu, isteyen, köle."),
      S(2, "Ayette namazla birlikte anılan ibadet hangisidir?", ["Zekât", "Kurban", "Hac", "Oruç"], "Namaz kılar, zekât verir."),
      S(2, "Ayette hangi durumlarda sabretmek övülür?", ["Sıkıntı, hastalık ve savaş zamanında", "Yalnız bayramlarda", "Yalnız alışverişte", "Yalnız yolculuk öncesinde"], "Zor zamanlarda sabır."),
      S(2, "“Antlaşma yaptığında sözünü tutmak” hangi alana girer?", ["Ahlak", "Yaratılış aşamaları", "Meleklerin görevleri", "Astronomi"], "Ahde vefa ahlaki bir erdemdir."),
      S(2, "Hz. Peygamber “birr”i nasıl açıklamıştır?", ["Ahlak güzelliği", "Mal çokluğu", "Güçlü olmak", "Uzun yaşamak"], "“Birr, ahlak güzelliğidir.”"),
      S(2, "Hadiste doğruluk birre ulaştırır; birr ise neye ulaştırır?", ["Cennete", "Servete", "Makama", "Şöhrete"], "Birr cennete ulaştırır."),
      S(1, "Ayetin sonunda bu özellikleri taşıyanlar için hangi ifade kullanılır?", ["Doğru olanlar ve müttakiler", "Tüccarlar ve yolcular", "Melekler ve elçiler", "Zenginler ve güçlüler"], "Müttakiler ancak onlardır."),
      S(3, "Her ibadetini yapan ama verdiği sözleri sürekli bozan biri için ayete göre hangisi söylenir?", ["İyilik ahlakı da gerektirdiği için eksiklik vardır.", "Ahlakın iyilikle ilgisi yoktur.", "Sözünde durmak yalnız tüccarlara aittir.", "İbadet ahlakın yerini tamamen tutar."], "Birr iman, ibadet ve ahlakı birlikte ister."),
      S(3, "Harçlığından sevdiği bir şeyi almak yerine ihtiyaç sahibi arkadaşına destek olan öğrenci ayetin hangi mesajını yaşar?", ["Sevdiğinden vermek", "Kıbleye dönmek", "Borcu yazmak", "Sûrenin adını bilmek"], "Sevdiği maldan harcama."),
      S(3, "177. ayetin genel mesajı hangisidir?", ["İyilik; iman, ibadet ve güzel ahlakın bütünüdür.", "İyilik yalnız yön belirlemektir.", "İman davranışa yansımasa da olur.", "Yardım yalnız bollukta düşünülür."], "Bütünlük vurgulanır."),
      S(2, "Aşağıdakilerden hangisi Bakara suresinde yer alan konulardan biri olarak sayılır?", ["Borçların yazılması", "Matbaa kuralları", "Uzay yolculuğu", "Spor kuralları"], "Borçların kaydedilmesi sayılır."),
      S(2, "Ayette iman ile birlikte mal harcama ve namazın anılması neyi gösterir?", ["İnancın ibadet ve yardımla tamamlanması gerektiğini", "İnancın tek başına yeterli tören olduğunu", "Yardımın ibadete engel olduğunu", "Namazın yalnız zenginlere ait olduğunu"], "İman amele yansır.")
    ],
    acik: [
      A("Bakara 177'ye göre “iyilik” neleri kapsar? İman, ibadet ve ahlak başlıklarıyla yazınız.", ["İman: en az üç esas", "İbadet: namaz ve zekât", "Ahlak: yardım, söz, sabır", "Şeklin tek başına yetmediği"]),
      A("Ayette yardım edilmesi istenen kimseleri yazıp bunun topluma faydasını açıklayınız.", ["Yakınlar ve yetimler", "Yoksul, yolda kalmış, isteyen", "Dayanışma artar", "Güven ve huzur oluşur"]),
      A("Ayetteki “sözünü tutmak” ve “sabretmek” mesajlarını hayatından örneklerle anlatınız.", ["Söz tutma örneği", "Sabır örneği", "Bunların güven ve dayanıklılık sağlaması"])
    ],
    uret: n => uret("d8", [...dogruYanlis("Bakara suresi 177. ayet", d8Dogru, d8Yanlis), ...eslestir(d8Cift)], n),
    kartlar: [["Bakara suresinin indiği dönem", "Medine"], ["Bakara suresinin ayet sayısı", "286"], ["“Bakara” sözcüğünün anlamı", "sığır, inek"], ["İyilik ve erdemliliğin her çeşidi", "birr"], ["Takva sahibi kişi", "müttaki"], ["Allah rızası için harcama", "infak"], ["Ayette namazla birlikte anılan", "zekât"], ["Verilen söze bağlı kalma", "ahde vefa"], ["Hadise göre birr", "ahlak güzelliği"]]
  };

  const ders = window.DERSLER.find(d => d.id === "din");
  ders.uniteler.push({ id: "din-t2", ad: "2. Tema: İslam'da İnanç Esasları", konular: [d5, d6, d7, d8] });
})();
