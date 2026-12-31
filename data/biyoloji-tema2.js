// Biyoloji 9 · 2. Tema: Organizasyon
// Kaynak: MEB 9. Sınıf Biyoloji Ders Kitabı (Türkiye Yüzyılı Maarif Modeli), s. 96-150.
// Metinler, şekiller ve sorular kitaba dayanarak sade dille yeniden yazıldı. Kitapta olmayan bilgiler "ek bilgi" diye işaretlendi.
// Soru biçimleri: S = şıklı (ilk seçenek doğru) · K = kısa cevaplı · A = açık uçlu. z = zorluk 1-3.
(function () {
  const { sec, karis, S, K, A, uret, svg, yazi, kutu, cizgi, daire, ok, dikeyAkis, hatirla, karistirma, ozet } = window.ORTAK;
  // ---- ek soru üretimi: d = doğru cümleler, y = [yanlış cümle, doğrusu] ----
  function ifade(ad, d, y) {
    const hangisiDogru = () => {
      const dogru = sec(d), yanlis = karis(y).slice(0, 3);
      return S(1, `${ad}: Aşağıdakilerden hangisi doğrudur?`, [dogru, ...yanlis.map(x => x[0])], `Doğru cümle: ${dogru} Diğerleri yanlış.`);
    };
    const hangisiYanlis = () => {
      const x = sec(y);
      return S(2, `${ad}: Aşağıdakilerden hangisi YANLIŞTIR?`, [x[0], ...karis(d).slice(0, 3)], `Doğrusu: ${x[1]}`);
    };
    const dyDogru = () => { const c = sec(d); return K(1, `Doğru mu, yanlış mı? “${c}”`, ["doğru", "dogru", "d"], `Doğru. ${c}`); };
    const dyYanlis = () => { const x = sec(y); return K(2, `Doğru mu, yanlış mı? “${x[0]}”`, ["yanlış", "yanlis", "y"], `Yanlış. ${x[1]}`); };
    return [hangisiDogru, hangisiYanlis, dyDogru, dyYanlis];
  }
  const tablo = (baslik, satirlar) => `<table><tr>${baslik.map(x => `<th>${x}</th>`).join("")}</tr>${satirlar.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
  const konular = [];

  // ================= b9 =================
  konular.push({
    id: "b9", ad: "Prokaryot ve Ökaryot Hücre, Hücre Zarı", sayfa: "98-103",
    anlatim: `
<p><b>Hücre</b>, canlılığın temel yapı ve görev birimidir. Hücre teorisine göre bütün canlılar hücrelerden oluşur ve her yeni hücre önceki bir hücreden gelir.</p>
<h3>İki hücre tipi</h3>
<p>Bütün hücrelerde <b>hücre zarı, sitoplazma, DNA ve ribozom</b> bulunur (hemen hemen hepsinde).</p>
${tablo(["Özellik", "Prokaryot", "Ökaryot"], [["Kimler?", "Bakteriler, arkeler", "Protista, mantar, bitki, hayvan"], ["DNA nerede?", "Sitoplazmadaki nükleoid bölgesinde", "Çoğu çekirdekte"], ["DNA şekli", "Halkasal", "Doğrusal (iplik)"], ["Zarlı organel", "Yok", "Var"], ["Büyüklük", "Genelde küçük", "Genelde büyük"], ["Hücre sayısı", "Tek hücreli", "Tek ya da çok hücreli"]])}
${svg(150, "Prokaryot hücrede çekirdek yoktur, ökaryot hücrede vardır", `<rect x="12" y="30" width="125" height="70" rx="35" class="zar"/>` + `<path d="M45 62 q20 -20 35 0 t30 6" class="egri"/>` + yazi(74, 122, "Prokaryot: nükleoid") + daire(240, 68, 55, "zar") + daire(240, 68, 22, "r0") + yazi(240, 72, "çekirdek", "koyu") + yazi(240, 142, "Ökaryot"))}
<h3>Hücre zarı: akıcı-mozaik model</h3>
<p>Hücre zarı <b>seçici geçirgendir</b>: neyin girip çıkacağını denetler.</p>
<ul>
<li><b>Fosfolipitler</b> iki sıra hâlinde dizilir (çift katman). Polar baş grupları suya, apolar kuyruklar birbirine bakar.</li>
<li><b>Proteinler</b> aralara yerleşmiştir: haberleşme, tutunma, tanıma ve madde geçişi.</li>
<li><b>Karbohidratlar</b> protein (glikoprotein) ya da lipide (glikolipit) bağlıdır: hücrelerin birbirini tanıması.</li>
<li><b>Kolesterol</b> (hayvan hücresinde) akışkanlığı düzenler; miktarı artınca akışkanlık azalır.</li>
</ul>
<p>Fosfolipit ve proteinler hareket ettiği için zar “akıcı”, proteinler dağınık göründüğü için “mozaik” denir.</p>
<p><b>Hücre duvarı:</b> Bakterilerde, birçok arkede, alglerde, bitkilerde ve mantarlarda zarın dışında ayrıca bulunur. Hayvan hücresinde yoktur.</p>
<h3>Sitoplazma, ribozom, sentrozom</h3>
<ul>
<li><b>Sitoplazma:</b> Zarın içindeki jel kıvamlı sıvı. Tepkimelerin çoğu burada olur. İskelet proteinleri hücreye şekil verir.</li>
<li><b>Ribozom:</b> RNA + protein, biri büyük biri küçük iki alt birim. <b>Protein üretir</b>. Zarı yoktur, organel sayılmaz. Hem prokaryot hem ökaryotta vardır.</li>
<li><b>Sentrozom:</b> Hayvan hücrelerinde; iki <b>sentriyolden</b> oluşur. Mikrotübül üretir: hücre bölünmesinde kromozomların ayrılması, sil ve kamçı oluşumu.</li>
</ul>
${karistirma(["Ribozom hem prokaryotta hem ökaryotta vardır; “organel yok” cümlesi zarlı organeller içindir.", "Prokaryotta <b>çekirdek yok</b> ama <b>DNA var</b>.", "Hücre <b>zarı</b> her hücrede, hücre <b>duvarı</b> yalnız bazılarında bulunur."])}`,
    basit: `<p>Prokaryot hücre tek odalı bir ev gibidir: her şey aynı odada durur. Ökaryot hücre odalara ayrılmış evdir: DNA “çalışma odası”nda (çekirdek) saklanır.</p><p>Hücre zarı da kapıdaki güvenlik görevlisidir: kimin girip çıkacağına bakar.</p>`,
    maddeler: ["Prokaryot ve ökaryot farkını en az üç özellikle söyledim", "Her hücrede bulunan yapıları saydım", "Akıcı-mozaik zar modelini anlattım", "Ribozomun görevini ve neden organel sayılmadığını söyledim", "Sentrozomun görevini söyledim"],
    sorular: [
      S(1, "Aşağıdakilerden hangisi prokaryot hücreye sahiptir?", ["Bakteri", "Mantar", "Bitki", "Hayvan"], "Bakteriler ve arkeler prokaryottur."),
      S(1, "Prokaryot hücrede DNA'nın yoğunlaştığı bölgenin adı nedir?", ["Nükleoid", "Çekirdekçik", "Nükleoplazma", "Matriks"], "Zarla çevrili çekirdek yoktur; DNA nükleoid bölgesindedir."),
      S(1, "Hangisi hem prokaryot hem ökaryot hücrede bulunur?", ["Ribozom", "Çekirdek", "Mitokondri", "Golgi aygıtı"], "Ribozom zarsızdır ve bütün hücrelerde protein yapar."),
      S(1, "Hücre zarının yapısını açıklayan model hangisidir?", ["Akıcı-mozaik zar modeli", "Çift sarmal modeli", "Elektron denizi modeli", "Anahtar-kilit modeli"], "Zar akıcıdır, proteinler mozaik görünümü verir."),
      S(1, "Hücre zarında çift katman oluşturan molekül hangisidir?", ["Fosfolipit", "Nişasta", "Nükleik asit", "Selüloz"], "Fosfolipitler iki sıra hâlinde dizilir."),
      S(2, "Hayvan hücre zarının akışkanlığını düzenleyen molekül hangisidir?", ["Kolesterol", "Glikojen", "RNA", "Kitin"], "Kolesterol arttıkça akışkanlık azalır."),
      S(2, "Zardaki karbohidratların başlıca görevi nedir?", ["Hücrelerin birbirini tanıması", "Protein sentezi", "ATP üretimi", "Atıkların sindirimi"], "Glikoprotein ve glikolipitler tanımada görev alır."),
      S(2, "Aşağıdakilerden hangisi ökaryot hücrelere özgüdür?", ["Zarla çevrili organeller", "Ribozom", "Hücre zarı", "Sitoplazma"], "Diğerleri prokaryotta da vardır."),
      S(2, "Prokaryot DNA'sı için hangisi doğrudur?", ["Halkasaldır", "Çift katlı zarla çevrilidir", "Çekirdekçikte bulunur", "Çok sayıda doğrusal parçadır"], "Prokaryotlar halkasal DNA taşır."),
      S(2, "Sentrozomun görevi hangisidir?", ["Mikrotübül üretmek ve bölünmede kromozomların ayrılmasına yardım etmek", "Protein sentezlemek", "Fotosentez yapmak", "Zehirli maddeleri parçalamak"], "Sentrozom hayvan hücresinde mikrotübül üretim merkezidir."),
      S(1, "Ribozomun yapısında hangileri bulunur?", ["RNA ve protein", "DNA ve yağ", "Selüloz ve protein", "Yalnızca fosfolipit"], "İki alt birim RNA ve proteinden oluşur."),
      S(2, "Hangi hücrede ribozom sayısının en çok olması beklenir?", ["Bol sindirim enzimi salgılayan pankreas hücresi", "Olgunlaşmış, protein üretmeyen bir hücre", "Yalnız yağ depolayan bir hücre", "Ölü bir hücre"], "Protein salgılayan hücrede çok ribozom olur."),
      S(2, "Hangisinde zarın dışında hücre duvarı bulunmaz?", ["Hayvan hücresi", "Bitki hücresi", "Mantar hücresi", "Bakteri hücresi"], "Hayvan hücresinde duvar yoktur."),
      S(3, "Bir hücrede ribozom, halkasal DNA ve hücre duvarı var; çekirdek ve mitokondri yok. Bu hücre en olası hangisidir?", ["Bakteri", "Yaprak hücresi", "Kas hücresi", "Maya hücresi"], "Çekirdek ve zarlı organel yoksa prokaryottur."),
      S(3, "“Akıcı” ve “mozaik” sözcükleri sırasıyla neyi anlatır?", ["Moleküllerin hareket edebilmesini ve proteinlerin dağınık görünümünü", "Zarın sıvı taşımasını ve renkli olmasını", "Kolesterolün erimesini ve DNA'nın dizilişini", "Zarın delik olmasını ve sert olmasını"], "Fosfolipit ve proteinler hareketlidir; proteinler mozaik görünümü verir."),
      S(2, "Sitoplazma için hangisi YANLIŞTIR?", ["Hücrenin dışında bulunur", "Jel görünümlüdür", "Tepkimelerin çoğu burada olur", "Su ve iyon içerir"], "Sitoplazma zarın içindeki ortamdır."),
      S(1, "Hücre zarının bazı maddeleri geçirip bazılarını geçirmemesine ne denir?", ["Seçici geçirgenlik", "Kılcallık", "Polimerleşme", "Denatürasyon"], "Zar seçici geçirgendir."),
      S(3, "Ribozom neden organel sayılmaz?", ["Zarla çevrili değildir", "Görevi yoktur", "Yalnız bitkide bulunur", "DNA taşır"], "Kitap zarsız olduğu için ribozomu organel saymaz."),
      K(1, "Canlılığın temel yapı ve görev birimi nedir?", ["hücre", "hucre"], "Hücre."),
      K(1, "Protein sentezleyen zarsız yapının adı nedir?", ["ribozom"], "Ribozom."),
      K(2, "Sentrozomu oluşturan boru şeklindeki iki parçanın her birine ne denir?", ["sentriyol"], "Sentriyol."),
      K(2, "Fosfolipitlerin suyu sevmeyen kuyrukları polar mı, apolar mı?", ["apolar"], "Kuyruklar apolardır; baş grupları polardır.")
    ],
    acik: [
      A("Prokaryot ve ökaryot hücrelerin iki benzerliğini ve iki farkını yazınız.", ["Benzerlik: hücre zarı, sitoplazma, DNA, ribozom (ikisi)", "Fark: çekirdek var/yok", "Fark: zarlı organel var/yok ya da DNA halkasal/doğrusal"]),
      A("Hücre zarına neden akıcı-mozaik zar denir?", ["Fosfolipit çift katmanı", "Moleküllerin hareket edebilmesi (akıcılık)", "Dağılmış proteinlerin mozaik görünümü vermesi"])
    ],
    kartlar: [["Çekirdeksiz hücre tipi", "prokaryot"], ["Zarlı organelleri olan hücre tipi", "ökaryot"], ["Prokaryotta DNA bölgesi", "nükleoid"], ["Protein yapan zarsız yapı", "ribozom"], ["Zarda çift sıra dizilen molekül", "fosfolipit"], ["Zarın akışkanlığını ayarlayan", "kolesterol"], ["Mikrotübül üreten yapı", "sentrozom", "Hayvan hücresinde"], ["Zarın içindeki jel kıvamlı sıvı", "sitoplazma"]],
    uret: n => uret("b9", ifade("Hücre ve zar", ["Bakteriler prokaryot hücrelidir.", "Ribozom protein sentezler.", "Prokaryotlarda zarla çevrili organel yoktur.", "Hücre zarı seçici geçirgendir.", "Fosfolipitler zarda çift katman oluşturur.", "Kolesterol arttıkça zarın akışkanlığı azalır."],
      [["Prokaryotlarda çekirdek bulunur.", "Prokaryotlarda çekirdek yoktur."], ["Ribozom yalnızca ökaryotlarda bulunur.", "Ribozom prokaryotlarda da vardır."], ["Hayvan hücresinde hücre duvarı vardır.", "Hayvan hücresinde duvar yoktur."], ["Prokaryot DNA'sı doğrusaldır.", "Prokaryot DNA'sı halkasaldır."], ["Hücre zarı her maddeyi geçirir.", "Zar seçici geçirgendir."]]), n)
  });

  // ================= b10 =================
  konular.push({
    id: "b10", ad: "Çekirdek ve Organeller", sayfa: "103-109",
    anlatim: `
<p>Ökaryot hücrede iç zarlar hücreyi evin odaları gibi bölümlere ayırır. Böylece farklı koşul isteyen olaylar aynı anda yürür.</p>
<h3>Çekirdek</h3>
<p>DNA'yı taşır; büyüme, bölünme ve üreme gibi etkinlikleri yönetir. Parçaları: <b>çekirdek zarfı</b> (çift katlı zar, üzerinde <b>nüklear por</b> geçitleri), <b>nükleoplazma</b> (çekirdek sıvısı), <b>kromatin</b> (DNA ipliği) ve <b>çekirdekçik</b> (ribozom yapım merkezi).</p>
<h3>Protein yolu</h3>
${dikeyAkis("Salgı proteininin yolculuğu", ["Ribozom (GER üstünde)", "Granüllü ER", "Vezikül (kesecik)", "Golgi aygıtı", "Salgı kesesi → hücre dışı"])}
<h3>Organeller</h3>
${tablo(["Organel", "Görevi", "Not"], [["Granüllü ER (GER)", "Zara, organellere ve salgıya gidecek proteinler; zar yapımı", "Üzerinde ribozom var"], ["Düz ER (DER)", "Lipit ve yağ yapılı hormon üretimi, zehirli madde temizleme, Ca²⁺ depolama", "Ribozomsuz"], ["Golgi aygıtı", "İşleme, depolama, paketleme, dağıtma", "Salgı hücrelerinde çok"], ["Lizozom", "Hücre içi sindirim; yaşlı organel ve atıklar; programlı hücre ölümü", "Gelişmiş bitki ve mantar hücrelerinde yok"], ["Peroksizom", "Yağ ve amino asit yıkımı; katalaz ile H₂O₂ → su + oksijen", "Tek katlı zar"], ["Koful", "Depolama, taşıma, düzenleme", "Bitkide büyük merkezî"], ["Mitokondri", "ATP üretimi", "Çift zar, krista, matriks"], ["Plastitler", "Üretim ve depolama", "Bitki ve bazı alglerde"]])}
<p><b>Koful çeşitleri:</b> besin kofulu + lizozom → sindirim kofulu. Tatlı su protistlerinde <b>kontraktil koful</b> fazla suyu dışarı pompalar. <b>Salgı kofulu</b> salgı ve atıkları dışarı verir.</p>
<h3>Mitokondri</h3>
<p>Dış zar, iç zar, zarlar arası boşluk ve <b>matriks</b>. İç zarın kıvrımları (<b>krista</b>) yüzeyi artırır; ATP yapan proteinler buradadır. Kendi halkasal DNA'sı ve ribozomu vardır. Isı üretimi, kalsiyum dengesi ve programlı hücre ölümünde de rol alır.</p>
<h3>Plastitler</h3>
<ul><li><b>Kloroplast:</b> yeşil, klorofil taşır, <b>fotosentez</b> yapar. İçinde <b>stroma</b> (sıvı), <b>tilakoit</b> (yassı zar keseleri), üst üste dizilmiş tilakoitler <b>granum</b> (çoğulu grana). DNA ve ribozomu vardır.</li>
<li><b>Kromoplast:</b> sarı, turuncu, kırmızı renk (domates: likopen; havuç: beta-karoten). Tozlaşmaya yardım eder.</li>
<li><b>Lökoplast:</b> renksiz; nişasta, yağ, protein depolar.</li></ul>
<p>Plastitler gerekli koşullarda birbirine dönüşebilir.</p>
${karistirma(["<b>GER</b> protein, <b>DER</b> lipit ağırlıklıdır.", "<b>Lizozom</b> sindirir; <b>peroksizom</b> H₂O₂'yi zararsız yapar.", "<b>Mitokondri</b> ATP üretir; <b>kloroplast</b> besin (glikoz) üretir. Bitki hücresinde ikisi de vardır."])}`,
    basit: `<p>Hücreyi bir fabrika gibi düşün: çekirdek <b>müdür</b>, ribozom <b>işçi</b>, ER <b>üretim bandı</b>, Golgi <b>kargo paketleme</b>, lizozom <b>geri dönüşüm</b>, mitokondri <b>elektrik santrali</b>, kloroplast <b>güneş paneli olan mutfak</b>, koful <b>depo</b>.</p>`,
    maddeler: ["Çekirdeğin parçalarını ve görevini söyledim", "GER ile DER farkını anlattım", "Salgı proteininin yolunu sırayla söyledim", "Lizozom ve peroksizomu ayırdım", "Mitokondri ile kloroplastı karşılaştırdım", "Üç plastit çeşidini örnekledim"],
    sorular: [
      S(1, "Hücrede ATP üretiminden sorumlu organel hangisidir?", ["Mitokondri", "Golgi aygıtı", "Lizozom", "Koful"], "Mitokondrinin ana görevi ATP üretmektir."),
      S(1, "Fotosentez yapan organel hangisidir?", ["Kloroplast", "Lökoplast", "Mitokondri", "Peroksizom"], "Kloroplast klorofil taşır."),
      S(1, "Proteinleri işleyip paketleyen ve dağıtan organel hangisidir?", ["Golgi aygıtı", "Lizozom", "Mitokondri", "Sentrozom"], "Golgi işler, paketler, gönderir."),
      S(1, "Hücre içi sindirim enzimlerini taşıyan zarlı kesecik hangisidir?", ["Lizozom", "Ribozom", "Çekirdekçik", "Lökoplast"], "Lizozom sindirim yapar."),
      S(1, "Ribozom yapım merkezi neresidir?", ["Çekirdekçik", "Nüklear por", "Stroma", "Krista"], "Çekirdekçik ribozom yapım merkezidir."),
      S(2, "Sitoplazma ile çekirdek arasındaki madde alışverişi nereden olur?", ["Nüklear porlardan", "Tilakoitlerden", "Kristalardan", "Sentriyollerden"], "Çekirdek zarfındaki porlardan."),
      S(2, "Üzerinde ribozom bulunan ve salgı proteini üretimine katılan yapı hangisidir?", ["Granüllü ER", "Düz ER", "Golgi aygıtı", "Peroksizom"], "GER tanecikli görünümünü ribozomlardan alır."),
      S(2, "İlaç ve zehirli maddelerin etkisizleştirilmesinde görev alan yapı hangisidir?", ["Düz ER", "Kromoplast", "Sentrozom", "Lökoplast"], "DER detoksifikasyon yapar."),
      S(2, "Katalaz enzimiyle hidrojen peroksidi su ve oksijene ayıran organel hangisidir?", ["Peroksizom", "Lizozom", "Golgi aygıtı", "Koful"], "Peroksizom katalaz içerir."),
      S(2, "Mitokondride iç zarın yaptığı kıvrımlara ne denir?", ["Krista", "Granum", "Matriks", "Stroma"], "Krista yüzeyi artırır."),
      S(2, "Kloroplastın içini dolduran sıvı hangisidir?", ["Stroma", "Matriks", "Nükleoplazma", "Kromatin"], "Stroma kloroplastta, matriks mitokondridedir."),
      S(2, "Olgun domatese kırmızı rengi veren pigmenti taşıyan plastit hangisidir?", ["Kromoplast", "Lökoplast", "Kloroplast", "Peroksizom"], "Likopen kromoplasttadır."),
      S(2, "Patateste nişasta depolanan renksiz plastit hangisidir?", ["Lökoplast", "Kromoplast", "Kloroplast", "Lizozom"], "Lökoplast depo plastididir."),
      S(2, "Tatlı suda yaşayan bir protist fazla suyu ne ile dışarı atar?", ["Kontraktil koful", "Besin kofulu", "Lizozom", "Sentrozom"], "Kontraktil koful suyu pompalar."),
      S(3, "Salgı proteini için doğru sıra hangisidir?", ["Ribozom → GER → Golgi → hücre dışı", "Golgi → ribozom → GER → hücre dışı", "Lizozom → Golgi → çekirdek → hücre dışı", "DER → mitokondri → ribozom → hücre dışı"], "Sentez GER'de, paketleme Golgi'de."),
      S(3, "Hangisinin kendi DNA'sı ve ribozomu vardır?", ["Mitokondri ve kloroplast", "Golgi ve lizozom", "Koful ve peroksizom", "ER ve sentrozom"], "Bu iki organel kendi genetik materyaline sahiptir."),
      S(3, "Lizozomu çalışmayan bir hayvan hücresinde en çok ne beklenir?", ["Atık ve yaşlı organellerin birikmesi", "Fotosentezin durması", "Hücre duvarının incelmesi", "DNA'nın halkasal olması"], "Lizozom atıkları sindirir."),
      S(2, "Aşağıdakilerden hangisi gelişmiş bitki hücresinde beklenmez?", ["Lizozom", "Mitokondri", "Büyük merkezî koful", "Kloroplast"], "Kitaba göre gelişmiş bitki ve mantar hücrelerinde lizozom yoktur."),
      S(3, "Besin kofulu lizozomla birleşince ne oluşur?", ["Sindirim kofulu", "Kontraktil koful", "Granum", "Nükleoit"], "Sindirim burada gerçekleşir."),
      K(1, "Çekirdek dışındaki DNA ipliğinin çekirdekteki yayılmış hâline ne ad verilir?", ["kromatin"], "DNA çekirdekte kromatin hâlindedir."),
      K(2, "Kloroplastta üst üste dizilmiş tilakoitlerin oluşturduğu sütuna ne denir?", ["granum", "grana"], "Granum (çoğulu grana)."),
      K(2, "Mitokondrinin iç kısmındaki DNA ve enzim içeren alanın adı nedir?", ["matriks"], "Matriks.")
    ],
    acik: [
      A("Bir sindirim enzimi üretilip hücre dışına verilirken hangi yapılar hangi sırayla görev alır?", ["Çekirdekteki bilgi ve ribozomda sentez", "Granüllü ER'de ilerleme, vezikül", "Golgi'de işleme ve paketleme", "Salgı kofulu ile ekzositoz"]),
      A("Mitokondri ile kloroplastın benzer ve farklı yönlerini yazınız.", ["İkisinde de çift zar", "İkisinde de DNA ve ribozom", "Mitokondri ATP üretir", "Kloroplast fotosentezle glikoz üretir, yalnız bitki ve alglerde"])
    ],
    kartlar: [["ATP üreten organel", "mitokondri"], ["Fotosentez organeli", "kloroplast"], ["Paketleme ve dağıtım", "Golgi aygıtı"], ["Hücre içi sindirim", "lizozom"], ["H₂O₂ parçalayan organel", "peroksizom", "Katalaz taşır"], ["Lipit üretimi ve detoks", "düz ER"], ["Ribozomlu ER", "granüllü ER"], ["Renk veren plastit", "kromoplast"], ["Depo yapan renksiz plastit", "lökoplast"], ["Ribozom yapım merkezi", "çekirdekçik"]],
    uret: n => uret("b10", ifade("Organeller", ["Mitokondri ATP üretir.", "Golgi aygıtı proteinleri paketler.", "Granüllü ER üzerinde ribozom bulunur.", "Kromoplast bitkilere sarı ve kırmızı renk verebilir.", "Peroksizom katalaz içerir.", "Kloroplast kendi DNA'sına sahiptir."],
      [["Düz ER üzerinde çok sayıda ribozom bulunur.", "Düz ER ribozomsuzdur."], ["Lökoplast fotosentez yapar.", "Fotosentezi kloroplast yapar."], ["Çekirdek zarfı tek katlıdır.", "Çift katlıdır."], ["Lizozom ATP üretir.", "ATP'yi mitokondri üretir."], ["Kontraktil koful besin depolar.", "Fazla suyu dışarı pompalar."]]), n)
  });

  // ================= b11 =================
  konular.push({
    id: "b11", ad: "Pasif Taşıma: Difüzyon ve Ozmoz", sayfa: "110-117, 120-123",
    anlatim: `
<p>Zar seçici geçirgen olduğu için geçişler iki ana gruptur: <b>enerji gerektirmeyen (pasif)</b> ve <b>enerji gerektiren (aktif)</b>.</p>
<p><b>Pasif taşımada</b> küçük moleküller çok yoğun oldukları yerden az yoğun oldukları yere kendiliğinden gider; ATP harcanmaz. İki yönlü olabilir, derişimler eşitlenince net geçiş durur. Canlı ve cansız ortamda gerçekleşir.</p>
<h3>1) Basit difüzyon</h3>
<p>Protein yardımı yoktur. Küçük, yüksüz ve <b>yağda çözünen</b> maddeler kolay geçer (A, D, E, K vitaminleri gibi). Parfüm kokusunun yayılması, çayın renginin dağılması difüzyondur.</p>
<h3>2) Kolaylaştırılmış difüzyon</h3>
<p>Yine çok yoğundan az yoğuna, yine ATP'siz; fakat <b>kanal ya da taşıyıcı protein</b> gerekir. Glikoz, amino asit ve bazı iyonlar böyle geçer.</p>
<h3>3) Ozmoz</h3>
<p><b>Suyun</b> seçici geçirgen zardan difüzyonudur. Su, <b>çözünen maddesi az</b> ortamdan <b>çözünen maddesi çok</b> ortama gider. Kanal proteinleri suyun geçişini hızlandırır. Suyu çeken güce <b>ozmotik basınç</b> denir.</p>
${tablo(["Ortam (hücreye göre)", "Su hareketi", "Hayvan hücresi", "Bitki hücresi"], [["Hipertonik (çözünen çok)", "Hücreden dışarı", "Büzüşür", "Plazmoliz"], ["İzotonik (eşit)", "Net geçiş yok", "Aynı kalır", "Aynı kalır"], ["Hipotonik (çözünen az)", "Hücre içine", "Şişer, patlayabilir", "Turgor artar; duvar patlamayı önler"]])}
${svg(130, "Hipertonik, izotonik ve hipotonik ortamda hayvan hücresi", daire(60, 55, 22, "r1") + daire(160, 55, 32, "r1") + daire(262, 55, 42, "r1") + yazi(60, 115, "hipertonik: büzüşür") + yazi(160, 115, "izotonik") + yazi(262, 115, "hipotonik: şişer"))}
<ul><li><b>Plazmoliz:</b> su kaybedip büzüşme. <b>Deplazmoliz:</b> plazmolizli hücrenin su alıp eski hâline dönmesi.</li>
<li><b>Turgor basıncı:</b> su alan hücrenin sitoplazmasının duvara yaptığı basınç. Yaprakları diri gösterir.</li>
<li>Serumlar genelde <b>%0,9 tuz</b> çözeltisidir (izotonik).</li></ul>
<h3>Kitaptaki deney: patates</h3>
<p>Patates dilimleri farklı tuz derişimlerinde bekletilir. <b>Bağımsız değişken:</b> tuz derişimi ve süre. <b>Bağımlı:</b> ağırlık ve sertlik. Tuzlu suda patates su kaybeder (hafifler, yumuşar); saf suda su alır (ağırlaşır, sertleşir).</p>
${karistirma(["Ozmozda hareket eden <b>su</b>dur.", "Hipertonik/hipotonik sözcükleri <b>çözünen madde</b> miktarına göre söylenir.", "Kolaylaştırılmış difüzyonda protein kullanılır ama <b>ATP kullanılmaz</b>."])}`,
    basit: `<p>Kalabalık bir odadan boş koridora insanlar kendiliğinden yayılır: bu <b>difüzyon</b>. Dar kapıdan bir görevli yardımıyla geçmek <b>kolaylaştırılmış difüzyon</b>.</p><p>Ozmoz için aklında tut: <b>su, tuzun çok olduğu tarafa koşar.</b> Salataya tuz atınca sulanması bundandır.</p>`,
    maddeler: ["Pasif taşımanın ortak özelliklerini söyledim", "Basit ve kolaylaştırılmış difüzyonu ayırdım", "Ozmozu tanımladım", "Üç ortamda hücreye ne olduğunu anlattım", "Plazmoliz, deplazmoliz ve turgoru açıkladım"],
    sorular: [
      S(1, "Suyun seçici geçirgen zardan difüzyonuna ne denir?", ["Ozmoz", "Endositoz", "Ekzositoz", "Aktif taşıma"], "Ozmoz."),
      S(1, "Pasif taşımada hangisi harcanmaz?", ["ATP", "Su", "Oksijen", "Glikoz"], "Pasif taşıma enerji istemez."),
      S(1, "Basit difüzyonda maddeler hangi yönde hareket eder?", ["Çok yoğun ortamdan az yoğun ortama", "Az yoğun ortamdan çok yoğun ortama", "Yalnız hücre içine", "Yalnız hücre dışına"], "Derişim farkı yönünde."),
      S(2, "Kolaylaştırılmış difüzyonu basit difüzyondan ayıran nedir?", ["Kanal ya da taşıyıcı protein kullanılması", "ATP harcanması", "Az yoğundan çok yoğuna geçiş", "Yalnız cansız ortamda olması"], "Protein yardımı vardır."),
      S(2, "Zardan basit difüzyonla en kolay geçen madde hangisidir?", ["Yağda çözünen A vitamini", "Glikoz", "Nişasta", "Protein"], "Yağda çözünen maddeler kolay geçer."),
      S(2, "Hipertonik çözeltiye konan hayvan hücresine ne olur?", ["Su kaybedip büzüşür", "Su alıp patlar", "Hiç değişmez", "Turgor basıncı artar"], "Su hücreden dışarı çıkar."),
      S(2, "Hipotonik ortama konan hayvan hücresinde ne beklenir?", ["Şişer, patlayabilir", "Plazmoliz olur", "Küçülür", "Net su geçişi olmaz"], "Su içeri girer; duvar olmadığı için patlayabilir."),
      S(1, "Hücreyle aynı derişimdeki çözeltiye ne denir?", ["İzotonik", "Hipotonik", "Hipertonik", "Apolar"], "İzotonik: eş derişim."),
      S(2, "Plazmolize uğramış hücrenin su alıp eski hâline dönmesine ne denir?", ["Deplazmoliz", "Plazmoliz", "Hidroliz", "Endositoz"], "Deplazmoliz."),
      S(2, "Bitki hücresi saf suda neden kolay patlamaz?", ["Hücre duvarı olduğu için", "Suyu hiç almadığı için", "Zarı olmadığı için", "ATP'yle suyu yaktığı için"], "Duvar basınca karşı koyar."),
      S(2, "Turgor basıncı nedir?", ["Su alan hücrenin içten duvara yaptığı basınç", "Suyun hücreden çıkma hızı", "ATP'nin parçalanma gücü", "Zarın içeri çökmesi"], "Turgor yaprakları diri tutar."),
      S(2, "Damardan verilen serum neden genellikle %0,9 tuzludur?", ["Kan hücreleri su alıp verip bozulmasın diye izotoniktir", "Hücreler büzüşsün diye", "Hücreler şişsin diye", "ATP sağlasın diye"], "İzotonik çözeltide net su geçişi olmaz."),
      S(3, "Salataya tuz dökülünce neden sulanır?", ["Su ozmozla hücrelerden tuzlu dış ortama çıkar", "Tuz suyu yoktan var eder", "Hücreler endositoz yapar", "Su aktif taşımayla içeri alınır"], "Dış ortam hipertoniktir."),
      S(3, "Patates saf suda bekletilirse ne beklenir?", ["Ağırlığı artar, sertleşir", "Ağırlığı azalır, yumuşar", "Hiç değişmez", "Rengi yeşerir ve erir"], "Su patates hücrelerine girer."),
      S(3, "Deneyde farklı tuz derişimleri kullanılıp ağırlık ölçülüyor. Bağımlı değişken hangisidir?", ["Patatesin ağırlığı", "Tuz derişimi", "Kap rengi", "Patates türü"], "Ölçülen bağımlı değişkendir."),
      S(3, "Seçici geçirgen zarla ayrılan iki tarafta A: %5, B: %20 şeker var. Zar yalnız suyu geçiriyor. Su net olarak nereye gider?", ["A'dan B'ye", "B'den A'ya", "Hiç hareket etmez", "İkisinden de dışarı"], "Su çözünenin çok olduğu tarafa gider."),
      S(1, "Parfüm kokusunun odaya yayılması hangisine örnektir?", ["Difüzyon", "Ozmoz", "Endositoz", "Aktif taşıma"], "Gaz taneciklerinin yayılması."),
      S(2, "Pasif taşıma için hangisi YANLIŞTIR?", ["Yalnız canlı hücrede olur", "ATP gerekmez", "Derişim eşitlenince net geçiş durur", "Çift yönlü olabilir"], "Cansız ortamda da olur."),
      K(1, "Hücrenin su kaybederek büzüşmesine ne denir?", ["plazmoliz"], "Plazmoliz."),
      K(2, "Suyun kanal proteinlerinden geçişi ATP gerektirir mi? (evet/hayır)", ["hayır", "hayir"], "Ozmoz pasiftir."),
      K(2, "Hücre sitoplazmasından daha az çözünen içeren çözeltiye ne denir?", ["hipotonik", "hipotonik çözelti"], "Hipotonik.")
    ],
    acik: [
      A("Aynı bitki hücresi önce tuzlu suya, sonra saf suya konuyor. Neler olur?", ["Tuzlu suda su dışarı çıkar: plazmoliz", "Saf suda su içeri girer: deplazmoliz", "Turgor artar; duvar patlamayı önler"]),
      A("Basit difüzyon, kolaylaştırılmış difüzyon ve ozmozun ortak ve farklı yanlarını yazınız.", ["Hiçbiri ATP harcamaz", "Kolaylaştırılmış difüzyonda protein kullanılır", "Ozmoz suyun zardan geçişidir"])
    ],
    kartlar: [["Suyun zardan difüzyonu", "ozmoz"], ["Proteinle yapılan pasif geçiş", "kolaylaştırılmış difüzyon"], ["Proteinsiz, kendiliğinden yayılma", "basit difüzyon"], ["Su kaybıyla büzüşme", "plazmoliz"], ["Su alıp eski hâle dönme", "deplazmoliz"], ["Hücre duvarına içten basınç", "turgor basıncı"], ["Eş derişimli çözelti", "izotonik"], ["Çözüneni çok çözelti", "hipertonik"], ["Çözüneni az çözelti", "hipotonik"]],
    uret: n => uret("b11", ifade("Pasif taşıma", ["Pasif taşımada ATP harcanmaz.", "Ozmoz suyun zardan difüzyonudur.", "Glikoz kolaylaştırılmış difüzyonla geçebilir.", "Hipertonik ortamda hücre su kaybeder.", "İzotonik ortamda net su geçişi olmaz.", "Yağda çözünen vitaminler zardan difüzyonla geçer."],
      [["Kolaylaştırılmış difüzyonda ATP harcanır.", "ATP harcanmaz, protein kullanılır."], ["Hipotonik ortamda hayvan hücresi büzüşür.", "Şişer."], ["Difüzyonda madde az yoğundan çok yoğuna gider.", "Çok yoğundan az yoğuna gider."], ["Difüzyon yalnız canlılarda görülür.", "Cansız ortamda da görülür."], ["Plazmoliz hücrenin su almasıdır.", "Su kaybetmesidir."]]), n)
  });

  // ================= b12 =================
  konular.push({
    id: "b12", ad: "Aktif Taşıma, Endositoz ve Ekzositoz", sayfa: "117-119",
    anlatim: `
<h3>Aktif taşıma</h3>
<p>Bazen maddenin <b>az yoğun</b> yerden <b>çok yoğun</b> yere taşınması gerekir. Zardaki protein yapılı <b>pompalar</b> bunu <b>ATP</b> harcayarak yapar. Yalnız <b>canlı</b> hücrede olur.</p>
<p>Örnekler: sinir hücrelerinde sodyum-potasyum pompası, mide asidi için hidrojen pompası, bağırsaktan besin emilimi, böbrekten yararlı maddelerin geri emilimi.</p>
<h3>Büyük moleküllerin taşınması</h3>
<p>Zardan ve kanallardan geçemeyecek kadar büyük maddeler kesecikle taşınır. İkisinde de <b>ATP harcanır</b>; yön derişim farkına bağlı değildir.</p>
${tablo(["", "Endositoz", "Ekzositoz"], [["Yön", "Hücre içine", "Hücre dışına"], ["Nasıl?", "Zar içeri çöküp cep yapar", "Kesecik zarla birleşir"], ["Zar yüzeyi", "Küçülür", "Büyür"], ["Örnek", "Amipin beslenmesi", "Protein, hormon salgılanması; atık atma"]])}
${svg(130, "Endositozda zar içeri çöker, ekzositozda kesecik zarla birleşir", cizgi(10, 30, 50, 30, "zar") + `<path d="M50 30 q25 60 50 0" class="zar"/>` + cizgi(100, 30, 150, 30, "zar") + daire(75, 46, 9, "r1") + yazi(80, 100, "endositoz (içeri)") + cizgi(170, 30, 310, 30, "zar") + daire(240, 62, 16, "zar") + daire(240, 62, 7, "r2") + ok(262, 74, 262, 40) + yazi(240, 100, "ekzositoz (dışarı)"))}
<p>Bitki hücresi gibi hücre duvarlı canlılarda genel olarak endositoz görülmez.</p>
${hatirla("Sınıflama", "ATP yok: basit difüzyon, kolaylaştırılmış difüzyon, ozmoz. ATP var: aktif taşıma, endositoz, ekzositoz.")}`,
    basit: `<p>Aktif taşıma, bisikleti <b>yokuş yukarı</b> sürmek gibidir: enerji gerekir.</p><p>Endositoz hücrenin bir şeyi “kucaklayıp içeri alması”, ekzositoz ise “çöpü ya da kargoyu kapıdan dışarı vermesi”dir. <b>Endo = içeri, ekzo = dışarı.</b></p>`,
    maddeler: ["Aktif taşımanın yönünü ve enerji ihtiyacını söyledim", "Aktif taşımaya iki örnek verdim", "Endositoz ile ekzositozu ayırdım", "Zar yüzeyinin nasıl değiştiğini söyledim", "Geçişleri ATP'li ve ATP'siz diye gruplandırdım"],
    sorular: [
      S(1, "Maddelerin ATP harcanarak az yoğun ortamdan çok yoğun ortama taşınmasına ne denir?", ["Aktif taşıma", "Ozmoz", "Basit difüzyon", "Kolaylaştırılmış difüzyon"], "Aktif taşıma."),
      S(1, "Büyük moleküllerin hücre içine kesecikle alınması hangisidir?", ["Endositoz", "Ekzositoz", "Ozmoz", "Difüzyon"], "Endo = içeri."),
      S(1, "Hücrenin salgı proteinini kesecikle dışarı vermesi hangisidir?", ["Ekzositoz", "Endositoz", "Plazmoliz", "Difüzyon"], "Ekzo = dışarı."),
      S(1, "Aşağıdakilerden hangisinde ATP harcanır?", ["Aktif taşıma", "Basit difüzyon", "Ozmoz", "Kolaylaştırılmış difüzyon"], "Diğerleri pasiftir."),
      S(2, "Endositozda hücre zarının yüzey alanı nasıl değişir?", ["Küçülür", "Büyür", "Değişmez", "Sıfır olur"], "Zarın bir parçası içeri girer."),
      S(2, "Ekzositozda hücre zarının yüzeyi nasıl değişir?", ["Büyür", "Küçülür", "Değişmez", "Önce yok olur"], "Kesecik zarı hücre zarına katılır."),
      S(2, "Aktif taşımada kullanılan yapı hangisidir?", ["Zardaki protein pompaları", "Hücre duvarı", "Çekirdekçik", "Kromatin"], "Pompalar ATP ile çalışır."),
      S(2, "Aşağıdakilerden hangisi aktif taşımaya örnektir?", ["Sinir hücrelerinde sodyum-potasyum pompası", "Kokunun odaya yayılması", "Patatesin saf suda su alması", "Çayın renginin suya dağılması"], "Pompa ATP harcar."),
      S(2, "Amip büyük besinleri nasıl alır?", ["Endositozla", "Ozmozla", "Basit difüzyonla", "Ekzositozla"], "Zarı besini sarar."),
      S(2, "Hücre duvarı bulunan bitki hücresinde genel olarak hangisi görülmez?", ["Endositoz", "Ozmoz", "Difüzyon", "Aktif taşıma"], "Duvar zarın cep yapmasını engeller."),
      S(2, "Aktif taşıma için hangisi doğrudur?", ["Yalnız canlı hücrede gerçekleşir", "Cansız zarlarda da olur", "Enerji istemez", "Derişim eşitlenince mutlaka durur"], "ATP ve protein pompası gerekir."),
      S(3, "Bir kök hücresi, topraktan daha yoğun olduğu hâlde mineral almayı sürdürüyor. Hangi yolu kullanır?", ["Aktif taşıma", "Basit difüzyon", "Ozmoz", "Kolaylaştırılmış difüzyon"], "Az yoğundan çok yoğuna: ATP gerekir."),
      S(3, "ATP üretimi durdurulan bir hücrede hangisi sürebilir?", ["Ozmoz", "Endositoz", "Aktif taşıma", "Ekzositoz"], "Ozmoz enerji istemez."),
      S(3, "Protein yapılı bir hormon kana hangi yolla verilir?", ["Ekzositoz", "Basit difüzyon", "Ozmoz", "Endositoz"], "Büyük moleküldür."),
      S(3, "Hem taşıyıcı protein kullanılan hem ATP harcanmayan geçiş hangisidir?", ["Kolaylaştırılmış difüzyon", "Aktif taşıma", "Endositoz", "Ekzositoz"], "Protein var, ATP yok."),
      S(2, "Böbrekte süzülen yararlı moleküllerin derişim farkına karşı kana geri alınması nasıl olur?", ["Aktif taşımayla", "Ozmozla", "Basit difüzyonla", "Protein ve enerji kullanmadan"], "Derişime karşı: aktif taşıma."),
      S(3, "Endositoz ve ekzositozun ortak yanı hangisidir?", ["İkisinde de ATP harcanır", "İkisinde de madde içeri girer", "İkisi de yalnız küçük moleküller içindir", "İkisinde de zar küçülür"], "Büyük moleküller, enerjiyle."),
      S(1, "Hücrede enerji gerektiren geçiş grubu hangisidir?", ["Aktif taşıma, endositoz, ekzositoz", "Ozmoz, difüzyon, endositoz", "Basit ve kolaylaştırılmış difüzyon", "Yalnız ozmoz"], "ATP'liler bunlardır."),
      K(1, "Aktif taşımada kullanılan enerji molekülü hangisidir?", ["atp", "adenozin trifosfat"], "ATP."),
      K(2, "Hücre zarıyla birleşip içeriğini dışarı veren zarlı yapıya ne denir?", ["vezikül", "vezikul", "kesecik"], "Vezikül (kesecik)."),
      K(2, "Endositoz derişim farkına bağlı mıdır? (evet/hayır)", ["hayır", "hayir"], "Bağlı değildir.")
    ],
    acik: [
      A("Aktif taşıma ile kolaylaştırılmış difüzyonu karşılaştırınız.", ["İkisinde de zar proteini", "Aktif taşımada ATP var", "Aktif: az yoğundan çoğa; kolaylaştırılmış: çoktan aza"]),
      A("Endositoz ve ekzositozu yön ve zar yüzeyi bakımından anlatınız.", ["Endositoz içeri, zar küçülür", "Ekzositoz dışarı, zar büyür", "İkisi de ATP harcar, büyük maddeler"])
    ],
    kartlar: [["ATP'li pompayla taşıma", "aktif taşıma"], ["Kesecikle içeri alma", "endositoz", "endo = iç"], ["Kesecikle dışarı atma", "ekzositoz", "ekzo = dış"], ["Aktif taşımanın enerjisi", "ATP"], ["Endositozda zar yüzeyi", "küçülür"], ["Ekzositozda zar yüzeyi", "büyür"]],
    uret: n => uret("b12", ifade("Enerjili geçişler", ["Aktif taşımada ATP harcanır.", "Endositozda zar yüzeyi küçülür.", "Ekzositozda zar yüzeyi büyür.", "Aktif taşıma yalnız canlı hücrede olur.", "Büyük moleküller endositozla alınabilir.", "Sodyum-potasyum pompası aktif taşımadır."],
      [["Aktif taşımada madde çok yoğundan aza gider.", "Az yoğundan çok yoğuna gider."], ["Ekzositozla madde hücre içine alınır.", "Dışarı atılır."], ["Endositoz enerji gerektirmez.", "ATP gerektirir."], ["Aktif taşıma cansız ortamda da olur.", "Yalnız canlıda."], ["Bitki hücreleri genellikle endositozla beslenir.", "Duvar nedeniyle genel olarak endositoz görülmez."]]), n)
  });

  // ================= b13 =================
  konular.push({
    id: "b13", ad: "Sınıflandırma ve İkili Adlandırma", sayfa: "124-130",
    anlatim: `
<p>Yaklaşık 1,2 milyon tür tanımlanmıştır. Canlıları benzerlik ve <b>akrabalıklarına</b> göre gruplamaya <b>sınıflandırma</b>, bunun kurallarını koyan bilime <b>taksonomi</b>, her gruba da <b>takson</b> denir.</p>
<p>Faydaları: canlıları kolay tanımak, hastalık yapan mikropları teşhis etmek, tehlikedeki türleri korumak, bilgiyi aktarmak.</p>
<h3>Modern (doğal, filogenetik) sınıflandırma</h3>
<p>Akrabalığa dayanır. Morfoloji (dış yapı), anatomi, fizyoloji, genetik, <b>DNA/RNA dizileri</b> ve protein benzerliği kullanılır. Dış görünüş tek başına yetmez.</p>
<h3>Basamaklar</h3>
${dikeyAkis("Genelden özele", ["Domain (üst âlem)", "Âlem", "Şube", "Sınıf", "Takım", "Aile", "Cins", "Tür"])}
<p>Örnek (kaplan): Hayvanlar → Kordalılar → Memeliler → Etçiller → Kedigiller → <i>Panthera</i> → <i>Panthera tigris</i>.</p>
<p><b>Âlemden türe doğru:</b> birey sayısı ve çeşitlilik <b>azalır</b>; akrabalık, gen ve protein benzerliği <b>artar</b>.</p>
<p><b>Tür:</b> Doğal ve temel birim. Ortak özellikleri olan, çiftleşince <b>verimli (doğurgan) döl</b> veren canlılar.</p>
<h3>İkili adlandırma (Linnaeus)</h3>
<ul><li>İki sözcük: <b>cins adı</b> + <b>tamamlayıcı ad</b></li><li>Cins adı büyük harfle, tamamlayıcı küçük harfle başlar</li><li>Eğik (italik) yazılır: <i>Fritillaria imperialis</i> (ters lale)</li></ul>
<p>Aynı <b>cins adını</b> taşıyanlar yakın akrabadır. Yalnız tamamlayıcı adın aynı olması akrabalık göstermez (<i>ek bilgi</i>).</p>
<h3>Tayin anahtarı</h3>
<p>“Kozalaklı mı? Yaprağı iğne mi?” gibi ikili seçeneklerle bilinmeyen canlının adı bulunur.</p>
<p>Kitaptaki tarih notu: İlk sınıflandırmalar morfolojik ve ekolojik özelliklere dayanıyordu; canlılar bitki ve hayvan diye ikiye ayrılıyordu. İbn Sina bu alanda bilgi veren bilginlerdendir.</p>`,
    basit: `<p>Sınıflandırma telefondaki klasörler gibidir: Fotoğraflar → Tatil → Deniz → tek bir fotoğraf. İçeri girdikçe dosya azalır ama içindekiler birbirine daha çok benzer.</p><p>Tür adı insanın <b>soyadı + adı</b> gibidir: <i>Panthera</i> (cins) + <i>tigris</i>.</p>`,
    maddeler: ["Taksonomi ve takson kavramlarını söyledim", "Basamakları sırayla saydım", "Âlemden türe neyin artıp azaldığını söyledim", "Tür tanımını yaptım", "İkili adlandırma kurallarını uyguladım"],
    sorular: [
      S(1, "Sınıflandırmanın kurallarını inceleyen bilim dalı hangisidir?", ["Taksonomi", "Sitoloji", "Ekoloji", "Histoloji"], "Taksonomi."),
      S(1, "Sınıflandırmanın en küçük ve temel birimi hangisidir?", ["Tür", "Cins", "Âlem", "Şube"], "Tür."),
      S(1, "İkili adlandırmayı öneren bilim insanı kimdir?", ["Linnaeus", "Mendel", "Fleming", "Hooke"], "Carl Linnaeus."),
      S(1, "Tür adı hangi iki sözcükten oluşur?", ["Cins adı ve tamamlayıcı ad", "Aile adı ve cins adı", "Âlem adı ve tür adı", "Takım adı ve tamamlayıcı ad"], "İkili adlandırma."),
      S(2, "Hangisi doğru yazılmış bir tür adıdır?", ["Panthera tigris", "panthera Tigris", "Panthera Tigris", "PANTHERA tigris"], "Cins büyük, tamamlayıcı küçük harfle başlar (italik yazılır)."),
      S(2, "Doğru sıra hangisidir?", ["Âlem → şube → sınıf → takım → aile → cins → tür", "Âlem → sınıf → şube → aile → takım → cins → tür", "Şube → âlem → takım → sınıf → aile → tür → cins", "Âlem → şube → takım → sınıf → cins → aile → tür"], "Şube, sınıf, takım, aile, cins, tür."),
      S(2, "Âlemden türe doğru hangisi artar?", ["Akrabalık derecesi", "Birey sayısı", "Çeşitlilik", "Farklı gen sayısı"], "Gruplar daraldıkça benzerlik artar."),
      S(2, "Türden âleme doğru hangisi artar?", ["Çeşitlilik", "Gen benzerliği", "Protein benzerliği", "Akrabalık"], "Gruplar genişler."),
      S(2, "Modern sınıflandırma temelde neye dayanır?", ["Akrabalık ilişkilerine", "Yalnız yaşadığı yere", "Yalnız büyüklüğe", "İnsana yararına"], "Filogenetik sınıflandırma."),
      S(2, "Aynı türden olmanın ölçütü hangisidir?", ["Çiftleşip verimli döl verebilme", "Aynı renkte olma", "Aynı ortamda yaşama", "Aynı besini yeme"], "Verimli döl."),
      S(3, "Pinus nigra, Pinus brutia ve Allium cappadocicum listesinde kaç cins vardır?", ["2", "3", "1", "4"], "Pinus ve Allium."),
      S(3, "Aynı listede (Pinus nigra, Pinus brutia, Allium cappadocicum) kaç tür vardır?", ["3", "2", "1", "4"], "Üç farklı ikili ad: üç tür."),
      S(3, "Hangi iki canlının akrabalığı en yakındır?", ["Panthera tigris – Panthera pardus", "Panthera tigris – Pinus nigra", "Felis catus – Canis familiaris", "Pinus nigra – Fritillaria imperialis"], "Aynı cins adı. (ek bilgi: Felis catus kedi, Panthera pardus leopardır.)"),
      S(3, "Aynı takımda olan iki canlı için hangisi kesinlikle doğrudur?", ["Aynı sınıftadır", "Aynı ailededir", "Aynı cinstedir", "Aynı türdür"], "Alt basamağı ortaksa üst basamaklar da ortaktır."),
      S(2, "Hangisi modern sınıflandırmada kullanılan moleküler veridir?", ["DNA dizisi benzerliği", "Uçabilme", "Renk güzelliği", "Büyüklük"], "DNA/RNA dizileri karşılaştırılır."),
      S(2, "Canlıları sınıflandırmanın sağlık alanına katkısı hangisidir?", ["Hastalık yapan mikrobu doğru tanıyıp tedavi seçmek", "Hücreleri büyütmek", "ATP üretmek", "Yeni element bulmak"], "Teşhis ve tedaviye yardım eder."),
      S(1, "Âlemin hemen altındaki basamak hangisidir?", ["Şube", "Sınıf", "Takım", "Aile"], "Âlem → şube."),
      S(1, "Cinslerin bir araya gelmesiyle hangi basamak oluşur?", ["Aile", "Takım", "Sınıf", "Tür"], "Akraba cinsler aileyi oluşturur."),
      S(2, "Kedigiller hangi basamağa örnektir?", ["Aile", "Takım", "Sınıf", "Cins"], "Felidae bir ailedir."),
      K(1, "Her sınıflandırma basamağındaki canlı grubuna genel olarak ne ad verilir?", ["takson"], "Takson."),
      K(2, "Kaplan hangi takımdadır?", ["etçiller", "etciller", "carnivora"], "Carnivora (etçiller)."),
      K(2, "Fritillaria imperialis adında cins adı hangisidir?", ["fritillaria"], "İlk sözcük cins adıdır.")
    ],
    acik: [
      A("Âlemden türe doğru gidildikçe neler artar, neler azalır?", ["Birey sayısı ve çeşitlilik azalır", "Akrabalık artar", "Gen ve protein benzerliği artar"]),
      A("İkili adlandırmanın kurallarını bir örnekle anlatınız ve neden yararlı olduğunu yazınız.", ["Cins + tamamlayıcı ad", "Büyük/küçük harf ve italik kuralı", "Her dilde aynı adla anlaşılması"])
    ],
    kartlar: [["Sınıflandırma bilimi", "taksonomi"], ["Sınıflandırmadaki herhangi bir grup", "takson"], ["Verimli döl veren canlılar grubu", "tür"], ["Tür adının ilk sözcüğü", "cins adı"], ["İkili adlandırmayı öneren", "Linnaeus"], ["Akrabalığa dayalı sınıflandırma", "filogenetik sınıflandırma"], ["Takım ile cins arasındaki basamak", "aile"], ["Âlem ile sınıf arasındaki basamak", "şube"]],
    uret: n => uret("b13", ifade("Sınıflandırma", ["Tür sınıflandırmanın temel birimidir.", "Cins adı büyük harfle başlar.", "Âlemden türe gidildikçe akrabalık artar.", "Modern sınıflandırma akrabalığa dayanır.", "Akraba cinsler aynı ailededir.", "DNA dizileri sınıflandırmada kullanılır."],
      [["Âlemden türe gidildikçe birey sayısı artar.", "Azalır."], ["Tamamlayıcı ad büyük harfle başlar.", "Küçük harfle başlar."], ["Tür cinsten daha geniş bir gruptur.", "Cins daha geniştir."], ["Modern sınıflandırma yalnız dış görünüşe bakar.", "Genetik ve moleküler özellikler de kullanılır."], ["Şube, sınıfın alt basamağıdır.", "Sınıf, şubenin altındadır."]]), n)
  });

  // ================= b14 =================
  konular.push({
    id: "b14", ad: "Üç Domain: Bakteriler, Arkeler, Ökaryotlar", sayfa: "130-133",
    anlatim: `
<p>“Bitki ve hayvan” ayrımı mikroskobik canlılar bulununca yetmedi. Bugün canlılar hücre yapısı ve moleküler özelliklerine göre <b>üç domaine</b> ayrılır: <b>Bakteri, Arke, Ökaryot</b>.</p>
${tablo(["Özellik", "Bakteri", "Arke", "Ökaryot"], [["Hücre tipi", "Prokaryot", "Prokaryot", "Ökaryot"], ["Hücre sayısı", "Tek", "Tek", "Tek ya da çok"], ["Çekirdek, zarlı organel", "Yok", "Yok", "Var"], ["Histon proteini", "Yok", "Bazılarında var", "Var"], ["Peptidoglikanlı duvar", "Genellikle var", "Yok", "Yok"], ["Zor koşullar", "Bazıları dayanıklı", "Birçoğu yaşar", "Genelde hayır"]])}
<h3>Prokaryotların ortak yapıları</h3>
<ul><li>Halkasal, tek büyük kromozom</li><li><b>Plazmit:</b> küçük ek DNA halkası (ör. antibiyotik direnci genleri)</li><li>Bazılarında <b>kamçı</b> (hareket), <b>pilus</b> (tutunma), kapsül</li><li>Ototrof ya da heterotrof olabilir; uygun ortamda çok hızlı çoğalır</li></ul>
<h3>Bakteriler</h3>
<p>Toprakta, suda, havada, canlıların içinde yaşar. Bazıları fotosentez yapar. Kimisi oksijensiz yaşayamaz, kimisi oksijensiz yaşar, kimisi için oksijen zararlıdır. Yararlı olanları da hastalık yapanları da vardır.</p>
<h3>Arkeler</h3>
<p>Hücre zarında başka canlılarda olmayan lipitler bulunur. <b>Aşırı sıcak, soğuk, asidik, bazik, tuzlu</b> ortamlarda ve bazıları oksijensiz bağırsakta yaşar. Moleküler olarak bakterilerden çok <b>ökaryotlara benzer</b>. Enzimleri biyoteknolojide ve biyoyakıtta kullanılır.</p>
<h3>Ökaryotlar</h3>
<p>Mayadan balinaya: çekirdekli ve zarlı organelli bütün canlılar. DNA histonlara sarılıdır; hücre iskeleti vardır. Âlemleri: <b>protista, mantar, bitki, hayvan</b>.</p>
${karistirma(["Arke ve bakteri ikisi de prokaryottur ama <b>ayrı domaindir</b>.", "Peptidoglikan <b>bakteriye</b> özgü duvar maddesidir.", "“Prokaryot” bir domain adı değildir; iki domainin ortak hücre tipidir."])}`,
    basit: `<p>Canlılar dünyası üç büyük aile gibidir. <b>Bakteri</b> ve <b>arke</b> küçük, çekirdeksiz olanlar; arke “zorlu yerlerin dayanıklısı”. <b>Ökaryot</b> ise çekirdekliler: mantar, ağaç, kedi, sen.</p>`,
    maddeler: ["Üç domaini saydım", "Bakteri ile arkeyi en az iki özellikle ayırdım", "Plazmit, pilus ve kamçının görevini söyledim", "Arkelerin yaşadığı zor ortamlara örnek verdim", "Ökaryotların dört âlemini saydım"],
    sorular: [
      S(1, "Üç domain hangileridir?", ["Bakteri, arke, ökaryot", "Bakteri, bitki, hayvan", "Prokaryot, protista, mantar", "Arke, virüs, hayvan"], "Üç üst âlem."),
      S(1, "Peptidoglikanlı hücre duvarı hangi domainin ayırt edici özelliğidir?", ["Bakteriler", "Arkeler", "Ökaryotlar", "Hiçbiri"], "Bakteri duvarında peptidoglikan bulunur."),
      S(1, "Çok sıcak kaplıcalarda ve çok tuzlu göllerde yaşamasıyla bilinen grup hangisidir?", ["Arkeler", "Hayvanlar", "Bitkiler", "Mantarlar"], "Arkeler aşırı koşullarda yaşar."),
      S(1, "Hangi domaindeki canlıların çekirdeği vardır?", ["Ökaryotlar", "Bakteriler", "Arkeler", "Bakteri ve arkeler"], "Ökaryot = çekirdekli."),
      S(2, "Arkeler için hangisi doğrudur?", ["Hücre duvarlarında peptidoglikan yoktur", "Çekirdekleri vardır", "Çok hücrelidirler", "Hepsi hastalık yapar"], "Peptidoglikan bakteriye özgüdür."),
      S(2, "Arkeler moleküler düzeyde en çok hangisine benzer?", ["Ökaryotlara", "Bakterilere", "Virüslere", "Cansızlara"], "Kitap: bakterilerden çok ökaryotlara benzer."),
      S(2, "Plazmit nedir?", ["Ana kromozomdan ayrı küçük halkasal DNA", "Protein yapan yapı", "Hareket organı", "Enerji organeli"], "Antibiyotik direnci genleri taşıyabilir."),
      S(2, "Bakterinin kamçısı ne işe yarar?", ["Hareket", "Protein sentezi", "Fotosentez", "DNA saklama"], "Kamçı hareket sağlar."),
      S(2, "Bakterilerin birbirine tutunmasını sağlayan yapı hangisidir?", ["Pilus", "Plazmit", "Ribozom", "Nükleoit"], "Pilus."),
      S(2, "Bakteriler için hangisi YANLIŞTIR?", ["Hepsi oksijensiz yaşayamaz", "Bazıları fotosentez yapar", "Bazıları ilaç üretiminde kullanılır", "Bazıları hastalık yapar"], "Oksijensiz yaşayanlar da vardır."),
      S(2, "Hangisi ökaryotlar domaininde bir âlem değildir?", ["Arke", "Protista", "Mantar", "Bitki"], "Arke ayrı bir domaindir."),
      S(3, "Tek hücreli, çekirdeksiz, peptidoglikanlı duvarı ve plazmiti olan canlı hangi domaindedir?", ["Bakteri", "Arke", "Ökaryot", "Protista"], "Peptidoglikan → bakteri."),
      S(3, "Bağırsakta yaşayan, çekirdeksiz, histon sentezleyebilen ve peptidoglikanı olmayan canlı büyük olasılıkla nedir?", ["Arke", "Bakteri", "Protist", "Maya"], "Histonlu prokaryot: arke."),
      S(3, "Canlıların iki âlem yerine üç domaine ayrılmasında en çok ne etkili oldu?", ["Hücresel ve moleküler (genetik) incelemeler", "Canlıların renkleri", "İnsanlara faydaları", "Yaşadıkları kıtalar"], "Genom analizleri arkeyi ayırdı."),
      S(1, "Prokaryot domainler hangileridir?", ["Bakteriler ve arkeler", "Bakteriler ve protistler", "Arkeler ve mantarlar", "Yalnız ökaryotlar"], "İkisi prokaryottur."),
      S(2, "Escherichia coli hangi domaindedir?", ["Bakteri", "Arke", "Ökaryot", "Hiçbiri"], "E. coli bir bakteridir."),
      S(2, "Euglena (öglena) hangi domaindedir?", ["Ökaryot", "Bakteri", "Arke", "Domaini yok"], "Çekirdekli tek hücrelidir."),
      S(3, "Aşağıdakilerden hangisi üç domaindeki bütün canlılarda ortaktır?", ["Ribozom bulunması", "Çekirdek bulunması", "Peptidoglikan bulunması", "Çok hücrelilik"], "Ribozom her hücrede vardır."),
      S(2, "Arke enzimlerinin kullanıldığı alan hangisidir?", ["Biyoyakıt ve çevre kirliliğiyle mücadele", "Yalnız mobilya yapımı", "Cam üretimi", "Takı yapımı"], "Biyoteknoloji ve endüstri."),
      K(1, "Domain sözcüğünün Türkçe karşılığı nedir? (iki sözcük)", ["üst âlem", "üst alem", "ust alem"], "Üst âlem."),
      K(2, "Ökaryot DNA'sının sarıldığı proteinin adı nedir?", ["histon"], "Histon."),
      K(2, "Bakteri hücre duvarındaki ayırt edici molekül nedir?", ["peptidoglikan"], "Peptidoglikan.")
    ],
    acik: [
      A("Bakteri ve arkeler ikisi de prokaryot olduğu hâlde neden ayrı domaindedir?", ["Hücre duvarı farkı (peptidoglikan)", "Zar lipitleri farklı", "Ribozom RNA dizileri farklı", "Arkeler bazı yönlerden ökaryotlara benzer"]),
      A("Bakterilerin insan hayatına bir yararlı, bir zararlı etkisini yazınız.", ["Yararlı: ilaç (insülin), sindirime yardım, atık arıtma", "Zararlı: hastalık"])
    ],
    kartlar: [["Peptidoglikanlı duvar", "bakteri"], ["Aşırı koşulların prokaryotu", "arke"], ["Çekirdekli canlıların domaini", "ökaryot"], ["Küçük ek DNA halkası", "plazmit"], ["Tutunma yapısı", "pilus"], ["Hareket yapısı", "kamçı"], ["Ökaryot DNA'sının sarıldığı protein", "histon"]],
    uret: n => uret("b14", ifade("Domainler", ["Bakteriler prokaryottur.", "Arkelerde peptidoglikan yoktur.", "Ökaryot hücrelerde çekirdek bulunur.", "Bazı arkelerde histon proteini vardır.", "Plazmit küçük halkasal bir DNA'dır.", "Bazı bakteriler fotosentez yapar."],
      [["Arkeler ökaryot hücrelidir.", "Prokaryottur."], ["Bakterilerin çekirdek zarı vardır.", "Çekirdekleri yoktur."], ["Üç domain bakteri, arke ve hayvandır.", "Üçüncüsü ökaryottur."], ["Bütün ökaryotlar çok hücrelidir.", "Tek hücreli ökaryotlar da vardır."], ["Arkeler yalnız ılık ortamda yaşar.", "Aşırı koşullarda da yaşar."]]), n)
  });

  // ================= b15 =================
  konular.push({
    id: "b15", ad: "Protista, Mantarlar ve Bitkiler", sayfa: "135-137, 144-145",
    anlatim: `
<h3>Protista</h3>
<ul><li>Ökaryot; çoğu mikroskobik</li><li>Tek hücreli: amip, öglena, paramesyum. Koloni/çok hücreli: yeşil, kırmızı, esmer <b>algler</b></li><li>Beslenme: öglena ve algler fotosentez yapar; amip ve paramesyum heterotroftur; bazıları <b>parazittir</b> (ör. sıtma etkeni)</li><li>Hareket: yalancı ayak, sil, kamçı. Genellikle eşeysiz çoğalır</li></ul>
<h3>Mantarlar</h3>
<ul><li>Ökaryot; hücre duvarı <b>kitin</b></li><li>Çoğu çok hücreli, <b>maya</b> tek hücreli (tomurcuklanır)</li><li>Kendi besinini yapamaz: dışarı enzim salıp sindirir (<b>çürükçül</b>); ayrıştırıcıdır</li><li>İplikler <b>hif</b>, hiflerin ağı <b>miselyum</b>; sporla çoğalır</li><li>Alg ya da siyanobakteriyle birliği: <b>liken</b></li><li>Yarar: hamur mayalama, besin, penisilin. Zarar: küf, saçkıran, pamukçuk, ayak mantarı</li></ul>
<h3>Bitkiler</h3>
<ul><li>Ökaryot, çok hücreli; duvar <b>selüloz</b>; klorofille fotosentez; besin zincirinin ilk basamağı</li></ul>
${svg(200, "Bitkilerin gruplanması", kutu(100, 4, 120, 28, "Bitkiler", "h") + ok(130, 34, 75, 58) + ok(190, 34, 245, 58) + kutu(8, 60, 135, 28, "Damarsız", "r0") + kutu(177, 60, 135, 28, "Damarlı", "r2") + yazi(75, 106, "kara yosunu, ciğer otu") + ok(245, 90, 195, 118) + ok(245, 90, 280, 118) + kutu(130, 120, 100, 28, "Tohumsuz", "r1") + kutu(236, 120, 80, 28, "Tohumlu", "r3") + yazi(180, 166, "eğrelti, atkuyruğu") + yazi(275, 166, "açık / kapalı") + yazi(275, 184, "tohumlu"))}
<ul><li><b>İletim demeti:</b> su ve besini taşıyan doku. Damarsız bitkiler difüzyonla alır.</li>
<li>Kara yosunu, ciğer otu, eğrelti otu <b>tohumsuz ve çiçeksizdir</b>; genellikle nemli yerlerde yaşar.</li>
<li>Tohumlular: <b>açık tohumlu</b> (kozalaklılar: çam) ve <b>kapalı tohumlu</b> (çiçekli: elma, menekşe). Tohumda embriyo ve besin deposu vardır (<i>ek bilgi:</i> besin deposuna endosperm denir).</li></ul>
${karistirma(["Mantar <b>bitki değildir</b>: fotosentez yapmaz, duvarı kitindir.", "Eğrelti otu <b>damarlıdır</b> ama <b>tohumsuzdur</b>.", "Algler bitki değil <b>protistadır</b>."])}`,
    basit: `<p><b>Protista</b> karışık sınıf gibidir: bitki, hayvan ya da mantara tam uymayan ökaryotlar. <b>Mantar</b> yemeğini dışarıda sindirip emer. <b>Bitki</b> kendi yemeğini güneşle pişirir.</p>`,
    maddeler: ["Protistaya iki örnek verdim", "Mantarın beslenmesini ve duvarını söyledim", "Hif, miselyum ve likeni açıkladım", "Bitkileri damar ve tohuma göre grupladım", "Her âlemin insana bir etkisini söyledim"],
    sorular: [
      S(1, "Mantar hücre duvarında hangi madde bulunur?", ["Kitin", "Selüloz", "Peptidoglikan", "Kolesterol"], "Mantar: kitin."),
      S(1, "Bitki hücre duvarının yapısında temel madde hangisidir?", ["Selüloz", "Kitin", "Peptidoglikan", "Glikojen"], "Bitki: selüloz."),
      S(1, "Hangisi protistadır?", ["Amip", "Maya", "Kara yosunu", "Sünger"], "Amip tek hücreli protisttir."),
      S(1, "Hangisi tek hücreli bir mantardır?", ["Maya", "Öglena", "Paramesyum", "Amip"], "Maya mantarı."),
      S(2, "Mantarlar nasıl beslenir?", ["Dışarı enzim salıp sindirdikleri besini alırlar", "Fotosentez yaparlar", "Besini ağızla yutarlar", "Hiç beslenmezler"], "Heterotrof, çoğu çürükçül."),
      S(2, "Hiflerin oluşturduğu ağsı yapıya ne denir?", ["Miselyum", "Liken", "Granum", "Plazmit"], "Miselyum."),
      S(2, "Liken hangi birliktelikle oluşur?", ["Mantar ile alg ya da siyanobakteri", "Mantar ile hayvan", "Bitki ile arke", "Amip ile paramesyum"], "Ortak yaşam."),
      S(2, "Aşağıdakilerden hangisi tohumsuz bitkidir?", ["Eğrelti otu", "Elma", "Çam", "Menekşe"], "Eğrelti tohum oluşturmaz."),
      S(2, "Aşağıdakilerden hangisi damarsız bitkidir?", ["Kara yosunu", "Atkuyruğu", "Göknar", "Kuşburnu"], "Kara yosununda iletim demeti yoktur."),
      S(2, "Kozalaklı bitkiler hangi gruptadır?", ["Açık tohumlu", "Kapalı tohumlu", "Tohumsuz", "Damarsız"], "Tohum açıktadır."),
      S(2, "Hangisi hem fotosentez yapan hem protista olan canlıdır?", ["Öglena", "Amip", "Maya", "Küf"], "Öglena fotosentez yapabilir."),
      S(2, "Amip neyle hareket eder?", ["Yalancı ayak", "Yaprak", "Hif", "Pilus"], "Yalancı ayak."),
      S(3, "Damarlı olup tohum oluşturmayan canlı hangisidir?", ["Atkuyruğu", "Ciğer otu", "Çam", "Menekşe"], "Atkuyruğu damarlı tohumsuzdur."),
      S(3, "Mantarlar ekosistemde neden önemlidir?", ["Organik atıkları ayrıştırıp elementleri döngüye katarlar", "Havadaki oksijenin çoğunu üretirler", "Tozlaşmayı tek başına sağlarlar", "Güneş enerjisini depolarlar"], "Ayrıştırıcıdırlar."),
      S(3, "Çekirdekli, kitin duvarlı, klorofilsiz, sporla çoğalan canlı hangisidir?", ["Mantar", "Bitki", "Bakteri", "Hayvan"], "Kitin + spor → mantar."),
      S(2, "Hangisi protistlerin bir zararına örnektir?", ["Sıtma hastalığı", "Ekmeğin kabarması", "Oksijen üretimi", "Besin kaynağı olması"], "Sıtma etkeni protisttir."),
      S(2, "Penisilin antibiyotiği hangi canlı grubundan elde edilir?", ["Mantarlar", "Bitkiler", "Hayvanlar", "Protista"], "Küf mantarından."),
      S(1, "Bitkiler besin zincirinde hangi konumdadır?", ["Üretici (ilk basamak)", "Ayrıştırıcı", "Etçil", "Parazit tüketici"], "Fotosentez yaparlar."),
      S(2, "Hangisi bitki DEĞİLDİR?", ["Kırmızı alg", "Ciğer otu", "Eğrelti otu", "Buğday"], "Algler protistadır."),
      K(1, "Mantarların ipliksi yapılarının adı nedir?", ["hif"], "Hif."),
      K(2, "Bitkilerde su ve besin taşıyan dokuya ne denir?", ["iletim demeti", "iletim dokusu"], "İletim demeti."),
      K(2, "Mantarlar genellikle ne ile çoğalır?", ["spor", "sporla", "sporlarla"], "Spor.")
    ],
    acik: [
      A("Mantarların neden bitkiler âleminde sayılmadığını açıklayınız.", ["Fotosentez yapmaz, klorofil yok", "Duvarı kitin", "Dışarıdan beslenir"]),
      A("Bitkileri iletim demeti ve tohuma göre sınıflandırıp birer örnek veriniz.", ["Damarsız: kara yosunu", "Damarlı tohumsuz: eğrelti", "Açık tohumlu: çam", "Kapalı tohumlu: elma"])
    ],
    kartlar: [["Mantar duvar maddesi", "kitin"], ["Bitki duvar maddesi", "selüloz"], ["Mantar ipliği", "hif"], ["Hif ağı", "miselyum"], ["Mantar + alg birliği", "liken"], ["Tek hücreli mantar", "maya"], ["Kozalaklıların grubu", "açık tohumlu"], ["Çiçekli bitkilerin grubu", "kapalı tohumlu"]],
    uret: n => uret("b15", ifade("Protista, mantar, bitki", ["Mantarların hücre duvarında kitin bulunur.", "Öglena fotosentez yapabilir.", "Kara yosunu tohumsuz bitkidir.", "Maya tek hücreli mantardır.", "Çam açık tohumludur.", "Mantarlar sporla çoğalabilir."],
      [["Mantarlar fotosentez yapar.", "Yapmaz, dışarıdan beslenir."], ["Eğrelti otu tohumlu bitkidir.", "Tohumsuzdur."], ["Protistlerin hepsi çok hücrelidir.", "Tek hücreliler de vardır."], ["Kara yosununda gelişmiş iletim demeti vardır.", "İletim demeti yoktur."], ["Bitki duvarı kitindir.", "Selülozdur."]]), n)
  });

  // ================= b16 =================
  konular.push({
    id: "b16", ad: "Hayvanlar Âlemi", sayfa: "137-143",
    anlatim: `
<p>Hayvanlar ökaryot, hücre duvarsız, besinini dışarıdan alan, genellikle yer değiştirebilen canlılardır. Esas olarak eşeyli ürer. <b>Kordalılar</b> yaşamının bir döneminde <b>notokord</b> (esnek çubuk iskelet) taşır; omurgalılarda yerini omurga alır.</p>
<h3>Omurgasızlar (türlerin yaklaşık %95'i)</h3>
${tablo(["Grup", "Özellik", "Örnek"], [["Süngerler", "En basit; doku ve sistem yok, suyu süzer", "sünger"], ["Sölenterler (knidliler)", "Sindirim boşluğu, knidosit; sinir sistemi ilk görülen", "hidra, denizanası, mercan"], ["Solucanlar", "Yumuşak vücut; bazıları parazit; toprağı havalandırır", "yassı, yuvarlak, halkalı"], ["Yumuşakçalar", "Bazıları kabuklu", "salyangoz, midye, ahtapot"], ["Eklem bacaklılar", "En kalabalık; sert dış iskelet, eklemli üyeler", "böcek, örümcek, akrep, yengeç"], ["Derisi dikenliler", "Deri dikeni, su kanalları, tüp ayak", "denizyıldızı, denizkestanesi"]])}
<h3>Omurgalılar</h3>
<p>Kıkırdak/kemik iç iskelet, sırtta sinir kordonu, kapalı kan dolaşımı, böbrek.</p>
${tablo(["Sınıf", "Solunum ve ısı", "Üreme", "Örnek"], [["Balıklar", "solungaç; değişken ısı", "çoğunda dış döllenme", "köpek balığı (kıkırdaklı), yılan balığı"], ["Amfibiler", "larva solungaç, ergin akciğer+deri; değişken", "dış döllenme, başkalaşım", "kurbağa, semender"], ["Sürüngenler", "akciğer; değişken; pullu", "iç döllenme, kabuklu yumurta", "yılan, timsah, kaplumbağa"], ["Kuşlar", "akciğer + hava keseleri; sabit; tüylü", "iç döllenme, yumurta, kuluçka", "penguen, kartal"], ["Memeliler", "akciğer (alveol), diyafram; sabit; kıl", "iç döllenme, sütle besleme", "balina, yarasa, koyun"]])}
<p><b>Memeli ayrıntıları:</b> ter bezi, çekirdeksiz olgun alyuvar, yavru bakımı. Yumurtlayan, <b>keseli</b> ve <b>plasentalı</b> memeliler vardır. Plasenta anne ile yavru arasında besin ve atık alışverişi sağlar.</p>
${karistirma(["Balina, fok, yunus ve yarasa <b>memelidir</b>.", "Penguen uçamaz ama <b>kuştur</b>.", "Semender kertenkeleye benzer ama <b>amfibidir</b>."])}`,
    basit: `<p>Önce sor: <b>Omurgası var mı?</b> Yoksa sünger, denizanası, solucan, midye, böcek, denizyıldızı gruplarından biridir. Varsa: balık, kurbağa, yılan, kuş ya da memeli. <b>Sütle besliyorsa memelidir.</b></p>`,
    maddeler: ["Omurgasız grupları örnekleriyle saydım", "Beş omurgalı sınıfını saydım", "Sabit ve değişken ısılıları ayırdım", "Döllenme çeşidini sınıflara göre söyledim", "Memelilerin ayırt edici özelliklerini söyledim"],
    sorular: [
      S(1, "Yavrusunu sütle besleyen hayvan sınıfı hangisidir?", ["Memeliler", "Kuşlar", "Sürüngenler", "Amfibiler"], "Süt bezleri memelilere özgüdür."),
      S(1, "Hangisi omurgasızdır?", ["Ahtapot", "Kurbağa", "Yılan", "Köpek balığı"], "Ahtapot yumuşakçadır."),
      S(1, "Kurbağa hangi sınıftandır?", ["Amfibiler", "Sürüngenler", "Balıklar", "Memeliler"], "İki yaşamlı."),
      S(1, "Yunus hangi sınıftandır?", ["Memeliler", "Balıklar", "Amfibiler", "Sürüngenler"], "Akciğerli, yavrusunu emzirir."),
      S(1, "Örümcek hangi gruptadır?", ["Eklem bacaklılar", "Yumuşakçalar", "Sölenterler", "Derisi dikenliler"], "Eklemli bacakları vardır."),
      S(2, "Doku ve sistem organizasyonu bulunmayan en basit hayvan grubu hangisidir?", ["Süngerler", "Sölenterler", "Solucanlar", "Yumuşakçalar"], "Süngerler."),
      S(2, "Knidosit hücreleri hangi grubun özelliğidir?", ["Sölenterler", "Süngerler", "Eklem bacaklılar", "Balıklar"], "Savunma ve av için."),
      S(2, "Denizyıldızı hangi gruptadır?", ["Derisi dikenliler", "Sölenterler", "Yumuşakçalar", "Süngerler"], "Deri dikeni, tüp ayak."),
      S(2, "En kalabalık ve çeşitli hayvan grubu hangisidir?", ["Eklem bacaklılar", "Memeliler", "Kuşlar", "Süngerler"], "Eklem bacaklılar."),
      S(2, "Hangileri sabit vücut sıcaklığına sahiptir?", ["Kuşlar ve memeliler", "Balıklar ve amfibiler", "Sürüngenler ve kuşlar", "Amfibiler ve memeliler"], "Diğerleri değişken."),
      S(2, "Ergin kurbağa nasıl solunum yapar?", ["Akciğer ve deri", "Yalnız solungaç", "Trake", "Hava keseli akciğer"], "Larva solungaç kullanır."),
      S(2, "Akciğerlerine bağlı hava keseleri olan sınıf hangisidir?", ["Kuşlar", "Memeliler", "Sürüngenler", "Balıklar"], "Uçuşa yardımcıdır."),
      S(2, "Aşağıdakilerden hangisi kıkırdaklı balıktır?", ["Köpek balığı", "Yılan balığı", "Aslan balığı", "Semender"], "Köpek balığı ve vatoz."),
      S(3, "İç döllenme ve dış gelişme görülen, pullu, değişken ısılı grup hangisidir?", ["Sürüngenler", "Amfibiler", "Balıklar", "Memeliler"], "Kabuklu yumurta."),
      S(3, "Dış döllenme ve başkalaşım görülen, derisi nemli ve pulsuz grup hangisidir?", ["Amfibiler", "Sürüngenler", "Kuşlar", "Memeliler"], "Amfibiler."),
      S(3, "Kanatlı olduğu hâlde memeli olan hangisidir?", ["Yarasa", "Penguen", "Albatros", "Kartal"], "Yarasa memelidir."),
      S(2, "Plasentanın görevi nedir?", ["Anne ile yavru arasında besin ve atık alışverişi", "Yumurtaya kabuk yapmak", "Vücut ısısını düşürmek", "Süt depolamak"], "Plasentalı memeliler."),
      S(2, "Omurgalılarda embriyodaki notokordun yerini ne alır?", ["Omurga", "Dış iskelet", "Kabuk", "Kitin"], "Omurga sütunu."),
      S(2, "Hangisi süngerler gibi suda yaşayan bir sölenterdir?", ["Mercan", "Midye", "Yengeç", "Denizhıyarı"], "Mercan sölenterdir."),
      K(1, "Kordalıların bir döneminde taşıdığı esnek iskelet çubuğunun adı nedir?", ["notokord"], "Notokord."),
      K(2, "Balıkların solunum organı nedir?", ["solungaç", "solungac"], "Solungaç."),
      K(2, "Yavrusu gelişimini annesinin kesesinde tamamlayan memelilere ne denir?", ["keseli", "keseliler", "keseli memeliler", "keseli memeli"], "Keseli memeliler.")
    ],
    acik: [
      A("Balina balığa benzediği hâlde neden memeli sayılır?", ["Akciğerle solunum", "Yavrusunu sütle besler", "Sabit vücut sıcaklığı"]),
      A("Bir omurgasız ve bir omurgalı hayvanı seçip hangi özelliklerine bakarak gruplandırdığınızı yazınız.", ["Omurga/iç iskelet var mı", "Grup adı doğru", "Gruba özgü en az bir özellik"])
    ],
    kartlar: [["En basit hayvanlar", "süngerler"], ["Knidositli grup", "sölenterler"], ["Sert dış iskelet, eklemli bacak", "eklem bacaklılar"], ["Salyangoz ve ahtapot grubu", "yumuşakçalar"], ["Tüp ayaklı grup", "derisi dikenliler"], ["Sütle besleyen sınıf", "memeliler"], ["Hava keseli sınıf", "kuşlar"], ["Başkalaşım geçiren omurgalılar", "amfibiler"], ["Pullu, kabuklu yumurtalı sınıf", "sürüngenler"]],
    uret: n => uret("b16", ifade("Hayvanlar", ["Memeliler yavrularını sütle besler.", "Balıklar solungaçla solunum yapar.", "Kuşların vücut sıcaklığı sabittir.", "Böcekler eklem bacaklıdır.", "Süngerlerde doku yoktur.", "Yarasa bir memelidir."],
      [["Hayvan hücrelerinde hücre duvarı vardır.", "Yoktur."], ["Penguen bir memelidir.", "Kuştur."], ["Sürüngenlerin vücut sıcaklığı sabittir.", "Değişkendir."], ["Denizanası bir yumuşakçadır.", "Sölenterdir."], ["Kurbağalarda iç döllenme görülür.", "Dış döllenme görülür."]]), n)
  });

  // ================= b17 =================
  konular.push({
    id: "b17", ad: "Biyoçeşitlilik ve Türkiye", sayfa: "146-150",
    anlatim: `
<p><b>Biyoçeşitlilik</b>, bir bölgedeki ya da dünyadaki canlı çeşitliliğidir. Yalnız tür sayısı değil, canlıların ekosistemdeki görevleri de önemlidir.</p>
<h3>Üç düzey</h3>
${tablo(["Düzey", "Ne demek?", "Örnek (ek bilgi)"], [["Genetik çeşitlilik", "Aynı türün bireyleri arasındaki gen farkları", "Elmanın farklı çeşitleri"], ["Tür çeşitliliği", "Bir yerdeki farklı tür sayısı", "Ormandaki ağaç, kuş, böcek türleri"], ["Ekosistem çeşitliliği", "Farklı yaşam ortamları", "Orman, göl, bozkır, deniz"]])}
<p><b>Popülasyon:</b> aynı alandaki aynı tür bireyler. <b>Komünite:</b> aynı alandaki farklı tür popülasyonları. <b>Flora:</b> bir yerin bitki türleri. <b>Fauna:</b> hayvan türleri. <b>Endemik tür:</b> yalnız belirli bir ülke ya da bölgede doğal olarak yaşayan tür.</p>
<h3>Türkiye neden zengin?</h3>
<ul><li>Anadolu <b>üç bitki coğrafyası bölgesinin</b> kesiştiği yerdedir</li><li>Farklı iklimler ve yükselti farkları</li><li>Deniz, göl, akarsu, orman, bozkır, dağ gibi çok yaşam alanı</li><li>Avrupa ile Asya arasında köprü konumu</li></ul>
<p>Kitaba göre Türkiye'de yaklaşık <b>10 000 tohumlu bitki türü</b> vardır, bunların yaklaşık <b>3500'ü endemiktir</b>; yaklaşık 1300 omurgalı türü tanımlanmıştır.</p>
<p>Örnekler: sevgi çiçeği, Ankara çiğdemi, Antalya semenderi, Uludağ gökçesi (böcek). Akdeniz foku ve kelaynak tehlike altındaki türlerdendir.</p>
<h3>Katkı yapan bilim insanları</h3>
<p>Asuman Baytop (bitkiler), Muhtar Başoğlu ve İbrahim Baran (amfibiler), Tevfik Karabağ (böcekler), Bahtiye Mursaloğlu (memeliler, kör fareler).</p>
<h3>Korumak</h3>
<p>Millî parklar, <b>Nuh'un Gemisi Ulusal Biyolojik Çeşitlilik Veri Tabanı</b> ve her vatandaşın sorumluluğu. İstilacı türler yerli türlere zarar verebilir (ör. aslan balığı).</p>`,
    basit: `<p>Biyoçeşitlilik bir pazardaki çeşit zenginliği gibidir: farklı ürünler (tür), aynı ürünün çeşitleri (genetik), farklı tezgâhlar (ekosistem). <b>Endemik</b> ise “yalnız bizim köyde yetişen” demektir.</p>`,
    maddeler: ["Üç çeşitlilik düzeyini örnekledim", "Endemik türü tanımladım", "Türkiye'nin zenginliğinin nedenlerini söyledim", "Popülasyon ve komüniteyi ayırdım", "Korumak için iki öneri söyledim"],
    sorular: [
      S(1, "Yalnız belirli bir bölge ya da ülkede doğal olarak yaşayan türe ne denir?", ["Endemik tür", "İstilacı tür", "Parazit tür", "Üretici tür"], "Endemik."),
      S(1, "Aşağıdakilerden hangisi biyoçeşitliliğin düzeylerinden değildir?", ["Organel çeşitliliği", "Genetik çeşitlilik", "Tür çeşitliliği", "Ekosistem çeşitliliği"], "Üç düzey: genetik, tür, ekosistem."),
      S(1, "Aynı alanda yaşayan aynı türden bireylerin topluluğu nedir?", ["Popülasyon", "Komünite", "Ekosistem", "Takson âlemi"], "Popülasyon."),
      S(2, "Aynı alandaki farklı türlerin popülasyonları neyi oluşturur?", ["Komünite", "Tür", "Cins", "Domain"], "Komünite."),
      S(1, "Bir bölgedeki bitki türlerinin tümüne ne denir?", ["Flora", "Fauna", "Takson", "Popülasyon"], "Flora."),
      S(2, "Aynı türdeki bireylerin gen farklılıkları hangi düzeydir?", ["Genetik çeşitlilik", "Tür çeşitliliği", "Ekosistem çeşitliliği", "İklim çeşitliliği"], "Genetik çeşitlilik."),
      S(2, "Bir ülkede orman, göl ve bozkır bulunması hangi düzeyi artırır?", ["Ekosistem çeşitliliği", "Hücre çeşitliliği", "Yalnız birey sayısı", "Plazmit çeşitliliği"], "Farklı yaşam ortamları."),
      S(2, "Türkiye'nin biyoçeşitliliğinin zengin olmasında hangisi etkili DEĞİLDİR?", ["Tek tip iklim ve düz arazi", "Yükselti farkları", "Üç bitki coğrafyası bölgesinin kesişmesi", "Deniz, göl ve dağ gibi farklı ortamlar"], "Çeşitli iklim ve yer şekli zenginliği artırır."),
      S(2, "Anadolu kaç fitocoğrafik bölgenin kesişim noktasındadır?", ["3", "1", "2", "7"], "Üç bölge."),
      S(2, "Kitaba göre Türkiye'deki endemik bitki türü sayısı yaklaşık kaçtır?", ["3500", "100", "50 000", "12"], "Yaklaşık 10 000 türün 3500'ü."),
      S(2, "Türkiye'nin biyoçeşitlilik verilerinin toplandığı veri tabanı hangisidir?", ["Nuh'un Gemisi", "İnsan Genom Projesi", "Kızıl Elma", "Gen Atlası"], "Nuh'un Gemisi."),
      S(2, "Girdiği bölgede hızla çoğalıp yerli türlere zarar veren yabancı türe ne denir?", ["İstilacı tür", "Endemik tür", "Model organizma", "Üretici"], "Ör. aslan balığı."),
      S(3, "Hangisi biyoçeşitliliği korumaya en uygun davranıştır?", ["Endemik bitkiyi yerinde bırakıp yaşam alanını korumak", "Nadir çiçekleri koparıp satmak", "Göle yabancı balık bırakmak", "Sulak alanı kurutmak"], "Yaşam alanı korunmalıdır."),
      S(3, "Bir adada yalnız tek bitki türünün kalması hangi sonucu en çok doğurur?", ["Besin ağının zayıflayıp ekosistemin kırılganlaşması", "Tür çeşitliliğinin artması", "Endemik sayısının artması", "İklimin sabitlenmesi"], "Çeşitlilik dengeyi destekler."),
      S(3, "Yüzölçümü küçük olduğu hâlde Türkiye'nin bitki zenginliğinin Avrupa'ya yakın olması en çok neyle açıklanır?", ["İklim ve yer şekli çeşitliliği", "Nüfusun kalabalık olması", "Şehirlerin büyümesi", "Tek tip toprak"], "Farklı yaşam alanları."),
      S(2, "Türkiye florasına katkısı nedeniyle bir bitkiye adı verilen bilim insanı kimdir?", ["Asuman Baytop", "Gregor Mendel", "Robert Hooke", "Alexander Fleming"], "Baytop'un çöveni."),
      S(2, "Antalya semenderi hangi grubun endemiklerine örnektir?", ["Amfibiler", "Memeliler", "Bitkiler", "Mantarlar"], "Semender amfibidir."),
      S(1, "Hangisi Türkiye'de tehlike altında olan bir memelidir?", ["Akdeniz foku", "Ankara çiğdemi", "Kelaynak", "Antalya semenderi"], "Fok memelidir; kelaynak kuştur."),
      S(1, "Kelaynak hangi canlı grubundandır?", ["Kuşlar", "Bitkiler", "Balıklar", "Sürüngenler"], "Kelaynak bir kuştur."),
      K(1, "Yalnız belirli bir yöreye özgü türlere ne ad verilir?", ["endemik", "endemik tür"], "Endemik."),
      K(2, "Bir bölgenin hayvan türlerinin tümüne ne denir?", ["fauna"], "Fauna."),
      K(2, "Canlı çeşitliliğini anlatan tek sözcük nedir?", ["biyoçeşitlilik", "biyocesitlilik", "biyolojik çeşitlilik"], "Biyoçeşitlilik.")
    ],
    acik: [
      A("Türkiye'de biyoçeşitliliğin zengin olmasının üç nedenini yazınız.", ["Üç fitocoğrafik bölgenin kesişimi", "Farklı iklim tipleri", "Yükselti ve yer şekli farkları", "Çeşitli su ve kara ortamları"]),
      A("Bir endemik türün yok olması neden önemli bir kayıptır?", ["Dünyada başka yerde bulunmaz", "Genetik mirasın kaybı", "Besin ağı ve ekosistem dengesi etkilenir"])
    ],
    kartlar: [["Yalnız bir bölgeye özgü tür", "endemik"], ["Aynı tür bireyler topluluğu", "popülasyon"], ["Farklı tür popülasyonları", "komünite"], ["Bölgenin bitkileri", "flora"], ["Bölgenin hayvanları", "fauna"], ["Yerli türe zarar veren yabancı", "istilacı tür"], ["Ulusal biyoçeşitlilik veri tabanı", "Nuh'un Gemisi"]],
    uret: n => uret("b17", ifade("Biyoçeşitlilik", ["Endemik tür belirli bir bölgeye özgüdür.", "Biyoçeşitlilik genetik, tür ve ekosistem düzeyini kapsar.", "Türkiye farklı iklim tiplerine sahiptir.", "Popülasyon aynı türün bireylerinden oluşur.", "Flora bitki türlerini anlatır.", "İstilacı türler yerli türlere zarar verebilir."],
      [["Endemik tür dünyanın her yerinde bulunur.", "Belirli bölgeye özgüdür."], ["Komünite tek bir türden oluşur.", "Farklı tür popülasyonlarından oluşur."], ["Fauna bitkileri anlatır.", "Hayvanları anlatır."], ["Türkiye'de hiç endemik bitki yoktur.", "Binlerce endemik bitki vardır."], ["Biyoçeşitlilik yalnız hayvan sayısıdır.", "Bütün canlıları ve genleri, ekosistemleri kapsar."]]), n)
  });

  window.DERSLER.find(d => d.id === "biyoloji").uniteler.push({ id: "bio-t2", ad: "2. Tema: Organizasyon", konular });
})();
