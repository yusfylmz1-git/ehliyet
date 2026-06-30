# 🚗 Fahrschule TR — Avusturya Ehliyet Sınavı (Almanca Sorular, Türkçe Açıklama)

Avusturya **Führerschein Klasse B** (otomobil) teori sınavına hazırlık uygulaması.
Hedef kitle: **Almancası çok az olan** ama Avusturya'da ehliyet almak isteyen kişiler.

Her soru **Almanca** sorulur; altında **Türkçe çevirisi** ve en önemlisi **neden o cevabın
doğru olduğunu anlatan Türkçe açıklama** bulunur. Böylece kişi hem trafik kuralını öğrenir
hem de sınavda karşısına çıkacak Almanca kalıpları tanır.

---

## ✨ Özellikler

| Modül | Açıklama |
|-------|----------|
| 🏠 **Ana Sayfa** | Genel ilerleme, hızlı erişim |
| 📚 **Öğrenme Modu** | Kategori kategori, doğru cevap + Türkçe açıklama açık |
| ✍️ **Alıştırma** | Anında geri bildirimli sınırsız soru çözme |
| ⏱️ **Sınav Simülasyonu** | Süreli (20 dk), 20 soruluk, %80 geçme eşiği; sorular tüm havuzdan rastgele |
| 🚸 **Trafik İşaretleri** | 56 işaret; gruplu katalog, arama, Almanca/Türkçe ad + anlam |
| 🗂️ **Kelime Kartları** | ~60 Almanca↔Türkçe trafik terimi (kart + liste modu) |
| 🗃️ **Soru Havuzu** | Kendi sorunu ekle/düzenle/sil, önizle, hazır soruları havuzdan gizle/göster |
| 📊 **İstatistik** | Kategori bazında başarı, sınav geçmişi |
| 📝 **Çalışma Kâğıdı** | Yazdırılabilir / PDF test kâğıdı + cevap anahtarı |
| 🇹🇷/🇩🇪 **Dil anahtarı** | Türkçe çeviriyi açıp kapatabilme (gerçek sınav provası için) |

Ek özellikler:
- **Kendi sorularını ekleme:** Her kategoriye, canlı önizlemeli ve doğrulamalı (hata korumalı) bir formla soru ekleyebilirsin. Eklediğin sorular öğrenme/alıştırma/sınava da karışır.
- **Birleşik havuz:** Sınav ve alıştırmalar, hazır + senin eklediğin (gizli olmayan) tüm sorulardan rastgele çeker.
- **Çoklu doğru şık** desteği (gerçek sınavdaki gibi).
- **Trafik işaretleri** satır içi SVG olarak çizilir (internet gerektirmez).
- İlerleme ve eklenen sorular **tarayıcıda** (localStorage) saklanır — sunucu/internet gerekmez.
- Tamamen **çevrimdışı** çalışır, **mobil uyumlu**, **bağımlılık yok** (saf HTML/CSS/JS).

---

## ▶️ Nasıl Çalıştırılır?

İnternet veya kurulum **gerekmez**. İki yol var:

**1) En kolay yol:**
`index.html` dosyasına **çift tıkla** — tarayıcıda açılır, hazır.

**2) (Önerilen) Yerel sunucu ile** (bazı tarayıcılar `file://` ile çok katı olabilir):
```bash
# Proje klasöründe:
python -m http.server 8000
# Sonra tarayıcıda: http://localhost:8000
```

Çalışma kâğıdı için: `arbeitsblatt.html` dosyasını aç → kategori/soru sayısı seç →
**🖨️ Yazdır / PDF** ile bastır veya PDF olarak kaydet (`Ctrl+P`).

---

## 📱 Android & iOS'ta Kullanım (PWA)

Uygulama bir **PWA**'dır: telefonun tarayıcısında açıp **ana ekrana eklediğinde**
tam ekran, çevrimdışı çalışan bir uygulama gibi davranır (Android + iOS).

> ⚠️ **Önemli:** Telefona kurmak için uygulamanın bir **adreste (https)** yayında olması gerekir.
> Telefonda doğrudan `file://` ile kurulum/çevrimdışı önbellek çalışmaz (bu tarayıcı güvenlik kuralıdır).

**Adım 1 – Yayına al (ücretsiz seçenekler):**
- **GitHub Pages:** Bu klasörü bir GitHub deposuna yükle → Settings → Pages → kaynak olarak ana dalı seç. Sana `https://kullanici.github.io/repo/` adresi verir.
- **Netlify / Cloudflare Pages / Vercel:** Klasörü sürükle-bırak ile yükle → anında https adresi.
- **Aynı ağda hızlı test:** Bilgisayarda `python -m http.server 8000` çalıştır, telefonu aynı Wi‑Fi'ye bağla, telefonun tarayıcısında `http://<bilgisayar-IP>:8000` aç (kurulum için yine de https önerilir).

**Adım 2 – Ana ekrana ekle:**
- **Android (Chrome):** Adresi aç → menü (⋮) → **"Uygulamayı yükle" / "Ana ekrana ekle"**.
- **iOS (Safari):** Adresi aç → **Paylaş** ⬆️ → **"Ana Ekrana Ekle"**.

Artık simgeye dokununca uygulama tam ekran açılır ve internet olmadan da çalışır.
İlerlemen ve eklediğin sorular telefonun tarayıcısında saklanır.

### Gerçek mağaza uygulaması (Play Store / App Store)
Mağazada yayınlamak istersen aynı kod **Capacitor** ile native projeye sarılabilir:
```bash
npm init -y
npm i @capacitor/core @capacitor/cli
npx cap init "Fahrschule TR" com.fahrschule.tr --web-dir .
npm i @capacitor/android @capacitor/ios
npx cap add android   # Android Studio gerekir
npx cap add ios       # Xcode + Mac gerekir
npx cap copy
npx cap open android  # ya da: npx cap open ios
```
> Gereksinimler: Node.js, Android için **Android Studio**, iOS için **Mac + Xcode**;
> mağaza yayını için Google Play (tek seferlik ücret) ve Apple Developer (yıllık ücret) hesapları.

---

## 📁 Proje Yapısı

```
oyun1/
├── index.html            # Ana uygulama (giriş noktası)
├── arbeitsblatt.html     # Yazdırılabilir çalışma kâğıdı üreteci
├── manifest.json         # PWA tanımı (ad, ikon, tema)
├── sw.js                 # Service worker (çevrimdışı önbellek)
├── icon.svg              # Uygulama ikonu (PWA / ana ekran)
├── README.md             # Bu dosya
├── css/
│   └── styles.css        # Tüm stiller
├── js/
│   ├── app.js            # Uygulama mantığı (tüm ekranlar)
│   └── storage.js        # localStorage ile ilerleme + kullanıcı soruları
└── data/
    ├── questions.js      # SORU BANKASI (Almanca + Türkçe + açıklama)
    ├── vocab.js          # Trafik terimleri sözlüğü
    └── signs.js          # Trafik işaretleri (SVG) + katalog
```

---

## ➕ Yeni Soru Ekleme

`data/questions.js` içindeki `QUESTIONS` dizisine yeni bir nesne ekle:

```js
{
  id: 61,                       // benzersiz numara
  cat: "vorrang",               // kategori anahtarı (CATEGORIES'te tanımlı)
  img: "stop",                  // (opsiyonel) signs.js'teki işaret id'si
  diff: 2,                      // zorluk: 1 kolay, 2 orta, 3 zor
  q:  "Almanca soru metni...",
  qTr:"Türkçe çevirisi...",
  answers: [
    { de: "Almanca şık", tr: "Türkçe şık", ok: true  },
    { de: "Almanca şık", tr: "Türkçe şık", ok: false }
    // birden fazla "ok: true" olabilir
  ],
  exp: "Türkçe açıklama: neden doğru/yanlış..."
}
```

Yeni **kategori** eklemek için `CATEGORIES` nesnesine, yeni **kelime** için
`data/vocab.js`'e, yeni **işaret** için `data/signs.js`'e ekleme yapılır.

---

## ⚠️ Sorular Hakkında Önemli Not (Dürüstlük)

Bu uygulamadaki sorular, **gerçek Avusturya trafik kurallarına (StVO, KFG, FSG) dayalı
ÖZGÜN alıştırma sorularıdır.** Resmî teori sınavının soru havuzu telifli ve kapalıdır;
bu yüzden bu projede o soruların **birebir kopyası yer almaz**.

Amaç, gerçek sınavda ölçülen **bilgiyi ve kuralları** (hız limitleri, geçiş önceliği,
alkol sınırı, Rettungsgasse, zorunlu donanım, davranış kuralları vb.) sınav formatında
çalıştırıp kişiyi hazır hâle getirmektir. İçerikteki kurallar güncel Avusturya mevzuatına
göre hazırlanmıştır.

**Kesin ve güncel bilgi için** resmî kaynakları esas alın:
- ÖAMTC — https://www.oeamtc.at
- ARBÖ — https://www.arboe.at
- BMK (Ulaştırma Bakanlığı) — https://www.bmk.gv.at
- Resmî sınav: yetkili sürücü kursu (**Fahrschule**) üzerinden.

---

## 📌 Hızlı Kural Özeti (sınavda en çok çıkanlar)

- **Hız:** Ortsgebiet **50**, Freilandstraße **100**, Autobahn **130** km/sa.
- **Alkol:** genel **0,5 ‰**; deneme süresinde (Probezeit, 3 yıl) **0,1 ‰**.
- **Öncelik:** işaretsiz kavşakta **sağdan gelen** önceliklidir (*Rechtsregel*).
- **Otoyolda tıkanma:** **Rettungsgasse** (kurtarma koridoru) oluştur.
- **Zorunlu donanım:** üçgen reflektör + ilk yardım çantası + reflektörlü yelek.
- **Telefon:** sadece hands-free.
- **Çocuk koltuğu:** 14 yaş ve 135 cm'e kadar.
- **Acil numaralar:** 112 (genel), 144 (ambulans), 133 (polis), 122 (itfaiye).

---

## 🛠️ Teknik

- Saf **HTML + CSS + JavaScript** (vanilla). Framework yok, derleme yok, paket yok.
- Veri tarayıcıda **localStorage** ile saklanır.
- Tüm görseller satır içi **SVG** → çevrimdışı çalışır.

İyi çalışmalar ve sınavda başarılar! 🍀
*Viel Erfolg bei der Prüfung!*
