# 6.1. İlan Oluşturma

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/223707141/6.1.+lan+Olu+turma
> Son güncelleme: Haz 11, 2026
> Page ID: 223707141

---

1. **Genel Bakış**

İlan Oluşturma Ekranı, tenant bazlı işe alım süreçlerinde ilan oluşturma ve yönetme işlemlerinin yürütüldüğü ana ekrandır. Mevcut sistemde ilan oluşturma işlemi popup üzerinden gerçekleştirilmektedir; ancak bu yapı, başlık, açıklama, gerekli nitelikler, yetkili kişiler ve mülakat ayarları gibi çok adımlı ve kapsamlı bir süreci tek bir alan içine sıkıştırdığı için kullanıcı deneyimini zorlaştırmakta ve hata yapma olasılığını artırmaktadır.

Bu nedenle önerilen yaklaşım, ilan oluşturma ve düzenleme sürecinin ayrı bir sayfa olarak ele alınmasıdır. Böylece kullanıcılar daha geniş, adım adım ilerleyebilen ve yönetilebilir bir arayüz üzerinden ilanlarını oluşturabilir ve güncelleyebilir. Ayrıca ilan detay ekranında kullanıcıya “Güncelle”, “Kapat”, “Kopyala” , “Arşivle”, “Aktifleştir” ve ”Pasife Al” gibi temel yönetim aksiyonları sunulmalıdır.

İlan oluşturma süreci kritik ve zaman alan bir işlem olduğu için veri kaybı önemli bir risk olarak değerlendirilmelidir. Bu riskin önüne geçmek amacıyla sistem, kullanıcı herhangi bir manuel kayıt aksiyonu almadan arka planda otomatik olarak (auto-save) ilanı “Taslak” durumunda kaydetmelidir. Kullanıcı sayfayı yenilese veya oturumunu kapatsa dahi çalışmasına kaldığı yerden devam edebilmelidir.

İlanın yaşam döngüsü içerisinde ayrıca manuel taslak kaydı da desteklenmelidir. “Taslak Olarak Kaydet” butonu ile ilan taslak durumuna alınarak Taslak İlanlar alanında listelenmelidir.

Yayınlama süreci ise “Yayınla” butonu ile başlatılır. İlan daha önce yayınlanmışsa bu buton “Güncelle” olarak davranır ve aynı işlevi korur. Güncelleme işlemi sonrasında kullanıcıya “İlan Güncellendi”, ilk yayınlama sonrası ise “İlan Yayınlandı” bildirimi gösterilir.

Ayrıca ilanların yayınlanmadan önce doğruluğunu kontrol etmek amacıyla “İlan Önizleme” butonu eklenmelidir. Bu buton, ilanı aday görünümünde görüntüleyerek yayın öncesi kontrol imkânı sağlar.

2. **Sayfada Neler Var**

**Aksiyon Butonları**

İlan detay ekranında yer alır:

* Taslak Olarak Kaydet
* Onaya Gönder(Onay mekanizması aktifse) / Yayınla
* Güncelle (yayın sonrası)(Onay mekanizmasına tabi olabilir)
* Önizleme
* Kopyala
* İlan Durumu Değiştirme Butonu(Yayınla,Kapalı,Arşivlendi,Duraklatıldı)

**İlan Durum ve Onay Yapısı**

**İlan Durumu**

* Taslak (Draft)
* Onay Bekliyor (Pending Review)
* Yayında (Published)
* Kapalı (Closed)
* Duraklatıldı (Paused)
* Reddedildi (Rejected)
* Arşivlendi (Archived)

Onay ve ilan durumu birbirine bağlı çalışır; onay süreci aktif olan tenantlarda ilan önce onaya düşer ardından yayın tarihine göre otomatik olarak yayınlanır.

**Durum Değişikliği Süreci**

İlan durumları değiştirilirken sistem kullanıcıya bir popup gösterir.

Popup içerisinde durum değiştirme nedenleri listelenir:

* İşe alım tamamlandı
* Pozisyonun bütçesi
* İşe alım durduruldu
* Pozisyon ihtiyacı ortadan kalktı
* Organizasyonel Değişiklik
* Yanlış / hatalı ilan açıldı
* Diğer

Metin alanı açılır. Kullanıcı açıklama girmek zorundadır.Bu bilgi ilan geçmişine (history/log) kaydedilir. (Değişikliği yapan kullanıcı, Tarih/Saat, Gerekçe, Değiştirilen Statu,Onay mekanizması olması durumunda onaylayan kullanıcı)

**Otomatik Kaydetme (Auto-save)**

* Sistem ilanı otomatik olarak taslak olarak kaydeder.
* Kullanıcı manuel kaydetme yapmak zorunda değildir.
* Sayfa kapanması veya yenilenmesi durumunda veri kaybı olmaz.

3. **Kullanıcı Hikayeleri**

* Bir İK Uzmanı olarak ilanı ayrı bir sayfada oluşturmak istiyorum, çünkü popup ekranlar içerik açısından yetersiz kalıyor ve hata yapma riskini artırıyor.
* Bir İK Uzmanı olarak ilanımı sistemin otomatik kaydetmesini istiyorum, çünkü veri kaybetmek istemiyorum.
* Bir İK Yöneticisi olarak durum değişikliği nedenlerini görmek istiyorum, çünkü işe alım süreçlerini analiz etmek istiyorum.
* Bir İK Yöneticisi olarak ilanı yayınlamadan önce önizlemek istiyorum, çünkü içeriği kontrol etmek istiyorum.
* Bir İK Uzmanı olarak ilanı onaya göndermek istiyorum, çünkü yayın süreci kurumsal kontrol gerektiriyor.
* Bir Departman Yöneticisi olarak sadece kendi ilanlarımdan sorumlu olmak istiyorum, çünkü diğer ilanlarla ilgilenmiyorum.

4. **Kullanıcı Akışları**

**İlan Oluşturma**

1. Kullanıcı “İlan Oluştur” ekranına girer.
2. Sistem boş ilan formunu açar.
3. Çoğaltma özelliği eklenecektir.
4. Kullanıcı ilan bilgilerini girer.
5. Sistem arka planda otomatik taslak kaydı yapar.
6. Kullanıcı “Taslak Olarak Kaydet” veya “Onaya Gönder / Yayınla” seçer.
7. Sistem ilanı ilgili statüye alır.

**İlan Yayınlama (Onaylı / Direkt)**

1. Kullanıcı ilanı tamamlar.
2. “Onaya Gönder” veya “Yayınla” butonuna tıklar.
3. Sistem kontrol eder:

    * Onay mekanizması aktif mi?
    
4. Onay varsa:

    * İlan “Onay Bekliyor” durumuna geçer.
    
5. Onay yoksa:

    * İlan direkt “Yayında” olur.
    
6. Kullanıcıya “İlan Yayınlandı” bildirimi gösterilir.

**İlan Güncelleme**

1. Kullanıcı yayınlanmış ilana girer.
2. Düzenleme yapar.
3. “Güncelle” butonuna tıklar. Onay mekanizması?
4. Sistem değişiklikleri kaydeder.
5. “İlan Güncellendi” bildirimi gösterilir.

**İlan Önizleme**

1. Kullanıcı “Önizleme” butonuna tıklar.
2. Sistem ilanı aday görünümünde açar.
3. Kullanıcı ilanı görüntüler.

**İlanı Durum Değişikliği**

1. Kullanıcı İlan Durumu aksiyonunu seçer.
2. Sistem kullanıcıdan sebep belirtmesini ister.
3. Kullanıcı seçenek işaretler ve açıklama yazarak onaylar.
4. İlan durumu değiştirilir.
5. **Notlar**

* İlan oluşturma popup yerine full-page yapıdadır.
* Auto-save mekanizması veri kaybını önlemek için zorunlu davranıştır.
* Onay mekanizması tenant bazlı aktif/pasif çalışır.
* İlan Durumu değişikliği süreçlerinde açıklama zorunludur.
* Tüm değişiklikler audit log olarak saklanmalıdır.
* Onay reddedildiğinde ilan otomatik taslağa döner.
* Auto-save event-based çalışmalıdır.
