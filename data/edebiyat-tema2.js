// Türk Dili ve Edebiyatı 9 · 2. Tema: Anlam Arayışı
// Konu sırası ve bilgiler MEB 9. Sınıf Türk Dili ve Edebiyatı Ders Kitabı (Türkiye Yüzyılı Maarif Modeli), s. 72-149.
// Anlatım, örnekler, şekiller ve sorular kitaptan kopyalanmadan yeniden yazıldı; örnekler özgündür.
// Kitapta olmayan bilgiler "ek bilgi" diye işaretlidir. K cevaplarında şapkalı harf kullanılmaz.
(function () {
  const { sec, karis, S, K, A, uret, dikeyAkis, hatirla, karistirma, ozet } = window.ORTAK;

  const ornek = (baslik, adimlar) => `<h3>✏️ Örnek: ${baslik}</h3><ol>${adimlar.map(x => `<li>${x}</li>`).join("")}</ol>`;
  const tablo = (basliklar, satirlar) => `<table><tr>${basliklar.map(x => `<th>${x}</th>`).join("")}</tr>${satirlar.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
  const ek = ic => `<p><i>➕ Ek bilgi (kitapta yok): ${ic}</i></p>`;
  const uc = liste => karis(liste).slice(0, 3);

  // d, y: [cümle, açıklama]  ·  liste: [kavram, açıklama]
  const ureticiler = (id, ad, d, y, liste, ek2 = []) => n => uret(id, [
    () => { const a = sec(d); return S(2, `${ad} ile ilgili aşağıdakilerden hangisi doğrudur?`, [a[0], ...uc(y).map(x => x[0])], a[1]); },
    () => { const a = sec(y); return S(2, `${ad} ile ilgili aşağıdakilerden hangisi yanlıştır?`, [a[0], ...uc(d).map(x => x[0])], a[1]); },
    () => { const p = sec(liste); return S(1, `“${p[1]}” açıklaması hangisine aittir?`, [p[0], ...uc(liste.filter(x => x !== p)).map(x => x[0])], `${p[0]}: ${p[1]}.`); },
    () => { const p = sec(liste); return S(2, `“${p[0]}” için doğru açıklama hangisidir?`, [p[1], ...uc(liste.filter(x => x !== p)).map(x => x[1])], `${p[0]}: ${p[1]}.`); }
  ].concat(ek2), n);
  const kart = liste => liste.map(x => [x[1], x[0]]);

  // =====================================================================
  // e9 · Hikâye türü
  // =====================================================================
  const L9 = [["Hikâye", "Yaşanmış ya da yaşanabilir bir olay veya durumu kısaca anlatan kurmaca tür"], ["Tema", "Metnin soyut olan temel duygu ve düşüncesi"], ["Konu", "Temanın somutlaştırılmış, sınırlandırılmış hâli"], ["Çatışma", "Farklı istek ve düşüncelerden doğan, olayı ilerleten anlaşmazlık"], ["Mekân", "Olayın geçtiği yer"], ["Zaman", "Olayın yaşandığı an ya da dönem"], ["Kişi kadrosu", "Olayla ilişkisi olan varlıkların tümü"], ["Kurmaca", "Yazarın hayal dünyasında yeniden kurduğu gerçeklik"], ["Betimleme", "Kişi ve yeri zihinde canlandıran anlatım"], ["Öyküleme", "Olayları hareket ve sıra içinde aktaran anlatım"], ["Başkahraman", "Olayların çevresinde döndüğü ana kişi"]];
  const D9 = [["Hikâyede genellikle tek bir ana olay bulunur.", "Kısa bir anlatıdır."], ["Hikâyede kişilerin hayatının kısa bir bölümü anlatılır.", "Tüm ömür anlatılmaz."], ["Tema soyut, konu ise somuttur.", "Konu temanın somutlaşmış hâlidir."], ["Hikâyede olaylar kurmacadır.", "Gerçeğe benzese de yazar yeniden kurar."], ["Hikâyede betimleyici ve öyküleyici anlatım kullanılır.", "Biri canlandırır, öteki olayı aktarır."]];
  const Y9 = [["Hikâyede kişiler romandaki kadar ayrıntılı işlenir.", "Kişiler derinlemesine anlatılmaz."], ["Hikâye her zaman kahramanın tüm hayatını anlatır.", "Kısa bir bölüm anlatılır."], ["Tema, olayın geçtiği yerin adıdır.", "Tema temel duygu ya da düşüncedir."], ["Hikâyede çatışma bulunamaz.", "Çatışma olayları geliştirir."], ["Hikâye yalnızca bilgi veren öğretici bir metindir.", "Edebî ve kurmaca bir metindir."]];

  const e9 = {
    id: "e9", ad: "Hikâye Türü: Yapı Unsurları, Konu ve Tema", sayfa: "75-76, 84, 87-90",
    anlatim: `
<p>Yaşanmış ya da yaşanabilecek bir olayı veya durumu kısaca anlatan kurmaca türe <b>hikâye</b> (öykü) denir. “Anlam arayışı” temasında amaç, metnin yalnız ne anlattığını değil <b>ne demek istediğini</b> bulmaktır.</p>
<h3>Hikâyenin yapı unsurları</h3>
${tablo(["Unsur", "Sorduğu soru"], [["<b>Olay / durum</b>", "Ne oluyor?"], ["<b>Kişiler</b>", "Kim yaşıyor?"], ["<b>Mekân</b>", "Nerede?"], ["<b>Zaman</b>", "Ne zaman?"], ["<b>Anlatıcı</b>", "Kim anlatıyor?"]])}
<ul>
<li>Genellikle <b>tek bir ana olay</b> vardır.</li>
<li>Kişi sayısı azdır; özellikleri derinlemesine işlenmez.</li>
<li>Hayatın tamamı değil, <b>kısa bir kesiti</b> anlatılır.</li>
<li><b>Edebî dil</b> ağır basar; <b>betimleyici</b> ve <b>öyküleyici</b> anlatım kullanılır.</li>
</ul>
<h3>Konu, tema, çatışma</h3>
<p><b>Tema</b> metnin soyut temel duygu ve düşüncesidir (özlem, doğa sevgisi). <b>Konu</b> temanın somutlaşmış hâlidir (köyünü özleyen bir işçinin dönüş yolculuğu). Tema; konuyu, kişileri, mekânı, zamanı ve çatışmaları çevresinde toplayan bir atmosfer gibidir.</p>
<p><b>Çatışma</b>: farklı fikir, özellik ya da hayat tarzlarından doğan anlaşmazlık. Yazar kişileri sorunlarla karşılaştırır; sorunlar çatışma doğurur, çatışma olayı geliştirir.</p>
${ek("Çatışma kişi ile kişi, kişi ile toplum, kişi ile doğa ya da kişinin kendi içinde olabilir.")}
${dikeyAkis("Metne yaklaşma sırası", ["Oku: olay ne?", "Kişi, yer, zaman", "Çatışma ne?", "Konu (somut)", "Tema (soyut) ve iletiler"])}
${ornek("Küçük bir hikâye çözümlemesi", ["Olay: Dedesinden kalan saati tamir ettirmek isteyen bir çocuk, ustanın dükkânında bir gün geçirir.", "Mekân: eski bir saatçi dükkânı. Zaman: bir kış günü.", "Çatışma: çocuk acele eder, usta sabır ister.", "Konu: bir saatin onarılması. Tema: sabır ve hatıraya bağlılık."])}
<h3>Okuma stratejisi</h3>
<p><b>Sesli okuma</b> ses zenginliği ve ahenk kazandırır, sanat metinlerini yorumlamada yararlıdır. <b>Sessiz okuma</b> daha hızlıdır; mırıldanmak sessiz okuma sayılmaz. Şiiri sesli, uzun romanı sessiz okumak uygun olabilir.</p>
${karistirma(["<b>Konu</b> somut, <b>tema</b> soyuttur.", "<b>Betimleme</b> resim çizer gibi gösterir; <b>öyküleme</b> olayı yürütür.", "Hikâye gerçeğe benzese de <b>kurmacadır</b>."])}
${ozet(["Unsurlar: olay, kişi, yer, zaman, anlatıcı.", "Çatışma olayı ilerletir.", "Tema soyut, konu somuttur."])}`,
    basit: `<p>Arkadaşına “Dün başıma ne geldi!” diye anlattığın kısa olayı düşün: birileri var, bir yer, bir zaman ve bir sorun var. Hikâye de böyle, ama yazar <b>kurgular</b>.</p><p>“Ne anlatıyor?” → <b>konu</b>. “Hangi duyguyu veriyor?” → <b>tema</b>.</p>`,
    maddeler: ["Hikâyenin tanımını yaptım", "Yapı unsurlarını saydım", "Konu ile temayı örnekle ayırdım", "Çatışmayı açıkladım", "Betimleme ve öykülemeyi ayırdım"],
    sorular: [
      S(1, "Metnin soyut olan temel duygu ve düşüncesine ne denir?", ["Tema", "Mekân", "Olay örgüsü", "Anlatıcı"], "Tema soyuttur."),
      S(1, "Hikâyede olayın geçtiği yere ne ad verilir?", ["Mekân", "Zaman", "Tema", "Çatışma"], "Mekân."),
      S(1, "Hikâyedeki anlaşmazlık durumuna ne denir?", ["Çatışma", "Betimleme", "Kurmaca", "Başlık"], "Çatışma olayları geliştirir."),
      S(1, "Aşağıdakilerden hangisi hikâyenin yapı unsurlarından değildir?", ["Kafiye", "Kişi", "Mekân", "Zaman"], "Kafiye şiirle ilgilidir."),
      S(1, "Kişi ve yerleri okurun zihninde canlandırmak için hangi anlatımdan yararlanılır?", ["Betimleyici anlatım", "Öyküleyici anlatım", "Kanıtlayıcı anlatım", "Tartışmacı anlatım"], "Betimleme canlandırır."),
      S(1, "Olayları aktarmak için daha çok hangi anlatım kullanılır?", ["Öyküleyici anlatım", "Tanımlayıcı anlatım", "Sayısal anlatım", "Emredici anlatım"], "Öyküleme."),
      K(1, "Olayları yaşayan ve hikâyede en önde olan ana kişiye ne denir?", ["başkahraman", "ana kahraman", "kahraman"], "Başkahraman."),
      K(1, "Yazarın hayalinde yeniden kurduğu gerçeklik için hangi sözcük kullanılır?", ["kurmaca", "kurgu"], "Kurmaca."),
      S(2, "“Gurbet” teması işlenen bir hikâyenin konusu aşağıdakilerden hangisi olabilir?", ["Yurt dışında çalışan bir babanın bayramda eve dönememesi", "Gurbet", "Özlem", "Ayrılık"], "Konu somuttur; diğerleri soyut kavramdır."),
      S(2, "Aşağıdakilerden hangisi tema olarak söylenebilir?", ["Doğa sevgisi", "Bir köyde kesilen çınar ağacı", "Ali’nin okul yolunda kaybolması", "Fırıncının sabah ekmek dağıtması"], "Tema soyut bir duygu/kavramdır."),
      S(2, "Hikâye için hangisi söylenemez?", ["Kahramanın bütün ömrü ayrıntılarıyla anlatılır", "Genellikle tek ana olay vardır", "Kişi kadrosu dardır", "Edebî dil kullanılır"], "Kısa bir kesit anlatılır."),
      S(2, "Hangisinde bir çatışma vardır?", ["Kız okumak isterken ailesi onu çalıştırmak istiyor.", "Sabah güneş doğdu.", "Masada üç kitap duruyor.", "Köy bir ovanın ortasındadır."], "Karşıt istekler var."),
      S(2, "Sessiz okuma için hangisi doğrudur?", ["Sesli okumaya göre anlamı daha hızlı kavramaya yardım eder", "Sözcükleri mırıldanarak yapılır", "Yalnız şiirde kullanılır", "Gözler kullanılmaz"], "Mırıldanmak hızı düşürür."),
      S(2, "“Yaşlı balıkçının elleri halat gibi sert, yüzü güneşten kavrulmuştu.” cümlesinde hangi anlatım ağır basar?", ["Betimleme", "Öyküleme", "Tartışma", "Tanımlama"], "Görünüş canlandırılıyor."),
      S(2, "“Kapıyı açtı, merdivenleri koşarak indi ve durağa yetişti.” cümlesinde hangi anlatım ağır basar?", ["Öyküleme", "Betimleme", "Açıklama", "Tanımlama"], "Art arda hareketler var."),
      S(2, "Hikâyedeki olayla doğrudan ya da dolaylı ilişkisi olan varlıkların tümüne ne denir?", ["Kişi kadrosu", "Anlatım biçimi", "Ana fikir", "Mekân"], "Kişi kadrosu."),
      K(2, "Hikâyede “ne zaman?” sorusu hangi yapı unsurunu sorar?", ["zaman"], "Zaman."),
      K(2, "Temanın somutlaştırılmış hâline ne denir?", ["konu"], "Konu."),
      S(3, "Bir adam kara kışta dağda yolunu bulmaya çalışıyor. Buradaki çatışma en çok hangisidir?", ["Kişi – doğa", "Kişi – kişi", "Kişi – gelenek", "İki toplum arasında"], "Kişi doğayla mücadele ediyor."),
      S(3, "I. Özlem  II. Bir annenin askerdeki oğluna paket hazırlaması  III. Yalnızlık — Hangileri tema olabilir?", ["I ve III", "Yalnız II", "I ve II", "I, II ve III"], "II somut bir konudur."),
      S(3, "Aynı konu (bir ağacın kesilmesi) iki hikâyede farklı temalarla işlenebilir mi?", ["Evet; yazarın bakışına göre doğa sevgisi ya da hatıraya bağlılık öne çıkabilir", "Hayır; her konunun tek teması vardır", "Hayır; ağaç tema olamaz", "Evet; ama yalnız şiirde"], "Tema yazarın işleyişine bağlıdır.")
    ],
    acik: [
      A("Konu ile tema arasındaki farkı kendi örneğinle açıkla.", ["Tema soyut", "Konu somut ve sınırlı", "Uygun örnek"]),
      A("Hikâyede çatışma neden önemlidir?", ["Olayı ilerletir", "Merak uyandırır", "Kişileri tanıtır", "Örnek çatışma"]),
      A("Okuduğun bir hikâyenin hikâye haritasını yaz.", ["Ad ve kişiler", "Mekân ve zaman", "Olaylar", "Tema"]),
      A("Sesli ve sessiz okumayı ne zaman tercih edersin? Nedenleriyle yaz.", ["Sesli: ahenk, yorum", "Sessiz: hız, kavrama", "Metin türü örneği"])
    ],
    uret: ureticiler("e9", "Hikâye türü", D9, Y9, L9),
    kartlar: kart(L9)
  };

  // =====================================================================
  // e10 · Bir Kavak ve İnsanlar
  // =====================================================================
  const L10 = [["Haldun Taner", "“Bir Kavak ve İnsanlar” hikâyesinin yazarı"], ["İhtiyar", "Kavağın altında oturmayı seven, oraya gömülmek isteyen kişi"], ["Fabrikatör", "Kıyıya fabrika kurup ağacı kestiren, çıkarını düşünen kişi"], ["Telefon direği", "Kesilen kavağın dönüştürüldüğü şey"], ["İbibik kuşu", "Açılış töreninde doğanın öcünü alan kuş"], ["Kişileştirme", "İnsan olmayan varlıklara insan özelliği verme"], ["Açık ileti", "Metinde doğrudan söylenen mesaj"], ["Örtük ileti", "Okurun sezip çıkardığı, doğrudan söylenmeyen mesaj"], ["Fabl", "Kahramanları çoğunlukla hayvan olan, ders veren tür"], ["Keşanlı Ali Destanı", "Taner’in Türk edebiyatının ilk epik tiyatrosu sayılan oyunu"]];
  const D10 = [["Hikâyede doğa ile insanın çıkarcılığı çatışır.", "Fabrika doğayı yok eder."], ["Kuşlar, çiçekler ve deniz kişileştirilmiştir.", "Sevinir, küser, ağlarlar."], ["İhtiyarın ölümünden sonra kavak ona benzemeye başlar.", "Köylüler bunu fark eder."], ["Direk yapılan kavak yeniden yaprak açar.", "Doğanın direnişini gösterir."], ["Haldun Taner hem hikâye hem tiyatro türünde eser vermiştir.", "Öyküyle başlayıp tiyatroyla sürdürmüştür."]];
  const Y10 = [["Fabrikatör doğayı korumak için fabrikayı iptal eder.", "Fabrikayı kurar ve ağacı kestirir."], ["Hikâyede hayvanlar hiçbir duygu göstermez.", "Kuşlar küser ve öç almak ister."], ["Kavak kesilince direk olarak hiç kullanılmaz.", "Telefon direği yapılır."], ["Haldun Taner yalnız şiir yazmıştır.", "Hikâye ve tiyatro yazarıdır."], ["Hikâyede deniz mendirek yapılınca daha da canlanır.", "Kıyıyla bağı kesilir."]];

  const e10 = {
    id: "e10", ad: "“Bir Kavak ve İnsanlar” (Haldun Taner)", sayfa: "77-83, 91",
    anlatim: `
<p>Bu hikâyede Haldun Taner, <b>doğa sevgisi</b> ile <b>çıkar hırsını</b> karşı karşıya getirir. Aşağıda hikâyenin kısa özeti var; metni mutlaka kitaptan oku.</p>
<h3>Olay akışı</h3>
${dikeyAkis("Hikâyenin basamakları", ["İhtiyar kavağın altına gömülür", "Kavak ihtiyara benzemeye başlar", "Kıyıya fabrika kurulur, doğa solar", "Kavak kesilip telefon direği yapılır", "Direk bahar gelince yaprak açar", "Fabrikatör onu yok eder; bir kuş öç alır"])}
<h3>Kişiler ve çatışma</h3>
${tablo(["", "İhtiyar", "Fabrikatör"], [["Doğaya bakışı", "sever, seyreder, onunla bütünleşir", "arsa ve maliyet olarak görür"], ["Temsil ettiği", "tabiata bağlılık", "vurdumduymaz çıkarcılık"]])}
<p>Temel çatışma: <b>insanın kazanç hırsı ↔ doğa</b>.</p>
<h3>Anlatım özellikleri</h3>
<ul>
<li><b>Kişileştirme:</b> deniz güler, çiçekler ağlar, kuşlar toplanıp plan yapar.</li>
<li><b>Fabl unsuru:</b> hayvanların konuşması hikâyeye masalsı, etkili bir hava katar.</li>
<li><b>Olağanüstülük:</b> bir direğin yaprak açması.</li>
<li><b>Mizah ve eleştiri:</b> sondaki tören sahnesi güldürürken eleştirir.</li>
<li><b>Bahar:</b> olaylar baharda yenilenir; bu, doğanın yeniden dirilişini düşündürür (yorum).</li>
</ul>
<h3>İletiler</h3>
${tablo(["Açık ileti", "Örtük ileti"], [["Fabrika kıyıdaki canlılara zarar verir.", "Doğayla savaşan insan aslında kendine zarar verir."], ["Fabrikatör ağacı değersiz bulup kestirir.", "Doğa bastırılsa da yeniden hayat bulur."]])}
<h3>Yazar: Haldun Taner (1915-1986)</h3>
<p>İstanbul’da doğdu, Viyana’da felsefe ve tiyatro eğitimi aldı. Öykü ve tiyatro yazdı; geleneksel Türk tiyatrosundan (ortaoyunu, meddah, Karagöz) yararlandı. <b>Keşanlı Ali Destanı</b> ilk epik tiyatro örneğimiz sayılır. Hikâye kitapları: On İkiye Bir Var, Şişhane’ye Yağmur Yağıyordu, Konçinalar.</p>
${hatirla("Konu ve tema", "Konu: bir kıyıda ağacın ve doğanın fabrika yüzünden yok edilmesi. Tema: doğa sevgisi.")}
${karistirma(["<b>Açık ileti</b> metinde görünür; <b>örtük ileti</b> sezilir.", "Fabl özelliği taşıması metni <b>fabl</b> yapmaz; bu bir <b>hikâyedir</b>."])}
${ozet(["Tema: doğa sevgisi.", "Çatışma: çıkar ↔ tabiat.", "Kişileştirme ve mizahla güçlü anlatım."])}`,
    basit: `<p>Bir dede çok sevdiği ağacın altına gömülüyor; ağaç sanki dedeye dönüşüyor. Sonra zengin bir adam fabrika için ağacı kestiriyor. Ağaç direk olsa bile yeniden yaprak veriyor.</p><p>Yazar “Doğa canlıdır, ona kıyma” diyor.</p>`,
    maddeler: ["Olayı sırayla anlattım", "İhtiyar ve fabrikatörü karşılaştırdım", "Kişileştirmeye örnek verdim", "Açık ve örtük iletiyi ayırdım", "Yazarı tanıttım"],
    sorular: [
      S(1, "“Bir Kavak ve İnsanlar” hikâyesinin yazarı kimdir?", ["Haldun Taner", "Sait Faik Abasıyanık", "Halide Edip Adıvar", "Oktay Akbal"], "Haldun Taner."),
      S(1, "Hikâyenin teması en çok hangisidir?", ["Doğa sevgisi", "Askerlik", "Okul arkadaşlığı", "Para biriktirmenin yararı"], "Tabiatın korunması öne çıkar."),
      S(1, "İhtiyar nereye gömülmek istemiştir?", ["Sahildeki kavağın altına", "Fabrikanın bahçesine", "Şehir meydanına", "Bir dağın tepesine"], "Sevdiği ağacın altına."),
      S(1, "Kesilen kavak neye dönüştürülür?", ["Telefon direğine", "Gemi direğine", "Masaya", "Kapıya"], "Telefon direği."),
      S(1, "Ağacı kestiren kimdir?", ["Fabrikatör", "İhtiyar", "Köylü kadın", "Mimar çocuk"], "Fabrikatör."),
      S(1, "Açılış töreninde kuşların öcünü hangi kuş alır?", ["İbibik", "Baykuş", "Ağaçkakan", "Saksağan"], "İbibik gönüllü olur."),
      K(1, "Kıyıya ne kurulacağı için doğa zarar görür?", ["fabrika"], "Fabrika."),
      K(1, "Hikâyede kesilen ağacın türü nedir?", ["kavak"], "Kavak."),
      S(2, "Hikâyedeki temel çatışma hangisidir?", ["Çıkar hırsı ile doğa", "İki kardeşin miras kavgası", "Öğretmen ile öğrenci", "Köylülerin iki takımı"], "Fabrika – tabiat."),
      S(2, "“Deniz kumsalda köpüklerini göstererek gülüyordu.” türünden anlatımda hangi sanat vardır?", ["Kişileştirme", "Tezat", "Sayma", "Tanımlama"], "Denize insan özelliği verilmiş."),
      S(2, "Hikâyede fabl havası veren özellik hangisidir?", ["Hayvanların konuşup plan yapması", "Tarihî olayların anlatılması", "Fabrikanın ölçülerinin verilmesi", "Metnin şiir biçiminde olması"], "Hayvan kahramanlar konuşur."),
      S(2, "Aşağıdakilerden hangisi örtük ileti olabilir?", ["Doğaya kıyan insan sonunda kendine de zarar verir", "Fabrikatör bir konuşma yapar", "Törende bando çalar", "Kavak sahildedir"], "Metinde doğrudan söylenmez."),
      S(2, "Fabrikatör için kıyının değeri neden kaynaklanır?", ["Maliyetin düşük olmasından", "Manzarasının güzelliğinden", "Kuşların çokluğundan", "İhtiyarın hatırasından"], "Deniz yoluyla ucuz taşıma."),
      S(2, "Haldun Taner’in ilk epik tiyatro örneği sayılan eseri hangisidir?", ["Keşanlı Ali Destanı", "Dağa Çıkan Kurt", "Kırk Yıl", "Günce"], "1964’te sahnelendi."),
      S(2, "Aşağıdakilerden hangisi Haldun Taner’in hikâye kitabıdır?", ["Şişhane’ye Yağmur Yağıyordu", "Bir Devrin Romanı", "Eşref Saat", "Çile"], "Şişhane’ye Yağmur Yağıyordu."),
      S(2, "Direğin yaprak açması neyi simgeler?", ["Doğanın direncini ve yeniden dirilişini", "Fabrikanın başarısını", "Telefonun bozulmasını", "Kışın geldiğini"], "Tabiat yok olmuyor."),
      K(2, "İnsan olmayan varlıklara insan özelliği verme sanatına ne denir?", ["kişileştirme", "teşhis"], "Kişileştirme (teşhis)."),
      S(3, "“Doğayla savaşı kazanırsak kaybederiz.” sözü hikâyenin hangi düşüncesiyle örtüşür?", ["Doğayı yok eden insanın kendi yaşam kaynağını da yok ettiği", "Her savaşın bir kazananı olduğu", "Fabrikaların her zaman yararlı olduğu", "Ağaçların direk olmak için yetiştiği"], "İnsan doğaya bağlıdır."),
      S(3, "Hikâyenin sonunda fabrikatörün hazırlıklı konuşmasını sürdürmesi onun hangi özelliğini gösterir?", ["Olanlardan ders çıkarmayan pişkinliğini", "Doğadan özür dilemesini", "Fabrikadan vazgeçmesini", "Utancından susmasını"], "Kendini haklı göstermeye devam eder."),
      S(3, "I. Kişileştirme  II. Olağanüstü olay  III. Yalnız nesnel bilgi verme — Hikâyede hangileri görülür?", ["I ve II", "Yalnız III", "II ve III", "I, II ve III"], "Metin kurmacadır, öğretici bilgi metni değildir.")
    ],
    acik: [
      A("İhtiyar ile fabrikatörün doğaya tutumunu karşılaştır.", ["İhtiyar: sevgi, bütünleşme", "Fabrikatör: çıkar, maliyet", "Kendi değerlendirmen"]),
      A("Hikâyedeki açık ve örtük iletileri yaz.", ["En az bir açık ileti", "En az bir örtük ileti", "İkisinin farkı"]),
      A("Fabl özellikleri hikâyeye ne kazandırmış?", ["Kuşların konuşması, plan yapması", "Etkileyicilik, mizah", "Doğanın tepkisini görünür kılma"]),
      A("Hikâyeyi farklı bir sonla yeniden kur.", ["Kişiler korunmuş", "Mantıklı bir son", "Bir ileti"])
    ],
    uret: ureticiler("e10", "“Bir Kavak ve İnsanlar”", D10, Y10, L10),
    kartlar: kart(L10)
  };

  // =====================================================================
  // e11 · Hişt Hişt ve Herkesin Dostu
  // =====================================================================
  const L11 = [["Sait Faik Abasıyanık", "“Hişt, Hişt!” hikâyesinin yazarı"], ["Stefan Zweig", "“Herkesin Dostu” hikâyesinin yazarı"], ["Anton", "Mesleği olmayan ama herkesin yardımına koşan kişi"], ["Yaşama sevinci", "“Hişt, Hişt!” hikâyesinin temel duygusu"], ["Ünlem", "Hikâyenin adında ve içinde yinelenen ses türü"], ["Kene", "Anton’un köpekten çıkardığı şey"], ["Alemdağ’da Var Bir Yılan", "“Hişt, Hişt!”in yer aldığı kitap"], ["Kanaatkârlık", "Gerekenden fazlasını istememe"], ["Durum hikâyesi", "Büyük bir olaydan çok bir anı ve duyguyu işleyen hikâye"]];
  const D11 = [["“Hişt, Hişt!” hikâyesinde anlatıcı gizemli bir sesin kaynağını arar.", "Ses nereden gelirse gelsin, onu yaşama bağlar."], ["Anton günlük ihtiyacından fazla para almak istemez.", "Kanaatkârdır."], ["“Herkesin Dostu”nda anlatıcı köpeğiyle gezerken Anton’la tanışır.", "Köpeğe kene musallat olmuştur."], ["“Hişt, Hişt!”te yazar bir ünlemi başlık yapmıştır.", "Yineleme metne ahenk ve merak katar."], ["Anton kasabada herkesçe sevilir.", "Herkes selam verir, yardım ister."]];
  const Y11 = [["Anton zengin bir toprak sahibidir.", "Yoksul kılıklıdır; belli bir işi yoktur."], ["“Hişt, Hişt!” bir savaşı anlatan destandır.", "Bir adamın iç dünyasını anlatan hikâyedir."], ["Anton paraya çok düşkündür.", "Fazlasını geri çevirir."], ["“Hişt, Hişt!” hikâyesini Haldun Taner yazmıştır.", "Sait Faik Abasıyanık yazmıştır."], ["Anton yalnız bir tek işi yapabilir.", "Tamir, garsonluk, satıcılık gibi çok iş yapar."]];

  const e11 = {
    id: "e11", ad: "“Hişt, Hişt!” ve “Herkesin Dostu”", sayfa: "85-86, 92-97",
    anlatim: `
<p>Kitaptaki iki ders içi hikâye, olaydan çok <b>insanı ve hayata bakışı</b> öne çıkarır.</p>
<h3>Hişt, Hişt! — Sait Faik Abasıyanık</h3>
<p>Evden sinirli çıkan anlatıcı yürürken arkasından “hişt” diye bir ses duyar. Kuş mu, böcek mi, eşek mi, bahçıvan mı? Bir türlü bulamaz. Sonunda sesin kimden geldiği değil, <b>gelmesi</b> önemli olur: insanı hayata bağlayan bir çağrı gibidir.</p>
<ul>
<li>Temel duygu: <b>yaşama sevinci</b>.</li>
<li>Anlatıcı birinci kişidir (“yürüyordum”).</li>
<li>Başlıktaki <b>ünlemin yinelenmesi</b> merak ve ahenk sağlar.</li>
<li>Renk ve tatlarla yapılan betimlemeler (çağla bademi renkli keçi gibi) dikkat çeker.</li>
<li>Kitabı: <b>Alemdağ’da Var Bir Yılan</b>.</li>
</ul>
<h3>Herkesin Dostu — Stefan Zweig</h3>
<p>Anlatıcının köpeğine kene yapışır; yoksul görünümlü bir yabancı onu ustaca çıkarır. Bu, <b>Anton</b>’dur: belli mesleği yoktur ama neye ihtiyaç varsa yapar, günlük geçimine yetenden fazlasını almaz. Kendisine eski giysiler verilince bir kısmını başka ihtiyaç sahiplerine yönlendirir. Anlatıcı, para dertlerine kapıldığında Anton’u hatırlayıp rahatlar.</p>
<ul>
<li>Tema: <b>yardımseverlik ve kanaatkârlık</b>, insan sevgisi.</li>
<li>Yoksul görünüş ile zengin kişilik arasındaki karşıtlık dikkat çeker.</li>
</ul>
${tablo(["Ölçüt", "Hişt, Hişt!", "Herkesin Dostu"], [["Ağır basan", "duygu, iç dünya", "bir kişinin karakteri"], ["Tema", "yaşama sevinci", "yardımseverlik, kanaatkârlık"], ["Anlatıcı", "birinci kişi", "birinci kişi"]])}
${ek("Büyük bir olay örgüsünden çok bir anı ya da duyguyu işleyen hikâyelere “durum hikâyesi” denir; Sait Faik bunun önemli yazarlarındandır.")}
${karistirma(["<b>Hişt, Hişt!</b> → Sait Faik; <b>Herkesin Dostu</b> → Stefan Zweig; <b>Bir Kavak ve İnsanlar</b> → Haldun Taner."])}
${ozet(["Biri yaşama sevincini, öteki cömert ve kanaatkâr bir insanı anlatır.", "İkisinde de sade olaylardan derin anlam çıkar."])}`,
    basit: `<p><b>Hişt, Hişt!</b>: Canı sıkkın bir adam yürürken biri “hişt” diyor gibi oluyor. Kimin dediğini bulamasa da içi canlanıyor.</p><p><b>Herkesin Dostu</b>: Anton az parayla mutlu yaşayan, herkese yardım eden biri.</p>`,
    maddeler: ["İki hikâyenin yazarını söyledim", "“Hişt” sesinin anlamını yorumladım", "Anton’un değerlerini saydım", "İki hikâyenin temasını karşılaştırdım"],
    sorular: [
      S(1, "“Hişt, Hişt!” hikâyesinin yazarı kimdir?", ["Sait Faik Abasıyanık", "Haldun Taner", "Stefan Zweig", "Halide Nusret Zorlutuna"], "Sait Faik."),
      S(1, "“Herkesin Dostu” hikâyesinin yazarı kimdir?", ["Stefan Zweig", "Sait Faik Abasıyanık", "Oktay Akbal", "Nurullah Ataç"], "Stefan Zweig."),
      S(1, "“Hişt, Hişt!” hikâyesinde öne çıkan temel duygu hangisidir?", ["Yaşama sevinci", "Gurbet", "Kıskançlık", "Vatanseverlik"], "Ses, insanı yaşama bağlar."),
      S(1, "Anton’un en belirgin özelliği hangisidir?", ["Herkese yardım etmesi", "Çok para biriktirmesi", "İnsanlardan kaçması", "Hayvanlardan korkması"], "Herkesin yardımına koşar."),
      S(1, "Anton anlatıcıyla ilk kez ne sayesinde tanışır?", ["Köpekteki keneyi çıkarması", "Araba satması", "Ders vermesi", "Kitap ödünç alması"], "Köpeğe yardım eder."),
      K(1, "“Hişt, Hişt!”te tekrar eden “hişt” sözcüğü hangi sözcük türüdür?", ["ünlem"], "Seslenme ünlemi."),
      K(1, "“Herkesin Dostu” hikâyesindeki yardımsever kişinin adı nedir?", ["anton"], "Anton."),
      S(2, "Anton için hangisi söylenemez?", ["Verilen her parayı memnuniyetle fazlasıyla alır", "Belli bir mesleği yoktur", "Çeşitli işler yapar", "Kasabada sevilir"], "Fazlasını almaz."),
      S(2, "“Hişt, Hişt!” hikâyesinde anlatıcı hangi kişi ağzıyla konuşur?", ["Birinci tekil kişi", "İkinci çoğul kişi", "Yalnız üçüncü çoğul kişi", "Anlatıcı yoktur"], "“Yürüyordum.”"),
      S(2, "Anton kendisine verilen giysiler arasından yalnız gerekeni seçiyor. Bu hangi değeri gösterir?", ["Kanaatkârlık", "Hırs", "Kibir", "Tembellik"], "İhtiyacı kadar alır."),
      S(2, "“Hişt” sesinin kaynağının bulunamaması hikâyeye en çok ne katar?", ["Merak ve farklı yorumlara açıklık", "Kesin bilimsel bilgi", "Tarih sırası", "Kafiye"], "Okur anlamı arar."),
      S(2, "“Hişt, Hişt!” hangi kitapta yer alır?", ["Alemdağ’da Var Bir Yılan", "Konçinalar", "Dağa Çıkan Kurt", "Kırk Yıl"], "Sait Faik’in kitabı."),
      S(2, "Anlatıcı sonraki yıllarda Anton’u ne zaman hatırlar?", ["Küçük para meselelerini dert ettiğinde", "Yalnız köpeğini yıkarken", "Fabrika açılışında", "Savaş haberlerinde"], "Anton’un sakin yaşamı ona yol gösterir."),
      S(2, "“Herkesin Dostu”nda Anton’un yoksul görünüşü ile kişiliği arasında nasıl bir ilişki vardır?", ["Dışı yoksul ama gönlü zengin bir insan çizilir", "Yoksul olduğu için kötüdür", "Görünüşü hiç anlatılmaz", "Aslında zengin bir tüccardır"], "Karşıtlık temayı güçlendirir."),
      S(2, "Her iki hikâyede ortak olan hangisidir?", ["Anlatıcının olayları kendi ağzından aktarması", "Kahramanların hayvan olması", "Kurtuluş Savaşı’nı anlatmaları", "Şiir biçiminde yazılmaları"], "İkisi de birinci kişiyle anlatılır."),
      S(2, "Anton’un bakışı hikâyede nasıl anlatılır?", ["Sakin ve güven veren", "Öfkeli", "Korkutucu", "Küçümseyen"], "Açık mavi gözlerle sakin gülümser."),
      K(2, "Gerekenden fazlasını istememe, azla yetinme erdemine ne denir?", ["kanaatkarlık", "kanaat", "tokgözlülük"], "Kanaatkârlık."),
      S(3, "“Nereden gelirse gelsin, yeter ki bir ses gelsin.” düşüncesi hikâyede neyi vurgular?", ["İnsanın hayatla ve başkalarıyla bağ kurma ihtiyacını", "Sessizliğin her şeyden iyi olduğunu", "Seslerin bilimsel ölçümünü", "Kuşların zararını"], "Ses, yalnızlığı kırar."),
      S(3, "Bir okur “Hişt” sesini anlatıcının iç sesi, öbürü doğanın çağrısı sayıyor. Bu durum neyi gösterir?", ["Edebî metnin farklı yorumlanabileceğini", "Okurlardan birinin metni okumadığını", "Metnin öğretici olduğunu", "Temanın bulunmadığını"], "Sanat metni çok anlamlıdır."),
      S(3, "Anton’a benzer bir karakterin yer aldığı yeni hikâyenin teması en çok ne olur?", ["Karşılık beklemeden yardım", "Kazanç hırsı", "Öç alma", "Yarışı kazanma"], "Anton’un değeri budur.")
    ],
    acik: [
      A("“Hişt” sesi sence neyi temsil ediyor? Metinden gerekçe göster.", ["Bir yorum", "Metinden dayanak", "Yaşama sevinciyle bağlantı"]),
      A("Anton’un değerlerini yaz ve ona benzeyen bir karakterle karşılaştır.", ["Yardımseverlik, kanaatkârlık", "Bir karakter", "Benzerlik ve fark"]),
      A("İki hikâyenin temalarını ve anlatımlarını karşılaştır.", ["Yaşama sevinci", "Yardımseverlik", "Anlatıcı ve dil"]),
      A("Anton’la bir sosyal sorumluluk projesi yapsaydın ne yapardınız?", ["İnsanlara yönelik", "Hayvan ya da doğaya yönelik", "Karaktere uygunluk"])
    ],
    uret: ureticiler("e11", "“Hişt, Hişt!” ve “Herkesin Dostu”", D11, Y11, L11),
    kartlar: kart(L11)
  };

  // =====================================================================
  // e12 · Anı türü
  // =====================================================================
  const L12 = [["Anı", "Yaşananların üzerinden zaman geçtikten sonra yazıldığı tür"], ["Günlük", "Olayların günü gününe, tarih atılarak yazıldığı tür"], ["Otobiyografi", "Kişinin kendi hayatını kendisinin anlattığı tür"], ["Babürname", "Türk edebiyatında ilk anı eseri kabul edilen yapıt"], ["Göktürk Yazıtları", "Söylev ve anı özelliği taşıyan ilk yazılı Türk metinleri"], ["Halit Ziya Uşaklıgil", "Anılarını Kırk Yıl adlı eserde yazan sanatçı"], ["Nurullah Ataç", "Günce adlı eseri olan yazar"], ["Öğretici metin", "Bilgi vermek amacıyla yazılan, sözcükleri gerçek anlamlı metin"], ["Edebî metin", "Kurmaca olan, sezdiren ve çağrıştıran sanat metni"]];
  const D12 = [["Anıda anlatılanlar gerçek yaşama dayanır.", "Kurmaca değildir."], ["Anı, olaylardan bir süre sonra yazılır.", "Günlükten farkı budur."], ["Anıda yazarın kişisel bakışı ve duyguları vardır.", "Öznel olabilir."], ["Anılar yazıldıkları dönem hakkında bilgi verir.", "Belge değeri taşır."], ["Anıda betimleme ve geriye dönüş kullanılabilir.", "Hikâyeye benzer yapısı vardır."]];
  const Y12 = [["Anı, olaylar yaşanırken her gün yazılır.", "Bu günlüktür."], ["Anı tamamen hayal ürünü olaylardan oluşur.", "Gerçek yaşantıya dayanır."], ["Anıda yazar kendinden hiç söz edemez.", "Kendi yaşadıklarını anlatır."], ["Otobiyografi ile anı arasında hiçbir fark yoktur.", "Anı çevreye ve döneme de geniş yer verir."], ["Türk edebiyatında anı türü hiç örnek vermemiştir.", "Babürname ve pek çok eser vardır."]];

  const e12 = {
    id: "e12", ad: "Anı Türü (ve Günlük, Otobiyografi)", sayfa: "98-99, 106-115",
    anlatim: `
<p>Bir kişinin yaşadıklarını, gördüklerini, <b>aradan zaman geçtikten sonra</b> kendi bakışıyla yazdığı türe <b>anı</b> (hatıra) denir. Anı, hayatın bir bölümünün sonradan çekilmiş fotoğrafı gibidir.</p>
<h3>Özellikleri</h3>
<ul>
<li>Anlatılanlar <b>gerçek</b> yaşama aittir; çoğunlukla birinci kişiyle anlatılır.</li>
<li>Yazar duygu ve düşüncesini katar.</li>
<li>Hikâyeye benzer: plan, betimleme, geriye dönüş, ima ve sembol kullanılabilir.</li>
<li>Dönemin toplumunu, âdetlerini, sorunlarını yansıtır; <b>belge</b> değeri taşır.</li>
<li>Edebî sayılması için sağlam ve sürükleyici bir dil gerekir.</li>
</ul>
<h3>Benzer türlerden farkı</h3>
${tablo(["Tür", "Ne zaman yazılır?", "Neyi anlatır?"], [["<b>Anı</b>", "sonradan", "kişi + çevre, dönem, olayların nedenleri"], ["<b>Günlük</b>", "günü gününe", "o günün olay ve duyguları"], ["<b>Otobiyografi</b>", "sonradan", "esas olarak kişinin kendi hayatı"]])}
<h3>Tarihçesi</h3>
<ul>
<li>Batı’da MÖ 2. yüzyıla uzanır; <b>17. yüzyılda</b> yaygınlaşmıştır.</li>
<li><b>Göktürk (Kök Türk) Yazıtları</b> anı özelliği de taşır.</li>
<li><b>Babürname</b> (Babür Şah, 16. yy) Türk edebiyatında ilk anı eseri sayılır.</li>
<li>Divan edebiyatında seyahatname, sefaretname, tezkire gibi eserlerde anı parçaları bulunur; <b>Tanzimat</b>’tan sonra tür yaygınlaşır.</li>
</ul>
<h3>Kitaptaki örnekler</h3>
<p>Halit Ziya Uşaklıgil, <i>Kırk Yıl</i> (ailesi ve çocukluğu). Afet İnan’ın Atatürk’le ilgili hatıraları (Atatürk’ün güreş sevgisi). Nurullah Ataç’ın <i>Günce</i>’si ise günlük örneğidir.</p>
<h3>Anı kurmacaya kaynak olur</h3>
<p>Ömer Seyfettin’in “Kaşağı” ve “İlk Namaz” hikâyeleri, Peyami Safa’nın <i>Dokuzuncu Hariciye Koğuşu</i> anıdan yararlanır. Halide Edip’in “Kabak Çekirdekçi” hikâyesi de anı havası taşır: kızını okutmak için çekirdek satan yoksul bir babayı anlatır.</p>
<h3>Öğretici metin mi, edebî metin mi?</h3>
${tablo(["Öğretici", "Edebî (sanat)"], [["bilgi verir", "hissettirir, sezdirir"], ["gerçek anlam, açıklık", "imge, sembol, çağrışım"], ["gezi yazısı, anı, deneme, makale, fıkra, eleştiri", "şiir, hikâye, roman, masal, destan, tiyatro"]])}
<p>Edebî metinler: coşku ve heyecanı dile getirenler (şiir) ve olay çevresinde gelişenler (anlatmaya bağlı: hikâye, roman; göstermeye bağlı: tiyatro).</p>
${karistirma(["<b>Anı</b> sonradan, <b>günlük</b> günü gününe yazılır.", "Anı <b>öğretici</b> metinler arasında sayılır ama edebî değer taşıyabilir.", "“Kabak Çekirdekçi” <b>hikâyedir</b>."])}
${ozet(["Anı: gerçek + sonradan + kişisel bakış.", "İlk örnek sayılan: Babürname.", "Döneme ışık tutar."])}`,
    basit: `<p>İlkokulun ilk gününü bugün anlatıp yazarsan bu <b>anı</b>dır. O akşam yazsaydın <b>günlük</b> olurdu. Doğduğundan bugüne bütün hayatını yazarsan <b>otobiyografi</b> olur.</p>`,
    maddeler: ["Anının tanımını yaptım", "Günlük ve otobiyografiden ayırdım", "Tarihçesinden iki bilgi verdim", "Öğretici ve edebî metni ayırdım"],
    sorular: [
      S(1, "Yaşananların üzerinden zaman geçtikten sonra yazıldığı tür hangisidir?", ["Anı", "Günlük", "Masal", "Roman"], "Anı."),
      S(1, "Olayların günü gününe yazıldığı tür hangisidir?", ["Günlük", "Anı", "Otobiyografi", "Destan"], "Günlük."),
      S(1, "Türk edebiyatında ilk anı eseri kabul edilen yapıt hangisidir?", ["Babürname", "Kırk Yıl", "Günce", "Çile"], "Babür Şah, 16. yy."),
      S(1, "Kırk Yıl adlı anı kitabı kimindir?", ["Halit Ziya Uşaklıgil", "Nurullah Ataç", "Haldun Taner", "Sait Faik"], "Halit Ziya."),
      S(1, "Aşağıdakilerden hangisi öğretici metindir?", ["Makale", "Şiir", "Masal", "Roman"], "Makale bilgi verir."),
      S(1, "Aşağıdakilerden hangisi edebî (sanat) metnidir?", ["Hikâye", "Makale", "Kullanım kılavuzu", "Ansiklopedi maddesi"], "Hikâye kurmacadır."),
      K(1, "Kişinin kendi hayatını kendisinin anlattığı türe ne denir?", ["otobiyografi", "öz yaşam öyküsü", "özyaşam öyküsü"], "Otobiyografi."),
      K(1, "Anı sözcüğünün eş anlamlısı olan Arapça kökenli sözcük nedir?", ["hatıra"], "Hatıra."),
      S(2, "Anıyı günlükten ayıran temel özellik hangisidir?", ["Olaylardan sonra, hatırlanarak yazılması", "Gerçek olaylara dayanması", "Birinci kişiyle anlatılabilmesi", "Duyguya yer vermesi"], "Ötekiler ikisinde de olabilir."),
      S(2, "Anı ile otobiyografi için hangisi doğrudur?", ["Anı, dönem ve çevre hakkında da geniş bilgi verir", "Otobiyografi tamamen kurmacadır", "Anıda yazar hiç görünmez", "Otobiyografi günü gününe yazılır"], "Otobiyografi kişiyle sınırlıdır."),
      S(2, "Aşağıdakilerden hangisi anı için söylenemez?", ["Gerçeklikle ilgisi olmayan bir hayal ürünüdür", "Belge değeri taşıyabilir", "Kişisel bakış içerir", "Dönemin âdetlerini yansıtabilir"], "Anı gerçeğe dayanır."),
      S(2, "Batı’da anı türü hangi yüzyılda önem kazanıp yaygınlaşmıştır?", ["17. yüzyıl", "5. yüzyıl", "10. yüzyıl", "21. yüzyıl"], "17. yy."),
      S(2, "Anı türünden yararlanılarak yazılan hikâye hangisidir?", ["Kaşağı", "Dede Korkut", "Kerem ile Aslı", "Ergenekon"], "Ömer Seyfettin, Kaşağı."),
      S(2, "Göstermeye bağlı edebî metin hangisidir?", ["Tiyatro", "Roman", "Masal", "Şiir"], "Sahnede gösterilir."),
      S(2, "“Kabak Çekirdekçi” hikâyesinde satıcının asıl amacı nedir?", ["Kızını okutabilmek", "Zengin bir tüccar olmak", "Gazete çıkarmak", "Yeni bir ev almak"], "Sıkıntıyı kızının okulu için çeker."),
      S(2, "Nurullah Ataç’ın Günce adlı eseri hangi türün örneğidir?", ["Günlük", "Roman", "Destan", "Tiyatro"], "Günce = günlük."),
      K(2, "Babürname’yi yazan hükümdar kimdir?", ["babür", "babür şah"], "Babür Şah."),
      S(3, "“Yıllar sonra bile o sabahki sirenleri hatırlıyorum; o zaman henüz sekiz yaşındaydım.” cümlesi hangi türden alınmış olabilir?", ["Anı", "Günlük", "Makale", "Masal"], "Geçmiş sonradan hatırlanıyor."),
      S(3, "“12 Mart. Bugün sınav vardı, akşama kadar yağmur yağdı.” parçası hangi türe aittir?", ["Günlük", "Anı", "Otobiyografi", "Deneme"], "Tarih atılmış, günü gününe."),
      S(3, "Bir tarihçi anıları kaynak olarak kullanırken neden dikkatli olmalıdır?", ["Yazarın öznel bakışı ve unutmaları olabileceği için", "Anılarda hiç olay olmadığı için", "Anılar yalnız şiir olduğu için", "Anılar gelecekten söz ettiği için"], "Başka kaynakla karşılaştırmalı.")
    ],
    acik: [
      A("Anı ile günlüğün benzer ve farklı yönlerini yaz.", ["Gerçeklik, birinci kişi", "Yazılma zamanı", "Örnek"]),
      A("Tanınmış kişilerin anılarını okumak ne kazandırır?", ["Kişi hakkında bilgi", "Dönem ve toplum bilgisi", "Deneyim ve görgü"]),
      A("Çocukluğundan bir anını yaz.", ["Geçmişten bir olay", "Yer ve kişiler", "Duygu ve bugünkü bakış"]),
      A("Öğretici metin ile edebî metin arasındaki farkları yaz.", ["Amaç", "Dil ve anlam", "Kurmaca", "İkisine örnek"])
    ],
    uret: ureticiler("e12", "Anı ve benzer türler", D12, Y12, L12),
    kartlar: kart(L12)
  };

  // =====================================================================
  // e13 · Nihayet Beklediğimiz Büyük Gün + dil bilgisi
  // =====================================================================
  const L13 = [["Halide Nusret Zorlutuna", "“Nihayet Beklediğimiz Büyük Gün” anısının yazarı"], ["Bir Devrin Romanı", "Anının alındığı kitap"], ["Refet Paşa", "İstanbul’a giren Türk askerinin komutanı"], ["9 Eylül 1922", "İzmir’in kurtuluş tarihi"], ["6 Ekim 1923", "Anıya göre İstanbul’un işgalden kurtulduğu tarih"], ["Öznel anlatım", "Kişisel duygu ve yargı içeren anlatım"], ["Büyük ünlü uyumu", "Sözcükteki ünlülerin kalınlık-incelik bakımından uyması"], ["Hicran", "Ayrılık, ayrılık acısı"], ["Melun", "Lanetli, nefretle karşılanan"], ["Şaha kalkmak", "Atın arka ayakları üstünde yükselmesi"]];
  const D13 = [["Anıda coşkulu ve öznel bir anlatım vardır.", "Yazar sevincini açıkça söyler."], ["Anıda şiir parçalarına yer verilmiştir.", "Anlatıma duygu ve ahenk katar."], ["Yazar, Refet Paşa’ya bir şiir yazıp göndermiştir.", "Paşa onu davet eder."], ["Zorlutuna öğretmenlik yapmıştır.", "Farklı şehirlerde edebiyat ve Türkçe öğretmenliği."], ["“Macera” sözcüğü büyük ünlü uyumuna uymaz.", "a ve e bir aradadır."]];
  const Y13 = [["Anı tarafsız bir tarih raporu gibi yazılmıştır.", "Duygulu ve özneldir."], ["Anıda İstanbul’un işgali hiç geçmez.", "Kurtuluş günü anlatılır."], ["Zorlutuna yalnız tiyatro yazmıştır.", "Şiir, roman, anı yazmıştır."], ["“Dünya” sözcüğü büyük ünlü uyumuna uyar.", "ü ince, a kalındır; uymaz."], ["Yazar paşanın yanında saatlerce oturur.", "Bekleyenler olduğu için hemen ayrılır."]];
  const UNLU = [["düşman", "uymaz"], ["nihayet", "uymaz"], ["macera", "uymaz"], ["dünya", "uymaz"], ["karakter", "uymaz"], ["hande", "uymaz"], ["büyük", "uyar"], ["soluk", "uyar"], ["görmek", "uyar"], ["asker", "uymaz"], ["yurdumuz", "uyar"], ["sevinç", "uyar"], ["kurtuluş", "uyar"], ["kitap", "uymaz"], ["gözlerim", "uyar"]];

  const e13 = {
    id: "e13", ad: "“Nihayet Beklediğimiz Büyük Gün” ve Dil Bilgisi", sayfa: "99-105",
    anlatim: `
<p>Halide Nusret Zorlutuna bu anısında, işgal yıllarının acısını ve <b>İstanbul’un kurtuluş gününün</b> coşkusunu anlatır.</p>
<h3>Anının içeriği</h3>
${dikeyAkis("Olayların sırası", ["Osmanlı’nın yıkılışı ve işgal acısı", "Mustafa Kemal önderliğinde mücadele", "9 Eylül 1922: İzmir’in kurtuluşu", "İstanbul’dan düşmanın çekilmesi (6 Ekim 1923)", "Yazarın Refet Paşa’yı ziyareti"])}
<ul>
<li><b>Ana fikir:</b> Türk milleti vatanından ve bağımsızlığından vazgeçmez; kurtuluş büyük bir sevinçtir.</li>
<li><b>Yardımcı fikirler:</b> Vatanın işgali; yöneticilerin ihmali ve bilgisizliğin zararı; ordunun ve halkın sevinci.</li>
</ul>
<h3>Dil ve anlatım</h3>
<p>Coşkulu, <b>öznel</b>, deyimli bir anlatım; ünlemler ve şiir parçaları duyguyu güçlendirir. Yazar olaylara tarihçiden çok <b>sanatçı gözüyle</b> bakar.</p>
<h3>Yazar: Halide Nusret Zorlutuna (1901-1984)</h3>
<p>İstanbul’da doğdu, öğretmenlik yaptı. Vatan sevgisini işledi; hece ölçüsüyle şiirler yazdı. <i>Küller, Aşk ve Zafer</i> (roman), <i>Yayla Türküsü</i> (şiir), <i>Bir Devrin Romanı</i> (anı).</p>
<h3>Hikâye ile anıyı karşılaştır</h3>
${tablo(["", "Bir Kavak ve İnsanlar", "Bu anı"], [["Gerçeklik", "kurmaca", "yaşanmış"], ["Kişiler", "kurgusal", "gerçek (yazar, Refet Paşa)"], ["Amaç", "sezdirmek, düşündürmek", "yaşananı aktarmak, duyguyu paylaşmak"]])}
<h3>Büyük ünlü uyumu</h3>
<p>Türkçe bir sözcükte ilk hecede <b>kalın ünlü</b> (a, ı, o, u) varsa sonrakiler de kalın; <b>ince ünlü</b> (e, i, ö, ü) varsa sonrakiler de ince olur. <b>Uyar:</b> büyük, soluk, görmek. <b>Uymaz:</b> dünya, macera, nihayet, düşman, karakter.</p>
${ek("Uyuma uymayan her sözcük yabancı değildir: anne, kardeş, elma, hani gibi Türkçe sözcükler de uymaz. Tek heceli sözcüklerde uyum aranmaz.")}
<h3>Birleşik sözcüklerin yazımı</h3>
${ek("Bazı birleşik sözcükler bitişik (hanımeli, başöğretmen), bazıları ayrı (zehir etmek, yardım etmek) yazılır. Emin olamazsan TDK sözlüğüne bak. Kitap, hikâyedeki “ayakucu”, “zehir etmek” ve “göztaşı” sözlerinin güncel yazımını TDK Güncel Türkçe Sözlük’ten bulmanı ister.")}
${karistirma(["<b>Nesnel</b>: kanıtlanabilir. <b>Öznel</b>: kişiye göre.", "Ünlü uyumunda <b>ünsüzlere</b> bakılmaz."])}
${ozet(["Tema: vatan sevgisi ve kurtuluş coşkusu.", "Anlatım: öznel, coşkulu.", "Kalın: a ı o u — ince: e i ö ü."])}`,
    basit: `<p>Uzun süre işgal altında kalan İstanbul’a Türk askeri giriyor. Yazar o kadar seviniyor ki komutana şiir yazıyor ve elini sıkmaya gidiyor.</p><p>Ünlü uyumu: kalınlar kalınlarla (a ı o u), inceler incelerle (e i ö ü) dolaşır.</p>`,
    maddeler: ["Anının konusunu anlattım", "Ana ve yardımcı fikri söyledim", "Öznel anlatıma örnek verdim", "Büyük ünlü uyumunu uyguladım"],
    sorular: [
      S(1, "“Nihayet Beklediğimiz Büyük Gün” hangi yazarın anısıdır?", ["Halide Nusret Zorlutuna", "Halide Edip Adıvar", "Afet İnan", "Sait Faik"], "Zorlutuna."),
      S(1, "Anıda coşkuyla anlatılan büyük gün hangisidir?", ["İstanbul’un işgalden kurtuluşu", "İstanbul’un Fethi", "Malazgirt zaferi", "Okulların açılışı"], "Türk askeri İstanbul’a girer."),
      S(1, "İzmir’in kurtuluş tarihi hangisidir?", ["9 Eylül 1922", "6 Ekim 1923", "29 Ekim 1923", "19 Mayıs 1919"], "9 Eylül 1922."),
      S(1, "Yazarın ziyaret ettiği komutan kimdir?", ["Refet Paşa", "Gazi Osman Paşa", "Mete Han", "Fevzi Paşa"], "Refet Paşa."),
      S(1, "Aşağıdakilerden hangisi kalın ünlülerin tamamıdır?", ["a, ı, o, u", "e, i, ö, ü", "a, e, ı, i", "o, ö, u, ü"], "Kalın: a ı o u."),
      K(1, "Anıdaki tema iki sözcükle: … sevgisi", ["vatan", "vatan sevgisi"], "Vatan sevgisi."),
      K(1, "“Büyük” sözcüğü büyük ünlü uyumuna uyar mı? (uyar/uymaz)", ["uyar"], "ü–ü ikisi de ince."),
      S(2, "Aşağıdaki sözcüklerden hangisi büyük ünlü uyumuna uymaz?", ["dünya", "büyük", "soluk", "görmek"], "ü ince, a kalın."),
      S(2, "Aşağıdaki sözcüklerden hangisi büyük ünlü uyumuna uyar?", ["kurtuluş", "nihayet", "macera", "düşman"], "u–u–u kalın."),
      S(2, "Anının anlatımı için hangisi söylenemez?", ["Duygudan arındırılmış ve nesneldir", "Coşkuludur", "Deyimlerden yararlanır", "Şiir parçaları içerir"], "Öznel bir anıdır."),
      S(2, "Yazarın olaylara yaklaşımı için en uygun ifade hangisidir?", ["Sanatçı duyarlılığıyla, duygularını katarak bakar", "Yalnız sayı ve belge sıralar", "Olayları hayal ederek uydurur", "Hiç yorum yapmaz"], "Anıda kişisel bakış var."),
      S(2, "Anıya göre yazarın paşanın yanında fazla oturmamasının nedeni nedir?", ["Dışarıda onu görmek isteyen çok kişinin beklemesi", "Paşaya kızması", "Şiiri beğenilmediği için", "Trene yetişmesi"], "Sırada bekleyenler vardır."),
      S(2, "Aşağıdakilerden hangisi Zorlutuna’nın eseridir?", ["Bir Devrin Romanı", "Dağa Çıkan Kurt", "Kırk Yıl", "Eşref Saat"], "Anı kitabı."),
      S(2, "“Hicran” sözcüğünün anlamı hangisidir?", ["Ayrılık acısı", "Zafer", "Komutan", "Bayram"], "Ayrılık."),
      S(2, "Aşağıdaki cümlelerden hangisi özneldir?", ["O ne unutulmaz bir manzaraydı!", "İzmir 9 Eylül 1922’de kurtuldu.", "Yazar İstanbul’da doğdu.", "Anı bir kitapta yayımlandı."], "Kişisel duygu içerir."),
      S(2, "Anıyı “Bir Kavak ve İnsanlar”dan ayıran özellik hangisidir?", ["Yaşanmış olayları anlatması", "Bir teması olması", "Kişilerin bulunması", "Düzyazı olması"], "Hikâye kurmacadır."),
      K(2, "“Yerin dibine batmak” gibi kalıplaşmış, çoğunlukla mecaz anlamlı söz gruplarına ne denir?", ["deyim"], "Deyim."),
      S(3, "Aşağıdakilerden hangisi anıdaki örtük iletilerden olabilir?", ["Bağımsızlığın değeri onu kaybetme tehlikesi yaşayınca daha iyi anlaşılır", "Refet Paşa uzun boyludur", "Karargâh Fatih tarafındadır", "Yazarın kartviziti yoktur"], "Doğrudan söylenmeyen ders."),
      S(3, "I. anne  II. kardeş  III. görmek — Hangileri Türkçe olduğu hâlde büyük ünlü uyumuna uymaz?", ["I ve II", "Yalnız III", "II ve III", "I, II ve III"], "görmek uyar; anne ve kardeş uymaz."),
      S(3, "Anının kurtuluş gününü anlatan bölümünde halkın tekbirlerle askeri karşılaması, yazarın hangi amacına hizmet eder?", ["Toplumca yaşanan coşkuyu okura hissettirmek", "Askerlik kurallarını öğretmek", "Fabrika açılışını eleştirmek", "Okuru güldürmek"], "Sahne coşkuyu yansıtır.")
    ],
    acik: [
      A("Anının ana fikri ve yardımcı fikirlerini yaz.", ["Ana fikir", "En az iki yardımcı fikir"]),
      A("Yazar bu anıyı neden yazmış olabilir?", ["Coşkuyu paylaşmak", "Döneme tanıklık", "Vatan sevgisini aktarmak"]),
      A("Anı ile “Bir Kavak ve İnsanlar”ı karşılaştır.", ["Gerçeklik / kurmaca", "Yazarın amacı ve tutumu", "Dil ve anlatım"]),
      A("Büyük ünlü uyumunu açıkla, uyan ve uymayan üçer örnek ver.", ["Kural", "Uyan örnekler", "Uymayan örnekler"])
    ],
    uret: ureticiler("e13", "“Nihayet Beklediğimiz Büyük Gün”", D13, Y13, L13, [
      () => { const u = sec(["uyar", "uymaz"]), d = sec(UNLU.filter(x => x[1] === u)); return S(2, `Aşağıdaki sözcüklerden hangisi büyük ünlü uyumuna ${u}?`, [d[0], ...uc(UNLU.filter(x => x[1] !== u)).map(x => x[0])], `${d[0]} sözcüğü uyuma ${u}.`); }
    ]),
    kartlar: kart(L13)
  };

  // =====================================================================
  // e14 · İstiklâl Marşı
  // =====================================================================
  const L14 = [["Mehmet Âkif Ersoy", "İstiklâl Marşı’nın şairi"], ["Kahraman Ordumuza", "İstiklâl Marşı’nın ithaf edildiği sözler"], ["Hilal", "Bayrakta şairin seslendiği simge"], ["İstiklâl", "Bağımsızlık"], ["Şüheda", "Şehitler"], ["Cüda", "Ayrı, uzak"], ["Serhat", "Sınır boyu"], ["Ebedî", "Sonsuz"], ["İzmihlal", "Yok olup gitme, çöküş"], ["Nurullah Genç", "15 Temmuz Destanı şiirinin şairi"], ["Epik şiir", "Kahramanlık ve yurt sevgisini coşkuyla işleyen şiir"]];
  const D14 = [["İstiklâl Marşı kahraman orduya ithaf edilmiştir.", "Başlığın altında yazar."], ["Marşta bağımsızlık ve vatan sevgisi temaları işlenir.", "Temel temalardır."], ["Âkif, marşı milletin malı saymıştır.", "“Artık benim değildir” anlamında konuşur."], ["Atatürk marşın son dizelerini en beğendiği yer olarak belirtmiştir.", "Hürriyet ve istiklal dizeleri."], ["Marş Millî Mücadele günlerinin heyecanını yansıtır.", "O dönemde yazılmıştır."]];
  const Y14 = [["İstiklâl Marşı’nın şairi Necip Fazıl’dır.", "Mehmet Âkif Ersoy’dur."], ["Marş doğayı anlatan pastoral bir şiirdir.", "Kahramanlık ve bağımsızlığı işler."], ["Marşta orduya ve millete umutsuzluk aşılanır.", "“Korkma” diye cesaret verir."], ["Âkif marşı barış döneminde sipariş bir reklam olarak yazmıştır.", "Millî Mücadele’nin heyecanıyla yazmıştır."], ["Marş düzyazı biçimindedir.", "Dizelerden oluşan şiirdir."]];

  const e14 = {
    id: "e14", ad: "İstiklâl Marşı: İçerik, Tema ve Dil", sayfa: "116-124",
    anlatim: `
<p><b>İstiklâl Marşı</b>, Mehmet Âkif Ersoy tarafından Millî Mücadele günlerinde yazılmış ve <b>Kahraman Ordumuza</b> ithaf edilmiştir. Coşkulu, kahramanlık yüklü (<b>epik</b>) bir şiirdir.</p>
${ek("Marş 12 Mart 1921’de Türkiye Büyük Millet Meclisinde kabul edilmiştir. 10 kıtadır: ilk dokuzu dörtlük, sonuncusu beş dizedir. Aruz ölçüsüyle yazılmıştır.")}
<h3>Kıta kıta ne anlatır?</h3>
${tablo(["Kıta", "Ana düşünce (kendi cümlelerimizle)"], [["1", "Korkma; bayrak ve bağımsızlık sönmeyecek."], ["2", "Hilale seslenir; bağımsızlık milletin hakkıdır."], ["3", "Millet hep hür yaşamıştır, zincire vurulamaz."], ["4", "Batı’nın silah üstünlüğü inançlı göğsü yenemez."], ["5", "Yurdu savun; zafer günü yakındır."], ["6", "Toprağı tanı; altında şehitler yatıyor, vatanı verme."], ["7", "Her şeyim alınsın ama vatandan ayrı kalmayayım."], ["8", "Kutsal değerlere yabancı eli değmesin."], ["9", "Bu dilek gerçekleşince şehidin ruhu coşar."], ["10", "Zafer sevinci: bayrak dalgalansın, hürriyet milletin hakkıdır."]])}
<h3>Seslenişler</h3>
<p>Şair <b>orduya</b> (“Korkma”), <b>hilale</b> (“Çatma… çehreni”), <b>askere/millete</b> (“Arkadaş”, “Sen şehit oğlusun”) ve <b>Tanrı’ya</b> seslenir.</p>
<h3>Âkif ve Atatürk</h3>
<ul>
<li>Âkif, “Bu şiir bir daha yazılamaz” düşüncesiyle onu o günlerin ürünü ve milletin malı sayar; “Allah bu millete bir daha İstiklâl Marşı yazdırmasın” der.</li>
<li>Atatürk marşın inkılabın ruhunu anlattığını, özellikle hürriyet ve istiklal dizelerinin unutulmamasını ister.</li>
</ul>
<h3>Bilinmesi gereken sözcükler</h3>
${tablo(["Sözcük", "Anlamı"], [["celâl", "öfke, heybet"], ["şühedâ", "şehitler"], ["cüdâ", "ayrı"], ["serhat", "sınır"], ["izmihlâl", "çöküş, yok olma"]])}
<h3>Benzer temalı metin</h3>
<p>Nurullah Genç’in <b>15 Temmuz Destanı</b> şiiri de vatan sevgisi, bağımsızlık ve direnişi işler.</p>
${karistirma(["İstiklâl Marşı <b>Âkif</b>’in; “Sakarya Türküsü” <b>Necip Fazıl</b>’ın.", "<b>Tema</b>: bağımsızlık ve vatan sevgisi; yalnız “savaş” demek eksik kalır."])}
${ozet(["İthaf: Kahraman Ordumuza.", "Tema: bağımsızlık, vatan sevgisi, inanç, kahramanlık.", "İlk söz “Korkma”: umut ve cesaret."])}`,
    basit: `<p>Ülke işgal altındayken Âkif askere ve millete “<b>Korkma!</b>” diyor: Bayrağımız inmeyecek, özgürlüğümüzü kimse alamaz.</p><p>Bu yüzden marşın ana duygusu <b>bağımsızlık aşkı</b> ve <b>umut</b>tur.</p>`,
    maddeler: ["Şairi ve ithafı söyledim", "Temayı açıkladım", "Seslenilen kişileri gösterdim", "Beş sözcüğün anlamını bildim"],
    sorular: [
      S(1, "İstiklâl Marşı’nın şairi kimdir?", ["Mehmet Âkif Ersoy", "Necip Fazıl Kısakürek", "Yahya Kemal", "Nurullah Genç"], "Âkif."),
      S(1, "İstiklâl Marşı kime ithaf edilmiştir?", ["Kahraman Ordumuza", "Öğretmenlerimize", "Şairlerimize", "İstanbul halkına"], "Kahraman Ordumuza."),
      S(1, "Marşın ilk sözcüğü hangisidir?", ["Korkma", "Arkadaş", "Dalgalan", "Hakkıdır"], "“Korkma, sönmez…”"),
      S(1, "Marşın temel teması hangisidir?", ["Bağımsızlık ve vatan sevgisi", "Doğa güzelliği", "Çocukluk özlemi", "Para hırsı"], "İstiklal."),
      K(1, "“İstiklâl” sözcüğünün Türkçe karşılığı nedir?", ["bağımsızlık"], "Bağımsızlık."),
      K(1, "Marşta şairin “nazlı” diye seslendiği bayrak simgesi nedir?", ["hilal"], "Hilal."),
      S(2, "“Şühedâ” ne demektir?", ["Şehitler", "Şairler", "Şehirler", "Sınırlar"], "Şehidin çoğulu."),
      S(2, "“Cüdâ” sözcüğünün anlamı hangisidir?", ["Ayrı, uzak", "Cesur", "Sonsuz", "Zengin"], "Ayrı."),
      S(2, "“İzmihlâl” sözcüğü neyi anlatır?", ["Çöküp yok olmayı", "Sevinmeyi", "Göç etmeyi", "Dua etmeyi"], "Yok oluş."),
      S(2, "İstiklâl Marşı içerik bakımından hangi şiir türüne en yakındır?", ["Epik", "Pastoral", "Satirik", "Didaktik"], "Kahramanlık ve yurt sevgisi."),
      S(2, "“Bastığın yerleri toprak diyerek geçme” uyarısıyla asıl anlatılmak istenen nedir?", ["Toprağın şehitlerin emaneti olan vatan olduğu", "Tarımın zor olduğu", "Yolların bozuk olduğu", "Toprağın verimsiz olduğu"], "Altında şehitler yatar."),
      S(2, "“Arkadaş! Yurduma alçakları uğratma sakın” dizesinde şair kime seslenir?", ["Vatanı savunacak askere ve millete", "Düşman komutanına", "Yalnız bayrağa", "Kendi çocuğuna"], "Göreve çağrı."),
      S(2, "Âkif’e göre marş kimin malıdır?", ["Milletin", "Yalnız kendisinin", "Bir gazetenin", "Ordunun komutanının"], "“O artık benim değildir.”"),
      S(2, "Atatürk’ün marşta özellikle beğendiği düşünce hangisidir?", ["Hür yaşamış milletin hürriyet ve istiklal hakkı", "Doğanın güzelliği", "Deniz yolculuğu", "Eski saraylar"], "Son dizeler."),
      S(2, "15 Temmuz Destanı adlı şiirin şairi kimdir?", ["Nurullah Genç", "Cahit Sıtkı Tarancı", "Kemalettin Kamu", "Şevket Rado"], "Nurullah Genç."),
      S(2, "“Kükremiş sel gibiyim” sözünde şair milleti neye benzetmiştir?", ["Engel tanımayan bir sele", "Durgun bir göle", "Sönen bir ateşe", "Kuru bir yaprağa"], "Benzetme: coşkun güç."),
      K(2, "Kahramanlık ve yurt sevgisini coşkuyla anlatan şiir türüne ne denir?", ["epik", "epik şiir", "destansı şiir"], "Epik."),
      S(3, "“Medeniyyet dediğin tek dişi kalmış canavar” sözüyle en çok ne eleştirilir?", ["Uygarlık adı altında yapılan saldırgan işgal", "Bilimin kendisi", "Okullar", "Hayvanlar"], "Saldırgan güçlere eleştiri."),
      S(3, "Marşta hem “korkma” denmesi hem zaferin yakın olduğunun söylenmesi şairin hangi tutumunu gösterir?", ["Umutlu ve cesaret verici", "Karamsar", "Alaycı", "İlgisiz"], "Umut aşılar."),
      S(3, "İstiklâl Marşı ile 15 Temmuz Destanı’nın ortak yönü hangisidir?", ["Vatan sevgisi ve bağımsızlık için direnişi işlemeleri", "Aynı şaire ait olmaları", "İkisinin de hikâye olmaları", "Doğayı konu almaları"], "Temalar yakındır.")
    ],
    acik: [
      A("Seni en çok etkileyen dizeleri yaz ve nedenini açıkla.", ["Dize seçimi", "Duygu ya da düşünce", "Gerekçe"]),
      A("Marşın yazıldığı dönem hakkında şiirden hangi çıkarımları yaparsın?", ["İşgal", "Millî Mücadele", "Umut ve inanç"]),
      A("Şair kimlere sesleniyor, onlardan ne istiyor?", ["Ordu/millet", "Hilal", "İstekler: korkmama, savunma"]),
      A("Marşın temasını ve neden millî marş olduğunu açıkla.", ["Bağımsızlık, vatan sevgisi", "Milletin ortak duygusu", "Birleştiricilik"])
    ],
    uret: ureticiler("e14", "İstiklâl Marşı", D14, Y14, L14),
    kartlar: kart(L14)
  };

  // =====================================================================
  // e15 · Şiir: Mihriban
  // =====================================================================
  const L15 = [["Abdurrahim Karakoç", "“Mihriban” şiirinin şairi"], ["Dize", "Şiirin her bir satırı"], ["Dörtlük", "Dört dizeden oluşan nazım birimi"], ["Hece ölçüsü", "Dizelerdeki hece sayısının eşitliğine dayanan ölçü"], ["Redif", "Dize sonunda aynı görevle yinelenen ek ya da sözcük"], ["Lirik şiir", "Duygu ve coşkuyu dile getiren şiir"], ["Pastoral şiir", "Doğa, köy ve çoban hayatını anlatan şiir"], ["Didaktik şiir", "Öğüt ve bilgi veren şiir"], ["Satirik şiir", "Kişi ve toplumdaki aksaklıkları iğneleyen şiir"], ["Kördüğüm", "Şiirde çözülemeyen aşk için kullanılan benzetme"]];
  const D15 = [["“Mihriban”da aşk teması işlenir.", "Ayrılık ve özlemle birlikte."], ["“Mihriban” hece ölçüsüyle yazılmıştır.", "Dizelerin hece sayısı eşittir."], ["Şiir dörtlüklerden oluşur.", "Halk şiiri geleneğine uygundur."], ["Şiir bestelenerek türkü olarak da söylenmiştir.", "Müzikle ilişkisi vardır."], ["Karakoç halk şairi bir aileden gelir.", "Dedesi ve babasından şiir zevki almıştır."]];
  const Y15 = [["“Mihriban” serbest ölçüyle yazılmıştır.", "Hece ölçüsü kullanılmıştır."], ["“Mihriban”ın teması savaştır.", "Temel tema aşktır."], ["Şair aşkın kolayca anlatılabileceğini söyler.", "Anlatılamayacağını, yazıya sığmadığını söyler."], ["Pastoral şiir savaş ve kahramanlığı anlatır.", "Bu epik şiirdir."], ["Satirik şiir doğa güzelliklerini över.", "Aksaklıkları eleştirir."]];

  const e15 = {
    id: "e15", ad: "Şiir: “Mihriban” ve Şiir Türleri", sayfa: "131-138",
    anlatim: `
<p>Şiir, edebiyatın en eski ve yaygın türlerindendir. Şairler onu farklı tanımlar: Yahya Kemal için kalpten geçenin dile dönüşmesi, Ahmet Hâşim için <b>sessiz bir şarkı</b>, Peyami Safa için <b>sırrın dili</b>dir.</p>
<h3>Mihriban (Aşk) — Abdurrahim Karakoç</h3>
<p>Şiirde seslenen kişi Mihriban’a duyduğu aşkın <b>çözülemediğini, anlatılamadığını ve sınır tanımadığını</b> söyler. (Şiirin tamamını kitaptaki karekoddan şairin sesiyle dinle.)</p>
<ul>
<li><b>Tema:</b> aşk (ayrılık, özlem).</li>
<li><b>Sesleniş:</b> “Mihriban” adı her dörtlüğün sonunda yinelenir; ahengi artırır.</li>
<li><b>Biçim:</b> dörtlükler, eşit hece sayısı (hece ölçüsü), dize sonlarında ses benzerliği.</li>
<li><b>Sanatlar:</b> saça bağlanan gönül (benzetme/mecaz), titreyen alevin “üşümesi” (kişileştirme), aşkın <b>kördüğüme</b> benzetilmesi, bülbül-gül anıştırması.</li>
<li><b>Tutum:</b> aşkı yüceltir, ona teslim olmuştur.</li>
</ul>
${ek("Mihriban 11’li hece ölçüsüyle yazılmıştır (çoğunlukla 6+5 durak).")}
<h3>Şair: Abdurrahim Karakoç (1932-2012)</h3>
<p>Kahramanmaraş Elbistan’da doğdu. Halk şiiri geleneğini sürdürdü; lirik ve eleştirel şiirler yazdı. Eserleri: <i>Hasan’a Mektuplar, Vur Emri, Dosta Doğru</i>.</p>
<h3>İçeriğine göre şiir türleri</h3>
${tablo(["Tür", "Neyi anlatır?", "Akıl ipucu"], [["<b>Lirik</b>", "duygu, coşku", "kalp"], ["<b>Epik</b>", "savaş, kahramanlık, yurt", "kılıç"], ["<b>Pastoral</b>", "doğa, köy, çoban", "kaval"], ["<b>Didaktik</b>", "öğüt, bilgi", "öğretmen"], ["<b>Satirik</b>", "eleştiri (divanda hiciv, halkta taşlama)", "iğne"]])}
${ornek("Türünü bul (özgün dizeler)", ["“Koyunlar yayılır serin yamaçta” → pastoral.", "“Çalışan kazanır, erken kalk oğul” → didaktik.", "“Sınırda nöbette sönmez ateşim” → epik.", "“Sözde herkes dürüst, cepte hesap var” → satirik.", "“Adını anınca içim titriyor” → lirik."])}
${karistirma(["<b>Lirik</b> duygu, <b>didaktik</b> ders.", "<b>Şair</b> gerçek kişidir; şiirde konuşan ses her zaman şairin kendisi olmayabilir."])}
${ozet(["Mihriban: aşk, hece ölçüsü, dörtlük.", "Tür: lirik.", "Beş içerik türü: lirik, epik, pastoral, didaktik, satirik."])}`,
    basit: `<p>Bir şair sevdiği Mihriban’a sesleniyor: “Aşkım düğüm gibi, çözemiyorum, yazıyla da anlatamıyorum.” Bu duygulu şiire <b>lirik</b> şiir denir.</p><p>Her satırda hece sayısının aynı olması şiire <b>ritim</b> verir.</p>`,
    maddeler: ["Şiirin temasını söyledim", "Biçim özelliklerini saydım", "Bir söz sanatı gösterdim", "Beş şiir türünü örnekle ayırdım", "Şairi tanıttım"],
    sorular: [
      S(1, "“Mihriban” şiirinin şairi kimdir?", ["Abdurrahim Karakoç", "Karacaoğlan", "Cahit Sıtkı Tarancı", "Ahmet Hâşim"], "Karakoç."),
      S(1, "“Mihriban” şiirinin temel teması nedir?", ["Aşk", "Savaş", "Tarım", "Yolculuk"], "Aşk ve ayrılık."),
      S(1, "Şiirin her bir satırına ne denir?", ["Dize", "Kıta", "Tema", "Paragraf"], "Dize (mısra)."),
      S(1, "Doğa, köy ve çoban hayatını anlatan şiir türü hangisidir?", ["Pastoral", "Epik", "Satirik", "Didaktik"], "Pastoral."),
      S(1, "Öğüt vermek ve öğretmek amacı taşıyan şiir türü hangisidir?", ["Didaktik", "Lirik", "Epik", "Pastoral"], "Didaktik."),
      K(1, "Duygu ve coşkuyu dile getiren şiir türüne ne denir?", ["lirik", "lirik şiir"], "Lirik."),
      K(1, "Dört dizeden oluşan nazım birimine ne ad verilir?", ["dörtlük"], "Dörtlük."),
      S(2, "“Mihriban”da hangi ölçü kullanılmıştır?", ["Hece ölçüsü", "Serbest ölçü", "Ölçü yoktur, düzyazıdır", "Uzunluk ölçüsü"], "Hece sayıları eşittir."),
      S(2, "Şair şiirde aşkı neye benzetmiştir?", ["Kördüğüme", "Fabrikaya", "Haritaya", "Köprüye"], "Çözülemeyen düğüm."),
      S(2, "Lambadaki alevin üşümesi hangi söz sanatına örnektir?", ["Kişileştirme", "Tezat", "Cinas", "Tekrir"], "Aleve canlı özelliği verilmiş."),
      S(2, "Divan edebiyatında hiciv, halk edebiyatında taşlama denen şiir türü hangisidir?", ["Satirik", "Lirik", "Pastoral", "Epik"], "Eleştiri şiiri."),
      S(2, "Şiirde “Mihriban” adının her dörtlük sonunda yinelenmesi neye katkı sağlar?", ["Ahenge ve duygunun vurgulanmasına", "Bilgi vermeye", "Olay örgüsüne", "Nesnelliğe"], "Tekrar ahenk sağlar."),
      S(2, "“Şiir sessiz bir şarkıdır.” sözü kime aittir?", ["Ahmet Hâşim", "Orhan Veli", "Peyami Safa", "Cahit Külebi"], "Ahmet Hâşim."),
      S(2, "“Şiir, sırrın dilidir.” tanımı kimindir?", ["Peyami Safa", "Yahya Kemal", "İsmet Özel", "Doğan Aksan"], "Peyami Safa."),
      S(2, "Aşağıdaki dizelerden hangisi didaktik şiire en yakındır?", ["Dinle beni, sözünü tartmadan söyleme", "Gözlerin düşünce aklıma, yanarım", "Sürüler iner akşam vadilere", "Top sesleri arasında yürüdük"], "Öğüt veriyor."),
      S(2, "Aşağıdaki dizelerden hangisi pastoral özellik taşır?", ["Kaval sesi dolar yaylaya her sabah", "Haksız zengin olmuş, göbeği önde", "Ok gibi atıldık düşman üstüne", "Kitap oku, bilgiyle büyür insan"], "Doğa ve çoban hayatı."),
      K(2, "Dize sonlarında aynı görevle yinelenen ek ya da sözcüklere ne denir?", ["redif"], "Redif."),
      S(3, "Şiirin bestelenip türkü olması edebiyatın hangi özelliğini gösterir?", ["Başka sanatlarla ilişki kurabilmesini", "Yalnız yazılı kalmasını", "Bilim dalı olmasını", "Nesnel bilgi vermesini"], "Edebiyat–müzik ilişkisi."),
      S(3, "Aşk hakkında “kâğıda yazılamaz” anlamında bir söz söyleyen şair ne demek ister?", ["Duygunun sözcüklere sığmayacak kadar yoğun olduğunu", "Kalemi olmadığını", "Okuma yazma bilmediğini", "Aşkın önemsiz olduğunu"], "Anlatılmazlık vurgulanır."),
      S(3, "I. Duygunun coşkuyla anlatılması  II. Toplum eleştirisi  III. Kahramanlık — “Mihriban” için hangisi en uygundur?", ["Yalnız I", "Yalnız II", "II ve III", "I, II ve III"], "Lirik bir aşk şiiridir.")
    ],
    acik: [
      A("“Mihriban”da aşk hangi özellikleriyle anlatılmış?", ["Çözülmez, anlatılmaz, sınırsız", "Benzetme ya da imge örneği", "Kendi yorumun"]),
      A("Şiirin ahengini sağlayan unsurları yaz.", ["Hece ölçüsü", "Ses benzerliği", "“Mihriban” tekrarı"]),
      A("Kendi şiir tanımını yap ve nedenini açıkla.", ["Özgün tanım", "Duygu, dil ya da ahenk vurgusu", "Gerekçe"]),
      A("Lirik, epik ve pastoral şiiri birer örnek konuyla açıkla.", ["Lirik", "Epik", "Pastoral"])
    ],
    uret: ureticiler("e15", "Şiir ve “Mihriban”", D15, Y15, L15),
    kartlar: kart(L15)
  };

  // =====================================================================
  // e16 · Edebiyat atölyesi: sunum ve şiir yazma
  // =====================================================================
  const L16 = [["Sunu", "Bilgi ya da mesajı görsellerle destekleyerek topluluğa sözlü aktarma"], ["Hedef kitle", "Sunumu dinleyecek kişiler"], ["Göz teması", "Konuşurken dinleyicilerin gözüne bakma"], ["Vurgu ve tonlama", "Sesin yerine göre güçlenip alçalması"], ["Prova", "Sunumdan önce yapılan deneme"], ["İmge", "Şairin zihinde canlandırdığı özgün hayal"], ["Çağrışım", "Bir sözün akla başka şeyler getirmesi"], ["Dönüt", "Çalışma hakkında alınan geri bildirim"], ["Öz değerlendirme", "Kişinin kendi çalışmasını değerlendirmesi"], ["Akran değerlendirme", "Arkadaşların birbirinin çalışmasını değerlendirmesi"]];
  const D16 = [["Sunum dinleyici odaklı hazırlanmalıdır.", "Dinleyenin ilgisi ve bilgisi dikkate alınır."], ["Sunumdan önce prova yapılmalıdır.", "Süre ve akıcılık ayarlanır."], ["Şiirde imge ve çağrışım anlamı zenginleştirir.", "Sanatlı anlatım sağlar."], ["Sunum akılda kalıcı bir cümleyle bitirilebilir.", "Etkili kapanış."], ["Alınan dönütlere göre ürün düzeltilebilir.", "Son şekil böyle verilir."]];
  const Y16 = [["Sunumda bütün metin kâğıttan baş kaldırmadan okunmalıdır.", "Göz teması kurulmalıdır."], ["Sunumda hep aynı ses tonu kullanılmalıdır.", "Vurgu ve tonlama gerekir."], ["Sunumda konu olabildiğince yüzeysel geçilmelidir.", "Örnek ve açıklamayla işlenir."], ["Konuşurken “ııı, eee” sesleri akıcılığı artırır.", "Akıcılığı bozar."], ["Şiir yazarken plan yapmak yasaktır.", "Plan yapılması istenir."]];

  const e16 = {
    id: "e16", ad: "Atölye: Karakter Sunumu ve Şiir Yazma", sayfa: "125-130, 139-142",
    anlatim: `
<p>Bu bölümde iki ürün hazırlanır: konuşmada <b>“Karakterimin Yolculuğu”</b>, yazmada <b>“Genç Şairlerden Mısralar”</b>.</p>
<h3>Etkili sunum</h3>
<ul>
<li>Bilgiyi önceden topla; <b>hedef kitleyi</b> düşün.</li>
<li>Giriş – gelişme – sonuç planı yap; çarpıcı başla, akılda kalıcı bitir.</li>
<li>Görsel ve örnek kullan; kâğıttan okuma.</li>
<li>Sesini duyulacak kadar kullan; bağırma, tek düze konuşma, “ııı, eee”den kaçın.</li>
<li>Göz teması, jest ve mimik; süreye uy; prova yap.</li>
</ul>
<h3>Karakter kurgulama adımları</h3>
${dikeyAkis("Karakterimin Yolculuğu", ["Hikâyeden bir karakter seç", "Fiziksel ve ruhsal özelliklerini yaz", "Benzeyen bir kişi belirle", "Özellikleri birleştirip yeniden kurgula", "Millî ve manevi değerlerle zenginleştir", "Takımla sun"])}
<h3>Şiir yazma</h3>
<p>İkişer kişilik takımlarla, <b>“Mihriban”ın temasıyla ilişkili</b> bir duygu seçilir, plan yapılır; <b>imge, çağrışım, ahenk, açık ve örtük ileti</b> kullanılır; şiir fon müziğiyle sunulur, dönütlerle düzeltilir.</p>
${ornek("Sıradan cümleden dizeye (özgün)", ["Sıradan: Seni çok özledim.", "İmge ekle: Takvim yaprakları gözlerimde kurudu.", "Ahenk için hece say ve ses benzerliği kur: “Kapıda bekleyen gölge / Adını söyler her öğle”.", "Örtük ileti: Özlem sözcüğünü kullanmadan bekleyişi hissettir."])}
<h3>Değerlendirme ölçütleri</h3>
${tablo(["Konuşma", "Yazma"], [["planlama, içerik, söz varlığı", "plan, temaya uygunluk"], ["akıcılık, vurgu, beden dili", "imge, çağrışım, ahenk, akıcılık"], ["iş birliği, zaman yönetimi", "açık ve örtük ileti, sunum"]])}
<p>Yabancı sözcük yerine Türkçe karşılığını kullanmak iki çalışmada da ölçüttür.</p>
${karistirma(["<b>Öz değerlendirme</b>: kendini; <b>akran değerlendirme</b>: arkadaşını.", "Karakteri <b>özetlemek</b> yetmez; görev onu <b>yeniden kurgulamaktır</b>."])}
${ozet(["Sunum: plan, kitle, ses, beden dili, süre.", "Şiir: duygu, plan, imge, ahenk, ileti."])}`,
    basit: `<p>Sunum yaparken: kime anlattığını düşün, sırayla anlat, yüzlerine bak, prova yap.</p><p>Şiir yazarken: bir duygu seç, onu doğrudan söylemek yerine bir <b>görüntüyle</b> hissettir.</p>`,
    maddeler: ["Sunum planı hazırladım", "Karakterin özelliklerini yazdım", "Provayı süre tutarak yaptım", "Şiirimde en az bir imge var", "Dönüt alıp düzelttim"],
    sorular: [
      S(1, "Bilgileri görsellerle destekleyerek topluluğa sözlü aktarmaya ne denir?", ["Sunu", "Günlük", "Anı", "Dinleme"], "Sunu."),
      S(1, "Etkili bir sunum neyi merkeze alarak hazırlanmalıdır?", ["Dinleyiciyi", "Sunucunun rahatını", "Sayfa sayısını", "Salonun rengini"], "Dinleyici odaklı."),
      S(1, "Sunum öncesinde konuşmayı denemeye ne denir?", ["Prova", "Dönüt", "Kurgu", "Redif"], "Prova."),
      S(1, "Aşağıdakilerden hangisi beden diliyle ilgilidir?", ["Göz teması", "Hece sayısı", "Kafiye", "Kaynakça"], "Jest, mimik, göz teması."),
      S(1, "Şiir yazma etkinliğinde hangi şiirin temasıyla ilişki kurulması istenir?", ["Mihriban", "İstiklâl Marşı", "Sakarya Türküsü", "15 Temmuz Destanı"], "Dinlenen şiir: Mihriban."),
      K(1, "Çalışma hakkında alınan geri bildirime ne ad verilir?", ["dönüt", "geri bildirim"], "Dönüt."),
      K(1, "Kişinin kendi çalışmasını değerlendirmesine ne denir? (iki sözcük)", ["öz değerlendirme", "özdeğerlendirme"], "Öz değerlendirme."),
      S(2, "Aşağıdakilerden hangisi etkili sunum kurallarına aykırıdır?", ["Bilgileri baştan sona kâğıttan okumak", "Görsel kullanmak", "Süreye uymak", "Örnek vermek"], "Göz teması kopar."),
      S(2, "Karakter sunumunda ilk yapılacak iş hangisidir?", ["Okunan hikâyelerden birini ve bir karakteri seçmek", "Akran formu doldurmak", "Şiiri besteletmek", "Fon müziği yayınlamak"], "Önce seçim."),
      S(2, "“Fabrikatörü, sonunda doğayı koruyan biri olarak yeniden düşündüm.” diyen öğrenci ne yapmaktadır?", ["Karakteri yeniden kurgulamaktadır", "Metni aynen ezberlemektedir", "Günlük yazmaktadır", "Hece saymaktadır"], "Yeniden kurgu."),
      S(2, "Sunumda sesin doğru kullanımı hangisidir?", ["Duyulur, tane tane ve vurgulu konuşmak", "Sürekli bağırmak", "Fısıldamak", "Çok hızlı ve tek düze konuşmak"], "Doğal ton ve hız."),
      S(2, "Aşağıdakilerden hangisi şiire imge katar?", ["Gecenin cebinde unuttum uykumu", "Saat on birde uyudum", "Bugün hava on derece", "Okul sekizde başlıyor"], "Özgün hayal."),
      S(2, "Yazma değerlendirme ölçütlerinden biri hangisidir?", ["İmge ve çağrışım kullanımı", "Kâğıdın fiyatı", "Öğrencinin boyu", "Sayfanın rengi"], "Ölçüt tablosunda var."),
      S(2, "Dilimize henüz yerleşmemiş yabancı sözcükler yerine ne yapılmalıdır?", ["Türkçe karşılıkları kullanılmalı", "Daha çok yabancı sözcük eklenmeli", "Cümle yarım bırakılmalı", "Kısaltma kullanılmalı"], "Söz varlığı ölçütü."),
      S(2, "Takım çalışmasında beklenen davranış hangisidir?", ["Herkesin sorumluluğunu yerine getirmesi", "Tek kişinin her şeyi yapması", "Görüşlerin dinlenmemesi", "Sürenin önemsenmemesi"], "İş birliği."),
      S(2, "Akılda kalıcı bir cümle en çok sunumun hangi bölümünü etkili kılmak için kullanılır?", ["Sonuç", "Kaynakça", "Başlık sayfası", "Ön hazırlık"], "Etkili tamamlama."),
      K(2, "Bir sözün akla başka kavramları getirmesine ne denir?", ["çağrışım"], "Çağrışım."),
      S(3, "Özlemi “özledim” demeden hissettiren şair ne kullanmış olur?", ["Örtük ileti ve imge", "Yalnız açık ileti", "Bilimsel tanım", "Kaynakça"], "Sezdirme."),
      S(3, "Sunumun süresi aşıyorsa en doğru çözüm hangisidir?", ["Önemsiz ayrıntıları çıkarıp yeniden prova yapmak", "Çok hızlı konuşmak", "Sonuç bölümünü hiç söylememek", "Süreyi görmezden gelmek"], "Plan ve zaman yönetimi."),
      S(3, "I. Fiziksel özellik  II. Ruhsal özellik  III. Sahip olduğu değerler — Karakter kurgularken hangileri yazılmalıdır?", ["I, II ve III", "Yalnız I", "I ve II", "Yalnız III"], "Üçü de istenir.")
    ],
    acik: [
      A("Bir hikâye karakterini yeniden kurgulayıp tanıt.", ["Fiziksel özellik", "Ruhsal özellik", "Değerler", "Benzetme ya da karşılaştırma"]),
      A("Aşk ya da özlem temalı dört dizelik bir şiir yaz.", ["Tema uyumu", "En az bir imge", "Ses benzerliği", "Örtük ileti"]),
      A("Etkili bir sunumun beş kuralını yaz.", ["Plan", "Hedef kitle", "Ses", "Beden dili", "Süre/prova"]),
      A("Bir arkadaşının sunumuna nasıl yapıcı dönüt verirsin?", ["Güçlü yön", "Geliştirilecek yön", "Nazik dil"])
    ],
    uret: ureticiler("e16", "Sunum ve şiir yazma", D16, Y16, L16),
    kartlar: kart(L16)
  };

  window.DERSLER.find(d => d.id === "edebiyat").uniteler.push(
    { id: "edb-t2", ad: "2. Tema: Anlam Arayışı", konular: [e9, e10, e11, e12, e13, e14, e15, e16] }
  );
})();
