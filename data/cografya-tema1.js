// Coğrafya 9 · 1. Tema: Coğrafyanın Doğası
// Konu sırası ve bilgiler MEB 9. Sınıf Coğrafya Ders Kitabı (Türkiye Yüzyılı Maarif Modeli), 1. ünite, s. 12-31.
// Anlatım, şekiller ve sorular kitaptan kopyalanmadan yeniden yazıldı.
// Kitabın "araştırın" diye bıraktığı bilim insanı bilgileri genel, yerleşik bilgilerle tamamlandı ve "ek bilgi" diye belirtildi.
(function () {
  const { sec, karis, tam, S, K, A, uret, svg, yazi, kutu, cizgi, daire, ok, dikeyAkis, hatirla, karistirma, ozet } = window.ORTAK;

  // ---- küçük yardımcılar ----
  const uc = d => karis(d).slice(0, 3);
  const vir = n => String(n).replace(".", ",");                         // ondalık virgül
  const bin = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");     // binlik nokta
  const sayiK = (z, s, n, cozum) => K(z, s, [...new Set([vir(n), bin(n)])], cozum);
  const dik = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" class="${c}"/>`;
  // bankadan: doğru grup + yanlış gruptan üç çeldirici
  const hangisi = (z, soru, dogrular, yanlislar, cozum) => { const d = sec(dogrular); return S(z, soru, [d, ...uc(yanlislar)], cozum(d)); };
  // bankadan: [ipucu, karşılık] eşleştirmesi (çeldiriciler diğer karşılıklar)
  const eslestir = (z, banka, soru, cozum) => { const [a, b] = sec(banka); return S(z, soru(a), [b, ...uc([...new Set(banka.map(x => x[1]))].filter(x => x !== b))], cozum(a, b)); };
  // "Hangi eşleştirme doğrudur / yanlıştır?"
  const ciftSoru = (z, banka, dogruMu, ad) => {
    const degerler = [...new Set(banka.map(x => x[1]))];
    const secilen = karis(banka).slice(0, 4);
    const boz = ([a, b]) => `${a} → ${sec(degerler.filter(v => v !== b))}`;
    const cift = ([a, b]) => `${a} → ${b}`;
    const hedef = secilen[0];
    const siklar = dogruMu ? [cift(hedef), ...secilen.slice(1).map(boz)] : [boz(hedef), ...secilen.slice(1).map(cift)];
    return S(z, `${ad}: Aşağıdaki eşleştirmelerden hangisi ${dogruMu ? "doğrudur" : "yanlıştır"}?`, siklar,
      dogruMu ? `Doğru eşleştirme: ${cift(hedef)}.` : `${hedef[0]} için doğrusu: ${cift(hedef)}.`);
  };

  // =====================================================================
  // Şekiller
  // =====================================================================
  const sekilKureler = svg(236, "Doğal ortamı oluşturan beş küre birbiriyle etkileşim hâlindedir",
    cizgi(160, 118, 70, 36) + cizgi(160, 118, 250, 36) + cizgi(160, 118, 70, 200) + cizgi(160, 118, 250, 200) + cizgi(160, 118, 160, 210) +
    kutu(10, 10, 126, 40, "", "r0") + yazi(73, 28, "Hava küre", "koyu") + yazi(73, 43, "(atmosfer)", "koyu kucuk") +
    kutu(184, 10, 126, 40, "", "h") + yazi(247, 28, "Su küre", "koyu") + yazi(247, 43, "(hidrosfer)", "koyu kucuk") +
    kutu(6, 164, 100, 40, "", "r1") + yazi(56, 182, "Taş küre", "koyu") + yazi(56, 197, "(litosfer)", "koyu kucuk") +
    kutu(214, 164, 100, 40, "", "kt") + yazi(264, 182, "Buz küre", "koyu") + yazi(264, 197, "(kriyosfer)", "koyu kucuk") +
    kutu(110, 188, 100, 44, "", "r2") + yazi(160, 207, "Yaşam küre", "koyu") + yazi(160, 222, "(biyosfer)", "koyu kucuk") +
    kutu(100, 98, 120, 40, "DOĞAL ORTAM", "r3"));

  const sekilOrtam = svg(172, "Doğal ortam ile beşerî ortam birlikte coğrafi ortamı oluşturur",
    kutu(8, 8, 136, 40, "Doğal ortam", "r2") + yazi(76, 66, "dağ, akarsu, toprak", "kucuk") +
    kutu(176, 8, 136, 40, "Beşerî ortam", "r1") + yazi(244, 66, "şehir, yol, baraj", "kucuk") +
    yazi(160, 33, "+") + ok(76, 76, 130, 118) + ok(244, 76, 190, 118) +
    kutu(60, 122, 200, 44, "COĞRAFİ ORTAM", "r0"));

  const sekilBolum = svg(250, "Coğrafyanın iki ana bölümü ve fiziki coğrafyanın dalları",
    kutu(100, 6, 120, 32, "COĞRAFYA", "r3") + ok(130, 38, 80, 60) + ok(190, 38, 240, 60) +
    kutu(20, 62, 120, 32, "Fiziki", "r2") + kutu(180, 62, 120, 32, "Beşerî", "r1") +
    cizgi(30, 94, 30, 228) +
    ["Jeomorfoloji", "Klimatoloji", "Hidrografya", "Biyocoğrafya", "Toprak coğrafyası"].map((t, i) =>
      cizgi(30, 116 + i * 28, 48, 116 + i * 28) + kutu(48, 104 + i * 28, 140, 24, t, "r2")).join("") +
    yazi(250, 130, "insan ve", "kucuk") + yazi(250, 144, "faaliyetleri", "kucuk"));

  const sekilFiziki = svg(200, "Aynı manzarada her dal başka bir şeye bakar",
    `<polygon points="10,150 80,50 150,150" class="r1"/><polygon points="60,79 80,50 100,79" class="kt"/>` +
    dik(150, 150, 160, 30, "h") + dik(10, 150, 140, 30, "r2") + daire(235, 45, 18, "kt") + daire(255, 48, 14, "kt") +
    yazi(80, 120, "yer şekli", "koyu") + yazi(80, 134, "Jeomorfoloji", "koyu kucuk") +
    yazi(248, 80, "hava, iklim") + yazi(248, 94, "Klimatoloji", "kucuk") +
    yazi(230, 165, "su: Hidrografya", "koyu kucuk") + yazi(80, 165, "toprak: Toprak coğ.", "koyu kucuk") +
    yazi(185, 128, "canlılar") + yazi(185, 142, "Biyocoğrafya", "kucuk"));

  const sekilBeseri = svg(236, "Beşerî coğrafyanın altı dalı",
    [[0, 0, "Nüfus", "r0"], [1, 0, "Yerleşme", "r1"], [0, 1, "Siyasi", "r2"], [1, 1, "Sosyal", "r3"], [0, 2, "Kültürel", "h"], [1, 2, "Ekonomik", "kt"]]
      .map(([sut, sat, t, c], i) => { const x = sut ? 184 : 8, y = 8 + sat * 80;
        return kutu(x, y, 128, 46, "", c) + yazi(x + 64, y + 20, t, "koyu") + yazi(x + 64, y + 37, ["sayı, göç", "köy, şehir, ev", "devlet, sınır", "eşitsizlik, kimlik", "dil, din, yemek", "tarım, sanayi"][i], "koyu kucuk"); }).join("") +
    cizgi(136, 31, 184, 31) + cizgi(136, 111, 184, 111) + cizgi(136, 191, 184, 191) + cizgi(160, 31, 160, 224) + yazi(160, 234, "BEŞERÎ COĞRAFYA", "kucuk"));

  const sekilSorular = svg(206, "Coğrafyacı bir olaya bakarken bu soruları sorar",
    kutu(105, 84, 110, 36, "Olay / yer", "r3") +
    [[8, 8, "Ne?", "r0"], [212, 8, "Nerede?", "r1"], [8, 84, "Ne zaman?", "r2"], [222, 84, "Neden orada?", "h"], [8, 164, "Neden önemli?", "kt"], [212, 164, "Nasıl ilişkili?", "r0"]]
      .map(([x, y, t, c]) => kutu(x, y, x === 222 ? 92 : 100, 34, t, c)).join("") +
    ok(130, 84, 90, 44) + ok(190, 84, 230, 44) + ok(105, 102, 110, 102) + ok(215, 102, 222, 102) + ok(130, 120, 90, 162) + ok(190, 120, 230, 162));

  const sekilSel = dikeyAkis("Bozkurt selinde üst üste eklenen etkenler", [
    "Çok fazla yağış", "Dere yatağı daraltılmış", "Evler vadi tabanında", "Tomruklar suyu tıkadı", "Alçak köprüler", "Can ve mal kaybı"]);

  const sekilYagis = svg(190, "Bozkurt'ta yağış (mm): 3 günde yağan, ağustos ortalamasının çok üstünde",
    cizgi(20, 150, 300, 150) +
    [[50, 31.5, "r0", "Ağustos ort.", "(son 5 yıl)"], [140, 420.6, "o", "10-12 Ağu.", "2021"], [230, 773.7, "kt", "Yıllık", "ortalama"]]
      .map(([x, v, c, a, b]) => { const h = Math.round(v / 773.7 * 125); return dik(x, 150 - h, 50, h, c) + yazi(x + 25, 144 - h, vir(v)) + yazi(x + 25, 166, a, "kucuk") + yazi(x + 25, 180, b, "kucuk"); }).join(""));

  const sekilCaglar = svg(250, "Coğrafyanın gelişimi: her çağın öne çıkan özelliği",
    cizgi(30, 16, 30, 232) +
    [["Eski Çağ", "tasvir ve harita", "r0"], ["Orta Çağ", "yollar, Müslüman bilginler", "r1"], ["Yeni Çağ", "denizciler, keşifler", "r2"], ["Yakın Çağ", "neden-sonuç, yöntem", "r3"], ["Bugün", "sistemli, çok dallı bilim", "h"]]
      .map(([c, t, r], i) => { const y = 6 + i * 50; return daire(30, y + 20, 7, "uc") + kutu(50, y, 260, 40, "", r) + yazi(180, y + 17, c, "koyu") + yazi(180, y + 32, t, "koyu kucuk"); }).join(""));

  const sekilKelime = svg(96, "Coğrafya sözcüğü Eski Yunancadan gelir",
    kutu(14, 8, 110, 34, "geo = yer", "r1") + kutu(160, 8, 150, 34, "graphein = tasvir", "r2") + yazi(142, 30, "+") +
    ok(70, 44, 130, 62) + ok(234, 44, 190, 62) + kutu(70, 62, 180, 30, "coğrafya: yeri anlatma", "r0"));

  // =====================================================================
  // c1 · Coğrafyanın konusu: doğal, beşerî ve coğrafi ortam
  // =====================================================================
  const KURE_BANKA = [["Kayaçlar", "taş küre (litosfer)"], ["Yer şekilleri", "taş küre (litosfer)"], ["Topraklar", "taş küre (litosfer)"], ["Atmosferdeki gazlar", "hava küre (atmosfer)"],
    ["Denizler", "su küre (hidrosfer)"], ["Göller", "su küre (hidrosfer)"], ["Akarsular", "su küre (hidrosfer)"], ["Yer altı suları", "su küre (hidrosfer)"],
    ["Buzullar", "buz küre (kriyosfer)"], ["Donmuş topraklar", "buz küre (kriyosfer)"], ["Sürekli karla kaplı alanlar", "buz küre (kriyosfer)"],
    ["Canlıların yaşamını sürdürdüğü alanlar", "yaşam küre (biyosfer)"]];
  const DOGAL = ["Dağ", "Akarsu", "Buzul", "Volkan", "Ova", "Delta", "Peribacası", "Göktaşı krateri", "Mağara", "Vadi", "Okyanus", "Kayaç"];
  const BESERI = ["Baraj", "Köprü", "Tünel", "Fabrika", "Kara yolu", "Liman", "Havaalanı", "Şehir", "Köy", "Panama Kanalı", "Denizi doldurarak yapılan ada", "Teraslı pirinç tarlası"];

  const c1 = {
    id: "c1", ad: "Coğrafyanın Konusu: Coğrafi Ortam", sayfa: "15-16",
    anlatim: `
<p>Coğrafya, <b>insan ile doğanın birbirini nasıl etkilediğini</b> inceleyen bilimdir. Bunu anlamak için önce “ortam” kavramlarını iyi bilmelisin.</p>
<h3>Doğal ortam</h3>
<p>İnsanın etkisi olmayan, insanın ve insana ait şeylerin dışında kalan yere <b>doğal ortam</b> denir. Bir dağın kendisi, bir buzul, bir okyanus doğal ortamın parçasıdır.</p>
<h3>Doğal ortamın beş küresi</h3>
<table>
<tr><th>Küre</th><th>İçinde ne var?</th></tr>
<tr><td><b>Taş küre</b> (litosfer)</td><td>Kayaçlar, yer şekilleri, topraklar</td></tr>
<tr><td><b>Hava küre</b> (atmosfer)</td><td>Dünya'yı saran gazlar</td></tr>
<tr><td><b>Su küre</b> (hidrosfer)</td><td>Deniz, göl, akarsu, yer altı suyu</td></tr>
<tr><td><b>Buz küre</b> (kriyosfer)</td><td>Buzullar, donmuş topraklar, sürekli karla kaplı yerler</td></tr>
<tr><td><b>Yaşam küre</b> (biyosfer)</td><td>Canlıların yaşadığı alanlar</td></tr>
</table>
<p>Bu küreler ayrı kutular gibi durmaz; <b>sürekli etkileşim</b> hâlindedir. Örnek: Yağmur (hava küre) toprağı (taş küre) ıslatır, suyun bir kısmı yer altına sızar (su küre), bitkiler (yaşam küre) bu suyu kullanır.</p>
${sekilKureler}
<p><b>Doğa olayı:</b> Doğal ortamı oluşturan unsurlarda meydana gelen değişimlerdir. Örnek: yağmur yağması, deprem, buzulun erimesi.</p>
<h3>Beşerî ortam</h3>
<p>İnsan da doğayla etkileşim içindedir. İnsanın sosyal, kültürel ve ekonomik çalışmalarıyla <b>doğal ortamın üzerine kurduğu</b> yaşam alanına <b>beşerî ortam</b> denir. (“Beşer” insan demektir.) Şehirler, yollar, barajlar, tarlalar beşerî ortamın parçalarıdır.</p>
<h3>Coğrafi ortam</h3>
<p>Doğal ortam ile beşerî ortam bir araya gelince en geniş yaşam alanı olan <b>coğrafi ortam</b> oluşur.</p>
${sekilOrtam}
<h3>İnsan–doğa etkileşimi nasıl değişti?</h3>
<ul>
<li><b>Eski çağlarda</b> daha çok <b>doğa insanı</b> etkiliyordu (insan iklime, yer şekline uyuyordu).</li>
<li><b>Son dönemlerde</b> beşerî faaliyetler arttı ve çeşitlendi; <b>insan da doğayı değiştiren</b> bir etken oldu.</li>
</ul>
<p>Dünyadan örnekler: Katar'ın Doha kentinde denizi doldurarak yapılan İnci Adası, Fas'ta çölde yerleşme, Rusya'nın Yamal bölgesinde kışın yaşam, Panama Kanalı, Tayland'da teraslı pirinç tarlaları, Ürgüp'te peribacalarının ev olarak kullanılması.</p>
<p>Eski Çağ'dan beri birçok filozof bu etkileşimi inceledi. Bu inceleme alanına <b>coğrafya</b> adı verildi.</p>
${hatirla("Unsur ne demek?", "Bir bütünü oluşturan parçaya unsur (öge) denir. Dağ bir doğal unsur, köprü bir beşerî unsurdur.")}
${karistirma([
  "<b>Doğal ortam ≠ coğrafi ortam.</b> Coğrafi ortam = doğal + beşerî.",
  "<b>Su küre</b> sıvı su kaynakları (deniz, göl, akarsu, yer altı suyu); <b>buz küre</b> donmuş olanlar.",
  "<b>Toprak</b> taş kürededir; <b>donmuş toprak</b> buz kürede sayılır.",
  "<b>Teraslı tarla</b> doğada görünse de insan yapımıdır: beşerî unsur."])}
${ozet(["Doğal ortam: insan etkisi olmayan yer.", "Beş küre: litosfer, atmosfer, hidrosfer, kriyosfer, biyosfer.", "Beşerî ortam: insanın doğa üzerine kurduğu yaşam alanı.", "Coğrafi ortam: ikisinin toplamı.", "Coğrafya: insan–doğa etkileşimini inceler."])}`,
    basit: `<p>Bir <b>bilgisayar oyunu</b> düşün. Oyun ilk açıldığında harita boş: dağ, ırmak, orman. Bu <b>doğal ortam</b>.</p>
<p>Sonra sen ev, yol, tarla yapıyorsun. Senin yaptıkların <b>beşerî ortam</b>. Ekranda gördüğün her şeyin toplamı ise <b>coğrafi ortam</b>.</p>
<p>Irmağın kenarına tarla yapman (doğa seni etkiledi), ırmağa baraj kurman (sen doğayı etkiledin) ise <b>etkileşim</b>.</p>`,
    maddeler: ["Doğal ortamı tanımladım", "Beş küreyi örnekleriyle saydım", "Beşerî ortamı tanımladım ve örnek verdim", "Coğrafi ortamın iki parçasını söyledim", "İnsan ve doğanın birbirini nasıl etkilediğini örnekle anlattım"],
    sorular: [
      S(1, "İnsanın etkisi olmadan, insani unsurların dışında kalan yere ne denir?", ["Doğal ortam", "Beşerî ortam", "Coğrafi ortam", "Kültürel ortam"], "İnsan etkisi olmayan yer doğal ortamdır."),
      S(1, "Dünya'yı çepeçevre saran gazlardan oluşan küre hangisidir?", ["Atmosfer", "Litosfer", "Hidrosfer", "Biyosfer"], "Gazlar hava küreyi, yani atmosferi oluşturur."),
      S(1, "Litosfer hangi küredir?", ["Taş küre", "Su küre", "Buz küre", "Hava küre"], "Litosfer taş küredir; kayaçlar, yer şekilleri ve topraklar buradadır."),
      S(1, "Aşağıdakilerden hangisi beşerî unsurdur?", ["Köprü", "Volkan", "Delta", "Buzul"], "Köprüyü insan yapar. Diğerleri doğal unsurdur."),
      S(1, "Aşağıdakilerden hangisi doğal unsurdur?", ["Akarsu", "Liman", "Tünel", "Fabrika"], "Akarsu insan yapımı değildir."),
      K(1, "Canlıların yaşamlarını sürdürdüğü alanların oluşturduğu küreye ne denir?", ["biyosfer", "yaşam küre", "yaşamküre"], "Yaşam küre = biyosfer."),
      K(1, "Denizler, göller, akarsular ve yer altı sularının oluşturduğu küreye ne denir?", ["su küre", "hidrosfer", "suküre"], "Deniz, göl, akarsu ve yer altı suları su küreyi (hidrosfer) oluşturur."),
      S(1, "Doğal ortam ile beşerî ortamın birlikteliğinden oluşan en geniş yaşam alanı hangisidir?", ["Coğrafi ortam", "Doğal ortam", "Beşerî ortam", "Yaşam küre"], "Doğal + beşerî = coğrafi ortam."),
      S(2, "Aşağıdakilerden hangisi buz küreye örnektir?", ["Donmuş topraklar", "Yer altı suları", "Kayaçlar", "Göller"], "Kriyosfer: donmuş topraklar, buzullar, sürekli karla kaplı alanlar."),
      S(2, "Aşağıdakilerden hangisi su küre içinde yer almaz?", ["Kayaç", "Göl", "Akarsu", "Yer altı suyu"], "Kayaç taş küreye aittir."),
      S(2, "“Doğa olayı” en doğru hangisinde tanımlanmıştır?", ["Doğal ortamı oluşturan unsurlarda meydana gelen değişimler", "İnsanın doğal ortam üzerine kurduğu yaşam alanı", "İnsanın yaptığı bütün ekonomik faaliyetler", "Yeryüzünün kâğıda ölçekli olarak çizilmesi"], "Doğa olayı, doğal ortam unsurlarındaki değişimdir (yağış, deprem, erime gibi)."),
      S(2, "Aşağıdakilerden hangisi doğa olayıdır?", ["Buzulun erimesi", "Baraj yapılması", "Fabrika kurulması", "Tünel açılması"], "Buzulun erimesi doğal ortamdaki bir değişimdir; diğerleri insan faaliyetidir."),
      S(2, "Aşağıdakilerden hangisinde insanın doğal ortamı değiştirdiği en açık görülür?", ["Denizi doldurarak ada yapılması", "Yağmurun yağması", "Volkanın patlaması", "Akarsuyun vadi oluşturması"], "Denizi doldurmak beşerî bir faaliyettir ve doğal ortamı değiştirir."),
      S(2, "Aşağıdakilerden hangisinde doğanın insan yaşamını etkilemesi örneklenmiştir?", ["Çok soğuk bir bölgede insanların kalın giysiler kullanması", "Bir ormanın kesilip yerine fabrika yapılması", "İki deniz arasında kanal açılması", "Bir vadiye baraj kurulması"], "Soğuk iklim insanın yaşam biçimini belirliyor. Diğerlerinde insan doğayı değiştiriyor."),
      S(2, "Eski çağlarda insan–doğa etkileşiminde ön planda olan hangisidir?", ["Doğanın insan yaşamına etkisi", "İnsanın doğayı büyük ölçüde değiştirmesi", "Sanayinin iklimi etkilemesi", "Şehirlerin doğayı tümüyle kaplaması"], "Eski çağlarda doğanın insana etkisi ön plandaydı."),
      S(2, "İnsanın sosyal, kültürel ve ekonomik faaliyetleriyle doğal ortam üzerine kurduğu yaşam alanı hangisidir?", ["Beşerî ortam", "Doğal ortam", "Yaşam küre", "Taş küre"], "Tanım beşerî ortama aittir."),
      K(2, "Kayaçlar, yer şekilleri ve topraklar hangi küreyi oluşturur?", ["taş küre", "litosfer", "taşküre"], "Taş küre (litosfer)."),
      K(2, "Kriyosfer sözcüğünün Türkçe karşılığı nedir?", ["buz küre", "buzküre"], "Kriyosfer = buz küre."),
      S(2, "Doğal ortamı oluşturan beş temel küre için hangisi doğrudur?", ["Birbiriyle etkileşim hâlindedir", "Birbirinden tamamen bağımsızdır", "Yalnızca insan olan yerlerde bulunur", "İnsan yapımı unsurlardan oluşur"], "Beş temel ortam doğada etkileşim hâlindedir."),
      S(3, "“Akarsuyun taşıdığı verimli topraklara çiftçiler sebze ekiyor.” Bu cümle için hangisi doğrudur?", ["Doğal ve beşerî unsurların etkileşimi anlatılmıştır", "Yalnızca doğal unsurlar anlatılmıştır", "Yalnızca beşerî unsurlar anlatılmıştır", "Yalnızca atmosferdeki bir olay anlatılmıştır"], "Akarsu ve toprak doğal; çiftçilik beşerî. İkisi etkileşiyor."),
      S(3, "Yağmur suyunun toprağa sızıp bitki kökleri tarafından alınmasında hava küreden başka hangi küreler rol oynar?", ["Taş küre, su küre ve yaşam küre", "Yalnızca buz küre", "Yalnızca su küre", "Buz küre ve yaşam küre"], "Toprak (taş küre), sızan su (su küre) ve bitki (yaşam küre) bu olayda yer alır."),
      S(3, "Aşağıdakilerden hangisinde yalnızca doğal unsurlar vardır?", ["Dağ – buzul – göl", "Ova – köprü – akarsu", "Deniz – liman – kaya", "Orman – yol – vadi"], "Köprü, liman ve yol beşerîdir."),
      S(3, "Aşağıdakilerden hangisinde yalnızca beşerî unsurlar vardır?", ["Baraj – tünel – köy", "Fabrika – akarsu – yol", "Şehir – vadi – liman", "Köprü – volkan – havaalanı"], "Akarsu, vadi ve volkan doğaldır."),
      S(3, "I. Toprak  II. Buzul  III. Yer altı suyu. Bunlar sırasıyla hangi kürelere aittir?", ["Taş küre – buz küre – su küre", "Yaşam küre – su küre – taş küre", "Taş küre – su küre – buz küre", "Hava küre – buz küre – su küre"], "Toprak litosfere, buzul kriyosfere, yer altı suyu hidrosfere aittir."),
      S(3, "Coğrafyanın inceleme alanı en iyi hangisinde anlatılmıştır?", ["İnsan ile doğal ortam arasındaki etkileşim ve bunun mekândaki dağılışı", "Yalnızca ülkelerin başkentlerinin ezberlenmesi", "Yalnızca canlı hücrelerin yapısı", "Yalnızca geçmişteki savaşların sırası"], "Coğrafya doğa–insan etkileşimini mekânla ilişkilendirerek inceler."),
      S(3, "Ürgüp'te peribacalarının içinin oyulup ev olarak kullanılması hangisine örnektir?", ["Doğal bir unsurun insan tarafından kullanılıp dönüştürülmesine", "Buz küredeki bir değişime", "Yalnızca doğal bir olaya", "İnsanın doğadan hiç etkilenmemesine"], "Peribacası doğaldır; insanın onu ev yapması doğa–insan etkileşimidir.")
    ],
    acik: [
      A("Doğal ortam, beşerî ortam ve coğrafi ortam kavramlarını aralarındaki ilişkiyi belirterek açıklayınız.", ["Doğal ortam: insan etkisi olmayan yer", "Beşerî ortam: insanın doğal ortam üzerine kurduğu yaşam alanı", "Coğrafi ortam: ikisinin birlikteliği", "Her ortama bir örnek verme"]),
      A("Yakın çevrenizden bir örnek vererek doğanın insanı ve insanın doğayı nasıl etkilediğini açıklayınız.", ["Belirli bir yer ya da olay seçme", "Doğanın insanı etkilemesine örnek", "İnsanın doğayı değiştirmesine örnek", "İki yönlü ilişkiye “etkileşim” deme"]),
      A("Beş temel kürenin birbiriyle etkileşimini bir olay üzerinden anlatınız.", ["En az üç küreyi adıyla anma", "Kürelerin içindeki unsurları doğru yazma", "Olayda birinin diğerini nasıl etkilediğini açıklama", "Sonucu neden-sonuç ilişkisiyle bitirme"])
    ],
    uret: n => uret("c1", [
      () => eslestir(1, KURE_BANKA, a => `“${a}” doğal ortamın hangi küresinde yer alır?`, (a, b) => `${a}: ${b}.`),
      () => hangisi(1, "Aşağıdakilerden hangisi doğal unsurdur?", DOGAL, BESERI, d => `${d} insan yapımı değildir; diğerleri beşerîdir.`),
      () => hangisi(1, "Aşağıdakilerden hangisi beşerî unsur ya da faaliyettir?", BESERI, DOGAL, d => `${d} insan eliyle ortaya çıkar; diğerleri doğaldır.`),
      () => { const [a, b] = karis(DOGAL), [c, d] = karis(BESERI); return S(3, "Aşağıdaki ikililerden hangisinde bir doğal ve bir beşerî unsur birlikte verilmiştir?", [`${a} – ${c}`, `${b} – ${DOGAL.find(x => x !== a && x !== b)}`, `${d} – ${BESERI.find(x => x !== c && x !== d)}`, `${a} – ${DOGAL.find(x => x !== a && x !== b)}`], `${a} doğal, ${c} beşerî unsurdur.`); },
      () => ciftSoru(2, KURE_BANKA, true, "Küreler"),
      () => ciftSoru(2, KURE_BANKA, false, "Küreler")
    ], n),
    kartlar: [["İnsan etkisi olmayan yer", "doğal ortam"], ["İnsanın doğal ortam üzerine kurduğu yaşam alanı", "beşerî ortam"], ["Doğal + beşerî ortam", "coğrafi ortam"], ["Doğal unsurlarda meydana gelen değişim", "doğa olayı"], ["Litosfer", "taş küre", "lito = taş"], ["Atmosfer", "hava küre"], ["Hidrosfer", "su küre", "hidro = su"], ["Kriyosfer", "buz küre"], ["Biyosfer", "yaşam küre", "biyo = yaşam"], ["Buzulların bulunduğu kürenin yabancı adı", "kriyosfer"], ["Coğrafyanın odağındaki ilişki", "insan–doğa etkileşimi"], ["Doha'da denizi doldurarak yapılan yer", "İnci Adası"]]
  };

  // =====================================================================
  // c2 · Fiziki coğrafya
  // =====================================================================
  const FDAL = [["Yer şekillerinin oluşumunu ve dağılışını", "Jeomorfoloji"], ["Litosfer unsurlarını", "Jeomorfoloji"],
    ["İklim tiplerini ve dağılışını", "Klimatoloji"], ["Atmosferi ve hava olaylarını", "Klimatoloji"],
    ["Denizleri, gölleri ve akarsuları", "Hidrografya"], ["Akıntı ve dalga gibi su olaylarını", "Hidrografya"],
    ["Bitki ve hayvan topluluklarının yeryüzüne dağılışını", "Biyocoğrafya"], ["Biyosferdeki canlıların etkileşimlerini", "Biyocoğrafya"],
    ["Toprakların oluşum süreçlerini ve dağılışını", "Toprak coğrafyası"]];
  const FBILIM = [["Jeoloji", "Jeomorfoloji"], ["Litoloji", "Jeomorfoloji"], ["Petrografi", "Jeomorfoloji"], ["Jeofizik", "Jeomorfoloji"], ["Meteoroloji", "Klimatoloji"],
    ["Hidroloji", "Hidrografya"], ["Hidrojeoloji", "Hidrografya"], ["Oseanografya", "Hidrografya"], ["Limnoloji", "Hidrografya"], ["Potamoloji", "Hidrografya"],
    ["Botanik", "Biyocoğrafya"], ["Zooloji", "Biyocoğrafya"], ["Biyoloji", "Biyocoğrafya"], ["Pedoloji", "Toprak coğrafyası"], ["Mineraloji", "Toprak coğrafyası"]];
  const FORNEK = [["Peribacalarının nasıl oluştuğu", "Jeomorfoloji"], ["Bir vadinin nasıl şekillendiği", "Jeomorfoloji"], ["Bir bölgenin iklim tipi", "Klimatoloji"], ["Atmosferdeki hava olayları", "Klimatoloji"],
    ["Bir gölün özellikleri", "Hidrografya"], ["Deniz akıntıları", "Hidrografya"], ["Ormanlardaki bitki türlerinin dağılışı", "Biyocoğrafya"], ["Kutup hayvanlarının yaşadığı alanlar", "Biyocoğrafya"],
    ["Bir ovadaki toprağın özellikleri", "Toprak coğrafyası"]];
  const BDAL_AD = ["Nüfus coğrafyası", "Yerleşme coğrafyası", "Siyasi coğrafya", "Sosyal coğrafya", "Kültürel coğrafya", "Ekonomik coğrafya"];
  const FDAL_AD = ["Jeomorfoloji", "Klimatoloji", "Hidrografya", "Biyocoğrafya", "Toprak coğrafyası"];
  const TEKNIK = ["Haritalama", "Uzaktan algılama", "Niceleme (istatistik) yöntemleri", "Coğrafi Bilgi Sistemleri (CBS)"];

  const c2 = {
    id: "c2", ad: "Fiziki Coğrafya ve Dalları", sayfa: "18",
    anlatim: `
<p>Coğrafya hem doğal hem beşerî ortamı incelediği için <b>iki ana bölüme</b> ayrılır: <b>fiziki coğrafya</b> ve <b>beşerî coğrafya</b>.</p>
<p><b>Fiziki coğrafya</b>, yeryüzündeki <b>doğal olay ve süreçleri</b> inceler. İnceleme alanına göre beş alt dalı vardır.</p>
${sekilBolum}
<h3>1) Jeomorfoloji (yer şekilleri bilimi)</h3>
<p>Taş küre unsurlarını, <b>yer şekillerini</b>, bunların nasıl oluştuğunu ve nerelere dağıldığını inceler. Dağ, ova, vadi, plato gibi şekiller onun işidir.</p>
<p>Yardımlaştığı bilimler: <b>jeoloji, litoloji, petrografi, jeofizik, kimya</b>.</p>
<h3>2) Klimatoloji (iklim bilimi)</h3>
<p><b>Atmosferi, hava olaylarını, iklim sistemlerini ve iklim tiplerini</b>, bunların dağılışını inceler. Yardımlaştığı bilim: <b>meteoroloji</b>.</p>
<h3>3) Hidrografya (sular coğrafyası)</h3>
<p>Su küredeki <b>deniz, göl, akarsu</b> gibi su ortamlarını ve buralardaki olayları (akıntı, dalga vb.) inceler.</p>
<p>Yardımlaştığı bilimler: <b>hidroloji, hidrojeoloji, oseanografya</b> (okyanus bilimi), <b>limnoloji</b> (göl bilimi), <b>potamoloji</b> (akarsu bilimi).</p>
<h3>4) Biyocoğrafya (canlılar coğrafyası)</h3>
<p>Yaşam küredeki <b>bitki ve hayvan topluluklarının</b> özelliklerini, etkileşimlerini ve dağılışını inceler. Yardımlaştığı bilimler: <b>biyoloji, botanik</b> (bitki), <b>zooloji</b> (hayvan).</p>
<h3>5) Toprak coğrafyası</h3>
<p>Toprakların <b>nasıl oluştuğunu</b>, özelliklerini ve dağılışını inceler. Yardımlaştığı bilimler: <b>pedoloji</b> (toprak bilimi), <b>mineraloji</b>.</p>
${sekilFiziki}
<h3>Coğrafyanın kullandığı teknikler</h3>
<p>Coğrafya mekânla ilgili bilgiyi toplamak, analiz etmek, yorumlamak ve anlamak için dört teknik kullanır. Bunlar <b>hem fiziki hem beşerî</b> coğrafyada kullanılır:</p>
<ul>
<li><b>Haritalama</b>: bilgiyi harita üzerinde göstermek</li>
<li><b>Uzaktan algılama</b>: yere değmeden, örneğin uydu görüntüsüyle bilgi toplamak</li>
<li><b>Niceleme (istatistik) yöntemleri</b>: sayılarla ölçüp karşılaştırmak</li>
<li><b>Coğrafi Bilgi Sistemleri (CBS)</b>: mekânla ilgili verileri bilgisayarda toplayıp analiz etmek</li>
</ul>
${hatirla("-loji eki", "“-loji” bilim anlamına gelir. jeo = yer, hidro = su, biyo = canlı, klima = iklim, pedo = toprak, zoo = hayvan.")}
${karistirma([
  "<b>Klimatoloji</b> coğrafyanın dalıdır; <b>meteoroloji</b> ise onun yardım aldığı bilimdir.",
  "<b>Hidrografya</b> coğrafyanın dalı; <b>hidroloji</b> onunla etkileşen bilim.",
  "<b>Jeomorfoloji</b> (dal) ile <b>jeoloji</b> (yardımcı bilim) aynı şey değil.",
  "<b>Limnoloji</b> göl, <b>potamoloji</b> akarsu, <b>oseanografya</b> okyanus."])}
${ozet(["Fiziki coğrafya: doğal olay ve süreçler.", "Dallar: jeomorfoloji, klimatoloji, hidrografya, biyocoğrafya, toprak coğrafyası.", "Teknikler: haritalama, uzaktan algılama, istatistik, CBS."])}`,
    basit: `<p>Fiziki coğrafyayı bir <b>doktor ekibi</b> gibi düşün; hasta Dünya'nın doğası.</p>
<ul><li>Yer şekli doktoru: <b>jeomorfoloji</b></li><li>Hava-iklim doktoru: <b>klimatoloji</b></li><li>Su doktoru: <b>hidrografya</b></li><li>Canlı doktoru: <b>biyocoğrafya</b></li><li>Toprak doktoru: <b>toprak coğrafyası</b></li></ul>
<p>Şifre: <b>“Yer, İklim, Su, Canlı, Toprak.”</b></p>`,
    maddeler: ["Fiziki coğrafyanın neyi incelediğini söyledim", "Beş alt dalı saydım", "Her dalın konusunu anlattım", "En az üç dal için yardımcı bilim söyledim", "Coğrafyanın dört tekniğini saydım"],
    sorular: [
      S(1, "Yeryüzündeki doğal olay ve süreçleri inceleyen coğrafya bölümü hangisidir?", ["Fiziki coğrafya", "Beşerî coğrafya", "Siyasi coğrafya", "Ekonomik coğrafya"], "Doğal olay ve süreçler fiziki coğrafyanın konusudur."),
      S(1, "Yer şekillerini ve oluşum süreçlerini inceleyen dal hangisidir?", ["Jeomorfoloji", "Klimatoloji", "Hidrografya", "Biyocoğrafya"], "Jeomorfoloji = yer şekilleri bilimi."),
      S(1, "Klimatoloji neyi inceler?", ["İklimi ve hava olaylarını", "Toprakların oluşumunu", "Nüfusun dağılışını", "Yer şekillerini"], "Klimatoloji iklim bilimidir."),
      S(1, "Deniz, göl ve akarsuları inceleyen dal hangisidir?", ["Hidrografya", "Jeomorfoloji", "Klimatoloji", "Toprak coğrafyası"], "Hidrografya sular coğrafyasıdır."),
      K(1, "Bitki ve hayvan topluluklarının yeryüzüne dağılışını inceleyen dalın adını yazınız.", ["biyocoğrafya", "biyo coğrafya", "canlılar coğrafyası"], "Biyocoğrafya (canlılar coğrafyası)."),
      S(1, "Aşağıdakilerden hangisi fiziki coğrafyanın dalı değildir?", ["Nüfus coğrafyası", "Biyocoğrafya", "Klimatoloji", "Toprak coğrafyası"], "Nüfus coğrafyası beşerî coğrafyanın dalıdır."),
      S(1, "Aşağıdakilerden hangisi coğrafyanın kullandığı tekniklerden biridir?", ["Uzaktan algılama", "Kan tahlili", "Hücre boyama", "Metin ezberleme"], "Teknikler: haritalama, uzaktan algılama, niceleme, CBS."),
      K(1, "Coğrafi Bilgi Sistemleri'nin kısaltması nedir?", ["cbs"], "CBS: Coğrafi Bilgi Sistemleri."),
      S(2, "Klimatoloji en çok hangi bilimle etkileşim içindedir?", ["Meteoroloji", "Pedoloji", "Zooloji", "Petrografi"], "Meteoroloji hava olaylarını inceler."),
      S(2, "Pedoloji hangi dalla etkileşim içindedir?", ["Toprak coğrafyası", "Hidrografya", "Klimatoloji", "Biyocoğrafya"], "Pedoloji toprak bilimidir."),
      S(2, "Botanik ve zooloji hangi dalla etkileşim içindedir?", ["Biyocoğrafya", "Jeomorfoloji", "Hidrografya", "Klimatoloji"], "Bitki ve hayvanlar biyocoğrafyanın konusudur."),
      S(2, "Aşağıdakilerden hangisi hidrografyanın etkileşimde olduğu bilimlerden biri değildir?", ["Petrografi", "Limnoloji", "Potamoloji", "Oseanografya"], "Petrografi jeomorfolojiyle etkileşir."),
      S(2, "Hangisi jeomorfolojinin etkileşimde olduğu bir bilimdir?", ["Jeoloji", "Meteoroloji", "Zooloji", "Demografi"], "Jeomorfoloji jeoloji, litoloji, petrografi, jeofizik ve kimyayla etkileşir."),
      K(2, "Göl bilimi olan ve hidrografya ile etkileşen bilimin adı nedir?", ["limnoloji"], "Limnoloji göl bilimidir."),
      K(2, "Akarsu bilimi olan ve hidrografya ile etkileşen bilimin adı nedir?", ["potamoloji"], "Potamoloji akarsu bilimidir."),
      S(2, "Uydu görüntüleriyle bir ormanın değişimini yere gitmeden izlemek hangi tekniktir?", ["Uzaktan algılama", "Niceleme yöntemi", "Arazi etiketleme", "Demografi"], "Yere temas etmeden bilgi toplamak uzaktan algılamadır."),
      S(2, "Bir ilin yıllık yağış değerlerini sayılarla karşılaştırmak en çok hangi tekniğe girer?", ["Niceleme (istatistik) yöntemleri", "Uzaktan algılama", "Mesken incelemesi", "Seyahatname yazımı"], "Sayısal karşılaştırma istatistiktir."),
      S(2, "Coğrafyanın teknikleri için hangisi doğrudur?", ["Hem fiziki hem beşerî coğrafya araştırmalarında kullanılır", "Yalnızca fiziki coğrafyada kullanılır", "Yalnızca beşerî coğrafyada kullanılır", "Yalnızca Eski Çağ'da kullanılmıştır"], "Kitaba göre bu teknikler iki bölümde de yaygındır."),
      S(3, "Bir araştırmacı bir akarsuyun açtığı vadinin nasıl şekillendiğini inceliyor. Çalışması öncelikle hangi dala girer?", ["Jeomorfoloji", "Klimatoloji", "Biyocoğrafya", "Toprak coğrafyası"], "Vadi bir yer şeklidir; oluşumunu jeomorfoloji inceler."),
      S(3, "“Akdeniz'de hangi bitki toplulukları nerelerde görülür?” sorusu hangi dalın sorusudur?", ["Biyocoğrafya", "Hidrografya", "Jeomorfoloji", "Klimatoloji"], "Bitki topluluklarının dağılışı biyocoğrafyadır."),
      S(3, "I. Dalga ve akıntılar  II. İklim tipleri  III. Toprak oluşumu. Sırasıyla hangi dallar inceler?", ["Hidrografya – klimatoloji – toprak coğrafyası", "Klimatoloji – hidrografya – jeomorfoloji", "Hidrografya – jeomorfoloji – biyocoğrafya", "Biyocoğrafya – klimatoloji – toprak coğrafyası"], "Su olayları hidrografya, iklim klimatoloji, toprak toprak coğrafyasının konusudur."),
      S(3, "Aşağıdaki eşleştirmelerden hangisi yanlıştır?", ["Meteoroloji – Jeomorfoloji", "Pedoloji – Toprak coğrafyası", "Zooloji – Biyocoğrafya", "Hidrojeoloji – Hidrografya"], "Meteoroloji klimatoloji ile etkileşir."),
      S(3, "Aşağıdakilerden hangisinde üçü de fiziki coğrafyanın dalıdır?", ["Jeomorfoloji – hidrografya – klimatoloji", "Jeomorfoloji – yerleşme – klimatoloji", "Hidrografya – nüfus – biyocoğrafya", "Klimatoloji – ekonomik – toprak coğrafyası"], "Yerleşme, nüfus ve ekonomik coğrafya beşerî dallardır."),
      S(3, "Coğrafyanın fiziki ve beşerî diye iki bölüme ayrılmasında en belirleyici olan nedir?", ["Hem doğal hem beşerî ortamı incelemesi", "Yalnızca harita kullanması", "Kıtaların sayısı", "Tarihî çağların sayısı"], "İncelenen iki ortam, iki ana bölümü belirler."),
      S(3, "Aşağıdakilerden hangisi fiziki coğrafyanın konusu değildir?", ["Bir ildeki sanayi kuruluşlarının dağılışı", "Buzulların oluşturduğu yer şekilleri", "Rüzgârların esiş özellikleri", "Göllerin oluşumu"], "Sanayi ekonomik (beşerî) coğrafyanın konusudur.")
    ],
    acik: [
      A("Fiziki coğrafyanın alt dallarını inceleme konularıyla birlikte yazınız.", ["Jeomorfoloji: yer şekilleri", "Klimatoloji: iklim ve atmosfer", "Hidrografya: sular", "Biyocoğrafya ve toprak coğrafyası: canlılar ve toprak"]),
      A("Coğrafyanın diğer bilimlerle neden etkileşim içinde olduğunu örneklerle açıklayınız.", ["Coğrafyanın konusunun çok geniş olduğunu belirtme", "Klimatoloji–meteoroloji gibi bir örnek", "Toprak coğrafyası–pedoloji gibi ikinci bir örnek", "Diğer bilimlerin verisinin mekân ve dağılışla ilişkilendirildiğini yazma"]),
      A("Bir sel olayını araştırırken fiziki coğrafyanın hangi dallarından, nasıl yararlanırsınız?", ["Klimatoloji: yağış", "Hidrografya: akarsu", "Jeomorfoloji: vadi ve yer şekli", "Toprak ya da bitki örtüsünün suyun akışına etkisi"]),
      A("Coğrafyanın kullandığı dört tekniği birer örnekle açıklayınız.", ["Haritalama ve örneği", "Uzaktan algılama ve örneği", "Niceleme (istatistik) ve örneği", "CBS ve örneği"])
    ],
    uret: n => uret("c2", [
      () => eslestir(1, FDAL, a => `${a} inceleyen fiziki coğrafya dalı hangisidir?`, (a, b) => `${a} ${b} inceler.`),
      () => eslestir(2, FBILIM, a => `${a} bilimi en çok hangi coğrafya dalıyla etkileşim içindedir?`, (a, b) => `${a} – ${b}.`),
      () => eslestir(3, FORNEK, a => `“${a}” konusunu araştıran biri hangi daldan yararlanır?`, (a, b) => `Bu konu ${b} alanına girer.`),
      () => hangisi(1, "Aşağıdakilerden hangisi fiziki coğrafyanın dalıdır?", FDAL_AD, BDAL_AD, d => `${d} doğal olayları inceler; diğerleri beşerî dallardır.`),
      () => hangisi(2, "Aşağıdakilerden hangisi coğrafyanın kullandığı tekniklerden biridir?", TEKNIK, ["Jeomorfoloji", "Klimatoloji", "Hidrografya", "Pedoloji", "Meteoroloji", "Demografi"], d => `${d} bir tekniktir; diğerleri bilim dalıdır.`),
      () => ciftSoru(2, FBILIM, true, "Bilim → coğrafya dalı"),
      () => ciftSoru(3, FBILIM, false, "Bilim → coğrafya dalı")
    ], n),
    kartlar: [["Doğal olay ve süreçleri inceleyen bölüm", "fiziki coğrafya"], ["Yer şekilleri bilimi", "jeomorfoloji"], ["İklim bilimi", "klimatoloji"], ["Sular coğrafyası", "hidrografya"], ["Canlılar coğrafyası", "biyocoğrafya"], ["Toprak bilimi (toprak coğrafyasının yardımcısı)", "pedoloji"], ["Göl bilimi", "limnoloji"], ["Akarsu bilimi", "potamoloji"], ["Okyanus bilimi", "oseanografya"], ["Klimatolojiyle etkileşen bilim", "meteoroloji"], ["Yere değmeden bilgi toplama tekniği", "uzaktan algılama"], ["CBS'nin açılımı", "Coğrafi Bilgi Sistemleri"]]
  };

  // =====================================================================
  // c3 · Beşerî coğrafya
  // =====================================================================
  const BDAL = [["Nüfusun dağılışını ve değişimini", "Nüfus coğrafyası"], ["Nüfus hareketlerini ve nüfus politikalarını", "Nüfus coğrafyası"],
    ["Yerleşmelerin gelişimini ve tiplerini", "Yerleşme coğrafyası"], ["Mesken (konut) tiplerini", "Yerleşme coğrafyası"],
    ["Siyasi olayların mekâna göre farklılıklarını", "Siyasi coğrafya"], ["Sosyal eşitsizlikleri ve sosyal kimlikleri", "Sosyal coğrafya"], ["Gündelik hayatın sosyal yönlerini", "Sosyal coğrafya"],
    ["Dil, din, giyim, yemek gibi özellikleri", "Kültürel coğrafya"], ["Toplumların müzik ve mimarisini", "Kültürel coğrafya"],
    ["Sanayi, ticaret ve turizm faaliyetlerini", "Ekonomik coğrafya"], ["Tarım, hayvancılık ve madencilik faaliyetlerini", "Ekonomik coğrafya"]];
  const BBILIM = [["Arkeoloji", "Yerleşme coğrafyası"], ["Uluslararası ilişkiler", "Siyasi coğrafya"], ["Siyaset bilimi", "Siyasi coğrafya"], ["Filoloji", "Kültürel coğrafya"], ["İlahiyat", "Kültürel coğrafya"]];
  const BORNEK = [["Bir şehrin göç alması", "Nüfus coğrafyası"], ["Bir ülkede yaşlı nüfusun artması", "Nüfus coğrafyası"], ["Köy evlerinin yapı tipi", "Yerleşme coğrafyası"], ["Bir kasabanın zamanla büyüyüp yayılması", "Yerleşme coğrafyası"],
    ["İki ülke arasındaki sınır anlaşmazlığı", "Siyasi coğrafya"], ["Mahalleler arasındaki sosyal eşitsizlik", "Sosyal coğrafya"], ["Yörelere göre yemek ve giyim farklılıkları", "Kültürel coğrafya"], ["Dünyada konuşulan dillerin dağılışı", "Kültürel coğrafya"],
    ["Çay tarımının yapıldığı alanlar", "Ekonomik coğrafya"], ["Bir limanda ticaretin gelişmesi", "Ekonomik coğrafya"]];

  const c3 = {
    id: "c3", ad: "Beşerî Coğrafya ve Dalları", sayfa: "19",
    anlatim: `
<p><b>Beşerî coğrafya</b> insanı merkeze alır. Şu sorularla uğraşır:</p>
<ul><li>İnsan faaliyetleri mekâna <b>nasıl dağılmış</b>?</li><li>İnsanlar mekânı <b>nasıl kullanıyor, nasıl algılıyor</b>?</li><li>Beşerî ortamları <b>nasıl kuruyor ve sürdürüyor</b>?</li></ul>
<p>İnceleme alanına göre altı alt dalı vardır.</p>
${sekilBeseri}
<table>
<tr><th>Dal</th><th>Neyi inceler?</th><th>Yardımlaştığı bilimler</th></tr>
<tr><td><b>Nüfus</b></td><td>Nüfusun özellikleri, dağılışı, değişimi, hareketleri (göç), nüfus politikaları</td><td>Demografi, istatistik</td></tr>
<tr><td><b>Yerleşme</b></td><td>Yerleşmelerin gelişimi, tipleri, dağılışı; yerleşmeyi etkileyen faktörler; mesken tipleri</td><td>Arkeoloji, tarih</td></tr>
<tr><td><b>Siyasi</b></td><td>Siyasi faaliyet ve olayların mekâna bağlı değişiklik ve farklılıkları</td><td>Uluslararası ilişkiler, tarih, siyaset</td></tr>
<tr><td><b>Sosyal</b></td><td>Sosyal ilişkiler, kimlikler, eşitsizlikler; gündelik hayat</td><td>Antropoloji, sosyoloji, demografi, ekonomi</td></tr>
<tr><td><b>Kültürel</b></td><td>Dil, din, giyim, yemek, müzik, mimari</td><td>Sosyoloji, filoloji, ilahiyat, antropoloji</td></tr>
<tr><td><b>Ekonomik</b></td><td>Sanayi, ticaret, tarım, hayvancılık, turizm, ormancılık, madencilik</td><td>İktisat</td></tr>
</table>
<h3>Aynı şehre altı farklı gözle bak</h3>
<p>Bir liman şehri düşün:</p>
<ul>
<li><b>Nüfus:</b> Şehre kaç kişi göç ediyor?</li>
<li><b>Yerleşme:</b> Evler kıyıda mı toplanmış, ne tip evler var?</li>
<li><b>Siyasi:</b> Liman komşu ülkelerle ilişkileri nasıl etkiliyor?</li>
<li><b>Sosyal:</b> Semtler arasında imkân farkı var mı?</li>
<li><b>Kültürel:</b> Hangi yemekler, hangi diller yaygın?</li>
<li><b>Ekonomik:</b> Limanda hangi mallar alınıp satılıyor?</li>
</ul>
${hatirla("Demografi", "Demografi nüfus bilimidir: nüfusun sayısını, yapısını ve değişimini inceler. Nüfus coğrafyası buna “nerede ve neden orada?” sorusunu ekler.")}
${karistirma([
  "<b>Sosyal</b> coğrafya: ilişkiler, kimlikler, eşitsizlikler. <b>Kültürel</b> coğrafya: dil, din, giyim, yemek, müzik, mimari.",
  "<b>Mesken (ev) tipleri</b> kitapta <b>yerleşme</b> coğrafyasının konusudur.",
  "<b>Demografi</b> hem nüfus hem sosyal coğrafyayla; <b>tarih</b> hem yerleşme hem siyasi coğrafyayla etkileşir.",
  "<b>Turizm, ormancılık, madencilik</b> ekonomik coğrafyaya girer."])}
${ozet(["Beşerî coğrafya: insan faaliyetleri ve beşerî ortamlar.", "Dallar: nüfus, yerleşme, siyasi, sosyal, kültürel, ekonomik.", "Şifre: NÜ-YE-Sİ-SO-KÜ-EK."])}`,
    basit: `<p>Yeni bir mahalleye taşındın diyelim. Merak ettiklerin:</p>
<ul><li>Kaç kişi yaşıyor? → <b>nüfus</b></li><li>Evler nasıl? → <b>yerleşme</b></li><li>Burayı kim yönetiyor, sınırı neresi? → <b>siyasi</b></li><li>İnsanlar nasıl geçiniyor birbirleriyle, herkes eşit imkâna sahip mi? → <b>sosyal</b></li><li>Ne yerler, ne giyerler, hangi dili konuşurlar? → <b>kültürel</b></li><li>Ne iş yaparlar? → <b>ekonomik</b></li></ul>`,
    maddeler: ["Beşerî coğrafyanın neyi incelediğini söyledim", "Altı alt dalı saydım", "Sosyal ve kültürel coğrafya farkını anlattım", "Ekonomik faaliyetlere örnek verdim", "En az üç dal için yardımcı bilim söyledim"],
    sorular: [
      S(1, "İnsan faaliyetlerini ve beşerî ortamları inceleyen bölüm hangisidir?", ["Beşerî coğrafya", "Fiziki coğrafya", "Jeomorfoloji", "Klimatoloji"], "İnsan faaliyetleri beşerî coğrafyanın konusudur."),
      S(1, "Göçleri ve nüfusun dağılışını hangi dal inceler?", ["Nüfus coğrafyası", "Siyasi coğrafya", "Biyocoğrafya", "Jeomorfoloji"], "Nüfus hareketleri nüfus coğrafyasındadır."),
      S(1, "Tarım, sanayi ve ticaret hangi dalın konusudur?", ["Ekonomik coğrafya", "Kültürel coğrafya", "Yerleşme coğrafyası", "Siyasi coğrafya"], "Ekonomik faaliyetler."),
      S(1, "Dil, din, yemek ve müzik gibi özellikleri inceleyen dal hangisidir?", ["Kültürel coğrafya", "Ekonomik coğrafya", "Nüfus coğrafyası", "Hidrografya"], "Bunlar kültürel özelliklerdir."),
      S(1, "Köy ve şehirlerin tiplerini hangi dal inceler?", ["Yerleşme coğrafyası", "Sosyal coğrafya", "Klimatoloji", "Ekonomik coğrafya"], "Yerleşmelerin tipleri yerleşme coğrafyasıdır."),
      S(1, "Aşağıdakilerden hangisi beşerî coğrafyanın dalı değildir?", ["Hidrografya", "Siyasi coğrafya", "Sosyal coğrafya", "Nüfus coğrafyası"], "Hidrografya fiziki coğrafyanın dalıdır."),
      K(1, "Sosyal eşitsizlikleri mekân açısından inceleyen beşerî coğrafya dalı hangisidir? (… coğrafya)", ["sosyal", "sosyal coğrafya", "sosyal coğrafyası"], "Sosyal coğrafya."),
      K(1, "Ülkelerin siyasi olaylarını mekâna bağlı olarak inceleyen dal hangisidir? (… coğrafya)", ["siyasi", "siyasi coğrafya"], "Siyasi coğrafya."),
      S(2, "Ekonomik coğrafya hangi bilimle etkileşim içindedir?", ["İktisat", "Arkeoloji", "Filoloji", "Pedoloji"], "İktisat ekonomi bilimidir."),
      S(2, "Arkeoloji en çok hangi beşerî coğrafya dalıyla etkileşir?", ["Yerleşme coğrafyası", "Nüfus coğrafyası", "Ekonomik coğrafya", "Sosyal coğrafya"], "Eski yerleşmeleri arkeoloji de inceler."),
      S(2, "Filoloji (dil bilimi) hangi dalla etkileşim içindedir?", ["Kültürel coğrafya", "Siyasi coğrafya", "Ekonomik coğrafya", "Yerleşme coğrafyası"], "Dil kültürün parçasıdır."),
      S(2, "Uluslararası ilişkiler hangi dalla etkileşim içindedir?", ["Siyasi coğrafya", "Kültürel coğrafya", "Nüfus coğrafyası", "Yerleşme coğrafyası"], "Devletler arası ilişkiler siyasi coğrafyadadır."),
      S(2, "Demografi ve istatistikle yakından çalışan dal hangisidir?", ["Nüfus coğrafyası", "Kültürel coğrafya", "Siyasi coğrafya", "Jeomorfoloji"], "Demografi nüfus bilimidir."),
      S(2, "Aşağıdakilerden hangisi ekonomik coğrafyanın konusu olan bir faaliyettir?", ["Madencilik", "Nüfus politikası", "Sosyal kimlik", "Din"], "Madencilik ekonomik faaliyettir."),
      S(2, "Mesken (konut) tipleri hangi dalın inceleme alanındadır?", ["Yerleşme coğrafyası", "Klimatoloji", "Siyasi coğrafya", "Ekonomik coğrafya"], "Mesken tipleri yerleşme coğrafyasının konusudur."),
      K(2, "Nüfus bilimine ne ad verilir?", ["demografi"], "Demografi."),
      S(2, "İnsanların mekânı nasıl kullandığını ve algıladığını hangi bölüm inceler?", ["Beşerî coğrafya", "Fiziki coğrafya", "Toprak coğrafyası", "Hidrografya"], "Bu, beşerî coğrafyanın tanımında yer alır."),
      S(2, "Turizm faaliyetleri hangi dalın konusudur?", ["Ekonomik coğrafya", "Biyocoğrafya", "Siyasi coğrafya", "Nüfus coğrafyası"], "Turizm bir ekonomik faaliyettir."),
      S(3, "Bir araştırmacı bir ildeki insanların neden büyük şehre göç ettiğini inceliyor. Bu çalışma öncelikle hangi dala girer?", ["Nüfus coğrafyası", "Ekonomik coğrafya", "Yerleşme coğrafyası", "Siyasi coğrafya"], "Göç bir nüfus hareketidir. Sebebi ekonomik olabilir ama incelenen olay göçtür."),
      S(3, "I. Zeytin üretimi  II. Geleneksel kıyafetler  III. Sınır kapıları. Sırasıyla hangi dalların konusudur?", ["Ekonomik – kültürel – siyasi", "Kültürel – ekonomik – siyasi", "Ekonomik – sosyal – yerleşme", "Nüfus – kültürel – siyasi"], "Üretim ekonomik, giyim kültürel, sınır siyasi coğrafyadır."),
      S(3, "Aşağıdaki eşleştirmelerden hangisi yanlıştır?", ["İlahiyat – Ekonomik coğrafya", "Arkeoloji – Yerleşme coğrafyası", "İktisat – Ekonomik coğrafya", "Demografi – Nüfus coğrafyası"], "İlahiyat kültürel coğrafyayla etkileşir."),
      S(3, "Aşağıdakilerden hangisi hem yerleşme hem siyasi coğrafyayla etkileşim içindedir?", ["Tarih", "Filoloji", "Pedoloji", "Meteoroloji"], "Tarih iki dalda da anılır."),
      S(3, "Aşağıdakilerden hangisi beşerî coğrafyanın sorusu olamaz?", ["Bu dağ sırası hangi süreçlerle yükselmiştir?", "Bu şehirde nüfus neden artıyor?", "Bu ovada hangi ürünler yetiştiriliyor?", "Bu yörede hangi yemekler yaygındır?"], "Dağ oluşumu fiziki coğrafyanın (jeomorfoloji) sorusudur."),
      S(3, "Aşağıdakilerden hangisinde üçü de beşerî coğrafyanın dalıdır?", ["Nüfus – siyasi – kültürel", "Nüfus – klimatoloji – sosyal", "Yerleşme – biyocoğrafya – ekonomik", "Sosyal – jeomorfoloji – siyasi"], "Klimatoloji, biyocoğrafya, jeomorfoloji fiziki dallardır."),
      S(3, "Aynı kentte semtlerin okul ve park imkânlarının farklı olmasını inceleyen dal hangisidir?", ["Sosyal coğrafya", "Klimatoloji", "Siyasi coğrafya", "Nüfus coğrafyası"], "Sosyal eşitsizliğin mekândaki görünümü sosyal coğrafyadır."),
      S(3, "Antropoloji hangi iki dalla etkileşim içindedir?", ["Sosyal ve kültürel coğrafya", "Siyasi ve ekonomik coğrafya", "Yerleşme ve nüfus coğrafyası", "Ekonomik ve yerleşme coğrafyası"], "Antropoloji (insan bilimi) sosyal ve kültürel coğrafyada anılır.")
    ],
    acik: [
      A("Beşerî coğrafyanın alt dallarını inceleme konularıyla yazınız.", ["Nüfus ve yerleşme dalları ve konuları", "Siyasi ve sosyal dalları ve konuları", "Kültürel dalı ve konusu", "Ekonomik dalı ve konusu"]),
      A("Yaşadığınız yeri beşerî coğrafyanın en az üç dalı açısından inceleyiniz.", ["Üç dalın adını doğru yazma", "Her dal için yerel bir örnek verme", "Örneklerin dalla uyumlu olması", "Mekânla (nerede, neden orada) ilişki kurma"]),
      A("Sosyal coğrafya ile kültürel coğrafya arasındaki farkı örneklerle açıklayınız.", ["Sosyal: ilişkiler, kimlikler, eşitsizlikler", "Kültürel: dil, din, giyim, yemek, müzik, mimari", "Sosyale bir örnek", "Kültürele bir örnek"])
    ],
    uret: n => uret("c3", [
      () => eslestir(1, BDAL, a => `${a} inceleyen beşerî coğrafya dalı hangisidir?`, (a, b) => `${a} ${b} inceler.`),
      () => eslestir(2, BBILIM.concat([["İktisat", "Ekonomik coğrafya"]]), a => `${a} en çok hangi coğrafya dalıyla etkileşim içindedir?`, (a, b) => `${a} – ${b}.`),
      () => eslestir(3, BORNEK, a => `“${a}” konusu öncelikle hangi dalın inceleme alanına girer?`, (a, b) => `Bu konu ${b} alanına girer.`),
      () => hangisi(1, "Aşağıdakilerden hangisi beşerî coğrafyanın dalıdır?", BDAL_AD, FDAL_AD, d => `${d} insan faaliyetlerini inceler; diğerleri fiziki dallardır.`),
      () => ciftSoru(2, BORNEK, true, "Konu → dal"),
      () => ciftSoru(3, BORNEK, false, "Konu → dal")
    ], n),
    kartlar: [["İnsan faaliyetlerini inceleyen bölüm", "beşerî coğrafya"], ["Göç ve nüfus dağılışını inceleyen dal", "nüfus coğrafyası"], ["Köy, şehir ve mesken tiplerini inceleyen dal", "yerleşme coğrafyası"], ["Siyasi olayları mekânla inceleyen dal", "siyasi coğrafya"], ["Sosyal eşitsizlikleri inceleyen dal", "sosyal coğrafya"], ["Dil, din, yemek, mimariyi inceleyen dal", "kültürel coğrafya"], ["Tarım, sanayi, turizmi inceleyen dal", "ekonomik coğrafya"], ["Nüfus bilimi", "demografi"], ["Ekonomi bilimi (ekonomik coğrafyanın yardımcısı)", "iktisat"], ["Yerleşme coğrafyasıyla çalışan, kazı yapan bilim", "arkeoloji"], ["Kültürel coğrafyayla çalışan dil bilimi", "filoloji"]]
  };

  // =====================================================================
  // c4 · Niçin coğrafya öğrenmeliyiz? + Bozkurt seli
  // =====================================================================
  const YAGIS = [["Bartın-Ulus", 33.7, 318.6, 487.9], ["Kastamonu-Bozkurt", 31.5, 420.6, 773.7], ["Kastamonu-Küre", 31.4, 382.1, 771.0], ["Sinop-Ayancık", 55.7, 301.3, 863.8]];
  const SEFLIK = [["Abana", 1722, 221, 1072], ["Bozkurt", 8279, 389, 2105], ["Göynük", 5645, 762, 974], ["Şeyhşaban", 4702, 692, 628], ["Tezcan", 4572, 296, 1403]];
  const KAZANIM = ["Doğa olaylarının risk ve fırsatlarını analiz edebilmek", "Doğal ortamın sınırlılıklarını görebilmek", "İnsan faaliyetlerinin çevreye oluşturduğu tehditleri görebilmek", "Haritaları kullanabilmek",
    "Olayları mekânla ilişkilendirebilmek", "Olayları yerel, bölgesel ve küresel ölçekte kavrayabilmek", "Doğal ve beşerî unsurları bütün olarak görebilmek", "Vatanseverlik bilincinin oluşmasına katkı"];
  const KAZANIM_DEGIL = ["Hücrenin yapısını mikroskopta incelemek", "Kimyasal tepkime denklemi denkleştirmek", "Şiirde uyak türlerini bulmak", "Üslü sayılarla işlem yapmak", "Yabancı dilde fiil çekimi yapmak", "Elektrik devresinde direnç hesaplamak"];
  const SEL_SEBEP = ["Yağışın çok fazla olması", "Ezine Çayı yatağının daraltılması", "Yerleşmenin vadi tabanına kurulması", "Depolardaki tomrukların su kanallarını tıkaması", "Köprülerin alçak olması"];
  const SEL_DEGIL = ["Volkanik patlama olması", "Uzun süren kuraklık yaşanması", "Buzulların ilçe merkezine inmesi", "Deniz suyunun çekilmesi", "Köprülerin çok yüksek yapılması", "Dere yatağının genişletilmesi", "Evlerin vadiden uzakta, yamaç üstünde kurulması"];

  const c4 = {
    id: "c4", ad: "Niçin Coğrafya Öğrenmeliyiz?", sayfa: "21-23",
    anlatim: `
<p>İnsanlar çok soğuk yerlerden çok sıcak yerlere, deniz kıyısından <b>6000 metre</b> yüksekliğe kadar geniş bir alanda yaşar. Bilim, teknoloji ve nüfus arttıkça yaşam alanları genişliyor, <b>doğal kaynaklar daha çok kullanılıyor</b>.</p>
<p>Bugün bir yılda tükettiğimiz doğal kaynak, Dünya'nın bir yılda ürettiğinden <b>fazla</b>. Bu, insanlığın geleceği için büyük bir tehdit. Bu yüzden insan–doğa etkileşimini inceleyen coğrafyanın önemi artıyor.</p>
<h3>Coğrafyanın sorduğu sorular</h3>
<p>Ne? Nerede? Ne zaman? Neden orada? Neden önemli? Bulunduğu ortamın özellikleri neler? Doğal ve beşerî ortamlarla nasıl ilişkili?</p>
${sekilSorular}
<h3>Coğrafi bakış açısı olan insan ne yapar?</h3>
<ul>
<li>Doğadaki olayların getirdiği <b>risk ve fırsatları</b> analiz eder.</li>
<li>Doğal ortamın <b>sınırlarını</b> ve insanın çevreye verdiği <b>tehditleri</b> görür.</li>
<li><b>Harita</b> kullanır.</li>
<li>Olayları <b>mekânla ilişkilendirir</b>; <b>yerel, bölgesel ve küresel</b> ölçekte düşünür.</li>
</ul>
<p>Kazançları: <b>sürdürülebilir</b> bir Dünya, kaynakların iyi yönetilmesi, refahın yükselmesi, güçlü devletler ve <b>vatanseverlik bilinci</b>.</p>
<h3>Örnek olay: Bozkurt seli (Kastamonu, Ağustos 2021)</h3>
<p>Bozkurt, Kastamonu'nun kuzeyindedir; yüz ölçümü <b>296 km²</b>. İlçe merkezi kıyıdan 2 km içeride, <b>Ezine Çayı vadisindedir</b>. Sel <b>11 Ağustos 2021</b> günü oldu.</p>
<table>
<tr><th>Yer</th><th>Ağustos ort. (son 5 yıl)</th><th>10-12 Ağustos 2021</th><th>Yıllık ort.</th></tr>
${YAGIS.map(y => `<tr><td>${y[0]}</td>${y.slice(1).map(v => `<td>${vir(v.toFixed(1))}</td>`).join("")}</tr>`).join("")}
</table>
<p class="soluk">Yağış miktarları milimetre (mm) cinsindendir.</p>
${sekilYagis}
<p>Bozkurt'ta <b>3 günde</b> yağan yağmur, bir yıllık yağışın yarısından fazlaydı.</p>
<h3>Sel neden bu kadar yıkıcı oldu?</h3>
<p>En başta gelen sebep <b>aşırı yağıştır</b> (doğal). Kaybı büyüten beşerî etkenler: dere yatağının daraltılması, evlerin vadi tabanına kurulması, depolardaki tomrukların suya kapılıp kanalları tıkaması ve köprülerin alçak olması.</p>
${sekilSel}
<p>Selde toplam <b>82 vatandaşımız</b> hayatını kaybetti (Kastamonu 71, Sinop 10, Bartın 1); 16 kayıp ihbarı yapıldı (Kastamonu 10, Sinop 6). Bilgi, 21.08.2021 tarihli AFAD açıklamasına dayanır.</p>
<h3>Orman durumu (tablo okuma)</h3>
<table>
<tr><th>Şeflik</th><th>Ağaçlı (ha)</th><th>Ağaçsız (ha)</th><th>Ormansız (ha)</th></tr>
${SEFLIK.map(s => `<tr><td>${s[0]}</td><td>${bin(s[1])}</td><td>${bin(s[2])}</td><td>${bin(s[3])}</td></tr>`).join("")}
</table>
<p><b>Ormanlık alan = ağaçlı + ağaçsız.</b> Genel alan = ormanlık + ormansız. Bozkurt şefliği: 8.279 + 389 = <b>8.668 ha</b> ormanlık; 8.668 + 2.105 = <b>10.773 ha</b> genel alan. Ormanların geniş olması ilçede ormancılığı geliştirmiştir.</p>
<p><b>Ders:</b> Doğayı tanıyarak yapılan <b>mekânsal planlama</b> (nereye ev, nereye yol, dereye ne kadar yer) kayıpları azaltır.</p>
${hatirla("Yağış nasıl ölçülür?", "1 mm yağış, düz bir zeminde 1 metrekareye 1 litre su düşmesi demektir. 420,6 mm: her metrekareye yaklaşık 420 litre su!")}
${karistirma([
  "Selin <b>ana sebebi</b> yağıştır; beşerî etkenler <b>etkiyi artırmıştır</b>.",
  "<b>Ağaçsız orman alanı</b> ile <b>ormansız alan</b> farklıdır; ilki ormanlık alana dâhildir.",
  "Grafikteki 420,6 mm üç günlük; 773,7 mm ise bir yıllık ortalamadır."])}
${ozet(["Kaynak tüketimi artıyor; coğrafya bu yüzden önemli.", "Coğrafi bakış: risk, fırsat, sınır, harita, mekân ilişkisi.", "Bozkurt: aşırı yağış + yanlış arazi kullanımı.", "Çözüm: coğrafi bakışla mekânsal planlama."])}`,
    basit: `<p>Coğrafya bilmeyen biri dere yatağının yanına ev yapar, çünkü orası düz ve boş görünür. Coğrafya bilen “Burası neden düz? Çünkü <b>su buradan geçiyor</b>.” der.</p>
<p>İşte coğrafya öğrenmek, <b>nerede yaşadığını okumayı</b> öğrenmektir: tehlikeyi de fırsatı da önceden görürsün.</p>`,
    maddeler: ["Kaynak tüketimi sorununu anlattım", "Coğrafyanın sorduğu soruları saydım", "Coğrafi bakış açısının kazandırdıklarını anlattım", "Bozkurt selinin doğal ve beşerî nedenlerini ayırdım", "Mekânsal planlamanın önemini anlattım"],
    sorular: [
      S(1, "Bozkurt ilçesi hangi ilimize bağlıdır?", ["Kastamonu", "Sinop", "Bartın", "Trabzon"], "Bozkurt, Kastamonu'nun kuzeyindedir."),
      S(1, "Bozkurt ilçe merkezi hangi çayın vadisindedir?", ["Ezine Çayı", "Bartın Çayı", "Menderes Çayı", "Porsuk Çayı"], "İlçe merkezi Ezine Çayı vadisindedir."),
      S(1, "Bozkurt selinde öncelikli sebep nedir?", ["Yağışın çok fazla olması", "Volkanik patlama", "Kuraklık", "Buzul erimesi"], "Kayıplarda öncelikli sebep aşırı yağıştır."),
      S(1, "Coğrafyanın sorduğu sorulardan biri hangisidir?", ["Neden orada?", "Kaç hücreli?", "Hangi uyak?", "Kaç elektronlu?"], "Coğrafya konum ve dağılışın nedenini sorar."),
      S(1, "Günümüzde yıllık doğal kaynak tüketimi için hangisi doğrudur?", ["Dünya'nın bir yılda ürettiğinden fazladır", "Dünya'nın bir yılda ürettiğinden çok azdır", "Dünya'nın ürettiğine tam eşittir", "Her yıl sıfıra yaklaşmaktadır"], "Tüketim üretimi aşıyor; bu büyük bir tehdit."),
      K(1, "Bozkurt seli hangi yılda oldu?", ["2021"], "11 Ağustos 2021."),
      S(1, "Coğrafi bakış açısına sahip biri hangisini yapabilir?", ["Haritaları kullanarak olayları mekânla ilişkilendirir", "Bütün doğa olaylarını durdurur", "Depremin gününü kesin olarak söyler", "Yağışın miktarını değiştirir"], "Coğrafya doğayı durdurmaz; anlamayı ve önlem almayı sağlar."),
      S(2, "Aşağıdakilerden hangisi Bozkurt selinin etkisini artıran beşerî etkenlerden biridir?", ["Dere yatağının daraltılması", "Aşırı yağış", "İlçenin Karadeniz'e yakın olması", "Vadinin doğal eğimi"], "Yatağı daraltan insandır; diğerleri doğaldır."),
      S(2, "Bozkurt selinde köprülerle ilgili sorun neydi?", ["Alçak olmaları", "Çok yüksek olmaları", "Hiç köprü olmaması", "Ahşaptan yapılmaları"], "Alçak köprüler selin etkisini artırdı."),
      S(2, "Aşağıdakilerden hangisi Bozkurt selinin doğal nedenidir?", ["Kısa sürede çok yağış düşmesi", "Evlerin vadi tabanına kurulması", "Tomrukların depolarda tutulması", "Köprülerin alçak yapılması"], "Yağış doğal; diğerleri insan kararıdır."),
      S(2, "Tomruklar sel sırasında neye yol açtı?", ["Su kanallarını tıkadı", "Suyu toprağa emdirdi", "Yağışı azalttı", "Dere yatağını genişletti"], "Akıntıya kapılan tomruklar kanalları tıkadı."),
      K(2, "Bozkurt selinde toplam kaç vatandaşımız hayatını kaybetti?", ["82"], "71 + 10 + 1 = 82."),
      S(2, "Coğrafya bilgisi olan toplumlar için tarih boyunca görülen hangisidir?", ["Kaynaklarını daha iyi yönetip güçlü devletler kurmaları", "Doğal kaynak kullanmamaları", "Hiç doğal afet yaşamamaları", "Başka bilimlere gerek duymamaları"], "Kitaba göre kaynak yönetimi, refah ve güçlü devlet ilişkilidir."),
      S(2, "“Yerel, bölgesel ve küresel” sözcükleri neyi anlatır?", ["Olayların farklı büyüklükteki alanlarda ele alınmasını", "Olayların oluş saatlerini", "Üç farklı bilim dalını", "Üç farklı iklim tipini"], "Bunlar olayı hangi ölçekte incelediğimizi gösterir."),
      S(2, "Aşağıdakilerden hangisi benzer sel kayıplarını azaltmaya yönelik doğru bir adımdır?", ["Dere yatağına yapı yapmamak", "Dere yatağını daraltmak", "Köprüleri daha alçak yapmak", "Tomrukları dere kenarında depolamak"], "Suya yer bırakmak riski azaltır."),
      S(2, "Coğrafya öğrenmenin hangi bilincin oluşmasında da rolü vardır?", ["Vatanseverlik", "Bencillik", "Tüketim tutkusu", "Kayıtsızlık"], "Coğrafya bilgisi vatanseverlik bilincini destekler."),
      sayiK(2, "Bozkurt şefliğinde 8279 ha ağaçlı, 389 ha ağaçsız orman alanı vardır. Toplam ormanlık alan kaç hektardır?", 8668, "8.279 + 389 = 8.668 ha."),
      sayiK(2, "Selde kayıp ihbarı Kastamonu'da 10, Sinop'ta 6 kişidir. Toplam kaç kayıp ihbarı vardır?", 16, "10 + 6 = 16."),
      S(3, "Tabloya göre 10-12 Ağustos 2021'de en çok yağış alan yer hangisidir?", ["Kastamonu-Bozkurt", "Kastamonu-Küre", "Bartın-Ulus", "Sinop-Ayancık"], "Bozkurt 420,6 mm ile birincidir."),
      S(3, "Tabloya göre yıllık ortalama yağışı en yüksek yer hangisidir?", ["Sinop-Ayancık", "Kastamonu-Bozkurt", "Kastamonu-Küre", "Bartın-Ulus"], "Ayancık 863,8 mm ile en yüksektir."),
      S(3, "Bozkurt'ta 3 günde 420,6 mm yağdı; yıllık ortalama 773,7 mm. Hangisi doğrudur?", ["3 günde yıllık yağışın yarısından fazlası düştü", "3 günde bir yıllık yağıştan fazlası düştü", "3 günde yıllık yağışın onda biri düştü", "3 günlük yağış ağustos ortalamasının altındaydı"], "773,7'nin yarısı yaklaşık 387'dir; 420,6 bundan büyüktür."),
      sayiK(3, "Bozkurt'ta 10-12 Ağustos yağışı 420,6 mm, ağustos ortalaması 31,5 mm'dir. Fark kaç mm'dir?", 389.1, "420,6 − 31,5 = 389,1 mm."),
      S(3, "Bozkurt seli örneğinden çıkarılacak en doğru sonuç hangisidir?", ["Doğal koşullar ile yanlış beşerî kararlar birleşince zarar büyür", "Afet zararı yalnızca doğaya bağlıdır, insan etkisizdir", "Yağışlı yerlerde hiç kimse yaşayamaz", "Ormanlar selin tek sebebidir"], "Doğal ve beşerî etkenler birlikte değerlendirilmelidir."),
      S(3, "Aşağıdakilerden hangisi coğrafi bakış açısıyla yapılmış bir planlamadır?", ["Yerleşimi taşkın riski olan vadi tabanının dışına kurmak", "Düz olduğu için dere yatağını konut alanı yapmak", "Daha fazla yer açmak için çayı dar bir kanala sıkıştırmak", "Yağış verilerine bakmadan köprü yapmak"], "Riski bilip yer seçmek coğrafi planlamadır."),
      S(3, "“Sürdürülebilir Dünya” ne demeye en yakındır?", ["Kaynakları gelecek kuşaklara da yetecek biçimde kullanmak", "Kaynakları olabildiğince hızlı tüketmek", "Yeni yerleşme kurmayı tümüyle yasaklamak", "Yalnızca bugünün ihtiyacını düşünmek"], "Sürdürülebilirlik geleceği de gözetmektir.")
    ],
    acik: [
      A("Coğrafya öğrenmenin neden gerekli olduğunu en az üç gerekçeyle açıklayınız.", ["Kaynak tüketimi ve Dünya'nın geleceği", "Doğa olaylarında risk ve fırsatları görme", "Harita kullanma ve mekânla ilişkilendirme", "Kaynak yönetimi, refah ya da vatanseverlik"]),
      A("Bozkurt selinde etkili olan doğal koşullar ile beşerî faaliyetleri ve aralarındaki ilişkiyi yazınız.", ["Doğal: aşırı yağış (ve vadi ortamı)", "Beşerî: yatağın daraltılması ve vadi tabanında yerleşme", "Beşerî: tomrukların tıkaması ve alçak köprüler", "Beşerî etkenlerin doğal olayın zararını büyüttüğünü belirtme"]),
      A("Bozkurt'ta benzer bir afetin kayıplarını azaltmak için nasıl bir mekânsal planlama önerirsiniz?", ["Dere yatağını daraltmamak", "Yerleşimi riskli vadi tabanından uzaklaştırmak", "Köprüleri yükseltmek", "Tomruk depolarını su yolundan uzak tutmak"]),
      A("Yaşadığınız yerde coğrafi bakış açısıyla görebildiğiniz bir risk ve bir fırsat yazıp açıklayınız.", ["Yeri belirtme", "Bir risk ve nedeni", "Bir fırsat ve nedeni", "Doğal ve beşerî ortam ilişkisini kurma"])
    ],
    uret: n => uret("c4", [
      () => hangisi(1, "Aşağıdakilerden hangisi coğrafya öğrenmenin kazandırdıklarından biridir?", KAZANIM, KAZANIM_DEGIL, d => `“${d}” coğrafi bakışın kazancıdır; diğerleri başka derslerin işidir.`),
      () => hangisi(2, "Aşağıdakilerden hangisi Bozkurt selinin zararını artıran etkenlerden biridir?", SEL_SEBEP, SEL_DEGIL, d => `Selin etkenleri arasında: ${d.toLocaleLowerCase("tr")}.`),
      () => { const [a, b] = karis(YAGIS), i = sec([1, 2, 3]), ad = ["", "son 5 yılın ağustos ayı yağış ortalaması", "10-12 Ağustos 2021 yağışı", "yıllık ortalama yağışı"][i];
        const [buyuk, kucuk] = a[i] > b[i] ? [a, b] : [b, a], fark = Math.round((buyuk[i] - kucuk[i]) * 10) / 10;
        return sayiK(3, `Tabloya göre ${ad}: ${buyuk[0]} ${vir(buyuk[i].toFixed(1))} mm, ${kucuk[0]} ${vir(kucuk[i].toFixed(1))} mm. Fark kaç mm'dir?`, fark, `${vir(buyuk[i].toFixed(1))} − ${vir(kucuk[i].toFixed(1))} = ${vir(fark)} mm.`); },
      () => { const y = sec(YAGIS), fark = Math.round((y[3] - y[2]) * 10) / 10;
        return sayiK(3, `${y[0]} için yıllık ortalama yağış ${vir(y[3].toFixed(1))} mm, 10-12 Ağustos 2021 yağışı ${vir(y[2].toFixed(1))} mm'dir. Yıllık ortalama, bu üç günlük yağıştan kaç mm fazladır?`, fark, `${vir(y[3].toFixed(1))} − ${vir(y[2].toFixed(1))} = ${vir(fark)} mm.`); },
      () => { const [ad, li, siz] = sec(SEFLIK); return sayiK(2, `${ad} şefliğinde ${li} ha ağaçlı, ${siz} ha ağaçsız orman alanı vardır. Ormanlık alan toplamı kaç hektardır?`, li + siz, `${bin(li)} + ${bin(siz)} = ${bin(li + siz)} ha.`); },
      () => { const [ad, li, siz, yok] = sec(SEFLIK); return sayiK(3, `${ad} şefliğinde genel alan ${li + siz + yok} ha, ormansız alan ${yok} ha'dır. Ormanlık alan kaç hektardır?`, li + siz, `${bin(li + siz + yok)} − ${bin(yok)} = ${bin(li + siz)} ha.`); },
      () => { const [a, b] = karis(SEFLIK), t = s => s[1] + s[2], [x, y] = t(a) > t(b) ? [a, b] : [b, a]; return sayiK(3, `${x[0]} şefliğinin ormanlık alanı ${t(x)} ha, ${y[0]} şefliğininki ${t(y)} ha'dır. Fark kaç hektardır?`, t(x) - t(y), `${bin(t(x))} − ${bin(t(y))} = ${bin(t(x) - t(y))} ha.`); },
      () => { const dort = karis(YAGIS), i = sec([1, 2, 3]), enAz = Math.random() < 0.5, sira = dort.slice().sort((a, b) => enAz ? a[i] - b[i] : b[i] - a[i]); const ad = ["", "ağustos ayı yağış ortalaması", "10-12 Ağustos 2021 yağışı", "yıllık ortalama yağışı"][i];
        return S(2, `Bozkurt seli tablosuna göre ${ad} en ${enAz ? "az" : "fazla"} olan yer hangisidir?`, sira.map(s => s[0]), `${sira[0][0]}: ${vir(sira[0][i].toFixed(1))} mm.`); }
    ], n),
    kartlar: [["Bozkurt'un bağlı olduğu il", "Kastamonu"], ["Bozkurt merkezinin kurulduğu vadinin çayı", "Ezine Çayı"], ["Bozkurt selinin yılı", "2021"], ["Selde hayatını kaybeden toplam vatandaş", "82"], ["10-12 Ağustos'ta Bozkurt'a düşen yağış", "420,6 mm"], ["Bozkurt'un yıllık ortalama yağışı", "773,7 mm"], ["Bozkurt selinin öncelikli sebebi", "aşırı yağış"], ["Ağaçlı + ağaçsız orman alanı", "ormanlık alan"], ["Konum ve dağılışın nedenini soran coğrafya sorusu", "Neden orada?"], ["Kaynakları geleceği de düşünerek kullanma", "sürdürülebilirlik"], ["Olayları farklı büyüklükte alanlarda düşünme", "yerel, bölgesel, küresel"]]
  };

  // =====================================================================
  // c5 · Coğrafya biliminin gelişimi
  // =====================================================================
  const CAG = [["Yazının icadı ve ilk medeniyet kentleri", "Eski Çağ"], ["Dünya'nın şekli ve boyutlarının ele alınmaya başlanması", "Eski Çağ"], ["Eratosthenes, Strabon ve Batlamyus'un çalışmaları", "Eski Çağ"],
    ["İpek ve Baharat yolları ile büyük göçler", "Orta Çağ"], ["Namaz vakti ve hac yolu ihtiyacının coğrafyaya ilgiyi artırması", "Orta Çağ"], ["Biruni, İdrisi ve İbni Battuta'nın çalışmaları", "Orta Çağ"],
    ["Rönesans, reform ve sömürgecilik hareketleri", "Yeni Çağ"], ["Kristof Kolomb ve Magellan gibi denizcilerin keşifleri", "Yeni Çağ"], ["Piri Reis, Ortelius ve Kâtip Çelebi'nin eserleri", "Yeni Çağ"],
    ["Fransız İhtilali ve Sanayi Devrimi'nin etkileri", "Yakın Çağ"], ["Coğrafyanın yöntem ve bölümlerinin bugünkü şeklini alması", "Yakın Çağ"], ["Humboldt, Ritter ve Ratzel'in çalışmaları", "Yakın Çağ"]];
  const KISI_CAG = [["Eratosthenes", "Eski Çağ"], ["Strabon", "Eski Çağ"], ["Batlamyus", "Eski Çağ"], ["Biruni", "Orta Çağ"], ["Muhammed İdrisi", "Orta Çağ"], ["İbni Battuta", "Orta Çağ"], ["İbni Haldun", "Orta Çağ"], ["Harizmi", "Orta Çağ"],
    ["Piri Reis", "Yeni Çağ"], ["Kâtip Çelebi", "Yeni Çağ"], ["Evliya Çelebi", "Yeni Çağ"], ["Ortelius", "Yeni Çağ"], ["Carl Ritter", "Yakın Çağ"], ["Von Humboldt", "Yakın Çağ"], ["Friedrich Ratzel", "Yakın Çağ"]];
  const ESER = [["Coğrafya terimini ilk kez kullanan", "Eratosthenes"], ["Amasyalı olan Eski Çağ coğrafyacısı", "Strabon"], ["Ders kitabında “İskenderiyeli” diye anılan coğrafyacı", "Batlamyus"], ["Seyahatname'nin yazarı", "Evliya Çelebi"],
    ["Cihannüma adlı coğrafya eserinin yazarı", "Kâtip Çelebi"], ["Kitab-ı Bahriye adlı denizcilik eserinin yazarı", "Piri Reis"], ["1304 doğumlu, gezileriyle tanınan Orta Çağ seyyahı", "İbni Battuta"], ["Sicilya kralı için dünya haritası hazırlayan bilgin", "Muhammed İdrisi"]];
  const CUMHURIYET = ["Besim Darkot", "Faik Sabri Duran", "Reşat İzbırak", "Sırrı Erinç"];
  const SIRALI = [["Eratosthenes", -276], ["Strabon", -64], ["Batlamyus", 100], ["Biruni", 973], ["Muhammed İdrisi", 1100], ["İbni Battuta", 1304], ["Piri Reis", 1470], ["Ortelius", 1527], ["Kâtip Çelebi", 1609], ["Von Humboldt", 1769], ["Carl Ritter", 1779], ["P. V. Blache", 1845], ["C. O. Sauer", 1889]];

  const c5 = {
    id: "c5", ad: "Coğrafya Biliminin Gelişimi", sayfa: "24-27",
    anlatim: `
<p>Coğrafya Dünya'nın en eski bilimlerinden biridir. Sözcük, Eski Yunanca <b>geo</b> (yer) ve <b>graphein</b> (tasvir etmek) sözcüklerinden gelir. Terimi ilk kez Eski Çağ'da <b>Eratosthenes</b> kullanmıştır.</p>
${sekilKelime}
<p>Her çağda coğrafyayı geliştiren etkenler, coğrafya anlayışı ve yöntemler değişmiştir.</p>
${sekilCaglar}
<h3>Eski Çağ</h3>
<ul>
<li>Yöntem: gezilip görülen yerleri <b>tasvir etme</b> ve <b>haritalama</b>.</li>
<li>Etkenler: Anadolu, Mezopotamya ve Mısır'da kentlerin kurulup ilk medeniyetlerin doğması, ticaretin gelişmesi, <b>yazının icadı</b>.</li>
<li>Konular: yer tasvirleri, Dünya'nın şekli ve boyutları, <b>koordinat sistemi</b>, yönler.</li>
<li>İlk coğrafi fikirler: <b>Tales, Heredot, Aristoteles</b>. Dönemin en önemli coğrafyacıları: <b>Eratosthenes, Amasyalı Strabon, İskenderiyeli Batlamyus</b>.</li>
</ul>
<h3>Orta Çağ</h3>
<ul>
<li>Etkenler: <b>İpek ve Baharat yolları</b>, büyük göçler.</li>
<li><b>Müslüman bilginlerin</b> rolü büyüktür. Namaz vakitleri, oruç süresi ve hac yollarını belirleme ihtiyacı coğrafyaya ilgiyi artırdı.</li>
<li>Bilim insanları: <b>Harizmi, Biruni, İbni Haldun, Muhammed İdrisi</b>; seyyahlar: <b>İbni Battuta, Mesudi</b>.</li>
</ul>
<h3>Yeni Çağ</h3>
<ul>
<li>Etkenler: <b>Rönesans ve reform</b> ile gelen aydınlanma, <b>sömürgecilik</b>.</li>
<li>Denizciler: <b>Kristof Kolomb, Magellan, Piri Reis</b>.</li>
<li><b>Ortelius</b> ve <b>Kâtip Çelebi</b> harita ve eserleriyle, <b>Evliya Çelebi</b> <i>Seyahatname</i> ile katkı verdi.</li>
</ul>
<h3>Yakın Çağ</h3>
<ul>
<li>Etkenler: <b>Fransız İhtilali, Sanayi Devrimi</b>, bilim-teknoloji ve ulaşımın gelişmesiyle <b>bilimsel keşif gezileri</b>.</li>
<li>Artık olayların <b>sebep ve sonuçları</b> incelendi; yöntemler oluştu; konular ve bölümler <b>bugünkü şeklini</b> aldı.</li>
<li>Öncü Alman bilim insanları: <b>Von Humboldt, Carl Ritter, Friedrich Ratzel</b>.</li>
</ul>
<h3>Cumhuriyet Dönemi ve bugün</h3>
<p>Türkiye'de <b>Besim Darkot, Faik Sabri Duran, Reşat İzbırak, Sırrı Erinç</b> önemli katkılar yaptı. Bugün coğrafya; doğal ve beşerî sistemleri ve etkileşimlerini inceleyen, dağılışı ortaya koyan, <b>neden-sonuç</b> sorgulayan, konuları <b>sistemli</b> ele alan, çok dallı bir bilimdir.</p>
<h3>Kim ne yaptı? (ek bilgi: kitap bunları araştırmanı ister)</h3>
<table>
<tr><th>Kişi (yaşadığı yıllar)</th><th>Akılda tut</th></tr>
<tr><td>Eratosthenes (MÖ 276 – MÖ 194)</td><td>“Coğrafya” terimi; Dünya'nın çevresini hesapladı</td></tr>
<tr><td>Strabon (MÖ 64 – MS 24)</td><td>Amasyalı; <i>Geographika</i></td></tr>
<tr><td>Batlamyus (100 – 170)</td><td>Enlem-boylamlı yer listeleri ve harita çalışmaları</td></tr>
<tr><td>Biruni (973 – 1048)</td><td>Dünya'nın boyutunu ölçme çalışması</td></tr>
<tr><td>M. İdrisi (1100 – 1166)</td><td>Sicilya kralı için dünya haritası</td></tr>
<tr><td>İbni Battuta (1304 – 1369)</td><td>Uzun gezilerini anlatan seyahat kitabı</td></tr>
<tr><td>Piri Reis (1470 – 1554)</td><td>1513 dünya haritası, <i>Kitab-ı Bahriye</i></td></tr>
<tr><td>A. Ortelius (1527 – 1598)</td><td>İlk modern atlas sayılan eser</td></tr>
<tr><td>Kâtip Çelebi (1609 – 1657)</td><td><i>Cihannüma</i></td></tr>
<tr><td>Humboldt (1769 – 1859), Ritter (1779 – 1859)</td><td>Modern coğrafyanın kurucularından</td></tr>
<tr><td>P. V. Blache (1845 – 1918)</td><td>Fransız coğrafya okulunun öncüsü</td></tr>
<tr><td>C. O. Sauer (1889 – 1975)</td><td>Amerikalı; kültürel coğrafya</td></tr>
</table>
${hatirla("Tarih çağları", "Sıra: Eski Çağ → Orta Çağ → Yeni Çağ → Yakın Çağ. MÖ yıllarında sayı büyüdükçe daha eskiye gidilir: MÖ 276, MÖ 64'ten öncedir.")}
${karistirma([
  "<b>Eratosthenes</b> terimi ilk kullanan; <b>Strabon</b> Amasyalı; <b>Batlamyus</b> İskenderiyeli.",
  "<b>Evliya Çelebi</b> → Seyahatname; <b>Kâtip Çelebi</b> → harita ve eserler (Cihannüma).",
  "<b>Yeni Çağ</b> = keşifler; <b>Yakın Çağ</b> = yöntem ve neden-sonuç.",
  "<b>Piri Reis</b> Yeni Çağ'dadır, Orta Çağ'da değil."])}
${ozet(["geo (yer) + graphein (tasvir).", "Eski: tasvir ve harita. Orta: ticaret yolları, Müslüman bilginler. Yeni: keşifler. Yakın: bilimsel yöntem.", "Cumhuriyet: Darkot, Duran, İzbırak, Erinç."])}`,
    basit: `<p>Coğrafyayı büyüyen bir çocuk gibi düşün:</p>
<ul><li><b>Eski Çağ:</b> gördüğünü anlatıp çiziyor.</li><li><b>Orta Çağ:</b> uzak yollara çıkıyor, hesap yapıyor.</li><li><b>Yeni Çağ:</b> okyanuslara açılıyor, yeni yerler keşfediyor.</li><li><b>Yakın Çağ:</b> “Neden?” diye soruyor, bilim insanı oluyor.</li></ul>`,
    maddeler: ["Coğrafya sözcüğünün kökenini söyledim", "Eski Çağ'ın özelliklerini ve isimlerini anlattım", "Orta Çağ'da Müslüman bilginlerin rolünü anlattım", "Yeni ve Yakın Çağ farkını söyledim", "Cumhuriyet Dönemi coğrafyacılarından örnek verdim"],
    sorular: [
      S(1, "Coğrafya terimini ilk kez kullanan kişi kimdir?", ["Eratosthenes", "Strabon", "Batlamyus", "Piri Reis"], "Terimi Eski Çağ'da ilk kez Eratosthenes kullandı."),
      S(1, "Eski Yunancada “geo” ne demektir?", ["Yer", "Su", "Gök", "İnsan"], "geo = yer."),
      S(1, "“graphein” ne anlama gelir?", ["Tasvir etmek", "Ölçmek", "Gezmek", "Saymak"], "graphein = tasvir etmek."),
      S(1, "Seyahatname adlı eserin yazarı kimdir?", ["Evliya Çelebi", "Kâtip Çelebi", "Piri Reis", "Biruni"], "Seyahatname Evliya Çelebi'nindir."),
      S(1, "Amasyalı olan Eski Çağ coğrafyacısı kimdir?", ["Strabon", "Eratosthenes", "Batlamyus", "Tales"], "Amasyalı Strabon."),
      K(1, "Orta Çağ'ın gezgini İbni …?", ["battuta", "ibni battuta", "ibn battuta"], "İbni Battuta."),
      S(1, "Aşağıdakilerden hangisi Cumhuriyet Dönemi coğrafyacılarındandır?", ["Sırrı Erinç", "Carl Ritter", "Batlamyus", "Magellan"], "Sırrı Erinç Türk coğrafyacıdır."),
      S(2, "Coğrafi bilgilerin daha çok yer tasviri ve haritalamayla ortaya konduğu çağ hangisidir?", ["Eski Çağ", "Orta Çağ", "Yeni Çağ", "Yakın Çağ"], "Eski Çağ'ın temel yaklaşımı tasvir ve haritalamadır."),
      S(2, "İpek Yolu ve Baharat Yolu ticaretinin coğrafyayı geliştirdiği dönem hangisidir?", ["Orta Çağ", "Eski Çağ", "Yeni Çağ", "Yakın Çağ"], "Kitapta bu etken Orta Çağ'da verilir."),
      S(2, "Orta Çağ'da coğrafyaya ilgiyi artıran ihtiyaçlardan biri hangisidir?", ["Hac yollarının belirlenmesi", "Fabrikalara ham madde bulunması", "Uydu fırlatılması", "Demir yolu yapılması"], "Namaz vakti, oruç süresi ve hac yolları ilgiyi artırdı."),
      S(2, "Rönesans, reform ve sömürgecilik hareketleri hangi çağda coğrafyayı etkiledi?", ["Yeni Çağ", "Eski Çağ", "Orta Çağ", "Yakın Çağ"], "Bunlar Yeni Çağ'ın etkenleridir."),
      S(2, "Fransız İhtilali ve Sanayi Devrimi'nin etkilerinin görüldüğü çağ hangisidir?", ["Yakın Çağ", "Yeni Çağ", "Orta Çağ", "Eski Çağ"], "Yakın Çağ."),
      S(2, "Aşağıdakilerden hangisi Yakın Çağ'da öne çıkan bir Alman coğrafyacıdır?", ["Carl Ritter", "Ortelius", "Kolomb", "Mesudi"], "Humboldt, Ritter, Ratzel Alman bilim insanlarıdır."),
      S(2, "Aşağıdakilerden hangisi Orta Çağ bilginlerindendir?", ["Biruni", "Strabon", "Kâtip Çelebi", "Ratzel"], "Biruni (973-1048) Orta Çağ'dadır."),
      K(2, "Yazının icadı coğrafyanın gelişmesinde hangi çağın etkenlerindendir? (… Çağ)", ["eski", "eski çağ"], "Eski Çağ."),
      S(2, "Aşağıdakilerden hangisi Eski Çağ'da coğrafyanın başlıca konularından biridir?", ["Dünya'nın şekli ve boyutları", "Coğrafi Bilgi Sistemleri", "Uzaktan algılama", "Sanayi şehirlerinin planlanması"], "Dünya'nın şekli, koordinat sistemi ve yönler ele alındı."),
      S(2, "Piri Reis hangi yönüyle coğrafyanın gelişmesine öncülük etmiştir?", ["Denizciliği ve haritaları", "Toprak analizleri", "Nüfus sayımları", "Uydu görüntüleri"], "Piri Reis denizci ve haritacıdır."),
      K(2, "Cihannüma adlı eseriyle tanınan Osmanlı bilgini kimdir?", ["kâtip çelebi", "katip çelebi"], "Kâtip Çelebi."),
      S(3, "Gelişmeleri eskiden yeniye sıralayınız: I. Uzun deniz seyahatleri ve keşifler  II. Fransız İhtilali ve Sanayi Devrimi  III. Yazının icadı  IV. İpek ve Baharat yolları", ["III – IV – I – II", "III – I – IV – II", "IV – III – I – II", "III – IV – II – I"], "Eski (III), Orta (IV), Yeni (I), Yakın (II)."),
      S(3, "Aşağıdaki sıralamalardan hangisi eskiden yeniye doğrudur?", ["Strabon – Biruni – Piri Reis – Humboldt", "Biruni – Strabon – Humboldt – Piri Reis", "Piri Reis – Biruni – Strabon – Humboldt", "Strabon – Piri Reis – Biruni – Humboldt"], "Strabon Eski, Biruni Orta, Piri Reis Yeni, Humboldt Yakın Çağ."),
      S(3, "Coğrafyada olayların sebep ve sonuçlarının ele alındığı, yöntemlerin oluştuğu dönem hangisidir?", ["Yakın Çağ", "Eski Çağ", "Orta Çağ", "Yeni Çağ"], "Bu özellikler Yakın Çağ'a aittir."),
      S(3, "Aşağıdakilerden hangisi günümüz coğrafyasının özelliği değildir?", ["Yalnızca gezilen yerleri anlatmakla yetinmesi", "Neden-sonuç ilişkilerini sorgulaması", "Mekânsal dağılışı ortaya koyması", "Konuları sistemli ele alması"], "Bugün coğrafya yalnızca tasvir yapmaz."),
      S(3, "Aşağıdaki eşleştirmelerden hangisi yanlıştır?", ["Evliya Çelebi – Eski Çağ", "Muhammed İdrisi – Orta Çağ", "Magellan – Yeni Çağ", "Carl Ritter – Yakın Çağ"], "Evliya Çelebi Yeni Çağ'dadır."),
      S(3, "Aşağıdakilerden hangisinde üçü de Orta Çağ'da coğrafyaya katkı vermiştir?", ["Harizmi – İbni Haldun – Mesudi", "Tales – Biruni – Kolomb", "İdrisi – Strabon – Ritter", "Battuta – Ortelius – Ratzel"], "Harizmi, İbni Haldun ve Mesudi Orta Çağ'dadır."),
      S(3, "Müslüman bilginlerin coğrafyaya katkısının öne çıktığı çağda aşağıdakilerden hangisi de görülmüştür?", ["Büyük göç hareketleri", "Sanayi Devrimi", "Yazının icadı", "Uydu teknolojisinin kullanılması"], "Orta Çağ'da büyük göçler de etkili olmuştur.")
    ],
    acik: [
      A("Coğrafya biliminin gelişiminde etkili olan temel etkenleri çağlara göre yazınız.", ["Eski Çağ: medeniyetler, ticaret, yazı", "Orta Çağ: İpek ve Baharat yolları, göçler, Müslüman bilginler", "Yeni Çağ: Rönesans, reform, sömürgecilik, keşifler", "Yakın Çağ: Fransız İhtilali, Sanayi Devrimi, bilimsel geziler"]),
      A("Türk-İslam bilim insanlarının coğrafyaya katkılarını örneklerle açıklayınız.", ["En az üç isim yazma", "Harita ya da ölçüm çalışmalarına örnek", "Seyahat eserlerine örnek", "Dinî ve ticari ihtiyaçların ilgiyi artırdığını belirtme"]),
      A("Eski Çağ'daki coğrafya anlayışı ile bugünkü coğrafya anlayışını karşılaştırınız.", ["Eski Çağ: tasvir ve haritalama", "Bugün: neden-sonuç ilişkisi", "Bugün: etkileşim ve mekânsal dağılış", "Bugün: sistemli ve çok dallı yapı"])
    ],
    uret: n => uret("c5", [
      () => eslestir(2, CAG, a => `“${a}” coğrafya tarihinde hangi çağa aittir?`, (a, b) => `${a}: ${b}.`),
      () => eslestir(1, KISI_CAG, a => `${a} hangi çağda coğrafyaya katkı vermiştir?`, (a, b) => `${a}: ${b}.`),
      () => eslestir(2, ESER, a => `${a} kimdir?`, (a, b) => `${a}: ${b}.`),
      () => hangisi(2, "Aşağıdakilerden hangisi Cumhuriyet Dönemi Türk coğrafyacılarındandır?", CUMHURIYET, ["Piri Reis", "Kâtip Çelebi", "Evliya Çelebi", "Biruni", "Carl Ritter", "Strabon"], d => `${d} Cumhuriyet Dönemi coğrafyacısıdır.`),
      () => { const dort = karis(SIRALI).slice(0, 4).sort((a, b) => a[1] - b[1]).map(x => x[0]), m = d => d.map(i => dort[i]).join(" – ");
        return S(3, `Şu kişiler eskiden yeniye nasıl sıralanır? ${karis(dort).join(", ")}`, [m([0, 1, 2, 3]), ...uc([m([1, 0, 2, 3]), m([0, 1, 3, 2]), m([3, 2, 1, 0]), m([0, 2, 1, 3]), m([2, 3, 0, 1])])], `Doğru sıra: ${m([0, 1, 2, 3])}.`); },
      () => ciftSoru(2, KISI_CAG, false, "Kişi → çağ"),
      () => ciftSoru(3, CAG, true, "Gelişme → çağ")
    ], n),
    kartlar: [["“Coğrafya” terimini ilk kullanan", "Eratosthenes"], ["Amasyalı coğrafyacı", "Strabon"], ["İskenderiyeli Eski Çağ coğrafyacısı", "Batlamyus"], ["geo", "yer"], ["graphein", "tasvir etmek"], ["Seyahatname'nin yazarı", "Evliya Çelebi"], ["Cihannüma'nın yazarı", "Kâtip Çelebi"], ["Kitab-ı Bahriye'nin yazarı", "Piri Reis"], ["İpek Yolu'nun coğrafyayı geliştirdiği çağ", "Orta Çağ"], ["Coğrafi keşiflerin çağı", "Yeni Çağ"], ["Coğrafyanın bugünkü şeklini aldığı çağ", "Yakın Çağ"], ["1304 doğumlu ünlü seyyah", "İbni Battuta"]]
  };

  window.DERSLER.push({
    id: "cografya", ad: "Coğrafya",
    uniteler: [{ id: "cog-t1", ad: "1. Tema: Coğrafyanın Doğası", konular: [c1, c2, c3, c4, c5] }]
  });
})();
