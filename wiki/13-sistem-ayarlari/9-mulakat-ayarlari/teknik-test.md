# Teknik Test

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/259915778/Teknik+Test
> Son güncelleme: Tem 08, 2026
> Page ID: 259915778

---

# 1. Genel Bakış

Bu sayfa, Teknik Test modülü içerisinde kullanılacak soru havuzunun ve test davranışlarının yönetildiği alandır. Kullanıcılar bu ekran üzerinden teknik testlerde kullanılacak soruları görüntüleyebilir, manuel olarak yeni sorular ekleyebilir, yapay zeka destekli soru üretimi gerçekleştirebilir ve mevcut soruları toplu olarak yönetebilir.

Sayfa aynı zamanda teknik test sürecine ait bazı güvenlik ve kontrol ayarlarının yapılandırılmasını sağlar. Kullanıcılar, test sırasında adayın davranışlarını izlemeye yönelik özellikleri aktif veya pasif hale getirebilir ve yapılan değişiklikleri kaydedebilir.

Bu yapı ilgili tenant/kuruma ait teknik değerlendirme süreçlerinin bir parçasıdır ve genellikle İK uzmanları, teknik ekip yöneticileri veya sistem yöneticileri tarafından yönetilir. Sayfa, Teknik Test modülünün soru yönetimi ve test yapılandırma bileşenlerini içerir.

Bu yapı, Mülakat Ayarları ekranında tanımlı bir Teknik Test kaydına tıklandığında açılan modal içerisinde yönetilir.

Teknik Test yapılandırması iki adımdan oluşur.

**1.Adım: Özellik Kontrol**

Teknik test sürecinde kullanılacak davranışsal ve güvenlik odaklı ayarların yönetildiği adımdır.

**2.Adım: Mülakat Soruları**

Teknik test içerisinde kullanılacak soru havuzunun oluşturulduğu ve yönetildiği adımdır.

# 2. Sayfada Neler Var

## 1-Modal Başlığı

Hangi mülakat yönteminin kullanıldığını belirten bir başlık (Teknik Test) ve altında;

* Mülakat kısa açıklaması
* Oluşturan kişi
* Son güncelleme tarihi

bilgileri yer alır.

## 2-Özellik Kontrol

Teknik test sürecinde kullanılacak davranışsal ve güvenlik odaklı ayarların yönetildiği bölümdür.

### 2.1 Görüntülü Kopya Kontrolü

Adayın test süresince görüntü üzerinden takip edilmesini sağlayan kontrol özelliğidir.

Açık veya kapalı olarak yapılandırılabilir.

### 2.2 Ekranda Kalması Zorunlu Kontrolü

Adayın test sırasında farklı sekmelere veya uygulamalara geçmesini engellemeye yönelik kontrol özelliğidir.

Açık veya kapalı olarak yapılandırılabilir.

### 2.3 Kaydet Butonu

Özellik Kontrol sekmesinde yapılan değişiklikleri sisteme kaydeder.

## 3-Mülakat Soruları

Teknik test içerisinde kullanılacak soru havuzunun yönetildiği bölümdür.

### 3.1 Toplu Sil Butonu

Seçili soruların toplu olarak silinmesini sağlar.

---

### 3.2 Soru Üret Butonu

Yapay zeka desteği ile teknik test sorularının otomatik oluşturulmasını sağlar.

Butona basıldığında "Teknik Test - Soru Üret" modalı açılır.

Modal içerisinde;

* **Soru Sayısı:** Üretilecek soru adedi. En fazla 10 soru seçilebilir.
* **Zorluk Seviyesi:** Kolay, Orta, Zor(Zorunlu)
* **Kategori:** Soruların üretileceği kategori (opsiyonel)
* **Soru Türü:** Kod-metin-ses-çoktan seçmeli-role play(Zorunlu ve burada hangi sorudan kaç adet üretilmesi istendiğine dair bir alan olmalı, üretilecek soru sayısını geçmemeli örn: Soru sayısı:8, Kod:2, Metin:4, Role Play:2 şeklinde input alnaları girilmeli.)
* **Test Süresi:** 15-30-45-60-90 seçenekleri mevcut.(Zorunlu)
* **Toplam Puan:** Üretilecek soru setine atanacak toplam puan(Zorunlu ve  Default olarak 100 puan gelir)

#### Üretilen Soruların Seçilmesi

Sistem oluşturulan soruları ön izleme alanında listeler.

Her soru yanında seçim kutusu (checkbox) bulunur.

Kullanıcı teknik testte kullanmak istediği soruları seçebilir.

Alan içerisinde aşağıdaki aksiyonlar bulunur:

* Tümünü Seç
* Tüm Seçimi Kaldır
* Seçilen Soruları Ekle

Kullanıcı "Seçilen Soruları Ekle" butonuna tıkladığında seçilen sorular soru havuzuna aktarılır.

Seçilmeyen sorular teknik teste eklenmez.

### 3.3 Soru Ekle Butonu

Kullanıcının manuel olarak yeni soru oluşturmasını sağlar.

Butona basıldığında "Soru Ekle - Teknik Test" Formu açılır.

Form içerisinde;

* **Soru Metni:** Sorunun içeriği(Zorunlu)
* **Kategori:** Soruların üretileceği kategori (opsiyonel)
* **Zorluk Seviyesi:** Kolay, Orta, Zor(Zorunlu)
* **Soru Türü:** Kod-metin-ses-çoktan seçmeli-role play.(Zorunlu)
* **Test Süresi:** Sınırsız.(Zorunlu)
* **Puan:** Sorunun değerlendirme puanı(Zorunlu)
* **Ekle:** Soruyu sisteme kaydeder
* **İptal:** İşlemi iptal eder

---

### 3.4 Sorular Tablosu

Üretilen veya manuel olarak eklenen sorular tablo yapısında görüntülenir.

Her Soru satırı için "düzenle" ve "arşivle" butonları bulunur. "düzenle" butonu ile "soru ekle" modalı içerisinde hazır bilgiler ile gelir ve üzerinde düzenleme yapılabilir.

Tablo aşağıdaki sütunlardan oluşur:

* **Soru:** Adaya yöneltilecek soru metni
* **Kategori:** Sorunun ait olduğu kategori
* **Zorluk:** Sorunun zorluk seviyesi
* **Soru Türü:** Sorunun sistem içerisindeki türü
* **Süre:** Soruya ait verilen süre.
* **Puan:** Soruya atanmış değerlendirme puanı

# 3. Kullanıcı Hikayeleri

* Bir İK uzmanı olarak, teknik testlerde kullanılacak soruları merkezi olarak yönetmek istiyorum, çünkü tüm adayların aynı kriterlerle değerlendirilmesini sağlamak istiyorum.
* Bir teknik ekip yöneticisi olarak, farklı soru türlerinde sorular oluşturmak istiyorum, çünkü pozisyona uygun teknik becerileri ölçmek istiyorum.
* Bir İK uzmanı olarak, yapay zeka yardımıyla hızlı şekilde soru üretmek istiyorum, çünkü geniş bir soru havuzu oluşturmak istiyorum.
* Bir sistem yöneticisi olarak, test güvenlik ayarlarını yönetmek istiyorum, çünkü adayların testi kurallara uygun şekilde tamamlamasını sağlamak istiyorum.
* Bir işe alım yöneticisi olarak, soruların süre, zorluk ve puan bilgilerini görmek istiyorum, çünkü testin genel değerlendirme yapısını anlamak istiyorum.

# 4. Kullanıcı Akışları

Mail gider kullanıcı maili açar gibi kullanıcı akışı oluşturalım.

## Teknik Teste Katılım

1. Kullanıcı (İK uzmanı) adayı teknik test aşamasına geçirir.
2. Sistem aday için teknik test daveti oluşturur.
3. Sistem adayın e-posta adresine teknik test bağlantısını gönderir.
4. Aday e-postayı açar.
5. Aday teknik test davet içeriğini görüntüler.
6. Aday "Teste Başla" butonuna tıklar.
7. Sistem test giriş ekranını açar.
8. Sistem gerekli izinleri kontrol eder.
9. Doğrulamalar başarılıysa sistem testi başlatır.
10. Aday soruları cevaplar.
11. Aday testi tamamlar.
12. Kullanıcı "Testi Gönder" butonuna tıklar.
13. Sistem cevapları kaydeder.
14. Sistem test sonucunu değerlendirme sürecine aktarır.
15. Sistem "Test başarıyla tamamlandı." mesajını gösterir.

### Hata Durumu

1-Aday davet bağlantısının süresi dolmuş bir linke tıklar.

Sistem:

> "Bu test bağlantısının süresi dolmuştur."

mesajını gösterir.

2-Gerekli izinler verilmez.

Sistem ilgili izinlerin gerekli olduğunu belirtir.

Aday izinleri verdikten sonra teste devam edebilir.

## Teknik Test Özelliklerini Güncelleme

1. Kullanıcı "Özellik Kontrol" sekmesine geçer.
2. Sistem mevcut ayarları yükler.
3. Kullanıcı "Görüntülü Kopya Kontrolü" seçeneğini açar veya kapatır.
4. Kullanıcı "Ekranda Kalması Zorunlu" seçeneğini açar veya kapatır.
5. Kullanıcı "Kaydet" butonuna basar.
6. Sistem ayarları doğrular.
7. Sistem güncellemeyi kaydeder.
8. Sistem "Ayarlar başarıyla kaydedildi." mesajını gösterir.

### Hata Durumu

1. Kaydetme sırasında sistem hatası oluşur.
2. Sistem "Ayarlar kaydedilirken bir hata oluştu. Lütfen tekrar deneyin." mesajını gösterir.

---

## Yapay Zeka ile Soru Üretme

1. Kullanıcı "Soru Üret" butonuna basar.
2. Sistem "Teknik Test - Soru Üret" modalını açar.
3. Kullanıcı soru sayısını seçer.
4. Kullanıcı zorluk seviyesini seçer.
5. Kullanıcı isterse kategori seçer.
6. Kullanıcı soru türünü seçer.
7. Kullanıcı test süresini girer.
8. Kullanıcı toplam puanı girer.
9. Kullanıcı "Soru Üret" butonuna basar.
10. Sistem üretim işlemini başlatır.
11. Yapay zeka soruları oluşturur.
12. Sistem oluşturulan soruları ön izleme alanında görüntüler.
13. Kullanıcı eklemek istediği soruları seçer.
14. Kullanıcı "Seçilen Soruları Ekle" butonuna basar.
15. Sistem seçilen soruları soru havuzuna ekler.
16. Sistem "Sorular başarıyla eklendi." mesajını gösterir.

### Hata Durumu

1. Zorunlu alanlardan biri boş bırakılır.
2. Sistem ilgili alanı işaretler.
3. Sistem "Lütfen zorunlu alanları doldurun." mesajını gösterir.

---

## Manuel Soru Ekleme

1. Kullanıcı "Soru Ekle" butonuna basar.
2. Sistem "Soru Ekle - Teknik Test" modalını açar.
3. Kullanıcı soru metnini girer.
4. Kullanıcı isterse kategori seçer.
5. Kullanıcı soru türünü seçer.
6. Kullanıcı süre bilgisini girer. //Süre sınırı koyulmalı
7. Kullanıcı zorluk seviyesini seçer.
8. Kullanıcı puan bilgisini girer.
9. Kullanıcı "Ekle" butonuna basar.
10. Sistem doğrulama yapar.
11. Soru oluşturulur.
12. Sistem "Soru başarıyla oluşturuldu." mesajını gösterir.
13. Yeni kayıt soru listesinde görüntülenir.

### Hata Durumu

1. Kullanıcı zorunlu alanları doldurmadan işlem yapar.
2. Sistem ilgili alanları hata durumuna getirir.
3. Sistem "Lütfen zorunlu alanları doldurun." mesajını gösterir.

---

## Soru Listeleme

1. Kullanıcı "Mülakat Soruları" sekmesini açar.
2. Sistem mevcut soru havuzunu getirir.
3. Kullanıcı soru bilgilerini görüntüler.
4. Kullanıcı gerekli kayıtları seçebilir.

---

## Toplu Soru Silme

1. Kullanıcı silmek istediği soruları seçer.
2. Kullanıcı "Toplu Sil" butonuna basar.
3. Sistem onay penceresi gösterir.
4. Kullanıcı işlemi onaylar.
5. Sistem kayıtları siler.
6. Sistem listeyi günceller.
7. Sistem "Seçilen sorular başarıyla silindi." mesajını gösterir.

### Hata Durumu

1. Kullanıcı herhangi bir soru seçmeden "Toplu Sil" butonuna basar.
2. Sistem "Silinecek en az bir soru seçmelisiniz." mesajını gösterir.

# 5. Notlar

* Teknik Test modülüne erişim yetkisi olmayan kullanıcılar bu sayfayı görüntüleyemez.
* Özellik Kontrol alanındaki ayarları yalnızca yetkili kullanıcılar değiştirebilir.
* Kategori seçimi zorunlu değildir.
* Puan değeri pozitif sayı olmalıdır.
* Soru metni boş bırakılamaz.
* Soru türü seçimi zorunludur.
* Zorluk seviyesi seçimi zorunludur.
* Davranış Kuralı: Toplu silme işlemleri geri alınamaz olabilir.
* Bu ekranda oluşturulan sorular teknik test oluşturma süreçlerinde kullanılabilir.
* Soru türleri ikon ile desteklenirse liste okunabilirliği artabilir.
* Yapay zeka tarafından üretilen sorular doğrudan soru havuzuna eklenmez. Kullanıcı oluşturulan sorular arasından seçim yaparak soru havuzuna ekler.

# 6. Sorular

* Kamera tipi sorularda adaydan video kaydı mı alınacak, yoksa canlı kamera erişimi mi kullanılacak?
* Ses tipi sorularda ses kaydı zorunlu olacak mı?
* Kod tipi sorular için sistem içerisinde kod editörü bulunacak mı?
* Çoktan seçmeli sorular için seçenek yönetimi hangi ekrandan yapılacak?
* Görüntülü Kopya Kontrolü özelliği tam olarak hangi davranışları tespit edecek?
* Ekranda Kalması Zorunlu özelliğinde sekme değişimi tespit edildiğinde aday uyarılacak mı yoksa test sonlandırılacak mı?
* Süre alanı için üst limit bulunuyor mu?
* Aynı soru metninin birden fazla kez oluşturulması engellenecek mi?
* Silinen sorular geçmiş test kayıtlarını etkileyecek mi?
