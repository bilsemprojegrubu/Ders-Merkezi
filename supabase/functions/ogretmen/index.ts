// Ders Merkezi yapay zekâ öğretmeni. Anahtar yalnızca Supabase "Secrets" içinde durur.
// Gerekli: UYGULAMA_SIFRESI ve GROQ_API_KEY (ücretsiz plan) ya da ANTHROPIC_API_KEY (ücretli).
// İsteğe bağlı: GROQ_MODEL, MODEL.
import Anthropic from "npm:@anthropic-ai/sdk";

const MODEL = Deno.env.get("MODEL") ?? "claude-opus-5-6";
const CORS = {
  "access-control-allow-origin": "https://bilsemprojegrubu.github.io",
  "access-control-allow-headers": "content-type, x-uygulama-sifresi",
  "access-control-allow-methods": "POST, OPTIONS",
};
const ORTAK = `Sen 9. sınıf öğrencisine yardım eden bir ders öğretmenisin. Kullanıcı büyük olasılıkla 18 yaşından küçük.
Sade Türkçe kullan, ağır terimi açıklayarak kullan. Yalnızca ders konularında konuş; konu dışı, uygunsuz ya da riskli istekleri nazikçe geri çevir.
Kişisel bilgi isteme. Öğrenci kendine zarar verme ya da tehlikede olma gibi bir şey yazarsa güvendiği bir yetişkine ve 112'ye başvurmasını söyle.
Cevaplarını <kitap> içindeki anlatıma dayandır. Orada olmayan bir şey söylersen "bu kitapta yok, emin değilim" diye belirt. Düz metin yaz, markdown kullanma.`;

const cevap = (govde: unknown, durum = 200) =>
  new Response(JSON.stringify(govde), { status: durum, headers: { ...CORS, "content-type": "application/json" } });

const GROQ = Deno.env.get("GROQ_API_KEY");
const GROQ_MODEL = Deno.env.get("GROQ_MODEL") ?? "openai/gpt-oss-120b";
class Yogun extends Error {}

// Ücretsiz planda dakikalık sınır küçük: konu metninden soruyla en ilgili satırlar seçilir.
function kirp(kaynak: string, ipucu: string, sinir: number) {
  if (kaynak.length <= sinir) return kaynak;
  const kelimeler = [...new Set(ipucu.toLocaleLowerCase("tr").split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 3).map((w) => w.slice(0, 5)))];
  const satirlar = kaynak.split("\n").map((t, i) => {
    const k = t.toLocaleLowerCase("tr");
    return { t: t.slice(0, 600), i, puan: kelimeler.filter((w) => k.includes(w)).length };
  });
  const secilen: typeof satirlar = [];
  let boy = 0;
  for (const x of [...satirlar].sort((a, b) => b.puan - a.puan || a.i - b.i)) {
    if (boy + x.t.length > sinir) continue;
    secilen.push(x);
    boy += x.t.length + 1;
  }
  return secilen.sort((a, b) => a.i - b.i).map((x) => x.t).join("\n");
}

async function groqSor(system: string, messages: Anthropic.Beta.BetaMessageParam[], sema?: Record<string, unknown>) {
  const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${GROQ}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: GROQ_MODEL,
      max_completion_tokens: 2000,
      ...(GROQ_MODEL.includes("gpt-oss") ? { reasoning_effort: "low" } : {}),
      ...(sema ? { response_format: { type: "json_object" } } : {}),
      messages: [
        { role: "system", content: sema ? `${system}\nYalnızca şu şemaya uyan bir JSON nesnesi yaz: ${JSON.stringify(sema)}` : system },
        ...messages,
      ],
    }),
  });
  if (r.status === 429 || r.status === 413) throw new Yogun();
  if (!r.ok) throw new Error(`Groq ${r.status}: ${(await r.text()).slice(0, 300)}`);
  const secim = (await r.json()).choices?.[0];
  if (secim?.finish_reason !== "stop" || !secim.message?.content) throw new Error("Yapay zekâ bu isteği tamamlayamadı.");
  return secim.message.content as string;
}

async function sor(system: string, messages: Anthropic.Beta.BetaMessageParam[], sema?: Record<string, unknown>) {
  if (GROQ) return groqSor(system, messages, sema);
  const client = new Anthropic();
  const r = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system,
    messages,
    output_config: { effort: "medium", ...(sema ? { format: { type: "json_schema", schema: sema } } : {}) },
  });
  if (r.stop_reason !== "end_turn") throw new Error("Yapay zekâ bu isteği tamamlayamadı.");
  return r.content.map((b) => (b.type === "text" ? b.text : "")).join("");
}

const SORU_SEMASI = {
  type: "object",
  properties: {
    soru: { type: "string" }, dogru: { type: "string" },
    yanlislar: { type: "array", items: { type: "string" } },
    cozum: { type: "string" }, zorluk: { type: "integer", enum: [1, 2, 3] },
  },
  required: ["soru", "dogru", "yanlislar", "cozum", "zorluk"],
  additionalProperties: false,
};
const KONTROL_SEMASI = {
  type: "object",
  properties: { dogru_secenekler: { type: "array", items: { type: "integer" } } },
  required: ["dogru_secenekler"],
  additionalProperties: false,
};

Deno.serve(async (istek) => {
  if (istek.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (istek.method !== "POST") return cevap({ hata: "Yalnızca POST" }, 405);
  const sifre = Deno.env.get("UYGULAMA_SIFRESI");
  if (!sifre || istek.headers.get("x-uygulama-sifresi") !== sifre) return cevap({ hata: "Şifre yanlış" }, 401);
  try {
    const ham = await istek.text();
    if (ham.length > 60000) return cevap({ hata: "İstek çok uzun" }, 413);
    const g = JSON.parse(ham);
    const ipucu = String(g.metin ?? g.mesajlar?.at(-1)?.content ?? "");
    const kaynak = GROQ ? kirp(String(g.kaynak ?? ""), ipucu, g.islem === "soru" ? 5000 : 7000) : String(g.kaynak ?? "").slice(0, 30000);
    const sistem = `${ORTAK}\n<kitap>\n${kaynak}\n</kitap>`;

    if (g.islem === "sohbet") {
      const mesajlar = (g.mesajlar as { role: string; content: string }[]).slice(GROQ ? -4 : -12)
        .map((m) => ({ role: m.role === "assistant" ? "assistant" as const : "user" as const, content: String(m.content).slice(0, GROQ ? 800 : 2000) }));
      while (mesajlar.length && mesajlar[0].role !== "user") mesajlar.shift();
      const metin = await sor(sistem + "\nÖğrenci anlamadığını söylerse önce neresi olduğunu sor. Daha basit dille, farklı bir örnekle anlat ve sonunda küçük bir kontrol sorusu sor. Kısa yaz.", mesajlar);
      return cevap({ metin });
    }
    if (g.islem === "anlat") {
      const metin = await sor(sistem + "\nÖğrenci konuyu sana anlattı. Meraklı bir arkadaş gibi değerlendir: DOĞRU, EKSİK, YANLIŞ başlıklarıyla yaz. Yanlışı geçiştirme, doğrusunu açıkla. Sonunda bir 'neden?' ya da 'nasıl?' sorusu sor.",
        [{ role: "user", content: String(g.metin).slice(0, GROQ ? 2500 : 4000) }]);
      return cevap({ metin });
    }
    if (g.islem === "soru") {
      const s = JSON.parse(await sor(sistem, [{ role: "user", content:
        `Kitaba dayanan, tek doğru cevaplı yeni bir çoktan seçmeli soru yaz. Zorluk: ${Number(g.zorluk) || 2} (1 kolay, 3 zor). Tam 3 yanlış seçenek ver. Şunlara benzemesin: ${JSON.stringify(g.onceki ?? []).slice(0, GROQ ? 800 : 3000)}` }], SORU_SEMASI));
      if (s.yanlislar.length !== 3 || new Set([s.dogru, ...s.yanlislar]).size !== 4) throw new Error("Soru kurallara uymadı.");
      // Kontrol: soruyu cevabı görmeden bir daha çözdür
      const secenekler = [s.dogru, ...s.yanlislar].sort(() => Math.random() - 0.5);
      const k = JSON.parse(await sor(sistem, [{ role: "user", content:
        `Soruyu çöz. Doğru olan TÜM seçeneklerin numaralarını ver.\n${s.soru}\n${secenekler.map((x, i) => `${i}. ${x}`).join("\n")}` }], KONTROL_SEMASI));
      if (k.dogru_secenekler.length !== 1 || secenekler[k.dogru_secenekler[0]] !== s.dogru) throw new Error("Soru kontrolden geçmedi.");
      return cevap({ soru: s });
    }
    return cevap({ hata: "Bilinmeyen işlem" }, 400);
  } catch (e) {
    console.error(e);
    if (e instanceof Yogun) return cevap({ hata: "Ücretsiz sınıra takıldı. 1 dakika sonra tekrar dene; olmazsa yarın." }, 429);
    return cevap({ hata: "Yapay zekâ şu an cevap veremedi, tekrar dene." }, 502);
  }
});
