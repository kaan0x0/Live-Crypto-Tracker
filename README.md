# CryptoDash

Canlı kripto piyasa paneli. Bitcoin, Ethereum ve seçili varlıkların fiyatını, 24 saatlik değişimini, gün içi aralığını ve hacmini tek ekranda gösterir.

**Canlı demo:** [kaan0x0.github.io/Live-Crypto-Tracker](https://kaan0x0.github.io/Live-Crypto-Tracker/)

## Ne yapar

- CoinGecko üzerinden USD fiyatlarını çeker
- 30 saniyede bir otomatik yeniler
- İsim veya sembolle arama yapar
- Yükleniyor, boş sonuç ve bağlantı hatası durumlarını gösterir
- Bağlantı koparsa son başarılı veriyi ekranda tutar

## Çalıştırma

Kurulum gerekmez. Depoyu klonlayıp `index.html` dosyasını tarayıcıda açın:

```bash
git clone https://github.com/kaan0x0/Live-Crypto-Tracker.git
cd Live-Crypto-Tracker
```

Yerel bir sunucu tercih ederseniz:

```bash
python3 -m http.server 4173
```

Ardından `http://127.0.0.1:4173` adresini açın.

## Teknoloji

- HTML, CSS, JavaScript
- CoinGecko public markets API
- GitHub Pages

## Not

Gösterilen fiyatlar bilgilendirme amaçlıdır. Yatırım tavsiyesi değildir.
