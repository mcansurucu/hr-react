# 11. Sözleşmeler

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/213024769/11.+S+zle+meler
> Son güncelleme: Haz 11, 2026
> Page ID: 213024769

---

**1. Genel Bakış**

Bu modül, adaylara mülakat sürecinden önce gösterilmesi gereken yasal, bilgilendirme ve rıza metinlerinin merkezi olarak yönetildiği yapıdır.

Amaç; tenant'ın kendi hukuki süreçlerine uygun belgeleri sisteme yükleyebilmesi, bu belgelerin versiyonlarının takip edilmesi ve adaylardan elektronik onay alınabilmesidir. Sistem, adayın mülakat sürecine başlamadan önce gerekli belgeleri görüntülemesini ve onaylamasını sağlar.

Bu yapı bir workflow yönetimi değildir. Belge gösterim zamanları ve gösterim kuralları sistem tarafından yönetilir. İlk versiyonda tüm belgeler mülakat öncesinde adaylara gösterilir ve adayın onayı alınır. Onay kayıtları hukuki ve operasyonel amaçlarla saklanır.

Yapı tenant bazlı çalışır. Her tenant kendi belge setini oluşturabilir, düzenleyebilir ve versiyonlarını yönetebilir.

**2. Sayfada Neler Var**

**2.1 Belge Listesi**

Sistemde tanımlı tüm belgelerin listelendiği ana tablodur.

Alanlar:

* Belge Adı
* Belge Tipi
* Aktif Versiyon
* Durum (Aktif / Pasif)
* Son Güncelleme Tarihi
* Son Güncelleyen Kullanıcı

Aksiyonlar:

* Düzenle
* Versiyon Geçmişi
* Pasife Al
* Aktifleştir

**2.2 Belge Tipleri**

Sistem başlangıçta aşağıdaki standart belge tipleri ile gelir:

* Açık Rıza Metni
* KVKK Aydınlatma Metni
* Gizlilik Politikası
* Sesli Mülakat Onayı
* Video Mülakat Onayı
* Sınav Onayı
* Üyelik Sözleşmesi

Tenant ihtiyaçlarına göre yeni belge tipleri oluşturulabilir.

**2.3 Belge Detay Ekranı**

Belge içeriklerinin yönetildiği ekrandır.

Alanlar:

* Belge Adı
* Belge Tipi
* Belge İçeriği (Rich Text / HTML Editör)
* Aktiflik Durumu
* Aktif Versiyon Bilgisi

Aksiyonlar:

* Kaydet
* Yeni Versiyon Oluştur
* Önizleme
* Pasife Al

**2.4 Versiyon Yönetimi**

Her belge için tüm geçmiş versiyonların tutulduğu alandır.

Tablo Alanları:

* Versiyon Numarası
* Oluşturulma Tarihi
* Oluşturan Kullanıcı
* Aktiflik Durumu

Aksiyonlar:

* Görüntüle
* Aktif Yap

Kurallar:

* Versiyon numarası sistem tarafından otomatik oluşturulur.
* Aynı belge için yalnızca bir aktif versiyon bulunabilir.
* Geçmiş versiyonlar silinemez.
* Geçmiş versiyonlar değiştirilemez (immutable).

 

**2.5 Belge Önizleme**

Belgenin aday ekranında nasıl görüneceğinin görüntülendiği alandır.

Kullanıcı:

* Belgeyi aday görünümünde inceleyebilir.
* İçeriğin son halini kontrol edebilir.

 

**2.6 Aday Onay Kayıtları**

Adayların hangi belgeyi hangi tarihte onayladığının izlendiği alandır.

Alanlar:

* Aday Adı
* Belge Adı
* Belge Versiyonu
* Onay Tarihi
* IP Adresi
* Onay Durumu

Amaç:

* Hukuki kanıt oluşturmak
* Audit süreçlerini desteklemek
* Geçmiş onay kayıtlarını saklamak

**2.7 Belge Kullanım Alanı**

Her belgenin aday yolculuğunun hangi aşamasında gösterileceği tanımlanabilmelidir.

Amaç, her belgeyi tüm adaylara göstermek yerine doğru zamanda göstermektir.

**Alanlar**

* Kullanım Alanı
* Gösterim Zamanı
* Aktif/Pasif

**Kullanım Alanı Seçenekleri**

* Başvuru Öncesi
* Başvuru Tamamlama Aşaması
* Mülakat Öncesi
* Video Mülakat Öncesi
* Teknik Sınav Öncesi
* Teklif Süreci Öncesi
* İşe Giriş Evrak Süreci Öncesi

**Kurallar**

* Bir belge birden fazla kullanım alanında kullanılabilir.
* Aynı aşamada birden fazla belge gösterilebilir.
* Sistem yalnızca ilgili aşama için aktif tanımlanmış belgeleri adaya gösterir.
* Kullanım alanı değişiklikleri audit log'a kaydedilir.

**2.8 Zorunlu / Opsiyonel Belge Yönetimi**

Her belgenin aday tarafından onaylanmasının zorunlu olup olmadığı tanımlanabilmelidir.

**Alanlar**

* Belge Zorunluluğu

    * Zorunlu
    * Opsiyonel
    

**Kurallar**

**Zorunlu Belge**

* Aday belgeyi onaylamadan ilgili sürece devam edemez.
* Sistem "Devam Et" aksiyonunu engeller.

Örnek:

* KVKK Metni
* Açık Rıza Metni

**Opsiyonel Belge**

* Aday belgeyi okumadan veya onaylamadan sürece devam edebilir.
* Bilgilendirme amacı taşır.

Örnek:

* Kariyer Topluluğu Üyelik Daveti
* Gelecekteki Pozisyonlar İçin Veri Saklama İzni

**2.9 Consent Log (Onay Kayıtları)**

Adayların verdiği tüm onaylar hukuki ve denetim amaçlı saklanmalıdır.

Bu ekran yalnızca belge bazlı değil, aday bazlı sorgulamayı da desteklemelidir.

**Alanlar**

* Aday Adı
* Başvuru Numarası
* Belge Adı
* Belge Tipi
* Belge Versiyonu
* Onay Durumu
* Onay Tarihi
* IP Adresi
* Tarayıcı Bilgisi
* Dil Bilgisi
* Oluşturulma Tarihi

**Filtreler**

* Aday
* Belge Adı
* Belge Tipi
* Belge Versiyonu
* Tarih Aralığı
* Onay Durumu

**Aksiyonlar**

* Detay Görüntüle
* PDF Olarak İndir
* Excel'e Aktar

**Amaç**

* Hukuki kanıt oluşturmak
* Audit süreçlerini desteklemek
* Geçmiş onayların izlenebilirliğini sağlamak

**2.10 Çok Dilli Belge Desteği**

Uluslararası işe alım yapan firmalar için aynı belgenin farklı dil versiyonları yönetilebilmelidir.

**Alanlar**

* Varsayılan Dil
* Desteklenen Diller
* Dil Bazlı İçerik

**Örnek**

KVKK Belgesi

* Türkçe
* İngilizce
* Almanca

**Kurallar**

* Her dil kendi içerik versiyonunu tutar.
* Aday sistem diline göre ilgili belgeyi görür.
* İlgili dil bulunamazsa varsayılan dil gösterilir.
* Onay kayıtlarında hangi dilin onaylandığı saklanır.

**Faydaları**

* Global işe alım süreçlerini destekler.
* Tek belge altında merkezi yönetim sağlar.
* Çeviri karmaşasını azaltır.

**2.11 Hazır Belge Şablonları**

Tenant'ların her belgeyi sıfırdan oluşturmasını engellemek amacıyla sistem hazır şablonlarla gelebilir.

**Sistem Şablonları**

* KVKK Aydınlatma Metni
* Açık Rıza Metni
* Gizlilik Politikası
* Video Mülakat Onayı
* Ses Kaydı Onayı
* Kamera Kullanım Onayı
* Teknik Sınav Onayı
* Veri Saklama İzni

**Aksiyonlar**

* Şablondan Oluştur
* Önizleme
* Kopyala
* Tenant'a Aktar

**Kurallar**

* Şablon sisteme ait referans içeriktir.
* Tenant kendi kopyasını oluşturduktan sonra serbestçe düzenleyebilir.
* Sistem şablonları tenant tarafından değiştirilemez.

**Faydaları**

* Kurulum süresini kısaltır.
* Hukuki içeriklerin standartlaşmasını sağlar.
* Yeni müşterilerin sisteme geçişini kolaylaştırır.

 

3. **Kullanıcı Hikayeleri**

* Bir İK Yöneticisi olarak, adaylara gösterilecek yasal metinleri yönetmek istiyorum, çünkü şirketimin hukuki süreçlerine uygun içerikler kullanmak istiyorum.
* Bir İK Uzmanı olarak, belge içeriklerini güncellemek istiyorum, çünkü mevzuat değişikliklerine hızlı uyum sağlamam gerekiyor.
* Bir Sistem Yöneticisi olarak, hangi versiyonun aktif olduğunu belirlemek istiyorum, çünkü adaylara gösterilen içeriği kontrol etmek istiyorum.
* Bir Denetçi olarak, geçmiş belge versiyonlarını görüntülemek istiyorum, çünkü hukuki uyumluluk denetimlerinde geçmiş kayıtları incelemem gerekiyor.
* Bir İK Yöneticisi olarak, adayın hangi belgeyi hangi tarihte onayladığını görmek istiyorum, çünkü gerektiğinde hukuki kanıt sunabilmem gerekiyor.
* Bir İK yöneticisi olarak, her belgenin aday sürecinin hangi aşamasında gösterileceğini tanımlamak istiyorum, böylece adaylara yalnızca ilgili aşamada gerekli belgeleri gösterebilirim.
* Bir İK yöneticisi olarak, her belgenin zorunlu veya opsiyonel olduğunu tanımlamak istiyorum, böylece adayların süreçten devam etme koşullarını kontrol edebilirim.
* Bir sistem yöneticisi olarak, adayların tüm belge onaylarını detaylı şekilde görüntülemek ve indirebilmek istiyorum,böylece hukuki ve audit süreçlerini yönetebilirim.
* Global işe alım yapan bir İK yöneticisi olarak, belgeleri farklı dillerde yönetmek istiyorum,böylece adaylar kendi dilinde doğru içerik görebilir.
* Bir tenant yöneticisi olarak, hazır sistem şablonlarını kullanarak hızlıca belge oluşturmak istiyorum, böylece kurulum süresini azaltabilirim.

 

4. **Kullanıcı Akışları**

**Yeni Belge Oluşturma**

1. Kullanıcı "Yeni Belge Oluştur" butonuna tıklar.
2. Sistem belge oluşturma ekranını açar.
3. Kullanıcı belge adı, belge tipi ve içeriği girer.
4. "Kaydet" butonuna basar.
5. Sistem otomatik olarak ilk versiyonu (v1) oluşturur.
6. Belge liste ekranında görüntülenir.

 

**Belge Güncelleme ve Yeni Versiyon Oluşturma**

1. Kullanıcı belge detay ekranını açar.
2. İçerikte değişiklik yapar.
3. "Kaydet" butonuna basar.
4. Sistem yeni versiyon oluşturulacağını bildirir.
5. Kullanıcı işlemi onaylar.
6. Sistem yeni versiyonu oluşturur.
7. Önceki versiyonlar korunur.

Sistem mesajı:

"Yeni belge versiyonu oluşturuldu."

 

**Aktif Versiyon Değiştirme**

1. Kullanıcı "Versiyon Geçmişi" ekranını açar.
2. İlgili versiyonu seçer.
3. "Aktif Yap" aksiyonuna tıklar.
4. Sistem onay ekranı gösterir.
5. Kullanıcı işlemi onaylar.
6. Seçilen versiyon aktif hale gelir.

Sistem mesajı:

"Belgenin aktif versiyonu güncellendi."

 

**Adayın Belgeyi Onaylaması**

1. Aday mülakat sürecine başlar.
2. Sistem tenant tarafından aktif edilen belgeleri görüntüler.
3. Aday belge içeriklerini okur.
4. Onay kutularını işaretler.
5. "Devam Et" butonuna basar.
6. Sistem onay kaydını oluşturur.
7. Aday mülakat sürecine devam eder.

 

**Geçmiş Versiyon Görüntüleme**

1. Kullanıcı belge detayına girer.
2. "Versiyon Geçmişi" sekmesini açar.
3. Sistem tüm versiyonları listeler.
4. Kullanıcı bir versiyona tıklar.
5. Sistem ilgili versiyonu salt okunur olarak gösterir.

 

5. **Notlar**

* Sistem tenant bazlı çalışır.
* Belge içerikleri tenant tarafından yönetilir.
* Belge gösterim zamanları sistem tarafından belirlenir.
* İlk sürümde tüm aktif belgeler mülakat öncesinde gösterilir.
* Belge onayı verilmeden aday mülakat sürecine devam edemez.
* Belge reddi durumunda aday süreçten çıkarılabilir veya başvuru tamamlanamayabilir.
* Versiyon numaraları sistem tarafından otomatik üretilir.
* Geçmiş versiyonlar silinemez.
* Geçmiş versiyonlar değiştirilemez.
* Aynı belge için yalnızca bir aktif versiyon bulunabilir.
* Aday onay kayıtları audit ve hukuki gereklilikler kapsamında saklanır.
* Onay kayıtlarında belge versiyonu mutlaka tutulmalıdır.
* Belge önizleme ekranı aday deneyiminin doğrulanması için kullanılacaktır.
* İş sözleşmeleri bu modül kapsamında değildir. Bu yapı yalnızca aday onay ve bilgilendirme belgelerini kapsar.
* Zorunlu belgeler → “Devam Et” bloklanır.
* Opsiyonel belgeler → sadece bilgilendirme amaçlı.
*  Zorunlu belgeler workflow gate olarak çalışır.
* Belge bazlı validation süreci gerekir (client + server side).
*  Belge reddi varsa süreç nasıl ilerleyecek net olmalı.
* Belge içerikleri yalnızca editör üzerinden mi yönetilmelidir

6. **Sorular**

* Tenant'lar yeni belge tipleri oluşturabilecek mi, yoksa sadece sistemde tanımlı tipler mi kullanılacak? ilk etapta tanımlı tipler kullanılabilir.
* Belge onay kayıtları ne kadar süre saklanmalıdır? süresiz
* Aday aynı belgeyi tekrar onaylamak zorunda kalmalı mı, yoksa yalnızca yeni versiyon yayınlandığında mı yeniden onay alınmalıdır? Eski versiyonu onaylamış olan adaylar yeni versiyonu onaylasın mı sorusunu yanıtlayacak bir alanın olması gerekir.
* Aday zorunlu belgeyi reddederse süreç tamamen mi kapanır yoksa beklemeye mi alınır? Süreç durdurulmalıdır. 
