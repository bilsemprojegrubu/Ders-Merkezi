// Süre: Pomodoro, geri sayım alarmı ve kronometre. Sayfa açıkken çalışır.
(function () {
  let ses = null, calan = null, kilit = null, a = null, ciz = null;
  const iki = n => String(n).padStart(2, "0");
  const bicim = sn => `${sn >= 3600 ? Math.floor(sn / 3600) + ":" : ""}${iki(Math.floor(sn / 60) % 60)}:${iki(sn % 60)}`;
  const d = () => { const v = a.veri; v.sure = v.sure || { calisma: 25, mola: 5, say: null, krono: { bas: null, toplam: 0 } }; return v.sure; };
  const kalan = () => !d().say ? 0 : d().say.durdu ? d().say.kalan : Math.max(0, Math.ceil((d().say.bitis - Date.now()) / 1000));
  const krono = () => Math.floor((d().krono.toplam + (d().krono.bas ? Date.now() - d().krono.bas : 0)) / 1000);

  function hazirla() { // tarayıcı sesi ancak dokunuşla açar
    try { ses = ses || new (window.AudioContext || window.webkitAudioContext)(); ses.resume(); } catch (e) { ses = null; }
    navigator.wakeLock?.request("screen").then(k => { kilit = k; }).catch(() => {});
  }
  function bip() {
    if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
    if (!ses) return;
    [0, 0.3, 0.6].forEach(t => {
      const o = ses.createOscillator(), g = ses.createGain();
      o.frequency.value = 880; g.gain.value = 0.25; o.connect(g); g.connect(ses.destination);
      o.start(ses.currentTime + t); o.stop(ses.currentTime + t + 0.18);
    });
  }
  function sustur() { clearInterval(calan); calan = null; document.getElementById("alarm")?.remove(); }
  function cal(mesaj) {
    sustur(); bip();
    let n = 0;
    calan = setInterval(() => { bip(); if (++n > 30) { clearInterval(calan); } }, 1500);
    document.body.append(a.el("div", { id: "alarm", role: "alertdialog" }, a.el("div", { class: "kart" }, a.el("h2", {}, "⏰ " + mesaj),
      a.el("button", { class: "ana", onclick: sustur }, "Sustur"))));
  }
  function baslat(dakika, ad) {
    hazirla(); d().say = { bitis: Date.now() + dakika * 60000, ad }; a.kaydet();
  }
  function duraklat() { const s = d().say; if (!s || s.durdu) return; s.kalan = kalan(); s.durdu = true; a.kaydet(); tik(); }
  function devam() { const s = d().say; if (!s || !s.durdu) return; hazirla(); s.bitis = Date.now() + s.kalan * 1000; delete s.durdu; a.kaydet(); tik(); }
  function ekle(dakika) { const s = d().say; if (!s) return; if (s.durdu) s.kalan += dakika * 60; else s.bitis += dakika * 60000; a.kaydet(); tik(); }
  function bitir() { d().say = null; a.kaydet(); sustur(); tik(); if (ciz) ciz(); }
  function tik() {
    const s = d(), rozet = document.getElementById("sayac");
    if (s.say && !s.say.durdu && kalan() === 0) {
      const ad = s.say.ad; s.say = null; a.kaydet();
      cal(ad === "Çalışma" || ad === "Ders" ? "Çalışma bitti, mola zamanı!" : ad === "Mola" ? "Mola bitti, derse dön!" : "Süre doldu!");
      if (ciz) ciz();
    }
    rozet.hidden = !s.say && !s.krono.bas;
    rozet.textContent = s.say ? `⏳ ${bicim(kalan())}` : `⏱️ ${bicim(krono())}`;
    const g = document.getElementById("gerisayim"), k = document.getElementById("krono");
    if (g) g.textContent = bicim(kalan());
    if (k) k.textContent = bicim(krono());
  }

  function ana() {
    ciz = () => { if (location.hash === "#/sure") ana(); };
    const s = d();
    const sayi = (deger, min, max) => a.el("input", { type: "number", inputmode: "numeric", min, max, value: deger });
    const oku = (g, v) => Math.min(Number(g.max), Math.max(Number(g.min), Math.round(Number(g.value)) || v));
    const calisma = sayi(s.calisma, 1, 180), mola = sayi(s.mola, 1, 60), ozel = sayi(10, 1, 600);
    const sakla = () => { s.calisma = oku(calisma, 25); s.mola = oku(mola, 5); a.kaydet(); };
    const basla = (dk, ad) => { sakla(); sustur(); baslat(dk, ad); ana(); tik(); };
    a.sayfa("Süre", "#/",
      s.say ? a.el("div", { class: "kart oneri orta" }, a.el("div", {}, s.say.ad), a.el("div", { class: "saat", id: "gerisayim" }, bicim(kalan())),
        a.el("button", { class: "ana", onclick: () => { if (s.say.durdu) devam(); else duraklat(); ana(); } }, s.say.durdu ? "Devam et" : "Beklet"),
        a.el("button", { onclick: bitir }, "Bitir")) : null,
      a.el("div", { class: "kart" }, a.el("b", {}, "🍅 Pomodoro"),
        a.el("label", {}, "Çalışma (dakika)", calisma), a.el("label", {}, "Mola (dakika)", mola),
        a.el("button", { class: "ana", onclick: () => basla(oku(calisma, 25), "Çalışma") }, "Çalışmayı başlat"),
        a.el("button", { onclick: () => basla(oku(mola, 5), "Mola") }, "Molayı başlat")),
      a.el("div", { class: "kart" }, a.el("b", {}, "⏰ Alarm (geri sayım)"), a.el("label", {}, "Kaç dakika sonra?", ozel),
        a.el("button", { class: "ana", onclick: () => basla(oku(ozel, 10), "Alarm") }, "Alarmı kur")),
      a.el("div", { class: "kart orta" }, a.el("b", {}, "⏱️ Kronometre"), a.el("div", { class: "saat", id: "krono" }, bicim(krono())),
        a.el("button", { class: "ana", onclick: () => { const k = s.krono; if (k.bas) { k.toplam += Date.now() - k.bas; k.bas = null; } else k.bas = Date.now(); a.kaydet(); ana(); tik(); } }, s.krono.bas ? "Duraklat" : "Başlat"),
        a.el("button", { onclick: () => { s.krono = { bas: null, toplam: 0 }; a.kaydet(); ana(); tik(); } }, "Sıfırla")),
      a.el("p", { class: "soluk" }, "Alarmın çalması için bu sayfa açık ve ekran uyanık olmalı. Telefon sessizdeyse ses gelmeyebilir."));
  }

  window.SURE = { ana,
    kronoDurum: () => ({ sn: krono(), calisiyor: !!d().krono.bas }),
    kronoBasDur() { const k = d().krono; if (k.bas) { k.toplam += Date.now() - k.bas; k.bas = null; } else k.bas = Date.now(); a.kaydet(); tik(); if (ciz) ciz(); },
    kronoSifirla() { d().krono = { bas: null, toplam: 0 }; a.kaydet(); tik(); if (ciz) ciz(); },
    duraklat, devam, ekle, bitir, basla(dk, ad) { sustur(); baslat(dk, ad); tik(); }, durum: () => d().say ? { ad: d().say.ad, durdu: !!d().say.durdu, kalan: kalan() } : null, calis() { sustur(); baslat(d().calisma, "Çalışma"); tik(); }, baglan(arac) { a = arac; setInterval(tik, 500); tik(); } };
})();
