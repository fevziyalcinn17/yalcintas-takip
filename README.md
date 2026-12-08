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
   yerine kopyaladığınız değerleri yazın.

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

Uygulama ilk açılışta kullanıcı adı ve şifre sorar; bir kez girilir.
Çıkış yapmak için sağ üstteki adınıza dokunun → Çıkış yap.

---

## Kullanıcı girişi ve güvenlik (kullanıcı adı + şifre)

Uygulamaya sadece yöneticinin açtığı kullanıcılar girebilir. Ortak şirket şifresi kaldırıldı.
Her kişinin kendi kullanıcı adı ve şifresi var. Şifreler Firebase'de saklanır, GitHub'da durmaz.

### Bir kerelik kurulum (sırayla yapın)

1. **E-posta/Şifre girişini açın:** Firebase → Authentication → Sign-in method →
   **E-posta/Şifre (Email/Password)** → Etkinleştir → Kaydet.
2. **Kurucu yönetici hesabını açın:** Authentication → Users → **Kullanıcı ekle (Add user)**.
   E-posta: `yonetici@yalcintas.app`, şifre: kendi belirlediğiniz güçlü bir şifre.
   (Uygulamada kullanıcı adı olarak `yonetici` yazıp bu şifreyle girersiniz.)
3. **Firestore kurallarını güncelleyin:** Firestore Database → Kurallar (Rules) → içindekileri silin,
   bu depodaki `firestore.rules` dosyasının içeriğini yapıştırın → **Yayınla**.
4. **Anonim girişi kapatın:** Authentication → Sign-in method → **Anonim (Anonymous)** → Devre dışı.
5. Uygulamayı açın, `yonetici` ve şifrenizle girin. Sağ üstteki adınıza dokunun →
   **Kullanıcıları yönet** → her personel için ad soyad, kullanıcı adı ve şifre girin.
   Kullanıcı adını ve şifreyi kişiye siz verirsiniz.

### Günlük kullanım

- **İşten ayrılan olursa:** Kullanıcıları yönet → kişinin yanındaki **Girişi kapat**.
  Telefonu açık olsa bile hemen veri göremez, kayıt giremez.
- **Şifresini unutan olursa:** Girişini kapatıp yeni bir kullanıcı adıyla tekrar açın
  ya da Firebase → Authentication → Users ekranında kişiyi silip aynı adla yeniden ekleyin.
- **Yetkiler:** *Personel* kayıt girer, sadece kendi girdiği kaydı silebilir.
  *Yönetici* her kaydı silebilir ve kullanıcı ekler/kapatır.
- Herkes kendi şifresini sağ üstteki adına dokunarak değiştirebilir.

Kurucu kullanıcı adını değiştirmek isterseniz `config.js` içindeki `YONETICI_KULLANICI` ile
`firestore.rules` içindeki `yonetici@yalcintas.app` adresini birlikte değiştirin.

## Sonradan değişiklik yapmak

GitHub'da dosyayı açıp kalem simgesiyle düzenleyin veya yenisini yükleyin.
Telefonlar uygulamayı bir sonraki açılışta kendiliğinden günceller.

## Güvenlik notu

config.js içindeki Firebase bilgileri (apiKey vb.) gizli değildir, herkesin görmesi sorun olmaz.
Asıl koruma Firestore kurallarıdır: yöneticinin eklemediği hiç kimse veri okuyamaz ve yazamaz.
Firebase'in ücretsiz planı (günde 50.000 okuma, 20.000 yazma) bu ölçekteki bir firma için fazlasıyla yeterlidir.

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| index.html | Uygulamanın kendisi |
| config.js | Firebase bilgileri ve kurucu yönetici kullanıcı adı |
| manifest.webmanifest | Telefona yükleme bilgileri (ad, simge, renk) |
| sw.js | İnternetsiz açılmayı sağlar |
| icon-192.png, icon-512.png, apple-touch-icon.png | Uygulama simgeleri |
| firestore.rules | Veritabanı erişim kuralları (Firebase'e yapıştırılır) |
