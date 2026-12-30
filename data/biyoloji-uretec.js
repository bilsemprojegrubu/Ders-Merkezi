// Soru üreteci: bilgi listelerinden her seferinde farklı soru kurar (yapay zekâ gerekmez).
(function () {
  const sec = d => d[Math.floor(Math.random() * d.length)];
  const karis = d => { const a = d.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const S = (z, s, secenekler, cozum) => ({ tip: "sik", z, s, secenekler, cozum });
  const K = (z, s, cevaplar, cozum) => ({ tip: "kisa", z, s, cevaplar, cozum });

  // Her konu için doğru ve yanlış ifadeler. Yanlışın yanında doğrusu yazar.
  const IFADE = {
    b1: { d: ["Biyoloji canlıların yapı ve işlevlerini inceler.", "Penisilin ilk antibiyotik örneğidir.", "Mendel çalışmalarını bezelyelerle yapmıştır.", "PCR, belirli bir DNA dizisini çoğaltır.", "CRISPR-Cas ile genin istenen bölgesi düzenlenebilir.", "Dolly, yetişkin bir vücut hücresinden klonlanmıştır.", "İnsan Genom Projesi insan DNA'sının dizisini ortaya çıkarmıştır.", "Biyoloji, tarımda gıda üretiminin artırılmasına katkı sağlar."],
      y: [["Penisilini Mendel keşfetmiştir.", "Penisilini Fleming keşfetmiştir."], ["DNA'nın çift sarmal yapısı 1665'te bulunmuştur.", "1953'te bulunmuştur; 1665 mikroskopla gözlem yılıdır."], ["PCR, gen düzenlemek için kullanılır.", "PCR çoğaltır; düzenleme CRISPR ile yapılır."], ["Biyoloji yalnızca hayvanları inceler.", "Tüm canlıları ve çevreyle ilişkilerini inceler."], ["mRNA aşıları 1928'de geliştirilmiştir.", "mRNA aşıları 2021'de yaygınlaştı."], ["Hücre teorisi Fleming'e aittir.", "Schleiden, Schwann ve Virchow'un çalışmalarına dayanır."]] },
    b2: { d: ["Bilimsel bilgi yeni kanıtlarla değişebilir.", "Bilimde tek bir evrensel yöntem yoktur.", "Hipotez sınanabilir olmalıdır.", "Bağımsız değişken araştırmacının değiştirdiği değişkendir.", "Teori ile kanun arasında üstünlük sırası yoktur.", "Toplumun kültürü bilimi etkileyebilir.", "Bilim insanının bakış açısı yorumunu etkileyebilir.", "Veriler hipotezi desteklemezse hipotez gözden geçirilir."],
      y: [["Bilimsel bilgi kesin ve değişmezdir.", "Yeni bulgularla değişebilir."], ["Teoriler yeterince kanıtlanınca kanuna dönüşür.", "Dönüşmez; farklı şeyler açıklarlar."], ["Her araştırma aynı basamakları aynı sırayla izlemelidir.", "Yöntem konuya göre değişebilir."], ["Bağımlı değişken araştırmacının değiştirdiği değişkendir.", "Değiştirilen bağımsız değişkendir; bağımlı olan ölçülür."], ["Hipotez kanıtlanmış kesin bilgidir.", "Hipotez sınanacak geçici açıklamadır."], ["Bilim insanı tek kanıtla kesin sonuca varır.", "Farklı deneylerle yeni kanıtlar arar."]] },
    b3: { d: ["Alınan bilgiler için kaynak gösterilmelidir.", "Hipotezi desteklemeyen veriler de raporlanmalıdır.", "Yalnızca katkısı olanlar yazar olarak yazılmalıdır.", "Katılımcılar riskleri öğrenip gönüllü olarak kabul etmelidir.", "Anket sonuçları değiştirilmeden bildirilmelidir.", "Etik ihlaller bilime duyulan güveni azaltır."],
      y: [["Sonuçlar küçük miktarda değiştirilebilir.", "Az da olsa değiştirmek etik ihlaldir."], ["Genel ağdan alınan bilgiye kaynak gerekmez.", "Her alınan bilgiye kaynak gerekir."], ["Arkadaşını memnun etmek için adını yazar listesine eklemek uygundur.", "Katkısı olmayan yazar yazılamaz."], ["Ücret verilirse gönüllü onama gerek kalmaz.", "Onam her durumda gerekir."], ["İstenmeyen veriler silinebilir.", "Veriler saklanmadan bildirilir."]] },
    b4: { d: ["Bakteriler prokaryot hücrelidir.", "Mantarlar heterotrof beslenir.", "Canlılar enerjiyi büyük ölçüde ATP'den sağlar.", "Anabolizma yapım tepkimeleridir.", "Üreme bireyin yaşaması için zorunlu değildir.", "Homeostazi iç dengenin korunmasıdır.", "Bitkiler yaşamları boyunca büyüyebilir.", "Adaptasyon kalıtsaldır.", "Eşeyli üremede döllenme gerçekleşir."],
      y: [["Bakterilerde zarla çevrili çekirdek vardır.", "Bakteriler prokaryottur, çekirdekleri yoktur."], ["Bebeğin kilo alması gelişmeye örnektir.", "Kilo alma büyümedir."], ["Katabolizma küçük moleküllerden büyük molekül yapımıdır.", "Bu anabolizmadır."], ["Hayvanlar ototrof beslenir.", "Hayvanlar heterotroftur."], ["Eşeysiz üremede iki atanın üreme hücreleri birleşir.", "Eşeysiz üremede tek ata vardır."], ["Virüsler ökaryot hücreli canlılardır.", "Virüsler hücre yapısında değildir."]] },
    b5: { d: ["Su polar bir moleküldür.", "Kohezyon su moleküllerinin birbirini çekmesidir.", "Suyun ısı kapasitesi yüksektir.", "Buz sıvı sudan daha az yoğundur.", "Mineraller canlılar tarafından üretilemez.", "Bitkiler mineralleri topraktan çözünmüş olarak alır.", "Su iyi bir çözücüdür.", "Yüzey gerilimi bazı böceklerin su üstünde yürümesini sağlar."],
      y: [["Adezyon aynı tür moleküllerin birbirini çekmesidir.", "Bu kohezyondur."], ["Buz sudan yoğun olduğu için gölün dibine çöker.", "Buz az yoğundur, yüzeyde kalır."], ["Mineraller organik moleküllerdir.", "Mineraller inorganiktir."], ["Su molekülü iki oksijen ve bir hidrojenden oluşur.", "İki hidrojen, bir oksijenden oluşur."], ["Su sıcaklık değişiminden çok çabuk etkilenir.", "Isı kapasitesi yüksektir, geç ısınır ve soğur."]] },
    b6: { d: ["Proteinlerin yapı taşı amino asittir.", "Lipitler polimer yapılı değildir.", "Glikojen hayvanlarda depo polisakkaritidir.", "Selüloz bitki hücre duvarında bulunur.", "Enzimler aktivasyon enerjisini düşürür.", "RNA'da urasil bazı bulunur.", "Vitaminlerden enerji elde edilmez.", "A, D, E, K yağda çözünen vitaminlerdir.", "Dehidrasyon tepkimesinde su açığa çıkar.", "Fosfolipitler hücre zarının yapısında bulunur."],
      y: [["Nişasta hayvanların depo karbonhidratıdır.", "Hayvanda depo glikojendir."], ["C vitamini yağda çözünür.", "C vitamini suda çözünür."], ["DNA'da urasil bulunur.", "DNA'da timin bulunur."], ["Enzimler tepkimede tükenir.", "Enzim tepkime sonunda değişmeden kalır."], ["Hidroliz sırasında su açığa çıkar.", "Hidrolizde su kullanılır."], ["İnsan selülozu kendi enzimleriyle sindirir.", "İnsanda selülozu sindiren enzim yoktur."], ["Trigliserit iki yağ asidi içerir.", "Trigliseritte üç yağ asidi vardır."]] },
    b7: { d: ["İyot nişasta ile mavi-mor renk verir.", "İyot glikojen ile kahverengi-kırmızı renk verir.", "Benedict çözeltisi glikozla kiremit kırmızısı renk verir.", "Biüret protein aramada kullanılır.", "Sudan III yağ aramada kullanılır.", "Ninhidrin amino asit aramada kullanılır.", "Ayıraçlar aranan molekülle renk değiştirir."],
      y: [["Lugol çözeltisi yağ aramada kullanılır.", "Yağ için Sudan boyaları kullanılır."], ["Benedict proteinle kiremit kırmızısı renk verir.", "Benedict glikoz ve fruktoz içindir."], ["İyot nişasta ile kırmızı-turuncu renk verir.", "Nişasta ile mavi-mor renk verir."], ["Sudan III nişasta ayıracıdır.", "Sudan III yağ ayıracıdır."], ["Biüret glikojen ayıracıdır.", "Biüret protein ayıracıdır."]] },
    b8: { d: ["Düşük sıcaklık enzimi yavaşlatır ama yapısını bozmaz.", "Her enzimin optimum bir pH değeri vardır.", "Pepsin asidik ortamda çalışır.", "Tripsin bazik ortamda daha iyi çalışır.", "Katalaz hidrojen peroksidi su ve oksijene ayırır.", "Yüksek sıcaklık enzimi denatüre edebilir.", "İnsandaki birçok enzimin optimumu 35-40 °C'dir."],
      y: [["Soğuk enzimi kalıcı olarak bozar.", "Soğuk yavaşlatır, bozmaz."], ["Sıcaklık arttıkça enzim hızı sınırsız artar.", "Optimumdan sonra hız düşer."], ["Bütün enzimlerin optimum pH'ı 7'dir.", "Pepsin asidik, tripsin bazik ortamda çalışır."], ["Katalaz hidrojen peroksit üretir.", "Katalaz onu parçalar."], ["Pepsin ince bağırsakta bazik ortamda çalışır.", "Pepsin midede asidik ortamda çalışır."]] }
  };

  // Eşleştirme listeleri: [sol, sağ]. soru(sol) sorulur, sağ cevaptır. Sağ değerleri farklı olanlar çeldirici olur.
  const ESLESTIRME = {
    b1: [{ z: 2, soru: a => `“${a}” hangi bilim insanı ya da insanlarla anılır?`, liste: [["Penisilinin keşfi", "Fleming"], ["Kalıtım kuralları", "Mendel"], ["PCR tekniği", "Mullis"], ["Koyun Dolly'nin klonlanması", "Wilmut ve Campbell"], ["Rekombinant DNA teknolojisi", "Cohen ve Boyer"], ["CRISPR-Cas sistemi", "Doudna ve Charpentier"], ["DNA çift sarmal modeli", "Watson ve Crick"], ["Mikroskopla gözlemler (Micrographia)", "Robert Hooke"]] },
      { z: 3, soru: a => `“${a}” hangi yılda gerçekleşmiştir?`, liste: [["Penisilinin keşfi", "1928"], ["DNA çift sarmalının bulunması", "1953"], ["Mendel'in kalıtım kuralları", "1865"], ["PCR'ın keşfi", "1985"], ["Dolly'nin klonlanması", "1996"], ["CRISPR-Cas'ın keşfi", "2012"], ["Rekombinant DNA", "1973"]] }],
    b4: [{ z: 2, soru: a => `“${a}” hangi canlılık özelliğine örnektir?`, liste: [["Ayçiçeğinin Güneş'e dönmesi", "Uyarılara tepki"], ["Terleyerek vücut sıcaklığını korumak", "Homeostazi"], ["Böbrekte idrarın süzülmesi", "Boşaltım"], ["Bebeğin emeklemeye başlaması", "Gelişme"], ["Amino asitlerden protein yapılması", "Anabolizma"], ["Glikozun parçalanması", "Katabolizma"], ["Bitkinin fotosentezle besin yapması", "Ototrof beslenme"], ["Aynı türde farklı göz renkleri", "Varyasyon"], ["Ördeğin perdeli ayağı", "Adaptasyon"]] }],
    b5: [{ z: 2, soru: a => `“${a}” en çok suyun hangi özelliğiyle ilgilidir?`, liste: [["Damlanın cama yapışması", "Adezyon"], ["Ağzına kadar dolu bardakta suyun bombe yapması", "Kohezyon"], ["Böceğin su üstünde yürümesi", "Yüzey gerilimi"], ["Tuzun suda dağılması", "Çözücülük"], ["Denizin geç ısınıp geç soğuması", "Yüksek ısı kapasitesi"], ["Gölün üstten donması", "Buzun sudan az yoğun olması"]] }],
    b6: [{ z: 1, soru: a => `${a} hangi yapı taşlarından oluşur?`, liste: [["Maltoz", "glikoz + glikoz"], ["Sükroz", "glikoz + fruktoz"], ["Laktoz", "glikoz + galaktoz"], ["Trigliserit", "gliserol + 3 yağ asidi"], ["Fosfolipit", "gliserol + 2 yağ asidi + fosfat"], ["Protein", "amino asitler"], ["Nükleik asit", "nükleotitler"]] },
      { z: 2, soru: a => `${a} eksikliği ya da göreviyle en çok hangisi ilişkilidir?`, liste: [["A vitamini", "Gece körlüğü / görme"], ["D vitamini", "Kalsiyum emilimi"], ["K vitamini", "Kanın pıhtılaşması"], ["C vitamini", "Kolajen yapımı"], ["B vitaminleri", "Enerji tepkimelerinde koenzim"], ["E vitamini", "Antioksidan olarak hücre zarını koruma"]] },
      { z: 2, soru: a => `“${a}” terimi neyi anlatır?`, liste: [["Substrat", "Enzimin etki ettiği madde"], ["Apoenzim", "Enzimin protein kısmı"], ["Koenzim", "Organik yardımcı molekül"], ["Holoenzim", "Yardımcısıyla birlikte aktif enzim"], ["İnhibitör", "Enzim etkinliğini azaltan madde"], ["Aktivatör", "Enzim etkinliğini artıran madde"], ["Denatürasyon", "Proteinin doğal şeklinin bozulması"]] }],
    b7: [{ z: 2, soru: a => `${a} aramak için hangi ayıraç kullanılır?`, liste: [["Selüloz", "İyotlu çinko klorür"], ["Amino asit", "Ninhidrin"], ["Doymamış yağ", "Osmik asit"], ["Nişasta", "Lugol"], ["Yağ", "Sudan III"], ["Protein", "Biüret"], ["Glikoz", "Benedict"]] }]
  };

  function ifadeSorusu(id) {
    const f = IFADE[id];
    if (Math.random() < 0.5) {
      const d = sec(f.d), y = karis(f.y).slice(0, 3);
      return S(2, "Aşağıdakilerden hangisi doğrudur?", [d, ...y.map(x => x[0])], "Diğerlerinin doğrusu: " + y.map(x => x[1]).join(" "));
    }
    const y = sec(f.y), d = karis(f.d).slice(0, 3);
    return S(3, "Aşağıdakilerden hangisi YANLIŞTIR?", [y[0], ...d], y[1]);
  }
  function eslesmeSorusu(g) {
    const [a, b] = sec(g.liste);
    const celdirici = karis([...new Set(g.liste.map(x => x[1]).filter(x => x !== b))]).slice(0, 3);
    return S(g.z, g.soru(a), [b, ...celdirici], `Doğru eşleşme: ${a} → ${b}.`);
  }
  function dnaSorusu() {
    const a = 10 + Math.floor(Math.random() * 41), g = 10 + Math.floor(Math.random() * 41), t = 2 * (a + g), tur = sec(["bag", "c", "t", "purin"]);
    if (tur === "bag") return K(3, `Çift zincirli bir DNA'da ${a} adenin ve ${g} guanin var. Hidrojen bağı sayısı kaçtır?`, [String(2 * a + 3 * g)], `A-T: ${a}×2 = ${2 * a}. G-C: ${g}×3 = ${3 * g}. Toplam ${2 * a + 3 * g}.`);
    if (tur === "c") return K(3, `Çift zincirli DNA'da toplam ${t} nükleotit var, ${a} tanesi adenin. Sitozin sayısı kaçtır?`, [String(g)], `A = T = ${a}. Kalan ${t - 2 * a} sayısı G ve C'ye eşit bölünür: ${g}.`);
    if (tur === "t") return K(1, `Çift zincirli bir DNA'da ${a} adenin varsa kaç timin vardır?`, [String(a)], "Adenin daima timinle eşleşir.");
    return K(2, `Çift zincirli DNA'da ${a} adenin ve ${g} sitozin var. Toplam pürin sayısı kaçtır?`, [String(a + g)], `Pürinler A ve G'dir. G = C = ${g}, toplam ${a} + ${g} = ${a + g}.`);
  }
  function degiskenSorusu() {
    const o = sec([["ışık miktarı", "fidanların boyu", "özdeş fidanlar"], ["gübre miktarı", "domates sayısı", "özdeş domates fideleri"], ["su sıcaklığı", "balıkların solungaç hareketi sayısı", "aynı türden balıklar"], ["tuz miktarı", "çimlenen tohum sayısı", "aynı türden tohumlar"], ["sıcaklık", "hamurun kabarma yüksekliği", "eşit hamur parçaları"], ["pH", "çıkan oksijen kabarcığı sayısı", "eşit maya örnekleri"]]);
    const bagimli = Math.random() < 0.5;
    return S(2, `Bir araştırmada ${o[2]} kullanılıyor, yalnızca ${o[0]} değiştirilip ${o[1]} ölçülüyor. ${bagimli ? "Bağımlı" : "Bağımsız"} değişken hangisidir?`,
      [bagimli ? o[1] : o[0], bagimli ? o[0] : o[1], "kullanılan örneklerin türü", "araştırmacının adı"], `Değiştirilen (${o[0]}) bağımsız, ölçülen (${o[1]}) bağımlı değişkendir.`);
  }
  const OZEL = { b2: degiskenSorusu, b6: dnaSorusu, b8: degiskenSorusu };

  // Deneme için açık uçlu soru: yanlış ifadeyi düzelt
  window.acikUret = function (id) {
    return (IFADE[id]?.y || []).map(([yanlis, dogrusu], i) => ({ id: `ay-${id}-${i}`, konu: id,
      s: `“${yanlis}” ifadesi yanlıştır. Doğrusunu yazıp açıklayınız.`, noktalar: ["Doğrusunu yazdım: " + dogrusu, "Nedenini ya da farkını kendi cümlemle açıkladım"] }));
  };

  // Konu için n tane birbirinden farklı yeni soru
  window.soruUret = function (id, n) {
    const k = (window.DERSLER || []).flatMap(d => d.uniteler.flatMap(u => u.konular)).find(x => x.id === id);
    if (k && k.uret) return k.uret(n);
    if (!IFADE[id]) return [];
    const kaynak = [() => ifadeSorusu(id), ...(ESLESTIRME[id] || []).map(g => () => eslesmeSorusu(g))];
    if (OZEL[id]) kaynak.push(OZEL[id]);
    const sonuc = [], metin = new Set();
    for (let i = 0; sonuc.length < n && i < n * 6; i++) {
      const q = sec(kaynak)();
      let h = 0; const m = q.s + "|" + (q.secenekler ? [q.secenekler[0], ...q.secenekler.slice(1).sort()].join("|") : q.cevaplar[0]);
      for (let j = 0; j < m.length; j++) h = (h * 31 + m.charCodeAt(j)) | 0;
      if (metin.has(h)) continue;
      metin.add(h); q.id = `u-${id}-${h}`; q.konu = id; sonuc.push(q);
    }
    return sonuc;
  };
})();
