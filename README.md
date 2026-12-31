# Ders Merkezi

9. sınıf için telefonda kullanılan ders çalışma uygulaması.

## Şu an ne var?
- Biyoloji · 1. Tema: Yaşam (8 konu): anlatım, "Anlamadım" anlatımı, test, sen anlat
- Sürekli yenilenen sorular, seviye testi, yanlış tekrarı, yazılı planı, açık uçlu deneme
- MEB ders kitaplarına linkler
- Mola köşesi: piyano, resim, zekâ oyunları, rahatlama; telefona uygulama olarak kurulabilir
- İngilizce yolu (seviye testi + basamaklar), Pomodoro, alarm ve kronometre
- Ezber: kart, yazarak hatırlama ya da eşleştirme (aralıklı tekrar)
- İlerleme yalnızca kullandığın cihazda saklanır.

Yapay zekâ isteğe bağlıdır: [YAPAY-ZEKA.md](YAPAY-ZEKA.md). Puan, rozet ve Pomodoro sonraki adımda.

## Çalıştırma
Kurulum yok: `index.html` dosyasını tarayıcıda aç.

## Yeni ders ekleme
`data/` içine `biyoloji-tema1.js` ile aynı biçimde bir dosya ekle ve `index.html` içinde `app.js`'ten önce çağır.

## Kaynak
Konular MEB 9. Sınıf Biyoloji Ders Kitabı'na (tymm.meb.gov.tr) dayanır. Metin ve sorular yeniden yazılmıştır; kitabın PDF'i depoya eklenmez.
- Günlük hedef, seri, puan, seviye, rozetler ve günlük takvim hatırlatması
- Profil, turuncu elmasla seri dondurma, ad ve şifreyle hesap ve arkadaşlar (`supabase/hesap.sql`)
- Sorularım: soru fotoğrafı (yazı cihazda okunur, `ocr/`), kategoriler, yıldız
- Haftalık görev, haftalık yanlış tekrarı, arkadaşla 10 soruluk yarış (kodla)
