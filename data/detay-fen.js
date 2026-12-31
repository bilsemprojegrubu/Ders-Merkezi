// Biyoloji, fizik ve kimya konularının anlatımının sonuna "Biraz daha detay" bölümü ekler.
// Tüm ders dosyalarından sonra, app.js'ten önce yüklenmelidir.
(function () {
  const D = {};

  // ================= Biyoloji =================
  D.b1 = `
<p>Dönüm noktaları zincir gibidir: biri diğerinin yolunu açar. Mikroskop olmasaydı hücre görülemezdi; DNA'nın yapısı bilinmeseydi PCR ve CRISPR geliştirilemezdi. Yani bir keşif çoğu zaman yeni bir <b>araç</b> ya da yeni bir <b>bilgi</b> sağlar.</p>
<p>Penisilin neden işe yarar? Bakterilerin hücre duvarı yapmasını engeller. Duvarı sağlam kurulamayan bakteri dayanamaz ve parçalanır. İnsan hücresinde hücre duvarı olmadığı için ilaç bizim hücrelerimizi aynı şekilde etkilemez.</p>
<p>PCR örneği: Her turda DNA miktarı yaklaşık iki katına çıkar. 1 DNA'dan 1 turda 2, 2 turda 4, 3 turda 8 kopya olur. 30 turda bir milyardan fazla kopya elde edilir. Bu sayede olay yerindeki çok az miktarda DNA bile incelenebilir.</p>
<p><b>Karıştırma:</b> Antibiyotik bakterilere karşıdır; grip ve nezle gibi virüs hastalıklarını iyileştirmez. Gereksiz kullanmak dirençli bakterilerin çoğalmasına yol açar.</p>`;

  D.b2 = `
<p><b>Uygulamalı örnek:</b> "Işık, fasulyenin boyunu etkiler mi?" diye merak ettin. Aynı tür tohumları aynı toprağa ek. Bir grup saksıya günde 8 saat ışık ver, diğerine hiç verme. Bağımsız değişken ışık, bağımlı değişken boy uzunluğudur. Su, sıcaklık, toprak ve saksı büyüklüğü sabit kalır.</p>
<p>Her grupta tek bitki kullansaydın sonuca güvenemezdin; o tohum zaten zayıf olabilirdi. Bu yüzden çok sayıda örnek alınır ve deney tekrarlanır. Başkaları da aynı sonucu bulursa bilginin güvenilirliği artar.</p>
<p>Teori ve kanun farkını bir örnekle düşün: Mendel'in kalıtım kuralları özelliklerin yavrulara <b>nasıl</b> bir düzenle geçtiğini söyler. Kromozom teorisi ise bunun <b>neden</b> böyle olduğunu kalıtım birimlerinin kromozomlarda bulunmasıyla açıklar.</p>
<p><b>Karıştırma:</b> Hipotezin desteklenmemesi "deney boşa gitti" demek değildir. Bir olasılığı elemiş olursun; bu da bilgidir. Sonucu yazarken yalnızca kendi koşulların için konuş: fasulyede gördüğün etki her bitki için geçerli olmayabilir.</p>`;

  D.b3 = `
<p>Etik kuralların önemi şuradan gelir: Bilim insanları birbirinin sonucuna güvenerek yeni çalışma yapar. Temeldeki veri sahteyse üstüne kurulan her şey yanlış olur.</p>
<p><b>Örnek durum:</b> Bir deneyde 10 ölçümden biri diğerlerinden çok farklı çıktı. Onu sessizce silmek veriyle oynamaktır. Doğrusu, nedenini araştırmak (alet hatası mı, yanlış okuma mı?), gerekirse deneyi tekrarlamak ve o değeri çıkardıysan bunu gerekçesiyle raporda belirtmektir.</p>
<p>Gönüllü onam bir imzadan ibaret değildir. Katılımcı anlayacağı dille bilgilendirilir ve istediği an araştırmadan ayrılabilir. Çocuklarda velinin izni de gerekir. Hayvanlarla yapılan çalışmalarda da etik kurul onayı alınır ve hayvanın acısı en aza indirilir.</p>
<p><b>Ödevinde de geçerli:</b> İnternetteki bir cümleyi kendi sözlerinle yeniden yazsan bile fikir başkasınındır; kaynağını göstermelisin. <b>Karıştırma:</b> Dürüstçe yapılan bir hata etik ihlal değildir; hatayı fark edip gizlemek ihlaldir.</p>`;

  D.b4 = `
<p>Tek bir özellik bir şeyi canlı yapmaya yetmez. Kristal de büyür, ateş de "beslenip" yayılır; ama hücreleri ve metabolizmaları yoktur. Canlılık, özelliklerin hepsine birlikte bakılarak anlaşılır.</p>
<p><b>Homeostaziye günlük örnek:</b> Yemekten sonra kanında şeker artar. İnsülin hormonu şekerin hücrelere girmesini ve depolanmasını sağlar. Uzun süre aç kalınca glukagon hormonu depodaki glikojeni glikoza çevirtir. Böylece kan şekeri belirli bir aralıkta kalır.</p>
<p>Koşarken de bunu yaşarsın: kasların daha çok ATP harcar, nefesin ve kalbin hızlanır, ısındığın için terlersin.</p>
<p><b>Sık yapılan hata:</b> "Üremeyen canlı değildir" demek. Katır genellikle üreyemez ama beslenir, büyür, tepki verir; canlıdır.</p>
<p>Virüsler neden tartışmalı? Kalıtsal maddeleri vardır ve değişebilirler. Ama kendi başlarına enerji üretemez ve çoğalamazlar; bunun için bir canlı hücreyi kullanmaları gerekir. Bu yüzden bilim insanları onları canlılık ile cansızlık arasında bir yerde değerlendirir.</p>`;

  D.b5 = `
<p>Suyun özelliklerinin arkasında <b>hidrojen bağı</b> vardır: Bir su molekülünün artı tarafı komşu molekülün eksi tarafını çeker. Tek bir bağ zayıftır ama çok sayıda olunca etkisi büyüktür. Suyu ısıtırken enerjinin bir bölümü bu bağları koparmaya gider; bu yüzden su geç ısınır.</p>
<p><b>Günlük örnek:</b> Terleyince serinlersin, çünkü ter buharlaşırken derinden ısı alır. Nemli havada ter zor buharlaştığı için daha çok bunalırsın.</p>
<p>Tuz suda nasıl çözünür? Su moleküllerinin eksi ucu sodyum iyonunu, artı ucu klorür iyonunu sarar ve tuz kristali dağılır. Yağ ise polar olmadığı için suda çözünmez.</p>
<p>Birkaç mineral örneği: demir alyuvarlardaki hemoglobinin yapısına girer, iyot tiroit hormonları için gerekir, kalsiyum kemik ve dişlerde bulunur.</p>
<p><b>Karıştırma:</b> Molekülün içindeki O–H bağı ile moleküller arasındaki hidrojen bağı aynı şey değildir. Su kaynarken moleküller birbirinden ayrılır ama H₂O parçalanmaz.</p>`;

  D.b6 = `
<p><b>Su sayma sorusu:</b> Zincir şeklinde n tane monomer birleşince n − 1 bağ kurulur ve n − 1 su çıkar. 10 glikozdan bir zincir yapılırsa 9 su açığa çıkar. 5 amino asitli zincirde 4 peptit bağı vardır. Zincir tamamen hidroliz edilirse aynı sayıda su harcanır. Trigliserit oluşurken ise 3 yağ asidi bağlandığı için 3 su çıkar.</p>
<p>Proteinler neden bu kadar çeşitli? 20 çeşit amino asit farklı sayı ve sırayla dizilir; tıpkı az sayıda harften binlerce kelime yapılması gibi. Sıra değişirse proteinin şekli, dolayısıyla görevi de değişebilir.</p>
<p>Negatif geri bildirim klimaya benzer: İstenen sıcaklığa ulaşılınca cihaz durur. Hücre de bir ürün yeterince birikince üretimini yavaşlatır, böylece madde ve enerji boşa harcanmaz.</p>
<p><b>Karıştırma:</b> Enerji veren moleküller arasında gram başına en çok enerjiyi yağ verir; ama vücut enerji için önce karbonhidratları kullanır, sonra yağları, en son proteinleri.</p>`;

  D.b7 = `
<p>İyi bir deneyde sonucu karşılaştıracağın tüpler olur. Besin yerine saf su koyup aynı ayıracı damlatırsan "molekül yokken renk böyle kalır" bilgisini edinirsin (negatif kontrol). İçinde aranan molekül olduğunu bildiğin bir örnek ise ayıracın çalıştığını gösterir (pozitif kontrol).</p>
<p>Benedict ve Fehling deneylerinde renk değişimi için tüpün <b>ısıtılması</b> gerekir. İyot deneyi ise oda sıcaklığında hemen sonuç verir. Isıtmayı unutmak yanlış "yok" sonucuna götürür.</p>
<p>Bu iki ayıraç her şekeri göstermez: maltoz ve laktoz renk verir, sükroz (çay şekeri) vermez.</p>
<p><b>Günlük deneme:</b> Ekmeğe iyot damlatırsan mavi-mor olur, çünkü nişasta vardır. Fındığı beyaz kâğıda sürtünce kalan yarı saydam leke de yağ olduğunu düşündürür.</p>
<p><b>Karıştırma:</b> Renk soruyorsa önce maddeyi belirle: "iyot + nişasta" mavi-mor, "iyot + glikojen" kahverengi-kırmızıdır. Sonucu not ederken besinin kendi rengini de yaz; koyu renkli bir besinde renk değişimi yanıltabilir.</p>`;

  D.b8 = `
<p>Optimumun iki yanı aynı değildir. Soğuk tarafta enzimin şekli korunur, yalnızca karşılaşmalar azdır; ısıtınca hız geri gelir. Çok sıcak ya da uç pH'ta aktif bölgenin şekli bozulur, substrat oraya artık oturamaz. Bu bozulma çoğu zaman geri dönmez.</p>
<p><b>Günlük örnekler:</b> Kesilen elma kararır; limon suyu sürülünce asitlik enzimi yavaşlatır ve kararma gecikir. Sebzeler dondurulmadan önce kısa süre kaynar suya batırılır; böylece bozulmaya yol açan enzimler etkisizleşir.</p>
<p><b>Deney sorusu:</b> Haşlanmış karaciğer parçasına H₂O₂ dökülürse neredeyse hiç kabarcık çıkmaz, çünkü katalaz denatüre olmuştur. Çiğ parçada ise bol köpük görülür.</p>
<p>Grafik okurken dikkat: Aynı hız, optimumdan hem düşük hem yüksek bir sıcaklıkta görülebilir. Düşük sıcaklıktaki tüp ısıtılırsa hızlanır; çok yüksek sıcaklıkta bozulmuş tüp soğutulsa da eski hızına dönmez. Deneyi adil yapmak için tüpleri H₂O₂ eklemeden önce birkaç dakika hedef sıcaklıkta beklet.</p>`;

  // ================= Fizik =================
  D.f1 = `
<p>Fizikçi olayı anlamak için onu sadeleştirir, yani <b>model</b> kurar. Örneğin düşen bir topu incelerken önce hava direncini yok sayar, sonra gerekirse hesaba katar.</p>
<p><b>Dene:</b> Aynı büyüklükte iki kâğıttan birini buruştur, ikisini aynı yükseklikten bırak. Buruşuk olan önce düşer. Kütleleri aynı olduğu hâlde fark, havanın düz kâğıda daha çok direnmesinden gelir. Burada gözlem yaptın, bir değişkeni (şekil) değiştirdin ve sonucu karşılaştırdın.</p>
<p>Matematik neden gerekli? "Araba hızlı gitti" demek kişiden kişiye değişir. "100 metreyi 5 saniyede aldı" demek ölçülebilir ve herkesçe aynı anlaşılır: sürat = yol / zaman = 100 / 5 = 20 m/s.</p>
<p><b>Sık yapılan hata:</b> Fiziği yalnız laboratuvarda sanmak. Frene basınca öne savrulman, kaşığın çayda ısınması, kulaklıktan ses gelmesi de fiziktir. Hepsinde sorulacak soru aynıdır: Ne oldu, neden oldu, nasıl ölçebilirim?</p>`;

  D.f2 = `
<p>Alt dalı bulmanın yolu "Olayın hangi yönü soruluyor?" diye düşünmektir. Aynı cep telefonunda bile:</p>
<ul><li>Titreşim motorunun hareketi → mekanik</li><li>Hoparlördeki mıknatıs, kablosuz şarj → elektromanyetizma</li><li>Pilin ısınıp ısının dağılması → termodinamik</li><li>Kamera merceği → optik</li><li>İşlemcideki yarı iletkenler → katı hâl fiziği</li></ul>
<p><b>Isı ile sıcaklık aynı değildir.</b> Sıcaklık, taneciklerin ortalama hareket enerjisiyle ilgilidir ve termometreyle ölçülür. Isı ise sıcaklık farkı yüzünden aktarılan enerjidir. Sıcak çaya metal kaşık koyunca ısı çaydan kaşığa geçer. Bir küvet ılık su, bir fincan kaynar sudan daha düşük sıcaklıktadır ama çevresine toplamda daha çok ısı verebilir.</p>
<p>Atom ve nükleer farkı için ipucu: elektron konuşuluyorsa atom fiziği, çekirdeğin içi değişiyorsa nükleer fizik. Bir olayda birkaç dal birden görünmesi normaldir; soruda hangi yön vurgulanıyorsa onu seç.</p>`;

  D.f3 = `
<p>İbnülheysem karanlık bir odaya küçük bir delikten giren ışığı inceledi. Dışarıdaki görüntü karşı duvara ters düşer, çünkü ışık doğrusal yayılır. Bu "karanlık oda" düzeneği fotoğraf makinesinin atası sayılır. Önemli olan, fikrini deneyle sınamasıdır.</p>
<p><b>Hazini'nin konusuna örnek:</b> Yoğunluk = kütle / hacim. Kütlesi 54 g, hacmi 20 cm³ olan bir parçanın yoğunluğu 54 / 20 = 2,7 g/cm³ olur; bu alüminyumun yoğunluğudur. Böylece bir maddenin ne olduğu anlaşılabilir.</p>
<p>Newton'un büyük fikri şuydu: Elmayı yere düşüren çekim ile Ay'ı Dünya çevresinde tutan çekim aynı türdendir. Yeryüzü ve gökyüzü aynı yasalara uyar.</p>
<p>Einstein'ın görelilik kuramı bugün telefonunda işe yarar: GPS uydularındaki saatler Dünya'dakilerden biraz farklı işler. Bu fark düzeltilmezse konum hatası giderek büyür.</p>
<p>Marie Curie iki Nobel aldı: 1903'te fizik, 1911'de kimya.</p>`;

  D.f4 = `
<p>Araştırmalar iki türlü olabilir. <b>Temel araştırma</b> "Doğa nasıl çalışıyor?" diye sorar. <b>Uygulamalı araştırma</b> bu bilgiyle bir sorunu çözer. CERN'de parçacıkları incelemek temel araştırmadır; bu sırada bilgi paylaşmak için geliştirilen web ise herkesin işine yaramıştır.</p>
<p>Çarpıştırıcı nasıl çalışır? Elektrik alanı protonları hızlandırır, çok güçlü mıknatıslar da halka içinde döndürür. Yani elektromanyetizma, parçacık fiziğinin aracıdır. Mıknatıslar çok düşük sıcaklığa soğutulur.</p>
<p><b>Meslek örneği:</b> Kanser tedavisinde doktor hangi bölgeye ne kadar ışın gerektiğine karar verir; medikal fizikçi cihazın doğru dozu verdiğini hesaplar ve denetler. Medikal fizikçi tıp doktoru değildir.</p>
<p><b>Kendine sor:</b> Deney yapmayı mı, hesap ve bilgisayarı mı, anlatmayı mı seviyorsun? Cevabın seni sırasıyla laboratuvar, veri bilimi ya da öğretmenlik yoluna yaklaştırabilir. Aynı bölüm mezunlarının çok farklı işlerde çalışabilmesinin nedeni, fiziğin problem çözme, ölçme ve modelleme becerisi kazandırmasıdır.</p>`;

  // ================= Kimya =================
  D.k1 = `
<p><b>Fiziksel mi, kimyasal mı?</b> Fiziksel değişimde maddenin kimliği aynı kalır: buzun erimesi, şekerin çayda çözünmesi. Kimyasal değişimde yeni madde oluşur: ekmeğin pişmesi, sütün ekşimesi, demirin paslanması. Gaz çıkışı, renk ya da koku değişimi ipucu olabilir; ama tek başına kesin kanıt değildir. Kaynayan suda da kabarcık çıkar.</p>
<p>Bir süt kutusunu düşün: "İçinde protein, yağ ve kalsiyum var" demek nitel bilgidir. "100 mL'de 3 g protein var" demek nicel bilgidir. Gıda denetiminde ikisi birlikte kullanılır.</p>
<p>pH ölçeğinde küçük bir sayı farkı büyük anlam taşır: pH 3 olan çözelti, pH 4 olandan 10 kat, pH 5 olandan 100 kat daha yüksek hidrojen iyonu derişimine sahiptir.</p>
<p>Alt dallar birlikte çalışır: yeni bir ilaç için organik kimyacı molekülü üretir, analitik kimyacı saflığını ölçer, biyokimyacı vücuttaki etkisini inceler.</p>`;

  D.k2 = `
<p><b>Aynı fabrikada farklı işler:</b> Bir deterjan fabrikasında kimyager yeni formülü geliştirir, kimya mühendisi bunu tonlarca ve güvenli biçimde üretecek sistemi kurar, tekniker ise her partiden örnek alıp kalitesini ölçer.</p>
<p>Aziz Sancar'ın konusu neden önemli? Güneşin morötesi (UV) ışınları hücrelerimizdeki DNA'da hasar oluşturabilir. Bazı enzimler hasarlı parçayı bulup kesip çıkarır ve yerine doğrusu yapılır. Sancar bu onarımın nasıl işlediğini gösterdi. Bu bilgi kanseri anlamaya yardım eder.</p>
<p><b>Lavoisier'nin fikrine örnek:</b> Demir paslanınca kütlesi artar, çünkü havadaki oksijen yapıya katılır. Odun yanınca geriye az kül kalır, çünkü ürünlerin çoğu gaz olup uçar. Kapalı kapta tartsaydın toplam kütlenin değişmediğini görürdün.</p>
<p><b>Karıştırma:</b> Simya altın yapma ve ölümsüzlük arayışı gibi hedefler taşırdı; kimya ise ölçüm ve deneye dayanır. Yine de simyacıların yöntem ve araçları kimyaya miras kaldı.</p>`;

  D.k3 = `
<p>Asit neden suya eklenir? Derişik asit suyla karışırken çok ısı çıkar. Asidin üstüne az su dökersen o su aniden kaynayıp asidi etrafa sıçratabilir. Asidi azar azar çok suya eklersen ısıyı su alır.</p>
<p><b>Mezür okuma:</b> Suyun yüzeyi camda hafif çukurdur (menisküs). Göz hizasından çukurun <b>en alt noktası</b> okunur. Yukarıdan bakarsan değeri olduğundan fazla, aşağıdan bakarsan az okursun.</p>
<p>Bir kimyasalı tanımak için etiketteki piktograma ve uyarılara bak. Ayrıntılı bilgi "güvenlik bilgi formu"nda bulunur: nasıl saklanır, dökülürse ne yapılır gibi.</p>
<p><b>Evde de geçerli:</b> Deterjanı su ya da meşrubat şişesine aktarma; biri içecek sanabilir. Temizlik yaparken pencereyi aç, "karıştırınca daha iyi temizler" diye düşünme. Zehirlenme şüphesinde 114 Ulusal Zehir Danışma Merkezi aranabilir; acil durumda 112. Deneyden önce “Bir şey dökülürse ne yapacağım?” sorusunun cevabını bilmek de güvenliğin parçasıdır.</p>`;

  D.k4 = `
<p><b>Rutherford deneyinde gözlemden sonuca:</b> Alfa taneciklerinin çoğu ince altın levhadan düz geçti → atomun büyük kısmı boşluk. Bazıları saptı → içeride artı yük var (alfa da artıdır, iter). Çok azı geri döndü → bu yük ve kütlenin çoğu çok küçük bir yerde toplanmış.</p>
<p>Havai fişeklerin renkleri emisyondur: Isınan atomda elektronlar üst düzeye çıkar, geri inerken ışık yayar. Her elementin düzey aralıkları farklı olduğu için yaydığı renkler de farklıdır; sodyum sarı, bakır yeşilimsi alev verir. Bu, elementleri tanımaya yarar.</p>
<p><b>İzotop:</b> Aynı elementin nötron sayısı farklı atomlarıdır. Karbon-12'de 6, karbon-14'te 8 nötron vardır; ikisinde de 6 proton bulunur. Dalton'un "bir elementin bütün atomları aynıdır" fikri bu yüzden düzeltilmiştir.</p>
<p><b>Karıştırma:</b> Kütle numarası tanecik sayısıdır, gram cinsinden kütle değildir. Atom numarasını değiştiren şey nötron değil, yalnızca proton sayısıdır.</p>`;

  D.k5 = `
<p><b>Enerji sırasını bulmanın yolu:</b> Baş sayıya türün değerini ekle: s = 0, p = 1, d = 2, f = 3. Toplamı küçük olan önce dolar. Toplamlar eşitse baş sayısı küçük olan önce gelir.</p>
<p>4s için 4 + 0 = 4, 3d için 3 + 2 = 5; bu yüzden 4s önce. 3p (3 + 1 = 4) ile 4s (4) eşit; baş sayısı küçük olan 3p önce gelir.</p>
<p><b>Sayma örneği:</b> 3. düzeyde 3s (1 orbital), 3p (3) ve 3d (5) vardır. Toplam 9 orbital, en çok 18 elektron.</p>
<p>Orbital çiziminde gördüğün küre ya da lob, elektronun döndüğü bir yol ya da sert bir kabuk değildir. Elektronun büyük olasılıkla bulunacağı bölgeyi gösterir. Kalabalık bir okul bahçesinin fotoğraflarını üst üste koysan öğrencilerin en çok durduğu yerler koyu görünürdü; bulut da buna benzer.</p>`;

  D.k6 = `
<p><b>Adım adım orbital şeması, kükürt (₁₆S):</b> 1s² 2s² 2p⁶ 3s² 3p⁴. 3p'nin üç kutusuna önce birer ok koy (3 elektron), dördüncü elektron ilk kutuda zıt yönlü eşleşir: [↑↓] [↑] [↑]. Demek ki 2 yarı dolu orbital var. 3p alt düzeyi ne yarı ne tam dolu, bu yüzden küresel simetrik değildir.</p>
<p><b>İyon yazarken tuzak:</b> Dolarken 4s, 3d'den öncedir; ama elektron koparken <b>önce 4s</b> gider, çünkü en dış düzey 4'tür. ₂₆Fe: [Ar] 4s² 3d⁶. Fe²⁺: [Ar] 3d⁶. Fe³⁺: [Ar] 3d⁵. Fe³⁺'te d alt düzeyi yarı doludur, bu yüzden Fe³⁺ küresel simetriktir.</p>
<p><b>Kontrol yöntemi:</b> Dizilimdeki üsleri topla. Nötr atomda toplam atom numarasına eşit olmalıdır. Kükürt için 2 + 2 + 6 + 2 + 4 = 16. Toplam tutmuyorsa büyük olasılıkla bir alt düzeyi atlamışsındır.</p>`;

  D.k7 = `
<p><b>Tersten soru:</b> "3. periyot, 6A grubundaki elementin atom numarası kaç?" Periyot 3 ise en büyük düzey 3'tür. 6A ise bu düzeyde 6 valans elektronu vardır: 3s² 3p⁴. Öncesini tamamla: 1s² 2s² 2p⁶ 3s² 3p⁴ → 16 elektron → kükürt.</p>
<p>Aynı grup neden benzer davranır? Tepkimelerde en çok dıştaki elektronlar iş görür. Li, Na ve K'nin hepsinde dışta tek s elektronu vardır; üçü de onu kolayca verir. Bu yüzden biri suyla tepkime veriyorsa ötekilerden de benzerini beklersin.</p>
<p>Genel yerleşim: metaller solda ve ortada, ametaller sağ üstte, yarı metaller ikisinin arasındaki basamaklı çizgi boyunca bulunur.</p>
<p><b>Karıştırma:</b> Grup numarası ile periyot numarasını yer değiştirme. Periyot "kaçıncı kat", grup "hangi sütun" gibidir. ₁₂Mg 3. katta, 2A sütunundadır. Ama benzerlik aynılık değildir: grupta aşağı indikçe atom büyüdüğü için K, suyla Li'den çok daha şiddetli tepkime verir.</p>`;

  D.k8 = `
<p>Elektron verme ve alma birlikte olur: Birinin verdiğini diğeri alır ve toplam yük sıfır kalır. Zıt yüklü iyonlar birbirini çeker ve iyonik bileşik oluşur.</p>
<p><b>Örnek:</b> Mg 2 elektron verir (Mg²⁺), Cl yalnız 1 elektron alır (Cl⁻). Bu yüzden 1 Mg için 2 Cl gerekir: MgCl₂. Alüminyum ve oksijende ise Al³⁺ ile O²⁻ vardır; 2 Al toplam 6 elektron verir, 3 O toplam 6 elektron alır: Al₂O₃.</p>
<p><b>Soru çözümü:</b> Bir iyonun yükü 2−, elektron sayısı 18 ise proton sayısı 18 − 2 = 16'dır; element kükürttür (S²⁻).</p>
<p><b>Karıştırma:</b> İyon soy gazla aynı elektron dizilimine sahip olsa da o soy gaza dönüşmez. Na⁺ hâlâ sodyumdur, çünkü 11 protonu vardır. Sofradaki tuzda sodyum iyonu bulunur; bu, suyla şiddetli tepkime veren sodyum metalinden çok farklıdır.</p>`;

  D.k9 = `
<p>Yarıçapı iki etki belirler: <b>çekirdeğin çekimi</b> (proton sayısı) ve <b>elektronların uzaklığı ile perdelemesi</b>. İç kabuklardaki elektronlar, dıştaki elektronla çekirdek arasında kalkan gibi durur ve çekimi zayıflatır. Grupta aşağı inince proton artsa da yeni kabuk eklenir; bu yüzden atom büyür. Periyotta ise eklenen elektronlar aynı kabuğa girer, birbirini pek perdeleyemez; artan çekim atomu küçültür.</p>
<p><b>Sıralama örneği:</b> S²⁻, Cl⁻, K⁺, Ca²⁺ taneciklerinin hepsinde 18 elektron vardır. Protonlar sırayla 16, 17, 19, 20'dir. Yarıçap: S²⁻ &gt; Cl⁻ &gt; K⁺ &gt; Ca²⁺.</p>
<p><b>Karşılaştırma sırası:</b> Önce kabuk sayısına bak; çok olan genellikle büyüktür. Kabuk sayısı eşitse protona bak; protonu çok olan küçüktür. <b>Karıştırma:</b> İyonun yükü tek başına boyutu söylemez; elektron sayısı farklı iyonlarda kabuk sayısını da kontrol et.</p>`;

  D.k10 = `
<p><b>Yeni bir örnek:</b> Bir elementin değerleri İE₁ = 900, İE₂ = 1757, İE₃ = 14849 kJ/mol olsun. İlk iki artış makul, üçüncüde dev bir sıçrama var. Demek ki 2 valans elektronu vardır: 2A grubu. Kararlı iyonunun yükü 2+ olur.</p>
<p>Sıçrama neden olur? Üçüncü elektron daha içteki, tam dolu bir kabuktan koparılır. O elektron çekirdeğe yakındır ve önünde daha az perde vardır.</p>
<p><b>Elektronegatiflik ve bağ:</b> H–H'de iki atom eşit çeker; elektronlar ortada paylaşılır (apolar bağ). H–Cl'de klor daha güçlü çeker; klor tarafı kısmen eksi, hidrojen tarafı kısmen artı olur (polar bağ). Sudaki polarlık da böyle doğar.</p>
<p><b>Sık yapılan hata:</b> "İE büyükse atom elektronu kolay verir" demek. Tam tersi: İE küçükse kolay verir. Bu yüzden 1A metalleri çok aktiftir. Ardışık İE sorularında sayıların kendisine değil, birbirine oranla en büyük artışın nerede olduğuna bak.</p>`;

  (window.DERSLER || []).forEach(d => (d.uniteler || []).forEach(u => (u.konular || []).forEach(k => {
    if (D[k.id]) k.anlatim = (k.anlatim || "") + "<h3>Biraz daha detay</h3>" + D[k.id];
  })));
})();
