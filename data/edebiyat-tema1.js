// Türk Dili ve Edebiyatı 9 · 1. Tema: Sözün İnceliği
// Konu sırası ve bilgiler MEB 9. Sınıf Türk Dili ve Edebiyatı Ders Kitabı (Türkiye Yüzyılı Maarif Modeli), s. 12-71.
// Anlatım, örnekler, şekiller ve sorular kitaptan kopyalanmadan yeniden yazıldı; örnek dizeler özgündür.
(function () {
  const { sec, karis, S, K, A, uret, svg, yazi, kutu, cizgi, ok, dikeyAkis, hatirla, karistirma, ozet } = window.ORTAK;

  const ornek = (baslik, adimlar) => `<h3>✏️ Örnek: ${baslik}</h3><ol>${adimlar.map(x => `<li>${x}</li>`).join("")}</ol>`;
  const tablo = (basliklar, satirlar) => `<table><tr>${basliklar.map(x => `<th>${x}</th>`).join("")}</tr>${satirlar.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;

  // doğru/yanlış bankalarından soru: d ve y = [cümle, açıklama]
  const dogruYanlis = (baslik, d, y) => [
    () => { const a = sec(d); return S(2, `${baslik} ile ilgili aşağıdakilerden hangisi doğrudur?`, [a[0], ...karis(y).slice(0, 3).map(x => x[0])], a[1]); },
    () => { const a = sec(y); return S(2, `${baslik} ile ilgili aşağıdakilerden hangisi yanlıştır?`, [a[0], ...karis(d).slice(0, 3).map(x => x[0])], a[1]); }
  ];
  // eşleştirme tablosu: satır = [ipucu, karşılık]
  const eslestir = (z, soru, satirlar, cozum) => () => {
    const r = sec(satirlar), digerleri = karis([...new Set(satirlar.map(x => x[1]))].filter(x => x !== r[1])).slice(0, 3);
    return S(z, soru(r[0]), [r[1], ...digerleri], cozum ? cozum(r) : `${r[0]} → ${r[1]}.`);
  };

  // =====================================================================
  // e1 · Sanat ve güzel sanatlar
  // =====================================================================
  const sekilSanat = svg(150, "Güzel sanatların üç ana grubu",
    kutu(60, 4, 200, 30, "Güzel sanatlar", "r1") + cizgi(160, 34, 160, 50) + cizgi(55, 50, 265, 50) +
    [55, 160, 265].map(x => ok(x, 50, x, 72)).join("") +
    kutu(5, 74, 100, 30, "Plastik", "r0") + kutu(110, 74, 100, 30, "Fonetik", "r2") + kutu(215, 74, 100, 30, "Ritmik", "r3") +
    yazi(55, 124, "(görsel)") + yazi(160, 124, "(işitsel)") + yazi(265, 124, "(dramatik)") +
    yazi(55, 142, "resim, hat") + yazi(160, 142, "edebiyat") + yazi(265, 142, "tiyatro, bale"));

  const DALLAR = [["Resim", "plastik (görsel)"], ["Mimari", "plastik (görsel)"], ["Heykel", "plastik (görsel)"], ["Hat", "plastik (görsel)"], ["Kabartma", "plastik (görsel)"], ["Tezhip", "plastik (görsel)"], ["Minyatür", "plastik (görsel)"], ["Ebru", "plastik (görsel)"], ["Fotoğrafçılık", "plastik (görsel)"],
    ["Edebiyat", "fonetik (işitsel)"], ["Müzik", "fonetik (işitsel)"], ["Tiyatro", "ritmik (dramatik)"], ["Bale", "ritmik (dramatik)"], ["Dans", "ritmik (dramatik)"], ["Opera", "ritmik (dramatik)"], ["Sinema", "ritmik (dramatik)"]];
  const grup = g => DALLAR.filter(x => x[1].startsWith(g)).map(x => x[0]);
  const grupSoru = (ad, g) => () => { const d = sec(grup(g)); return S(1, `Aşağıdakilerden hangisi ${ad} sanatlardandır?`, [d, ...karis(DALLAR.filter(x => !x[1].startsWith(g)).map(x => x[0])).slice(0, 3)], `${d}, ${ad} sanatlar grubundadır.`); };

  const e1 = {
    id: "e1", ad: "Sanat, Güzel Sanatlar ve Edebiyat", sayfa: "22-24, 36",
    anlatim: `
<p>Bir şeyi sadece söylemek başka, onu <b>güzel</b> söylemek başkadır. İnsanlar çok eski çağlardan beri duygu, düşünce ve hayallerini farklı yollarla anlatmıştır: mağara duvarına resim çizmiş, kilime nakış işlemiş, türkü yakmış, şiir yazmıştır.</p>
<h3>Sanat nedir?</h3>
<p><b>Sanat</b>, insanın zihninde beliren duygu, düşünce ve hayallerin eserlere yansımasıdır.</p>
<ul>
<li>Amacı <b>güzele</b> ve <b>estetik değere</b> ulaşmaktır. (<b>Estetik</b>: güzellikle ilgili olan, güzellik duygusu uyandıran.)</li>
<li>Geçmişle gelecek arasında <b>köprü</b> kurar, insanı hayata bağlar.</li>
<li>Okuyan, dinleyen ve izleyende estetik beğeni ve heyecan uyandırır.</li>
<li>İnsanı manevi yönden yüceltir ve eğitir.</li>
</ul>
<p>Sanatçı, başkalarının fark etmediğini görür. Bazen kendi iç dünyasını, bazen toplumsal olayları, kültürel değerleri ya da evrensel temaları anlatır. (<b>Evrensel</b>: bütün insanları ilgilendiren.)</p>
<h3>Güzel sanatların sınıflandırılması</h3>
<p>Güzel sanatlar; <b>kullanılan malzemeye</b>, <b>seslendiği duyu organına</b> ve <b>sergilendiği yere</b> göre üçe ayrılır.</p>
${sekilSanat}
${tablo(["Plastik (görsel)", "Fonetik (işitsel)", "Ritmik (dramatik)"], [["Resim, mimari, heykel", "Edebiyat", "Tiyatro, bale"], ["Hat, kabartma, tezhip", "Müzik", "Dans, opera"], ["Minyatür, ebru, fotoğrafçılık", "", "Sinema"]])}
<p><b>Küçük sözlük:</b> <b>Hat</b>: güzel yazı sanatı. <b>Tezhip</b>: kitap ve yazıları süsleme sanatı. <b>Minyatür</b>: küçük, ayrıntılı kitap resmi. <b>Ebru</b>: suyun üstüne serpilen boyaların kâğıda alınması.</p>
<p><b>Akılda tutma:</b> Gözünle bakıyorsan plastik, kulağınla dinliyorsan fonetik, hareket ve sahne varsa ritmik.</p>
<h3>Edebiyatın yeri</h3>
<p><b>Edebiyat</b>; olay, düşünce, duygu ve hayallerin <b>dil</b> aracılığıyla <b>sözlü ya da yazılı</b> olarak biçimlendirilmesi sanatıdır.</p>
<ul>
<li>Malzemesi <b>dildir</b>. Gücünü ve zenginliğini dilden alır.</li>
<li>Boya, mermer, sahne gibi maddi bir malzemeye, alete veya mekâna bağlı değildir; <b>zihinsel</b> bir sanattır.</li>
<li>Günlük hayatta anlaşma aracı olan dil, sanatçının özgün kullanımıyla zenginleşir.</li>
</ul>
${ornek("Aynı konu, farklı malzeme: Deniz", ["Ressam denizi <b>boya</b> ile anlatır → plastik sanat.", "Müzisyen denizi <b>sesler ve notalar</b> ile anlatır → fonetik sanat.", "Şair denizi <b>sözcükler</b> ile anlatır → edebiyat (fonetik).", "Dansçı dalgayı <b>beden hareketiyle</b> anlatır → ritmik sanat."])}
<h3>Edebiyat başka alanlarla da ilişkilidir</h3>
<ul>
<li><b>Tarih:</b> Yazar tarihî olayları eserinde kurgularken tarihten yararlanır.</li>
<li><b>Psikoloji:</b> Kahramanın ruh hâlini çözümlerken yararlanır.</li>
<li><b>Sosyoloji:</b> Toplumla ilgili konuları işlerken yararlanır.</li>
</ul>
<p>Müzikle de yakındır: Beğenilen bazı şiirler bestelenip şarkı olur.</p>
${hatirla("Disiplin ne demek?", "Disiplin burada “bilim dalı, alan” demektir. Tarih, psikoloji, sosyoloji birer disiplindir.")}
${karistirma(["<b>Edebiyat</b> yazılı olsa da <b>fonetik (işitsel)</b> gruptadır; plastik değildir.", "<b>Hat</b> yazıyla ilgilidir ama göze seslenir: <b>plastik</b> sanattır, edebiyat değildir.", "<b>Sinema</b> ve <b>opera</b> ritmik (dramatik) gruptadır.", "<b>Psikoloji</b> ruhu, <b>sosyoloji</b> toplumu inceler."])}
${ozet(["Sanat: duygu, düşünce, hayalin esere yansıması.", "Amaç: güzele ve estetik değere ulaşmak.", "Üç grup: plastik, fonetik, ritmik.", "Edebiyatın malzemesi dil; tarih, psikoloji, sosyolojiyle ilişkili."])}`,
    basit: `<p>Aklında bir duygu var. Onu boyayla gösterirsen <b>resim</b>, sesle duyurursan <b>müzik</b>, sahnede oynarsan <b>tiyatro</b>, güzel sözlerle anlatırsan <b>edebiyat</b> olur. Hepsine birden güzel sanatlar denir.</p><p>Göz → plastik. Kulak → fonetik. Hareket ve sahne → ritmik.</p>`,
    maddeler: ["Sanatın tanımı ve amacı", "Güzel sanatların üç grubu", "Her gruba en az üç örnek", "Edebiyatın malzemesinin dil olduğu", "Edebiyatın diğer alanlarla ilişkisi"],
    sorular: [
      S(1, "Edebiyatın temel malzemesi nedir?", ["Dil", "Boya", "Taş", "Nota"], "Edebiyat duygu ve düşünceyi dille biçimlendirir."),
      S(1, "Aşağıdakilerden hangisi fonetik (işitsel) sanatlardandır?", ["Müzik", "Heykel", "Bale", "Ebru"], "Müzik kulağa seslenir."),
      S(1, "Aşağıdakilerden hangisi plastik (görsel) sanatlardandır?", ["Mimari", "Opera", "Müzik", "Tiyatro"], "Mimari göze seslenen bir sanattır."),
      S(1, "Tiyatro güzel sanatların hangi grubundadır?", ["Ritmik (dramatik)", "Plastik (görsel)", "Fonetik (işitsel)", "Hiçbirinde"], "Sahne ve hareket içerir: ritmik."),
      S(1, "Sanatta asıl amaç nedir?", ["Güzele ve estetik değere ulaşmak", "Yalnız bilgi vermek", "Kesin kurallar koymak", "Ölçüm yapmak"], "Sanat güzeli ve estetik değeri arar."),
      S(1, "Güzel yazı yazma sanatına ne ad verilir?", ["Hat", "Tezhip", "Ebru", "Minyatür"], "Hat, güzel yazı sanatıdır."),
      S(1, "Suyun üzerine serpilen boyaların kâğıda alınmasıyla yapılan sanat hangisidir?", ["Ebru", "Hat", "Kabartma", "Heykel"], "Bu, ebru sanatıdır."),
      K(1, "Güzel sanatlardan malzemesi dil olanın adı nedir?", ["edebiyat", "yazın"], "Edebiyat dil sanatıdır."),
      S(2, "Güzel sanatlar sınıflandırılırken aşağıdakilerden hangisi ölçüt değildir?", ["Sanatçının yaşı", "Kullanılan malzeme", "Seslendiği duyu organı", "Sergilendiği yer"], "Ölçütler: malzeme, duyu organı, sergilendiği yer."),
      S(2, "Aşağıdakilerden hangisi grup bakımından ötekilerden farklıdır?", ["Bale", "Resim", "Tezhip", "Minyatür"], "Bale ritmik; diğerleri plastik sanattır."),
      S(2, "Hangi seçenekteki sanatların üçü de aynı gruptadır?", ["Tiyatro, opera, sinema", "Resim, müzik, bale", "Hat, edebiyat, dans", "Müzik, heykel, ebru"], "Tiyatro, opera ve sinema ritmik sanatlardır."),
      S(2, "Edebiyatı diğer güzel sanatlardan ayıran özellik hangisidir?", ["Maddi bir malzemeye, alete ve mekâna bağlı olmaması", "Estetik beğeni uyandırmaması", "Duyguya yer vermemesi", "Yalnızca yazılı olabilmesi"], "Edebiyat zihinsel bir sanattır; sözlü de olabilir."),
      S(2, "Aşağıdakilerden hangisi sanat için söylenemez?", ["Herkesin aynı şeyi aynı biçimde anlamasını zorunlu kılar", "Geçmişle gelecek arasında köprü kurar", "İnsanı hayata bağlar", "Estetik heyecan uyandırır"], "Sanat eseri farklı yorumlara açıktır."),
      S(2, "Bir romancı kahramanının korkularını ayrıntılı çözümlerken en çok hangi bilimden yararlanır?", ["Psikoloji", "Coğrafya", "Matematik", "Kimya"], "Ruh hâlini psikoloji inceler."),
      S(2, "Köyden kente göçün toplumu nasıl değiştirdiğini işleyen bir yazar en çok hangi alandan yararlanır?", ["Sosyoloji", "Astronomi", "Kimya", "Anatomi"], "Toplumu sosyoloji inceler."),
      S(2, "Bir şiirin bestelenip şarkı olması edebiyatın hangi sanatla ilişkisini gösterir?", ["Müzik", "Mimari", "Heykel", "Ebru"], "Beste, müzik sanatıdır."),
      S(2, "“Edebiyat sözlü ya da yazılı olabilir.” Aşağıdakilerden hangisi bunun sözlü örneğidir?", ["Kuşaktan kuşağa anlatılan bir masal", "Duvardaki bir yağlı boya tablo", "Sözsüz bir dans gösterisi", "Mermerden bir heykel"], "Anlatılan masal dille ve sözlü aktarılır."),
      K(2, "Tiyatro, bale ve opera güzel sanatların hangi grubundadır?", ["ritmik", "dramatik", "ritmik sanatlar", "dramatik sanatlar", "ritmik dramatik"], "Ritmik (dramatik) sanatlar."),
      S(2, "“Evrensel tema” ifadesi neyi anlatır?", ["Bütün insanları ilgilendiren konuyu", "Yalnız bir köyü ilgilendiren konuyu", "Yalnız sanatçıyı ilgilendiren sırrı", "Yalnız uzayı anlatan konuyu"], "Sevgi, barış, özlem gibi temalar herkesi ilgilendirir."),
      S(3, "Ayşe bir duygusunu hem şiirle hem tabloyla anlatıyor. İki eser arasındaki temel fark nedir?", ["Kullanılan malzeme", "Birinin sanat olup ötekinin olmaması", "Birinde duygu olmaması", "Yalnız birinin güzellik araması"], "Biri dili, öteki boyayı kullanır."),
      S(3, "Aşağıdaki eşleştirmelerden hangisi yanlıştır?", ["Hat – fonetik sanat", "Opera – ritmik sanat", "Edebiyat – fonetik sanat", "Fotoğrafçılık – plastik sanat"], "Hat göze seslenir; plastik sanattır."),
      S(3, "I. Edebiyat tarihle ilişkilidir. II. Edebiyatın malzemesi dildir. III. Edebiyat plastik sanatlardandır. Hangileri doğrudur?", ["I ve II", "Yalnız III", "II ve III", "I, II ve III"], "Edebiyat fonetik sanattır; III yanlış."),
      S(3, "Bir sanatçı, herkesin her gün geçtiği bir sokağı kimsenin fark etmediği bir güzellikle anlatıyor. Bu, sanatçının hangi yönünü gösterir?", ["Başkalarının göremediğini görmesini", "Kesin sonuçlar kanıtlamasını", "Nesnel ölçüm yapmasını", "Günlük dili aynen kopyalamasını"], "Sanatçı farklı bir bakışla görür."),
      K(3, "Edebiyatın, toplumu inceleyen hangi bilimle yakın ilişkisi vardır?", ["sosyoloji", "toplum bilimi", "toplumbilim"], "Sosyoloji toplumu inceler."),
      S(3, "“Sanat, insanı manevi yönden yüceltir ve eğitir.” görüşünü en iyi destekleyen örnek hangisidir?", ["Okuduğu hikâyeden sonra birinin daha anlayışlı davranmaya başlaması", "Kitabın ağır olduğu için rafı eğmesi", "Tablonun çerçevesinin pahalı olması", "Konser biletinin erken tükenmesi"], "Sanatın insanı olgunlaştırdığını gösterir.")
    ],
    acik: [
      A("Sanat nedir? İnsan hayatına neler katar?", ["Duygu, düşünce, hayalin esere yansıması olduğu", "Güzele ve estetiğe ulaşma amacı", "Geçmiş–gelecek köprüsü, hayata bağlama", "Kendi örneğini verme"]),
      A("Güzel sanatların üç grubunu örneklerle açıkla.", ["Plastik (görsel) ve iki örnek", "Fonetik (işitsel) ve örnek", "Ritmik (dramatik) ve iki örnek", "Sınıflama ölçütlerinden söz etme"]),
      A("Edebiyatın tarih, psikoloji ve sosyolojiyle ilişkisini birer örnekle anlat.", ["Tarih için örnek", "Psikoloji için örnek", "Sosyoloji için örnek"]),
      A("Edebiyat neden diğer güzel sanatlardan farklıdır?", ["Malzemesinin dil olması", "Maddi malzeme, alet, mekâna bağlı olmaması", "Sözlü ya da yazılı olabilmesi"])
    ],
    uret: n => uret("e1", [
      () => { const g = sec(["plastik", "ritmik"]), [d, ornekDal] = karis(grup(g)); return S(1, `${ornekDal} ile aynı grupta olan sanat hangisidir?`, [d, ...karis(DALLAR.filter(x => !x[1].startsWith(g)).map(x => x[0])).slice(0, 3)], `${d} ve ${ornekDal}: ${g} sanatlar.`); },
      grupSoru("plastik (görsel)", "plastik"), grupSoru("ritmik (dramatik)", "ritmik"),
      () => { const d = sec(grup("plastik")); return S(2, "Aşağıdakilerden hangisi grup bakımından ötekilerden farklıdır?", [sec([...grup("fonetik"), ...grup("ritmik")]), d, ...karis(grup("plastik").filter(x => x !== d)).slice(0, 2)], "Diğer üçü plastik (görsel) sanattır."); },
      ...dogruYanlis("Sanat ve edebiyat", [["Edebiyatın malzemesi dildir.", "Edebiyat dil sanatıdır."], ["Sanatın amacı güzele ulaşmaktır.", "Sanat estetik değeri arar."], ["Edebiyat sözlü de yazılı da olabilir.", "İkisi de edebiyattır."], ["Sanat geçmişle gelecek arasında köprü kurar.", "Eserler kuşaklara aktarılır."], ["Edebiyat psikolojiden yararlanabilir.", "Kahramanların ruh hâli çözümlenir."], ["Sanatçı kendi iç dünyasını da toplumu da anlatabilir.", "Konu sınırlaması yoktur."]],
        [["Edebiyat plastik sanatlardandır.", "Edebiyat fonetik (işitsel) sanattır."], ["Edebiyatın malzemesi boyadır.", "Malzemesi dildir."], ["Sanat estetik beğeni uyandırmayı amaçlamaz.", "Estetik beğeni sanatın temelidir."], ["Edebiyat yalnız belli bir mekânda yapılabilir.", "Mekâna bağlı değildir."], ["Edebiyatın hiçbir bilim dalıyla ilişkisi yoktur.", "Tarih, psikoloji, sosyolojiyle ilişkilidir."], ["Heykel işitsel bir sanattır.", "Heykel görsel sanattır."]])
    ], n),
    kartlar: [["Duygu, düşünce ve hayallerin esere yansıması", "sanat"], ["Malzemesi dil olan sanat", "edebiyat"], ["Göze seslenen sanatlar", "plastik (görsel)"], ["Kulağa seslenen sanatlar", "fonetik (işitsel)"], ["Sahne ve harekete dayalı sanatlar", "ritmik (dramatik)"], ["Güzel yazı sanatı", "hat"], ["Kitap süsleme sanatı", "tezhip"], ["Su üstünde boyayla yapılan sanat", "ebru"], ["Küçük, ayrıntılı kitap resmi", "minyatür"], ["Ruh hâlini inceleyen bilim", "psikoloji"], ["Toplumu inceleyen bilim", "sosyoloji"], ["Güzellikle ilgili olan, güzellik duygusu veren", "estetik"]]
  };

  // =====================================================================
  // e2 · Edebî dil, kurmaca ve gerçeklik
  // =====================================================================
  const sekilGercek = dikeyAkis("Edebî metinde gerçeklik nasıl değişir?", ["Dış dünyadaki gerçek", "Sanatçının süzgeci", "Kurgu: duygu ve hayal", "Kurmaca (edebî) metin"]);

  const CUMLE = [["Su, deniz seviyesinde 100 °C’de kaynar.", "o"], ["Ankara, Türkiye’nin başkentidir.", "o"], ["Bir hafta yedi gündür.", "o"], ["Arılar bal yapar.", "o"], ["Dünya, Güneş’in çevresinde döner.", "o"], ["Kütüphane saat dokuzda açılır.", "o"],
    ["Akşam, omzuma yorgun bir şal bıraktı.", "e"], ["Gözlerinde iki küçük fener yanıyordu.", "e"], ["Şehir, gri bir rüyadan uyanamadı.", "e"], ["Özlem, kapımda her gece nöbet tutar.", "e"], ["Zaman, avuçlarımdan sızan ince bir kumdu.", "e"], ["Sesin, içimin kurak toprağına yağdı.", "e"], ["Yalnızlık, soframa bir tabak daha koydu.", "e"]];
  const edebiSoru = tur => () => { const d = sec(CUMLE.filter(x => x[1] === tur)); return S(1, tur === "e" ? "Hangi cümlede edebî dil kullanılmıştır?" : "Hangi cümle yalnızca bilgi veren, gerçek anlamlı bir cümledir?", [d[0], ...karis(CUMLE.filter(x => x[1] !== tur)).slice(0, 3).map(x => x[0])], tur === "e" ? "Sözcükler sözlük anlamının dışında, çağrışım uyandıracak biçimde kullanılmış." : "Herkesin aynı şeyi anlayacağı nesnel bir bilgi veriyor."); };

  const e2 = {
    id: "e2", ad: "Edebî Dil, Kurmaca ve Gerçeklik", sayfa: "25-27",
    anlatim: `
<p>“Kar yağıyor.” dersen haber verirsin. “Gökyüzü şehre beyaz mektuplar gönderiyor.” dersen aynı olayı <b>edebî</b> bir dille anlatırsın. Bu konuda iki dil ve iki metin türünü ayıracağız.</p>
<h3>Günlük dil ve edebî dil</h3>
${tablo(["", "Günlük dil", "Edebî dil"], [["Amaç", "Anlaşmak, haber vermek", "Hissettirmek, estetik zevk"], ["Anlam", "Açık, çoğu kez tek", "Çok anlamlı, çağrışımlı"], ["Sözcük", "Alışılmış kullanım", "Yeni, özgün kullanım"]])}
<p>İkisi tamamen ayrı değildir: Şairler bazen günlük söyleyişlerden ve kalıplaşmış sözlerden yararlanır; bu, metne <b>içtenlik</b> katar. Ama edebî metinde günlük dil olduğu gibi kullanılmaz. Sanatçı, sözcüklerin bilinen anlamlarını yetersiz bulduğunda onlara <b>yeni anlamlar</b> yükler.</p>
<h3>Edebî (kurmaca) metin</h3>
<p><b>Kurmaca</b>, gerçekten yararlanıp hayal gücüyle yeniden kurmaktır. Edebî metinler kurmacadır.</p>
<ul>
<li>Dış dünyadaki gerçek <b>olduğu gibi</b> anlatılmaz; sanatçının süzgecinden geçer.</li>
<li><b>Özneldir</b> (kişinin duygu ve görüşüne göre değişir).</li>
<li>Amacı hissettirmek, sezdirmek, çağrıştırmaktır.</li>
<li>Okurlar <b>farklı anlamlar</b> çıkarabilir.</li>
<li>Örnek türler: şiir, hikâye, roman, tiyatro.</li>
</ul>
${sekilGercek}
<h3>Öğretici metin</h3>
<ul>
<li>Amacı <b>bilgi vermek</b>tir.</li>
<li><b>Nesneldir</b> (kişiden kişiye değişmez, kanıtlanabilir).</li>
<li>Gerçeği <b>olduğu gibi</b> yansıtır.</li>
<li>Okurlar <b>aynı anlamı</b> çıkarır.</li>
<li>Örnek: ansiklopedi maddesi, ders kitabı bölümü, haber.</li>
</ul>
${ornek("Aynı konu, iki metin: Orman yangını", ["<b>Öğretici:</b> “Orman yangınlarının önemli bir bölümü insan kaynaklı nedenlerle çıkar; kuru hava yayılmayı hızlandırır.” → bilgi veriyor, nesnel.", "<b>Edebî:</b> “Ağaçlar o gece son kez birbirine sarıldı; kuşlar adreslerini kaybetti.” → hissettiriyor, hayalle kurulmuş.", "<b>Sonuç:</b> Konu aynı, amaç ve dil farklı."])}
${hatirla("Nesnel ve öznel", "“Bu kitap 200 sayfadır.” nesneldir: sayıp kontrol edebilirsin. “Bu kitap çok sürükleyicidir.” özneldir: başkası farklı düşünebilir. <b>Sürükleyicilik</b>, okuru merakla peşinden götürme özelliğidir.")}
<h3>Konu aynı olsa da…</h3>
<p>Tarihî bir savaşı ansiklopedi nedenleri, tarihleri ve tarafları ile anlatır. Şair ise aynı savaşı kahramanlık, acı ve vatan duygusunu sezdirerek anlatır. İkisi de değerlidir; görevleri farklıdır.</p>
${karistirma(["<b>Kurmaca “yalan” demek değildir.</b> Gerçekten beslenir ama onu yeniden kurar.", "Gerçek bir olayı konu alan şiir yine <b>edebî</b> metindir.", "Edebî metinde anlaşılır, günlük sözler de bulunabilir; bu onu öğretici yapmaz.", "<b>Öznel</b> = bana göre; <b>nesnel</b> = herkese göre aynı."])}
${ozet(["Günlük dil anlaşmak içindir; edebî dil çağrışımlı ve özgündür.", "Edebî metin: kurmaca, öznel, çok anlamlı.", "Öğretici metin: bilgi verir, nesnel, gerçeği olduğu gibi yansıtır."])}`,
    basit: `<p>Fotoğraf makinesi olanı aynen gösterir: bu <b>öğretici</b> metne benzer. Ressam ise gördüğünü kendi duygusuyla yeniden çizer: bu <b>edebî</b> metne benzer.</p><p>Bilgi mi veriyor? Öğretici. Hissettiriyor ve hayal kurduruyor mu? Edebî.</p>`,
    maddeler: ["Günlük dil ile edebî dil farkı", "Kurmaca kavramı", "Edebî metnin özellikleri", "Öğretici metnin özellikleri", "Öznel ve nesnel farkı"],
    sorular: [
      S(1, "Gerçeklikten yararlanıp hayal gücüyle yeniden kurulan metinlere ne denir?", ["Kurmaca metin", "Öğretici metin", "Resmî metin", "Bilimsel rapor"], "Edebî metinler kurmacadır."),
      S(1, "Öğretici metnin temel amacı nedir?", ["Bilgi vermek", "Hayal kurdurmak", "Çağrışım uyandırmak", "Sanat zevki vermek"], "Öğretici metin okuru bilgilendirir."),
      S(1, "Aşağıdakilerden hangisi edebî metindir?", ["Roman", "Ansiklopedi maddesi", "Kullanma kılavuzu", "Hava durumu haberi"], "Roman kurmaca bir edebî metindir."),
      S(1, "Aşağıdakilerden hangisi öğretici metindir?", ["Ansiklopedi maddesi", "Şiir", "Masal", "Roman"], "Ansiklopedi nesnel bilgi verir."),
      S(1, "Hangi cümle nesneldir?", ["Bu okulda 24 derslik var.", "Okulumuz harika bir yer.", "En güzel ders edebiyattır.", "Koridorlar çok sevimli."], "Sayılarak kanıtlanabilir."),
      S(1, "Hangi cümle özneldir?", ["Sonbahar en hüzünlü mevsimdir.", "Sonbahar yazdan sonra gelir.", "Yılda dört mevsim anlatılır.", "Ekim ayı 31 gündür."], "“En hüzünlü” kişisel görüştür."),
      K(1, "Kişiden kişiye değişmeyen, kanıtlanabilen anlatıma ne denir?", ["nesnel", "nesnel anlatım", "objektif"], "Nesnel anlatım."),
      S(2, "Aşağıdakilerden hangisi edebî metnin özelliği değildir?", ["Gerçeği hiç değiştirmeden aktarmak", "Çağrışım uyandırmak", "Farklı yorumlanabilmek", "Sanatçının duygusunu taşımak"], "Gerçeği olduğu gibi aktarmak öğretici metne özgüdür."),
      S(2, "Hangi cümlede edebî dil vardır?", ["Hatıralar, pencereme usulca vurdu.", "Pencereyi saat beşte kapattım.", "Odanın iki penceresi var.", "Camcı yarın gelecek."], "Hatıraların pencereye vurması gerçek anlamlı değil."),
      S(2, "Edebî metinde günlük dile ait ifadeler kullanılması metne ne kazandırır?", ["İçtenlik", "Bilimsel kesinlik", "Resmiyet", "Tek anlamlılık"], "Tanıdık söyleyişler metni samimi kılar."),
      S(2, "Sanatçıların sözcüklere yeni anlamlar yüklemesinin nedeni hangisidir?", ["Bilinen anlamları duygularını anlatmaya yetersiz bulmaları", "Dil bilgisi kurallarını bilmemeleri", "Okurun hiçbir şey anlamamasını istemeleri", "Sözlük hazırlamak istemeleri"], "Yeni bağlamlar anlatımı zenginleştirir."),
      S(2, "Okurlar bir metinden farklı anlamlar çıkarıyorsa bu metin büyük olasılıkla nedir?", ["Edebî metin", "Yemek tarifi", "Duyuru", "Tutanak"], "Edebî metin yoruma açıktır."),
      S(2, "“Güneş, dağın ardında uykuya daldı.” cümlesi için hangisi söylenebilir?", ["Edebî dille söylenmiştir", "Bilimsel bir tanımdır", "Sayısal veri içerir", "Resmî bir duyurudur"], "Güneşin uyuması hayalî bir anlatımdır."),
      S(2, "Aşağıdakilerden hangisi günlük dilin kullanımına örnektir?", ["Anne, ekmek alıp geliyorum.", "Ekmek kokusu çocukluğumu çağırdı.", "Sofrada sessizlik dilim dilimdi.", "Umut, fırında usulca kabardı."], "Yalnızca haber veriyor."),
      K(2, "Gerçeği olduğu gibi yansıtıp bilgi vermeyi amaçlayan metin türünün adı nedir?", ["öğretici metin", "öğretici"], "Öğretici metin."),
      S(2, "“Sürükleyicilik” bir metnin hangi özelliğidir?", ["Okuru merakla okumaya devam ettirmesi", "Çok uzun olması", "Yalnız sayılardan oluşması", "Zor sözcüklerle dolu olması"], "Sürükleyici metin bırakılamaz."),
      S(2, "Bir şair aynı mahalleyi anlatan emlak ilanından farklı olarak ne yapar?", ["Mahallenin kendisinde uyandırdığı duyguları sezdirir", "Metrekare bilgisi verir", "Kira bedelini yazar", "Durak sayısını listeler"], "Edebî metin duygu ve çağrışıma dayanır."),
      S(3, "I. “Nehir 120 km uzunluğundadır.” II. “Nehir, yılların yükünü sırtlamış akıyor.” Bu cümleler için hangisi doğrudur?", ["I nesnel, II edebî anlatımdır", "I edebî, II nesnel anlatımdır", "İkisi de öğreticidir", "İkisi de kurmacadır"], "I ölçülebilir bilgi; II hayalî anlatım."),
      S(3, "Aşağıdaki yargılardan hangisi yanlıştır?", ["Gerçek bir olayı konu alan her metin öğreticidir.", "Şiir gerçek bir olaydan doğabilir.", "Kurmaca metin gerçekten beslenebilir.", "Öğretici metin kanıtlanabilir bilgi verir."], "Gerçek olayı anlatan şiir de edebî metindir."),
      S(3, "Aşağıdaki cümlelerden hangisinde “kapı” sözcüğü gerçek anlamı dışında kullanılmıştır?", ["Gençlik, sessizce bir kapı kapattı ardından.", "Kapının kolu kırıldı.", "Apartman kapısı boyandı.", "Kapıyı iki kez çaldım."], "Gençliğin kapı kapatması mecazlıdır."),
      S(3, "Bir metinde deprem; tarih, büyüklük ve etkilenen iller verilerek anlatılıyor. Bu metinle ilgili hangisi söylenemez?", ["Okuru hayalî bir dünyaya götürmeyi amaçlar", "Bilgi vermeyi amaçlar", "Nesnel ifadeler taşır", "Gerçeği olduğu gibi yansıtır"], "Bu öğretici bir metindir."),
      S(3, "Günlük dil ile edebî dil ilişkisi için en doğru yargı hangisidir?", ["Yakınlıkları vardır ama edebî metinde dil özgünleştirilir", "Hiçbir ortak sözcükleri yoktur", "Edebî metin günlük konuşmanın aynen yazımıdır", "Edebî dil yalnız eski sözcüklerden oluşur"], "Aynı dilden beslenirler; kullanım farklıdır."),
      S(3, "“Saat, bekleyenin odasında ağır ağır yürür.” cümlesinde anlatılmak istenen nedir?", ["Bekleyene zamanın geçmek bilmediği", "Saatin yere düştüğü", "Saatin pilinin yeni olduğu", "Odada birinin spor yaptığı"], "Edebî anlatım duyguyu sezdirir."),
      K(3, "Hayal gücüyle yeniden kurulmuş anlatıma verilen ad nedir? (Edebî metinler bu yüzden böyle anılır.)", ["kurmaca", "kurgu", "kurmaca metin"], "Kurmaca."),
      S(3, "Aşağıdaki konu–metin eşleştirmelerinden hangisi edebî metne uygundur?", ["Bir yolcunun gurbette duyduğu özlemi sezdiren dizeler", "Otobüs sefer saatleri çizelgesi", "Pasaport başvuru adımları", "Bir ilacın kullanım talimatı"], "Özlemi sezdirmek edebî anlatımdır.")
    ],
    acik: [
      A("Günlük dil ile edebî dilin benzerlik ve farklılıklarını örnekle anlat.", ["Aynı dili kullanmaları", "Amaç farkı", "Çok anlamlılık / çağrışım farkı", "Kendi örnek cümlesi"]),
      A("Edebî metin ile öğretici metni gerçeklik bakımından karşılaştır.", ["Edebî metnin kurmaca olduğu", "Öğretici metnin gerçeği olduğu gibi yansıttığı", "Öznel–nesnel farkı", "Okurun yorumu farkı"]),
      A("“Yağmur” konusunda bir öğretici, bir edebî cümle yaz ve farkını açıkla.", ["Nesnel cümle", "Çağrışımlı cümle", "Farkın açıklaması"])
    ],
    uret: n => uret("e2", [edebiSoru("e"), edebiSoru("o"),
      ...dogruYanlis("Edebî ve öğretici metinler", [["Edebî metinler kurmacadır.", "Gerçek, sanatçının süzgecinden geçer."], ["Öğretici metinler bilgi vermeyi amaçlar.", "Temel amaç bilgilendirmektir."], ["Edebî metinden farklı anlamlar çıkarılabilir.", "Yoruma açıktır."], ["Öğretici metinlerde nesnellik esastır.", "Bilgi kanıtlanabilir olmalıdır."], ["Edebî metinde günlük söyleyişlerden yararlanılabilir.", "İçtenlik katar."], ["Sanatçı sözcüklere yeni anlamlar yükleyebilir.", "Edebî dilin özelliğidir."]],
        [["Edebî metinler gerçeği hiç değiştirmeden aktarır.", "Gerçek kurgulanır."], ["Öğretici metinlerin amacı hayal kurdurmaktır.", "Amaç bilgi vermektir."], ["Edebî metinden herkes tek ve aynı anlamı çıkarır.", "Farklı yorumlanabilir."], ["Ansiklopedi maddesi kurmaca bir metindir.", "Öğretici metindir."], ["Edebî dil ile günlük dil tamamen aynıdır.", "Edebî dil özgündür."], ["Öğretici metinler yazarın hayallerine dayanır.", "Gerçek bilgilere dayanır."]])
    ], n),
    kartlar: [["Anlaşma için kullandığımız sıradan dil", "günlük dil"], ["Çağrışımlı, özgün sanat dili", "edebî dil"], ["Hayal gücüyle yeniden kurulmuş", "kurmaca"], ["Bilgi vermeyi amaçlayan metin", "öğretici metin"], ["Kişiye göre değişen", "öznel"], ["Herkese göre aynı, kanıtlanabilir", "nesnel"], ["Dış dünyada var olanlar", "gerçeklik"], ["Okuru merakla peşinden götürme", "sürükleyicilik"], ["Yeni ve özgün bir şey ortaya koyma gücü", "yaratıcılık"], ["Zihinde yeni görüntüler kurabilme", "hayal gücü"], ["Edebî metinde günlük söyleyişin kattığı özellik", "içtenlik"]]
  };

  // =====================================================================
  // e3 · İmge, sembol, çağrışım, ileti
  // =====================================================================
  const sekilImge = dikeyAkis("İmge nasıl oluşur?", ["Sanatçının sınırsız hayali", "Dildeki sınırlı sözcük", "Sözcüğe yeni anlam", "İmge"]);
  const SEMBOL = [["güvercin", "barış"], ["terazi", "adalet"], ["zeytin dalı", "uzlaşma"], ["meşale", "aydınlanma"], ["kum saati", "zamanın geçişi"], ["zincir", "tutsaklık"], ["kalp", "sevgi"], ["anahtar", "çözüm"]];
  const KAVRAM = [["Bir sözün ya da nesnenin akla başka şeyler getirmesi", "çağrışım"], ["Sözcüklere yeni anlam yüklenerek zihinde kurulan özgün görüntü", "imge"], ["Duyularla anlatılamayanı belirten somut nesne veya işaret", "sembol"], ["Metinde doğrudan ve net söylenen mesaj", "açık ileti"], ["Okurun çıkarım yaparak bulduğu, sezdirilen mesaj", "örtük ileti"], ["Zihinde yeni şeyler canlandırma yeteneği", "hayal gücü"]];
  const ILETI = [["Ağaçları koruyalım, onlar bizim nefesimizdir.", "a"], ["Kitap okumak insanı geliştirir.", "a"], ["Arkadaşına her zaman dürüst ol.", "a"], ["Suyu boşa harcamayın.", "a"], ["Büyüklerin sözünü dinlemek gerekir.", "a"],
    ["Dedemin diktiği çınarın gölgesinde şimdi torunlarım oynuyor.", "o"], ["Musluk bütün gece aktı; sabah köyün kuyusu sustu.", "o"], ["Annemin ışığı ben dönmeden hiç sönmezdi.", "o"], ["Yarın yaparım diyenin tarlasında diken büyüdü.", "o"], ["Sokağın bütün kedileri onun cebini tanırdı.", "o"]];
  const iletiSoru = tur => () => { const d = sec(ILETI.filter(x => x[1] === tur)); return S(2, tur === "a" ? "Hangi cümlede ileti açık olarak verilmiştir?" : "Hangi cümlede ileti örtük olarak (sezdirilerek) verilmiştir?", [d[0], ...karis(ILETI.filter(x => x[1] !== tur)).slice(0, 3).map(x => x[0])], tur === "a" ? "Mesaj doğrudan söylenmiş; yorum gerektirmiyor." : "Mesaj söylenmiyor; okur olaydan çıkarım yapıyor."); };

  const e3 = {
    id: "e3", ad: "İmge, Sembol, Çağrışım ve İletiler", sayfa: "28-29, 32-35",
    anlatim: `
<p>Edebiyatta sözcükler çoğu zaman sözlükteki anlamından fazlasını taşır. Bu konuda bunu sağlayan dört kavramı öğreneceğiz.</p>
<h3>1. Çağrışım</h3>
<p>Bir sözcüğün, görüntünün ya da sesin aklımıza <b>başka şeyleri getirmesi</b>dir. “Simit” deyince sabah, çay, vapur aklına gelebilir.</p>
<p>Çağrışım <b>herkeste aynı değildir</b>. Okurun ruh hâline, öğrenimine, yaşına, hayata bakışına, eserin okunduğu ortama ve döneme göre değişir. Sözcüklerin çok anlamlılığı metinde <b>anlam katmanları</b> oluşturur.</p>
<h3>2. İmge</h3>
<p><b>İmge</b>, sanatçının sözcüklere yeni anlamlar yükleyerek zihinde kurduğu özgün görüntüdür. Örnek: “Yorgun sokaklar”, “cam gibi bir sessizlik”, “umudun filizi”.</p>
${sekilImge}
<p>İmge, edebî sanatların doğmasına da zemin hazırlar.</p>
<h3>3. Sembol (simge)</h3>
<p><b>Sembol</b>, duyularla ifade edilemeyen bir şeyi belirten <b>somut</b> nesne ya da işarettir.</p>
${tablo(["Somut sembol", "Anlattığı soyut şey"], [["güvercin", "barış"], ["terazi", "adalet"], ["meşale", "aydınlanma"], ["zincir", "tutsaklık"]])}
<p>Bir şiirde sembol, bağlama göre yeni anlam kazanabilir: Örneğin bir şairin “ev”i, içindeki güven duygusunu anlatabilir.</p>
<h3>4. Açık ve örtük ileti</h3>
<p><b>İleti</b>, sanatçının okura vermek istediği mesajdır.</p>
${tablo(["", "Açık ileti", "Örtük ileti"], [["Nasıl verilir?", "Doğrudan, net", "Sezdirilerek"], ["Okur ne yapar?", "Olduğu gibi alır", "Çıkarım yapar"], ["Örnek", "“Yaşlılara yardım edelim.”", "“O teyzenin filesi o gün ilk kez hafifti.”"]])}
<p>Örtük iletiler okurun hayal dünyasını harekete geçirir ve metnin etkisini artırır.</p>
${ornek("Bir cümleyi çözelim: “Babamın çalışma lambası geceye küçük bir güneş astı.”", ["<b>Gerçek durum:</b> Baba gece lamba ışığında çalışıyor.", "<b>İmge:</b> “geceye küçük bir güneş asmak”.", "<b>Sembol:</b> Işık, emeği ve umudu temsil edebilir.", "<b>Çağrışım:</b> Sıcaklık, güven, çocukluk.", "<b>Örtük ileti:</b> Babam ailesi için fedakârca çalışıyor."])}
<h3>Gerçeğe uygun ve yoruma açık dizeler</h3>
<p>Bir şiirde hem dış dünyadaki gerçeği açıkça söyleyen dizeler (“Irmak köyün yanından geçer.”) hem de imgelerle yoruma açık dizeler (“Irmak benim yıllarımı götürür.”) bulunabilir.</p>
${hatirla("Somut ve soyut", "<b>Somut</b>: duyularla algılanır (taş, çiçek). <b>Soyut</b>: duyularla algılanmaz (sevgi, adalet). Sembol, soyutu somutla anlatır.")}
${karistirma(["<b>Sembol</b> somut bir nesnenin bir kavramı temsil etmesidir; <b>imge</b> sözcüklerle kurulan özgün hayal görüntüsüdür.", "<b>Çağrışım</b> okurun aklına gelenlerdir; <b>ileti</b> verilmek istenen mesajdır.", "<b>Örtük</b> = kapalı, sezdirilen. Metinde o cümle aynen yazmaz."])}
${ozet(["Çağrışım: akla getirdikleri; kişiden kişiye değişir.", "İmge: özgün hayal görüntüsü.", "Sembol: soyutu anlatan somut şey.", "İleti: açık (doğrudan) ya da örtük (sezdirilen)."])}`,
    basit: `<p><b>Çağrışım:</b> “Deniz” deyince aklına yazın gelmesi. <b>İmge:</b> “Denizin mavi nefesi” gibi yeni bir hayal. <b>Sembol:</b> Güvercin görünce barışı anlaman. <b>İleti:</b> Yazanın sana demek istediği; ya açıkça söyler ya da senin bulmanı ister.</p>`,
    maddeler: ["Çağrışımın kişiye göre değişmesi", "İmgenin nasıl oluştuğu", "Sembol ve örneği", "Açık ileti", "Örtük ileti ve çıkarım"],
    sorular: [
      S(1, "Duyularla ifade edilemeyen bir şeyi belirten somut nesne veya işarete ne denir?", ["Sembol", "Çağrışım", "Dörtlük", "Mülakat"], "Tanım semboldür."),
      S(1, "Barışın yaygın sembolü hangisidir?", ["Güvercin", "Terazi", "Zincir", "Kum saati"], "Güvercin barışı simgeler."),
      S(1, "Terazi en çok neyin sembolüdür?", ["Adaletin", "Özlemin", "Barışın", "Gençliğin"], "Terazi adaleti simgeler."),
      S(1, "“Okul” sözcüğünü duyunca aklına zil sesi ve arkadaşlarının gelmesi nedir?", ["Çağrışım", "Açık ileti", "Tanımlama", "Tanık gösterme"], "Bir şeyin başka şeyleri akla getirmesi çağrışımdır."),
      S(1, "Metinde doğrudan ve net biçimde verilen mesaja ne denir?", ["Açık ileti", "Örtük ileti", "İmge", "Sembol"], "Açık ileti yorum gerektirmez."),
      K(1, "Okurun çıkarım yaparak bulduğu, sezdirilen mesaja ne denir?", ["örtük ileti", "kapalı ileti"], "Örtük ileti."),
      S(1, "Aşağıdakilerden hangisinde imge vardır?", ["Geceyi cebinde taşıyan çocuk", "Saat ona çeyrek var", "Ankara kalabalık bir şehirdir", "Defterim kırk yapraklı"], "Gecenin cepte taşınması özgün bir hayaldir."),
      S(2, "Sanatçıların imge oluşturmasının temelinde ne vardır?", ["Sözcüklere yeni anlamlar yüklemesi", "Sözlük anlamına bağlı kalması", "Sayısal veri kullanması", "Soru hazırlaması"], "İmge yeni anlam yüklemeyle doğar."),
      S(2, "Aşağıdakilerden hangisi çağrışımı etkileyen bir unsur olarak en az beklenir?", ["Kitabın sayfa numarasının tek sayı olması", "Okurun ruh hâli", "Okurun yaşı", "Eserin okunduğu dönem"], "Ruh hâli, yaş, dönem çağrışımı etkiler."),
      S(2, "“Sınavdan önceki gece Ali’nin masasındaki lamba hiç sönmedi.” cümlesinin örtük iletisi hangisidir?", ["Ali sınava yoğun biçimde hazırlandı.", "Lambanın ampulü yenidir.", "Ali’nin masası büyüktür.", "Elektrik faturası ödenmiştir."], "Işığın sönmemesi çalıştığını sezdirir."),
      S(2, "“Bahçedeki salıncağın iplerini yine yosun sardı.” cümlesi en çok neyi sezdirir?", ["Uzun süredir orada çocuk oynamadığını", "Salıncağın yeni alındığını", "Çocukların her gün sallandığını", "Bahçenin asfaltlandığını"], "Yosun, uzun süre kullanılmadığını düşündürür."),
      S(2, "Aşağıdakilerden hangisinde ileti açıktır?", ["Çevremizi temiz tutmalıyız.", "Dere o yaz bize küstü.", "Fidanım boyumu geçti, ben hâlâ bekliyorum.", "Kapıda tek bir çift terlik kaldı."], "Mesaj doğrudan söylenmiş."),
      S(2, "“Merhamet” gibi soyut bir duyguyu anlatmak için şair ne yapabilir?", ["Onu somut bir görüntüyle sezdirebilir", "Yalnızca sayı verebilir", "Ölçü birimi kullanabilir", "Konudan hiç söz etmeden fiyat yazar"], "Somut görüntü soyut duyguyu canlandırır."),
      S(2, "Aşağıdakilerden hangisi soyut bir kavramdır?", ["Özgürlük", "Kuş", "Kafes", "Anahtar"], "Özgürlük duyularla algılanmaz."),
      S(2, "Örtük iletilerin metne katkısı nedir?", ["Okurun hayal dünyasını harekete geçirip etkiyi artırması", "Metni tek anlamlı yapması", "Okurun düşünmesini engellemesi", "Metni kullanma kılavuzuna çevirmesi"], "Okur çıkarım yapar, metin derinleşir."),
      K(2, "Güvercin, terazi ve meşale gibi soyut kavramları temsil eden somut ögelere ne ad verilir?", ["sembol", "simge"], "Sembol (simge)."),
      S(2, "İki okurun aynı şiirden farklı duygular alması öncelikle neyle açıklanır?", ["Sözcüklerin çok anlamlılığı ve çağrışım gücüyle", "Baskı hatasıyla", "Şiirin sayfa düzeniyle", "Okurlardan birinin yanlış okumasıyla"], "Edebî metinde anlam katmanları vardır."),
      S(3, "“Dedem saatini hâlâ kuruyor; ninemin döneceği vakti kaçırmak istemiyormuş gibi.” cümlesinde sezdirilen duygu nedir?", ["Özlem", "Öfke", "Kıskançlık", "Neşe"], "Ayrılan eşi beklemek özlemi sezdirir."),
      S(3, "“Kalemim bu akşam sustu.” dizesinde “kalemin susması” en uygun hangi anlamı taşır?", ["Şairin yazamaması", "Kalemin kırılıp ses çıkarması", "Kalemin satılması", "Sınıfın sessiz olması"], "Susmak, yazamamayı imgeleştirir."),
      S(3, "I. İmge yalnız şiirde bulunur. II. Sembol somut bir ögedir. III. Örtük ileti çıkarım gerektirir. Hangileri doğrudur?", ["II ve III", "I ve II", "Yalnız I", "I ve III"], "İmge başka edebî metinlerde de bulunur."),
      S(3, "Aşağıdakilerden hangisi yanlıştır?", ["Çağrışım her okurda aynıdır.", "Sembol soyut bir kavramı temsil edebilir.", "İmge hayal gücüyle ilgilidir.", "Açık ileti doğrudan verilir."], "Çağrışım kişiye göre değişir."),
      S(3, "Aşağıdaki cümlelerin hangisinde gerçeğe uygun bir ileti, hiçbir imge kullanılmadan verilmiştir?", ["Kızılırmak uzun bir nehirdir.", "Irmak, ömrümü önüne katıp götürüyor.", "Dağlar bana sırtını döndü.", "Bulutlar içime taşındı."], "Yalnız dış dünyadaki gerçek söyleniyor."),
      S(3, "Bir şiirde “köşe” sözcüğü, şairin iç dünyasını, gönlünü anlatmak için kullanılmışsa bu sözcük ne olmuştur?", ["Sembol", "Zarf", "Noktalama işareti", "Mülakat sorusu"], "Somut “köşe” soyut “gönül”ü temsil eder."),
      K(3, "Bir sözcüğün zihinde başka duygu ve görüntüler uyandırmasına ne denir?", ["çağrışım"], "Çağrışım."),
      S(3, "“Yol” sözcüğü hangi cümlede sembol gibi, hayatı temsil edecek biçimde kullanılmıştır?", ["Yolun yarısında yorgunluğum çocukluğumu aradı.", "Yol onarım için kapatıldı.", "Okul yolu beş yüz metredir.", "Yolun kenarına levha dikildi."], "Burada yol, ömrü temsil ediyor."),
      S(3, "Aşağıdaki cümlelerden hangisinin örtük iletisi “Emek vermeden sonuç alınmaz.” olabilir?", ["Fidanını hiç sulamayan komşum meyve zamanı boş sepetle döndü.", "Komşumun sepeti hasır örgülüdür.", "Meyveler yazın olgunlaşır.", "Fidanlık pazartesi günleri kapalıdır."], "Bakmayınca ürün alamaması bu iletiyi sezdirir.")
    ],
    acik: [
      A("İmge ile sembol arasındaki farkı örneklerle açıkla.", ["İmgenin tanımı", "Sembolün tanımı", "İmge örneği", "Sembol örneği"]),
      A("Açık ve örtük iletiyi birer kendi cümlenle örneklendir.", ["Açık ileti tanımı ve örnek", "Örtük ileti tanımı ve örnek", "Örtük iletiden çıkarımı yazma"]),
      A("“Pencere” sözcüğünün sende uyandırdığı çağrışımları anlat; herkeste neden farklı olabilir?", ["En az üç çağrışım", "Ruh hâli, yaş, yaşantı gibi nedenler", "Kendi yaşantısıyla bağ kurma"])
    ],
    uret: n => uret("e3", [
      eslestir(1, d => `“${d}” hangi kavramdır?`, KAVRAM),
      eslestir(1, d => `“${d}” yaygın olarak neyi simgeler?`, SEMBOL),
      iletiSoru("a"), iletiSoru("o"),
      ...dogruYanlis("İmge, sembol ve ileti", [["Çağrışım kişiden kişiye değişebilir.", "Yaşantıya bağlıdır."], ["İmge, sözcüklere yeni anlam yüklenmesiyle oluşur.", "Kitaptaki temel bilgi."], ["Örtük iletiyi bulmak için çıkarım gerekir.", "Doğrudan söylenmez."], ["Sembol somut bir nesne ya da işarettir.", "Soyutu temsil eder."], ["Açık ileti doğrudan verilir.", "Yorum gerektirmez."], ["Bir metinde birden çok ileti bulunabilir.", "Açık ve örtük iletiler birlikte olabilir."]],
        [["Örtük ileti metinde doğrudan söylenir.", "Sezdirilir."], ["Çağrışım bütün okurlarda aynıdır.", "Kişiye göre değişir."], ["Sembol her zaman soyut bir sözcüktür.", "Somut nesne ya da işarettir."], ["İmge yalnızca bilimsel metinlerde bulunur.", "Edebî metinlerin özelliğidir."], ["Açık iletiyi anlamak için mutlaka yorum gerekir.", "Doğrudan anlaşılır."], ["İmge, sözlük anlamına bağlı kalınınca oluşur.", "Yeni anlam yüklenince oluşur."]])
    ], n),
    kartlar: [["Akla başka şeyler getirme", "çağrışım"], ["Özgün hayal görüntüsü", "imge"], ["Soyutu anlatan somut nesne", "sembol"], ["Sanatçının vermek istediği mesaj", "ileti"], ["Doğrudan söylenen mesaj", "açık ileti"], ["Sezdirilen mesaj", "örtük ileti"], ["Güvercin neyin sembolü?", "barış"], ["Terazi neyin sembolü?", "adalet"], ["Meşale neyin sembolü?", "aydınlanma"], ["Sözcüğün birden çok anlam taşıması", "çok anlamlılık"], ["Duyularla algılanamayan", "soyut"]]
  };

  // =====================================================================
  // e4 · Edebî sanatlar
  // =====================================================================
  const sekilTesbih = svg(150, "Teşbihin dört ögesi: “Aslan gibi güçlü asker”",
    kutu(8, 8, 145, 30, "asker", "r0") + kutu(167, 8, 145, 30, "aslan", "r1") + yazi(80, 55, "benzeyen") + yazi(240, 55, "benzetilen") +
    kutu(8, 72, 145, 30, "güçlü", "r2") + kutu(167, 72, 145, 30, "gibi", "r3") + yazi(80, 119, "benzetme yönü") + yazi(240, 119, "benzetme edatı") +
    yazi(160, 144, "Üstteki ikisi temel, alttaki ikisi yardımcı öge"));

  // [ad, kısa tanım, örnekler, karışabileceği için çeldirici olmayacaklar]
  const SANAT = [
    ["teşbih (benzetme)", "Bir varlığı, nitelikçe daha güçlü bir varlığa benzetme", ["Annemin elleri pamuk gibi yumuşaktı.", "Kardeşim tilki kadar kurnazdır.", "Göl, ayna gibi parlıyordu."], []],
    ["açık istiare", "Yalnız benzetilenin söylendiği eğretileme", ["(Küçük kızını severken) Gel bakalım minik serçem, üşümüşsün.", "(Çalışkan öğrenciler için) Arılarımız yine kütüphaneye dolmuş.", "(Yaşlı babasını anlatırken) Evimizin koca çınarı bugün hastaneye gitti."], ["mecazımürsel (ad aktarması)"]],
    ["kapalı istiare", "Yalnız benzeyenin söylenip benzetilenin bir özelliğiyle sezdirildiği eğretileme", ["Umudum yeniden filizlendi.", "Kahkahası odaya damla damla aktı.", "Öfkesi kabarıp taştı."], ["teşhis (kişileştirme)", "intak (konuşturma)", "mübalağa (abartma)"]],
    ["teşhis (kişileştirme)", "İnsana özgü özellikleri insan dışı varlıklara verme", ["Yaşlı ev, yolumuzu gözlüyordu.", "Rüzgâr kapıda utangaçça bekledi.", "Yıldızlar bize göz kırptı."], ["intak (konuşturma)", "kapalı istiare", "mübalağa (abartma)"]],
    ["intak (konuşturma)", "İnsan dışı varlıkları insan gibi konuşturma", ["Küçük taş: “Beni yerimden oynatma.” dedi.", "Çeşme: “Gel de yüzünü yıka.” diye seslendi.", "Defter: “Beni ne zaman dolduracaksın?” diye sordu."], ["teşhis (kişileştirme)", "kapalı istiare"]],
    ["mübalağa (abartma)", "Bir durumu olduğundan çok büyük ya da küçük gösterme", ["Sana bin yıldır aynı şeyi söylüyorum.", "Bir ah çektim, karşıki dağ eridi.", "Çantam öyle ağır ki içinde bir dağ taşıyorum."], ["kapalı istiare", "teşhis (kişileştirme)"]],
    ["tezat (zıtlık)", "Anlamca karşıt sözleri bir arada kullanma", ["Gülerken içim ağlıyordu.", "Kalabalıkta yapayalnızdım.", "Bu küçük evde büyük mutluluklar yaşadık."], ["mübalağa (abartma)", "teşhis (kişileştirme)", "kapalı istiare"]],
    ["mecazımürsel (ad aktarması)", "Benzetme amacı olmadan bir sözü başka söz yerine kullanma", ["Sobayı yaktım, oda ısındı.", "Bütün sınıf bu karara güldü.", "Akşam bir tabak daha yedim."], ["açık istiare"]],
    ["tenasüp (uygunluk)", "Aynı konuyla ilgili sözcükleri bir arada kullanma", ["Deniz, martı, dalga ve iskele aynı karedeydi.", "Kalemi, defteri, silgiyi ve cetveli sıraya dizdim.", "Bağda asma, salkım, üzüm ve bağcı bir aradaydı."], []],
    ["tecahülüarif (bilmezlikten gelme)", "Bilinen bir gerçeği bilmiyormuş gibi davranma", ["Saçlarıma yağan kar mı, yoksa yıllar mı?", "Meğer ayrılık insanın içini acıtırmış!", "Bu gördüğüm yüzün mü, yoksa dolunay mı?"], ["kapalı istiare", "teşhis (kişileştirme)", "mübalağa (abartma)", "açık istiare", "teşbih (benzetme)"]],
    ["hüsnütalil (güzel nedene bağlama)", "Bir olayı gerçek nedeni yerine güzel, hayalî bir nedene bağlama", ["Güller, sen geçiyorsun diye açtı.", "Yağmur, sen üzülme diye dindi.", "Yapraklar, ayaklarını öpmek için dökülüyor."], ["teşhis (kişileştirme)", "kapalı istiare", "mübalağa (abartma)"]],
    ["telmih (hatırlatma)", "Geçmişteki ünlü bir olayı ya da kişiyi hatırlatma", ["Ferhat olsam senin için dağları delerdim.", "Sabrı Eyüp’ten öğrenmiş bu kadın.", "Mecnun’un çölünü ben de dolaştım."], ["mübalağa (abartma)", "teşbih (benzetme)", "tecahülüarif (bilmezlikten gelme)"]]
  ];
  const sanatSoru = () => { const r = sec(SANAT), o = sec(r[2]); return S(2, `“${o}” sözünde öne çıkan edebî sanat hangisidir?`, [r[0], ...karis(SANAT.map(x => x[0]).filter(x => x !== r[0] && !r[3].includes(x))).slice(0, 3)], `${r[1]}: ${r[0]}.`); };

  const e4 = {
    id: "e4", ad: "Edebî Sanatlar", sayfa: "29-31",
    anlatim: `
<p><b>Edebî sanatlar</b>, sanatçının anlatımı zenginleştirmek, anlama derinlik katmak, sözü etkili kılmak ve okurda estetik zevk uyandırmak için kullandığı söyleyiş yollarıdır. Kitapta on bir sanat geçer.</p>
<h3>1. Teşbih (benzetme)</h3>
<p>Aralarında benzerlik ilgisi olan iki şeyden nitelikçe <b>zayıf</b> olanı <b>güçlü</b> olana benzetmektir. <b>Benzeyen</b> ve <b>benzetilen</b> temel ögeler; <b>benzetme yönü</b> ve <b>benzetme edatı</b> (gibi, kadar, sanki) yardımcı ögelerdir. Teşbihte benzeyen ve benzetilen <b>mutlaka</b> bulunur.</p>
${sekilTesbih}
<h3>2. İstiare (eğretileme)</h3>
<p>Benzetmenin temel ögelerinden <b>yalnız biri</b> söylenir.</p>
<ul>
<li><b>Açık istiare:</b> yalnız <b>benzetilen</b> söylenir. “Aslanlarımız sahaya çıktı.” (sporcular söylenmedi)</li>
<li><b>Kapalı istiare:</b> yalnız <b>benzeyen</b> söylenir; benzetilen bir özelliğiyle sezdirilir. “Umudum filizlendi.” (umut bitkiye benzetildi, bitki söylenmedi)</li>
</ul>
<h3>3–4. Teşhis ve intak</h3>
<p><b>Teşhis (kişileştirme):</b> insana özgü özelliği insan dışı varlığa vermek. “Dağlar üzgündü.”<br><b>İntak (konuşturma):</b> insan dışı varlığı konuşturmak. “Dağ, ‘Yoruldum.’ dedi.” İntak varsa teşhis de vardır.</p>
<h3>5. Mübalağa (abartma)</h3>
<p>Bir şeyi olduğundan çok farklı, abartarak anlatmak. “Gözyaşlarımdan sokaklar sel oldu.”</p>
<h3>6. Tezat (zıtlık)</h3>
<p>Karşıt anlamlı sözleri bir arada kullanmak. “Ağlarım, güler gibi.”</p>
<h3>7. Mecazımürsel (ad aktarması)</h3>
<p>Benzetme amacı <b>olmadan</b> bir sözü başka bir söz yerine kullanmak. “Sobayı yaktık.” (yanan odundur) “Tabağı bitirdi.” (yemeği)</p>
<h3>8. Tenasüp (uygunluk)</h3>
<p>Aynı konuyla ilgili sözcükleri bir arada kullanmak: bahçe, bahçıvan, gül, su.</p>
<h3>9. Tecahülüarif (bilmezlikten gelme)</h3>
<p>Bildiği bir gerçeği bilmiyormuş gibi davranmak. “Kışın hava soğuk mu olurmuş!”</p>
<h3>10. Hüsnütalil (güzel nedene bağlama)</h3>
<p>Bir olayı gerçek nedeni yerine güzel, hayalî bir nedene bağlamak. “Güneş, sen uyanasın diye doğdu.”</p>
<h3>11. Telmih (hatırlatma)</h3>
<p>Geçmişteki önemli bir olayı ya da ünlü bir kişiyi hatırlatmak. “Onunki Mecnun’unki gibi bir sevdaydı.”</p>
${ornek("Sanatı bulma yöntemi: “Bulutlar, gidişine ağlıyor.”", ["<b>İnsan dışı varlık insan gibi mi?</b> Evet, bulut ağlıyor → teşhis.", "<b>Konuşuyor mu?</b> Hayır → intak yok.", "<b>Bir olaya hayalî neden bulunmuş mu?</b> Evet, yağmur senin gidişine bağlanmış → hüsnütalil.", "Bir dizede <b>birden fazla sanat</b> olabilir."])}
${hatirla("Mecaz ve gerçek anlam", "<b>Gerçek anlam</b> sözcüğün akla ilk gelen anlamıdır (soğuk su). <b>Mecaz anlam</b> bundan uzaklaşan anlamdır (soğuk bakış).")}
${karistirma(["<b>Teşbih</b>: iki öge de var. <b>İstiare</b>: tek öge var.", "<b>Açık</b> istiare → benzetilen açıkta. <b>Kapalı</b> istiare → benzeyen var, benzetilen kapalı.", "<b>Teşhis</b> özellik verir; <b>intak</b> konuşturur.", "<b>Mecazımürselde benzetme yoktur</b>.", "<b>Tezat</b> karşıtlar; <b>tenasüp</b> birbiriyle ilgili sözcükler.", "<b>Tecahülüarif</b> bilmiyormuş gibi; <b>hüsnütalil</b> güzel neden."])}
${ozet(["Benzerlik: teşbih, istiare.", "İnsanlaştırma: teşhis, intak.", "Büyütme ve karşıtlık: mübalağa, tezat.", "Sözcük ilişkisi: mecazımürsel, tenasüp.", "Tavır, neden, anımsatma: tecahülüarif, hüsnütalil, telmih."])}`,
    basit: `<p>Sözü süslemenin yolları: Bir şeyi başkasına <b>benzet</b> (teşbih, istiare). Eşyayı <b>insan yap</b> (teşhis), <b>konuştur</b> (intak). <b>Abart</b> (mübalağa), <b>zıtları</b> yan yana koy (tezat), eski bir hikâyeyi <b>hatırlat</b> (telmih), olaya <b>tatlı bir bahane</b> bul (hüsnütalil).</p>`,
    maddeler: ["Teşbih ve dört ögesi", "Açık ve kapalı istiare", "Teşhis ve intak farkı", "Mübalağa ve tezat", "Mecazımürsel ve tenasüp", "Tecahülüarif, hüsnütalil, telmih"],
    sorular: [
      S(1, "“Kar, pamuk gibi yağıyor.” cümlesinde hangi sanat vardır?", ["Teşbih", "Telmih", "Tezat", "İntak"], "Kar pamuğa benzetilmiş."),
      S(1, "“Ağaç bana ‘Merhaba!’ dedi.” cümlesinde konuşturma sanatının adı nedir?", ["İntak", "Tenasüp", "Telmih", "Mecazımürsel"], "İnsan dışı varlık konuşturulmuş."),
      S(1, "Karşıt anlamlı sözlerin bir arada kullanılmasıyla yapılan sanat hangisidir?", ["Tezat", "Tenasüp", "Telmih", "Teşhis"], "Tezat = zıtlık."),
      S(1, "Geçmişteki ünlü bir olayı ya da kişiyi anımsatma sanatı hangisidir?", ["Telmih", "Teşbih", "İntak", "Mübalağa"], "Telmih = hatırlatma."),
      S(1, "Teşbihte aşağıdaki ögelerden hangileri temeldir?", ["Benzeyen ve benzetilen", "Benzetme yönü ve edatı", "Benzeyen ve edat", "Benzetilen ve yön"], "Temel ögeler benzeyen ve benzetilendir."),
      K(1, "İnsana özgü özelliklerin insan dışı varlıklara verilmesi sanatının adı nedir?", ["teşhis", "kişileştirme"], "Teşhis (kişileştirme)."),
      K(1, "Bir durumu abartarak anlatma sanatının adı nedir?", ["mübalağa", "abartma", "mubalağa"], "Mübalağa."),
      S(2, "“Kalem gibi ince parmakları vardı.” cümlesinde “gibi” teşbihin hangi ögesidir?", ["Benzetme edatı", "Benzeyen", "Benzetilen", "Benzetme yönü"], "“Gibi” edattır."),
      S(2, "“Kalem gibi ince parmaklar” sözünde “ince” hangi ögedir?", ["Benzetme yönü", "Benzetme edatı", "Benzeyen", "Benzetilen"], "Ortak özellik benzetme yönüdür."),
      S(2, "“Kalem gibi ince parmaklar” sözünde benzeyen hangisidir?", ["parmaklar", "kalem", "gibi", "ince"], "Parmaklar kaleme benzetilmiş."),
      S(2, "Yalnız benzetilenin söylendiği sanat hangisidir?", ["Açık istiare", "Kapalı istiare", "Teşbih", "Tenasüp"], "Benzetilen açıktaysa açık istiaredir."),
      S(2, "“Hasretin içimde kök saldı.” cümlesinde hasret bitkiye benzetilmiş, bitki söylenmemiştir. Bu sanat nedir?", ["Kapalı istiare", "Açık istiare", "Telmih", "Tenasüp"], "Yalnız benzeyen (hasret) var."),
      S(2, "“Maçtan sonra bütün stat ayağa kalktı.” cümlesinde hangi sanat vardır?", ["Mecazımürsel", "Tezat", "Telmih", "İntak"], "“Stat” ile oradaki insanlar kastediliyor."),
      S(2, "“Uçak, pist, pilot ve yolcu” sözcüklerini bir arada kullanmak hangi sanata örnektir?", ["Tenasüp", "Tezat", "Telmih", "Hüsnütalil"], "Aynı konuyla ilgili sözcükler."),
      S(2, "“Menekşeler boynunu sen gittiğin için büktü.” cümlesinde bir olayın güzel bir nedene bağlanması hangi sanattır?", ["Hüsnütalil", "Tezat", "Tenasüp", "Mecazımürsel"], "Gerçek neden yerine hayalî neden."),
      S(2, "“Bu gelen bahar mı, yoksa senin gülüşün mü?” cümlesinde hangi sanat vardır?", ["Tecahülüarif", "Telmih", "İntak", "Tenasüp"], "Bildiği hâlde bilmiyormuş gibi soruyor."),
      S(2, "Hangisinde abartma vardır?", ["Seni beklerken saçlarım yerlere kadar uzadı, asırlar geçti.", "Seni on dakika bekledim.", "Saçımı dün kestirdim.", "Otobüs beş dakika gecikti."], "Bekleme çok büyütülmüş."),
      S(3, "Hangisinde hem benzeyen hem benzetilen bulunur?", ["Dişleri inci gibiydi.", "İncileri göründü gülünce.", "Kederim büyüdükçe dal budak saldı.", "Sobayı yaktım."], "Benzeyen diş, benzetilen inci: teşbih."),
      S(3, "“Aslanım, gel otur yanıma.” (dedesi torununa söylüyor) Bu sözde hangi sanat vardır?", ["Açık istiare", "Kapalı istiare", "Mecazımürsel", "Tenasüp"], "Yalnız benzetilen “aslan” söylenmiş."),
      S(3, "Mecazımürseli istiareden ayıran temel özellik nedir?", ["Benzetme amacı taşımaması", "Yalnız şiirde kullanılması", "Mutlaka “gibi” içermesi", "İnsanı konuşturması"], "Mecazımürselde benzetme yoktur."),
      S(3, "“Ölüm kadar soğuk bir sabahta sıcacık gülümsedi.” cümlesinde hangi iki sanat birlikte vardır?", ["Teşbih ve tezat", "İntak ve telmih", "Tenasüp ve intak", "Hüsnütalil ve telmih"], "“Ölüm kadar soğuk” benzetme; soğuk–sıcak karşıtlık."),
      S(3, "“Yunus’u yutan balık gibi yuttu beni bu şehir.” cümlesinde geçmiş bir kıssayı anımsatan sanat hangisidir?", ["Telmih", "Tecahülüarif", "Tenasüp", "Mecazımürsel"], "Hz. Yunus kıssası hatırlatılıyor."),
      S(3, "Aşağıdaki yargılardan hangisi yanlıştır?", ["Her teşhiste varlık mutlaka konuşturulur.", "İntakta teşhis de bulunur.", "Teşbihte benzetilen bulunur.", "Kapalı istiarede benzeyen söylenir."], "Teşhiste konuşma şart değildir."),
      K(3, "Yalnız benzeyenin söylenip benzetilenin sezdirildiği sanatın adı nedir?", ["kapalı istiare", "kapalı eğretileme", "kapalı istiâre"], "Kapalı istiare."),
      K(3, "Bilinen bir gerçeği bilmiyormuş gibi davranma sanatının adı nedir?", ["tecahülüarif", "tecahüliarif", "tecahül-i arif", "tecahülü arif", "bilmezlikten gelme", "bilmezden gelme"], "Tecahülüarif."),
      K(3, "Bir olayı güzel ve hayalî bir nedene bağlama sanatının adı nedir?", ["hüsnütalil", "hüsnitalil", "hüsn-i talil", "hüsnü talil", "güzel nedene bağlama"], "Hüsnütalil."),
      S(3, "Edebî sanatları bilmek okura en çok ne sağlar?", ["Şiirin anlam zenginliğini ve iletilerini daha iyi kavramayı", "Şiiri sözlüğe çevirmeyi", "Şairin yaşını hesaplamayı", "Metni bilimsel rapora dönüştürmeyi"], "Sanatlar anlamı derinleştirir.")
    ],
    acik: [
      A("Bir teşbih cümlesi kur ve dört ögesini göster.", ["Benzeyen", "Benzetilen", "Benzetme yönü", "Benzetme edatı"]),
      A("Açık ve kapalı istiareyi birer örnekle karşılaştır.", ["Açık istiarede yalnız benzetilen", "Kapalı istiarede yalnız benzeyen", "İki doğru örnek"]),
      A("Teşhis ile intak arasındaki ilişkiyi açıkla.", ["Teşhis tanımı", "İntak tanımı", "İntakta teşhis bulunduğu", "Örnek"]),
      A("Sevdiğin bir mevsimi anlatan üç cümle yaz; en az iki edebî sanat kullan ve adlandır.", ["Üç cümle", "İki farklı sanat", "Sanatları doğru adlandırma"])
    ],
    uret: n => uret("e4", [sanatSoru, sanatSoru,
      eslestir(1, d => `“${d}” hangi sanatın tanımıdır?`, SANAT.map(x => [x[1], x[0]])),
      () => { const r = sec(SANAT); return S(2, `Aşağıdakilerden hangisi “${r[0]}” sanatının tanımıdır?`, [r[1], ...karis(SANAT.filter(x => x !== r)).slice(0, 3).map(x => x[1])], `${r[0]}: ${r[1]}.`); }
    ], n),
    kartlar: [["Zayıfı güçlüye benzetme", "teşbih"], ["Yalnız benzetilen söylenir", "açık istiare"], ["Yalnız benzeyen söylenir", "kapalı istiare"], ["İnsan dışına insan özelliği", "teşhis"], ["İnsan dışını konuşturma", "intak"], ["Abartma", "mübalağa"], ["Karşıtları bir araya getirme", "tezat"], ["Benzetmesiz ad aktarması", "mecazımürsel"], ["İlgili sözcükleri bir arada kullanma", "tenasüp"], ["Bilmezlikten gelme", "tecahülüarif"], ["Güzel nedene bağlama", "hüsnütalil"], ["Ünlü olay ya da kişiyi hatırlatma", "telmih"]]
  };

  // =====================================================================
  // e5 · Şiir: “San’at”
  // =====================================================================
  const sekilIkiSanat = svg(150, "“San’at” şiirinde iki sanat anlayışı",
    kutu(5, 4, 150, 30, "sen", "r3") + kutu(165, 4, 150, 30, "biz", "r2") +
    [["bale", "zeybek"], ["orkestra sesi", "acıklı nefes"], ["heykel", "köylü"], ["yabancı zevk", "Anadolu"]].map((r, i) =>
      yazi(80, 58 + i * 26, r[0]) + yazi(240, 58 + i * 26, r[1]) + cizgi(130, 54 + i * 26, 190, 54 + i * 26, "nokta")).join(""));

  const SENBIZ = [["kubbede ince bir mozaik arayan", "sen"], ["duvardaki sülüs yazıdan etkilenen", "biz"], ["sahnedeki dansla (raks) heyecanlanan", "sen"], ["zeybek oyunuyla coşan", "biz"], ["orkestra sesiyle ürperen", "sen"], ["acı çekenlerin nefesini müzik gibi duyan", "biz"], ["yabancı bir şehirde heykel süzen", "sen"], ["Anadolu köylüsünden en büyük zevki duyan", "biz"]];

  const e5 = {
    id: "e5", ad: "Şiir: San’at (Faruk Nafiz Çamlıbel)", sayfa: "15-21, 37",
    anlatim: `
<p>Temanın ilk okuma metni Faruk Nafiz Çamlıbel’in <b>“San’at”</b> adlı şiiridir (Han Duvarları kitabından). Şiiri kitabından oku; burada ne anlattığını ve nasıl incelendiğini öğreneceksin.</p>
<h3>Şiirle ilgili küçük bilgiler</h3>
<ul><li><b>Dize (mısra):</b> şiirin her bir satırı.</li><li><b>Dörtlük:</b> dört dizelik bölüm. “San’at” <b>altı dörtlükten</b> oluşur.</li><li><b>Beyit:</b> iki dize. <b>Bent:</b> dize kümesi.</li></ul>
<h3>Şiir ne anlatıyor?</h3>
<p>Söyleyici bir “<b>sen</b>”e seslenir ve onun sanat anlayışını “<b>biz</b>”inkiyle karşılaştırır. “Sen” yabancı kültürün sanatından zevk alır; “biz” kendi topraklarımızın, <b>Anadolu</b>’nun sanatından ve insanından etkileniriz.</p>
${sekilIkiSanat}
${tablo(["Dörtlük", "Ne anlatılıyor?"], [["1", "Bizim diyarımız da güzelliklerle dolu; yabancı yol bize uymaz."], ["2", "Süsleme: mabetteki mozaik ile duvardaki sülüs yazı ve yeşil çini."], ["3", "Dans: sahnedeki bale benzeri raks ile zeybek."], ["4", "Ses: orkestra ile acı çekenlerin nefesleri."], ["5", "Güzellik: kadın heykeli ile köylünün dik duruşu."], ["6", "Anadolu yazılmamış bir destandır; yollar ayrılır."]])}
<p><b>Ana düşünce:</b> Sanatçı ilhamını kendi ülkesinden, halkından ve kültüründen almalıdır. Şair <b>“biz”</b> anlayışını benimser.</p>
<p><b>Tema / duygu:</b> Anadolu ve memleket sevgisi.</p>
<h3>Sözcükler</h3>
${tablo(["Sözcük", "Anlamı"], [["bahar", "ilkbahar (şiirde güzellik, zenginlik)"], ["raks", "dans"], ["musiki", "müzik"], ["mabet", "tapınak, ibadet yeri"], ["sülüs", "Arap harfli bir süslü yazı türü"], ["zeybek", "Batı Anadolu efesi (şiirde oyunu da çağrıştırır)"], ["hazin", "hüzün veren"]])}
<p>Şair sözcükleri yalnız sözlük anlamıyla kullanmaz; örneğin “binbir bahar”, ülkedeki güzellik ve zenginliği anlatır.</p>
<p>Şiirdeki “san’at, bahâr, mûsikî” gibi yazımlar bugün <b>sanat, bahar, musiki</b> biçimindedir: dilde yazım zamanla değişir. <b>Üç nokta (…)</b> da sözün sürdüğünü, okurun tamamlayacağını sezdirebilir.</p>
<h3>Şair: Faruk Nafiz Çamlıbel (1898–1973)</h3>
<ul><li>İstanbul’da doğdu; Kayseri, Ankara, İstanbul’da edebiyat öğretmenliği yaptı; 1946’da milletvekili seçildi.</li><li><b>Beş Hececiler</b>dendir (Orhan Seyfi Orhon, Enis Behiç Koryürek, Halit Fahri Ozansoy, Yusuf Ziya Ortaç ile).</li><li>Sade dille Anadolu’yu anlattı; “Han Duvarları” ünlü şiiridir.</li><li>Tiyatro: Canavar, Akın, Özyurt. Roman: Yıldız Yağmuru.</li><li>Behçet Kemal Çağlar ile “Onuncu Yıl Marşı”nı yazdı.</li></ul>
<h3>Şiirde ses olayları</h3>
<p>Şiir incelerken söyleyişi etkileyen ses olaylarına da bakılır.</p>
${tablo(["Ses olayı", "Örnek"], [["Ünsüz benzeşmesi", "sokak + da → sokakta"], ["Ünsüz yumuşaması", "kitap + ı → kitabı"], ["Ünlü daralması", "bekle + yor → bekliyor"], ["Ünlü düşmesi", "gönül + üm → gönlüm"], ["Ulama", "“geldik artık” okunurken “gel-di-kar-tık”"]])}
${ornek("Bir şiiri incelerken sor", ["Kim, kime sesleniyor? (söyleyici ve muhatap)", "Hangi iki şey karşılaştırılıyor?", "Hangi sözcükler sözlük anlamından farklı?", "Baskın duygu ve düşünce ne?"])}
${hatirla("Hece ölçüsü", "Dizelerdeki hece sayısının eşitliğine dayanan ölçüdür. “Beş Hececiler” adı buradan gelir.")}
${karistirma(["Şiirdeki “sen” sanatı küçümsenen her insan değil, <b>yabancı sanat anlayışını</b> benimseyen kişidir.", "Şiir <b>Han Duvarları</b> adlı kitapta yer alır; “San’at” ile “Han Duvarları” şiiri ayrı şiirlerdir.", "Roman: <b>Yıldız Yağmuru</b>; tiyatro: <b>Canavar</b>."])}
${ozet(["Altı dörtlük; “sen” ve “biz” karşılaştırması.", "Ana düşünce: sanat kendi toprağından beslenmeli.", "Duygu: Anadolu sevgisi.", "Faruk Nafiz: Beş Hececiler, sade dil."])}`,
    basit: `<p>Şair diyor ki: “Sen uzaklardaki sanatı beğeniyorsun; biz kendi ülkemizin yazısını, oyununu, insanını görünce heyecanlanıyoruz. Bizim için en büyük destan Anadolu.”</p>`,
    maddeler: ["Şairin adı ve Beş Hececiler", "“Sen” ve “biz” karşılaştırması", "Şiirin ana düşüncesi", "Anadolu sevgisi", "Dize ve dörtlük"],
    sorular: [
      S(1, "“San’at” şiiri kime aittir?", ["Faruk Nafiz Çamlıbel", "Rasim Özdenören", "Suut Kemal Yetkin", "Selim İleri"], "Şiir Faruk Nafiz’indir."),
      S(1, "Faruk Nafiz Çamlıbel hangi topluluktadır?", ["Beş Hececiler", "Yedi Meşaleciler", "Garip hareketi", "Servetifünun"], "Hecenin Beş Şairi’ndendir."),
      S(1, "“San’at” şiiri hangi nazım birimiyle yazılmıştır?", ["Dörtlük", "Beyit", "Paragraf", "Üçlük"], "Dörtlüklerden oluşur."),
      S(1, "Şiirde yazılmamış bir destana benzetilen nedir?", ["Anadolu", "Orkestra", "Heykel", "Sahne"], "Son dörtlükte Anadolu destana benzetilir."),
      S(1, "Şiirin bir dizesine (satırına) verilen diğer ad nedir?", ["Mısra", "Beyit", "Bent", "Tema"], "Dize = mısra."),
      K(1, "“San’at” şiirinde anlatılan memleket hangi adla geçer?", ["anadolu", "anadolumuz"], "Anadolu."),
      S(2, "Şair hangi sanat anlayışını benimser?", ["Kendi toprağından ve halkından beslenen “biz” anlayışını", "Yabancı şehirlerin heykelini örnek alan anlayışı", "Halktan uzak bir sanat anlayışını", "Sanatı gereksiz gören anlayışı"], "Şair “biz”in yanındadır."),
      S(2, "Şiirde sahnedeki raksın karşısına hangi oyun konur?", ["Zeybek", "Halay", "Horon", "Semah"], "Toprağa diz vuran zeybek."),
      S(2, "Aşağıdakilerden hangisi şiirde “biz”e heyecan veren şeylerdendir?", ["Sülüs yazı", "Orkestra sesleri", "Yabancı şehirdeki kadın heykeli", "Sahnede dans eden kelebek"], "Sülüs ve çini “biz”e aittir."),
      S(2, "Aşağıdakilerden hangisi şiirde “sen”e ait zevklerdendir?", ["Fırtınayı andıran orkestra sesleri", "Zeybeğin diz vuruşu", "Köylünün dik duruşu", "Duvardaki sülüs yazı"], "Orkestra “sen”in dünyasıdır."),
      S(2, "“San’at” şiirinin baskın duygusu hangisidir?", ["Memleket ve Anadolu sevgisi", "Korku", "Kıskançlık", "Yalnızlıktan şikâyet"], "Anadolu yüceltilir."),
      S(2, "“Raks” sözcüğünün anlamı nedir?", ["Dans", "Müzik", "Yazı", "Tapınak"], "Raks = dans."),
      S(2, "“Mabet” sözcüğünün anlamı nedir?", ["Tapınak, ibadet yeri", "Müzik aleti", "Halk oyunu", "Süslü yazı"], "Mabet ibadet yeridir."),
      S(2, "Faruk Nafiz’in Anadolu’yu sade dille anlattığı ünlü şiiri hangisidir?", ["Han Duvarları", "Köşe", "Sakarya Türküsü", "Bingöl Çobanları"], "Han Duvarları onun şiiridir."),
      S(2, "Aşağıdakilerden hangisi Faruk Nafiz’in tiyatro eseridir?", ["Canavar", "Yıldız Yağmuru", "Suda Halkalar", "Gönülden Gönüle"], "Canavar tiyatro; Yıldız Yağmuru romandır."),
      S(2, "Faruk Nafiz’in romanı hangisidir?", ["Yıldız Yağmuru", "Han Duvarları", "Dinle Neyden", "Akın"], "Yıldız Yağmuru."),
      S(2, "“Onuncu Yıl Marşı”nı Faruk Nafiz kiminle birlikte yazmıştır?", ["Behçet Kemal Çağlar", "Yusuf Ziya Ortaç", "Orhan Seyfi Orhon", "Enis Behiç Koryürek"], "Behçet Kemal Çağlar ile."),
      K(2, "Faruk Nafiz’in yer aldığı, hece ölçüsüyle anılan şair grubunun adı nedir?", ["beş hececiler", "hecenin beş şairi", "5 hececiler"], "Beş Hececiler."),
      S(3, "“Sen” ile “biz”in karşılaştırıldığı şiirde “yolumuz ayrılıyor” düşüncesi neyi anlatır?", ["İki sanat anlayışının birbirinden ayrıldığını", "Şairin yolculukta kaybolduğunu", "Yolun onarıma girdiğini", "Şairin sanattan vazgeçtiğini"], "Anlayış farkı vurgulanır."),
      S(3, "“Köylünün kıvrılmayan beli” ifadesi Anadolu insanının hangi yönünü en iyi çağrıştırır?", ["Zorluklar karşısında dik ve güçlü duruşunu", "Hasta olduğunu", "Tembelliğini", "Heykel yaptığını"], "Bükülmeyen bel: dayanıklılık, onur."),
      S(3, "Aşağıdaki dizelerden hangisi şiirin düşüncesiyle en uyumludur?", ["Köyümün türküsü bana yeter.", "En güzel sanat uzak ülkelerdedir.", "Kendi toprağımda güzellik bulunmaz.", "Sanatçı halktan kaçmalıdır."], "Yerli olana bağlılık."),
      S(3, "“sokakta” sözcüğünde hangi ses olayı vardır?", ["Ünsüz benzeşmesi", "Ünlü düşmesi", "Ünlü daralması", "Ünsüz yumuşaması"], "Ek d yerine t olmuş."),
      S(3, "“Gönlüm” sözcüğünde hangi ses olayı görülür?", ["Ünlü düşmesi", "Ünsüz benzeşmesi", "Ulama", "Ünlü daralması"], "gönül → gönl-: ü düşmüş."),
      S(3, "“Bekliyor” sözcüğünde görülen ses olayı hangisidir?", ["Ünlü daralması", "Ünsüz yumuşaması", "Ünlü düşmesi", "Ünsüz benzeşmesi"], "bekle + yor: e → i."),
      S(3, "Aşağıdaki sözcüklerden hangisinde ünsüz yumuşaması vardır?", ["ağacı", "ağaçta", "ağaçlar", "ağaçsız"], "ağaç + ı: ç → c."),
      K(3, "Faruk Nafiz 1946’da hangi göreve seçilmiştir?", ["milletvekili", "milletvekilliği"], "Milletvekili seçildi.")
    ],
    acik: [
      A("“San’at” şiirinde “sen” ve “biz” anlayışlarını karşılaştır.", ["“Sen”in zevklerinden örnek", "“Biz”in zevklerinden örnek", "Şairin “biz”den yana olması", "Gerekçe: kendi kültürü ve halkı"]),
      A("Şiirin ana düşüncesini ve sana düşündürdüklerini yaz.", ["Ana düşünce", "Anadolu vurgusu", "Kendi görüşün ve gerekçen"]),
      A("Kendi yaşadığın yerden bir güzelliği betimleyen bir dörtlük yaz.", ["Dört dize", "Yerel bir ayrıntı", "En az bir imge ya da sanat"])
    ],
    uret: n => uret("e5", [
      () => { const taraf = sec(["sen", "biz"]), d = sec(SENBIZ.filter(x => x[1] === taraf))[0]; return S(2, `“San’at” şiirinde hangisi “${taraf}” tarafını anlatır?`, [d, ...karis(SENBIZ.filter(x => x[1] !== taraf)).slice(0, 3).map(x => x[0])], `Bu, “${taraf}” anlayışına ait.`); },
      ...dogruYanlis("“San’at” şiiri ve şairi", [["Şiirde iki sanat anlayışı karşılaştırılır.", "“Sen” ve “biz”."], ["Faruk Nafiz Beş Hececiler’dendir.", "Grubun beş şairinden biridir."], ["Şiirde Anadolu yüceltilir.", "Memleket sevgisi baskındır."], ["Şair “biz” anlayışını benimser.", "Yerli sanattan yanadır."], ["Faruk Nafiz edebiyat öğretmenliği yapmıştır.", "Kayseri, Ankara, İstanbul’da."], ["Şiir dörtlüklerden oluşur.", "Altı dörtlük."]],
        [["Şair yabancı sanat anlayışını yerli olandan üstün tutar.", "Tersini savunur."], ["“San’at” bir denemedir.", "Şiirdir."], ["Faruk Nafiz, Garip hareketinin kurucusudur.", "Beş Hececiler’dendir."], ["Yıldız Yağmuru bir şiir kitabıdır.", "Romandır."], ["Şiirde Anadolu küçümsenir.", "Yüceltilir."], ["Faruk Nafiz hiçbir tiyatro eseri yazmamıştır.", "Canavar, Akın gibi oyunları vardır."]])
    ], n),
    kartlar: [["“San’at” şiirinin şairi", "Faruk Nafiz Çamlıbel"], ["Şairin yer aldığı grup", "Beş Hececiler"], ["Şiirin bir satırı", "dize (mısra)"], ["Dört dizelik bölüm", "dörtlük"], ["Raks", "dans"], ["Mabet", "tapınak"], ["Musiki", "müzik"], ["Sülüs", "süslü yazı türü"], ["Faruk Nafiz’in romanı", "Yıldız Yağmuru"], ["Anadolu’yu anlattığı ünlü şiiri", "Han Duvarları"], ["Şiirde destana benzetilen", "Anadolu"]]
  };

  // =====================================================================
  // e6 · Deneme
  // =====================================================================
  const sekilMetin = svg(150, "Bir denemeyi çözümleme basamakları",
    kutu(70, 4, 180, 30, "Konu: ne anlatıyor?", "r0") + ok(160, 34, 160, 56) + kutu(40, 58, 240, 30, "Ana fikir: ne demek istiyor?", "r1") + ok(160, 88, 160, 110) + kutu(20, 112, 280, 30, "Yardımcı fikirler ana fikri destekler", "r2"));

  const DGY = [["Bir kavramın ne olduğunu açıklama", "tanımlama"], ["İki şeyin benzer ve farklı yönlerini gösterme", "karşılaştırma"], ["Soyut düşünceyi örneklerle somutlaştırma", "örneklendirme"], ["Alanında tanınan birinin sözünü kanıt gösterme", "tanık gösterme"], ["Sayılardan ve istatistikten yararlanma", "sayısal verilerden yararlanma"], ["Bir şeyi ortak yönüyle başka bir şeye benzeterek anlatma", "benzetme"]];
  const DGYORNEK = [["Deneme, yazarın kişisel görüşlerini kesin sonuca varmadan anlattığı yazı türüdür.", "tanımlama"], ["Kütüphane sessizdir; pazar yeri ise gürültülüdür.", "karşılaştırma"], ["Bazı alışkanlıklar insanı geliştirir; sözgelimi her akşam birkaç sayfa okumak.", "örneklendirme"], ["Ünlü bir bilim insanının dediği gibi: “Merak, öğrenmenin kapısıdır.”", "tanık gösterme"], ["Ankete katılan 100 öğrenciden 60’ı her gün kitap okuyor.", "sayısal verilerden yararlanma"], ["Kitap, karanlık bir yolda elde tutulan fener gibidir.", "benzetme"]];

  const e6 = {
    id: "e6", ad: "Deneme", sayfa: "38-50",
    anlatim: `
<p><b>Deneme</b>, yazarın seçtiği bir konu üzerinde <b>kesin sonuçlara varmadan</b> kişisel görüş ve düşüncelerini anlattığı yazı türüdür.</p>
<h3>Denemenin özellikleri</h3>
<ul>
<li>Sanat, edebiyat, doğa, yaşam, dünya görüşü gibi <b>insanla ilgili her konu</b> işlenebilir.</li>
<li>Yazar <b>kendisiyle konuşur gibi</b>, içten ve yapmacıksız yazar.</li>
<li>Gözlem ve deneyimlerinden yararlanır.</li>
<li>Görüşlerini <b>kanıtlama zorunluluğu yoktur</b>; iddiacı değildir.</li>
<li>Anlatım <b>öznel</b>dir.</li>
<li>Okurda etki ve iz bırakmak ister; asıl amacı bilimsel bilgi vermek değildir.</li>
</ul>
<p><b>Montaigne</b> (Monteyn), denemeyi bir tür olarak ortaya koyan yazardır. Türk edebiyatında <b>Nurullah Ataç, Sabahattin Eyuboğlu, Suut Kemal Yetkin, Salah Birsel, Şevket Rado</b> tanınmış deneme yazarlarıdır.</p>
<h3>Konu, ana fikir, yardımcı fikir, amaç</h3>
${sekilMetin}
<p><b>Yazma amacı</b>: yazarın bu yazıyı neden yazdığıdır (düşündürmek, bir yanlışı tartışmak…).</p>
<h3>Düşünceyi geliştirme yolları</h3>
${tablo(["Yol", "Ne yapar?"], [["Tanımlama", "“Bu nedir?”"], ["Karşılaştırma", "Benzerlik–farklılık"], ["Örneklendirme", "Örnek verir"], ["Tanık gösterme", "Tanınmış birinin sözü"], ["Sayısal veri", "Rakam, oran"], ["Benzetme", "Bir şeyi başkasına benzetir"]])}
<h3>Metin 1: “Picasso’nun Hatları” — Rasim Özdenören</h3>
<ul>
<li><b>Konu:</b> Picasso’nun hat sanatına benzeyen resimleri ve gelenekten yararlanma.</li>
<li><b>Ana düşünce:</b> Geleneğin yalnız biçimini “malzeme” olarak almak yetmez; onu doğuran <b>ruhu</b> kavramak gerekir.</li>
<li>Picasso İslami hatları malzeme olarak kullanmış, kendi Batı kültürünün bakışıyla yeniden anlamlandırmıştır. Ortaya İslam sanatı eseri çıkmış sayılmaz.</li>
</ul>
<h3>Metin 2: “Canım Kitap” — Suut Kemal Yetkin</h3>
<ul>
<li><b>Konu:</b> Kitabın insan hayatındaki yeri.</li>
<li><b>Ana düşünce:</b> Kitap insanın en yakın dostudur; onu avutur, yükseltir ve zenginleştirir. Yazara göre kitapsız bir insan düşünülemez.</li>
<li>Yazar, sanat eseri ile fikir eserini ayırır: roman ve şiir öncelikle bir şey öğrenmek için okunmaz.</li>
</ul>
<h3>Yazar: Rasim Özdenören (1940–2022)</h3>
<p>Kahramanmaraş’ta doğdu; hukuk ve gazetecilik okudu; Mavera dergisini kurdu. Öyküleriyle ün kazandı. Eserleri: <i>Hastalar ve Işıklar</i>, <i>Gül Yetiştiren Adam</i> (roman), <i>Ruhun Malzemeleri</i> (deneme).</p>
${ornek("Kısa bir parçayı çözümle: “Bence yürümek düşünmenin kardeşidir. Kimi yolda çözülür düğümlerim; yanılıyor da olabilirim.”", ["<b>Konu:</b> yürümek ve düşünmek.", "<b>Ana fikir:</b> Yürümek düşünmeye yardım eder.", "<b>Deneme işareti:</b> “bence”, “yanılıyor da olabilirim” → kişisel, kesin değil.", "<b>Yol:</b> benzetme (“kardeşi”)."])}
${hatirla("Paragraf türleri", "<b>Açıklayıcı</b> bilgi verir; <b>tartışmacı</b> bir görüşü çürütüp kendi görüşünü savunur; <b>öyküleyici</b> olay anlatır; <b>betimleyici</b> görüntü çizer.")}
${karistirma(["<b>Makale</b> görüşünü kanıtlar; <b>deneme</b> kanıtlamak zorunda değildir.", "<b>Konu</b> neden söz edildiği; <b>ana fikir</b> o konuda ne söylendiği.", "Deneme ile denemeyi “bir şeyi denemek” sözüyle karıştırma: burada bir <b>yazı türü</b>dür."])}
${ozet(["Kişisel, içten, kesin yargıya varmayan yazı.", "Türün kurucusu Montaigne.", "Picasso’nun Hatları: geleneğin ruhu.", "Canım Kitap: kitap en yakın dost."])}`,
    basit: `<p>Deneme, birinin seninle sohbet eder gibi “Ben bu konuda şöyle düşünüyorum” diye yazmasıdır. Seni zorla inandırmaya çalışmaz, kanıt göstermek zorunda değildir.</p>`,
    maddeler: ["Denemenin tanımı", "En az üç özelliği", "Montaigne ve Türk deneme yazarları", "Konu ile ana fikir farkı", "Düşünceyi geliştirme yolları"],
    sorular: [
      S(1, "Yazarın bir konudaki kişisel görüşlerini kesin sonuca varmadan anlattığı tür hangisidir?", ["Deneme", "Roman", "Mülakat", "Tiyatro"], "Deneme tanımı."),
      S(1, "Denemeyi bir tür olarak ortaya koyan yazar kimdir?", ["Montaigne", "Picasso", "Balzac", "Daniel Defoe"], "Montaigne."),
      S(1, "“Picasso’nun Hatları” denemesinin yazarı kimdir?", ["Rasim Özdenören", "Suut Kemal Yetkin", "Nurullah Ataç", "Şevket Rado"], "Rasim Özdenören."),
      S(1, "“Canım Kitap” denemesinin yazarı kimdir?", ["Suut Kemal Yetkin", "Rasim Özdenören", "Salah Birsel", "Selim İleri"], "Suut Kemal Yetkin."),
      S(1, "Aşağıdakilerden hangisi Türk deneme yazarlarındandır?", ["Nurullah Ataç", "Montaigne", "Picasso", "Balzac"], "Ataç Türk deneme yazarıdır."),
      K(1, "Denemenin kurucusu sayılan Fransız yazar kimdir?", ["montaigne", "monteyn", "michel de montaigne"], "Montaigne."),
      S(2, "Aşağıdakilerden hangisi denemenin özelliği değildir?", ["Görüşleri bilimsel olarak kanıtlama zorunluluğu", "İçten bir anlatım", "Kişisel görüş bildirme", "Konu serbestliği"], "Denemede kanıtlama zorunluluğu yoktur."),
      S(2, "Deneme yazarının anlatımı için en uygun ifade hangisidir?", ["Kendisiyle konuşur gibi içten", "Emir veren resmî dil", "Tamamen sayısal", "Yalnız karşılıklı soru–cevap"], "İçten, yapmacıksız."),
      S(2, "“Picasso’nun Hatları”na göre Picasso İslami hatları nasıl kullanmıştır?", ["Malzeme olarak, kendi kültürünün bakışıyla", "Hat ustası olarak aslına bağlı biçimde", "Bir ibadet amacıyla", "Hiç kullanmadan yalnız eleştirmek için"], "Malzeme olarak kullanıp yeniden anlamlandırmıştır."),
      S(2, "Aynı denemeye göre gelenekten yararlanmak için ne gerekir?", ["Eseri doğuran ruhu kavramak", "Yalnız eski biçimleri kopyalamak", "Eski eserlerin adını kullanmak", "Geleneği tümüyle reddetmek"], "Biçim yetmez, ruh gerekir."),
      S(2, "“Canım Kitap”ta kitap nasıl görülür?", ["İnsanın en yakın dostu", "Yalnız ders aracı", "Zaman kaybı", "Süs eşyası"], "Kitaptan yakın dost yoktur."),
      S(2, "“Canım Kitap” denemesi neyin insan hayatındaki yerini konu alır?", ["Kitabın ve okumanın", "Resim sanatının", "Spor yapmanın", "Teknolojinin"], "Konu kitaptır."),
      S(2, "Bir denemede “Kanımca”, “Bana öyle geliyor ki” ifadeleri neyi gösterir?", ["Kişisel (öznel) anlatımı", "Bilimsel kanıtı", "Kesin yasayı", "Resmî duyuruyu"], "Yazar kendi görüşünü söylüyor."),
      S(2, "“Hat”ı tanımlayan bir cümleyle paragrafa başlayan yazar hangi yolu kullanmıştır?", ["Tanımlama", "Tanık gösterme", "Sayısal veri", "Karşılaştırma"], "Ne olduğunu açıklamak: tanımlama."),
      S(2, "Bir metinde yazarın okura vermek istediği temel düşünce hangisidir?", ["Ana fikir", "Konu", "Başlık", "Tür"], "Ana fikir temel düşüncedir."),
      K(2, "Ünlü birinin sözünü kanıt olarak gösterme yolunun adı nedir?", ["tanık gösterme", "alıntı yapma"], "Tanık gösterme."),
      S(2, "“Mavera” dergisini kuran yazar kimdir?", ["Rasim Özdenören", "Suut Kemal Yetkin", "Selim İleri", "Faruk Nafiz Çamlıbel"], "Özdenören Mavera’yı kurdu."),
      S(3, "Hangi cümle bir denemeden alınmış olabilir?", ["Bana sorarsanız beklemek de bir tür okumaktır; ama belki siz başka düşünürsünüz.", "Deneyde sıvı 80 °C’ye kadar ısıtıldı.", "Toplantı 14.00’te yapılacaktır.", "Ali kapıyı açıp koşarak çıktı."], "Kişisel, içten, kesinlik taşımayan."),
      S(3, "“Kimileri hızlı okur, ben ise ağır ağır; onlar sayfa sayar, ben iz ararım.” cümlesinde hangi düşünceyi geliştirme yolu vardır?", ["Karşılaştırma", "Tanık gösterme", "Sayısal veri", "Tanımlama"], "İki okuma biçimi karşılaştırılıyor."),
      S(3, "Aşağıdaki yargılardan hangisi “Canım Kitap”taki görüşle uyuşmaz?", ["Edebiyat eseri yalnız bilgi öğrenmek için okunur.", "Kitaplar insanı zenginleştirir.", "Kitap yalnızlığa karşı yoldaştır.", "Eski kitapların değeri denenmiştir."], "Yazar, roman ve şiirin öğrenmek için okunduğunu sanmaz."),
      S(3, "“Yeşil alanlar azalıyor.” konusunu işleyen bir metinde “Parklar korunmalıdır, çünkü insan doğayla nefes alır.” cümlesi nedir?", ["Ana fikir", "Konu", "Başlık", "Tür adı"], "Konu hakkında söylenen temel yargı."),
      S(3, "I. Deneme özneldir. II. Denemede her konu işlenebilir. III. Deneme kesin sonuca varmak zorundadır. Hangileri doğrudur?", ["I ve II", "Yalnız III", "II ve III", "I, II ve III"], "Kesin sonuç zorunlu değildir."),
      S(3, "Rasim Özdenören hangi türdeki kitaplarıyla edebiyatta ün sağlamıştır?", ["Öykü", "Tiyatro", "Destan", "Fabl"], "Öykü kitaplarıyla tanındı."),
      S(3, "“Gül Yetiştiren Adam” Rasim Özdenören’in hangi türde eseridir?", ["Roman", "Şiir", "Tiyatro", "Mülakat"], "Romandır."),
      K(3, "Bir kavramın ne olduğunu “… nedir?” sorusuna cevap vererek açıklama yoluna ne denir?", ["tanımlama", "tanım"], "Tanımlama.")
    ],
    acik: [
      A("Denemenin özelliklerini kendi cümlelerinle anlat.", ["Kişisel görüş", "Kesin sonuca varmama / kanıt zorunluluğu olmaması", "İçten anlatım", "Konu serbestliği"]),
      A("“Gelenekten yararlanmak yalnız biçim almak değildir.” görüşünü açıkla.", ["Malzeme olarak kullanmanın yetmemesi", "Ruhu ve kaynağı kavramak", "Picasso örneği", "Kendi görüşün"]),
      A("“Okumanın hayatımdaki yeri” konusunda kısa bir deneme paragrafı yaz.", ["İçten, kişisel anlatım", "Bir ana fikir", "Bir düşünceyi geliştirme yolu", "Gözlem ya da deneyim"])
    ],
    uret: n => uret("e6", [
      eslestir(2, d => `“${d}” hangi düşünceyi geliştirme yoludur?`, DGY),
      eslestir(2, d => `“${d}” cümlesinde hangi düşünceyi geliştirme yolu ağır basıyor?`, DGYORNEK),
      ...dogruYanlis("Deneme", [["Denemede yazar kişisel görüşlerini anlatır.", "Öznel bir türdür."], ["Denemede kanıtlama zorunluluğu yoktur.", "Kesinlik aranmaz."], ["Denemede insanla ilgili çeşitli konular işlenebilir.", "Konu serbesttir."], ["Deneme yazarı gözlem ve deneyimlerinden yararlanır.", "Temel kaynaklarıdır."], ["Montaigne denemeyi bir tür olarak ortaya koymuştur.", "Türün öncüsüdür."], ["Denemede içten bir anlatım yeğlenir.", "Kendisiyle konuşur gibi."]],
        [["Denemede görüşler mutlaka bilimsel olarak kanıtlanır.", "Zorunluluk yoktur."], ["Deneme tamamen nesnel bir türdür.", "Özneldir."], ["Denemede yalnız tarih konuları işlenir.", "Konu serbesttir."], ["Denemeyi tür olarak Picasso ortaya koymuştur.", "Montaigne’dir."], ["Deneme, karşılıklı soru–cevaptan oluşur.", "Bu mülakattır."], ["Denemede bilimsel terim kullanmak zorunludur.", "Sade ve içten yazılır."]])
    ], n),
    kartlar: [["Kesin sonuca varmayan kişisel görüş yazısı", "deneme"], ["Denemeyi tür olarak ortaya koyan", "Montaigne"], ["“Picasso’nun Hatları” yazarı", "Rasim Özdenören"], ["“Canım Kitap” yazarı", "Suut Kemal Yetkin"], ["Metinde sözü edilen şey", "konu"], ["Verilmek istenen temel düşünce", "ana fikir"], ["Ana fikri destekleyenler", "yardımcı fikirler"], ["“Nedir?” sorusunu yanıtlama", "tanımlama"], ["Benzerlik ve farkları gösterme", "karşılaştırma"], ["Ünlü birinin sözünü kullanma", "tanık gösterme"], ["Rasim Özdenören’in kurduğu dergi", "Mavera"]]
  };

  // =====================================================================
  // e7 · Mülakat
  // =====================================================================
  const sekilMulakat = dikeyAkis("Mülakat nasıl hazırlanır ve yayımlanır?", ["Kişiyi araştır", "Soruları hazırla", "Görüş, dinle, kaydet", "İçeriği bozmadan yayımla"]);
  const ADAB = [["Görüşülecek kişiyi önceden araştırmak", "d"], ["Soruları önceden hazırlamak", "d"], ["Sorularda yansız davranmaya özen göstermek", "d"], ["Cevapları değiştirmeden aktarmak", "d"], ["Konuşmacıyı sözünü kesmeden dinlemek", "d"], ["Okurun merakını giderecek sorular sormak", "d"],
    ["Konuşmacının sözünü sık sık kesmek", "y"], ["Gereksiz sorularla konuyu dağıtmak", "y"], ["Cevapları kendi görüşüne göre değiştirmek", "y"], ["Hiç hazırlık yapmadan görüşmeye gitmek", "y"], ["Soruyu kendi istediği cevabı verdirecek biçimde sormak", "y"]];
  const OZNEL = [["Bu yazar çok güçlü bir betimlemeci.", "öznel"], ["O kitap gerçekten çok güzel hazırlanmış.", "öznel"], ["Onun günlükleri göz kamaştırıcıdır.", "öznel"], ["Bence şiir, sabah okununca daha güzel.", "öznel"], ["Yazar ilk hikâye kitabını 19 yaşında yayımladı.", "nesnel"], ["Sanatçı 1949’da İstanbul’da doğdu.", "nesnel"], ["Yazar roman, hikâye ve gezi yazısı türlerinde eser verdi.", "nesnel"], ["Görüşme ses kayıt cihazıyla kaydedildi.", "nesnel"]];
  const oznelSoru = tur => () => { const d = sec(OZNEL.filter(x => x[1] === tur)); return S(2, `Aşağıdaki cümlelerden hangisi ${tur}dir?`, [d[0], ...karis(OZNEL.filter(x => x[1] !== tur)).slice(0, 3).map(x => x[0])], tur === "öznel" ? "Kişisel beğeni bildirir." : "Kanıtlanabilir bilgi verir."); };

  const e7 = {
    id: "e7", ad: "Mülakat", sayfa: "56-62",
    anlatim: `
<p><b>Mülakat</b>, alanında tanınan bir kişiyi çeşitli yönleriyle tanıtmak ve önemli konulardaki düşüncelerini öğrenmek amacıyla, <b>soruları önceden hazırlanan</b> ve zamanı önceden belirlenen karşılıklı konuşmadır.</p>
<h3>Görüşmeci ne yapmalı?</h3>
<ul>
<li>Kişi hakkında <b>ön araştırma</b> yapmalı, sorularını hazırlamalı.</li>
<li>Sorularında <b>yansız</b> olmaya özen göstermeli.</li>
<li>Sorular okurun ilgisini çekmeli ve merakını gidermeli.</li>
<li>Konuşmacının <b>sözünü kesmemeli</b>, sıkıcı ve gereksiz sorularla konuyu dağıtmamalı.</li>
<li>Cevapları <b>değiştirmeden</b> aktarmalı; görüşleri saptırmamalı.</li>
</ul>
${sekilMulakat}
<h3>Mülakat metni nasıl düzenlenir?</h3>
<ol><li>Önce konuşulan kişi (mesleği, ilgi alanları, eserleri), görüşmenin amacı ve yeri kısaca tanıtılır.</li><li>Sonra kişinin görüşleri aktarılır.</li><li>Konuşmalar not alınarak ya da ses kaydıyla saklanır; olduğu gibi ya da önemli noktaları öne çıkaran bir planla yayımlanır.</li></ol>
<h3>Temadaki mülakat: Selim İleri</h3>
<p>Kitapta Selim İleri ile yapılan mülakatı dinlersin/izlersin. Yazarı tanıyalım (1949–2025):</p>
<ul>
<li>İstanbul’da doğdu; 19 yaşında ilk hikâye kitabı <i>Cumartesi Yalnızlığı</i>’nı yayımladı.</li>
<li>İlk romanı <i>Destan Gönüller</i> (1973). Romancı kimliğiyle öne çıkar; hikâye, gezi yazısı, deneme de yazdı.</li>
<li><i>Dostlukların Son Günü</i> → Sait Faik Hikâye Armağanı (1976). <i>Her Gece Bodrum</i> → Türk Dil Kurumu Roman Ödülü (1977).</li>
<li>1998’de Devlet Sanatçısı unvanı verildi.</li>
</ul>
<p>Mülakatta yazar, hem hayatta hem kültürde <b>sürekliliğin</b> gerekli olduğunu, kopuşların ne esere ne topluma iyilik getirdiğini vurgular.</p>
<h3>Dinlerken ne yapmalı?</h3>
<p>Dinlemeden önce tahmin yürüt ve amacını belirle; dinlerken kısa not al; sonra açık ve örtük iletileri, <b>öznel–nesnel</b> cümleleri ayır.</p>
${ornek("İyi ve kötü soru", ["Kötü: “Siz de bu kitabın harika olduğunu düşünüyorsunuz, değil mi?” → yönlendiriyor.", "İyi: “Bu kitabı yazarken sizi en çok ne zorladı?” → yansız ve açık uçlu."])}
${hatirla("Açık uçlu soru", "“Evet/hayır” ile geçiştirilemeyen, anlatmayı gerektiren sorudur.")}
${karistirma(["<b>Mülakat</b>: sorular hazırlanır, kişi tanıtılır ve görüşleri aktarılır. <b>Sohbet (arkadaş konuşması)</b> plansızdır.", "<b>Deneme</b> tek kişinin yazısı; <b>mülakat</b> karşılıklı konuşmadır.", "Planlı yayımlamak serbest ama <b>içeriği değiştirmek yasaktır</b>."])}
${ozet(["Önceden hazırlanmış sorulu–cevaplı görüşme.", "Araştır, yansız sor, kesme, değiştirme.", "Selim İleri: romancı; süreklilik vurgusu."])}`,
    basit: `<p>Mülakat, merak edilen birine önceden hazırladığın soruları sorup cevaplarını herkese aktarmaktır. Kural: hazırlan, dürüst sor, sözünü kesme, söylenmeyeni söylemiş gibi yazma.</p>`,
    maddeler: ["Mülakatın tanımı ve amacı", "Hazırlık aşaması", "Görüşme kuralları", "Metnin yayımlanması", "Selim İleri hakkında üç bilgi"],
    sorular: [
      S(1, "Alanında tanınan bir kişiyle önceden hazırlanmış sorularla yapılan görüşmeye ne denir?", ["Mülakat", "Deneme", "Roman", "Masal"], "Mülakat."),
      S(1, "Mülakatın amaçlarından biri hangisidir?", ["Kişiyi tanıtmak ve düşüncelerini öğrenmek", "Hayalî olay kurmak", "Ölçülü şiir yazmak", "Resim yapmak"], "Tanıtmak ve görüş öğrenmek."),
      S(1, "Görüşmeci görüşmeden önce ne yapmalıdır?", ["Kişi hakkında araştırma yapıp soru hazırlamalı", "Cevapları kendisi yazmalı", "Hiç bilgi edinmemeli", "Yalnız fotoğraf seçmeli"], "Ön hazırlık şarttır."),
      S(1, "Kitapta mülakatı dinlenen yazar kimdir?", ["Selim İleri", "Rasim Özdenören", "Şevket Rado", "Ziya Gökalp"], "Selim İleri."),
      K(1, "Hazırlanmış sorularla yapılan karşılıklı görüşme türünün adı nedir?", ["mülakat", "mulakat"], "Mülakat."),
      S(2, "Aşağıdakilerden hangisi mülakatta yapılmamalıdır?", ["Cevabı saptırarak yayımlamak", "Soru hazırlamak", "Not almak", "Ses kaydı yapmak"], "Görüşler saptırılmaz."),
      S(2, "Görüşmeci sorularını hazırlarken hangi tutumu benimsemelidir?", ["Yansız", "Suçlayıcı", "Alaycı", "Yönlendirici"], "Yansızlık esastır."),
      S(2, "Mülakat metninin başında genellikle ne bulunur?", ["Kişi, görüşmenin amacı ve yeri hakkında kısa bilgi", "Şiir", "Masal tekerlemesi", "Sınav soruları"], "Önce tanıtım yapılır."),
      S(2, "Aşağıdakilerden hangisi yansız bir sorudur?", ["Yazma süreciniz nasıl ilerliyor?", "Siz de gençlerin hiç okumadığına katılıyorsunuz, değil mi?", "Elbette en iyi kitabınız ilki, haklı mıyım?", "Bu kötü filmi beğenmediniz herhalde?"], "Cevabı yönlendirmiyor."),
      S(2, "Selim İleri’nin öne çıkan kimliği hangisidir?", ["Romancı", "Ressam", "Heykeltıraş", "Bestekâr"], "Romancı kimliğiyle öne çıkar."),
      S(2, "Selim İleri’nin ilk romanı hangisidir?", ["Destan Gönüller", "Her Gece Bodrum", "Dostlukların Son Günü", "Uzak, Hep Uzak"], "1973: Destan Gönüller."),
      S(2, "Selim İleri’nin ilk hikâye kitabı hangisidir?", ["Cumartesi Yalnızlığı", "Destan Gönüller", "İstanbul’un Sandık Odası", "Her Gece Bodrum"], "19 yaşında yayımladı."),
      S(2, "“Her Gece Bodrum” hangi ödülü kazanmıştır?", ["Türk Dil Kurumu Roman Ödülü", "Sait Faik Hikâye Armağanı", "Orhan Kemal Roman Armağanı", "Sedat Simavi Edebiyat Ödülü"], "1977, TDK Roman Ödülü."),
      S(2, "“Dostlukların Son Günü” hangi ödülü almıştır?", ["Sait Faik Hikâye Armağanı", "Türk Dil Kurumu Roman Ödülü", "Sedat Simavi Edebiyat Ödülü", "Orhan Kemal Roman Armağanı"], "1976."),
      S(2, "Selim İleri mülakatta neyin gerekliliğini vurgular?", ["Hayatta ve kültürde sürekliliğin", "Geçmişten tamamen kopmanın", "Roman yazmayı bırakmanın", "Sanatların birbirinden uzak durmasının"], "Kopuşların yarar getirmediğini söyler."),
      K(2, "Selim İleri’ye 1998’de verilen unvan nedir?", ["devlet sanatçısı", "devlet sanatçılığı"], "Devlet Sanatçısı."),
      S(3, "Bir öğrenci okul müdürüyle mülakat yapacak. En doğru sıralama hangisidir?", ["Araştırma – soru hazırlama – görüşme – yayımlama", "Yayımlama – görüşme – araştırma – soru hazırlama", "Görüşme – araştırma – yayımlama – soru hazırlama", "Soru hazırlama – yayımlama – görüşme – araştırma"], "Önce hazırlık, sonra görüşme, sonra yayım."),
      S(3, "Aşağıdaki davranışlardan hangisi mülakat kurallarına uygundur?", ["Uzun konuşmayı, anlamı değiştirmeden önemli noktaları öne çıkararak düzenlemek", "Söylenmeyen bir cümleyi eklemek", "Konuşmacıyı sürekli bölmek", "Beğenmediği cevabı tersine çevirmek"], "Plan uygulanabilir, içerik değişmez."),
      S(3, "“Yani o yazar bence gelmiş geçmiş en büyük anlatıcı.” cümlesi için hangisi doğrudur?", ["Öznel bir yargıdır", "Nesnel bir bilgidir", "Sayısal veridir", "Resmî bir tanımdır"], "“Bence” kişisel yargı."),
      S(3, "Mülakatı denemeden ayıran en belirgin özellik hangisidir?", ["Karşılıklı soru–cevaba dayanması", "Düşünce içermesi", "Dille oluşturulması", "Okunabilmesi"], "Diğerleri ikisinde de ortaktır."),
      S(3, "“Kültürdeki kopuşlar esere de topluma da yarar sağlamaz.” düşüncesini en iyi karşılayan yargı hangisidir?", ["Kültürde devamlılık hem sanata hem topluma yarar sağlar.", "Her kuşak geçmişi silmelidir.", "Sanatın toplumla ilgisi yoktur.", "Eserler yalnız bir kez okunmalıdır."], "Süreklilik vurgusu."),
      S(3, "I. Sorular önceden hazırlanır. II. Cevaplar istenildiği gibi değiştirilebilir. III. Görüşme zamanı önceden belirlenir. Hangileri doğrudur?", ["I ve III", "I ve II", "Yalnız II", "II ve III"], "Cevaplar değiştirilemez."),
      K(3, "Görüşmecinin taraf tutmadan soru sorması hangi sözcükle anlatılır?", ["yansız", "yansızlık", "tarafsız", "tarafsızlık"], "Yansız davranmalıdır."),
      S(2, "Dinlenen bir mülakatta not almak en çok ne işe yarar?", ["Önemli bilgileri ve iletileri sonradan hatırlayıp değerlendirmeye", "Konuşmacının sözünü kesmeye", "Cevapları değiştirmeye", "Dinlemeyi bırakmaya"], "Notlar, anlamayı ve karşılaştırmayı kolaylaştırır."),
      S(3, "Selim İleri’nin “Uzak, Hep Uzak” adlı eseri hangi türdedir?", ["Deneme", "Tiyatro", "Destan", "Masal"], "Deneme kitabıdır.")
    ],
    acik: [
      A("Mülakat yapacak bir arkadaşına beş öğüt ver.", ["Ön araştırma", "Soru hazırlama ve yansızlık", "Sözünü kesmeme, konuyu dağıtmama", "Cevapları değiştirmeden aktarma", "Giriş bilgisi verme"]),
      A("Sevdiğin bir yazar ya da sanatçıya soracağın üç soruyu yaz ve neden sorduğunu açıkla.", ["Üç açık uçlu soru", "Sorular yansız", "Gerekçeler"]),
      A("“Kültürde süreklilik gereklidir.” görüşüne katılıyor musun?", ["Süreklilikten ne anladığın", "Bir örnek", "Gerekçeli görüş"])
    ],
    uret: n => uret("e7", [
      () => { const d = sec(ADAB.filter(x => x[1] === "d")); return S(1, "Aşağıdakilerden hangisi mülakatta yapılması gerekenlerdendir?", [d[0], ...karis(ADAB.filter(x => x[1] === "y")).slice(0, 3).map(x => x[0])], "Bu, iyi bir görüşmecinin davranışıdır."); },
      () => { const d = sec(ADAB.filter(x => x[1] === "y")); return S(2, "Aşağıdakilerden hangisi mülakatta yapılmamalıdır?", [d[0], ...karis(ADAB.filter(x => x[1] === "d")).slice(0, 3).map(x => x[0])], "Bu davranış mülakat kurallarına aykırıdır."); },
      oznelSoru("öznel"), oznelSoru("nesnel")
    ], n),
    kartlar: [["Sorulu–cevaplı planlı görüşme", "mülakat"], ["Soruları soran kişi", "görüşmeci"], ["Taraf tutmama", "yansızlık"], ["Kişisel yargı bildiren", "öznel"], ["Kanıtlanabilen", "nesnel"], ["Temadaki mülakatın konuğu", "Selim İleri"], ["Selim İleri’nin ilk romanı", "Destan Gönüller"], ["Selim İleri’nin ilk hikâye kitabı", "Cumartesi Yalnızlığı"], ["TDK Roman Ödülü alan romanı", "Her Gece Bodrum"], ["Sait Faik Armağanı alan eseri", "Dostlukların Son Günü"], ["1998’de aldığı unvan", "Devlet Sanatçısı"]]
  };

  // =====================================================================
  // e8 · Atölyeler: betimleme yazma ve etkili konuşma
  // =====================================================================
  const SAPKA = [["mavi", "Tüm düşünceleri toparlayıp özetler, karara varır"], ["yeşil", "Metni bir sloganla anlatır, yeni fikir üretir"], ["sarı", "İletinin iyimser yönlerini söyler"], ["beyaz", "Nesnel anlatımları bulur"], ["siyah", "İletinin olumsuz yönlerini arar"], ["kırmızı", "İletinin uyandırdığı duyguyu açıklar"]];
  const sekilSapka = svg(130, "Altı şapka ve görev anahtarları",
    [["beyaz: bilgi", "kt"], ["kırmızı: duygu", "r3"], ["siyah: olumsuz", "kt"], ["sarı: iyimser", "r1"], ["yeşil: yeni fikir", "r2"], ["mavi: özet", "r0"]].map((s, i) => kutu(8 + (i % 2) * 156, 4 + Math.floor(i / 2) * 42, 148, 32, s[0], s[1])).join(""));
  const BETIM = [["Eski bahçe kapısının boyası pul pul dökülmüş, paslı menteşesi inliyordu.", "betimleme"], ["Gölün yüzü kurşuni bir ayna gibiydi; kıyıda sararmış sazlar titriyordu.", "betimleme"], ["Ninemin küçük mutfağında bakır cezveler parlıyor, nane kokusu yayılıyordu.", "betimleme"], ["Uzakta karlı tepe, mor bir göğün önünde sessizce yükseliyordu.", "betimleme"],
    ["Zil çalınca çantamı alıp durağa koştum, otobüse bindim.", "öyküleme"], ["Sabah kalktım, kahvaltımı yaptım ve yola çıktım.", "öyküleme"], ["Ali topu attı, cam kırıldı, herkes kaçtı.", "öyküleme"],
    ["Deniz suyunun tuzlu olmasının nedeni içindeki çözünmüş minerallerdir.", "açıklama"], ["Ünlü daralması, bazı eklerden önce geniş ünlünün daralmasıdır.", "açıklama"], ["Bence ödev verilmemeli demek yanlıştır; çünkü tekrar öğrenmeyi güçlendirir.", "tartışma"]];

  const e8 = {
    id: "e8", ad: "Atölyeler: Betimleme Yazma ve Etkili Konuşma", sayfa: "51-55, 63-66",
    anlatim: `
<h3>Yazma atölyesi: “Duygularımı Betimliyorum”</h3>
<p><b>Betimleme</b>, sözcüklerle resim yapmaktır: Okurun zihninde varlığı, yeri ya da kişiyi canlandırır. Görevde “San’at” şiirinin dörtlükleri <b>düzyazıya</b> çevrilip betimleyici bir yazıya dönüştürülür.</p>
<p>Edebiyatımızda tablodaki varlıkların hissettirdiklerini dizelere dökmek de bir gelenek olmuştur (<b>tablo altı şiiri</b>): Recaizade Mahmut Ekrem, Cenap Şahabettin, Tevfik Fikret bu tür şiirler yazmıştır.</p>
${dikeyAkis("Yazma basamakları", ["Dörtlüğü düzyazıya çevir", "Duygu ve değerleri belirle", "Betimleyici metni yaz", "Dönüt al, düzelt, paylaş"])}
<p><b>Değerlendirme ölçütleri:</b> temaya ve ana duyguya uygunluk, imge ve çağrışım, açık–örtük iletiler, betimleme unsurları, söz varlığı, akıcılık, yazım ve noktalama, özgünlük.</p>
${ornek("Düz cümleden betimlemeye", ["Düz: “Sokak eskiydi.”", "Duyu ekle: “Arnavut kaldırımlı sokakta rutubet kokusu vardı.”", "İmge ekle: “Pencereler, yıllardır uyuyan gözler gibi kapalıydı.”", "Duygu sezdir: “Ayak sesim bile misafir gibiydi.”"])}
<h3>Konuşma atölyesi: “Düşüncelerimi Sunuyorum”</h3>
<p>İnsanı diğer canlılardan ayıran önemli bir özellik, düşündüğünü doğru ve etkili anlatabilmesidir. Şevket Rado “Tatlı Dile Dair” yazısında <b>tatlı dilin</b> gönül alan, öfkeyi yatıştıran bir güç olduğunu, gerçek tatlı dilin <b>iyi gönülden</b> geldiğini anlatır.</p>
<p>Performans görevinde “Okumanın İnsan Hayatındaki Önemi” konusunda bir denemeden yola çıkarak <b>altı şapka</b> yöntemiyle takım konuşması yapılır.</p>
${tablo(["Şapka", "Görevi"], SAPKA)}
${sekilSapka}
<p><b>Konuşma ölçütleri:</b> planlama (giriş, gelişme, bitiş), ana fikir etrafında kalma, zengin söz varlığı, düzenli anlatım, işitilir ses, vurgu–tonlama, akıcılık, jest–mimik ve göz teması, iş birliği, süreyi iyi kullanma.</p>
${hatirla("Jest ve mimik", "<b>Jest</b>: el, kol, baş hareketleri. <b>Mimik</b>: yüz hareketleri.")}
${karistirma(["<b>Betimleme</b> görüntü çizer; <b>öyküleme</b> olay anlatır.", "<b>Sarı</b> şapka iyimser, <b>siyah</b> şapka olumsuz yönlere bakar.", "<b>Kırmızı</b> duygu, <b>beyaz</b> nesnel bilgi.", "<b>Mavi</b> toparlar, <b>yeşil</b> yaratır."])}
${ozet(["Betimleme: sözcüklerle resim.", "Yaz, dönüt al, düzelt.", "Altı şapka: beyaz, kırmızı, siyah, sarı, yeşil, mavi.", "Etkili konuşma: plan, ses, beden dili, süre."])}`,
    basit: `<p>Betimleme: gözünü kapatan arkadaşına bir yeri öyle anlat ki görmüş gibi olsun. Konuşma: ne diyeceğini planla, duyulur konuş, insanlara bak, süreni aşma.</p>`,
    maddeler: ["Betimlemenin ne olduğu", "Yazma basamakları", "Altı şapkanın görevleri", "Etkili konuşma ölçütleri", "Tatlı dilin önemi"],
    sorular: [
      S(1, "Sözcüklerle resim yapmaya benzetilen anlatım hangisidir?", ["Betimleme", "Tartışma", "Tanımlama", "Tanık gösterme"], "Betimleme görüntü canlandırır."),
      S(1, "Altı şapkadan hangisi iyimser yönleri söyler?", ["Sarı", "Siyah", "Beyaz", "Mavi"], "Sarı: iyimser."),
      S(1, "Olumsuz yönleri arayan şapka hangisidir?", ["Siyah", "Sarı", "Yeşil", "Kırmızı"], "Siyah: olumsuzluk."),
      S(1, "Duyguyu açıklayan şapka hangisidir?", ["Kırmızı", "Beyaz", "Mavi", "Siyah"], "Kırmızı: duygu."),
      S(1, "Nesnel anlatımları bulan şapka hangisidir?", ["Beyaz", "Kırmızı", "Yeşil", "Sarı"], "Beyaz: nesnel bilgi."),
      S(1, "Özetleyip karara varan şapka hangisidir?", ["Mavi", "Yeşil", "Siyah", "Sarı"], "Mavi: toparlar."),
      K(1, "Metni bir sloganla anlatan, yaratıcı şapkanın rengi nedir?", ["yeşil", "yeşil şapka"], "Yeşil."),
      S(2, "Aşağıdakilerden hangisi betimleyici bir cümledir?", ["Sarı yapraklar, ıslak bankın üstünde kıvrılmış uyuyordu.", "Dün sinemaya gidip eve döndüm.", "Su iki element içerir.", "Ödevini yarın teslim et."], "Görüntü canlandırıyor."),
      S(2, "Aşağıdakilerden hangisi etkili konuşma ölçütü değildir?", ["Sürekli yere bakarak konuşmak", "Göz teması kurmak", "Vurgu ve tonlamaya dikkat etmek", "Süreyi etkin kullanmak"], "Göz teması gerekir."),
      S(2, "Bir dörtlüğü düzyazıya çevirirken neye dikkat edilmelidir?", ["Tema ve ana duygunun korunmasına", "Konunun tamamen değiştirilmesine", "Yalnız sözcük sayısına", "Noktalama kullanılmamasına"], "Tema ve duygu korunur."),
      S(2, "Jest sözcüğü neyi anlatır?", ["El, kol, baş hareketlerini", "Ses yüksekliğini", "Sözcük dağarcığını", "Konuşma süresini"], "Jest: beden hareketi."),
      S(2, "Tatlı dil üzerine yazıya göre gerçek tatlı dil nereden gelir?", ["İyi bir gönülden", "Yüksek sesten", "Zor sözcüklerden", "Hızlı konuşmaktan"], "Gerçek tatlı dil iyi insanda olur."),
      S(2, "“Tatlı Dile Dair” yazısının yazarı kimdir?", ["Şevket Rado", "Selim İleri", "Rasim Özdenören", "İsmail Çetişli"], "Şevket Rado, Eşref Saat."),
      S(2, "Aşağıdakilerden hangisi tablo altı şiiri yazan şairlerdendir?", ["Tevfik Fikret", "Selim İleri", "Şevket Rado", "Montaigne"], "Fikret, Ekrem ve Cenap."),
      S(2, "Yazıda “söz varlığı” ölçütü neyi bekler?", ["Bağlama uygun, zengin sözcük kullanımı", "Aynı sözcüğün sürekli tekrarı", "Yabancı sözcükleri gereksiz yere çoğaltmak", "Yazının çok kısa olması"], "Zengin ve yerinde sözcükler."),
      S(2, "Yazılı anlatımda son adım olarak hangisi uygundur?", ["Dönütlere göre düzeltip paylaşmak", "Konuyu ilk kez seçmek", "Dörtlüğü okumadan bırakmak", "Hiç kontrol etmeden silmek"], "Gözden geçirme ve paylaşım."),
      S(3, "Bir öğrenci “Okuma alışkanlığı kazanmak zaman ister, herkes sürdüremeyebilir.” diyor. Hangi şapkayı takmıştır?", ["Siyah", "Sarı", "Yeşil", "Beyaz"], "Güçlüğü, olumsuz yönü söylüyor."),
      S(3, "“Bu yazı bende umutlu bir sevinç uyandırdı.” diyen öğrencinin şapkası hangisidir?", ["Kırmızı", "Siyah", "Beyaz", "Mavi"], "Duygu bildiriyor."),
      S(3, "“Metnin sonunda 1957 tarihi yazıyor.” diyen öğrenci hangi şapkayla konuşuyor?", ["Beyaz", "Kırmızı", "Sarı", "Yeşil"], "Nesnel bilgi: beyaz."),
      S(3, "“Sloganımız ‘Bir sayfa, bir pencere!’ olsun.” diyen öğrenci hangi şapkadadır?", ["Yeşil", "Siyah", "Beyaz", "Mavi"], "Yaratıcı slogan: yeşil."),
      S(3, "Aşağıdaki cümlelerden hangisinde birden fazla duyuya seslenen betimleme vardır?", ["Fırından yayılan sıcak ekmek kokusu, kızarmış kabuğun çıtırtısına karışıyordu.", "Fırın sabah altıda açılır.", "Ekmek aldım ve eve döndüm.", "Fırıncı üç yıldır burada çalışıyor."], "Koku ve işitme duyusu birlikte."),
      S(3, "Konuşmasında aynı fikri tekrar tekrar söyleyen biri hangi ölçütte eksiktir?", ["Düşünceleri düzenli ve tekrarsız sunma", "Kıyafet seçimi", "Yazım kuralları", "Kâğıt düzeni"], "Fikirler tekrara düşmeden sunulmalı."),
      K(3, "Yüz hareketleriyle anlatıma ne ad verilir?", ["mimik", "mimikler"], "Mimik."),
      K(3, "Sözcüklerle görüntü çizen anlatım biçiminin adı nedir?", ["betimleme", "betimleyici anlatım", "tasvir"], "Betimleme."),
      S(3, "Bir konuşmanın planlanmasında en doğru sıra hangisidir?", ["Etkili giriş – gelişme – toparlayan bitiş", "Bitiş – giriş – gelişme", "Yalnız gelişme", "Teşekkür – susma – giriş"], "Giriş, sürdürme, tamamlama.")
    ],
    acik: [
      A("Sınıfını ya da odanı betimleyen bir paragraf yaz.", ["En az iki duyu", "Niteleyici sözcükler", "Bir imge ya da benzetme", "Duygunun sezilmesi"]),
      A("“Okumanın önemi” konusuna siyah ve sarı şapkayla bak.", ["Sarı: iyimser yön", "Siyah: güçlük ya da olumsuzluk", "Gerekçeler"]),
      A("Etkili bir konuşma için nelere dikkat edersin?", ["Planlama", "Ses, vurgu, akıcılık", "Beden dili ve göz teması", "Süre"])
    ],
    uret: n => uret("e8", [
      eslestir(2, d => `Altı şapkada “${d}” görevi hangi renge aittir?`, SAPKA.map(x => [x[1], x[0]])),
      eslestir(1, d => `Altı şapkada ${d} şapkanın görevi hangisidir?`, SAPKA),
      () => { const d = sec(BETIM.filter(x => x[1] === "betimleme")); return S(2, "Aşağıdakilerden hangisinde betimleme ağır basar?", [d[0], ...karis(BETIM.filter(x => x[1] !== "betimleme")).slice(0, 3).map(x => x[0])], "Varlıkların görünüşü ve özellikleri canlandırılıyor."); },
      eslestir(3, d => `“${d}” cümlesinde hangi anlatım biçimi ağır basar?`, BETIM)
    ], n),
    kartlar: [["Sözcüklerle resim yapma", "betimleme"], ["Olay anlatma", "öyküleme"], ["Özetleyen şapka", "mavi"], ["Yaratıcı şapka", "yeşil"], ["İyimser şapka", "sarı"], ["Nesnel bilgi şapkası", "beyaz"], ["Olumsuzluk şapkası", "siyah"], ["Duygu şapkası", "kırmızı"], ["El, kol hareketleri", "jest"], ["Yüz hareketleri", "mimik"], ["“Tatlı Dile Dair” yazarı", "Şevket Rado"]]
  };

  window.DERSLER.push({
    id: "edebiyat", ad: "Türk Dili ve Edebiyatı",
    uniteler: [{ id: "edb-t1", ad: "1. Tema: Sözün İnceliği", konular: [e1, e2, e3, e4, e5, e6, e7, e8] }]
  });
})();
