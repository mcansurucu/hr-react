# Online Mülakat

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/259358721/Online+M+lakat
> Son güncelleme: Tem 06, 2026
> Page ID: 259358721

---

# 1.Genel Bakış

  
Bu sayfa, Online Mülakat modülü içerisinde kullanılan mülakat konu havuzunun yönetildiği alandır. Kullanıcılar bu ekran üzerinden mülakatlarda kullanılacak konu başlıklarını görüntüleyebilir, yeni konular ekleyebilir, yapay zeka destekli konu üretimi gerçekleştirebilir ve mevcut konuları toplu olarak yönetebilir.

Sayfanın temel amacı, mülakat süreçlerinde kullanılacak değerlendirme konularını merkezi bir yapı altında toplamak ve yönetmektir. Her konu belirli bir zorluk seviyesi ve puan değeri ile ilişkilendirilerek mülakat süreçlerinde standart bir değerlendirme yaklaşımı oluşturulmasına katkı sağlar.

Bu yapı, Mülakat Ayarları ekranında tanımlı bir Online Mülakat kaydına tıklandığında açılan modal içerisinde yönetilir, ilgili tenant/kuruma ait mülakat süreçlerinin bir parçasıdır ve genellikle İK uzmanları, işe alım yöneticileri veya sistem yöneticileri tarafından yönetilir.

Online mülakat yapılandırması iki adımdan oluşur:

**1.Adım: Özellik Kontrol**

Online mülakatın çalışma davranışlarının belirlendiği adımdır.

**2.Adım: Mülakat Konuları**

Mülakatta kullanılacak konu havuzunun oluşturulduğu ve yönetildiği adımdır.

Sistem, yapay zeka destekli veya manuel yürütülen online mülakatları destekler.

# 2.Sayfada Neler Var?

## 1-Modal Başlığı

Hangi Mülakat Yöntemini Kullandığını belirten bir başlık Online Mülakat) ve altında;

* Mülakat kısa açıklaması (Tüm online mülakat için sabit metin
* Oluşturan kişi (küçük bir yazı boyutu ile eklenebilir.)
* Son güncelleme tarihi (küçük bir yazı boyutu ile eklenebilir.) yer alır.

## 2-Özellik Kontrol Sekmesi

Online mülakatın yapay zeka destekli yürütülüp yürütülmeyeceğinin belirlendiği yapılandırma alanıdır.

Bu sekme üzerinden yapay zekanın online mülakata katılıp katılmayacağı yönetilir.

### 2.1 AI Katılsın Mı?

Online mülakata yapay zekanın katılıp katılmayacağını belirler.

Seçenekler:

* Evet
* Hayır

### 2.1.1 AI Aktif Durumu

AI Katılsın seçildiğinde:

* Yapay zeka görüşmeye katılımcı olarak dahil olur.
* Belirlenen mülakat konularını takip eder.
* Aday cevaplarını analiz eder.
* Adaya yöneltilebilecek konuları önerir.
* Mülakat sonunda değerlendirme raporu oluşturulmasına katkı sağlar.

### 2.1.2 AI Pasif Durumu

AI Katılsın seçimi kapatıldığında:

* Yapay zeka görüşmeye katılmaz.
* Mülakat yalnızca insan katılımcılar tarafından yürütülür.
* AI destekli analiz ve değerlendirme çıktıları üretilmez.
* Takvim iletilsin/iletilmesin aksiyon butonu gözükür.

### 2.2 Kaydet Butonu

Yapılan yapılandırma değişikliklerini kaydeder.

## 3-Mülakat Konuları Sekmesi

Online mülakatda kullanılacak konu setlerinin yönetildiği alandır.

İK uzmanları bu bölümden görüşme konularını görüntüleyebilir, ekleyebilir ve kaldırabilir.

### **3.1 Toplu Sil Butonu**

Oluşturulan konuları toplu olarak silinmesini sağlar.

### **3.2 Konu Üret Butonu**

Yapay zeka destekli konu üretme formunu açar.

Kullanıcı belirlediği kriterlere göre otomatik konu oluşturabilir.

Form aşağıdaki alanları içerir:

* **Konu Sayısı:** Üretilecek konu adedi. En fazla 10 konu oluşturabilir.(default olarak adet gelebilir)
* **Zorluk Seviyesi:** Kolay, Orta, Zor (Zorunlu)
* **Kategori:** Konuların üretileceği kategori (opsiyonel)
* **Toplam Puan:** Üretilecek konu setine atanacak toplam puan (Zorunlu)
* **Konuları Üret:** Belirtilen kriterlere göre konuları oluşturur

#### Üretilen Konuların Seçilmesi

Sistem oluşturulan konuları ön izleme alanında listeler.

Her konu yanında seçim kutusu (checkbox) bulunur.

Kullanıcı mülakatta kullanmak istediği konuları seçebilir.

Alan içerisinde aşağıdaki aksiyonlar bulunur:

* Tümünü Seç
* Tüm Seçimi Kaldır
* Seçilen Konuları Ekle

Kullanıcı **"Seçilen Konuları Ekle"** butonuna tıkladığında seçilen konular konu havuzuna aktarılır.

Seçilmeyen konular mülakata eklenmez.

### **3.3 Konu Ekle Buton**

Manuel konu ekleme penceresini açar.

Kullanıcı tek bir konuyu kendi belirlediği bilgilerle sisteme ekleyebilir.

Form aşağıdaki alanları içerir:

* **Konu Metni:** Konunun içeriği
* **Kategori:** Konuların üretileceği kategori (opsiyonel)
* **Zorluk Seviyesi:** Kolay, Orta, Zor
* **Puan:** Konunun değerlendirme puanı (Default olarak 100 puan gelir)
* **Ekle:** Konuyu sisteme kaydeder
* **Vazgeç:** İşlemi iptal eder

### **3.4 Mülakat Konuları Tablosu**

Üretilen veya manuel olarak eklenen konular tablo yapısında görüntülenir.

Tablo aşağıdaki sütunlardan oluşur:

* **Konu:** Adaya yöneltilecek konu metni
* **Kategori:** Konunun ait olduğu kategori
* **Zorluk:** Konunun zorluk seviyesi
* **Puan:** Konuya atanmış değerlendirme puanı

# 3.Kullanıcı Hikayeleri

* Bir İK uzmanı olarak, mülakatlarda kullanılacak konuları merkezi bir listede yönetmek istiyorum, çünkü tüm adayların benzer değerlendirme kriterleriyle değerlendirilmesini sağlamak istiyorum.
* Bir işe alım yöneticisi olarak, mevcut online mülakat konularını görüntülemek istiyorum, çünkü aday değerlendirmelerinde hangi başlıkların kullanılacağını önceden görmek istiyorum.
* Bir İK uzmanı olarak, yapay zeka desteğiyle yeni online mülakat konuları oluşturmak istiyorum, çünkü hızlı şekilde konu havuzunu genişletmek istiyorum.
* Bir sistem yöneticisi olarak, artık kullanılmayan online mülakat konularını toplu olarak silmek istiyorum, çünkü konu listesinin güncel ve düzenli kalmasını sağlamak istiyorum.

# 4.Kullanıcı Akışları

## AI Katılım Ayarı Güncelleme

Kullanıcı Özellik Kontrol sekmesini açar.

Kullanıcı "AI Katılsın mı?" alanını değiştirir.

Kullanıcı "Kaydet" butonuna basar.

Sistem yapılandırmayı günceller.

Sistem "Ayarlar başarıyla kaydedildi." mesajını gösterir.

## Yeni Konu Ekleme

1. Kullanıcı "Konu Ekle" butonuna basar.
2. Sistem konu oluşturma ekranını veya modalını açar.
3. Kullanıcı konu bilgilerini doldurur.
4. Kullanıcı "Ekle" butonuna basar.
5. Sistem gerekli doğrulamaları yapar.
6. Doğrulama başarılıysa konu oluşturulur.
7. Sistem "Konu başarıyla oluşturuldu." mesajını gösterir.
8. Yeni kayıt konu listesinde görüntülenir.

### Hata Durumu

1. Kullanıcı zorunlu alanları doldurmadan Eklemeye çalışır.
2. Sistem ilgili alanları işaretler.
3. Sistem "Lütfen zorunlu alanları doldurun." mesajını gösterir.

## Yapay Zeka ile Konu Üretme

1. Kullanıcı "Konu Üret" butonuna basar.
2. Sistem konu üretme formunu açar.
3. Kullanıcı konu sayısını belirler.
4. Kullanıcı zorluk seviyesini seçer.
5. İsteğe bağlı olarak kategori seçer.
6. Kullanıcı toplam puan bilgisini girer.
7. Kullanıcı "Konuları Üret" butonuna basar.
8. Sistem önerilen konuları oluşturur.
9. Sistem oluşturulan konuları ön izleme alanında görüntüler.
10. Kullanıcı eklemek istediği konuları seçer.
11. Kullanıcı "Seçilen Konuları Ekle" butonuna basar.
12. Sistem seçilen konuları konu havuzuna ekler.
13. Sistem "Konular başarıyla eklendi." mesajını gösterir.

### Hata Durumu

1. Yapay zeka servisi yanıt veremez.
2. Sistem "Konu üretimi sırasında bir hata oluştu. Lütfen tekrar deneyin." mesajını gösterir.

## Konu Listeleme

1. Kullanıcı "Mülakat Konuları" sekmesini açar.
2. Sistem mevcut konu listesini getirir.
3. Kullanıcı konu, zorluk ve puan bilgilerini görüntüler.

---

## Toplu Silme

1. Kullanıcı silmek istediği kayıtların seçim kutularını işaretler.
2. Kullanıcı "Toplu Sil" butonuna basar.
3. Sistem onay penceresini açar.
4. Kullanıcı işlemi onaylar.
5. Sistem seçilen kayıtları siler.
6. Sistem "Seçilen konular başarıyla silindi." mesajını gösterir.
7. Liste güncellenir.

### Hata Durumu

1. Kullanıcı herhangi bir kayıt seçmeden "Toplu Sil" butonuna basar.
2. Sistem "Silinecek en az bir konu seçmelisiniz." mesajını gösterir.

# 5. Notlar

* Silinen kayıtlar kalıcı olarak silinebilir veya sistem arşivleme mantığıyla çalışabilir.
* Yapay zeka tarafından üretilen konular doğrudan konu havuzuna eklenmez. Kullanıcı, oluşturulan konular arasından seçim yaparak ekleme işlemini gerçekleştirir.
* AI Katılsın ayarı yalnızca online mülakat sırasında yapay zekanın görüşmeye dahil olmasını kontrol eder. Bu ayar, konu üretme özelliğini etkilemez.
* AI Katılsın seçeneği kapalı olsa bile kullanıcı AI destekli konu üretme özelliğini kullanabilir.
* Manuel eklenen konular ile AI tarafından oluşturulan konular aynı konu havuzunda görüntülenir.
* Bu ekranda oluşturulan konular mülakat süreçlerinde kullanılır.
* Sayfaya erişim ve içerik yönetimi, tanımlı yönetici rollerine aittir.
* Bir konu eklenmeden önce "Mülakat Konuları" tablosunda "Henüz konu eklenmedi" uyarısı görüntülenir.
* Seçim kutucukları (⁠checkbox⁠) kullanılarak birden fazla konu aynı anda seçilebilir ve "Toplu Sil" butonu ile kaldırılabilir.

# 6. Sorular

* Kategori alanı zorunlu olacak mı? Hayır
* Kategori" alanı opsiyonel olarak belirtilmiş; bu alan boş bırakıldığında sistemde varsayılan bir kategorilendirme mevcut mu?
* Yapay zeka tarafından üretilen konular için günlük veya aylık üretim limiti olacak mı?
* Konular belirli pozisyonlar veya departmanlarla ilişkilendirilebilecek mi?
