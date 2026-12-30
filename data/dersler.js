// 9. sınıf dersleri ve resmi MEB ders kitapları (tymm.meb.gov.tr). Kitaplar MEB sitesinden açılır, burada kopyalanmaz.
(function () {
  const kok = "https://tymm.meb.gov.tr/assets/pdf/";
  const kitap = (ad, dosya) => ({ ad, adres: kok + dosya });
  window.KITAPLAR = [
    { ders: "Biyoloji", kitaplar: [kitap("Ders kitabı", "biyoloji-dersi-9sinif-ders-kitabi_20261006_220008_456.pdf")] },
    { ders: "Matematik", kitaplar: [kitap("1. kitap", "matematik-9sinif-ders-kitabi-1kitap_20261006_102913_502.pdf"), kitap("2. kitap", "matematik-9sinif-ders-kitabi-2kitap_20261006_104711_394.pdf")] },
    { ders: "Fizik", kitaplar: [kitap("Ders kitabı", "fizik-dersi-9sinif-ders-kitabi_20261006_194425_076.pdf")] },
    { ders: "Kimya", kitaplar: [kitap("Ders kitabı", "kimya-9sinif-ders-kitabi_20260908_105401_982.pdf")] },
    { ders: "Türk Dili ve Edebiyatı", kitaplar: [kitap("Ders kitabı", "turk-dili-ve-edebiyati-9sinif-ders-kitabi_20261006_100252_162.pdf")] },
    { ders: "Tarih", kitaplar: [kitap("Ders kitabı", "tarih-9sinif-ders-kitabi_20261006_121514_240.pdf")] },
    { ders: "Coğrafya", kitaplar: [kitap("Ders kitabı", "cografya-dersi-9sinif-ders-kitabi_20260907_201524_569.pdf")] },
    { ders: "Din Kültürü ve Ahlak Bilgisi", kitaplar: [kitap("Ders kitabı", "din-kulturu-ve-ahlak-bilgisi-9sinif-ders-kitabi_20261003_185509_939.pdf")] },
    { ders: "İngilizce", kitaplar: [kitap("Ders kitabı", "ingilizce-dersi-9-sinif-ders-kitabi.pdf"), kitap("Çalışma kitabı", "ingilizce-dersi-9sinif-calisma-kitabi_20261013_172611_034.pdf")] }
  ];
})();
