// İngilizce 9 · Theme 2: Classroom Life
// Konu sırası, dil bilgisi, işlevler ve kelime alanı MEB 9. sınıf İngilizce ders kitabı (s. 37-50) ve çalışma kitabına (s. 15-20) göredir.
// Açıklamalar, örnek cümleler ve sorular kitaplardan kopyalanmadan yeniden yazıldı. Kitapta olmayan genel bilgiler "ek bilgi" diye işaretlidir.
// Not: uygulama kısa cevapları Türkçe küçük harfe çevirir (I → ı). Bu yüzden k() her cevabın düz küçük harfli biçimini de ekler.
(function () {
  const { sec, karis, S, K, A, uret, hatirla, karistirma, ozet } = window.ORTAK;

  // ---- yardımcılar ----
  const tekil = d => [...new Set(d)];
  const varyant = liste => tekil(liste.flatMap(c => [c, c.toLowerCase()]));
  const q = (z, s, secenekler, cozum) => S(z, s, secenekler.split("|"), cozum);
  const k = (z, s, cevaplar, cozum) => K(z, s, varyant(cevaplar.split(";")), cozum);
  const sik = (z, s, dogru, yanlislar, cozum) => S(z, s, [dogru, ...karis(tekil(yanlislar).filter(x => x !== dogru)).slice(0, 3)], cozum);
  const tablo = (basliklar, satirlar) => `<table><tr>${basliklar.map(x => `<th>${x}</th>`).join("")}</tr>${satirlar.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
  const ornek = liste => `<ul>${liste.map(([en, tr]) => `<li><b>${en}</b> (${tr})</li>`).join("")}</ul>`;

  // ---- ortak bankalar ----
  // [yalın, he/she/it biçimi, Türkçesi]
  const RUTIN = [
    ["wake up", "wakes up", "uyanmak"], ["get out of bed", "gets out of bed", "yataktan kalkmak"], ["make my bed", "makes my bed", "yatağımı toplamak"],
    ["comb my hair", "combs my hair", "saçımı taramak"], ["get dressed", "gets dressed", "giyinmek"], ["have breakfast", "has breakfast", "kahvaltı yapmak"],
    ["leave home", "leaves home", "evden çıkmak"], ["take the bus", "takes the bus", "otobüse binmek"], ["attend classes", "attends classes", "derslere katılmak"],
    ["take notes", "takes notes", "not almak"], ["have a break", "has a break", "mola vermek"], ["return home", "returns home", "eve dönmek"],
    ["do household chores", "does household chores", "ev işi yapmak"], ["charge my phone", "charges my phone", "telefonumu şarj etmek"],
    ["go shopping", "goes shopping", "alışverişe gitmek"], ["go to bed", "goes to bed", "yatmaya gitmek"], ["have a shower", "has a shower", "duş almak"],
    ["check my messages", "checks my messages", "mesajlarıma bakmak"], ["read a book", "reads a book", "kitap okumak"], ["watch TV", "watches TV", "televizyon izlemek"]
  ];
  // "my" içeren ifadeler üçüncü kişide her/his olur
  const kisiye = (m, o) => m.replace(" my ", o === "He" ? " his " : " her ");
  // [yalın, -s'li]
  const FIIL = [["play", "plays"], ["study", "studies"], ["watch", "watches"], ["go", "goes"], ["do", "does"], ["have", "has"], ["carry", "carries"], ["wash", "washes"], ["finish", "finishes"], ["relax", "relaxes"], ["get", "gets"], ["read", "reads"], ["teach", "teaches"], ["try", "tries"], ["walk", "walks"], ["make", "makes"], ["brush", "brushes"], ["fly", "flies"], ["stay", "stays"], ["miss", "misses"]];
  // [zarf, sıfat, Türkçesi]
  const HAL = [["slowly", "slow", "yavaşça"], ["quickly", "quick", "hızlıca"], ["carefully", "careful", "dikkatlice"], ["quietly", "quiet", "sessizce"], ["neatly", "neat", "düzenli, tertipli biçimde"], ["silently", "silent", "ses çıkarmadan"], ["loudly", "loud", "yüksek sesle"], ["happily", "happy", "mutlu bir şekilde"], ["easily", "easy", "kolayca"], ["well", "good", "iyi"], ["fast", "fast", "hızlı"], ["hard", "hard", "sıkı, çok çaba göstererek"]];

  // =====================================================================
  // i6 · Günlük rutinler, saatler ve Simple Present (olumlu)
  // =====================================================================
  const i6 = {
    id: "i6", ad: "Günlük Rutinler ve Simple Present (olumlu)", sayfa: "38-41",
    anlatim: `<p>Bir günü anlatmak için <b>Simple Present Tense</b> (geniş zaman) kullanırız: <b>alışkanlıklar, rutinler</b> ve her zaman böyle olan durumlar. I wake up at seven. (Yedide uyanırım.)</p>
<h3>1) Günün akışı: rutin ifadeleri</h3>
${tablo(["İfade", "Anlamı"], RUTIN.map(r => [r[0], r[2]]))}
<h3>2) Olumlu cümle</h3>
<p>Sıra: <b>özne + fiil + devamı</b>. <b>He, she, it</b> (tek kişi/şey) gelince fiile <b>-s / -es</b> eklenir.</p>
${tablo(["Özne", "Cümle"], [["I / you / we / they", "I <b>get</b> up early."], ["he / she / it", "She <b>gets</b> up early."], ["Ali (= he)", "Ali <b>walks</b> to school."], ["My parents (= they)", "My parents <b>work</b> in a bank."]])}
<h3>3) -s yazım kuralları</h3>
${tablo(["Fiil sonu", "Ek", "Örnek"], [["çoğu fiil", "-s", "read → reads, make → makes"], ["-s, -sh, -ch, -x, -o", "-es", "miss → misses, wash → washes, watch → watches, relax → relaxes, go → goes"], ["sessiz harf + y", "y → -ies", "study → studies, carry → carries"], ["sesli harf + y", "-s", "play → plays, stay → stays"], ["özel durum", "have → has", "He has breakfast."]])}
<h3>4) Saat söyleme</h3>
${tablo(["Saat", "Söyleniş"], [["7.00", "It's seven o'clock."], ["7.30", "half past seven / seven thirty"], ["7.40", "seven forty"], ["a.m.", "gece yarısından öğlene kadar"], ["p.m.", "öğleden gece yarısına kadar"]])}
<p>Saatin önünde <b>at</b> kullanılır: <b>at</b> 8 a.m. Günün bölümleri: <b>in the morning, in the afternoon, in the evening</b>, ama <b>at night</b>.</p>
<p><b>Ek bilgi:</b> 7.15 = a quarter past seven, 7.45 = a quarter to eight.</p>
<h3>5) Sıralama sözcükleri</h3>
<p><b>first</b> (önce), <b>then</b> (sonra), <b>after that</b> (ondan sonra), <b>before</b> (…-den önce), <b>after</b> (…-den sonra), <b>finally</b> (son olarak).</p>
${ornek([["First, Deniz has breakfast. Then she leaves home.", "Önce kahvaltı yapar, sonra evden çıkar."], ["After school, I have a break.", "Okuldan sonra mola veririm."], ["He checks his bag before he goes to bed.", "Yatmadan önce çantasını kontrol eder."]])}
${karistirma(["<b>get up</b> = kalkmak, <b>wake up</b> = uyanmak.", "Ev için <b>to</b> kullanılmaz: go home, return home.", "<b>go to bed</b> yatmaya gitmek; <b>make the bed</b> yatağı toplamak."])}
${ozet(["Alışkanlık → Simple Present.", "he / she / it → fiil + s/es.", "Saat → at.", "Sıra için first, then, after that."])}`,
    basit: `<p>Her gün yaptığın şeyleri düşün: uyanmak, kahvaltı, okul. İşte bunlar geniş zaman.</p><p>Tek kural: <b>o (he/she/it)</b> yapıyorsa fiilin sonuna <b>s</b> tak. I read → She read<b>s</b>.</p>`,
    maddeler: ["Sabahımı en az beş rutin ifadesiyle anlattım", "he/she/it ile -s ekini kullandım", "-es ve -ies yazımına örnek verdim", "Saatleri İngilizce söyledim", "first / then / after that ile sıraladım"],
    sorular: [
      q(1, "I ___ up at 7 o'clock every day.", "wake|wakes|waking|to wake", "I ile fiil yalın kalır."),
      q(1, "My sister ___ breakfast at 7.20.", "has|have|haves|having", "she → has."),
      q(1, "“comb my hair” ne demektir?", "saçımı taramak|dişimi fırçalamak|yüzümü yıkamak|giyinmek", "comb = taramak."),
      q(1, "“attend classes” ne demektir?", "derslere katılmak|sınıfı temizlemek|ders iptal etmek|ödev vermek", "attend = katılmak."),
      q(1, "Saati İngilizce söyle: 7.30", "half past seven|half past eight|seven o'clock|a quarter past seven", "Buçuk: half past + geçen saat."),
      k(1, "Fiili he/she için yaz: go", "goes", "-o ile biten fiil -es alır."),
      k(1, "Fiili he/she için yaz: study", "studies", "sessiz + y → ies."),
      q(1, "School starts ___ 8.30 a.m.", "at|in|on|to", "Saatle at kullanılır."),
      q(2, "Hangi yazım doğrudur?", "watches|watchs|watchies|watch's", "-ch ile biten fiil -es alır."),
      q(2, "Hangi yazım doğrudur?", "plays|plaies|playes|play's", "sesli + y → yalnız -s."),
      q(2, "Hangi cümle doğrudur?", "My parents work in the city.|My parents works in the city.|My parents working in the city.|My parents is work in the city.", "parents = they → yalın fiil."),
      q(2, "Hangi cümle doğrudur?", "Kerem takes the bus to school.|Kerem take the bus to school.|Kerem is take the bus to school.|Kerem taking the bus to school.", "Kerem = he → takes."),
      q(2, "“Ev işi yapmak” hangisidir?", "do household chores|make household chores|do homework|go household", "do chores."),
      q(2, "She goes ___ after school.", "home|to home|to the home|at home", "go home: to kullanılmaz."),
      q(2, "“I get up early ___ the morning.” boşluğuna ne gelir?", "in|at|on|to", "in the morning."),
      q(2, "“He reads ___ night.” boşluğuna ne gelir?", "at|in the|on the|to", "at night."),
      q(3, "Hangi sıralama mantıklıdır?", "wake up – get dressed – have breakfast – leave home|leave home – wake up – get dressed – have breakfast|go to bed – wake up – leave home – get dressed|have breakfast – leave home – wake up – get dressed", "Uyan, giyin, kahvaltı yap, çık."),
      q(3, "“First, I wash my face. ___ I get dressed.” boşluğuna ne gelir?", "Then|Before|Never|Because of", "Then = sonra."),
      k(3, "Sözcükleri sıraya koy: his / Ali / phone / charges / at night", "Ali charges his phone at night.", "Özne + fiil(s) + nesne + zaman."),
      q(3, "Hangi grupta bütün fiiller -es alır?", "go – wash – relax|play – read – go|study – make – watch|get – walk – do", "go, wash, relax → goes, washes, relaxes."),
      q(3, "“Ece leaves home before she has a shower.” cümlesine göre hangisi önce olur?", "Ece leaves home.|Ece has a shower.|İkisi aynı anda.|Ece returns home.", "A before B: önce A olur."),
      k(2, "Fiili he/she için yaz: have", "has", "have → has.")
    ],
    acik: [
      A("Okul olan bir sabahını İngilizce anlat (en az 6 cümle, saatleri de yaz).", ["Simple Present kullandım", "En az dört rutin ifadesi", "Saatlerde at kullandım", "first / then / after that ile sıraladım"]),
      A("Bir arkadaşının ya da aile bireyinin günlük rutinini İngilizce yaz.", ["he / she ile -s ekledim", "-es ya da -ies doğru yazıldı", "has kullandım (gerekirse)", "his / her doğru"]),
      A("Kendine bir “daily planner” hazırla: saatleri ve yapacaklarını İngilizce cümlelerle yaz.", ["En az beş saat", "a.m. / p.m. ya da o'clock doğru", "Her satır tam cümle", "Okul öncesi ve sonrası var"])
    ],
    uret: n => uret("i6", [
      () => { const f = sec(FIIL), o = sec(["He", "She", "My friend", "Our teacher"]); return sik(1, `“${f[0]}” fiilinin he/she biçimi hangisidir? (${o} …)`, f[1], [f[0], f[0] + "s", f[0] + "es", f[0] + "ies", f[0].replace(/y$/, "ies"), f[0] + "ing"], `${f[0]} → ${f[1]}.`); },
      () => { const r = sec(RUTIN); return sik(1, `“${r[0]}” ne demektir?`, r[2], RUTIN.map(x => x[2]), `${r[0]} = ${r[2]}.`); },
      () => { const r = sec(RUTIN); return sik(2, `“${r[2]}” İngilizcede hangisidir?`, r[0], RUTIN.map(x => x[0]), `${r[2]} = ${r[0]}.`); },
      () => { const r = sec(RUTIN), o = sec([["He", true], ["She", true], ["We", false], ["They", false]]), yalin = kisiye(r[0], o[0]), s = kisiye(r[1], o[0]);
        const coz = x => o[1] ? x : o[0] === "We" ? x.replace(" my ", " our ") : x.replace(" my ", " their ");
        return S(2, `Doğru cümle hangisidir? (${o[0]} + “${r[2]}”)`, [`${o[0]} ${coz(o[1] ? s : yalin)}.`, `${o[0]} ${coz(o[1] ? yalin : s)}.`, `${o[0]} is ${coz(yalin)}.`, `${o[0]} are ${coz(s)}.`], o[1] ? "he/she → fiil + s/es." : "we/they → yalın fiil."); }
    ], n),
    kartlar: [...RUTIN.map(r => [r[0], r[2]]), ["7.30 (İngilizce)", "half past seven"], ["before", "…-den önce"], ["after", "…-den sonra"], ["then", "sonra"]]
  };

  // =====================================================================
  // i7 · Simple Present: olumsuz ve soru
  // =====================================================================
  const i7 = {
    id: "i7", ad: "Simple Present: olumsuz ve sorular (do / does)", sayfa: "42-45",
    anlatim: `<p>Geniş zamanda olumsuz ve soru kurarken yardımcı fiil gerekir: <b>do</b> ya da <b>does</b>.</p>
<h3>1) Olumsuz</h3>
${tablo(["Özne", "Yapı", "Örnek"], [["I / you / we / they", "don't (do not) + yalın fiil", "I <b>don't drink</b> coffee."], ["he / she / it", "doesn't (does not) + yalın fiil", "He <b>doesn't watch</b> TV."]])}
<p><b>does</b> varsa fiildeki -s gider: She plays → She doesn't <b>play</b>.</p>
<h3>2) Evet / Hayır soruları</h3>
${tablo(["Soru", "Evet", "Hayır"], [["Do you walk to school?", "Yes, I do.", "No, I don't."], ["Does she take notes?", "Yes, she does.", "No, she doesn't."], ["Do they study together?", "Yes, they do.", "No, they don't."]])}
<h3>3) Wh- soruları</h3>
<p>Sıra: <b>soru sözcüğü + do/does + özne + yalın fiil?</b></p>
${tablo(["Soru sözcüğü", "Sorduğu", "Örnek"], [["What", "ne", "What do you do after school?"], ["What time", "saat kaçta", "What time does he wake up?"], ["When", "ne zaman", "When do they have a break?"], ["Where", "nerede", "Where does Elif study?"], ["How", "nasıl", "How do you go to school?"], ["Why", "neden", "Why does he leave early?"], ["Who", "kim", "Who helps you?"], ["How often", "ne sıklıkla", "How often do you go shopping?"]])}
<p><b>Ek bilgi:</b> “Who” öznenin yerini soruyorsa do/does kullanılmaz ve fiil -s alır: Who <b>helps</b> you?</p>
<h3>4) do iki görevde</h3>
<p><b>do</b> hem yardımcı hem asıl fiil (“yapmak”) olabilir: <b>What do you do</b> in the evening? / I <b>don't do</b> my homework late.</p>
<h3>5) to be ile karıştırma</h3>
<p>Cümlede asıl fiil varsa am/is/are değil <b>do/does</b> kullanılır: <b>Do</b> you like maths? Ama: <b>Are</b> you ready?</p>
${karistirma(["“He doesn't <b>likes</b>” yanlış → He doesn't <b>like</b>.", "“Does she <b>has</b>…?” yanlış → Does she <b>have</b>…?", "“What you usually do?” yanlış → What <b>do</b> you usually do?"])}
${hatirla("Olumlu cümle", "He / she / it ile olumluda fiil -s alır; olumsuz ve soruda -s, does'un üstüne geçer.")}
${ozet(["don't / doesn't + yalın fiil", "Do / Does + özne + yalın fiil?", "Wh- + do/does + özne + fiil?", "Kısa cevapta do/does tekrar edilir."])}`,
    basit: `<p>“does” bir <b>-s toplayıcısı</b> gibidir: sahneye çıkınca fiilin s'sini alır.</p><p>She like<b>s</b> it. → <b>Does</b> she like it? → She <b>doesn't</b> like it.</p>`,
    maddeler: ["don't ve doesn't ile olumsuz cümle kurdum", "Do/Does sorusu ve kısa cevap verdim", "En az üç Wh- sorusu sordum", "does varken fiilin yalın kaldığını açıkladım", "do ile am/is/are farkını söyledim"],
    sorular: [
      q(1, "I ___ like getting up late.", "don't|doesn't|am not|not", "I → don't."),
      q(1, "My father ___ drink tea at night.", "doesn't|don't|isn't|not", "he → doesn't."),
      q(1, "___ you take notes in class?", "Do|Does|Are|Is", "you → Do."),
      q(1, "___ your friend walk to school?", "Does|Do|Is|Are", "your friend (he/she) → Does."),
      q(1, "“Do they study at the library?” — “Yes, ___.”", "they do|they does|they are|they study do", "Kısa cevap: do."),
      q(1, "“What time does he wake up?” neyi sorar?", "Saat kaçta uyandığını|Nerede uyuduğunu|Neden uyandığını|Kiminle uyandığını", "What time = saat kaçta."),
      q(2, "Hangi cümle doğrudur?", "She doesn't watch TV in the morning.|She doesn't watches TV in the morning.|She don't watch TV in the morning.|She not watches TV in the morning.", "doesn't + yalın fiil."),
      q(2, "Hangi soru doğrudur?", "Does Ali have breakfast early?|Does Ali has breakfast early?|Do Ali have breakfast early?|Is Ali have breakfast early?", "Does + özne + have."),
      q(2, "___ do you study? — In my room.", "Where|When|Who|Why", "Cevap yer bildiriyor."),
      q(2, "___ does she go to school? — By bike.", "How|What|Where|Who", "Cevap ulaşım şekli."),
      q(2, "___ do you have maths? — On Tuesdays.", "When|Where|How|Who", "Cevap zaman bildiriyor."),
      q(2, "“Does your sister play chess?” sorusuna olumsuz kısa cevap:", "No, she doesn't.|No, she don't.|No, she isn't.|No, she not.", "Does → doesn't."),
      k(2, "Olumsuz yap: He reads at night.", "He doesn't read at night.;He does not read at night.", "doesn't + read."),
      k(2, "Soruya çevir: They have a break at noon.", "Do they have a break at noon?", "Do + they + have."),
      q(2, "___ you ready for the lesson?", "Are|Do|Does|Is", "ready bir sıfat; to be gerekir."),
      q(3, "Hangi soru doğrudur?", "What do you usually do after school?|What you usually do after school?|What does you usually do after school?|What are you usually do after school?", "Wh- + do + özne + fiil."),
      q(3, "“___? — Because the bus leaves at 7.” sorusu hangisidir?", "Why do you get up so early|Where do you get up|Who gets up early|What time is the bus", "Because cevabı Why sorusuna."),
      q(3, "Hangisinde hata vardır?", "My mother don't skip breakfast.|My mother never skips breakfast.|We don't go out on weekdays.|Do you have a best friend?", "mother → doesn't."),
      q(3, "“Lina helps her brother.” Cevabı “her brother” olan soru hangisidir?", "Who does Lina help?|Who helps her brother?|Where does Lina help?|What does Lina do at school?", "Nesneyi sorarken does kullanılır."),
      k(3, "Sözcükleri sıraya koy: does / what time / leave / Mert / home", "What time does Mert leave home?", "What time + does + özne + fiil?"),
      q(3, "“I don't do my homework on Sundays.” cümlesinde ikinci “do” ne işe yarar?", "Asıl fiildir (yapmak)|Soru ekidir|Olumsuzluk ekidir|Sıklık zarfıdır", "İlk do yardımcı, ikinci do asıl fiil."),
      q(2, "___ often do you go to the library? — Twice a week.", "How|What|When|Who", "How often = ne sıklıkla.")
    ],
    acik: [
      A("Sıra arkadaşının günlük rutinini öğrenmek için 6 İngilizce soru yaz.", ["En az üç Wh- sorusu", "Do ile kurulan evet/hayır sorusu", "Fiil yalın", "Soru işaretleri doğru"]),
      A("Yapmadığın üç şeyi ve bir aile bireyinin yapmadığı üç şeyi İngilizce yaz.", ["don't ile üç cümle", "doesn't ile üç cümle", "doesn't sonrası fiil yalın", "Zaman ifadesi ekledim"]),
      A("İki arkadaşın okul sonrası alışkanlıklarını konuştuğu 8 satırlık diyalog yaz.", ["Karşılıklı soru-cevap", "Yes, I do / No, I don't gibi kısa cevaplar", "he/she için does", "Anlamlı akış"])
    ],
    uret: n => uret("i7", [
      () => { const o = sec([["I", "don't"], ["You", "don't"], ["We", "don't"], ["They", "don't"], ["He", "doesn't"], ["She", "doesn't"], ["My brother", "doesn't"], ["My classmates", "don't"]]), f = sec(["play tennis", "study at night", "take the bus", "watch TV", "drink coffee", "stay up late"]); return S(1, `${o[0]} ___ ${f}.`, [o[1], o[1] === "don't" ? "doesn't" : "don't", "isn't", "not"], `${o[0]} → ${o[1]}.`); },
      () => { const o = sec([["you", "Do"], ["they", "Do"], ["we", "Do"], ["he", "Does"], ["she", "Does"], ["your teacher", "Does"], ["your parents", "Do"]]), f = sec(["get up early", "walk to school", "take notes", "read at night", "go shopping at weekends"]); return S(1, `___ ${o[0]} ${f}?`, [o[1], o[1] === "Do" ? "Does" : "Do", "Is", "Are"], `${o[0]} → ${o[1]}.`); },
      () => { const f = sec(FIIL.filter(x => !["do", "have", "get", "make"].includes(x[0]))), o = sec(["He", "She", "Ece"]); return S(2, `“${o} ${f[1]}.” cümlesinin olumsuzu hangisidir?`, [`${o} doesn't ${f[0]}.`, `${o} doesn't ${f[1]}.`, `${o} don't ${f[0]}.`, `${o} isn't ${f[0]}.`], `doesn't + yalın fiil (${f[0]}).`); },
      () => { const s = sec([["At 7 a.m.", "What time do you get up?"], ["In the library.", "Where do you study?"], ["By bus.", "How do you go to school?"], ["With my cousin.", "Who do you study with?"], ["Twice a week.", "How often do you play football?"], ["Because I like it.", "Why do you read every night?"]]); const tum = ["What time do you get up?", "Where do you study?", "How do you go to school?", "Who do you study with?", "How often do you play football?", "Why do you read every night?"]; return sik(2, `Cevap “${s[0]}” ise soru hangisidir?`, s[1], tum, `${s[1]} — ${s[0]}`); }
    ], n),
    kartlar: [["do not (kısa hâli)", "don't"], ["does not (kısa hâli)", "doesn't"], ["ne zaman", "When"], ["nerede", "Where"], ["nasıl", "How"], ["neden", "Why"], ["kim", "Who"], ["ne", "What"], ["saat kaçta", "What time"], ["ne sıklıkla", "How often"], ["Çünkü", "Because"], ["Evet, yaparım. (kısa cevap)", "Yes, I do."], ["Hayır, o (kız) yapmaz.", "No, she doesn't."]]
  };

  // =====================================================================
  // i8 · Sıklık zarfları ve zaman ifadeleri
  // =====================================================================
  // [sözcük, Türkçesi]
  const SIKLIK = [["always", "her zaman"], ["usually", "genellikle"], ["often", "sık sık"], ["sometimes", "bazen"], ["occasionally", "ara sıra"], ["rarely", "nadiren"], ["never", "asla, hiç"]];
  const ZAMAN = [["every day", "her gün"], ["on weekdays", "hafta içi"], ["at weekends", "hafta sonları"], ["on Sundays", "pazar günleri"], ["once a week", "haftada bir"], ["twice a week", "haftada iki kez"], ["three times a week", "haftada üç kez"], ["once every two weekends", "iki hafta sonunda bir"], ["in the mornings", "sabahları"], ["after school", "okuldan sonra"]];
  const i8 = {
    id: "i8", ad: "Sıklık Zarfları ve Zaman İfadeleri", sayfa: "42-45",
    anlatim: `<p>Bir şeyi <b>ne kadar sık</b> yaptığını söylemek için sıklık zarfları kullanılır.</p>
<h3>1) Sıklık zarfları</h3>
${tablo(["Zarf", "Anlamı", "Yaklaşık oran (ek bilgi)"], [["always", "her zaman", "%100"], ["usually", "genellikle", "%80-90"], ["often", "sık sık", "%70"], ["sometimes", "bazen", "%50"], ["occasionally", "ara sıra", "%30"], ["rarely", "nadiren", "%10"], ["never", "asla", "%0"]])}
<h3>2) Cümledeki yeri</h3>
<ul><li><b>Asıl fiilden önce:</b> I <b>usually</b> walk to school.</li>
<li><b>am / is / are'dan sonra:</b> She is <b>always</b> on time.</li>
<li><b>don't / doesn't'tan sonra:</b> He doesn't <b>often</b> watch TV.</li>
<li><b>sometimes / usually</b> cümle başında da olabilir: <b>Sometimes</b> I read in bed.</li></ul>
<h3>3) never olumsuzdur</h3>
<p>never zaten olumsuz anlam verir; don't ile birlikte kullanılmaz: I <b>never</b> skip breakfast. (“I don't never” yanlış.) he/she ile fiil yine -s alır: She <b>never skips</b> breakfast.</p>
<h3>4) Zaman ifadeleri (çoğunlukla cümle sonunda)</h3>
${tablo(["İfade", "Anlamı"], ZAMAN)}
<p>Kalıp: <b>once</b> (bir kez), <b>twice</b> (iki kez), <b>three times</b> + <b>a day / a week / a month</b>.</p>
<h3>5) Soru</h3>
${ornek([["How often do you revise? — Twice a week.", "Ne sıklıkla tekrar edersin?"], ["What does he do at weekends? — He goes swimming.", "Hafta sonları ne yapar?"], ["Do you ever study in a group? — Yes, sometimes.", "Hiç grupla çalışır mısın? (ever: ek bilgi)"]])}
${karistirma(["<b>every day</b> (her gün) zaman ifadesidir; <b>everyday</b> bitişik yazılırsa “günlük, sıradan” sıfatıdır (ek bilgi).", "Günler <b>on</b> alır: on Monday. Saat <b>at</b> alır: at 5 p.m.", "<b>rarely</b> da olumsuza yakın anlamlıdır; not eklenmez."])}
${ozet(["Zarf fiilden önce, to be'den sonra.", "never + olumlu fiil.", "once / twice / three times a week.", "Ne sıklık sorusu: How often?"])}`,
    basit: `<p>Bir pil göstergesi düşün: <b>always</b> dolu, <b>sometimes</b> yarım, <b>never</b> boş.</p><p>Yeri: fiilin <b>önüne</b> (I often read), ama am/is/are varsa <b>arkasına</b> (I am often tired).</p>`,
    maddeler: ["Sıklık zarflarını çoktan aza sıraladım", "Zarfın fiille ve to be ile yerini gösterdim", "never'ın not istemediğini açıkladım", "once / twice / times a week kullandım", "How often ile soru sordum"],
    sorular: [
      q(1, "“always” ne demektir?", "her zaman|bazen|nadiren|hiç", "always = her zaman."),
      q(1, "“rarely” ne demektir?", "nadiren|genellikle|sık sık|her zaman", "rarely = nadiren."),
      q(1, "“Haftada iki kez” hangisidir?", "twice a week|once a week|two a week|second week", "twice = iki kez."),
      q(1, "“at weekends” ne demektir?", "hafta sonları|hafta içi|her gün|geçen hafta", "weekend = hafta sonu."),
      q(1, "Hangisi en SIK anlatır?", "always|often|sometimes|rarely", "always %100."),
      q(1, "Hangisi “hiç” anlamına gelir?", "never|often|usually|sometimes", "never."),
      k(1, "İngilizce yaz: genellikle", "usually", "usually = genellikle."),
      q(2, "Hangi cümle doğrudur?", "I usually study after dinner.|I study usually after dinner.|Usually study I after dinner.|I after dinner study usually.", "Zarf asıl fiilden önce."),
      q(2, "Hangi cümle doğrudur?", "He is always late.|He always is late.|He is late always is.|Always he late is.", "to be'den sonra."),
      q(2, "Hangi cümle doğrudur?", "She never eats fast food.|She doesn't never eat fast food.|She never eat fast food.|She eats never fast food.", "never + eats; not yok."),
      q(2, "“occasionally” sözcüğüne en yakın anlamlı olan:", "sometimes|always|never|usually", "ara sıra ≈ bazen."),
      q(2, "“always” sözcüğünün zıttı:", "never|usually|often|every day", "always ↔ never."),
      q(2, "“How often do you go swimming?” — Uygun cevap:", "Once a week.|In the pool.|With my dad.|Because it is fun.", "Sıklık sorulur."),
      q(2, "We go to the park ___ Sundays.", "on|at|in|to", "on + gün."),
      k(2, "İngilizce yaz: haftada bir", "once a week", "once a week."),
      q(2, "“My brother doesn't often cook.” ne demektir?", "Ağabeyim sık yemek yapmaz.|Ağabeyim hiç yemek yapmaz.|Ağabeyim sık sık yemek yapar.|Ağabeyim bazen yemek yemez.", "doesn't often = sık değil."),
      q(3, "Sıklığa göre (çoktan aza) doğru sıra hangisidir?", "always – usually – sometimes – never|usually – always – never – sometimes|sometimes – always – usually – never|never – sometimes – usually – always", "Çoktan aza."),
      q(3, "Ela 5 okul gününün 5'inde de otobüse biniyor. Hangisi doğrudur?", "Ela always takes the bus on weekdays.|Ela rarely takes the bus on weekdays.|Ela sometimes takes the bus on weekdays.|Ela never takes the bus on weekdays.", "Her seferinde = always."),
      k(3, "Sözcükleri sıraya koy: never / Ali / his homework / forgets", "Ali never forgets his homework.", "Özne + never + fiil."),
      q(3, "Hangisinde hata vardır?", "They are go often to the cinema.|They often go to the cinema.|They are often at the cinema.|Sometimes they go to the cinema.", "are gerekmez: They often go."),
      q(3, "“once every two weekends” ne demektir?", "iki hafta sonunda bir|her hafta sonu iki kez|haftada iki kez|iki günde bir", "Her iki hafta sonunda bir defa."),
      q(2, "“on weekdays” hangi günleri anlatır?", "Pazartesiden cumaya|Yalnız cumartesi ve pazar|Yalnız pazar|Yalnız tatil günleri", "weekdays = hafta içi.")
    ],
    acik: [
      A("Yedi sıklık zarfının en az beşiyle kendinle ilgili birer cümle yaz.", ["Zarflar doğru yerde", "never'da not yok", "Bir to be cümlesi var", "Cümleler anlamlı"]),
      A("Haftalık programını İngilizce anlat (once / twice / three times a week kullan).", ["En az iki sıklık kalıbı", "on + gün kullandım", "at weekends ya da on weekdays", "Simple Present doğru"]),
      A("Arkadaşınla “How often…?” sorularıyla kısa bir röportaj yaz.", ["En az dört soru", "Cevaplar sıklık bildiriyor", "do / does doğru", "Sonunda bir özet cümlesi (he/she + -s)"])
    ],
    uret: n => uret("i8", [
      () => { const w = sec(SIKLIK); return sik(1, `“${w[0]}” ne demektir?`, w[1], SIKLIK.map(x => x[1]).filter(x => !(["bazen", "ara sıra"].includes(w[1]) && ["bazen", "ara sıra"].includes(x))), `${w[0]} = ${w[1]}.`); },
      () => { const w = sec(ZAMAN); return sik(2, `“${w[1]}” İngilizcede hangisidir?`, w[0], ZAMAN.map(x => x[0]), `${w[1]} = ${w[0]}.`); },
      () => { const z = sec(["always", "usually", "often", "never", "rarely", "sometimes"]), [o, f, y] = sec([["She", "takes", "notes"], ["He", "does", "his homework"], ["Mina", "makes", "her bed"], ["My father", "cooks", "dinner"]]); return S(2, `Doğru sıralama hangisidir? (${z})`, [`${o} ${z} ${f} ${y}.`, `${o} ${f} ${z} ${y}.`, `${o} is ${z} ${f} ${y}.`, `${o} ${z} is ${f} ${y}.`], "Sıklık zarfı asıl fiilden önce gelir."); }
    ], n),
    kartlar: [...SIKLIK.filter(x => x[0] !== "occasionally"), ...ZAMAN]
  };

  // =====================================================================
  // i9 · Hâl zarfları (adverbs of manner)
  // =====================================================================
  // Soru ve kartlarda eş anlamlı çiftlerden yalnız biri (quickly, quietly) kullanılır.
  const HAL_SORU = HAL.filter(x => !["fast", "silently"].includes(x[0]));
  const i9 = {
    id: "i9", ad: "Hâl Zarfları: slowly, carefully, well", sayfa: "38-43",
    anlatim: `<p>Bir işi <b>nasıl</b> yaptığımızı hâl zarfları (adverbs of manner) anlatır: I read <b>quietly</b>. (Sessizce okurum.)</p>
<h3>1) Sıfat ve zarf farkı</h3>
<ul><li><b>Sıfat</b> ismi niteler: a <b>careful</b> student (dikkatli öğrenci).</li><li><b>Zarf</b> fiili niteler: She writes <b>carefully</b> (dikkatlice yazar).</li></ul>
<h3>2) Zarf nasıl yapılır?</h3>
${tablo(["Kural", "Örnek"], [["sıfat + -ly", "slow → slowly, quick → quickly, neat → neatly"], ["-ful + ly (çift l)", "careful → carefully"], ["sessiz + y → -ily", "happy → happily, easy → easily"], ["düzensiz", "good → well"], ["değişmez", "fast → fast, hard → hard"]])}
<h3>3) Sık kullanılan zarflar</h3>
${tablo(["Zarf", "Anlamı"], HAL.map(h => [h[0], h[2]]))}
<h3>4) Cümledeki yeri</h3>
<p>Çoğunlukla fiilden ya da fiil + nesneden <b>sonra</b> gelir:</p>
${ornek([["He speaks slowly.", "Yavaş konuşur."], ["I do my homework carefully.", "Ödevimi dikkatle yaparım."], ["She plays the piano well.", "İyi piyano çalar."], ["They work hard.", "Sıkı çalışırlar."]])}
<p>Fiil ile nesnenin arasına konmaz: “She plays well the piano” yanlıştır.</p>
<p><b>Ek bilgi:</b> Sonu -ly olan her sözcük zarf değildir (friendly = cana yakın, sıfattır). <b>hardly</b> ise “neredeyse hiç” demektir.</p>
${karistirma(["<b>good</b> sıfat, <b>well</b> zarf: a good singer / sings well.", "<b>hard</b> (sıkı) ≠ <b>hardly</b> (neredeyse hiç).", "<b>quickly</b> (hızlıca) ↔ <b>slowly</b> (yavaşça). <b>quietly</b> (sessizce) ile <b>quickly</b> karışmasın."])}
${ozet(["Nasıl? sorusuna cevap verir.", "Genelde sıfat + ly.", "good → well; fast, hard değişmez.", "Fiilden ya da nesneden sonra."])}`,
    basit: `<p>Sıfat “<b>nasıl biri?</b>”, zarf “<b>nasıl yapıyor?</b>” sorusuna cevap verir.</p><p>He is slow. (Yavaş biri.) → He walks slow<b>ly</b>. (Yavaş yürür.)</p>`,
    maddeler: ["Sıfat ile zarfın farkını örnekle anlattım", "-ly ve -ily kurallarını gösterdim", "good → well, fast, hard örneklerini söyledim", "Zarfın cümledeki yerini gösterdim", "Ders çalışmamı zarflarla anlattım"],
    sorular: [
      q(1, "“slowly” ne demektir?", "yavaşça|hızlıca|sessizce|dikkatlice", "slow = yavaş."),
      q(1, "“carefully” ne demektir?", "dikkatlice|dikkatsizce|kolayca|yüksek sesle", "careful = dikkatli."),
      q(1, "quick → ___", "quickly|quickily|quicky|quickely", "sıfat + ly."),
      q(1, "good → ___ (zarf)", "well|goodly|gooder|goodily", "good'un zarfı well."),
      q(1, "“slowly” sözcüğünün zıttı:", "quickly|quietly|carefully|neatly", "yavaş ↔ hızlı."),
      k(1, "Zarfı yaz: careful", "carefully", "careful + ly."),
      k(1, "Zarfı yaz: happy", "happily", "y → ily."),
      q(2, "She makes her bed ___.", "neatly|neat|neater|neatness", "Fiili niteleyen zarf."),
      q(2, "He is a ___ student.", "careful|carefully|care|carefulness", "İsmi niteleyen sıfat."),
      q(2, "Please speak ___. The baby is sleeping.", "quietly|loudly|quickly|hard", "Bebek uyuyor: sessizce."),
      q(2, "My sister sings very ___.", "well|good|nicey|goodly", "sing well."),
      q(2, "Hangi cümle doğrudur?", "He runs fast.|He runs fastly.|He fast runs.|He is run fast.", "fast değişmez."),
      q(2, "Hangi sözcük sıfat da zarf da olabilir?", "hard|careful|slowly|happy", "hard work / work hard."),
      q(2, "easy → ___", "easily|easyly|easly|easy-ly", "y → ily."),
      q(3, "Hangi cümle doğrudur?", "She reads the text carefully.|She reads carefully the text.|She carefully reads carefully.|She reads the text careful.", "Zarf nesneden sonra."),
      q(3, "“Mert studies hard.” ne demektir?", "Mert sıkı ders çalışır.|Mert neredeyse hiç çalışmaz.|Mert zor bir dersi okur.|Mert sert konuşur.", "hard = çok çaba göstererek."),
      q(3, "Hangisi zarf DEĞİLDİR?", "friendly|quickly|silently|neatly", "friendly bir sıfattır."),
      q(3, "“How does Ece take notes?” — Uygun cevap:", "Quickly and neatly.|In the classroom.|Every day.|Her science notes.", "How = nasıl."),
      q(3, "Hangisinde hata vardır?", "I can swim good.|I can swim well.|I am a good swimmer.|I swim fast.", "swim well olmalı."),
      k(3, "Sözcükleri sıraya koy: carefully / listens / Efe / to the teacher", "Efe listens to the teacher carefully.;Efe listens carefully to the teacher.", "Zarf nesneden sonra ya da fiilden hemen sonra (to'dan önce)."),
      q(2, "“silently” ne demektir?", "ses çıkarmadan|neşeyle|aceleyle|sık sık", "silent = sessiz."),
      q(2, "Hangi soru hâl zarfıyla cevaplanır?", "How do you study?|Where do you study?|When do you study?|Who do you study with?", "How → nasıl.")
    ],
    acik: [
      A("Ders çalışma ve sınıftaki davranışlarını 6 farklı hâl zarfıyla İngilizce anlat.", ["En az altı zarf", "Zarflar fiilden/nesneden sonra", "well ya da hard kullandım", "Simple Present doğru"]),
      A("careful – carefully ve good – well çiftleriyle birer sıfat, birer zarf cümlesi yaz.", ["careful isimle / to be ile", "carefully fiille", "good isimle / to be ile", "well fiille"]),
      A("Aileden birinin işlerini nasıl yaptığını anlat (ör. yemek, araba, konuşma).", ["he / she + -s", "En az dört zarf", "Anlamlı örnekler", "Bir olumsuz cümle"])
    ],
    uret: n => uret("i9", [
      () => { const h = sec(HAL_SORU.filter(x => x[0] !== x[1])); return sik(1, `“${h[1]}” sıfatının zarfı hangisidir?`, h[0], [h[1], h[1] + "ly", h[1] + "ily", h[1] + "er", h[1] + "y"], `${h[1]} → ${h[0]}.`); },
      () => { const h = sec(HAL_SORU); return sik(1, `“${h[0]}” ne demektir?`, h[2], HAL_SORU.map(x => x[2]), `${h[0]} = ${h[2]}.`); },
      () => { const h = sec(HAL_SORU); return sik(2, `“${h[2]}” İngilizcede zarf olarak hangisidir?`, h[0], HAL_SORU.map(x => x[0]), `${h[2]} = ${h[0]}.`); }
    ], n),
    kartlar: HAL_SORU.map(h => [h[0], h[2]])
  };

  // =====================================================================
  // i10 · Ders çalışma alışkanlıkları, günlük ifadeler, kültür
  // =====================================================================
  const IFADE = [["Bright and early!", "Sabah erkenden!"], ["I call it a day!", "Bugünlük bu kadar, paydos!"], ["Hit the books!", "Derslerin başına geç!"], ["I learn by heart.", "Ezberlerim."], ["Work hard, play later!", "Önce sıkı çalış, sonra eğlen!"]];
  const SOZCUK = [["plan", "planlamak"], ["repeat", "tekrar etmek"], ["focus", "odaklanmak"], ["highlight", "önemli yerin altını çizmek, işaretlemek"], ["participate", "katılmak (etkinliğe)"], ["review", "gözden geçirmek"], ["classmate", "sınıf arkadaşı"], ["friendship", "arkadaşlık"], ["habit", "alışkanlık"], ["schedule", "program, çizelge"], ["household chores", "ev işleri"], ["extracurricular activity", "ders dışı etkinlik"], ["achieve a goal", "hedefe ulaşmak"], ["manage time", "zamanı yönetmek"]];
  const i10 = {
    id: "i10", ad: "Ders Çalışma, Günlük İfadeler ve Kültür", sayfa: "37, 46-50",
    anlatim: `<p>Bu konuda öğrencilerin günlük konuşmada kullandığı kalıplar, çalışma sözcükleri ve farklı ülkelerde okul hayatı var.</p>
<h3>1) Social language: kalıp ifadeler</h3>
<p>Bu kalıplar sözcük sözcük çevrilmez; bütün olarak öğrenilir.</p>
${tablo(["İfade", "Anlamı", "Ne zaman söylenir?"], [["Bright and early!", "Sabah erkenden!", "Güne erken başlarken: Let's meet bright and early."], ["call it a day", "işi o gün için bitirmek", "Yorulunca: We're tired. Let's call it a day."], ["hit the books", "ciddi ders çalışmaya başlamak", "Sınavdan önce: I need to hit the books."], ["learn by heart", "ezberlemek", "I learn the dates by heart."], ["Work hard, play later!", "Önce iş, sonra eğlence", "Birini çalışmaya teşvik ederken"]])}
<h3>2) Study routines: çalışma sözcükleri</h3>
${tablo(["Sözcük", "Anlamı"], SOZCUK)}
<p><b>Sınav öncesi iyi alışkanlıklar:</b> plan your time, take notes, highlight key points, study with a group, have a healthy breakfast, sleep well, review before the exam.</p>
<p><b>Ek bilgi (eşdizim):</b> <b>do</b> homework, <b>make</b> a plan, <b>take</b> notes, <b>have</b> a break, <b>pay</b> attention.</p>
<h3>3) Kültür ve günlük rutin</h3>
<p>Kitapta iki öğrencinin günü karşılaştırılır:</p>
${tablo(["", "Akio (Japonya)", "Lilja (Finlandiya)"], [["Kalkış", "6 a.m.", "7 a.m."], ["Kıyafet", "okul forması", "rahat günlük kıyafet"], ["Okula gidiş", "trenle", "bisikletle"], ["Okuldan sonra", "sınıf temizliği, robotik kulübü, sınava hazırlık kursu", "fotoğraf kulübü, ev işi, keman çalışması"], ["Öne çıkan", "disiplin, akademik başarı", "takım çalışması, yaratıcılık, doğa, aile"]])}
<p>Karşılaştırma için: Akio wears a uniform, <b>but</b> Lilja wears casual clothes. <b>Both</b> of them have breakfast.</p>
<h3>4) Teknoloji ve eğitim</h3>
<p>Kitaptaki “Digital Transformation in Education” projesi öğrencilere ve öğretmenlere çevrim içi platformlar sunar. Öğrenci videolarla <b>kendi hızında</b> çalışır ve zayıf olduğu konuyu görür; öğretmen de yeni yöntemler öğrenir ve gelişimi izler. Amaç herkese eşit öğrenme fırsatı vermektir.</p>
<h3>5) Pronunciation</h3>
<ul><li><b>e</b> sesi (bed): relax, bed, get, generally, friend.</li><li><b>f</b>: friend, after, phone (ph da “f” okunur).</li><li><b>g</b> iki sesli olabilir: get, go, bag (sert “g”); generally, village, gem (“c” gibi).</li><li><b>h</b>: home, have, household. “hour” sözcüğünde h okunmaz (ek bilgi).</li></ul>
${karistirma(["<b>call it a day</b> “bir güne ad vermek” değil, “paydos etmek”tir.", "<b>hit the books</b> kitaba vurmak değil, derse gömülmektir.", "<b>repeat</b> (tekrar etmek) ile <b>review</b> (gözden geçirmek) yakın anlamlıdır."])}
${ozet(["Beş kalıp ifadeyi anlamıyla bil.", "take notes, have a break, make a plan.", "Karşılaştırmada but ve both.", "g: get (sert), generally (c gibi)."])}`,
    basit: `<p>Kalıplar Türkçedeki deyimler gibidir: “paydos!” = <b>call it a day</b>, “derse gömül!” = <b>hit the books</b>, “kuş gibi erkenden” havası = <b>bright and early</b>.</p>`,
    maddeler: ["Beş kalıp ifadeyi birer örnekle söyledim", "En az sekiz çalışma sözcüğünü Türkçesiyle söyledim", "Akio ve Lilja'nın günlerinden iki fark, bir benzerlik söyledim", "Dijital platformun iki yararını anlattım", "g harfinin iki okunuşuna örnek verdim"],
    sorular: [
      q(1, "“Bright and early” ne anlatır?", "Sabah erkenden|Gece geç saatte|Öğle arasında|Güneşli bir tatilde", "Erken saat."),
      q(1, "We have studied for five hours. Let's ___.", "call it a day|hit the books|get up bright and early|learn by heart", "Paydos: call it a day."),
      q(1, "I have an exam tomorrow. I need to ___.", "hit the books|call it a day|skip breakfast|watch TV all night", "hit the books: çalışmaya başlamak."),
      q(1, "“learn by heart” ne demektir?", "ezberlemek|sevmek|unutmak|tahmin etmek", "Ezber."),
      q(1, "“take notes” ne demektir?", "not almak|not vermek|mesaj silmek|mola vermek", "take notes."),
      q(1, "“Work hard, play later!” neyi öğütler?", "Önce çalışmayı, sonra eğlenmeyi|Hiç eğlenmemeyi|Önce oyunu, sonra işi|Geç saate kadar oynamayı", "Önce iş."),
      k(1, "İngilizce yaz: alışkanlık", "habit;a habit", "habit."),
      q(2, "“highlight” ne demektir?", "önemli yeri işaretlemek|ışığı kapatmak|sayfayı yırtmak|yüksek sesle gülmek", "Fosforlu kalemle vurgulamak."),
      q(2, "Hangisi ile “participate” kullanılmaz?", "in coffee|in a discussion|in a ceremony|in classroom activities", "participate in + etkinlik."),
      q(2, "Hangi eşleştirme doğrudur?", "have a break|do a break|make a break|be a break", "have a break = mola vermek."),
      q(2, "Akio okula nasıl gider?", "By train|By bike|On foot|By car", "Akio trenle gider."),
      q(2, "Lilja okula nasıl gider?", "She cycles.|She takes the train.|She takes the bus.|Her father drives her.", "Bisikletle."),
      q(2, "Kitaba göre Akio okuldan sonra hangi kulübe gider?", "Robotics|Photography|Cooking|Football", "Robotik kulübü."),
      q(2, "Akio wears a uniform, ___ Lilja wears casual clothes.", "but|because|so|or", "Karşıtlık: but."),
      q(2, "Hangisinde “g” harfi “c” gibi okunur?", "generally|get|go|bag", "generally /dʒ/."),
      q(3, "Dijital eğitim platformunun öğrenciye yararı hangisidir?", "Kendi hızında çalışıp zayıf konusunu görebilmesi|Hiç ders çalışmadan geçmesi|Öğretmene gerek kalmaması|Yalnız oyun oynayabilmesi", "Kendi hızında öğrenme."),
      q(3, "Projenin ana amacı hangisidir?", "Eğitim kalitesini artırıp eşit fırsat sağlamak|Okulları kapatmak|Yalnız öğretmenlere video izletmek|Sınavları kaldırmak", "Kalite ve eşitlik."),
      q(3, "“Akio and Lilja both have breakfast.” ne demektir?", "İkisi de kahvaltı yapar.|Yalnız biri kahvaltı yapar.|İkisi de kahvaltı yapmaz.|Birlikte aynı evde kahvaltı yaparlar.", "both = ikisi de."),
      q(3, "Hangi öğrenci “work hard, play later” yaklaşımını uyguluyor?", "Ödevini bitirip sonra oyun oynayan|Sınav gecesi film izleyen|Ödevini hep erteleyen|Derste uyuyan", "Önce iş."),
      q(3, "Hangisi sınavdan önceki gece için İYİ bir alışkanlık değildir?", "staying up too late|reviewing your notes|sleeping well|planning your time", "Geç yatmak zararlı."),
      k(3, "Sözcükleri sıraya koy: a day / call / let's / it", "Let's call it a day.;Let us call it a day.", "Let's + yalın fiil."),
      q(2, "“extracurricular activities” ne demektir?", "ders dışı etkinlikler|ek sınavlar|ev işleri|okul kuralları", "Müfredat dışı etkinlikler.")
    ],
    acik: [
      A("Sınav haftasında nasıl çalıştığını İngilizce anlat; en az iki kalıp ifade kullan.", ["İki kalıp ifade doğru anlamda", "En az üç çalışma sözcüğü", "Sıklık zarfı kullandım", "Sıralama sözcüğü var"]),
      A("Kendi gününle Akio ya da Lilja'nın gününü İngilizce karşılaştır.", ["but kullandım", "both kullandım", "En az iki fark", "Simple Present ve -s doğru"]),
      A("Bir çevrim içi eğitim platformuna eklenmesini istediğin özelliği İngilizce öner.", ["I suggest adding… / We need… gibi öneri cümlesi", "Özelliği açıkladım", "Öğrenciye yararını yazdım", "can kullandım"])
    ],
    uret: n => uret("i10", [
      () => { const i = sec(IFADE); return sik(1, `“${i[0]}” ne demektir?`, i[1], IFADE.map(x => x[1]), `${i[0]} = ${i[1]}`); },
      () => { const w = sec(SOZCUK); return sik(1, `“${w[0]}” ne demektir?`, w[1], SOZCUK.map(x => x[1]), `${w[0]} = ${w[1]}.`); },
      () => { const w = sec(SOZCUK); return sik(2, `“${w[1]}” İngilizcede hangisidir?`, w[0], SOZCUK.map(x => x[0]), `${w[1]} = ${w[0]}.`); }
    ], n),
    kartlar: [...IFADE, ...SOZCUK]
  };

  const ders = window.DERSLER.find(d => d.id === "ingilizce");
  ders.uniteler.push({ id: "ing-t2", ad: "Theme 2: Classroom Life", konular: [i6, i7, i8, i9, i10] });
})();
