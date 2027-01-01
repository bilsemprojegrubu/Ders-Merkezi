// Parmakla sürükle-bırak (dokunmak da çalışır) ve sürükleyerek eşleştirme oyunu.
(function () {
  // oge sürüklenir; hedefSecici'ye uyan bir şeyin üstünde bırakılırsa birakildi(hedef) çağrılır
  function tasi(oge, hedefSecici, birakildi) {
    let bas = null, surukluyor = false, ustunde = null, tikYut = false;
    oge.classList.add("surukle");
    const altindaki = e => {
      oge.style.pointerEvents = "none";
      const h = document.elementFromPoint(e.clientX, e.clientY)?.closest(hedefSecici);
      oge.style.pointerEvents = "";
      return h && h !== oge && !h.disabled ? h : null;
    };
    const vurgula = h => { ustunde?.classList.remove("uzerinde"); ustunde = h; h?.classList.add("uzerinde"); };
    const bitir = () => { bas = null; surukluyor = false; vurgula(null); oge.classList.remove("tasiniyor"); oge.style.transform = ""; };
    oge.addEventListener("pointerdown", e => { if (oge.disabled || e.button > 0) return; bas = [e.clientX, e.clientY]; tikYut = false; oge.setPointerCapture?.(e.pointerId); });
    oge.addEventListener("pointermove", e => {
      if (!bas) return;
      const dx = e.clientX - bas[0], dy = e.clientY - bas[1];
      if (!surukluyor && Math.hypot(dx, dy) < 8) return;
      surukluyor = true; oge.classList.add("tasiniyor");
      oge.style.transform = `translate(${dx}px,${dy}px) scale(1.06)`;
      vurgula(altindaki(e));
    });
    oge.addEventListener("pointerup", e => {
      const h = surukluyor ? altindaki(e) : null;
      tikYut = surukluyor;
      bitir();
      if (h) birakildi(h);
    });
    oge.addEventListener("pointercancel", bitir);
    // sürüklemenin ardından gelen tıklama sayılmasın
    oge.addEventListener("click", e => { if (tikYut) { tikYut = false; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  }

  // ciftler: [[terim, karşılık], …]. Karşılığı terimin üstüne sürükle (ya da önce karşılığa, sonra terime dokun).
  function eslestir(a, ciftler, bitti) {
    const karis = d => { const x = d.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    let secili = null, kalan = ciftler.length, yanlis = 0;
    const durum = a.el("p", { class: "soluk orta", "aria-live": "polite" }, "Alttaki kartı parmağınla doğru yerin üstüne sürükle.");
    const yerlestir = (kart, hedef) => {
      if (!kalan || hedef.disabled) return;
      secili?.classList.remove("secili"); secili = null;
      if (hedef.dataset.cevap !== kart.dataset.cevap) {
        yanlis++; hedef.classList.remove("yanlis"); void hedef.offsetWidth; hedef.classList.add("yanlis");
        setTimeout(() => hedef.classList.remove("yanlis"), 600);
        return;
      }
      hedef.classList.add("dogru"); hedef.disabled = true; hedef.querySelector(".yuva").textContent = kart.dataset.cevap; kart.remove();
      if (--kalan === 0) { durum.textContent = yanlis ? `Bitti! 🎉 ${yanlis} yanlış deneme.` : "Bitti, hiç yanlışsız! 🌟"; window.UI.say(a.veri, 10); a.kaydet(); bitti?.(); }
    };
    const hedefler = ciftler.map(([terim, cevap]) => {
      const h = a.el("button", { class: "eshedef" }, a.el("b", {}, terim), a.el("span", { class: "yuva" }, "…"));
      h.dataset.cevap = cevap;
      h.addEventListener("click", () => { if (secili) yerlestir(secili, h); });
      return h;
    });
    const kartlar = karis(ciftler).map(([, cevap]) => {
      const k = a.el("button", { class: "eskarsilik" }, cevap);
      k.dataset.cevap = cevap;
      k.addEventListener("click", () => { secili?.classList.remove("secili"); secili = secili === k ? null : k; secili?.classList.add("secili"); });
      tasi(k, ".eshedef", h => yerlestir(k, h));
      return k;
    });
    return [durum, a.el("div", { class: "eshedefler" }, hedefler), a.el("div", { class: "eskarsiliklar" }, kartlar)];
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

  window.SURUKLE = { tasi, eslestir };
})();
