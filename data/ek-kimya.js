// Ek sorular: kimya 1. tema (k1-k10) konularının sonuna eklenir.
// Ders dosyalarından sonra, app.js'ten önce yüklenmelidir. Soru kimlikleri sıraya göre verildiği için yalnızca SONA ekleyin.
(function () {
  const { S, K, A } = window.ORTAK;
  const EK = {};

  // ================= k1: Günlük hayatta kimya ve alt disiplinler =================
  EK.k1 = {
    sorular: [
      S(1, "Bir öğrenci doğadan aldığı suyu basit filtreden geçirdi. Suyu güvenle içmek için kitaba göre yapılabilecek en iyi şey nedir?", ["Suyu kaynatmak", "Suyu bir kez daha kumaştan süzmek", "Suyu güneş almayan yerde bekletmek", "Suya limon tuzu eklemek"], "Süzme her şeyi temizlemez; en iyi yol kaynatmaktır."),
      S(1, "Telefonun şarj olması ve ekranın ışıldaması hangi taneciklerin hareketiyle ilgilidir?", ["Elektronlar", "Nötronlar", "Protonlar", "Çekirdekler"], "Bu olaylar elektron hareketine dayanır."),
      S(2, "Bir öğrenci sirkeye su ekleyip pH kâğıdıyla yeniden ölçüyor (25 °C). Nasıl bir sonuç beklenir?", ["pH yükselerek 7'ye yaklaşır", "pH düşerek 0'a yaklaşır", "pH 7'yi geçip bazik olur", "pH değeri sirkeninkiyle tamamen aynı kalır"], "Su eklemek seyreltir; pH 7'ye yaklaşır ama asit çözeltisi bazik olmaz."),
      S(2, "25 °C'de karbonatlı suyun pH kâğıdıyla ölçümünde hangi sonuç beklenir?", ["7'den büyük, bazik", "7'den küçük, asidik", "Tam 7, nötr", "0, kuvvetli asidik"], "Karbonat baziktir."),
      S(2, "Mide asidi yüzünden rahatsız olan biri antiasit tablet kullanıyor. Tabletin işe yaramasının nedeni nedir?", ["Bazik olduğu için mide asidini gidermesi", "Asidik olduğu için asidi artırması", "Nötr su gibi yalnızca serinletmesi", "Mideyi alüminyum folyo gibi kaplaması"], "Antiasit baziktir, mide asidini giderir."),
      S(2, "“Alüminyum folyonun parlak yüzü dışta olunca yemek farklı ısınır mı?” sorusu en güvenilir biçimde nasıl yanıtlanır?", ["İki durumu aynı koşullarda deneyip sıcaklığı ölçerek", "Çoğunluğun tahminine bakarak", "Folyonun rengine bakıp karar vererek", "Yalnızca bir yüzü deneyerek"], "Cevap tahminle değil, karşılaştırmalı ölçümle bulunur."),
      S(3, "Kitaptaki tabloda sosun pH'ı 5,23 iken yiyeceğe 0,125, pH'ı 6,12 iken 0,047 mg/100 g alüminyum geçiyor. Hangi yorum doğrudur?", ["pH küçüldükçe (asitlik arttıkça) geçiş artmıştır", "pH küçüldükçe geçiş azalmıştır", "Geçiş miktarı pH'a bağlı değildir", "pH 6,12 olan sos daha asidiktir"], "Küçük pH daha asidik demektir; geçiş de daha fazladır."),
      S(2, "Bir gıda laboratuvarı meyve suyunda “C vitamini var mı?” sorusundan sonra “100 mL'de kaç mg var?” sorusunu yanıtlıyor. Sırasıyla hangi analizleri yapmıştır?", ["Nitel – nicel", "Nicel – nitel", "Nitel – nitel", "Nicel – nicel"], "Var mı: nitel. Ne kadar: nicel."),
      S(2, "Aşağıdaki sonuçlardan hangisi nicel analize örnektir?", ["Bir litre suda 40 mg kalsiyum bulunduğu", "Suda kalsiyum bulunduğu", "Kanda glikoz bulunduğu", "Toprakta demir bulunduğu"], "Miktar bildiren sonuç niceldir."),
      S(2, "Bir araştırmacı vücuttaki bir enzimin proteinleri nasıl parçaladığını inceliyor. En çok hangi alt disiplinde çalışmaktadır?", ["Biyokimya", "Polimer kimyası", "Anorganik kimya", "Fizikokimya"], "Canlıdaki enzim ve proteinler biyokimyanın konusudur."),
      S(2, "Kimyanın en geniş alanının organik kimya olmasının nedeni nedir?", ["Karbon bileşiklerinin çeşidinin çok fazla olması", "Yalnız canlılarla ilgilenmesi", "Metallerin tamamını incelemesi", "Bütün ölçümlerin organik kimyada yapılması"], "Bileşik çeşitliliği çok büyüktür."),
      S(2, "Bir mühendis toprak örneğindeki mineralin yapısını ve özelliklerini inceliyor. Hangi alt disiplin öne çıkar?", ["Anorganik kimya", "Organik kimya", "Biyokimya", "Polimer kimyası"], "Mineraller anorganik kimyanın konusudur."),
      S(3, "Bir bilim insanı tuzun suda çözünürken çevreyle ne kadar enerji alıp verdiğini ve sıcaklığın etkisini araştırıyor. Hangi dal?", ["Fizikokimya", "Anorganik kimya", "Analitik kimya", "Biyokimya"], "Tuz anorganiktir ama sorulan enerji ve sıcaklık etkisidir: fizikokimya."),
      S(3, "Bir firma daha esnek bir ayakkabı tabanı için yeni bir kauçuk üretiyor, sonra tabandaki kurşun miktarını ölçtürüyor. Sırasıyla hangi dallar?", ["Polimer kimyası – analitik kimya", "Analitik kimya – polimer kimyası", "Biyokimya – anorganik kimya", "Fizikokimya – biyokimya"], "Kauçuk sentezi polimer, miktar ölçümü analitik kimyadır."),
      S(2, "Aşağıdakilerden hangisi kimyanın çevre sorunlarının çözümüne katkısına örnektir?", ["Plastik atık sorununa çözüm geliştirmek", "Telefonla konuşmak", "Folyonun markasını seçmek", "Takvim hazırlamak"], "Plastik atık sorununun çözümü kimyanın çevreyle ilgili işlerindendir."),
      S(3, "Aşağıdaki eşleştirmelerden hangisi YANLIŞTIR?", ["Su sertliği tayini – polimer kimyası", "Buzun erimesi – fizikokimya", "Hormonların incelenmesi – biyokimya", "Petrol ürünleri – organik kimya"], "Su sertliği tayini analitik kimyanın işidir."),
      K(1, "Yunanca “canlı” anlamındaki “bios” kelimesinden adını alan kimya dalı hangisidir?", ["biyokimya"], "Bios + kimya = biyokimya."),
      K(3, "Bir yemeği pişirirken folyodan geçen alüminyumu azaltmak için sosun asitliği artırılmalı mı, azaltılmalı mı?", ["azaltılmalı", "azaltmalı", "azaltılmalıdır", "azaltılır", "azaltmak"], "Asitlik azaldıkça geçiş azalır.")
    ],
    acik: [
      A("Asidik bir sosla marine edilmiş eti alüminyum folyoda çok yüksek sıcaklıkta pişiren birine hangi uyarıları yaparsınız? Gerekçelendiriniz.", ["Asitlik arttıkça yiyeceğe geçen alüminyum artar", "Yüksek sıcaklık geçişi biraz artırır", "Uzun süreli maruziyet Alzheimer, Parkinson gibi hastalıklar için risk oluşturabilir"]),
      A("Bir ilacın geliştirilmesinde en az üç kimya alt disiplininin nasıl görev alabileceğini anlatınız.", ["Organik kimya: etken maddenin sentezi", "Analitik kimya: miktarının belirlenmesi", "Biyokimya: vücuttaki etkisinin incelenmesi", "İsteğe bağlı: fizikokimya ile çözünme hızı"])
    ]
  };

  // ================= k2: Kariyer ve bilim insanları =================
  EK.k2 = {
    sorular: [
      S(1, "Meslek yüksekokulunda kimya teknolojisi okuyan biri mezun olunca hangi işte çalışabilir?", ["Laboratuvar teknikeri", "Kimya mühendisi", "Kimyager", "Polimer malzeme mühendisi"], "Diğer unvanlar lisans eğitimi ister."),
      S(1, "Kimyanın yemek bilimine katkısıyla gelişen kavram hangisidir?", ["Moleküler gastronomi", "Adli kimya", "Elektroliz", "Yeşil enerji"], "Gastronominin bilimsel alan olmasına katkı sağlamıştır."),
      S(2, "Olay yerinde bulunan bir lekenin hangi maddeden oluştuğunu inceleyen uzman hangi alanda çalışmaktadır?", ["Adli kimya", "Tarım kimyası", "Enerji", "Aroma üretimi"], "Adli kimya sağlık ve biyoteknoloji grubunda anılır."),
      S(2, "Şehrin atık suyunu arıtıp yeniden kullanılabilir hâle getiren ekipte çalışan kimyager hangi alandadır?", ["Çevre", "Malzeme ve nanoteknoloji", "Gıda ve içecek", "Kimya endüstrisi (kozmetik)"], "Su arıtma ve atık yönetimi çevre alanıdır."),
      S(2, "Kariyer planlamada “Hangi derslerden hoşlanıyorum, güçlü yönlerim neler?” sorusu hangi adıma aittir?", ["Kendini tanı", "Araştır", "Karar ver, planla", "Uygula"], "İlgi ve güçlü yönleri belirlemek kendini tanımaktır."),
      S(2, "Bir öğrenci kimyager olmaya karar vermeden önce bölümleri ve çalışma alanlarını inceliyor. Bu hangi adımdır?", ["Araştır", "Uygula", "Kendini tanı", "Sonucu kutla"], "Seçenekleri incelemek araştırma adımıdır."),
      S(2, "Kimya Teknoloji Merkezi'nin amaçlarından biri aşağıdakilerden hangisidir?", ["Yerli ve yüksek katma değerli ürünler geliştirmek", "Kimyasal ürünlerin tamamını yurt dışından almak", "Yalnızca lise sınavı hazırlamak", "Elementlere yeni semboller vermek"], "Ayrıca gençlerin AR-GE çalışmalarını destekler."),
      S(2, "Sülfürik asit, nitrik asit ve damıtma düzeneği denildiğinde hangi âlim akla gelmelidir?", ["Cabir bin Hayyan", "Biruni", "Michael Faraday", "Amedeo Avogadro"], "Cabir asitleri elde etti, imbiği geliştirdi."),
      S(2, "Ebû Bekir er-Râzî'nin yarayı alkolle temizlemesi, alkolün hangi amaçla kullanıldığını gösterir?", ["Antiseptik", "Gübre", "Yakıt hücresi", "Polimer"], "Râzî alkolü tıpta antiseptik olarak kullandı."),
      S(2, "Bir deneyde tepkimeden önceki ve sonraki kütleleri terazide ölçüp eşit bulan öğrenci kimin çalışmasını yinelemektedir?", ["Lavoisier", "Faraday", "Avogadro", "Sinanoğlu"], "Kütlenin korunumu Lavoisier'dir."),
      S(2, "Robert Boyle'un tanımına göre aşağıdakilerden hangisi elementi anlatır?", ["Daha basit maddelere ayrılamayan saf madde", "İki maddenin rastgele karışımı", "Elektron alıp vererek yüklenen tanecik", "Büyük moleküllü yapay madde"], "Boyle'un element tanımı."),
      S(3, "Sıcaklığı aynı kalan bir gazı sıkıştırıp hacmini küçülttüğümüzde basıncın arttığını inceleyen bilim insanı hangisidir?", ["Robert Boyle", "Michael Faraday", "Aziz Sancar", "Biruni"], "Basınç–hacim ters orantısı: Boyle kanunu."),
      S(3, "Aynı koşullarda eşit hacimli iki balonda farklı gazlar var. Avogadro'ya göre ne eşittir?", ["Tanecik sayıları", "Kütleleri", "Atom numaraları", "Renkleri"], "Aynı hacimdeki gazlar eşit sayıda tanecik içerir."),
      S(3, "Aşağıdaki bilim insanı – çalışma eşleştirmelerinden hangisi YANLIŞTIR?", ["Avogadro – elektromanyetik indüksiyon", "Râzî – karıncadan formik asit", "Sancar – DNA onarımı", "İbni Sina – bitki analizi"], "Elektromanyetik indüksiyon Faraday'a aittir."),
      S(2, "Oktay Sinanoğlu için hangisi doğrudur?", ["Atom ve moleküllerde çok elektronlu sistemler üzerine çalışmıştır", "2015 Nobel Kimya Ödülü'nü almıştır", "Kütlenin korunumunu bulmuştur", "Mardin Savur'da doğmuştur"], "Ayrıca Türkçenin korunmasıyla ilgilenmiştir."),
      S(3, "Güneş enerjisini depolayacak daha uzun ömürlü bir pil için nanomalzeme geliştiren kimyacının çalışması hangi iki alanı birleştirir?", ["Enerji ve malzeme", "Tarım ve gıda", "Adli kimya ve eğitim", "Gastronomi ve çevre eğitimi"], "Pil: enerji; nanomalzeme: malzeme."),
      K(1, "Aziz Sancar Nobel Kimya Ödülü'nü hangi yıl aldı?", ["2015"], "2015."),
      K(2, "Nobel Kimya Ödülü'nü alan Aziz Sancar ödülünü nereye teslim etmiştir?", ["anıtkabir", "anıtkabire", "anıtkabir'e"], "Ödülünü Anıtkabir'e teslim etti.")
    ],
    acik: [
      A("Kariyer planlama döngüsünün dört adımını kimyayla ilgili bir meslek seçen öğrenci örneğiyle açıklayınız.", ["Kendini tanı: ilgi ve güçlü yönler", "Araştır: meslekler ve eğitim yolları", "Karar ver, planla: hedef ve strateji", "Uygula: planı hayata geçirme"]),
      A("Cabir bin Hayyan ile Ebû Bekir er-Râzî'nin kimyaya katkılarını karşılaştırınız.", ["Cabir: asitler, kral suyu, imbik, deneye dayalı kimya", "Râzî: kimya bilgisini tıbba uygulama, alkol antiseptik, formik asit", "Ortak yön: deney ve yeni araç ya da maddelerle bilime katkı"])
    ]
  };

  // ================= k3: Güvenlik =================
  EK.k3 = {
    sorular: [
      S(1, "Deney bittiğinde kimyasal atık ne yapılmalıdır?", ["Uygun atık kabına konmalı", "Lavaboya dökülmeli", "Normal çöpe boşaltılmalı", "Alındığı şişeye rastgele geri konmalı"], "Atık, atık kabına."),
      S(1, "Termometreyi tıpaya takmadan önce ne yapılmalıdır?", ["Vazelin gibi bir kayganlaştırıcı sürülmeli", "Termometre alevde ısıtılmalı", "Kuvvetlice bastırılmalı", "Ucu kırılmalı"], "Cam kırılıp eli kesmesin diye kayganlaştırıcı sürülür."),
      S(2, "Bir öğrencinin eline asit sıçradı. İlk yapılması gereken nedir?", ["En az 15 dakika bol suyla yıkamak ve öğretmene haber vermek", "Üzerine kuvvetli baz dökmek", "Krem sürüp deneye devam etmek", "Buz koyup beklemek"], "Yalnızca bol su; krem, baz ya da buz sürülmez."),
      S(2, "Deney sırasında bir arkadaşının önlüğü tutuştu. Alevin havayla temasını kesmek için hangisi kullanılır?", ["Yangın battaniyesi", "Süzgeç kâğıdı", "Amyant tel", "Saat camı"], "Yangın battaniyesi havayı keser."),
      S(2, "Bir şişenin üzerinde alevin altında daire bulunan bir işaret var. Bu madde için ne söylenir?", ["Yanmayı destekler ve şiddetlendirir", "Sürtünmeyle infilak eder", "Radyasyon yayar", "Yalnızca sudaki canlılara zarar verir"], "Bu oksitleyici (yakıcı) işaretidir."),
      S(2, "Basınçlı gaz tüpü neden ısı kaynağından uzak tutulmalıdır?", ["Isıtılırsa patlayabilir", "Isıtılırsa radyoaktif olur", "Gazın rengi değişir", "Tüp korozif hâle gelir"], "Isınan gazın basıncı artar."),
      S(2, "Kullanılmış bir enjektör iğnesi hangi işaretli atık kabına atılmalıdır?", ["Tıbbi atık", "Basınçlı gaz", "Oksitleyici", "Patlayıcı"], "Kesici-delici sağlık atığı enfeksiyon riski taşır."),
      S(2, "Bir öğrenci 25 mL sıvıyı mezürde okurken yukarıdan bakıyor. Doğrusu nedir?", ["Mezür masada dururken göz sıvı seviyesiyle aynı hizada olmalı", "Mezür havada eğik tutulmalı", "Aşağıdan yukarı bakılmalı", "Seviye yalnızca yukarıdan okunmalı"], "Aksi hâlde hacim yanlış okunur."),
      S(2, "Sodyum metali neden yağ içinde saklanır?", ["Su ile temas edip şiddetli tepkime vermesin diye", "Yağda çözünüp çoğalsın diye", "Rengi sarıya dönsün diye", "Manyetik olmasın diye"], "Sodyum havadaki su buharı ve oksijenle tepkime verir."),
      S(2, "Aynı spatülün temizlenmeden ikinci bir kimyasala daldırılmaması neyi önler?", ["Maddelerin birbirine karışmasını ve istenmeyen tepkimeyi", "Spatülün manyetik olmasını", "Mezürün yanlış okunmasını", "Cam malzemenin kurumasını"], "Bulaşma ve beklenmeyen tepkime riski."),
      S(2, "Uçucu ve yanıcı bir sıvıyla çalışırken hangisi yapılmalıdır?", ["Şişe alevden uzak tutulmalı ve kapağı hemen kapatılmalı", "Şişe ispirto ocağının yanında açık bırakılmalı", "Şişe güneş alan pencereye konmalı", "Sıvı koklanarak kontrol edilmeli"], "Buhar alev alabilir."),
      S(3, "Kum ve sudan oluşan karışımı süzmek isteyen bir öğrenci hangi iki malzemeyi birlikte kullanmalıdır?", ["Huni ve süzgeç kâğıdı", "Büret ve puar", "Balon joje ve baget", "Havan ve spatül"], "Katı–sıvı heterojen karışım süzülür."),
      S(3, "Su ile zeytinyağını ayırmak için en uygun araç hangisidir?", ["Ayırma hunisi", "Süzgeç kâğıdı", "Büret", "Kroze"], "Heterojen sıvı–sıvı karışımı ayırma hunisiyle ayrılır."),
      S(3, "Katı bir maddeyi önce toz hâline getirip sonra derişimi belli çözelti hazırlayacaksın. Hangi ikili gereklidir?", ["Havan – balon joje", "Ayırma hunisi – büret", "Kroze – soğutucu", "Mezür – U borusu"], "Havan ezer, balon joje çözeltiyi ölçü çizgisine tamamlar."),
      S(3, "Banyoda kireç çözücü kullanılan yüzeye durulamadan çamaşır suyu dökülüyor. En doğru değerlendirme hangisidir?", ["Kireç çözücü asit içerdiği için zehirli klor gazı çıkabilir", "Temizlik gücü güvenli biçimde iki katına çıkar", "Yalnızca su oluşur", "Sodyum metali açığa çıkar"], "Temizlik ürünleri karıştırılmaz."),
      S(3, "Derz dolgusu olan bir zemine sık sık tuz ruhu dökülürse ne beklenir?", ["Derz dolgusu asitle tepkime verip aşınır", "Derz dolgusu daha sağlamlaşır", "Hiçbir tepkime olmaz", "Zemin radyoaktif olur"], "Derz dolgusu çimentoludur, asitten etkilenir."),
      K(1, "KBRN kısaltmasındaki “R” hangi kelimeyi gösterir?", ["radyolojik"], "Kimyasal, Biyolojik, Radyolojik, Nükleer."),
      K(2, "Belirli bir hacimdeki sıvıyı hassas biçimde alıp aktarmaya yarayan ince cam boru nedir?", ["pipet"], "Pipet; puarla kullanılır.")
    ],
    acik: [
      A("Bir öğrenci kırılan beherglası eliyle topluyor, sonra elini yıkamadan yemek yiyor. Hataları ve doğru davranışları yazınız.", ["Kırık cam elle toplanmaz, öğretmene haber verilir", "Laboratuvarda yiyip içilmez", "Çalışma sonunda eller yıkanır", "Riskleri: kesik ve zehirlenme"]),
      A("Derişik bir asidi seyreltmek için güvenli bir çalışma planı yazınız.", ["Önlük, gözlük, eldiven kullanma", "Asidi suya yavaşça ekleme", "Etiketi okuma; gerekirse çeker ocakta çalışma", "Sıçrarsa bol suyla en az 15 dakika yıkama ve haber verme"])
    ]
  };

  // ================= k4: Atom teorileri =================
  EK.k4 = {
    sorular: [
      S(1, "Demokritos'un atom fikri neden bilimsel bir teori sayılmaz?", ["Deneye değil düşünceye dayandığı için", "Atom sözcüğünü kullanmadığı için", "Elektronu fazla ayrıntılı anlattığı için", "19. yüzyılda ortaya atıldığı için"], "Felsefi bir düşünceydi."),
      S(1, "Nötronun atom altı tanecikler içinde geç bulunmasının nedeni nedir?", ["Yüksüz olması", "Kütlesinin elektrondan küçük olması", "Çekirdek dışında hızlı dönmesi", "Pozitif yüklü olması"], "Yüksüz taneciği saptamak zordur."),
      S(2, "Bir modelin dezavantajı aşağıdakilerden hangisidir?", ["Gerçeği eksik ya da basitleştirilmiş gösterebilmesi", "Görünmeyeni anlamayı kolaylaştırması", "Sembolle ifade edilebilmesi", "Teoriyi görselleştirmesi"], "Model gerçeğin kendisi değildir."),
      S(2, "Atomdan daha küçük tanecikler olduğunu göstererek “atom bölünemez” fikrini yıkan model kimindir?", ["Thomson", "Dalton", "Bohr", "Demokritos"], "Thomson elektronu modele kattı."),
      S(2, "Rutherford'un deneyinde alfa taneciklerinin çoğunun sapmadan geçmesi neyi gösterir?", ["Atomun büyük kısmının boşluk olduğunu", "Atomun içi dolu bir küre olduğunu", "Elektronların pozitif yüklü olduğunu", "Atomda çekirdek olmadığını"], "Tanecikler boşluktan geçer."),
      S(3, "Rutherford'un deneyinde az sayıda alfa taneciğinin büyük açıyla sapması neyle açıklanır?", ["Küçük ve pozitif yüklü bir çekirdeğin varlığıyla", "Elektronların çok ağır olmasıyla", "Atomun her yerine pozitif yükün eşit yayılmasıyla", "Nötronların negatif yüklü olmasıyla"], "Alfa (pozitif) taneciği pozitif çekirdekten itilir."),
      S(2, "Nötr bir atomdan yalnız nötron sayısı farklı olan başka bir atom düşünülürse hangisi kesinlikle aynıdır?", ["Proton sayısı ve elementin kimliği", "Kütle numarası", "Çekirdek kütlesi", "Toplam tanecik sayısı"], "Soruda yalnız nötron farklı; kimliği proton sayısı belirler."),
      S(2, "Proton ile elektron için hangisi doğrudur?", ["Yük miktarları eşit, işaretleri zıttır", "Kütleleri eşittir", "İkisi de çekirdektedir", "İkisi de yüksüzdür"], "±1,6022×10⁻¹⁹ C."),
      S(3, "Atom altı taneciklerin kütle sıralaması hangisidir?", ["Nötron > proton > elektron", "Proton > nötron > elektron", "Elektron > proton > nötron", "Proton = nötron = elektron"], "Nötron protondan çok az ağırdır."),
      S(3, "Bohr modelinde bir elektron n=1'den n=3'e çıkıyor, sonra n=2'ye iniyor. Sırasıyla ne olur?", ["Soğurma – emisyon", "Emisyon – soğurma", "Soğurma – soğurma", "Emisyon – emisyon"], "Yukarı: enerji alır; aşağı: ışın yayar."),
      S(3, "Aynı atomda n=1 ile n=2 arasındaki enerji farkı E ise elektron n=2'den n=1'e inerken ne olur?", ["E kadar enerji yayar", "E kadar enerji soğurur", "Hiç enerji alışverişi olmaz", "E'nin iki katını soğurur"], "Yayılan enerji düzeyler arası farka eşittir."),
      S(2, "Bohr teorisi aşağıdakilerden hangisi için en başarılıdır?", ["He⁺", "He", "O", "Na"], "He⁺ tek elektronludur."),
      S(2, "“Elektron hem dalga hem parçacık özelliği gösterir.” bilgisi en çok hangi modelle uyumludur?", ["Modern atom teorisi", "Dalton", "Thomson", "Rutherford"], "Kuantum modeli bu özelliği dikkate alır."),
      S(3, "“Atomun kütlesinin büyük kısmı küçücük bir merkezdedir.” ifadesi için hangisi doğrudur?", ["Merkezde proton ve nötronlar bulunduğu için doğrudur", "Elektronlar en ağır tanecik olduğu için doğrudur", "Kütle atomun her yerine eşit yayıldığı için yanlıştır", "Çekirdeğin yarıçapı atomunki kadar olduğu için yanlıştır"], "Proton ve nötron elektrondan yaklaşık 1836 kat ağırdır."),
      S(2, "Nötr bir atomda 17 proton ve 18 nötron varsa elektron sayısı ve kütle numarası sırasıyla kaçtır?", ["17 ve 35", "18 ve 35", "17 ve 18", "35 ve 17"], "e = p = 17; A = 17 + 18 = 35."),
      S(3, "Nötr X atomunda nötron sayısı elektron sayısından 2 fazladır. Kütle numarası 40 ise atom numarası kaçtır?", ["19", "21", "20", "18"], "p + (p + 2) = 40 → p = 19."),
      K(1, "Nötronu 1932'de bulan bilim insanı kimdir?", ["chadwick", "james chadwick"], "Chadwick."),
      K(2, "Elektronun yeri ve hızının aynı anda kesin belirlenemeyeceğini söyleyen ilkeye kimin adı verilir?", ["heisenberg", "heisenberg belirsizlik ilkesi"], "Heisenberg belirsizlik ilkesi.")
    ],
    acik: [
      A("Rutherford atom modelinin açıkladığı ve açıklayamadığı noktaları yazınız.", ["Açıkladı: atomun büyük kısmı boşluk, küçük pozitif çekirdek", "Açıklayamadı: elektronlar neden çekirdeğe düşmez", "Açıklayamadı: atomların yaydığı ışınlar"]),
      A("Bir atomun “modeli” neden atomun kendisi değildir? Modellerin yararını ve sınırlılığını örnekle anlatınız.", ["Model teoriyi görsel, sembol ya da matematikle temsil eder", "Yararı: görünmeyeni anlamayı kolaylaştırır", "Sınırı: gerçeği basit ya da eksik gösterir", "Uygun örnek: üzümlü kek ya da yörünge modeli"])
    ]
  };

  // ================= k5: Atom orbitalleri =================
  EK.k5 = {
    sorular: [
      S(1, "Modern atom teorisine göre orbital neyi anlatır?", ["Elektronun bulunma olasılığının yüksek olduğu bölge", "Elektronun izlediği çizgi şeklindeki yol", "Protonların bulunduğu merkez", "Atomun dış yüzeyindeki katı kabuk"], "Orbital olasılık bölgesidir."),
      S(1, "f alt düzeyi en az kaçıncı temel enerji düzeyinde bulunur?", ["4.", "3.", "2.", "5."], "f, dördüncü düzeyden başlar."),
      S(2, "İkinci temel enerji düzeyindeki alt düzeyler hangileridir?", ["2s ve 2p", "Yalnız 2s", "2s, 2p ve 2d", "2p ve 2d"], "n = 2'de iki alt düzey vardır."),
      S(2, "Aşağıdakilerden hangisinde yalnız var olan alt düzeyler yazılmıştır?", ["1s, 2p, 3d, 4f", "1p, 2s, 3p, 4d", "1s, 2d, 3s, 4p", "2s, 2p, 3f, 4s"], "1p, 2d, 3f yoktur."),
      S(2, "3d alt düzeyi en fazla kaç elektron alır?", ["10", "5", "6", "18"], "5 orbital × 2 = 10."),
      S(2, "1s, 2s ve 3s orbitalleri karşılaştırılırsa hangisi doğrudur?", ["Düzey büyüdükçe hem enerji hem hacim artar", "Hepsinin enerjisi eşittir", "1s en büyük hacimlidir", "Düzey büyüdükçe şekil küreden p şekline döner"], "1s < 2s < 3s."),
      S(2, "s orbitalinde elektron bulunma olasılığı için hangisi doğrudur?", ["Yöne (açıya) bağlı değildir", "Yalnız x ekseni boyuncadır", "Yalnız yukarı yöndedir", "p orbitalleri gibi üç yöne ayrılır"], "s küresel ve simetriktir."),
      S(2, "Aşağıdaki orbital çiftlerinden hangisi eş enerjilidir?", ["2px ve 2pz", "2s ve 2px", "2px ve 3px", "3s ve 3p"], "Aynı düzey ve aynı tür orbitaller eş enerjilidir."),
      S(3, "Çok elektronlu atomda aynı düzeydeki alt düzeylerin enerjilerinin farklı olmasının nedeni nedir?", ["Elektronların birbirini itmesi", "Nötronların yüksüz olması", "Protonların çekirdek dışında dolaşması", "Orbitallerin keskin sınırlarının olması"], "Elektron–elektron itmeleri."),
      S(3, "Aşağıdakilerden hangisinin enerjisi en yüksektir?", ["5s", "4p", "3d", "4s"], "4s < 3d < 4p < 5s."),
      S(3, "Aşağıdaki geçişlerden hangisinde elektron enerji soğurur?", ["3p → 4s", "3d → 3p", "2p → 2s", "4p → 3d"], "4s, 3p'den yüksek enerjilidir."),
      S(3, "Bir temel enerji düzeyinde toplam 16 orbital var. Bu düzeyde kaç alt düzey bulunur?", ["4", "16", "8", "2"], "n² = 16 → n = 4 → 4 alt düzey."),
      S(3, "Bir temel enerji düzeyi en fazla 18 elektron alıyorsa bu düzeyde kaç orbital vardır?", ["9", "18", "3", "6"], "2n² = 18 → n = 3 → 9 orbital."),
      S(2, "Bohr teorisinin tam açıklayamadığı için orbital bilgisine gerek duyulan tanecik hangisidir?", ["C atomu", "H atomu", "Li²⁺ iyonu", "Be³⁺ iyonu"], "C'nin birden çok elektronu vardır."),
      S(2, "Kitaptaki amfi tiyatro benzetmesinde sahneden uzaklaştıkça koltuk sayısının artması neyi temsil eder?", ["Enerji düzeyi büyüdükçe orbital sayısının artmasını", "Enerji düzeyi büyüdükçe proton sayısının azalmasını", "Elektronların çekirdeğe düşmesini", "Bütün orbitallerin aynı enerjide olmasını"], "Sahne çekirdek, koltuklar orbitallerdir."),
      S(3, "n = 3 düzeyindeki p orbitallerinin toplam elektron kapasitesi, d orbitallerininkinden kaç eksiktir?", ["4", "2", "8", "6"], "3d: 10, 3p: 6 → fark 4."),
      K(1, "Bir orbital en fazla kaç elektron alır?", ["2", "iki"], "En çok 2."),
      K(3, "4. temel enerji düzeyindeki f alt düzeyi en fazla kaç elektron alır?", ["14"], "7 orbital × 2 = 14.")
    ],
    acik: [
      A("n = 3 temel enerji düzeyini alt düzey, orbital ve elektron kapasitesi bakımından açıklayınız.", ["Alt düzeyler: 3s, 3p, 3d", "Orbital sayısı 1 + 3 + 5 = 9", "En fazla 18 elektron"]),
      A("4s orbitalinin 3d'den önce gelmesi, “baş sayısı küçük olan her zaman düşük enerjilidir” düşüncesini nasıl çürütür?", ["4s'nin enerjisi 3d'ninkinden düşüktür", "Sıra yalnız baş sayıya göre belirlenmez, alt düzey türü de etkilidir", "Doğru sıra: 3p < 4s < 3d < 4p"])
    ]
  };

  // ================= k6: Elektron dizilimi =================
  EK.k6 = {
    sorular: [
      S(1, "2p⁴ gösterimindeki “4” neyi anlatır?", ["O alt düzeydeki elektron sayısını", "Temel enerji düzeyini", "Orbital sayısını", "Atom numarasını"], "Üs elektron sayısıdır."),
      S(2, "Bir öğrenci dizilimi 1s² 2p¹ diye yazmış. Hangi ilkeye uymamıştır?", ["Aufbau ilkesi", "Pauli dışlama ilkesi", "Hund kuralı", "Belirsizlik ilkesi"], "2s dolmadan 2p'ye geçilmez."),
      S(2, "Karbonun 2p alt düzeyindeki iki elektron aynı orbitale yazılmış. Hangi kural çiğnenmiştir?", ["Hund kuralı", "Aufbau ilkesi", "Kütlenin korunumu", "Boyle kanunu"], "Önce eş enerjili orbitallere birer elektron girer."),
      S(2, "Hund kuralında elektronların önce ayrı orbitallere yerleşmesinin nedeni nedir?", ["Aynı yüklü oldukları için birbirlerini itmeleri", "Birbirlerini güçlü biçimde çekmeleri", "Nötronlardan kaçmaları", "Orbitallerin yalnız bir elektron alabilmesi"], "Olabildiğince uzak dururlar."),
      S(2, "₁₆S atomunun 3p alt düzeyinde kaç yarı dolu orbital vardır?", ["2", "1", "3", "4"], "3p⁴: bir tam, iki yarı dolu."),
      S(2, "₁₁Na atomunun valans elektron sayısı kaçtır?", ["1", "7", "9", "11"], "En dış düzeyde 3s¹."),
      S(2, "[Ne] 3s² 3p³ dizilimine sahip atom hangisidir?", ["₁₅P", "₅B", "₁₃Al", "₇N"], "10 + 5 = 15."),
      S(2, "Hangi atomun elektronlarının tamamı eşleşmiştir?", ["₁₂Mg", "₈O", "₇N", "₁₇Cl"], "Mg: 1s² 2s² 2p⁶ 3s²."),
      S(3, "Aşağıdakilerden hangisi temel hâlde küresel simetriktir?", ["₁₅P", "₁₄Si", "₁₆S", "₅B"], "P: 3p³ yarı dolu."),
      S(3, "₂₉Cu atomunda kaç yarı dolu orbital vardır?", ["1", "0", "2", "5"], "[Ar] 4s¹ 3d¹⁰: yalnız 4s yarı dolu."),
      S(3, "₂₄Cr atomunda toplam kaç yarı dolu orbital vardır?", ["6", "4", "5", "1"], "4s¹ (1) + 3d⁵ (5) = 6."),
      S(3, "₂₆Fe atomunun 3d alt düzeyinde (3d⁶) kaç yarı dolu orbital vardır?", ["4", "6", "2", "5"], "Beş orbitale birer, altıncısı eşleşir: 4."),
      S(3, "Temel hâlde p orbitallerinde toplam 7 elektron bulunan nötr atomun atom numarası kaçtır?", ["13", "15", "7", "17"], "2p⁶ + 3p¹ → Al (13)."),
      S(3, "Temel hâlde 3 yarı dolu orbitali olan ve 2. düzeyde biten atom hangisidir?", ["₇N", "₅B", "₆C", "₈O"], "N: 2p³."),
      S(2, "₂₀Ca atomunun elektron dizilimi hangisiyle biter?", ["4s²", "3d²", "4p²", "3p⁸"], "[Ar] 4s²."),
      S(3, "Bir öğrenci ₁₉K için 1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹ yazmış. Doğru son terim hangisidir?", ["4s¹", "3d¹ doğrudur", "4p¹", "3p⁷"], "4s, 3d'den önce dolar."),
      K(1, "Bir orbitaldeki iki elektronun zıt yönlü olması gerektiğini söyleyen ilke kimin adıyla anılır?", ["pauli", "pauli ilkesi", "pauli dışlama ilkesi"], "Pauli dışlama ilkesi."),
      K(3, "₁₈Ar atomunda kaç tane tam dolu orbital vardır?", ["9", "dokuz"], "18 elektronun hepsi eşleşmiş: 9 orbital.")
    ],
    acik: [
      A("₆C atomunun elektron dizilimini yazınız; yarı dolu orbital sayısını ve küresel simetrik olup olmadığını açıklayınız.", ["1s² 2s² 2p²", "Hund'a göre 2 yarı dolu orbital", "2p alt düzeyi ne tam ne yarı dolu: küresel simetrik değil"]),
      A("₂₉Cu atomunun beklenen ve gözlenen dizilimini karşılaştırıp nedenini açıklayınız.", ["Beklenen [Ar] 4s² 3d⁹", "Gözlenen [Ar] 4s¹ 3d¹⁰", "Tam dolu 3d ve yarı dolu 4s daha kararlı"])
    ]
  };

  // ================= k7: Periyodik tablo =================
  EK.k7 = {
    sorular: [
      S(1, "Periyodik tabloda dikey sütunlara ne ad verilir?", ["Grup", "Periyot", "Orbital", "Kabuk"], "Dikey: grup; yatay: periyot."),
      S(1, "Günümüz periyodik tablosunda kaç periyot vardır?", ["7", "8", "18", "4"], "7 yatay sıra."),
      S(2, "Mendeleyev'in iyot ile tellürün yerini değiştirmesinin amacı neydi?", ["Benzer özellikteki elementleri aynı grupta toplamak", "Elementleri keşif yılına göre dizmek", "Boşluk sayısını artırmak", "Soy gazları yerleştirmek"], "Özellik benzerliğini kütle sırasının önüne koydu."),
      S(2, "Mendeleyev'in “eka-silisyum” dediği ve sonradan bulunan element hangisidir?", ["Germanyum", "Galyum", "Alüminyum", "Tellür"], "Germanyum 1886'da bulundu."),
      S(2, "Bir element suyla tepkimeye girince metal hidroksit ve H₂ veriyor, bileşiklerinde yalnız +1 alıyor. Hangi gruptadır?", ["1A alkali metaller", "7A halojenler", "8A soy gazlar", "3A toprak metalleri"], "Alkali metal özelliği."),
      S(2, "Oda koşullarında gaz olan, tek atomlu ve genelde bileşik yapmayan element hangi gruptandır?", ["8A", "7A", "2A", "1A"], "Soy gazlar."),
      S(2, "Hangisi oda sıcaklığında katı hâlde bulunan bir halojendir?", ["İyot", "Flor", "Klor", "Brom"], "F, Cl gaz; Br sıvı; I katı."),
      S(2, "MgO + 2HCl → MgCl₂ + H₂O tepkimesi magnezyum oksidin hangi özelliğini gösterir?", ["Bazik oksit olduğunu", "Asidik oksit olduğunu", "Soy gaz bileşiği olduğunu", "Halojen olduğunu"], "Asitle tuz ve su verir: bazik."),
      S(3, "Valans dizilimi 4s² 4p⁵ olan element için hangisi doğrudur?", ["4. periyot 7A, halojen", "5. periyot 4A", "4. periyot 5A", "4. periyot 2A, toprak alkali"], "2 + 5 = 7 → 7A."),
      S(3, "Dizilimi [Ar] 4s² 3d¹⁰ 4p² ile biten element hangi gruptadır?", ["4A", "2B", "2A", "4B"], "p ile biter: 4s² 4p² → 4; 3d sayılmaz."),
      S(3, "₂₁Sc elementinin yeri hangisidir?", ["4. periyot 3B", "3. periyot 3A", "4. periyot 3A", "3. periyot 3B"], "4s² 3d¹ → 3B."),
      S(3, "X elementi 3. periyot 2A grubundadır. Atom numarası kaçtır?", ["12", "20", "4", "14"], "1s² 2s² 2p⁶ 3s² → 12."),
      S(3, "Aşağıdaki element çiftlerinden hangisi benzer kimyasal özellik gösterir?", ["₉F – ₁₇Cl", "₉F – ₁₀Ne", "₁₁Na – ₁₂Mg", "₆C – ₇N"], "İkisi de 7A."),
      S(3, "Helyumun 8A grubunda yer alıp s bloku elementi olmasının açıklaması hangisidir?", ["1s² diziliminde son elektron s orbitalindedir ve düzeyi tam doludur", "8 valans elektronu s orbitallerindedir", "Bir alkali metal olduğu içindir", "p orbitallerinde 6 elektronu olduğu içindir"], "He kararlıdır ama p orbitali yoktur."),
      S(2, "Hidrojen için hangisi doğrudur?", ["1A grubundadır ama ametaldir", "Alkali metallerin en aktifidir", "Bileşiklerinde yalnız +1 alır", "Halojen olduğu için 7A'dadır"], "H ametallerle +1, metallerle −1 alır."),
      S(3, "Aynı periyotta bulunan Na, Mg ve Al metallerinin aktiflik sırası hangisidir?", ["Na > Mg > Al", "Al > Mg > Na", "Mg > Na > Al", "Na = Mg = Al"], "1A > 2A > 3A."),
      K(1, "Periyodik tabloda f blokundaki elementlere ne ad verilir?", ["iç geçiş metalleri", "iç geçiş elementleri", "iç geçiş", "lantanit ve aktinitler", "lantanitler ve aktinitler"], "İç geçiş metalleri."),
      K(2, "8A grubunun IUPAC (1-18) numarası kaçtır?", ["18"], "8A = 18. grup.")
    ],
    acik: [
      A("Mendeleyev ile Moseley'in periyodik tabloya katkılarını karşılaştırınız.", ["Mendeleyev atom kütlesine göre dizdi", "Mendeleyev boşluk bırakıp element özelliklerini tahmin etti", "Moseley atom numarasına göre sıralamayı önerdi"]),
      A("₃₄Se elementinin yerini bulurken 3d¹⁰ elektronlarının neden sayılmadığını açıklayınız.", ["Dizilim p ile biter, A grubudur", "En büyük düzey 4: periyot 4", "A grubunda yalnız en dış düzeyin s + p elektronları sayılır", "4s² 4p⁴ → 6A"])
    ]
  };

  // ================= k8: İyonlar ve izoelektronik =================
  EK.k8 = {
    sorular: [
      S(1, "Nötr bir atom iki elektron alırsa yükü ne olur?", ["2−", "2+", "1−", "Yüksüz kalır"], "Elektron alan negatif olur."),
      S(1, "Doğadaki sodyumun büyük kısmı sofra tuzunda hangi hâlde bulunur?", ["Sodyum iyonu", "Serbest sodyum metali", "Sodyum gazı", "Sodyum atom çekirdeği"], "Na⁺ hâlindedir."),
      S(2, "Bir taneciğin 16 protonu ve 18 elektronu var. Gösterimi hangisidir?", ["₁₆S²⁻", "₁₆S²⁺", "₁₈Ar", "₁₈Ar²⁻"], "Yük = 16 − 18 = 2−; element proton sayısından belli."),
      S(2, "₁₃Al³⁺ iyonundaki elektron sayısı kaçtır?", ["10", "13", "16", "3"], "13 − 3 = 10."),
      S(2, "Nötr bir 6A grubu atomu kararlı iyonunu nasıl oluşturur?", ["2 elektron alarak", "2 elektron vererek", "6 proton vererek", "2 nötron alarak"], "Soy gaz düzenine 2 elektronla ulaşır."),
      S(2, "Bir atom katyona dönüşürken hangi elektronları önce verir?", ["En yüksek enerji düzeyindekileri", "Çekirdeğe en yakın olanları", "1s elektronlarını", "Rastgele seçilenleri"], "En dıştaki elektronlar verilir."),
      S(2, "₂₀Ca²⁺ iyonunun elektron dizilimi hangisidir?", ["1s² 2s² 2p⁶ 3s² 3p⁶", "1s² 2s² 2p⁶ 3s² 3p⁶ 4s²", "1s² 2s² 2p⁶ 3s² 3p⁴", "1s² 2s² 2p⁶"], "18 elektron: Ar düzeni."),
      S(2, "Hangi iyon argon ile izoelektroniktir?", ["₁₅P³⁻", "₁₁Na⁺", "₉F⁻", "₁₂Mg²⁺"], "15 + 3 = 18."),
      S(3, "X³⁻ iyonu neon ile izoelektroniktir. X'in atom numarası kaçtır?", ["7", "13", "10", "15"], "10 − 3 = 7."),
      S(3, "Y²⁺ iyonunda 18 elektron vardır. Y atomu periyodik tabloda nerededir?", ["4. periyot 2A", "3. periyot 6A", "3. periyot 8A", "4. periyot 2B"], "Y'nin 20 elektronu var: Ca."),
      S(3, "X⁻ iyonunda 18 elektron ve 20 nötron vardır. X'in kütle numarası kaçtır?", ["37", "38", "39", "35"], "p = 18 − 1 = 17; A = 17 + 20 = 37."),
      S(3, "Na⁺ ile Ne için hangisi doğrudur?", ["Elektron dizilimleri aynı, kimyasal özellikleri farklıdır", "Proton sayıları aynıdır", "İkisi de nötrdür", "Aynı elementin iki hâlidir"], "İzoelektronik ama farklı element."),
      S(3, "Mg atomunda hangi elektronu koparmak soy gaz düzenini bozduğu için çok yüksek enerji ister?", ["3. elektronu", "1. elektronu", "2. elektronu", "Hiçbirini"], "Mg²⁺ neon düzenindedir."),
      S(2, "Bir atom iyona dönüştüğünde aşağıdakilerden hangisi değişmez?", ["Kütle numarası", "Elektron sayısı", "Yükü", "Elektron dizilimi"], "Proton ve nötron sayısı aynı kalır."),
      S(3, "Aşağıdakilerden hangisinde elektron sayısı diğerlerinden farklıdır?", ["₁₉K", "₁₇Cl⁻", "₁₈Ar", "₁₆S²⁻"], "K 19, diğerleri 18 elektronlu."),
      S(2, "Hangisi soy gaz dizilimine sahip değildir?", ["₁₂Mg⁺", "₁₁Na⁺", "₈O²⁻", "₃Li⁺"], "Mg⁺ 11 elektronludur."),
      K(2, "₁₇Cl⁻ iyonunda kaç elektron vardır?", ["18"], "17 + 1 = 18."),
      K(3, "3A grubundaki Al atomu kararlı olmak için kaç elektron verir?", ["3", "üç"], "Al³⁺ neon düzenindedir.")
    ],
    acik: [
      A("₈O atomunun O²⁻ iyonuna dönüşümünü dizilimle açıklayınız.", ["O: 1s² 2s² 2p⁴", "2 elektron alır", "O²⁻: 1s² 2s² 2p⁶, anyon", "Neon düzeni; proton sayısı 8 kalır"]),
      A("Bir öğrenci “Na, Na⁺ olunca proton kazandığı için pozitif olur.” diyor. Hatayı düzeltiniz.", ["Proton sayısı değişmez (11)", "Na 1 elektron verir", "Proton elektrondan bir fazla olduğu için yük 1+", "Element yine sodyumdur"])
    ]
  };

  // ================= k9: Atom ve iyon yarıçapı =================
  EK.k9 = {
    sorular: [
      S(1, "1 pikometre kaç metredir?", ["10⁻¹² m", "10⁻⁹ m", "10⁻⁶ m", "10¹² m"], "1 pm = 10⁻¹² m."),
      S(1, "Periyodik tabloda en büyük yarıçaplı atomlar genellikle hangi bölgededir?", ["Sol alt", "Sağ üst", "Sol üst", "Sağ üst köşenin bir altı"], "Aşağı ve sola gidildikçe büyür."),
      S(2, "Atom yarıçapı hesaplanırken genellikle ne ölçülür?", ["Bağlı ya da temas hâlindeki iki atomun çekirdekleri arasındaki uzaklık", "Tek bir elektronun kütlesi", "Çekirdeğin hacmi", "Atomun yaydığı ışığın rengi"], "Uzaklıktan yarıçap hesaplanır."),
      S(2, "K atomunun Li atomundan büyük olmasının temel nedeni nedir?", ["Daha fazla enerji düzeyine sahip olması", "Daha az protona sahip olması", "Valans elektronunun olmaması", "Aynı periyotta daha sağda olması"], "K 4, Li 2 enerji düzeyine sahiptir."),
      S(2, "Na atomu Na⁺ olunca yarıçapın 186 pm'den 95 pm'ye düşmesinin temel nedeni nedir?", ["3. enerji düzeyinin boşalması ve kalan elektronların daha güçlü çekilmesi", "Proton sayısının azalması", "Nötron kaybetmesi", "Elektron itmesinin artması"], "En dış kabuk boşalır."),
      S(2, "₄Be, ₁₂Mg, ₂₀Ca atomlarının yarıçap sırası hangisidir?", ["Ca > Mg > Be", "Be > Mg > Ca", "Mg > Ca > Be", "Ca > Be > Mg"], "Aynı grupta aşağı indikçe büyür."),
      S(2, "₃Li, ₄Be, ₅B atomlarından yarıçapı en küçük olan hangisidir?", ["B", "Li", "Be", "Üçü de eşittir"], "Periyotta sağa küçülür."),
      S(3, "₁₁Na, ₁₉K, ₁₃Al atomları için doğru sıralama hangisidir?", ["K > Na > Al", "Al > Na > K", "Na > K > Al", "K > Al > Na"], "K alt periyotta; Na, Al'nin solunda."),
      S(3, "₇N, ₁₅P, ₁₄Si atomları için yarıçap sıralaması hangisidir?", ["Si > P > N", "N > P > Si", "P > Si > N", "Si > N > P"], "Si, P'nin solunda; N, P'nin üstünde."),
      S(3, "F, F⁻ ve Cl⁻ için doğru yarıçap sıralaması hangisidir?", ["Cl⁻ > F⁻ > F", "F > F⁻ > Cl⁻", "F⁻ > Cl⁻ > F", "Cl⁻ > F > F⁻"], "181 > 136 > 72 pm."),
      S(3, "S²⁻, Cl⁻, K⁺, Ca²⁺ iyonlarından yarıçapı en küçük olan hangisidir?", ["Ca²⁺", "S²⁻", "Cl⁻", "K⁺"], "Hepsi 18 elektronlu; protonu en çok olan en küçük."),
      S(3, "S²⁻, Cl⁻, K⁺, Ca²⁺ iyonlarından yarıçapı en büyük olan hangisidir?", ["S²⁻", "Cl⁻", "K⁺", "Ca²⁺"], "Proton sayısı en az olan: 16."),
      S(3, "X atomu iyon hâline geçince yarıçapı büyüyor. X için en uygun olan hangisidir?", ["₁₇Cl", "₁₁Na", "₁₂Mg", "₂₀Ca"], "Büyüme elektron alındığını gösterir."),
      S(3, "Aşağıdaki karşılaştırmalardan hangisi YANLIŞTIR?", ["Mg²⁺ > Mg", "Br⁻ > Br", "Ca > Ca²⁺", "K > Na"], "Katyon atomundan küçüktür."),
      S(3, "Kitaptaki değerlere göre N 70 pm, O 73 pm'dir. Bu veri neyi gösterir?", ["Genel eğilimde küçük sapmalar olabildiğini", "Periyotta sağa giderken atomun her zaman hızla büyüdüğünü", "O'nun N'den farklı periyotta olduğunu", "Yarıçapın proton sayısıyla hiç ilgisi olmadığını"], "Eğilim “genellikle” geçerlidir."),
      S(2, "Aşağıdakilerden hangisinde yarıçap artar?", ["Cl → Cl⁻", "Li → Li⁺", "Mg → Mg²⁺", "Na → Na⁺"], "Anyon oluşumunda büyür."),
      K(1, "Katyonun yarıçapı kendi atomundan büyük mü, küçük mü?", ["küçük", "küçüktür", "daha küçük"], "Elektron verince küçülür."),
      K(2, "F⁻, Na⁺, Mg²⁺ taneciklerinden yarıçapı en büyük olan hangisidir? (sembolünü ya da adını yaz)", ["f", "f-", "flor", "florür", "flor iyonu", "f iyonu"], "Proton sayısı en az olan F⁻.")
    ],
    acik: [
      A("₁₂Mg, ₂₀Ca ve ₁₆S atomlarını yarıçaplarına göre sıralayıp gerekçelendiriniz.", ["Ca > Mg > S", "Ca bir alt periyotta: kabuk sayısı fazla", "Mg ve S aynı periyotta; S'nin protonu fazla olduğu için küçük"]),
      A("Katyonların neden küçüldüğünü, anyonların neden büyüdüğünü karşılaştırarak anlatınız.", ["Katyonda elektron azalır, çoğu kez bir kabuk boşalır", "Aynı proton sayısı kalan elektronları daha güçlü çeker", "Anyonda elektron artar, elektron-elektron itmesi artar", "Proton sayısı iki durumda da değişmez"])
    ]
  };

  // ================= k10: İyonlaşma enerjisi ve elektronegatiflik =================
  EK.k10 = {
    sorular: [
      S(1, "Birinci iyonlaşma enerjisi tanımında atom hangi hâlde olmalıdır?", ["Gaz", "Sıvı", "Katı", "Sulu çözelti"], "Gaz hâlindeki nötr atom."),
      S(1, "Elektronegatiflik ölçeğinde flora 4,0 değerini veren bilim insanı kimdir?", ["Pauling", "Mendeleyev", "Moseley", "Bohr"], "Pauling ölçeği."),
      S(2, "Bir atomda İE₂'nin İE₁'den büyük olmasının nedeni nedir?", ["Kalan elektronların çekirdeğe daha sıkı bağlanması", "Proton sayısının artması", "İkinci elektronun nötron olması", "Atomun yarıçapının büyümesi"], "Elektron azaldıkça çekim etkisi artar."),
      S(2, "Na(g) → Na⁺(g) + e⁻ olayı için hangisi doğrudur?", ["Enerji alınır", "Enerji açığa çıkar", "Proton kaybedilir", "Anyon oluşur"], "İyonlaşma endotermiktir."),
      S(2, "7 elektronlu bir atomun kaç tane iyonlaşma enerjisi vardır?", ["7", "1", "3", "5"], "Elektron sayısı kadar."),
      S(2, "Grupta aşağı inildikçe 1. iyonlaşma enerjisinin azalmasının nedeni nedir?", ["Son elektronun çekirdekten uzaklaşması", "Atomun küçülmesi", "Proton sayısının azalması", "Valans elektron sayısının azalması"], "Uzaktaki elektron daha kolay kopar."),
      S(2, "₇N ile ₈O için hangisinin İE₁'i büyüktür ve neden?", ["N; 2p³ yarı dolu olduğu için", "O; atom numarası büyük olduğu için istisna yoktur", "N; yarıçapı daha küçük ve O'dan sağda olduğu için", "O; 2p⁴ küresel simetrik olduğu için"], "5A > 6A istisnası."),
      S(3, "₁₂Mg, ₁₃Al, ₁₄Si atomlarının İE₁ sıralaması hangisidir?", ["Si > Mg > Al", "Si > Al > Mg", "Al > Mg > Si", "Mg > Si > Al"], "Al < Mg < Si."),
      S(3, "₁₄Si, ₁₅P, ₁₆S atomlarının İE₁ sıralaması hangisidir?", ["P > S > Si", "S > P > Si", "Si > S > P", "S > Si > P"], "5A (P) > 6A (S) > 4A (Si)."),
      S(3, "İE değerleri 900 · 1757 · 14849 · 21006 kJ/mol olan atom hangi yüklü kararlı iyonu oluşturur?", ["2+", "1+", "3+", "2−"], "Büyük sıçrama 2. elektrondan sonra."),
      S(3, "İE değerleri 520 · 7298 · 11815 kJ/mol olan X için hangisi doğrudur?", ["1 valans elektronu vardır, X⁺ oluşturur", "2 valans elektronu vardır, X²⁺ oluşturur", "3 valans elektronu vardır", "Elektron alarak X⁻ oluşturur"], "Sıçrama 1'den sonra."),
      S(2, "H–Cl bağında bağ elektronlarını hangisi daha çok çeker?", ["Cl, elektronegatifliği daha büyük olduğu için", "H, atomu daha küçük olduğu için her zaman", "İkisi eşit çeker", "Hiçbiri çekmez"], "Cl 3,16; H 2,20."),
      S(2, "Aşağıdakilerden hangisinin elektronegatifliği en büyüktür?", ["O", "N", "C", "Li"], "Aynı periyotta O en sağdakidir (3,44)."),
      S(3, "Elektronegatiflik sıralaması hangisinde doğrudur?", ["F > O > N > C", "C > N > O > F", "O > F > N > C", "F > N > O > C"], "4,00 > 3,44 > 3,04 > 2,55."),
      S(3, "PES grafiğinde bir atomun tepeleri, koparma enerjisi büyükten küçüğe 2, 2 ve 1 elektronluktur. Atom hangisidir?", ["₅B", "₃Li", "₄Be", "₂He"], "1s² 2s² 2p¹."),
      S(3, "PES grafiğinde en az enerjiyle koparılan elektronları gösteren tepe neyi temsil eder?", ["Valans elektronlarını", "1s elektronlarını", "Protonları", "Nötronları"], "Dıştaki elektronlar en kolay kopar."),
      K(1, "PES grafiğinde bir tepenin yüksekliği neyi gösterir? (… sayısını)", ["elektron", "elektron sayısı", "elektron sayısını"], "Yükseklik elektron sayısıyla orantılıdır."),
      K(2, "1. iyonlaşma enerjisi en yüksek olan element hangisidir?", ["helyum", "he"], "He: küçük yarıçap ve dolu 1s.")
    ],
    acik: [
      A("₄Be ve ₅B atomlarının 1. iyonlaşma enerjilerini karşılaştırıp beklenen eğilimden sapmayı açıklayınız.", ["Genel eğilim: sağa gidildikçe İE artar", "Be > B", "Be 2s² tam dolu ve kararlı", "B'de tek 2p elektronu daha kolay kopar"]),
      A("İyonlaşma enerjisi ile elektronegatifliği tanımlayıp farkını belirtiniz.", ["İE: gaz hâlindeki atomdan elektron koparmak için gereken enerji", "Elektronegatiflik: bağ elektronlarını kendine çekme gücü", "Fark: biri koparma enerjisi, diğeri bağ yapmış atomun çekme gücü", "Soy gazlara elektronegatiflik değeri verilmez"])
    ]
  };

  window.DERSLER.forEach(d => d.uniteler.forEach(u => u.konular.forEach(k => {
    const ek = EK[k.id];
    if (!ek) return;
    k.sorular.push(...ek.sorular);
    k.acik.push(...ek.acik);
  })));
})();
