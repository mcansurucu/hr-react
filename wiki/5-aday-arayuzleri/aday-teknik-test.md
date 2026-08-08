# Aday Teknik Test

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/275152897/Aday+Teknik+Test
> Son güncelleme: Haz 26, 2026
> Page ID: 275152897

---

# 1. Genel Bakış

Bu ekran, adayın kendisine gönderilen teknik test davetine katıldığı ve soruları yanıtladığı aday deneyim ekranıdır.

Aday, e-posta veya sistem bildirimi aracılığıyla aldığı davet bağlantısı üzerinden bu ekrana erişir ve teknik değerlendirme sürecini tamamlar. Ekran, adayın soruları görüntülemesini, cevaplarını kaydetmesini ve test sonunda yanıtlarını sisteme göndermesini sağlar.

Teknik test süreci yalnızca soru cevaplamadan ibaret değildir. Sistem aynı zamanda test güvenliğini sağlamak amacıyla kamera erişimi, mikrofon erişimi, ekran odağı kontrolü, sekme değişikliği tespiti ve süre yönetimi gibi çeşitli mekanizmaları yönetebilir.

Bu ekran aday kullanımına aittir ve sorumluluğu sistem tarafından yönetilen teknik test modülündedir. İK uzmanları ve teknik yöneticiler bu ekranı doğrudan kullanmaz ancak adayın tamamladığı sonuçları değerlendirme ekranlarında görüntüleyebilirler.

# 2. Sayfada Neler Var

## 2.1 Test Bilgilendirme Ekranı

Aday testi başlatmadan önce teknik test hakkında bilgilendirme ekranını görür.

Bu bölümde aşağıdaki bilgiler yer alır:

* Pozisyon adı
* Firma adı
* Test süresi
* Toplam soru sayısı
* Toplam puan
* Test başlangıç ve bitiş zamanı
* Kullanılacak güvenlik kontrolleri
* Teknik gereksinimler

Örnek:

* Kamera erişimi gerekli
* Mikrofon erişimi gerekli
* Sekme değiştirmek yasaktır
* Test başladıktan sonra duraklatılamaz

---

## 2.2 Sistem Gereksinimleri Kontrol Alanı

Test başlamadan önce sistem gerekli izinleri kontrol eder.

Kontroller:

* Kamera erişimi
* Mikrofon erişimi
* İnternet bağlantısı
* Tarayıcı uyumluluğu
* Tam ekran modu desteği

Her kontrol için durum göstergesi bulunur:

* Başarılı
* Uyarı
* Hata

---

## 2.3 Test Kuralları ve Onay Alanı

Adayın test kurallarını okuduğunu onayladığı bölümdür.

Örnek kurallar:

* Test başladıktan sonra süre durmaz.
* Sekme değişikliği tespit edilebilir.
* Kamera kapatılması durumunda sistem kayıt oluşturabilir.
* Kopya tespiti durumunda test sonlandırılabilir.

Alan içerisinde:

* "Kuralları okudum ve kabul ediyorum" checkbox'ı
* "Teste Başla" butonu

bulunur.

---

## 2.4 Test Üst Bilgi Alanı

Test başladıktan sonra ekranın üst kısmında sabit olarak görüntülenir.

Alan içerisinde:

* Kalan süre sayacı
* Mevcut soru numarası
* Toplam soru sayısı
* Test ilerleme yüzdesi
* Kamera durumu
* Mikrofon durumu
* İnternet bağlantı durumu

bulunur.

Örnek:

```
Soru 3 / 10
Kalan Süre: 34:15
Tamamlanma: %30
```

---

## 2.5 Soru Görüntüleme Alanı

Adayın cevaplayacağı soru burada görüntülenir.

Alan içerisinde:

*  Soru başlığı 
*  Soru açıklaması 
*  Ek dosyalar 
*  Kod örnekleri 
*  Görseller 
*  Beklenen teslim türü 

bulunabilir.

---

## 2.6 Cevap Alanı

Soru tipine göre dinamik olarak değişir.

### Metin Sorusu

*  Çok satırlı metin editörü 

---

### Kod Sorusu

*  Kod editörü 
*  Syntax highlighting 
*  Satır numaraları 
*  Dil seçimi 
*  Kod formatlama desteği 

---

### Sesli Soru

*  Ses kaydet butonu 
*  Ses oynatma alanı 
*  Yeniden kayıt alma butonu 

---

### Video Sorusu

*  Kamera önizleme alanı 
*  Video kayıt butonu 
*  Yeniden kayıt alma seçeneği 

---

### Çoktan Seçmeli Soru

*  Tek seçim 
*  Çoklu seçim 
*  Şık işaretleme alanları 

---

### Dosya Yükleme Sorusu

*  Dosya yükleme alanı 
*  Desteklenen dosya formatları 
*  Dosya boyutu bilgisi 

---

## 2.7 Navigasyon Alanı

Adayın sorular arasında geçiş yapmasını sağlar.

Bileşenler:

*  "Önceki Soru" 
*  "Sonraki Soru" 
*  "Soruyu İşaretle" 
*  "Cevabı Kaydet" 

---

## 2.8 Soru Navigasyon Paneli

Test içerisindeki tüm soruların durumlarını gösterir.

Durumlar:

*  Cevaplanmadı 
*  Kısmen tamamlandı 
*  Cevaplandı 
*  İşaretlendi 

Örnek:

```
1 ✓
2 ✓
3 !
4 ○
5 ✓
```

---

## 2.9 Güvenlik Uyarı Alanı

Sistem tarafından tespit edilen olaylar burada görüntülenir.

Örnek uyarılar:

*  "Sekme değişikliği tespit edildi." 
*  "Kamera bağlantısı kesildi." 
*  "İnternet bağlantınız zayıf." 
*  "Tam ekran modundan çıkıldı." 

---

## 2.10 Testi Gönder Alanı

Test tamamlandığında görüntülenir.

İçeriği:

*  Cevaplanan soru sayısı 
*  Boş bırakılan soru sayısı 
*  "Testi Gönder" butonu 

---

## 2.11 Test Tamamlandı Ekranı

Gönderim sonrası görüntülenir.

İçeriği:

*  Test başarı mesajı 
*  Tamamlanma tarihi 
*  Referans numarası 
*  Sonraki süreç bilgisi 

Örnek:

```
Teknik testiniz başarıyla teslim edilmiştir.
Başvurunuz değerlendirme sürecine alınmıştır.
```

---

# 3. Kullanıcı Hikayeleri

* Bir aday olarak, teknik test sorularını tek bir ekranda görmek istiyorum çünkü değerlendirme sürecini kesintisiz tamamlamak istiyorum.
* Bir aday olarak, kalan süremi görmek istiyorum çünkü zamanımı doğru yönetmek istiyorum.
* Bir aday olarak, cevaplarımın otomatik kaydedilmesini istiyorum çünkü internet veya tarayıcı problemi yaşarsam emek kaybı yaşamak istemiyorum.
* Bir aday olarak, hangi soruları cevapladığımı görmek istiyorum çünkü eksik soru bırakmak istemiyorum.
* Bir aday olarak, sistemin hangi davranışları takip ettiğini bilmek istiyorum çünkü değerlendirme kurallarını önceden öğrenmek istiyorum.

---

# 4. Kullanıcı Akışları

## **Teknik Test Davetini Açma**

1.  Aday e-posta içerisindeki teknik test bağlantısına tıklar. 
2.  Sistem davet tokenını doğrular. 
3.  Sistem testin aktif olduğunu kontrol eder. 
4.  Sistem adayı bilgilendirme ekranına yönlendirir. 
5.  Aday test detaylarını görüntüler. 

### Hata Durumu

*  Davet süresi dolmuştur. 

Sistem:

"Bu teknik test bağlantısının süresi dolmuştur."

mesajını gösterir.

---

## **Sistem Kontrollerinin Yapılması**

1.  Aday "Teste Başla" butonuna basar. 
2.  Sistem gerekli izinleri ister. 
3.  Kamera erişimi kontrol edilir. 
4.  Mikrofon erişimi kontrol edilir. 
5.  Tarayıcı desteği kontrol edilir. 
6.  İnternet bağlantısı kontrol edilir. 
7.  Tüm kontroller başarılıysa test başlatılır. 

### Hata Durumu

Sistem:

"Kamera erişimi verilmeden teste başlanamaz."

mesajını gösterir.

---

## **Soruları Cevaplama**

1.  Sistem ilk soruyu açar. 
2.  Aday cevabını girer. 
3.  Sistem cevabı otomatik kaydeder. 
4.  Aday "Sonraki Soru" butonuna basar. 
5.  Sistem sonraki soruyu açar. 
6.  Süre dolana kadar süreç devam eder. 

---

## **Otomatik Kayıt**

1.  Aday cevap yazmaya başlar. 
2.  Sistem belirli aralıklarla cevapları kaydeder. 
3.  Başarılı kayıt sonrası: 

"Cevabınız kaydedildi."

mesajı görüntülenir.

---

## **Sekme Değişikliği Tespiti**

1.  Aday farklı sekmeye geçer. 
2.  Sistem sekme değişikliğini tespit eder. 
3.  Sistem olay kaydı oluşturur. 
4.  Sistem kullanıcıyı uyarır. 

Örnek:

"Lütfen test ekranına geri dönünüz."

5.  Kurum politikası gerektiriyorsa sistem testi sonlandırabilir. 

---

## **İnternet Bağlantısı Kesilmesi**

1.  Sistem bağlantı kaybını tespit eder. 
2.  Sistem otomatik kayıt işlemini durdurur. 
3.  Aday tekrar bağlandığında cevaplar senkronize edilir. 

---

## **Testi Gönderme**

1.  Aday "Testi Gönder" butonuna basar. 
2.  Sistem cevapları doğrular. 
3.  Sistem eksik soruları kontrol eder. 
4.  Sistem onay ekranı gösterir. 

```
3 soruyu boş bıraktınız.
Testi göndermek istediğinize emin misiniz?
```

5.  Aday işlemi onaylar. 
6.  Sistem cevapları kaydeder. 
7.  Test tamamlanır. 

---

# 5. Notlar

*  Teknik test bağlantıları tek kullanımlık olabilir. 
*  Test başladıktan sonra süre durdurulamaz. 
*  Sistem belirli aralıklarla otomatik kayıt yapmalıdır. 
*  Kod sorularında otomatik değerlendirme yapılabilir. 
*  Ses ve video cevapları AI tarafından analiz edilebilir. 
*  Test süresi dolduğunda sistem cevapları otomatik gönderir. 
*  Kamera erişimi zorunlu olan testlerde izin verilmeden test başlatılamaz. 
*  Sekme değişikliği kayıtları değerlendirme ekranında görüntülenebilir. 
*  Tam ekran zorunluluğu kurum bazlı olarak aktif edilebilir. 
*  Mobil cihaz desteği kurum ayarlarına göre kapatılabilir. 
*  Cevaplar cihaz üzerinde geçici olarak cache'lenebilir. 
*  Test sırasında ekran görüntüsü alma girişimleri loglanabilir. 

---

# 6. Sorular

*  Aday tarayıcıyı kapatırsa belirli süre içerisinde tekrar giriş yapabilir. 
*  Aynı test bağlantısı birden fazla cihazda kullanılabilir mi? 
*  Otomatik kayıt sıklığı kaç saniye olmalıdır? 
*  Kod soruları otomatik çalıştırılıp test edilecek mi? 
*  Kamera kayıtları saklanacak mı yoksa yalnızca anlık analiz mi yapılacak? 
*  Sekme değişikliği için kaç uyarı hakkı verilecek? 
*  İnternet kesintisi durumunda maksimum geri dönüş süresi ne olacak? 
*  Test sırasında ekran paylaşımı veya ikinci monitör kullanımı tespit edilmeye çalışılacak mı? 
*  Mobil cihazlardan test çözülmesine izin verilecek mi? 
*  AI değerlendirmesi aday sonucuna doğrudan etki edecek mi yoksa yalnızca öneri niteliğinde mi olacak?
