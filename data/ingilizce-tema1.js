// İngilizce 9 · Theme 1: School Life
// Konu sırası, dil bilgisi, işlevler ve kelime alanı MEB 9. sınıf İngilizce ders kitabı (s. 23-36) ve çalışma kitabına (s. 9-14) göredir.
// Açıklamalar, örnek cümleler ve sorular kitaplardan kopyalanmadan yeniden yazıldı.
// Not: uygulama kısa cevapları Türkçe küçük harfe çevirir (I → ı). Bu yüzden k() her cevabın düz küçük harfli biçimini de ekler.
(function () {
  const { sec, karis, tam, S, K, A, uret, hatirla, karistirma, ozet } = window.ORTAK;

  // ---- yardımcılar ----
  const tekil = d => [...new Set(d)];
  const varyant = liste => tekil(liste.flatMap(c => [c, c.toLowerCase()]));
  const q = (z, s, secenekler, cozum) => S(z, s, secenekler.split("|"), cozum);
  const k = (z, s, cevaplar, cozum) => K(z, s, varyant(cevaplar.split(";")), cozum);
  const sik = (z, s, dogru, yanlislar, cozum) => S(z, s, [dogru, ...karis(tekil(yanlislar).filter(x => x !== dogru)).slice(0, 3)], cozum);
  const tablo = (basliklar, satirlar) => `<table><tr>${basliklar.map(x => `<th>${x}</th>`).join("")}</tr>${satirlar.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
  const ornek = liste => `<ul>${liste.map(([en, tr]) => `<li><b>${en}</b> (${tr})</li>`).join("")}</ul>`;
  const bas = m => m.charAt(0).toUpperCase() + m.slice(1);
  const cumleIci = o => (o === "I" || /^(Ali|Zeynep|Elif|Kerem)/.test(o) ? o : o.charAt(0).toLowerCase() + o.slice(1));

  // ---- ortak bankalar ----
  // ozne, be, kısa cevap zamiri, zamirle be, çoğul mu
  const OZNE = [
    ["I", "am", "I", "am", false], ["He", "is", "he", "is", false], ["She", "is", "she", "is", false],
    ["We", "are", "we", "are", true], ["They", "are", "they", "are", true],
    ["Ali", "is", "he", "is", false], ["Zeynep", "is", "she", "is", false], ["My friend Elif", "is", "she", "is", false],
    ["Ali and Zeynep", "are", "they", "are", true], ["My classmates", "are", "they", "are", true], ["Kerem and I", "are", "we", "are", true]
  ];
  // [tekil yüklem, çoğul yüklem, Türkçesi]
  const YUKLEM = [
    ["a student", "students", "öğrenci"], ["from Türkiye", "from Türkiye", "Türkiye'den"], ["from Japan", "from Japan", "Japonya'dan"],
    ["at school", "at school", "okulda"], ["in the library", "in the library", "kütüphanede"], ["happy today", "happy today", "bugün mutlu"],
    ["ready for the trip", "ready for the trip", "geziye hazır"], ["a new student", "new students", "yeni öğrenci"],
    ["in the museum", "in the museum", "müzede"], ["interested in history", "interested in history", "tarihe ilgili"], ["a tourist", "tourists", "turist"]
  ];
  // [yalın fiil, -s'li, -ing'li, Türkçesi]
  const YETENEK = [
    ["swim", "swims", "swimming", "yüzmek"], ["speak English", "speaks English", "speaking English", "İngilizce konuşmak"],
    ["play chess", "plays chess", "playing chess", "satranç oynamak"], ["ride a bike", "rides a bike", "riding a bike", "bisiklete binmek"],
    ["cook pasta", "cooks pasta", "cooking pasta", "makarna pişirmek"], ["draw pictures", "draws pictures", "drawing pictures", "resim çizmek"],
    ["sing well", "sings well", "singing well", "güzel şarkı söylemek"], ["write poems", "writes poems", "writing poems", "şiir yazmak"],
    ["read Japanese", "reads Japanese", "reading Japanese", "Japonca okumak"], ["play the guitar", "plays the guitar", "playing the guitar", "gitar çalmak"],
    ["use a computer", "uses a computer", "using a computer", "bilgisayar kullanmak"], ["run fast", "runs fast", "running fast", "hızlı koşmak"],
    ["ski", "skis", "skiing", "kayak yapmak"], ["take good photos", "takes good photos", "taking good photos", "güzel fotoğraf çekmek"]
  ];
  // [ülke, Türkçesi, milliyet, dil, başkent, dil şıklarında kullanılmayacaklar]
  const ULKE = [
    ["Türkiye", "Türkiye", "Turkish", "Turkish", "Ankara"], ["Japan", "Japonya", "Japanese", "Japanese", "Tokyo"],
    ["Poland", "Polonya", "Polish", "Polish", "Warsaw"], ["Hungary", "Macaristan", "Hungarian", "Hungarian", "Budapest"],
    ["Bulgaria", "Bulgaristan", "Bulgarian", "Bulgarian", "Sofia"], ["Norway", "Norveç", "Norwegian", "Norwegian", "Oslo"],
    ["South Korea", "Güney Kore", "South Korean", "Korean", "Seoul"], ["Azerbaijan", "Azerbaycan", "Azerbaijani", "Azerbaijani", "Baku"],
    ["Uzbekistan", "Özbekistan", "Uzbek", "Uzbek", "Tashkent"], ["Turkmenistan", "Türkmenistan", "Turkmen", "Turkmen", "Ashgabat"],
    ["Kazakhstan", "Kazakistan", "Kazakh", "Kazakh", "Astana", ["Russian"]], ["Kyrgyzstan", "Kırgızistan", "Kyrgyz", "Kyrgyz", "Bishkek", ["Russian"]],
    ["Chile", "Şili", "Chilean", "Spanish", "Santiago"], ["Peru", "Peru", "Peruvian", "Spanish", "Lima"],
    ["Thailand", "Tayland", "Thai", "Thai", "Bangkok"], ["Germany", "Almanya", "German", "German", "Berlin"],
    ["France", "Fransa", "French", "French", "Paris"], ["Italy", "İtalya", "Italian", "Italian", "Rome"],
    ["Spain", "İspanya", "Spanish", "Spanish", "Madrid"], ["Mexico", "Meksika", "Mexican", "Spanish", "Mexico City"],
    ["China", "Çin", "Chinese", "Chinese", "Beijing"], ["Egypt", "Mısır", "Egyptian", "Arabic", "Cairo"],
    ["Greece", "Yunanistan", "Greek", "Greek", "Athens"], ["Russia", "Rusya", "Russian", "Russian", "Moscow"]
  ];
  // [yer, ülke]
  const YER = [
    ["Mount Fuji", "Japan"], ["Mount Nemrut", "Türkiye"], ["Yanar Dağ", "Azerbaijan"], ["Akershus Fortress", "Norway"],
    ["Buda Castle", "Hungary"], ["Osh Bazaar", "Kyrgyzstan"], ["Machu Picchu", "Peru"], ["the Amir Timur Museum", "Uzbekistan"],
    ["the Grand Palace in Bangkok", "Thailand"], ["Torres del Paine National Park", "Chile"], ["the Colosseum", "Italy"],
    ["the Eiffel Tower", "France"], ["the Great Wall", "China"], ["the Pyramids of Giza", "Egypt"], ["Wawel Castle", "Poland"], ["the ancient site of Nisa", "Turkmenistan"]
  ];
  // [İngilizce, Türkçe]
  const SOZCUK = [
    ["castle", "kale"], ["palace", "saray"], ["tower", "kule"], ["monument", "anıt"], ["ruins", "harabeler, kalıntılar"], ["art museum", "sanat müzesi"],
    ["square", "meydan"], ["baths", "hamam, kaplıca"], ["mountain", "dağ"], ["lake", "göl"], ["beach", "plaj, kumsal"], ["waterfall", "şelale"],
    ["desert", "çöl"], ["glacier", "buzul"], ["island", "ada"], ["bazaar", "çarşı, pazar"], ["journey", "uzun yolculuk"], ["sightseeing", "gezip görme"],
    ["boat ride", "tekne gezisi"], ["location", "konum"]
  ];

  // =====================================================================
  // i1 · to be: am / is / are
  // =====================================================================
  const i1 = {
    id: "i1", ad: "Tanışma ve “to be”: am / is / are", sayfa: "23-31",
    anlatim: `<p>Yeni bir okulda ilk iş kendini tanıtmaktır: adın, nereli olduğun, ne olduğun. İngilizcede bunun temeli <b>to be</b> fiilidir. Türkçedeki “-im, -sin, -dir” eklerinin işini yapar: <b>I am</b> a student. (Ben öğrenciyim.)</p>
<h3>1) Hangi özneye hangisi?</h3>
${tablo(["Özne", "to be", "Kısa hâli"], [["I (ben)", "am", "I'm"], ["he / she / it (o)", "is", "he's, she's, it's"], ["we / you / they", "are", "we're, you're, they're"]])}
<p>İsimlerde önce isme karşılık gelen zamiri düşün:</p>
${tablo(["İsim", "Zamir", "to be"], [["Ali, my father", "he", "is"], ["Elif, my sister", "she", "is"], ["the museum", "it", "is"], ["Ali and Elif", "they", "are"], ["my friend and I", "we", "are"], ["the students", "they", "are"]])}
<h3>2) Olumlu cümle</h3>
<p>Sıra: <b>özne + am/is/are + devamı</b></p>
${ornek([["I am a ninth grader.", "Dokuzuncu sınıf öğrencisiyim."], ["She is from Poland.", "O Polonyalı."], ["We are in the library.", "Kütüphanedeyiz."], ["The castle is very old.", "Kale çok eski."]])}
<h3>3) Olumsuz cümle</h3>
<p>to be'den sonra <b>not</b> gelir.</p>
${tablo(["Uzun", "Kısa"], [["I am not", "I'm not"], ["he is not", "he isn't"], ["they are not", "they aren't"]])}
${ornek([["I am not tired.", "Yorgun değilim."], ["He isn't at home.", "Evde değil."], ["They aren't from Spain.", "İspanyol değiller."]])}
<h3>4) Soru cümlesi</h3>
<p>to be <b>başa</b> geçer: <b>Am/Is/Are + özne + devamı?</b> Kısa cevapta aynı to be kullanılır.</p>
${tablo(["Soru", "Evet", "Hayır"], [["Are you new here?", "Yes, I am.", "No, I'm not."], ["Is she Korean?", "Yes, she is.", "No, she isn't."], ["Are they ready?", "Yes, they are.", "No, they aren't."]])}
<p>“Yes” cevabında kısaltma yapılmaz: <b>Yes, I am.</b> (“Yes, I'm.” yanlıştır.)</p>
<h3>5) Soru sözcükleri (Wh- questions)</h3>
<p>Sıra: <b>soru sözcüğü + to be + özne?</b></p>
${tablo(["Sözcük", "Sorduğu", "Örnek"], [["What", "ne", "What is your name?"], ["Where", "nerede, nereli", "Where are you from?"], ["Who", "kim", "Who is that girl?"], ["How old", "kaç yaşında", "How old are you?"], ["How", "nasıl", "How are you?"]])}
<h3>6) Kimin? (my, your, his, her…)</h3>
${tablo(["Özne", "İyelik", "Örnek"], [["I", "my", "my name"], ["you", "your", "your class"], ["he", "his", "his city"], ["she", "her", "her country"], ["we", "our", "our school"], ["they", "their", "their teacher"]])}
<h3>7) Okulda tanışma kalıpları</h3>
${ornek([["Hello! / Hi! / Hi there!", "Merhaba! / Selam!"], ["Let me introduce myself.", "Kendimi tanıtayım."], ["This is Deniz from Türkiye.", "Bu, Türkiye'den Deniz."], ["Nice to meet you.", "Tanıştığıma memnun oldum."], ["Nice to meet you, too.", "Ben de memnun oldum."], ["I like it here!", "Burayı sevdim!"], ["Let's grab our trays!", "Hadi tepsilerimizi alalım! (yemekhanede)"], ["Let's chat about school.", "Hadi okul hakkında sohbet edelim."]])}
<p><b>Kısa bir diyalog:</b><br>Mina: Hi there! I'm Mina. I'm new here.<br>Can: Hello, Mina. I'm Can. Nice to meet you. Where are you from?<br>Mina: I'm from Hungary. Are you from İstanbul?<br>Can: No, I'm not. I'm from İzmir.</p>
${karistirma(["<b>I</b> ile yalnız <b>am</b> gelir: I am (I is / I are yanlış).", "“Ali and I” iki kişidir: Ali and I <b>are</b>.", "Yaş söylerken <b>have</b> değil <b>be</b>: I <b>am</b> fifteen. (I have fifteen yanlış.)", "<b>it's</b> = it is; <b>its</b> = onun. <b>you're</b> = you are; <b>your</b> = senin. <b>they're</b> = they are; <b>their</b> = onların.", "<b>He's</b> is from… yazma; He's zaten “He is” demek."])}
${hatirla("Zamirler", "I = ben, you = sen/siz, he = o (erkek), she = o (kadın), it = o (nesne, hayvan, yer), we = biz, they = onlar.")}
${ozet(["I am · he/she/it is · you/we/they are", "Olumsuz: to be + not", "Soru: to be başa", "Kısa cevap: Yes, she is. / No, she isn't."])}`,
    basit: `<p>to be bir <b>eşittir (=)</b> işareti gibidir: I = student → I <b>am</b> a student.</p><p>Üç anahtar var: <b>I</b> için <b>am</b>, <b>tek</b> kişi/şey için <b>is</b>, <b>çok</b> olanlar ve <b>you</b> için <b>are</b>.</p><p>Soru soracaksan anahtarı başa al: You are ready. → <b>Are</b> you ready? Hayır diyeceksen <b>not</b> ekle: I am <b>not</b> ready.</p>`,
    maddeler: ["am, is, are'ın hangi öznelerle geldiğini söyledim", "Olumsuz cümlenin not ile yapıldığını örnekle anlattım", "Soruda to be'nin başa geçtiğini gösterdim", "Kısa cevabı örneklendirdim", "Kendimi İngilizce tanıtan en az iki cümle kurdum"],
    sorular: [
      q(1, "I ___ a ninth grade student.", "am|is|are|be", "I öznesiyle am kullanılır."),
      q(1, "Sofia ___ from Bulgaria.", "is|are|am|be", "Sofia = she, bu yüzden is."),
      q(1, "We ___ in the school garden.", "are|is|am|be", "We ile are kullanılır."),
      q(1, "“I am” ifadesinin kısa hâli hangisidir?", "I'm|I's|Im'|I're", "I am → I'm."),
      q(1, "Yeni tanıştığın birine “Tanıştığıma memnun oldum” nasıl dersin?", "Nice to meet you.|See you later.|How old are you?|Let's grab our trays!", "Nice to meet you: tanıştığıma memnun oldum."),
      q(1, "___ is your name? — My name is Ece.", "What|Where|Who|How old", "İsim sorarken What kullanılır."),
      q(1, "___ are you from? — I'm from Peru.", "Where|What|Who|How old", "Nereli olduğunu Where ile sorarız."),
      k(1, "Boşluğu doldur (am / is / are): My teachers ___ very kind.", "are", "My teachers = they → are."),
      k(1, "Boşluğu doldur (am / is / are): This palace ___ great!", "is", "This palace tekildir (it) → is."),
      q(2, "Kerem and I ___ classmates.", "are|is|am|be", "Kerem and I = we → are."),
      q(2, "Hangi cümle doğrudur?", "He isn't from Japan.|He aren't from Japan.|He not is from Japan.|He amn't from Japan.", "he ile is kullanılır: is not = isn't."),
      q(2, "“You are a new student.” cümlesinin soru hâli hangisidir?", "Are you a new student?|You are a new student?|Is you a new student?|Do you are a new student?", "Soruda are başa geçer."),
      q(2, "Are they Turkish? — Yes, ___.", "they are|they're|we are|they is", "Olumlu kısa cevapta kısaltma yapılmaz."),
      q(2, "Is your brother at school? — No, ___.", "he isn't|she isn't|he aren't|he doesn't", "brother = he; soru is ile, cevap da is ile."),
      q(2, "___ old is your friend? — She is fifteen.", "How|What|Where|Who", "Yaş: How old."),
      q(2, "This is Alina. ___ is from Poland.", "She|He|They|It", "Alina bir kız adıdır: She."),
      q(2, "Min-su is a student. ___ city is Seoul. (Min-su: he)", "His|He|He's|Him", "“onun şehri” → his city."),
      k(2, "“He is not” ifadesinin kısa hâlini yaz (isn't ile).", "he isn't;he's not", "He is not → he isn't (ya da he's not)."),
      q(2, "Kendini tanıtmaya başlarken hangisini söylersin?", "Let me introduce myself.|I call it a day.|Nice to see you again.|Where is the information desk?", "Let me introduce myself: kendimi tanıtayım."),
      q(2, "“Bu, Türkiye'den Yasemin.” cümlesinin karşılığı hangisidir?", "This is Yasemin from Türkiye.|I am Yasemin from Türkiye.|Is this Yasemin from Türkiye?|She has Yasemin from Türkiye.", "Birini tanıtırken This is… denir."),
      q(3, "Hangi cümlede hata vardır?", "My friends is from Chile.|My friend is from Chile.|My friends are from Chile.|I am from Chile.", "friends çoğuldur: are olmalı."),
      q(3, "___ school is very big. We love it.", "Our|We|We're|Us", "“bizim okulumuz” → our school."),
      q(3, "Who ___ those students? — They're exchange students.", "are|is|am|be", "those students çoğuldur → are."),
      q(3, "Hangi soru doğru dizilmiştir?", "Where is the information desk?|Where the information desk is?|Is where the information desk?|The information desk where is?", "Soru sözcüğü + to be + özne."),
      k(3, "Sözcükleri sıraya koyup soruyu yaz: from / are / where / you", "Where are you from?", "Where + are + you + from?"),
      k(3, "Cümleyi olumsuz yap (kısaltma kullanabilirsin): They are tired.", "They are not tired.;They aren't tired.;They're not tired.", "are'dan sonra not gelir."),
      q(3, "“The museum ___ open today, so we ___ very happy.”", "is / are|are / is|is / am|am / are", "The museum tekil → is; we → are.")
    ],
    acik: [
      A("Okuluna yeni gelen bir değişim öğrencisine kendini İngilizce tanıt (en az 5 cümle).", ["Selamlama kullandım (Hi / Hello)", "Adımı I am / My name is ile söyledim", "Nereli olduğumu I'm from ile söyledim", "Yaşımı to be ile söyledim", "Cümleler büyük harfle başlayıp noktayla bitiyor"]),
      A("İki yeni öğrencinin tanıştığı kısa bir İngilizce diyalog yaz (en az 6 satır).", ["Karşılıklı selamlaşma var", "Where are you from? gibi bir Wh- sorusu var", "Are you…? ile bir evet/hayır sorusu ve kısa cevabı var", "Nice to meet you kullandım", "am/is/are öznelerle uyumlu"]),
      A("En yakın arkadaşını İngilizce anlat: 3 olumlu, 2 olumsuz cümle yaz.", ["he / she doğru kullanıldı", "Üç olumlu cümlede is var", "İki olumsuz cümlede isn't / is not var", "His / her en az bir kez doğru kullanıldı"])
    ],
    uret: n => uret("i1", [
      () => { const o = sec(OZNE), y = sec(YUKLEM), yk = y[o[4] ? 1 : 0]; return S(1, `Boşluğa ne gelir? “${o[0]} ___ ${yk}.”`, [o[1], ...["am", "is", "are", "be"].filter(x => x !== o[1])], `${o[0]} öznesiyle ${o[1]} kullanılır. (${y[2]})`); },
      () => { const o = sec(OZNE), y = sec(YUKLEM), yk = y[o[4] ? 1 : 0], be = o[1], diger = be === "are" ? "is" : "are";
        return sik(2, `“${o[0]} ${be} ${yk}.” cümlesinin olumsuzu hangisidir?`, `${o[0]} ${be} not ${yk}.`, [`${o[0]} not ${be} ${yk}.`, `${o[0]} ${diger} not ${yk}.`, `${o[0]} don't ${be} ${yk}.`, `${o[0]} no ${be} ${yk}.`], `Olumsuz: ${be} + not.`); },
      () => { const o = sec(OZNE.filter(x => x[0] !== "I" && x[0] !== "Kerem and I")), y = sec(YUKLEM), yk = y[o[4] ? 1 : 0], be = o[1], B = bas(be), ozn = cumleIci(o[0]), diger = bas(be === "are" ? "is" : "are");
        return sik(2, `“${o[0]} ${be} ${yk}.” cümlesinin soru hâli hangisidir?`, `${B} ${ozn} ${yk}?`, [`${o[0]} ${be} ${yk}?`, `${diger} ${ozn} ${yk}?`, `Do ${ozn} ${be} ${yk}?`, `${B} ${yk} ${ozn}?`], `Soruda ${be} başa geçer.`); },
      () => { const o = sec(OZNE.filter(x => !["I", "We", "Kerem and I"].includes(x[0]))), y = sec(YUKLEM), yk = y[o[4] ? 1 : 0], evet = tam(0, 1), z = o[2], B = bas(o[1]);
        const dogru = evet ? `Yes, ${z} ${o[3]}.` : `No, ${z} ${o[3]}n't.`;
        const baskaZamir = z === "they" ? "he" : "they", baskaBe = o[3] === "are" ? "is" : "are";
        return sik(2, `“${B} ${cumleIci(o[0])} ${yk}?” sorusuna ${evet ? "OLUMLU" : "OLUMSUZ"} kısa cevap hangisidir?`, dogru, evet ? [`Yes, ${z} ${baskaBe}.`, `Yes, ${baskaZamir} ${baskaZamir === "he" ? "is" : "are"}.`, `Yes, ${z} do.`, `Yes, ${z} be.`] : [`No, ${z} ${baskaBe}n't.`, `No, ${baskaZamir} ${baskaZamir === "he" ? "isn't" : "aren't"}.`, `No, ${z} don't.`, `No, ${z} not.`], `Özne zamiri ${z}; soru ${o[1]} ile sorulduğu için cevap da ${o[1]} ile verilir.`); },
      () => { const o = sec(OZNE), y = sec(YUKLEM), yk = y[o[4] ? 1 : 0], c = `${o[0]} ${o[1]} ${yk}`;
        return K(3, `Sözcükleri sıraya koyup olumlu cümleyi yaz: ${karis([o[0], o[1], yk]).join(" / ")}`, varyant([c + "."]), `Sıra: özne + to be + devamı → ${c}.`); }
    ], n),
    kartlar: [["Merhaba! (samimi, “oradaki” anlamlı kalıp)", "Hi there!"], ["Kendimi tanıtayım.", "Let me introduce myself."], ["Tanıştığıma memnun oldum.", "Nice to meet you."], ["Nerelisin?", "Where are you from?"], ["Adın ne?", "What is your name?"], ["Kaç yaşındasın?", "How old are you?"], ["Nasılsın?", "How are you?"], ["Burayı sevdim!", "I like it here!"], ["Hadi tepsilerimizi alalım!", "Let's grab our trays!"], ["classmate", "sınıf arkadaşı"], ["exchange student", "değişim öğrencisi"], ["information desk", "danışma masası"], ["student", "öğrenci"], ["welcome", "hoş geldin"], ["our", "bizim"], ["their", "onların"], ["his", "onun (erkek)"], ["her", "onun (kadın)"], ["I am → kısa hâli", "I'm"], ["is not → kısa hâli", "isn't"], ["are not → kısa hâli", "aren't"], ["Ali and I yerine hangi zamir?", "we"]]
  };

  // =====================================================================
  // i2 · Ülkeler, milliyetler, diller, başkentler
  // =====================================================================
  const ulkeSatiri = adlar => adlar.map(a => ULKE.find(u => u[0] === a)).map(u => [u[0], u[2] === u[3] ? u[2] : `${u[2]}<br><span class="soluk">dil: ${u[3]}</span>`, u[4]]);
  const i2 = {
    id: "i2", ad: "Ülkeler, Milliyetler, Diller, Başkentler", sayfa: "24-30",
    anlatim: `<p>Uluslararası bir okulda ilk sorular: <b>Where are you from?</b> (Nerelisin?) ve <b>What languages can you speak?</b> (Hangi dilleri konuşabiliyorsun?) Bunun için dört sözcük grubunu ayırmalısın: <b>ülke, milliyet, dil, başkent</b>.</p>
<h3>1) Kalıplar</h3>
${tablo(["Ne söylüyorsun?", "Kalıp"], [["Ülke", "I'm from <b>Japan</b>."], ["Milliyet", "I'm <b>Japanese</b>."], ["Dil", "I speak <b>Japanese</b>."], ["Başkent", "The capital of Japan is <b>Tokyo</b>."]])}
<p><b>from</b> ülkeyle gelir: I'm from Japan. (“I'm from Japanese” yanlış.) Milliyet tek başına ya da bir isimden önce gelir: She is Polish. / She is <b>a</b> Polish student.</p>
<p>Tablolarda tek sözcük yazıyorsa hem milliyet hem dil adıdır; dil farklıysa altında ayrıca belirtilir.</p>
<h3>2) Türk dünyası</h3>
${tablo(["Ülke", "Milliyet / Dil", "Başkent"], ulkeSatiri(["Türkiye", "Azerbaijan", "Uzbekistan", "Turkmenistan", "Kazakhstan", "Kyrgyzstan"]))}
<p>Ayrıca: the Turkish Republic of Northern Cyprus (KKTC) → <b>Turkish Cypriot</b> (Kıbrıslı Türk), dil Turkish, başkent <b>Lefkoşa</b>.</p>
<h3>3) Avrupa</h3>
${tablo(["Ülke", "Milliyet / Dil", "Başkent"], ulkeSatiri(["Poland", "Hungary", "Bulgaria", "Norway", "Germany", "France", "Italy", "Spain", "Greece"]))}
<h3>4) Asya, Amerika, Afrika</h3>
${tablo(["Ülke", "Milliyet / Dil", "Başkent"], ulkeSatiri(["Japan", "South Korea", "China", "Thailand", "Mexico", "Chile", "Peru", "Egypt"]))}
<h3>5) Milliyet ekleri (ezberi kolaylaştırır)</h3>
${tablo(["Ek", "Örnek"], [["-ish", "Turkish, Polish, Spanish"], ["-(i)an", "Hungarian, Norwegian, Italian"], ["-ese", "Japanese, Chinese"], ["-i", "Azerbaijani"], ["kurala uymayan", "French, Greek, Thai, Uzbek, Kazakh"]])}
<h3>6) Büyük harf kuralı</h3>
<p>Ülke, milliyet, dil ve şehir adları İngilizcede <b>her zaman büyük harfle</b> başlar: <b>English, Turkish, Ankara</b>.</p>
<h3>7) Soru ve cevaplar</h3>
${ornek([["Where are you from? — I'm from Norway.", "Nerelisin? — Norveç'ten."], ["What is your nationality? — I'm Norwegian.", "Milliyetin ne? — Norveçliyim."], ["What languages can you speak? — Norwegian and English.", "Hangi dilleri konuşabiliyorsun?"], ["What is your native language? — My native language is Turkish.", "Ana dilin ne?"], ["What is the capital of Hungary? — It's Budapest.", "Macaristan'ın başkenti ne?"]])}
<h3>8) Telaffuz notu</h3>
<ul><li>Bazı sözcüklerde <b>b</b> okunmaz (silent b): climb, comb, lamb.</li><li><b>c</b> harfi e, i, y önünde “s” (city, cinema), çoğu başka yerde “k” (capital, castle) okunur.</li><li><b>a</b> harfi farklı okunabilir: start, parent, travel, famous. Dinleyerek çalış.</li></ul>
${karistirma(["<b>Polish</b> = Leh, Lehçe (Poland). <b>police</b> = polis.", "Korece: <b>Korean</b>. Güney Koreli: <b>South Korean</b>.", "Meksika, Şili, Peru ve İspanya'da yaygın dil <b>Spanish</b>'tir; milliyetler ise farklıdır: Mexican, Chilean, Peruvian, Spanish.", "Türkiye'nin başkenti İstanbul değil <b>Ankara</b>'dır."])}
${hatirla("to be", "I am from… / He is from… / They are from… Soru: Where is she from?")}
${ozet(["from + ülke", "to be + milliyet", "speak + dil", "the capital of + ülke + is + şehir", "Hepsi büyük harfle başlar"])}`,
    basit: `<p>Bir kimlik kartı düşün: <b>Ülke</b> (Japan) → <b>Kişi</b> (Japanese) → <b>Konuştuğu</b> (Japanese) → <b>Başkent</b> (Tokyo).</p><p>“from” deyince ülke söyle: from Japan. “from” demiyorsan milliyet söyle: I'm Japanese.</p>`,
    maddeler: ["Ülke ile milliyet farkını örnekle anlattım", "from'un ülke adıyla kullanıldığını söyledim", "En az beş ülkenin milliyet ve dilini söyledim", "En az üç ülkenin başkentini söyledim", "Bu adların büyük harfle yazıldığını söyledim"],
    sorular: [
      q(1, "I'm from Japan. I'm ___.", "Japanese|Japan|Japanian|Japanish", "Japan → Japanese."),
      q(1, "Ivan is from Bulgaria. He is ___.", "Bulgarian|Bulgaria|Bulgarish|Bulgarese", "Bulgaria → Bulgarian."),
      q(1, "What is the capital of Poland?", "Warsaw|Budapest|Sofia|Oslo", "Polonya'nın başkenti Warsaw (Varşova)."),
      q(1, "What is the capital of Azerbaijan?", "Baku|Tashkent|Astana|Bishkek", "Azerbaycan'ın başkenti Baku."),
      q(1, "In Chile, people mostly speak ___.", "Spanish|Chilean|Portuguese|French", "Şili'de resmî dil İspanyolcadır."),
      k(1, "Ülke adını İngilizce yaz: Macaristan", "Hungary", "Macaristan = Hungary."),
      k(1, "Milliyeti yaz: She is from Norway. She is ___.", "Norwegian", "Norway → Norwegian."),
      q(1, "Hangisi bir DİL ya da MİLLİYET adı değil, ÜLKE adıdır?", "Thailand|Thai|Greek|French", "Thailand ülkedir; Thai milliyet ve dildir."),
      q(2, "Hangi cümle doğrudur?", "Odett is from Hungary.|Odett is from Hungarian.|Odett from is Hungary.|Odett is Hungary.", "from + ülke."),
      q(2, "Hangi cümlede büyük harfler doğru yazılmıştır?", "She speaks English and Turkish.|she speaks english and turkish.|She speaks english and Turkish.|She speaks English and turkish.", "Dil adları ve cümle başı büyük harfle yazılır."),
      q(2, "What is your nationality? — ___", "I'm Mexican.|I'm from Mexico City.|I speak two languages.|I'm fifteen.", "Milliyet sorusuna milliyetle cevap verilir."),
      q(2, "Tomiris is from Kazakhstan. She is ___.", "Kazakh|Kazakhstan|Kazakhish|Kazakhese", "Kazakhstan → Kazakh."),
      q(2, "Isabel lives in Lima. Lima is the capital of ___.", "Peru|Chile|Mexico|Spain", "Lima, Peru'nun başkentidir."),
      q(2, "In Uzbekistan, the capital city is ___.", "Tashkent|Ashgabat|Bishkek|Baku", "Özbekistan: Tashkent (Taşkent)."),
      q(2, "In Ashgabat, people speak ___.", "Turkmen|Uzbek|Kyrgyz|Kazakh", "Ashgabat, Turkmenistan'ın başkentidir: Turkmen."),
      q(2, "“Ana dil” ne demektir?", "native language|official holiday|capital city|national day", "native language: ilk öğrenilen dil."),
      k(2, "Başkenti İngilizce yazılışıyla yaz: the capital of Türkiye", "Ankara", "Türkiye'nin başkenti Ankara."),
      k(2, "Milliyeti yaz: Kenji is from China. He is ___.", "Chinese", "China → Chinese."),
      k(2, "Dili yaz: People in South Korea speak ___.", "Korean", "Dilin adı Korean'dır."),
      q(2, "“South Korea” için milliyet hangisidir?", "South Korean|Korea|South Koreish|South Koreese", "South Korea → South Korean."),
      q(3, "Hangi eşleştirme YANLIŞTIR?", "Greece – Greekish|France – French|Italy – Italian|Spain – Spanish", "Greece'in milliyeti Greek'tir."),
      q(3, "Luca is Italian. ___", "He is from Italy.|He is from Italian.|He speaks Italy.|He is an Italy.", "Italian milliyet, Italy ülke."),
      q(3, "Hangi grup yalnızca başkentlerden oluşur?", "Oslo – Sofia – Seoul|Oslo – İstanbul – Seoul|Sofia – Barcelona – Rome|Tokyo – Kyoto – Paris", "İstanbul, Barcelona ve Kyoto başkent değildir."),
      q(3, "“c” harfinin “s” okunduğu sözcük hangisidir?", "city|castle|capital|country", "c, i'nin önünde “s” okunur."),
      q(3, "Hangisinde “b” okunmaz?", "climb|Bulgaria|Baku|bazaar", "climb sözcüğündeki b sessizdir."),
      k(3, "Sözcükleri sıraya koy: of / capital / is / the / what / Norway", "What is the capital of Norway?", "What is + the capital of + ülke?"),
      q(3, "Mehmet is from Türkiye. He speaks Turkish and German. Which is correct?", "He is Turkish and he can speak German.|He is German.|He is from Turkish.|He can't speak Turkish.", "Türkiye'den olduğu için Turkish; Almanca da konuşuyor.")
    ],
    acik: [
      A("Seçtiğin bir ülkeden gelen hayalî bir öğrenciyi İngilizce tanıt (ad, ülke, milliyet, dil, başkent).", ["from + ülke doğru", "Milliyet doğru yazıldı", "Dil cümlesi kurdum", "The capital of … is … cümlesi var", "Ülke, milliyet, dil adları büyük harfle"]),
      A("Kendi ülkenle başka bir ülkeyi tanıtan 6 cümle yaz.", ["Her ülke için başkent söyledim", "Her ülke için dil söyledim", "Her ülke için milliyet söyledim", "am/is/are doğru kullanıldı"]),
      A("Bir değişim öğrencisiyle ülke ve diller hakkında soru-cevap diyaloğu yaz.", ["Where are you from? sorusu var", "Nationality ya da language sorusu var", "Başkent sorusu var", "Cevaplar sorularla uyumlu"])
    ],
    uret: n => uret("i2", [
      () => { const u = sec(ULKE); return sik(1, `Someone from ${u[0]} is ___.`, u[2], [...ULKE.map(x => x[2]), u[0] + "ish", u[0] + "ian"].filter(x => x !== u[2] && !/^(Azerbaijan|.*stan)ian$/.test(x)), `${u[0]} (${u[1]}) → ${u[2]}.`); },
      () => { const u = sec(ULKE); return sik(2, `What is the capital of ${u[0]}?`, u[4], ULKE.map(x => x[4]), `${u[1]} ülkesinin başkenti: ${u[4]}.`); },
      () => { const u = sec(ULKE); return sik(1, `Which language do most people speak in ${u[0]}?`, u[3], ULKE.map(x => x[3]).filter(x => !(u[5] || []).includes(x)), `${u[1]}: ${u[3]}.`); },
      () => { const u = sec(ULKE), [ad, zamir] = sec([["Deniz", "They are"], ["The new student", "The new student is"], ["My friend", "My friend is"]]); const c = `${zamir} from ${u[0]}`;
        return sik(2, `“${u[1]}” ülkesinden gelen biri için doğru cümle hangisidir? (Özne: ${ad === "Deniz" ? "they" : ad})`, `${c}.`, [`${zamir} from ${u[2]} country.`, `${zamir} ${u[0]}.`, `${zamir.replace(/ (is|are)$/, "")} from ${u[0]}.`, `${zamir} from the ${u[2]}.`], `from + ülke adı; to be unutulmaz.`); },
      () => { const u = sec(ULKE); return K(2, `“${u[1]}” ülkesinin İngilizce adı nedir?`, varyant(u[0] === "Türkiye" ? ["Türkiye", "Turkiye", "Turkey"] : [u[0]]), `${u[1]} = ${u[0]}.`); }
    ], n),
    kartlar: [["Poland (milliyet)", "Polish"], ["Hungary (milliyet)", "Hungarian"], ["Norway (milliyet)", "Norwegian"], ["Azerbaijan (milliyet)", "Azerbaijani"], ["Peru (milliyet)", "Peruvian"], ["Thailand (milliyet)", "Thai"], ["France (milliyet)", "French"], ["Greece (milliyet)", "Greek"], ["China (milliyet)", "Chinese"], ["Japan'ın başkenti", "Tokyo"], ["South Korea'nın başkenti", "Seoul"], ["Bulgaria'nın başkenti", "Sofia"], ["Norway'in başkenti", "Oslo"], ["Hungary'nin başkenti", "Budapest"], ["Kyrgyzstan'ın başkenti", "Bishkek"], ["Kazakhstan'ın başkenti", "Astana"], ["Turkmenistan'ın başkenti", "Ashgabat"], ["nationality", "milliyet"], ["language", "dil"], ["capital", "başkent"], ["country", "ülke"], ["native language", "ana dil"], ["official language", "resmî dil"]]
  };

  // =====================================================================
  // i3 · can: yetenek ve dil becerisi
  // =====================================================================
  const CANOZNE = [["I", "I"], ["You", "you"], ["He", "he"], ["She", "she"], ["We", "we"], ["They", "they"], ["Ali", "he"], ["Zeynep", "she"], ["My friends", "they"], ["My cousin Elif", "she"], ["Ali and Zeynep", "they"]];
  const i3 = {
    id: "i3", ad: "Yetenek: can / can't", sayfa: "30-31",
    anlatim: `<p><b>can</b>, bir şeyi yapma <b>yeteneğini</b> anlatır: “-ebilmek”. I <b>can</b> swim. (Yüzebilirim.)</p>
<h3>1) Kural: can + fiilin yalın hâli</h3>
<p>can bütün öznelerde <b>aynıdır</b>. Arkasından gelen fiil <b>-s, -ing almaz</b>, <b>to</b> da almaz.</p>
${tablo(["Özne", "can", "Fiil"], [["I / You", "can", "swim."], ["He / She / It", "can", "swim."], ["We / They", "can", "swim."]])}
${tablo(["✅ Doğru", "❌ Yanlış"], [["She can draw.", "She cans draw."], ["He can cook.", "He can cooks."], ["I can ski.", "I can to ski."], ["We can sing.", "We can singing."]])}
<h3>2) Olumsuz</h3>
<p><b>can't</b> = <b>cannot</b> (bitişik yazılır): yapamamak.</p>
${ornek([["I can't play the violin.", "Keman çalamam."], ["My brother cannot cook.", "Kardeşim yemek yapamaz."]])}
<h3>3) Soru ve kısa cevap</h3>
<p><b>Can + özne + fiil?</b> (do / does kullanılmaz.)</p>
${tablo(["Soru", "Evet", "Hayır"], [["Can you dance?", "Yes, I can.", "No, I can't."], ["Can she drive?", "Yes, she can.", "No, she can't."], ["Can they ski?", "Yes, they can.", "No, they can't."]])}
<p>Soru sözcüğüyle: <b>What can you do?</b> (Neler yapabilirsin?) · <b>What languages can you speak?</b> (Hangi dilleri konuşabilirsin?) · <b>Who can play chess?</b> (Kim satranç oynayabilir?)</p>
<h3>4) Dil becerisi anlatmak</h3>
${tablo(["İfade", "Anlamı"], [["very well", "çok iyi"], ["fluently", "akıcı biçimde"], ["quite well", "oldukça iyi"], ["a little", "biraz"], ["not … at all", "hiç"]])}
<p>Bu sözcükler genellikle <b>cümlenin sonunda</b> gelir:</p>
${ornek([["I can speak English very well.", "İngilizceyi çok iyi konuşabilirim."], ["She can speak German fluently.", "Almancayı akıcı konuşur."], ["He can understand French a little.", "Fransızcayı biraz anlayabilir."], ["I can't speak Korean at all.", "Hiç Korece konuşamam."]])}
<h3>5) Dört dil becerisi</h3>
<p><b>speak</b> (konuşmak), <b>understand</b> (anlamak), <b>read</b> (okumak), <b>write</b> (yazmak).</p>
${ornek([["I can read Japanese, but I can't write it.", "Japonca okuyabilirim ama yazamam."], ["Can you understand this word?", "Bu sözcüğü anlayabiliyor musun?"]])}
<p><b>and</b> (ve) iki yeteneği birleştirir; <b>but</b> (ama) zıtlığı gösterir: I can swim, <b>but</b> I can't dive. <b>or</b> olumsuz cümlede “ne … ne” anlamı verir: I can't ski <b>or</b> skate.</p>
${karistirma(["<b>He can speaks</b> ❌ → He can speak ✅ (can'den sonra -s yok).", "<b>Do you can…?</b> ❌ → <b>Can you…?</b> ✅", "<b>can't</b> (yapamam) ile <b>can</b> kulağa benzer; yazarken 't'yi unutma.", "“İngilizce biliyorum” için <b>I can speak English</b> de."])}
${hatirla("to be ile fark", "to be kim/nasıl olduğunu söyler (I am a student). can ne yapabildiğini söyler (I can draw).")}
${ozet(["can + yalın fiil (her öznede aynı)", "Olumsuz: can't / cannot", "Soru: Can + özne + fiil?", "Kısa cevap: Yes, he can. / No, he can't.", "Derece: very well, fluently, a little"])}`,
    basit: `<p>can'i fiilin önüne takılan bir <b>güç düğmesi</b> gibi düşün: swim (yüzmek) → <b>can</b> swim (yüzebilmek).</p><p>Düğme kimde olursa olsun değişmez: I can, she can, they can. Kapatmak için <b>can't</b>. Sormak için başa al: <b>Can</b> you swim?</p>`,
    maddeler: ["can'den sonra fiilin yalın geldiğini söyledim", "can'in özneye göre değişmediğini örnekle gösterdim", "can't ve cannot'ı anlattım", "Soru ve kısa cevap kurdum", "Dil becerimi very well / a little ile anlattım"],
    sorular: [
      q(1, "I ___ swim. I love the sea.", "can|cans|am can|can to", "Yetenek: can + yalın fiil."),
      q(1, "She can ___ the piano.", "play|plays|playing|to play", "can'den sonra fiil yalın gelir."),
      q(1, "“cannot” ifadesinin kısa hâli hangisidir?", "can't|cann't|ca'nt|can'not", "cannot → can't."),
      q(1, "Can you cook? — Yes, ___.", "I can|I do|I am|you can", "Soru can ile, cevap da can ile; “you” sorusuna “I” ile cevap verilir."),
      q(1, "Can he ski? — No, ___.", "he can't|he isn't|he doesn't|she can't", "Özne he, yardımcı can."),
      k(1, "Boşluğu doldur: Fish ___ swim, but they can't walk.", "can", "Balıklar yüzebilir: can."),
      k(1, "Olumsuzu yaz (yapamam): I ___ drive. I am fourteen.", "can't;cannot;can not", "14 yaşında araba süremez: can't."),
      q(1, "“Akıcı biçimde” hangisidir?", "fluently|a little|at all|quite", "fluently: akıcı."),
      q(2, "Hangi cümle doğrudur?", "Ivan can speak three languages.|Ivan cans speak three languages.|Ivan can speaks three languages.|Ivan can to speak three languages.", "can değişmez; fiil yalın."),
      q(2, "Hangi soru doğrudur?", "Can your sister draw?|Does your sister can draw?|Can your sister draws?|Your sister can draw what?", "Can + özne + yalın fiil."),
      q(2, "What languages ___ you speak?", "can|are|is|am", "What languages can you speak?"),
      q(2, "I can read Korean, ___ I can't speak it.", "but|and|or|so", "Zıtlık: but."),
      q(2, "Min-su can speak Korean ___. It is his native language.", "very well|a little|at all|not", "Ana dilini çok iyi konuşur."),
      q(2, "I can't understand Polish ___. Not even one word!", "at all|very well|fluently|a lot of", "not … at all: hiç."),
      q(2, "Ali and Zeynep can ___ chess.", "play|plays|playing|to playing", "can + play."),
      q(2, "“Neler yapabilirsin?” hangisidir?", "What can you do?|What do you can?|What are you do?|Can what you do?", "What + can + you + do?"),
      k(2, "“She can sing.” cümlesini soru yap.", "Can she sing?", "can başa geçer."),
      k(2, "“He can ride a horse.” cümlesini olumsuz yap.", "He can't ride a horse.;He cannot ride a horse.;He can not ride a horse.", "can → can't."),
      q(2, "Chinese people ___ eat comfortably with chopsticks. (yetenek)", "can|can't to|cans|are can", "Yapabildikleri bir beceri: can."),
      q(2, "A baby ___ read a newspaper.", "can't|can|cans|isn't", "Bebek gazete okuyamaz: can't."),
      q(3, "Hangi cümlede hata vardır?", "My uncle can plays the guitar.|My uncle can play the guitar.|My uncle can't play the guitar.|Can my uncle play the guitar?", "can'den sonra plays olmaz."),
      q(3, "Who can speak French? — Sara ___.", "can|is|does|speak can", "Who can…? sorusuna “Sara can.” denir."),
      q(3, "Hangi cümle “Japonca konuşabilirim ama yazamam” demektir?", "I can speak Japanese, but I can't write it.|I can't speak Japanese, but I can write it.|I can speak and write Japanese.|I can't speak or write Japanese.", "Konuşma olumlu, yazma olumsuz."),
      q(3, "Can they speak Spanish? — ___", "Yes, they can. They are from Peru.|Yes, they are. They can from Peru.|No, they can. They are from Peru.|Yes, they do can.", "Kısa cevap: Yes, they can."),
      k(3, "Sözcükleri sıraya koy: speak / can / English / very well / I", "I can speak English very well.", "Özne + can + fiil + nesne + derece."),
      k(3, "Sözcükleri sıraya koyup soru yaz: languages / you / can / what / speak", "What languages can you speak?", "What languages + can + you + speak?"),
      q(3, "I can't ski ___ skate.", "or|but|so|because", "Olumsuz cümlede iki şeyi “or” bağlar.")
    ],
    acik: [
      A("Yapabildiğin 3 ve yapamadığın 2 şeyi İngilizce yaz.", ["can + yalın fiil doğru", "can't kullandım", "and ya da but ile bağladım", "Fiillere -s / -ing / to eklemedim"]),
      A("Dil becerilerini anlat: hangi dilde konuşabiliyor, anlayabiliyor, okuyabiliyor, yazabiliyorsun?", ["speak / understand / read / write kullandım", "very well / a little / at all kullandım", "but ile bir zıtlık kurdum", "Dil adları büyük harfle"]),
      A("Okul kulübüne katılacak bir arkadaşınla yetenek sorularından oluşan bir diyalog yaz.", ["Can you…? soruları var", "Kısa cevaplar doğru", "What can you do? ya da benzeri bir soru var", "En az 6 satır"])
    ],
    uret: n => uret("i3", [
      () => { const o = sec(CANOZNE), f = sec(YETENEK); return S(1, `“${o[0]}” öznesiyle “${f[3]}” yeteneğini anlatan doğru cümle hangisidir?`, [`${o[0]} can ${f[0]}.`, `${o[0]} can ${f[2]}.`, `${o[0]} can to ${f[0]}.`, `${o[0]} cans ${f[0]}.`], `can + yalın fiil: can ${f[0]}. can özneye göre değişmez.`); },
      () => { const o = sec(CANOZNE), f = sec(YETENEK), oz = cumleIci(o[0]); return S(2, `“${o[0]} can ${f[0]}.” cümlesinin soru hâli hangisidir?`, [`Can ${oz} ${f[0]}?`, `Can ${oz} ${f[2]}?`, `Do ${oz} can ${f[0]}?`, `Can ${f[0]} ${oz}?`], `Can + özne + yalın fiil.`); },
      () => { const o = sec(CANOZNE), f = sec(YETENEK); return S(2, `“${o[0]} can ${f[0]}.” cümlesinin olumsuzu hangisidir?`, [`${o[0]} can't ${f[0]}.`, `${o[0]} don't can ${f[0]}.`, `${o[0]} can ${f[0]} not.`, `${o[0]} can't to ${f[0]}.`], `Olumsuz: can't + yalın fiil.`); },
      () => { const o = sec(CANOZNE.filter(x => !["I", "You", "We"].includes(x[0]))), f = sec(YETENEK), evet = tam(0, 1), z = o[1], baska = z === "they" ? "he" : "they";
        const e = evet ? "Yes" : "No", c = evet ? "can" : "can't";
        return S(2, `Can ${cumleIci(o[0])} ${f[0]}? (${evet ? "✔ evet" : "✘ hayır"})`, [`${e}, ${z} ${c}.`, `${e}, ${baska} ${c}.`, `${e}, ${z} ${evet ? "does" : "doesn't"}.`, `${e}, ${z} ${evet ? "is" : "isn't"}.`], `${o[0]} → ${z}; cevap can ile verilir.`); },
      () => { const o = sec(CANOZNE), f = sec(YETENEK), evet = tam(0, 1);
        const cevaplar = evet ? [`${o[0]} can ${f[0]}.`] : [`${o[0]} can't ${f[0]}.`, `${o[0]} cannot ${f[0]}.`, `${o[0]} can not ${f[0]}.`];
        return K(3, `İngilizce cümle kur. Özne: ${o[0]} · Fiil: ${f[0]} · ${evet ? "olumlu (yapabilir)" : "olumsuz (yapamaz)"}`, varyant(cevaplar), `Özne + ${evet ? "can" : "can't"} + yalın fiil.`); }
    ], n),
    kartlar: [["speak", "konuşmak"], ["understand", "anlamak"], ["read", "okumak"], ["write", "yazmak"], ["swim", "yüzmek"], ["draw", "çizmek"], ["sing", "şarkı söylemek"], ["cook", "yemek pişirmek"], ["ski", "kayak yapmak"], ["ride a bike", "bisiklete binmek"], ["play chess", "satranç oynamak"], ["play the guitar", "gitar çalmak"], ["drive", "araba sürmek"], ["climb", "tırmanmak"], ["fluently", "akıcı biçimde"], ["very well", "çok iyi"], ["a little", "biraz"], ["not … at all", "hiç"], ["but", "ama"], ["ability", "yetenek"], ["cannot → kısa hâli", "can't"], ["Neler yapabilirsin?", "What can you do?"]]
  };

  // =====================================================================
  // i4 · can: fırsat ve olasılık
  // =====================================================================
  // [ülke ya da şehir, etkinlik]
  const ETKINLIK = [
    ["In Japan", "see Mount Fuji"], ["In Norway", "take a fjord cruise"], ["In Hungary", "relax in thermal baths"], ["In Türkiye", "watch the sunset on Mount Nemrut"],
    ["In Peru", "explore Machu Picchu"], ["In Uzbekistan", "visit the Amir Timur Museum"], ["In Chile", "go hiking in Torres del Paine"],
    ["In Kyrgyzstan", "go shopping in Osh Bazaar"], ["In France", "climb the Eiffel Tower"], ["In Egypt", "see the Pyramids"],
    ["In Azerbaijan", "walk around the Old City of Baku"], ["In Thailand", "taste Thai food"]
  ];
  const KIM = [["you", "you"], ["tourists", "they"], ["visitors", "they"], ["we", "we"], ["travellers", "they"]];
  const i4 = {
    id: "i4", ad: "Fırsat ve Olasılık: can", sayfa: "30-33",
    anlatim: `<p><b>can</b> yalnız yetenek değildir. Bir yerin sunduğu <b>fırsatı</b> (opportunity) ve bir şeyin <b>olabileceğini</b> (possibility) de anlatır.</p>
<h3>1) Üç kullanım</h3>
${tablo(["Kullanım", "Sorusu", "Örnek"], [["Ability (yetenek)", "Kişi bunu yapmayı biliyor mu?", "I can swim."], ["Opportunity (fırsat)", "Orada ne yapılabilir?", "You can swim in the lake."], ["Possibility (olasılık)", "Bu olabilir mi?", "The lake can be cold."]])}
<h3>2) Fırsat: turistlere öneri</h3>
<p>Kalıp: <b>In + yer, you / visitors / tourists + can + yalın fiil.</b></p>
${ornek([["In Norway, you can see fjords.", "Norveç'te fiyortları görebilirsin."], ["Visitors can taste local food in the bazaar.", "Ziyaretçiler çarşıda yöresel yemek tadabilir."], ["Tourists can walk around the old town.", "Turistler eski şehirde dolaşabilir."], ["On the same day, you can ski and visit the beach.", "Aynı gün hem kayak yapıp hem sahile gidebilirsin."]])}
<p>Burada <b>you</b> çoğu zaman “sen” değil, genel olarak “insan” demektir.</p>
<h3>3) Olasılık: olabilir</h3>
<p>Kalıp: <b>özne + can be + sıfat</b> ya da <b>özne + can cause + isim</b>.</p>
${ornek([["It is a holiday, so the museum can be closed.", "Tatil olduğu için müze kapalı olabilir."], ["Winters can be very cold there.", "Orada kışlar çok soğuk olabilir."], ["High mountains can cause low temperatures.", "Yüksek dağlar düşük sıcaklıklara yol açabilir."]])}
<p><b>be</b>, am/is/are'ın yalın hâlidir. can'den sonra her zaman <b>be</b> gelir: It can <b>be</b> hot. (It can is hot ❌)</p>
<h3>4) Olumsuz ve soru</h3>
${ornek([["You can't take photos in this room.", "Bu odada fotoğraf çekilemez."], ["Visitors cannot touch the old objects.", "Ziyaretçiler eski eşyalara dokunamaz."], ["What can tourists do in İstanbul?", "Turistler İstanbul'da ne yapabilir?"], ["Where can we see rock art?", "Kaya resimlerini nerede görebiliriz?"], ["Can I buy tickets online? — Yes, you can.", "Bileti internetten alabilir miyim?"]])}
<h3>5) Turistik etkinlik kalıpları</h3>
${tablo(["İfade", "Anlamı"], [["go sightseeing", "gezip görmek"], ["go shopping", "alışverişe çıkmak"], ["go hiking", "doğa yürüyüşü yapmak"], ["go fishing", "balık tutmaya gitmek"], ["take photos", "fotoğraf çekmek"], ["take a day trip", "günübirlik geziye gitmek"], ["take a boat ride", "tekne turu yapmak"], ["visit a museum", "müze gezmek"], ["explore ruins", "kalıntıları keşfetmek"], ["taste food", "yemek tatmak"]])}
<h3>6) Örnek paragraf</h3>
<p><i>Cappadocia is a fascinating place. Visitors can see amazing rock shapes there. You can take a balloon ride in the morning. It can be cold early in the day, so you can wear a jacket.</i><br>(Kapadokya büyüleyici bir yer. Sabah balon turu yapılabilir; hava serin olabilir.)</p>
${karistirma(["<b>go</b> + -ing: go shopping, go hiking. can'den sonra <b>go</b> yalındır: You can go shopping.", "<b>take photos</b> denir; “make photos” denmez.", "<b>visit Ankara</b> (to yok), ama <b>go to Ankara</b>.", "<b>can is</b> ❌ → <b>can be</b> ✅"])}
${hatirla("can kuralı", "Anlam değişse de yapı aynıdır: can + yalın fiil; olumsuz can't; soruda can başa.")}
${ozet(["Yetenek: I can…", "Fırsat: In …, you can…", "Olasılık: It can be…", "Soru: What can tourists do in …?"])}`,
    basit: `<p>Bir turist rehberi gibi düşün. “Burada <b>şunu yapabilirsin</b>” = fırsat: You <b>can</b> visit the castle.</p><p>“Dikkat, <b>şöyle olabilir</b>” = olasılık: It <b>can be</b> rainy.</p><p>“Ben <b>bunu biliyorum</b>” = yetenek: I <b>can</b> ski.</p>`,
    maddeler: ["can'in üç kullanımını birer örnekle anlattım", "In …, you can … kalıbını kullandım", "can be yapısını anlattım", "What can tourists do…? sorusunu kurdum", "En az üç turistik etkinlik ifadesi söyledim"],
    sorular: [
      q(1, "In Italy, you ___ see the Colosseum.", "can|are|is|cans", "Fırsat: can + see."),
      q(1, "“Gezip görmek” hangisidir?", "go sightseeing|go fishing|go shopping|go swimming", "sightseeing: turistik yerleri gezme."),
      q(1, "Tourists can ___ photos of the old bridge.", "take|make|do|taking", "Fotoğraf çekmek: take photos."),
      q(1, "The museum can ___ closed on holidays.", "be|is|are|being", "can'den sonra be."),
      q(1, "“I can play chess.” cümlesinde can neyi anlatır?", "yetenek|fırsat|olasılık|yasak", "Kişinin becerisi."),
      k(1, "Boşluğu doldur: In the bazaar, you can go ___ (shop).", "shopping", "go shopping."),
      k(1, "Boşluğu doldur (am/is/are/be): Summers can ___ very hot.", "be", "can + be."),
      q(2, "“In Hungary, you can relax in thermal baths.” cümlesinde can neyi anlatır?", "bir yerin sunduğu fırsatı|kişisel bir yeteneği|bir yasağı|geçmiş bir olayı", "Orada yapılabilecek bir şey: fırsat."),
      q(2, "“Today is a national holiday; the shop can be closed.” cümlesinde can neyi anlatır?", "olasılığı|yeteneği|fırsatı|isteği", "Kapalı olabilir: olasılık."),
      q(2, "Hangi cümle YETENEK anlatır?", "My cousin can speak four languages.|You can see glaciers in Chile.|The roads can be icy.|Visitors can taste local cheese there.", "Bir kişinin becerisi."),
      q(2, "Hangi cümle OLASILIK anlatır?", "The weather can be windy near the sea.|I can cook soup.|She can dance well.|He can play the drums.", "Hava rüzgârlı olabilir."),
      q(2, "What ___ tourists do in Baku?", "can|are|is|be", "What can + özne + fiil?"),
      q(2, "___ can we see ancient ruins? — In the south of the city.", "Where|Who|How old|What time", "Yer sorusu: Where."),
      q(2, "Visitors can ___ traditional food in a local restaurant.", "taste|tastes|tasting|to taste", "can + yalın fiil."),
      q(2, "“You can't touch the paintings.” ne demektir?", "Tablolara dokunamazsın.|Tablolara dokunabilirsin.|Tabloları görmeyi bilmiyorsun.|Tablolar güzel olabilir.", "can't: yapılamaz."),
      q(2, "“Günübirlik geziye çıkmak” hangisidir?", "take a day trip|take a photo|go hiking at night|take a boat", "take a day trip."),
      q(2, "In Norway, ___", "you can take a fjord cruise.|you can to take a fjord cruise.|you cans take a fjord cruise.|you can takes a fjord cruise.", "can + take."),
      k(2, "Cümleyi soru yap: We can buy tickets here.", "Can we buy tickets here?", "can başa geçer."),
      k(2, "Olumsuz yap: You can swim in this lake.", "You can't swim in this lake.;You cannot swim in this lake.;You can not swim in this lake.", "can → can't."),
      q(2, "Can I visit the tower today? — Yes, ___.", "you can|I am|you are|it can", "Soruyu soran “I”, cevap “you can”."),
      q(3, "Hangi cümlede hata vardır?", "The desert can is very cold at night.|The desert can be very cold at night.|You can see the desert from here.|Can the desert be cold?", "can is olmaz; can be."),
      q(3, "High mountains can ___ low temperatures.", "cause|causes|causing|to cause", "can + yalın fiil."),
      q(3, "Where can you ski and go to the beach on the same day? Which answer is a correct sentence?", "You can do both in Santiago and the area around it.|You can doing both in Santiago.|Santiago can to ski.|You are can do both in Santiago.", "can + do."),
      q(3, "Which sentence gives a tourist an OPPORTUNITY?", "Travellers can explore the Old City of Baku.|My father can fix bikes.|It can rain in April.|I can't whistle.", "Turistlerin yapabileceği bir etkinlik."),
      k(3, "Sözcükleri sıraya koy: can / what / do / tourists / in İstanbul", "What can tourists do in İstanbul?;What can tourists do in Istanbul?", "What + can + özne + do + yer?"),
      k(3, "Sözcükleri sıraya koy: visit / you / can / in Sofia / museums", "You can visit museums in Sofia.;In Sofia, you can visit museums.;In Sofia you can visit museums.", "Özne + can + fiil; yer başta ya da sonda olabilir."),
      q(3, "You ___ use your phone in the library, but you can use it in the garden.", "can't|can|are|aren't", "but ile zıtlık: kütüphanede olmaz.")
    ],
    acik: [
      A("Şehrine gelecek bir turist için 5 cümlelik İngilizce öneri yaz.", ["In …, you can … kalıbı var", "En az üç farklı etkinlik yazdım", "can'den sonra fiiller yalın", "Bir can be cümlesi var", "Yer adları büyük harfle"]),
      A("can'in yetenek, fırsat ve olasılık kullanımlarına ikişer İngilizce örnek yaz.", ["İki yetenek cümlesi", "İki fırsat cümlesi", "İki olasılık cümlesi (can be)", "Hiçbir fiile -s / to eklenmedi"]),
      A("Ziyaret etmek istediğin bir ülkeyi başlık, giriş cümlesi, destek cümleleri ve sonuçla anlatan kısa bir paragraf yaz.", ["Başlık yazdım", "Ana fikri veren giriş cümlesi var", "Yapılabilecekleri can ile anlattım", "Sonuç cümlesi var", "Başkent ya da dil bilgisi verdim"])
    ],
    uret: n => uret("i4", [
      () => { const [yer, is] = sec(ETKINLIK), [kim] = sec(KIM), [fiil, ...r] = is.split(" "), kalan = r.join(" ");
        const ing = { see: "seeing", take: "taking", relax: "relaxing", watch: "watching", explore: "exploring", visit: "visiting", go: "going", climb: "climbing", walk: "walking", taste: "tasting" }[fiil];
        return S(1, `“${yer.slice(3)}” + “${is}” + “${kim}”: fırsat anlatan doğru cümle hangisidir?`, [`${yer}, ${kim} can ${is}.`, `${yer}, ${kim} can to ${is}.`, `${yer}, ${kim} can ${ing} ${kalan}.`, `${yer}, ${kim} cans ${is}.`], `In + yer, özne + can + yalın fiil (${fiil}).`); },
      () => { const [yer, is] = sec(ETKINLIK), [kim, z] = sec(KIM.filter(x => x[0] !== "we")), oz = yer.slice(3);
        return S(2, `“Yes, ${z} can. ${bas(z)} can ${is} there.” cevabının sorusu hangisidir? (${oz})`, [`Can ${kim} ${is} in ${oz}?`, `Do ${kim} can ${is} in ${oz}?`, `Can ${kim} to ${is} in ${oz}?`, `Are ${kim} ${is} in ${oz}?`], `Soru: Can + özne + yalın fiil?`); },
      () => { const [yer, is] = sec(ETKINLIK), [kim] = sec(KIM), c = `${yer}, ${kim} can ${is}`;
        return K(3, `Cümleyi “${yer}” ile başlatarak kur: ${karis([kim, "can", is]).join(" / ")}`, varyant([c + ".", `${bas(kim)} can ${is} ${cumleIci(yer)}.`]), `${c}.`); },
      () => { const [c, tur] = sec([
          ["I can ride a horse.", "yetenek"], ["My sister can bake cakes.", "yetenek"], ["He can speak Arabic.", "yetenek"], ["They can play volleyball well.", "yetenek"], ["She can count to a hundred in Japanese.", "yetenek"],
          ["You can see glaciers in Chile.", "fırsat"], ["Visitors can taste cheese in the bazaar.", "fırsat"], ["Tourists can take boat rides on this river.", "fırsat"], ["Students can join the travel club at our school.", "fırsat"], ["You can visit two museums with one ticket.", "fırsat"],
          ["The roads can be icy in January.", "olasılık"], ["The palace can be very crowded at weekends.", "olasılık"], ["Heavy snow can cause problems.", "olasılık"], ["The weather can change suddenly in the mountains.", "olasılık"], ["The tickets can be expensive in summer.", "olasılık"]]);
        return S(2, `“${c}” cümlesinde can en çok neyi anlatır?`, [tur, ...["yetenek", "fırsat", "olasılık", "yasak"].filter(x => x !== tur)], { yetenek: "Kişinin bildiği bir beceri.", fırsat: "Bir yerde ya da durumda yapılabilecek bir şey.", olasılık: "Olabilecek bir durum." }[tur]); }
    ], n),
    kartlar: [["go sightseeing", "gezip görmek"], ["go shopping", "alışverişe çıkmak"], ["go hiking", "doğa yürüyüşü yapmak"], ["go fishing", "balık tutmaya gitmek"], ["take photos", "fotoğraf çekmek"], ["take a day trip", "günübirlik geziye gitmek"], ["take a boat ride", "tekne turu yapmak"], ["visit", "ziyaret etmek"], ["explore", "keşfetmek"], ["taste", "tatmak"], ["relax", "dinlenmek"], ["enjoy", "keyif almak"], ["opportunity", "fırsat"], ["possibility", "olasılık"], ["closed", "kapalı"], ["crowded", "kalabalık"], ["expensive", "pahalı"], ["weather", "hava durumu"], ["temperature", "sıcaklık"], ["cause", "yol açmak"], ["visitor", "ziyaretçi"], ["traveller", "gezgin"]]
  };

  // =====================================================================
  // i5 · Turistik yerler ve millî günler
  // =====================================================================
  const GUNLER = [
    ["National Sovereignty and Children's Day", "23 April", "Ulusal Egemenlik ve Çocuk Bayramı"],
    ["Commemoration of Atatürk, Youth and Sports Day", "19 May", "Atatürk'ü Anma, Gençlik ve Spor Bayramı"],
    ["Democracy and National Unity Day", "15 July", "Demokrasi ve Millî Birlik Günü"],
    ["Victory Day", "30 August", "Zafer Bayramı"],
    ["Republic Day", "29 October", "Cumhuriyet Bayramı"]
  ];
  const i5 = {
    id: "i5", ad: "Turistik Yerler ve Millî Günler", sayfa: "24-35",
    anlatim: `<p>Bir ülkeyi tanıtırken <b>tourist attractions</b> (turistik yerler), <b>activities</b> (etkinlikler) ve <b>national days</b> (millî günler) anlatılır.</p>
<h3>1) Yapılar ve yerler</h3>
${tablo(["İngilizce", "Türkçe"], SOZCUK.slice(0, 8))}
<h3>2) Doğa ve gezi</h3>
${tablo(["İngilizce", "Türkçe"], SOZCUK.slice(8))}
<h3>3) Niteleme sözcükleri</h3>
${tablo(["İngilizce", "Türkçe"], [["ancient", "çok eski, antik"], ["historical", "tarihî"], ["modern", "çağdaş"], ["famous", "ünlü"], ["fascinating", "büyüleyici"], ["magnificent", "muhteşem"], ["unique", "eşsiz"], ["lively", "canlı, hareketli"], ["calm", "sakin"]])}
<p>Sıfat isimden <b>önce</b> ya da to be'den <b>sonra</b> gelir: an <b>ancient</b> castle / The castle is <b>ancient</b>. Sıfat çoğul eki almaz: ancient ruins.</p>
<h3>4) Ünlü yerler</h3>
${tablo(["Place", "Country"], YER.map(x => [x[0].replace(/^the /, ""), x[1]]))}
<h3>5) Bir yeri anlatma kalıpları</h3>
${ornek([["Bursa is famous for its historical baths.", "Bursa tarihî hamamlarıyla ünlüdür."], ["There is a tower in the square.", "Meydanda bir kule var."], ["There are many ruins near the city.", "Şehrin yakınında birçok kalıntı var."], ["The city is between the mountains and the sea.", "Şehir dağlarla deniz arasında."]])}
<p><b>There is</b> + tekil, <b>There are</b> + çoğul. <b>be famous for</b> + isim: It is famous for its food.</p>
<h3>6) Beğeni ve hayranlık</h3>
${ornek([["Wow! This palace is great!", "Vay! Bu saray harika!"], ["This city is excellent!", "Bu şehir mükemmel!"], ["I like it there!", "Orayı seviyorum!"]])}
<h3>7) Türkiye'nin millî günleri</h3>
${tablo(["Date", "National day"], GUNLER.map(g => [g[1], `${g[0]}<br><span class="soluk">${g[2]}</span>`]))}
<p><b>Tarih edatları:</b> gün + ay ile <b>on</b> (on 29 October), yalnız ay ile <b>in</b> (in October).</p>
${ornek([["Republic Day is on 29 October.", "Cumhuriyet Bayramı 29 Ekim'dedir."], ["We celebrate it with flags and ceremonies.", "Bayraklar ve törenlerle kutlarız."], ["Children can join the shows on 23 April.", "Çocuklar 23 Nisan'da gösterilere katılabilir."], ["At night, people can watch fireworks.", "Gece havai fişek izlenebilir."]])}
<p>Kutlama sözcükleri: <b>celebrate</b> (kutlamak), <b>celebration</b> (kutlama), <b>flag</b> (bayrak), <b>parade</b> (geçit töreni), <b>ceremony</b> (tören), <b>anthem</b> (marş), <b>fireworks</b> (havai fişek).</p>
<h3>8) Örnek tanıtım</h3>
<p><i>Edirne is a historical city in Türkiye. It is famous for its magnificent mosques and bridges. There is a lively bazaar in the centre. You can go sightseeing and taste local food.</i></p>
${karistirma(["<b>castle</b> savunma için güçlü yapı (kale); <b>palace</b> yöneticinin evi (saray).", "<b>trip</b> kısa gidiş-dönüş gezisi; <b>journey</b> genellikle uzun yol.", "<b>square</b> burada “meydan” (aynı zamanda “kare”).", "famous <b>for</b> (famous with ❌)."])}
${hatirla("to be + can", "It is famous for… / You can see… ikisini birlikte kullanınca güzel bir tanıtım olur.")}
${ozet(["There is (tekil) / There are (çoğul)", "be famous for + isim", "on + tarih, in + ay", "Sıfat isimden önce gelir"])}`,
    basit: `<p>Bir şehri anlatmak için dört soru yeter: <b>Nerede?</b> It is in… · <b>Neyiyle ünlü?</b> It is famous for… · <b>Ne var?</b> There is / There are… · <b>Ne yapılır?</b> You can…</p><p>Bayram için: ad + <b>is on</b> + tarih.</p>`,
    maddeler: ["En az beş yer sözcüğünü Türkçesiyle söyledim", "be famous for kalıbını kullandım", "There is / There are farkını anlattım", "Bir millî günü tarihiyle İngilizce söyledim", "on ve in edatlarını ayırdım"],
    sorular: [
      q(1, "“saray” İngilizcede hangisidir?", "palace|castle|tower|square", "palace: saray; castle: kale."),
      q(1, "A very tall, narrow building is a ___.", "tower|lake|square|beach", "Uzun ve dar yapı: kule."),
      q(1, "An open area in a town with buildings around it is a ___.", "square|tower|palace|glacier", "square: meydan."),
      q(1, "Republic Day is on ___.", "29 October|23 April|19 May|30 August", "Cumhuriyet Bayramı 29 Ekim."),
      q(1, "We celebrate National Sovereignty and Children's Day on ___.", "23 April|29 October|15 July|19 May", "23 Nisan."),
      k(1, "“müze” İngilizcede nedir?", "museum;a museum", "museum."),
      k(1, "Boşluğu doldur (on / in): Victory Day is ___ 30 August.", "on", "Gün + ay: on."),
      q(1, "“ancient” ne demektir?", "çok eski|çok yeni|çok büyük|çok sessiz", "ancient: antik."),
      q(2, "Norway is famous ___ its fjords.", "for|with|of|on", "be famous for."),
      q(2, "There ___ many historical sites in Uzbekistan.", "are|is|am|be", "sites çoğul: There are."),
      q(2, "There ___ a big castle on the hill.", "is|are|am|be", "a castle tekil: There is."),
      q(2, "You can see old paintings and sculptures in an ___.", "art museum|airport|island|ancient desert", "art museum: sanat müzesi."),
      q(2, "Water that falls from a high place is a ___.", "waterfall|desert|bazaar|monument", "waterfall: şelale."),
      q(2, "A building or statue that reminds people of a person or event is a ___.", "monument|journey|beach|glacier", "monument: anıt."),
      q(2, "19 May is the Commemoration of Atatürk, ___ and Sports Day.", "Youth|Victory|Republic|Children's", "Gençlik ve Spor Bayramı: Youth and Sports Day."),
      q(2, "“Zafer Bayramı” hangisidir?", "Victory Day|Republic Day|Children's Day|Democracy and National Unity Day", "Victory: zafer."),
      q(2, "Hangi cümle doğrudur?", "Peru has many ancient ruins.|Peru has many ruins ancient.|Peru has many ancients ruins.|Peru have many ancient ruins.", "Sıfat isimden önce ve çoğul eki almaz; Peru tekil: has."),
      k(2, "“kutlamak” fiilinin İngilizcesi nedir?", "celebrate;to celebrate", "celebrate."),
      k(2, "Boşluğu doldur (on / in): We have a national holiday ___ October.", "in", "Yalnız ay: in."),
      q(2, "Where can you see the Colosseum?", "in Italy|in Greece|in Egypt|in France", "Colosseum Roma'dadır."),
      q(3, "Hangi yer–ülke eşleştirmesi YANLIŞTIR?", "Mount Fuji – China|Machu Picchu – Peru|Buda Castle – Hungary|Akershus Fortress – Norway", "Mount Fuji Japonya'dadır."),
      q(3, "“trip” ile “journey” için hangisi doğrudur?", "journey genellikle uzun yolculuktur.|trip yalnız uçakla yapılır.|journey kutlama demektir.|trip bir yapı adıdır.", "journey: uzun yol; trip: kısa gezi."),
      q(3, "Which sentence is correct?", "The palace is magnificent.|The palace are magnificent.|The palace magnificent is.|Is magnificent the palace.", "Özne + is + sıfat."),
      k(3, "Sözcükleri sıraya koy: famous / is / for / its food / Thailand", "Thailand is famous for its food.", "Özne + is + famous for + isim."),
      k(3, "Sözcükleri sıraya koy: is / Republic Day / 29 October / on", "Republic Day is on 29 October.", "Gün adı + is + on + tarih."),
      q(3, "___ there any thermal baths in the city? — Yes, there are.", "Are|Is|Do|Can", "baths çoğul; cevap there are → Are there…?"),
      q(3, "Fireworks, flags and parades are parts of a ___.", "celebration|desert|location|glacier", "celebration: kutlama.")
    ],
    acik: [
      A("Türkiye'den bir şehri İngilizce tanıt (en az 6 cümle).", ["It is in Türkiye gibi konum cümlesi", "be famous for kullandım", "There is / There are kullandım", "You can ile etkinlik yazdım", "En az iki sıfat kullandım"]),
      A("Sevdiğin bir millî günü İngilizce anlat: adı, tarihi, nasıl kutlandığı.", ["Günün İngilizce adı", "on + tarih", "celebrate fiili", "En az iki kutlama etkinliği"]),
      A("Bir arkadaşınla hayalî bir gezide konuşuyorsunuz; hayranlık ifadeli bir diyalog yaz.", ["Wow! This … is great/excellent! kullandım", "I like it here/there kullandım", "En az üç yer sözcüğü", "Soru ve cevaplar var"])
    ],
    uret: n => uret("i5", [
      () => { const w = sec(SOZCUK); return sik(1, `“${w[0]}” ne demektir?`, w[1], SOZCUK.map(x => x[1]), `${w[0]} = ${w[1]}.`); },
      () => { const w = sec(SOZCUK); return sik(2, `“${w[1]}” İngilizcede hangisidir?`, w[0], SOZCUK.map(x => x[0]), `${w[1]} = ${w[0]}.`); },
      () => { const y = sec(YER); return sik(2, `Where can you see ${y[0]}?`, `in ${y[1]}`, YER.map(x => "in " + x[1]), `${bas(y[0])}: ${y[1]}.`); },
      () => { const g = sec(GUNLER); return sik(2, `${g[0]} is on ___.`, g[1], GUNLER.map(x => x[1]), `${g[2]}: ${g[1]}.`); },
      () => { const [tek, cok] = sec([["castle", "castles"], ["palace", "palaces"], ["tower", "towers"], ["museum", "museums"], ["lake", "lakes"], ["monument", "monuments"], ["square", "squares"], ["beach", "beaches"]]), yer = sec(["in the city", "near the school", "in this town", "on the island", "in the old quarter"]), cogul = tam(0, 1), ad = cogul ? `many ${cok}` : `a famous ${tek}`, be = cogul ? "are" : "is";
        return S(1, `There ___ ${ad} ${yer}.`, [be, cogul ? "is" : "are", "am", "be"], `${cogul ? "Çoğul: There are" : "Tekil: There is"}.`); }
    ], n),
    kartlar: [...SOZCUK, ["ancient", "antik, çok eski"], ["magnificent", "muhteşem"], ["unique", "eşsiz"], ["lively", "canlı, hareketli"], ["famous", "ünlü"], ["celebrate", "kutlamak"], ["flag", "bayrak"], ["ceremony", "tören"], ["fireworks", "havai fişek"], ["29 October", "Republic Day"], ["30 August", "Victory Day"], ["23 April", "National Sovereignty and Children's Day"]]
  };

  window.DERSLER.push({
    id: "ingilizce", ad: "İngilizce",
    uniteler: [{ id: "ing-t1", ad: "Theme 1: School Life", konular: [i1, i2, i3, i4, i5] }]
  });
})();
