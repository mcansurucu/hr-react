# 9. Mülakat Ayarları

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/212893697/9.+M+lakat+Ayarlar
> Son güncelleme: dün 11:44 ÖÖ
> Page ID: 212893697

---

## Mülakat Ayarları

## 1. Genel Bakış

Mülakat Ayarları Sayfası, bir işe alım sürecinde uygulanacak değerlendirme aşamalarının tanımlanmasını ve yönetilmesini sağlar. İşe alım süreci birden fazla mülakat veya değerlendirme yönteminden oluşabileceği için her adım ayrı bir aşama olarak yapılandırılır.

Bu alan, İK uzmanları tarafından kullanılır. Oluşturulan mülakatlar liste halinde görüntülenir ve her mülakatın detayları ihtiyaç duyulduğunda görüntülenip düzenlenebilir.

Yapımız, **Sistem Ayarları → Mülakat Ayarları** altında merkezi bir **Mülakat Ayarları** sayfası şeklindedir. Bu sayfada mülakatları pozisyon ve kıdem düzeyi bilgisine göre yapılandırılır.

# 2. Sayfada Neler Var

## Mülakat Listesi

Sistemde tanımlı tüm mülakatların listelendiği ana sayfadır. **Sistemde kayıtlı default mülakatlar listelenir.** Kullanıcı bu tablo üzerinden mevcut mülakatları görüntüleyebilir, düzenleyebilir ve yeni ilanlara atayabilir. **Oluşturulmuş** **mülakat satırına tıklandığında ilgili mülakat yöntemi modalı açılır.**

Tabloda yer alabilecek temel sütunlar:

* Mülakat sıra no
* Mülakat adı
* Mülakat Yöntemi
* Pozisyon (Opsiyonel)
* İlan Adı
* [Kıdem Düzeyi](https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/241631255)
* Durumu(Pasif/Aktif)
* Düzenleme aksiyonu
* Silme aksiyonu
* Sürükle-bırak ile sıralama aksiyonu

## Yeni Mülakat Oluşturma Butonu

Kullanıcının yeni bir mülakat oluşturmasını sağlar. Yeni mülakat oluşturma formunu açar.

## **Yeni Mülakat Oluşturma Formu**

Bilgiler manuel olarak doldurulacaktır. Ancak **İlanlar** sayfası üzerinden **Mülakat Oluştur** aksiyonu ile açıldığında, **Pozisyon** ve **Kıdem Düzeyi** alanları ilgili ilandan otomatik olarak doldurulmuş şekilde gelir.

Form içerisinde aşağıdaki alanlar yer alır:

* Mülakat Adı
* Mülakat Yöntemi (Çoklu seçim yok)

    * Telefon Mülakatı
    * Teknik Test
    * Online Mülakat
    * Yüz Yüze Mülakat
    * Referans Görüşmesi
    
* Dil
* Pozisyon (Opsiyonel)
* Kıdem Düzeyi
* Aşama yetkilisi (Kullanıcı bir mülakat sürecine birden fazla kişi atayabilir. İlan sahibi varsayılan olarak seçili gelir. Sistem kurallarına göre gerekli durumlarda ilan sahibinin seçimi pasif (ama değiştirilebilir) olarak gösterilebilir.)

    * Ad Soyad
    * Unvan
    

## Toplam Ağırlıkları Düzenleme Butonu

Kullanıcının işe alım sürecinde kullanılacak değerlendirme adımlarının genel başarı puanına etki oranlarını belirlemesini sağlar.

Butona tıklandığında **"Toplam Ağırlıkları Düzenle"** modalı açılır.

## Toplam Ağırlıkları Düzenleme Modalı

Adayın Genel Ortalama Puan hesabında kullanılacak değerlendirme adımlarının ağırlıkları bu ekranda belirlenir.

Modal içerisinde aşağıdaki alanlar bulunur:

* CV Puan Ağırlığı (%)
* Telefon Mülakatı Puan Ağırlığı (%)
* Online Mülakat Puan Ağırlığı (%)
* Teknik Test Puan Ağırlığı (%)
* Yüz Yüze Mülakat Puan Ağırlığı (%)
* Referans Görüşmesi Puan Ağırlığı (%)

Ek olarak;

* Toplam Ağırlık Göstergesi
* Kaydet Butonu
* İptal Butonu

bulunur.

Toplam ağırlık değeri %100 olmalıdır.

## **Arama Alanı ve Filtre alanı**

Mülakat listesinin çok yoğun olduğu senaryoda kullanıcı, mülakat adı ve pozisyon ile arama yapabilir.

Filtre kısmında Mülakat yöntemi, Kıdem düzeyi, minore, Durum filtresi ile hedef mülakatına ulaşabilmelidir.

## **Mülakat Düzenle Butonu**

Kayıtlı mülakat satırı içerisinde bulunur ikon ile gösterilir.

## **Mülakat Düzenleme Formu**

Kayıtlı mülakatların satırında yer alan işlemler kısmındaki ikon ile açılır.

Mülakat oluştururken açılan **Yeni mülakat formu açılır** ve mülakat bilgileri dolu olarak gelir düzenlenebilir olur (Mülakat Yöntemi alanı tıklanamaz hale gelir.)

Yeni Form Bilgileri içeriği dışında içerisinde;

* Durum (Aktif/Pasif) alanları bulunur.

# 3. Kullanıcı Hikayeleri

* Bir İK uzmanı olarak, farklı pozisyon ve kıdem seviyeleri için ön tanımlı mülakatlar oluşturmak istiyorum, çünkü her işe alım süreci için tekrar tekrar aynı yapılandırmaları yapmak istemiyorum.
* Bir İK uzmanı olarak, mevcut mülakatları görüntülemek ve yönetmek istiyorum, çünkü sistemde hangi değerlendirme süreçlerinin tanımlı olduğunu takip etmek istiyorum.
* **Bir İK uzmanı olarak**, mülakat oluştururken değerlendirme sürecinde görev alacak şirket çalışanlarını seçmek istiyorum, çünkü her mülakat aşamasının sorumlularını önceden belirlemek istiyorum.
* **Bir İK uzmanı olarak**, aynı mülakata birden fazla değerlendirici atayabilmek istiyorum, çünkü teknik ve yönetsel değerlendirmeler farklı kişiler tarafından gerçekleştirilebiliyor.
* Bir İK uzmanı olarak, değerlendirme aşamalarının genel başarı puanına etkisini belirlemek istiyorum, çünkü şirketimin işe alım önceliklerini sisteme yansıtmak istiyorum.
* Bir İK uzmanı olarak, yeni bir mülakat tanımlamak istiyorum, çünkü işe alım süreçlerinde kullanılacak yeni değerlendirme yöntemlerini sisteme eklemem gerekiyor.
* Bir İK uzmanı olarak, mevcut bir mülakatın bilgilerini güncellemek istiyorum, çünkü işe alım süreçleri ve değerlendirme kriterleri zaman içerisinde değişebilir.
* Bir İK uzmanı olarak, artık kullanılmayan mülakatları pasif hale getirmek veya kaldırmak istiyorum, çünkü sistemde yalnızca güncel mülakatların görünmesini sağlamak istiyorum.
* Bir İK uzmanı olarak, mülakatları pozisyon ve kıdem seviyesine göre filtrelemek istiyorum, çünkü belirli işe alım süreçleri için tanımlanan mülakatları hızlıca bulmak istiyorum.
* Bir İK uzmanı olarak, mülakat adı veya pozisyon bilgisi üzerinden arama yapmak istiyorum, çünkü çok sayıda mülakat kaydı arasında istediğim kayda hızlı erişmek istiyorum.
* Bir İK uzmanı olarak, oluşturduğum mülakatları yeni iş ilanlarına atayabilmek istiyorum, çünkü işe alım süreçlerini standartlaştırmak istiyorum.
* Bir sistem yöneticisi olarak, aktif ve pasif mülakatları ayrı şekilde yönetmek istiyorum, çünkü kullanılmayan yapıların yeni süreçlerde seçilmesini engellemek istiyorum.

# 4. Kullanıcı Akışları

## 4.1-Yeni Mülakat Oluşturma

1. Kullanıcı "Yeni Mülakat Oluştur" butonuna tıklar.
2. Sistem mülakat oluşturma formunu açar.
3. Kullanıcı aşağıdaki alanları doldurur:

    * Mülakat Adı
    * Mülakat Yöntemi
    * Dil
    * Pozisyon (opsiyonel)
    * [Kıdem Düzeyi](https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/241631255)
    * Aşama Yetkilisi (Firma çalışanları listelenir, dropdown ve multiselect)
    
4. Kullanıcı "Kaydet" butonuna tıklar.
5. Sistem alan doğrulamalarını gerçekleştirir.
6. Doğrulama başarılıysa mülakat oluşturulur.
7. Sistem "Mülakat başarıyla oluşturuldu." mesajını gösterir.
8. Yeni kayıt mülakat listesinde görüntülenir.

Sisteme aşama yetkilisi eklendiğinde **İlanlar>Yetkili kişileri düzenle** ile açılan ekrana otomatik olarak Yetkili kişi olarak eklenir.

### Hata Durumu

1. Kullanıcı zorunlu alanları doldurmadan kaydetmeye çalışır.
2. Sistem kaydetme işlemini durdurur.
3. İlgili alanları hata durumuna geçirir.
4. Kullanıcıya doğrulama mesajı gösterilir.

Örnek:

* "Mülakat adı zorunludur."
* "Mülakat yöntemi seçimi zorunludur."
* "Dil seçimi zorunludur."

---

## 4.2-Toplam Ağırlıkları Düzenleme

1. Kullanıcı "Toplam Ağırlıkları Düzenle" butonuna tıklar.
2. Sistem mevcut ağırlık yapılandırmasını yükler.
3. Kullanıcı değerlendirme adımlarına ait ağırlıkları düzenler.
4. Sistem toplam ağırlığı anlık olarak hesaplar.
5. Kullanıcı "Kaydet" butonuna tıklar.
6. Sistem toplam ağırlığın %100 olduğunu doğrular.
7. Sistem ağırlıkları kaydeder.
8. Sistem:

"Ağırlıklar başarıyla güncellendi."

mesajını gösterir.

### Hata Durumu

Kullanıcı toplam ağırlık %100 olmadan kaydetmeye çalışır.

Sistem:

"Toplam ağırlık değeri %100 olmalıdır."

mesajını gösterir ve kayıt işlemini gerçekleştirmez.

## 4.3-Mülakat Listeleme

1. Kullanıcı Mülakat Ayarları sayfasını açar.
2. Sistem kayıtlı mülakatları getirir.
3. Kullanıcı mülakat listesini görüntüler.
4. Her satırda mülakat bilgileri ve aksiyonlar görüntülenir.

---

## 4.4-Mülakat Arama

1. Kullanıcı arama alanına metin girer.
2. Sistem mülakat adı ve pozisyon alanlarında arama yapar.
3. Sonuçlar filtrelenerek listelenir.
4. Kullanıcı istediği mülakata erişir.

---

## 4.5-Mülakat Filtreleme

1. Kullanıcı filtre panelini açar.
2. Kullanıcı aşağıdaki filtrelerden bir veya birden fazlasını seçer:

    * Mülakat Yöntemi
    * [Kıdem Düzeyi](https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/241631255)
    * Minör (Var/Yok)
    * Durum (Aktif/Pasif)
    
3. Sistem sonuçları filtreler.
4. Liste güncellenir.

---

## 4.6-Mülakat Düzenleme

1. Kullanıcı ilgili mülakat satırındaki düzenleme ikonuna tıklar.
2. Sistem Yeni mülakat formunu ilgili ilan bilgileri ile açar.
3. Kullanıcı gerekli alanlarda değişiklik yapar.
4. Kullanıcı "Kaydet" butonuna tıklar.
5. Sistem doğrulama işlemlerini gerçekleştirir.
6. Bilgiler güncellenir.
7. Sistem "Mülakat başarıyla güncellendi." mesajını gösterir.
8. Liste güncellenir.

---

## 4.7-Durum Güncelleme

1. Kullanıcı düzenleme ikonuna tıklar.
2. Kullanıcı "Durum" alanını değiştirir.
3. Kullanıcı kaydetme işlemini gerçekleştirir.
4. Sistem durumu günceller.
5. Sistem "Mülakat durumu güncellendi." mesajını gösterir.

---

## 4.8-Mülakat Silme

1. Kullanıcı ilgili mülakat satırındaki silme ikonuna tıklar.
2. Sistem onay penceresini açar.
3. Kullanıcıya aşağıdaki mesaj gösterilir:

"Bu mülakat silinecektir. Devam etmek istiyor musunuz?"

4. Kullanıcıya aşağıdaki mesaj gösterilir:

"Bu mülakat aktif ilanlarda kullanılmaktadır. Yapılan değişiklikler yeni kullanımları etkileyebilir."

5. Kullanıcı "Sil" butonuna tıklar.
6. Sistem kaydı kaldırır.
7. Sistem "Mülakat başarıyla silindi." mesajını gösterir.
8. Liste güncellenir.

### Vazgeçme Durumu

1. Kullanıcı "Vazgeç" butonuna tıklar.
2. Sistem silme işlemini iptal eder.
3. Onay penceresi kapanır.

# 5. Notlar

* Mülakat Ayarları tenant bazlı çalışır. Bir tenant tarafından oluşturulan mülakatlar başka tenantlar tarafından görüntülenemez veya kullanılamaz.
* Sistem içerisinde bulunan default mülakatlar silinemez, yalnızca aktif veya pasif duruma alınabilir.
* Tenant tarafından oluşturulan özel mülakatlar aktif ilanlarda kullanılmıyorsa pasif duruma alınabilir.
* Aktif olarak kullanılan mülakatlar sistemden silinemez.
* Pasif durumdaki mülakatlar yeni ilan oluşturma süreçlerinde seçilemez ancak geçmiş kayıtlar üzerinde görüntülenmeye devam eder.
* Pozisyon alanı boş bırakılan mülakatlar tüm pozisyonlar için kullanılabilir kabul edilir.
* Bir mülakat birden fazla pozisyon ile ilişkilendirilebilir.
* Bir mülakat birden fazla kıdem seviyesi için kullanılabilir.
* Mülakat sıralaması sürükle-bırak yöntemi ile değiştirilebilir ve bu sıralama aday süreçlerinde uygulanacak değerlendirme sırasını belirler.
* Mülakat yöntemi oluşturulduktan sonra değiştirilemez. Kullanıcı farklı bir yöntem kullanmak istiyorsa yeni bir mülakat oluşturmalıdır.
* Mülakat dili oluşturulduktan sonra güncellenebilir.
* Silinen mülakat kayıtları fiziksel olarak silinmez, sistem içerisinde pasif duruma alınarak arşivlenir (soft delete).
* Default mülakatlar şirket ihtiyaçlarına göre kopyalanarak özelleştirilebilir.
* Mülakatlar ilan oluşturma sürecinde yeniden kullanılabilir yapıdadır.
* İlan üzerinden oluşturulan mülakatlarda pozisyon ve kıdem bilgileri otomatik doldurulmuş şekilde gelir.
* Bir ilan içerisinde aynı mülakat yöntemi birden fazla kez kullanılabilir.
* Genel Ortalama Puan hesaplamasında kullanılacak değerlendirme ağırlıkları tenant bazında yönetilir.
* Toplam ağırlık değeri %100 olmadığı sürece sistem Genel Ortalama Puan hesaplaması yapmaz.
* Genel Ortalama Puan hesaplamasına dahil olabilecek değerlendirme adımları:

    * CV Değerlendirmesi
    * Telefon Mülakatı
    * Online Mülakat
    * Teknik Test
    * Yüz Yüze Mülakat
    * Referans Görüşmesi
    
* Bir değerlendirme adımına %0 ağırlık atanabilir. Bu durumda ilgili adım genel puan hesaplamasına dahil edilmez.
* Aşama yetklileri dropdown içerisinde olur kullanıcıların Ad Soyad ve Unvan bilgileri görüntülenir.
* İlan sahibi sistem tarafından varsayılan olarak seçilebilir.
* İlanlar ekranındaki [**Yetkililer** ](https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/242286602)ekranı ile Mülakat Ayarları ortak veri yapısını kullanır.
* Sisteme aşama yetkilisi eklendiğinde **İlanlar>Yetkili kişileri düzenle** ile açılan ekrana otomatik olarak Yetkili kişi olarak eklenir.
* Ağırlık değişiklikleri yalnızca yeni hesaplanacak değerlendirme sonuçlarını etkiler, geçmiş değerlendirme sonuçları değiştirilmez.
* Gelecekte sisteme yeni mülakat türleri eklenmesi durumunda ağırlık yönetimi ekranı yeni değerlendirme türlerini destekleyecek şekilde genişletilebilir.
* Tüm mülakat yapılandırmaları versiyonlanabilir şekilde saklanmalıdır. Devam eden işe alım süreçleri eski yapı ile devam ederken yeni ilanlar güncel yapılandırmayı kullanabilir.

# 6. Sorular

* Silinen mülakatlar sistemden tamamen kaldırılacak mı, yoksa pasif duruma mı alınacak? Pasif
* Bir mülakat aktif olarak kullanıldığı iş ilanlarında silinebilecek mi? silinmemeli
* Default mülakatlar silinebilecek mi? hayır aktif/pasif olarak alınacak mülakatlar
* Pozisyon alanı boş bırakıldığında mülakat tüm pozisyonlar için kullanılabilir mi? Evet
* Bir mülakat birden fazla pozisyonla ilişkilendirilebilecek mi? Evet
* Pasif durumdaki mülakatlar yeni ilanlarda seçilebilir olacak mı? Hayır
* Bir mülakat farklı tenantlar arasında paylaşılabilecek mi yoksa tenant bazlı mı çalışacak? Hayır paylaşılmayacak
