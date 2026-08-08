# Yüz Yüze Mülakat

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/263716867/Y+z+Y+ze+M+lakat
> Son güncelleme: Tem 06, 2026
> Page ID: 263716867

---

# 1.Genel Bakış

Bu sayfa, Yüz Yüze Mülakat modülü içerisinde kullanılan mülakat yapılandırma ayarları, lokasyon bilgileri ve soru havuzunun yönetildiği alandır. Kullanıcılar bu ekran üzerinden yüz yüze mülakatlarda kullanılacak soru setlerini görüntüleyebilir, manuel olarak yeni sorular ekleyebilir ve yapay zeka desteği ile soru üretimi gerçekleştirebilir.

Bu yapı aynı zamanda mülakatın gerçekleştirileceği fiziksel lokasyonu tanımlamaya ve aday yönlendirme bilgilerinin standartlaştırılmasına olanak sağlar.

Yüz yüze mülakatlar, aday ile görüşmecinin aynı fiziksel ortamda bulunduğu değerlendirme sürecidir. Sistem bu süreçte hem standart soru yönetimini hem de lokasyon bazlı aday bilgilendirmesini destekler.

Bu yapı, Mülakat Ayarları ekranında tanımlı bir Yüz Yüze Mülakat kaydına tıklandığında açılan modal içerisinde yönetilir ve ilgili tenant/kurumun işe alım süreçlerinin bir parçasıdır.

Yüz yüze mülakat yapılandırması iki adımdan oluşur:

1. Adım: Özellik Kontrol
2. Adım: Mülakat Soruları

# 2.Sayfada Neler Var?

## 1-Modal Başlığı

Hangi mülakat yönteminin kullanıldığını belirten başlık (**Yüz Yüze Mülakat**) ve altında:

* Mülakat kısa açıklaması
* Oluşturan kişi (küçük yazı)
* Son güncelleme tarihi (küçük yazı)

---

## 2-Özellik Kontrol Sekmesi

Yüz yüze mülakatın fiziksel lokasyon bilgilerinin yönetildiği yapılandırma alanıdır.

Bu sekme üzerinden adayın mülakata yönlendirileceği adres ve harita bilgisi tanımlanır.

### 2.1 Mülakat Adresi

Mülakatın gerçekleştirileceği fiziksel lokasyon bilgisidir.

* Çok satırlı metin alanı (textarea)
* İlk başta default olarak şirket adresi kayıtlı gelir. (Kullanıcı değiştirebilir)

Örnek:  
FABAY MERKEZ OFİS – CESSAS PLAZA

---

### 2.2 Google Maps Linki

Mülakat lokasyonunun harita üzerinde görüntülenmesini sağlayan bağlantıdır.

* Google Maps URL veya embed linki girilir
* Aday davet mailinde kullanılır
* “Yol tarifi al” aksiyonu bu link üzerinden çalışır

---

### 2.3 Kaydet Butonu

Tüm lokasyon ve yapılandırma bilgilerinin sisteme kaydedilmesini sağlar.

---

## 3-Mülakat Soruları Sekmesi

Yüz yüze mülakatta kullanılacak soru setlerinin yönetildiği alandır.

İK uzmanları bu bölümden soruları görüntüleyebilir, ekleyebilir, düzenleyebilir ve kaldırabilir.

---

### 3.1 Toplu Sil Butonu

Seçili soruların toplu olarak silinmesini sağlar.

---

### 3.2 Soru Üret Butonu

Yapay zeka destekli soru üretme formunu açar.

Kullanıcı belirlenen kriterlere göre otomatik soru üretir.

Form alanları:

* Soru Sayısı (max 10)
* Zorluk Seviyesi (Kolay / Orta / Zor) _(zorunlu)_
* Kategori (opsiyonel)
* Toplam Puan (Default olarak 100 puan gelir)

### Üretilen Soruların Seçilmesi

Sistem AI tarafından üretilen soruları ön izleme alanında listeler.

Her sorunun yanında checkbox bulunur.

Kullanıcı seçtiği soruları havuza ekler.

Aksiyonlar:

* Tümünü Seç
* Tüm Seçimi Kaldır
* Seçilen Soruları Ekle

Seçilmeyen sorular sisteme eklenmez.

---

### 3.3 Soru Ekle Butonu

Manuel soru ekleme modalını açar.

Alanlar:

* Soru Metni
* Kategori (opsiyonel)
* Zorluk Seviyesi
* Puan

Aksiyonlar:

* Ekle
* Vazgeç

---

### 3.4 Sorular Tablosu

Sistem tarafından eklenen tüm sorular listelenir.

Sütunlar:

* Soru
* Kategori
* Zorluk
* Puan

# 3. Kullanıcı Hikayeleri

* Bir İK uzmanı olarak yüz yüze mülakatlarda kullanılacak soruları standartlaştırmak istiyorum.
* Bir işe alım yöneticisi olarak farklı pozisyonlara özel soru setleri oluşturmak istiyorum.
* Bir İK uzmanı olarak AI ile hızlı soru üretmek istiyorum.
* Bir mülakat sorumlusu olarak tüm adayları aynı kriterlerle değerlendirmek istiyorum.
* Bir İK uzmanı olarak adayları doğru lokasyona yönlendirmek istiyorum.

# 4. Kullanıcı Akışları

## 4.1 Özellik Kontrol Güncelleme

* Kullanıcı Özellik Kontrol sekmesini açar
* Mülakat adresini girer
* Google Maps linkini ekler
* “Kaydet” butonuna basar
* Sistem doğrular ve kaydeder
* Başarı mesajı gösterilir

---

## 4.2 Soru Üretme

* Kullanıcı “Soru Üret” butonuna basar
* Modal açılır
* Parametreler girilir
* Sistem AI ile soruları üretir
* Ön izleme ekranı açılır
* Kullanıcı soruları seçer
* “Seçilen Soruları Ekle” tıklanır
* Sistem havuza ekler

---

## 4.3 Soru Ekleme

* “Soru Ekle” butonu tıklanır
* Modal açılır
* Soru bilgileri girilir
* “Ekle” basılır
* Sistem listeye ekler

---

## 4.4 Toplu Silme

* Sorular seçilir
* “Toplu Sil” tıklanır
* Onay alınır
* Sistem seçilenleri siler
* Liste güncellenir

# **5. Notlar**

* Yüz yüze mülakat mutlaka fiziksel lokasyon içerir
* AI yalnızca **soru üretiminde kullanılır**, mülakata dahil değildir
* AI ile üretilen sorular kullanıcı onayından geçmeden eklenmez
* Kategori opsiyoneldir
* Puanlama sistem tarafından değerlendirme ağırlığı olarak kullanılır
* Tüm sorular tek havuzda birleşir
* Silme işlemleri geri alınamaz olabilir
* Lokasyon bilgisi aday davet mailinde kullanılır
* Google Maps linki navigasyon için zorunlu kritik alan olarak değerlendirilir

# 6. SORULAR

* Kategori seçilmediğinde sistem varsayılan kategori atar mı?
* Sorular pozisyona göre filtrelenebilir mi?
* Silinen sorular arşive mi gider yoksa tamamen mi silinir?
* Google Maps linki zorunlu mu yoksa sadece adres yeterli mi?
