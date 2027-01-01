// İngilizce yolu: önce seviye testi, sonra sırayla açılan kısa dersler. İnternete bir şey gönderilmez.
(function () {
  const U = (ad, kelime, cumle) => ({ ad, kelime: kelime.split(";").map(x => x.split("=")), cumle: cumle.split(";").map(x => x.split("=")) });
  const UNITE = [
    U("Selamlaşma", "hello=merhaba;goodbye=hoşça kal;please=lütfen;thank you=teşekkür ederim;sorry=özür dilerim;morning=sabah;night=gece;friend=arkadaş;name=ad;welcome=hoş geldin",
      "My name is Ali=Benim adım Ali;Nice to meet you=Tanıştığımıza memnun oldum;How are you today=Bugün nasılsın;I am fine thank you=İyiyim, teşekkür ederim;What is your name=Senin adın ne;See you tomorrow=Yarın görüşürüz;Good morning teacher=Günaydın öğretmenim;This is my friend=Bu benim arkadaşım"),
    U("am / is / are", "student=öğrenci;teacher=öğretmen;mother=anne;father=baba;sister=kız kardeş;brother=erkek kardeş;happy=mutlu;tired=yorgun;hungry=aç;young=genç",
      "I am a student=Ben bir öğrenciyim;She is my sister=O benim kız kardeşim;We are very happy=Biz çok mutluyuz;He is not tired=O yorgun değil;Are you hungry=Aç mısın;They are at school=Onlar okulda;My father is a teacher=Babam bir öğretmen;Is your brother young=Erkek kardeşin genç mi"),
    U("Ülkeler ve diller", "country=ülke;language=dil;capital=başkent;Turkish=Türkçe;German=Almanca;French=Fransızca;Japan=Japonya;Spain=İspanya;England=İngiltere;city=şehir",
      "I am from Turkey=Ben Türkiyeliyim;Where are you from=Nerelisin;She speaks French=O Fransızca konuşur;Ankara is the capital of Turkey=Ankara Türkiye'nin başkentidir;He is from Japan=O Japonyalı;Do you speak German=Almanca konuşur musun;Spain is a beautiful country=İspanya güzel bir ülkedir;I live in a big city=Büyük bir şehirde yaşıyorum"),
    U("can / can't", "swim=yüzmek;cook=yemek pişirmek;draw=resim çizmek;ride=binmek;sing=şarkı söylemek;climb=tırmanmak;drive=araba sürmek;jump=zıplamak;read=okumak;write=yazmak",
      "I can swim very well=Çok iyi yüzebilirim;He cannot drive a car=O araba süremez;Can you ride a bike=Bisiklete binebilir misin;She can sing in English=O İngilizce şarkı söyleyebilir;We can read and write=Okuyup yazabiliriz;My mother can cook well=Annem iyi yemek pişirebilir;Can your brother draw=Erkek kardeşin resim çizebilir mi;They cannot climb that tree=Onlar o ağaca tırmanamaz"),
    U("Okul hayatı", "library=kütüphane;classroom=sınıf;lesson=ders;homework=ödev;break=teneffüs;exam=sınav;notebook=defter;board=tahta;club=kulüp;canteen=kantin",
      "The library is very quiet=Kütüphane çok sessiz;I have a lot of homework=Çok ödevim var;Our classroom is on the second floor=Sınıfımız ikinci katta;We have an exam on Monday=Pazartesi sınavımız var;Do you have your notebook=Defterin yanında mı;There is a canteen in my school=Okulumda bir kantin var;I want to join the chess club=Satranç kulübüne katılmak istiyorum;The lesson starts at nine=Ders dokuzda başlıyor"),
    U("Günlük rutin", "get up=kalkmak;wash=yıkamak;breakfast=kahvaltı;leave=ayrılmak;study=ders çalışmak;dinner=akşam yemeği;sleep=uyumak;usually=genellikle;always=her zaman;never=asla",
      "I get up at seven=Saat yedide kalkarım;She always has breakfast=O her zaman kahvaltı yapar;We usually walk to school=Genellikle okula yürürüz;He never sleeps late=O asla geç uyumaz;What time do you study=Saat kaçta ders çalışırsın;My father leaves home early=Babam evden erken çıkar;Do you watch television after dinner=Akşam yemeğinden sonra televizyon izler misin;She does her homework in the evening=O ödevini akşam yapar"),
    U("Yerler ve yol tarifi", "museum=müze;bridge=köprü;square=meydan;hospital=hastane;pharmacy=eczane;left=sol;right=sağ;straight=düz;near=yakın;opposite=karşısında",
      "Where is the museum=Müze nerede;Go straight and turn left=Düz git ve sola dön;The pharmacy is opposite the bank=Eczane bankanın karşısında;Is there a hospital near here=Yakında bir hastane var mı;Turn right at the square=Meydanda sağa dön;You can cross the bridge=Köprüden geçebilirsin;The park is next to our school=Park okulumuzun yanında;Excuse me how can I get there=Affedersiniz, oraya nasıl gidebilirim"),
    U("Geçmiş zaman", "yesterday=dün;last week=geçen hafta;visited=ziyaret etti;went=gitti;saw=gördü;ate=yedi;bought=satın aldı;played=oynadı;was=idi;ago=önce",
      "I visited my grandmother yesterday=Dün büyükannemi ziyaret ettim;We went to the cinema last week=Geçen hafta sinemaya gittik;She bought a new book=O yeni bir kitap aldı;Did you see the match=Maçı gördün mü;They played football after school=Okuldan sonra futbol oynadılar;I was at home two days ago=İki gün önce evdeydim;He did not eat his lunch=O öğle yemeğini yemedi;Where did you go yesterday=Dün nereye gittin")
  ];

  const karis = d => { const x = d.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  const sade = t => t.toLocaleLowerCase("en").replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim();
  const oku = t => { try { speechSynthesis.cancel(); const s = new SpeechSynthesisUtterance(t); s.lang = "en-US"; s.rate = 0.85; speechSynthesis.speak(s); } catch (e) { /* ses yok */ } };
  const durum = a => a.veri.ing || null;

  // tür: entr, tren, sirala, dinle, yaz
  function alistirma(u, tur) {
    const sec = d => d[Math.floor(Math.random() * d.length)];
    const [en, tr] = sec(tur === "sirala" ? u.cumle : tur === "yaz" ? u.kelime : u.kelime.concat(u.cumle));
    const havuz = u.kelime.some(x => x[0] === en) ? u.kelime : u.cumle;
    const celdir = i => karis(havuz.map(x => x[i]).filter(x => x !== (i ? tr : en))).slice(0, 3);
    return { tur, en, tr, secenek: tur === "entr" ? karis([tr, ...celdir(1)]) : tur === "tren" || tur === "dinle" ? karis([en, ...celdir(0)]) : null };
  }

  // Bir alıştırmayı gösterir; cevaplanınca bitti(dogruMu) çağrılır
  function goster(a, baslik, ust, q, bitti, bilmiyorum) {
    const sonuc = a.el("div", { "aria-live": "polite" }), alan = a.el("div");
    let kapali = false;
    const cevapla = dogru => {
      if (kapali) return; kapali = true;
      alan.querySelectorAll("button, input").forEach(x => x.disabled = true);
      sonuc.replaceChildren(a.el("div", { class: "kart" }, a.el("div", { class: dogru ? "iyi" : "kotu" }, dogru ? "Doğru! 🎉" : "Olmadı."), a.el("p", {}, q.en + " = " + q.tr), a.el("button", { onclick: () => oku(q.en) }, "🔊 Dinle")),
        a.el("button", { class: "ana", onclick: () => bitti(dogru) }, "Devam"));
    };
    let soru;
    if (q.tur === "entr") soru = ["Türkçesi hangisi?", q.en];
    else if (q.tur === "tren") soru = ["İngilizcesi hangisi?", q.tr];
    else if (q.tur === "dinle") soru = ["Duyduğunu seç", null];
    else if (q.tur === "yaz") soru = ["İngilizcesini yaz", q.tr];
    else soru = ["Kelimeleri sıraya diz", q.tr];
    if (q.secenek) {
      const dogru = q.tur === "entr" ? q.tr : q.en;
      alan.append(...q.secenek.map(s => a.el("button", { class: "secenek", onclick: e => { e.currentTarget.classList.add(s === dogru ? "dogru" : "yanlis"); cevapla(s === dogru); } }, s)));
    } else if (q.tur === "yaz") {
      const g = a.el("input", { type: "text", autocomplete: "off", autocapitalize: "off", placeholder: "İngilizce yaz" });
      alan.append(a.el("form", { onsubmit: e => { e.preventDefault(); if (sade(g.value)) cevapla(sade(g.value) === sade(q.en)); } }, g, a.el("button", { class: "ana" }, "Kontrol et")));
    } else {
      const secilen = [], cumle = a.el("div", { class: "kart karo-alan" }), kelimeler = a.el("div", { class: "karolar" });
      const dogruSira = q.en.split(" ");
      const guncelle = () => {
        secilen.splice(0, secilen.length, ...cumle.children);
        kontrol.disabled = secilen.length !== dogruSira.length;
      };
      karis(dogruSira).forEach(w => {
        const b = a.el("button", { class: "karo", onclick: () => { (b.parentNode === kelimeler ? cumle : kelimeler).append(b); guncelle(); } }, w);
        // sürükle: cümleye bırak, başka kelimenin üstüne bırakıp araya koy, geri çıkar
        window.SURUKLE.tasi(b, ".karo, .karo-alan, .karolar", h => {
          if (h.classList.contains("karo")) {
            const sagdaydi = b.parentNode === h.parentNode && [...h.parentNode.children].indexOf(b) < [...h.parentNode.children].indexOf(h);
            sagdaydi ? h.after(b) : h.before(b);
          } else h.append(b);
          guncelle();
        });
        kelimeler.append(b);
      });
      const kontrol = a.el("button", { class: "ana", disabled: true, onclick: () => cevapla(secilen.map(x => x.textContent).join(" ") === q.en) }, "Kontrol et");
      alan.append(cumle, kelimeler, kontrol);
    }
    a.sayfa(baslik, "#/ingilizce", a.el("p", { class: "soluk" }, ust),
      a.el("div", { class: "kart" }, a.el("div", { class: "soluk" }, soru[0]), soru[1] ? a.el("h2", {}, soru[1]) : a.el("button", { class: "ana", onclick: () => oku(q.en) }, "🔊 Tekrar dinle")),
      alan, bilmiyorum && !kapali ? a.el("button", { onclick: () => bitti(false) }, "Bilmiyorum") : null, sonuc);
    if (q.tur === "dinle") oku(q.en);
  }

  function seviyeTesti(a) {
    let unite = 0, no = 0, dogru = 0, toplam = 0;
    const turler = ["entr", "tren", "sirala"];
    const bitir = () => {
      const s = Math.min(unite, UNITE.length - 1);
      a.veri.ing = { acik: s, gecen: {} };
      for (let i = 0; i < unite && i < UNITE.length; i++) a.veri.ing.gecen[i] = 1;
      a.kaydet();
      a.sayfa("Seviyen belli oldu", "#/", a.el("div", { class: "kart" }, a.el("h2", {}, `${s + 1}. basamak: ${UNITE[s].ad}`), a.el("p", {}, "Buradan başlıyorsun. Üst basamaklar sen ilerledikçe açılacak.")),
        a.el("button", { class: "ana", onclick: () => ana(a) }, "Yola git"));
    };
    const sor = () => goster(a, "İngilizce seviye testi", `Basamak ${unite + 1} · Soru ${no + 1} / 3`, alistirma(UNITE[unite], turler[no]), d => {
      if (d) dogru++; no++; toplam++;
      if (no < 3) return sor();
      if (dogru < 2) return bitir();
      unite++; no = 0; dogru = 0;
      if (unite >= UNITE.length) return bitir();
      sor();
    }, true);
    sor();
  }

  function ders(a, i) {
    const kuyruk = karis(["entr", "entr", "tren", "tren", "sirala", "sirala", "sirala", "dinle", "dinle", "yaz"]).map(t => alistirma(UNITE[i], t));
    const toplam = kuyruk.length;
    let biten = 0, hata = 0;
    const sira = () => {
      const q = kuyruk.shift();
      if (!q) {
        const gecti = hata <= 3;
        window.UI.say(a.veri, gecti ? 30 : 5); a.kaydet();
        if (gecti) { if (!a.veri.ing.gecen[i]) window.UI.elmas(a.veri, 10); a.veri.ing.gecen[i] = 1; a.veri.ing.acik = Math.max(a.veri.ing.acik, Math.min(i + 1, UNITE.length - 1)); a.kaydet(); }
        return a.sayfa(UNITE[i].ad, "#/ingilizce", a.el("div", { class: "kart" }, a.el("h2", {}, gecti ? "Basamak tamam! 🎉" : "Az kaldı 💪"), a.el("p", {}, `${hata} hata yaptın.` + (gecti ? "" : " En fazla 3 hatayla geçilir."))),
          a.el("button", { class: "ana", onclick: () => ders(a, i) }, "Bir daha çalış"), a.el("button", { onclick: () => ana(a) }, "Yola dön"));
      }
      goster(a, UNITE[i].ad, `${biten} / ${toplam} tamam · ${hata} hata`, q, d => {
        if (d) biten++; else { hata++; kuyruk.push(q.secenek ? Object.assign({}, q, { secenek: karis(q.secenek) }) : q); }
        sira();
      });
    };
    sira();
  }

  function ana(a) {
    const d = durum(a);
    if (!d) return a.sayfa("İngilizce", "#/dil/ingilizce",
      a.el("div", { class: "kart oneri" }, a.el("b", {}, "Önce seviyeni bulalım"), a.el("p", { class: "soluk" }, "Kolaydan zora birkaç soru. Takıldığın yerde durur, oradan başlarsın. Bilmiyorsan “Bilmiyorum” de."),
        a.el("button", { class: "ana", onclick: () => seviyeTesti(a) }, "Seviye testine başla")));
    a.sayfa("İngilizce yolu", "#/dil/ingilizce",
      UNITE.map((u, i) => a.el("button", { class: "secenek basamak" + (d.gecen[i] ? " dogru" : ""), disabled: i > d.acik, onclick: () => ders(a, i) },
        a.el("b", {}, `${i > d.acik ? "🔒" : d.gecen[i] ? "✅" : "▶️"} ${i + 1}. ${u.ad}`))),
      a.bag("📘 Ders kitabı konuları", "#/ders/ingilizce"),
      a.el("button", { onclick: () => seviyeTesti(a) }, "Seviye testini yeniden yap"));
  }

  window.INGILIZCE = { ana, UNITE };
})();
