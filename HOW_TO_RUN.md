# 🚀 Oxford Mastery Uygulaması Nasıl Çalıştırılır?

Bu uygulama modern bir PWA (Progressive Web App) olduğu için bir "Web Sunucusu" üzerinde çalışmalıdır. Doğrudan dosyalara çift tıklayarak çalışmaz.

## 1. Bilgisayarda Açmak (Localhost)

Şu an kullandığınız yöntem en güvenlisidir. Terminalde şu komutun çalıştığından emin olun:

```bash
python -m http.server 8080
```

Ardından tarayıcınızda şu adresi açın:
👉 **[http://localhost:8080](http://localhost:8080)**

---

## 2. Telefondan Açmak (Aynı Wi-Fi)

Eğer telefonunuz ve bilgisayarınız aynı Wi-Fi ağındaysa:

1.  **Bilgisayarınızın IP adresini bulun:**
    *   Terminali açın ve `ipconfig` yazın.
    *   `IPv4 Address` yazan yeri bulun (Örn: `192.168.1.35`).
2.  **Telefonda Açın:**
    *   Telefon tarayıcısına bilgisayarın IP adresi ve portu yazın:
    *   Örn: `http://192.168.1.35:8080`
3.  **Uygulama Olarak Yükleyin:**
    *   Sayfa açılınca "Ana Ekrana Ekle" diyerek telefonunuza yükleyebilirsiniz.

---

## 3. İnternette Yayınlamak (Web - Ücretsiz)

Uygulamayı herkesin erişebileceği gerçek bir web sitesi yapmak için en kolay yöntem **Netlify** veya **Vercel** kullanmaktır (Ücretsiz).

### Yöntem: Netlify Drop (En Kolayı)
1.  [app.netlify.com/drop](https://app.netlify.com/drop) adresine gidin.
2.  `OxfordApp` klasörünü tutup sayfaya sürükleyin.
3.  Saniyeler içinde size özel bir link verecek (örn: `oxford-app.netlify.app`).
4.  Bu linki telefondan açıp arkadaşlarınızla paylaşabilirsiniz!

---

## ⚠️ Dikkat Edilmesi Gerekenler
*   **Asla** `index.html` dosyasına çift tıklayıp açmayın (`file://` hatası alırsınız).
*   Verileriniz tarayıcı hafızasında (LocalStorage) tutulur, silinmez.
