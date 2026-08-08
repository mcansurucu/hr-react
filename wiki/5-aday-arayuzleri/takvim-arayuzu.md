# Takvim Arayüzü

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/248709121/Takvim+Aray+z
> Son güncelleme: dün 2:33 ÖS
> Page ID: 248709121

---

## 1. Genel Bakış

Bu sayfa, adayın işveren tarafından gönderilen mülakat daveti üzerinden eriştiği ve mülakat tarihini planlayabildiği ekrandır. Aday, işveren tarafından uygun olarak belirlenen zaman aralıklarını görüntüleyebilir ve kendisi için uygun olan mülakat saatini seçerek randevusunu oluşturabilir.

Sayfanın amacı mülakat planlama sürecini aday ve işveren açısından kolaylaştırmak, karşılıklı e-posta trafiğini azaltmak ve uygun zamanın hızlı şekilde belirlenmesini sağlamaktır. Sayfa aynı zamanda adayın mülakat gerçekleştireceği şirket hakkında bilgi alabilmesine olanak tanır.

Bu ekran ilgili mülakat davetine özeldir ve yalnızca davet bağlantısına sahip aday tarafından görüntülenebilir.

---

## 2. Sayfada Neler Var

### Mülakat Takvimi

İşveren tarafından paylaşılmış uygun zaman aralıklarını görüntüler.

Takvim üzerinde:

* Uygun günler
* Uygun saatler
* Seçilen tarih
* Seçilen saat

bilgileri gösterilir.

Aday yalnızca uygun olan zaman aralıklarını seçebilir.

---

### Randevuyu Onayla Butonu

Seçilen mülakat zamanının onaylanmasını sağlar.

Butona tıklandığında sistem seçilen zaman dilimini rezerve eder.

---

### Şirket Bilgilendirme Chatbotu

Adayın şirket hakkında bilgi alabilmesini sağlar.

---

### Mülakat Bilgileri Kartı

Planlanacak mülakata ilişkin temel bilgileri görüntüler.

Gösterilebilecek bilgiler:

* Firma Adı
* Pozisyon Adı
* Mülakat Türü
* Mülakat Süresi
* Daveti Gönderen Kişi
* Mülakat Lokasyonu (varsa)

---

### Bilgilendirme Mesajları

Sistem tarafından gösterilen durum mesajlarıdır.

Örnek:

* "Mülakat randevunuz başarıyla oluşturuldu."
* "Seçtiğiniz zaman aralığı artık müsait değildir."
* "Bu davetin geçerlilik süresi sona ermiştir."

---

## 3. Kullanıcı Hikayeleri

1. Bir aday olarak bana sunulan uygun mülakat zamanlarını görüntülemek istiyorum, çünkü benim için uygun olan zamanı seçmek istiyorum.
2. Bir aday olarak mülakat tarihimi kendim belirlemek istiyorum, çünkü takvimime uygun bir zaman planlamak istiyorum.
3. Bir aday olarak mülakat öncesinde şirket hakkında bilgi almak istiyorum, çünkü görüşmeye hazırlıklı katılmak istiyorum.
4. Bir aday olarak randevu oluşturduğumdan emin olmak istiyorum, çünkü mülakat planlamasının başarıyla tamamlandığını doğrulamak istiyorum.

---

## 4. Kullanıcı Akışları

### Mülakat Davetini Açma

1. Aday e-posta üzerinden gelen mülakat davet bağlantısına tıklar.
2. Sistem davetin geçerliliğini kontrol eder.
3. Sistem mülakat planlama ekranını açar.
4. İşveren tarafından paylaşılmış uygun zaman aralıkları görüntülenir.

#### Hata Durumu: Davet Süresi Dolmuş

1. Aday davet bağlantısını açar.
2. Davetin geçerlilik süresi sona ermiştir.
3. Sistem:  
  "Bu mülakat davetinin süresi dolmuştur."  
  mesajını gösterir.
4. Takvim seçimleri devre dışı bırakılır.

---

### Mülakat Tarihi Seçme

1. Aday takvim üzerinden uygun bir gün seçer.
2. Sistem seçilen güne ait müsait saatleri görüntüler.
3. Aday uygun bir saat seçer.
4. Sistem seçimi geçici olarak işaretler.

---

### Mülakat Randevusunu Onaylama

1. Aday tarih ve saat seçimini tamamlar.
2. Aday "Randevuyu Onayla" butonuna tıklar.
3. Sistem seçilen zaman aralığının halen müsait olup olmadığını kontrol eder.
4. Sistem randevuyu oluşturur.
5. Sistem:  
  "Mülakat randevunuz başarıyla oluşturuldu."  
  mesajını gösterir.
6. Sistem işveren ve adaya bilgilendirme gönderir.

#### Hata Durumu: Zaman Aralığı Dolu

1. Aday uygun görünen bir saat seçer.
2. Aynı zaman dilimi başka bir aday tarafından rezerve edilmiştir.
3. Sistem:
4. "Seçtiğiniz zaman aralığı artık müsait değildir."  
  mesajını gösterir.
5. Sistem adaydan yeni bir zaman seçmesini ister.

---

### Şirket Hakkında Bilgi Alma

1. Aday chatbot alanına soru yazar.
2. Sistem şirket bilgilerini kullanarak yanıt oluşturur.
3. Aday ek sorular sorabilir.
4. Sistem konuşma boyunca ilgili yanıtları sunmaya devam eder.

---

## 5. Notlar

* Sayfa yalnızca geçerli mülakat daveti bağlantısı ile erişilebilir.
* Mülakat zaman aralıkları işveren takviminden oluşturulur.
* Kullanılabilir zaman aralıkları Outlook entegrasyonu üzerinden sağlanabilir.
* Aday yalnızca uygun olarak işaretlenmiş zaman dilimlerini seçebilir.
* Bir zaman dilimi yalnızca bir aday tarafından rezerve edilebilir.
* Randevu oluşturulduktan sonra ilgili zaman aralığı diğer adaylara kapatılır.
* Chatbot yalnızca ilgili şirket bilgileri üzerinden yanıt üretmelidir.
* Davet bağlantılarının belirli bir son kullanım tarihi olabilir.

---

## 6. Sorular

* Mülakat planlandıktan sonra aday randevusunu değiştirebilecek mi?
* Aday mevcut randevusunu iptal edebilecek mi?
* Chatbot yalnızca şirket bilgilerini mi kullanacak yoksa pozisyona özel bilgi de verecek mi?
* Davet bağlantısı tek kullanımlık mı olacak?
* Mülakat oluşturulduktan sonra adayın takvimine davet gönderilecek mi?
* Aynı aday için birden fazla mülakat planlanabilecek mi?
* Mülakat süresi işveren tarafından mı belirlenecek yoksa aday tarafından görülebilecek mi?
