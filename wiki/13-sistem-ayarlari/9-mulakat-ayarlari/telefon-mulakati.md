# Telefon Mülakatı

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/257785863/Telefon+M+lakat
> Son güncelleme: Tem 06, 2026
> Page ID: 257785863

---

# 1. Genel Bakış

Bu yapı, Mülakat Ayarları ekranında tanımlı bir Telefon Mülakatı kaydına tıklandığında açılan modal içerisinde yönetilir.

Telefon Mülakatı, aday ile telefon üzerinden gerçekleştirilen ön değerlendirme görüşmesinin sistem üzerinde yapılandırılmasını sağlayan mülakat yöntemidir.

Bu aşama genellikle adayın temel uygunluğunu değerlendirmek, pozisyon hakkında ön bilgi vermek ve işe alım sürecine devam edip etmeyeceğine karar vermek amacıyla kullanılır. Telefon mülakatı süreci, yapay zeka destekli görüşme ile de yönetilir.

Bu ekran üzerinden İK uzmanları, telefon görüşmesinin çalışma kurallarını belirleyebilir, görüşmede kullanılacak içerikleri yapılandırabilir ve adaya yöneltilecek soru setlerini yönetebilir.

Telefon mülakatı yapılandırması iki adımdan oluşur.

### 1. Adım: Özellik Kontrol

Telefon mülakatının çalışma davranışlarının belirlendiği adımdır.

Sistem, yapay zeka destekli veya manuel yönetilen telefon mülakatlarını destekler.

Eğer kullanıcı **"AI ile Yapılsın"** seçeneğini pasif hale getirirse;

* Özellik Kontrol adımındaki tüm ayarlar gizlenir.
* “Bu mülakat AI tarafından yürütülmeyecektir. Görüşme ayarları kullanılamaz.” Yazısı gözükür.
* Telefon görüşmesi AI tarafından gerçekleştirilmez.
* Kullanıcı yalnızca soru setini yönetebilir.
* Görüşme insan görüşmeci tarafından yürütülür.

AI ile Yapılsın ayarı yalnızca telefon görüşmesinin yürütülmesini etkiler. Kullanıcı bu ayar kapalı olsa dahi AI destekli soru üretme özelliğini kullanabilir.

### 2. Adım: Mülakat Soruları

Telefon görüşmesi sırasında kullanılacak soru setlerinin oluşturulduğu ve yönetildiği adımdır.

# 2. Sayfada Neler Var

## 1-Modal Başlığı

Hangi Mülakat Yöntemini Kullandığını belirten bir başlık ve altında;

* Mülakat kısa açıklaması
* Oluşturan kişi (küçük bir yazı boyutu ile eklenebilir.)
* Son güncelleme tarihi (küçük bir yazı boyutu ile eklenebilir.) yer alır.

## 2-Özellik Kontrol Sekmesi

Telefon mülakatının davranışını belirleyen yapılandırma ayarlarını içerir.

Bu sekme üzerinden görüşme sırasında hangi bilgilerin paylaşılacağı veya hangi konuların adayla görüşüleceği belirlenebilir.

### 2.1 AI ile Yapılsın mı?

Telefon mülakatının yapay zeka tarafından yürütülüp yürütülmeyeceğini belirler.

Seçenekler:

* Evet
* Hayır

### AI Aktif Durumu

AI ile Yapılsın seçildiğinde aşağıdaki alanlar görüntülenir:

* Arama Saat Aralığı
* Şirket Tanıtımı Yapılsın mı?
* İş Tanımı Yapılsın mı?
* Ayrılma Sebebini Sor
* Maaş Beklentisini Sor

### AI Pasif Durumu

AI ile Yapılsın seçimi kapatıldığında:

* Özellik Kontrol alanı boş görünür.
* Kullanıcı yalnızca soru yönetimi gerçekleştirebilir.
* Telefon görüşmesi sistem tarafından yürütülmez.

### 2.2 Arama Saat Aralığı

Telefon görüşmesinin gerçekleştirilebileceği zaman aralığını belirler.

Alanlar:

* Başlangıç Saati
* Bitiş Saati

Sistem yalnızca belirtilen zaman aralığında aday araması gerçekleştirebilir.

### 2.3 Şirket Tanıtımı Yapılsın mı?

Telefon görüşmesinin başlangıcında adayla şirket hakkında bilgi paylaşılmasını sağlar.

Aktif edildiğinde yapay zeka veya görüşmeyi yöneten sistem adayla şirket tanıtımını gerçekleştirir.

### 2.4 İş Tanımı Yapılsın mı?

Başvurulan pozisyona ait görev ve sorumlulukların adayla paylaşılmasını sağlar.

Aktif edildiğinde sistem ilan bilgilerinden yararlanarak pozisyonu adaya tanıtır.

### 2.5 Ayrılma Sebebini Sor

Adayın önceki iş deneyimlerinden ayrılma nedenlerinin sorgulanmasını sağlar.

Aktif edildiğinde görüşme akışına ilgili sorular eklenir.

### 2.6 Maaş Beklentisini Sor

Adayın maaş beklentisinin öğrenilmesini sağlar.

Aktif edildiğinde sistem adaydan maaş beklentisini talep eder ve sonucu kayıt altına alır.

### 2.7 Kaydet Butonu

Yapılan tüm yapılandırmaları kaydeder.

## 3-Mülakat Soruları Sekmesi

Telefon mülakatında kullanılacak soru setlerinin yönetildiği alandır.

İK uzmanları bu bölümden görüşme sorularını görüntüleyebilir, ekleyebilir, düzenleyebilir veya kaldırabilir.

### **3.1 Toplu Sil Butonu**

Oluşturulan soruları toplu olarak silinmesini sağlar.

### **3.2 Soru Üret Butonu**

Yapay zeka destekli soru üretme formunu açar.

Kullanıcı belirlediği kriterlere göre otomatik soru oluşturabilir.

Form aşağıdaki alanları içerir:

* **Soru Sayısı:** Üretilecek soru adedi. En fazla 10 soru oluşturabilir.(default olarak adet gelebilir)
* **Zorluk Seviyesi:** Kolay, Orta, Zor (Zorunlu)
* **Kategori:** Soruların üretileceği kategori (opsiyonel)
* **Detay Sor:** Üretilen sorular için takip soruları oluşturulmasını sağlar
* **Toplam Puan:** Üretilecek soru setine atanacak toplam puan (Default olarak 100 puan gelir)
* **Soru Üret:** Belirtilen kriterlere göre soruları oluşturur

#### Üretilen Soruların Seçilmesi

Sistem oluşturulan soruları ön izleme alanında listeler.

Her soru yanında seçim kutusu (checkbox) bulunur.

Kullanıcı mülakatta kullanmak istediği soruları seçebilir.

Alan içerisinde aşağıdaki aksiyonlar bulunur:

* Tümünü Seç
* Tüm Seçimi Kaldır
* Seçilen Soruları Ekle

Kullanıcı **"Seçilen Soruları Ekle"** butonuna tıkladığında seçilen sorular soru havuzuna aktarılır.

Seçilmeyen sorular mülakata eklenmez.

### **3.3 Soru Ekle Buton**

Manuel soru ekleme penceresini açar.

Kullanıcı tek bir soruyu kendi belirlediği bilgilerle sisteme ekleyebilir.

Form aşağıdaki alanları içerir:

* **Soru Metni:** Sorunun içeriği
* **Kategori:** Soruların üretileceği kategori (opsiyonel)
* **Zorluk Seviyesi:** Kolay, Orta, Zor
* **Puan:** Sorunun değerlendirme puanı
* **Ekle:** Soruyu sisteme kaydeder
* **Vazgeç:** İşlemi iptal eder

### **3.4 Sorular Tablosu**

Üretilen veya manuel olarak eklenen sorular tablo yapısında görüntülenir.

Tablo aşağıdaki sütunlardan oluşur:

* **Soru:** Adaya yöneltilecek soru metni
* **Kategori:** Sorunun ait olduğu kategori
* **Zorluk:** Sorunun zorluk seviyesi
* **Soru Türü:** Sorunun sistem içerisindeki türü
* **Detay Sor:** Soruyla ilişkili takip sorusu bulunup bulunmadığını gösterir.
* **Puan:** Soruya atanmış değerlendirme puanı

# 3. Kullanıcı Hikayeleri

* Bir İK uzmanı olarak telefon mülakatının hangi saatlerde gerçekleştirileceğini belirlemek istiyorum, çünkü adayların uygun zamanlarda aranmasını sağlamak istiyorum.
* Bir İK uzmanı olarak şirket tanıtımının otomatik yapılmasını istiyorum, çünkü tüm adaylara standart bilgi verilmesini sağlamak istiyorum.
* Bir İK uzmanı olarak adayın ayrılma nedenini öğrenmek istiyorum, çünkü kariyer geçmişini daha iyi değerlendirmek istiyorum.
* Bir İK uzmanı olarak maaş beklentisini görüşme sırasında öğrenmek istiyorum, çünkü bütçe uygunluğunu erken aşamada değerlendirmek istiyorum.
* Bir İK uzmanı olarak telefon mülakatında kullanılacak soruları yönetmek istiyorum, çünkü farklı pozisyonlar için farklı değerlendirme kriterleri uyguluyorum.

# 4. Kullanıcı Akışları

### Telefon Mülakatı Yapılandırma

1. Kullanıcı Telefon Mülakatı aşamasını seçer.
2. Sistem Telefon Mülakatı ayar ekranını açar.
3. Kullanıcı arama saat aralığını belirler.
4. Kullanıcı isteğe bağlı özellikleri aktif veya pasif hale getirir.
5. Kullanıcı "Kaydet" butonuna tıklar.
6. Sistem ayarları doğrular.
7. Doğrulama başarılıysa ayarlar kaydedilir.
8. Kullanıcıya başarı mesajı gösterilir.

### Arama Saat Aralığı Güncelleme

1. Kullanıcı başlangıç saatini seçer.
2. Kullanıcı bitiş saatini seçer.
3. Sistem başlangıç ve bitiş saatlerini kontrol eder.
4. Bitiş saati başlangıç saatinden önceyse hata mesajı gösterilir.
5. Kullanıcı geçerli bir aralık seçerek işlemi tamamlar.

### Özellik Aktivasyonu

1. Kullanıcı bir özellik kartını seçer.
2. Sistem kartı aktif duruma getirir.
3. Seçilen özellik mülakat akışına eklenir.
4. Kullanıcı ayarları kaydeder.

### Özellik Devre Dışı Bırakma

1. Kullanıcı aktif bir özelliği kaldırır.
2. Sistem özelliği mülakat akışından çıkarır.
3. Kullanıcı değişiklikleri kaydeder.

### Yapay Zeka ile Soru Üretme

1. Kullanıcı Mülakat Soruları Sekmesini açar.
2. Kullanıcı "Soru Üret" butonuna tıklar.
3. Sistem soru üretim formunu açar.
4. Kullanıcı soru sayısını seçer.
5. Kullanıcı zorluk seviyesini belirler.
6. İsteğe bağlı olarak kategori seçer.
7. İsteğe bağlı olarak "Detay Sor" seçeneğini işaretler.
8. Kullanıcı toplam puan değerini girer.
9. Kullanıcı "Soru Üret" butonuna tıklar.
10. Üretilen sorular ön izleme alanında görüntülenir.
11. Kullanıcı eklemek istediği soruları seçer.
12. Kullanıcı "Seçilen Soruları Ekle" butonuna tıklar.
13. Sistem seçilen soruları soru listesine ekler.

### Soru Üretim Hatası

1. Kullanıcı gerekli alanları doldurmadan soru üretmeye çalışır.
2. Sistem işlemi durdurur.
3. İlgili alanlarda doğrulama mesajları gösterilir.
4. Kullanıcı eksik alanları tamamladıktan sonra tekrar deneyebilir.

---

### Manuel Soru Ekleme

1. Kullanıcı "Soru Ekle" butonuna tıklar.
2. Sistem soru ekleme penceresini açar.
3. Kullanıcı soru metnini girer.
4. İsteğe bağlı olarak kategori seçer.
5. Zorluk seviyesini belirler.
6. Soru puanını girer.
7. Kullanıcı "Ekle" butonuna tıklar.
8. Sistem doğrulama işlemlerini gerçekleştirir.
9. Doğrulama başarılıysa soru listeye eklenir.
10. Modal pencere kapanır.

---

### Manuel Soru Ekleme Hatası

1. Kullanıcı soru metnini boş bırakır.
2. Kullanıcı "Ekle" butonuna tıklar.
3. Sistem kaydı engeller.
4. Kullanıcıya hata mesajı gösterilir.

Örnek:

* "Soru metni zorunludur."
* "Puan değeri girilmelidir."

---

# 5. Notlar

* Telefon mülakatı yapay zeka tarafından yürütülebilir.
* Arama saatleri şirket çalışma politikalarına uygun olmalıdır.
* Şirket tanıtımı ve iş tanımı içerikleri ilan ve şirket bilgilerinden oluşturulabilir.
* Mülakat soruları pozisyona göre özelleştirilebilir.
* Telefon mülakatı tamamlandıktan sonra elde edilen veriler diğer mülakat aşamalarında kullanılabilir.
* Yapay zeka tarafından üretilen sorular kullanıcı tarafından düzenlenebilir veya silinebilir.
* Kategori seçimi yapılmadığında sistem genel değerlendirme soruları üretebilir.
* Detay sorular ana soruya bağlı takip soruları olarak değerlendirilir.
* Toplam puan değeri soru puanlarına otomatik dağıtılabilir veya sistem tarafından hesaplanabilir.
* Manuel eklenen sorular ile AI tarafından üretilen sorular aynı soru havuzunda görüntülenir.
* Sorular mülakat tamamlandıktan sonra aday değerlendirme puanlamasında kullanılabilir.

---

# 6. Sorular

* Birden fazla arama zaman aralığı tanımlanabilecek mi? 1 tane 
* Saat aralıkları adayın bulunduğu zaman dilimine göre mi çalışacak? Türkiye Firmanın saat dilimini alıp işlemleri ona göre yapıyor olacağız.
* Ayrılma sebebi tek soru mu olacak yoksa takip soruları üretilecek mi? Tek soru
* Şirket tanıtımı için standart metin mi kullanılacak yoksa LLM tarafından dinamik içerik mi üretilecek? Firma bilgilerini alıp iletiyor.
