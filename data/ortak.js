// Ders dosyalarının ortak yardımcıları: soru kurma, soru üretme, şekil çizme.
(function () {
  window.DERSLER = window.DERSLER || [];
  const sec = d => d[Math.floor(Math.random() * d.length)];
  const karis = d => { const a = d.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const tam = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  // z: zorluk 1-3 · S: şıklı (ilk seçenek doğru) · K: kısa cevaplı · A: açık uçlu
  const S = (z, s, secenekler, cozum) => ({ tip: "sik", z, s, secenekler, cozum });
  const K = (z, s, cevaplar, cozum) => ({ tip: "kisa", z, s, cevaplar, cozum });
  const A = (s, noktalar) => ({ s, noktalar });
  // ureticiler: her çağrıda yeni bir S ya da K döndüren fonksiyonlar. En fazla n farklı soru verir.
  function uret(konuId, ureticiler, n) {
    const sonuc = [], gorulen = new Set();
    for (let i = 0; sonuc.length < n && i < n * 6; i++) {
      const q = sec(ureticiler)();
      const m = q.s + "|" + (q.secenekler ? [q.secenekler[0], ...q.secenekler.slice(1).sort()].join("|") : q.cevaplar[0]);
      let h = 0; for (let j = 0; j < m.length; j++) h = (h * 31 + m.charCodeAt(j)) | 0;
      if (gorulen.has(h)) continue;
      gorulen.add(h); q.id = `u-${konuId}-${h}`; q.konu = konuId; sonuc.push(q);
    }
    return sonuc;
  }

  // ---- şekil yardımcıları (viewBox genişliği 320) ----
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

  window.ORTAK = { sec, karis, tam, S, K, A, uret, svg, yazi, kutu, cizgi, daire, ok, dikeyAkis, hatirla, karistirma, ozet };
})();
