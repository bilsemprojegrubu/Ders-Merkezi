// Ek sorular: biyoloji (b1-b8), matematik (m1-m10) ve fizik (f1-f4) konularının sonuna eklenir.
// Ders dosyalarından sonra, app.js'ten önce yüklenmelidir. Soru kimlikleri sıraya göre verildiği için yalnızca SONA ekleyin.
(function () {
  const { S, K, A } = window.ORTAK;
  const EK = {};

  // ================= BİYOLOJİ =================
  EK.b1 = {
    sorular: [
      S(2, "Bir araştırmacı, bir suç mahallinden alınan çok az miktardaki DNA'yı inceleyebilmek için önce çoğaltmak istiyor. Hangi buluştan yararlanır?", ["PCR", "CRISPR-Cas", "Klonlama", "İnsan Genom Projesi"], "PCR belirli bir DNA dizisini milyonlarca kez çoğaltır."),
      S(2, "Bir bilim insanı, bir genin yalnızca istenen yerini kontrollü biçimde düzenlemek istiyor. Bu yöntemi geliştirenler kimlerdir?", ["Doudna ve Charpentier", "Watson ve Crick", "Cohen ve Boyer", "Wilmut ve Campbell"], "CRISPR-Cas yöntemi 2012'de Doudna ve Charpentier tarafından ortaya kondu."),
      S(2, "Genetik materyali çoğaltıp başka bir canlıya aktarmayı sağlayan teknoloji hangisidir?", ["Rekombinant DNA teknolojisi", "PCR", "Klonlama", "Hücre teorisi"], "Rekombinant DNA teknolojisi (1973, Cohen ve Boyer) geni başka canlıya aktarır."),
      S(3, "Hangi sıralama eskiden yeniye doğru yapılmıştır?", ["Hücre teorisi – penisilin – PCR – CRISPR-Cas", "Penisilin – hücre teorisi – CRISPR-Cas – PCR", "Hücre teorisi – PCR – penisilin – CRISPR-Cas", "PCR – hücre teorisi – penisilin – CRISPR-Cas"], "1838, 1928, 1985, 2012."),
      S(1, "Mikroskopla yaptığı gözlemleri “Micrographia” adlı eserinde yayımlayan kimdir?", ["Robert Hooke", "Kary Mullis", "Alexander Fleming", "Gregor Mendel"], "Robert Hooke, 1665."),
      S(1, "Hastalıkların gözle görülemeyen canlılarla bulaşabileceğini ileri süren ilk hekimlerden kabul edilen kişi kimdir?", ["Akşemseddin", "Virchow", "Schwann", "Franklin"], "Akşemseddin (1389-1459)."),
      S(2, "Bir keşfi “dönüm noktası” yapan asıl özellik hangisidir?", ["İnsan yaşamını ve sonraki araştırmaları kökten değiştirmesi", "Çok eski bir tarihte yapılmış olması", "Tek bir kişi tarafından yapılması", "Yalnızca laboratuvarda kullanılması"], "Dönüm noktası hayatı ve sonraki araştırmaları değiştirir."),
      S(2, "Bir çiftçi, doğal kaynakları gelecek kuşaklara da yetecek biçimde kullanarak üretimi artırmaya çalışıyor. Bu kullanım biçimine ne denir?", ["Sürdürülebilir kullanım", "Klonlama", "Haksız kullanım", "Gen düzenleme"], "Sürdürülebilirlik: bugün kullanırken gelecektekilere de yetmesi."),
      S(3, "Fleming'in küf mantarının çevresinde bakteri üremediğini fark etmesi en çok neyi sağlamıştır?", ["Birçok bakteri hastalığının tedavi edilebilmesini", "DNA'nın yapısının anlaşılmasını", "Canlıların hücrelerden oluştuğunun anlaşılmasını", "Bir memelinin klonlanmasını"], "Bu gözlem ilk antibiyotik olan penisiline götürdü."),
      S(3, "Uzay araştırmalarında karbondioksiti oksijene dönüştürebilen MOXIE cihazı hangi canlılardan ilham alır?", ["Bitkiler", "Mantarlar", "Bakteriler", "Böcekler"], "Metinde MOXIE'nin bitkilerden ilham aldığı belirtilir."),
      S(2, "Koyun Dolly için hangisi doğrudur?", ["Yetişkin bir vücut hücresinden klonlanan ilk memelidir", "İlk antibiyotiğin denendiği hayvandır", "Mendel'in kalıtım deneylerinde kullanılmıştır", "CRISPR-Cas ile geni ilk düzenlenen canlıdır"], "Dolly 1996'da yetişkin vücut hücresinden klonlandı."),
      K(1, "COVID-19 pandemisinin kontrol altına alınmasında kullanılan aşıların türü nedir? (… aşıları)", ["mrna", "m rna", "mrna aşıları", "mrna aşısı"], "mRNA aşıları, 2021."),
      K(2, "İnsanın DNA dizisinin tamamını çıkaran projenin adı nedir? (İnsan … Projesi)", ["genom", "insan genom projesi", "genom projesi"], "İnsan Genom Projesi (1990-2003)."),
      K(2, "Canlıların temel yapı taşının hücre olduğunu ortaya koyan teorinin adı nedir?", ["hücre teorisi", "hücre"], "Hücre teorisi (1838)."),
      S(3, "“Biyoloji yalnız başına çalışmaz.” sözünü en iyi destekleyen örnek hangisidir?", ["Uzayda yaşam araştırmalarının fizik, kimya ve mühendislikle birlikte yürütülmesi", "Mendel'in bezelyelerle çalışması", "Hooke'un bir kitap yayımlaması", "Penisilinin bir antibiyotik olması"], "Uzay araştırmaları disiplinler arası çalışmaya örnektir.")
    ],
    acik: [
      A("PCR, CRISPR-Cas ve İnsan Genom Projesi'nin DNA ile ilgili ne yaptığını karşılaştırınız.", ["PCR: DNA'yı çoğaltır", "CRISPR-Cas: genin istenen yerini düzenler", "Genom Projesi: DNA dizisini okur / çıkarır"]),
      A("Mikroskobun bulunması biyolojide neden bir dönüm noktası sayılır? Açıklayınız.", ["Gözle görülemeyen küçük canlıların incelenebilmesi", "Hücre gibi yapıların araştırılmasının yolunu açması", "Sonraki araştırmalara yön vermesi"])
    ]
  };

  EK.b2 = {
    sorular: [
      S(1, "“Sokak ıslak.” ifadesi ile “Yağmur yağmış.” ifadesi sırasıyla nedir?", ["Gözlem – çıkarım", "Çıkarım – gözlem", "Hipotez – deney", "Kanun – teori"], "Gördüğün gözlem, ondan yorumladığın çıkarımdır."),
      S(2, "Aynı verilere bakan iki bilim insanının farklı yorum yapması bilimin doğasının hangi özelliğiyle ilgilidir?", ["Öznellik", "Tek bir yöntem olması", "Bilginin hiç değişmemesi", "Teorinin kanuna dönüşmesi"], "Eğitim, değerler ve bakış açısı yorumu etkileyebilir."),
      S(2, "Bir araştırmacı farklı miktarda su verdiği özdeş fasulyelerin boyunu ölçüyor. Bağımsız değişken hangisidir?", ["Su miktarı", "Fasulyenin boyu", "Fasulyenin türü", "Toprak çeşidi"], "Bilerek değiştirilen şey su miktarıdır."),
      S(2, "Bir öğrenci çayın soğuma süresine bardak malzemesinin etkisini inceliyor. Hangisi sabit tutulmalıdır?", ["Çayın miktarı ve ilk sıcaklığı", "Bardağın malzemesi", "Soğuma süresinin sonucu", "Hiçbir şey"], "Değiştirilen yalnız malzemedir; diğer koşullar kontrol değişkenidir."),
      S(2, "Hangisi bir tahmindir?", ["Eğer güvede göz deseni varsa avcı kuş onu yemekten kaçınır", "Güvenin kanadında göz deseni görülüyor", "Güvenin kanadında neden göz deseni vardır?", "Güve kanatları hakkında kitaplar incelendi"], "Tahmin hipotezden çıkan “eğer… ise…” sonucudur. Diğerleri gözlem, problem ve veri toplamadır."),
      S(1, "“Güvenin kanadında neden göz deseni var?” sorusu bilimsel yöntemin hangi basamağıdır?", ["Problem", "Hipotez", "Tahmin", "Analiz"], "“Neden, nasıl” sorusu problemi oluşturur."),
      S(2, "Hipotez belirlemeden önce konu hakkında daha önce yapılan araştırmaları incelemek hangi basamaktır?", ["Veri toplama", "Kontrollü deney", "Sonucu duyurma", "Tahmin"], "Bu basamak veri toplamadır."),
      S(3, "Söğütlerin hastalanmasını atık suya bağlayan bir araştırmacı ayrıca mantar hastalığı olup olmadığını da inceliyor. Bunun nedeni nedir?", ["Tek kanıtla yetinmeyip başka olası nedenleri de sınamak", "Hipotezi kesin kanun yapmak", "Kontrol grubunu ortadan kaldırmak", "Verileri hipoteze uydurmak"], "Bilim insanı başka nedenleri de araştırır."),
      S(3, "Söğüt deneyinde kontrol grubu ile kontrol değişkeni için hangisi doğru eşleşmedir?", ["Göl suyuyla sulanan fidanlar – fidan türü", "Fidan türü – atık suyla sulanan fidanlar", "Atık suyla sulanan fidanlar – göl suyu", "Fidanların boyu – atık su"], "Kontrol grubu etken uygulanmayan gruptur; kontrol değişkeni sabit tutulan şeydir."),
      S(2, "Sosyal bilimlerde anket, fizikte matematiksel modellerin daha sık kullanılması neyi gösterir?", ["Tek bir bilimsel yöntem olmadığını", "Sosyal bilimlerin bilim olmadığını", "Bilginin değişmediğini", "Gözleme gerek olmadığını"], "Alanlara göre yöntemler değişebilir."),
      S(3, "Televizyonda “Bu bitki her hastalığı iyileştiriyor.” deniyor. Bilimin doğasını bilen biri ilk olarak ne yapar?", ["İddianın bilimsel yöntemle elde edilmiş kanıta dayanıp dayanmadığını sorgular", "Ünlü biri söylediği için kabul eder", "Hiç araştırmadan kesin yanlış der", "İddiayı kanun olarak kabul eder"], "Her iddia hemen kabul edilmez, dayanağı sorgulanır."),
      S(3, "Deneyde toplanan veriler karar vermek için yetersiz kalıyor. En uygun davranış hangisidir?", ["Yeni veri toplamak", "Eksik verileri tahminle uydurmak", "Hipotezi doğru kabul etmek", "Araştırmayı teori diye yayımlamak"], "Veri yetersizse yeni veri toplanır."),
      K(1, "Deneyde araştırmacının ölçtüğü ve diğer değişkene bağlı olarak değişen değişkene ne denir?", ["bağımlı değişken", "bağımlı"], "Ölçülen değişken bağımlı değişkendir."),
      K(2, "“Neden oluyor?” sorusuna cevap arayan bilimsel açıklama türü teori mi, kanun mu?", ["teori"], "Teori “neden”, kanun “nasıl” sorusuna cevap arar."),
      S(2, "Bilim insanının bilinen bir konuya yeni bir gözle bakması bilimin hangi özelliğine örnektir?", ["Özgünlük", "Değişmezlik", "Kesinlik", "İntihal"], "Bilim özgündür: yeni bir şeyi ya da yeni bakışı ortaya koyar.")
    ],
    acik: [
      A("Gözlem ile çıkarım arasındaki farkı günlük hayattan bir örnekle açıklayınız.", ["Gözlem: duyularla ya da araçla doğrudan fark edilen", "Çıkarım: gözlemden yapılan yorum", "Uygun bir gözlem-çıkarım örneği"]),
      A("“Teori kanıtlanırsa kanun olur.” görüşünün neden yanlış olduğunu açıklayınız.", ["Teori ve kanun farklı şeylerdir", "Kanun “nasıl”, teori “neden” sorusuna cevap arar", "Aralarında üstünlük sırası yoktur, biri diğerine dönüşmez"])
    ]
  };

  EK.b3 = {
    sorular: [
      S(1, "Yapılmamış bir anketin sonuçlarını yapılmış gibi yazmak hangi ihlaldir?", ["Uydurma", "İntihal", "Haksız yazarlık", "Gönüllü onam"], "Olmayan veriyi yazmak uydurmadır."),
      S(2, "Bir öğrenci ödevine internetten aldığı bir paragrafı kaynak yazmadan ekliyor. Bunu düzeltmenin doğru yolu hangisidir?", ["Alıntının kaynağını göstermek", "Yazı tipini değiştirmek", "Paragrafın yerini değiştirmek", "Kaynakçayı tamamen silmek"], "Başkasından alınan her bilgi için kaynak gösterilir."),
      S(2, "Deneyin başında gruptan ayrılıp hiç katkı vermeyen arkadaşın adını makaleye yazmak neye örnektir?", ["Haksız yazarlık", "İntihal", "Uydurma", "Veriyle oynama"], "Yazar yalnızca katkı veren olmalıdır."),
      S(2, "Gönüllü onam için hangisi şarttır?", ["Kişinin riskleri öğrenmesi ve baskı olmadan kabul etmesi", "Araştırmacının imzasının yeterli olması", "Kişiden risklerin gizlenmesi", "Kişinin deneyden sonra bilgilendirilmesi"], "Onam bilgilendirilmiş ve özgür olmalıdır."),
      S(3, "Bir araştırmacı hipotezine uymayan üç ölçümü tablodan sessizce çıkarıyor. Hangisi doğrudur?", ["Veriyle oynamadır ve etik ihlaldir", "Ölçüm sayısı az olduğu için sorun yoktur", "Hipotezi korumak için gereklidir", "Yalnızca intihal sayılır"], "Veriler olduğu gibi bildirilmelidir."),
      S(3, "Virüs verilen gönüllü araştırmasında “lehte” görüş hangisidir?", ["Aşı ve tedavi çalışmaları hızlanabilir", "Uzun vadeli etkiler tam bilinmiyor", "Yüksek ödeme kararı etkileyebilir", "Gönüllüler zarar görebilir"], "Diğer üçü aleyhte görüşlerdir."),
      S(3, "Aynı araştırmada tartışmanın temelinde hangi iki şeyin dengelenmesi vardır?", ["Toplum yararı ile kişinin hakları ve güvenliği", "Hipotez ile tahmin", "Teori ile kanun", "Kaynakça ile yazar sayısı"], "Toplum yararı ve kişinin güvenliği dengelenmelidir."),
      S(2, "Bilim etiğinin amaçlarından biri hangisidir?", ["Canlıları korumak ve bilginin güvenilir olmasını sağlamak", "Her araştırmanın aynı sonucu vermesini sağlamak", "Yayın sayısını artırmak için verileri düzenlemek", "Sonuçları gizli tutmak"], "Etik hem katılımcıları korur hem bilgiyi güvenilir kılar."),
      S(2, "Grup çalışmasında kimin ne yaptığını açıkça belirtmek neden önemlidir?", ["Katkının ve sorumluluğun dürüstçe görülmesi için", "Deney süresini kısaltmak için", "Hipotezi kanun yapmak için", "Kaynakçaya gerek kalmaması için"], "İş bölümünün açık belirtilmesi etik kurallardandır."),
      S(1, "Bilim etiği kuralları araştırmanın hangi aşamalarında geçerlidir?", ["Planlama, yapma ve yayımlama", "Yalnızca yayımlama", "Yalnızca deney sırasında", "Yalnızca ödül alırken"], "Etik tüm aşamalarda geçerlidir."),
      S(3, "Uydurma verilerle yayımlanan bir çalışmanın en olası sonucu hangisidir?", ["Sonraki araştırmaların yanlış temele dayanması", "Bilime güvenin artması", "Zaman ve paradan tasarruf edilmesi", "Verilerin kendiliğinden düzelmesi"], "Yanlış bilgi yayılır, zaman ve para boşa gider."),
      S(2, "Bir araştırmacının aşağıdaki davranışlarından hangisi bilim etiğine uygundur?", ["Beklenmeyen sonucu da raporda belirtmek", "Ünlü birini katkısı olmadığı halde yazar yapmak", "Katılımcıyı onamı için zorlamak", "Arkadaşın verisini kendi verin gibi sunmak"], "Hoşa gitmeyen sonuç da saklanmaz."),
      K(1, "Katılımcının riskleri öğrenip kendi isteğiyle araştırmaya katılmayı kabul etmesine ne denir?", ["gönüllü onam", "onam"], "Gönüllü onam."),
      K(2, "Araştırma yapma ve yayımlamada uyulan doğruluk ve dürüstlük kurallarına ne denir?", ["bilim etiği", "etik", "bilimsel etik"], "Bilim etiği."),
      S(3, "Zeynep, arkadaşının topladığı verileri onun izniyle kullanıyor ama raporda ondan hiç söz etmiyor. Hangisi doğrudur?", ["Kaynağı göstermediği için etik sorun vardır", "İzin aldığı için kaynak göstermesi gerekmez", "Bu gönüllü onamdır", "Yalnızca veriler yanlışsa sorun olur"], "Başkasından alınan veri için kaynak gösterilmelidir.")
    ],
    acik: [
      A("Bilerek virüs verilen araştırmayı lehte ve aleyhte birer gerekçeyle değerlendiriniz.", ["Lehte: aşı ve tedavi çalışmalarını hızlandırabilir", "Aleyhte: uzun vadeli etkiler bilinmiyor ya da yüksek ödeme kararı etkileyebilir", "Toplum yararı ile kişinin güvenliği dengelenmeli"]),
      A("Gönüllü onamın ne olduğunu ve neden gerekli olduğunu açıklayınız.", ["Kişi riskleri öğrenir", "Baskı olmadan kendi isteğiyle kabul eder", "Katılımcının haklarını ve güvenliğini korur"])
    ]
  };

  EK.b4 = {
    sorular: [
      S(2, "Bir hücrede belirgin çekirdek ve zarlı organel görülmüyor. Bu canlı hangisi olabilir?", ["Arke", "Amip", "Mantar", "Paramesyum"], "Bakteri ve arkeler prokaryottur."),
      S(2, "Organizasyon sıralamasında doku ile sistem arasında hangisi bulunur?", ["Organ", "Organel", "Molekül", "Hücre"], "Hücre → doku → organ → sistem → organizma."),
      S(3, "Tek hücreli bir canlı için hangisi doğrudur?", ["Hücrenin kendisi organizmadır", "Dokulardan organ oluşturur", "Hiç organizasyonu yoktur", "Mutlaka prokaryottur"], "Tek hücrelide düzen hücrede biter. Amip gibi ökaryot tek hücreliler de vardır."),
      S(2, "Kas kasılması ve protein yapımı sırasında doğrudan harcanan enerji molekülü hangisidir?", ["ATP", "DNA", "Su", "Mineral"], "Enerji büyük ölçüde ATP'den sağlanır."),
      S(2, "Hangisi katabolik bir olaydır?", ["Proteinin amino asitlere ayrılması", "Glikozlardan polisakkarit yapılması", "Amino asitlerden protein yapılması", "Küçük moleküllerden büyük molekül oluşması"], "Büyükten küçüğe parçalanma katabolizmadır."),
      S(2, "Sonbaharda bir ağacın yapraklarını dökmesi hangi ortak özellikle ilgili olabilir?", ["Boşaltım", "Eşeyli üreme", "Varyasyon", "Fotosentez"], "Bitkiler terleme, damlama ve yaprak dökme ile atık uzaklaştırır."),
      S(3, "Hangi çift “büyüme – gelişme” sırasına uygundur?", ["Fidanın gövdesinin kalınlaşması – fidanın çiçek açabilir hale gelmesi", "Bebeğin yürümeye başlaması – bebeğin kilo alması", "Çocuğun konuşmayı öğrenmesi – boyunun uzaması", "Civcivin eşinmeyi öğrenmesi – civcivin ağırlaşması"], "Büyüme miktar artışı, gelişme görev yapabilecek olgunluğa erişmedir."),
      S(2, "Tek bir atadan döllenme olmadan yeni birey oluşması hangi üreme biçimidir?", ["Eşeysiz üreme", "Eşeyli üreme", "Döllenme", "Adaptasyon"], "Eşeysiz üremede tek ata vardır, döllenme yoktur."),
      S(2, "Ayçiçeğinin Güneş'e dönmesi hangi ortak özelliğe örnektir?", ["Uyarılara tepki", "Boşaltım", "Üreme", "Katabolizma"], "Işık uyarısına verilen tepkidir."),
      S(3, "Bir insan tuzlu yemek yiyince susuyor ve su içiyor. Bu davranış en çok neyin korunmasına yardım eder?", ["Vücudun iç dengesi (homeostazi)", "Kalıtsal varyasyon", "Eşeyli üreme", "Adaptasyonun kalıtımı"], "Su miktarının dengede tutulması homeostazidir."),
      S(3, "Sürekli güneşte kalan bir kişinin teninin koyulaşması için hangisi söylenebilir?", ["Sonradan kazanıldığı için kalıtsal adaptasyon örneği sayılmaz", "Mutlaka yavrulara aktarılır", "Eşeysiz üreme örneğidir", "Prokaryotlara özgüdür"], "Adaptasyon kalıtsal özelliktir."),
      S(2, "Genetik varyasyonun kaynakları hangi seçenekte doğru verilmiştir?", ["Mutasyon ve eşeyli üreme", "Boşaltım ve terleme", "Beslenme ve büyüme", "Homeostazi ve metabolizma"], "Mutasyon ve eşeyli üreme genetik çeşitlilik sağlar."),
      K(1, "Besinini kendi yapan canlılara ne denir?", ["ototrof", "üretici", "ototrof canlı"], "Ototrof (üretici)."),
      K(2, "Canlıda gerçekleşen kimyasal tepkimelerin tümüne ne denir?", ["metabolizma"], "Metabolizma."),
      K(2, "Hücre yapısında olmayan ve canlı ile cansız arasında kabul edilen yapılara ne denir?", ["virüs", "virüsler"], "Virüsler.")
    ],
    acik: [
      A("Prokaryot ve ökaryot hücreleri karşılaştırınız ve birer örnek veriniz.", ["Prokaryotta belirgin çekirdek ve zarlı organel yoktur", "Ökaryotta çekirdek ve zarlı organeller vardır", "Prokaryot örneği: bakteri ya da arke", "Ökaryot örneği: amip, mantar, bitki, hayvan"]),
      A("Üremenin canlılar için önemini, bireyin yaşaması açısından ve türün devamı açısından açıklayınız.", ["Neslin / türün devamı için gereklidir", "Bireyin yaşaması için zorunlu değildir", "Eşeyli üreme çeşitlilik sağlar"])
    ]
  };

  EK.b5 = {
    sorular: [
      S(1, "Hangisi inorganik bir maddedir?", ["Su", "Protein", "Vitamin", "Yağ"], "Su, mineraller ve tuzlar inorganiktir."),
      S(2, "Su molekülünde oksijen tarafının eksi yüklü olmasının nedeni nedir?", ["Oksijenin elektronu kendine daha güçlü çekmesi", "Hidrojenin elektronu daha güçlü çekmesi", "Suyun donunca genleşmesi", "Suda mineral bulunması"], "Oksijen daha elektronegatiftir."),
      S(2, "İki lam arasına su damlatılınca lamların zor ayrılmasında suyun hangi özelliği özellikle etkilidir?", ["Adezyon", "Yüksek ısı kapasitesi", "Buzun az yoğun olması", "Mineral taşıması"], "Su cama tutunur: adezyon."),
      S(2, "Ağzına kadar dolu bardakta suyun bombe yapıp hemen taşmaması en çok neyle açıklanır?", ["Kohezyon", "Çözücülük", "Isı kapasitesi", "Yoğunluğun azalması"], "Su molekülleri birbirini çeker."),
      S(3, "Aynı koşullarda ısıtılan su, ısı kapasitesi daha düşük başka bir sıvıya göre nasıl davranır?", ["Sıcaklığı daha yavaş yükselir", "Sıcaklığı daha hızlı yükselir", "Sıcaklığı hiç değişmez", "Hemen buharlaşır"], "Isı kapasitesi yüksek olan madde geç ısınır."),
      S(2, "Kanda besin ve atıkların taşınabilmesi suyun en çok hangi özelliğine dayanır?", ["İyi çözücü olması", "Buz halinde az yoğun olması", "Yüzey gerilimi", "Enerji vermesi"], "Su birçok maddeyi çözerek taşır."),
      S(3, "Buz sudan daha yoğun olsaydı kışın gölde ne olması beklenirdi?", ["Buz dibe çöker, alttaki canlıların yaşamı güçleşirdi", "Buz yine üstte kalır, hiçbir şey değişmezdi", "Göl hiç donmazdı", "Su polar olmaktan çıkardı"], "Üstteki buz tabakası alttaki suyu koruyamazdı."),
      S(2, "Bir bitki ihtiyaç duyduğu mineralleri nasıl alır?", ["Topraktan suda çözünmüş halde", "Fotosentezle kendisi üreterek", "Havadaki karbondioksitten", "Güneş ışığından"], "Canlılar minerali üretemez; bitki topraktan alır."),
      S(2, "Mineraller için hangisi yanlıştır?", ["Vücuda enerji verirler", "Kas ve sinir çalışmasında görevlidirler", "Su dengesine yardım ederler", "Bağışıklıkta rol alırlar"], "Su ve mineraller enerji vermez."),
      S(3, "Dünya'daki suyun çok olmasına rağmen kullanılabilir suyun az olmasının nedeni nedir?", ["Suyun büyük bölümünün tuzlu olması", "Suyun hiç çözücü olmaması", "Suyun tamamının buz olması", "Suyun organik olması"], "Suyun %97'si tuzlu, yalnızca %3'ü tatlıdır."),
      S(1, "Suyun polar olması ne demektir?", ["Molekülün bir ucunun artı, diğer ucunun eksi gibi davranması", "Molekülde karbon bulunması", "Suyun yalnız kutuplarda bulunması", "Molekülün hiç yük ayrımı olmaması"], "Yük dağılımı eşit değildir."),
      K(1, "Bir su molekülünde kaç hidrojen atomu vardır?", ["2", "iki"], "H₂O: iki hidrojen, bir oksijen."),
      K(2, "Suyun yüzeyinin ince bir zar gibi davranmasına ne ad verilir?", ["yüzey gerilimi"], "Yüzey gerilimi."),
      K(1, "Canlıların ihtiyaç duyduğu ama üretemediği inorganik maddelere örnek genel ad nedir? (Demir, kalsiyum, iyot gibi)", ["mineral", "mineraller"], "Mineraller."),
      S(3, "Susuz kalan bir canlıda madde taşınması ve tepkimeler aksıyor. Bunun en uygun açıklaması hangisidir?", ["Su çözücü olduğu için taşıma ve tepkimeler ona bağlıdır", "Su canlının tek enerji kaynağıdır", "Su kalıtsal bilgiyi taşır", "Su bir mineraldir ve kemik yapar"], "Çözünmüş maddelerin taşınması ve tepkimeler suya dayanır.")
    ],
    acik: [
      A("Suyun polar yapısının çözücülük ve kohezyon özellikleriyle ilişkisini açıklayınız.", ["Oksijen tarafı eksi, hidrojen tarafı artı", "Su molekülleri birbirini çeker (kohezyon)", "Polarlık sayesinde tuz, şeker gibi maddeleri çözer"]),
      A("Suyun yüksek ısı kapasitesinin canlılara ve çevreye yararını bir örnekle açıklayınız.", ["Su geç ısınır, geç soğur", "Canlıları ani sıcaklık değişimine karşı korur", "Uygun örnek (vücut sıcaklığı, deniz kıyısı)"])
    ]
  };

  EK.b6 = {
    sorular: [
      S(2, "Dört amino asit birleşerek tek bir zincir oluştururken kaç molekül su açığa çıkar?", ["3", "4", "5", "8"], "Her bağ için bir su çıkar; 4 monomer arasında 3 bağ kurulur."),
      S(2, "Sindirim sırasında nişastanın glikozlara parçalanması hangi tepkimedir?", ["Hidroliz", "Dehidrasyon", "Renatürasyon", "Negatif geri bildirim"], "Su kullanılarak parçalanma hidrolizdir."),
      S(2, "Mantar hücre duvarında ve böcek dış iskeletinde bulunan yapısal polisakkarit hangisidir?", ["Kitin", "Selüloz", "Glikojen", "Nişasta"], "Kitin azotlu bir yapısal polisakkarittir."),
      S(3, "Bir disakkarit hidroliz edildiğinde yalnızca glikoz elde ediliyor. Bu disakkarit hangisidir?", ["Maltoz", "Sükroz", "Laktoz", "Riboz"], "Maltoz = glikoz + glikoz."),
      S(2, "Hücre zarının yapısında çift sıra halinde dizilen lipit hangisidir?", ["Fosfolipit", "Trigliserit", "Yağ asidi", "D vitamini"], "Fosfolipitin başı suyu sever, kuyruğu sevmez."),
      S(2, "Oda sıcaklığında sıvı olan ve çift bağ içeren yağ asidi hangi gruptadır?", ["Doymamış", "Doymuş", "Steroit", "Fosfolipit"], "Çift bağ içeren yağ asidi doymamıştır (zeytinyağı)."),
      S(2, "Haşlanan yumurtanın akının eski haline dönmemesi neyle ilgilidir?", ["Proteinin kalıcı denatürasyonu", "Renatürasyon", "Nişastanın hidrolizi", "Lipitin polimerleşmesi"], "Yüksek sıcaklık proteinin şeklini kalıcı bozmuştur."),
      S(3, "Sükraz enzimi sükrozu parçalarken maltozu parçalamıyor. Bu enzimin hangi özelliğidir?", ["Substrata özgüllük", "Tepkimede tükenme", "Aktivasyon enerjisini artırma", "Her sıcaklıkta aynı çalışma"], "Enzimler substrata özgüdür."),
      S(3, "Bir metabolik yolda son ürün birikince yolun ilk enzimi baskılanıyor. Bu olaya ne denir?", ["Negatif geri bildirim", "Denatürasyon", "Dehidrasyon", "İndüklenmiş uyum"], "Son ürünün ilk enzimi baskılaması negatif geri bildirimdir."),
      S(3, "Çift sarmal bir DNA'da nükleotitlerin %20'si guanindir. Timin oranı kaçtır?", ["%30", "%20", "%40", "%60"], "G = C = %20, toplam %40. Kalan %60'ın yarısı T: %30."),
      S(2, "DNA ve RNA için hangisi ortaktır?", ["Monomerlerinin nükleotit olması", "Deoksiriboz şekeri taşımaları", "Urasil bazı içermeleri", "Çift iplikli olmaları"], "İkisi de nükleotitlerden oluşur."),
      S(3, "Gece görmede zorlanan bir kişide hangi vitaminin eksikliği düşünülebilir?", ["A vitamini", "C vitamini", "K vitamini", "B vitamini"], "A vitamini eksikliğinde gece körlüğü görülür."),
      S(3, "Rendelenmiş elmanın bütün elmaya göre daha hızlı sindirilmesinin nedeni nedir?", ["Enzimin etki edebileceği yüzey alanının artması", "Enzimin optimum sıcaklığının değişmesi", "Elmaya yeni enzim eklenmesi", "Aktivasyon enerjisinin yükselmesi"], "Yüzey alanı artınca tepkime hızlanır."),
      K(2, "Enzimin protein kısmına ne ad verilir?", ["apoenzim"], "Protein kısmı apoenzim, yardımcıyla birlikte aktif hali holoenzimdir."),
      K(2, "Kanın pıhtılaşmasında görevli, yağda çözünen vitamin hangisidir?", ["k", "k vitamini"], "K vitamini.")
    ],
    acik: [
      A("Enzimin bir tepkimeyi nasıl hızlandırdığını aktif bölge, substrat ve aktivasyon enerjisi kavramlarıyla açıklayınız.", ["Substrat aktif bölgeye bağlanır", "Aktivasyon enerjisi düşürülür", "Enzim tepkimeden değişmeden çıkar", "Substrata özgüdür"]),
      A("Vitaminlerin karbohidrat ve yağlardan farkını açıklayıp yağda ve suda çözünen vitaminleri yazınız.", ["Vitaminler enerji vermez, düzenleyicidir", "Sindirilmezler, az miktarda gerekir", "Yağda çözünen: A, D, E, K", "Suda çözünen: B ve C"])
    ]
  };

  EK.b7 = {
    sorular: [
      S(2, "Patates dilimine iyot damlatılıyor. Beklenen renk ve anlamı hangisidir?", ["Mavi-mor – nişasta var", "Kiremit kırmızısı – protein var", "Sarı – yağ var", "Kahverengi-kırmızı – selüloz var"], "İyot nişastayla mavi-mor verir."),
      S(1, "Selüloz aramak için hangi ayıraç kullanılır?", ["İyotlu çinko klorür", "Sudan III", "Biüret", "Ninhidrin"], "Selüloz açık mavi veya yeşil renk verir."),
      S(2, "Amino asit aramak için hangi ayıraç kullanılır?", ["Ninhidrin", "Benedict", "Sudan IV", "Osmik asit"], "Ninhidrin amino asitlerle sarı ya da mor renk verir."),
      S(2, "Nitrik asit damlatılan besinde sarı renk oluşuyor. Besinde ne vardır?", ["Protein", "Nişasta", "Glikojen", "Selüloz"], "Nitrik asit proteinle sarı renk verir."),
      S(3, "Fındık yağında doymamış yağ aranıyor. Hangi ayıraç ve renk doğrudur?", ["Osmik asit – siyah / koyu kahve", "Benedict – kiremit kırmızısı", "Lugol – mavi-mor", "Biüret – mor"], "Osmik asit doymamış yağlarla siyahlaşır."),
      S(2, "Fehling çözeltisiyle turuncu-kiremit renk veren örnekte hangisi bulunur?", ["Glikoz ya da fruktoz", "Selüloz", "Protein", "Yağ"], "Fehling glikoz ve fruktozu gösterir."),
      S(3, "Bir sıvı Benedict ile kiremit kırmızısı, Sudan III ile renk vermiyor. En doğru yorum hangisi?", ["Glikoz ya da fruktoz var; yağ saptanmadı", "Yağ var; şeker yok", "Sıvıda başka hiçbir organik molekül yoktur", "Protein kesin vardır"], "Her ayıraç yalnız kendi aradığını gösterir."),
      S(3, "Bilinmeyen bir toz iyotla kahverengi-kırmızı renk veriyor. Kaynağı en olası hangisidir?", ["Karaciğer", "Patates", "Pamuk lifi", "Zeytinyağı"], "Bu renk glikojeni gösterir; hayvanda karaciğer ve kasta depolanır."),
      S(2, "Coomassie mavisi G-250 hangi molekülü aramakta kullanılır?", ["Protein", "Yağ", "Nişasta", "Selüloz"], "Coomassie mavisi protein ayıracıdır."),
      S(2, "Monosakkaritlerle kırmızı renk veren ayıraç hangisidir?", ["Barfoed", "Biüret", "Sudan III", "Lugol"], "Barfoed monosakkaritleri gösterir."),
      S(3, "Süte protein testi yapmak isteyen bir öğrenci hangi ikiliyi seçmelidir?", ["Biüret – açık mavi veya mor", "Sudan III – kırmızı", "Lugol – mavi-mor", "Benedict – kiremit kırmızısı"], "Protein için Biüret kullanılır."),
      S(2, "Ayıraç deneyinde hangisi güvenlik kurallarına uygundur?", ["Eldiven, gözlük ve önlük kullanıp öğretmen gözetiminde çalışmak", "Ayıracın tadına bakmak", "Kimyasalları tek başına karıştırmak", "Gözlüğü yalnız deney bitince takmak"], "Kimyasallar gözetim altında ve korunarak kullanılır."),
      K(1, "Aranan molekülle karşılaşınca renk değiştiren maddelere ne denir?", ["ayıraç", "indikatör", "belirteç"], "Ayıraç (indikatör)."),
      K(2, "Yağ aramada kullanılan ve kırmızı-turuncu renk veren ayıracın adı nedir? (III ya da IV numaralı)", ["sudan", "sudan iii", "sudan ııı", "sudan 3", "sudan iv", "sudan ıv", "sudan 4"], "Sudan III / IV."),
      S(3, "Zeytinyağının saf olup olmadığını araştırmak ayıraçların hangi kullanım alanına örnektir?", ["Gıda kalitesi analizi", "Klonlama", "Gen düzenleme", "Kalıtım araştırması"], "Ayıraçlar gıda kalitesi kontrolünde kullanılır.")
    ],
    acik: [
      A("Bilinmeyen bir besinde glikoz, protein ve yağ olup olmadığını nasıl araştırırsınız?", ["Glikoz için Benedict ya da Fehling: kiremit kırmızısı", "Protein için Biüret: mor / açık mavi", "Yağ için Sudan III: kırmızı-turuncu", "Güvenlik önlemleri almak"]),
      A("Bir ayıraç renk vermediğinde “besinde hiçbir organik molekül yoktur” denebilir mi? Açıklayınız.", ["Hayır", "Yalnızca o ayıracın aradığı molekül saptanmamıştır", "Başka moleküller için başka ayıraçlar kullanılmalıdır"])
    ]
  };

  EK.b8 = {
    sorular: [
      S(2, "Buzdolabında saklanan yiyeceklerin geç bozulmasının nedeni nedir?", ["Enzimlerin düşük sıcaklıkta yavaş çalışması", "Enzimlerin tamamının yok olması", "pH'ın mutlaka yükselmesi", "Substratın ortadan kalkması"], "Soğuk bozmaz, yavaşlatır."),
      S(2, "Sıcaklık 10 °C'den enzimin optimum değerine doğru yükseltilirse tepkime hızı genellikle nasıl değişir?", ["Artar", "Azalır", "Sıfır kalır", "Hiç değişmez"], "Optimuma kadar hız artar."),
      S(2, "Tripsin için hangisi doğrudur?", ["İnce bağırsakta bazik ortamda çalışır", "Midede asidik ortamda çalışır", "Ağızda nötr ortamda çalışır", "Her pH'ta aynı hızda çalışır"], "Tripsin bazik ortam enzimidir."),
      S(1, "pH değeri 2 olan bir ortam nasıldır?", ["Asidik", "Bazik", "Nötr", "Tuzsuz"], "7'den küçük pH asidiktir."),
      S(3, "Pepsin asidik mide ortamından bazik ince bağırsağa geçince ne beklenir?", ["Etkinliğinin belirgin biçimde azalması", "Daha da hızlı çalışması", "Tripsine dönüşmesi", "Etkinliğinin hiç değişmemesi"], "Ortam pepsinin optimum pH'ından uzaklaşır."),
      S(3, "Katalazın pH'a duyarlılığı incelenirken hangisi sabit tutulmaz?", ["pH", "Maya miktarı", "H₂O₂ miktarı", "Sıcaklık"], "pH bağımsız değişkendir; değiştirilir."),
      S(2, "Sıcaklık deneyinde bağımlı değişken hangisidir?", ["Belirli sürede çıkan kabarcık sayısı", "Tüplerin sıcaklığı", "Maya miktarı", "H₂O₂ miktarı"], "Ölçülen şey kabarcık sayısıdır."),
      S(3, "Bir enzim tüpü 0 °C'den 37 °C'ye alınınca yeniden hızlı çalışıyor. Bu neyi gösterir?", ["Soğuğun enzimin yapısını bozmadığını", "Soğuğun enzimi denatüre ettiğini", "Enzimin yeniden üretildiğini", "Optimum sıcaklığın 0 °C olduğunu"], "Enzim bozulmamış, yalnızca yavaşlamıştır."),
      S(3, "Bir enzimin optimum pH'ı 8 bulunuyor. Hangi sonuç çıkarılamaz?", ["Bütün enzimlerin optimum pH'ı 8'dir", "Bu enzim bazik ortamda iyi çalışır", "pH 8'de hızı yüksektir", "Uç pH değerleri onu bozabilir"], "Bir enzimin sonucu hepsine genellenemez."),
      S(2, "Hamurun 30-35 °C'de bekletilmesinin amacı nedir?", ["Mayadaki enzimlerin iyi çalışmasını sağlamak", "Mayadaki enzimleri denatüre etmek", "Hamurun pH'ını 2 yapmak", "Enzimleri tamamen durdurmak"], "Ilık ortam enzimler için uygundur."),
      S(2, "Hidrojen peroksit hücre için nasıl bir maddedir?", ["Parçalanması gereken zararlı bir madde", "Hücrenin depo şekeri", "Bir vitamin", "Bir mineral"], "Katalaz bu zehirli maddeyi su ve oksijene ayırır."),
      K(2, "Katalaz deneyinde katalaz kaynağı olarak ne kullanılır?", ["maya", "hamur mayası"], "Hamur mayası."),
      K(2, "Yüksek sıcaklıkta enzimin üç boyutlu yapısının bozulmasına ne denir?", ["denatürasyon"], "Denatürasyon."),
      K(1, "Katalaz deneyinde kabarcık olarak çıkan gaz hangisidir?", ["oksijen", "o2"], "H₂O₂ → su + oksijen."),
      S(3, "Katalaz deneyinde 37 °C tüpüne 2 kat, 5 °C tüpüne 1 kat maya konuyor. Sorun nedir?", ["İki şey birden değiştiği için sıcaklığın etkisi ayırt edilemez", "Kabarcık hiç oluşmaz", "Sıcaklık bağımlı değişken olur", "Sorun yoktur"], "Kontrollü deneyde yalnız bir değişken değiştirilir.")
    ],
    acik: [
      A("Sıcaklık–enzim hızı grafiğini sözle anlatınız: düşük, optimum ve yüksek sıcaklıkta ne olur?", ["Düşük sıcaklıkta enzim yavaştır ama bozulmaz", "Optimuma kadar hız artar, optimumda en yüksektir", "Daha yüksek sıcaklıkta yapı bozulur ve hız hızla düşer"]),
      A("Pepsin ve tripsinin çalıştığı ortamları karşılaştırarak her enzimin optimum pH'ının farklı olabileceğini açıklayınız.", ["Pepsin midede asidik ortamda çalışır", "Tripsin ince bağırsakta bazik ortamda çalışır", "Her enzimin optimum pH'ı aynı değildir"])
    ]
  };

  // ================= MATEMATİK =================
  EK.m1 = {
    sorular: [
      S(1, "(−1)⁵⁰ + (−1)⁵¹ kaçtır?", ["0", "2", "−2", "1"], "Çift üs 1, tek üs −1: 1 + (−1) = 0."),
      K(1, "3⁴ − 4³ işleminin sonucu kaçtır?", ["17"], "81 − 64 = 17."),
      S(1, "(−3)³ kaçtır?", ["−27", "27", "−9", "9"], "Tek üs: sonuç negatif."),
      S(2, "(2/5)⁻² kaçtır?", ["25/4", "4/25", "−4/25", "5/2"], "Kesri ters çevir: (5/2)² = 25/4."),
      S(2, "−2⁴ + (−2)⁴ + 2⁰ işleminin sonucu kaçtır?", ["1", "33", "−31", "0"], "−16 + 16 + 1 = 1."),
      S(2, "(1/2)⁻⁵, 3³, 5² ve (−4)² sayılarından en büyüğü hangisidir?", ["(1/2)⁻⁵", "3³", "5²", "(−4)²"], "32, 27, 25, 16."),
      S(2, "1/81 sayısının 3'ün kuvveti olarak yazılışı hangisidir?", ["3⁻⁴", "3⁴", "(−3)⁻³", "3⁻³"], "81 = 3⁴ olduğundan 1/81 = 3⁻⁴."),
      S(2, "Bir bakteri sayısı her saat 2 katına çıkıyor. Başta 1 bakteri varsa 6 saat sonra kaç bakteri olur?", ["64", "12", "36", "32"], "2⁶ = 64."),
      S(3, "Bir kâğıt her katlandığında kat sayısı 2 katına çıkıyor. Kat sayısının 100'ü geçmesi için en az kaç kez katlanmalıdır?", ["7", "6", "50", "8"], "2⁶ = 64, 2⁷ = 128."),
      K(3, "5ˣ = 1/125 ise −x kaçtır?", ["3"], "1/125 = 5⁻³, x = −3, −x = 3."),
      S(3, "n bir doğal sayı olmak üzere (−1)^(2n) + (−1)^(2n+1) + (−1)^(2n+2) kaçtır?", ["1", "−1", "3", "0"], "2n ve 2n+2 çift, 2n+1 tek: 1 − 1 + 1 = 1."),
      S(3, "x = 2⁻¹ ise x⁻² + x⁰ kaçtır?", ["5", "3", "5/4", "−3"], "x⁻² = (1/2)⁻² = 4; 4 + 1 = 5."),
      S(2, "Sıfırıncı ve birinci kuvvetlerle ilgili aşağıdaki eşitliklerden hangisi yanlıştır?", ["(−5)⁰ = −1", "3⁰ = 1", "7¹ = 7", "4⁻¹ = 1/4"], "Sıfırdan farklı her sayının 0. kuvveti 1'dir."),
      S(3, "a = −2 ise a³ − a² kaçtır?", ["−12", "−4", "4", "12"], "a³ = −8, a² = 4, fark −12."),
      S(3, "(1/2)⁻³ − (1/3)⁻² işleminin sonucu kaçtır?", ["−1", "1", "17", "−1/72"], "8 − 9 = −1.")
    ],
    acik: [
      A("Bir bakteri sayısı her saat 3 katına çıkıyor ve başta 2 bakteri var. 4 saat sonraki sayıyı üslü gösterimle yazıp hesaplayınız.", ["İfade: 2 · 3⁴", "3⁴ = 81", "Sonuç 162"]),
      A("−4², (−4)² ve 4⁻² ifadelerini hesaplayıp aralarındaki farkı açıklayınız.", ["−4² = −16 (üs yalnız 4'e ait)", "(−4)² = 16", "4⁻² = 1/16 (negatif üs ters çevirir, işareti değiştirmez)"])
    ]
  };

  EK.m2 = {
    sorular: [
      S(1, "10⁸ / 10⁵ neye eşittir?", ["10³", "10¹³", "10⁴⁰", "1³"], "Bölmede üsler çıkarılır."),
      S(1, "2⁴ · 5⁴ neye eşittir?", ["10⁴", "10⁸", "10¹⁶", "7⁴"], "Üsler aynı: tabanlar çarpılır."),
      S(2, "0,00056 sayısının bilimsel gösterimi hangisidir?", ["5,6·10⁻⁴", "56·10⁻⁵", "5,6·10⁻³", "5,6·10⁴"], "Virgül 4 basamak sağa kayar."),
      S(2, "9³ · 27² ifadesi 3'ün hangi kuvvetidir?", ["3¹²", "3⁵", "3¹⁰", "3³⁶"], "9³ = 3⁶, 27² = 3⁶; toplam 3¹²."),
      S(2, "5·2⁷ − 3·2⁷ neye eşittir?", ["2⁸", "2⁷", "2·2⁸", "8·2⁷"], "2·2⁷ = 2⁸."),
      K(2, "4⁵ / 2⁷ kaçtır?", ["8"], "4⁵ = 2¹⁰; 2¹⁰/2⁷ = 2³ = 8."),
      S(2, "(3·10⁵)·(5·10⁻²) işleminin bilimsel gösterimi hangisidir?", ["1,5·10⁴", "15·10³", "1,5·10²", "8·10³"], "15·10³ = 1,5·10⁴."),
      S(2, "Bir bilgisayar saniyede 4·10⁶ işlem yapıyor. 5·10² saniyede kaç işlem yapar?", ["2·10⁹", "9·10⁸", "2·10¹²", "2·10⁸"], "20·10⁸ = 2·10⁹."),
      S(3, "3ˣ = a ise 3ˣ⁺² − 3ˣ ifadesi a cinsinden neye eşittir?", ["8a", "2a", "9a", "a²"], "9a − a = 8a."),
      S(3, "(2ⁿ⁺³ − 2ⁿ) / 2ⁿ kaçtır?", ["7", "8", "3", "2³ⁿ"], "2ⁿ(8 − 1)/2ⁿ = 7."),
      K(3, "4·5⁶·2⁵ sayısı kaç basamaklıdır?", ["7"], "4 = 2²: 2⁷·5⁶ = 2·10⁶ = 2 000 000, 7 basamak."),
      S(3, "Bir kumbarada 2¹⁰ kuruşluk birikim 2³ kişiye eşit paylaştırılıyor. Her birine düşen miktar hangisidir?", ["2⁷ kuruş", "2¹³ kuruş", "2³⁰ kuruş", "1⁷ kuruş"], "2¹⁰/2³ = 2⁷."),
      S(3, "(1/9)⁻³ · 27⁻² kaçtır?", ["1", "3", "1/3", "9"], "(1/9)⁻³ = 3⁶, 27⁻² = 3⁻⁶; çarpım 3⁰ = 1."),
      S(3, "25ˣ = 9 ise 5ˣ kaçtır?", ["3", "9/5", "81", "9/2"], "25ˣ = (5ˣ)² = 9 ve 5ˣ pozitif: 3."),
      S(3, "8⁴ + 8⁴ toplamı neye eşittir?", ["2¹³", "2²⁴", "16⁴", "8⁸"], "2·(2³)⁴ = 2·2¹² = 2¹³.")
    ],
    acik: [
      A("Işık bir saniyede yaklaşık 3·10⁵ km yol alıyor. 2·10³ saniyede alacağı yolu bulup bilimsel gösterimle yazınız.", ["Çarpma: (3·10⁵)·(2·10³)", "Katsayılar çarpılır, üsler toplanır", "Sonuç 6·10⁸ km"]),
      A("“2³ + 2³ = 2⁶” diyen bir arkadaşınızın hatasını bulup doğrusunu açıklayınız.", ["Toplamada üsler toplanmaz", "2³ + 2³ = 2·2³ = 2⁴ = 16", "2⁶ = 64 ise 2³·2³ sonucudur"])
    ]
  };

  EK.m3 = {
    sorular: [
      S(1, "√98 ifadesinin sade hâli hangisidir?", ["7√2", "2√7", "49√2", "14√7"], "98 = 49·2."),
      S(1, "³√(−125) kaçtır?", ["−5", "5", "−25", "Gerçek sayı değildir"], "Tek dereceli kök negatif sayıda tanımlıdır."),
      K(1, "√5 · √20 kaçtır?", ["10"], "√100 = 10."),
      S(2, "5√3 ifadesi hangisine eşittir?", ["√75", "√15", "√45", "√28"], "25·3 = 75."),
      S(2, "√98 − √50 + √2 işleminin sonucu hangisidir?", ["3√2", "√50", "13√2", "2√2"], "7√2 − 5√2 + √2 = 3√2."),
      S(2, "27^(2/3) kaçtır?", ["9", "18", "6", "81"], "³√27 = 3, 3² = 9."),
      S(2, "⁵√(x³) ifadesinin kesirli üs biçimi hangisidir?", ["x^(3/5)", "x^(5/3)", "x^15", "x^2"], "Payda kökün derecesi, pay içerideki üs."),
      K(2, "Alanı 196 m² olan kare bir bahçenin çevresi kaç metredir?", ["56"], "Kenar 14, çevre 56."),
      S(2, "Hangi işlem doğrudur?", ["√(36 + 64) = 10", "√36 + √64 = 10", "√2 + √2 = √4", "√25 = ±5"], "√100 = 10. Diğerleri sırasıyla 14, 2√2 ve 5'tir."),
      S(3, "√(³√(4⁶)) kaçtır?", ["4", "2", "8", "16"], "³√(4⁶) = 4² = 16, √16 = 4."),
      S(3, "a < 0 ise √(a²) − a neye eşittir?", ["−2a", "0", "2a", "a²"], "√(a²) = −a; −a − a = −2a."),
      S(3, "³√250 − ³√54 işleminin sonucu hangisidir?", ["2·³√2", "³√196", "8·³√2", "2·³√4"], "5·³√2 − 3·³√2 = 2·³√2."),
      S(3, "x bir gerçek sayı olmak üzere √(x − 5) ifadesinin gerçek sayı olması için hangisi gerekir?", ["x ≥ 5", "x ≤ 5", "x < 0", "x ≥ −5"], "Çift dereceli kökün içi negatif olamaz."),
      S(3, "√3 · (√27 − √12) kaçtır?", ["3", "√45", "15", "9"], "√81 − √36 = 9 − 6 = 3."),
      S(3, "81^(3/4) kaçtır?", ["27", "9", "243", "60"], "⁴√81 = 3, 3³ = 27.")
    ],
    acik: [
      A("Alanı 72 m² olan kare bir odanın bir kenarını köklü biçimde en sade hâliyle yazıp çevresini bulunuz.", ["Kenar √72", "√72 = √(36·2) = 6√2 m", "Çevre 24√2 m"]),
      A("√(9 + 16) ile √9 + √16 ifadelerini hesaplayıp neden eşit olmadıklarını açıklayınız.", ["√(9 + 16) = √25 = 5", "√9 + √16 = 7", "Kök toplama üzerine ayrı ayrı dağıtılamaz"])
    ]
  };

  EK.m4 = {
    sorular: [
      S(1, "√3 + √5 ifadesinin eşleniği hangisidir?", ["√3 − √5", "−√3 − √5", "√3 + √5", "√8"], "Aradaki işaret değişir."),
      S(1, "6/√2 ifadesinin eşiti hangisidir?", ["3√2", "√3", "6√2", "2√3"], "6√2/2 = 3√2."),
      S(1, "⁶√(7²) ifadesinin sadeleşmiş hâli hangisidir?", ["³√7", "√7", "⁴√7", "³√49"], "Derece ve üs 2'ye bölünür."),
      S(2, "(√11 − 3)·(√11 + 3) kaçtır?", ["2", "8", "20", "14"], "11 − 9 = 2."),
      S(2, "√5 ifadesinin derecesi 6 olan köklü biçimi hangisidir?", ["⁶√125", "⁶√25", "⁶√15", "⁶√5"], "√5 = ⁶√(5³)."),
      S(2, "1/(√6 − √5) ifadesinin eşiti hangisidir?", ["√6 + √5", "√6 − √5", "√11", "1/(√6 + √5)"], "Payda 6 − 5 = 1 olur."),
      K(2, "√75 hangi ardışık iki doğal sayı arasındadır? Büyük olanı yazınız.", ["9"], "64 < 75 < 81."),
      S(2, "³√30, 3, √8 ve 2 sayılarından en büyüğü hangisidir?", ["³√30", "3", "√8", "2"], "3 = ³√27 < ³√30; √8 < 3."),
      S(2, "√10'un yaklaşık değeri hangisine en yakındır?", ["3,2", "3,5", "3,8", "5"], "3,1² = 9,61; 3,2² = 10,24; 10'a en yakın verilen değer 3,2."),
      S(3, "⁴√3 · √2 işleminin sonucu hangisidir?", ["⁴√12", "⁶√6", "⁸√6", "⁴√6"], "√2 = ⁴√4; ⁴√(3·4) = ⁴√12."),
      S(3, "a = −√2 ve b = −³√3 için hangisi doğrudur?", ["a > b", "a < b", "a = b", "a > 0 > b"], "Ortak derece 6: √2 = ⁶√8, ³√3 = ⁶√9 olduğundan √2 < ³√3. Negatifte sıra döner: a > b."),
      S(3, "12/(3 − √5) ifadesinin eşiti hangisidir?", ["3(3 + √5)", "3(3 − √5)", "6(3 + √5)", "12(3 + √5)"], "Payda 9 − 5 = 4; 12/4 = 3."),
      S(3, "x = √7 + √5 ise 1/x aşağıdakilerden hangisidir?", ["(√7 − √5)/2", "√7 − √5", "(√7 + √5)/2", "(√7 − √5)/12"], "Eşlenikle payda 7 − 5 = 2."),
      S(3, "Alanı 50 m² olan kare bir parkın kenarı yaklaşık kaç metredir? (√2 ≈ 1,4)", ["7", "5", "25", "12,5"], "√50 = 5√2 ≈ 7."),
      K(3, "√5 / (√5 − 2) ifadesi a + b√5 biçiminde yazılırsa a kaç olur? (a ve b tam sayı)", ["5"], "√5(√5 + 2)/(5 − 4) = 5 + 2√5.")
    ],
    acik: [
      A("Paydayı rasyonel yaparken pay ve paydayı aynı sayıyla çarpmamızın nedenini 5/√3 örneğiyle açıklayınız.", ["Aynı sayıyla çarpmak 1 ile çarpmaktır, değer değişmez", "√3 ile genişletince payda 3 olur", "Sonuç 5√3/3"]),
      A("√20'nin yaklaşık değerini iki tam kare arasına sıkıştırarak bir ondalık basamakla bulunuz.", ["16 < 20 < 25 olduğundan 4 < √20 < 5", "4,4² = 19,36 ve 4,5² = 20,25 denenir", "√20 ≈ 4,5"])
    ]
  };

  EK.m5 = {
    sorular: [
      S(1, "Hangisi doğal sayılar kümesinin elemanı değildir?", ["−4", "0", "1", "100"], "Doğal sayılar negatif olamaz."),
      S(1, "Boş küme hangisiyle gösterilir?", ["∅", "{0}", "{∅}", "0"], "{0} ve {∅} birer elemanlıdır."),
      S(2, "Hangisi rasyonel sayıdır?", ["√25", "√3", "π", "√2"], "√25 = 5 = 5/1."),
      S(2, "A = {1, 2, 3, 4, 5} ve B = {2, 4, 6} ise B \\ A hangisidir?", ["{6}", "{1, 3, 5}", "{2, 4}", "{1, 3, 5, 6}"], "B'de olup A'da olmayan."),
      S(2, "E = {1, 2, …, 8} evrensel küme ve A = {1, 2, 4, 8} ise A′ hangisidir?", ["{3, 5, 6, 7}", "{1, 2, 4, 8}", "{2, 4, 6, 8}", "{3, 5, 7}"], "E'de olup A'da olmayanlar."),
      S(2, "A = {1, 2, 3} için hangisi doğrudur?", ["{2} ⊆ A", "{2} ∈ A", "2 ⊆ A", "{4} ⊆ A"], "∈ eleman, ⊆ küme içindir."),
      K(2, "Bir sınıfta 18 öğrenci futbol, 12 öğrenci basketbol oynuyor; 5 öğrenci ikisini de oynuyor. En az birini oynayan kaç öğrenci vardır?", ["25"], "18 + 12 − 5 = 25."),
      S(2, "{x | x² < 10, x ∈ ℤ} kümesinin eleman sayısı kaçtır?", ["7", "4", "3", "9"], "−3, −2, −1, 0, 1, 2, 3."),
      S(3, "s(A) = 9, s(B) = 7 ve s(A ∪ B) = 12 ise s(A ∩ B) kaçtır?", ["4", "16", "3", "2"], "9 + 7 − 12 = 4."),
      S(3, "A ⊆ B ise hangisi her zaman doğrudur?", ["A \\ B = ∅", "B \\ A = ∅", "A ∪ B = A", "A ∩ B = B"], "A'nın her elemanı B'dedir."),
      K(3, "s(A \\ B) = 4, s(B \\ A) = 6 ve s(A ∪ B) = 13 ise s(A ∩ B) kaçtır?", ["3"], "13 − 4 − 6 = 3."),
      S(3, "ℝ \\ ℚ kümesi hangisidir?", ["İrrasyonel sayılar", "Tam sayılar", "Doğal sayılar", "Boş küme"], "Gerçek sayılardan rasyoneller çıkınca irrasyoneller kalır."),
      S(3, "A = {2, 4, 6, 8, 10}, B = {3, 6, 9} ise (A ∪ B) \\ (A ∩ B) kümesinin eleman sayısı kaçtır?", ["6", "7", "8", "1"], "Birleşim 7 elemanlı, kesişim {6}: 7 − 1 = 6."),
      S(2, "“3'ün katı olan doğal sayılar” kümesinin ortak özellik gösterimi hangisidir?", ["{x | x = 3k, k ∈ ℕ}", "{x | x = k + 3, k ∈ ℕ}", "{x | x = 3k, k ∈ ℚ}", "{x | x < 3, x ∈ ℕ}"], "3 ile bir doğal sayının çarpımı."),
      S(3, "A = {x | x, 10'dan küçük asal sayı} ve B = {x | x, 10'dan küçük tek doğal sayı} ise A \\ B hangisidir?", ["{2}", "{1, 9}", "{3, 5, 7}", "{2, 9}"], "A = {2, 3, 5, 7}, B = {1, 3, 5, 7, 9}.")
    ],
    acik: [
      A("Bir sınıftaki 30 öğrenciden 17'si satranç, 14'ü resim kursuna gidiyor; 6'sı ikisine de gidiyor. Hiçbirine gitmeyen kaç öğrenci vardır? Çözümünüzü açıklayınız.", ["Birleşim: 17 + 14 − 6 = 25", "Ortaklar iki kez sayılmamalı", "Hiçbirine gitmeyen 30 − 25 = 5"]),
      A("∈ ile ⊆ sembollerinin farkını ve ∅ ile {0} kümelerinin farkını örnekle açıklayınız.", ["∈ eleman–küme ilişkisi (2 ∈ A)", "⊆ küme–küme ilişkisi ({2} ⊆ A)", "∅'nin elemanı yoktur, {0}'ın bir elemanı vardır"])
    ]
  };

  EK.m6 = {
    sorular: [
      S(1, "(0, 8] aralığı hangi eşitsizliktir?", ["0 < x ≤ 8", "0 ≤ x < 8", "0 < x < 8", "0 ≤ x ≤ 8"], "Sol uç hariç, sağ uç dâhil."),
      S(1, "“En fazla 40” ifadesinin aralık gösterimi hangisidir?", ["(−∞, 40]", "(−∞, 40)", "[40, ∞)", "(40, ∞)"], "x ≤ 40."),
      S(2, "Bir filme 13 yaşından küçükler alınmıyor. Alınanların yaşı x ise hangisi doğrudur?", ["[13, ∞)", "(13, ∞)", "(−∞, 13)", "(−∞, 13]"], "13 yaşındaki alınır."),
      K(1, "(2, 7) aralığında kaç tam sayı vardır?", ["4"], "3, 4, 5, 6."),
      S(2, "A = (−∞, 3] ve B = (−1, ∞) ise A ∩ B hangisidir?", ["(−1, 3]", "[−1, 3)", "(−∞, ∞)", "(−∞, −1]"], "Çakışan bölüm."),
      S(2, "A = [0, 4) ve B = [4, 9] ise A ∩ B hangisidir?", ["∅", "{4}", "[0, 9]", "[4, 4]"], "4, A'da yoktur."),
      S(2, "A = (2, ∞) ise A′ hangisidir?", ["(−∞, 2]", "(−∞, 2)", "[2, ∞)", "(−∞, ∞)"], "2, A'da olmadığı için tümleyende vardır."),
      S(2, "A = [1, 10] ve B = [4, 6] ise A \\ B hangisidir?", ["[1, 4) ∪ (6, 10]", "[1, 4] ∪ [6, 10]", "[1, 6]", "(4, 6)"], "B'nin uçları dâhil olduğundan sonuçta dâhil değildir."),
      S(3, "Bir aracın hız sınırı bir yolda en az 40, en çok 90; başka bir kurala göre en çok 70 km/sa. İki kurala da uyan hızlar hangi aralıktadır?", ["[40, 70]", "[40, 90]", "[70, 90]", "(40, 70)"], "[40, 90] ∩ (−∞, 70]."),
      K(3, "[−3, 6] \\ (0, 4) kümesinde kaç tam sayı vardır?", ["7"], "−3, −2, −1, 0, 4, 5, 6."),
      S(3, "A = (1, 5), B = [5, 8) ise A ∪ B hangisidir?", ["(1, 8)", "[1, 8]", "(1, 5) ∪ (5, 8)", "[1, 8)"], "5, B'de bulunduğu için boşluk kalmaz."),
      S(3, "x ∈ [−2, 3] ise 2x + 1 hangi aralıktadır?", ["[−3, 7]", "[−4, 6]", "(−3, 7)", "[−1, 4]"], "Uçlar: 2(−2) + 1 = −3, 2·3 + 1 = 7."),
      S(3, "x ∈ (1, 4] ise −x hangi aralıktadır?", ["[−4, −1)", "(−4, −1]", "(−1, −4]", "[1, 4)"], "Negatifle çarpınca yön döner."),
      S(2, "[2, 7] aralığında kaç gerçek sayı vardır?", ["Sonsuz tane", "6", "5", "4"], "Aralık yalnız tam sayılardan oluşmaz."),
      S(3, "(a, 9] aralığında tam olarak 4 tam sayı varsa ve a tam sayı ise a kaçtır?", ["5", "4", "6", "13"], "6, 7, 8, 9 için a = 5.")
    ],
    acik: [
      A("Bir müze öğrencilere [9, 17] saatleri arasında açık, öğle arasında (12, 13) kapalıdır. Ziyaret edilebilecek saatleri küme işlemiyle yazınız.", ["Fark işlemi: [9, 17] \\ (12, 13)", "Sonuç [9, 12] ∪ [13, 17]", "12 ve 13 dâhil, çünkü çıkarılan aralığın uçları açık"]),
      A("(3, 8) ile [3, 8] aralıklarını eşitsizlik ve sayı doğrusu gösterimi bakımından karşılaştırınız.", ["(3, 8): 3 < x < 8, uçlar boş nokta", "[3, 8]: 3 ≤ x ≤ 8, uçlar dolu nokta", "Fark yalnızca 3 ve 8'in dâhil olup olmaması"])
    ]
  };

  EK.m7 = {
    sorular: [
      S(1, "|x| ≤ 5 eşitsizliğinin aralık gösterimi hangisidir?", ["[−5, 5]", "(−5, 5)", "[0, 5]", "(−∞, 5]"], "0'a uzaklığı en fazla 5."),
      S(1, "|x − 9| < 2 ifadesinde merkez kaçtır?", ["9", "−9", "2", "7"], "x − 9: merkez 9."),
      S(2, "|x + 4| ≤ 2 eşitsizliğinin çözümü hangisidir?", ["[−6, −2]", "[2, 6]", "[−4, 2]", "(−6, −2)"], "Merkez −4, sapma 2."),
      S(2, "|x − 1| ≥ 3 eşitsizliğinin çözümü hangisidir?", ["(−∞, −2] ∪ [4, ∞)", "[−2, 4]", "(−∞, −2) ∪ (4, ∞)", "(−∞, −4] ∪ [2, ∞)"], "Merkezden en az 3 uzakta, uçlar dâhil."),
      S(2, "(1, 13) aralığının mutlak değerli gösterimi hangisidir?", ["|x − 7| < 6", "|x − 6| < 7", "|x − 7| ≤ 6", "|x + 7| < 6"], "Merkez 7, sapma 6."),
      S(2, "Bir ilacın saklama sıcaklığı 5 °C olmalı, en çok 3 derece sapabilir. Hangisi uygundur?", ["|x − 5| ≤ 3", "|x − 3| ≤ 5", "|x + 5| ≤ 3", "|x − 5| ≥ 3"], "Merkez 5, sapma 3."),
      K(2, "|x − 10| ≤ 4 eşitsizliğini sağlayan en büyük tam sayı kaçtır?", ["14"], "[6, 14]."),
      K(2, "|x − 5| < 3 eşitsizliğini sağlayan kaç tam sayı vardır?", ["5"], "(2, 8): 3, 4, 5, 6, 7."),
      S(3, "|x + 1| ≤ 4 eşitsizliğini sağlayan tam sayıların toplamı kaçtır?", ["−9", "9", "0", "−5"], "−5'ten 3'e kadar: toplam −9."),
      S(3, "Bir vida 30 mm olmalı. 29,8 mm ile 30,2 mm arasındakiler (uçlar dâhil) kabul ediliyor. Reddedilenleri hangisi gösterir?", ["|x − 30| > 0,2", "|x − 30| ≤ 0,2", "|x − 30| ≥ 0,2", "|x − 0,2| > 30"], "Kabul |x − 30| ≤ 0,2; ret bunun dışı."),
      S(3, "|2 − x| < 3 eşitsizliğinin çözümü hangisidir?", ["(−1, 5)", "(−5, 1)", "[−1, 5]", "(2, 3)"], "|2 − x| = |x − 2|."),
      S(3, "|x − 6| ≤ d eşitsizliğini tam 7 tam sayı sağlıyor ve d doğal sayı ise d kaçtır?", ["3", "7", "4", "6"], "Tam sayı adedi 2d + 1 = 7."),
      K(3, "|x − c| > d eşitsizliğinin çözümü (−∞, 1) ∪ (11, ∞) ise c · d kaçtır?", ["30"], "c = 6, d = 5."),
      S(3, "Hangi eşitsizliğin hiçbir gerçek sayı çözümü yoktur?", ["|x − 3| < −1", "|x − 3| > −1", "|x − 3| ≤ 0", "|x − 3| ≥ 2"], "Mutlak değer negatif olamaz."),
      S(2, "|3 − 11| neyi ifade eder ve kaçtır?", ["3 ile 11 arasındaki uzaklık, 8", "3 ile 11'in ortası, 7", "3 ile 11'in toplamı, 14", "Negatif fark, −8"], "|a − b| iki sayı arasındaki uzaklıktır.")
    ],
    acik: [
      A("|x − 2| < 5 ile |x − 2| > 5 çözüm kümelerini bulup sayı doğrusunda nasıl göründüklerini açıklayınız.", ["İlki (−3, 7): merkezin yakını, arada", "İkincisi (−∞, −3) ∪ (7, ∞): dışarıda iki parça", "Uçlar iki durumda da dâhil değil"]),
      A("Günlük hayattan bir tolerans durumu yazıp mutlak değerli eşitsizlik ve aralıkla gösteriniz.", ["İdeal (merkez) değerin belirtilmesi", "İzin verilen sapmanın belirtilmesi", "|x − c| ≤ d biçiminde doğru eşitsizlik", "Doğru aralık [c − d, c + d]"])
    ]
  };

  EK.m8 = {
    sorular: [
      S(1, "a ≤ b ve b ≤ c ise hangisi doğrudur?", ["a ≤ c", "a ≥ c", "a = c", "c < a"], "Sıralamada geçişme."),
      S(1, "Doğal sayılar kümesi hangi iki işleme göre kapalıdır?", ["Toplama ve çarpma", "Toplama ve çıkarma", "Çıkarma ve bölme", "Çarpma ve bölme"], "3 − 8 ve 1/2 doğal sayı değildir."),
      S(2, "−3x < 12 eşitsizliğinin çözümü hangisidir?", ["x > −4", "x < −4", "x > 4", "x < 4"], "Negatife bölünce yön döner."),
      S(2, "Hangisi 1/4 ile 1/3 arasında bir rasyonel sayıdır?", ["7/24", "1/5", "2/5", "1/2"], "Ortalama (3 + 4)/24 = 7/24."),
      S(2, "0 < a < 1 ise hangisi doğrudur?", ["a² < a", "a² > a", "1/a < a", "a² = a"], "Örnek a = 1/2: a² = 1/4."),
      S(2, "a < b < 0 ise hangisi doğrudur?", ["1/a > 1/b", "1/a < 1/b", "a² < b²", "a·b < 0"], "Örnek a = −4, b = −2: −1/4 > −1/2."),
      S(2, "√2 + (−√2) = 0 eşitliği neyi gösterir?", ["İrrasyonel sayılar toplamaya göre kapalı değildir", "İrrasyonel sayılar toplamaya göre kapalıdır", "0 irrasyoneldir", "ℝ toplamaya göre kapalı değildir"], "İki irrasyonelin toplamı rasyonel çıktı."),
      S(2, "Çift tam sayılar kümesi için hangisi doğrudur?", ["Toplama, çıkarma ve çarpmaya göre kapalıdır", "Yalnızca bölmeye göre kapalıdır", "Toplamaya göre kapalı değildir", "Dört işleme göre kapalıdır"], "2/4 tam sayı olmadığından bölmede kapalı değildir."),
      K(2, "2x + 1 ≤ 11 eşitsizliğini sağlayan kaç doğal sayı vardır?", ["6"], "x ≤ 5: 0, 1, 2, 3, 4, 5."),
      S(3, "2 < x ≤ 5 ise −2x + 1 hangi aralıktadır?", ["[−9, −3)", "(−9, −3]", "[−10, −4)", "(−3, −9]"], "−10 ≤ −2x < −4, sonra 1 eklenir."),
      S(3, "Bir küme hakkında “toplamaya göre kapalıdır” demek için ne gerekir?", ["Her iki eleman için toplamın kümede olduğunu genel olarak göstermek", "Bir uygun örnek bulmak", "Üç uygun örnek bulmak", "Bir karşıt örnek bulmak"], "Örnek ispat değildir."),
      S(3, "{−1, 0, 1} kümesi hangi işleme göre kapalıdır?", ["Çarpma", "Toplama", "Çıkarma", "Hiçbirine"], "Tüm çarpımlar −1, 0 ya da 1'dir; 1 + 1 = 2 dışarıdadır."),
      S(3, "x, y gerçek sayılar ve x < y iken hangisi x ile y arasında olmak zorundadır?", ["(x + y)/2", "x · y", "y − x", "x + y"], "Ortalama daima aradadır."),
      K(3, "1 ≤ x < 4 ise 10 − 2x ifadesinin alabileceği kaç tam sayı değeri vardır?", ["6"], "2 < 10 − 2x ≤ 8: 3, 4, 5, 6, 7, 8."),
      S(3, "a > b ve c < d ise hangisi her zaman doğrudur?", ["a − c > b − d", "a + c > b + d", "a·c > b·d", "a − d > b − c"], "−c > −d olduğundan a + (−c) > b + (−d).")
    ],
    acik: [
      A("Eşitsizliğin her iki tarafını negatif bir sayıyla çarpınca yönün neden döndüğünü sayısal örnekle açıklayınız.", ["2 < 5 örneği", "−1 ile çarpınca −2 ve −5", "Sayı doğrusunda −2 daha sağda: −2 > −5"]),
      A("Tek sayılar kümesinin toplama ve çarpmaya göre kapalı olup olmadığını inceleyiniz.", ["Toplama için karşıt örnek: 3 + 5 = 8", "Çarpımda tek · tek = tek", "Genel gösterim: (2a+1)(2b+1) = 2(2ab+a+b)+1"])
    ]
  };

  EK.m9 = {
    sorular: [
      S(1, "Hangisi önerme değildir?", ["Lütfen kapıyı kapat.", "7 çift sayıdır.", "3 + 4 = 7", "5 < 1"], "Rica cümlesi doğru ya da yanlış olamaz."),
      S(1, "∃ sembolü nasıl okunur?", ["Bazı (en az bir)", "Her", "Ve", "İse"], "∃: en az bir."),
      S(2, "“x < 5” ifadesinin değili hangisidir?", ["x ≥ 5", "x > 5", "x ≤ 5", "x = 5"], "< sembolünün değili ≥."),
      S(2, "(x = 3) ∨ (y > 1) ifadesinin değili hangisidir?", ["(x ≠ 3) ∧ (y ≤ 1)", "(x ≠ 3) ∨ (y ≤ 1)", "(x ≠ 3) ∧ (y < 1)", "(x = 3) ∧ (y > 1)"], "∨ yerine ∧ gelir, her parçanın değili alınır."),
      S(2, "“∀x ∈ ℝ, x + 1 > x” önermesinin değili hangisidir?", ["∃x ∈ ℝ, x + 1 ≤ x", "∀x ∈ ℝ, x + 1 ≤ x", "∃x ∈ ℝ, x + 1 < x", "∃x ∈ ℝ, x + 1 > x"], "∀ → ∃ ve > → ≤."),
      S(2, "Çarpmaya göre tersi olmayan gerçek sayı hangisidir?", ["0", "1", "−1", "√2"], "Hiçbir sayıyla 0 çarpılınca 1 olmaz."),
      S(2, "(4 + 7) + 3 = 4 + (7 + 3) eşitliği hangi özelliktir?", ["Birleşme", "Değişme", "Dağılma", "Ters eleman"], "Gruplama değişmiş, sıra aynı."),
      K(2, "Dağılma özelliğini kullanarak 25·104 işlemini hesaplayınız.", ["2600"], "25·100 + 25·4 = 2600."),
      S(2, "“p ⇒ q” önermesinde q'ya ne denir?", ["Hüküm", "Hipotez", "Niceleyici", "Değil"], "p hipotez, q hükümdür."),
      S(3, "“∀x ∈ ℝ, x² > x” önermesinin yanlış olduğunu hangi değer gösterir?", ["x = 1/2", "x = 2", "x = −1", "x = 3"], "1/4 > 1/2 yanlıştır."),
      S(3, "Hangi önerme doğrudur?", ["∃x ∈ ℤ, x² = x", "∀x ∈ ℤ, x² = x", "∃x ∈ ℕ, x < 0", "∀x ∈ ℝ, x > 0"], "x = 0 ya da 1 için x² = x."),
      S(3, "“a ve b pozitif” hipoteziyle hangisi hüküm olarak her zaman doğrudur?", ["a + b > 0", "a − b > 0", "a·b > 1", "a / b > 1"], "İki pozitif sayının toplamı pozitiftir."),
      S(3, "a·(b − c) = 0 ve a ≠ 0 ise hangisi doğrudur?", ["b = c", "b = 0", "c = 0", "a = b − c"], "Çarpım sıfırsa çarpanlardan biri sıfırdır: b − c = 0."),
      K(3, "2x·(x − 9) = 0 eşitliğini sağlayan sıfırdan farklı x değeri kaçtır?", ["9"], "x = 0 ya da x = 9."),
      S(3, "“İki çift doğal sayının toplamı çifttir” ispatında x = 2a ve y = 2b alınırsa sonraki uygun adım hangisidir?", ["x + y = 2(a + b)", "x + y = 4ab", "x + y = 2a + b", "x + y = a + b + 2"], "2 ortak çarpan olunca toplamın çift olduğu görülür.")
    ],
    acik: [
      A("“Her asal sayı tektir” önermesinin doğru olup olmadığını inceleyip değilini yazınız.", ["Yanlıştır: 2 asal ve çifttir (karşıt örnek)", "Değili: en az bir asal sayı tek değildir", "Sembolle ∀ yerine ∃ gelir"]),
      A("“veya” (∨) ile “ya da” (⊻) bağlaçlarının farkını örneklerle açıklayınız.", ["∨: en az biri, ikisi de olabilir", "⊻: yalnız biri", "Her biri için uygun örnek"])
    ]
  };

  EK.m10 = {
    sorular: [
      S(1, "Hangisi bir özdeşliktir?", ["3(x + 1) = 3x + 3", "x + 5 = 9", "2x = 10", "x² = 4"], "Her x için doğrudur."),
      S(1, "(x − 6)² ifadesinin özdeşi hangisidir?", ["x² − 12x + 36", "x² − 36", "x² − 6x + 36", "x² + 12x + 36"], "a² − 2ab + b²."),
      S(2, "4x² − 9 ifadesinin çarpanlara ayrılmış hâli hangisidir?", ["(2x − 3)(2x + 3)", "(4x − 3)(4x + 3)", "(2x − 3)²", "(2x − 9)(2x + 1)"], "(2x)² − 3²."),
      S(2, "x² + 16x + 64 hangisinin karesidir?", ["x + 8", "x + 16", "x + 4", "x + 32"], "64 = 8², 16x = 2·x·8."),
      K(2, "99² kaçtır? (Özdeşlikten yararlanınız.)", ["9801"], "10000 − 200 + 1."),
      K(2, "65² − 35² kaçtır?", ["3000"], "(65 − 35)(65 + 35) = 30·100."),
      S(2, "(3x + 2)² açılımında x'in katsayısı kaçtır?", ["12", "6", "4", "9"], "2·3x·2 = 12x."),
      S(2, "x² − 25 = 0 eşitliğini sağlayan pozitif x kaçtır?", ["5", "25", "12,5", "10"], "(x − 5)(x + 5) = 0."),
      S(2, "Kenarı x + 3 olan karenin alanı hangisidir?", ["x² + 6x + 9", "x² + 9", "4x + 12", "x² + 3x + 9"], "(x + 3)²."),
      S(3, "a + b = 7 ve a·b = 10 ise a² + b² kaçtır?", ["29", "49", "39", "69"], "49 − 20 = 29."),
      S(3, "x + 1/x = 4 ise x² + 1/x² kaçtır?", ["14", "16", "18", "12"], "Karesi: x² + 2 + 1/x² = 16."),
      S(3, "(x² − 49)/(x − 7) ifadesinin sade hâli hangisidir? (x ≠ 7)", ["x + 7", "x − 7", "x² + 7", "7x"], "Pay (x − 7)(x + 7)."),
      S(3, "a − b = 4 ve a² − b² = 40 ise a + b kaçtır?", ["10", "36", "44", "160"], "(a − b)(a + b) = 40."),
      K(3, "a + b = 9 ve a − b = 5 ise 4ab kaçtır?", ["56"], "(a + b)² − (a − b)² = 81 − 25."),
      S(3, "Kenarı a olan kare kartondan kenarı 3 cm olan bir kare köşeden kesiliyor. Kalan alan hangisine eşittir?", ["(a − 3)(a + 3)", "(a − 3)²", "a² − 6", "(a − 9)(a + 1)"], "a² − 9.")
    ],
    acik: [
      A("(a − b)² = a² − 2ab + b² olduğunu dağılma özelliğiyle gösteriniz ve sık yapılan bir hatayı belirtiniz.", ["(a − b)(a − b) yazılır", "Dağılma: a² − ab − ab + b²", "Hata: a² − b² ya da son terimi eksi yazmak"]),
      A("47·53 işlemini hesap makinesi kullanmadan özdeşlikle yapıp yöntemi açıklayınız.", ["(50 − 3)(50 + 3) biçiminde yazma", "İki kare farkı: 50² − 3²", "Sonuç 2491"])
    ]
  };

  // ================= FİZİK =================
  EK.f1 = {
    sorular: [
      S(1, "Fizik bilimi bilgiye ulaşırken temel olarak neye dayanır?", ["Deney ve gözleme", "Söylentilere", "Yalnızca kişisel görüşlere", "Yalnızca ezbere"], "Fiziğin temeli gözlem ve deneydir."),
      S(2, "Fizik biliminin inceleme ölçeği için hangisi doğrudur?", ["Atom altı parçacıklardan galaksilere kadar uzanır", "Yalnızca gözle görülen cisimlerle sınırlıdır", "Yalnızca gök cisimlerini kapsar", "Yalnızca atomları kapsar"], "Fizik her ölçeği inceler."),
      S(2, "İşitme olayında hangisi öncelikle fiziğin konusudur?", ["Sesin kulak zarını titreştirmesi", "Kulak kemikçiklerinin adlandırılması", "Tüy hücrelerinin canlı yapısı", "Beynin bölümlerinin sınıflandırılması"], "Titreşim fizik, yapılar biyoloji konusudur."),
      S(2, "Mikroskopta ışıkla doku görüntülemek fiziğin hangi disiplinle ortak çalışmasına örnektir?", ["Biyoloji", "Coğrafya", "Müzik", "Spor"], "Dokular biyolojinin, ışık fiziğin konusudur."),
      S(2, "Basket atışını kuvvet, hareket ve enerji açısından incelemek hangi ortaklığa örnektir?", ["Fizik – spor", "Fizik – görsel sanatlar", "Fizik – kimya", "Fizik – coğrafya"], "Spor hareketleri fizikle incelenir."),
      S(3, "Tsunami dalgalarını araştıran bir ekipte fizik ile en çok hangi disiplinin birlikte çalışması beklenir?", ["Coğrafya", "Müzik", "Spor", "Görsel sanatlar"], "Tsunami ve iklim olayları coğrafya ile ortaktır."),
      S(3, "Antik açık hava tiyatrolarında oturma yerlerinin eğimli yapılması hangi amaçla ilgilidir?", ["Sesin iyi yayılması (akustik)", "Mürekkep üretilmesi", "Elektrik elde edilmesi", "Gökkuşağının görülmesi"], "Eğim sesin seyircilere iyi ulaşmasını sağlar."),
      S(3, "Mimar Sinan'ın Süleymaniye Camisi'nde kandil isini bir odada toplaması hangi bilgiden yararlandığını gösterir?", ["Hava akımının yönlendirilmesi", "Işığın kırılması", "Telin esnekliği", "Atom çekirdeği tepkimeleri"], "Hava akımı isi tek odaya taşımıştır."),
      S(2, "Biyonik kolun kaslardaki etkinliği algılayan parçası hangisidir?", ["Sensör", "Teleskop", "Akort vidası", "Rampa"], "Biyonik uzuvlar elektriksel etkinliği sensörlerle algılar."),
      S(2, "GPS ve LED lambanın çalışma ilkeleri en çok hangi konularla açıklanır?", ["Elektrik ve manyetizma", "Yalnızca ısı", "Yalnızca canlıların yapısı", "Yer şekilleri"], "Metinde elektrik ve manyetizma belirtilir."),
      S(1, "Türkiye'nin insanlı ilk uzay görevini kim gerçekleştirdi?", ["Alper Gezeravcı", "Feza Gürsey", "Behram Kurşunoğlu", "Mimar Sinan"], "Alper Gezeravcı."),
      K(2, "Aristo'nun değişim, hareket ve boşluk gibi kavramları ele aldığı eserin adı nedir?", ["physica", "fizika"], "Physica (Fizika)."),
      K(2, "Büyüklükler arasındaki ilişkiyi gösteren formüle ne ad verilir?", ["bağıntı"], "Bağıntı."),
      S(3, "Hangisi disiplinler arası çalışmanın gerekliliğini en iyi açıklar?", ["Tek bir olayın farklı yönlerinin farklı alanlarca açıklanabilmesi", "Fiziğin tek başına hiçbir şey açıklayamaması", "Bütün disiplinlerin aynı şeyi incelemesi", "Deneye gerek kalmaması"], "Fotosentez gibi olayların fizik, kimya, biyoloji yönleri vardır."),
      S(3, "İnsansız hava aracının uçuşunu inceleyen bir mühendis için hangisi öncelikli bir fizik etkisi değildir?", ["Sahibinin en sevdiği renk", "Hava sürtünmesi", "Havanın kaldırma kuvveti", "Enerji dönüşümleri"], "Renk tercihi uçuşu etkileyen fizik etkisi değildir.")
    ],
    acik: [
      A("Kaykaycının rampadan inip havada süzülmesini fizik açısından yorumlayınız; hangi başka disiplinle ilişki kurulabilir?", ["Enerji dönüşümü", "Hareket ve kuvvetin etkisi", "Spor ile ilişki"]),
      A("“Fizik yalnızca formül ezberlemektir.” görüşüne karşı çıkınız.", ["Fiziğin temeli gözlem ve deneydir", "Matematik ve formül fiziğin dilidir", "Amaç evreni ve olayları açıklamaktır"])
    ]
  };

  EK.f2 = {
    sorular: [
      S(1, "Kuvvet, hareket ve enerji ilişkisini inceleyen alt dal hangisidir?", ["Mekanik", "Optik", "Atom fiziği", "Termodinamik"], "Mekanik."),
      S(2, "Hurdalıkta demir parçalarını mıknatısla ayıran vinç hangi alt dalla ilgilidir?", ["Elektromanyetizma", "Optik", "Termodinamik", "Nükleer fizik"], "Mıknatıslar elektromanyetizmanın konusudur."),
      S(2, "Tren raylarındaki boşlukların sıcakta genleşme payı olarak bırakılması hangi alt dalın konusudur?", ["Termodinamik", "Optik", "Atom fiziği", "Elektromanyetizma"], "Genleşme termodinamiğin konusudur."),
      S(2, "Fiber optik kablolar üzerine çalışan bir mühendis hangi alt daldan yararlanır?", ["Optik", "Nükleer fizik", "Mekanik", "Termodinamik"], "Fiber optik ışık uygulamasıdır."),
      S(2, "Lazerin çalışmasını atomun enerji düzeyleriyle açıklayan alt dal hangisidir?", ["Atom fiziği", "Nükleer fizik", "Mekanik", "Termodinamik"], "Lazer atom fiziği uygulamasıdır."),
      S(2, "Neon ve floresan lambalar hangi alt dalın uygulamalarıdır?", ["Yüksek enerji ve plazma fiziği", "Katı hâl fiziği", "Mekanik", "Termodinamik"], "Plazma bu dalda incelenir."),
      S(2, "Süper iletkenlik ve hafızalı metaller hangi alt dalda incelenir?", ["Katı hâl fiziği", "Optik", "Nükleer fizik", "Mekanik"], "Kristal yapılı katıların özellikleri."),
      S(3, "Aşağıdaki eşleşmelerden hangisi yanlıştır?", ["BT cihazı – termodinamik", "Dürbün – optik", "Pusula – elektromanyetizma", "Rüzgârgülü – mekanik"], "BT cihazı nükleer fizik uygulaması olarak verilir."),
      S(3, "Biri atomdaki elektron dizilimini, diğeri çekirdekte proton ve nötronları bir arada tutan kuvvetleri inceliyor. Alt dalları sırasıyla hangileridir?", ["Atom fiziği – nükleer fizik", "Nükleer fizik – atom fiziği", "Katı hâl – optik", "Atom fiziği – mekanik"], "Elektron: atom fiziği; çekirdek: nükleer fizik."),
      S(3, "Güneş ışığı altında ısınan suyun sıcaklık değişimi ile suya giren ışığın kırılması sırasıyla hangi alt dallarla ilgilidir?", ["Termodinamik – optik", "Optik – termodinamik", "Mekanik – elektromanyetizma", "Atom – nükleer"], "Sıcaklık: termodinamik; kırılma: optik."),
      S(1, "Kitapta bilimlerin sınıflandırılmasına katkı sağladığı belirtilen Türk bilgini kimdir?", ["Farabi", "Hazini", "Feza Gürsey", "Alper Gezeravcı"], "Farabi."),
      K(2, "Mıknatısın etkisinin hissedildiği bölgeye ne ad verilir?", ["manyetik alan"], "Manyetik alan."),
      K(1, "Bisikletin zincir-çark sistemiyle ilerlemesi hangi alt dala örnektir?", ["mekanik"], "Mekanik."),
      K(2, "Gıdaların raf ömrünü uzatma ve karbon-14 ile yaş tayini hangi alt dalın uygulamasıdır?", ["nükleer fizik", "nükleer", "çekirdek fiziği"], "Nükleer (çekirdek) fizik."),
      S(3, "Binaya ısı yalıtımı yapılması ve güneş gözlüğü tasarlanması sırasıyla hangi alt dallara aittir?", ["Termodinamik – optik", "Mekanik – optik", "Termodinamik – atom fiziği", "Optik – katı hâl"], "Yalıtım ısı; gözlük ışık.")
    ],
    acik: [
      A("Bir hastanede fiziğin en az iki alt dalına ait uygulama bulup gerekçelendiriniz.", ["BT cihazı ya da nükleer tıp: nükleer fizik", "Lazer: atom fiziği", "Gözlük ya da fiber optik: optik", "Her örneğin dalla ilişkisi açıklanır"]),
      A("Fiziğin alt dallara ayrılma nedenlerini açıklayınız.", ["Bilgi birikiminin artması", "Çalışılan konuların çok geniş olması", "Karmaşıklığı gidermek"])
    ]
  };

  EK.f3 = {
    sorular: [
      S(2, "İbnülheysem'e göre bir cismi nasıl görürüz?", ["Işığın cisimden sekip göze ulaşmasıyla", "Gözden çıkan ışınların cisme değmesiyle", "Cismin karanlıkta kendiliğinden görünmesiyle", "Sesin göze yansımasıyla"], "Işık cisimden göze gelir."),
      S(2, "Hazini'nin “Terazinin doğruluğu gözlemlere ve ispatlara dayanır.” sözü neyi vurgular?", ["Gözlem ve kanıtın önemini", "Ezberin önemini", "Otoriteye uymayı", "Tahminin yeterli olduğunu"], "Doğruluk kanıta dayanır."),
      S(1, "Özel ve Genel Görelilik çalışmaları kime aittir?", ["Albert Einstein", "Isaac Newton", "Michael Faraday", "Stephen Hawking"], "Einstein (1905 ve 1915)."),
      S(2, "Einstein'ın hızlanan asansör gibi durumları zihninde canlandırarak çalışmasına ne denir?", ["Düşünce deneyi", "Anket çalışması", "Alan gezisi", "Kontrol grubu"], "Önce hayal edip sonra denklemlere döktü."),
      S(2, "Faraday teorilerini neden matematiksel olarak yazamadı?", ["Eğitimine devam edemediği için matematiği eksikti", "Deney yapmayı sevmediği için", "Matematiğin fizikte kullanılmadığını düşündüğü için", "Hiç kitap okumadığı için"], "Bu boşluğu Maxwell doldurdu."),
      S(3, "Stephen Hawking'in yaşamından çıkarılabilecek en uygun sonuç hangisidir?", ["Büyük güçlüklere rağmen kararlılıkla çalışmak sürdürülebilir", "Bilim yalnız sağlıklı kişilerce yapılabilir", "Kitap yazmak bilime katkı sağlamaz", "Azim bilim insanı için gereksizdir"], "ALS hastalığına rağmen çalıştı."),
      S(3, "Bir araştırmacı, deney sonucu kendi beklentisine ters çıkınca hatasını kabul edip görüşünü değiştiriyor. Hangi özellik öne çıkar?", ["Açık fikirli ve eleştiriye açık olmak", "İnatçı olmak", "Öznel davranmak", "Meraksız olmak"], "Yanlışını kabul edebilmek."),
      S(3, "Feza Gürsey, Asım Orhan Barut ve Behram Kurşunoğlu'nun ortak çalışma alanı hangisidir?", ["Atom fiziği", "Optikte görme olayı", "Yoğunluk ölçümü", "Radyum keşfi"], "Atom fiziği."),
      S(2, "Radyum ve polonyum hangi araştırmalar sırasında keşfedildi?", ["Radyoaktivite", "Görelilik", "Görme olayı", "Kütle çekimi"], "Curie'ler radyoaktivite araştırdı (1898)."),
      S(2, "Atom çekirdeğindeki nükleer kabuk yapısı çalışmalarıyla Nobel alan bilim insanı kimdir?", ["Maria Goeppert Mayer", "Marie Curie", "James Maxwell", "Pierre Curie"], "Maria Goeppert Mayer."),
      S(3, "Faraday ile Maxwell örneği bilim hakkında en çok neyi gösterir?", ["Farklı güçlü yönler birbirini tamamlayabilir", "Yalnızca matematik bilenler katkı yapabilir", "Deney yapmak gereksizdir", "Bilim tek kişiyle ilerler"], "Deneyci ve kuramcı katkılar birleşti."),
      S(2, "Küçük yaşta gördüğü pusula iğnesinin neden hep kuzeyi gösterdiğini merak eden bilim insanı kimdir?", ["Einstein", "Newton", "Faraday", "Hazini"], "Pusula Einstein'ı çok etkiledi."),
      K(2, "Batlamyus'un astronomi çalışmalarını eleştiren, optikle ilgili çalışmalarıyla bilinen bilim insanı kimdir?", ["ibnülheysem", "ibn heysem", "ibnül heysem", "ibn-i heysem", "ibni heysem", "ibn el heysem"], "İbnülheysem."),
      K(1, "XII. yüzyılda maddelerin yoğunluklarını ölçen ve hassas teraziler yapan bilim insanı kimdir?", ["hazini"], "Hazini."),
      K(2, "Newton, Kepler ile birlikte hangi bilim insanının yasalarından hareketle dinamiğin yasalarını bulmuştur?", ["galilei", "galileo", "galileo galilei"], "Galileo Galilei ve Kepler.")
    ],
    acik: [
      A("İbnülheysem'in görme ile ilgili eski görüşü nasıl çürüttüğünü ve bunun bilimsel tutum açısından önemini açıklayınız.", ["Eski görüş: gözden ışın çıkar", "Karşı gerekçe: öyle olsa karanlıkta da görürdük", "Hazır bilgiyi sorgulamak, eleştirel düşünmek"]),
      A("Einstein'ın çalışma biçiminde merak ve azmin rolünü açıklayınız.", ["Pusula örneği gibi küçük yaşta merak", "Düşünce deneyleri yapıp denklemlere dökmesi", "Dirence rağmen yılmaması, yardımlaşması"])
    ]
  };

  EK.f4 = {
    sorular: [
      S(1, "ABD'de uzay programlarını yürüten kurum hangisidir?", ["NASA", "ESA", "TUA", "CERN"], "NASA."),
      S(2, "Kitap, dergi yayımlayan; burs, ödül ve proje fonu vererek AR-GE'yi destekleyen Türk kurumu hangisidir?", ["TÜBİTAK", "MTA", "ASELSAN", "TUA"], "TÜBİTAK."),
      S(2, "Radar ve haberleşme sistemleri geliştirmek isteyen bir fizik mühendisi için hangi kurum en uygundur?", ["ASELSAN", "MTA", "ESA", "CERN"], "ASELSAN savunma elektroniği alanında çalışır."),
      S(2, "Deprem gibi doğal afet risklerinin belirlenmesine yer bilimleri verileriyle katkı sağlayabilecek kurum hangisidir?", ["MTA", "TUA", "ASELSAN", "NASA"], "MTA jeoloji-jeofizik araştırmaları yapar."),
      S(2, "LHC'de ne yapılır?", ["Protonlar çok yüksek süratle çarpıştırılıp oluşan parçacıklar incelenir", "Maden yatakları aranır", "Uzaya astronot gönderilir", "Gıdalar paketlenir"], "Büyük Hadron Çarpıştırıcısı parçacık araştırır."),
      S(2, "CERN nerededir?", ["Cenevre yakınında, Fransa–İsviçre sınırında", "Paris'in merkezinde", "Ankara'da", "Amerika Birleşik Devletleri'nde"], "Cenevre yakını."),
      S(3, "Aşağıdakilerden hangisi CERN'deki çalışmaların günlük hayata yansımalarından biri olarak verilmemiştir?", ["Buharlı tren", "World Wide Web", "Dokunmatik ekran", "Tıbbi görüntüleme teknolojileri"], "Buharlı tren sayılmamıştır."),
      S(3, "Yetişmiş bilim insanlarının başka ülkelere gitmesini azaltmak için en uygun adım hangisidir?", ["Ülkedeki araştırmaları desteklemek", "Araştırma merkezlerini kapatmak", "Bilimsel bilgiyi gizlemek", "Proje fonlarını kaldırmak"], "Araştırma desteği beyin göçünü önlemeye yardım eder."),
      S(3, "Radyoaktif ışınlarla hasta tedavisinde görev alacak bir fizik mezunu hangi alana yönelmelidir?", ["Medikal fizik", "Bilgi teknolojileri", "Eğitim", "Yer bilimleri"], "Radyoterapi medikal fiziğin alanıdır."),
      S(2, "Fizik mezunu bir kişinin yazılım ve veri bilimi alanında çalışması hangi kariyer alanına girer?", ["Bilgi teknolojileri", "Medikal fizik", "Eğitim", "Maden arama"], "Yazılım, veri bilimi, yapay zekâ."),
      S(3, "Kariyer planlayan bir öğrenci için en güvenilir yöntem hangisidir?", ["Kurum ziyareti yapıp çalışanlarla görüşmek ve güvenilir kaynaklardan bilgi almak", "Yalnızca söylentilere göre karar vermek", "Hiç araştırmadan seçim yapmak", "Yalnızca en kısa mesleği seçmek"], "Güvenilir bilgi ve gözlem önemlidir."),
      S(2, "Merkezi Paris'te olan, hükûmetler arası uzay kuruluşu hangisidir?", ["ESA", "NASA", "TUA", "CERN"], "Avrupa Uzay Ajansı."),
      K(2, "Parçacık fiziği alanında dünyanın en büyük laboratuvarı olan kurumun kısaltması nedir?", ["cern"], "CERN."),
      K(2, "1975'te TSK'nin haberleşme ihtiyacını millî imkânlarla karşılamak için kurulan kurum hangisidir?", ["aselsan"], "ASELSAN."),
      S(3, "Büyük bir uzay projesinde neden fizik, kimya, biyoloji ve mühendislik uzmanları birlikte çalışır?", ["Proje farklı alanların bilgisini gerektirdiği için", "Hepsi aynı işi yaptığı için", "Fiziğe gerek olmadığı için", "Yalnızca ekip kalabalık görünsün diye"], "Disiplinler birbirine katkı sağlar.")
    ],
    acik: [
      A("TUA, TENMAK ve MTA'nın çalışma alanlarını karşılaştırınız.", ["TUA: uzay ve havacılık", "TENMAK: enerji, nükleer ve maden araştırma", "MTA: maden ve enerji arama, yer bilimleri"]),
      A("Yerli araştırma merkezlerinin ülkeye katkılarını açıklayınız.", ["Yerli teknoloji geliştirme", "Dışa bağımlılığın azalması, rekabet gücünün artması", "Beyin göçünün önlenmesine yardım"])
    ]
  };

  window.DERSLER.forEach(d => d.uniteler.forEach(u => u.konular.forEach(k => {
    const ek = EK[k.id];
    if (!ek) return;
    k.sorular.push(...ek.sorular);
    k.acik.push(...ek.acik);
  })));
})();
