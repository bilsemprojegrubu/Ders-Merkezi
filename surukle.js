// Cümle kurma: kelimeyi parmakla taşı (dokunmak da çalışır). Taşırken diğer kelimeler yer açar.
(function () {
  // degistir() çalışırken yeri değişen kelimeler yeni yerine kayarak gider
  function kaydir(kutular, degistir) {
    const karolar = () => kutular.flatMap(k => [...k.children]);
    const once = new Map(karolar().map(k => [k, k.getBoundingClientRect()]));
    degistir();
    karolar().forEach(k => {
      const e = once.get(k), y = k.getBoundingClientRect();
      if (!e || (e.left === y.left && e.top === y.top)) return;
      k.animate([{ transform: `translate(${e.left - y.left}px,${e.top - y.top}px)` }, { transform: "none" }], { duration: 220, easing: "cubic-bezier(.2,.8,.3,1)" });
    });
  }

  // cumle: cevabın dizildiği kutu, havuz: kelimelerin durduğu yer
  function dizme(cumle, havuz, karolar, degisti) {
    const kutular = [cumle, havuz];
    const tasi = (karo, kutu, once) => {
      if (karo.parentNode === kutu && karo.nextElementSibling === once && once !== karo) return;
      if (once === karo) return;
      kaydir(kutular, () => kutu.insertBefore(karo, once));
      degisti();
    };
    karolar.forEach((karo, sira) => {
      karo.classList.add("surukle");
      havuz.append(karo);
      karo.animate([{ opacity: 0, transform: "translateY(18px) scale(.7)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: sira * 70, fill: "backwards", easing: "ease-out" });
      let suruklendi = false;
      karo.addEventListener("click", () => {
        if (suruklendi) { suruklendi = false; return; }
        tasi(karo, karo.parentNode === havuz ? cumle : havuz, null);
      });
      karo.addEventListener("pointerdown", e => {
        if (e.button > 0 || !e.isPrimary) return;
        suruklendi = false;
        const bas = [e.clientX, e.clientY], kare = karo.getBoundingClientRect();
        const fark = [e.clientX - kare.left, e.clientY - kare.top];
        let golge = null;
        const hareket = m => {
          if (m.pointerId !== e.pointerId) return;
          if (!golge) {
            if (Math.hypot(m.clientX - bas[0], m.clientY - bas[1]) < 6) return;
            suruklendi = true;
            golge = karo.cloneNode(true);
            golge.className = "karo tasinan";
            golge.style.width = `${kare.width}px`;
            document.body.append(golge);
            karo.classList.add("bosluk");
            navigator.vibrate?.(15);
          }
          golge.style.left = `${m.clientX - fark[0]}px`;
          golge.style.top = `${m.clientY - fark[1]}px`;
          const c = cumle.getBoundingClientRect();
          const ustunde = m.clientY > c.top - 40 && m.clientY < c.bottom + 20;
          cumle.classList.toggle("uzerinde", ustunde);
          const kutu = ustunde ? cumle : havuz;
          // parmağın önündeki ilk kelime: araya oraya girer
          const once = [...kutu.children].find(k => {
            if (k === karo) return false;
            const r = k.getBoundingClientRect();
            return m.clientY < r.top || (m.clientY <= r.bottom && m.clientX < r.left + r.width / 2);
          }) || null;
          tasi(karo, kutu, once);
        };
        const birak = m => {
          if (m.pointerId !== e.pointerId) return;
          window.removeEventListener("pointermove", hareket);
          window.removeEventListener("pointerup", birak);
          window.removeEventListener("pointercancel", birak);
          cumle.classList.remove("uzerinde");
          if (!golge) return;
          const y = karo.getBoundingClientRect(), g = golge;
          const son = g.animate([{ left: g.style.left, top: g.style.top }, { left: `${y.left}px`, top: `${y.top}px`, transform: "none" }], { duration: 160, easing: "ease-out", fill: "forwards" });
          const yerlesti = () => { g.remove(); karo.classList.remove("bosluk"); };
          son.onfinish = yerlesti; son.oncancel = yerlesti;
        };
        window.addEventListener("pointermove", hareket);
        window.addEventListener("pointerup", birak);
        window.addEventListener("pointercancel", birak);
      });
    });
  }

  // sayfa değişince içerik yumuşakça gelsin
  let zaman;
  const giris = () => {
    const e = document.getElementById("ekran");
    if (!e) return;
    clearTimeout(zaman); e.classList.remove("giris"); void e.offsetWidth; e.classList.add("giris");
    zaman = setTimeout(() => e.classList.remove("giris"), 600);
  };
  window.addEventListener("hashchange", giris);
  window.addEventListener("DOMContentLoaded", giris);

  window.SURUKLE = { dizme };
})();
