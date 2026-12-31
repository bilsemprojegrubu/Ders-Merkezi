// Ayrıntılı konu anlatımları (MEB 9. Sınıf Biyoloji, s. 16-83'e dayanır) ve şekiller.
(function () {
  // ---- şekil yardımcıları ----
  const svg = (h, ad, ic) => `<figure><svg viewBox="0 0 320 ${h}" role="img" aria-label="${ad}">${ic}</svg><figcaption>${ad}</figcaption></figure>`;
  const yazi = (x, y, t, c) => `<text x="${x}" y="${y}"${c ? ` class="${c}"` : ""}>${t}</text>`;
  const kutu = (x, y, w, h, t, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${c || "kt"}"/>` + yazi(x + w / 2, y + h / 2 + 4, t, "koyu");
  const cizgi = (x1, y1, x2, y2, c) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c || "cz"}"/>`;
  const daire = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
  const ok = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), u = d => `${x2 - 9 * Math.cos(a + d)},${y2 - 9 * Math.sin(a + d)}`; return cizgi(x1, y1, x2, y2) + `<polygon points="${x2},${y2} ${u(0.45)} ${u(-0.45)}" class="uc"/>`; };
  const dikeyAkis = (ad, adimlar) => svg(adimlar.length * 42, ad, adimlar.map((t, i) => kutu(40, i * 42 + 2, 240, 28, t, "r" + (i % 4)) + (i < adimlar.length - 1 ? ok(160, i * 42 + 30, 160, i * 42 + 44) : "")).join(""));
  const hatirla = (baslik, ic) => `<div class="hatirla"><b>🔁 Hatırla: ${baslik}</b><p>${ic}</p></div>`;
  const karistirma = liste => `<div class="dikkat"><b>⚠️ Sık karıştırılanlar</b><ul>${liste.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
  const ozet = liste => `<div class="ozet"><b>📌 Kısaca</b><ul>${liste.map(x => `<li>${x}</li>`).join("")}</ul></div>`;

  // ---- şekiller ----
  const zaman = svg(330, "Dönüm noktaları zaman çizgisi", cizgi(70, 10, 70, 320) + [
    ["1400'ler", "Akşemseddin: bulaşma fikri"], ["1665", "Hooke: mikroskopla gözlem"], ["1838", "Hücre teorisi"], ["1865", "Mendel: kalıtım kuralları"],
    ["1928", "Fleming: penisilin"], ["1953", "DNA çift sarmalı"], ["1973", "Rekombinant DNA"], ["1985", "PCR"], ["1996", "Koyun Dolly"], ["2003", "İnsan Genom Projesi biter"], ["2012", "CRISPR-Cas"], ["2021", "mRNA aşıları"]
  ].map(([y, t], i) => { const h = 18 + i * 26; return daire(70, h, 6, "r" + (i % 4)) + yazi(58, h + 4, y, "sag") + yazi(84, h + 4, t, "sol"); }).join(""));

  const deney = svg(190, "Kontrollü deney: güve örneği", kutu(10, 10, 145, 34, "Deney düzeni A", "r0") + kutu(165, 10, 145, 34, "Deney düzeni B", "r1")
    + yazi(82, 66, "Göz desenli güveler") + yazi(237, 66, "Desensiz güveler") + yazi(82, 86, "+ avcı kuşlar") + yazi(237, 86, "+ avcı kuşlar")
    + ok(82, 94, 82, 122) + ok(237, 94, 237, 122) + yazi(82, 140, "kalanları say") + yazi(237, 140, "kalanları say")
    + yazi(160, 166, "Bağımsız değişken: desen var / yok") + yazi(160, 184, "Bağımlı değişken: kalan güve sayısı"));

  const hucre = svg(190, "Prokaryot ve ökaryot hücre", `<rect x="12" y="40" width="125" height="80" rx="40" class="zar"/>` + `<path d="M45 70 q20 -20 35 0 t30 8 q-20 25 -35 5 t-30 -13" class="egri"/>`
    + daire(40, 100, 3, "uc") + daire(108, 62, 3, "uc") + daire(95, 104, 3, "uc") + daire(235, 80, 62, "zar") + daire(235, 80, 24, "r0") + yazi(235, 84, "çekirdek", "koyu")
    + `<ellipse cx="200" cy="112" rx="14" ry="7" class="r2"/><ellipse cx="266" cy="50" rx="14" ry="7" class="r2"/>` + yazi(74, 158, "Prokaryot") + yazi(74, 176, "çekirdek yok") + yazi(235, 165, "Ökaryot") + yazi(235, 183, "çekirdek + zarlı organel"));

  const metabolizma = svg(150, "Anabolizma ve katabolizma", daire(30, 55, 11, "r1") + daire(56, 75, 11, "r1") + daire(30, 95, 11, "r1")
    + daire(248, 75, 11, "r1") + daire(268, 75, 11, "r1") + daire(288, 75, 11, "r1") + ok(80, 60, 228, 60) + ok(228, 92, 80, 92)
    + yazi(154, 48, "Anabolizma (yapım)") + yazi(154, 114, "Katabolizma (yıkım)") + yazi(42, 135, "küçük") + yazi(268, 135, "büyük"));

  const su = svg(150, "Su molekülleri: zıt yüklü uçlar birbirini çeker", [[70, 50], [160, 105], [250, 50]].map(([x, y]) =>
    cizgi(x, y, x - 30, y + 24) + cizgi(x, y, x + 30, y + 24) + daire(x, y, 22, "o") + daire(x - 30, y + 24, 13, "h") + daire(x + 30, y + 24, 13, "h") + yazi(x, y + 4, "O −", "koyu") + yazi(x - 30, y + 28, "H+", "koyu") + yazi(x + 30, y + 28, "H+", "koyu")).join("")
    + cizgi(100, 74, 143, 95, "nokta") + cizgi(220, 74, 177, 95, "nokta"));

  const kohezyon = svg(170, "İnce boruda su: kohezyon ve adezyon", `<rect x="130" y="10" width="60" height="140" class="zar"/>` + [30, 62, 94, 126].map(y => daire(160, y, 13, "h")).join("")
    + [46, 78, 110].map(y => cizgi(160, y - 2, 160, y + 4, "nokta")).join("") + cizgi(132, 62, 147, 62, "nokta") + cizgi(173, 94, 188, 94, "nokta")
    + yazi(62, 52, "Adezyon:") + yazi(62, 68, "su–boru") + ok(96, 60, 134, 62) + yazi(260, 116, "Kohezyon:") + yazi(260, 132, "su–su") + ok(224, 112, 168, 80) + ok(212, 140, 212, 20) + yazi(246, 30, "yukarı"));

  const polimer = svg(170, "Dehidrasyon ve hidroliz", kutu(20, 20, 60, 30, "monomer", "r0") + kutu(100, 20, 60, 30, "monomer", "r1") + ok(175, 35, 215, 35) + kutu(225, 20, 40, 30, "", "r0") + kutu(265, 20, 40, 30, "", "r1")
    + yazi(160, 70, "Dehidrasyon: birleşir, su ÇIKAR (+ H₂O)") + kutu(20, 100, 40, 30, "", "r0") + kutu(60, 100, 40, 30, "", "r1") + ok(120, 115, 160, 115) + kutu(175, 100, 60, 30, "monomer", "r0") + kutu(245, 100, 60, 30, "monomer", "r1")
    + yazi(160, 150, "Hidroliz: su KULLANILIR, parçalanır"));

  const karbonhidrat = svg(150, "Mono-, di- ve polisakkarit", daire(30, 40, 16, "r2") + yazi(160, 44, "monosakkarit (tek halka)") + daire(30, 80, 14, "r2") + daire(60, 80, 14, "r2") + cizgi(44, 80, 46, 80) + yazi(175, 84, "disakkarit (iki halka)")
    + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => daire(22 + i * 26, 118, 12, "r2")).join("") + yazi(160, 144, "polisakkarit (uzun zincir)"));

  const trigliserit = svg(150, "Trigliserit ve fosfolipit", `<rect x="15" y="20" width="26" height="90" rx="6" class="r0"/>` + [35, 65, 95].map(y => `<path d="M41 ${y} l18 -7 l18 7 l18 -7 l18 7 l18 -7" class="egri"/>`).join("")
    + yazi(70, 132, "Trigliserit: 3 yağ asidi") + daire(220, 45, 20, "r3") + yazi(220, 49, "P", "koyu") + `<path d="M210 63 l-6 14 l6 14 l-6 14 M230 63 l6 14 l-6 14 l6 14" class="egri"/>` + yazi(225, 132, "Fosfolipit: 2 yağ asidi") + yazi(281, 48, "baş: suyu") + yazi(281, 62, "sever") + yazi(281, 88, "kuyruk:") + yazi(281, 102, "sevmez"));

  const zarlar = svg(150, "Hücre zarı: çift sıra fosfolipit", Array.from({ length: 11 }, (_, i) => { const x = 22 + i * 27; return cizgi(x - 4, 45, x - 4, 72) + cizgi(x + 4, 45, x + 4, 72) + cizgi(x - 4, 78, x - 4, 105) + cizgi(x + 4, 78, x + 4, 105) + daire(x, 36, 11, "r3") + daire(x, 112, 11, "r3"); }).join("")
    + yazi(160, 16, "hücre dışı (sulu)") + yazi(160, 145, "sitoplazma (sulu)"));

  const enzim = svg(175, "Enzim: substrat aktif bölgeye bağlanır, ürün çıkar, enzim değişmez", `<path d="M10 70 h22 l10 18 l10 -18 h22 v60 h-64 z" class="r0"/>` + `<path d="M32 30 h20 l-10 18 z" class="r2"/>` + ok(42, 52, 42, 68) + ok(84, 95, 114, 95)
    + `<path d="M128 70 h22 l10 18 l10 -18 h22 v60 h-64 z" class="r0"/>` + `<path d="M150 70 h20 l-10 18 z" class="r2"/>` + ok(202, 95, 232, 95)
    + `<path d="M244 70 h22 l10 18 l10 -18 h22 v60 h-64 z" class="r0"/>` + daire(264, 40, 9, "r2") + daire(292, 40, 9, "r2")
    + yazi(42, 20, "substrat") + yazi(42, 150, "enzim") + yazi(160, 150, "enzim–substrat") + yazi(276, 20, "ürünler") + yazi(276, 150, "aynı enzim"));

  const aktivasyon = svg(180, "Enzim aktivasyon enerjisini düşürür", cizgi(30, 150, 305, 150) + cizgi(30, 150, 30, 15) + `<path d="M35 115 C100 115 115 25 160 25 C205 25 220 135 300 135" class="egri"/><path d="M35 115 C100 115 125 75 160 75 C200 75 225 135 300 135" class="egri2"/>`
    + yazi(230, 30, "enzimsiz") + yazi(165, 95, "enzimli") + yazi(52, 108, "girdi") + yazi(285, 126, "ürün") + yazi(60, 24, "enerji") + yazi(170, 170, "tepkimenin ilerleyişi"));

  const doygunluk = svg(170, "Enzim sabitken substrat artışı", cizgi(30, 140, 300, 140) + cizgi(30, 140, 30, 15) + `<path d="M30 140 C80 60 130 45 295 42" class="egri"/>` + yazi(215, 32, "doygunluk: hız sabit") + yazi(58, 24, "hız") + yazi(170, 162, "substrat miktarı"));

  const dna = svg(210, "DNA'da baz eşleşmesi", [["A", "T", 2], ["G", "C", 3], ["T", "A", 2], ["C", "G", 3]].map(([a, b, n], i) => {
    const y = 25 + i * 45; return kutu(70, y, 50, 30, a, "r" + "ATGC".indexOf(a)) + kutu(200, y, 50, 30, b, "r" + "ATGC".indexOf(b))
      + Array.from({ length: n }, (_, j) => cizgi(120, y + 8 + j * (n === 2 ? 14 : 7), 200, y + 8 + j * (n === 2 ? 14 : 7), "nokta")).join(""); }).join("")
    + cizgi(64, 15, 64, 195) + cizgi(256, 15, 256, 195) + yazi(28, 100, "şeker-") + yazi(28, 116, "fosfat") + yazi(292, 100, "A=T") + yazi(292, 116, "G≡C"));

  const nukleotit = svg(110, "Nükleotidin üç parçası", daire(45, 45, 28, "r3") + yazi(45, 49, "fosfat", "koyu") + cizgi(73, 45, 115, 45) + `<polygon points="145,18 176,40 164,74 126,74 114,40" class="r2"/>` + yazi(145, 52, "şeker", "koyu") + cizgi(176, 45, 215, 45) + kutu(215, 28, 90, 34, "azotlu baz", "r1") + yazi(160, 100, "fosfat + 5 karbonlu şeker + baz"));

  const sicaklik = svg(170, "Sıcaklık ve enzim hızı", cizgi(30, 140, 305, 140) + cizgi(30, 140, 30, 15) + `<path d="M40 135 C130 128 160 25 190 25 C215 25 225 130 260 138" class="egri"/>` + cizgi(190, 25, 190, 140, "nokta")
    + yazi(190, 158, "optimum") + yazi(80, 158, "soğuk: yavaş") + yazi(276, 100, "çok sıcak:") + yazi(276, 116, "bozulur") + yazi(58, 24, "hız"));

  const ph = svg(170, "Pepsin ve tripsin için pH", cizgi(30, 135, 305, 135) + cizgi(30, 135, 30, 15) + `<path d="M35 132 C65 130 70 35 90 35 C110 35 120 130 160 133" class="egri"/><path d="M150 133 C195 130 210 35 235 35 C260 35 270 130 300 133" class="egri2"/>`
    + yazi(90, 25, "pepsin (mide)") + yazi(235, 25, "tripsin (bağırsak)") + [0, 2, 4, 6, 8, 10].map(p => yazi(35 + p * 26, 150, p)).join("") + yazi(170, 166, "pH"));

  const kabarcik = svg(190, "Katalaz deney düzeneği", `<path d="M30 40 v90 q0 18 18 18 q18 0 18 -18 v-90" class="zar"/><rect x="31" y="100" width="34" height="30" class="r2"/>` + `<path d="M48 40 C48 5 150 5 170 60 L200 140" class="egri"/>`
    + `<rect x="150" y="100" width="150" height="65" class="zar"/><rect x="185" y="45" width="34" height="105" class="zar"/>` + daire(202, 130, 5, "h") + daire(197, 105, 6, "h") + daire(205, 80, 7, "h") + yazi(48, 168, "maya + H₂O₂") + yazi(262, 70, "su dolu ters") + yazi(262, 86, "silindir: O₂") + yazi(225, 185, "kabarcıkları say"));

  const testSonuc = svg(150, "Ayıraç renkleri", [["Nişasta + iyot", "#4c1d95"], ["Glikojen + iyot", "#9a3412"], ["Glikoz + Benedict", "#c2410c"], ["Yağ + Sudan III", "#dc2626"]].map(([t, r], i) =>
    `<path d="M${30 + i * 75} 20 v75 q0 18 18 18 q18 0 18 -18 v-75" class="zar"/><path d="M${31 + i * 75} 65 v30 q0 17 17 17 q17 0 17 -17 v-30 z" fill="${r}"/>` + yazi(48 + i * 75, 130, t.split(" + ")[0], "kucuk") + yazi(48 + i * 75, 144, "+ " + t.split(" + ")[1], "kucuk")).join(""));

  // ---- anlatımlar ----
  const A = {};

  A.b1 = `
<h3>Biyoloji nedir?</h3>
<p><b>Biyoloji</b>, canlıların <b>yapılarını</b> (neden yapıldıkları) ve <b>işlevlerini</b> (nasıl çalıştıkları) inceleyerek yaşamın doğasını anlamaya yarayan bilim dalıdır. Canlıların birbirleriyle ve çevreleriyle nasıl etkileştiğini de inceler. Bu yüzden bir <b>doğa bilimi</b>dir.</p>
<h3>Biyoloji hayatımıza ne katar?</h3>
<ul>
<li><b>Sağlık:</b> İnsan vücudunun anlaşılması, hastalıkların nedenlerinin bulunması, yeni tedaviler.</li>
<li><b>Çevre:</b> Ekosistemdeki canlı ve cansız parçaların dengesinin korunması, biyolojik çeşitliliğin sürmesi.</li>
<li><b>Ekonomi ve tarım:</b> Gıda üretiminin artırılması, doğal kaynakların sürdürülebilir kullanılması.</li>
</ul>
<p><b>Sürdürülebilir</b> demek, bugün kullanırken gelecektekilere de yetecek şekilde kullanmak demektir.</p>
<h3>Biyoloji ve uzay</h3>
<p>Kitap konuya uzay araştırmalarıyla başlar: aşırı sıcak-soğuk, radyasyon ve ağırlıksızlığın insan vücuduna etkisi araştırılır. <b>MOXIE</b> adlı cihaz bitkilerden ilham alır ve karbondioksiti oksijene dönüştürebilir. Türkiye'nin ilk uzay yolcusu <b>Alper Gezeravcı</b> Uluslararası Uzay İstasyonu'nda yaşam bilimi deneyleri yapmıştır. Buradan şunu anlarız: biyoloji; fizik, kimya ve mühendislikle birlikte çalışır.</p>
<h3>Dönüm noktası nedir?</h3>
<p>İnsanların yaşamını ve doğayı anlama biçimini kökten değiştiren, sonraki araştırmalara yön veren keşiftir.</p>
${zaman}
<h3>Tek tek bakalım</h3>
<p><b>1. Bulaşma yolları (1389-1459):</b> Akşemseddin, hastalıkların mikroorganizmalarla (gözle görülemeyecek kadar küçük canlılarla) bulaşabileceğini ileri süren ilk hekimlerden biri kabul edilir.</p>
<p><b>2. Mikroskop (1665):</b> Robert Hooke gözlemlerini "Micrographia" adlı eserinde yayımladı. Bugünkü iki mercekli mikroskopların temeli olan araçlarla küçük canlıların dünyası açıldı.</p>
<p><b>3. Hücre teorisi (1838):</b> Schleiden, Schwann ve Virchow'un çalışmalarıyla canlıların temel yapı taşının <b>hücre</b> olduğu ortaya kondu.</p>
<p><b>4. Kalıtım kuralları (1865):</b> Mendel bezelyelerle çalışarak bazı özelliklerin anne babadan yavrulara belirli kalıplarla geçtiğini gösterdi.</p>
<p><b>5. Antibiyotik (1928):</b> Fleming, küf mantarının çevresinde bakteri üremediğini fark etti. Bu ilk antibiyotik <b>penisilin</b>dir. Önceden öldürücü olan birçok hastalık tedavi edilebildi, ameliyatlar güvenli hale geldi.</p>
<p><b>6. DNA'nın yapısı (1953):</b> Watson ve Crick çift sarmal modelini ortaya koydu. Rosalind Franklin'in X ışını çalışmaları bu yapının anlaşılmasında kilit rol oynadı.</p>
<p><b>7. Rekombinant DNA (1973):</b> Cohen ve Boyer, genetik materyalin çoğaltılıp başka canlıya aktarılmasını sağladı.</p>
<p><b>8. PCR (1985):</b> Kary Mullis'in tekniği, belirli bir DNA dizisini milyonlarca kez çoğaltır.</p>
<p><b>9. Klonlama (1996):</b> Wilmut ve Campbell, yetişkin bir vücut hücresinden ilk memeliyi, koyun <b>Dolly</b>'yi klonladı. Klon, genetik olarak bire bir kopya demektir.</p>
<p><b>10. İnsan Genom Projesi (1990-2003):</b> İnsanın DNA dizisinin tamamı çıkarıldı.</p>
<p><b>11. CRISPR-Cas (2012):</b> Doudna ve Charpentier'in yöntemi, genin istenen yerinde kontrollü düzenleme yapmayı sağlar.</p>
<p><b>12. mRNA aşıları (2021):</b> COVID-19 pandemisinin kontrol altına alınmasında kullanıldı.</p>
${karistirma(["<b>PCR</b> DNA'yı çoğaltır; <b>CRISPR</b> DNA'yı düzenler; <b>Genom Projesi</b> DNA'yı okur.", "<b>Rekombinant DNA</b> geni başka canlıya aktarır; <b>klonlama</b> canlının kopyasını yapar."])}
${ozet(["Biyoloji canlıların yapı ve işleyişini inceler.", "Sağlık, çevre ve ekonomiye katkı sağlar.", "Dönüm noktaları hem hayatı hem sonraki araştırmaları değiştirir."])}`;

  A.b2 = `
${hatirla("Dönüm noktaları", "DNA'nın çift sarmal yapısını (1953) önceki konuda gördün. DNA, canlının kalıtsal bilgisini taşıyan moleküldür. Bu konuda onu bilimin nasıl ilerlediğine örnek olarak kullanacağız.")}
<h3>Bilim nedir?</h3>
<p>Bilimin tek bir tanımı yoktur. Genel olarak evrendeki olaylara ve merak edilen sorulara, sistemli biçimde güvenilir ve geçerli bilgiyle cevap arama sürecidir.</p>
<h3>Bilimin doğası</h3>
<p>Bilimsel bilginin nasıl üretildiğini, değerlendirildiğini ve kullanıldığını anlatır. 7 özelliği bil:</p>
<ol>
<li><b>Değişebilir:</b> Yeni bulgular gelince bilgi güncellenir.</li>
<li><b>Sosyal ve kültürel:</b> Toplumun yaşayışı ve anlayışı bilimi etkiler.</li>
<li><b>Özgün:</b> Bilinmeyen bir şeyi ortaya çıkarır ya da bilinene yeni bir gözle bakar.</li>
<li><b>Öznellik:</b> Bilim insanının eğitimi, değerleri ve bakış açısı yorumunu etkileyebilir.</li>
<li><b>Teori ve kanun farklıdır:</b> Aralarında üstünlük sırası yoktur, biri diğerine dönüşmez. Kanun "<b>nasıl</b> oluyor?", teori "<b>neden</b> oluyor?" sorusuna cevap arar.</li>
<li><b>Gözlem ve çıkarıma dayanır:</b> Gözlem gördüğün, çıkarım gördüğünden yorumladığındır. "Yer ıslak" gözlem; "yağmur yağmış" çıkarımdır.</li>
<li><b>Tek bir bilimsel yöntem yoktur:</b> Fizikte matematiksel modeller, sosyal bilimlerde anketler daha sık kullanılır.</li>
</ol>
<h3>Bunu neden öğreniyoruz?</h3>
<p>"Aşılar otizme yol açar mı?" gibi iddialarla karşılaşırız. Bilimin doğasını bilen kişi her iddiayı hemen kabul etmez; bilginin bilimsel yöntemlere dayanıp dayanmadığını sorgular.</p>
<h3>DNA örneği</h3>
<p>Genetik bilgiyi protein mi, RNA mı, DNA mı taşıyor sorusu tartışmalıydı. Yeni teknoloji ve deneylerle bunun <b>DNA</b> olduğu gösterildi (bilgi değişebilir). Watson ve Crick önceki araştırmacıların bulgularından çıkarım yaptı; Franklin'in X ışını çalışmaları etkili oldu.</p>
<h3>Bilimsel yöntem basamakları</h3>
<p>Sık izlenen yol budur ama her araştırma aynı sırayla gitmek zorunda değildir.</p>
${dikeyAkis("Sık kullanılan basamaklar", ["1. Gözlem", "2. Problemi belirleme", "3. Veri toplama", "4. Hipotez kurma", "5. Tahmin", "6. Kontrollü deney", "7. Analiz ve sonuç"])}
<p><b>1. Gözlem:</b> Duyu organları ve araçlarla dikkatli, sistemli inceleme. Örnek: Güvenin kanadında baykuş yüzüne benzeyen desen görürsün.</p>
<p><b>2. Problem:</b> "Neden? Nasıl?" sorusu. "Güvenin kanadında neden göz deseni var?"</p>
<p><b>3. Veri toplama:</b> Daha önce ne araştırıldığını ve konuyla ilgili bilgileri toplamak. Çok veriye dayanan çözüm daha güvenilirdir.</p>
<p><b>4. Hipotez:</b> Sınanabilen geçici açıklama. "Göz desenleri avcıları uzaklaştırır."</p>
<p><b>5. Tahmin:</b> Hipotezden akıl yürütmeyle çıkan sonuç. "<b>Eğer</b> güvede göz deseni varsa, avcı kuş onu yemekten kaçınır."</p>
<p><b>6. Kontrollü deney:</b></p>
${deney}
<ul><li><b>Bağımsız değişken:</b> Senin bilerek değiştirdiğin, etkisini araştırdığın şey.</li><li><b>Bağımlı değişken:</b> Ona bağlı olarak değişen, ölçtüğün şey.</li><li><b>Kontrol değişkenleri:</b> Sabit tuttuğun her şey.</li></ul>
<p><b>7. Analiz ve sonuç:</b> Veriler yorumlanır (<b>çıkarım</b>). Hipotezle çelişirse hipotez gözden geçirilir. Yetersizse yeni veri toplanır. Destekliyorsa raporlanıp duyurulur.</p>
<h3>Bir örnek daha: söğüt ağaçları</h3>
<p>Gölün kuzey kıyısındaki 400 söğüt sağlıklı, güneydeki 80 söğüdün 60'ı hasta; hastaların çoğu otoparktan sızan atık suyun yakınında. <b>Hipotez:</b> "Atık su ağaçları hasta ediyor." <b>Deney:</b> Özdeş fidanların bir grubu normal göl suyuyla (<b>kontrol grubu</b>), diğeri atık su karışımıyla (<b>deney grubu</b>) sulanır. Bilim insanı tek kanıtla yetinmez; mantar hastalığı gibi başka nedenleri de araştırır.</p>
${karistirma(["<b>Hipotez</b> açıklamadır; <b>tahmin</b> 'eğer… ise…' sonucudur.", "<b>Kontrol grubu</b> (etken uygulanmayan grup) ile <b>kontrol değişkeni</b> (sabit tutulan şey) aynı değildir.", "Teori, 'henüz kanun olmamış bilgi' değildir."])}
${ozet(["Bilimsel bilgi değişebilir.", "Tek bir bilimsel yöntem yoktur.", "Deneyde bir şeyi değiştirir, sonucunu ölçer, gerisini sabit tutarsın."])}`;

  A.b3 = `
${hatirla("Deney, veri, hipotez", "<b>Hipotez</b> sınanabilen geçici açıklamadır. <b>Veri</b> gözlem ve deneyden elde edilen bilgidir. Veriler hipotezi desteklemezse değiştirilmesi gereken veri değil, hipotezdir.")}
<h3>Bilim etiği nedir?</h3>
<p><b>Etik</b>, neyin doğru ve dürüst davranış olduğunu inceler. <b>Bilim etiği</b>, araştırmayı planlarken, yaparken ve yayımlarken uyulan kurallardır. Amaç hem insanları (ve diğer canlıları) korumak hem de bilginin güvenilir olmasını sağlamaktır.</p>
<h3>Uyulması gerekenler</h3>
<ul>
<li>Verileri olduğu gibi yazmak; hoşuna gitmeyen sonucu da saklamamak.</li>
<li>Başkasından alınan her bilgi için <b>kaynak göstermek</b>.</li>
<li>Yazar olarak yalnızca çalışmaya gerçekten katkı vereni yazmak.</li>
<li>Gruptaki iş bölümünü açıkça belirtmek.</li>
<li>Katılımcılardan <b>gönüllü onam</b> almak: kişi riskleri öğrenir ve baskı olmadan kendi isteğiyle kabul eder.</li>
</ul>
<h3>Etik ihlaller</h3>
<table><tr><th>İhlal</th><th>Örnek</th></tr>
<tr><td>Uydurma</td><td>Yapılmamış anketin sonucunu yazmak</td></tr>
<tr><td>Veriyle oynama</td><td>İlaç etkisiz çıktığı halde sonucu "biraz" değiştirmek</td></tr>
<tr><td>İntihal</td><td>Başkasının yazısını ya da verisini kaynak göstermeden kullanmak</td></tr>
<tr><td>Haksız yazarlık</td><td>Deneyden ayrılan arkadaşın adını makaleye yazmak</td></tr></table>
<h3>Örnek tartışma: bilerek virüs verilen araştırma</h3>
<p>2021'de İngiltere'de 18-30 yaşındaki 36 sağlıklı gönüllüye kontrollü koşullarda bilerek SARS-CoV-2 verildi. Amaç bulaşma için gereken dozu ve bağışıklığın ilk tepkisini anlamaktı.</p>
<ul><li><b>Lehte:</b> Aşı ve tedavi çalışmaları hızlanabilir, çok sayıda insan korunabilir.</li><li><b>Aleyhte:</b> Uzun vadeli etkiler tam bilinmiyordu; yüksek ödeme (yaklaşık 4.500 sterlin) kişinin kararını etkileyebilirdi.</li></ul>
<p>Burada <b>toplum yararı</b> ile <b>kişinin hakları ve güvenliği</b> dengelenmelidir.</p>
<h3>İhlalin sonuçları</h3>
<p>Yanlış bilgi yayılır, sonraki araştırmalar yanlış temele dayanır, zaman ve para boşa gider, insanlar zarar görebilir, araştırmacı ve bilim güven kaybeder.</p>
${ozet(["Doğru veri, kaynak gösterme, hak edene yazarlık, gönüllü onam.", "Küçük bir değiştirme de etik ihlaldir."])}`;

  A.b4 = `
${hatirla("Hücre teorisi ve virüs", "1838'deki hücre teorisine göre canlıların temel yapı taşı <b>hücre</b>dir. <b>DNA</b> ise kalıtsal bilgiyi taşıyan moleküldür.")}
<p>Bir şeye "canlı" demek için hepsinde ortak olan özelliklere bakarız.</p>
<h3>1. Hücresel yapı</h3>
<p>Hücre canlının temel yapı birimidir. Her canlı bir ya da daha çok hücreden oluşur.</p>
${hucre}
<p><b>Prokaryot:</b> Belirgin çekirdek ve zarlı organel yoktur, küçüktür: bakteri ve arkeler. <b>Ökaryot:</b> Çekirdek ve zarlı organelleri vardır: amip, öglena, paramesyum, alg, mantar, bitki, hayvan. (<b>Organel:</b> hücre içinde belli bir işi yapan küçük yapı.)</p>
<h3>2. Organizasyon</h3>
<p>Parçaların düzenli biçimde bir araya gelmesidir.</p>
${dikeyAkis("Çok hücreli canlıda düzen", ["Atom", "Molekül", "Organel", "Hücre", "Doku", "Organ", "Sistem", "Organizma"])}
<p>Tek hücreli canlıda düzen hücrede biter: hücre organizmanın kendisidir. Saatin dişlileri gibi, her parça görevini yaparsa bütün çalışır.</p>
<h3>3. Beslenme</h3>
<ul><li><b>Ototrof (üretici):</b> Besinini kendi yapar (bitkiler).</li><li><b>Heterotrof (tüketici):</b> Besinini hazır alır (hayvanlar, mantarlar).</li><li><b>Öglena:</b> Işık varsa fotosentez yapar, yoksa dışarıdan besin alır.</li></ul>
<h3>4. Enerji üretimi ve tüketimi</h3>
<p>Hareket, büyüme, üreme için enerji gerekir. Besinler hücrede parçalanınca çıkan enerjinin bir kısmı <b>ATP</b> molekülünde tutulur. ATP'yi hücrenin "harçlığı" gibi düşün: protein yapımı, kas kasılması, sinir iletimi ve hücre bölünmesi ATP harcar.</p>
<h3>5. Metabolizma</h3>
<p>Canlıda gerçekleşen kimyasal tepkimelerin tümüdür.</p>
${metabolizma}
<p><b>Anabolizma:</b> amino asit → protein, glikoz → polisakkarit. <b>Katabolizma:</b> protein → amino asit, glikozun enerji için parçalanması. (Amino asit proteinin, glikoz bazı karbonhidratların yapı taşıdır; ayrıntısı Organik Moleküller konusunda.)</p>
<h3>6. Boşaltım</h3>
<p>Atıkların ve fazla suyun uzaklaştırılmasıdır. Tek hücrelide hücre zarından; bitkide terleme, damlama, yaprak dökme ile; insanda böbrek (idrar), akciğer (karbondioksit, su buharı) ve ter ile olur.</p>
<h3>7. Büyüme ve gelişme</h3>
<p><b>Büyüme:</b> tek hücrelide sitoplazma ve kütle artışı; çok hücrelide hacim, kütle ve hücre sayısı artışı. Hayvanlarda sınırlı, bitkilerde ömür boyudur. <b>Gelişme:</b> yapıların görev yapacak olgunluğa gelmesi (hücrelerin farklılaşması). Bebeğin kilo alması büyüme, emeklemeye başlaması gelişmedir.</p>
<h3>8. Üreme</h3>
<p><b>Eşeysiz:</b> tek ata, döllenme yok; tek hücreliler, bazı bitkiler ve omurgasızlar. <b>Eşeyli:</b> dişi ve erkek üreme hücresi birleşir (döllenme), yavrular farklı olur. Üreme neslin devamı için gerekir ama bireyin yaşaması için zorunlu değildir.</p>
<h3>9. Uyarılara tepki</h3>
<p>Bakterinin bir kimyasaldan yön değiştirmesi, ayçiçeğinin Güneş'e dönmesi, geyiğin avcıdan kaçması, sıcakta terlemek.</p>
<h3>10. Homeostazi (iç denge)</h3>
<p>Dışarısı değişse de iç ortamı kararlı tutmaktır: hücrede su miktarı, atıkların atılması, asit-baz dengesi, terleyerek sıcaklığı koruma.</p>
<h3>Varyasyon ve adaptasyon</h3>
<p><b>Varyasyon:</b> aynı türün bireyleri arasındaki farklar (kelebek kanat desenleri, göz rengi). Genetik ve çevre etkiler; genetik varyasyonun kaynağı <b>mutasyon</b> (kalıtsal bilgide değişiklik) ve eşeyli üremedir.</p>
<p><b>Adaptasyon:</b> yaşanan çevrede hayatta kalıp üremeyi sağlayan <b>kalıtsal</b> özelliklerdir: bukalemunun renk değiştirmesi, nemli bölge bitkisinin geniş yaprağı, ördeğin perdeli ayağı.</p>
<h3>Virüsler</h3>
<p>Latince "zehir" demektir. Hücreden çok küçük ve basittir, canlı hücre tanımına tam uymaz. Canlı ile cansız arasında kabul edilir, tartışmalıdır.</p>
${karistirma(["<b>Büyüme</b> miktar artışı, <b>gelişme</b> olgunlaşma.", "<b>Varyasyon</b> farklılık, <b>adaptasyon</b> işe yarayan kalıtsal uyum.", "<b>Boşaltım</b> atık atmaktır; <b>homeostazi</b> dengenin kendisidir, boşaltım ona yardım eder."])}`;

  A.b5 = `
${hatirla("Molekül, ototrof, homeostazi", "<b>Atom</b>lar birleşince <b>molekül</b> oluşur. <b>Ototrof</b> besinini kendi yapan canlıdır. <b>Homeostazi</b> iç dengenin korunmasıdır; su bu dengede çok önemlidir.")}
<h3>İnorganik ve organik</h3>
<p>Hücrede iki büyük grup vardır. <b>Organik</b> moleküller karbon temellidir (karbonhidrat, yağ, protein, nükleik asit, vitamin). <b>İnorganik</b> moleküller genellikle karbon içermez: <b>su, mineraller, tuzlar</b>.</p>
<h3>Su</h3>
<p>Canlılarda en çok bulunan maddedir. Dünya yüzeyinin yaklaşık %71'i suyla kaplıdır; bunun %97'si tuzlu, yalnızca %3'ü tatlıdır. Kullanılabilir tatlı su çok azdır.</p>
<p>Bir su molekülü 1 oksijen + 2 hidrojen atomudur; atomlar elektron paylaşır. Oksijen elektronu kendine daha güçlü çeker (<b>elektronegatiflik</b>), bu yüzden oksijen tarafı eksi (−), hidrojen tarafı artı (+) olur. Buna <b>polarlık</b> denir.</p>
${su}
<p>Zıt yükler birbirini çektiği için su molekülleri birbirine yaklaşır. Suyun özel özelliklerinin çoğu buradan gelir.</p>
<h3>Suyun özellikleri</h3>
<p><b>Kohezyon:</b> su–su çekimi. Damla oluşması, ağzına kadar dolu bardakta suyun bombe yapması.</p>
<p><b>Adezyon:</b> suyun başka bir moleküle tutunması. Cama yapışan damla, iki lam arasındaki su yüzünden lamların zor ayrılması.</p>
${kohezyon}
<p><b>Yüzey gerilimi:</b> Kohezyon yüzünden su yüzeyi görünmez bir zar gibi davranır; bazı böcekler üstünde yürür.</p>
<p><b>Çözücülük:</b> Polar olduğu için tuz, şeker gibi birçok maddeyi çözer. Kanda besin ve atık taşınması, bitkinin topraktan mineral alması, tepkimelerin gerçekleşmesi buna dayanır.</p>
<p><b>Yüksek ısı kapasitesi:</b> Isı kapasitesi, bir maddenin sıcaklığını 1 °C değiştirmek için gereken ısıdır. Suyunki yüksektir: geç ısınır, geç soğur, canlıları ani sıcaklık değişiminden korur.</p>
<p><b>Buz üstte kalır:</b> Buz sıvı sudan az yoğundur. Göl üstten donar, alttaki canlılar yaşamaya devam eder.</p>
<h3>Mineraller</h3>
<p>Canlıların ihtiyaç duyduğu ama <b>kendisinin üretemediği</b> inorganik maddelerdir. Toprak, su ve kayalarda bulunur. Bitki topraktan çözünmüş olarak alır; hayvan bitki yiyerek ve su içerek alır.</p>
<p>Görevleri: kemikleri güçlendirme, kas ve sinir çalışması, su dengesi, hormon ve enzim yapısına destek, bağışıklık. Eksikliği hastalıklara yol açar; yeterli ve dengeli beslenmek gerekir.</p>
<p class="soluk">Tek tek minerallerin (demir, iyot, kalsiyum…) görevleri kitapta araştırma ödevi olarak verilmiştir; ders kitabının 52. sayfasındaki tabloyu öğretmeninle doldur.</p>
${karistirma(["<b>Kohezyon</b>: aynı tür molekül. <b>Adezyon</b>: farklı tür molekül.", "Su ve mineraller <b>enerji vermez</b>, sindirilmeden hücre zarından geçer."])}`;

  A.b6 = `
${hatirla("Suyun iki yeni rolü", "Su (H₂O) inorganik bir moleküldür. Bu konuda suyun tepkimelerde <b>açığa çıktığını</b> ve <b>kullanıldığını</b> göreceksin.")}
${hatirla("Anabolizma ve katabolizma", "Küçükten büyük molekül yapmak <b>anabolizma</b>, büyüğü parçalamak <b>katabolizma</b>dır. Dehidrasyon yapım, hidroliz yıkım örneğidir.")}
<h3>Organik molekül nedir?</h3>
<p>Karbon atomlarına hidrojen, oksijen, azot, kükürt gibi elementlerin ve grupların bağlanmasıyla oluşur. İnorganiklerden büyüktür. Büyük olanlarına <b>makromolekül</b> denir.</p>
<p><b>Monomer</b> tek yapı taşı, <b>polimer</b> monomerlerden oluşan uzun yapıdır.</p>
${polimer}
<h3>A) Karbonhidratlar</h3>
<p>Karbon, hidrojen, oksijenden oluşur (bazılarında azot da var). Çoğu temel enerji kaynağıdır.</p>
${karbonhidrat}
<p><b>Monosakkaritler</b> (genel formül (CH₂O)ₙ): 5 karbonlulara <b>pentoz</b>, 6 karbonlulara <b>heksoz</b> denir.</p>
<ul><li><b>Riboz</b> (RNA'da) ve <b>deoksiriboz</b> (DNA'da): deoksiribozda bir oksijen eksiktir.</li><li><b>Glikoz</b> (kan/üzüm şekeri): hücrelerin ana enerji kaynağı, bitkide fotosentezle yapılır.</li><li><b>Fruktoz</b> (meyve şekeri): fazlası karaciğer yağlanması, obezite, diyabete yol açabilir.</li><li><b>Galaktoz</b> (süt şekeri yapı taşı): hücrede glikoza çevrilir.</li></ul>
<p>Glikoz, fruktoz, galaktozun kapalı formülü aynı (C₆H₁₂O₆), dizilişleri farklıdır: <b>yapısal izomer</b>.</p>
<p><b>Disakkaritler</b> iki monosakkaritin <b>glikozit bağı</b> ile birleşmesidir:</p>
<table><tr><th>Disakkarit</th><th>Yapı taşları</th></tr><tr><td>Maltoz (arpa şekeri)</td><td>glikoz + glikoz</td></tr><tr><td>Sükroz (çay şekeri)</td><td>glikoz + fruktoz</td></tr><tr><td>Laktoz (süt şekeri)</td><td>glikoz + galaktoz</td></tr></table>
<p><b>Laktoz intoleransı:</b> Laktozu parçalayan enzim yeterince üretilmez, bağırsak bakterileri laktozu kullanınca rahatsızlık olur. (Enzim, tepkimeyi hızlandıran moleküldür; aşağıda ayrıntısı var.)</p>
<p><b>Polisakkaritler</b> çok sayıda monosakkaritten oluşur:</p>
<table><tr><th></th><th>Nerede</th><th>Görev</th></tr><tr><td>Nişasta</td><td>bitki (kök, yumru, tohum)</td><td>depo</td></tr><tr><td>Glikojen</td><td>hayvanda karaciğer ve kas; bazı mantarlar</td><td>depo</td></tr><tr><td>Selüloz</td><td>bitki hücre duvarı</td><td>yapı</td></tr><tr><td>Kitin (azotlu)</td><td>mantar duvarı, böcek dış iskeleti</td><td>yapı</td></tr></table>
<p>Selülozu insan sindiremez (bağlanma biçimi farklı, enzim yok) ama lifi bağırsak hareketini artırır. Geviş getirenler ve termitler içlerindeki mikroorganizmalar sayesinde sindirir. Kitinden eriyen ameliyat ipi yapılır. Fazla karbonhidrat yağa çevrilip depolanır.</p>
<h3>B) Lipitler (yağlar)</h3>
<p>Suda az çözünür (<b>hidrofobik</b>: suyu sevmez), enerjisi yüksektir, <b>polimer değildir</b>. Uzun süreli enerji deposu, ısı yalıtımı, hücre zarı ve haberleşmede görevlidir.</p>
<p><b>Yağ asitleri:</b> karboksil grubu (−COOH) + uzun hidrokarbon zinciri. <b>Doymuş:</b> çift bağ yok (tereyağı, oda sıcaklığında katı). <b>Doymamış:</b> çift bağ var (zeytinyağı, sıvı). Margarin, bitkisel yağa hidrojen eklenerek yapılır. Vücudun üretemediklerine <b>esansiyel yağ asidi</b> denir.</p>
${trigliserit}
<p><b>Trigliserit:</b> gliserol + 3 yağ asidi, <b>ester bağı</b>; vücutta en çok bulunan lipit. <b>Fosfolipit:</b> gliserol + 2 yağ asidi + fosfat. Baş suyu sever, kuyruk sevmez; bu yüzden çift sıra dizilip zar yapar:</p>
${zarlar}
<p><b>Steroitler:</b> dört halkalıdır: kolesterol, steroit hormonları, safra asitleri, D vitamini. <b>Kolesterol</b> zarın akışkanlığını sıcaklığa göre ayarlar; diğer steroitlerin öncülüdür.</p>
<h3>C) Proteinler</h3>
<p>Yapı, taşıma (oksijen, demir), hormon ve reseptör, <b>antikor</b> ile savunma, hareket, enzim ve enerji görevleri vardır. Monomeri <b>amino asit</b>: merkez karbona amino grubu, karboksil grubu, hidrojen ve değişken <b>R grubu</b> bağlıdır. İki amino asit <b>peptit bağı</b> ile bağlanır, su çıkar. Ribozomda uzayan zincir (<b>polipeptit</b>) üç boyutlu şeklini alınca işe yarar. Amino asit sırasını nükleik asitlerdeki bilgi belirler.</p>
<p><b>Denatürasyon:</b> sıcaklık, pH, tuz gibi etkilerle şeklin bozulması. Geri kazanılırsa <b>renatürasyon</b>. Isıtılan süt soğuyunca düzelebilir; haşlanan yumurta geri dönmez.</p>
<h3>D) Enzimler</h3>
<p>Tepkimeyi hızlandıran biyolojik <b>katalizör</b>lerdir; çoğu protein yapılıdır. Tepkime sonunda değişmeden kalırlar.</p>
${enzim}
<p>Maddeye <b>substrat</b>, bağlandığı yere <b>aktif bölge</b> denir. Enzim şeklini biraz değiştirip sararsa <b>indüklenmiş uyum</b>, değişmeden oturursa <b>anahtar-kilit</b> modeli.</p>
<p><b>Aktivasyon enerjisi</b> tepkimeyi başlatmak için aşılması gereken engeldir. Enzim bu engeli alçaltır; tepkimenin net enerjisini değiştirmez.</p>
${aktivasyon}
<ul><li>Enzimler substrata <b>özgüdür</b>: sükraz sükrozu parçalar, maltozu parçalamaz.</li><li>Yalnız proteinden oluşan: <b>basit enzim</b>. Yardımcı isteyen: <b>bileşik enzim</b>.</li><li>Protein kısmı <b>apoenzim</b> + yardımcı <b>kofaktör</b> (çinko, demir gibi inorganik) ya da <b>koenzim</b> (organik; vitaminler) = aktif <b>holoenzim</b>.</li><li>Tepkimeler zincir halinde ilerler (metabolik yol). Son ürün birikince ilk enzimi baskılar: <b>negatif geri bildirim</b>.</li></ul>
<p><b>Hızı etkileyenler:</b> su miktarı (kurutulmuş gıdada enzim yavaşlar), sıcaklık, pH, yüzey alanı (rendelenen elma hızlı sindirilir), aktivatör (artırır), inhibitör (azaltır), enzim ve substrat miktarı.</p>
${doygunluk}
<p>Substrat sınırlı ve sabitse, enzim artınca hız artar; substrat tükenince tepkime durur.</p>
<h3>E) Nükleik asitler</h3>
<p>Kalıtsal bilgiyi taşır, protein yapımını yönetir. Monomeri <b>nükleotit</b>:</p>
${nukleotit}
<p><b>Pürinler</b> (iki halka): adenin, guanin. <b>Pirimidinler</b> (tek halka): sitozin, timin, urasil. Nükleotitler <b>fosfodiester bağı</b> ile bağlanır (su çıkar). <b>Gen</b>, proteinin yapısını kodlayan kalıtsal birimdir.</p>
<table><tr><th></th><th>DNA</th><th>RNA</th></tr><tr><td>Şeker</td><td>deoksiriboz</td><td>riboz</td></tr><tr><td>Bazlar</td><td>A, T, G, C</td><td>A, U, G, C</td></tr><tr><td>İplik</td><td>çift sarmal</td><td>tek</td></tr><tr><td>Görev</td><td>bilgiyi saklar, aktarır</td><td>protein yapımında aracı</td></tr></table>
${dna}
<p>Çift sarmalda A=T, G=C sayıca eşittir; pürin toplamı pirimidin toplamına eşittir. A–T arasında 2, G–C arasında 3 hidrojen bağı vardır. <b>Örnek:</b> 100 nükleotitte 30 A varsa T=30, kalan 40'ın yarısı G=20, C=20; bağ sayısı 30×2 + 20×3 = 120.</p>
<h3>F) Vitaminler</h3>
<p>Düzenleyici organik maddelerdir. <b>Enerji vermez, sindirilmez</b>, yapıya katılmaktan çok tepkimelere yardım eder; az miktarda gerekir. Çoğu ısı, ışık, oksijen, asit ve bazdan bozulur.</p>
<table><tr><th>Vitamin</th><th>Çözünür</th><th>Bil</th></tr>
<tr><td>A</td><td>yağda</td><td>görme, cilt, bağışıklık; eksiği gece körlüğü</td></tr>
<tr><td>D</td><td>yağda</td><td>kalsiyum ve fosfor emilimi, kemik-diş; güneşle deride başlar, karaciğer ve böbrekte aktifleşir</td></tr>
<tr><td>E</td><td>yağda</td><td>antioksidan, hücre zarını korur</td></tr>
<tr><td>K</td><td>yağda</td><td>kanın pıhtılaşması, kemik; bağırsak bakterileri de üretir</td></tr>
<tr><td>B grubu</td><td>suda</td><td>enerji tepkimelerinde koenzim, alyuvar yapımı</td></tr>
<tr><td>C</td><td>suda</td><td>kolajen yapımı, savunma, antioksidan</td></tr></table>
${karistirma(["Depo: <b>nişasta</b> bitkide, <b>glikojen</b> hayvanda.", "<b>Lipitler polimer değildir.</b>", "<b>Koenzim</b> organik, inorganik yardımcıya genel adıyla <b>kofaktör</b> denir.", "DNA'da <b>T</b>, RNA'da <b>U</b>."])}`;

  A.b7 = `
${hatirla("Hangi molekül neydi?", "<b>Glikoz</b> ve <b>fruktoz</b> tek halkalı şekerlerdir. <b>Nişasta</b> bitkinin, <b>glikojen</b> hayvanın depo karbonhidratıdır. <b>Selüloz</b> bitki duvarıdır. <b>Protein</b> amino asitlerden oluşur. <b>Yağlar</b> lipittir.")}
<h3>Ayıraç nedir?</h3>
<p><b>Ayıraç (indikatör)</b>, aranan molekülle etkileşince <b>renk değiştiren</b> maddedir. Renk değişirse molekül var demektir. Gıda kalitesi (zeytinyağı saf mı?), ilaç, kozmetik ve atık su analizinde kullanılır.</p>
${testSonuc}
<h3>Tam tablo</h3>
<table><tr><th>Aranan</th><th>Ayıraç</th><th>Renk</th></tr>
<tr><td>Nişasta</td><td>İyot (Lugol)</td><td>mavi-mor</td></tr>
<tr><td>Glikojen</td><td>İyot (Lugol)</td><td>kahverengi-kırmızı</td></tr>
<tr><td>Selüloz</td><td>İyotlu çinko klorür</td><td>açık mavi veya yeşil</td></tr>
<tr><td>Glikoz, fruktoz</td><td>Benedict</td><td>kiremit kırmızısı</td></tr>
<tr><td>Glikoz, fruktoz</td><td>Fehling</td><td>kiremit kırmızısı / turuncu</td></tr>
<tr><td>Monosakkaritler</td><td>Barfoed</td><td>kırmızı</td></tr>
<tr><td>Amino asit</td><td>Ninhidrin</td><td>sarı veya mor</td></tr>
<tr><td>Protein</td><td>Biüret</td><td>açık mavi veya mor</td></tr>
<tr><td>Protein</td><td>Nitrik asit</td><td>sarı</td></tr>
<tr><td>Protein</td><td>Coomassie mavisi G-250</td><td>mavi</td></tr>
<tr><td>Yağ</td><td>Sudan III / IV</td><td>kırmızı veya turuncu</td></tr>
<tr><td>Yağ</td><td>Sudan kırmızısı</td><td>kırmızı</td></tr>
<tr><td>Doymamış yağ</td><td>Osmik asit</td><td>siyah / koyu kahve</td></tr></table>
<h3>Deney nasıl yapılır?</h3>
<p>1) Besinde ne olduğunu tahmin et (patates, süt, yumurta, fındık…). 2) Uygun ayıracı seç. 3) Damlat, rengi gözle. 4) Sonucu yaz. Eldiven, gözlük, önlük kullan; kimyasalları öğretmen gözetiminde kullan.</p>
<p>Renk değişmemesi "o ayıracın aradığı molekül saptanmadı" demektir, "hiçbir şey yok" demek değildir.</p>`;

  A.b8 = `
${hatirla("Enzim neydi?", "<b>Enzim</b>, tepkimeyi hızlandıran ve sonunda değişmeyen, çoğu protein yapılı moleküldür. Etki ettiği maddeye <b>substrat</b>, bağlandığı yere <b>aktif bölge</b> denir. <b>Aktivasyon enerjisi</b>ni düşürür.")}
${hatirla("Denatürasyon ve değişkenler", "Proteinin şeklinin bozulmasına <b>denatürasyon</b> denir. Deneyde değiştirdiğin <b>bağımsız</b>, ölçtüğün <b>bağımlı</b> değişkendir; gerisi sabit kalır.")}
<h3>Optimum ne demek?</h3>
<p>Her enzimin en hızlı çalıştığı bir sıcaklık ve pH vardır: <b>optimum değer</b>.</p>
<h3>Sıcaklık</h3>
${sicaklik}
<ul><li><b>Soğukta</b> moleküller yavaş hareket eder, enzimle substrat az buluşur. Enzim <b>bozulmaz</b>, yavaşlar. Isıtılınca tekrar çalışabilir. Buzlukta gıdanın geç bozulması bundandır.</li><li>Sıcaklık arttıkça optimuma kadar hız <b>artar</b>.</li><li>İnsandaki birçok enzimin optimumu <b>35-40 °C</b>. 40 °C üstünde yapı bozulmaya başlar; yüksek ateş bu yüzden tehlikelidir.</li></ul>
<p>Hamurun 30-35 °C'de bekletilmesi mayadaki enzimlerin iyi çalışması içindir.</p>
<h3>pH</h3>
<p><b>pH</b> bir ortamın asitliğini gösterir: 7 nötr, 7'den küçük asidik, büyük bazik.</p>
${ph}
<p>Hücre içindeki birçok enzim pH 6-8'de iyi çalışır. <b>Pepsin</b> midede asidik ortamda, <b>tripsin</b> ince bağırsakta bazik ortamda çalışır. Uç pH değerleri enzimin yapısını kalıcı bozabilir.</p>
<h3>Katalaz deneyi</h3>
<p>Hücrede zehirli <b>hidrojen peroksit</b> (H₂O₂) oluşur. <b>Katalaz</b> onu <b>su + oksijen</b>e ayırır. Kaynak olarak hamur mayası kullanılır.</p>
${kabarcik}
<table><tr><th></th><th>Sıcaklık deneyi</th><th>pH deneyi</th></tr><tr><td>Bağımsız</td><td>sıcaklık</td><td>pH</td></tr><tr><td>Bağımlı</td><td colspan="2">5 dakikada çıkan kabarcık sayısı</td></tr><tr><td>Sabit</td><td>maya, H₂O₂, pH, süre</td><td>maya, H₂O₂, sıcaklık, süre</td></tr></table>
<p><b>Güvenlik:</b> Derişik H₂O₂ güçlü bir ağartıcıdır; deney öğretmen gözetiminde, eldiven ve gözlükle yapılır.</p>
${karistirma(["<b>Soğuk</b> yavaşlatır, <b>aşırı sıcak</b> bozar.", "Her enzimin optimumu aynı değildir; bir enzimin sonucu hepsine genellenemez."])}`;

  const B = {
    b4: `<p>Canlıyı küçük bir <b>şehir</b> gibi düşün. Binaları hücreler. Elektriği ATP. Yeni bina yapmak anabolizma, eskisini yıkmak katabolizma, çöp kamyonu boşaltım, klima homeostazi, yangın alarmına koşmak uyarılara tepki, şehrin genişlemesi büyüme, yeni okul-hastane kurulup işlemeye başlaması gelişme.</p>`
  };

  (window.DERSLER || []).forEach(d => d.uniteler.forEach(u => u.konular.forEach(k => {
    if (A[k.id]) k.anlatim = A[k.id];
    if (B[k.id]) k.basit = B[k.id];
  })));
})();
