# 12. Ana Sayfa (Dashboard)

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/213057537/12.+Ana+Sayfa+Dashboard
> Son güncelleme: Haz 09, 2026
> Page ID: 213057537

---

# Ana Sayfa / Dashboard

## 1. Genel Bakış

Ana Sayfa / Dashboard, İK kullanıcılarının sisteme giriş yaptığında işe alım süreçlerinin genel durumunu hızlıca görebileceği, öncelikli aksiyonları fark edebileceği ve ilgili detay sayfalarına hızlıca ulaşabileceği merkezi özet ekranıdır.

Bu sayfa yalnızca istatistik göstermek amacıyla değil, İK personelinin günlük iş akışını yönlendiren, görevlerini takip etmesini sağlayan ve aksiyon almasını kolaylaştıran bir kontrol paneli olarak kurgulanmalıdır.

Mevcut dashboard yapısı, İK personelinin ihtiyaç duyduğu kritik bilgileri yeterli düzeyde sunmamaktadır. Özellikle pozisyon bazında başvuru sayıları, kapanması gereken pozisyonlar, yaklaşan mülakatlar, teklifte bekleyen adaylar ve aksiyon bekleyen süreçler gibi bilgiler önceliklendirilerek ekranda yer almalıdır.

Dashboard verileri; ilanlar, başvurular, adaylar, mülakatlar, teklifler ve aktiviteler gibi farklı modüllerden beslenir. Sayfa, kullanıcının rolüne ve yetkisine göre kişiselleştirilmiş veriler göstermelidir.

Örneğin;

* İK Uzmanı yalnızca sorumlu olduğu ilanları ve adayları görebilir.
* İK Yöneticisi ekip bazlı ve genel işe alım performansını görüntüleyebilir.
* Sistem yöneticileri tüm organizasyon verilerine erişebilir.

Dashboard'un temel amacı; kullanıcının sisteme giriş yaptıktan sonra hangi işe öncelik vermesi gerektiğini tek bakışta anlayabilmesidir.

## 2. Sayfada Neler Var

### Önceliklendirme

Dashboard üzerindeki bileşenler önem sırasına göre konumlandırılmalıdır.

#### Seviye 1 (Kritik)

* KPI Kartları
* Aksiyon Bekleyenler
* Yaklaşan Mülakatlar
* Son Aktiviteler

#### Seviye 2

* Teklifte Bekleyen Başvurular
* Kapanması Gereken Pozisyonlar
* Riskli Süreçler

#### Seviye 3

* Pozisyon Bazında Başvuru Sayıları
* Hızlı Kısayollar

### Özet KPI Kartları

İşe alım süreçlerinin genel durumunu hızlıca göstermek için kullanılan üst seviye bilgi kartlarıdır.

Önerilen KPI kartları:

* Açık pozisyon sayısı
* Toplam aktif başvuru sayısı
* Bu hafta gelen başvuru sayısı
* Yaklaşan mülakat sayısı
* Teklifte bekleyen aday sayısı
* Onay bekleyen ilan sayısı
* Kapanması gereken pozisyon sayısı

Her kart ilgili detay ekranına yönlendirmelidir.

Örnek:

"Teklifte Bekleyen Adaylar" kartına tıklayan kullanıcı filtrelenmiş başvuru listesine yönlendirilir.

### Aksiyon Bekleyenler

Kullanıcının işlem yapması gereken kayıtları gösteren widget'tır.

Örnek kayıtlar:

* Onay bekleyen ilanlar
* Görüşme planlanması gereken adaylar
* Geri dönüş bekleyen teklifler
* Uzun süredir aynı aşamada bekleyen başvurular
* Eksik bilgili aday kayıtları

Her kayıt ilgili detay ekranına yönlendirilmelidir.

### Riskli Süreçler

Süreçte geciken veya SLA ihlali oluşturabilecek kayıtları gösterir.

Amaç, işe alım süreçlerinde oluşan darboğazları erken tespit etmektir.

Gösterilebilecek kayıtlar:

* 7 günden fazla değerlendirilmeyen başvurular
* Sonuç girilmemiş mülakatlar
* Uzun süredir teklif aşamasında bekleyen adaylar
* Atanmamış başvurular
* Onay bekleyen ilanlar

Alanlar:

* Aday adı
* Pozisyon
* Bekleyen aşama
* Son işlem tarihi
* Bekleme süresi
* Sorumlu İK uzmanı
* Detay aksiyonu

### Pozisyon Bazında Başvuru Sayısı

Açık pozisyonlara gelen başvuru sayılarını gösteren tablo yapısıdır.

Alanlar:

* Pozisyon adı
* İlan durumu
* Başvuru sayısı
* Yeni başvuru sayısı
* Görüşmeye geçen aday sayısı
* Sorumlu İK uzmanı
* İlan detay aksiyonu

### Kapanması Gereken Pozisyonlar

Kapanış tarihi yaklaşan veya uzun süredir açık kalan pozisyonları gösterir.

Alanlar:

* Pozisyon adı
* Açılış tarihi
* Hedef kapanış tarihi
* Kalan gün
* Başvuru sayısı
* Süreç durumu
* Sorumlu İK uzmanı
* İlan detay aksiyonu

### Yaklaşan Mülakatlar

Kullanıcının yaklaşan mülakatlarını gösterir.

Alanlar:

* Aday adı soyadı
* Pozisyon
* Mülakat tarihi
* Mülakat saati
* Mülakat tipi
* Görüşmeci
* Mülakat detay aksiyonu

### Teklifte Bekleyen Başvurular

Teklif aşamasında olan ve henüz sonuçlanmamış adayları gösterir.

Alanlar:

* Aday adı soyadı
* Pozisyon
* Teklif tarihi
* Bekleme süresi
* Sorumlu İK uzmanı
* Başvuru durumu
* Başvuru detay aksiyonu

### Son Aktiviteler Widget'ı

Sistemde gerçekleşen son olayların listelendiği alandır.

Bu widget sistemde eksik olan Bildirim Merkezi yapısının kompakt versiyonu olarak çalışmalıdır.

Mevcut durumda kullanıcı ilgili kaydı menüden manuel aramak zorundadır. Bu nedenle aktiviteler yönlendirme aksiyonları içermelidir.

Alanlar:

* Aktivite tipi
* Aktivite açıklaması
* İlgili aday
* İlgili ilan
* Oluşma zamanı
* İncelenme durumu

#### Aksiyonlar

* İlan Detayına Git
* Başvuru Detayına Git
* Aday Detayına Git

#### Filtreler

* İlan
* Tarih
* Aktivite kategorisi
* İncelenme durumu
* Yeni / eski sıralaması

### Hızlı Kısayollar

Sık kullanılan işlemlere erişim sağlar.

* Yeni ilan oluştur
* Başvuruları görüntüle
* Aday havuzuna git
* Mülakat planla
* Raporlara git

### Dashboard Özelleştirme

Kullanıcı dashboard görünümünü kişiselleştirebilmelidir.

Desteklenecek işlemler:

* Widget gizleme/gösterme
* Widget sıralama
* Varsayılan görünümü kaydetme
* Dashboard'u sıfırlama

### İK Yöneticisi Görünümü

İK yöneticileri için ek metrikler sunulmalıdır.

Önerilen metrikler:

* Ortalama işe alım süresi (Time to Hire)
* Ortalama pozisyon kapanma süresi
* Kaynak bazlı başvuru dağılımı
* İşe alım dönüşüm oranı
* Departman bazında açık pozisyon sayısı
* İşe alım uzmanı bazında yürütülen süreç sayısı
* Bu ay işe alınan aday sayısı

## 3. Kullanıcı Hikayeleri

* Bir İK uzmanı olarak sisteme giriş yaptığımda sorumlu olduğum süreçlerin genel durumunu görmek istiyorum, çünkü hangi aksiyonlara öncelik vereceğimi hızlıca belirlemek istiyorum.
* Bir İK uzmanı olarak yaklaşan mülakatlarımı görmek istiyorum, çünkü görüşmeleri kaçırmadan hazırlık yapmak istiyorum.
* Bir İK uzmanı olarak son aktivitelerde gördüğüm bir kayıtla ilgili aday, başvuru veya ilana tek tıklama ile ulaşmak istiyorum.
* Bir İK yöneticisi olarak pozisyon bazında başvuru sayılarını ve geciken süreçleri görmek istiyorum, çünkü işe alım risklerini takip etmek istiyorum.
* Bir kullanıcı olarak dashboard görünümümü kişiselleştirmek istiyorum, çünkü iş yapış şeklime uygun ekran kullanmak istiyorum.

## 4. Kullanıcı Akışları

* Dashboard'a erişim
* KPI kartından detay ekranına gitme
* Pozisyon bazında başvuru sayılarını inceleme
* Kapanması gereken pozisyonları takip etme
* Yaklaşan mülakatı görüntüleme
* Son aktiviteden ilgili kayda gitme
* Son aktiviteleri filtreleme
* Aksiyon bekleyen kayıtları görüntüleme
* Riskli süreçleri görüntüleme
* Dashboard özelleştirme

(Mevcut akışlar korunacaktır.)

## 5. Kabul Kriterleri

### Genel

* Dashboard kullanıcı yetkilerine uygun veri göstermelidir.
* Dashboard performans kriterlerini karşılamalıdır.
* Veri bulunmayan alanlarda uygun boş durum mesajları gösterilmelidir.
* Tüm kartlar ve widget'lar ilgili detay ekranlarına yönlendirmelidir.

### Son Aktiviteler

* Her aktivite kaydı en az bir yönlendirme aksiyonu içermelidir.
* Kullanıcı aday, başvuru veya ilan detayına tek tıklama ile erişebilmelidir.
* Aktiviteler filtrelenebilmelidir.

### Dashboard Özelleştirme

* Kullanıcı widget görünürlüğünü değiştirebilmelidir.
* Kullanıcı widget sıralamasını değiştirebilmelidir.
* Tercihler kullanıcı bazında saklanmalıdır.

### Riskli Süreçler

* Sistem SLA kurallarına göre geciken süreçleri otomatik tespit etmelidir.
* Riskli kayıtlar dashboard üzerinde görünmelidir.
* Kullanıcı ilgili kayda doğrudan erişebilmelidir.
* Süreç tamamlandığında kayıt listeden kaldırılmalıdır.

## 6. Notlar

* Dashboard yalnızca raporlama ekranı değil, günlük operasyonların yönetildiği ana kontrol merkezi olarak tasarlanmalıdır.
* Kritik aksiyon bekleyen süreçler istatistiklerden daha görünür olmalıdır.
* Son Aktiviteler ve gelecekte geliştirilecek Bildirim Merkezi birlikte düşünülmelidir.
* Dashboard üzerindeki tüm veriler güncel ve aksiyon alınabilir olmalıdır.
* Performans için özet veriler ve önbellekleme mekanizmaları kullanılabilir.
* Detaylı analitik raporlar bu kapsamın dışındadır.
