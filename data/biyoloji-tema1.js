// Biyoloji 9 · 1. Tema: Yaşam
// Kaynak: MEB 9. Sınıf Biyoloji Ders Kitabı (Türkiye Yüzyılı Maarif Modeli), s. 16-83.
// Metinler ve sorular kitaba dayanarak sade dille yeniden yazıldı.
// Soru biçimleri:  S = şıklı (ilk seçenek doğru, ekranda karışır) · K = kısa cevaplı (kabul edilen cevaplar listesi)
//                  A = açık uçlu (beklenen noktalar listesi). z = zorluk (1 kolay, 3 zor)
(function () {
  const S = (z, s, secenekler, cozum) => ({ tip: "sik", z, s, secenekler, cozum });
  const K = (z, s, cevaplar, cozum) => ({ tip: "kisa", z, s, cevaplar, cozum });
  const A = (s, noktalar) => ({ s, noktalar });

  const konular = [
    {
      id: "b1", ad: "Biyoloji ve Dönüm Noktaları", sayfa: "16-21",
      anlatim: `
<p><b>Biyoloji</b>, canlıların yapısını ve işleyişini inceleyen bilim dalıdır. Canlıların birbiriyle ve çevresiyle ilişkisini de inceler.</p>
<h3>Ne işe yarar?</h3>
<ul><li>Hastalıkları anlamak ve tedavi bulmak</li><li>Ekosistemleri ve biyolojik çeşitliliği korumak</li><li>Tarımda gıda üretimini artırmak</li></ul>
<h3>Dönüm noktaları</h3>
<p>Dönüm noktası, insanların hayatını ve sonraki araştırmaları değiştiren keşiftir.</p>
<table><tr><th>Yıl</th><th>Ne oldu?</th><th>Kim?</th></tr>
<tr><td>1400'ler</td><td>Hastalıkların gözle görülmeyen canlılarla bulaşabileceği fikri</td><td>Akşemseddin</td></tr>
<tr><td>1665</td><td>Mikroskopla canlıların incelenmesi</td><td>Robert Hooke</td></tr>
<tr><td>1838</td><td>Hücre teorisi</td><td>Schleiden, Schwann, Virchow</td></tr>
<tr><td>1865</td><td>Kalıtım kuralları (bezelyeler)</td><td>Mendel</td></tr>
<tr><td>1928</td><td>İlk antibiyotik: penisilin</td><td>Fleming</td></tr>
<tr><td>1953</td><td>DNA'nın çift sarmal yapısı</td><td>Watson, Crick (Franklin'in X ışını çalışması çok önemli)</td></tr>
<tr><td>1973</td><td>Rekombinant DNA teknolojisi</td><td>Cohen, Boyer</td></tr>
<tr><td>1985</td><td>PCR: DNA'yı milyonlarca kez çoğaltma</td><td>Mullis</td></tr>
<tr><td>1996</td><td>Koyun Dolly'nin klonlanması</td><td>Wilmut, Campbell</td></tr>
<tr><td>1990-2003</td><td>İnsan Genom Projesi</td><td>—</td></tr>
<tr><td>2012</td><td>CRISPR-Cas ile gen düzenleme</td><td>Doudna, Charpentier</td></tr>
<tr><td>2021</td><td>mRNA aşıları</td><td>—</td></tr></table>`,
      basit: `<p>Biyolojiyi “canlıların kullanma kılavuzunu okumak” gibi düşün. Kılavuzu okudukça bozulanı (hastalığı) onarmayı öğrenirsin.</p>
<p>Dönüm noktası, bir oyunda yeni bölümü açan anahtar gibidir. Mikroskop bulununca <b>küçük canlılar</b> bölümü açıldı. DNA'nın yapısı bulununca <b>genetik</b> bölümü açıldı.</p>`,
      maddeler: ["Biyolojinin canlıların yapı ve işleyişini inceleyen bilim olduğunu söyledim", "İnsan hayatına en az iki katkısını söyledim", "En az üç dönüm noktasını kimin yaptığıyla söyledim", "Bir keşfin neden dönüm noktası sayıldığını açıkladım"],
      sorular: [
        S(1, "Penisilini kim keşfetti?", ["Alexander Fleming", "Gregor Mendel", "Robert Hooke", "Ian Wilmut"], "1928'de Alexander Fleming, küf mantarının çevresinde bakteri üremediğini fark etti."),
        S(1, "Kalıtım kurallarını bezelyelerle yaptığı çalışmalarla ortaya koyan kimdir?", ["Mendel", "Virchow", "Mullis", "Boyer"], "Mendel bazı özelliklerin yavrulara belirli kalıplarla geçtiğini gösterdi (1865)."),
        K(1, "Canlıların yapısını ve işleyişini inceleyen bilim dalının adı nedir?", ["biyoloji"], "Bu bilim dalı biyolojidir."),
        S(2, "DNA'nın belirli bir bölümünü milyonlarca kez çoğaltan teknik hangisidir?", ["Polimeraz zincir reaksiyonu (PCR)", "CRISPR-Cas", "Klonlama", "Rekombinant DNA"], "PCR çoğaltır. CRISPR ise genin istenen bölgesini düzenler."),
        S(2, "Aşağıdakilerden hangisi en eskidir?", ["Mikroskopla canlıların incelenmesi", "Penisilinin keşfi", "DNA çift sarmalının bulunması", "Dolly'nin klonlanması"], "Mikroskop 1665, penisilin 1928, DNA 1953, Dolly 1996."),
        K(2, "Klonlanan ilk memeli olan koyunun adı nedir?", ["dolly", "doli"], "Dolly, yetişkin bir vücut hücresinden klonlandı (1996)."),
        S(3, "Bir genin istenen bölgesinde kontrollü değişiklik yapmak isteyen araştırmacı hangisini kullanır?", ["CRISPR-Cas", "PCR", "Mikroskop", "İnsan Genom Projesi"], "CRISPR-Cas gen düzenler. Genom Projesi diziyi okumuştur, düzenlememiştir."),
        S(3, "“DNA'nın yapısı bulunurken bir bilim insanının X ışını çalışmaları kilit rol oynadı.” Bu kişi kimdir?", ["Rosalind Franklin", "Emmanuelle Charpentier", "Jennifer Doudna", "Keith Campbell"], "Franklin'in X ışını kırınımı çalışmaları Watson ve Crick'in modelini etkiledi.")
      ],
      acik: [
        A("Biyoloji biliminin insan hayatına katkılarını iki örnekle açıklayınız.", ["Sağlık alanından bir örnek (tedavi, aşı, antibiyotik)", "Çevre, tarım ya da ekonomi alanından bir örnek", "Her örneğin insana nasıl yararı olduğunu açıklama"]),
        A("Penisilinin keşfi neden bir dönüm noktası sayılır?", ["İlk antibiyotik örneği olması", "Ölümcül birçok bakteri hastalığının tedavi edilebilmesi", "Ameliyat ve diğer tedavileri daha güvenli yapması"])
      ]
    },
    {
      id: "b2", ad: "Bilimin Doğası ve Bilimsel Yöntem", sayfa: "22-29",
      anlatim: `
<h3>Bilimin doğası</h3>
<ul>
<li>Bilimsel bilgi <b>değişebilir</b>; yeni kanıt gelince güncellenir.</li>
<li>Toplumun kültürü ve yaşayışı bilimi etkiler.</li>
<li>Bilim insanının bakışı yorumu etkiler (<b>öznellik</b>).</li>
<li><b>Teori ve kanun</b> farklı şeylerdir; biri diğerine dönüşmez. Kanun “nasıl”, teori “neden” sorusuna cevap verir.</li>
<li>Bilim <b>gözleme ve çıkarıma</b> dayanır.</li>
<li>Herkesin uymak zorunda olduğu <b>tek bir bilimsel yöntem yoktur</b>.</li>
</ul>
<h3>Sık kullanılan basamaklar</h3>
<div class="akis"><span>Gözlem</span><span>Problem</span><span>Veri toplama</span><span>Hipotez</span><span>Tahmin</span><span>Kontrollü deney</span><span>Analiz ve sonuç</span></div>
<p><b>Hipotez:</b> Sınanabilen geçici açıklamadır. <b>Tahmin:</b> Hipotezden çıkan “Eğer… ise…” sonucudur.</p>
<p><b>Bağımsız değişken:</b> Senin değiştirdiğin şey. <b>Bağımlı değişken:</b> Buna bağlı olarak değişen ve ölçtüğün şey.</p>
<p><b>Kitaptaki örnek:</b> Kanadında göz deseni olan güve → “Desenler avcıları uzaklaştırır” (hipotez) → desenli ve desensiz güveler eşit sayıda kuşların yanına bırakılır → kalanlar sayılır.</p>
<p>Veriler hipotezi desteklemezse hipotez gözden geçirilir.</p>`,
      basit: `<p>Telefonun şarj olmuyor. <b>Gözlem:</b> Şarj simgesi çıkmıyor. <b>Hipotez:</b> “Kablo bozuk.” <b>Tahmin:</b> “Başka kablo takarsam şarj olur.” <b>Deney:</b> Aynı priz, aynı adaptör, sadece kabloyu değiştir.</p>
<p>Burada <b>kablo</b> bağımsız değişken, <b>şarj olup olmaması</b> bağımlı değişkendir. Priz ve adaptör sabit kalır.</p>`,
      maddeler: ["Bilimsel bilginin değişebileceğini söyledim", "Tek bir bilimsel yöntem olmadığını söyledim", "Hipotez ile tahmin farkını anlattım", "Bağımlı ve bağımsız değişkeni örnekle anlattım", "Teori ile kanun arasında üstünlük sırası olmadığını söyledim"],
      sorular: [
        S(1, "Araştırmacının bilerek değiştirdiği ve etkisini incelediği değişken hangisidir?", ["Bağımsız değişken", "Bağımlı değişken", "Kontrol değişkeni", "Sonuç"], "Değiştirdiğin bağımsız, ona bağlı olarak değişen bağımlı değişkendir."),
        S(1, "Aşağıdakilerden hangisi doğrudur?", ["Bilimsel bilgi yeni kanıtlarla değişebilir", "Bilimsel bilgi asla değişmez", "Her araştırma aynı basamakları aynı sırayla izler", "Teoriler zamanla kanun olur"], "Bilimsel bilgi kesin ve değişmez değildir."),
        K(1, "Sınanabilen geçici açıklamaya ne ad verilir?", ["hipotez", "varsayım"], "Hipotez deney ya da gözlemle sınanabilmelidir."),
        S(2, "Güneşte ve gölgede tutulan özdeş fidanların boyu ölçülüyor. Bağımlı değişken hangisidir?", ["Fidan boyu", "Işık miktarı", "Fidan türü", "Saksı büyüklüğü"], "Değiştirilen ışıktır (bağımsız). Ölçülen boy bağımlı değişkendir."),
        S(2, "Kanun ve teori için hangisi doğrudur?", ["Kanun “nasıl”, teori “neden” sorusuna cevap arar", "Teori, henüz kanıtlanmamış kanundur", "Kanun teoriden üstündür", "İkisi aynı şeydir"], "Aralarında basamak ilişkisi yoktur; biri diğerine dönüşmez."),
        K(2, "“Desenli güve avcı kuş tarafından yenmez” gibi, hipotezden akıl yürüterek çıkarılan sonuca ne denir?", ["tahmin"], "Hipotezden çıkarılan sonuca tahmin denir; deney bunu sınar."),
        S(3, "Deney sonucu hipotezle çelişiyor. Bilim insanı ne yapmalıdır?", ["Hipotezi gözden geçirip gerekirse değiştirmeli", "Verileri hipoteze uyacak şekilde düzeltmeli", "Uymayan verileri silmeli", "Hipotezi kanun ilan etmeli"], "Veri değiştirmek etik dışıdır. Değişmesi gereken hipotezdir."),
        S(3, "Atık suyun söğüt fidanlarına etkisi inceleniyor. Kontrol grubu hangisidir?", ["Normal göl suyuyla sulanan özdeş fidanlar", "Atık su karışımıyla sulanan fidanlar", "Sulanmayan farklı türde fidanlar", "Otoparktaki araçlar"], "Kontrol grubunda incelenen etken (atık su) bulunmaz; diğer her şey aynıdır.")
      ],
      acik: [
        A("“Bitkiler müzik dinleyince daha hızlı büyür” düşüncesini sınayacak kontrollü bir deney tasarlayınız. Bağımlı ve bağımsız değişkeni belirtiniz.", ["İki özdeş bitki grubu (deney ve kontrol)", "Bağımsız değişken: müzik olup olmaması", "Bağımlı değişken: büyüme (boy, yaprak sayısı)", "Işık, su, toprak ve sıcaklık sabit tutulur", "Çok sayıda bitkiyle veya tekrar ederek ölçme"]),
        A("Bilimsel bilginin değişebilir olmasını DNA örneğiyle açıklayınız.", ["Önce genetik bilgiyi hangi molekülün taşıdığı tartışmalıydı", "Yeni teknoloji ve deneylerle daha fazla veri elde edildi", "Sonunda genetik bilgiyi DNA'nın taşıdığı gösterildi"])
      ]
    },
    {
      id: "b3", ad: "Bilim Etiği", sayfa: "30-32",
      anlatim: `
<p><b>Bilim etiği</b>, araştırma yaparken ve yayımlarken uyulması gereken doğruluk ve dürüstlük kurallarıdır.</p>
<h3>Etik davranış</h3>
<ul><li>Verileri olduğu gibi yazmak (hipoteze uymasa da)</li><li>Kullanılan bilginin <b>kaynağını göstermek</b></li><li>Yazar listesine yalnızca katkısı olanları yazmak</li><li>Katılımcılardan <b>gönüllü onam</b> almak: kişi riskleri bilerek, baskı altında kalmadan kabul eder</li></ul>
<h3>Etik ihlaller</h3>
<ul><li><b>Uydurma ya da değiştirme:</b> Olmayan veri yazmak, sonucu oynamak</li><li><b>İntihal:</b> Başkasının yazısını veya verisini kaynak göstermeden kullanmak</li><li>Çalışmayan kişinin adını eklemek</li></ul>
<p>Kitaptaki örnek: Gönüllülere bilerek virüs verilen bir COVID-19 araştırması, “toplum yararı” ile “kişinin güvenliği” dengesi açısından tartışıldı.</p>`,
      basit: `<p>Grup ödevi düşün. Arkadaşının yazdığını kendi adına teslim etmek <b>intihal</b>, anket sonucunu beğenmeyip değiştirmek <b>veri oynama</b>, hiç çalışmayanın adını kapağa yazmak da <b>haksız yazarlık</b>tır.</p>`,
      maddeler: ["Bilim etiğini kendi cümlemle tanımladım", "En az üç etik ihlal örneği verdim", "Kaynak göstermenin neden gerektiğini söyledim", "Gönüllü onamı açıkladım"],
      sorular: [
        S(1, "Başkasının verisini kaynak göstermeden kullanmak nedir?", ["Etik ihlal", "Bilimsel yöntem", "Hipotez kurma", "Gönüllü onam"], "Bu davranış intihaldir ve etik ihlaldir."),
        S(1, "Hangisi etik bir davranıştır?", ["Hipoteze uymayan sonuçları da raporlamak", "Anket sonucunu isteğe göre değiştirmek", "Çalışmayan arkadaşın adını yazmak", "Kaynakçayı yazmamak"], "Veriler olduğu gibi bildirilmelidir."),
        K(1, "Başkasının çalışmasını kaynak göstermeden kendi çalışması gibi kullanmaya ne denir?", ["intihal", "aşırma"], "Buna intihal (aşırma) denir."),
        S(2, "Gönüllü onam ne demektir?", ["Katılımcının riskleri öğrenip kendi isteğiyle kabul etmesi", "Araştırmacının katılımcı yerine karar vermesi", "Sadece ücret ödenmesi", "Sonuçların gizlenmesi"], "Kişi bilgilendirilir ve baskı olmadan kabul eder."),
        S(2, "Bir araştırmada katılımcılara çok yüksek ücret verilmesi hangi riski doğurur?", ["Kişinin riski yeterince düşünmeden kabul etmesi", "Verilerin kendiliğinden yanlış çıkması", "Hipotezin kurulamaması", "Kaynakçanın eksik olması"], "Para, gönüllünün kararını etkileyip onamın gerçekten özgür olmasını zorlaştırabilir."),
        S(3, "B, deneye hiç katılmayan A'yı makalede araştırmacı olarak yazıyor. Sorun nedir?", ["Katkısı olmayan kişiyi yazar göstermek", "İntihal", "Kontrol grubu kurmamak", "Gönüllü onam almamak"], "Yalnızca çalışmaya katkı verenler yazar olmalıdır."),
        S(3, "Deney sonucunda ilaç etkisiz çıkıyor. Zaman ve para harcandığı için sonucu “biraz” değiştirmek…", ["Etik değildir; sonuç olduğu gibi yayımlanmalıdır", "Küçük değişiklikse kabul edilir", "İlaç sektörü için gereklidir", "Sadece yayımlanmazsa sorun olur"], "Az da olsa veriyi değiştirmek sahteciliktir ve hastalara zarar verebilir.")
      ],
      acik: [
        A("Bir araştırmacı sonuçlarını değiştiriyor ve aldığı bilgilerin kaynağını yazmıyor. Bunun bilime ve topluma etkisi ne olur?", ["Yanlış bilgi yayılır", "Sonraki araştırmalar yanlış temele dayanır, zaman ve para boşa gider", "Sağlık gibi alanlarda insanlar zarar görebilir", "Araştırmacıya ve bilime güven azalır"])
      ]
    },
    {
      id: "b4", ad: "Canlıların Ortak Özellikleri", sayfa: "33-43",
      anlatim: `
<table><tr><th>Özellik</th><th>Kısaca</th></tr>
<tr><td>Hücresel yapı</td><td>Her canlı bir veya daha çok hücreden oluşur. <b>Prokaryot:</b> çekirdek ve zarlı organel yok (bakteri, arke). <b>Ökaryot:</b> var (amip, mantar, bitki, hayvan).</td></tr>
<tr><td>Organizasyon</td><td>Atom → molekül → organel → hücre → doku → organ → sistem → organizma</td></tr>
<tr><td>Beslenme</td><td><b>Ototrof:</b> besinini üretir. <b>Heterotrof:</b> hazır alır. Öglena ikisini de yapabilir.</td></tr>
<tr><td>Enerji</td><td>Enerji büyük ölçüde <b>ATP</b>'den sağlanır.</td></tr>
<tr><td>Metabolizma</td><td><b>Anabolizma:</b> küçükten büyük (yapım). <b>Katabolizma:</b> büyükten küçük (yıkım).</td></tr>
<tr><td>Boşaltım</td><td>Atıkları uzaklaştırma (böbrek, akciğer, terleme; bitkide terleme, damlama, yaprak dökme).</td></tr>
<tr><td>Büyüme ve gelişme</td><td>Büyüme: hacim ve kütle artışı. Gelişme: yapıların görev yapacak olgunluğa gelmesi. Hayvanda büyüme sınırlı, bitkide ömür boyu.</td></tr>
<tr><td>Üreme</td><td><b>Eşeysiz:</b> tek ata, döllenme yok. <b>Eşeyli:</b> döllenme var, yavrular farklı. Neslin devamı için gerekli, bireyin yaşaması için zorunlu değil.</td></tr>
<tr><td>Uyarılara tepki</td><td>Ayçiçeğinin Güneş'e dönmesi, geyiğin kaçması.</td></tr>
<tr><td>Homeostazi</td><td>İç dengeyi korumak (su miktarı, sıcaklık, asit-baz).</td></tr></table>
<h3>Varyasyon ve adaptasyon</h3>
<p><b>Varyasyon:</b> Aynı türün bireyleri arasındaki farklılık (göz rengi). Kalıtsal kaynakları mutasyon ve eşeyli üremedir.</p>
<p><b>Adaptasyon:</b> Hayatta kalıp üremeyi sağlayan <b>kalıtsal</b> özellik (ördeğin perdeli ayağı).</p>
<h3>Virüsler</h3>
<p>Hücre yapısında değildir, hücrelerden çok küçük ve basittir. Canlı ile cansız arasında kabul edilir.</p>`,
      basit: `<p>Canlıyı küçük bir <b>şehir</b> gibi düşün. Elektrik (ATP) ister, yeni binalar yapar (anabolizma), eskileri yıkar (katabolizma), çöpünü atar (boşaltım), sıcaklığı ve suyu dengede tutar (homeostazi), alarm çalınca tepki verir.</p>`,
      maddeler: ["En az altı ortak özellik saydım", "Prokaryot ve ökaryot farkını anlattım", "Anabolizma ve katabolizmayı örnekle anlattım", "Üremenin birey için zorunlu olmadığını söyledim", "Varyasyon ile adaptasyon farkını anlattım"],
      sorular: [
        S(1, "Canlının kendi yaşamını sürdürmesi için zorunlu olmayan özellik hangisidir?", ["Üreme", "Beslenme", "Boşaltım", "Enerji üretimi"], "Üreme neslin devamı içindir; üremeyen birey de yaşar."),
        S(1, "Hangisi prokaryot canlıdır?", ["Bakteri", "Amip", "Mantar", "Öglena"], "Bakteri ve arkeler prokaryottur; diğerleri ökaryottur."),
        K(1, "Canlıların iç dengesini korumasına ne denir?", ["homeostazi", "homeostasi", "iç denge"], "İç dengeye homeostazi denir."),
        S(2, "Hangisi anabolik (yapım) olaydır?", ["Amino asitlerden protein yapılması", "Glikozun enerji için parçalanması", "Proteinin sindirilmesi", "Nişastanın glikoza ayrılması"], "Küçük moleküllerden büyük molekül yapmak anabolizmadır."),
        S(2, "Yeni doğan bebeğin hangisi gelişmeye örnektir?", ["Zamanla emeklemeye başlaması", "Kilo alması", "Boyunun uzaması", "Hücre sayısının artması"], "Yeni bir görevi yapabilir hale gelmek gelişmedir."),
        K(2, "Aynı türün bireyleri arasında görülen farklılıklara ne denir?", ["varyasyon", "çeşitlilik", "tür içi çeşitlilik"], "Buna varyasyon denir."),
        S(2, "Öglena için hangisi doğrudur?", ["Işıkta fotosentez yapar, ışık yoksa hazır besin alır", "Sadece hazır besin alır", "Sadece fotosentez yapar", "Prokaryottur"], "Öglena hem ototrof hem heterotrof beslenebilen ökaryot bir canlıdır."),
        S(3, "Hangisi adaptasyon için yanlıştır?", ["Kalıtsal olmayan, sonradan kazanılan özelliklerdir", "Hayatta kalma ve üreme şansını artırır", "Ördeğin perdeli ayağı örnektir", "Yaşanan çevreye uyumla ilgilidir"], "Adaptasyon kalıtsaldır."),
        S(3, "Ayşe: “Virüs ürüyor, öyleyse kesin canlıdır.” Buna en uygun cevap hangisi?", ["Virüs hücre yapısında olmadığı için canlılık tanımına tam uymaz", "Virüs ökaryot bir hücredir", "Virüsün kalıtımla hiçbir ilgisi yoktur", "Virüs ototroftur"], "Canlıların ortak özelliklerinden hücresel yapı virüslerde yoktur; bu yüzden tartışmalıdır.")
      ],
      acik: [
        A("Anabolizma ve katabolizmayı birer örnekle karşılaştırınız.", ["Anabolizma: küçük moleküllerden büyük molekül yapımı", "Anabolizmaya doğru örnek (amino asit → protein)", "Katabolizma: büyük molekülün küçüklere ayrılması", "Katabolizmaya doğru örnek (glikozun parçalanması)"]),
        A("Sıcak bir günde spor yapan insanda homeostazinin nasıl sağlandığını açıklayınız.", ["Homeostazi = iç dengenin korunması", "Terleme ile vücut sıcaklığı normal seviyede tutulur", "Su miktarının ve asit-baz dengesinin de korunması gerekir"])
      ]
    },
    {
      id: "b5", ad: "İnorganik Moleküller: Su ve Mineraller", sayfa: "44-53",
      anlatim: `
<p>Su, mineraller ve tuzlar <b>inorganik</b> moleküllerdir. Genellikle karbon içermezler.</p>
<h3>Suyun yapısı</h3>
<p>Bir oksijen ve iki hidrojenden oluşur. Oksijen elektronu kendine daha çok çektiği için molekülün bir ucu eksi, diğer ucu artı gibidir: su <b>polar</b>dır.</p>
<svg viewBox="0 0 200 120" class="sekil" role="img" aria-label="Su molekülü: bir oksijen, iki hidrojen"><line x1="100" y1="45" x2="55" y2="85"/><line x1="100" y1="45" x2="145" y2="85"/><circle cx="100" cy="45" r="30" class="o"/><circle cx="55" cy="85" r="18" class="h"/><circle cx="145" cy="85" r="18" class="h"/><text x="100" y="50">O (−)</text><text x="55" y="90">H (+)</text><text x="145" y="90">H (+)</text></svg>
<h3>Suyun özellikleri</h3>
<ul><li><b>Kohezyon:</b> Su–su çekimi (damla oluşması)</li><li><b>Adezyon:</b> Suyun başka moleküle tutunması (cama yapışma)</li><li>İkisi birlikte suyun bitkide köklerden yukarı taşınmasını sağlar</li><li><b>Yüzey gerilimi:</b> Bazı böcekler su üstünde yürür</li><li><b>İyi çözücüdür:</b> Besin ve atık taşır</li><li><b>Isı kapasitesi yüksektir:</b> Ani sıcaklık değişimine karşı korur</li><li>Buz sudan az yoğundur, üstte kalır; alttaki canlılar korunur</li></ul>
<h3>Mineraller</h3>
<p>Canlılar minerali <b>üretemez</b>, dışarıdan alır (bitki topraktan, hayvan besin ve sudan). Kemik, kas, sinir, su dengesi, hormon ve enzim yapısı ve bağışıklıkta görevlidir.</p>`,
      basit: `<p>Su molekülünü küçük bir <b>mıknatıs</b> gibi düşün: bir ucu artı, bir ucu eksi. Bu yüzden su molekülleri el ele tutuşur (kohezyon), cama da tutunur (adezyon), tuz gibi maddeleri çekip dağıtır (çözer).</p>`,
      maddeler: ["Suyun polar olduğunu ve nedenini söyledim", "Adezyon ve kohezyonu örnekle ayırdım", "Isı kapasitesinin canlıya yararını anlattım", "Buzun neden üstte kaldığını ve yararını söyledim", "Minerallerin dışarıdan alındığını ve görevlerini söyledim"],
      sorular: [
        S(1, "Su moleküllerinin birbirini çekmesine ne denir?", ["Kohezyon", "Adezyon", "Çözücülük", "Hidroliz"], "Aynı tür moleküller arası çekim kohezyondur."),
        S(1, "Mineraller için hangisi doğrudur?", ["Canlı tarafından üretilemez, dışarıdan alınır", "Organik moleküllerdir", "İnsan vücudunda bol bol üretilir", "Hiçbir görevleri yoktur"], "Mineraller inorganiktir ve dışarıdan alınır."),
        K(1, "Suyun cam yüzeyine tutunması hangi özelliktir?", ["adezyon"], "Farklı moleküller arası çekim adezyondur."),
        S(2, "Bazı böceklerin su üzerinde batmadan yürümesi en çok neyle ilgilidir?", ["Kohezyondan doğan yüzey gerilimi", "Suyun ısı kapasitesi", "Suyun çözücülüğü", "Buzun yoğunluğu"], "Su molekülleri birbirini güçlü çektiği için yüzey ince bir zar gibi davranır."),
        S(2, "Kışın gölün altındaki canlıların yaşayabilmesinin nedeni nedir?", ["Buzun sudan az yoğun olup yüzeyde kalması", "Buzun dibe çökmesi", "Suyun polar olmaması", "Suyun hiç donmaması"], "Üstteki buz tabakası alttaki suyu soğuk havadan korur."),
        K(2, "Elektronu kendine daha fazla çeken, suyun eksi yüklü tarafındaki atom hangisidir?", ["oksijen", "o"], "Oksijenin elektron çekme gücü daha fazladır."),
        S(3, "Deniz kıyısında gece-gündüz sıcaklık farkının az olması suyun hangi özelliğiyle ilgilidir?", ["Isı kapasitesinin yüksek olması", "Adezyon", "Çözücülük", "Yüzey gerilimi"], "Su geç ısınır, geç soğur."),
        S(3, "İnce bir boruda suyun yukarı tırmanmasını hangisi birlikte açıklar?", ["Adezyon ve kohezyon", "Hidroliz ve dehidrasyon", "Denatürasyon ve renatürasyon", "Yalnızca yoğunluk"], "Su boru çeperine tutunur (adezyon) ve arkasındaki molekülleri çeker (kohezyon).")
      ],
      acik: [
        A("Suyun canlılık için önemli üç özelliğini ve her birinin yararını açıklayınız.", ["Birinci özellik ve yararı", "İkinci özellik ve yararı", "Üçüncü özellik ve yararı"]),
        A("Suyun köklerden yapraklara taşınmasında adezyon ve kohezyonun görevini açıklayınız.", ["Kohezyon: su molekülleri birbirine tutunur, sütun kopmaz", "Adezyon: su, iletim borusunun çeperine tutunur", "İkisi birlikte suyun yukarı taşınmasını sağlar"])
      ]
    },
    {
      id: "b6", ad: "Organik Moleküller", sayfa: "54-73",
      anlatim: `
<p>Karbon temelli büyük moleküllerdir. Küçük birim <b>monomer</b>, birleşince <b>polimer</b>.</p>
<p><b>Dehidrasyon:</b> birleşme, su çıkar. <b>Hidroliz:</b> ayrılma, su kullanılır.</p>
<h3>Karbohidratlar (C, H, O)</h3>
<table><tr><th>Grup</th><th>Örnek</th></tr>
<tr><td>Monosakkarit</td><td>Riboz (RNA), deoksiriboz (DNA), glikoz, fruktoz, galaktoz</td></tr>
<tr><td>Disakkarit</td><td>Maltoz = glikoz+glikoz · Sükroz = glikoz+fruktoz · Laktoz = glikoz+galaktoz</td></tr>
<tr><td>Depo polisakkarit</td><td>Nişasta (bitki), glikojen (hayvan, bazı mantarlar; karaciğer ve kas)</td></tr>
<tr><td>Yapısal polisakkarit</td><td>Selüloz (bitki hücre duvarı), kitin (mantar duvarı, böcek dış iskeleti)</td></tr></table>
<h3>Lipitler</h3>
<p>Suda az çözünür, enerjisi yüksektir, <b>polimer değildir</b>.</p>
<ul><li><b>Yağ asidi:</b> doymuş (çift bağ yok, tereyağı gibi katı) / doymamış (çift bağ var, zeytinyağı gibi sıvı)</li><li><b>Trigliserit:</b> gliserol + 3 yağ asidi; enerji deposu, yalıtım</li><li><b>Fosfolipit:</b> gliserol + 2 yağ asidi + fosfat; hücre zarı</li><li><b>Steroit:</b> dört halkalı; kolesterol, D vitamini, bazı hormonlar, safra asitleri</li></ul>
<h3>Proteinler</h3>
<p>Monomeri <b>amino asit</b>; aralarında <b>peptit bağı</b>. Yapı, taşıma, savunma (antikor), hormon, hareket görevleri vardır. Yüksek sıcaklık ve pH değişimi şeklini bozar (<b>denatürasyon</b>); bazen geri döner (<b>renatürasyon</b>).</p>
<h3>Enzimler</h3>
<p>Aktivasyon enerjisini düşürüp tepkimeyi hızlandırır. Substrat <b>aktif bölgeye</b> bağlanır. Genellikle protein yapılıdır ve substrata özgüdür. Protein kısmı <b>apoenzim</b>; organik yardımcı <b>koenzim</b>; yardımcıyla birlikte aktif hali <b>holoenzim</b>.</p>
<p>Hızı etkileyenler: su, sıcaklık, pH, enzim ve substrat miktarı, yüzey alanı, aktivatör ve inhibitör.</p>
<h3>Nükleik asitler</h3>
<p>Monomeri <b>nükleotit</b>: fosfat + 5 karbonlu şeker + azotlu baz.</p>
<table><tr><th></th><th>DNA</th><th>RNA</th></tr><tr><td>Şeker</td><td>Deoksiriboz</td><td>Riboz</td></tr><tr><td>Bazlar</td><td>A T G C</td><td>A U G C</td></tr><tr><td>İplik</td><td>Çift</td><td>Tek</td></tr></table>
<p>DNA'da A=T (2 hidrojen bağı), G≡C (3 hidrojen bağı).</p>
<h3>Vitaminler</h3>
<p>Enerji vermez, sindirilmez, düzenleyicidir. <b>Yağda çözünen:</b> A, D, E, K. <b>Suda çözünen:</b> B ve C.</p>`,
      basit: `<p><b>Lego</b> düşün: tek parça monomer, parçalardan yapılan uzun model polimer. Parça takarken “bir damla su” çıkar (dehidrasyon), sökerken su harcanır (hidroliz).</p>
<p><b>Enzim</b> de kapının anahtarı gibidir: her anahtar kendi kilidini açar, iş bitince anahtar aynen kalır.</p>`,
      maddeler: ["Monomer, polimer, dehidrasyon ve hidrolizi anlattım", "Karbohidrat çeşitlerine örnek verdim", "Lipit çeşitlerini ve polimer olmadığını söyledim", "Protein yapı taşını ve denatürasyonu anlattım", "Enzimin nasıl çalıştığını ve neyden etkilendiğini anlattım", "DNA ile RNA farklarını söyledim", "Yağda ve suda çözünen vitaminleri saydım"],
      sorular: [
        S(1, "Proteinlerin yapı taşı hangisidir?", ["Amino asit", "Nükleotit", "Glikoz", "Yağ asidi"], "Proteinler amino asitlerden oluşur."),
        S(1, "Hangisi yağda çözünen vitamindir?", ["A vitamini", "C vitamini", "B vitamini", "Hiçbiri"], "A, D, E, K yağda; B ve C suda çözünür."),
        S(1, "Hayvanlarda glikozun depo biçimi hangisidir?", ["Glikojen", "Nişasta", "Selüloz", "Kitin"], "Hayvanda glikojen, bitkide nişasta depolanır."),
        K(1, "DNA'da bulunup RNA'da bulunmayan baz hangisidir?", ["timin", "t"], "DNA'da timin, RNA'da onun yerine urasil vardır."),
        S(2, "Sükrozun yapı taşları hangileridir?", ["Glikoz + fruktoz", "Glikoz + glikoz", "Glikoz + galaktoz", "Fruktoz + galaktoz"], "Sükroz çay şekeridir: glikoz + fruktoz."),
        S(2, "Hangisi polimer yapılı değildir?", ["Trigliserit", "Nişasta", "Protein", "DNA"], "Lipitler polimer oluşturmaz."),
        K(2, "İki amino asit arasında kurulan bağın adı nedir?", ["peptit", "peptit bağı"], "Peptit bağı kurulurken su çıkar."),
        S(2, "Enzim için hangisi doğrudur?", ["Aktivasyon enerjisini düşürür", "Aktivasyon enerjisini artırır", "Tepkimede tükenip yok olur", "Her substrata etki eder"], "Enzim hızlandırır, tepkime sonunda değişmeden kalır ve özgüdür."),
        S(3, "Bir DNA molekülünde 30 adenin ve 20 guanin var. Toplam hidrojen bağı sayısı kaçtır?", ["120", "100", "50", "130"], "A-T: 30 × 2 = 60. G-C: 20 × 3 = 60. Toplam 120."),
        S(3, "Çift zincirli DNA'da 200 nükleotit var, 60'ı adenin. Sitozin sayısı kaçtır?", ["40", "60", "140", "80"], "A = T = 60, ikisi 120. Kalan 80 G ve C'ye eşit bölünür: C = 40."),
        S(3, "Substrat bol, enzim miktarı sabit. Substrat daha da artırılırsa hız bir süre sonra ne olur?", ["En yüksek değerde sabit kalır", "Sonsuza kadar artar", "Hemen sıfırlanır", "Yarıya iner"], "Aktif bölgelerin hepsi dolunca (doygunluk) hız artmaz."),
        S(3, "Laktoz intoleransı olan birinde sorun nedir?", ["Laktozu parçalayan enzim yeterince üretilemiyor", "Sükroz sindirilemiyor", "Selüloz fazla sindiriliyor", "Glikojen depolanamıyor"], "Sindirilemeyen laktozu bağırsak bakterileri kullanır ve rahatsızlık olur.")
      ],
      acik: [
        A("Dehidrasyon ve hidroliz tepkimelerini karşılaştırınız, birer örnek veriniz.", ["Dehidrasyon: monomerler birleşir, su çıkar", "Dehidrasyona örnek (peptit bağı, nişasta oluşumu)", "Hidroliz: su kullanılarak parçalanır", "Hidrolize örnek (sindirim)"]),
        A("DNA ve RNA'yı yapı ve görev bakımından karşılaştırınız.", ["Şeker farkı: deoksiriboz / riboz", "Baz farkı: timin / urasil", "Çift iplik / tek iplik", "DNA bilgiyi saklar ve aktarır; RNA protein sentezinde görevlidir"]),
        A("Nişasta, glikojen ve selülozun benzer ve farklı yönlerini yazınız.", ["Üçü de glikozdan oluşan polisakkarittir", "Nişasta bitkide depo", "Glikojen hayvanda ve bazı mantarlarda depo", "Selüloz bitki hücre duvarında yapısal; insan sindiremez"])
      ]
    },
    {
      id: "b7", ad: "Besinlerde Organik Molekül Ayıraçları", sayfa: "74-78",
      anlatim: `
<p><b>Ayıraç</b>, aradığın molekülle karşılaşınca <b>renk değiştiren</b> maddedir.</p>
<table><tr><th>Aranan</th><th>Ayıraç</th><th>Renk</th></tr>
<tr><td>Nişasta</td><td>İyot (Lugol)</td><td>Mavi-mor</td></tr>
<tr><td>Glikojen</td><td>İyot (Lugol)</td><td>Kahverengi-kırmızı</td></tr>
<tr><td>Selüloz</td><td>İyotlu çinko klorür</td><td>Açık mavi veya yeşil</td></tr>
<tr><td>Glikoz, fruktoz</td><td>Benedict</td><td>Kiremit kırmızısı</td></tr>
<tr><td>Glikoz, fruktoz</td><td>Fehling</td><td>Kiremit kırmızısı veya turuncu</td></tr>
<tr><td>Amino asit</td><td>Ninhidrin</td><td>Sarı veya mor</td></tr>
<tr><td>Protein</td><td>Biüret</td><td>Açık mavi veya mor</td></tr>
<tr><td>Protein</td><td>Nitrik asit</td><td>Sarı</td></tr>
<tr><td>Yağ</td><td>Sudan III / IV</td><td>Kırmızı veya turuncu</td></tr></table>`,
      basit: `<p>Ayıraç bir <b>dedektör</b> gibidir. Aradığını bulunca “renk alarmı” verir. Patatese iyot damlatırsan mavi-mor olur: içinde nişasta var demektir.</p>`,
      maddeler: ["Ayıracın ne olduğunu söyledim", "Nişasta ve glikojen testini renkleriyle söyledim", "Glikoz için Benedict ya da Fehling'i söyledim", "Protein ve yağ ayıracını söyledim"],
      sorular: [
        S(1, "Nişasta hangi ayıraçla mavi-mor renk verir?", ["İyot (Lugol)", "Benedict", "Biüret", "Sudan III"], "İyot nişastayla mavi-mor renk verir."),
        S(1, "Yağ aramak için hangisi kullanılır?", ["Sudan III", "Lugol", "Benedict", "Ninhidrin"], "Sudan III yağlarla kırmızı-turuncu renk verir."),
        K(1, "Proteinler için yaygın kullanılan ve açık mavi-mor renk veren ayıracın adı nedir?", ["biüret", "biuret", "biüret reaktifi"], "Biüret testi protein aramada yaygındır."),
        S(2, "Glikoz içeren sıvıya Benedict çözeltisi eklenirse hangi renk beklenir?", ["Kiremit kırmızısı", "Mavi-mor", "Sarı-yeşil", "Siyah"], "Benedict glikoz ve fruktozla kiremit kırmızısı renk verir."),
        S(2, "İyot damlatılan karaciğer özütünde kahverengi-kırmızı renk oluşuyor. Ne vardır?", ["Glikojen", "Nişasta", "Selüloz", "Yağ"], "İyot glikojenle kahverengi-kırmızı, nişastayla mavi-mor renk verir."),
        S(3, "Bir sıvı iyotla renk vermiyor, Biüret ile mor oluyor. En doğru yorum hangisi?", ["Protein var; nişasta saptanmadı", "Nişasta var, protein yok", "Kesinlikle yağ var", "Hiç organik molekül yok"], "Biüret olumlu: protein. İyot olumsuz: nişasta saptanmadı."),
        S(3, "Bir öğrenci sütte yağ olup olmadığını deniyor. Kullanacağı ayıraç ve beklenen renk hangisi?", ["Sudan III – kırmızı/turuncu", "Lugol – mavi-mor", "Benedict – kiremit kırmızısı", "Nitrik asit – sarı"], "Yağ için Sudan III ya da IV kullanılır.")
      ],
      acik: [
        A("Ekmekte nişasta ve protein olup olmadığını nasıl sınarsınız? Beklediğiniz renkleri yazınız.", ["Nişasta için iyot (Lugol) damlatmak", "Mavi-mor renk beklemek", "Protein için Biüret kullanmak", "Açık mavi veya mor renk beklemek"])
      ]
    },
    {
      id: "b8", ad: "pH ve Sıcaklığın Enzime Etkisi", sayfa: "79-83",
      anlatim: `
<p>Her enzimin en hızlı çalıştığı bir sıcaklık ve pH vardır: <b>optimum</b> değer.</p>
<h3>Sıcaklık</h3>
<ul><li>Düşük sıcaklık enzimi <b>bozmaz, yavaşlatır</b>.</li><li>İnsandaki birçok enzimin optimumu 35-40 °C'dir.</li><li>Yüksek sıcaklık yapıyı bozar (denatürasyon).</li></ul>
<svg viewBox="0 0 220 120" class="sekil" role="img" aria-label="Sıcaklık arttıkça hız artar, optimumdan sonra hızla düşer"><path d="M15 105 H210 M15 105 V10" class="eksen"/><path d="M20 100 C80 95 105 20 130 20 C150 20 160 95 185 103" class="egri"/><text x="130" y="14">optimum</text><text x="185" y="117">sıcaklık</text><text x="35" y="14">hız</text></svg>
<h3>pH</h3>
<p>Pepsin midede, asidik ortamda çalışır. Tripsin ince bağırsakta, bazik ortamda çalışır.</p>
<h3>Deney: katalaz</h3>
<p>Katalaz, hidrojen peroksidi <b>su ve oksijene</b> ayırır. Maya katalaz kaynağıdır. Çıkan oksijen kabarcıkları sayılır. Sıcaklık ya da pH değiştirilir (bağımsız), kabarcık sayısı ölçülür (bağımlı), miktarlar sabit tutulur.</p>`,
      basit: `<p>Hamuru düşün: soğukta çok yavaş kabarır, ılık yerde güzel kabarır, fırın sıcağında ise mayanın enzimleri bozulur. Buzlukta yiyeceklerin geç bozulması da enzimlerin yavaşlamasındandır.</p>`,
      maddeler: ["Optimum değeri açıkladım", "Soğuk ile aşırı sıcağın etkisini ayırdım", "Pepsin ve tripsin örneğini verdim", "Katalaz deneyinde değişkenleri söyledim"],
      sorular: [
        S(1, "Düşük sıcaklık enzimi nasıl etkiler?", ["Bozmaz, yavaşlatır", "Kalıcı olarak bozar", "En hızlı hale getirir", "Proteini yağa çevirir"], "Soğukta moleküller yavaş hareket eder; enzimle substrat seyrek buluşur."),
        K(1, "Enzimin en hızlı çalıştığı sıcaklığa ne sıcaklık denir?", ["optimum", "optimum sıcaklık"], "Buna optimum sıcaklık denir."),
        S(2, "Pepsin en iyi nerede ve nasıl ortamda çalışır?", ["Midede, asidik", "İnce bağırsakta, bazik", "Ağızda, bazik", "Kanda, nötr"], "Pepsin mide enzimidir ve düşük pH'ta çalışır."),
        S(2, "Katalaz hidrojen peroksidi neye ayırır?", ["Su ve oksijen", "Glikoz ve fruktoz", "Amino asitler", "Karbondioksit ve alkol"], "Kabarcıklar açığa çıkan oksijendir."),
        S(3, "Aynı miktarda maya ve H₂O₂ konan tüpler 5, 37 ve 80 °C'de tutuluyor. En çok kabarcık hangisinde beklenir?", ["37 °C", "5 °C", "80 °C", "Hepsinde eşit"], "5 °C'de yavaşlar, 80 °C'de enzim bozulur; 37 °C uygundur."),
        S(3, "-4 °C'de bekletilen ve 70 °C'de bekletilen enzim tüpleri sonra oda sıcaklığına alınıyor. Hangisinde etkinlik geri gelmesi beklenir?", ["-4 °C'deki", "70 °C'deki", "İkisinde de gelmez", "Yalnız 70 °C'deki daha hızlı olur"], "Soğuk bozmaz; yüksek sıcaklık yapıyı bozar.")
      ],
      acik: [
        A("Yüksek ateşin vücuttaki metabolik olayları neden aksatabileceğini enzimlerle açıklayınız.", ["Birçok enzimin optimum sıcaklığı 35-40 °C'dir", "40 °C üstünde enzimlerin üç boyutlu yapısı bozulmaya başlar", "Aktif bölge bozulunca substrat bağlanamaz, tepkimeler yavaşlar"]),
        A("pH'ın katalaz etkinliğine etkisini gösteren deney tasarlayınız.", ["Farklı pH değerlerinde tüpler hazırlamak", "Maya, H₂O₂ miktarı ve sıcaklık sabit", "Bağımsız değişken: pH", "Bağımlı değişken: kabarcık (oksijen) miktarı"])
      ]
    }
  ];

  window.DERSLER = window.DERSLER || [];
  window.DERSLER.push({ id: "biyoloji", ad: "Biyoloji", uniteler: [{ id: "bio-t1", ad: "1. Tema: Yaşam", konular }] });
})();
