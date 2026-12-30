# Yapay zekâyı bağlama (isteğe bağlı)

Uygulama bunsuz da çalışır. Bağlarsan: sohbet, "Sen anlat" değerlendirmesi ve yapay zekânın yazdığı yeni sorular açılır.

**Ücretsiz yol (Groq):** console.groq.com adresinde hesabı bir yetişkin açar, **API Keys → Create API Key** der ve anahtarı Supabase Secrets bölümüne `GROQ_API_KEY` adıyla ekler. Günlük ve dakikalık istek sınırı vardır. Aşağıdaki Claude adımları ücretli seçenektir.

**Kim yapmalı:** API anahtarı hesabı 18 yaş ve üzeri içindir. Hesabı açma ve ödeme işini bir yetişkin (veli ya da danışman öğretmen) yapmalı. Kullanım ücretlidir; hesapta harcama sınırı belirleyin.

1. platform.claude.com üzerinde bir API anahtarı oluştur.
2. supabase.com'da proje aç. **Edge Functions → Deploy a new function → Via editor**. Ad: `ogretmen`.
3. `supabase/functions/ogretmen/index.ts` dosyasının tamamını editöre yapıştır ve yayınla.
4. Fonksiyonun ayarlarında **Verify JWT** seçeneğini kapat (koruma uygulama şifresiyle yapılır).
5. **Edge Functions → Secrets** bölümüne ekle:
   - `ANTHROPIC_API_KEY` = anahtarın
   - `UYGULAMA_SIFRESI` = kendi belirlediğin uzun bir şifre
6. Uygulamada **Dersler → Yapay zekâ ayarı**: fonksiyon adresini ve şifreyi yaz, kaydet.

Anahtarı asla bu depoya, uygulamadaki kutulara ya da sohbete yazma.
