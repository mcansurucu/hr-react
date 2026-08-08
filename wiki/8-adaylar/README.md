# 8. Adaylar

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/211484692/8.+Adaylar
> Son güncelleme: Tem 06, 2026
> Page ID: 211484692

---

## 1.Genel Bakış

Adaylar Sayfası Tenant (İç Kullanıcı) bilgi mimarisi altında yer alır ve İK Uzmanları, İK Yöneticileri ve yetkili işe alım ekipleri tarafından kullanılır.

Sistemde kayıtlı bulunan tüm adayların merkezi olarak görüntülendiği ve yönetildiği ana sayfadır. Bu sayfa geçmişte başvuru yapmış, hali hazırda değerlendirme sürecinde olan veya gelecekte değerlendirilebilecek tüm adayların bulunduğu aday havuzunu temsil eder.

Sistemde aday kavramı bir kişiyi temsil eder. Bir aday zaman içerisinde birden fazla ilana başvurabilir, farklı pozisyonlar için değerlendirilebilir ve uzun süre sistemde saklanabilir. Bu nedenle aday kaydı herhangi bir başvuruya veya ilana bağlı değildir; bağımsız bir varlık olarak yönetilir.

Bir adayın sistem içerisinde birden fazla CV'si bulunabilir. Her başvuru, adayın belirli bir CV'si ile ilişkilendirilir ve farklı işe alım süreçlerinde farklı CV'ler kullanılabilir.

Adaylar sayfasının temel amacı, İK ekiplerinin mevcut aday havuzunda hızlı şekilde arama yapabilmesini, uygun adayları bulabilmesini ve aday detay bilgilerine erişebilmesini sağlamaktır.

## 2.Sayfada Neler Var?

### 2.1 Tarih Aralığı ve Filtre Alanı

Sayfanın üst bölümünde aday kayıtlarını filtrelemek amacıyla kullanılan filtreleme alanı bulunmaktadır.

Alanlar :

* Başlangıç ve Bitiş Tarihi (Son güncellenme tarihi)
* İşe Alım Uzmanı
* İlan Adı
* Filtrele Butonu
* Global arama
* Yıldızlı Adaylar (checkbox)
* AI (Var/Yok)
* Son Mülakat Sonucu (Olumlu/Olumsuz dropdown)
* Mülakat Aşaması (Sorulacak)
* Mülakat Yöntemi (Online-Yüz yüze vb.)
* Son Mülakat Puanı (Bar şeklinde)
* Uyum puanı (herhangi bir başvuru kriterinden yüksekse)

Amaç:

* Herhangi bir ilana bağlı adayları listelemek.
* Belirli ilanlara başvurmuş adayları görüntülemek.
* Kayıt sayısını daraltarak daha hızlı erişim sağlamak.

## 2.2 Kayıtlı Şablonlar

Kullanıcının daha önce oluşturduğu filtre kombinasyonlarını kaydedebildiği bölümdür. Sütun seçme yan paneli açılır ve içerisinde şu bileşenler bulunur.

Bileşenler:

* Tam Rapor : Kolon seçim panelindeki tüm seçeneklerin seçili olarak gelmesini sağlar.
* Kayıtlı şablonlar: Kullanıcının daha önce kaydettiği şablonlar.
* Yeni Şablon Oluştur Butonu: İstenilen sütün bilgileri seçilir ve “Yeni şablon oluştur” butonuna basarak şablonu oluşturur. 

Amaç:

* Sık kullanılan rapor yapılarını tekrar oluşturmaya gerek bırakmamak
* Kullanıcı bazlı kişiselleştirilmiş raporlama sağlamak

## 2.3 Sütun Seçim Yan Paneli

Kullanıcının tabloda görmek istediği alanları belirlediği bölümdür. “sütun filtrele” butonu ya da bir ikon ile açılır ve aşağıdaki bilgileri içerir.

Mevcut Sütunlar:

### Aday Bilgileri

* Ad
* Soyad
* Telefon
* Mail
* Öğrenim durumu
* Cv içerisindeki pozisyonu
* Sertifikalar
* Yabancı Dil
* Çalışıyor/Çalışmıyor
* Adres 
* İl / İlçe 
* CV Sayısı
* Son Kullanılan CV
* Son CV Güncellenme Tarihi

### Son Başvuru Bilgileri

* Başvuru Kaynağı
* İşe Alım Uzmanı
* İlan Adı
* İlan Numarası
* Ortalama Uyum Puanı
* Ücret Beklentisi
* CV'deki pozisyon

### Son Mülakat Bilgileri

* Mülakat Aşaması(Mülakat ayarlarındaki mülakat adı kısmı burada listelenecek örn: CEO telefon mülakatı)
* Mülakat Yöntemi (Online-Telefon-Yüz yüze-Referans-Teknik test)
* AI
* Mülakat Sonucu (Olumlu-olumsuz gibi)
* Mülakat Puanı
* Mülakat Tarihi
* Mülakat Sonuç Kodu
* Mülakat Açıklaması

Fonksiyonlar:

* Tümünü Seç
* Temizle
* Kaydet
* Excel'e Aktar

Amaç:

* Farklı ekiplerin farklı veri ihtiyaçlarına göre tabloyu özelleştirebilmesini sağlamak
* Gereksiz bilgi kalabalığını azaltmak
* Excel’e aktar butonu ile filtrelenmiş adayların listesi oluşturularak raporlama süreçlerini hızlandırmak

## 2.4 Arama Alanı

Tablonun üst bölümünde yer alan serbest arama alanıdır. Tabloda yer alan özellikleri ve bir çok başlığın daha kolay bulunmasını sağlar. Tüm kolon başlıklarında arama yaparken aynı zamanda özellikle aşağıdaki 5 maddede özel kurallar zorunludur.

Ad-soyad

Telefon

E-posta

LinkedIn URL

İlanın referans numarası

Başvuru ID'si

Özel Kurallar:

Türkçe karakter normalleştirmesi

Büyük/Küçük harf duyarsız arama

Örnek:

Ayşe → Ayse

Çağlar → caglar

## 2.5 Adaylar Tablosu

Sistemde kayıtlı adayların listelendiği ve işe alım süreçlerinin operasyonel olarak yönetildiği ana çalışma alanıdır. Kullanıcılar adayları görüntüleyebilir, sıralayabilir, seçebilir ve ilgili aksiyonları gerçekleştirebilir.

Kullanıcılar kolon seçim paneli aracılığıyla ek alanları görünür hale getirebilir veya gizleyebilir.

Kullanıcı aday satırına tıkladığında Aday Profil sayfasına yönlendirilir. Aday profili içerisinde adaya ait tüm CV'ler görüntülenebilir ve ilgili başvurularda kullanılan CV'ler ayrı ayrı incelenebilir.

//Global arama notlara da bakmalı

# 3. Kullanıcı Hikayeleri

* Bir işe alım uzmanı olarak, belirli bir ilana başvuran adayları filtrelemek istiyorum, çünkü ilgili pozisyonun aday havuzunu hızlıca incelemek istiyorum.
* Bir İK uzmanı olarak, geçmişte değerlendirdiğimiz adayları tekrar bulmak istiyorum, çünkü yeni açılan pozisyon için uygun adayları yeniden değerlendirebilmek istiyorum.
* Bir İK uzmanı, mülakat sürecindeki adayların durumlarını görmek istiyorum, çünkü ekip ihtiyaçlarını planlamak istiyorum.
* Bir İK yöneticisi olarak, aday verilerini Excel'e aktarmak istiyorum, çünkü yönetim raporları hazırlamam gerekiyor.
* Bir işe alım uzmanı olarak, aday detayına gitmeden temel bilgilerini hızlıca görmek istiyorum, çünkü çok sayıda aday arasında hızlı değerlendirme yapmak istiyorum.
* Bir işe alım uzmanı olarak, adayın sisteme yüklenmiş tüm CV'lerini görüntülemek istiyorum, çünkü farklı başvurularda kullanılan CV'leri karşılaştırarak değerlendirme yapmak istiyorum.

# 4. Kullanıcı Akışları

## Aday Arama ve Filtreleme

1. Kullanıcı Adaylar sayfasını açar.
2. Sistem mevcut aday listesini yükler.
3. Kullanıcı tarih aralığı belirler.
4. Kullanıcı işe alım uzmanı seçer.
5. Kullanıcı ilan seçer.
6. Kullanıcı "Filtrele" butonuna basar.
7. Sistem filtre kriterlerine uygun adayları getirir.
8. Tablo güncellenir.

## Filtre Şablonu Oluşturma

1. Kullanıcı “sütun yan” panelini açar.
2. Gözükmesini istediği Sütun alanlarını işaretler.
3. "Yeni Şablon Oluştur" seçeneğine tıklar.
4. Şablon adı girer.
5. “Kaydet” butonuna basar.
6. Sistem “Şablon oluşturuldu” mesajını gösterir.
7. Sistem yeni şablonu oluşturur.

## Filtre Şablonu Silme

1. Kullanıcı kayıtlı şablon üzerindeki “Şablonu sil” butonuna tıklar.
2. "Şablon Adı” şablonunu silmek istediğinize emin misiniz?” mesajını gösterir.
3. Kullanıcı isterse “Sil” butonuna tıklar.
4. Sistem “Şablon başarıyla silindi” mesajını gösterir.
5. Kullanıcı “iptal” diyebilir ve mesajı kapatabilir.

### Hata Durumu

1. Şablon Adı Girilmez.
2. Sistem:

"Şablon adı boş olamaz"

mesajını gösterir.

## Sütun Yönetimi

1. Kullanıcı sütun seçim alanına tıklar. //ikon ya da sütun filtrele
2. Yan panel olarak sütun paneli açılır.
3. Kullanıcı görmek istediği alanları işaretler.
4. Sistem görünümü günceller.
5. Kullanıcı Sütun yönetimi panelini kapatır.

## Excel'e Aktarma

1. Kullanıcı filtreleri uygular.
2. "Excel'e Aktar" butonuna basar.
3. Sistem dışa aktarılacak kayıtları hazırlar.
4. Excel dosyası oluşturulur.
5. Dosya kullanıcının cihazına indirilir.

### Hata Durumu

1. Tablo boşsa
2. Sistem:

"Excel oluşturulamadı"

mesajını gösterir.

## Aday Arama Kutusunu Kullanma

1. Kullanıcı arama alanına metin girer.
2. Sistem anlık arama başlatır.
3. Uygun kayıtlar filtrelenir.
4. Sonuçlar tabloda gösterilir.

### Hata Durumu

1. Eşleşen kayıt bulunamaz.
2. Sistem:

"Eşleşen kayıt bulunamadı."

mesajını gösterir.

## Aday Profil Sayfasını Açma

1. Kullanıcı Aday satırına tıklar.
2. Aday Profil Sayfası default olarak Genel bakış sekmesinde açılır.

# 5. Notlar

* Bu ekran **Tenant (İç Kullanıcı)** bilgi mimarisi altında yer alır ve İK Uzmanları, İK Yöneticileri ve yetkili işe alım ekipleri tarafından kullanılır.
* Sistemde **aday** ve **başvuru** kavramları birbirinden bağımsız varlıklardır. Aday bir kişiyi, başvuru ise belirli bir işe alım sürecini temsil eder.
* Bir adayın birden fazla başvurusu olabilir.
* Aday kaydı herhangi bir ilana bağlı olmadan sistemde varlığını sürdürebilmelidir.
* Filtreleme, sıralama ve sayfalama işlemleri sunucu taraflı gerçekleştirilmelidir.
* Yüksek hacimli veri yönetimi için sistem en az on binlerce aday kaydında performanslı çalışabilecek şekilde tasarlanmalıdır.
* Aday detay sayfası bu ekrandan erişilen ayrı bir sayfa olarak ele alınmalıdır.
* Bir adayın sistem içerisinde birden fazla CV'si bulunabilir.
* Her CV benzersiz bir **CV ID** ile saklanır.
* Başvurular doğrudan adaya değil, ilgili **CV** ile ilişkilendirilir.
* Aynı aday farklı başvurularında farklı CV'ler kullanabilir.
* Adaylar ekranı aday bazlı çalışır ve aynı aday birden fazla CV'ye sahip olsa bile listede yalnızca bir kez görüntülenir.

# 6. Sorular

* Bir adayın silinmesi durumunda başvuru kayıtları korunacak mıdır? //Anonimleştirilerek veriler korunur.
* Varsayılan olarak aday profilinde hangi CV görüntülenecek? (Son yüklenen, son kullanılan veya kullanıcı seçimi?)
