# Anadolu Invest Landing Uygulaması

Bu depo, Anadolu Invest yapay zeka destekli gayrimenkul platformunun halka açık sunum sitesi ve ürün vitrini için hazırlanmış
interaktif landing uygulamasını içerir. Statik bir tanıtım sayfasından öte; canlı ilan veri seti, harita entegrasyonu, senaryo bazlı
getiri hesaplayıcı ve talep toplama süreçlerinin tamamı tarayıcı üzerinden çalışır.

## Öne Çıkan Özellikler
- 📡 **Canlı veri simülasyonu:** İstanbul, Ankara, İzmir, Antalya ve Bursa'dan seçilmiş ilanlar gerçek zamanlı filtrelenebilir ve
  harita üzerinde incelenebilir.
- 🗺️ **Leaflet tabanlı harita:** İlanlar OpenStreetMap altyapısıyla haritada konumlandırılır, pop-up üzerinden hızlı özet bilgisi sunulur.
- 📊 **Senaryolu ROI motoru:** Her ilan için iyimser/nötr/ihtiyatlı senaryolarda IRR, NPV, Cash-on-Cash ve geri ödeme süresi hesaplanır.
- 🧮 **Nakit akışı tabloları:** Geliştirme projelerinin yıl bazlı nakit akışları kullanıcı seçimine göre otomatik güncellenir.
- 📥 **Talep yönetimi:** İletişim formu yerel depolama (LocalStorage) üzerinde gerçek kayıt tutarak doğrulanmış talep sayısını günceller.
- 🧱 **Modüler yapı:** Platform modülleri, yol haritası ve operasyonel kabiliyetler dinamik olarak oluşturulur ve tek merkezden yönetilir.

## Lokal Önizleme
Projeyi yerel ortamınızda çalıştırmak için basit bir statik sunucu yeterlidir. Python kuruluysa aşağıdaki komutlarla birkaç saniye
içinde yayına alabilirsiniz.

```bash
cd chagpt
python3 -m http.server 8000
```

Komutun ardından tarayıcınızdan [http://localhost:8000](http://localhost:8000) adresine giderek uygulamayı görüntüleyin. Leaflet
haritası için ekstra bir yapılandırmaya ihtiyaç yoktur.

## Kod Yapısı
- `index.html` – Navigasyon, kahraman bileşeni, canlı analiz paneli, modül kartları, yol haritası, ROI hesaplayıcı ve iletişim formunu
  barındıran ana belge.
- `styles/main.css` – Karanlık temalı tasarım sistemi, grid yerleşimleri, mobil menü ve interaktif bileşenlere ait tüm stiller.
- `scripts/main.js` – Veri modelini, filtreleme mantığını, Leaflet harita entegrasyonunu, ROI senaryolarını ve talep yönetimini
  yöneten tekil JavaScript paketi.

## Geliştirme Notları
- Harita için kullanılan OpenStreetMap döşeme katmanları açık lisanslıdır; anahtar gerektirmez.
- Talep formu, backend olmaksızın doğrulanmış talepleri LocalStorage üzerinde tutar. İstenirse gerçek API entegrasyonu için aynı
  arayüz kullanılabilir.
- Veri seti şu anda demo amaçlıdır; crawler modülü devreye alındığında aynı bileşenler doğrudan üretim verisiyle çalışacak şekilde
  tasarlanmıştır.
- Tasarım sistemi, gelecekte React/Next.js tabanlı panele taşınabilmesi için bileşen merkezli token yapısına sahiptir.

## Katkıda Bulunma
Pull request gönderirken aşağıdaki adımları izleyin:
1. Kod stilinin korunması için mevcut değişken ve sınıf isimlerini referans alın.
2. Yeni modüller ekleniyorsa `modules` veri yapısını güncelleyin ve gerekli içerik bölümünü otomatik render eden fonksiyonlara
   dokunun.
3. Haritaya yeni veri katmanları eklenecekse `updateMap` fonksiyonunda bounds ve özet metriklerini güncellemeyi unutmayın.
