# Sınav Yönetim Sistemi

Bu sürümde `sinav-otomasyonu/gorsel-taslak/kurumsal-yerlesim.html` dosyasındaki kurumsal arayüz tasarımı React projesinin ana yerleşimine aktarılmıştır. Menü, üst kurum başlığı, sayfa çalışma alanı, alt bilgi, renkler, tipografi ve responsive yerleşim bu tasarım esas alınarak uygulanmıştır. Senin projenin sayfa ve iş akışları korunmuştur.

## Çalıştırma

ZIP'i ayrı bir klasöre çıkartıp o klasörü VS Code ile açın. Projenin kök klasöründe terminalden çalıştırın:

```sh
cd frontend
npm install
npm run dev
```

Terminalde verilen yerel adresi tarayıcıda açın.

Node.js ve npm kurulu olmalıdır. Proje Windows ve macOS üzerinde çalışacak şekilde kaynak kod olarak paylaşılmıştır. `node_modules` klasörü ZIP'e eklenmemiştir; her bilgisayarda `npm install` ile kurulmalıdır.

Önceki uygulama aynı localhost adresinde açılmışsa tarayıcı yerel verileri ortak olabilir; mevcut deneme kayıtları korunur. Ayrı deneme için gizli pencere kullanabilirsiniz. Yeni npm paketi eklenmedi.

## Bengisu ekleri — seçili 9 özellik

Temel proje: `sinav-yonetim-sistemi-2(1).zip`. Kaynak: `Sinav-Prototip.zip` içindeki `sinav-prototip/index.html`. Bengisu'nun JavaScript mantığı mevcut React/TypeScript veri modeline uyarlandı. Mevcut kurumsal tasarım, menüler ve paket sürümleri korunmuştur.

### Eklenenler

- **Sınav Programı:** günlük ve haftalık takvim; sürükle-bırak; taşınacak hücrenin renkli uygunluk kontrolü ve anlık kural uyarıları; geçersiz düzenlemeleri engelleme. Mevcut dört sınıflı tablo ve düzenleme formu korunur. Kontroller mevcut dönem, ders süresi, kayıtlar, salon/gözetmen müsaitliği, kapasite, günlük sınır, öğle arası ve salon ara süresi üzerinden çalışır. Planlamada seçilen saat/ara/hafta sonu ayarları program oluşturulunca saklanır. Henüz gözetmen atanmamış bir taslak sınav taşınabilir (uyarı), ancak onaya gönderilemez.
- **Onaylama:** geri gönderme gerekçesi zorunlu ve komisyona görünür; kesin kural ihlali varsa onay işlemleri engellenir; onaya gönderilmiş/onaylanmış/yayınlanmış programı etkileyen değişikliklerde taslağa dönülür, yerleştirme hazırlığı sıfırlanır ve önceki sınav programı sürüm olarak saklanır. Sürümler ekranında eski program açılabilir.
- **Derslik Yönetimi:** mevcut pencere/kapı sıra alanları oturma planına bağlandı; formda yazarken anlık önizleme, kayıttan sonra oturma düzenlerinde aynı plan; normal kapasite maksimum kapasiteyi aşarsa kaydetme engellenir. Laboratuvar görünümü korunur. Maksimum kapasite otomatik hesaplanmaz ve elle girilir.

İşaretlenmeyen otomatik öğrenci dağıtımı, görsel onay aşama çubuğu, genişletilmiş işlem geçmişi ve maksimum kapasitenin otomatik hesaplanması eklenmedi. Otomatik planlama algoritması değiştirilmedi.

## Deneme adımları

1. Sınav Planlama > Sınav Programı > Takvim: günlük/haftalık geçişi, kart sürükleme ve geçersiz hücreyi deneyin. Sınav kartına tıklayarak tarih/saat/salon/gözetmen değiştirin. Kilitli sınavı taşımak için önce kilidi kaldırın.
2. Kural ihlali olan taslağı onaya göndermeyi deneyin. Başlangıçtaki örnek sınavların gözetmenleri boş olabilir; her salona gözetmen atanması gerekir. Uyarı değil, kesin ihlal onayı engeller.
3. İhlalleri düzelttikten sonra komisyon olarak onaya gönderin. Başkan panelinde boş gerekçeyle geri göndermeyi, ardından gerekçeli geri göndermeyi deneyin; komisyon onay ekranında gerekçeyi görün.
4. Geçerli programı onayladıktan sonra sınavı düzenleyin; taslağa dönüşü ve Program Sürümleri ekranındaki v1/v2 kayıtlarını kontrol edin.
5. Derslikler ve Laboratuvarlar > Derslik Listesi > Düzenle: pencere/kapı sıra sayısını değiştirin, önizlemeyi görün. Kaydedip Oturma Düzenleri ekranına geçin. Normal kapasiteyi maksimumdan büyük girerek kaydetmenin engellendiğini kontrol edin.

## Not

Bu çalışma arayüz ve mevcut istemci tarafı prototip işlevlerinin birleştirilmesidir. Gerçek sunucu, veritabanı, kimlik doğrulama ve otomatik sınav optimizasyonu bu pakette eklenmiş değildir.

## Test sınırı

Bengisu eklerinin önceki doğrulamasında kural kontrolü, kapasite, oturma düzeni ve yeniden onay/sürüm saklama için Node üzerinde birim senaryoları çalıştırıldı. TS/TSX sözdizimi ve geçici React tür bildirimleriyle sınırlı TypeScript kontrolü başarılıydı. O ortam npm kayıt sunucusuna erişemediğinden gerçek bağımlılıklarla `npm run build` ve tarayıcı etkileşim testi yapılamadı. Gerçek veri, sunucu yetkilendirmesi veya çok kullanıcılı eşzamanlı çalışma eklenmemiştir. Kayıt kontrolleri, mevcut temsili ders/öğrenci eşleştirmelerine dayanır; eksiksiz gerçek öğrenci kayıtlarının yerini tutmaz.
