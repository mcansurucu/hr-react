# 18. Aday Havuzu

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/282460161/18.+Aday+Havuzu
> Son güncelleme: Tem 03, 2026
> Page ID: 282460161

---

# Aday Havuzu

# 1. Genel Bakış

Aday Havuzu Sayfası, tüm adayların merkezi olarak görüntülenmesini, filtrelenmesini ve yeniden değerlendirme süreçlerinde kullanılmasını sağlayan aday keşif ekranıdır.

Bu ekranın temel amacı, işe alım ekiplerinin yalnızca belirli bir ilana başvuran adayları değil, sistemde bulunan tüm aday havuzu içerisinde ihtiyaçlarına uygun adayları hızlı şekilde bulabilmelerini sağlamaktır. Bu sayede geçmiş başvurular, farklı ilan süreçleri veya farklı kaynaklardan gelen adaylar tekrar değerlendirilebilir ve mevcut işe alım süreçlerine dahil edilebilir.

Sayfa İK Uzmanları, İK Yöneticileri ve yetkili işe alım ekipleri tarafından kullanılır. Aday havuzu tenant (iç kullanıcı) bazlı çalışır ve kullanıcılar yalnızca kendi şirketlerine ait adayları görüntüleyebilir.

Aday havuzu, Aday, Başvuru, CV ve Mülakat süreçleri ile ilişkili çalışır ancak herhangi bir başvuruya bağlı değildir. Aynı aday sistem içerisinde birden fazla başvuruya sahip olabilir.

---

# 2. Sayfada Neler Var

## 2.1 Boş Durum Ekranı (Empty State)

Sayfa ilk açıldığında performans ve kullanıcı deneyimi sebepleriyle aday listesi otomatik yüklenmez.

Kullanıcıya aşağıdaki bilgilendirme gösterilir:

> "Henüz aday listelenmiyor."
>
> "Adayları görüntülemek için sağ üstte bulunan 'Filtrele' butonuna tıklayarak filtre kriterlerini uygulayın."

Bu yapı yüksek hacimli veri bulunan sistemlerde gereksiz sorguların önüne geçmek amacıyla kullanılmaktadır.

---

## 2.2 Filtreleme Butonu

Kullanıcı filtreleme panelini açmak için bu butonu kullanır.

Butona tıklandığında ekranın sağ tarafından filtreleme yan paneli açılır.

---

## 2.3 Filtreleme Yan Paneli

Aday havuzu içerisinde detaylı arama yapılmasını sağlayan filtreleme alanıdır.

Kullanıcı bir veya birden fazla filtre kriteri belirleyebilir.

Her filtre alanı aşağıdaki davranışları desteklemelidir:

* Çoklu seçim
* Tümünü seç
* Tümünü kaldır
* Seçilen filtre sayısını gösterme

---

### 2.3.2 İlanlar

Kullanıcının belirli ilanlara başvuran adayları görüntülemesini sağlar.

Özellikler:

* Çoklu seçim
* İlan içerisinde arama
* Tümünü seç
* Tümünü kaldır

### 2.3.3 Son Mülakat Aşaması

### 2.3.4 Son Mülakat Sonucu

### 2.3.5 Son Mülakat Sonuç Kodu

### 2.3.6 Son Mülakat Notu

### 2.3.7 Uyum Puanı

Belirlenen puan aralığında filtreleme yapılmasını sağlar. Bar şeklinde olmalı.

Örnek:

* Minimum puan
* Maksimum puan

### 2.3.8 Son Mülakat Puanı

Belirlenen puan aralığında filtreleme yapılmasını sağlar. Bar şeklinde olmalı

Örnek:

* Minimum puan
* Maksimum puan

### 2.3.9 Yıldızlı Adaylar

Önceden favorilere eklenmiş adayların filtrelenmesini sağlar.

Seçenekler:

* Tümü
* Yalnızca yıldızlı adaylar

### 2.3.10 Adres

Adayın lokasyon bilgisine göre filtreleme yapılmasını sağlar.

Örnek:

* İl
* İlçe

Çoklu seçim desteklenir.

### 2.3.11 Son İş Pozisyonu (Tagleme Yapılırsa Eklenecek!!!)

### 2.3.12 Eğitim Bilgileri

Adayın eğitim geçmişine göre filtreleme yapılmasını sağlar.

Alt alanlar:

* Üniversite Adı
* Eğitim Seviyesi

Örnek:

* Lisans
* Yüksek Lisans
* Doktora
* Ön Lisans

### 2.3.13 Yabancı Dil

Adayın sahip olduğu yabancı dillere göre filtreleme yapılmasını sağlar.

Alt alanlar:

* Dil (İngilizce-Almanca-Fransızca vb.)
* Seviyesi (A1-A2-B1-B2-C1-C2)

Birden fazla seçim desteklenir.

### 2.3.14 Sertifikalar (Tagleme Yapılırsa Eklenecek!!!)

CV içerisinde tespit edilen sertifikalara göre filtreleme yapılmasını sağlar.

Birden fazla seçim desteklenir.

### 2.3.15 Başvuru Tarihi

Adayın sisteme yaptığı başvuruların tarihine göre filtreleme yapılmasını sağlar.

Örnek:

* Son 7 Gün
* Son 30 Gün
* Son 90 Gün
* Tarih Aralığı Seçimi

---

### 2.3.16 Anahtar Kelime Araması (Tagleme Yapılırsa Eklenecek!!!)

Kullanıcının CV içerikleri içerisinde tam metin arama yapmasını sağlar.

Örnek:

* React
* Kubernetes
* SAP
* Mikroservis
* Docker

Sistem CV içerikleri, deneyimler, eğitim bilgileri, sertifikalar ve notlar içerisinde arama gerçekleştirir.

Sistem aşağıdaki alanlarda arama gerçekleştirir:

* CV içerikleri
* İş deneyimleri
* Eğitim bilgileri
* Sertifikalar
* Yabancı diller
* Değerlendirme notları
* Mülakat notları

---

### 2.3.17 Filtre İşlemleri

Panelin altında aşağıdaki aksiyonlar bulunur:

* Temizle
* Uygula

---

## 2.4 Adaylar Tablosu

Sistemde bulunan adayların filtreleme sonuçlarına göre listelendiği ana çalışma alanıdır.

Filtredeki alanların hepsi burada kolon olarak gözükecek. (Varsayılan Kolonlar + Filtrelenen Başlıklar)

Kullanıcı adayları görüntüleyebilir, sıralayabilir, seçebilir ve toplu işlemler gerçekleştirebilir.

Kullanıcı sayfayı ilk açtığında ekran boş olacak kullanıcı filtreleri uyguladıktan sonra filtrelere ek olarak aşağıdaki bilgiler varsayılan olarak gelmiş olacak.

Varsayılan kolonlar:

* Seçim Kutusu
* Ad Soyad
* E-posta
* Telefon

Kolon başlıklarının ilgili alanlarda sıralama işlemini destekler (sayısal veriler, Alfabetik sıra alanlarında vb.).

---

## 2.6 Çoklu Seçim Alanı

Her aday satırının başında seçim kutucuğu bulunur.

Bir veya daha fazla aday seçildiğinde toplu işlem aksiyonları aktif hale gelir.

---

## 2.7 İlana Ata Butonu

En az bir aday seçildiğinde aktif hale gelir.

Buton seçilen adaylar için yeni başvuru oluşturulmasını sağlar.

Butona tıklandığında sistem aktif ilanları listeleyen bir modal açar.

Kullanıcı ilgili ilanı seçerek işlemi tamamlar.

---

# 3. Kullanıcı Hikayeleri

* Bir işe alım uzmanı olarak, belirli kriterlere uygun adayları hızlıca bulmak istiyorum, çünkü yeni açılan pozisyonlar için mevcut aday havuzunu değerlendirmek istiyorum.
* Bir işe alım uzmanı olarak, aday havuzundaki uygun adayları yeni açılan ilanlara atamak istiyorum, çünkü geçmişte değerlendirdiğimiz adayları yeniden değerlendirmek istiyorum.
* Bir işe alım uzmanı olarak, birden fazla adayı aynı anda ilana atamak istiyorum, çünkü toplu işe alım süreçlerini daha hızlı yönetmek istiyorum.
* Bir İK uzmanı olarak, CV içerisinde geçen belirli teknolojileri veya anahtar kelimeleri aramak istiyorum, çünkü teknik pozisyonlar için uygun adayları hızlıca bulmak istiyorum.
* Bir işe alım uzmanı olarak, daha önce olumlu değerlendirilmiş adayları tekrar görüntülemek istiyorum, çünkü yeni açılan pozisyonlarda yeniden değerlendirme yapmak istiyorum.
* Bir İK yöneticisi olarak, belirli eğitim veya sertifikalara sahip adayları filtrelemek istiyorum, çünkü pozisyon gereksinimlerini karşılayan adaylara daha hızlı ulaşmak istiyorum.
* Bir işe alım uzmanı olarak, aday CV'sini inceledikten sonra kaldığım liste ekranına geri dönmek istiyorum, çünkü her seferinde filtreleri yeniden uygulamak istemiyorum.

---

# 4. Kullanıcı Akışları

## Aday Filtreleme

1. Kullanıcı Aday Havuzu sayfasını açar.
2. Sistem boş durum ekranını gösterir.
3. Kullanıcı "Filtrele" butonuna tıklar.
4. Sistem filtre panelini açar.
5. Kullanıcı filtre kriterlerini belirler.
6. Kullanıcı "Uygula" butonuna tıklar.
7. Sistem filtreleri uygular.
8. Filtreye uygun adaylar listelenir.

---

## Adayı İlana Atama

1. Kullanıcı filtreleme işlemini gerçekleştirir.
2. Sistem uygun adayları listeler.
3. Kullanıcı bir veya daha fazla aday seçer.
4. Sistem "İlana Ata" butonunu aktif hale getirir.
5. Kullanıcı "İlana Ata" butonuna tıklar.
6. Sistem aktif ilanları listeleyen modalı açar.
7. Kullanıcı ilan seçimini gerçekleştirir.
8. Kullanıcı "Kaydet" butonuna tıklar.
9. Sistem seçilen adaylar için yeni başvuru oluşturur.
10. Sistem:

> "Başvuru başarıyla oluşturuldu."

mesajını gösterir.

---

## Hata Durumu

Aday daha önce aynı ilana atanmışsa:

Sistem:

> "Seçilen adaylardan bazıları ilgili ilana daha önce atanmıştır."

mesajını gösterir.

Kullanıcı isterse mevcut başvurulara yönlendirilebilir.

## Filtre Temizleme

1. Kullanıcı filtre panelini açar.
2. Kullanıcı "Temizle" butonuna tıklar.
3. Sistem tüm filtre seçimlerini kaldırır.
4. Kullanıcı yeniden filtre uygulayabilir.

---

## Aday Sıralama

1. Kullanıcı bir kolon başlığına tıklar.
2. Sistem ilgili kolon için artan sıralama uygular.
3. Kullanıcı aynı kolona tekrar tıklar.
4. Sistem azalan sıralama uygular.
5. Liste güncellenir.

---

## CV Görüntüleme

1. Kullanıcı aday adına tıklar.
2. Sistem adayın CV görüntüleme ekranını açar.
3. Kullanıcı CV incelemesini tamamlar.
4. Kullanıcı geri döner.
5. Sistem kullanıcıyı filtrelerin ve sıralamanın korunduğu liste ekranına geri getirir.

---

## Hata Durumu

Filtre kriterlerine uygun aday bulunamaz.

Sistem:

> "Belirlediğiniz filtre kriterlerine uygun aday bulunamadı."

mesajını gösterir.

---

# 5. Notlar

* Kullanıcılar yalnızca kendi şirketlerine ait adayları görüntüleyebilir.
* Aday listesi ilk açılışta otomatik yüklenmez.
* Filtre uygulanmadan aday sorgusu çalıştırılmaz.
* Sayfalama, filtreleme ve sıralama işlemleri sunucu tarafında gerçekleştirilmelidir.
* CV içerisinde yapılan anahtar kelime araması tam metin arama altyapısı kullanmalıdır.
* Aday adı tıklandığında açılan ekran aday profili değil doğrudan CV görüntüleme ekranıdır.
* Geri dönüşte scroll pozisyonu korunmalıdır.
* Aday havuzu aday bazlı çalışır, başvuru bazlı çalışmaz.
* İlana Ata işlemi mevcut başvuruyu taşımaz.
* İlana Ata işlemi seçilen aday için yeni bir başvuru kaydı oluşturur.
* Aynı aday birden fazla ilana aynı anda atanabilir.
* Aday kaydı ile başvuru kaydı birbirinden bağımsızdır.
* Toplu ilana atama işlemleri desteklenir.
* Kullanıcı yalnızca erişim yetkisi bulunan ilanlara aday atayabilir.

---

# 6. Sorular

* Anahtar kelime araması yalnızca aktif CV üzerinde mi çalışacak?
* CV görüntüleme ekranında varsayılan olarak hangi CV açılacak? Son yüklenen CV mi yoksa son başvuruda kullanılan CV mi?
* Yıldızlı adaylar kullanıcı bazlı mı yoksa tenant bazlı mı tutulacak? 
* Filtre kombinasyonları kullanıcı bazlı kaydedilebilir olacak mı?
* Son mülakat puanı bulunmayan adaylar filtreleme sonuçlarında nasıl davranacak?
* Anahtar kelime araması yalnızca CV içerisinde mi yapılacak yoksa mülakat notları ve değerlendirme notları da dahil edilecek mi?
