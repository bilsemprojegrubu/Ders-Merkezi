// Yabancı Dil: İngilizce yolu, kalıp ifadeler (deyimler) ve kelime ekleri.
(function () {
  let a = null;
  // [ifade, Türkçesi, örnek cümle]
  const DEYIM = [
    ["bright and early", "sabah erkenden", "We left bright and early."], ["call it a day", "bugünlük bu kadar demek, işi bırakmak", "I'm tired, let's call it a day."],
    ["a piece of cake", "çocuk oyuncağı", "The test was a piece of cake."], ["break a leg", "bol şans", "You have a show tonight? Break a leg!"],
    ["under the weather", "keyifsiz, biraz hasta", "I'm feeling under the weather."], ["once in a blue moon", "kırk yılda bir", "He calls me once in a blue moon."],
    ["hit the books", "derse gömülmek", "I have to hit the books tonight."], ["hit the sack", "yatmaya gitmek", "It's late, I'll hit the sack."],
    ["on cloud nine", "çok mutlu, havalara uçmuş", "She was on cloud nine."], ["cost an arm and a leg", "çok pahalı olmak", "That phone costs an arm and a leg."],
    ["keep an eye on", "göz kulak olmak", "Can you keep an eye on my bag?"], ["make up your mind", "karar vermek", "Come on, make up your mind!"],
    ["no pain, no gain", "emek olmadan kazanç olmaz", "Keep practising: no pain, no gain."], ["better late than never", "geç olsun güç olmasın", "You're here! Better late than never."],
    ["in a nutshell", "kısacası", "In a nutshell, we won."], ["out of the blue", "durup dururken", "He called me out of the blue."],
    ["learn by heart", "ezberlemek", "Learn these words by heart."], ["lend a hand", "yardım etmek", "Could you lend me a hand?"],
    ["take it easy", "sakin ol, kendini yorma", "Take it easy, there's no hurry."], ["get the hang of", "bir şeyin püf noktasını kapmak", "You'll soon get the hang of it."],
    ["on the same page", "aynı fikirde, aynı şeyi anlamış", "Are we on the same page?"], ["the tip of the iceberg", "buz dağının görünen kısmı", "This is just the tip of the iceberg."],
    ["see eye to eye", "aynı görüşte olmak", "We don't see eye to eye."], ["speak of the devil", "iyi insan lafının üstüne gelir", "Speak of the devil, here he is!"],
    ["so far, so good", "şimdilik her şey yolunda", "How is it going? So far, so good."], ["give it a try", "bir dene", "It looks hard, but give it a try."],
    ["what's up?", "naber?", "Hey, what's up?"], ["never mind", "boş ver, önemli değil", "Never mind, I found it."],
    ["it's up to you", "sana kalmış", "Pizza or pasta? It's up to you."], ["as soon as possible", "en kısa sürede", "Call me as soon as possible."]];
  // [ek, ne yapar, örnek]
  const EK = [
    ["-er / -or", "işi yapan kişi", "teach → teacher, act → actor"], ["-ness", "sıfatı isim yapar (-lik)", "happy → happiness"], ["-ful", "“dolu, -li” sıfatı yapar", "care → careful"],
    ["-less", "“-siz” sıfatı yapar", "home → homeless"], ["-ly", "sıfatı zarf yapar (-ce, nasıl?)", "slow → slowly"], ["-tion / -sion", "fiili isim yapar", "educate → education, decide → decision"],
    ["-ment", "fiili isim yapar (-me)", "move → movement"], ["-able", "“-ebilir” sıfatı yapar", "read → readable"], ["-ous", "“özellikli” sıfat yapar", "danger → dangerous"],
    ["-ist", "bir işle uğraşan kişi", "art → artist"], ["-est", "“en” (üstünlük)", "tall → tallest"], ["-ing", "şu an yapılan iş ya da isim-fiil", "swim → swimming"], ["-ed", "düzenli fiillerde geçmiş zaman", "play → played"],
    ["un-", "olumsuz yapar", "happy → unhappy"], ["re-", "yeniden", "write → rewrite"], ["dis-", "tersini anlatır", "like → dislike"], ["pre-", "önceden", "view → preview"],
    ["im- / in-", "olumsuz yapar", "possible → impossible, correct → incorrect"], ["mis-", "yanlış şekilde", "understand → misunderstand"], ["over-", "aşırı", "sleep → oversleep"]];
  const karis = d => { const x = d.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  const soyle = m => { if (!window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(m); u.lang = "en-US"; u.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(u); };
  const TUR = {
    deyim: { ad: "💬 Kalıp ifadeler", liste: DEYIM, soru: "Bu ifade ne demek?" },
    ek: { ad: "🧩 Kelime ekleri", liste: EK, soru: "Bu ek ne yapar?" }
  };

  function calis(tur) {
    const t = TUR[tur], sorular = karis(t.liste).slice(0, 10);
    let no = 0, dogru = 0;
    function sor() {
      if (location.hash !== "#/dil/" + tur) return;
      if (no >= sorular.length) return a.sayfa(t.ad, "#/dil/" + tur, a.el("div", { class: "kart orta" }, a.el("h2", {}, `${dogru} / ${sorular.length} doğru`)),
        a.el("button", { class: "ana", onclick: () => calis(tur) }, "Bir daha"), a.el("button", { onclick: () => liste(tur) }, "Listeye dön"));
      const q = sorular[no++], sonuc = a.el("div", { "aria-live": "polite" });
      const secenekler = karis([q, ...karis(t.liste.filter(x => x !== q)).slice(0, 3)]).map(x => a.el("button", { class: "secenek", onclick: () => {
        secenekler.forEach((b, i) => { b.disabled = true; if (b.textContent === q[1]) b.classList.add("dogru"); });
        const bildi = x === q;
        if (bildi) dogru++;
        window.UI.say(a.veri, bildi ? 10 : 2); a.kaydet();
        sonuc.replaceChildren(a.el("div", { class: "kart" }, a.el("b", { class: bildi ? "iyi" : "kotu" }, bildi ? "Doğru! " : "Olmadı. "), `${q[0]} = ${q[1]}`, a.el("p", { class: "soluk" }, q[2])),
          a.el("button", { class: "ana", onclick: sor }, no >= sorular.length ? "Sonucu gör" : "Sıradaki"));
      } }, x[1]));
      a.sayfa(t.ad, "#/dil/" + tur, a.el("p", { class: "soluk" }, `Soru ${no} / ${sorular.length} · ${t.soru}`), a.el("div", { class: "kart orta" }, a.el("h2", {}, q[0])), secenekler, sonuc);
    }
    sor();
  }

  function liste(tur) {
    const t = TUR[tur];
    a.sayfa(t.ad, "#/dil/ingilizce", a.el("button", { class: "ana", onclick: () => calis(tur) }, "🎯 10 soruyla çalış"),
      t.liste.map(([x, anlam, ornek]) => a.el("div", { class: "kart" }, a.el("b", {}, x), " — " + anlam, a.el("p", { class: "soluk" }, ornek),
        tur === "deyim" ? a.el("button", { class: "hap", onclick: () => soyle(x + ". " + ornek) }, "🔊 Dinle") : null)));
  }

  // her ifadeyi karşılığına sürükle (5 çift)
  function surukleOyunu(tur) {
    const t = TUR[tur], sonra = a.el("div");
    a.sayfa("Sürükle eşleştir", "#/dil/ingilizce", window.SURUKLE.eslestir(a, karis(t.liste).slice(0, 5).map(([x, y]) => [x, y]),
      () => sonra.replaceChildren(a.el("button", { class: "ana", onclick: () => surukleOyunu(tur) }, "Yeni tur"))), sonra);
  }

  const DILLER = [["🇬🇧", "İngilizce", "#/dil/ingilizce"], ["🇩🇪", "Almanca"], ["🇫🇷", "Fransızca"]];
  function ana(tur) {
    if (Object.hasOwn(TUR, tur || "")) return liste(tur);
    if (tur === "ingilizce") return a.sayfa("İngilizce", "#/dil",
      a.bag("🗽 İngilizce yolu (basamak basamak)", "#/ingilizce", "ana"),
      a.el("button", { onclick: () => surukleOyunu("deyim") }, "🖐️ Sürükle eşleştir: kalıp ifadeler"),
      a.el("button", { onclick: () => surukleOyunu("ek") }, "🖐️ Sürükle eşleştir: kelime ekleri"),
      a.bag(TUR.deyim.ad, "#/dil/deyim"), a.bag(TUR.ek.ad, "#/dil/ek"));
    a.sayfa("Yabancı Dil", "#/",
      a.el("p", { class: "soluk" }, "Dil öğrenme bölümü. Okul İngilizcesi ve ders kitabı konuları “Dersler”de."),
      DILLER.map(([bayrak, ad, yol]) => yol
        ? a.el("a", { class: "kart dilkart", href: yol }, a.el("span", {}, bayrak), a.el("b", {}, ad))
        : a.el("div", { class: "kart dilkart yakinda" }, a.el("span", {}, bayrak), a.el("div", {}, a.el("b", {}, ad), a.el("div", { class: "soluk" }, "Yakında")))));
  }

  window.DIL = { baglan(arac) { a = arac; }, ana };
})();
