// Konu anlatımlarına "Biraz daha detay" bölümü ekler (matematik, edebiyat, din, tarih, İngilizce, coğrafya 1. tema).
// Bütün ders dosyalarından sonra, app.js'ten önce yüklenir.
(function () {
  const DETAY = {

    // ---------- MATEMATİK ----------
    m1: `<p><b>a⁰ neden 1?</b> Üs kurallarıyla da görebiliriz: 5³ / 5³ bir sayının kendisine bölümüdür, yani 1'dir. Aynı işlem üsleri çıkararak 5⁰ olur. Demek ki 5⁰ = 1. 0'a bölme yapılamadığı için bu gerekçe a = 0 için işlemez.</p>
<p><b>Parantez tuzağına dikkat:</b> İşlem sırasında üs, eksi işaretinden ve çarpmadan önce gelir. 2·3² = 2·9 = 18'dir ama (2·3)² = 36'dır. Aynı şekilde −2⁴ = −16, (−2)⁴ = 16.</p>
<p><b>Çözümlü örnek:</b> (−1/2)⁻³ kaçtır? Önce ters çevir: (−2)³. Üs tek olduğu için sonuç negatiftir: −8. Burada eksi üs sayıyı ters çevirdi, sonucun eksi olması ise tabanın eksi ve üssün tek olmasından geldi. Bu iki etkiyi ayrı ayrı düşün.</p>
<p><b>Sıralama ipucu:</b> Taban 1'den büyükse üs büyüdükçe sayı büyür (2³ &lt; 2⁵). Taban 0 ile 1 arasındaysa tam tersine küçülür: (1/2)⁵ &lt; (1/2)³, çünkü 1/32, 1/8'den küçüktür.</p>`,

    m2: `<p><b>Kuralları ezberlemeden kontrol et:</b> Küçük sayılarla dene. “2³ + 2³ = 2⁶ mı?” diye merak edersen hesapla: 8 + 8 = 16 = 2⁴. Demek ki yanlış.</p>
<p><b>Ortak çarpan alma, üsler farklıyken:</b> 3⁷ + 3⁵ ifadesinde terimler aynı değildir ama küçük üslü olanı dışarı alabilirsin: 3⁵·(3² + 1) = 10·3⁵.</p>
<p><b>Çözümlü örnek:</b> Bir bakteri sayısı her saat 2 katına çıkıyor. Başta 2⁵ bakteri varsa 7 saat sonra 2⁵·2⁷ = 2¹² = 4096 bakteri olur. “Kaç katına çıktı?” sorusunun cevabı ise 2⁷ = 128'dir.</p>
<p><b>Bilimsel gösterimde toplama:</b> Önce 10'un üslerini eşitle. 3·10⁵ + 4·10⁴ = 3·10⁵ + 0,4·10⁵ = 3,4·10⁵. Katsayıları üsler farklıyken doğrudan toplamak (7·10⁹ demek) sık yapılan bir hatadır. Negatif üste de dikkat: 10⁻³, 10⁻⁵'ten büyüktür.</p>`,

    m3: `<p><b>Kesirli üs neden kök demek?</b> (x^(1/2))² ifadesinde üsler çarpılır ve x¹ kalır. Karesi x olan pozitif sayı √x olduğuna göre x^(1/2) = √x olmalıdır. Aynı mantıkla x^(1/3)'ün küpü x'tir.</p>
<p><b>Çözümlü örnek:</b> √48 + √27 − √12. Her sayıda tam kare çarpan ara: √48 = 4√3, √27 = 3√3, √12 = 2√3. Sonuç (4 + 3 − 2)√3 = 5√3. Farklı görünen kökler sadeleşince “aynı kök” olabilir; “toplanmaz” demeden önce mutlaka dışarı çıkarmayı dene.</p>
<p><b>Neden √((−5)²) = −5 değil?</b> Önce içeri hesaplanır: 25. Karekök sembolü ise negatif olmayan sonucu verir. Bu yüzden √(x²) = |x| yazılır. x = −5 için |x| = 5 olur.</p>
<p><b>Karıştırma:</b> x² = 16 denkleminin iki çözümü vardır (4 ve −4), ama √16 yalnızca 4'tür.</p>`,

    m4: `<p><b>Eşlenik neden işe yarar?</b> İki kare farkı özdeşliği sayesinde: (x − y)(x + y) = x² − y². x yerine √a, y yerine √b koyunca kareler kökleri yok eder. Aynı işaretle çarpsaydın ortada 2√(ab) kalır, paydadan kök gitmezdi.</p>
<p><b>Çözümlü örnek:</b> 6/(3 − √3). Pay ve paydayı 3 + √3 ile çarp. Payda 9 − 3 = 6 olur, pay 6(3 + √3). Sadeleşince 3 + √3 kalır.</p>
<p><b>Karşılaştırmanın kısa yolu:</b> Karekökte katsayıyı içeri al. 3√2 = √18 ve 2√5 = √20 olduğundan 2√5 daha büyüktür.</p>
<p><b>Yaklaşık değeri kontrol et:</b> Bulduğun sayının karesini al. √5 ≈ 2,2 dedik; 2,2² = 4,84, yani 5'e yakın. Daha hassas istersen 2,23² = 4,97 ve 2,24² = 5,02 ile aralığı daraltabilirsin. Soruda √2 ≈ 1,4 ve √3 ≈ 1,7 gibi değerler verilirse onları, paydayı rasyonel yaptıktan sonra kullanmak hesabı kolaylaştırır.</p>`,

    m5: `<p><b>Devirli ondalıklar da rasyoneldir:</b> 0,333… = 1/3. Ondalık yazımı biten ya da belli bir düzenle tekrar eden sayılar rasyoneldir. √2 = 1,41421… gibi hiç bitmeyen ve devretmeyen sayılar irrasyoneldir.</p>
<p><b>Alt küme sayma mantığı:</b> Boş küme her kümenin alt kümesidir, her küme kendisinin de alt kümesidir. {a, b} kümesinin alt kümeleri: ∅, {a}, {b}, {a, b}.</p>
<p><b>Çözümlü problem:</b> 30 kişilik sınıfta 18 kişi futbol, 15 kişi voleybol oynuyor, 7 kişi ikisini de oynuyor. En az birini oynayan: 18 + 15 − 7 = 26. Hiçbirini oynamayan: 30 − 26 = 4. Yalnız futbol oynayan: 18 − 7 = 11.</p>
<p>Bu tür sorularda iki daireli şema çizip önce <b>ortadaki (kesişim)</b> bölümü doldur, sonra kenarları çıkararak bul. En sık hata, 18'i “yalnız futbol” sanmaktır.</p>`,

    m6: `<p><b>Aralıkta kaç tam sayı var?</b> (−3, 4] aralığındaki tam sayılar −2, −1, 0, 1, 2, 3, 4'tür: 7 tane. −3 alınmaz çünkü o uçta parantez normaldir. Gerçek sayı olarak ise aralıkta sonsuz eleman vardır.</p>
<p><b>Kesişim boş ya da tek elemanlı olabilir:</b> [1, 3) ∩ [3, 5] = ∅, çünkü 3 birinci kümede yoktur. Ama [1, 3] ∩ [3, 5] = {3} olur. Uçlar çakışınca iki kümede de dâhil mi diye tek tek bak.</p>
<p><b>Çözümlü örnek:</b> 1 &lt; 2x − 3 ≤ 7 eşitsizliğini çöz. Her tarafa 3 ekle: 4 &lt; 2x ≤ 10. 2'ye böl: 2 &lt; x ≤ 5. Çözüm (2, 5]. Pozitif sayıya böldüğümüz için yön değişmedi.</p>
<p><b>Günlük hayat:</b> “İndirim 100 TL ve üzeri alışverişte” demek [100, ∞) aralığıdır; “18 yaşından küçükler” ise yaş için [0, 18) aralığıdır.</p>`,

    m7: `<p><b>Formül nereden geliyor?</b> |x − a| ≤ b, “x ile a arasındaki uzaklık en fazla b” demektir. a'dan sola b birim gidince a − b, sağa gidince a + b bulunur. Cebirle: −b ≤ x − a ≤ b, her tarafa a ekle: a − b ≤ x ≤ a + b.</p>
<p><b>Katsayı varsa önce sadeleştir:</b> |2x − 6| ≤ 8 için içeriyi 2|x − 3| diye yaz. |x − 3| ≤ 4 olur, çözüm [−1, 7]. Merkez 6 değil 3'tür.</p>
<p><b>Özel durumlar:</b> |x − 4| ≤ 0 yalnız x = 4 için doğrudur. |x| ≥ −1 ise her gerçek sayı için doğrudur, çünkü mutlak değer zaten negatif olamaz.</p>
<p><b>Çözümlü örnek:</b> Bir paketin ağırlığı 500 g olmalı, en fazla 5 g sapma kabul ediliyor. |x − 500| ≤ 5, yani [495, 505]. 494 g'lık paket: |494 − 500| = 6 &gt; 5, kabul edilmez.</p>`,

    m8: `<p><b>Negatifle çarpınca yön neden döner?</b> Sayı doğrusunda 2, 5'in solundadır. İkisini −1 ile çarpınca 0'a göre yansırlar: −2 ve −5. Artık −5 solda, yani daha küçüktür. Bu yüzden 2 &lt; 5 iken −2 &gt; −5.</p>
<p><b>Eşitsizlikleri toplamak:</b> 1 &lt; x &lt; 3 ve 2 &lt; y &lt; 6 ise x + y için taraf tarafa topla: 3 &lt; x + y &lt; 9. Çıkarırken doğrudan çıkarma! Önce y'yi −1 ile çarp: −6 &lt; −y &lt; −2. Sonra topla: −5 &lt; x − y &lt; 1.</p>
<p><b>Arada sonsuz sayı:</b> 0 ile 1 arasında 1/2, onunla 0 arasında 1/4, sonra 1/8… Bu hiç bitmez. Bu yüzden bir rasyonel sayıdan “hemen sonra gelen” rasyonel sayı yoktur. Tam sayılarda ise vardır: 3'ten sonra 4 gelir.</p>`,

    m9: `<p><b>“p ⇒ q” ne zaman yanlış?</b> Yalnız p doğru, q yanlışken. “Ödevini bitirirsen dışarı çıkabilirsin” sözü, ödev bittiği hâlde çıkmana izin verilmezse bozulmuş olur.</p>
<p><b>Tersi her zaman doğru değil:</b> “x = 2 ⇒ x² = 4” doğrudur. Ama “x² = 4 ⇒ x = 2” yanlıştır, çünkü x = −2 karşıt örnektir. İki yön de doğruysa ancak o zaman ⇔ kullanılır.</p>
<p><b>Niceleyici doğruluğunu sınamak:</b> ∀ ile başlayan önermeyi çürütmek için tek uymayan örnek, ∃ ile başlayanı doğrulamak için tek uyan örnek yeter. Örnek: ∀x ∈ ℝ, x² ≥ x yanlıştır (x = 1/2 için 1/4 &lt; 1/2).</p>
<p><b>İspatta dikkat:</b> Birkaç sayıyı denemek (4² = 16, 6² = 36) ispat değildir. Harfle (x = 2a) yazınca bütün çift sayıları aynı anda göstermiş olursun.</p>`,

    m10: `<p><b>Özdeşliği sınamak:</b> Rastgele sayı koy. (a + b)² = a² + b² sanıyorsan a = 2, b = 3 dene: sol taraf 25, sağ taraf 13. Tutmuyor. Bir sayının tutması özdeşliği kanıtlamaz ama tutmaması yanlış olduğunu gösterir.</p>
<p><b>Önce ortak çarpan:</b> Çarpanlara ayırırken ilk iş ortak çarpana bak. 3x² − 27 = 3(x² − 9) = 3(x − 3)(x + 3).</p>
<p><b>Çözümlü örnek:</b> x − y = 3 ve x² − y² = 21 ise x + y kaç? x² − y² = (x − y)(x + y), yani 21 = 3·(x + y), x + y = 7. Buradan x = 5, y = 2 bulunur.</p>
<p><b>Bir başka kalıp:</b> x + 1/x = 5 ise x² + 1/x² = ? İki tarafın karesini al: x² + 2 + 1/x² = 25. Ortadaki 2, x ile 1/x sadeleştiği için sabit çıkar. Cevap 23.</p>`,

    // ---------- TÜRK DİLİ VE EDEBİYATI ----------
    e1: `<p><b>Sanatı zanaattan ayırmak:</b> Sade bir sandalye yapmak daha çok ihtiyacı karşılar; bu zanaattır. Bir heykelin asıl amacı ise güzellik ve duygu uyandırmaktır. İkisi birleşebilir de: işlemeli bir ahşap kapı hem işe yarar hem estetiktir.</p>
<p><b>Edebiyat neden özel?</b> Resim tek bir anı gösterir; edebiyat ise geçmişi, geleceği, bir insanın içinden geçenleri anlatabilir. Okur görüntüyü kendi zihninde kurar, bu yüzden aynı roman kahramanını herkes farklı hayal eder.</p>
<p><b>Soru çözme ipucu:</b> Bir eserin grubunu bulurken “konusu ne?” diye değil “malzemesi ne, neyle algılanıyor?” diye sor. Savaşı anlatan bir tablo plastik, savaşı anlatan bir marş fonetik, savaşı canlandıran bir oyun ritmik sanattır.</p>
<p><b>İlişki sorularında:</b> Metinde “kahramanın korkuları, iç çatışması” öne çıkıyorsa psikoloji, “göç, yoksulluk, mahalle hayatı” öne çıkıyorsa sosyoloji ile bağ kurulur.</p>`,

    e2: `<p><b>Aynı sözcük, iki görev:</b> “Kapıyı kapat.” cümlesinde “kapı” gerçek kapıdır. “Gönül kapımı kapattım.” cümlesinde artık bir nesne değil, duygulara izin vermemek anlatılır. Edebî dil sözcüğü değiştirmez, ona yeni bir görev verir.</p>
<p><b>Kurmaca nasıl kurulur?</b> Yazar gerçek hayattan bir şey alır (bir köy, bir göç), bazı ayrıntıları seçer, bazılarını atar, yeni kişiler ve konuşmalar ekler. Okur anlatılanın kendi içinde tutarlı ve inandırıcı olmasını bekler.</p>
<p><b>Ayırma testi:</b> Bir cümleyi okurken “Bunu kanıtlayabilir miyim?” ve “Başkası farklı hissedebilir mi?” diye sor. “İstanbul iki kıtada yer alır.” kanıtlanır, nesneldir. “İstanbul yorgun bir masal gibidir.” kanıtlanamaz, özneldir.</p>
<p><b>Tuzak:</b> Ölçülü, kafiyeli her metin edebî sayılmaz. Bilgi ezberletmek için yazılmış bir kafiyeli metnin amacı yine öğretmektir.</p>`,

    e3: `<p><b>Dört kavramı tek dizede görelim:</b> “Güvercinler terk etti şehrin damlarını.” Güvercin burada <b>sembol</b> (barış) olabilir. Damların boşalması zihinde kurulan <b>imge</b>dir. Okurun aklına savaş, yalnızlık, sessizlik gelmesi <b>çağrışım</b>dır. “Huzur kayboldu.” düşüncesi ise <b>örtük ileti</b>dir.</p>
<p><b>Sembolün iki türü gibi düşün:</b> Bazıları toplumca bilinir (terazi: adalet). Bazıları ise yalnız o metinde anlam kazanır: bir hikâyede sürekli dönen eski saat, geçmişe takılıp kalmayı anlatabilir. İkincisini bağlamdan çıkarırsın.</p>
<p><b>Örtük iletiyi bulma yolu:</b> Önce “Metinde açıkça ne oluyor?” diye sor, sonra “Yazar bunu neden anlattı?” de. Cevabını metindeki bir sözle destekleyemiyorsan, o senin kişisel çağrışımın olabilir; yazarın iletisi sayılmayabilir.</p>`,

    e4: `<p><b>Teşbihten istiareye adım adım:</b> “Yanakların gül gibi kırmızı.” dört öge de var: yanak (benzeyen), gül (benzetilen), kırmızılık (yön), gibi (edat). “Gül yanakların” yine teşbihtir, çünkü iki temel öge duruyor. Yalnız “Güllerin soldu.” dersen ve yanakları kastedersen açık istiare olur.</p>
<p><b>Mecazımürselde ilişki türleri:</b> “Sınıf güldü.” (yer söylenir, insanlar kastedilir), “Evde Sait Faik okuyorum.” (yazar söylenir, eserleri kastedilir), “Bir bardak içtim.” (kap söylenir, içindeki kastedilir).</p>
<p><b>Sık karışan ikili:</b> Hüsnütalilde yazar bir neden <i>uydurur ve güzelleştirir</i>. Tecahülüarifte ise bilmiyormuş gibi <i>sorar ya da şaşırır</i>: “Saçıma kar mı yağdı?” (beyazladığını biliyor). Bu örnekte beyaz saçtan “kar” diye söz edildiği için açık istiare de vardır.</p>`,

    e5: `<p><b>Başlık ve yapı:</b> Şiir boyunca karşıtlık kurulur: bir yanda başka bir kültürün sanat ürünleri, öbür yanda bu toprakların değerleri. Bu karşılaştırma her dörtlükte tekrarlandığı için ana düşünce giderek güçlenir.</p>
<p><b>Ölçü ve uyak nasıl bakılır?</b> Bir dizedeki ünlü harfleri say; hece sayısı ünlü sayısına eşittir (“A-na-do-lu” dört hece). Dize sonlarında tekrar eden seslere bak: aynı görevdeki ek ya da aynı sözcük tekrarlanıyorsa <b>redif</b>, onun önünde kalan ses benzerliği <b>uyak (kafiye)</b>tır. Kitabını açıp bir dörtlükte bunu kendin dene.</p>
<p><b>Dönem bağlantısı:</b> Şair Millî Edebiyat anlayışının etkisiyle sade Türkçe, hece ölçüsü ve memleket konularına yöneldi.</p>
<p><b>Yanlış yorum tuzağı:</b> Şiiri “bütün yabancı sanat kötüdür” diye özetlemek aşırıdır. Vurgu, sanatçının kendi kaynağını görmezden gelmemesidir.</p>`,

    e6: `<p><b>Deneme mi, makale mi, fıkra mı?</b> Aynı konuyu düşün: telefon kullanımı. Makale araştırma ve verilerle bir görüşü kanıtlamaya çalışır. Fıkra (köşe yazısı) güncel bir olayı kısaca yorumlar. Deneme ise “Telefonu elimden bırakamadığım akşamları düşünüyorum…” diye başlar; yazar kendisiyle konuşur, sorular sorar.</p>
<p><b>Ana fikir nasıl bulunur?</b> Metni okuyunca “Yazar bana en çok neyi kabul ettirmek ya da düşündürmek istiyor?” diye sor. Cevap tam bir cümle olmalı. “Kitap” bir konudur; “Kitap insanı yalnızlıktan kurtarır.” bir ana fikirdir.</p>
<p><b>Karışan yollar:</b> Birinin sözünü adını vererek aktarmak <b>tanık gösterme</b>, somut bir durumu anlatmak <b>örneklendirme</b>dir. “Gibi” ile kurulan benzerlik benzetme; iki şeyin farklarını yan yana koymak karşılaştırmadır.</p>`,

    e7: `<p><b>Mülakat, röportaj, anket:</b> Mülakatta odak <i>kişi ve görüşleri</i>dir. Röportajda yazar bir yeri ya da konuyu gezip araştırır, kendi gözlemlerini de katar. Ankette ise aynı sorular çok sayıda kişiye sorulur ve sonuçlar sayılır.</p>
<p><b>İyi bir soru zinciri:</b> “Yazmaya ne zaman başladınız?” → “O yıllarda sizi kimler etkiledi?” → “Bu etki ilk kitabınıza nasıl yansıdı?” Her soru önceki cevaba bağlanırsa konuşma dağılmaz. Hazır soruların olsa da verilen cevaba göre kısa bir ek soru sorabilirsin.</p>
<p><b>Aktarırken dikkat:</b> “Bazen yazmak zor geliyor.” sözünü “Yazar artık yazmak istemiyor.” diye vermek saptırmadır. Alıntıyı olduğu gibi tırnak içinde yaz, kendi yorumunu ayrı tut. Ses kaydı alacaksan önceden izin istemeyi unutma.</p>`,

    e8: `<p><b>Gösterme tekniği:</b> Duygunun adını yazmak yerine belirtisini yaz. “Çok heyecanlıydı.” yerine “Kâğıdı tutan parmakları titriyor, aynı satırı üçüncü kez okuyordu.” Okur heyecanı kendisi bulur.</p>
<p><b>Betimlemenin düzeni:</b> Rastgele atlama. Uzaktan yakına, dıştan içe ya da soldan sağa ilerlersen okur resmi kafasında kurabilir. Bir insanı anlatırken dış görünüş (fiziksel betimleme) ile huy ve davranış (ruhsal betimleme) birlikte verilebilir.</p>
<p><b>Konuşma planı örneği (“Okumanın önemi”):</b> Giriş: merak uyandıran bir soru (“En son hangi kitap aklında kaldı?”). Gelişme: iki-üç neden, her birine bir örnek. Bitiş: ana fikri tek cümleyle tekrar etme. Metni ezberlemek yerine anahtar sözcüklerden bir kart hazırlarsan göz teması kurman kolaylaşır.</p>`,

    // ---------- DİN KÜLTÜRÜ ----------
    d1: `<p><b>Akıl ve irade neden birlikte anılır?</b> Akıl seçenekleri anlamaya ve tartmaya, irade ise birini seçip yapmaya yarar. Örneğin kayıp bir cüzdan bulan kişi onu sahibine vermenin doğru olduğunu aklıyla kavrar, iradesiyle de bunu yapar. Sorumluluk bu yüzden doğar: seçme imkânı olmayan bir varlık hesaba da çekilmez.</p>
<p><b>Halife ne demek, ne demek değil?</b> Yeryüzünün mutlak sahibi olmak demek değildir. İnsanın, kendisine verilen imkânları ölçülü ve adaletli kullanmakla yükümlü olduğunu hatırlatır. Suyu israf etmemek ya da hayvanlara zarar vermemek bu sorumluluğun günlük örnekleridir.</p>
<p><b>Değer herkese aittir:</b> İsra 70 bütün insanoğlunun onurlu kılındığını bildirir; bu yüzden insanı dili, rengi ya da zenginliği için küçümsemek bu anlayışa aykırıdır.</p>`,

    d2: `<p><b>Bilgi yolları birbirini tamamlar:</b> Gözün gökyüzünde ayın hareketini görür (duyu), aklın bu hareketteki düzeni kavrar (akıl). Ölümden sonrasının nasıl olacağı ise gözlemle ya da deneyle bilinemez; İslam'a göre bunu vahiy bildirir.</p>
<p><b>Neden “sağlam” duyu ve akıl denir?</b> Hasta göz rengi yanlış görebilir; öfke ya da ön yargı altındaki akıl yanlış karar verebilir. Bu yüzden bir haberi paylaşmadan önce kaynağına bakmak da doğruyu aramanın parçasıdır.</p>
<p><b>Mükellef olmanın şartları:</b> Akıllı olmak ve ergenlik çağına ulaşmış olmak. Küçük çocuk ya da akıl sağlığı yerinde olmayan kişi dinî emirlerden sorumlu tutulmaz.</p>
<p><b>Rüya neden delil sayılmaz?</b> Bir kişinin gördüğü rüyayı başkası denetleyemez. Bu yüzden “Rüyamda gördüm, sen de uymalısın.” denemez.</p>`,

    d3: `<p><b>İbadette niyet:</b> Aynı davranış niyete göre anlam kazanır. Yaşlı birine yalnız gösteriş için yardım etmek ile Allah'ın (cc) rızasını düşünerek yardım etmek dışarıdan aynı görünür ama değeri aynı değildir. Gösteriş için yapmaya <b>riya</b> denir; samimiyete ise <b>ihlas</b>.</p>
<p><b>Dua ve çaba birlikte:</b> Sınav için dua eden kişiden çalışması da beklenir. İslam'da elinden geleni yapıp sonucu Allah'a (cc) bırakmaya <b>tevekkül</b> denir; hiç çaba göstermeden beklemek tevekkül değildir.</p>
<p><b>Tövbe ve kul hakkı:</b> Başkasının hakkı yenmişse yalnız pişman olmak yetmez; hakkı geri vermek ve helalleşmek gerekir. Örnek: izinsiz alınan eşyayı iade etmek.</p>
<p><b>Neden güzel isimlerle dua?</b> İstenen şeyle uygun ismi anmak anlamı derinleştirir: bağışlanmak isteyen “Ya Gaffar” diyebilir.</p>`,

    d4: `<p><b>Ayetlerin anlatım yöntemi:</b> Bu bölüm insanı çok yakınındaki şeylere baktırır: uyku, eşinin verdiği huzur, konuşulan diller, yağan yağmur. Her gün gördüğümüz için sıradan sandıklarımız, düşünen biri için birer <b>ayet</b> (delil, işaret) olarak sunulur.</p>
<p><b>Yağmur örneği neden önemli?</b> Kurumuş toprak ölü gibi görünür; yağmurdan sonra otlar çıkar. İnsan bunu her yıl gözlediği için, öldükten sonra diriltilmeyi düşünmesi istenir: bilinen bir olaydan henüz görülmeyene geçilir.</p>
<p><b>21. ayetten günlük hayata:</b> Aile yalnız aynı evde yaşamak değildir; ayet huzur, sevgi ve merhameti öne çıkarır. Evde birbirini dinlemek ve yük paylaşmak bunun örneğidir.</p>
<p><b>Sınav ipucu:</b> Ayet numarası ile konusunu eşleştirirken sırayı düşün: diriliş, yaratılış, aile, diller, uyku, şimşek-yağmur.</p>`,

    // ---------- TARİH ----------
    t1: `<p><b>Ders çıkarmak nasıl olur?</b> Tarih aynen tekrar etmez, ama benzer nedenler benzer sonuçlar doğurabilir. Deprem örneğinde “Binalar nereye ve nasıl yapılmıştı?” diye sormak, bugünkü kararları etkiler. Yalnız tarih ezberlemek bu faydayı sağlamaz; neden-sonuç kurmak gerekir.</p>
<p><b>Empati ile onaylamak farklıdır:</b> Bir hükümdarın neden savaş kararı aldığını o günün şartlarıyla anlamaya çalışmak, kararı doğru bulmak demek değildir.</p>
<p><b>Kültürel miras örneğinin mantığı:</b> Bir eser bulunduğu yerden koparılınca yalnız maddi bir kayıp olmaz. Hangi katmanda, neyin yanında durduğu bilgisi de kaybolur; tarihçi onun hikâyesini kurmakta zorlanır. Kaçak kazının en büyük zararı budur.</p>
<p><b>Günlük hayat:</b> Aile büyüğüyle konuşup eski fotoğrafların arkasına tarih ve isim yazmak bile hafızayı korumaktır.</p>`,

    t2: `<p><b>Aynı olay, farklı anlatım:</b> Bir savaşı kazanan tarafın yıllığı “büyük zafer” diye yazar, kaybeden taraf başka nedenleri öne çıkarır. Tarihçi ikisini de okur, ortak noktaları ve çelişkileri bulur, maddi kalıntılarla karşılaştırır. Yorum farkı çoğu zaman buradan doğar.</p>
<p><b>Kanıt yoksa ne olur?</b> “Belge bulunamadı” demek “Böyle bir şey olmadı” demek değildir. Tarihçi bu durumda kesin konuşmaz; “muhtemelen”, “eldeki verilere göre” gibi ifadeler kullanır.</p>
<p><b>Göbeklitepe neden şaşırttı?</b> Büyük taş yapıların, insanlar tarıma ve köy hayatına iyice geçtikten sonra yapıldığı düşünülüyordu. Burada bu kadar erken bir dönemde anıtsal yapılar bulunması, sıralamayı yeniden düşündürdü.</p>
<p><b>Günümüzden bakma hatası:</b> Geçmişteki insanları bugünün bilgisiyle yargılamaya anakronik bakış denir.</p>`,

    t3: `<p><b>MÖ–MS arası süre hesabı:</b> MÖ 300 ile MS 200 arasında yaklaşık 300 + 200 = 500 yıl vardır. (0 yılı olmadığı için tam hesapta 499 çıkar.) İki tarih de MÖ ise büyükten küçüğü çıkar: MÖ 3200 − MÖ 1200 = 2000 yıl.</p>
<p><b>MÖ yüzyılları:</b> Kural aynıdır ama sayı küçüldükçe zaman ilerler. MÖ 753, MÖ 8. yüzyıldır.</p>
<p><b>00 ile biten yıllar:</b> 1900, 19. yüzyılın son yılıdır; 1901'de 20. yüzyıl başlar.</p>
<p><b>Takvim neden düzeltildi?</b> Güneş yılı tam 365 gün değil, yaklaşık 365 gün 6 saattir. Artan saatler birikmesin diye dört yılda bir şubata bir gün eklenir. Küçük fark yine de biriktiği için 1582'de Gregoryen düzenlemesi yapıldı. Türkiye miladi takvimi 1 Ocak 1926'dan itibaren resmen kullanır.</p>
<p><b>Ay yılı</b> yaklaşık 354 gündür; bu yüzden ramazan her yıl yaklaşık 11 gün erken gelir.</p>`,

    t4: `<p><b>Birinci el her zaman doğru mu?</b> Hayır. Döneminde yazılmış bir mektup da abartabilir, eksik bilebilir ya da taraf tutabilir. Birinci elden olmak “olaya yakın” demektir, “tartışmasız doğru” demek değildir.</p>
<p><b>Aynı şey iki türlü sayılabilir:</b> Bugün yazılmış bir ders kitabı Malazgirt için ikinci eldendir. Ama gelecekte biri “2020'lerde okullarda tarih nasıl anlatılıyordu?” diye araştırırsa, o kitap birinci elden kaynak olur. Araştırma sorusu önemlidir.</p>
<p><b>Sözlü kaynakları kullanırken:</b> Destanlarda olağanüstü olaylar bulunur. Tarihçi bunları olduğu gibi almaz; içindeki yer adları, gelenekler, inançlar gibi ipuçlarını başka kanıtlarla karşılaştırır.</p>
<p><b>Sikke ne söyler?</b> Üstündeki isim hükümdarı, yazı ve dil kültürü, madeni ekonomiyi, bulunduğu yer ise ticaret bağlantılarını düşündürür.</p>`,

    t5: `<p><b>Dış ve iç kontrol gibi düşün:</b> Önce belgenin kendisine bakılır: kâğıdı, mürekkebi, yazı tipi, mührü söylendiği döneme uyuyor mu? Sonra içeriğine: yazan olayı gördü mü, kimin için ve ne amaçla yazdı, başka kaynaklarla uyuşuyor mu? Vinland örneğinde parşömen eski olduğu hâlde mürekkep sahteliği ortaya koydu; tek bir test yetmeyebilir.</p>
<p><b>Konu daraltma alıştırması:</b> “Osmanlı'da yemek” çok geniştir. “18. yüzyılda İstanbul'da saray mutfağında kullanılan tatlandırıcılar” yer, zaman ve içerik bakımından sınırlıdır.</p>
<p><b>Atıf neden gerekli?</b> Okur bilginin nereden geldiğini görüp kendisi de denetleyebilir. Kaynağı gösterilmeyen iddia kontrol edilemez.</p>
<p><b>Ödevinde uygula:</b> Kopyala-yapıştır yapma; kendi cümlelerinle yaz ve yararlandığın yeri belirt.</p>`,

    t6: `<p><b>Taranmış olmak aranabilir olmak demek değildir:</b> Bir belgenin fotoğrafını çekmek yalnız görüntü üretir. Bilgisayarın içindeki sözcükleri bulabilmesi için yazının metne dönüştürülmesi gerekir. Buna optik karakter tanıma (OCR) denir. Eski el yazılarında hata yapabilir, bu yüzden kontrol edilir.</p>
<p><b>Uzak okuma örneği:</b> Binlerce eski gazetede “kıtlık” sözcüğünün hangi yıllarda arttığını saydırabilirsin. Bu sana “nereye bakmalıyım?” der; o yılların haberlerini yakından okumak ise nedenini anlamanı sağlar.</p>
<p><b>Dijital kaynağın riskleri:</b> Sayfa değişebilir ya da silinebilir, bu yüzden kaynakçaya erişim tarihi yazılır. Yapay zekâyla üretilmiş ya da oynanmış görüntüler gerçek belge gibi dolaşabilir. İlk paylaşan kim, aslı hangi arşivde diye sor.</p>`,

    // ---------- İNGİLİZCE ----------
    i1: `<p><b>Meslek ve rol söylerken a / an:</b> Tekil isimden önce gelir: I am <b>a</b> student. Sesli harf sesiyle başlayan sözcükte <b>an</b>: She is <b>an</b> engineer. Çoğulda kullanılmaz: They are students.</p>
<p><b>this / that / these / those:</b> This is my friend. (yakın, tekil) · Those are our teachers. (uzak, çoğul)</p>
<p><b>Olumsuzun iki kısaltması:</b> He isn't = He's not. İkisi de doğrudur. Ama “I amn't” yoktur, yalnız “I'm not” denir.</p>
<p><b>Sık hata:</b> “She is from where?” yerine “Where is she from?” de. “I am agree” de yanlıştır; agree zaten bir fiildir: I agree.</p>
<p><b>Mini alıştırma:</b> ___ your parents at work? (Are) · My sister and I ___ tired. (are) · It ___ not my bag. (is)</p>
<p><b>Kendini tanıt:</b> Hi! I'm Ece. I'm fifteen. I'm from Bursa. I'm a ninth grader.</p>`,

    i2: `<p><b>the alan ülkeler:</b> Adında “Republic, Kingdom, States” geçen ya da çoğul olan ülkeler the alır: the Turkish Republic of Northern Cyprus, the United Kingdom, the United States. Japan, Türkiye, France gibilere the gelmez.</p>
<p><b>Halktan söz ederken:</b> Turkish people, Japanese people (Türkler, Japonlar). -ese ile bitenler çoğul -s almaz: two Japanese students. -an ile bitenler alır: three Italians.</p>
<p><b>Soruları karıştırma:</b> “Where are you from?” cevabı ülke ya da şehir olur. “What's your nationality?” cevabı milliyettir: I'm Turkish.</p>
<p><b>Vurguya dikkat:</b> Japan → ja-<b>PAN</b>, Japanese → ja-pa-<b>NESE</b>. Italy → <b>I</b>-ta-ly, Italian → i-<b>TAL</b>-ian. Vurgu ek gelince yer değiştirebilir.</p>
<p><b>Mini diyalog:</b> “Is Elena Spanish?” “No, she isn't. She's Peruvian, but she speaks Spanish.”</p>`,

    i3: `<p><b>Telaffuz farkı:</b> Olumlu cümlede can çoğu zaman zayıf okunur (“kın”): I can <b>SWIM</b>. can't ise uzun ve vurguludur: I <b>CAN'T</b> swim. Dinlerken vurguya bak.</p>
<p><b>Geçmişte yetenek:</b> can'in geçmişi <b>could</b>: I could read when I was five. (Beş yaşındayken okuyabiliyordum.)</p>
<p><b>be good at:</b> Aynı fikri başka yolla söyleyebilirsin: I'm good at drawing. (Resimde iyiyim.) Dikkat: at'ten sonra fiil -ing alır, can'den sonra almaz.</p>
<p><b>Rica ve izin:</b> can yalnız yetenek sormaz. “Can you help me?” bir ricadır (Bana yardım eder misin?). “Can I sit here?” izin ister.</p>
<p><b>Mini alıştırma:</b> “Kardeşim bisiklet sürebilir ama araba süremez.” → My brother can ride a bike, but he can't drive a car.</p>`,

    i4: `<p><b>Kalıp ifadeler (bütün olarak öğren):</b></p>
<ul>
<li><b>bright and early</b> = sabah erkenden, dinç bir şekilde. We start our tour bright and early.</li>
<li><b>call it a day</b> = bugünlük bu kadar demek, işi bırakmak. We're tired. Let's call it a day.</li>
</ul>
<p>Bunlar sözcük sözcük çevrilmez; “call it a day” ile “ona gün de” anlamı çıkarma.</p>
<p><b>can ile öneri cümlesi:</b> “You can try the local soup.” hem “deneyebilirsin” hem de kibar bir tavsiyedir. Daha güçlü tavsiye için should kullanılır: You should see the castle.</p>
<p><b>can mı, always mı?</b> “The sea is cold.” genel gerçek gibi söyler; “The sea can be cold.” bazen soğuk olabildiğini belirtir.</p>
<p><b>because / so:</b> You can't swim here because the water is deep. = The water is deep, so you can't swim here. because neden, so sonuç getirir.</p>`,

    i5: `<p><b>the hangi yerlerde?</b> Çoğu yapı ve anıtta kullanılır: the Colosseum, the Eiffel Tower, the Great Wall, the Pyramids. Tek dağ adında genellikle kullanılmaz: Mount Fuji, Mount Nemrut. Sıra dağlarda kullanılır: the Alps.</p>
<p><b>Karşılaştırma için:</b> older than (…den daha eski), more famous than (…den daha ünlü), the most famous (en ünlü). This tower is older than that bridge.</p>
<p><b>-ing / -ed farkı:</b> The museum is interest<b>ing</b>. (Müze ilgi çekici.) I am interest<b>ed</b>. (İlgileniyorum.) -ing şeyi, -ed hissedeni anlatır.</p>
<p><b>Sıra sayıları:</b> Tarih okurken “the twenty-ninth of October” ya da “October the twenty-ninth” denir.</p>
<p><b>Tanıtım planı:</b> 1) Neresi? (It is in…) 2) Neyle ünlü? (It is famous for…) 3) Neler var? (There are…) 4) Ne yapılır? (You can…) 5) Fikrin (I like it because…).</p>`,

    // ---------- COĞRAFYA ----------
    c1: `<p><b>Unsur mu, olay mı?</b> “Akarsu” bir unsurdur (var olan şey), “akarsuyun taşması” bir olaydır (değişim). “Volkan” unsur, “volkanın püskürmesi” olaydır.</p>
<p><b>Bir barajda beş küre:</b> Vadi ve kayaçlar (litosfer), gölde biriken su (hidrosfer), buharlaşıp havaya karışan su (atmosfer), göldeki balıklar (biyosfer). Kaynağı dağdaki kar ve buzsa kriyosfer de işin içindedir. Barajın kendisi ise beşerî ortamın parçasıdır.</p>
<p><b>Etkileşim iki yönlüdür:</b> Karadeniz'de yağışın çok ve arazinin engebeli olması dağınık yerleşmeyi etkiler (doğa → insan). Yamaca yol açmak için toprağı kazmak heyelan riskini artırabilir (insan → doğa).</p>
<p><b>Tuzak:</b> Park, ekili tarla, baraj gölü doğal görünse de insan eliyle oluşturulmuştur.</p>`,

    c2: `<p><b>Hava durumu ile iklim:</b> Hava durumu kısa süreli ve dar alandaki durumdur (“Yarın Ankara yağmurlu.”). İklim, geniş bir yerin uzun yıllar (en az 30-35 yıl) boyunca ortalama hava koşullarıdır (“Akdeniz'de yazlar sıcak ve kuraktır.”). Meteoroloji daha çok birincisine, klimatoloji ikincisine odaklanır.</p>
<p><b>Türkiye'de üç temel iklim:</b></p>
<ul>
<li><b>Akdeniz iklimi</b> (Akdeniz ve Ege kıyıları): yazlar sıcak-kurak, kışlar ılık-yağışlı; bitki örtüsü maki.</li>
<li><b>Karadeniz iklimi</b> (Karadeniz kıyıları): her mevsim yağışlı; orman.</li>
<li><b>Karasal iklim</b> (İç, Doğu ve Güneydoğu Anadolu): yaz-kış sıcaklık farkı büyük; bozkır.</li>
</ul>
<p><b>Dallar birlikte çalışır:</b> Bir heyelanda eğim jeomorfolojiyi, yağış klimatolojiyi, toprağın yapısı toprak coğrafyasını, bitki örtüsü biyocoğrafyayı ilgilendirir.</p>`,

    c3: `<p><b>Dağılışın nedenini sormak:</b> Coğrafya yalnız “Kaç kişi var?” demez. “Neden kıyılar ve ovalar kalabalık, yüksek dağlık alanlar tenha?” diye sorar. İklim, yer şekli, su kaynağı, iş imkânı ve ulaşım bu dağılışı etkiler. Türkiye'de İstanbul ve çevresinin kalabalık olmasında sanayi ve iş imkânları büyük paya sahiptir.</p>
<p><b>Göç örneği:</b> Köyde iş azalması <i>itici</i>, şehirde okul ve iş <i>çekici</i> etkendir. Aynı olayı nüfus coğrafyası sayı ve yön olarak, yerleşme coğrafyası büyüyen mahalleler olarak, ekonomik coğrafya iş gücü olarak inceler.</p>
<p><b>Doğa burada da var:</b> Ekonomik coğrafyada çay tarımını incelerken Doğu Karadeniz'in yağışlı ve ılık iklimini bilmek gerekir. Beşerî ve fiziki coğrafya birbirinden kopuk değildir.</p>`,

    c4: `<p><b>Coğrafi soruları uygulayalım (bir sel):</b> Ne oldu? (sel) Nerede? (vadi tabanında) Ne zaman? (yoğun yağışta) Neden orada? (dar vadi, dereye yakın yapılar) Neden önemli? (can ve mal kaybı) Başka yerde de olabilir mi? (benzer koşullar varsa evet).</p>
<p><b>Doğa olayı ne zaman afet olur?</b> Kimsenin yaşamadığı bir vadideki taşkın bir doğa olayıdır. İnsanların canına, evine, yoluna büyük zarar verirse <b>afet</b> olur. Bu yüzden “Yağışı durduramayız ama zararı azaltabiliriz.” denir.</p>
<p><b>Evde yapabileceklerin:</b> Yaşadığın yerin dere yatağında, dik yamaçta ya da fay hattına yakın olup olmadığını öğrenmek; aşırı yağış uyarısında dere kenarından ve alt geçitlerden uzak durmak.</p>
<p><b>Ölçek:</b> Bozkurt seli yerel, iklim değişikliği küresel ölçekte incelenir.</p>`,

    c5: `<p><b>Eratosthenes'in yöntemi:</b> Yaz gündönümünde öğle vakti Syene'de (bugünkü Asvan) Güneş tam tepedeyken, kuzeydeki İskenderiye'de gölge oluşuyordu. Gölge açısı yaklaşık 7,2° idi; bu, 360°'nin 50'de biridir. İki şehrin arasındaki uzaklığı 50 ile çarparak Dünya'nın çevresini gerçeğe yakın hesapladı. Gözlem + matematik!</p>
<p><b>Tasvirden açıklamaya:</b> Eski bir gezgin “Burada büyük bir nehir var.” der. Modern coğrafyacı “Bu nehir neden burada, nereden beslenir, çevredeki yerleşmeyi nasıl etkiler?” diye sorar.</p>
<p><b>Üç temel ilke:</b> Günümüz coğrafyasında <b>dağılış</b> (nerede?), <b>nedensellik</b> (neden?) ve <b>karşılıklı ilgi</b> (nelerle bağlantılı?) öne çıkar.</p>
<p><b>Karıştırma:</b> Humboldt daha çok doğal olaylar üzerine, Ritter ise insan–mekân ilişkisi üzerine çalışmalarıyla anılır.</p>`
  };

  (window.DERSLER || []).forEach(function (ders) {
    (ders.uniteler || []).forEach(function (u) {
      (u.konular || []).forEach(function (k) {
        if (Object.prototype.hasOwnProperty.call(DETAY, k.id)) {
          k.anlatim = (k.anlatim || "") + "\n<h3>Biraz daha detay</h3>\n" + DETAY[k.id];
        }
      });
    });
  });
})();
