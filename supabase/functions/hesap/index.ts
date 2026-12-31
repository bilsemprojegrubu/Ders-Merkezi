// Takma ad + şifre ile hesap ve arkadaşlık. E-posta ve gerçek ad istenmez.
// Kayıt yalnızca davet koduyla olur (DAVET_KODU gizli değeri).
const URL_ = Deno.env.get("SUPABASE_URL")!;
const ANAHTAR = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const BASLIK = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "content-type",
  "access-control-allow-methods": "POST, OPTIONS",
  "content-type": "application/json",
};
const cevap = (govde: unknown, durum = 200) => new Response(JSON.stringify(govde), { status: durum, headers: BASLIK });
class Hata extends Error {
  durum: number;
  constructor(mesaj: string, durum = 400) { super(mesaj); this.durum = durum; }
}

async function vt(yol: string, secenek: RequestInit = {}) {
  const r = await fetch(`${URL_}/rest/v1/${yol}`, {
    ...secenek,
    headers: { apikey: ANAHTAR, authorization: `Bearer ${ANAHTAR}`, "content-type": "application/json", prefer: "return=representation", ...(secenek.headers || {}) },
  });
  const metin = await r.text();
  if (!r.ok) throw new Hata(r.status === 409 ? "Bu zaten var." : "Veritabanı hatası.", r.status === 409 ? 409 : 500);
  return metin ? JSON.parse(metin) : [];
}

const hex = (b: ArrayBuffer | Uint8Array) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const rastgele = (n: number) => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha = async (s: string) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
async function ozetle(sifre: string, tuz: string) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(sifre), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode(tuz), iterations: 100000 }, k, 256));
}

function takmaAd(x: unknown) {
  const s = String(x ?? "").trim().toLocaleLowerCase("tr");
  if (!/^[a-zçğıöşü0-9_]{3,16}$/.test(s)) throw new Hata("Takma ad 3-16 harf, rakam ya da _ olmalı.");
  return s;
}
const q = encodeURIComponent;
const bul = async (kad: string) => (await vt(`hesaplar?kad=eq.${q(kad)}&select=*`))[0];
const guncelle = (kad: string, veri: unknown) => vt(`hesaplar?kad=eq.${q(kad)}`, { method: "PATCH", body: JSON.stringify(veri) });

async function oturumAc(h: { kad: string; jetonlar: string[] }) {
  const jeton = `${h.kad}.${rastgele(32)}`;
  await guncelle(h.kad, { jetonlar: [...h.jetonlar.slice(-4), await sha(jeton)], hata: 0, kilit: null });
  return jeton;
}
async function oturum(jeton: unknown) {
  const s = String(jeton ?? "");
  const h = s.includes(".") ? await bul(takmaAd(s.slice(0, s.lastIndexOf(".")))) : null;
  if (!h || !h.jetonlar.includes(await sha(s))) throw new Hata("Oturum bitmiş, yeniden giriş yap.", 401);
  return h;
}
async function sifreDogrula(h: any, sifre: string) {
  if (h.kilit && Date.parse(h.kilit) > Date.now()) throw new Hata("Çok fazla yanlış deneme. 15 dakika sonra dene.", 429);
  if (await ozetle(sifre, h.tuz) === h.ozet) return;
  const hata = h.hata + 1;
  await guncelle(h.kad, hata >= 5 ? { hata: 0, kilit: new Date(Date.now() + 15 * 60000).toISOString() } : { hata });
  throw new Hata("Takma ad ya da şifre yanlış.", 401);
}

async function liste(kad: string) {
  const bag = await vt(`arkadaslik?or=(isteyen.eq.${q(kad)},istenen.eq.${q(kad)})&select=*`);
  const digeri = (b: any) => (b.isteyen === kad ? b.istenen : b.isteyen);
  const adlar = bag.filter((b: any) => b.onay).map(digeri);
  const arkadaslar = adlar.length ? await vt(`hesaplar?kad=in.(${adlar.map(q).join(",")})&select=kad,puan,seri`) : [];
  return {
    arkadaslar,
    gelen: bag.filter((b: any) => !b.onay && b.istenen === kad).map(digeri),
    giden: bag.filter((b: any) => !b.onay && b.isteyen === kad).map(digeri),
  };
}

const sayi = (x: unknown) => Math.max(0, Math.min(10_000_000, Math.floor(Number(x)) || 0));
const ikisi = (x: string, y: string) => `arkadaslik?or=(and(isteyen.eq.${q(x)},istenen.eq.${q(y)}),and(isteyen.eq.${q(y)},istenen.eq.${q(x)}))`;

async function islem(g: any) {
  if (g.islem === "durum") {
    try { await vt("hesaplar?select=kad&limit=1"); await vt("arkadaslik?select=onay&limit=1"); } catch { return { hazir: false }; }
    return { hazir: !!Deno.env.get("DAVET_KODU") };
  }
  if (g.islem === "kayit" || g.islem === "giris") {
    const kad = takmaAd(g.kad), sifre = String(g.sifre ?? "");
    if (sifre.length < 6 || sifre.length > 64) throw new Hata("Şifre en az 6 karakter olmalı.");
    if (g.islem === "giris") {
      const h = await bul(kad);
      if (!h) throw new Hata("Takma ad ya da şifre yanlış.", 401);
      await sifreDogrula(h, sifre);
      return { jeton: await oturumAc(h), kad };
    }
    const davet = Deno.env.get("DAVET_KODU");
    if (!davet || String(g.davet ?? "").trim().toUpperCase() !== davet) throw new Hata("Davet kodu yanlış.", 403);
    if (await bul(kad)) throw new Hata("Bu takma ad alınmış.", 409);
    const tuz = rastgele(16);
    await vt("hesaplar", { method: "POST", body: JSON.stringify({ kad, tuz, ozet: await ozetle(sifre, tuz) }) });
    return { jeton: await oturumAc({ kad, jetonlar: [] }), kad };
  }

  const h = await oturum(g.jeton);
  const kad: string = h.kad;
  if (g.islem === "ben") {
    await guncelle(kad, { puan: sayi(g.puan), seri: sayi(g.seri) });
    return { kad, ...(await liste(kad)) };
  }
  if (g.islem === "istek") {
    const hedef = takmaAd(g.hedef);
    if (hedef === kad) throw new Hata("Kendini ekleyemezsin 🙂");
    if (!(await bul(hedef))) throw new Hata("Böyle bir takma ad yok.", 404);
    const var_ = (await vt(`${ikisi(kad, hedef)}&select=*`))[0];
    if (var_) {
      // karşı taraf zaten istek göndermişse bu, kabul sayılır
      if (!var_.onay && var_.istenen === kad) await vt(ikisi(kad, hedef), { method: "PATCH", body: JSON.stringify({ onay: true }) });
    } else {
      if ((await vt(`arkadaslik?isteyen=eq.${q(kad)}&select=istenen`)).length >= 50) throw new Hata("Çok fazla istek gönderdin.");
      await vt("arkadaslik", { method: "POST", body: JSON.stringify({ isteyen: kad, istenen: hedef }) });
    }
    return liste(kad);
  }
  if (g.islem === "kabul") {
    await vt(`arkadaslik?isteyen=eq.${q(takmaAd(g.hedef))}&istenen=eq.${q(kad)}`, { method: "PATCH", body: JSON.stringify({ onay: true }) });
    return liste(kad);
  }
  if (g.islem === "sil") {
    await vt(ikisi(kad, takmaAd(g.hedef)), { method: "DELETE" });
    return liste(kad);
  }
  if (g.islem === "cikis") {
    const s = await sha(String(g.jeton));
    await guncelle(kad, { jetonlar: h.jetonlar.filter((x: string) => x !== s) });
    return {};
  }
  if (g.islem === "hesap_sil") {
    await sifreDogrula(h, String(g.sifre ?? ""));
    await vt(`hesaplar?kad=eq.${q(kad)}`, { method: "DELETE" });
    return {};
  }
  throw new Hata("Bilinmeyen işlem.");
}

Deno.serve(async (istek: Request) => {
  if (istek.method === "OPTIONS") return new Response("ok", { headers: BASLIK });
  if (istek.method !== "POST") return cevap({ hata: "Yalnızca POST." }, 405);
  try {
    const metin = await istek.text();
    if (metin.length > 2000) throw new Hata("İstek çok büyük.", 413);
    return cevap(await islem(JSON.parse(metin)));
  } catch (e) {
    return e instanceof Hata ? cevap({ hata: e.message }, e.durum) : cevap({ hata: "Bir şeyler ters gitti." }, 500);
  }
});
