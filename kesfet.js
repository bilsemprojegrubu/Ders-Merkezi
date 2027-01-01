// Mola köşesi: piyano, resim, zekâ oyunları, rahatlama. Ayrıca "uygulama olarak indir".
(function () {
  let a = null, ses = null, cizim = null, kurulum = null;
  // kurulu uygulamada indirme düğmesi görünmez
  const KURULDU = "dersmerkezi-kuruldu";
  const kuruluMu = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true || localStorage.getItem(KURULDU) === "1";
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); kurulum = e; localStorage.removeItem(KURULDU); });
  window.addEventListener("appinstalled", () => { localStorage.setItem(KURULDU, "1"); document.getElementById("indirdugme")?.remove(); });
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => r.update()).catch(() => {});
  // uygulama arkada açık kaldıysa: yeni sürüm yayınlanmış mı diye bak, varsa düğme göster
  if (location.protocol === "https:") {
    const damga = () => fetch("index.html", { method: "HEAD", cache: "no-store" }).then(r => r.ok ? r.headers.get("etag") : null).catch(() => null);
    let ilk = null;
    damga().then(x => { ilk = x; });
    document.addEventListener("visibilitychange", async () => {
      if (document.hidden || !ilk || document.getElementById("yenisurum")) return;
      const simdi = await damga();
      if (!simdi || simdi === ilk) return;
      const d = document.createElement("button");
      d.id = "yenisurum"; d.className = "ana"; d.textContent = "🔄 Yeni sürüm var, güncelle"; d.onclick = () => location.reload();
      document.querySelector("main").before(d);
    });
  }

  const karis = d => { const x = d.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  const burada = h => location.hash === h;

  function indir(not) {
    if (kurulum) { kurulum.prompt(); kurulum = null; return; }
    not.textContent = matchMedia("(display-mode: standalone)").matches ? "Zaten uygulama olarak açık 👍"
      : /iphone|ipad|macintosh/i.test(navigator.userAgent) && "ontouchend" in document ? "Safari'de Paylaş düğmesine (kutudan çıkan ok) bas → “Ana Ekrana Ekle”."
      : "Chrome'da sağ üstteki ⋮ menüsüne bas → “Uygulamayı yükle” ya da “Ana ekrana ekle”.";
  }

  // ---- ses ----
  function nota(frekans, sure = 1.6) {
    try { ses = ses || new (window.AudioContext || window.webkitAudioContext)(); ses.resume(); } catch (e) { return; }
    const t = ses.currentTime, cikis = ses.createGain(), filtre = ses.createBiquadFilter();
    filtre.type = "lowpass"; filtre.frequency.setValueAtTime(Math.min(frekans * 9, 9000), t); filtre.frequency.exponentialRampToValueAtTime(Math.max(frekans * 2, 300), t + sure);
    cikis.gain.setValueAtTime(0.0001, t); cikis.gain.exponentialRampToValueAtTime(0.28, t + 0.008); cikis.gain.exponentialRampToValueAtTime(0.09, t + 0.25); cikis.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    filtre.connect(cikis); cikis.connect(ses.destination);
    [[1, 1], [2, 0.45], [3, 0.22], [4, 0.1], [6, 0.04]].forEach(([kat, guc]) => {
      const o = ses.createOscillator(), g = ses.createGain();
      o.type = "sine"; o.frequency.value = frekans * kat * (1 + 0.0004 * kat * kat); g.gain.value = guc;
      o.connect(g); g.connect(filtre); o.start(t); o.stop(t + sure);
    });
  }

  // ---- piyano ----
  const AD = ["Do", "Do♯", "Re", "Re♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"];
  const SARKI = {
    "Daha Dün Annemizin": "0 0 7 7 9 9 7 5 5 4 4 2 2 0 7 7 5 5 4 4 2 7 7 5 5 4 4 2 0 0 7 7 9 9 7 5 5 4 4 2 2 0",
    "Neşeye Övgü": "4 4 5 7 7 5 4 2 0 0 2 4 4 2 2 4 4 5 7 7 5 4 2 0 0 2 4 2 0 0",
    "Frère Jacques": "0 2 4 0 0 2 4 0 4 5 7 4 5 7"
  };
  let oktav = 0, sarki = null, adim = 0;
  // yan ekran: tüm ekranı kaplayan 88 tuşluk tam piyano (MIDI 21–108)
  const yanMi = window.matchMedia("(orientation: landscape)");
  yanMi.addEventListener("change", () => { if (burada("#/piyano")) piyano(); });
  let setSecimi = null; // 2, 3 ya da 0 (88 tuşun hepsi)
  function tamPiyano() {
    const buyuk = Math.min(window.innerWidth, window.innerHeight) >= 600; // tablet, bilgisayar
    const siyahMi = m => [1, 3, 6, 8, 10].includes(m % 12);
    const beyazSayi = 52, tuslar = {};
    if (setSecimi === null || (!buyuk && setSecimi === 0)) setSecimi = buyuk ? 0 : 3;
    let gorunen = 52, beyaz = 0;
    const yazi = a.el("span", { class: "piyazi", "aria-live": "polite" });
    const klavye = a.el("div", { class: "klavye" }), kutu = a.el("div", { class: "pikutu" }, klavye);
    const kaydir = a.el("input", { type: "range", min: 0, max: 1000, value: 0, class: "pikaydir", "aria-label": "Klavyede gez" });
    const enCok = () => Math.max(1, klavye.offsetWidth - kutu.clientWidth);
    const git = m => { const t = tuslar[m]; kutu.scrollLeft = t.offsetLeft - (kutu.clientWidth - t.offsetWidth) / 2; kaydir.value = kutu.scrollLeft / enCok() * 1000; };
    function isaretle(goster) {
      Object.values(tuslar).forEach(t => t.classList.remove("sirada"));
      if (!sarki) { yazi.textContent = "Serbest çal"; return; }
      const n = SARKI[sarki].split(" ").map(Number);
      if (adim >= n.length) { yazi.textContent = "Bravo, şarkı bitti! 🎉"; adim = 0; }
      else yazi.textContent = `${adim + 1} / ${n.length}`;
      const m = 60 + n[adim], t = tuslar[m];
      t.classList.add("sirada");
      if (goster || t.offsetLeft < kutu.scrollLeft || t.offsetLeft + t.offsetWidth > kutu.scrollLeft + kutu.clientWidth) git(m);
    }
    for (let m = 21; m <= 108; m++) {
      const siyah = siyahMi(m), ad = AD[m % 12];
      const tus = a.el("button", { class: "tus " + (siyah ? "siyah" : "beyaz"), "aria-label": ad }, siyah ? "" : m % 12 === 0 ? `${ad}${m / 12 - 1}` : ad);
      tus.style.left = `${(siyah ? beyaz - 0.32 : beyaz) * 100 / beyazSayi}%`;
      tus.style.width = `${(siyah ? 0.64 : 1) * 100 / beyazSayi}%`;
      if (!siyah) beyaz++;
      const cal = e => {
        e.preventDefault(); nota(440 * Math.pow(2, (m - 69) / 12)); tus.classList.add("basili"); setTimeout(() => tus.classList.remove("basili"), 180);
        if (sarki && tus.classList.contains("sirada")) { adim++; isaretle(); }
      };
      tus.addEventListener("pointerdown", cal);
      tus.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") cal(e); });
      tuslar[m] = tus; klavye.append(tus);
    }
    const boyutla = () => { gorunen = setSecimi ? setSecimi * 7 + 1 : beyazSayi; klavye.style.width = `${beyazSayi / gorunen * 100}%`; kaydir.hidden = !setSecimi; };
    const sec = a.el("select", { "aria-label": "Şarkı seç", onchange: e => { sarki = e.target.value || null; adim = 0; isaretle(true); } },
      a.el("option", { value: "" }, "Serbest çal"), Object.keys(SARKI).map(s => a.el("option", { value: s }, "🎵 " + s)));
    sec.value = sarki || "";
    // görünen bölüm bir “Do” tuşundan başlasın
    const hizala = () => { if (!setSecimi) return; kutu.scrollLeft = tuslar[setSecimi === 3 ? 48 : 60].offsetLeft; kaydir.value = kutu.scrollLeft / enCok() * 1000; };
    const secenekler = (buyuk ? [[2, "2 set"], [3, "3 set"], [0, "Hepsi"]] : [[2, "2 set"], [3, "3 set"]]).map(([n, ad]) => {
      const d = a.el("button", { class: "setsec", "aria-pressed": String(n === setSecimi), onclick: () => {
        setSecimi = n; secenekler.forEach(x => x.setAttribute("aria-pressed", String(x === d))); boyutla(); hizala(); isaretle();
      } }, ad);
      return d;
    });
    a.sayfa("Piyano", "#/", a.el("div", { class: "tampiyano" },
      a.el("div", { class: "piust" }, a.el("button", { "aria-label": "Geri", onclick: () => { location.hash = "#/"; } }, "‹"), sec, yazi, secenekler),
      kaydir, kutu));
    boyutla(); hizala(); isaretle();
  }

  function piyano() {
    if (yanMi.matches) return tamPiyano();
    const genis = window.innerWidth >= 640, adet = genis ? 25 : 13; // yarım ses sayısı: 1 ya da 2 oktav
    const ipucu = a.el("p", { class: "soluk orta", "aria-live": "polite" });
    const klavye = a.el("div", { class: "klavye" }), tuslar = [];
    const beyazSayi = genis ? 15 : 8;
    let beyaz = 0;
    function isaretle() {
      tuslar.forEach(t => t.classList.remove("sirada"));
      if (!sarki) { ipucu.textContent = "Tuşlara bas. Aynı anda birkaç tuşa basabilirsin."; return; }
      const n = SARKI[sarki].split(" ").map(Number);
      if (adim >= n.length) { ipucu.textContent = "Bravo, şarkı bitti! 🎉"; adim = 0; }
      else ipucu.textContent = `${sarki}: ${adim + 1} / ${n.length} · yanan tuşa bas`;
      tuslar[n[adim]]?.classList.add("sirada");
    }
    for (let i = 0; i < adet; i++) {
      const siyah = AD[i % 12].includes("♯");
      const tus = a.el("button", { class: "tus " + (siyah ? "siyah" : "beyaz"), "aria-label": AD[i % 12] }, siyah ? "" : AD[i % 12]);
      tus.style.left = `${(siyah ? beyaz - 0.32 : beyaz) * 100 / beyazSayi}%`;
      tus.style.width = `${(siyah ? 0.64 : 1) * 100 / beyazSayi}%`;
      if (!siyah) beyaz++;
      const cal = e => {
        e.preventDefault(); nota(261.63 * Math.pow(2, oktav + i / 12)); tus.classList.add("basili"); setTimeout(() => tus.classList.remove("basili"), 180);
        if (sarki && tus.classList.contains("sirada")) { adim++; isaretle(); }
      };
      tus.addEventListener("pointerdown", cal);
      tus.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") cal(e); });
      tuslar.push(tus); klavye.append(tus);
    }
    a.sayfa("Piyano", "#/",
      klavye, ipucu,
      a.el("div", { class: "ikili" },
        a.el("button", { onclick: () => { oktav = Math.max(-2, oktav - 1); } }, "⬇️ Daha kalın"),
        a.el("button", { onclick: () => { oktav = Math.min(2, oktav + 1); } }, "⬆️ Daha ince")),
      a.el("h3", {}, "Şarkı öğren"),
      Object.keys(SARKI).map(s => a.el("button", { class: "secenek", onclick: () => { sarki = s; adim = 0; isaretle(); window.scrollTo(0, 0); } }, "🎵 " + s)),
      a.el("button", { onclick: () => { sarki = null; isaretle(); } }, "Serbest çal"),
      a.el("p", { class: "soluk" }, "Tableti yan çevirirsen tam ekran 88 tuşlu piyano açılır. Ses gelmezse sesi aç."));
    isaretle();
  }

  // ---- resim ----
  function resim() {
    const tuval = a.el("canvas", { class: "tuval", width: 700, height: 900 });
    const c = tuval.getContext("2d");
    c.fillStyle = "#fff"; c.fillRect(0, 0, 700, 900); c.lineCap = "round"; c.lineJoin = "round";
    if (cizim) { const i = new Image(); i.onload = () => c.drawImage(i, 0, 0); i.src = cizim; }
    let renk = "#111827", kalinlik = 8;
    const son = {};
    const yer = e => { const r = tuval.getBoundingClientRect(); return [(e.clientX - r.left) * 700 / r.width, (e.clientY - r.top) * 900 / r.height]; };
    const ciz = (x, y) => { c.strokeStyle = renk; c.lineWidth = kalinlik; c.beginPath(); c.moveTo(...x); c.lineTo(...y); c.stroke(); };
    tuval.addEventListener("pointerdown", e => { tuval.setPointerCapture(e.pointerId); son[e.pointerId] = yer(e); ciz(son[e.pointerId], son[e.pointerId]); });
    tuval.addEventListener("pointermove", e => { if (!son[e.pointerId]) return; const y = yer(e); ciz(son[e.pointerId], y); son[e.pointerId] = y; });
    const birak = e => { delete son[e.pointerId]; cizim = tuval.toDataURL(); };
    tuval.addEventListener("pointerup", birak); tuval.addEventListener("pointercancel", birak);
    const renkler = ["#111827", "#ef4444", "#f97316", "#facc15", "#22c55e", "#06b6d4", "#2563eb", "#a855f7", "#ec4899", "#92400e"];
    const sec = a.el("div", { class: "karolar" }, renkler.map(r => a.el("button", { class: "renk", style: "background:" + r, "aria-label": "Renk", onclick: () => { renk = r; } })),
      a.el("button", { class: "karo", onclick: () => { renk = "#ffffff"; } }, "🧽 Silgi"));
    a.sayfa("Resim", "#/", sec,
      a.el("label", {}, "Fırça kalınlığı", a.el("input", { type: "range", min: 2, max: 60, value: kalinlik, oninput: e => { kalinlik = Number(e.target.value); } })),
      tuval,
      a.el("div", { class: "ikili" },
        a.el("button", { onclick: () => { c.fillStyle = "#fff"; c.fillRect(0, 0, 700, 900); cizim = null; } }, "🗑️ Temizle"),
        a.el("button", { class: "ana", onclick: () => { const l = a.el("a", { href: tuval.toDataURL("image/png"), download: "resmim.png" }); document.body.append(l); l.click(); l.remove(); } }, "💾 Kaydet")));
  }

  // ---- zekâ oyunları ----
  function oyunlar() {
    a.sayfa("Zekâ oyunları", "#/",
      a.bag("🃏 Eşleştirme kartları", "#/hafiza", "ana"), a.bag("🔢 Mini sudoku", "#/sudoku", "ana"), a.bag("🎶 Sırayı hatırla", "#/sira", "ana"));
  }
  const ES = "mutlu=sevinçli;hızlı=çabuk;yaşlı=ihtiyar;zengin=varlıklı;fakir=yoksul;cevap=yanıt;soru=sual;kelime=sözcük;cümle=tümce;okul=mektep;öğrenci=talebe;doktor=hekim;siyah=kara;beyaz=ak;kırmızı=al;güzel=hoş;misafir=konuk;hediye=armağan;ihtiyaç=gereksinim;hatıra=anı;kalp=yürek;vatan=yurt;savaş=harp;barış=sulh;imkân=olanak;şahit=tanık".split(";").map(x => x.split("="));
  const BIYO = [["Ester bağı", "Yağda gliserol ile yağ asidini bağlar", "Trigliseritte 1 gliserole 3 yağ asidi ester bağıyla bağlanır; bu sırada su açığa çıkar."], ["Peptit bağı", "İki amino asidi bağlar", "Amino asitler peptit bağıyla uzun zincir olur; bu zincirden protein oluşur."], ["Glikozit bağı", "İki şekeri birbirine bağlar", "Örneğin glikoz + fruktoz glikozit bağıyla sükrozu (çay şekeri) yapar."], ["Fosfodiester bağı", "Nükleotitleri zincir yapar", "DNA ve RNA'da nükleotitler bu bağla art arda dizilir."], ["Glikoz", "6 karbonlu şeker (heksoz)", "Hücrelerin ana enerji kaynağıdır. Heks = altı."], ["Riboz", "RNA'daki 5 karbonlu şeker (pentoz)", "Pent = beş. DNA'da ise bir oksijeni eksik olan deoksiriboz bulunur."], ["Nişasta", "Bitkinin yedek besin deposu", "Bitki, fotosentezle yaptığı fazla glikozu birleştirip nişasta olarak kök, yumru ve tohumda saklar. Patates ve buğday bu yüzden nişastalıdır."], ["Glikojen", "Hayvanın yedek besin deposu", "Fazla glikoz karaciğerde ve kaslarda glikojen olarak saklanır; ihtiyaç olunca parçalanıp kullanılır."], ["Selüloz", "Bitki hücre duvarını yapar", "Depo değil, yapı maddesidir. İnsan sindiremez ama lifi bağırsağın çalışmasına yardım eder."], ["Kitin", "Böceğin sert dış iskeletini yapar", "Azot içeren bir polisakkarittir; mantarların hücre duvarında da bulunur."], ["Amino asit", "Proteinin yapı taşı", "Proteinler amino asitlerin dizilmesiyle oluşur."], ["Nükleotit", "DNA ve RNA'nın yapı taşı", "Bir nükleotit: fosfat + 5 karbonlu şeker + azotlu baz."], ["Timin", "DNA'da olup RNA'da olmayan baz", "RNA'da timinin yerine urasil vardır."], ["Urasil", "RNA'da olup DNA'da olmayan baz", "DNA'da urasilin yerine timin vardır."], ["Katalaz", "Hidrojen peroksidi parçalayan enzim", "Zararlı H₂O₂'yi su ve oksijene ayırır."], ["Pepsin", "Midede protein sindiren enzim", "Asidik ortamda iyi çalışır."], ["Biüret", "Protein bulmaya yarayan ayıraç", "Protein varsa renk değişir."], ["Sudan III", "Yağ bulmaya yarayan ayıraç", "Yağ varsa kırmızı-turuncu renk görülür."], ["Kohezyon", "Su moleküllerinin birbirini çekmesi", "Su damlasının yuvarlak durması bundandır."], ["Adezyon", "Suyun başka yüzeye tutunması", "Damlanın cama yapışıp kalması bundandır."]];
  function matematik() {
    const liste = [], cevap = new Set();
    const tam = (x, y) => x + Math.floor(Math.random() * (y - x + 1));
    while (liste.length < 6) {
      const tur = tam(0, 3), n = tam(2, 12), m = tam(2, 9);
      const c = tur === 0 ? [`${n} × ${m}`, n * m] : tur === 1 ? [`${n}²`, n * n] : tur === 2 ? [`√${n * n}`, n] : [`2${"⁰¹²³⁴⁵⁶⁷⁸⁹"[m]}`, 2 ** m];
      if (!cevap.has(c[1])) { cevap.add(c[1]); liste.push([c[0], String(c[1])]); }
    }
    return liste;
  }
  // ders > tür. Listesi null olanlar başka yerden gelir (işlem üretilir, eş anlamlı ve molekül listeleri yukarıda).
  const GRUP = {"Matematik": {"islem": ["➗ Zihinden işlem", null], "kural": ["📐 Üs ve kök kuralları", [["aᵐ · aⁿ", "aᵐ⁺ⁿ"], ["aᵐ : aⁿ", "aᵐ⁻ⁿ"], ["(aᵐ)ⁿ", "aᵐ·ⁿ"], ["a⁰ (a ≠ 0)", "1"], ["a⁻ⁿ", "1 / aⁿ"], ["aⁿ · bⁿ", "(a·b)ⁿ"], ["√a · √b", "√(a·b)"], ["√(a²)", "|a|"], ["√50", "5√2"], ["√12", "2√3"], ["√18", "3√2"], ["√75", "5√3"]]], "kume": ["🔢 Sayı kümeleri", [["Doğal sayılar", "0, 1, 2, 3…"], ["Sayma sayıları", "1, 2, 3…"], ["Tam sayılar", "…−2, −1, 0, 1, 2…"], ["Rasyonel sayılar", "a/b biçiminde yazılır"], ["İrrasyonel sayılar", "√2 ve π gibiler"], ["Gerçek sayılar", "Rasyonel + irrasyonel"], ["Açık aralık", "Uç noktalar dâhil değil"], ["Kapalı aralık", "Uç noktalar dâhil"], ["Mutlak değer", "Sıfıra uzaklık"], ["Boş küme", "Elemanı yok"]]]}, "Fizik": {"birim": ["📏 Büyüklük ve birimi", [["Uzunluk", "metre (m)"], ["Kütle", "kilogram (kg)"], ["Zaman", "saniye (s)"], ["Sıcaklık", "kelvin (K)"], ["Akım şiddeti", "amper (A)"], ["Madde miktarı", "mol"], ["Işık şiddeti", "kandela (cd)"], ["Kuvvet", "newton (N)"], ["Enerji", "joule (J)"], ["Güç", "watt (W)"], ["Basınç", "pascal (Pa)"], ["Hacim", "metreküp (m³)"]]], "alet": ["🔧 Ölçme aracı", [["Kütle", "Eşit kollu terazi"], ["Ağırlık", "Dinamometre"], ["Sıcaklık", "Termometre"], ["Zaman", "Kronometre"], ["Uzunluk", "Şerit metre"], ["Sıvı hacmi", "Dereceli silindir"], ["Akım", "Ampermetre"], ["Gerilim", "Voltmetre"], ["Açık hava basıncı", "Barometre"], ["Küçük kalınlık", "Kumpas"]]], "tur": ["🧭 Fiziğin alt dalları", [["Mekanik", "Kuvvet ve hareket"], ["Optik", "Işık"], ["Termodinamik", "Isı ve sıcaklık"], ["Elektromanyetizma", "Elektrik ve mıknatıs"], ["Nükleer fizik", "Atom çekirdeği"], ["Katıhâl fiziği", "Kristaller ve yarı iletkenler"], ["Atom fiziği", "Atomun yapısı"], ["Yüksek enerji ve plazma", "Parçacıklar ve plazma"]]]}, "Kimya": {"sembol": ["🔤 Element ve sembol", [["Hidrojen", "H"], ["Helyum", "He"], ["Lityum", "Li"], ["Berilyum", "Be"], ["Bor", "B"], ["Karbon", "C"], ["Azot", "N"], ["Oksijen", "O"], ["Flor", "F"], ["Neon", "Ne"], ["Sodyum", "Na"], ["Magnezyum", "Mg"], ["Alüminyum", "Al"], ["Silisyum", "Si"], ["Fosfor", "P"], ["Kükürt", "S"], ["Klor", "Cl"], ["Argon", "Ar"], ["Potasyum", "K"], ["Kalsiyum", "Ca"], ["Demir", "Fe"], ["Bakır", "Cu"], ["Çinko", "Zn"], ["Gümüş", "Ag"], ["Altın", "Au"], ["Kurşun", "Pb"], ["Cıva", "Hg"], ["Kalay", "Sn"]]], "bilim": ["⚛️ Atom modelleri", [["Dalton", "Atom içi dolu küre"], ["Thomson", "Üzümlü kek modeli"], ["Rutherford", "Çekirdekli model"], ["Bohr", "Belirli enerji katmanları"], ["Modern teori", "Elektron bulutu (orbital)"], ["Proton", "Artı yüklü tanecik"], ["Nötron", "Yüksüz tanecik"], ["Elektron", "Eksi yüklü tanecik"]]], "bag": ["🔗 Etkileşimler", [["İyonik bağ", "Metal + ametal"], ["Kovalent bağ", "Ametal + ametal"], ["Metalik bağ", "Elektron denizi"], ["Hidrojen bağı", "H ile F, O, N arasında"], ["London kuvveti", "Geçici kutuplanma"], ["Dipol-dipol", "Polar moleküller arası"], ["Katyon", "Artı yüklü iyon"], ["Anyon", "Eksi yüklü iyon"], ["Oktet", "Son katmanda 8 elektron"], ["Dublet", "Son katmanda 2 elektron"]]]}, "Biyoloji": {"bio": ["🧬 Molekül ve canlılık", null], "org": ["🔬 Hücre ve canlı özellikleri", [["Fotosentez", "Besin üretme"], ["Solunum", "Besinden enerji elde etme"], ["Boşaltım", "Atıkları uzaklaştırma"], ["Homeostazi", "İç dengeyi koruma"], ["Metabolizma", "Tüm yapım ve yıkım olayları"], ["Anabolizma", "Yapım tepkimeleri"], ["Katabolizma", "Yıkım tepkimeleri"], ["Adaptasyon", "Ortama uyum"], ["Uyarılma", "Uyarana tepki"], ["Üreme", "Soyu sürdürme"], ["Hipotez", "Sınanabilir tahmin"], ["Teori", "Çok kanıtlı açıklama"]]]}, "Edebiyat ve Türkçe": {"es": ["📝 Eş anlamlı kelimeler", null], "zit": ["↔️ Zıt anlamlı kelimeler", [["iyi", "kötü"], ["uzun", "kısa"], ["açık", "kapalı"], ["eski", "yeni"], ["genç", "yaşlı"], ["zor", "kolay"], ["ağır", "hafif"], ["geniş", "dar"], ["ileri", "geri"], ["giriş", "çıkış"], ["artmak", "azalmak"], ["gelmek", "gitmek"], ["cömert", "cimri"], ["cesur", "korkak"], ["derin", "sığ"], ["kalın", "ince"], ["acele", "yavaş"], ["doğu", "batı"]]], "eser": ["📚 Eser ve yazar", [["Çalıkuşu", "Reşat Nuri Güntekin"], ["Sinekli Bakkal", "Halide Edib Adıvar"], ["Yaban", "Yakup Kadri Karaosmanoğlu"], ["Safahat", "Mehmet Akif Ersoy"], ["Mai ve Siyah", "Halit Ziya Uşaklıgil"], ["Araba Sevdası", "Recaizade Mahmut Ekrem"], ["İntibah", "Namık Kemal"], ["Taaşşuk-ı Talat ve Fitnat", "Şemsettin Sami"], ["Kürk Mantolu Madonna", "Sabahattin Ali"], ["İnce Memed", "Yaşar Kemal"], ["Saatleri Ayarlama Enstitüsü", "Ahmet Hamdi Tanpınar"], ["Tutunamayanlar", "Oğuz Atay"], ["Küçük Ağa", "Tarık Buğra"], ["Semaver", "Sait Faik Abasıyanık"]]], "sanat": ["🎭 Söz sanatları", [["Benzetme", "Aslan gibi asker"], ["Kişileştirme", "Güneş bize gülümsedi"], ["Abartma", "Ağlamaktan sel oldu"], ["Konuşturma", "Ağaç: 'Beni kesme' dedi"], ["Tezat", "Ağlarım hatıra geldikçe gülüştüklerimiz"], ["Tekrir", "Kaldırımlar, kaldırımlar"], ["Tariz", "Ne kadar çalışkansın (tembele)"], ["Güzel nedenleme", "Güller senin için açtı"]]]}, "Tarih": {"olay": ["🏛️ Kim, ne yaptı?", [["Sümerler", "Çivi yazısını buldu"], ["Lidyalılar", "Parayı kullandı"], ["Fenikeliler", "Harf alfabesini geliştirdi"], ["Mısırlılar", "Piramitleri yaptı"], ["Babil", "Hammurabi Kanunları"], ["Hititler", "Anal adlı yıllıklar"], ["Urartular", "Van çevresinde devlet"], ["Asurlular", "Anadolu'da ticaret kolonileri"], ["Frigler", "Tapates denen halılar"], ["İyonlar", "Ege'de şehir devletleri"], ["Herodot", "Tarihin babası"], ["Kadeş", "Bilinen ilk yazılı antlaşma"]]], "kaynak": ["🔎 Tarihe yardımcı bilimler", [["Arkeoloji", "Kazı bilimi"], ["Paleografya", "Eski yazılar"], ["Epigrafi", "Kitabeler"], ["Nümizmatik", "Paralar"], ["Kronoloji", "Zaman sıralaması"], ["Antropoloji", "İnsan ve kültür"], ["Coğrafya", "Olayın geçtiği yer"], ["Filoloji", "Dil bilimi"], ["Diplomatik", "Resmî belgeler"], ["Heraldik", "Armalar"]]]}, "Coğrafya": {"iklim": ["🌦️ İklim ve bitki örtüsü", [["Ekvatoral iklim", "Yağmur ormanı"], ["Savan iklimi", "Uzun boylu otlar"], ["Çöl iklimi", "Kaktüs ve cılız çalılar"], ["Akdeniz iklimi", "Maki"], ["Karadeniz (okyanusal) iklimi", "Gür ormanlar"], ["Karasal iklim", "Bozkır"], ["Sert karasal", "İğne yapraklı orman (tayga)"], ["Tundra iklimi", "Yosun ve liken"], ["Muson iklimi", "Muson ormanı"], ["Kutup iklimi", "Sürekli buz"]]], "baskent": ["🗺️ Ülke ve başkent", [["Türkiye", "Ankara"], ["Almanya", "Berlin"], ["Fransa", "Paris"], ["İtalya", "Roma"], ["İspanya", "Madrid"], ["İngiltere", "Londra"], ["Yunanistan", "Atina"], ["Bulgaristan", "Sofya"], ["Gürcistan", "Tiflis"], ["İran", "Tahran"], ["Irak", "Bağdat"], ["Suriye", "Şam"], ["Azerbaycan", "Bakü"], ["Rusya", "Moskova"], ["Japonya", "Tokyo"], ["Çin", "Pekin"], ["Mısır", "Kahire"], ["Brezilya", "Brasília"], ["Kanada", "Ottawa"], ["Avustralya", "Canberra"]]], "harita": ["🧭 Harita bilgisi", [["Paralel", "Doğu-batı yönlü daire"], ["Meridyen", "Kutupları birleştiren yay"], ["Ekvator", "0° paraleli"], ["Greenwich", "0° meridyeni"], ["Enlem", "Ekvatora uzaklık"], ["Boylam", "Başlangıç meridyenine uzaklık"], ["Ölçek", "Küçültme oranı"], ["İzohips", "Eş yükselti eğrisi"], ["Lejant", "İşaretlerin açıklaması"], ["Projeksiyon", "Küreyi düzleme aktarma"]]]}, "Din Kültürü": {"din": ["🕌 Kavramlar", [["Tevhid", "Allah'ın birliği"], ["Nübüvvet", "Peygamberlik"], ["Ahiret", "Ölümden sonraki hayat"], ["Vahiy", "Allah'ın peygambere bildirmesi"], ["İhlas", "İçtenlik, samimiyet"], ["Takva", "Allah'a karşı sorumluluk bilinci"], ["Sünnet", "Peygamberin örnek davranışı"], ["Ayet", "Kur'an'ın her cümlesi"], ["Sure", "Ayetlerden oluşan bölüm"], ["Fıtrat", "Yaratılıştan gelen özellik"], ["Salih amel", "İyi ve yararlı iş"], ["Kıble", "Namazda dönülen yön"]]]}, "İngilizce": {"kelime": ["🇬🇧 Kelime ve anlamı", [["library", "kütüphane"], ["kitchen", "mutfak"], ["weather", "hava durumu"], ["neighbour", "komşu"], ["breakfast", "kahvaltı"], ["borrow", "ödünç almak"], ["lend", "ödünç vermek"], ["arrive", "varmak"], ["leave", "ayrılmak"], ["forget", "unutmak"], ["remember", "hatırlamak"], ["improve", "geliştirmek"], ["decide", "karar vermek"], ["hungry", "aç"], ["thirsty", "susamış"], ["crowded", "kalabalık"], ["cheap", "ucuz"], ["expensive", "pahalı"], ["early", "erken"], ["late", "geç"]]], "zit": ["↔️ Zıt anlamlılar", [["big", "small"], ["hot", "cold"], ["happy", "sad"], ["fast", "slow"], ["old", "young"], ["easy", "difficult"], ["full", "empty"], ["open", "closed"], ["clean", "dirty"], ["rich", "poor"], ["strong", "weak"], ["long", "short"], ["high", "low"], ["early", "late"], ["safe", "dangerous"], ["noisy", "quiet"]]], "fiil": ["⏪ Düzensiz fiiller (V1–V2)", [["go", "went"], ["come", "came"], ["see", "saw"], ["eat", "ate"], ["drink", "drank"], ["write", "wrote"], ["read", "read (red)"], ["buy", "bought"], ["bring", "brought"], ["think", "thought"], ["teach", "taught"], ["catch", "caught"], ["take", "took"], ["give", "gave"], ["make", "made"], ["have", "had"], ["speak", "spoke"], ["swim", "swam"]]]}};
  const URET = { "Matematik/islem": () => matematik(), "Biyoloji/bio": () => karis(BIYO).slice(0, 6), "Edebiyat ve Türkçe/es": () => karis(ES).slice(0, 6) };
  const TUR = {};
  Object.entries(GRUP).forEach(([ders, g]) => Object.entries(g).forEach(([k, [ad, liste]]) => {
    TUR[ders + "/" + k] = [ad, URET[ders + "/" + k] || (() => karis(liste).slice(0, 6))];
  }));
  function hafiza(tur) {
    if (!TUR[tur]) return a.sayfa("Eşleştirme kartları", "#/oyunlar", a.el("p", { class: "soluk" }, "Ders ve tür seç; birbirine ait kartları bul."),
      Object.entries(GRUP).map(([ders, g]) => a.el("details", { class: "kart" }, a.el("summary", {}, a.el("b", {}, ders)),
        Object.entries(g).map(([k, [ad]]) => a.el("button", { class: "secenek", onclick: () => hafiza(ders + "/" + k) }, ad)))));
    const secilen = TUR[tur][1]();
    const aciklama = a.el("div", { "aria-live": "polite" });
    const kartlar = karis(secilen.flatMap(([x, y], i) => [[x, i], [y, i]]));
    const bilgi = a.el("p", { class: "soluk orta", "aria-live": "polite" }, "Birbirine ait iki kartı bul.");
    let acik = [], hamle = 0, bulunan = 0;
    const izgara = a.el("div", { class: "izgara uclu" }, kartlar.map(([yazi, cift]) => {
      const b = a.el("button", { class: "eskart", "aria-label": "Kapalı kart", onclick: () => {
        if (acik.length === 2 || b.textContent !== "?") return;
        b.textContent = yazi; b.removeAttribute("aria-label"); acik.push([b, cift]);
        if (acik.length < 2) return;
        hamle++;
        if (acik[0][1] === cift) { acik.forEach(x => x[0].classList.add("dogru")); const e = secilen[cift]; if (e[2]) aciklama.replaceChildren(a.el("div", { class: "kart" }, a.el("b", {}, e[0] + " → " + e[1]), a.el("p", {}, e[2]))); acik = []; bulunan++; bilgi.textContent = bulunan === 6 ? `Bitti! ${hamle} hamlede. 🎉` : `${hamle} hamle`; }
        else setTimeout(() => { acik.forEach(x => { x[0].textContent = "?"; x[0].setAttribute("aria-label", "Kapalı kart"); }); acik = []; bilgi.textContent = `${hamle} hamle`; }, 1400);
      } }, "?");
      return b;
    }));
    a.sayfa(TUR[tur][0], "#/oyunlar", bilgi, izgara, aciklama, a.el("button", { onclick: () => hafiza(tur) }, "Yeni oyun"), a.el("button", { onclick: () => hafiza() }, "Başka tür"));
  }
  function sudoku() {
    // geçerli bir 4x4 çözümden karıştırarak; boşluklar yalnızca tek çözüm kaldığı sürece açılır
    const taban = [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]];
    const sira = () => karis([0, 1]).flatMap(g => karis([0, 1]).map(i => g * 2 + i));
    const rakam = karis([1, 2, 3, 4]), sat = sira(), sut = sira();
    const cozum = sat.flatMap(s => sut.map(t => rakam[taban[s][t] - 1]));
    const uyar = (g, i, v) => !g.some((x, j) => j !== i && x === v && (Math.floor(j / 4) === Math.floor(i / 4) || j % 4 === i % 4 || (Math.floor(j / 8) === Math.floor(i / 8) && Math.floor(j % 4 / 2) === Math.floor(i % 4 / 2))));
    const say = g => { const i = g.indexOf(0); if (i < 0) return 1; let n = 0; for (let v = 1; v <= 4 && n < 2; v++) if (uyar(g, i, v)) { g[i] = v; n += say(g); g[i] = 0; } return n; };
    const bulmaca = cozum.slice();
    for (const i of karis([...Array(16).keys()])) { const eski = bulmaca[i]; bulmaca[i] = 0; if (say(bulmaca.slice()) !== 1) bulmaca[i] = eski; }
    const g = bulmaca.slice();
    const bilgi = a.el("p", { class: "soluk orta" }, "Her satır, sütun ve 2×2 kutuda 1, 2, 3, 4 birer kez olsun. Boş kutuya dokunup sayıyı değiştir.");
    const kutular = g.map((v, i) => a.el("button", { class: "karo buyukkaro" + (v ? " sabit" : "") + (i % 4 === 1 ? " sagcizgi" : "") + (Math.floor(i / 4) === 1 ? " altcizgi" : ""), disabled: !!v, onclick: e => {
      g[i] = (g[i] + 1) % 5; e.target.textContent = g[i] || "";
      kutular.forEach((k, j) => k.classList.toggle("yanlis", !!g[j] && !uyar(g, j, g[j])));
      if (g.every((x, j) => x && uyar(g, j, x))) bilgi.textContent = "Çözdün! 🎉";
    } }, v || ""));
    a.sayfa("Mini sudoku", "#/oyunlar", bilgi, a.el("div", { class: "izgara dort" }, kutular), a.el("button", { onclick: sudoku }, "Yeni bulmaca"));
  }
  function siraOyunu() {
    const renkler = [["#ef4444", 261.63], ["#22c55e", 329.63], ["#2563eb", 392], ["#facc15", 523.25]];
    const bilgi = a.el("p", { class: "soluk orta", "aria-live": "polite" }, "Yanan renkleri aynı sırayla tekrarla.");
    let dizi = [], yer = 0, bekle = true;
    const yak = i => { nota(renkler[i][1], 0.6); dugmeler[i].classList.add("yanik"); setTimeout(() => dugmeler[i].classList.remove("yanik"), 350); };
    const tur = () => {
      bekle = true; yer = 0; dizi.push(Math.floor(Math.random() * 4)); bilgi.textContent = `${dizi.length}. tur: izle…`;
      dizi.forEach((x, n) => setTimeout(() => { if (burada("#/sira")) yak(x); if (n === dizi.length - 1) setTimeout(() => { bekle = false; bilgi.textContent = "Sıra sende"; }, 400); }, 600 + n * 600));
    };
    const dugmeler = renkler.map(([r], i) => a.el("button", { class: "pad", style: "background:" + r, "aria-label": "Renk " + (i + 1), onclick: () => {
      if (bekle) return;
      yak(i);
      if (i !== dizi[yer]) { bekle = true; bilgi.textContent = `Bitti! ${dizi.length - 1} tur yaptın.`; dizi = []; baslat.hidden = false; return; }
      if (++yer === dizi.length) { bekle = true; setTimeout(tur, 500); }
    } }));
    const baslat = a.el("button", { class: "ana", onclick: () => { nota(440, 0.2); baslat.hidden = true; tur(); } }, "Başla");
    a.sayfa("Sırayı hatırla", "#/oyunlar", bilgi, a.el("div", { class: "izgara iki" }, dugmeler), baslat);
  }

  // ---- rahatlama ----
  function rahatla() {
    const daire = a.el("div", { class: "nefes" }), yazi = a.el("h2", { class: "orta", "aria-live": "polite" }, "Hazır olunca başla");
    let zaman = null;
    const EVRE = [["Nefes al", "scale(1)"], ["Tut", "scale(1)"], ["Ver", "scale(.45)"], ["Bekle", "scale(.45)"]];
    const basla = e => {
      e.target.hidden = true; let n = 0;
      const adim = () => { if (!daire.isConnected) return clearInterval(zaman); const [t, olcek] = EVRE[n++ % 4]; yazi.textContent = t + " (4 sn)"; daire.style.transform = olcek; };
      adim(); zaman = setInterval(adim, 4000);
    };
    const balon = a.el("div", { class: "izgara bes" });
    const doldur = () => balon.replaceChildren(...Array.from({ length: 30 }, () => a.el("button", { class: "balon-pat", "aria-label": "Balon", onclick: e => {
      e.target.classList.add("patladi"); e.target.disabled = true; nota(500 + Math.random() * 400, 0.12);
      if (!balon.querySelector("button:not(.patladi)")) setTimeout(doldur, 600);
    } })));
    doldur();
    a.sayfa("Rahatla", "#/", a.el("div", { class: "kart orta" }, a.el("b", {}, "Kutu nefesi"), yazi, daire, a.el("button", { class: "ana", onclick: basla }, "Başla")),
      a.el("h3", {}, "Balon patlat"), balon);
  }

  function ana(ust) {
    const not = a.el("p", { class: "soluk orta", "aria-live": "polite" });
    const karo = (simge, ad, adres) => a.el("a", { class: "kare", href: adres }, a.el("span", {}, simge), ad);
    a.sayfa("Ders Merkezi", null, ust,
      a.el("h2", {}, "Bugün ne yapalım?"),
      a.el("div", { class: "izgara iki" },
        karo("📚", "Dersler", "#/dersler"), karo("🧠", "Ezber", "#/ezber"), karo("📸", "Sorularım", "#/sorularim"), karo("🗽", "Yabancı Dil", "#/dil"), karo("🧩", "Zekâ oyunları", "#/oyunlar"),
        karo("🎹", "Piyano", "#/piyano"), karo("🎨", "Resim", "#/resim"), karo("🫧", "Rahatla", "#/rahatla"), karo("⏱️", "Süre", "#/sure"), karo("👤", "Profil", "#/profil")),
      ...window.GOREV.anaKartlar(),
      kuruluMu() ? null : a.el("button", { id: "indirdugme", onclick: () => indir(not) }, "📲 Uygulama olarak indir"), not);
  }

  window.KESFET = { baglan(arac) { a = arac; }, ana, sayfalar: { piyano, resim, oyunlar, hafiza: () => hafiza(), sudoku, sira: siraOyunu, rahatla } };
})();
