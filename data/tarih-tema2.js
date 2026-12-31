// Tarih 9 · 2. Tema: Eski Çağ Medeniyetleri
// Konu sırası ve bilgiler MEB Ortaöğretim Tarih 9. Sınıf Ders Kitabı (Türkiye Yüzyılı Maarif Modeli), s. 66-160.
// Anlatım, örnekler, şekiller ve sorular kitaptan kopyalanmadan yeniden yazıldı. Kitapta olmayan bilgiler "ek bilgi" diye işaretlidir.
// Not: s, secenekler, cozum, cevaplar düz metindir (HTML yok). K cevaplarında şapkalı harf kullanılmaz.
(function () {
  const { sec, karis, tam, S, K, A, uret, dikeyAkis, hatirla, karistirma, ozet } = window.ORTAK;

  const tablo = (basliklar, satirlar) => `<table><tr>${basliklar.map(x => `<th>${x}</th>`).join("")}</tr>${satirlar.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
  const ek = ic => `<p><i>➕ Ek bilgi (kitapta yok): ${ic}</i></p>`;
  const uc = liste => karis(liste).slice(0, 3);

  // d: [doğru cümle, açıklama] · y: [yanlış cümle, doğrusu]
  const bankaUreticileri = (ad, b) => [
    () => { const d = sec(b.d); return S(2, `${ad} ile ilgili aşağıdakilerden hangisi doğrudur?`, [d[0], ...uc(b.y).map(x => x[0])], d[1]); },
    () => { const y = sec(b.y); return S(2, `${ad} ile ilgili aşağıdakilerden hangisi yanlıştır?`, [y[0], ...uc(b.d).map(x => x[0])], "Yanlış olan bu. Doğrusu: " + y[1]); },
    () => { const dogru = tam(0, 1), c = sec(dogru ? b.d : b.y); return K(1, `Doğru mu, yanlış mı? “${c[0]}”`, dogru ? ["doğru", "d"] : ["yanlış", "y"], (dogru ? "Doğru. " : "Yanlış. ") + c[1]); }
  ];
  // eşleştirme: [kavram, açıklama] · açıklamalar birbirinden farklı olmalı
  const eslesmeUreticileri = liste => [
    () => { const p = sec(liste); return S(1, `“${p[1]}” açıklaması hangisine aittir?`, [p[0], ...uc(liste.filter(x => x !== p)).map(x => x[0])], `${p[0]}: ${p[1]}.`); },
    () => { const p = sec(liste); return S(2, `“${p[0]}” için doğru açıklama hangisidir?`, [p[1], ...uc(liste.filter(x => x !== p)).map(x => x[1])], `${p[0]}: ${p[1]}.`); }
  ];
  const ureticiler = (id, ad, banka, liste) => n => uret(id, bankaUreticileri(ad, banka).concat(eslesmeUreticileri(liste)), n);

  // =====================================================================
  // t7 · Tarım Devrimi
  // =====================================================================
  const T7L = [["Paleolitik Çağ", "Eski Taş Çağı: avcılık, toplayıcılık, kaba taş aletler, ateşin kontrolü"], ["Mezolitik Çağ", "Geçiş evresi: mikrolit denen küçük taş aletler, ilk evcil hayvan köpek"], ["Neolitik Çağ", "Yeni Taş Çağı: tarım, yerleşik hayat, çanak çömlek"], ["Maden Çağları", "Bakır, tunç ve demir dönemleri"], ["Çatalhöyük", "Konya’da, evlerine damdan girilen Neolitik yerleşim"], ["Mezopotamya", "Fırat ve Dicle’nin suladığı, buğdayın evcilleştirildiği bölge"], ["Güneydoğu Asya", "Muson yağışlarıyla pirincin evcilleştirildiği bölge"], ["Orta Amerika", "Teosinteden mısırın elde edildiği bölge"], ["Artı ürün", "İhtiyaçtan fazla üretilen, depolanan ürün"], ["Özel mülkiyet", "Kişinin kendine ait mal edinmesi"]];
  const T7B = {
    d: [["Tarım Devrimi birbirinden bağımsız üç bölgede ortaya çıkmıştır.", "Mezopotamya, Güneydoğu Asya ve Orta Amerika."], ["Tarım Devrimi yerleşik hayata geçişi sağlamıştır.", "Tarlayı ekip sulamak için aynı yerde kalmak gerekir."], ["Artı ürünü kaydetme ihtiyacı yazının icadında etkili olmuştur.", "Vergi ve depo hesabı kayıt ister."], ["Tarım Devrimi nüfusu artırmıştır.", "Besin bulma kaygısı azalmış, iş gücüne ihtiyaç artmıştır."], ["Hayvancılık, hayvanların evcilleştirilmesiyle gelişmiştir.", "Tarımla birlikte hayvan evcilleştirme de hızlanmıştır."], ["Çatalhöyük Konya’dadır.", "Neolitik Çağ yerleşimidir."]],
    y: [["Tarım Devrimi yalnızca Avrupa’da başlamıştır.", "Mezopotamya, Güneydoğu Asya ve Orta Amerika’da başlamıştır."], ["Güneydoğu Asya’da ilk evcilleştirilen tahıl mısırdır.", "Güneydoğu Asya’da pirinçtir; mısır Orta Amerika’dadır."], ["Paleolitik Çağ insanları tarımla geçinirdi.", "Avcılık ve toplayıcılıkla geçinirlerdi."], ["Tarım Devrimi göçebeliği artırmıştır.", "Yerleşik hayatı başlatmıştır."], ["Bütün halklar tarıma aynı zamanda geçmiştir.", "Farklı zamanlarda geçmişlerdir; bazıları hiç geçmemiştir."], ["Maden Çağları’nda ilk kullanılan maden demirdir.", "İlk kullanılan maden bakırdır."]]
  };

  const t7 = {
    id: "t7", ad: "Tarım Devrimi ve Eski Çağ’a Etkileri", sayfa: "68-84",
    anlatim: `
<p>İlk insanlar yiyeceğini <b>avlayarak ve toplayarak</b> buluyordu. Alet yapma becerisi geliştikçe tohumları toprağa ekmeyi öğrendiler. Üretime geçişle yaşanan büyük değişime <b>Tarım Devrimi</b> (Neolitik Devrim) denir.</p>
<h3>Tarih öncesi çağlar</h3>
${tablo(["Çağ", "Başlangıç (yaklaşık)", "Öne çıkanlar"], [["Eski Taş (Paleolitik)", "MÖ 600.000", "avcılık-toplayıcılık, mağara, kaba taş alet, ateş, duvar resmi. Örnek: Karain, Yarımburgaz"], ["Orta Taş (Mezolitik)", "MÖ 12.000", "geçiş dönemi, mikrolit (küçük taş alet), köpeğin evcilleştirilmesi. Örnek: Beldibi, Tekkeköy"], ["Yeni Taş (Neolitik)", "MÖ 10.000", "tarım, yerleşik hayat, çömlek. Örnek: Çatalhöyük, Hacılar, Aşıklı Höyük, Cafer Höyük"], ["Maden Çağları", "MÖ 5500", "bakır → tunç (bakır + kalay) → demir"], ["Yazı", "MÖ 3200", "tarih çağları başlar"]])}
<p>Bu çağlar her yerde <b>aynı zamanda yaşanmadı</b>.</p>
<h3>Devrim nerede gerçekleşti?</h3>
<p>Yaklaşık 15.000 yıl önce iklim ısındı, buzullar eridi. Üç bölge, birbirinden <b>bağımsız</b> olarak tarıma geçti:</p>
${tablo(["Bölge", "Coğrafya", "İlk öne çıkan ürün"], [["<b>Mezopotamya</b> (MÖ 10.000 dolayı)", "Fırat ve Dicle arası; yazları kurak", "buğday (arpa, mercimek, bezelye)"], ["<b>Güneydoğu Asya</b> (MÖ 8000 dolayı)", "Sarı Irmak, Gök Irmak; muson yağışları", "pirinç (darı, soya)"], ["<b>Orta Amerika</b> (MÖ 7000 dolayı)", "göller, nehirler, düzlükler", "mısır (yabani teosinteden)"]])}
<p>Neden farklı tahıllar? Çünkü <b>toprak, iklim, su ve bitki türleri</b> farklıydı.</p>
<h3>Tarım aletleri</h3>
<p>Saban toprağı havalandırır, çapa toprağı kazar, orak ekin biçer, el değirmeni taşı tahılı öğütür, balta çalı keser, çömlek ürünü saklar.</p>
<h3>Zincirleme etkiler</h3>
${dikeyAkis("Tarımdan devlete", ["Tarım ve sulama", "Yerleşik hayat: köy, kasaba", "Artı ürün, depolama, takas", "İş bölümü, sosyal sınıflar", "Kent devletleri ve yazı"])}
<ul>
<li><b>Ekonomi:</b> hayvancılık, takas, ticaret, yeni meslekler (depolama ve koruma işleri).</li>
<li><b>Toplum:</b> nüfus artışı, <b>özel mülkiyet</b>, yöneticiler, din görevlileri, askerler, çiftçiler, tüccarlar.</li>
<li><b>Güvenlik:</b> ürünü korumak için surlar.</li>
</ul>
<h3>Örnek yerleşim: Çatalhöyük</h3>
<p>Konya’da, yaklaşık 9000 yıl öncesine ait. Evler bitişiktir, sokak yok gibidir, eve <b>damdaki kapıdan merdivenle</b> girilir. Buğday, arpa, yulaf yetiştirilir; koyun ve keçi beslenir. Ölüler evin tabanının altına gömülür. Duvar resimleri ve bereket tanrıçası heykelleri yapılır.</p>
${hatirla("Tarihsel bilgi değişebilir", "1. temada Göbeklitepe’nin Neolitik Çağ hakkındaki eski düşünceleri sorgulattığını görmüştük.")}
${karistirma(["<b>Mezolitik</b> geçiş evresidir; <b>Neolitik</b> tarımın başladığı çağdır.", "<b>Pirinç</b> Güneydoğu Asya, <b>mısır</b> Orta Amerika, <b>buğday</b> Mezopotamya.", "Yazı, tarımdan binlerce yıl <b>sonra</b> icat edildi."])}
${ozet(["Tarım Devrimi: avcı-toplayıcılıktan üreticiliğe.", "Üç bağımsız bölge, üç temel tahıl.", "Sonuçlar: yerleşik hayat, nüfus, artı ürün, mülkiyet, sınıflar, devlet, yazı."])}`,
    basit: `<p>Her gün yemek aramak için dolaştığını düşün. Bir gün yere düşen tohumun filizlendiğini fark ediyorsun. “O zaman ben ekeyim!” diyorsun.</p><p>Ektiğin tarlayı beklemen gerekir, yani <b>ev kurarsın</b>. Fazla ürün olunca saklarsın, takas edersin, sayısını yazmak istersin. İşte köyler, ticaret ve yazı böyle doğdu.</p>`,
    maddeler: ["Tarih öncesi çağları sırayla saydım", "Üç tarım bölgesini ve ürünlerini söyledim", "Yerleşik hayata neden geçildiğini açıkladım", "Sosyal ve ekonomik sonuçlara örnek verdim", "Çatalhöyük’ü anlattım"],
    sorular: [
      S(1, "Tarım Devrimi hangi çağda gerçekleşmiştir?", ["Neolitik (Yeni Taş) Çağ", "Paleolitik (Eski Taş) Çağ", "Demir Çağı", "Orta Çağ"], "Tarım Neolitik Çağ’da başlar."),
      S(1, "Aşağıdakilerden hangisi Tarım Devrimi’nin gerçekleştiği bölgelerden biri değildir?", ["Kuzey Kutbu", "Mezopotamya", "Güneydoğu Asya", "Orta Amerika"], "Üç bölge: Mezopotamya, Güneydoğu Asya, Orta Amerika."),
      S(1, "Orta Amerika’da teosinteden elde edilen ürün hangisidir?", ["Mısır", "Pirinç", "Buğday", "Mercimek"], "Teosinte mısırın yabani atasıdır."),
      S(1, "Güneydoğu Asya’da evcilleştirilen temel tahıl hangisidir?", ["Pirinç", "Mısır", "Arpa", "Yulaf"], "Muson yağışlarıyla sulak arazide pirinç yetişir."),
      S(1, "Çatalhöyük hangi ilimizdedir?", ["Konya", "Burdur", "Malatya", "Antalya"], "Çatalhöyük Konya’dadır."),
      S(1, "Maden Çağları’nda madenlerin kullanım sırası hangisidir?", ["Bakır, tunç, demir", "Demir, bakır, tunç", "Tunç, demir, bakır", "Demir, tunç, bakır"], "Önce bakır, sonra tunç, en son demir."),
      K(1, "İhtiyaçtan fazla üretilip depolanan ürüne ne denir?", ["artı ürün", "artıürün"], "Artı ürün."),
      K(1, "Fırat ve Dicle nehirleri arasındaki bölgeye ne ad verilir?", ["mezopotamya"], "“İki nehir arası” demektir."),
      S(2, "Tunç hangi iki madenin alaşımıdır?", ["Bakır ve kalay", "Demir ve altın", "Bakır ve gümüş", "Demir ve kurşun"], "Bakır dayanıksız olduğu için kalayla karıştırıldı."),
      S(2, "Tarımın yerleşik hayatı başlatmasının temel nedeni hangisidir?", ["Ekilen tarlanın bakımı ve sulanması için aynı yerde kalmak gerekmesi", "Avlanmanın yasaklanması", "Yazının bulunması", "Paranın kullanılmaya başlanması"], "Tarla beklemek ister."),
      S(2, "Yazının icat edilmesinde aşağıdakilerden hangisi doğrudan etkili olmuştur?", ["Artı ürünü vergilendirme ve saklama için kayıt tutma ihtiyacı", "Mağaraların yetmemesi", "Ateşin kontrol altına alınması", "Köpeğin evcilleştirilmesi"], "Hesap tutmak gerekti."),
      S(2, "Üç tarım bölgesinde farklı tahılların seçilmesinin nedeni hangisidir?", ["İklim, toprak, su ve bitki türlerinin farklı olması", "Aynı devlet tarafından yönetilmeleri", "Alfabelerinin farklı olması", "Hiç alet kullanmamaları"], "Coğrafi koşullar ürünü belirler."),
      S(2, "Çatalhöyük için hangisi söylenemez?", ["Geniş caddelerin iki yanında ayrı ayrı evler vardı", "Evlere damdan girilirdi", "Tarım yapılır, hayvan beslenirdi", "Ölüler ev tabanlarının altına gömülürdü"], "Evler bitişikti, sokak neredeyse yoktu."),
      S(2, "Mezolitik Çağ’da ilk evcilleştirildiği düşünülen hayvan hangisidir?", ["Köpek", "At", "Deve", "Sığır"], "Kitaba göre köpek."),
      S(2, "Aşağıdakilerden hangisi Tarım Devrimi’nin sonuçlarından biri değildir?", ["Ateşin ilk kez kontrol altına alınması", "Nüfus artışı", "Özel mülkiyetin ortaya çıkması", "İş bölümünün çeşitlenmesi"], "Ateş Paleolitik Çağ’da kontrol edildi."),
      S(2, "Neolitik Çağ’da tahılları biçmek için kullanılan alet hangisidir?", ["Orak", "El değirmeni taşı", "Çömlek", "Mızrak"], "Orak biçme aletidir."),
      K(2, "Tarım Devrimi’ne hangi taş çağının adıyla “… Devrim” de denir?", ["neolitik", "neolitik devrim"], "Neolitik Devrim."),
      S(3, "I. Nüfus artışı  II. Özel mülkiyet  III. Avcılığın tek geçim kaynağı hâline gelmesi — Hangileri Tarım Devrimi’nin sonucudur?", ["I ve II", "Yalnız III", "II ve III", "I, II ve III"], "Avcılık tek kaynak olmaktan çıktı."),
      S(3, "“Eski Mısırlılar tarımı komşularından öğrendi.” bilgisinden hangi sonuca varılır?", ["Tarım bilgisi toplumlar arasında yayılmıştır", "Mısır’da hiç tarım yapılmamıştır", "Tarım her toplumda bağımsız bulunmuştur", "Mısır tarıma Mezopotamya’dan önce geçmiştir"], "Etkileşimle yayılma."),
      S(3, "Bir höyükte orak, tahıl kapları ve hayvan kemikleri bulunuyor. En güçlü çıkarım hangisidir?", ["Burada üretime dayalı yerleşik bir yaşam vardı", "Burada yazı icat edilmişti", "Burada demir silahlar üretiliyordu", "Burada yalnız avcılık yapılıyordu"], "Alet ve depo kapları üretimi gösterir.")
    ],
    acik: [
      A("Tarım Devrimi insanların yaşam biçimini nasıl değiştirdi?", ["Avcı-toplayıcılıktan üreticiliğe geçiş", "Yerleşik hayat ve köyler", "Nüfus artışı ve iş bölümü", "Özel mülkiyet, ticaret ya da devlet"]),
      A("Tarım Devrimi’nin görüldüğü bölgeleri ürünleriyle karşılaştır.", ["Mezopotamya: buğday", "Güneydoğu Asya: pirinç", "Orta Amerika: mısır", "Coğrafya farkının etkisi"]),
      A("Artı ürün hangi yeniliklere yol açtı?", ["Depolama ve koruma işleri", "Takas ve ticaret", "Kayıt tutma, yazı", "Vergi, sınıflar ya da devlet"]),
      A("Çatalhöyük’te evlere damdan girilmesinin nedenleri neler olabilir? Yorumla.", ["Güvenlik (dış tehlikeler)", "Evlerin bitişik olması, sokak bulunmaması", "Bunun bir yorum olduğunu belirtme"])
    ],
    uret: ureticiler("t7", "Tarım Devrimi", T7B, T7L),
    kartlar: T7L.map(x => [x[1], x[0]])
  };

  // =====================================================================
  // t8 · Medeniyet havzaları
  // =====================================================================
  const T8L = [["Sümerler", "Yazıyı icat eden, Uruk ve Ur gibi kent devletleri kuran topluluk"], ["Akadlar", "Sargon önderliğinde imparatorluğun temelini atan devlet"], ["Asurlular", "Anadolu’da ticaret kolonileri kurup yazıyı getiren devlet"], ["Babilliler", "Hükümdarı Hammurabi olan, asma bahçeleriyle bilinen devlet"], ["Mısır", "Nil çevresinde firavunların yönettiği medeniyet"], ["Hititler", "Başkenti Çorum yakınındaki Hattuşaş olan devlet"], ["İyonyalılar", "Menderes havzalarında şehir devletleri kuran, denizci-tüccar topluluk"], ["Urartular", "Başkenti Tuşpa (Van) olan devlet"], ["Frigler", "Başkenti Gordion, ünlü kralı Midas olan devlet"], ["Lidyalılar", "Parayı ilk kullanan, başkenti Sardes olan devlet"], ["İskitler", "Atı savaşta ustaca kullanan konargöçer topluluk"], ["Asya Hunları", "Türkistan’da siyasi birliği sağlayan bilinen ilk Türk devleti"]];
  const T8B = {
    d: [["Mezopotamya, Fırat ve Dicle arasındaki bölgedir.", "Sözcük “nehirler arası” demektir."], ["Sümerler kent devletleri hâlinde yaşamıştır.", "Uruk, Ur, Nippur, Lagaş."], ["Anadolu’daki ilk yazılı kayıtlar Akad seferleriyle ilgilidir.", "Sargon ve Naramsin’in seferleri."], ["Mısır’ın doğu ve batısındaki çöller saldırılara karşı koruma sağlamıştır.", "Coğrafya savunmayı kolaylaştırdı."], ["Lidyalılar parayı kullanan ilk medeniyettir.", "Başkentleri Sardes’tir."], ["Makedon hükümdarı İskender Pers Devleti’ne son vermiştir.", "Doğu-Batı kültür sentezi oluştu."]],
    y: [["Sümerler tek bir merkezî krallık hâlinde barış içinde yaşamıştır.", "Kent devletleri hâlindeydiler ve sık sık savaştılar."], ["Friglerin başkenti Sardes’tir.", "Friglerin başkenti Gordion’dur."], ["Urartuların başkenti Hattuşaş’tır.", "Urartuların başkenti Tuşpa’dır."], ["Kadeş Savaşı’nda Hititler Mısır’ı tamamen ele geçirmiştir.", "İki taraf kesin üstünlük sağlayamadı."], ["Asya Hun Devleti Avrupa havzasında kurulmuştur.", "Türkistan’da kuruldu."], ["Asurlular yazıyı Anadolu’dan Mezopotamya’ya götürmüştür.", "Yazıyı Anadolu’ya getirdiler."]]
  };

  const t8 = {
    id: "t8", ad: "Eski Çağ Medeniyet Havzaları", sayfa: "85-93",
    anlatim: `
<p>Bir toplumun belli bir dönemdeki kültürü ve yaşam tarzına <b>medeniyet</b> (uygarlık) denir. Benzer özellikler gösteren medeniyetlerin bulunduğu bölgeye <b>medeniyet havzası</b> denir. Kitap beş havza anlatır.</p>
<h3>1. Mezopotamya</h3>
<p>Fırat ile Dicle arası; verimli toprak, su, ticaret yolları.</p>
${tablo(["Medeniyet", "Akılda kalacak bilgi"], [["Sümerler (MÖ 4000-2350)", "yazı, kent devletleri (Uruk, Ur, Nippur, Lagaş), yöneticiye ensi/patesi"], ["Akadlar (MÖ 2350-2150)", "Sargon, Naramsin, başkent Agade, imparatorluk; Gutiler yıktı"], ["Asurlular", "Anadolu’da ticaret kolonileri, yazıyı Anadolu’ya getirdi, başkent Ninova; MÖ 612 dolayında Med ve Babil yıktı"], ["Babilliler", "Hammurabi, asma bahçeler; MÖ 539’da Persler yıktı"]])}
<h3>2. Mısır</h3>
<p>Nil’in çevresinde doğdu (“Mısır Nil’in armağanıdır” — Herodot). Kuzeyi Akdeniz, güneyi Nubya, doğu ve batısı çöl. Kurucu kral Menes (MÖ 3050), sonu MÖ 30’da Roma. Giza Piramitleri bu medeniyetin eseridir.</p>
<h3>3. Anadolu</h3>
<p>Romalılar “güneşin doğduğu yer” anlamında <i>Anatolia</i> dedi. Kıtaları bağlayan, su, tarım ve maden bakımından zengin bir bölge.</p>
${tablo(["Medeniyet", "Başkent / merkez", "Öne çıkan"], [["Hititler", "Hattuşaş (Çorum)", "büyük imparatorluk, Mısır’la Kadeş Savaşı ve Barışı"], ["İyonyalılar", "Efes, Milet, İzmir gibi kentler", "şehir devletleri, ticaret kolonileri"], ["Urartular", "Tuşpa (Van)", "kale, su kanalı; Medler yıktı"], ["Frigler", "Gordion", "Sakarya çevresi, Kral Midas; Kimmerler yıktı"], ["Lidyalılar", "Sardes", "para, Kral Yolu, altın; MÖ 546’da Persler yıktı"]])}
<h3>4. Avrupa</h3>
<ul>
<li><b>Yunan şehir devletleri:</b> Atina (güçlü donanma) ve Sparta (güçlü kara ordusu). Rekabet yüzünden uzun süre birlik kuramadılar.</li>
<li><b>Roma:</b> MÖ 753 krallık → MÖ 509 cumhuriyet → MÖ 27 imparatorluk. Sonra Doğu ve Batı diye ayrıldı: Batı Roma 476’da, Doğu Roma 1453’te yıkıldı.</li>
<li><b>Makedonlar:</b> II. Filip ve oğlu Büyük İskender; Mısır’dan İndus Vadisi’ne uzanan topraklar, kültür sentezi.</li>
</ul>
<h3>5. Türkistan</h3>
<p>“Türk yurdu”; Baykal ve Gobi’den Hazar’a uzanır. <b>İskitler</b> atı savaşta ustaca kullandı. <b>Asya Hun Devleti</b> (MÖ 220 - MS 216) bilinen ilk Türk devletidir; MÖ 209’da Mete kağan oldu.</p>
${ek("Kadeş Savaşı ve antlaşmasının yılı kaynaklara göre değişir. Ders kitabı savaş için MÖ 1285, barış için MÖ 1270 der; başka kaynaklarda MÖ 1274 ve 1259 da görülür. Sınavda kitabınkini yaz.")}
${karistirma(["<b>Asurlular</b> yazıyı <b>getirdi</b>, <b>Sümerler</b> yazıyı <b>icat etti</b>.", "Başkentler: Hitit → Hattuşaş, Urartu → Tuşpa, Frig → Gordion, Lidya → Sardes.", "<b>Atina</b> denizde, <b>Sparta</b> karada güçlüydü."])}
${ozet(["Beş havza: Mezopotamya, Mısır, Anadolu, Avrupa, Türkistan.", "Nehirler ve ticaret yolları medeniyetleri büyüttü.", "Medeniyetler birbirini etkiledi."])}`,
    basit: `<p>Haritada beş büyük “mahalle” düşün: <b>iki nehrin arası</b> (Mezopotamya), <b>Nil kıyısı</b> (Mısır), <b>Anadolu</b>, <b>Avrupa</b> ve <b>Türklerin yurdu</b> (Türkistan).</p><p>Her mahallede farklı devletler yaşadı; ticaret ve savaşla birbirlerinden bir şeyler öğrendiler.</p>`,
    maddeler: ["Medeniyet ve medeniyet havzasını tanımladım", "Beş havzayı haritada gösterdim", "Mezopotamya devletlerini saydım", "Anadolu devletlerini başkentleriyle eşleştirdim", "Avrupa ve Türkistan’dan örnek verdim"],
    sorular: [
      S(1, "Mezopotamya sözcüğünün anlamı nedir?", ["Nehirler arası", "Güneşin doğduğu yer", "Türk yurdu", "Büyük ev"], "Fırat ile Dicle arasıdır."),
      S(1, "Yazıyı icat eden topluluk hangisidir?", ["Sümerler", "Lidyalılar", "Frigler", "Romalılar"], "Sümerler."),
      S(1, "Parayı kullanan ilk medeniyet hangisidir?", ["Lidyalılar", "Hititler", "Urartular", "Akadlar"], "Lidyalılar."),
      S(1, "Hititlerin başkenti hangisidir?", ["Hattuşaş", "Tuşpa", "Gordion", "Sardes"], "Hattuşaş, Çorum yakınındadır."),
      S(1, "“Mısır, Nil’in armağanıdır.” sözü kime aittir?", ["Herodot", "Hammurabi", "Mete Han", "Sargon"], "Tarihçi Herodot."),
      S(1, "Friglerin ünlü kralı kimdir?", ["Midas", "Menes", "Sargon", "Filip"], "Kral Midas."),
      K(1, "Urartuların başkentinin bulunduğu bugünkü il hangisidir?", ["van"], "Başkent Tuşpa, Van’dadır."),
      K(1, "Asya Hun Devleti’ni MÖ 209’dan itibaren yöneten ünlü hükümdar kimdir?", ["mete", "mete han"], "Mete Han."),
      S(2, "Anadolu’da ticaret kolonileri kurarak yazıyı Anadolu’ya getiren devlet hangisidir?", ["Asurlular", "Frigler", "Makedonlar", "İskitler"], "Asur tüccarları."),
      S(2, "Güçlü donanmasıyla öne çıkan Yunan şehir devleti hangisidir?", ["Atina", "Sparta", "Babil", "Lagaş"], "Sparta kara ordusuyla, Atina donanmayla bilinir."),
      S(2, "Mısır’ın saldırılardan büyük ölçüde uzak kalmasını sağlayan coğrafi özellik hangisidir?", ["Doğu ve batısının çöllerle çevrili olması", "Çok dağlık olması", "Buzullarla kaplı olması", "Ada olması"], "Çöller doğal engeldir."),
      S(2, "Anadolu ile Mısır arasındaki Kadeş Savaşı’nın tarafları kimlerdir?", ["Hititler ve Mısırlılar", "Lidyalılar ve Persler", "Urartular ve Frigler", "Akadlar ve Sümerler"], "Sonrasında Kadeş Barışı yapıldı."),
      S(2, "Batı Roma ve Doğu Roma’nın yıkılış yılları sırasıyla hangisidir?", ["476 – 1453", "1453 – 476", "509 – 27", "753 – 509"], "Batı 476, Doğu 1453."),
      S(2, "Roma’da yönetim biçimlerinin doğru sırası hangisidir?", ["Krallık, cumhuriyet, imparatorluk", "Cumhuriyet, krallık, imparatorluk", "İmparatorluk, cumhuriyet, krallık", "Krallık, imparatorluk, cumhuriyet"], "MÖ 753, 509, 27."),
      S(2, "Doğu ve Batı kültürlerini birleştiren Makedon hükümdarı kimdir?", ["Büyük İskender", "Naramsin", "Menes", "Gordios"], "Alexander (İskender)."),
      S(2, "Aşağıdaki eşleştirmelerden hangisi yanlıştır?", ["Frigler – Tuşpa", "Lidyalılar – Sardes", "Akadlar – Agade", "Hititler – Hattuşaş"], "Friglerin başkenti Gordion’dur."),
      S(2, "Aşağıdakilerden hangisi bir Anadolu medeniyeti değildir?", ["Akadlar", "Urartular", "Lidyalılar", "Frigler"], "Akadlar Mezopotamya’dadır."),
      K(2, "Bir toplumun kültürü ve yaşam tarzına ne denir? (bir sözcük)", ["medeniyet", "uygarlık"], "Medeniyet ya da uygarlık."),
      S(3, "Anadolu’nun birçok medeniyetten etkilenmesini en iyi hangisi açıklar?", ["Kıtaları bağlayan ve ticaret yolları üzerindeki konumu", "Dışa tamamen kapalı olması", "Su kaynağının hiç bulunmaması", "Yalnız tek bir toplumun yaşaması"], "Konum etkileşimi artırır."),
      S(3, "Yunan şehir devletlerinin uzun süre birlik kuramamasında hangisi etkilidir?", ["Atina ile Sparta arasındaki rekabet", "Yazı bilmemeleri", "Tek bir krala bağlı olmaları", "Denizden çok uzakta olmaları"], "Rekabet savaşlara yol açtı.")
    ],
    acik: [
      A("Nehirlerin medeniyetlerin doğuşundaki rolünü iki örnekle açıkla.", ["Sulama ve verimli toprak", "Mezopotamya: Fırat-Dicle", "Mısır: Nil"]),
      A("Anadolu neden birçok medeniyete ev sahipliği yaptı?", ["Kıtaları bağlayan konum", "Ticaret yolları", "Su, tarım, yer altı zenginlikleri"]),
      A("Bir Anadolu medeniyeti seçip insanlığa katkısını anlat.", ["Medeniyetin adı ve yeri", "Başkent ya da hükümdar", "Katkısı (para, kale, ticaret, hukuk gibi)"]),
      A("Medeniyetlerin birbirini etkilemesine iki örnek ver.", ["Asurluların yazıyı Anadolu’ya getirmesi", "İskender’in kültür sentezi ya da İskitlerin süvari birlikleri", "Etkileşim yolu: ticaret, savaş, göç"])
    ],
    uret: ureticiler("t8", "Eski Çağ medeniyetleri", T8B, T8L),
    kartlar: T8L.map(x => [x[1], x[0]])
  };

  // =====================================================================
  // t9 · Yönetenler ve savaşanlar
  // =====================================================================
  const T9L = [["Firavun", "Mısır krallarının “büyük ev” anlamındaki unvanı"], ["Pankuş", "Hititlerde üst düzey görevlilerin meclisi"], ["Senato", "Roma’da yönetime yön veren meclis"], ["Kurultay", "Eski Türklerde devlet işlerinin görüşüldüğü meclis (toy)"], ["Kut", "Yönetme yetkisinin Tanrı’dan geldiği inancı"], ["Konsül", "Roma Cumhuriyeti’nde en yüksek iki memur"], ["Lejyon", "Roma ordusunun askerî birliği"], ["Onlu sistem", "Mete Han’ın orduyu onlu birliklere ayırma düzeni"], ["Turan taktiği", "Sahte geri çekilmeyle düşmanı kuşatma"], ["Kaplumbağa dizilişi", "Roma askerlerinin kalkanlarla üstten ve yandan korunması"], ["Piramit", "Mısır krallarının anıt mezarı"]];
  const T9B = {
    d: [["Sümer kralları aynı zamanda başrahip, başkomutan ve başyargıçtı.", "Yetkiler kralda toplanmıştı."], ["Akadlar Mezopotamya’da ilk daimî orduyu kurmuştur.", "Ama ordunun ihtiyaçlarını karşılayacak düzenli sistemi kuramadılar."], ["Hitit ordusunun temelini piyadeler ve savaş arabaları oluşturur.", "Önce arabalar, sonra piyadeler vurur."], ["Asya Hunlarında askerlik ayrı bir meslek sayılmamıştır.", "Ücretli asker yoktu."], ["Roma’da imparatorlukla birlikte senatonun etkisi azalmıştır.", "Hükümdarın yetkisi arttı."], ["Mısır ordusunda savaş arabaları ve metal silahlar kullanılmıştır.", "Ayrıca paralı asker ve köle savaşçı vardı."]],
    y: [["Sümer ordusunda hiç savaş arabası yoktu.", "Ordu savaş arabalı birlikler ve piyadelerden oluşurdu."], ["Hitit krallarını halk seçimle belirlerdi.", "Kralın soyundan gelen vâris tahta çıkardı."], ["Asya Hun ordusu ücretli askerlerden oluşurdu.", "Ücretli asker yoktu."], ["Roma Cumhuriyeti’nde bütün yetki tek kraldaydı.", "Yetki iki konsülde toplanmıştı ve senatoya danışılırdı."], ["Turan taktiği kalkanlarla yapılan bir savunma dizilişidir.", "Sahte geri çekilme ve kuşatma taktiğidir."], ["Mısır krallarının mezarlarına ziggurat denir.", "Piramit denir; ziggurat Mezopotamya tapınağıdır."]]
  };

  const t9 = {
    id: "t9", ad: "Eski Çağ’da Yönetenler ve Savaşanlar", sayfa: "94-106",
    anlatim: `
<p>Devlet büyüdükçe iki soru önem kazandı: <b>Kim yönetecek?</b> <b>Kim savaşacak?</b></p>
<p><b>Küçük sözlük:</b> <b>Monarşi</b>: tek hükümdarın yönetimi. <b>Meşruiyet</b>: yönetme hakkının dayanağı. <b>Daimî ordu</b>: barışta da hazır bekleyen ordu.</p>
<h3>Yönetim</h3>
${tablo(["Devlet", "Yönetim", "Yetkinin dayanağı / meclis"], [["Sümer", "her kent ayrı krallık", "kral: başrahip, başkomutan, başyargıç"], ["Mısır", "krallık (firavun)", "kral tanrının temsilcisi sayılır; bölge valileri vergi toplar"], ["Akad", "krallıktan imparatorluğa", "“dünya hâkimi”, tanrı kral anlayışı"], ["Hitit", "krallık, soydan geçer", "Fırtına Tanrısı’nın temsilcisi; Pankuş meclisi"], ["Roma", "krallık → cumhuriyet → imparatorluk", "iki konsül ve senato; sonra güç imparatorda"], ["Asya Hun", "kağan / şanyü", "kut inancı; kurultay (toy)"]])}
<h3>Ordular</h3>
${tablo(["Devlet", "Yapı", "Silah ve araç"], [["Sümer", "savaş arabalı birlikler + piyade, surlu kentler", "ok, yay, balta, mızrak, kalkan, miğfer"], ["Mısır", "önce valilerin milisleri, sonra düzenli ordu; paralı ve köle asker", "ok, mızrak, kama, kalkan, atlı savaş arabası, gemi"], ["Akad", "ilk daimî ordu (Mezopotamya’da)", "hızlı, uzak seferler yapan ordu"], ["Hitit", "piyade + savaş arabası", "pala, balta, uzun mızrak; bronz silah"], ["Roma", "lejyonlar, maaşlı lejyonerler, donanma", "zırh, miğfer, kılıç, kalkan; kaplumbağa dizilişi"], ["Asya Hun", "herkes asker, onlu sistem", "ok-yay, ıslık çalan ok, mızrak, kılıç; Turan taktiği"]])}
<h3>Mete Han’ın düzeni</h3>
${dikeyAkis("Onlu sistem (kitaptaki sayıyla)", ["Onluk birlikler", "Yüzlük birlikler", "Binlik birlikler", "On binlik tümenler"])}
<p>Kitaba göre Hun ordusu 40 tümenle 400.000’e ulaştı. <b>MÖ 209</b>, Türk Kara Kuvvetlerinin sembolik kuruluş yılı sayılır. Eski Türklerde devletin (il) dört unsuru: <b>bağımsızlık, vatan, halk, töre</b>.</p>
<h3>Roma dizilişi ile Turan taktiği</h3>
<p><b>Kaplumbağa dizilişi</b> kalkanlarla güçlü korunma sağlar ama ağır teçhizat hareketi yavaşlatır. <b>Turan (hilal) taktiği</b> hıza dayanır: kaçar gibi yap, düşmanı pusuya çek, kuşat, uzaktan okla vur.</p>
${karistirma(["<b>Senato</b> Roma’nın, <b>Pankuş</b> Hititlerin, <b>kurultay</b> Türklerin meclisidir.", "<b>Piramit</b> mezardır; <b>ziggurat</b> tapınaktır.", "Hititlerin savaşta önce <b>arabaları</b>, sonra <b>piyadeleri</b> vurur."])}
${ozet(["Eski Çağ’da yaygın yönetim monarşidir; Roma’da cumhuriyet de görülür.", "Meşruiyet çoğunlukla din ve soya dayanır.", "Ordular zamanla düzenli ve daimî hâle gelir."])}`,
    basit: `<p>Sınıf başkanlığı gibi düşün: Bazı devletlerde tek kişi her şeye karar verir ve “bu yetkiyi bana Tanrı verdi” der (<b>kral, firavun, kağan</b>). Bazılarında bir <b>meclise</b> danışılır.</p><p>Ordu da devletin koruyucusudur: kimi ağır zırhlı (Roma), kimi hızlı atlı okçu (Hunlar).</p>`,
    maddeler: ["Sümer, Mısır ve Hitit yönetimini anlattım", "Üç meclisi devletleriyle eşleştirdim", "Kut inancını açıkladım", "Onlu sistem ve Turan taktiğini anlattım", "Roma ve Hun ordusunu karşılaştırdım"],
    sorular: [
      S(1, "Mısır krallarının kullandığı unvan hangisidir?", ["Firavun", "Kağan", "Konsül", "Ensi"], "“Büyük ev” anlamındadır."),
      S(1, "Roma’da yöneticilerin danıştığı meclisin adı nedir?", ["Senato", "Pankuş", "Kurultay", "Lejyon"], "Senato."),
      S(1, "Hititlerde üst düzey görevlilerin bulunduğu meclis hangisidir?", ["Pankuş", "Senato", "Toy", "Agora"], "Pankuş."),
      S(1, "Eski Türklerde yönetme yetkisinin Tanrı tarafından verildiğine inanılmasına ne denir?", ["Kut", "Töre", "Toy", "İl"], "Kut inancı."),
      S(1, "Onlu sistemle orduyu düzenleyen Türk hükümdarı kimdir?", ["Mete Han", "Teoman", "Bilge Kağan", "Sargon"], "Mete Han."),
      S(1, "Roma ordusundaki askerî birliklere ne ad verilir?", ["Lejyon", "Tümen", "Pankuş", "Oba"], "Askerine lejyoner denir."),
      K(1, "Eski Türklerde devlet işlerinin görüşüldüğü meclis: toy ya da …", ["kurultay"], "Kurultay."),
      K(1, "Mısır krallarının anıt mezarlarına ne ad verilir?", ["piramit", "piramid"], "Piramit."),
      S(2, "Sümer kralları için hangisi söylenemez?", ["Yargı yetkileri yoktu", "Başkomutandılar", "Başrahiptiler", "Devleti yönetirlerdi"], "Kral aynı zamanda başyargıçtı."),
      S(2, "Mezopotamya’da ilk daimî orduyu kuran devlet hangisidir?", ["Akadlar", "Lidyalılar", "Romalılar", "Frigler"], "Akadlar."),
      S(2, "Sahte geri çekilme, pusu ve kuşatmaya dayanan taktik hangisidir?", ["Turan taktiği", "Kaplumbağa dizilişi", "Sur savunması", "Deniz ablukası"], "Hilal taktiği de denir."),
      S(2, "Kaplumbağa dizilişinin zayıf yönü hangisidir?", ["Ağır teçhizat yüzünden hareketin kısıtlanması", "Üstten hiç korunma sağlamaması", "Kalkan kullanılmaması", "Yalnız atlılarla yapılabilmesi"], "Korur ama yavaşlatır."),
      S(2, "Asya Hun ordusu için hangisi doğrudur?", ["Askerlik ayrı bir meslek sayılmazdı", "Ücretli askerlerden oluşurdu", "Yalnız donanmadan oluşurdu", "Ok ve yay kullanılmazdı"], "Eli silah tutan asker sayılırdı."),
      S(2, "Aşağıdakilerden hangisi Eski Türklerde devletin (il) unsurlarından biri değildir?", ["Piramit", "Bağımsızlık", "Halk", "Töre"], "Dört unsur: bağımsızlık, vatan, halk, töre."),
      S(2, "Roma’da krallıktan cumhuriyete hangi yılda geçilmiştir?", ["MÖ 509", "MÖ 27", "476", "MÖ 209"], "MÖ 509."),
      S(2, "Asya Hunlarında yönetimde istikrarı bozan durum hangisidir?", ["Vârisler arasındaki taht kavgaları", "Meclisin hiç olmaması", "Ordunun olmaması", "Törenin yazılı olması"], "Taht kavgaları sık yaşandı."),
      K(2, "Mete Han’ın ordusunda işaret için kullandığı ok: … çalan ok", ["ıslık", "ıslık çalan", "ıslık çalan ok"], "Islık çalan ok."),
      S(3, "Akadlarda imparatorluk düzenine geçildiği düşüncesini en iyi destekleyen hangisidir?", ["Uzak bölgelere seferler yapıp birçok şehri tek yönetimde toplamaları", "Yalnız bir kenti yönetmeleri", "Ordularının olmaması", "Tarımı bırakmaları"], "Çok uluslu, geniş devlet."),
      S(3, "Akad Devleti’nin askerî gücünü kaybetmesinde hangisi etkili olmuştur?", ["Ordunun ihtiyaçlarının sürekli karşılanamaması", "Hiç sefer yapılmaması", "Kralın senatoya danışmaması", "Ordunun yalnız gemilerden oluşması"], "İsyanlar ve Guti saldırıları da etkiliydi."),
      S(3, "I. Kut  II. Fırtına Tanrısı’nın temsilciliği  III. Tanrı kral anlayışı — Bunların ortak noktası nedir?", ["Yönetme yetkisini dine dayandırmaları", "Halkın oyuyla seçimi anlatmaları", "Ordu taktiği olmaları", "Cumhuriyet yönetimini anlatmaları"], "Meşruiyet din kaynaklı.")
    ],
    acik: [
      A("Roma ile Asya Hun ordusunu karşılaştır. Hangisi hangi durumda avantajlı olurdu?", ["Roma: ağır zırh, lejyon, güçlü savunma", "Hun: atlı okçu, hız, Turan taktiği", "Gerekçeli bir yorum"]),
      A("Eski Çağ’da hükümdarlar yönetme haklarını neye dayandırdı? İki örnek ver.", ["Din (tanrının temsilcisi, kut)", "Soy", "Devlet örnekleri"]),
      A("Meclis bulunan iki devlet söyle ve meclisin işlevini anlat.", ["Roma senatosu / Hitit Pankuş’u / Türk kurultayı", "Danışma ve karar işlevi"]),
      A("Sürekli (düzenli) bir ordu bir devlete ne sağlar?", ["İç ve dış güvenlik", "Kralın otoritesinin korunması", "Ticaret yollarının korunması", "Bakım masrafı gibi bir zorluk"])
    ],
    uret: ureticiler("t9", "Eski Çağ’da yönetim ve ordu", T9B, T9L),
    kartlar: T9L.map(x => [x[1], x[0]])
  };

  // =====================================================================
  // t10 · Hukuk
  // =====================================================================
  const T10L = [["Urkagina Kanunları", "Lagaş kralının, bilinen ilk yazılı kanunları"], ["Hammurabi Kanunları", "Babil’de 282 maddelik, kısasa dayanan kanunlar"], ["Hitit Kanunları", "Kil tabletlerde, para cezasının yaygın olduğu kurallar"], ["12 Levha Kanunları", "Roma’nın bronz levhalara yazılan ilk kanunları"], ["Töre", "Eski Türklerin yazılı olmayan hukuk kuralları"], ["Kısas", "Suçluya verdiği zararın aynısıyla ceza verilmesi"], ["Solon", "Atinalı kanun koyucu"], ["Lycurgus", "Spartalı kanun koyucu"], ["Themis heykeli", "Adaleti ve tarafsız yargıyı simgeleyen figür"]];
  const T10B = {
    d: [["Urkagina Kanunları tarihte bilinen ilk yazılı kanunlardır.", "Sümer şehir devleti Lagaş’ta yapıldı."], ["Mezopotamya kanunlarında genellikle kısas ilkesi uygulanmıştır.", "Bazı durumlarda para cezası da vardı."], ["Hititlerde suçlara çoğunlukla para cezası verilmiştir.", "Kanunlar yazılı olarak günümüze ulaştı."], ["Eski Mısır’ın kanun metinleri günümüze ulaşmamıştır.", "İlkeler sözleşmelerden anlaşılır."], ["Türklerde töre kararları kurultayda belirlenirdi.", "Herkes töreye uymak zorundaydı."], ["12 Levha Kanunları soylular ile halk arasındaki mücadele sonucunda hazırlanmıştır.", "Roma’nın ilk yazılı kanunlarıdır."]],
    y: [["Hun töresinde suçlular yıllarca hapiste tutulurdu.", "Hapis süresi en çok on gündü."], ["Hammurabi Kanunları sözlüdür ve yazıya geçmemiştir.", "Çivi yazısıyla yazdırılmıştır."], ["Mezopotamya kanunlarında kadın ve erkeğe her konuda eşit ceza verilirdi.", "Kurallar ve cezalar eşit değildi."], ["12 Levha Kanunları Sümerlere aittir.", "Roma’ya aittir."], ["Töre yazılı bir anayasa kitabıdır.", "Yazılı olmayan kurallardır."], ["Roma hukukunda köle ile özgür yurttaşa her zaman aynı ceza verilirdi.", "Ceza kişinin statüsüne göre değişirdi."]]
  };

  const t10 = {
    id: "t10", ad: "Eski Çağ’da Hukuk", sayfa: "107-121",
    anlatim: `
<p>İnsanlar kalabalık yaşamaya başlayınca anlaşmazlıklar arttı. Toplumu düzenleyen, devletin yaptırım gücünü gösteren kuralların bütününe <b>hukuk</b> denir. Üç kavram: <b>adalet</b> (hakkı gözetmek), <b>caydırıcılık</b> (cezanın suçtan alıkoyması), <b>tarafsızlık</b>. Themis heykeli bunları simgeler.</p>
<h3>Havzalara göre hukuk</h3>
${tablo(["Bölge", "Kaynak", "Özellik"], [["Mezopotamya", "din (kral tanrılar adına yönetir)", "kısas, bazen para cezası; aile ve mülkiyet"], ["Mısır", "firavun yasa yapar", "ağır suça hapis-idam, hafif suça kırbaç-sakatlama; metinler ulaşmadı"], ["Anadolu", "din; Mezopotamya etkisi", "çoğunlukla para cezası; tarımı koruyan kurallar (Hitit, Frig)"], ["Antik Yunan ve Roma", "kanun koyucular, meclisler", "yazılı yasalar; Solon, Lycurgus, 12 Levha"], ["Türkistan", "töre; Gök Tanrı inancı", "yazısız; kurultayda belirlenir; eşit suça eşit ceza"]])}
<h3>Ünlü kanunlar</h3>
<ul>
<li><b>Urkagina (Sümer, Lagaş, MÖ 2350 dolayı):</b> bilinen ilk yazılı kanunlar. Halkı ezen vergi ve görevli baskısını azaltır; dul ve yetimi korur.</li>
<li><b>Hammurabi (Babil):</b> 282 madde, çivi yazısı, ağır cezalar, kısas. Örnek: Yaptığı ev çöküp ev sahibi ölürse usta idam edilir. Suçlamasını kanıtlayamayan da ağır cezalandırılır.</li>
<li><b>Hitit:</b> 200 madde; zamanla güncellenmiş. Zarar veren <b>bedel ya da tazminat</b> öder. Örnek: Gebe ineğin yavrusunu düşürmesine yol açan gümüş öder.</li>
<li><b>12 Levha (Roma):</b> bronz levhalar; modern hukukun temellerinden. Ceza, kişinin yurttaş ya da köle oluşuna göre değişebilir.</li>
<li><b>Hun töresi:</b> kısa ve kesin. Adam öldürme, vatana ihanet, ordudan kaçma ölümle cezalandırılır; hapis en çok 10 gündür (konargöçer hayatta hapishane olmaz).</li>
</ul>
<h3>İlginç bir yargılama</h3>
<p>Mezopotamya’da bazı davalarda sanık <b>nehre atılırdı</b>: su üstünde kalan suçsuz sayılırdı. Bazen sanığın yerine başkası suya girerdi. Bugünkü adalet anlayışına uymaz.</p>
<h3>Aile ve kadın</h3>
${tablo(["Toplum", "Durum"], [["Mezopotamya", "evlilik, miras, boşanma kanunla düzenlenir; kurallar erkeğin lehine"], ["Hitit", "evlilik sözleşmesi; kadın, erkek ve çocuk hakları korunur; kadın ebe, şifacı, işçi olarak çalışır"], ["Roma", "aile en yaşlı erkeğin (paterfamilias) yetkisinde; kadın haklarını vasi aracılığıyla kullanır"], ["Türkler", "aile devletin temeli; ataerkil ama baba yetkisi sınırsız değil; kadın ailenin eşit üyesi sayılır"]])}
${karistirma(["<b>Urkagina</b> ilk, <b>Hammurabi</b> daha sonraki ve sert olanıdır.", "<b>Kısas</b> aynı zararı vermek; <b>tazminat</b> zararı ödemek.", "<b>Töre</b> yazısız, <b>12 Levha</b> yazılıdır."])}
${ozet(["Hukuk toplum düzenini sağlar.", "Mezopotamya: kısas; Hitit: tazminat; Roma: 12 Levha; Türkler: töre.", "Yazılı kural keyfî davranışı zorlaştırır."])}`,
    basit: `<p>Oyun oynarken kural yoksa kavga çıkar. Devletlerde de kurallar lazımdı.</p><p>Babil’de “göze göz” anlayışı vardı. Hititler daha çok “zararı öde” dedi. Romalılar kuralları levhalara yazdı. Türkler yazmadan <b>töre</b> ile yönetildi.</p>`,
    maddeler: ["Adalet, caydırıcılık, tarafsızlığı açıkladım", "Urkagina ve Hammurabi’yi ayırt ettim", "Hitit cezalarının farkını söyledim", "12 Levha ve töreyi anlattım", "Ailede kadının yerini iki toplumda karşılaştırdım"],
    sorular: [
      S(1, "Tarihte bilinen ilk yazılı kanunlar hangisidir?", ["Urkagina Kanunları", "Hammurabi Kanunları", "12 Levha Kanunları", "Hitit Kanunları"], "Lagaş kralı Urkagina."),
      S(1, "Kısasa kısas ilkesiyle en çok bilinen Babil kanunları hangisidir?", ["Hammurabi Kanunları", "12 Levha Kanunları", "Solon Yasaları", "Hun töresi"], "282 maddelik Hammurabi Kanunları."),
      S(1, "Eski Türklerin yazılı olmayan hukuk kurallarına ne denir?", ["Töre", "Ferman", "Senato", "Levha"], "Töre."),
      S(1, "Roma’nın ilk yazılı kanunları hangisidir?", ["12 Levha Kanunları", "Urkagina Kanunları", "Hammurabi Kanunları", "Pankuş Yasası"], "Bronz levhalara yazıldı."),
      S(1, "Themis heykeli neyi simgeler?", ["Adaleti", "Bereketi", "Savaşı", "Ticareti"], "Adil ve tarafsız yargı."),
      S(1, "Eski Türklerde töre kuralları nerede belirlenirdi?", ["Kurultayda", "Senatoda", "Zigguratta", "Piramitte"], "Kurultay."),
      K(1, "Suçluya verdiği zararın aynısını yaparak cezalandırmaya ne denir?", ["kısas", "kısasa kısas"], "Kısas."),
      K(1, "Urkagina hangi Sümer şehir devletinin kralıydı?", ["lagaş"], "Lagaş."),
      S(2, "Hammurabi Kanunları kaç maddedir?", ["282", "12", "200", "100"], "282 madde; 200 madde Hitit için verilir."),
      S(2, "Hitit kanunlarında suçlara en sık verilen ceza türü hangisidir?", ["Para (tazminat) cezası", "Uzun süreli hapis", "Sürgünde kale yapımı", "Her suça idam"], "Zarar ödetilirdi."),
      S(2, "Günümüze yazılı kanun metni ulaşmayan medeniyet hangisidir?", ["Eski Mısır", "Babil", "Hitit", "Roma"], "İlkeler sözleşmelerden anlaşılıyor."),
      S(2, "Hun töresinde hapis cezasının en uzun süresi ne kadardır?", ["10 gün", "1 yıl", "10 yıl", "Ömür boyu"], "Konargöçer yaşamda uzun hapis yok."),
      S(2, "Aşağıdakilerden hangisi Spartalı kanun koyucudur?", ["Lycurgus", "Solon", "Hammurabi", "Urkagina"], "Solon Atinalıdır."),
      S(2, "Mezopotamya’daki nehir sınavında suçsuzluk nasıl “kanıtlanırdı”?", ["Sanığın su üstünde kalmasıyla", "Sanığın para ödemesiyle", "Meclisin oy vermesiyle", "Parmak iziyle"], "Su üstünde kalan suçsuz sayılırdı."),
      S(2, "Hititlerde bir köle evi ateşe verirse zararı kim karşılar?", ["Kölenin sahibi", "Yangını gören komşu", "Kurultay", "Kimse"], "Sahip tazminat öder."),
      S(2, "Roma ailesinde yetkiyi elinde tutan en yaşlı erkeğe ne denirdi?", ["Paterfamilias", "Konsül", "Lejyoner", "Ensi"], "Paterfamilias."),
      K(2, "12 Levha Kanunları hangi madenden levhalara yazılmıştır?", ["bronz", "tunç"], "Bronz (tunç)."),
      S(3, "“Kanunların yazılı olması yöneticilerin keyfî davranmasını zorlaştırır.” düşüncesine en uygun sonuç hangisidir?", ["Herkes hangi davranışın ne ceza alacağını bilebilir", "Cezalar her gün değişir", "Kanun yalnız yöneticinin aklındadır", "Mahkemeye gerek kalmaz"], "Belirlilik sağlar."),
      S(3, "Roma’da aynı suça köle ile yurttaşın farklı cezalar alması hangi ilkeye aykırıdır?", ["Kanun önünde eşitlik", "Yazılılık", "Caydırıcılık", "Mülkiyet"], "Statüye göre ceza eşitliği bozar."),
      S(3, "Hunlarda suçlu sayısının az olmasını Çin kaynaklarına dayanan anlatım neye bağlar?", ["Cezaların caydırıcı olmasına", "Hiç kural olmamasına", "Herkesin hapiste olmasına", "Kurultayın toplanmamasına"], "Ağır ve kesin cezalar."),
      S(3, "I. Aile hakları kanunla korunur. II. Kadınlar ebe ve şifacı olarak çalışır. III. Kadın haklarını yalnız vasi aracılığıyla kullanır. Hangileri Hitit toplumu için söylenir?", ["I ve II", "Yalnız III", "II ve III", "I, II ve III"], "III Roma için söylenir.")
    ],
    acik: [
      A("Hammurabi ile Hitit kanunlarının cezalandırma anlayışını karşılaştır.", ["Hammurabi: kısas, ağır ceza", "Hitit: para ve tazminat", "Bir örnek"]),
      A("Hukuk kuralları toplum için neden gereklidir?", ["Düzen ve güvenlik", "Hakların korunması", "Caydırıcılık", "Bir Eski Çağ örneği"]),
      A("Konargöçer Türklerde uzun süreli hapis olmamasının nedeni nedir?", ["Sürekli yer değiştirme", "Kalıcı hapishane kurulmaması", "Cezaların kısa, kesin ve caydırıcı olması"]),
      A("Nehir sınavı gibi bir yargılama sence adil mi? Gerekçeni yaz.", ["Görüş belirtme", "Kanıt aranmaması", "Tarafsızlık ya da yerine başkasının girmesi sorunu", "Olayı dönemin inancıyla açıklama"])
    ],
    uret: ureticiler("t10", "Eski Çağ hukuku", T10B, T10L),
    kartlar: T10L.map(x => [x[1], x[0]])
  };

  // =====================================================================
  // t11 · İnanç, bilim ve sanat
  // =====================================================================
  const T11L = [["Ziggurat", "Mezopotamya’da çok katlı tapınak"], ["Lamassu", "Asur saray kapılarındaki koruyucu karma yaratık heykeli"], ["Hiyeroglif", "Eski Mısır’ın resim yazısı"], ["Papirüs", "Nil kıyısındaki bitkiden yapılan yazı kâğıdı"], ["Haldi", "Urartuların savaşçı baş tanrısı"], ["Yazılıkaya", "Hititlerin tanrı kabartmalarıyla ünlü kutsal alanı"], ["Balbal", "Eski Türk mezarlarının yanına dikilen taş"], ["Kurgan", "Eski Türklerde yığma tepeli mezar"], ["Pazırık halısı", "Kurgandan çıkan, bilinen en eski düğümlü halı"], ["Şamran Kanalı", "Van’da Urartulardan kalan su kanalı"], ["Tamga", "Boyu tanıtan özel işaret, damga"]];
  const T11B = {
    d: [["Eski Mısırlılar güneş takvimini kullanmıştır.", "Bir yılı 12 aya bölmüşlerdir."], ["Sümerler ay takvimini geliştirmiştir.", "Zigguratlarda gök gözlemi yaptılar."], ["Hititler hem çivi yazısı hem hiyeroglif kullanmıştır.", "Tabletlerde çivi yazısı, anıtlarda hiyeroglif."], ["Mumyalama Mısırlıların tıp ve anatomi bilgisini artırmıştır.", "Ölümden sonra hayat inancıyla yapıldı."], ["Antik Yunanlar Fenike alfabesini geliştirmiştir.", "Latin alfabesinin temeli sayılır."], ["Eski Türkler Gök Tanrı inancını yaygın olarak benimsemiştir.", "Atalar ve tabiat güçlerine de inanırlardı."]],
    y: [["Eski Mısır’da tek tanrılı inanç devlet dini olarak hâkimdi.", "Çok tanrılı inanç hâkimdi."], ["Urartuların baş tanrısı Assur’dur.", "Haldi’dir; Assur Asurların baş tanrısıdır."], ["Antik Yunanlar tanrılarını hayvan biçiminde düşünmüştür.", "İnsan biçiminde düşünmüşlerdir."], ["Pazırık halısı Mısır piramitlerinde bulunmuştur.", "Türkistan’daki Pazırık Kurganı’nda bulundu."], ["On İki Hayvanlı Türk Takvimi’nde her ayın adı bir hayvandır.", "Her yıl bir hayvan adıyla anılır."], ["Zigguratlar Mısır krallarının mezarlarıdır.", "Mezopotamya tapınaklarıdır."]]
  };

  const t11 = {
    id: "t11", ad: "Eski Çağ’da İnanç, Bilim ve Sanat", sayfa: "122-143",
    anlatim: `
<p>Eski Çağ’da <b>inanç, bilim ve sanat iç içeydi</b>: tapınak için mimari gelişti, mumya için tıp, takvim için gökyüzü gözlemi.</p>
<h3>Mezopotamya ve Asurlar</h3>
<p>Çok tanrılı inanç; tapınak olarak <b>ziggurat</b> (ibadet, depo, gözlem). Sümerler <b>ay takvimi</b> yaptı; kerpiç kullandıkları için eserlerinin çoğu kalmadı. Asurlar baş tanrı <b>Assur</b> çevresinde inancı sürdürdü; astronomi ve tıpta ilerledi; saray <b>kabartmaları</b> ve <b>lamassu</b> heykelleriyle güç gösterdi.</p>
<h3>Mısır</h3>
<p>Çok tanrılı; firavun tanrı kral sayılır. Ölümden sonra hayat inancı → <b>mumya</b> ve <b>piramit</b>. Tıp, anatomi, astronomi, geometri gelişti. <b>Güneş takvimi</b> (12 ay, 30’ar gün, üç mevsim), <b>hiyeroglif</b> ve <b>papirüs</b>. Bilim çoğunlukla uygulamaya yönelikti.</p>
<h3>Anadolu: Hitit ve Urartu</h3>
<ul>
<li><b>Hitit:</b> “bin tanrılı” denecek kadar çok tanrı; tapınaklar; astronomi ve tıp; çivi yazısı ve hiyeroglif; <b>Yazılıkaya</b> kabartmaları, mühürler, hayvan biçimli kaplar.</li>
<li><b>Urartu:</b> baş tanrı savaş tanrısı <b>Haldi</b>; kaleler, kaya mezarları, maden işçiliği, <b>Şamran Kanalı</b> ve barajlar.</li>
</ul>
<h3>Antik Yunan</h3>
<p>İnsan biçimli tanrılar (Olimpos); dört yılda bir olimpiyat oyunları. <b>Dor, İon, Korint</b> mimari düzenleri, heykel, seramik. Fenike alfabesini geliştirdiler. Astronomi ayrı bilim dalı oldu. Herodot, Sokrates, Platon, Aristoteles, tıpta Hipokrat.</p>
<h3>Türkler (Hunlar)</h3>
<ul>
<li><b>İnanç:</b> Gök Tanrı, atalar kültü, tabiat güçleri, Şamanlık; ahiret inancı → <b>kurgan</b> ve <b>balbal</b>.</li>
<li><b>Bilim:</b> <b>On İki Hayvanlı Türk Takvimi</b> (güneş yılı; her yıl bir hayvan adı). Kitaba göre atı evcilleştirme ve araba da Türklerin buluşudur.</li>
<li><b>Sanat:</b> taşınabilir eşyalar üzerinde <b>hayvan üslubu</b>, tamga, kaya resimleri (Saymalıtaş), maden işçiliği, halı (<b>Pazırık halısı</b>), kubbeyi andıran yurt (çadır).</li>
</ul>
${ek("Atın ilk kez nerede evcilleştirildiği ve arabanın nerede icat edildiği bilim dünyasında tartışılır. Sınavda ders kitabının anlatımı esas alınır.")}
${karistirma(["<b>Ay takvimi</b> Sümer, <b>güneş takvimi</b> Mısır.", "<b>Balbal</b> taş, <b>kurgan</b> mezardır.", "<b>Assur</b> Asurların, <b>Haldi</b> Urartuların baş tanrısıdır."])}
${ozet(["İnanç sanat ve bilimi yönlendirdi.", "Yazı: çivi (Mezopotamya), hiyeroglif (Mısır), alfabe (Fenike → Yunan).", "Yaşam tarzı sanata yansıdı: konargöçer → taşınabilir sanat."])}`,
    basit: `<p>İnsanlar neye inanıyorsa ona göre yapı yaptı. Mısırlılar “ölünce yaşam sürer” dedi, <b>mumya ve piramit</b> yaptı. Mezopotamyalılar tanrıları için <b>ziggurat</b> yaptı.</p><p>Türkler sık göç ettiği için eserleri taşınabilirdi: <b>halı</b>, kemer tokası, koşum takımı.</p>`,
    maddeler: ["Ziggurat, piramit ve kurganı ayırt ettim", "Takvimleri medeniyetlerle eşleştirdim", "Yazı türlerini söyledim", "İnancın sanata etkisine örnek verdim", "Türk sanatında yaşam tarzının izini anlattım"],
    sorular: [
      S(1, "Mezopotamya’daki çok katlı tapınaklara ne denir?", ["Ziggurat", "Piramit", "Kurgan", "Agora"], "Ziggurat."),
      S(1, "Eski Mısır’ın resim yazısı hangisidir?", ["Hiyeroglif", "Çivi yazısı", "Fenike alfabesi", "Latin alfabesi"], "Hiyeroglif."),
      S(1, "Urartuların savaş tanrısı olan baş tanrısı hangisidir?", ["Haldi", "Assur", "Gök Tanrı", "Teşup"], "Haldi."),
      S(1, "Eski Türk mezarlarının üzerine veya yanına dikilen taşlara ne denir?", ["Balbal", "Lamassu", "Stadyum", "Papirüs"], "Balbal."),
      S(1, "Dünyanın bilinen en eski düğümlü halısı hangisidir?", ["Pazırık halısı", "Uşak halısı", "Hereke halısı", "Bergama halısı"], "Pazırık Kurganı’nda bulundu."),
      S(1, "Güneş takvimini geliştiren medeniyet olarak ders kitabında hangisi öne çıkar?", ["Eski Mısır", "Frigler", "Lidyalılar", "Akadlar"], "Sümerler ay, Mısırlılar güneş takvimi."),
      K(1, "Eski Mısırlıların yazı için bitkiden yaptıkları kâğıda ne denir?", ["papirüs"], "Papirüs."),
      K(1, "Eski Türklerde kubbe gibi yığma mezarlara ne ad verilir?", ["kurgan"], "Kurgan."),
      S(2, "Eski Mısır’da mumyalamanın temel nedeni nedir?", ["Ölümden sonra yeni bir hayata inanılması", "Toprak azlığı", "Vergi toplamak", "Olimpiyat düzenlemek"], "Bedenin korunması istenirdi."),
      S(2, "Asur saray kapılarını süsleyen koruyucu heykellere ne denir?", ["Lamassu", "Balbal", "Sfenks halısı", "Stel"], "Lamassu."),
      S(2, "Aşağıdakilerden hangisi Antik Yunan mimari düzeni değildir?", ["Hitit", "Dor", "İon", "Korint"], "Üç düzen: Dor, İon, Korint."),
      S(2, "Yunan alfabesi hangi alfabe geliştirilerek oluşturulmuştur?", ["Fenike alfabesi", "Göktürk alfabesi", "Latin alfabesi", "Kiril alfabesi"], "Fenike alfabesi."),
      S(2, "Van’daki Şamran Kanalı hangi medeniyetten kalmıştır?", ["Urartu", "Lidya", "Roma", "Sümer"], "Urartu su mühendisliği."),
      S(2, "On İki Hayvanlı Türk Takvimi için hangisi doğrudur?", ["Güneş yılına göre hazırlanmış, her yıl bir hayvan adıyla anılmıştır", "Her güne bir hayvan adı verilmiştir", "Yalnız ayın evrelerine göre 28 gündür", "Mısır firavunlarının tahtıyla başlar"], "12 yılda bir başa döner."),
      S(2, "Hititlerin inanç sistemi için hangisi söylenebilir?", ["Çok sayıda tanrıya inanılmıştır", "Tek tanrılıdır", "Hiç tapınak yapılmamıştır", "Yalnız ataya tapılmıştır"], "“Bin tanrılı” denir."),
      S(2, "Saymalıtaş hangi sanat ürünüyle tanınır?", ["Kaya resimleri", "Mermer tiyatrolar", "Cam vitraylar", "Piramit freskleri"], "Tanrı Dağları’ndaki kaya resimleri."),
      K(2, "Modern tıbbın temelini atan Antik Yunan hekimi kimdir?", ["hipokrat", "hipokrates"], "Hipokrat."),
      S(3, "Konargöçer yaşamın Türk sanatına etkisini en iyi hangisi gösterir?", ["Eserlerin halı, toka, koşum takımı gibi taşınabilir olması", "Büyük taş tiyatrolar yapılması", "Kerpiç zigguratlar yapılması", "Sanatın tamamen bırakılması"], "Göçte taşınabilmeli."),
      S(3, "I. Piramit yapımı  II. Mumyalama  III. Takvim — Bunlar sırasıyla en çok hangi bilgi alanlarıyla ilgilidir?", ["Geometri, tıp-anatomi, astronomi", "Tıp, astronomi, geometri", "Astronomi, geometri, tıp", "Hukuk, tıp, coğrafya"], "Yapı geometri, beden anatomi, takvim gök."),
      S(3, "Sümer sanat eserlerinin çoğunun günümüze ulaşmamasının nedeni nedir?", ["Taş ve ağaç az olduğu için kerpiç kullanılması", "Sümerlerin hiç yapı yapmaması", "Bütün eserlerin kâğıttan olması", "Yazının bilinmemesi"], "Kerpiç dayanıksızdır."),
      S(3, "Mısır ve Mezopotamya’da bilginin çoğunlukla pratik amaçla kullanılmasına karşılık Antik Yunan’da ne öne çıkar?", ["Bilgiyi genel ve kuramsal biçimde ele alma", "Bilimi tamamen reddetme", "Yalnız büyü yapma", "Hiç gözlem yapmama"], "Kuramsal sorular soruldu.")
    ],
    acik: [
      A("Eski Çağ’da inancın mimariye etkisini iki medeniyetten örnekle anlat.", ["Ziggurat ya da piramit", "Tapınak ya da kurgan", "İnançla bağlantısını kurma"]),
      A("Bilim ile ihtiyaç arasındaki ilişkiyi örneklerle açıkla.", ["Takvim-tarım/astronomi", "Piramit-geometri", "Mumya-tıp ya da su kanalı-mühendislik"]),
      A("Türklerin yaşam tarzı sanatlarına nasıl yansıdı?", ["Taşınabilir eserler", "Hayvan figürleri", "Halı-kilim, maden işçiliği, tamga"]),
      A("Mezarlar bir toplumun inancı hakkında neler söyler? Örnek ver.", ["Ölümden sonra hayat inancı", "Eşyayla gömme", "Kurgan ya da piramit örneği"])
    ],
    uret: ureticiler("t11", "Eski Çağ’da inanç, bilim ve sanat", T11B, T11L),
    kartlar: T11L.map(x => [x[1], x[0]])
  };

  // =====================================================================
  // t12 · Türklerde konargöçer yaşam
  // =====================================================================
  const T12L = [["Konargöçer", "Mevsime göre yaylak ile kışlak arasında gidip gelen"], ["Göçebe", "Sürü otlatmak için sürekli yer değiştiren, geçici yerleşen"], ["Yaylak", "Yazın çıkılan serin otlak"], ["Kışlak", "Kışın inilen daha sıcak yer"], ["Tariat Kitabesi", "Konargöçer sözünün ilk kez geçtiği Uygur yazıtı"], ["Kımız", "Kısrak sütünden yapılan içecek"], ["Börk", "Eski Türklerin başlığı"], ["Ton (don)", "Eski Türklerde giysiye verilen ad"], ["Yörük", "Anadolu’daki konargöçer Türklere verilen ad"], ["Boy", "Kabilelerin birleşmesiyle oluşan topluluk"]];
  const T12B = {
    d: [["Konargöçer Türklerin temel geçim kaynağı hayvancılıktır.", "At, koyun, deve, sığır yetiştirdiler."], ["Konargöçer yaşam dayanışmayı güçlendirmiştir.", "Zor koşullarda birlikte hareket gerekir."], ["Türklerde eli silah tutan herkes asker sayılmıştır.", "Sınıf ayrımı yapılmamıştır."], ["Çadır kısa sürede kurulup taşınabilen bir barınaktır.", "Keçe ve ahşap iskeletten yapılır."], ["Pastırma konargöçer yaşamın ürünü olan bir saklama yöntemidir.", "Et uzun süre dayanır."], ["Sarıkeçili Yörükleri konargöçer kültürü sürdüren topluluklardandır.", "Akdeniz yaylalarında yaşarlar."]],
    y: [["Konargöçerler rastgele ve hiçbir düzen olmadan dolaşır.", "Yaylak-kışlak arasında düzenli gidip gelirler."], ["Konargöçer Türklerde büyük hapishaneler yaygındı.", "Kalıcı hapishane kurulmazdı."], ["Yaylaya genellikle kışın soğuktan korunmak için gidilir.", "Yaylaya yazın, kışlağa kışın gidilir."], ["Türkler atı yalnız süs olarak kullanmıştır.", "Binek ve savaş aracıydı."], ["Türk ailesi babanın sınırsız yetkisine dayanırdı.", "Babanın hak ve görevleri sınırlıydı."], ["Konargöçerler demir işlemeyi bilmezdi.", "Demirden silah ve eşya yaparlardı."]]
  };

  const t12 = {
    id: "t12", ad: "Türklerde Konargöçer Yaşam", sayfa: "144-154",
    anlatim: `
<p>Eski Türklerin çoğu Türkistan’da <b>konargöçer</b> yaşadı. <b>Göçebe</b>, sürüsünü otlatmak için sürekli yer değiştirir. <b>Konargöçer</b> ise mevsime göre iki yer arasında gidip gelir: yazın <b>yaylak</b>, kışın <b>kışlak</b>. “Konar göçer” sözü ilk kez Uygurların <b>Tariat (Terhin) Kitabesi</b>nde geçer (VIII. yüzyıl).</p>
<h3>Neden göç ettiler?</h3>
<p>Karasal iklim, otlak azlığı, hayvanları sıcak ve soğuktan koruma, boylar arası mücadele, hayvan hastalıkları, iç çekişmeler.</p>
<h3>Ekonomi</h3>
<ul>
<li>Temel kaynak <b>hayvancılık</b>; en önemli hayvan <b>at</b> (binek, savaş). Koyun yününden keçe, kumaş, halı.</li>
<li>Dokumacılık, demircilik, ticaret: demir eşya verip pirinç, tahıl, ipek alırlardı.</li>
</ul>
<h3>Gündelik hayat</h3>
${tablo(["Konu", "Bilgi"], [["Ev", "keçe kaplı çadır (yurt); ortada ocak, yerde halı-kilim"], ["Yemek", "et ve süt ürünleri, darı, yahni, tutmaç, pastırma; içecek kımız"], ["Giyim", "ton (don), deri ve yün; börk, çizme, çarık"], ["Spor", "at binme, okçuluk, güreş, cirit, kök börü, çevgen"], ["Sanat", "hayvan motifi, tamga, balbal"]])}
<h3>Toplum yapısı</h3>
${dikeyAkis("Aileden devlete", ["Aile (çekirdek aile)", "Sülale", "Kabile", "Boy", "Devlet"])}
<p>Belirgin sınıf ayrımı yoktu. Kağan halkı korumakla görevliydi; Bilge Kağan yazıtında aç ve yoksul milleti doyurup giydirdiğini anlatır. Oğuz Kağan’ın oklar hikâyesi birliği öğütler: tek ok kırılır, demet hâlinde oklar kırılmaz.</p>
<h3>Konargöçerliğin kazandırdıkları</h3>
<p>Dayanışma, teşkilatçılık, disiplin, cesaret, sabır, hızlı hareket. Törede cezalar sertti; kalıcı hapishane yoktu.</p>
<h3>Bugün</h3>
<p>Anadolu’da konargöçer Türklere <b>Yörük</b> (ve Türkmen) denir. Sarıkeçililer göçü sürdürür. Safranbolu Yazıköy gibi Yörük köylerinde ise hayat büyük ölçüde değişmiştir.</p>
${karistirma(["<b>Konargöçer ≠ göçebe:</b> konargöçerin belli yaylağı ve kışlağı vardır.", "<b>Yaylak</b> yaz, <b>kışlak</b> kış.", "Aile → sülale → kabile → boy → devlet."])}
${ozet(["Mevsimlik, düzenli göç.", "Hayvancılık ve at merkezli hayat.", "Dayanışma ve savaşçılık güçlendi."])}`,
    basit: `<p>Yazın serin yaylaya, kışın sıcak ovaya taşınan bir aile düşün. Evleri <b>çadır</b>: söküp götürüyorlar.</p><p>Sürüyle geçiniyorlar; eti, sütü, yünü kullanıyorlar. Zor hayat onları <b>yardımlaşmaya</b> alıştırıyor.</p>`,
    maddeler: ["Göçebe ile konargöçeri ayırt ettim", "Yaylak ve kışlağı açıkladım", "Ekonomik uğraşları saydım", "Aileden devlete sırayı söyledim", "Günümüzden bir örnek verdim"],
    sorular: [
      S(1, "Mevsime göre yaylak ile kışlak arasında gidip gelen topluluklara ne denir?", ["Konargöçer", "Yerleşik", "Lejyoner", "Aristokrat"], "Konargöçer."),
      S(1, "Konargöçerlerin yazın gittikleri serin yere ne denir?", ["Yaylak", "Kışlak", "Höyük", "Kurgan"], "Yaylak."),
      S(1, "Konargöçer Türklerin temel geçim kaynağı nedir?", ["Hayvancılık", "Deniz ticareti", "Madenî para basımı", "Pirinç tarımı"], "Hayvancılık."),
      S(1, "Bozkır yaşamının en önemli hayvanı hangisidir?", ["At", "Fil", "Kedi", "Balık"], "Binek ve savaş aracı."),
      S(1, "Kısrak sütünden yapılan içecek hangisidir?", ["Kımız", "Ayran", "Boza", "Şerbet"], "Kımız."),
      S(1, "Anadolu’da bugün konargöçer yaşayan Türklere ne denir?", ["Yörük", "Lejyoner", "Konsül", "Ensi"], "Yörük."),
      K(1, "Konargöçerlerin kışı geçirdikleri yere ne ad verilir?", ["kışlak"], "Kışlak."),
      K(1, "Eski Türklerin keçeyle kaplı taşınabilir evine ne denir?", ["çadır", "yurt"], "Çadır (yurt)."),
      S(2, "“Konargöçer” sözü ilk kez nerede geçer?", ["Tariat (Terhin) Kitabesi", "Hammurabi steli", "12 Levha", "Kadeş Antlaşması"], "Uygur yazıtı."),
      S(2, "Aşağıdakilerden hangisi konargöçer yaşamın nedenlerinden değildir?", ["Büyük limanlarda deniz ticareti yapmak", "Karasal iklim", "Otlak azlığı", "Hayvanları sıcak ve soğuktan korumak"], "Türkistan denize uzaktır."),
      S(2, "Aileden devlete doğru sıralama hangisidir?", ["Aile, sülale, kabile, boy, devlet", "Aile, boy, sülale, kabile, devlet", "Boy, aile, kabile, sülale, devlet", "Sülale, aile, boy, kabile, devlet"], "Küçükten büyüğe birleşme."),
      S(2, "Eski Türklerde başa giyilen başlığa ne denir?", ["Börk", "Ton", "Çarık", "Kerevet"], "Börk."),
      S(2, "Oğuz Kağan’ın oklar örneği hangi değeri öğütler?", ["Birlik ve beraberlik", "Tek başına hareket", "Deniz ticareti", "Yerleşik hayat"], "Demet hâlindeki ok kırılmaz."),
      S(2, "Konargöçer Türklerin demir eşya satıp aldığı ürünlerden biri hangisidir?", ["İpek kumaş", "Mermer heykel", "Papirüs gemisi", "Cam pencere"], "Pirinç, tahıl, ipek."),
      S(2, "Aşağıdakilerden hangisi eski Türklerin oynadığı atlı oyunlardandır?", ["Çevgen", "Satranç", "Kaydırak", "Tiyatro"], "Çevgen ve kök börü."),
      K(2, "Eti bastırıp kurutarak elde edilen, konargöçerlerin uzun süre sakladığı yiyecek nedir?", ["pastırma"], "Adı “bastırmak” fiilinden gelir."),
      S(3, "Konargöçer yaşamın orduya sağladığı en belirgin üstünlük hangisidir?", ["Hızlı ve birlikte hareket edebilme", "Kalın surların arkasında bekleme", "Büyük donanma kurma", "Ağır zırhla yavaş ilerleme"], "Atlı ve hareketli toplum."),
      S(3, "Kitaba göre konargöçerlerin hapishane kurmamasıyla en ilgili özellik hangisidir?", ["Sürekli hareketli bir yaşam sürmeleri", "Hiç suç kuralı olmaması", "Yazıyı bilmemeleri", "Ordularının olmaması"], "Kalıcı yapı kurulmadı."),
      S(3, "I. Düzenli yaylak-kışlağı vardır. II. Taşınabilir barınak kullanır. III. Hayatı yalnız tarıma dayanır. Konargöçerler için hangileri doğrudur?", ["I ve II", "Yalnız III", "II ve III", "I, II ve III"], "Temel kaynak hayvancılıktır."),
      S(3, "Giysi ve eşyalarda yün, deri ve keçenin öne çıkmasını en iyi ne açıklar?", ["Hayvancılıkla elde edilen ürünlerin kullanılması", "Deniz kıyısında yaşanması", "Büyük fabrikaların bulunması", "Hayvan beslenmemesi"], "Geçim kaynağı malzemeyi belirler.")
    ],
    acik: [
      A("Göçebe ile konargöçer arasındaki farkı açıkla.", ["Göçebe: sürekli, geçici yerleşim", "Konargöçer: mevsimlik iki yer", "Yaylak-kışlak örneği"]),
      A("Coğrafya konargöçer Türklerin yaşamını nasıl belirledi?", ["İklim ve otlak", "Hayvancılık", "Barınak, giyim ya da beslenme"]),
      A("Konargöçer yaşam Türklere hangi özellikleri kazandırdı?", ["Dayanışma", "Teşkilatçılık, disiplin", "Cesaret, sabır, hızlı hareket"]),
      A("Günümüz Yörükleriyle eski konargöçerleri karşılaştır.", ["Benzerlik: hayvancılık, göç, çadır", "Fark: yerleşikleşme, meslek ve giyim değişimi", "Örnek: Sarıkeçili ya da Yazıköy"])
    ],
    uret: ureticiler("t12", "Konargöçer yaşam", T12B, T12L),
    kartlar: T12L.map(x => [x[1], x[0]])
  };

  window.DERSLER.find(d => d.id === "tarih").uniteler.push(
    { id: "tar-t2", ad: "2. Tema: Eski Çağ Medeniyetleri", konular: [t7, t8, t9, t10, t11, t12] }
  );
})();
