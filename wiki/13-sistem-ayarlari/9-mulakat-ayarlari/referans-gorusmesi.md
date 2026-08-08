# Referans Görüşmesi

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/263389191/Referans+G+r+mesi
> Son güncelleme: Tem 06, 2026
> Page ID: 263389191

---

# 1.Genel Bakış

Bu sayfa, **Referans Görüşmesi modülü** içerisinde adayın daha önce çalıştığı kişilerden alınan referansların telefon üzerinden İK tarafından değerlendirildiği yapılandırma alanıdır.

Bu görüşme süreci yapay zeka tarafından yürütülmez; tamamen İK uzmanı tarafından gerçekleştirilir. Sistem yalnızca görüşme planlama, soru seti yönetimi ve kayıt altına alma süreçlerini destekler.

Referans görüşmesinin temel amacı; adayın önceki iş deneyimlerine dair doğrulama yapmak, performans ve davranışsal geri bildirimleri toplamak ve işe alım kararını destekleyecek ek veriler elde etmektir.

Bu yapı, Mülakat Ayarları ekranında tanımlı bir **Referans Görüşmesi kaydına** tıklandığında açılan modal içerisinde yönetilir ve ilgili tenant/kurumun işe alım süreçlerinin bir parçasıdır.

# 2. Sayfada Neler Var?

## 1- Modal Başlığı

Hangi görüşme tipinin kullanıldığını belirten başlık (**Referans Görüşmesi**) ve altında:

* Mülakat / Görüşme kısa açıklaması
* Oluşturan kişi (küçük yazı)
* Son güncelleme tarihi (küçük yazı)

---

## 3. Referans Soruları Sekmesi

Referans görüşmesinde adayın geçmiş performansını doğrulamak amacıyla kullanılacak **referans doğrulama sorularının yönetildiği alandır**. Yetkili İK kullanıcıları erişebilir.

İK uzmanları bu bölümden:

* Referans sorularını görüntüleyebilir
* Yeni doğrulama sorusu ekleyebilir
* Yapay zeka ile öneri soru seti oluşturabilir
* Mevcut soruları yönetebilir

---

## 3.1 Toplu Sil Butonu

Seçili soruların toplu olarak silinmesini sağlar.

---

## 3.2 Soru Üret Butonu

Referans görüşmesi için AI destekli soru öneri seti üretme formunu açar.

Form aşağıdaki alanları içerir:

* Soru Sayısı (max 10)
* Zorluk Seviyesi (Kolay / Orta / Zor)
* Kategori: (Default olarak genel referans soruları)

    * Performans Doğrulama
    * Davranış Doğrulama
    * Çalışma Disiplini
    * Ekip Uyum
    * Güvenilirlik
    
* Toplam Puan (Default olarak 100 puan gelir)

### Üretilen Soruların Seçilmesi

AI tarafından üretilen sorular **ön izleme listesinde gösterilir**.

Her sorunun yanında checkbox bulunur.

Aksiyonlar:

* Tümünü Seç
* Seçimi Kaldır
* Seçilen Soruları Ekle

✔ Sadece seçilen sorular havuza eklenir

---

## 3.3 Soru Ekle Butonu

İK’nın kendi referans soru setini oluşturmasını sağlar.

### Alanlar:

* Soru Metni
* Kategori (opsiyonel)
* Zorluk Seviyesi
* Puan

Aksiyonlar:

* Ekle
* Vazgeç

---

## 3.4 Sorular Tablosu

Referans görüşmesinde kullanılacak tüm soruların listelendiği alandır.

### Sütunlar:

* Soru
* Zorluk
* Puan
* (Opsiyonel: Düzenle / Sil)

# 4. Kullanıcı Akışları

## Referans Görüşmesi Başlatma ve Yönetme

Kullanıcı Mülakat Ayarları ekranından **Referans Görüşmesi** kaydını seçer.

Sistem Referans Görüşmesi modalını açar.

Sistem doğrudan iki sekmeyi gösterir:

* Özellik Kontrol (bilgilendirme ekranı)
* Referans Soruları

Kullanıcı Özellik Kontrol sekmesini görür ancak herhangi bir işlem yapamaz.

---

## Özellik Kontrol Bilgilendirme Görüntüleme

Kullanıcı Özellik Kontrol sekmesine geçer.

Sistem boş state gösterir:

> “Bu mülakat tipinde ayarlanabilir özellik bulunmuyor.”

Kullanıcı buradan:

* Herhangi bir ayar değiştiremez
* Kaydet işlemi yapamaz

---

## Referans Soru Havuzu Yönetimi

Kullanıcı Referans Soruları sekmesine geçer.

Sistem mevcut soru havuzunu listeler.

Kullanıcı aşağıdaki işlemleri yapabilir:

* Soru Üret (AI destekli öneri seti)
* Soru Ekle (manuel referans sorusu)
* Soruları görüntüleme / silme

---

## AI ile Referans Soru Üretme Akışı

Kullanıcı “Soru Üret” butonuna basar.

Sistem soru üretim modalını açar.

Kullanıcı parametreleri girer:

* Soru Sayısı (max 10)
* Zorluk Seviyesi
* Kategori (Performans / Davranış / Güven / Disiplin / Ekip Uyumu)
* Toplam Puan

Kullanıcı “Soru Üret” aksiyonunu başlatır.

Sistem referans odaklı soruları üretir.

Sistem soruları **ön izleme ekranında listeler**.

Kullanıcı seçim yapar:

* Tümünü Seç
* Seçimi Kaldır
* Seçilenleri Ekle

Kullanıcı “Seçilen Soruları Ekle” butonuna basar.

Sistem seçilen soruları soru havuzuna ekler.

Sistem “Sorular başarıyla eklendi.” mesajını gösterir.

---

## Manuel Referans Soru Ekleme Akışı

Kullanıcı “Soru Ekle” butonuna basar.

Sistem soru ekleme modalını açar.

Kullanıcı alanları doldurur:

* Soru Metni
* Kategori (opsiyonel)
* Zorluk Seviyesi
* Puan

Kullanıcı “Ekle” butonuna basar.

Sistem doğrulama yapar:

* Soru metni boş mu?
* Puan geçerli mi?

Doğrulama başarılıysa sistem soruyu kaydeder.

Sistem listeyi günceller.

Sistem “Soru başarıyla eklendi.” mesajını gösterir.

---

## Referans Soru Listeleme ve Yönetim

Kullanıcı tabloyu görüntüler.

Sistem aşağıdaki bilgileri listeler:

* Soru
* Kategori
* Zorluk
* Puan

Kullanıcı işlemler:

* Silme
* Çoklu seçim

---

## Toplu Silme Akışı

Kullanıcı bir veya birden fazla soru seçer.

Kullanıcı “Toplu Sil” butonuna basar.

Sistem onay modalı açar.

Kullanıcı onaylar.

Sistem seçilen soruları siler.

Sistem listeyi günceller.

Sistem “Seçilen sorular başarıyla silindi.” mesajını gösterir.

# 5. Notlar

* Referans görüşmesi tamamen İK uzmanı tarafından yürütülür, yapay zeka görüşmeye dahil olmaz.
* Yapay zeka yalnızca referans soru üretim sürecinde destek sağlar.
* Üretilen referans soruları otomatik olarak havuza eklenmez, kullanıcı seçim yaparak ekleme gerçekleştirir.
* Referans soruları adayın önceki iş deneyimlerini doğrulama ve davranışsal değerlendirme amacı taşır.
* Kategori seçimi opsiyoneldir; boş bırakıldığında sistem varsayılan “Genel Referans” kategorisini kullanır.
* Tüm manuel ve AI ile üretilen sorular aynı referans soru havuzunda listelenir.
* Toplu silme işlemleri kalıcıdır ve geri alınamaz.
* Referans görüşmesi sonuçları aday değerlendirme ekranına opsiyonel olarak aktarılabilir.
* Aynı aday için birden fazla referans görüşmesi kaydı tutulabilir ve bağımsız değerlendirilir.

# 6.Sorular

1. Referans görüşmesinde kullanılacak bilgilendirme metni standart mı olacak, yoksa şirket bazlı özelleştirilebilir mi?
2. Referans soruları yalnızca doğrulama amaçlı mı olacak yoksa puanlama sistemine katkı sağlayacak mı?
3. Aynı ilan için birden fazla referans görüşmesi oluşturulabilecek mi? Evet
