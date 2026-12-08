# Yalçıntaş Hafriyat – Şantiye Takip Uygulaması

Telefona yüklenebilen (ana ekrana eklenen) şantiye, iş, araç ve malzeme takip uygulaması.
Veriler ücretsiz Google Firebase veritabanında tutulur; tüm personel aynı verileri anlık görür.
İnternet yokken girilen kayıtlar telefonda bekler, bağlantı gelince kendiliğinden gönderilir.

Toplam kurulum süresi yaklaşık 15 dakika. Bir kez yapılır.

---

## Adım 1 – Firebase veritabanını açın (ücretsiz)

1. https://console.firebase.google.com adresine Google hesabınızla girin.
2. **Proje oluştur** → ad: `yalcintas-takip` → Google Analytics'i kapatabilirsiniz → **Oluştur**.
3. Sol menü **Derleme (Build) → Authentication → Başlayın**.
   **Sign-in method** sekmesinde **Anonim (Anonymous)** satırını **Etkinleştir** → Kaydet.
4. Sol menü **Derleme → Firestore Database → Veritabanı oluştur**.
   Konum: `eur3 (europe-west)` → **Üretim modunda başlat** → Oluştur.
5. Firestore içinde **Kurallar (Rules)** sekmesine geçin. Oradaki her şeyi silin,
   bu klasördeki `firestore.rules` dosyasının içeriğini yapıştırın → **Yayınla**.
6. Sol üstteki dişli çark → **Proje ayarları** → aşağıda **Uygulamalarınız** → web simgesi `</>`.
   Takma ad: `yalcintas` → **Uygulamayı kaydet**.
   Ekranda çıkan `firebaseConfig = { apiKey: ..., ... }` bilgilerini kopyalayın.
7. Bu klasördeki **config.js** dosyasını açın; `BURAYA_API_KEY` ve diğer örnek değerlerin
   yerine kopyaladığınız değerleri yazın. Aynı dosyada **SIRKET_SIFRE** değerini
   personele vereceğiniz şifreyle değiştirin.

## Adım 2 – GitHub'a yükleyin

1. https://github.com adresinde hesap açın (varsa giriş yapın).
2. Sağ üstte **+ → New repository**. Ad: `yalcintas-takip`, **Public** seçin → **Create repository**.
3. Açılan sayfada **uploading an existing file** bağlantısına tıklayın.
4. Bu klasördeki tüm dosyaları (index.html, config.js, sw.js, manifest.webmanifest,
   üç .png simgesi, firestore.rules, README.md) sürükleyip bırakın → **Commit changes**.
5. Depoda **Settings → Pages** bölümüne gidin.
   **Branch: main**, klasör **/ (root)** seçin → **Save**.
6. 1–2 dakika sonra aynı sayfanın üstünde adres çıkar:
   `https://KULLANICIADINIZ.github.io/yalcintas-takip/`

## Adım 3 – Firebase'e GitHub adresini tanıtın

Firebase → **Authentication → Ayarlar (Settings) → Yetkili alan adları (Authorized domains)** →
**Alan adı ekle** → `KULLANICIADINIZ.github.io` → Ekle.

## Adım 4 – Telefona yükleyin

Adresi personele WhatsApp ile gönderin.

- **Android (Chrome):** Adresi açın → sağ üst ⋮ menü → **Ana ekrana ekle / Uygulamayı yükle**.
- **iPhone (Safari):** Adresi Safari'de açın → alttaki paylaş düğmesi □↑ → **Ana Ekrana Ekle**.

Uygulama ilk açılışta ad-soyad ve şirket şifresini sorar; bir kez girilir.
Çıkış yapmak için sağ üstteki isme iki kez dokunun.

---

## Sonradan değişiklik yapmak

GitHub'da dosyayı açıp kalem simgesiyle düzenleyin veya yenisini yükleyin.
Telefonlar uygulamayı bir sonraki açılışta kendiliğinden günceller.

## Güvenlik notu

Şirket şifresi uygulamaya girişi kolayca engeller ama banka düzeyinde bir koruma değildir.
Şifreyi sadece personelinize verin, işten ayrılan olursa `config.js` içinden değiştirin.
Firebase'in ücretsiz planı (günde 50.000 okuma, 20.000 yazma) bu ölçekteki bir firma için fazlasıyla yeterlidir.

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| index.html | Uygulamanın kendisi |
| config.js | Firebase bilgileri ve şirket şifresi |
| manifest.webmanifest | Telefona yükleme bilgileri (ad, simge, renk) |
| sw.js | İnternetsiz açılmayı sağlar |
| icon-192.png, icon-512.png, apple-touch-icon.png | Uygulama simgeleri |
| firestore.rules | Veritabanı erişim kuralları (Firebase'e yapıştırılır) |
