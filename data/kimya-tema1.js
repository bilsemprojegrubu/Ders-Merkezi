// Kimya 9 · 1. Tema: Etkileşim
// Kaynak: MEB 9. Sınıf Kimya Ders Kitabı (Türkiye Yüzyılı Maarif Modeli), s. 16-103.
// Metinler, şekiller ve sorular kitaba dayanarak sade dille yeniden yazıldı.
(function () {
  const { sec, karis, tam, S, K, A, uret, svg, yazi, kutu, cizgi, daire, ok, hatirla, karistirma, ozet } = window.ORTAK;

  // ---- soru üretme yardımcıları ----
  // Doğru/yanlış ifade bankası: d = doğru cümleler, y = [yanlış cümle, doğrusu]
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
  // Eşleştirme: liste = [sol, sağ]. soru(sol) sorulur, sağ cevaptır.
  function es(z, soru, liste) {
    return () => {
      const [sol, sag] = sec(liste);
      const diger = karis([...new Set(liste.map(x => x[1]))].filter(x => x !== sag)).slice(0, 3);
      return S(z, soru(sol), [sag, ...diger], `${sol}: ${sag}.`);
    };
  }
  // Ters eşleştirme: sağ verilir, sol sorulur. Aynı sağa sahip başka sol şık olmaz.
  function ters(z, soru, liste) {
    return () => {
      const [sol, sag] = sec(liste);
      const diger = karis(liste.filter(x => x[1] !== sag).map(x => x[0])).slice(0, 3);
      return S(z, soru(sag), [sol, ...diger], `${sol}: ${sag}.`);
    };
  }
  // Sayısal soruya üç farklı çeldirici
  function sayiS(z, soru, dogru, adaylar, cozum) {
    const c = [...new Set(adaylar.filter(x => Number.isInteger(x) && x >= 0 && x !== dogru))];
    for (let i = 1; c.length < 3; i++) if (!c.includes(dogru + i)) c.push(dogru + i);
    return S(z, soru, [String(dogru), ...karis(c).slice(0, 3).map(String)], cozum);
  }

  // ---- elementler ve elektron dizilimi ----
  // [sembol, ad, kütle numarası] · sıra = atom numarası
  const EL = [["H", "hidrojen", 1], ["He", "helyum", 4], ["Li", "lityum", 7], ["Be", "berilyum", 9], ["B", "bor", 11], ["C", "karbon", 12], ["N", "azot", 14], ["O", "oksijen", 16], ["F", "flor", 19], ["Ne", "neon", 20], ["Na", "sodyum", 23], ["Mg", "magnezyum", 24], ["Al", "alüminyum", 27], ["Si", "silisyum", 28], ["P", "fosfor", 31], ["S", "kükürt", 32], ["Cl", "klor", 35], ["Ar", "argon", 40], ["K", "potasyum", 39], ["Ca", "kalsiyum", 40], ["Sc", "skandiyum", 45], ["Ti", "titanyum", 48], ["V", "vanadyum", 51], ["Cr", "krom", 52], ["Mn", "mangan", 55], ["Fe", "demir", 56], ["Co", "kobalt", 59], ["Ni", "nikel", 59], ["Cu", "bakır", 64], ["Zn", "çinko", 65], ["Ga", "galyum", 70], ["Ge", "germanyum", 73], ["As", "arsenik", 75], ["Se", "selenyum", 79], ["Br", "brom", 80], ["Kr", "kripton", 84]];
  const SIRA_ORB = [["1s", 2, 1], ["2s", 2, 1], ["2p", 6, 3], ["3s", 2, 1], ["3p", 6, 3], ["4s", 2, 1], ["3d", 10, 5], ["4p", 6, 3]];
  const UST = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  const ust = n => String(n).split("").map(c => UST[c]).join("");
  // Elektron sayısı → [[orbital, elektron, orbital sayısı]] (Cr ve Cu istisnası nötr atomda)
  function dizilim(e, notr) {
    let kalan = e;
    const d = [];
    for (const [ad, kap, m] of SIRA_ORB) { if (kalan <= 0) break; const n = Math.min(kap, kalan); d.push([ad, n, m]); kalan -= n; }
    if (notr && (e === 24 || e === 29)) { d.find(x => x[0] === "4s")[1] -= 1; d.find(x => x[0] === "3d")[1] += 1; }
    return d;
  }
  const yaz = d => d.map(x => x[0] + ust(x[1])).join(" ");
  const enYuksek = d => Math.max(...d.map(x => +x[0][0]));
  const tekElektron = d => d.reduce((t, [, n, m]) => t + (n <= m ? n : 2 * m - n), 0);
  function yer(z) {
    const d = dizilim(z, true), son = d[d.length - 1][0][1], periyot = enYuksek(d);
    const say = (n, tur) => (d.find(x => x[0] === n + tur) || [0, 0])[1];
    if (son === "d") {
      const t = say(periyot, "s") + say(periyot - 1, "d");
      return { periyot, blok: "d", grup: t <= 7 ? t + "B" : t <= 10 ? "8B" : (t - 10) + "B", no: t, valans: t };
    }
    const v = say(periyot, "s") + say(periyot, "p");
    if (z === 2) return { periyot, blok: "s", grup: "8A", no: 18, valans: 2 };
    return { periyot, blok: son, grup: v + "A", no: v <= 2 ? v : v + 10, valans: v };
  }
  const nAdi = z => `${z}${EL[z - 1][0]}`.replace(/^\d+/, n => n.split("").map(c => "₀₁₂₃₄₅₆₇₈₉"[c]).join(""));

  const konular = [];

  // ================= k1: Günlük hayatta kimya ve alt disiplinler =================
  {
    const merkez = svg(250, "Kimyanın alt disiplinleri",
      [[10, 12, "Analitik", "r0"], [210, 12, "Biyokimya", "r2"], [10, 108, "Organik", "r1"], [210, 108, "Anorganik", "r3"], [10, 204, "Fizikokimya", "h"], [210, 204, "Polimer", "kt"]]
        .map(([x, y, t, c]) => cizgi(160, 125, x + 50, y + 17) + kutu(x, y, 100, 34, t, c)).join("") + daire(160, 125, 36, "r1") + yazi(160, 130, "KİMYA", "koyu"));
    const analiz = svg(150, "Nitel analiz “ne var?”, nicel analiz “ne kadar?” diye sorar",
      kutu(100, 6, 120, 30, "Su örneği", "h") + ok(130, 38, 82, 62) + ok(190, 38, 238, 62) + kutu(12, 64, 140, 30, "Nitel (kalitatif)", "r0") + kutu(168, 64, 140, 30, "Nicel (kantitatif)", "r2")
      + yazi(82, 116, "Ne var?") + yazi(82, 134, "“Kalsiyum var.”") + yazi(238, 116, "Ne kadar?") + yazi(238, 134, "“Şu kadar mg var.”"));
    const ALAN = [["Sudaki kalsiyum miktarını belirlemek", "Analitik kimya"], ["Kan ve idrardaki maddelerin miktarını saptamak", "Analitik kimya"], ["Şeker pancarındaki şeker miktarını bulmak", "Analitik kimya"], ["Suların sertlik derecesini tayin etmek", "Analitik kimya"], ["Canlıdaki enzim ve hormonları incelemek", "Biyokimya"], ["Vücutta proteinlerin yapısını ve tepkimelerini incelemek", "Biyokimya"], ["Petrol ürünleri ve boyalar gibi karbon bileşiklerini incelemek", "Organik kimya"], ["Karbon kimyası olarak da anılan alan", "Organik kimya"], ["Metaller ve minerallerin özelliklerini incelemek", "Anorganik kimya"], ["Yemek tuzu gibi tuzları ve asitlerin çoğunu incelemek", "Anorganik kimya"], ["Tepkimelerdeki enerji dönüşümlerini incelemek", "Fizikokimya"], ["Gazların davranışını sıcaklık, basınç ve hacimle açıklamak", "Fizikokimya"], ["Buz erirken gerçekleşen değişimleri incelemek", "Fizikokimya"], ["Kauçuk, fiber ve yapıştırıcıların sentezini incelemek", "Polimer kimyası"], ["Teflon ve naylon gibi dev molekülleri incelemek", "Polimer kimyası"]];
    konular.push({
      id: "k1", ad: "Günlük Hayatta Kimya ve Alt Disiplinler", sayfa: "18-26",
      anlatim: `
<p><b>Kimya</b>, maddelerin özelliklerini, birbirleriyle etkileşimlerini ve bu etkileşimlerin sonuçlarını inceleyen temel bir bilim dalıdır. Temanın adı “Etkileşim”: maddeler, tanecikler ve elektronlar birbirini etkiler.</p>
<h3>Kimya her yerde</h3>
<p>Sabah kalktığın andan uyuyana kadar kimya ya doğrudan ya da dolaylı olarak işin içindedir:</p>
<ul>
<li><b>Temizlik:</b> su ve sabunla el yüz yıkamak</li>
<li><b>Sağlık:</b> hastalıklara karşı ilaçlar</li>
<li><b>Teknoloji:</b> bilgisayardaki silisyum çip, telefonun şarj olması, ekranın ışıldaması (elektronların hareketi)</li>
<li><b>Mutfak:</b> ısıtma, soğutma ve karıştırma sırasındaki fiziksel ve kimyasal olaylar lezzeti ve besin değerini belirler</li>
<li><b>Çevre:</b> plastik atık sorununun çözülmesi</li>
<li><b>Doğada:</b> ateş yakmak; suyu çakıl, kum, odun kömürü ve kumaştan yapılmış basit filtreden geçirmek. Güvenli içmek için en iyi yol suyu <b>kaynatmaktır</b>.</li>
</ul>
<h3>Kitaptaki günlük hayat denemeleri</h3>
<ul>
<li><b>pH ölçümü:</b> limon tuzu, sirke, karbonat, sıvı sabun, diş macunu, mide tableti (antiasit) ve gazlı içeceğin pH'ı, pH kâğıdıyla su eklemeden ve ekledikten sonra ölçülür.</li>
<li><b>Alüminyum folyo:</b> parlak ya da mat yüzün dışta olmasının ısınmaya etkisi deneyle sınanır. Cevap tahminle değil <b>ölçümle</b> bulunur.</li>
</ul>
${hatirla("pH nedir?", "pH, bir çözeltinin asitlik–bazlık ölçüsüdür. 25 °C'de 7 nötr, 7'den küçük asidik, 7'den büyük baziktir. Sirke ve limon tuzu asidik; karbonat ve sabun baziktir. Antiasit tablet baziktir, mide asidini giderir. Su eklemek çözeltiyi seyreltir, pH 7'ye doğru yaklaşır.")}
<h3>Alüminyum ve sağlık</h3>
<p>Kitaptaki FAO/WHO bilgisine göre alüminyum içeren malzemelerin <b>uzun süre</b> kullanılması Alzheimer ve Parkinson gibi hastalıklar için risk oluşturabilir. Kitaptaki tabloya bakınca:</p>
<table><tr><th>Koşul</th><th>Yiyeceğe geçen alüminyum</th></tr>
<tr><td>Sos daha asidik (pH 5,23)</td><td>Daha çok (0,125 mg/100 g)</td></tr>
<tr><td>Sos daha az asidik (pH 6,12)</td><td>Daha az (0,047 mg/100 g)</td></tr>
<tr><td>Sıcaklık 150 → 250 °C</td><td>Biraz artıyor</td></tr></table>
<p><b>Örnek yorum:</b> Asidik bir sosla bekletilmiş eti folyoda yüksek sıcaklıkta pişirmek, yemeğe daha fazla alüminyum geçirir.</p>
<h3>Kimyanın alt disiplinleri</h3>
<p>Kimya çok geniş olduğu için dallara ayrılır.</p>
${merkez}
<h4>1) Analitik kimya</h4>
<p>Maddenin <b>hangi bileşenlerden</b> oluştuğunu ve bunların <b>miktarını</b> inceler.</p>
<ul><li><b>Nitel (kalitatif) analiz:</b> Maddede hangi element ve bileşikler var?</li>
<li><b>Nicel (kantitatif) analiz:</b> Her birinden ne kadar var?</li></ul>
${analiz}
<p>Kullanım: besin içeriği analizi, şeker pancarındaki şeker miktarı, pH hesapları, su sertliği, kan ve idrardaki maddeler.</p>
<h4>2) Biyokimya</h4>
<p>Yunanca <b>bios</b> (canlı) kelimesinden gelir; <b>canlı kimyasıdır</b>. Canlılardaki bileşikleri ve yaşam boyunca gerçekleşen tepkimeleri inceler: karbonhidrat, protein, lipit, nükleik asit, vitamin, hormon. Tıp, gıda, tarım ve endüstride kullanılır.</p>
<h4>3) Organik kimya</h4>
<p>Organik bileşiklerin yapı, özellik ve tepkimelerini inceler. <b>Karbon kimyası</b> da denir. Bileşik çeşidi çok olduğu için kimyanın <b>en geniş alanıdır</b>: petrol ürünleri, kozmetik, ilaç, plastik, boya, deterjan.</p>
<h4>4) Anorganik kimya</h4>
<p>Organik olmayan bileşikleri inceler: asit, baz ve tuzların çoğu; metal, ametal, yarı metal, mineraller. Tıp, malzeme bilimi, inşaat, tarım, nanoteknoloji, yarı iletkenler, çevre.</p>
<h4>5) Fizikokimya</h4>
<p>Tepkimelerin <b>nasıl</b> gerçekleştiğini ve <b>enerji dönüşümlerini</b> inceler. Sıcaklık, basınç, hacim ve derişimin etkisine bakar. Örnek: gazların davranışı, buzun erimesi, tuzun suda çözünmesi, motorda yakıtın yanması.</p>
<h4>6) Polimer kimyası</h4>
<p><b>Makromoleküllerin</b> (büyük moleküllerin) kimyasıdır. Polimerlerin sentezini, yapısını ve kullanımını inceler: plastik, kauçuk, fiber, yapıştırıcı, jelatin, biyopolimer.</p>
<h3>Örnek soru çözümü</h3>
<p>“Bir kimyager ilaçtaki etken maddenin miktarını belirliyor, aynı etken maddeli ilacı sentezliyor ve hastaların kanını inceliyor. Hangi dallardan yararlanır?”</p>
<ol><li>Miktar belirleme → <b>analitik kimya</b></li><li>Karbonlu ilaç molekülünü sentezleme → <b>organik kimya</b></li><li>Kandaki maddeleri inceleme → <b>analitik kimya</b> ve <b>biyokimya</b></li><li>Ek olarak çözünme <b>hızını</b> inceleseydi → <b>fizikokimya</b></li></ol>
${karistirma(["<b>Nitel</b> = “ne var?”, <b>nicel</b> = “ne kadar?”. Nicel kelimesi “nicelik / miktar” demektir.", "<b>Organik kimya</b> canlı kimyası değildir; karbon bileşiklerini inceler. Canlı kimyası <b>biyokimyadır</b>.", "Yemek tuzu, asitler ve metaller → <b>anorganik</b> kimya.", "Enerji, sıcaklık ve basınç geçiyorsa → <b>fizikokimya</b>."])}
${ozet(["Kimya günlük hayatın her yerinde: temizlik, ilaç, gıda, enerji, teknoloji.", "Alt dallar: analitik, biyokimya, organik, anorganik, fizikokimya, polimer.", "Analitik: nitel (tür) ve nicel (miktar) analiz."])}`,
      basit: `<p>Kimyayı büyük bir <b>hastane</b> gibi düşün; her bölüm başka işe bakar:</p>
<ul><li><b>Analitik:</b> tahlil laboratuvarı. “Kanda ne var, ne kadar var?”</li>
<li><b>Biyokimya:</b> “Vücutta neler oluyor?”</li><li><b>Organik:</b> karbonlu maddelerin ustası (ilaç, plastik, boya).</li>
<li><b>Anorganik:</b> tuzlar, metaller, mineraller.</li><li><b>Fizikokimya:</b> “Ne kadar ısı çıktı, neden bu kadar hızlı?”</li><li><b>Polimer:</b> uzun zincirler; binlerce ataşı birbirine takmak gibi.</li></ul>
<p>Örnek: Bir şişe ayran al. “İçinde tuz var” → nitel. “100 mL'de 1 g tuz var” → nicel.</p>`,
      maddeler: ["Kimyanın neyi incelediğini söyledim", "Günlük hayattan en az üç kimya örneği verdim", "Altı alt disiplini saydım", "Her disipline bir örnek verdim", "Nitel ve nicel analizi ayırdım"],
      sorular: [
        S(1, "“Karbon kimyası” olarak da adlandırılan alt disiplin hangisidir?", ["Organik kimya", "Anorganik kimya", "Fizikokimya", "Analitik kimya"], "Organik bileşiklerin temelinde karbon vardır."),
        K(1, "Canlılardaki bileşikleri ve tepkimeleri inceleyen kimya dalı hangisidir?", ["biyokimya"], "Bios “canlı” demektir; canlı kimyası biyokimyadır."),
        S(1, "Plastik, kauçuk ve yapıştırıcı gibi büyük moleküllü maddeleri inceleyen dal hangisidir?", ["Polimer kimyası", "Biyokimya", "Analitik kimya", "Anorganik kimya"], "Makromoleküllerin kimyası polimer kimyasıdır."),
        S(2, "Bir laboratuvar, bir içme suyunda hangi iyonların bulunduğunu yalnızca tespit ediyor. Bu hangi tür analizdir?", ["Nitel analiz", "Nicel analiz", "Polimer sentezi", "Enerji analizi"], "“Hangileri var?” sorusu nitel (kalitatif) analizdir."),
        K(2, "Bir bileşenin miktarını belirlemeyi amaçlayan analize ne denir? (tek kelime)", ["nicel", "nicel analiz", "kantitatif", "kantitatif analiz"], "Miktar → nicel (kantitatif)."),
        S(2, "Motorda yakıt yanarken açığa çıkan ısıyı ve basıncın etkisini inceleyen dal hangisidir?", ["Fizikokimya", "Organik kimya", "Biyokimya", "Polimer kimyası"], "Enerji dönüşümü, sıcaklık ve basınç fizikokimyanın konusudur."),
        S(3, "Kitaptaki verilere göre yiyeceğe en çok alüminyum geçmesi hangi durumda beklenir?", ["Daha asidik sos ve yüksek sıcaklık", "Daha az asidik sos ve düşük sıcaklık", "Daha az asidik sos ve yüksek sıcaklık", "Daha asidik sos ve düşük sıcaklık"], "Asitlik arttıkça geçiş belirgin artar; sıcaklık da biraz artırır."),
        S(3, "Bir kimyager önce ilaçtaki etken maddenin miktarını ölçüyor, sonra o karbonlu maddeyi sentezliyor. Sırasıyla hangi dallardan yararlanır?", ["Analitik kimya – organik kimya", "Organik kimya – analitik kimya", "Fizikokimya – anorganik kimya", "Biyokimya – polimer kimyası"], "Miktar ölçme analitik, karbonlu bileşik sentezi organik kimyadır.")
      ],
      acik: [
        A("Sabahtan akşama kadar kimyanın hayatınıza katkısını üç farklı alandan örnekle açıklayınız.", ["Temizlik ya da öz bakım örneği (sabun, diş macunu)", "Sağlık, gıda ya da teknoloji örneği (ilaç, pişirme, pil, çip)", "Her örnekte hangi madde ya da olayın işe yaradığını belirtme"]),
        A("Bir göl suyunu inceleyecek bir analitik kimyager nitel ve nicel analizle hangi soruları yanıtlar?", ["Nitel: suda hangi maddeler var?", "Nicel: her maddeden ne kadar var?", "Uygun birer örnek (kurşun var mı / litrede kaç mg)"])
      ],
      uret: n => uret("k1", [es(2, a => `“${a}” en çok hangi alt disiplinin işidir?`, ALAN), es(2, a => `“${a}” hangi kimya dalıyla ilgilidir?`, ALAN), ters(3, a => `Aşağıdakilerden hangisi ${a.toLocaleLowerCase("tr")} alanına girer?`, ALAN.filter(x => x[1] !== "Organik kimya" && x[1] !== "Polimer kimyası")),
        ...ifade("Kimya ve dalları", ["Analitik kimya maddelerin bileşenlerini ve miktarlarını inceler.", "Nitel analiz maddede hangi bileşenlerin olduğunu bulur.", "Nicel analiz bileşenlerin miktarını belirler.", "Organik kimyaya karbon kimyası da denir.", "Organik kimya, bileşik çeşitliliği nedeniyle en geniş alandır.", "Biyokimya canlı kimyasıdır.", "Fizikokimya tepkimelerdeki enerji dönüşümlerini inceler.", "Polimer kimyası büyük molekülleri inceler.", "Mutfaktaki pişirme işlemleri kimyasal olaylar içerir.", "Suyu kaynatmak güvenli su tüketimi için iyi bir yöntemdir."],
          [["Nitel analiz bileşenlerin miktarını ölçer.", "Miktarı nicel analiz ölçer."], ["Biyokimya yalnızca metalleri inceler.", "Biyokimya canlılardaki bileşikleri inceler."], ["Anorganik kimyaya karbon kimyası denir.", "Karbon kimyası organik kimyadır."], ["Polimer kimyası küçük tek atomlu gazları inceler.", "Makromolekülleri inceler."], ["Fizikokimya yalnızca canlı hücreleri inceler.", "Fiziksel etkenleri ve enerji dönüşümlerini inceler."], ["Günlük hayatta kimyanın yalnızca laboratuvarda etkisi vardır.", "Temizlik, gıda, ilaç gibi her yerde etkisi vardır."], ["Asidik soslar folyodan alüminyum geçişini azaltır.", "Asitlik arttıkça geçiş artar."]])], n),
      kartlar: [["Maddede hangi bileşenler var? sorusunu yanıtlayan analiz", "nitel analiz", "Nitel = niteliği: ne?"], ["Bileşenlerin miktarını belirleyen analiz", "nicel analiz", "Nicel = nicelik: kaç?"], ["Canlı kimyası", "biyokimya", "bios = canlı"], ["Karbon kimyası", "organik kimya"], ["Metal, tuz ve mineralleri inceleyen dal", "anorganik kimya"], ["Enerji dönüşümü, sıcaklık, basınçla ilgilenen dal", "fizikokimya", "Fizik + kimya"], ["Makromoleküllerin kimyası", "polimer kimyası", "plastik, kauçuk"], ["Madde bileşenlerini ve miktarlarını inceleyen dal", "analitik kimya", "analiz eder"]]
    });
  }

  // ================= k2: Kariyer ve bilim insanları =================
  {
    const alanlar = svg(250, "Kimya eğitimi alanların çalışabileceği alanlar",
      [["Kimya endüstrisi", "r0"], ["Sağlık, biyotekno.", "r1"], ["Çevre", "r2"], ["Enerji", "r3"], ["Gıda ve içecek", "h"], ["Eğitim, akademi", "kt"], ["Malzeme, nano", "r0"], ["Tarım", "r2"]]
        .map(([t, c], i) => kutu(10 + (i % 2) * 155, 10 + Math.floor(i / 2) * 60, 145, 44, t, c)).join(""));
    const dongu = svg(190, "Kariyer planlama döngüsü",
      kutu(80, 8, 160, 30, "1. Kendini tanı", "r0") + kutu(170, 78, 140, 30, "2. Araştır", "r1") + kutu(80, 148, 160, 30, "3. Karar ver, planla", "r2") + kutu(10, 78, 140, 30, "4. Uygula", "r3")
      + ok(222, 40, 244, 76) + ok(244, 110, 222, 146) + ok(98, 146, 76, 110) + ok(76, 76, 98, 40));
    const KIM = [["Deneye dayalı kimyanın öncüsü sayılır, imbiği geliştirmiştir", "Cabir bin Hayyan"], ["Nitrik asit, sülfürik asit ve kral suyunu elde etmiştir", "Cabir bin Hayyan"], ["Alkolü tıpta antiseptik olarak kullanmıştır", "Ebû Bekir er-Râzî"], ["Karıncalardan damıtmayla formik asit elde etmiştir", "Ebû Bekir er-Râzî"], ["Metaller ve taşlarla ilgili görüşler öne sürmüş, ilaçlar hazırlamıştır", "Biruni"], ["İlaç hazırlama ve bitkilerin kimyasal analiziyle ilgilenmiştir", "İbni Sina"], ["Elementi daha basit maddelere ayrılamayan saf madde diye tanımlamıştır", "Robert Boyle"], ["Kütlenin korunumu kanununu terazi kullanarak bulmuştur", "Antoine Lavoisier"], ["Yanmaya neden olan gazın O₂ olduğunu ispatlamıştır", "Antoine Lavoisier"], ["Aynı hacimdeki gazların eşit sayıda tanecik içerdiğini öne sürmüştür", "Amedeo Avogadro"], ["Elektroliz ve elektromanyetik indüksiyon ilkelerini bulmuştur", "Michael Faraday"], ["DNA onarımı çalışmalarıyla 2015 Nobel Kimya Ödülü'nü almıştır", "Aziz Sancar"], ["25 yaşında profesör olmuş, “Türk Aynştaynı” diye anılmıştır", "Oktay Sinanoğlu"]];
    konular.push({
      id: "k2", ad: "Kimyada Kariyer ve Bilime Katkı Yapanlar", sayfa: "26-33",
      anlatim: `
<h3>Kimya ile hangi meslekler?</h3>
<table><tr><th>Eğitim</th><th>Unvan / iş</th></tr>
<tr><td><b>Ön lisans</b> (meslek yüksekokulu): kimya teknolojisi</td><td><b>Kimya teknikeri</b>: laboratuvar teknikeri, kalite kontrol analisti, araştırma asistanı</td></tr>
<tr><td><b>Lisans</b>: kimya</td><td>Kimyager</td></tr>
<tr><td>Lisans: kimya mühendisliği</td><td>Kimya mühendisi</td></tr>
<tr><td>Lisans: polimer malzeme müh.</td><td>Polimer malzeme mühendisi</td></tr>
<tr><td>Lisans: kimya öğretmenliği</td><td>Kimya öğretmeni</td></tr></table>
<p>Kimya, gastronominin bilimsel bir alan olmasına da katkı sağlamış, <b>moleküler gastronomi</b> kavramı gelişmiştir.</p>
<h3>Çalışma alanları</h3>
${alanlar}
<ul><li><b>Kimya endüstrisi:</b> boya, plastik, gübre, deterjan, kozmetik üretimi</li><li><b>Sağlık:</b> ilaç geliştirme, adli kimya, biyoteknoloji</li><li><b>Çevre:</b> atık yönetimi, su arıtma, yeşil teknolojiler</li><li><b>Enerji:</b> pil, yakıt hücresi, yenilenebilir enerji</li><li><b>Gıda:</b> gıda güvenliği, besin analizi, aroma</li><li><b>Malzeme:</b> nanomalzeme, kompozit</li><li><b>Tarım:</b> gübre, pestisit</li></ul>
<h3>Kariyer planlama</h3>
<p>Kişinin yolunu belirlemesi, hedef koyması ve hedefe ulaşmak için strateji geliştirmesidir.</p>
${dongu}
<p>Türkiye'de kamu–sanayi iş birliğiyle kurulan <b>Kimya Teknoloji Merkezi</b>, yerli ve yüksek katma değerli ürünler geliştirmeyi, gençlerin AR-GE çalışmalarını desteklemeyi amaçlar.</p>
<h3>İslam âlimlerinin katkıları</h3>
<table><tr><th>Kim?</th><th>Ne yaptı?</th></tr>
<tr><td><b>Cabir bin Hayyan</b></td><td>Deney ve teoriye dayalı kimyanın öncüsü. Nitrik asit, sülfürik asit, hidrojen klorür, kral suyu; imbik (damıtma); baz kavramı.</td></tr>
<tr><td><b>Ebû Bekir er-Râzî</b></td><td>Simya bilgisini tıbba uyguladı. Kroze ve fırın geliştirdi; kostik soda ve gliserin; alkol antiseptik; karıncadan formik asit.</td></tr>
<tr><td><b>Biruni</b></td><td>Metaller ve taşlar üzerine görüşler; bitkisel, hayvansal, madenî ilaçlar.</td></tr>
<tr><td><b>İbni Sina</b></td><td>İlaç hazırlama, bitki analizi; damıtma, süblimleştirme, eritme gibi yöntemler.</td></tr></table>
<h3>Diğer bilim insanları</h3>
<table><tr><th>Kim?</th><th>Ne yaptı?</th></tr>
<tr><td><b>Robert Boyle</b></td><td>Element tanımı; gazda basınç–hacim ters orantısı (Boyle kanunu).</td></tr>
<tr><td><b>Lavoisier</b></td><td>Kütlenin korunumu; yanmayı sağlayan gazın O₂ olduğu.</td></tr>
<tr><td><b>Avogadro</b></td><td>Aynı hacimdeki gazlarda tanecik sayısı eşittir (Avogadro hipotezi); molekül teorisi.</td></tr>
<tr><td><b>Faraday</b></td><td>Elektrokimya, elektroliz, elektromanyetik indüksiyon.</td></tr></table>
<h3>İki Türk bilim insanı</h3>
<ul><li><b>Aziz Sancar:</b> 1946'da Mardin Savur'da doğdu, tıp okudu. <b>DNA onarımı</b> çalışmalarıyla <b>2015 Nobel Kimya Ödülü</b>'nü aldı; kimyada bu ödülü alan ilk Türk vatandaşı. Ödülünü Anıtkabir'e teslim etti.</li>
<li><b>Oktay Sinanoğlu:</b> İtalya'nın Bari şehrinde doğdu. 25 yaşında profesör oldu, “Türk Aynştaynı” diye tanındı. Atom ve moleküllerde çoklu elektron kuramı gibi çalışmalar yaptı; Türkçenin korunması için de uğraştı.</li></ul>
<p><b>Ortak özellikleri:</b> çalışkanlık, azim, merak, ülkesine ve insanlığa hizmet isteği.</p>
${karistirma(["<b>Tekniker</b> ön lisans, <b>kimyager</b> ve <b>mühendis</b> lisans mezunudur.", "Cabir bin Hayyan → asitler ve imbik; Râzî → alkol (antiseptik), formik asit, kroze.", "<b>Boyle</b> → gazlar ve element tanımı; <b>Lavoisier</b> → kütlenin korunumu; <b>Avogadro</b> → eşit hacim, eşit tanecik."])}
${ozet(["Ön lisans: kimya teknikeri. Lisans: kimyager, kimya/polimer mühendisi, öğretmen.", "Alanlar: sanayi, sağlık, çevre, enerji, gıda, eğitim, malzeme, tarım.", "Sancar: DNA onarımı, 2015 Nobel Kimya."])}`,
      basit: `<p>Kimya bir <b>anahtarlık</b> gibidir: aynı bilgi birçok kapıyı açar. Yüz kremi mi üretmek istersin (sanayi), olay yerindeki lekeyi mi incelemek (adli kimya), daha uzun giden pil mi yapmak (enerji)?</p>
<p>Ezber taktiği: İslam âlimlerini bir <b>mutfak</b> gibi düşün. Cabir imbiği kurar ve asit yapar, Râzî yarayı alkolle temizler, İbni Sina bitkilerden ilaç kaynatır, Biruni taşları inceler.</p>`,
      maddeler: ["Kimyayla ilgili en az dört meslek söyledim", "En az dört çalışma alanı saydım", "Cabir bin Hayyan ve Râzî'nin katkılarını ayırdım", "Lavoisier, Boyle ve Avogadro'yu karıştırmadan anlattım", "Aziz Sancar'ın ödülünü ve konusunu söyledim"],
      sorular: [
        S(1, "Aziz Sancar Nobel Kimya Ödülü'nü hangi çalışmalarıyla aldı?", ["DNA onarımı", "Elektroliz", "Kütlenin korunumu", "Gaz kanunları"], "Sancar, hasar gören DNA'nın hücrede nasıl onarıldığını araştırdı (2015)."),
        K(1, "Kimya teknolojisi ön lisans programını bitiren hangi unvanı alır?", ["kimya teknikeri", "tekniker"], "Ön lisans mezunu kimya teknikeridir."),
        S(1, "Damıtmada kullanılan imbiği geliştiren âlim kimdir?", ["Cabir bin Hayyan", "İbni Sina", "Biruni", "Ebû Bekir er-Râzî"], "İmbik Cabir bin Hayyan ile anılır."),
        S(2, "Kütlenin korunumu kanununu terazi kullanarak bulan kimdir?", ["Lavoisier", "Boyle", "Avogadro", "Faraday"], "Lavoisier nicel (ölçmeye dayalı) deneyler yaptı."),
        K(2, "Aynı hacimdeki gazların tanecik sayılarının eşit olduğunu öne süren kimdir?", ["avogadro", "amedeo avogadro"], "Avogadro hipotezi."),
        S(2, "Pil ve yakıt hücresi geliştiren bir kimyacı hangi sektörde çalışır?", ["Enerji sektörü", "Gıda ve içecek endüstrisi", "Agronomi ve tarım", "Adli kimya"], "Pil teknolojileri ve yakıt hücreleri enerji sektöründedir."),
        S(3, "Aşağıdaki eşleştirmelerden hangisi doğrudur?", ["Râzî – alkolü tıpta antiseptik olarak kullanma", "Biruni – elektroliz ilkeleri", "Faraday – kral suyunun elde edilmesi", "Boyle – DNA onarımı"], "Elektroliz Faraday'a, kral suyu Cabir bin Hayyan'a, DNA onarımı Sancar'a aittir."),
        S(3, "Kariyer planlama döngüsünde “karar verip plan yapmadan” önce hangisi yapılır?", ["Kendini tanıyıp fırsatları araştırmak", "Planları uygulamak", "Emekli olmak", "Planı başkasına bırakmak"], "Önce öz farkındalık ve araştırma, sonra karar, sonra uygulama.")
      ],
      acik: [
        A("Kimya alanından bir meslek seçiniz; hangi eğitimi gerektirdiğini ve topluma katkısını açıklayınız.", ["Mesleğin adı", "Gerekli eğitim düzeyi (ön lisans ya da lisans)", "Çalışma alanı ve topluma somut bir katkısı"]),
        A("Aziz Sancar ve Oktay Sinanoğlu'nun başarılarında hangi kişisel özellikler etkilidir?", ["Çalışkanlık ve azim", "Merak ve araştırmayı sürdürme", "Ülkesine ve insanlığa faydalı olma isteği", "Kendi hayatından bağlantı kurma"])
      ],
      uret: n => uret("k2", [es(2, a => `“${a}” ifadesi kimi anlatır?`, KIM), es(2, a => `Kim? ${a}.`, KIM), ters(3, a => `Aşağıdakilerden hangisi ${a} ile ilgilidir?`, KIM),
        ...ifade("Kariyer ve bilim insanları", ["Kimya mühendisi unvanı lisans eğitimiyle alınır.", "Kimya teknikeri ön lisans mezunudur.", "Moleküler gastronomi, kimyanın gastronomiye katkısıyla gelişmiştir.", "Atık yönetimi ve su arıtma çevre alanındaki işlerdendir.", "Kimya eğitimi alanlar adli kimya alanında çalışabilir.", "Aziz Sancar 2015 Nobel Kimya Ödülü'nü almıştır.", "Cabir bin Hayyan imbiği geliştirmiştir.", "Lavoisier kütlenin korunumu kanununu bulmuştur."],
          [["Kimyager unvanı ön lisans programıyla alınır.", "Kimyager lisans mezunudur."], ["Oktay Sinanoğlu Mardin'de doğmuştur.", "Bari'de doğmuştur; Mardin'de doğan Aziz Sancar'dır."], ["Aziz Sancar Nobel Fizik Ödülü almıştır.", "Nobel Kimya Ödülü almıştır."], ["Robert Boyle elektroliz prensibini bulmuştur.", "Elektroliz Faraday'a aittir."], ["Avogadro kral suyunu elde etmiştir.", "Kral suyu Cabir bin Hayyan'a aittir."], ["Kimya bilenler gıda sektöründe çalışamaz.", "Gıda güvenliği ve analizinde çalışabilirler."]])], n),
      kartlar: [["İmbiği geliştiren, asitleri elde eden âlim", "Cabir bin Hayyan", "Cabir → cam imbik"], ["Alkolü antiseptik olarak kullanan hekim", "Râzî", "Râzî yarayı sildi"], ["Metaller, taşlar ve ilaçlarla ilgilenen çok yönlü âlim", "Biruni"], ["İlaç hazırlama ve bitki analiziyle öne çıkan hekim", "İbni Sina"], ["Kütlenin korunumu", "Lavoisier", "Lavoisier'nin terazisi"], ["Gazda basınç–hacim ilişkisi kanunu", "Boyle"], ["Eşit hacim, eşit tanecik", "Avogadro"], ["Elektroliz", "Faraday"], ["DNA onarımı, 2015 Nobel", "Aziz Sancar"], ["“Türk Aynştaynı”", "Oktay Sinanoğlu"]]
    });
  }

  // ================= k3: Güvenlik =================
  {
    const isaret = (x, y, sim, ad) => `<polygon points="${x},${y - 30} ${x + 30},${y} ${x},${y + 30} ${x - 30},${y}" fill="#fff" stroke="#dc2626" stroke-width="4"/>` + sim(x, y) + yazi(x, y + 46, ad, "kucuk");
    const p = d => `<path d="${d}" fill="#111"/>`;
    const SIM = {
      patlayici: (x, y) => p(`M${x} ${y - 16}l4 10 10-5-5 10 11 4-11 3 5 10-10-5-4 10-4-10-10 5 5-10-11-3 11-4-5-10 10 5z`),
      oksit: (x, y) => `<circle cx="${x}" cy="${y + 6}" r="8" fill="none" stroke="#111" stroke-width="3"/>` + p(`M${x} ${y - 18}q10 10 6 16q-6 5-12 0q-3-6 6-16z`),
      zehir: (x, y) => `<circle cx="${x}" cy="${y - 6}" r="9" fill="#111"/><circle cx="${x - 4}" cy="${y - 7}" r="2.5" fill="#fff"/><circle cx="${x + 4}" cy="${y - 7}" r="2.5" fill="#fff"/><path d="M${x - 12} ${y + 5}l24 12M${x + 12} ${y + 5}l-24 12" stroke="#111" stroke-width="3"/>`,
      yanici: (x, y) => p(`M${x} ${y - 18}q14 14 10 26q-2 7-10 7q-9 0-10-8q0-7 5-11q0 6 4 7q-4-10 1-21z`),
      korozif: (x, y) => p(`M${x - 17} ${y - 14}l12 6-3 4-12-6z`) + p(`M${x - 5} ${y - 2}q3 5 0 6q-3-1 0-6z`) + p(`M${x + 17} ${y - 14}l-12 6 3 4 12-6z`) + p(`M${x + 7} ${y - 2}q3 5 0 6q-3-1 0-6z`) + `<path d="M${x - 16} ${y + 12}h12M${x + 3} ${y + 12}h14" stroke="#111" stroke-width="4"/>`,
      tahris: (x, y) => p(`M${x - 4} ${y - 17}h8l-2 22h-4z`) + `<circle cx="${x}" cy="${y + 13}" r="4" fill="#111"/>`,
      cevre: (x, y) => `<path d="M${x - 8} ${y + 8}v-22M${x - 8} ${y - 6}l-8-8M${x - 8} ${y - 2}l8-8M${x - 18} ${y + 10}h14" stroke="#111" stroke-width="3" fill="none"/>` + p(`M${x - 2} ${y + 9}q10-9 18 0q-8 9-18 0z`),
      saglik: (x, y) => `<circle cx="${x}" cy="${y - 10}" r="7" fill="#111"/>` + p(`M${x - 13} ${y + 16}q0-19 13-19t13 19z`) + `<path d="M${x} ${y - 1}l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff"/>`
    };
    const isaretler = svg(230, "Risk piktogramları (basit çizim)",
      [["patlayici", "Patlayıcı"], ["oksit", "Oksitleyici"], ["zehir", "Zehirli"], ["yanici", "Yanıcı"], ["korozif", "Korozif"], ["tahris", "Tahriş edici"], ["cevre", "Çevreye zararlı"], ["saglik", "Sağlık etkisi"]]
        .map(([k, ad], i) => isaret(40 + (i % 4) * 80, 40 + Math.floor(i / 4) * 110, SIM[k], ad)).join(""));
    const kaplar = svg(150, "Bazı cam malzemeler",
      `<path d="M10 40v66q0 6 6 6h36q6 0 6-6v-66" class="zar"/>` + yazi(34, 132, "Beherglas", "kucuk")
      + `<path d="M93 30v24l-22 52q-2 6 5 6h44q7 0 5-6l-22-52v-24" class="zar"/>` + yazi(98, 132, "Erlenmayer", "kucuk")
      + `<path d="M157 14v64a20 20 0 1 0 14 0v-64" class="zar"/>` + cizgi(157, 48, 171, 48) + yazi(164, 132, "Balon joje", "kucuk")
      + `<path d="M216 14v98h18v-98M208 112h34" class="zar"/>` + [30, 44, 58, 72, 86].map(y => cizgi(216, y, 224, y)).join("") + yazi(226, 132, "Mezür", "kucuk")
      + `<path d="M284 14v12q-20 12-14 36l10 26v26M292 14v12q20 12 14 36l-10 26v26" class="zar"/>` + cizgi(272, 98, 304, 98) + yazi(286, 146, "Ayırma hunisi", "kucuk"));
    const okuma = svg(150, "Mezür okurken göz sıvı seviyesinin tam karşısında olmalı",
      `<rect x="62" y="70" width="36" height="58" class="h"/>` + `<path d="M60 10v120h40v-120" class="zar"/>` + cizgi(100, 70, 214, 70, "nokta") + ok(214, 24, 104, 66) + ok(214, 124, 104, 76)
      + daire(228, 70, 9, "zar") + daire(228, 70, 3, "uc") + yazi(276, 74, "✓ doğru") + yazi(266, 24, "✗ yukarıdan") + yazi(266, 134, "✗ aşağıdan"));
    const MALZEME = [["Sıvıları karıştırma, saklama ve ısıtma (ağzı geniş, düz kenarlı kap)", "Beherglas"], ["Boynundaki ölçü çizgisiyle derişimi belli çözelti hazırlama", "Balon joje"], ["Heterojen sıvı–sıvı karışımı ayırma", "Ayırma hunisi"], ["Sıvıların hacmini ölçme (dereceli silindir)", "Mezür"], ["Titrasyonda derişimi bilinmeyen maddenin derişimini bulma", "Büret"], ["Sıvıyı hassas biçimde ölçüp aktarma (ince cam boru)", "Pipet"], ["Pipete takılıp sıvıyı çekme", "Puar"], ["Buharlaşan çözücüyü yeniden sıvıya çevirme", "Soğutucu"], ["Katıları ezip toz hâline getirme", "Havan"], ["Toz ya da küçük parçalı katı alma", "Spatül"], ["Maddeleri karıştırmaya yarayan cam çubuk", "Baget"], ["Yüksek sıcaklıkta ısıtma ve yakma kabı", "Kroze"], ["Saf su ile yıkama şişesi", "Piset"], ["Alevle cam kap arasına konup ısıyı eşit dağıtma", "Amyant tel"], ["Deney düzeneğini kurup sabitleyen dik destek", "Spor"], ["Katı–sıvı heterojen karışımı ayırmada kullanılan kâğıt", "Süzgeç kâğıdı"]];
    const ISARET = [["Canlı dokuyu tahrip eden, metali aşındıran madde", "Korozif"], ["Alev alabilen, yanabilen madde", "Yanıcı / parlayıcı"], ["Yanmayı destekleyen, yakıcı madde", "Oksitleyici"], ["Az miktarı bile ciddi zehirlenme yapan madde", "Zehirli"], ["Deri ve gözü tahriş eden madde", "Tahriş edici"], ["Sucul canlılara ve doğaya zarar veren madde", "Çevreye zararlı"], ["Uzun ya da kısa sürede sağlığa ciddi hasar verebilen madde", "Sağlık etkisi"], ["Darbe ya da sürtünmeyle infilak edebilen madde", "Patlayıcı"], ["Çevresine radyasyon yayıp dokulara kalıcı zarar veren madde", "Radyoaktif"], ["Enfeksiyon riski taşıyan kesici-delici sağlık atığı", "Tıbbi atık"], ["Tüp içinde basınç altında tutulan gaz", "Basınçlı gaz"]];
    const KURAL = ["Kimyasal maddeler koklanmaz ve tadılmaz.", "Kimyasalı kullanmadan önce etiketi okunur.", "Laboratuvarda yiyip içilmez.", "Kırık camlar elle toplanmaz.", "Sıvı pipete puarla çekilir.", "Zehirli gaz çıkan deneyler çeker ocakta yapılır.", "Seyreltirken asit yavaşça suya eklenir.", "Atık kimyasal uygun atık kabına konur.", "Aynı spatül temizlenmeden başka maddeye daldırılmaz.", "Sıvı hacmi okunurken göz seviyesi sıvı ile aynı hizada olur.", "Deney sırasında düzeneğin başından ayrılınmaz."];
    konular.push({
      id: "k3", ad: "Kimyasalların Güvenli Kullanımı", sayfa: "34-43",
      anlatim: `
<p>Kimyasallar tarım, ilaç ve temizlik gibi birçok alanda kullanılır ama risk de taşır. Amaç: <b>insanı ve çevreyi korumak</b>.</p>
<p><b>KBRN</b> = Kimyasal, Biyolojik, Radyolojik ve Nükleer. Bu maddelerin kazayla ya da bilerek yayılmasıyla oluşan tehlikeli durumları anlatır. AFAD bu konuda iyileştirme projeleri yürütür.</p>
<h3>Laboratuvar kuralları</h3>
<p><b>Genel:</b></p><ul><li>Uygun giyin (önlük, gözlük, eldiven); oyun ve şaka yok.</li><li>İzinsiz hiçbir şeye dokunma; yönergeden sapma.</li><li>Yeme, içme, <b>koklama, tatma</b> yok; elini yüzüne sürme; sonunda ellerini yıka.</li><li>Etiketi oku; acil durum ekipmanının yerini öğren.</li><li>Deney bitince fişi çek, suyu kapat; atığı lavaboya değil <b>atık kabına</b>.</li></ul>
<p><b>Cam malzeme:</b></p><ul><li>Kırık, çatlak, kirli cam kullanma; kırığı <b>elle toplama</b>.</li><li>Uzun camları dik taşı.</li><li>Termometre ya da boruyu tıpaya takmadan önce <b>vazelin</b> gibi kayganlaştırıcı sür.</li><li>Termometre kırılırsa öğretmene haber ver.</li></ul>
<p><b>Kimyasallar:</b></p><ul><li>Şişenin kapağını hemen kapat; etiketi bozma.</li><li>Sıvıyı pipetle <b>puar</b> kullanarak çek, asla ağızla çekme.</li><li>Aynı spatülü temizlemeden başka maddede kullanma; maddeleri rastgele karıştırma.</li><li>Seyreltirken <b>asidi suya</b> yavaşça ekle (suyu aside değil).</li><li>Uçucu ve yanıcıları alevden uzak tut; zehirli gazda <b>çeker ocak</b>.</li><li>Şişeleri güneş alan yerde bırakma.</li></ul>
<p><b>Ölçüm:</b> Hacim için damlalık, pipet, mezür kullan; <b>beherglasla net ölçüm yapma</b>. Mezür masada dururken tam karşıdan oku. Termometreyi ısıtılan maddenin içinde bırakma.</p>
${okuma}
<p><b>Kaza olursa:</b></p><ul><li>Kimyasal deriye ya da göze değerse <b>en az 15 dakika bol su</b> ile yıka, ilk yardım al.</li><li>Asit ya da baz sıçrarsa <b>yalnızca bol su</b> kullan; üstüne baz, asit, krem ya da buz sürme. (Kitapta asit için zayıf baz da yazar; güncel ilk yardım bilgisi bunu önermez.)</li><li>Hemen öğretmene haber ver; gerekirse 112.</li><li>Yangında yetkililere haber ver; tutuşan kişinin havayla temasını <b>yangın battaniyesi</b> ile kes.</li></ul>
<h3>Uyarı işaretleri (piktogramlar)</h3>
${isaretler}
<table><tr><th>İşaret</th><th>Anlamı</th></tr>
<tr><td>Patlayıcı</td><td>Patlayabilir</td></tr><tr><td>Oksitleyici</td><td>Yakıcıdır, yanmayı şiddetlendirir</td></tr><tr><td>Yanıcı</td><td>Kolay alev alır</td></tr><tr><td>Zehirli</td><td>Zehirler</td></tr><tr><td>Korozif</td><td>Dokuyu tahrip eder, metali aşındırır</td></tr><tr><td>Tahriş edici</td><td>Deri ve gözü tahriş eder</td></tr><tr><td>Çevreye zararlı</td><td>Doğaya, sudaki canlılara zarar</td></tr><tr><td>Sağlık etkisi</td><td>Kısa ya da uzun süreli sağlık hasarı</td></tr><tr><td>Basınçlı gaz</td><td>Tüpte basınçlı gaz; ısıtılırsa patlayabilir</td></tr><tr><td>Radyoaktif</td><td>Radyasyon yayar (sarı üçgen)</td></tr><tr><td>Tıbbi atık</td><td>Enfeksiyon riski (sarı üçgen)</td></tr></table>
<h3>Dikkat edilecek maddeler</h3>
<table><tr><th>Madde</th><th>Bil!</th></tr>
<tr><td><b>Klor</b> (Cl₂)</td><td>Gazdır. Çamaşır suyu ile tuz ruhu karışınca çıkabilir; solunursa nefes darlığı, öksürük yapar.</td></tr>
<tr><td><b>Çamaşır suyu</b> (NaClO)</td><td>Bazik; ağartır, dezenfekte eder; cildi tahriş edebilir.</td></tr>
<tr><td><b>Tuz ruhu</b> (HCl çözeltisi)</td><td>Asittir; kireç giderir.</td></tr>
<tr><td><b>Kireç çözücü</b></td><td>Asit içerir.</td></tr>
<tr><td><b>Derz dolgusu</b></td><td>Çimentolu; asitle tepkime verir, aşınır.</td></tr>
<tr><td><b>Yağ çözücü</b> (NaOH)</td><td>Güçlü baz; gözü yakar, cildi tahriş eder.</td></tr>
<tr><td><b>Sodyum</b> (Na)</td><td>Alkali metal; suyla şiddetli tepkime verir, patlayabilir. Yağ içinde saklanır.</td></tr>
<tr><td><b>Cıva</b> (Hg)</td><td>Oda sıcaklığında sıvı metal; zehirlidir. Sulardan besin zinciriyle geçip <b>Minamata hastalığı</b> yapabilir.</td></tr></table>
<p><b>Örnek:</b> Banyoda önce tuz ruhu dökülüp durulamadan çamaşır suyu eklenirse zehirli <b>klor gazı</b> çıkar. Kural: temizlik ürünlerini <b>karıştırma</b>.</p>
<h3>Temel laboratuvar malzemeleri</h3>
${kaplar}
<table><tr><th>Malzeme</th><th>Görevi</th></tr>${MALZEME.map(([g, m]) => `<tr><td><b>${m}</b></td><td>${g}</td></tr>`).join("")}
<tr><td><b>Erlenmayer</b></td><td>Titrasyon, çözelti hazırlama, saklama, çözme</td></tr><tr><td><b>Cam balon</b></td><td>Çözelti hazırlama, ısıtma, kaynatma</td></tr><tr><td><b>Huni</b></td><td>Süzme ve dar ağızlı kaba sıvı boşaltma</td></tr><tr><td><b>Damlalık</b></td><td>Az miktarda sıvı aktarma</td></tr><tr><td><b>Saat camı</b></td><td>Katıları ısıtma ve kurutma</td></tr><tr><td><b>Deney tüpü</b></td><td>Az maddeyle karıştırma, ısıtma</td></tr><tr><td><b>U borusu</b></td><td>Tepkime ortamlarını birbirine bağlama</td></tr><tr><td><b>Termometre</b></td><td>Sıcaklık ölçme</td></tr><tr><td><b>Bunzen beki, ispirto ocağı</b></td><td>Isıtma</td></tr><tr><td><b>Üç ayak, kıskaç</b></td><td>Üç ayak ısıtmada; kıskaç malzemeyi spora tutturmada</td></tr></table>
${karistirma(["<b>Oksitleyici</b> ile <b>yanıcı</b> farklı: oksitleyicinin alevinin altında bir <b>daire</b> vardır; yakıcıdır.", "<b>Korozif</b> dokuyu ve metali <b>yer</b>; <b>tahriş edici</b> daha hafif bir rahatsızlıktır.", "<b>Balon joje</b> ölçü çizgili ve ince boyunlu; <b>cam balon</b> ısıtmak içindir.", "<b>Asit suya</b> eklenir; su aside dökülmez.", "<b>Büret</b> titrasyonda, <b>pipet</b> belli hacmi alıp aktarmada kullanılır."])}
${ozet(["Koklama, tatma, ağızla çekme yok; etiket oku.", "Temizlik ürünlerini karıştırma (klor gazı).", "Kazada bol su ve hemen haber ver.", "Ölçümde mezür/pipet; beher hassas ölçmez."])}`,
      basit: `<p>Laboratuvarı <b>trafik</b> gibi düşün. İşaretler trafik levhasıdır: görmeden geçersen kaza olur. Kurallar da emniyet kemeridir.</p>
<p>Ezber taktiği: <b>“KATE”</b> → <b>K</b>oklama yok, <b>A</b>ğızla çekme yok, <b>T</b>atma yok, <b>E</b>tiketi oku.</p>
<p>Asit–su için: <b>“Büyüğe (suya) asit dökülür.”</b> Asidin üstüne su dökersen sıçrar.</p>`,
      maddeler: ["En az beş laboratuvar kuralı söyledim", "En az altı uyarı işaretini anlamıyla anlattım", "Kaza olunca ne yapılacağını söyledim", "Neden temizlik ürünlerinin karıştırılmaması gerektiğini açıkladım", "En az altı malzemeyi görevleriyle saydım"],
      sorular: [
        S(1, "Canlı dokuyu tahrip eden ve metali aşındıran maddelerin işareti hangisidir?", ["Korozif", "Oksitleyici", "Çevreye zararlı", "Patlayıcı"], "Korozif = aşındırıcı."),
        S(1, "Laboratuvarda bir maddenin ne olduğunu anlamak için ne yapılmalıdır?", ["Etiketi okunmalı", "Koklanmalı", "Tadına bakılmalı", "Elle dokunulmalı"], "Koklamak, tatmak ve dokunmak yasaktır."),
        K(1, "Zehirli gaz çıkaran deneyler hangi düzenekte yapılır?", ["çeker ocak", "çeker ocakta"], "Çeker ocak gazı dışarı atar."),
        S(2, "Sıvı hacmini hassas ölçmek için hangisi KULLANILMAMALIDIR?", ["Beherglas", "Mezür", "Pipet", "Büret"], "Beherglasın çizgileri yaklaşık değerdir."),
        S(2, "Asit çözeltisi seyreltilirken doğru yöntem hangisidir?", ["Asit yavaşça suya eklenir", "Su hızla aside dökülür", "Asit ve su kapalı şişede çalkalanır", "Asit ısıtılıp üzerine su eklenir"], "Asit suya, yavaşça eklenir."),
        K(2, "Oda sıcaklığında sıvı olan, zehirli ve Minamata hastalığına yol açabilen metal hangisidir?", ["cıva", "civa", "hg"], "Cıva (Hg)."),
        S(3, "Tuz ruhu ile çamaşır suyunun karıştırılması sonucu hangi zehirli gaz çıkabilir?", ["Klor gazı", "Oksijen gazı", "Azot gazı", "Helyum gazı"], "Klor (Cl₂) gazı solunum yollarına zarar verir."),
        S(3, "Deney sırasında sodyum metalinden gereğinden büyük bir parça suya atılırsa en büyük risk nedir?", ["Şiddetli tepkime ve patlama", "Sodyumun suda hiç değişmeden kalması", "Suyun donması", "Sodyumun cıvaya dönüşmesi"], "Alkali metaller suyla şiddetli tepkime verir.")
      ],
      acik: [
        A("Bir öğrenci çözelti hazırlarken maddeyi koklayarak tanımaya, pipeti ağzıyla çekmeye çalışıyor. Hataları ve doğrularını yazınız.", ["Koklamak yasak; etiketi okumalı", "Ağızla çekmek yasak; puar kullanmalı", "Riski açıklama (zehirlenme, yanık)"]),
        A("Fabrikanın cıva atığını denize bırakmasının çevre ve insan sağlığına etkisini açıklayınız.", ["Cıva zehirlidir", "Sudaki canlılardan besin zinciriyle insana geçer", "Minamata hastalığı; organ, sinir ve bağışıklık sistemine zarar", "Atık uygun kapta toplanıp bertaraf edilmeli"])
      ],
      uret: n => uret("k3", [es(1, a => `“${a}” için hangi malzeme kullanılır?`, MALZEME), es(2, a => `Görevi “${a}” olan malzeme hangisidir?`, MALZEME), es(2, a => `“${a}” hangi uyarı işaretiyle belirtilir?`, ISARET), ters(2, a => `${a} işareti neyi anlatır?`, ISARET),
        ...ifade("Güvenlik", KURAL,
          [["Maddeleri tanımak için koklanabilir.", "Kimyasallar koklanmaz; etiket okunur."], ["Kırık camlar hemen elle toplanır.", "Elle toplanmaz."], ["Pipete sıvı ağızla çekilebilir.", "Puar kullanılır."], ["Seyreltirken su, asidin üzerine hızla dökülür.", "Asit suya yavaşça eklenir."], ["Atık kimyasal doğrudan lavaboya dökülür.", "Atık kabına konur."], ["Beherglas en hassas hacim ölçüm aracıdır.", "Hassas ölçümde mezür, pipet, büret kullanılır."], ["Temizlik ürünlerini karıştırmak güvenlidir.", "Zehirli gaz çıkabilir."], ["Cıva oda sıcaklığında katıdır.", "Cıva sıvıdır."]])], n),
      kartlar: [["Aşındırıcı madde işareti", "korozif", "Elin üstüne damlayan sıvı resmi"], ["Alevin altında daire olan işaret", "oksitleyici", "O harfi = oksitleyici"], ["Pipete takılan emme aracı", "puar"], ["Zehirli gazla çalışılan yer", "çeker ocak"], ["Ölçü çizgili ince boyunlu çözelti kabı", "balon joje"], ["Katıyı toz hâline getiren araç", "havan"], ["Titrasyonda kullanılan musluklu uzun boru", "büret"], ["Heterojen sıvı–sıvı karışımı ayıran araç", "ayırma hunisi"], ["Yağ içinde saklanan, suyla patlayabilen metal", "sodyum"], ["Minamata hastalığına yol açan metal", "cıva"], ["Tuz ruhu + çamaşır suyu karışınca çıkan gaz", "klor"]]
    });
  }

  // ================= k4: Atom teorileri =================
  {
    const eksi = (x, y) => daire(x, y, 5, "h") + yazi(x, y + 3, "−", "koyu kucuk");
    const modeller = svg(244, "Atom modellerinin sırası",
      daire(50, 45, 34, "r0") + yazi(50, 96, "Dalton 1803") + yazi(50, 112, "içi dolu küre", "kucuk")
      + daire(160, 45, 34, "r3") + eksi(145, 30) + eksi(175, 35) + eksi(152, 62) + eksi(178, 58) + yazi(160, 49, "+ + +", "koyu") + yazi(160, 96, "Thomson 1897") + yazi(160, 112, "üzümlü kek", "kucuk")
      + daire(270, 45, 34, "zar") + daire(270, 45, 9, "r1") + yazi(270, 49, "+", "koyu") + eksi(248, 30) + eksi(295, 55) + eksi(262, 75) + yazi(270, 96, "Rutherford 1911") + yazi(270, 112, "çekirdekli", "kucuk")
      + daire(100, 170, 18, "zar") + daire(100, 170, 36, "zar") + daire(100, 170, 7, "r1") + eksi(118, 170) + eksi(100, 134) + yazi(100, 222, "Bohr 1913") + yazi(100, 237, "yörünge", "kucuk")
      + `<circle cx="220" cy="170" r="36" fill="#38bdf8" opacity=".25"/><circle cx="220" cy="170" r="22" fill="#38bdf8" opacity=".4"/>` + daire(220, 170, 5, "r1") + yazi(220, 222, "Modern 1926") + yazi(220, 237, "orbital (bulut)", "kucuk"));
    const atom = svg(200, "Atomun temel tanecikleri",
      daire(100, 100, 80, "zar") + daire(92, 92, 13, "o") + yazi(92, 96, "p⁺", "koyu") + daire(112, 100, 13, "kt") + yazi(112, 104, "n⁰", "koyu") + daire(94, 114, 13, "kt") + yazi(94, 118, "n⁰", "koyu") + daire(116, 122, 13, "o") + yazi(116, 126, "p⁺", "koyu")
      + eksi(100, 20) + eksi(100, 180) + yazi(252, 50, "Çekirdek:") + yazi(252, 66, "proton + nötron") + ok(214, 74, 132, 98) + yazi(252, 150, "Çekirdek dışı:") + yazi(252, 166, "elektron (e⁻)") + ok(196, 160, 110, 178));
    const enerji = svg(194, "Soğurma (absorbsiyon) ve yayma (emisyon)",
      [["n=3", 40], ["n=2", 90], ["n=1", 150]].map(([t, y]) => cizgi(40, y, 280, y) + yazi(22, y + 4, t)).join("")
      + daire(90, 150, 8, "h") + ok(90, 140, 90, 48) + yazi(90, 172, "enerji alır") + yazi(90, 188, "soğurma", "kucuk")
      + daire(220, 40, 8, "h") + ok(220, 50, 220, 142) + yazi(220, 172, "ışın yayar") + yazi(220, 188, "emisyon", "kucuk")
      + `<path d="M232 118q8-10 16 0t16 0t16 0" class="egri2"/>`);
    const TEORI = [["Atom bölünemeyen, içi dolu küre gibidir", "Dalton"], ["Pozitif yüklü küre içine elektronlar gömülüdür (üzümlü kek)", "Thomson"], ["Atomda negatif yüklü taneciklerin varlığını ilk kez modele katan", "Thomson"], ["Alfa saçılma deneyiyle küçük, pozitif bir çekirdek önerilmiştir", "Rutherford"], ["Elektronlar belirli enerjili dairesel yörüngelerde dolanır", "Bohr"], ["Uyarılan elektronun geri dönerken ışın yayması yörüngelerle açıklanır", "Bohr"], ["Elektronun yeri kesin bilinemez, orbital denen olasılık bölgeleri vardır", "Modern atom teorisi"]];
    const TERIM = [["Elektronun çekirdek çevresinde bulunma olasılığının yüksek olduğu bölge", "Orbital"], ["Elektronun enerji alıp üst enerji düzeyine çıkması", "Soğurma"], ["Uyarılmış elektronun ışın yayarak alt düzeye inmesi", "Emisyon"], ["Elektronu üst enerji düzeyine çıkmış atom", "Uyarılmış atom"], ["Elektronların en düşük enerjili düzende bulunduğu durum", "Temel hâl"], ["Bir elementin proton sayısı", "Atom numarası"], ["Elektronun yeri ve hızı aynı anda kesin belirlenemez", "Heisenberg belirsizlik ilkesi"], ["Bir konuyu açıklayan sistemli ve kapsamlı açıklama", "Teori"], ["Teoriyi şekil, sembol ya da matematikle temsil etme", "Model"]];
    const atomSoru = () => {
      const z = tam(3, 20), [sem, ad, a] = EL[z - 1], n = a - z;
      return sec([
        () => sayiS(2, `Nötr ${sem} atomunda atom numarası ${z}, kütle numarası ${a}. Nötron sayısı kaçtır?`, n, [z, a, n + 1, n - 1, n + 2], `Nötron = kütle numarası − proton = ${a} − ${z} = ${n}.`),
        () => sayiS(1, `Atom numarası ${z} olan nötr ${ad} atomunda kaç elektron vardır?`, z, [z + 1, z - 1, a, z + 2], `Nötr atomda elektron sayısı proton sayısına eşittir: ${z}.`),
        () => K(2, `${z} protonu ve ${n} nötronu olan atomun kütle numarası kaçtır?`, [String(a)], `A = p + n = ${z} + ${n} = ${a}.`),
        () => K(1, `${n} nötronlu ve kütle numarası ${a} olan atomun proton sayısı kaçtır?`, [String(z)], `p = A − n = ${a} − ${n} = ${z}.`),
        () => sayiS(3, `Kütle numarası ${a}, nötron sayısı ${n} olan nötr atomun elektron sayısı kaçtır?`, z, [n + 1, a, z + 1, z - 1], `p = ${a} − ${n} = ${z}; nötr atomda e = p.`)
      ])();
    };
    konular.push({
      id: "k4", ad: "Atom Teorileri ve Atomun Yapısı", sayfa: "44-53",
      anlatim: `
<p>Antik Yunan'da <b>Demokritos</b> bölünemeyen “atom” fikrini savundu; ama bu felsefi bir düşünceydi, deneye dayanmıyordu. Bilimsel atom teorileri <b>19. yüzyılın başında</b> ortaya çıktı.</p>
<h3>Teori ve model</h3>
<p><b>Teori (kuram):</b> Bir konuyu ya da olayı açıklayan genel, sistemli açıklama. <b>Model:</b> Teoriyi görsel, sembol ya da matematikle temsil etme. Model gerçeğin kendisi değildir; <b>avantajı</b> görünmeyeni anlamayı kolaylaştırması, <b>dezavantajı</b> gerçeği eksik ya da basit göstermesidir.</p>
<h3>Teorilerin serüveni</h3>
${modeller}
<p>Kitap bu teorilerin varsayımlarını senden hatırlayıp yazmanı ister. Ana fikirler:</p>
<table><tr><th>Teori</th><th>Ana fikir</th></tr>
<tr><td><b>Dalton</b> (1803)</td><td>Atom içi dolu, bölünemeyen küredir. Bir elementin atomları aynıdır.</td></tr>
<tr><td><b>Thomson</b> (1897)</td><td>Pozitif kürenin içine elektronlar dağılmıştır (üzümlü kek). Atomdan küçük tanecik var → “bölünemez” fikri yıkıldı.</td></tr>
<tr><td><b>Rutherford</b> (1911)</td><td>Alfa saçılma deneyi: atomun büyük kısmı boşluk; pozitif yük ve kütle küçük <b>çekirdekte</b>; elektronlar çevrede. Elektronların neden çekirdeğe düşmediğini ve atomların yaydığı ışınları açıklayamadı.</td></tr>
<tr><td><b>Bohr</b> (1913)</td><td>Elektronlar belirli enerjili dairesel yörüngelerde.</td></tr>
<tr><td><b>Modern</b> (1926)</td><td>Orbital: elektronun bulunma olasılığının yüksek olduğu bölge.</td></tr></table>
<h3>Atom altı tanecikler</h3>
${atom}
<table><tr><th>Tanecik</th><th>Bağıl yük</th><th>Kütle (g)</th></tr>
<tr><td>Proton p⁺</td><td>+1</td><td>1,6726×10⁻²⁴</td></tr><tr><td>Nötron n⁰</td><td>0</td><td>1,6749×10⁻²⁴</td></tr><tr><td>Elektron e⁻</td><td>−1</td><td>9,1096×10⁻²⁸</td></tr></table>
<ul><li>Proton ve elektronun yük miktarı <b>aynı</b>, işareti zıttır (±1,6022×10⁻¹⁹ C).</li><li>Proton ya da nötron elektrondan yaklaşık <b>1836 kat</b> ağırdır; atomun kütlesinin büyük kısmı çekirdektedir.</li><li>Kütle sırası: <b>nötron &gt; proton &gt; elektron</b> (nötron ile proton çok yakın).</li><li>Çekirdeğin yarıçapı atomunkinin yaklaşık <b>on binde biridir</b>.</li></ul>
<p><b>Keşifler (kitaptaki tablo):</b> elektron için Faraday'ın katot ışınları ve Thomson; proton için Goldstein'ın pozitif ışınları (1886) ve Thomson; nötron için Rutherford'un yüksüz tanecik fikri ve <b>Chadwick (1932)</b>. Nötron yüksüz olduğu için en geç bulundu.</p>
<p>Bugün 300'den fazla atom altı parçacık biliniyor. CERN'de (İsviçre–Fransa sınırı) parçacıklar ışık hızına yakın hızlarda çarpıştırılıyor.</p>
<h3>Atom numarası ve sayma</h3>
<p><b>Atom numarası (Z) = proton sayısı.</b> Elementin kimliğidir. Nötr atomda <b>proton = elektron</b>.</p>
${hatirla("kütle numarası", "Kütle numarası (A) = proton sayısı + nötron sayısı. Gösterimde sembolün sol üstüne A, sol altına Z yazılır.")}
<p><b>Örnek:</b> Sodyum: Z = 11, A = 23 → proton 11, elektron 11, nötron 23 − 11 = <b>12</b>.</p>
<h3>Bohr atom teorisi</h3>
<ol><li>Elektron, çekirdekten belirli uzaklıktaki dairesel yörüngelerde (<b>enerji düzeyi / kabuk</b>) dolanır. Çekirdekten uzaklaştıkça enerji <b>artar</b>.</li>
<li>Düzeyler n = 1, 2, 3… ya da K, L, M, N… ile gösterilir.</li>
<li>En düşük enerjili durum <b>temel hâl</b>. Enerji alan elektron üst düzeye çıkar: <b>soğurma (absorbsiyon)</b>. Alınan enerji iki düzeyin farkına eşittir. Atom artık <b>uyarılmıştır</b>.</li>
<li>Uyarılmış atom kararsızdır; elektron aşağı inerken fark kadar <b>ışın yayar: emisyon</b>.</li></ol>
${enerji}
<h3>Bohr'un yetmediği yerler</h3>
<ul><li>Yalnız <b>hidrojen ve tek elektronlu iyonlar</b> (He⁺, Li²⁺) için iyi çalışır.</li><li><b>Heisenberg belirsizlik ilkesi:</b> Elektronun yeri ve hızı aynı anda kesin bilinemez → belirli bir yörünge olamaz.</li><li>Elektron hem <b>dalga</b> hem <b>parçacık</b> özelliği gösterir.</li></ul>
<h3>Modern atom teorisi (kuantum modeli)</h3>
<p>Elektron kesin bir yolda değil, çekirdek çevresinde <b>olasılık bulutu</b> gibi düşünülür. Bulunma olasılığının yüksek olduğu bölge <b>orbitaldir</b>.</p>
<p><b>Bilimsel bilgi değişebilir:</b> Yeni kanıt geldikçe teoriler düzeltilir. Bu, bilimin zayıflığı değil gücüdür.</p>
${karistirma(["<b>Yörünge</b> (Bohr): çizgi gibi belirli yol. <b>Orbital</b> (modern): olasılık bölgesi.", "Soğurma = enerji <b>al</b>, yukarı çık. Emisyon = enerji <b>ver</b>, aşağı in.", "<b>Atom numarası</b> proton sayısıdır; <b>kütle numarası</b> proton + nötron.", "Nötronlar atomun yükünü etkilemez."])}
${ozet(["Sıra: Dalton → Thomson → Rutherford → Bohr → Modern.", "Çekirdek: proton + nötron; dışarıda elektron.", "Nötr atom: p = e. A = p + n.", "Modern teori orbital kavramına dayanır."])}`,
      basit: `<p>Elektronu evde dolaşan bir <b>kedi</b> gibi düşün. Bohr: “Kedi hep şu halının kenarında daire çizer.” Modern teori: “Kedinin yerini kesin söyleyemem ama en çok <b>kaloriferin yanında</b> bulunur.” İşte o bölge orbitaldir.</p>
<p>Ezber taktiği: <b>“Da Tho Ru Bo Mo”</b> (Dalton, Thomson, Rutherford, Bohr, Modern). Şekiller: <b>bilye → kek → çekirdek → gezegen → bulut</b>.</p>`,
      maddeler: ["Beş atom teorisini sırasıyla söyledim", "Proton, nötron, elektronun yerini ve yükünü söyledim", "Soğurma ve emisyonu ayırdım", "Bohr teorisinin neden yetmediğini açıkladım", "Orbitali tanımladım", "Bir atomda p, n, e sayısı hesapladım"],
      sorular: [
        S(1, "Elektronun bulunma olasılığının yüksek olduğu bölgeye ne denir?", ["Orbital", "Yörünge", "Çekirdek", "Kütle numarası"], "Orbital modern atom teorisinin kavramıdır."),
        S(1, "Atom numarası hangi taneciğin sayısıdır?", ["Proton", "Nötron", "Proton + nötron", "Nötron − elektron"], "Z = proton sayısı."),
        K(1, "Uyarılmış elektronun alt enerji düzeyine inerken ışın yaymasına ne denir?", ["emisyon", "yayma", "emisyon yayma"], "Yayma = emisyon."),
        S(2, "Çekirdek kavramını ilk kez ortaya koyan atom teorisi kimindir?", ["Rutherford", "Dalton", "Thomson", "Demokritos"], "Alfa saçılma deneyi sonucunda."),
        K(2, "Nötr bir atomun kütle numarası 27, atom numarası 13 ise nötron sayısı kaçtır?", ["14"], "27 − 13 = 14."),
        S(2, "Aşağıdakilerden hangisi Bohr teorisinin eksiklerinden biridir?", ["Çok elektronlu atomları açıklayamaz", "Enerji düzeyi fikri yoktur", "Elektronu yok sayar", "Hidrojen atomunu hiç açıklayamaz"], "Yalnız tek elektronlu sistemlerde başarılıdır."),
        S(3, "Heisenberg belirsizlik ilkesi Bohr'un hangi varsayımıyla çelişir?", ["Elektronun belirli bir yörüngede dolanması", "Atomda çekirdek bulunması", "Protonun pozitif yüklü olması", "Enerji alan atomun uyarılması"], "Belirli yörünge, yer ve hızın birlikte kesin bilinmesini gerektirirdi."),
        S(3, "Aşağıdaki sıralamalardan hangisi teorilerin tarih sırasıdır?", ["Dalton – Thomson – Rutherford – Bohr – Modern", "Thomson – Dalton – Bohr – Rutherford – Modern", "Dalton – Rutherford – Thomson – Modern – Bohr", "Rutherford – Thomson – Dalton – Bohr – Modern"], "1803, 1897, 1911, 1913, 1926.")
      ],
      acik: [
        A("Atom teorilerindeki değişime bakarak bilimsel bilginin hangi özelliğini söyleyebilirsiniz? Örnekle açıklayınız.", ["Bilimsel bilgi değişebilir / gelişebilir", "Yeni deney ve kanıtlar teoriyi değiştirir", "Örnek: Bohr yörüngesi yerine modern orbital ya da bölünemez atom yerine atom altı tanecikler"]),
        A("Soğurma ve emisyon olaylarını enerji düzeyleriyle açıklayınız.", ["Enerji alan elektron üst düzeye çıkar (soğurma)", "Atom uyarılmış ve kararsız olur", "Elektron alt düzeye inerken ışın yayar (emisyon)", "Alınan/verilen enerji düzeyler arası farka eşittir"]),
        A("Bohr atom teorisi ile modern atom teorisinin bir benzerliğini ve iki farkını yazınız.", ["Benzerlik: enerji düzeyleri, çekirdek ve çevresinde elektron", "Fark: yörünge yerine orbital", "Fark: elektronun yeri kesin değil, olasılık olarak verilir", "Fark: çok elektronlu atomları modern teori açıklar"])
      ],
      uret: n => uret("k4", [atomSoru, atomSoru, atomSoru, es(2, a => `“${a}” hangi atom teorisine aittir?`, TEORI), es(1, a => `“${a}” neyi anlatır?`, TERIM),
        ...ifade("Atom", ["Proton ve nötronlar çekirdektedir.", "Nötr atomda proton sayısı elektron sayısına eşittir.", "Elektronun kütlesi protonun yanında çok küçüktür.", "Proton ile elektronun yük miktarı eşit, işareti zıttır.", "Modern atom teorisi orbital kavramına dayanır.", "Çekirdekten uzaklaştıkça enerji düzeyinin enerjisi artar.", "Bohr teorisi tek elektronlu taneciklerde başarılıdır.", "Demokritos'un atom fikri deneye değil düşünceye dayanır.", "Bilimsel bilgi yeni bulgularla değişebilir."],
          [["Nötron pozitif yüklüdür.", "Nötron yüksüzdür."], ["Elektronlar çekirdeğin içindedir.", "Çekirdeğin dışındadır."], ["Elektron protondan 1836 kat ağırdır.", "Proton elektrondan yaklaşık 1836 kat ağırdır."], ["Emisyonda elektron enerji alarak üst düzeye çıkar.", "Bu soğurmadır."], ["Modern teoriye göre elektronun yeri ve hızı aynı anda kesin bilinir.", "Kesin bilinemez."], ["Atomdaki nötron sayısı elementin kimliğini belirler.", "Proton sayısı belirler."], ["Thomson modelinde atomun merkezinde küçük bir çekirdek vardır.", "Çekirdek Rutherford'la gelir."]])], n),
      kartlar: [["İçi dolu küre modeli", "Dalton", "bilye"], ["Üzümlü kek modeli", "Thomson", "kek"], ["Çekirdekli model (alfa saçılma)", "Rutherford", "çekirdeği vurdu"], ["Yörünge (kabuk) modeli", "Bohr", "gezegen"], ["Elektron bulunma olasılığı yüksek bölge", "orbital", "bulut"], ["Enerji alarak üst düzeye çıkma", "soğurma", "sünger suyu soğurur = alır"], ["Işın yayarak alt düzeye inme", "emisyon"], ["Proton sayısı", "atom numarası", "kimlik numarası"], ["Proton + nötron", "kütle numarası"], ["Yer ve hız aynı anda kesin bilinemez diyen", "Heisenberg"], ["Nötronu 1932'de bulan", "Chadwick"]]
    });
  }

  // ================= k5: Atom orbitalleri =================
  {
    const lob = (cx, cy, rot, c) => `<g transform="rotate(${rot} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy - 20}" rx="12" ry="20" class="${c}"/><ellipse cx="${cx}" cy="${cy + 20}" rx="12" ry="20" class="${c}"/></g>`;
    const sekil = svg(230, "s orbitali küre, p orbitalleri x, y, z eksenlerinde",
      daire(70, 50, 22, "r0") + daire(175, 50, 36, "r0") + yazi(70, 105, "1s") + yazi(175, 105, "2s (daha büyük)") + yazi(275, 45, "s: küre,") + yazi(275, 61, "her düzeyde")
      + lob(55, 170, 90, "r2") + lob(160, 170, 0, "r1") + lob(265, 170, 45, "r3") + yazi(55, 224, "px") + yazi(160, 224, "pz") + yazi(265, 224, "py"));
    const diyagram = svg(300, "Çok elektronlu atomda bağıl enerji sırası",
      ok(24, 290, 24, 12) + yazi(50, 14, "enerji")
      + [["1s", 1, 40, 280], ["2s", 1, 40, 244], ["2p", 3, 100, 218], ["3s", 1, 40, 182], ["3p", 3, 100, 156], ["4s", 1, 40, 120], ["3d", 5, 185, 96], ["4p", 3, 100, 70], ["5s", 1, 40, 36]]
        .map(([t, n, x, y]) => Array.from({ length: n }, (_, i) => cizgi(x + i * 26, y, x + i * 26 + 20, y) + yazi(x + i * 26 + 10, y - 5, t, "kucuk")).join("")).join(""));
    const TUR = [["s", 1], ["p", 3], ["d", 5], ["f", 7]];
    const orbSoru = () => {
      const n = tam(1, 4), turler = TUR.slice(0, n).map(x => x[0]), [t, m] = sec(TUR);
      return sec([
        () => sayiS(2, `${n}. temel enerji düzeyinde toplam kaç orbital vardır?`, n * n, [n, 2 * n * n, n * n + 1, 2 * n - 1, 9, 16], `${turler.join(", ")} alt düzeyleri: toplam n² = ${n * n} orbital.`),
        () => sayiS(2, `${n}. temel enerji düzeyi en fazla kaç elektron alır?`, 2 * n * n, [n * n, 2 * n, 8, 18, 32, 2], `Orbital sayısı ${n * n}, her biri 2 elektron: 2n² = ${2 * n * n}.`),
        () => K(1, `${n}. temel enerji düzeyinde kaç alt enerji düzeyi vardır?`, [String(n)], `n. düzeyde n tane alt düzey: ${turler.join(", ")}.`),
        () => sayiS(1, `Bir ${t} alt düzeyinde kaç özdeş orbital vardır?`, m, [1, 3, 5, 7, 2], `s: 1, p: 3, d: 5, f: 7.`),
        () => sayiS(2, `Bir ${t} alt düzeyi en fazla kaç elektron alır?`, 2 * m, [2, 6, 10, 14, m], `${m} orbital × 2 = ${2 * m} elektron.`),
        () => { const [a, b] = karis(SIRA_ORB.map((x, i) => i)).slice(0, 2), yuk = SIRA_ORB[Math.max(a, b)][0], al = SIRA_ORB[Math.min(a, b)][0]; return S(3, `Çok elektronlu atomda hangisinin bağıl enerjisi daha yüksektir: ${SIRA_ORB[a][0]} mi, ${SIRA_ORB[b][0]} mi?`, [yuk, al, "İkisi eşit", "Karşılaştırılamaz"], `Sıra: 1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p. Yani ${al} < ${yuk}.`); }
      ])();
    };
    konular.push({
      id: "k5", ad: "Atom Orbitalleri ve Enerjileri", sayfa: "54-57",
      anlatim: `
${hatirla("orbital", "Orbital, elektronun bulunma olasılığının yüksek olduğu bölgedir. Modern atom teorisinin kavramıdır; Bohr'un çizgi yörüngesi değildir.")}
<p>Bohr teorisi tek elektronlu atom ve iyonları (H, Li²⁺, Be³⁺) açıklar ama <b>iki ve daha çok elektronlu</b> atomları tam açıklayamaz. Onlar için orbitallerin türünü, enerjisini ve nasıl doldurulduğunu bilmek gerekir.</p>
<h3>Düzey → alt düzey → orbital</h3>
<p>Temel enerji düzeyleri (n = 1, 2, 3…) alt düzeylere ayrılır. n. düzeyde n alt düzey vardır. Orbital adı: <b>düzey numarası + tür</b>. Örnek: 1s, 2p, 3d.</p>
<table><tr><th>n</th><th>Alt düzeyler</th><th>Orbital sayısı</th><th>En çok e⁻</th></tr>
<tr><td>1</td><td>1s</td><td>1</td><td>2</td></tr><tr><td>2</td><td>2s 2p</td><td>4</td><td>8</td></tr><tr><td>3</td><td>3s 3p 3d</td><td>9</td><td>18</td></tr><tr><td>4</td><td>4s 4p 4d 4f</td><td>16</td><td>32</td></tr></table>
<p><b>Örüntü:</b> orbital sayısı <b>n²</b>, en çok elektron <b>2n²</b> (bir orbital en çok 2 elektron alır).</p>
<h3>Orbital türleri</h3>
${sekil}
<table><tr><th>Tür</th><th>Başladığı düzey</th><th>Sayısı</th></tr>
<tr><td><b>s</b></td><td>1 (her düzeyde var)</td><td>1</td></tr><tr><td><b>p</b></td><td>2</td><td>3 (px, py, pz)</td></tr><tr><td><b>d</b></td><td>3</td><td>5</td></tr><tr><td><b>f</b></td><td>4</td><td>7</td></tr></table>
<ul><li><b>s orbitali küreseldir</b> ve simetriktir; elektron bulunma olasılığı yöne (açıya) bağlı değildir.</li><li>p, d, f orbitallerinde olasılık yöne bağlıdır.</li><li>Aynı düzeydeki aynı tür orbitaller <b>eş enerjilidir</b> (2px = 2py = 2pz).</li></ul>
<p><b>Benzetme (kitaptan):</b> Amfi tiyatro. Sahneden (çekirdek) uzaklaştıkça sıralar yükselir ve <b>daha çok koltuk</b> (orbital) bulunur.</p>
<h3>Bağıl enerji sırası</h3>
<p><b>Bağıl enerji</b>: orbitallerin birbirine göre enerjisi.</p>
<ul><li>Aynı tür orbitalde düzey büyüdükçe enerji ve <b>hacim artar</b>: 1s &lt; 2s &lt; 3s.</li><li>Çok elektronlu atomda aynı düzeyde: s &lt; p &lt; d &lt; f.</li><li>Alt düzeylerin enerjilerinin farklı olmasının nedeni <b>elektron–elektron itmeleridir</b>.</li></ul>
<p style="text-align:center"><b>1s &lt; 2s &lt; 2p &lt; 3s &lt; 3p &lt; 4s &lt; 3d &lt; 4p &lt; 5s &lt; 4d &lt; 5p &lt; 6s &lt; 4f</b></p>
${diyagram}
<p><b>Dikkat çeken nokta:</b> <b>4s, 3d'den önce gelir</b>. Sırayı yalnız baştaki sayı belirlemez.</p>
<h3>Geçiş soruları</h3>
<p><b>Örnek:</b> Elektron 2s → 3p: enerjisi yüksek yere gidiyor → <b>enerji alır</b>. 4s → 3d: 3d daha yüksek → <b>enerji alır</b>. 3p → 3s: aşağı → <b>enerji verir</b>.</p>
<p>Elektron geçişleri renkleri de belirler; pigmentler ve neon ışıkları buna örnektir. Elektronik cihazlar (transistör) ise elektronların kontrol edilmesine dayanır.</p>
${karistirma(["<b>Alt düzey</b> ile <b>orbital</b> farklı: 2p bir alt düzeydir, içinde <b>3 orbital</b> vardır.", "1p, 2d, 3f <b>yoktur</b>.", "4s &lt; 3d: 3 küçük diye 3d'yi önce yazma.", "Bir orbital en çok <b>2</b> elektron alır; p alt düzeyi toplam 6."])}
${ozet(["s(1), p(3), d(5), f(7) orbital.", "Orbital sayısı n², en çok elektron 2n².", "Sıra: 1s 2s 2p 3s 3p 4s 3d 4p …"])}`,
      basit: `<p>Bir <b>apartman</b> düşün: kat = enerji düzeyi, daire tipi = s, p, d, f, oda = orbital, her odada en çok <b>2 kişi</b>. 1. katta yalnız “s dairesi” var; yukarı katlar daha kalabalık.</p>
<p>Ezber taktiği: tür sırası <b>s-p-d-f</b>, oda sayısı tek sayılar <b>1-3-5-7</b>. Kapasite bunun iki katı: <b>2-6-10-14</b>.</p>`,
      maddeler: ["Dört orbital türünü ve sayılarını söyledim", "s ve p orbitallerinin şeklini anlattım", "n² ve 2n² kuralını örnekle gösterdim", "Bağıl enerji sırasını yazdım", "4s'nin 3d'den önce geldiğini belirttim"],
      sorular: [
        S(1, "Küre şeklinde olan orbital türü hangisidir?", ["s", "p", "d", "f"], "s orbitali küreseldir."),
        K(1, "p alt düzeyinde kaç orbital vardır?", ["3", "üç"], "px, py, pz."),
        S(1, "d orbitalleri kaçıncı temel enerji düzeyinden itibaren bulunur?", ["3.", "1.", "2.", "4."], "d, üçüncü düzeyden başlar."),
        S(2, "Üçüncü temel enerji düzeyinde toplam kaç orbital vardır?", ["9", "3", "6", "18"], "3s (1) + 3p (3) + 3d (5) = 9."),
        K(2, "4. temel enerji düzeyi en fazla kaç elektron alır?", ["32"], "2 × 4² = 32."),
        S(2, "Aşağıdaki orbitallerden hangisi bulunmaz?", ["2d", "4s", "3p", "4f"], "d orbitali 3. düzeyden başlar."),
        S(3, "Çok elektronlu atomda hangi sıralama doğrudur?", ["3p < 4s < 3d", "3p < 3d < 4s", "4s < 3p < 3d", "3d < 4s < 3p"], "1s 2s 2p 3s 3p 4s 3d 4p."),
        S(3, "Elektronun hangi geçişinde enerji yayılır?", ["3d → 4s", "4s → 3d", "2s → 3p", "3s → 4s"], "3d, 4s'den yüksek enerjilidir; yüksekten düşüğe geçişte enerji yayılır.")
      ],
      acik: [
        A("s ve p orbitallerini şekil, sayı ve bulunduğu enerji düzeyleri bakımından karşılaştırınız.", ["s küre, p eksenler boyunca yönelmiş", "s 1 tane, p 3 özdeş orbital", "s her düzeyde, p 2. düzeyden başlar", "Her orbital en çok 2 elektron alır"]),
        A("Çekirdekten uzaklaştıkça aynı tür orbitallerin enerjisi ve hacmi nasıl değişir? Nedenini açıklayınız.", ["Enerji artar", "Hacim büyür", "Elektron çekirdekten daha uzakta bulunur, çekim zayıflar"])
      ],
      uret: n => uret("k5", [orbSoru, orbSoru, orbSoru, ...ifade("Orbitaller", ["s orbitalleri küreseldir.", "p orbitalleri ikinci enerji düzeyinden başlar.", "Aynı düzeydeki üç p orbitali eş enerjilidir.", "Bir d alt düzeyinde beş orbital vardır.", "Bir f alt düzeyinde yedi orbital vardır.", "Bir orbital en fazla iki elektron alır.", "4s orbitalinin enerjisi 3d'den düşüktür.", "Aynı tür orbitallerde enerji düzeyi arttıkça enerji artar.", "Enerji düzeyi arttıkça orbital sayısı artar."],
          [["p orbitalleri küreseldir.", "Küresel olan s'dir."], ["d orbitalleri birinci düzeyden başlar.", "Üçüncü düzeyden başlar."], ["Birinci enerji düzeyinde s ve p orbitalleri vardır.", "Yalnız 1s vardır."], ["Bir p alt düzeyi en çok iki elektron alır.", "3 orbital × 2 = 6 elektron."], ["3d orbitalinin enerjisi 4s'den düşüktür.", "4s daha düşüktür."], ["Bohr teorisi çok elektronlu atomları tam açıklar.", "Yalnız tek elektronluları açıklar."]])], n),
      kartlar: [["Küre şeklindeki orbital türü", "s"], ["3 özdeş orbitalli tür", "p", "p = 3 kollu: x, y, z"], ["5 orbitalli tür", "d"], ["7 orbitalli tür", "f"], ["n. düzeydeki toplam orbital sayısı", "n²", "3. kat: 9 oda"], ["n. düzeyin en çok elektron sayısı", "2n²"], ["3p'den sonra dolan alt düzey", "4s", "4s, 3d'nin önüne geçer"], ["4s'den sonra dolan alt düzey", "3d"], ["Aynı enerjiye sahip orbitallere verilen ad", "eş enerjili"]]
    });
  }

  // ================= k6: Elektron dizilimi =================
  {
    const aufbau = svg(240, "Elektron dağılımı şeması: okları sırayla izle",
      `<g opacity=".4">` + [[105, 10, 62, 42], [105, 55, 62, 87], [160, 55, 62, 132], [160, 100, 62, 177], [215, 100, 62, 222]].map(([a, b, c, d]) => ok(a, b, c, d)).join("") + `</g>`
      + [["1s"], ["2s", "2p"], ["3s", "3p", "3d"], ["4s", "4p", "4d", "4f"], ["5s", "5p", "5d", "5f"]].map((s, i) => s.map((t, j) => yazi(80 + j * 55, 30 + i * 45, t)).join("")).join(""));
    const kutucuk = (x, y, ic) => `<rect x="${x}" y="${y}" width="24" height="26" class="zar"/>` + yazi(x + 12, y + 18, ic);
    const sema = (x, y, liste) => liste.map((t, i) => kutucuk(x + i * 26, y, t)).join("");
    const azot = svg(150, "Azot (₇N) orbital şeması ve Hund kuralı",
      sema(20, 20, ["↑↓"]) + sema(60, 20, ["↑↓"]) + sema(100, 20, ["↑", "↑", "↑"]) + yazi(32, 64, "1s²") + yazi(72, 64, "2s²") + yazi(138, 64, "2p³") + yazi(250, 38, "✓ doğru")
      + sema(20, 90, ["↑↓"]) + sema(60, 90, ["↑↓"]) + sema(100, 90, ["↑↓", "↑", ""]) + yazi(32, 134, "1s²") + yazi(72, 134, "2s²") + yazi(138, 134, "2p³") + yazi(250, 108, "✗ Hund'a uymaz"));
    const pauli = svg(80, "Pauli: bir orbitalde iki elektron zıt yönlü olur",
      sema(30, 15, ["↑↓"]) + yazi(42, 64, "✓ zıt") + sema(148, 15, ["↑↑"]) + yazi(160, 64, "✗ aynı yön") + sema(258, 15, [""]) + yazi(270, 64, "boş"));
    const dizSoru = () => {
      const z = tam(3, 30), d = dizilim(z, true), m = yaz(d), ad = nAdi(z), aciklama = `${z} elektron sırayla yerleşir: ${m}.` + (z === 24 || z === 29 ? " (Küresel simetri için 4s'den 3d'ye bir elektron geçer.)" : "");
      const tek = tekElektron(d), cift = (z - tek) / 2, komsu = () => karis([z - 2, z - 1, z + 1, z + 2].filter(x => x > 0 && x <= 36)).slice(0, 3);
      return sec([
        () => S(2, `${ad} atomunun temel hâl elektron dizilimi hangisidir?`, [m, ...komsu().map(x => yaz(dizilim(x, true)))], aciklama),
        () => S(3, `Temel hâl dizilimi ${m} olan nötr atom hangisidir?`, [ad, ...komsu().map(nAdi)], `Üsleri topla: ${z} elektron.`),
        () => sayiS(2, `${ad} atomunda kaç tane yarı dolu orbital vardır?`, tek, [0, 1, 2, 3, 4, 5, 6], `${m}: içinde tek elektron olan orbital sayısı ${tek} (Hund kuralı).`),
        () => sayiS(3, `${ad} atomunda kaç tane tam dolu orbital vardır?`, cift, [cift + 1, cift - 1, cift + 2, tek, z], `${z} elektronun ${tek} tanesi tek; kalanlar çift: ${cift} tam dolu orbital.`),
        () => K(2, `${ad} atomunun en yüksek temel enerji düzeyi (n) kaçtır?`, [String(enYuksek(d))], `${m}: en büyük baş sayı ${enYuksek(d)}.`),
        () => sayiS(2, `${ad} atomunda s orbitallerinde toplam kaç elektron vardır?`, d.filter(x => x[0][1] === "s").reduce((t, x) => t + x[1], 0), [2, 4, 6, 8, 7, 3], `${m}: s üslerini topla.`)
      ])();
    };
    const KURESEL = [1, 2, 3, 4, 7, 10, 11, 12, 15, 18, 19, 20, 24, 25, 29, 30];
    const DEGIL = [5, 6, 8, 9, 13, 14, 16, 17, 21, 22, 26, 27, 28];
    const simSoru = () => sec([
      () => { const v = sec(KURESEL); return S(2, "Hangi atom temel hâlde küresel simetri özelliği gösterir?", [nAdi(v), ...karis(DEGIL).slice(0, 3).map(nAdi)], `${nAdi(v)}: ${yaz(dizilim(v, true))} — alt düzeylerin hepsi ya tam ya yarı dolu.`); },
      () => { const y = sec(DEGIL); return S(3, "Hangi atom temel hâlde küresel simetri özelliği GÖSTERMEZ?", [nAdi(y), ...karis(KURESEL).slice(0, 3).map(nAdi)], `${nAdi(y)}: ${yaz(dizilim(y, true))} — son alt düzeylerden biri ne tam ne yarı dolu.`); },
      () => { const z = sec([...KURESEL, ...DEGIL]), e = KURESEL.includes(z); return K(2, `${nAdi(z)} atomu küresel simetrik midir? (evet / hayır)`, e ? ["evet"] : ["hayır", "hayir"], `${yaz(dizilim(z, true))} → ${e ? "tüm alt düzeyler tam ya da yarı dolu: evet." : "ne tam ne yarı dolu bir alt düzey var: hayır."}`); }
    ])();
    konular.push({
      id: "k6", ad: "Elektron Dizilimi ve Küresel Simetri", sayfa: "58-65",
      anlatim: `
${hatirla("bağıl enerji sırası", "1s &lt; 2s &lt; 2p &lt; 3s &lt; 3p &lt; 4s &lt; 3d &lt; 4p &lt; 5s … · s 1, p 3, d 5, f 7 orbital; her orbital en çok 2 elektron.")}
${aufbau}
<h3>Gösterim yolları</h3>
<ul><li><b>Elektron dizilimi (konfigürasyonu):</b> düzey + tür + üs. <b>2p⁴</b>: 2. düzey, p türü, 4 elektron.</li>
<li><b>Orbital şeması:</b> Her orbital bir kutu (ya da daire), her elektron bir ok. Boş, yarı dolu (↑), tam dolu (↑↓).</li></ul>
<h3>Üç kural</h3>
<p><b>1) Aufbau ilkesi:</b> Elektronlar önce <b>en düşük enerjili</b> orbitale yerleşir. 1s dolmadan 2s'ye geçilmez.</p>
<p><b>2) Pauli dışlama ilkesi:</b> Bir orbitalde en fazla <b>2 elektron</b> bulunur ve bunlar <b>zıt yönlü</b> olur.</p>
${pauli}
<p><b>3) Hund kuralı:</b> Eş enerjili orbitallere elektronlar önce <b>birer birer, aynı yönde</b> yerleşir; sonra zıt yönde eşleşir. Neden? Elektronlar aynı yüklüdür, birbirini iter ve olabildiğince uzak durur.</p>
${azot}
<h3>Örnekler</h3>
<table><tr><th>Atom</th><th>Dizilim</th><th>Yarı dolu orbital</th></tr>
<tr><td>₇N</td><td>1s² 2s² 2p³</td><td>3</td></tr><tr><td>₈O</td><td>1s² 2s² 2p⁴</td><td>2</td></tr><tr><td>₁₁Na</td><td>1s² 2s² 2p⁶ 3s¹</td><td>1</td></tr><tr><td>₁₈Ar</td><td>1s² 2s² 2p⁶ 3s² 3p⁶</td><td>0</td></tr><tr><td>₂₆Fe</td><td>[Ar] 4s² 3d⁶</td><td>4</td></tr></table>
<p><b>Soy gazla kısaltma:</b> [He] = 1s², [Ne] = 1s² 2s² 2p⁶, [Ar] = [Ne] 3s² 3p⁶. Örnek: ₂₀Ca = [Ar] 4s².</p>
<p><b>Adım adım ₁₅P:</b> 15 elektron → 1s² (13 kaldı) → 2s² (11) → 2p⁶ (5) → 3s² (3) → 3p³. Sonuç: <b>1s² 2s² 2p⁶ 3s² 3p³</b>.</p>
<p>4s, 3d'den önce dolar; çünkü böylece atomun toplam enerjisi daha düşük olur (yalnız orbital enerjisi değil, elektronların itmesi de hesaba katılır).</p>
<h3>Valans elektronları</h3>
<p><b>En dış temel enerji düzeyindeki</b> elektronlara <b>valans elektronu</b>, bulundukları orbitallere <b>valans orbitali</b> denir. Na'da valans elektronu 3s'dedir (1 tane). (B grubu elementlerinde son d elektronları da valanstan sayılır.)</p>
<h3>Küresel simetri ve kararlılık</h3>
<p>Valans orbitalleri (son doldurulan alt düzeyler) <b>tam dolu</b> ya da <b>yarı dolu</b> ise çekirdeğin çekimi eş enerjili orbitallere dengeli dağılır: atom <b>küresel simetrik</b> ve daha <b>kararlıdır</b>.</p>
<table><tr><th>Yarı dolu</th><td>s¹, p³, d⁵, f⁷</td></tr><tr><th>Tam dolu</th><td>s², p⁶, d¹⁰, f¹⁴</td></tr></table>
<p>Simetrik: H, He, Be, N, Ne, P, Ar. Simetrik değil: B (2p¹), C (2p²), O (2p⁴), Cl (3p⁵).</p>
<h3>İki istisna: Cr ve Cu</h3>
<table><tr><th>Atom</th><th>Beklenen</th><th>Gözlenen</th></tr>
<tr><td>₂₄Cr</td><td>[Ar] 4s² 3d⁴</td><td><b>[Ar] 4s¹ 3d⁵</b></td></tr><tr><td>₂₉Cu</td><td>[Ar] 4s² 3d⁹</td><td><b>[Ar] 4s¹ 3d¹⁰</b></td></tr></table>
<p>Bir elektron 4s'den 3d'ye geçer; yarı ya da tam dolu düzen daha kararlıdır.</p>
${karistirma(["<b>Aufbau</b> = sıra (aşağıdan başla). <b>Pauli</b> = bir kutuda 2, zıt yönlü. <b>Hund</b> = eş kutulara önce tek tek.", "A grubunda valans elektronu en büyük baş sayılı düzeydekidir; 2p⁶ 3s¹'de valans 7 değil <b>1</b>'dir.", "Cr ve Cu'yu 4s² ile yazma.", "“Yarı dolu orbital” ile “yarı dolu alt düzey” aynı şey değildir: C'de 2 yarı dolu orbital var ama 2p alt düzeyi yarı dolu (p³) değildir."])}
${ozet(["Aufbau, Pauli, Hund.", "Valans elektronu: en dış düzeydeki elektron.", "Tam ya da yarı dolu → küresel simetri, kararlılık.", "Cr: 4s¹3d⁵, Cu: 4s¹3d¹⁰."])}`,
      basit: `<p>Otobüse binmeyi düşün. <b>Aufbau:</b> önce ön koltuklar dolar. <b>Pauli:</b> ikili koltuğa en çok 2 kişi oturur, ters yöne bakarlar. <b>Hund:</b> boş ikili varken kimse yabancının yanına oturmaz; önce herkes tek tek oturur.</p>
<p>Ezber taktiği: sırayı <b>“1s · 2s 2p · 3s 3p · 4s 3d 4p”</b> diye tekerleme gibi söyle. Cr ve Cu için: <b>“Krom ve bakır, 4s'den 3d'ye bir elektron borç verir.”</b></p>`,
      maddeler: ["Aufbau, Pauli ve Hund'u kendi cümlemle anlattım", "Bir atomun dizilimini adım adım yazdım", "Orbital şeması çizdim", "Valans elektronunu tanımladım", "Küresel simetriyi örnekle açıkladım", "Cr ve Cu istisnasını söyledim"],
      sorular: [
        S(1, "Elektronların önce düşük enerjili orbitale yerleşmesi hangi ilkedir?", ["Aufbau ilkesi", "Pauli dışlama ilkesi", "Hund kuralı", "Belirsizlik ilkesi"], "Aufbau = sıra."),
        S(1, "Bir orbitaldeki iki elektronun zıt yönlü olması hangisinin sonucudur?", ["Pauli dışlama ilkesi", "Aufbau ilkesi", "Hund kuralı", "Kütlenin korunumu"], "En çok 2 ve zıt yönlü."),
        K(2, "Azot (₇N) atomunda kaç tane yarı dolu orbital vardır?", ["3", "üç"], "2p³: üç p orbitalinde birer elektron."),
        S(2, "₁₃Al atomunun dizilimi hangisidir?", ["1s² 2s² 2p⁶ 3s² 3p¹", "1s² 2s² 2p⁶ 3p³", "1s² 2s² 2p⁹", "1s² 2s² 2p⁶ 3s¹ 3p²"], "Sırayla: 2 + 2 + 6 + 2 + 1 = 13."),
        K(2, "En dış temel enerji düzeyindeki elektronlara ne denir?", ["valans elektronu", "valans elektronları", "valans", "değerlik elektronu"], "Valans (değerlik) elektronları."),
        S(3, "₂₄Cr atomunun temel hâl dizilimi hangisidir?", ["[Ar] 4s¹ 3d⁵", "[Ar] 4s² 3d⁴", "[Ar] 4s² 4p⁴", "[Ar] 3d⁶"], "Yarı dolu 4s ve 3d daha kararlıdır."),
        S(3, "Hangisi küresel simetrik DEĞİLDİR?", ["₈O", "₇N", "₁₀Ne", "₂₉Cu"], "O: 2p⁴ ne tam ne yarı dolu."),
        S(3, "9 tam dolu ve 6 yarı dolu orbitali olan temel hâldeki nötr X atomunun atom numarası kaçtır?", ["24", "15", "18", "30"], "9×2 + 6 = 24 → Cr: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁵.")
      ],
      acik: [
        A("₈O atomunun dizilimini yazınız; orbital şemasını Aufbau, Pauli ve Hund'a göre açıklayınız.", ["1s² 2s² 2p⁴", "Önce 1s, sonra 2s, sonra 2p (Aufbau)", "Her orbitalde en çok 2 ve zıt yönlü (Pauli)", "2p'de önce birer birer, dördüncüsü eşleşir: 2 yarı dolu (Hund)"]),
        A("Krom atomunun beklenen ve gözlenen dizilimlerini yazarak farkın nedenini açıklayınız.", ["Beklenen [Ar] 4s² 3d⁴", "Gözlenen [Ar] 4s¹ 3d⁵", "Yarı dolu orbitallerde çekirdek çekimi dengeli dağılır", "Küresel simetri → daha kararlı"])
      ],
      uret: n => uret("k6", [dizSoru, dizSoru, dizSoru, simSoru, ...ifade("Elektron dizilimi", ["Aufbau ilkesine göre önce düşük enerjili orbital dolar.", "Pauli ilkesine göre bir orbitalde en çok iki zıt yönlü elektron bulunur.", "Hund kuralına göre eş enerjili orbitallere elektronlar önce birer birer yerleşir.", "Valans elektronları en dış temel enerji düzeyindedir.", "Tam ya da yarı dolu orbitaller atoma kararlılık kazandırır.", "Na atomunun valans elektronu 3s orbitalindedir.", "Cu atomunun dizilimi 4s¹ 3d¹⁰ ile biter."],
          [["Hund kuralına göre elektronlar hemen eşleşir.", "Önce eş enerjili orbitallere birer birer yerleşir."], ["Bir orbitalde aynı yönlü iki elektron bulunabilir.", "Zıt yönlü olmalıdır."], ["3d orbitali 4s'den önce dolar.", "4s önce dolar."], ["Cr atomunun dizilimi 4s² 3d⁴ ile biter.", "4s¹ 3d⁵ ile biter."], ["Valans elektronları çekirdeğe en yakın elektronlardır.", "En dış düzeydekilerdir."], ["Karbon (₆C) atomu küresel simetriktir.", "2p² olduğu için değildir."]])], n),
      kartlar: [["Önce düşük enerjili orbital dolar", "Aufbau", "Aufbau = yapı kurma: temelden başla"], ["Bir orbitalde en çok 2, zıt yönlü", "Pauli", "Pauli = çiftler ters yöne"], ["Eş orbitallere önce tek tek", "Hund", "Herkese birer tane"], ["En dış düzeydeki elektron", "valans elektronu"], ["Tam/yarı dolulukla oluşan denge özelliği", "küresel simetri"], ["₂₄Cr son kısmı (üsleri normal rakamla)", "4s1 3d5"], ["₂₉Cu son kısmı (üsleri normal rakamla)", "4s1 3d10"], ["₁₁Na dizilimi (kısa)", "[Ne] 3s1"], ["₂₀Ca dizilimi (kısa)", "[Ar] 4s2"]]
    });
  }

  // ================= k7: Periyodik tablo =================
  {
    const bloklar = svg(184, "Periyodik tabloda s, p, d, f blokları",
      `<rect x="10" y="20" width="44" height="110" class="r0"/><rect x="56" y="62" width="150" height="68" class="r1"/><rect x="208" y="20" width="102" height="110" class="r2"/><rect x="80" y="144" width="180" height="26" class="r3"/>`
      + yazi(32, 80, "s", "koyu") + yazi(131, 92, "d", "koyu") + yazi(131, 110, "geçiş metalleri", "koyu kucuk") + yazi(259, 80, "p", "koyu") + yazi(170, 161, "f (iç geçiş)", "koyu")
      + yazi(32, 14, "1A 2A", "kucuk") + yazi(131, 54, "3B … 2B", "kucuk") + yazi(259, 14, "3A … 8A", "kucuk"));
    const A_GRUP = ["1A", "2A", "3A", "4A", "5A", "6A", "7A", "8A"], B_GRUP = ["1B", "2B", "3B", "4B", "5B", "6B", "7B", "8B"];
    const yerSoru = () => {
      let z; do z = tam(1, 36); while (z === 2);
      const y = yer(z), d = dizilim(z, true), m = yaz(d), ad = nAdi(z), neden = `${ad}: ${m}. Periyot ${y.periyot}, ${y.grup} grubu (${y.no}. grup), ${y.blok} bloku.`;
      const diger = karis((y.blok === "d" ? B_GRUP : A_GRUP).filter(g => g !== y.grup));
      return sec([
        () => K(1, `${ad} atomu periyodik tabloda kaçıncı periyottadır?`, [String(y.periyot)], neden),
        () => S(2, `${ad} atomu hangi gruptadır?`, [y.grup, ...diger.slice(0, 3)], neden),
        () => sayiS(3, `${ad} elementinin IUPAC (1-18) grup numarası kaçtır?`, y.no, [y.no - 10, y.no + 10, y.no + 1, y.no - 1, y.periyot].filter(x => x >= 1 && x <= 18), neden),
        () => S(2, `${ad} elementi hangi blokta yer alır?`, [y.blok, ...["s", "p", "d", "f"].filter(b => b !== y.blok)], neden),
        () => sayiS(2, `${ad} atomunun valans elektron sayısı kaçtır?`, y.valans, [1, 2, 3, 4, 5, 6, 7, 8], neden),
        () => S(3, `Temel hâl dizilimi ${m} olan element periyodik tabloda nerededir?`, [`${y.periyot}. periyot ${y.grup}`, `${y.periyot + 1}. periyot ${y.grup}`, `${y.periyot}. periyot ${diger[0]}`, `${y.periyot > 1 ? y.periyot - 1 : 3}. periyot ${diger[1]}`], neden)
      ])();
    };
    const AILE = [["Li", "Alkali metaller"], ["Na", "Alkali metaller"], ["K", "Alkali metaller"], ["Be", "Toprak alkali metaller"], ["Mg", "Toprak alkali metaller"], ["Ca", "Toprak alkali metaller"], ["B", "Toprak metalleri"], ["Al", "Toprak metalleri"], ["F", "Halojenler"], ["Cl", "Halojenler"], ["Br", "Halojenler"], ["I", "Halojenler"], ["He", "Soy gazlar"], ["Ne", "Soy gazlar"], ["Ar", "Soy gazlar"], ["Fe", "Geçiş metalleri"], ["Cu", "Geçiş metalleri"], ["Zn", "Geçiş metalleri"]];
    konular.push({
      id: "k7", ad: "Periyodik Tablo: Yer Bulma ve Gruplar", sayfa: "66-72, 77",
      anlatim: `
<h3>Tablonun tarihi</h3>
<ul><li>Döbereiner, Newlands ve Meyer gibi bilim insanları katkı yaptı.</li><li><b>Mendeleyev (1869):</b> bugünküne en çok benzeyen ilk tablo. Elementleri <b>atom kütlesine</b> göre dizdi; bilinmeyen elementler için <b>boşluk</b> bıraktı.</li><li><b>Moseley:</b> <b>atom numarasına</b> göre sıralamayı önerdi. Bugünkü tablo artan atom numarasına göredir.</li></ul>
<p><b>Mendeleyev'in tahminleri:</b> eka-alüminyum (galyum, 1875'te bulundu) ve eka-silisyum (germanyum, 1886). Germanyum için 72 u atom kütlesi ve 5,5 g/mL yoğunluk tahmin etti; ölçülen 72,6 u ve 5,32 g/mL. Ayrıca benzer özellikliler aynı grupta olsun diye iyot ile tellürün yerini değiştirdi.</p>
<h3>Periyot ve grup</h3>
<p>Yatay sıra <b>periyot</b> (7 tane), dikey sütun <b>grup</b>. Gruplar iki şekilde adlandırılır: 1A, 2A, 3B… ya da IUPAC'a göre 1–18.</p>
${hatirla("elektron dizilimi", "Sıra: 1s 2s 2p 3s 3p 4s 3d 4p. Örnek: ₁₇Cl = 1s² 2s² 2p⁶ 3s² 3p⁵.")}
<h3>Yer bulma kuralları</h3>
<p><b>Periyot</b> = dizilimdeki <b>en büyük baş sayı</b>.</p>
<p><b>A grubu</b> (dizilim s ya da p ile biter): en büyük düzeydeki <b>s + p elektronları</b> = grup numarası.</p>
<p><b>B grubu</b> (d ile biter): <b>son s + d</b> elektronlarının toplamı:</p>
<table><tr><th>s + d</th><th>Grup</th></tr><tr><td>3, 4, 5, 6, 7</td><td>3B, 4B, 5B, 6B, 7B</td></tr><tr><td>8, 9, 10</td><td>8B</td></tr><tr><td>11</td><td>1B</td></tr><tr><td>12</td><td>2B</td></tr></table>
<p><b>Örnek 1:</b> ₁₇Cl → en büyük düzey 3 → <b>3. periyot</b>; 3s² 3p⁵ → 2 + 5 = 7 → <b>7A</b> (17. grup).</p>
<p><b>Örnek 2:</b> ₂₃V → … 4s² 3d³ → <b>4. periyot</b>; 2 + 3 = 5 → <b>5B</b>.</p>
<p><b>Örnek 3:</b> ₃₄Se → … 4s² 3d¹⁰ 4p⁴. p ile bitiyor → A grubu. 4. düzeyde 4s² 4p⁴ → <b>6A</b> (3d sayılmaz!).</p>
<h3>Valans elektronu ve grup</h3>
<p>A grubunda valans elektronları en dış düzeydeki s (ve p) elektronlarıdır. B grubunda ns ve (n−1)d elektronları sayılır. Valans elektronları elementin kimyasal özelliklerini, bağ ve iyon oluşturmasını belirler. Bu yüzden <b>aynı gruptakiler benzer kimyasal özellik gösterir</b>. (Helyum 2 valans elektronuyla 8A'dadır: istisna.)</p>
<h3>Bloklar ve adlar</h3>
${bloklar}
<ul><li>A grupları = <b>baş (ana) grup</b>, B grupları = <b>yan grup</b>.</li><li>Son orbitale göre <b>s, p, d, f blok</b>. d bloku <b>geçiş metalleri</b>, f bloku <b>iç geçiş metalleri</b> (lantanit ve aktinitler).</li><li>Helyum tabloda p tarafında gösterilir ama 1s² olduğu için <b>s bloku</b> elementidir.</li></ul>
<h3>Bazı gruplar</h3>
<p><b>1A – Alkali metaller</b> (H hariç; H ametaldir)</p>
<ul><li>Metaller bileşiklerinde yalnız <b>+1</b>. H ise ametallerle +1, metallerle −1.</li><li>En aktif metaller; yumuşak, parlak; ısı ve elektriği iyi iletir; yoğunluk ve erime noktaları düşük.</li><li>Suyla metal hidroksit ve <b>H₂ gazı</b> verir: Na + H₂O → NaOH + ½H₂.</li><li>Oksit ve hidroksitlerinin çözeltileri kuvvetli bazik; doğada bileşik hâlinde. Li pillerde kullanılır.</li></ul>
<p><b>2A – Toprak alkali metaller</b></p>
<ul><li>Hepsi metal, <b>+2</b>, oda koşullarında katı, parlak, iletken.</li><li>Aktiftirler ama 1A'dan <b>daha az</b>.</li><li>Be dışındakiler suyla baz ve H₂ verir; oksitleri (Be hariç) bazik, asitle tuz ve su: MgO + 2HCl → MgCl₂ + H₂O.</li></ul>
<p><b>3A – Toprak metalleri:</b> B yarı metal, diğerleri metal; çoğunlukla <b>+3</b>; katı; aynı periyottaki 1A ve 2A'dan daha az aktif.</p>
<p><b>7A – Halojenler</b></p>
<ul><li>F, Cl, Br, I ametal; kitaba göre At ve Ts yarı metal.</li><li>En aktif ametaller. Yükseltgenme basamağı −1 ile +7; <b>flor yalnız −1</b>.</li><li>Metallerle iyonik, ametallerle moleküler bileşik. Hidrojenli bileşiklerinin sulu çözeltileri asidik.</li><li>Oda sıcaklığında F, Cl <b>gaz</b>; Br <b>sıvı</b>; I, At, Ts <b>katı</b>. Halojen lambada kullanılır.</li></ul>
<p><b>8A – Soy (asal) gazlar</b></p>
<ul><li>Tek atomlu, hepsi gaz; erime ve kaynama noktaları çok düşük.</li><li>Orbitalleri tam dolu → kararlı; genelde bileşik yapmaz. Kitaba göre en kararlısı neon; Kr, Xe, Rn'un özel şartlarda bileşikleri elde edilmiştir. Neon, neon lambalarda kullanılır.</li></ul>
${karistirma(["<b>Alkali</b> = 1A, <b>toprak alkali</b> = 2A, <b>toprak</b> metali = 3A.", "H, 1A'dadır ama <b>alkali metal değildir</b>.", "p ile biten dizilimde grup bulurken dolu <b>3d elektronlarını sayma</b>.", "He: s bloku ama 8A grubu.", "IUPAC: 3A = 13, 7A = 17, 8A = 18."])}
${ozet(["Periyot = en büyük düzey.", "A grubu: s + p; B grubu: s + d.", "Tablo atom numarasına göre.", "1A, 2A, 3A, 7A, 8A adlarını bil."])}`,
      basit: `<p>Periyodik tablo bir <b>sinema salonu</b>: periyot = sıra numarası, grup = koltuk numarası. Elektron dizilimi de biletin. 1s² 2s² 2p⁶ 3s¹: sıra <b>3</b>, koltuk <b>1A</b>.</p>
<p>Ezber taktiği: 2A → “<b>Be</b>bek <b>Ma</b>ğarada <b>Ca</b>m arıyor” (Be, Mg, Ca). 7A → “<b>F</b>ıstık, <b>Cl</b>ementin, <b>Br</b>okoli, <b>I</b>spanak” (F, Cl, Br, I). 8A → “<b>He Ne Ar</b>ıyorsun <b>Kr</b>al?” (He, Ne, Ar, Kr).</p>`,
      maddeler: ["Dizilimden periyot ve grup buldum", "A ve B grubu kuralını ayırdım", "s, p, d, f bloklarını gösterdim", "Mendeleyev ve Moseley'in katkısını söyledim", "1A, 2A, 3A, 7A, 8A'nın birer özelliğini söyledim"],
      sorular: [
        S(1, "Günümüz periyodik tablosunda elementler neye göre sıralanır?", ["Atom numarası", "Atom kütlesi", "Keşif yılı", "Yoğunluk"], "Moseley'in önerisi."),
        K(1, "1A grubundaki metallere verilen özel ad nedir?", ["alkali metaller", "alkali metal", "alkali", "alkaliler"], "H hariç 1A: alkali metaller."),
        S(1, "Halojenler hangi gruptadır?", ["7A", "2A", "8A", "1A"], "7A = 17. grup."),
        S(2, "Dizilimi 1s² 2s² 2p⁶ 3s² 3p⁴ olan element nerededir?", ["3. periyot 6A", "3. periyot 4A", "4. periyot 3A", "2. periyot 6A"], "En büyük düzey 3; 2 + 4 = 6."),
        S(2, "₂₆Fe hangi gruptadır?", ["8B", "6B", "2A", "2B"], "4s² 3d⁶ → 8 → 8B."),
        K(2, "Oda sıcaklığında sıvı hâlde bulunan halojen hangisidir?", ["brom", "br"], "Brom sıvıdır."),
        S(3, "₃₀Zn elementinin yeri hangisidir?", ["4. periyot 2B", "4. periyot 2A", "3. periyot 2B", "4. periyot 8B"], "4s² 3d¹⁰ → 12 → 2B."),
        S(3, "Mendeleyev tablosundaki boşluklarla ilgili hangisi doğrudur?", ["Keşfedilmemiş elementlerin özelliklerini tahmin etti", "Boşluklar yalnız baskı hatasıydı", "Elementleri atom numarasıyla dizdiği için oluştu", "Soy gazları tahmin edip hepsini yerleştirdi"], "Ga ve Ge tahminleri sonradan doğrulandı.")
      ],
      acik: [
        A("₁₉K ve ₃Li elementlerinin benzer kimyasal özellik göstermesinin nedenini açıklayınız.", ["İkisinin de dizilimi s¹ ile biter", "Aynı gruptadırlar (1A, alkali metal)", "Valans elektron sayıları aynıdır (1)"]),
        A("₂₅Mn elementinin periyot ve grubunu dizilimini yazarak bulunuz.", ["1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁵", "4. periyot", "s + d = 7 → 7B", "d bloku / geçiş metali"])
      ],
      uret: n => uret("k7", [yerSoru, yerSoru, yerSoru, yerSoru, es(1, a => `${a} elementi hangi aileye aittir?`, AILE),
        ...ifade("Periyodik tablo", ["Aynı A grubundaki elementler benzer kimyasal özellik gösterir.", "Periyot numarası en yüksek temel enerji düzeyine eşittir.", "Mendeleyev bilinmeyen elementler için boşluk bırakmıştır.", "d bloku elementlerine geçiş metalleri denir.", "Hidrojen 1A grubunda olmasına rağmen ametaldir.", "Flor bileşiklerinde yalnız −1 değerini alır.", "Soy gazlar tek atomlu yapıdadır.", "2A grubunun tamamı metaldir.", "Helyum elektron dizilimine göre s bloku elementidir."],
          [["Aynı periyottaki elementlerin valans elektron sayısı aynıdır.", "Aynı gruptakilerin aynıdır."], ["Alkali metaller bileşiklerinde +2 değer alır.", "+1 alırlar."], ["2A metalleri 1A metallerinden daha aktiftir.", "Daha az aktiftirler."], ["Bor bir metaldir.", "Bor yarı metaldir."], ["Günümüz tablosu atom kütlesine göre dizilmiştir.", "Atom numarasına göre dizilmiştir."], ["Brom oda sıcaklığında katıdır.", "Brom sıvıdır."], ["Halojenlerin hidrojenli bileşiklerinin sulu çözeltileri baziktir.", "Asidiktir."]])], n),
      kartlar: [["1A metallerinin adı", "alkali metaller"], ["2A grubunun adı", "toprak alkali metaller"], ["3A grubunun adı", "toprak metalleri"], ["7A grubunun adı", "halojenler"], ["8A grubunun adı", "soy gazlar"], ["d blokunun adı", "geçiş metalleri"], ["f blokunun adı", "iç geçiş metalleri"], ["Atom numarasına göre sıralamayı öneren", "Moseley", "Moseley = numara"], ["Boşluk bırakıp element tahmin eden", "Mendeleyev"], ["Periyot numarasını veren şey", "en yüksek enerji düzeyi"], ["7A'nın IUPAC numarası", "17"]]
    });
  }

  // ================= k8: İyonlar ve izoelektronik =================
  {
    const atomDaire = (x, y, ic, alt, katman) => Array.from({ length: katman }, (_, i) => daire(x, y, 22 + i * 11, "zar")).join("") + daire(x, y, 17, "r1") + yazi(x, y + 4, ic, "koyu") + yazi(x, y + 62, alt);
    const olusum = svg(290, "Katyon elektron verir, anyon elektron alır",
      atomDaire(65, 55, "11p", "Na: 11 e⁻", 3) + ok(120, 55, 196, 55) + yazi(158, 45, "1 e⁻ verir") + atomDaire(250, 55, "11p", "Na⁺: 10 e⁻", 2)
      + atomDaire(65, 193, "17p", "Cl: 17 e⁻", 3) + ok(120, 193, 196, 193) + yazi(158, 183, "1 e⁻ alır") + atomDaire(250, 193, "17p", "Cl⁻: 18 e⁻", 3) + yazi(160, 282, "proton sayısı DEĞİŞMEZ"));
    // [atom numarası, iyon yükü]
    const IYON = [[3, 1], [4, 2], [7, -3], [8, -2], [9, -1], [11, 1], [12, 2], [13, 3], [15, -3], [16, -2], [17, -1], [19, 1], [20, 2], [35, -1]];
    const imi = q => q ? (Math.abs(q) > 1 ? ust(Math.abs(q)) : "") + (q > 0 ? "⁺" : "⁻") : "";
    const tanecik = ([z, q]) => nAdi(z) + imi(q);
    const soygaz = e => ({ 2: "He", 10: "Ne", 18: "Ar", 36: "Kr" })[e];
    const iyonSoru = () => {
      const i = sec(IYON), [z, q] = i, e = z - q, ad = tanecik(i), d = yaz(dizilim(e)), tur = q > 0 ? "katyon" : "anyon";
      return sec([
        () => sayiS(2, `${ad} iyonunda kaç elektron vardır?`, e, [z, z + q, e + 1, e - 1], `${q > 0 ? q + " elektron vermiş: " + z + " − " + q : -q + " elektron almış: " + z + " + " + -q} = ${e}.`),
        () => K(1, `${ad} iyonunda kaç proton vardır?`, [String(z)], `İyon oluşurken proton sayısı değişmez: ${z}.`),
        () => K(1, `${ad} katyon mu, anyon mu?`, [tur], q > 0 ? "Pozitif yüklü iyon katyondur." : "Negatif yüklü iyon anyondur."),
        () => S(2, `${ad} iyonunun elektron dizilimi hangisidir?`, [d, ...[...new Set([z, e + 1, e - 1, e + 2, e - 2, e - 3].filter(x => x > 0 && x <= 36).map(x => yaz(dizilim(x))))].filter(x => x !== d).slice(0, 3)], `${e} elektron: ${d} (${soygaz(e)} ile aynı).`),
        () => S(2, `${ad} iyonunun dizilimi hangi soy gazınkiyle aynıdır?`, [soygaz(e), ...["He", "Ne", "Ar", "Kr"].filter(x => x !== soygaz(e))], `${e} elektron = ${soygaz(e)}.`),
        () => { const yuk = x => `${Math.abs(x)}${x > 0 ? "+" : "−"}`; return S(1, `${nAdi(z)} atomu kararlı iyonunu oluşturunca yükü ne olur?`, [yuk(q), ...karis([1, 2, 3, -1, -2, -3].filter(x => x !== q)).slice(0, 3).map(yuk)], `${yaz(dizilim(z, true))} → soy gaz düzeni için ${q > 0 ? q + " elektron verir" : -q + " elektron alır"}: ${ad}.`); }
      ])();
    };
    const TUM = IYON.filter(x => x[0] < 30).concat([[2, 0], [10, 0], [18, 0]]);
    const izoSoru = () => {
      const a = sec(TUM), e = a[0] - a[1], ayni = TUM.filter(x => x[0] - x[1] === e && x !== a), farkli = karis(TUM.filter(x => x[0] - x[1] !== e)).slice(0, 3);
      return S(2, `Hangisi ${tanecik(a)} ile izoelektroniktir?`, [tanecik(sec(ayni)), ...farkli.map(tanecik)], `İkisinde de ${e} elektron var: ${yaz(dizilim(e))}.`);
    };
    konular.push({
      id: "k8", ad: "Atomdan İyona ve İzoelektronik Tanecikler", sayfa: "73-77",
      anlatim: `
<p>Sodyum (alkali metal) havadaki oksijen ve su buharıyla tepkime verdiği için yağ içinde saklanır. Doğadaki sodyumun büyük kısmı sofra tuzunda <b>sodyum iyonu</b> hâlindedir.</p>
<p><b>İyon:</b> elektron alarak ya da vererek yüklenmiş tanecik.</p>
<ul><li><b>Katyon:</b> pozitif yüklü (K⁺, Ca²⁺, Al³⁺) → elektron <b>vermiş</b>.</li><li><b>Anyon:</b> negatif yüklü (Cl⁻, O²⁻, P³⁻) → elektron <b>almış</b>.</li></ul>
<p><b>Gösterim:</b> sembolün sol üstünde kütle numarası (A), sol altında atom numarası (Z), sağ üstünde iyon yükü yazılır.</p>
<p><b>İyon yükü = proton sayısı − elektron sayısı.</b></p>
${hatirla("soy gazlar", "Soy gazların (₂He, ₁₀Ne, ₁₈Ar, ₃₆Kr) orbitalleri tam doludur, bu yüzden kararlıdırlar. Diğer atomlar iyon oluştururken kendilerine en yakın soy gazın dizilimine benzer.")}
${olusum}
<h3>Kurallar</h3>
<ul><li>Katyonda elektronlar <b>en yüksek enerji düzeyinden</b> (en dıştan) verilir.</li><li>Anyonda elektronlar en yüksek düzeydeki orbitallere <b>alınır</b>.</li><li>İyonun dizilimi, elektron sayısına bakılarak nötr atom gibi yazılır.</li><li>Proton ve nötron sayısı <b>değişmez</b>; element aynı kalır.</li></ul>
<table><tr><th>Grup</th><th>Ne yapar?</th><th>Yük</th></tr>
<tr><td>1A</td><td>1 e⁻ verir</td><td>1+</td></tr><tr><td>2A</td><td>2 e⁻ verir</td><td>2+</td></tr><tr><td>3A</td><td>3 e⁻ verir</td><td>3+</td></tr><tr><td>5A</td><td>3 e⁻ alır</td><td>3−</td></tr><tr><td>6A</td><td>2 e⁻ alır</td><td>2−</td></tr><tr><td>7A</td><td>1 e⁻ alır</td><td>1−</td></tr></table>
<h3>Örnek: K⁺</h3>
<p>₁₉K: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹. Enerji alıp 4s'deki 1 elektronu verir → K⁺: 1s² 2s² 2p⁶ 3s² 3p⁶ (argon düzeni). Proton 19, elektron 18, yük 1+.</p>
<p>İkinci elektronu koparmak <b>çok daha fazla enerji</b> ister; çünkü soy gaz düzeni bozulur. Aynı durum 2A'da 3. elektron, 3A'da 4. elektron için geçerlidir.</p>
<h3>Örnek: Cl⁻</h3>
<p>₁₇Cl: … 3s² 3p⁵. 1 elektron alınca … 3s² 3p⁶ (argon düzeni). Proton 17, elektron 18, yük 1−.</p>
<h3>İzoelektronik tanecikler</h3>
<p><b>Elektron sayıları ve dizilimleri aynı, proton sayıları farklı</b> taneciklerdir. Kimyasal ve fiziksel özellikleri farklıdır.</p>
<table><tr><th>Tanecik</th><th>Proton</th><th>Elektron</th></tr>
<tr><td>Na⁺</td><td>11</td><td>10</td></tr><tr><td>Mg²⁺</td><td>12</td><td>10</td></tr><tr><td>Ne</td><td>10</td><td>10</td></tr></table>
<p>Üçü de 1s² 2s² 2p⁶. Aynı şekilde S²⁻, Cl⁻, Ar, K⁺, Ca²⁺ hepsi 18 elektronludur.</p>
${karistirma(["Elektron <b>veren</b> pozitif olur (eksi yük gitti). Elektron <b>alan</b> negatif olur.", "İyon oluşurken <b>proton sayısı değişmez</b>.", "Al³⁺ = 13 − 3 = 10 elektron; N³⁻ = 7 + 3 = 10 elektron.", "Li⁺ helyum düzenine benzer (2 e⁻), neona değil."])}
${ozet(["Katyon: e⁻ verir, +. Anyon: e⁻ alır, −.", "Hedef: en yakın soy gaz düzeni.", "İzoelektronik: aynı elektron, farklı proton."])}`,
      basit: `<p>Elektronu <b>eksi puan</b> gibi düşün. 1 eksi puanı atarsan hesabın <b>+1</b> olur (katyon). 1 eksi puan daha alırsan <b>−1</b> olur (anyon).</p>
<p>Ezber taktiği: “<b>KaTyon</b>” → <b>t</b> harfi + işaretine benzer: katyon pozitiftir. “<b>A</b>nyon” → elektron <b>a</b>lan, eksi.</p>`,
      maddeler: ["Katyon ve anyonu tanımladım", "Bir iyonun proton ve elektron sayısını buldum", "İyon dizilimi yazdım", "Neden soy gaz düzenine benzemek istediklerini anlattım", "İzoelektroniği örnekle tanımladım"],
      sorular: [
        S(1, "Pozitif yüklü iyona ne denir?", ["Katyon", "Anyon", "Nötron", "Orbital"], "Katyon: elektron vermiş."),
        K(1, "Elektron alarak oluşan negatif yüklü iyona ne denir?", ["anyon"], "Anyon."),
        S(2, "₁₂Mg²⁺ iyonunda kaç elektron vardır?", ["10", "12", "14", "2"], "12 − 2 = 10."),
        S(2, "₇N³⁻ iyonunun elektron dizilimi hangisidir?", ["1s² 2s² 2p⁶", "1s² 2s²", "1s² 2s² 2p³", "1s² 2s² 2p⁶ 3s²"], "7 + 3 = 10 elektron."),
        K(2, "₃Li⁺ iyonu hangi soy gazla izoelektroniktir?", ["he", "helyum"], "2 elektron: He."),
        S(3, "Hangi çift izoelektronik DEĞİLDİR?", ["₃Li⁺ – ₁₀Ne", "₉F⁻ – ₁₁Na⁺", "₁₆S²⁻ – ₁₅P³⁻", "₁₉K⁺ – ₂₀Ca²⁺"], "Li⁺ 2, Ne 10 elektronlu."),
        S(3, "K⁺ iyonundan ikinci elektronu koparmak neden çok zordur?", ["Soy gaz (argon) düzeni bozulacağı için", "Çekirdekte proton kalmadığı için", "K⁺ iyonunda elektron olmadığı için", "İyonun nötr olduğu için"], "K⁺ argon düzenindedir, kararlıdır."),
        S(3, "Kütle numarası 24 olan X²⁺ iyonunda 10 elektron vardır. Nötron sayısı kaçtır?", ["12", "14", "10", "22"], "Proton = 10 + 2 = 12; nötron = 24 − 12 = 12.")
      ],
      acik: [
        A("₁₂Mg atomunun iyon oluşturma sürecini dizilimlerle açıklayınız.", ["1s² 2s² 2p⁶ 3s²", "3s orbitalinden 2 elektron verir", "Mg²⁺: 1s² 2s² 2p⁶, katyon", "Neon soy gaz düzenine ulaşır"]),
        A("İzoelektronik tanecik ne demektir? İki örnek vererek ortak ve farklı yönlerini yazınız.", ["Elektron sayısı ve dizilimi aynı", "Proton sayısı farklı", "Uygun örnek çifti (Na⁺ ve Ne gibi)"])
      ],
      uret: n => uret("k8", [iyonSoru, iyonSoru, iyonSoru, izoSoru, ...ifade("İyonlar", ["Katyon oluşurken atom elektron verir.", "Anyon oluşurken atom elektron alır.", "İyon oluşurken proton sayısı değişmez.", "Atomlar iyon oluştururken en yakın soy gaz dizilimine benzer.", "İzoelektronik taneciklerin elektron sayıları aynıdır.", "İzoelektronik taneciklerin proton sayıları farklıdır.", "Alkali metaller 1+ yüklü iyon oluşturur."],
          [["Katyon oluşurken atom proton kazanır.", "Elektron verir; proton sayısı değişmez."], ["Anyon pozitif yüklüdür.", "Anyon negatiftir."], ["İzoelektronik taneciklerin proton sayıları aynıdır.", "Farklıdır."], ["2A grubu atomları genellikle 2− yüklü iyon oluşturur.", "2+ oluştururlar."], ["7A grubu atomları 1 elektron vererek kararlı olur.", "1 elektron alırlar."], ["Na⁺ iyonunun elektron sayısı 12'dir.", "10'dur."]])], n),
      kartlar: [["Pozitif yüklü iyon", "katyon", "t harfi artıya benzer"], ["Negatif yüklü iyon", "anyon"], ["Aynı elektron, farklı proton", "izoelektronik", "izo = eş"], ["6A atomunun iyon yükü", "eksi 2"], ["2A atomunun iyon yükü", "artı 2"], ["Na⁺ hangi soy gaz düzeninde?", "Ne"], ["Cl⁻ hangi soy gaz düzeninde?", "Ar"], ["Li⁺ hangi soy gaz düzeninde?", "He"], ["İyon oluşurken değişmeyen, elementin kimliği olan sayı", "proton sayısı"]]
    });
  }

  // ================= k9: Atom ve iyon yarıçapı =================
  {
    const R = { 1: 37, 2: 31, 3: 152, 4: 112, 5: 85, 6: 77, 7: 70, 8: 73, 9: 72, 10: 70, 11: 186, 12: 160, 13: 143, 14: 118, 15: 110, 16: 103, 17: 99, 18: 98, 19: 227, 20: 197 };
    // [atom no, sembol, yük, atom yarıçapı, iyon yarıçapı]
    const IR = [[3, "Li", "⁺", 152, 60], [4, "Be", "²⁺", 112, 31], [11, "Na", "⁺", 186, 95], [12, "Mg", "²⁺", 160, 65], [19, "K", "⁺", 227, 133], [20, "Ca", "²⁺", 197, 99], [9, "F", "⁻", 72, 136], [17, "Cl", "⁻", 99, 181], [35, "Br", "⁻", 114, 195], [53, "I", "⁻", 133, 220]];
    const top = (x, y, pm, c) => daire(x, y, Math.round(pm / 9), c);
    const egilim = svg(230, "3. periyotta ve 1A grubunda atom yarıçapı (pm)",
      [["Na", 186], ["Mg", 160], ["Al", 143], ["Si", 118], ["P", 110], ["Cl", 99]].map(([s, r], i) => top(28 + i * 52, 45, r, "r0") + yazi(28 + i * 52, 82, s) + yazi(28 + i * 52, 97, r, "kucuk")).join("") + ok(40, 108, 285, 108) + yazi(160, 124, "soldan sağa küçülür")
      + [["Li", 152, 60], ["Na", 186, 150], ["K", 227, 250]].map(([s, r, x]) => top(x, 168, r, "r2") + yazi(x, 172, s, "koyu") + yazi(x, 209, r, "kucuk")).join("") + yazi(160, 226, "grupta aşağı: Li → Na → K büyür"));
    const iyon = svg(150, "Katyon küçülür, anyon büyür (pm)",
      top(40, 60, 186, "r1") + top(120, 60, 95, "r3") + ok(65, 60, 105, 60) + yazi(40, 105, "Na 186") + yazi(120, 105, "Na⁺ 95")
      + top(200, 60, 99, "r2") + top(275, 60, 181, "h") + ok(215, 60, 250, 60) + yazi(200, 105, "Cl 99") + yazi(275, 105, "Cl⁻ 181") + yazi(80, 135, "e⁻ verdi: küçüldü") + yazi(240, 135, "e⁻ aldı: büyüdü"));
    // Kitap değerlerinin genel eğilime uyduğu diziler
    const DIZI = [[3, 4, 5, 6, 7], [11, 12, 13, 14, 15, 16, 17], [19, 20]].map(x => ["periyot", x]).concat([[3, 11, 19], [4, 12, 20], [5, 13], [6, 14], [7, 15], [8, 16], [9, 17], [1, 3, 11, 19]].map(x => ["grup", x]));
    const karsilastir = () => {
      const [tur, liste] = sec(DIZI);
      if (liste.length >= 3 && Math.random() < 0.5) {
        const uc = karis(liste).slice(0, 3).sort((a, b) => R[b] - R[a]), s = x => x.map(z => EL[z - 1][0]).join(" > ");
        const [a, b, c] = uc;
        return S(3, `${karis(uc).map(nAdi).join(", ")} atomlarının yarıçapları büyükten küçüğe nasıl sıralanır?`, [s(uc), s([c, b, a]), s([b, a, c]), s([a, c, b])], `Aynı ${tur === "grup" ? "grupta aşağı indikçe büyür" : "periyotta sağa gittikçe küçülür"}: ${s(uc)}.`);
      }
      const [a, b] = karis(liste).slice(0, 2), buyuk = R[a] > R[b] ? a : b, kucuk = buyuk === a ? b : a, cevap = Math.random() < 0.5;
      return S(2, `Hangisinin atom yarıçapı daha ${cevap ? "büyüktür" : "küçüktür"}: ${nAdi(a)} mi, ${nAdi(b)} mi?`, [nAdi(cevap ? buyuk : kucuk), nAdi(cevap ? kucuk : buyuk), "Yarıçapları eşittir", "İyon olmadan karşılaştırılamaz"], `Aynı ${tur === "grup" ? "gruptalar; aşağıdaki (çok kabuklu) büyük" : "periyottalar; sağdaki (çok protonlu) küçük"}: ${nAdi(buyuk)} > ${nAdi(kucuk)}.`);
    };
    const iyonKars = () => {
      const [, at, q, ra, ri] = sec(IR), iy = at + q, katyon = ri < ra;
      return sec([
        () => S(1, `${at} atomu ile ${iy} iyonundan hangisinin yarıçapı büyüktür?`, [katyon ? at : iy, katyon ? iy : at, "Eşittir", "Bilinemez"], katyon ? `Katyon elektron verdiği için küçülür (${ra} → ${ri} pm).` : `Anyon elektron aldığı için büyür (${ra} → ${ri} pm).`),
        () => K(2, `${at} atomu ${iy} iyonuna dönüşürken yarıçap artar mı, azalır mı?`, katyon ? ["azalır", "azalir", "küçülür"] : ["artar", "büyür"], katyon ? "Elektron verir: küçülür." : "Elektron alır: büyür.")
      ])();
    };
    const izo = () => {
      const grup = sec([[[7, -3], [8, -2], [9, -1], [10, 0], [11, 1], [12, 2], [13, 3]], [[15, -3], [16, -2], [17, -1], [18, 0], [19, 1], [20, 2]]]);
      const uc = karis(grup).slice(0, 3).sort((a, b) => a[0] - b[0]), ad = ([z, q]) => nAdi(z) + (q ? (Math.abs(q) > 1 ? ust(Math.abs(q)) : "") + (q > 0 ? "⁺" : "⁻") : "");
      const s = x => x.map(ad).join(" > "), [a, b, c] = uc, buyuk = Math.random() < 0.5;
      return sec([
        () => S(3, `Yarıçapları büyükten küçüğe sıralayınız: ${karis(uc).map(ad).join(", ")}`, [s(uc), s([c, b, a]), s([b, a, c]), s([a, c, b])], `İzoelektronikler: proton arttıkça çekim artar, yarıçap küçülür. ${s(uc)}.`),
        () => S(2, `İzoelektronik ${karis(uc).map(ad).join(", ")} taneciklerinden yarıçapı en ${buyuk ? "büyük" : "küçük"} olan hangisidir?`, [ad(buyuk ? a : c), ad(b), ad(buyuk ? c : a), "Hepsi eşittir"], `Proton sayısı en ${buyuk ? "az" : "çok"} olan: ${ad(buyuk ? a : c)}.`)
      ])();
    };
    konular.push({
      id: "k9", ad: "Atom ve İyon Yarıçapı", sayfa: "78-80",
      anlatim: `
<h3>Atom yarıçapı</h3>
<p>Çekirdek ile en dış kabuk arasındaki uzaklıktır. Orbitallerin <b>kesin sınırı olmadığı</b> için tek bir atomun yarıçapı tam ölçülemez. Bunun yerine temas hâlindeki ya da bağ yapmış iki atomun <b>çekirdekleri arasındaki uzaklık</b> ölçülerek yarıçap hesaplanır. Birim: <b>pikometre</b> (1 pm = 10⁻¹² m).</p>
<h3>Periyodik eğilim</h3>
${egilim}
<ul><li><b>Grupta yukarıdan aşağı:</b> enerji düzeyi (kabuk) sayısı artar → yarıçap <b>büyür</b>.</li>
<li><b>Periyotta soldan sağa:</b> kabuk sayısı aynı, proton artar → çekirdek elektronları daha güçlü çeker → yarıçap genellikle <b>küçülür</b>. (Kitaptaki tabloda O 73 pm, N 70 pm gibi küçük sapmalar da var.)</li></ul>
<p>Kitaptaki değerlerden: H 37, Li 152, Na 186, K 227 pm. Büyük atomlar tablonun <b>sol altında</b>, küçükler <b>sağ üstündedir</b>.</p>
<p><b>Örnek:</b> ₁₂Mg, ₂₀Ca, ₁₅P. Ca 4. periyot; Mg ve P 3. periyot, Mg solda. Sonuç: <b>Ca &gt; Mg &gt; P</b>.</p>
<h3>İyon yarıçapı</h3>
${iyon}
<ul><li><b>Katyon</b> atomundan <b>küçüktür</b>: elektron azalır (çoğu kez bir kabuk boşalır), aynı protonlar kalan elektronları daha güçlü çeker.</li>
<li><b>Anyon</b> atomundan <b>büyüktür</b>: elektron artar, elektron–elektron itmesi artar, proton sayısı aynı kalır.</li></ul>
<table><tr><th>Atom → iyon</th><th>pm</th></tr>${IR.map(([, s, q, a, i]) => `<tr><td>${s} → ${s}${q}</td><td>${a} → ${i}</td></tr>`).join("")}</table>
<h3>İzoelektroniklerde</h3>
${hatirla("izoelektronik", "Elektron sayısı ve dizilimi aynı, proton sayısı farklı tanecikler.")}
<p><b>Proton sayısı büyük olanın yarıçapı küçüktür.</b> Örnek (10 elektron): F⁻ (9p, 136 pm) &gt; Na⁺ (11p, 95 pm) &gt; Mg²⁺ (12p, 65 pm).</p>
${karistirma(["Periyotta sağa giderken elektron artıyor diye atom büyümez; <b>küçülür</b>.", "Katyon küçük, anyon büyük.", "İzoelektronikte elektron aynı; kararı <b>proton</b> verir."])}
${ozet(["Aşağı → büyür, sağa → küçülür.", "Katyon &lt; atom &lt; anyon.", "İzoelektronik: proton çoksa küçük."])}`,
      basit: `<p>Çekirdek bir <b>mıknatıs</b>, elektronlar ona tutunan ataşlar. Kat (kabuk) eklersen top büyür. Kat aynı kalıp mıknatıs güçlenirse ataşlar sıkışır, top küçülür.</p>
<p>Ezber taktiği: “<b>Sola ve aşağıya gidersen şişmanlarsın.</b>” İyonlar için: “<b>Veren zayıflar, alan kilo alır.</b>”</p>`,
      maddeler: ["Atom yarıçapının nasıl bulunduğunu söyledim", "Grupta ve periyotta değişimi nedeniyle açıkladım", "Katyon ve anyonun yarıçapını karşılaştırdım", "İzoelektronikleri proton sayısına göre sıraladım"],
      sorular: [
        S(1, "Bir grupta yukarıdan aşağıya inildikçe atom yarıçapı nasıl değişir?", ["Artar", "Azalır", "Değişmez", "Sıfır olur"], "Kabuk sayısı artar."),
        S(1, "Bir atom katyon olunca yarıçapı nasıl değişir?", ["Küçülür", "Büyür", "Değişmez", "İki katına çıkar"], "Elektron verir."),
        K(1, "Atom yarıçapı genellikle hangi uzunluk birimiyle verilir? (kısaltma ya da adı)", ["pm", "pikometre"], "Pikometre."),
        S(2, "Hangisinin atom yarıçapı en büyüktür?", ["₁₉K", "₁₁Na", "₃Li", "₁H"], "Aynı grupta en altta."),
        S(2, "Aşağıdaki 3. periyot atomlarından yarıçapı en küçük olan hangisidir?", ["₁₇Cl", "₁₁Na", "₁₃Al", "₁₄Si"], "Sağa gittikçe küçülür (Cl 99 pm)."),
        S(2, "Cl⁻ iyonunun yarıçapının Cl atomundan büyük olmasının nedeni nedir?", ["Elektron sayısı artınca itme artar", "Proton sayısı azalır", "Nötron sayısı artar", "Çekirdek büyür"], "Proton aynı, elektron fazla."),
        S(3, "₁₀Ne, ₉F⁻, ₁₂Mg²⁺ için doğru büyüklük sırası hangisidir?", ["F⁻ > Ne > Mg²⁺", "Mg²⁺ > Ne > F⁻", "Ne > F⁻ > Mg²⁺", "F⁻ > Mg²⁺ > Ne"], "Proton: 9 < 10 < 12."),
        S(3, "Atom yarıçapının tam ölçülememesinin nedeni nedir?", ["Orbitallerin belirli bir sınırının olmaması", "Atomun çekirdeğinin olmaması", "Elektronların yüksüz olması", "Atomların küp biçiminde olması"], "Elektron bulutunun keskin sınırı yoktur.")
      ],
      acik: [
        A("Periyodik tabloda soldan sağa gidildikçe atom yarıçapının neden azaldığını açıklayınız.", ["Enerji düzeyi sayısı aynı kalır", "Proton sayısı (çekirdek yükü) artar", "Elektronlar daha güçlü çekilir"]),
        A("Na⁺, F⁻ ve Mg²⁺ izoelektroniktir. Yarıçaplarını sıralayıp nedenini açıklayınız.", ["F⁻ > Na⁺ > Mg²⁺", "Elektron sayıları aynı (10)", "Proton sayısı arttıkça çekim artar, yarıçap küçülür"])
      ],
      uret: n => uret("k9", [karsilastir, karsilastir, iyonKars, izo, ...ifade("Yarıçap", ["Aynı grupta aşağı indikçe atom yarıçapı artar.", "Aynı periyotta sağa gidildikçe atom yarıçapı genellikle azalır.", "Katyonun yarıçapı kendi atomundan küçüktür.", "Anyonun yarıçapı kendi atomundan büyüktür.", "İzoelektronik taneciklerde proton sayısı büyük olan daha küçüktür.", "Atom yarıçapı, iki atomun çekirdekleri arasındaki uzaklıktan hesaplanır."],
          [["Periyotta sağa gidildikçe kabuk sayısı artar.", "Kabuk sayısı aynı kalır."], ["Katyon, atomundan büyüktür.", "Küçüktür."], ["Anyon oluşurken çekirdek yükü artar.", "Proton sayısı değişmez."], ["İzoelektronik taneciklerin yarıçapları eşittir.", "Proton sayısı farklı olduğundan farklıdır."], ["Tek bir atomun yarıçapı cetvelle kesin ölçülebilir.", "Kesin ölçülemez."], ["Grupta aşağı indikçe atom küçülür.", "Büyür."]])], n),
      kartlar: [["Grupta aşağı inildikçe yarıçap", "artar", "kat ekleniyor"], ["Periyotta sağa gidildikçe yarıçap", "azalır", "mıknatıs güçleniyor"], ["Atomundan küçük olan iyon", "katyon"], ["Atomundan büyük olan iyon", "anyon"], ["1 pm kaç metre? (10 üzeri kaç)", "10 üzeri eksi 12"], ["İzoelektronikte en küçük yarıçap kimindir?", "protonu en çok olanın"]]
    });
  }

  // ================= k10: İyonlaşma enerjisi ve elektronegatiflik =================
  {
    const IE = { 3: 520, 4: 900, 5: 800, 6: 1086, 7: 1402, 8: 1314, 9: 1681, 10: 2080, 11: 496, 12: 738, 13: 577, 14: 786, 15: 1012, 16: 1000, 17: 1255, 18: 1520, 19: 419, 20: 590 };
    const EN = { 1: 2.20, 3: 0.98, 4: 1.57, 5: 2.04, 6: 2.55, 7: 3.04, 8: 3.44, 9: 4.00, 11: 0.93, 12: 1.31, 13: 1.61, 14: 1.90, 15: 2.19, 16: 2.58, 17: 3.16, 19: 0.82, 20: 1.00 };
    // [ardışık iyonlaşma enerjileri, A grubu numarası]
    const ARD = [[[520, 7298, 11815], 1], [[900, 1757, 14849, 21006], 2], [[800, 2427, 3660, 25026], 3], [[496, 4562, 6912, 9544], 1], [[738, 1451, 7733, 10540], 2], [[577, 1817, 2745, 11578], 3]];
    const sayi = x => x.toFixed(2).replace(".", ",");
    const grafik = svg(196, "2. periyotta 1. iyonlaşma enerjisi (kJ/mol)",
      cizgi(24, 170, 312, 170) + cizgi(24, 170, 24, 10)
      + [3, 4, 5, 6, 7, 8, 9, 10].map((z, i, d) => { const x = 46 + i * 36, y = 170 - IE[z] / 14; return (i ? cizgi(x - 36, 170 - IE[d[i - 1]] / 14, x, y) : "") + daire(x, y, 5, z === 4 || z === 7 ? "o" : "uc") + yazi(x - 4, y - 10, IE[z], "kucuk") + yazi(x, 188, EL[z - 1][0]); }).join(""));
    const oklar = svg(176, "Tabloda eğilim okları",
      `<rect x="70" y="40" width="180" height="90" class="zar"/>` + ok(80, 28, 240, 28) + yazi(160, 18, "İE ve elektronegatiflik artar") + ok(266, 130, 266, 44) + yazi(292, 92, "artar") + ok(56, 44, 56, 130) + yazi(28, 84, "yarıçap") + yazi(28, 100, "artar") + yazi(224, 58, "F: 4,0") + yazi(112, 120, "K: 0,82", "kucuk") + ok(240, 148, 80, 148) + yazi(160, 166, "yarıçap artar"));
    const enSoru = () => {
      const liste = sec([[3, 4, 5, 6, 7, 8, 9], [11, 12, 13, 14, 15, 16, 17], [19, 20], [3, 11, 19], [4, 12, 20], [9, 17], [8, 16], [7, 15], [6, 14], [5, 13]]);
      const [a, b] = karis(liste).slice(0, 2), y = EN[a] > EN[b] ? a : b, d = y === a ? b : a, sor = Math.random() < 0.5;
      return S(2, `Elektronegatifliği daha ${sor ? "yüksek" : "düşük"} olan hangisidir: ${nAdi(a)} mi, ${nAdi(b)} mi?`, [nAdi(sor ? y : d), nAdi(sor ? d : y), "İkisi eşittir", "İkisinin de değeri yoktur"], `${EL[y - 1][0]} = ${sayi(EN[y])}, ${EL[d - 1][0]} = ${sayi(EN[d])}. Sağa ve yukarı gittikçe artar.`);
    };
    const ieSoru = () => {
      const liste = sec([[3, 4, 5, 6, 7, 8, 9, 10], [11, 12, 13, 14, 15, 16, 17, 18], [3, 11, 19], [4, 12, 20], [10, 18]]);
      const [a, b] = karis(liste).slice(0, 2), y = IE[a] > IE[b] ? a : b, d = y === a ? b : a;
      return S(3, `1. iyonlaşma enerjisi daha büyük olan hangisidir: ${nAdi(a)} mi, ${nAdi(b)} mi?`, [nAdi(y), nAdi(d), "İkisi eşittir", "Karşılaştırmak için kütle numarası gerekir"], `${EL[y - 1][0]}: ${IE[y]}, ${EL[d - 1][0]}: ${IE[d]} kJ/mol. (2A>3A ve 5A>6A istisnasını unutma.)`);
    };
    const ardSoru = () => {
      const [d, g] = sec(ARD);
      return sec([
        () => S(3, `Bir elementin ardışık iyonlaşma enerjileri (kJ/mol): ${d.join(" · ")}. Hangi A grubundadır?`, [g + "A", ...karis(["1A", "2A", "3A", "4A", "5A"].filter(x => x !== g + "A")).slice(0, 3)], `${g}. ile ${g + 1}. değer arasında büyük sıçrama var: ${g} valans elektronu → ${g}A.`),
        () => sayiS(2, `İyonlaşma enerjileri ${d.join(" · ")} (kJ/mol) olan atomun valans elektron sayısı kaçtır?`, g, [1, 2, 3, 4], `${d[g - 1]} → ${d[g]} arasında çok büyük artış var; öncesinde ${g} elektron koptu.`)
      ])();
    };
    konular.push({
      id: "k10", ad: "İyonlaşma Enerjisi ve Elektronegatiflik", sayfa: "80-87",
      anlatim: `
<h3>İyonlaşma enerjisi (İE)</h3>
<p><b>Gaz hâlindeki nötr bir atomdan elektron koparıp pozitif iyon oluşturmak için gereken enerji.</b> Enerji alındığı için olay <b>endotermiktir (ısı alan)</b>.</p>
<p style="text-align:center">X(g) + İE₁ → X⁺(g) + e⁻<br>X⁺(g) + İE₂ → X²⁺(g) + e⁻</p>
<p>Bir atomun elektron sayısı kadar iyonlaşma enerjisi vardır. Hep <b>İE₁ &lt; İE₂ &lt; İE₃ …</b> Çünkü elektron azaldıkça kalanlar çekirdeğe daha sıkı bağlanır.</p>
<h3>Periyodik eğilim</h3>
${hatirla("atom yarıçapı", "Grupta aşağı indikçe büyür, periyotta sağa gittikçe genellikle küçülür.")}
<ul><li><b>Grupta aşağı:</b> yarıçap büyür, son elektron uzaklaşır → kopması kolay → İE <b>azalır</b>.</li><li><b>Periyotta sağa:</b> yarıçap küçülür → İE genellikle <b>artar</b>.</li></ul>
<p><b>İki istisna:</b> 2A &gt; 3A ve 5A &gt; 6A; çünkü 2A (s² tam dolu) ve 5A (p³ yarı dolu) daha kararlıdır.</p>
<p style="text-align:center"><b>1A &lt; 3A &lt; 2A &lt; 4A &lt; 6A &lt; 5A &lt; 7A &lt; 8A</b></p>
${grafik}
${hatirla("küresel simetri", "Valans orbitalleri tam ya da yarı dolu olan atom daha kararlıdır; elektron koparmak zorlaşır. Be (2s²) ve N (2p³) buna örnektir.")}
<h3>Ardışık İE'den grup bulma</h3>
<table><tr><th></th><th>İE₁</th><th>İE₂</th><th>İE₃</th><th>İE₄</th></tr>
<tr><th>Na</th><td>496</td><td><b>4562</b></td><td>6912</td><td>9544</td></tr><tr><th>Mg</th><td>738</td><td>1451</td><td><b>7733</b></td><td>10540</td></tr><tr><th>Al</th><td>577</td><td>1817</td><td>2745</td><td><b>11578</b></td></tr></table>
<p><b>Büyük sıçramadan önceki</b> elektron sayısı = valans elektron sayısı. Na'da sıçrama 1'den sonra → 1A. Mg'de 2'den sonra → 2A. Al'de 3'ten sonra → 3A. Sıçrama, soy gaz düzeninden elektron koparmaya başladığını gösterir.</p>
<h3>Elektronegatiflik</h3>
<p><b>Kimyasal bağ yapmış bir atomun bağ elektronlarını kendine çekme gücü.</b> Halat çekme yarışı gibi düşün. <b>Pauling</b> flora <b>4,0</b> vererek diğerlerini 0–4 arasında hesapladı.</p>
<ul><li>Sağa gidildikçe <b>artar</b>, aşağı inildikçe <b>azalır</b> (küçük atomda çekirdek bağ elektronlarına daha yakındır).</li><li><b>En yüksek: F (4,0).</b> Ametallerde yüksek, metallerde düşüktür.</li><li>Soy gazlar bağ yapmadığı için değer verilmez.</li><li>Bağ ve molekül polarlığını tahmin etmeye yarar.</li></ul>
<table><tr><th>H</th><td>2,20</td><th>Li</th><td>0,98</td></tr><tr><th>C</th><td>2,55</td><th>N</th><td>3,04</td></tr><tr><th>O</th><td>3,44</td><th>F</th><td>4,00</td></tr><tr><th>Na</th><td>0,93</td><th>Cl</th><td>3,16</td></tr></table>
${oklar}
<p><b>Örnek:</b> H–F bağında elektronları F, H–Cl'de Cl, F–Cl'de F daha çok çeker → <b>F &gt; Cl &gt; H</b>.</p>
<h3>PES grafiği (tema sonu soruları)</h3>
<p><b>Fotoelektron spektroskopisi (PES)</b> grafiğinde her tepe bir alt düzeyi gösterir. Tepenin <b>yüksekliği elektron sayısıdır</b>, yeri ise elektronu <b>koparma enerjisidir</b>. En az enerjiyle kopanlar valans elektronlarıdır. Örnek Li: büyük enerjide 2 elektronluk 1s tepesi, küçük enerjide 1 elektronluk 2s tepesi.</p>
${karistirma(["İE: elektron <b>koparma</b> enerjisi. Elektronegatiflik: bağ elektronunu <b>çekme</b> gücü.", "İE istisnası: Be &gt; B, N &gt; O, Mg &gt; Al, P &gt; S.", "Na'nın İE₂'si çok büyük; Mg'ninki değil. Sıçramanın yeri grubu söyler.", "Elektronegatifliği en yüksek F'dur; 1. İE'si en yüksek olan ise helyumdur."])}
${ozet(["İE: gaz atomdan e⁻ koparma; endotermik.", "Sağa artar, aşağı azalır; 2A&gt;3A, 5A&gt;6A.", "Büyük sıçrama → valans elektron sayısı.", "Elektronegatiflik: F = 4,0; soy gazda yok."])}`,
      basit: `<p><b>İyonlaşma enerjisi:</b> köpeğin ağzından topu almak için harcadığın güç. Köpek topu sıkı tutuyorsa daha çok güç gerekir.</p>
<p><b>Elektronegatiflik:</b> iki köpek aynı ipi çekiyor; hangisi daha güçlü çekiyor?</p>
<p>Ezber taktiği: İE sırası için grup numaralarını “<b>1-3-2-4-6-5-7-8</b>” diye telefon numarası gibi tekrarla. Elektronegatiflik için “<b>FON</b>”: en güçlü üçü F &gt; O &gt; N.</p>`,
      maddeler: ["İyonlaşma enerjisini tanımladım (gaz, nötr atom)", "Periyot ve gruptaki eğilimi nedeniyle açıkladım", "2A–3A ve 5A–6A istisnasını anlattım", "Ardışık İE'den grup buldum", "Elektronegatifliği tanımlayıp eğilimini söyledim"],
      sorular: [
        S(1, "Elektronegatifliği en yüksek element hangisidir?", ["Flor", "Oksijen", "Klor", "Sodyum"], "Pauling'de F = 4,0."),
        K(1, "Gaz hâlindeki nötr atomdan bir elektron koparmak için gereken enerjiye ne denir?", ["1 iyonlaşma enerjisi", "iyonlaşma enerjisi", "birinci iyonlaşma enerjisi"], "1. iyonlaşma enerjisi."),
        S(1, "Bağ elektronlarını kendine çekme gücüne ne denir?", ["Elektronegatiflik", "İyonlaşma enerjisi", "Atom yarıçapı", "Küresel simetri"], "Elektronegatiflik."),
        S(2, "İyonlaşma olayı enerji bakımından nasıldır?", ["Endotermik (ısı alan)", "Ekzotermik (ısı veren)", "Enerji değişimi yok", "Bazen ısı veren bazen değişmez"], "Elektron koparmak için enerji verilir."),
        S(2, "Hangisinin 1. iyonlaşma enerjisi daha büyüktür?", ["₄Be", "₅B", "₃Li", "₁₁Na"], "Be (900) > B (800): 2s² tam dolu."),
        S(3, "İyonlaşma enerjileri 738 · 1451 · 7733 · 10540 kJ/mol olan element hangi gruptadır?", ["2A", "1A", "3A", "4A"], "Büyük sıçrama 2'den sonra."),
        S(3, "3. periyot için doğru İE₁ sıralaması hangisidir?", ["Na < Al < Mg < Si", "Na < Mg < Al < Si", "Si < Al < Mg < Na", "Al < Na < Si < Mg"], "1A < 3A < 2A < 4A."),
        S(2, "Hangi grubun elektronegatiflik değeri verilmez?", ["Soy gazlar", "Halojenler", "Alkali metaller", "Toprak alkali metaller"], "Bağ yapmadıkları için.")
      ],
      acik: [
        A("2A grubu elementlerinin 1. iyonlaşma enerjisinin 3A grubundakilerden büyük olmasının nedenini açıklayınız.", ["2A'nın dizilimi ns² ile biter, tam dolu", "Küresel simetri ve kararlılık", "3A'da tek p elektronu daha kolay kopar"]),
        A("Elektronegatifliğin periyot ve gruptaki değişimini nedenleriyle açıklayınız.", ["Sağa gidildikçe artar: çekirdek yükü artar, yarıçap küçülür", "Aşağı inildikçe azalır: bağ elektronları çekirdekten uzaklaşır", "Soy gazlar için değer yok"]),
        A("X atomunda İE₁ = 577, İE₂ = 1817, İE₃ = 2745, İE₄ = 11578 kJ/mol. Valans elektron sayısını ve oluşturacağı iyonu bulunuz.", ["3. ile 4. değer arasında büyük sıçrama", "3 valans elektronu, 3A grubu", "X³⁺ katyonu oluşturur"])
      ],
      uret: n => uret("k10", [enSoru, ieSoru, ieSoru, ardSoru, ...ifade("İyonlaşma ve elektronegatiflik", ["İyonlaşma olayı endotermiktir.", "Aynı atomda İE₂, İE₁'den büyüktür.", "Grupta aşağı inildikçe iyonlaşma enerjisi azalır.", "Periyotta sağa gidildikçe iyonlaşma enerjisi genellikle artar.", "Azotun İE₁ değeri oksijeninkinden büyüktür.", "Flor elektronegatifliği en yüksek elementtir.", "Elektronegatiflik grupta aşağı inildikçe azalır.", "Soy gazlara elektronegatiflik değeri verilmez."],
          [["İyonlaşma enerjisi sıvı hâldeki atom için tanımlanır.", "Gaz hâlindeki atom için tanımlanır."], ["İkinci elektronu koparmak birinciden kolaydır.", "Daha zordur."], ["Borun İE₁ değeri berilyumunkinden büyüktür.", "Be daha büyüktür."], ["Metallerin elektronegatifliği ametallerden yüksektir.", "Ametallerinki yüksektir."], ["Neon elektronegatifliği en yüksek elementtir.", "Soy gaza değer verilmez; en yüksek flor."], ["İyonlaşma sırasında ısı açığa çıkar.", "Enerji alınır."]])], n),
      kartlar: [["Gaz atomdan e⁻ koparma enerjisi", "iyonlaşma enerjisi"], ["Bağ elektronunu çekme gücü", "elektronegatiflik"], ["En elektronegatif element", "flor"], ["Flora 4,0 değerini veren", "Pauling"], ["İyonlaşma ısı alan mı, veren mi?", "ısı alan", "koparmak emek ister"], ["İE: 2A mı 3A mı büyük?", "2A", "s² tam dolu"], ["İE: 5A mı 6A mı büyük?", "5A", "p³ yarı dolu"], ["Grupta aşağı inildikçe İE", "azalır"], ["Büyük İE sıçraması neyi gösterir?", "valans elektron sayısı"]]
    });
  }

  window.DERSLER.push({ id: "kimya", ad: "Kimya", uniteler: [{ id: "kim-t1", ad: "1. Tema: Etkileşim", konular }] });
})();
