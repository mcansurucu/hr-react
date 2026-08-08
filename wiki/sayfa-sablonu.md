# Sayfa Şablonu

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/213286913/Sayfa+ablonu
> Son güncelleme: May 13, 2026
> Page ID: 213286913

---

Bu sayfa, analiz dokümanındaki her bölümün takip etmesi gereken yapıyı tanımlar. Her yeni bölüm oluşturulurken bu şablon referans alınır; başlıklar değişmez, içerik bölümün ihtiyacına göre doldurulur.

## 1. Genel Bakış

Bu bölümde sayfanın ne olduğu, ne işe yaradığı ve neden var olduğu açıklanır.

* 1-2 paragraf yeterlidir; özet niteliğindedir.
* Bu varlığın kime ait olduğu (tenant, sistem, kullanıcı vb.) ve sorumluluğun kimde olduğu belirtilir.
* Diğer kavramlarla temel ilişkisi kısaca yer alır.
* Teknik detaylara girilmez; iş tarafının okuyup anlayabileceği bir dilde yazılır.

## 2. Sayfada Neler Var

Sayfada yer alan ana bileşenler listelenir.

* Tablolar, butonlar, filtreler, kartlar, paneller, modal'lar gibi UI bileşenleri sayılır.
* Her bileşenin ne işe yaradığı 1-2 cümleyle açıklanır.
* Tabloların hangi sütunları içerdiği veya formların hangi alanları içerdiği belirtilir.
* Görsel tasarım kararları (renk, layout) burada yer almaz; tasarım aşamasına bırakılır.

## 3. Kullanıcı Hikayeleri

Bu sayfayı kimin, hangi senaryolarda kullanacağı **kullanıcı hikayesi (user story)** formatında listelenir.

* Standart format: _"Bir \[rol\] olarak, \[eylem\] yapmak istiyorum, çünkü \[sebep\]"._
* 3-5 hikaye yeterlidir; en kritik senaryolar seçilmelidir.
* Her hikaye farklı bir kullanım amacını veya kullanıcı tipini yansıtmalıdır.

## 4. Kullanıcı Akışları

Kullanıcının sayfaya nasıl geldiği, hangi aksiyonları yapabildiği ve sistemin bu aksiyonlara nasıl yanıt verdiği adım adım anlatılır.

* Her akış kendi alt başlığında, kalın yazıyla yer alır (örneğin **Yeni departman oluşturma**).
* Adımlar numaralı liste olarak yazılır.
* Buton ve link isimleri tırnak içinde aktarılır (örneğin "Yeni Departman Ekle" butonuna basar).
* Sistemin verdiği uyarı veya hata mesajları tırnak içinde, kullanıcının göreceği şekilde yazılır.
* Happy path (her şey yolunda gittiğindeki akış) önce yazılır.
* Edge case'ler ve istisnai durumlar ayrı bir akış veya aynı akışın ek adımı olarak ele alınır.

## 5. Notlar

Sayfayla ilgili kritik bilgiler buraya, serbest formatta listelenir. İçerik bölümün ihtiyacına göre değişir; aşağıdaki tipte maddeler bu bölüme girer:

* Yetki ve erişim (hangi rol görür, hangisi göremez)
* Veri kuralları (örneğin "bir kullanıcı yalnızca tek bir departmana bağlı olabilir")
* Diğer sayfa veya bölümlerle ilişki ve referanslar
* Kapsam dışı (bu sürümde yapılmayacaklar)
* Davranış kuralları (silme, arşivleme, geri alma gibi sistem davranışları)
* Diğer kritik notlar

Format serbesttir. Bullet listesi olarak yazılır; bazı maddeler tek cümle, bazıları daha uzun olabilir. Bir maddenin türünü belirtmek için başına etiket koyulabilir (örneğin "**Kapsam dışı:**").

## 6. Sorular

Henüz cevaplanmamış, kararlaştırılmamış konular listelenir. Ürün ekibi veya business tarafından cevap bekleyen konular bu bölümde tutulur.

* Bullet listesi olarak yazılır.
* Her madde tek bir konuya odaklanır; ancak ana sorunun yanına açıklama veya olası seçenekler eklenebilir (örneğin: "Departman hiyerarşisi kaç seviye derinliği destekler? Sınırsız mı, sabit (örneğin 3 seviye) mi?").
* Cevaplanan sorular Notlar bölümüne taşınarak karar olarak yazılır.
