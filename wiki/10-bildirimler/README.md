# 10. Bildirimler

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/212992001/10.+Bildirimler
> Son güncelleme: May 20, 2026
> Page ID: 212992001

---

## Bildirimler

### 1. Genel Bakış

Bildirimler, sistemde gerçekleşen önemli olayların kullanıcıya zamanında iletilmesini sağlayan merkezi bilgilendirme yapısıdır. ATS gibi süreç odaklı uygulamalarda kullanıcıların her sayfayı manuel kontrol etmesi beklenmemelidir; sistem, aksiyon gerektiren durumlarda kullanıcıyı bilgilendirmelidir.

Mevcut yapıda merkezi bir bildirim sayfası veya bildirim paneli bulunmamaktadır. Kullanıcı; “yeni başvuru geldi”, “mülakat yaklaşıyor”, “sözleşme imza bekliyor” veya “onay bekleyen ilan var” gibi olayları tek bir alandan takip edememektedir. Bu durum kritik aksiyonların gözden kaçmasına, süreçlerin gecikmesine ve kullanıcıların sistemi sürekli manuel kontrol etmek zorunda kalmasına neden olur.

Bildirimler kullanıcıya aittir ve kullanıcının rolüne, yetkisine, sorumlu olduğu ilanlara veya dahil olduğu süreçlere göre gösterilmelidir. Bildirimler; başvurular, mülakatlar, sözleşmeler, ilan onayları ve sistem aksiyonları gibi farklı modüllerle ilişkilidir.

### 2. Sayfada Neler Var

#### Header Bildirim İkonu

Kullanıcının sistemin herhangi bir yerindeyken bildirimlere hızlı erişmesini sağlar. Header alanında yer alan bildirim ikonu üzerinden bildirim paneli açılmalıdır.

Okunmamış bildirim varsa ikon üzerinde badge ile sayı gösterilmelidir. Örneğin kullanıcıya ait 5 okunmamış bildirim varsa ikon üzerinde “5” bilgisi yer almalıdır.

#### Bildirim Paneli

Bildirim ikonuna tıklandığında açılan merkezi paneldir. Kullanıcı en güncel bildirimleri bu panel üzerinden görüntüler.

Panelde yer alabilecek bilgiler:

* Bildirim başlığı
* Bildirim açıklaması
* Bildirim tipi
* Oluşma zamanı
* Okundu / okunmadı durumu
* İlgili aksiyon bağlantısı
* Bildirimi okundu işaretleme aksiyonu

#### Bildirim Tipleri

Bildirimlerin hangi süreçle ilişkili olduğunu gösterir. Kullanıcı, bildirimleri tipe göre ayırarak önceliklendirebilir.

Bildirim tipleri:

* Başvurular
* Mülakatlar
* Sözleşmeler
* Onaylar
* Sistem bildirimleri

#### Okunmamış Bildirimler

Henüz kullanıcı tarafından görülmemiş veya okundu olarak işaretlenmemiş bildirimlerdir. Panelde okunmamış bildirimler görsel olarak öne çıkarılmalıdır.

Okunmamış bildirimler için badge sayısı gösterilmeli ve kullanıcı isterse bildirimleri tek tek veya topluca okundu olarak işaretleyebilmelidir.

#### Bildirim Filtreleri

Kullanıcının bildirimleri belirli kriterlere göre daraltmasını sağlar.

Filtrelenebilir alanlar:

* Bildirim tipi
* Okundu / okunmadı durumu
* Tarih aralığı
* İlgili modül
* Öncelik seviyesi

#### İlgili Sayfaya Yönlendirme

Her bildirim, kullanıcıyı ilgili detay sayfasına yönlendirmelidir. Örneğin “Ayşe Yılmaz başvurdu” bildirimi, kullanıcıyı doğrudan ilgili başvuru detayına götürmelidir.

Yönlendirme yapılabilecek sayfalar:

* Başvuru detayı
* Aday detayı
* Mülakat detayı
* Sözleşme detayı
* İlan onay ekranı

#### Toplu Okundu İşaretleme

Kullanıcının birden fazla bildirimi tek işlemle okundu olarak işaretlemesini sağlar. Yoğun bildirim alan kullanıcılar için operasyonel kolaylık sağlar.

#### Bildirim Tercihleri

Kullanıcının hangi bildirimleri hangi kanaldan almak istediğini yönetmesini sağlar. Bu ayarlar kullanıcı profili altında yer almalıdır.

Bildirim kanalları:

* In-app bildirim
* E-posta bildirimi
* Push bildirim

In-app bildirimler zorunlu temel kanal olarak ele alınmalıdır. E-posta ve push bildirimleri kullanıcı tercihine bağlı olmalıdır.

### 3. Kullanıcı Hikayeleri

* Bir **İK uzmanı** olarak, yeni başvurular hakkında bildirim almak istiyorum, çünkü sorumlu olduğum ilanlara gelen adayları zamanında değerlendirmek istiyorum.
* Bir **İK uzmanı** olarak, yaklaşan mülakatları bildirim olarak görmek istiyorum, çünkü mülakat saatlerini kaçırmadan hazırlık yapmak istiyorum.
* Bir **İK yöneticisi** olarak, onay bekleyen ilanları bildirimler üzerinden takip etmek istiyorum, çünkü süreçlerin beklemede kalmasını önlemek istiyorum.
* Bir **İK kullanıcısı** olarak, bildirimlere tıkladığımda ilgili sayfaya yönlendirilmek istiyorum, çünkü aksiyon almam gereken ekrana hızlıca ulaşmak istiyorum.
* Bir **kullanıcı** olarak, hangi bildirimleri e-posta veya push olarak almak istediğimi yönetmek istiyorum, çünkü bildirim yoğunluğunu kendi çalışma biçimime göre ayarlamak istiyorum.

### 4. Kullanıcı Akışları

**Bildirim panelini açma**

1. Kullanıcı sisteme giriş yapar.
2. Kullanıcı header alanındaki “Bildirimler” ikonunu görür.
3. Okunmamış bildirim varsa ikon üzerinde badge ile sayı gösterilir.
4. Kullanıcı “Bildirimler” ikonuna tıklar.
5. Sistem bildirim panelini açar.
6. Kullanıcı en güncel bildirimleri listeler.
7. Bildirim yoksa sistem “Henüz bildiriminiz bulunmamaktadır.” mesajını gösterir.

**Bildirimden ilgili sayfaya gitme**

1. Kullanıcı “Bildirimler” ikonuna tıklar.
2. Sistem bildirim panelini açar.
3. Kullanıcı ilgili bildirimi seçer.
4. Sistem bildirimi okundu olarak işaretler.
5. Sistem kullanıcıyı bildirimin ilişkili olduğu sayfaya yönlendirir.
6. Örneğin “Ayşe Yılmaz yeni başvuru yaptı.” bildirimi seçildiğinde kullanıcı ilgili başvuru detayına gider.
7. İlgili kayıt artık erişilebilir değilse sistem “Bu bildirimle ilişkili kayıt bulunamadı veya erişim yetkiniz bulunmamaktadır.” mesajını gösterir.

**Bildirimleri filtreleme**

1. Kullanıcı bildirim panelini açar.
2. Kullanıcı “Filtrele” aksiyonuna tıklar.
3. Kullanıcı bildirim tipi, okundu durumu veya tarih aralığı seçer.
4. Sistem seçilen kriterlere uygun bildirimleri listeler.
5. Uygun bildirim yoksa sistem “Seçilen kriterlere uygun bildirim bulunamadı.” mesajını gösterir.
6. Kullanıcı “Filtreleri Temizle” aksiyonu ile tüm bildirimleri tekrar görüntüleyebilir.

**Bildirimi okundu olarak işaretleme**

1. Kullanıcı bildirim panelini açar.
2. Kullanıcı okunmamış bir bildirimi görüntüler.
3. Kullanıcı ilgili bildirimin yanındaki “Okundu İşaretle” aksiyonuna tıklar.
4. Sistem bildirimin durumunu okundu olarak günceller.
5. Header’daki okunmamış bildirim sayısı güncellenir.
6. Sistem “Bildirim okundu olarak işaretlendi.” mesajını gösterir.

**Tüm bildirimleri okundu olarak işaretleme**

1. Kullanıcı bildirim panelini açar.
2. Kullanıcı “Tümünü Okundu İşaretle” aksiyonuna tıklar.
3. Sistem kullanıcıdan onay ister.
4. Kullanıcı “Onayla” butonuna basar.
5. Sistem tüm okunmamış bildirimleri okundu olarak günceller.
6. Header’daki badge sayısı kaldırılır.
7. Sistem “Tüm bildirimler okundu olarak işaretlendi.” mesajını gösterir.
8. Okunmamış bildirim yoksa sistem “Okunmamış bildiriminiz bulunmamaktadır.” mesajını gösterir.

**Bildirim tercihlerini yönetme**

1. Kullanıcı profil alanına gider.
2. Kullanıcı “Bildirim Tercihleri” seçeneğine tıklar.
3. Sistem bildirim tipi ve kanal tercihlerini gösterir.
4. Kullanıcı başvuru, mülakat, sözleşme ve onay bildirimleri için kanal tercihlerini düzenler.
5. Kullanıcı e-posta veya push bildirimlerini açıp kapatabilir.
6. Kullanıcı “Kaydet” butonuna basar.
7. Sistem “Bildirim tercihleriniz başarıyla güncellendi.” mesajını gösterir.
8. Zorunlu in-app bildirimler kapatılmak istenirse sistem “Bu bildirim tipi sistem içi bildirim olarak zorunludur.” uyarısını gösterir.

**Yeni başvuru bildirimi alma**

1. Bir aday aktif bir ilana başvuru yapar.
2. Sistem başvurunun ilişkili olduğu ilanı ve sorumlu İK kullanıcısını belirler.
3. Sistem ilgili kullanıcıya “Yeni başvuru alındı.” bildirimi oluşturur.
4. Header bildirim ikonundaki badge sayısı güncellenir.
5. Kullanıcı bildirime tıkladığında ilgili başvuru detayına yönlendirilir.

**Yaklaşan mülakat bildirimi alma**

1. Sistemde planlanmış bir mülakat yaklaşır.
2. Sistem mülakat zamanına göre ilgili kullanıcıya bildirim oluşturur.
3. Kullanıcı “Mülakat yaklaşıyor.” bildirimini görür.
4. Kullanıcı bildirime tıkladığında ilgili mülakat detayına yönlendirilir.
5. Mülakat iptal edilmişse sistem “Bu mülakat iptal edilmiştir.” mesajını gösterebilir.

### 5. Notlar

* **Merkezi bildirim yapısı:** Bildirimler yalnızca ilgili modül içinde değil, header üzerinden erişilen merkezi bir panelde gösterilmelidir.
* **Kritik ihtiyaç:** ATS süreçleri olay temellidir. Yeni başvuru, mülakat planlama, sözleşme imzası ve ilan onayı gibi olaylar zamana duyarlıdır.
* **Bildirim badge’i:** Okunmamış bildirim sayısı header’daki bildirim ikonunda badge olarak gösterilmelidir.
* **İlgili sayfaya yönlendirme:** Her bildirim mümkün olduğunca ilgili kayıt veya detay sayfasına yönlendirmelidir. Bildirim sadece bilgi vermemeli, aksiyon alınacak noktaya hızlı erişim sağlamalıdır.
* **Bildirim gruplama:** Bildirimler tipe göre gruplanabilmelidir. Örneğin başvurular, mülakatlar, sözleşmeler ve onaylar ayrı gruplar olarak yönetilebilir.
* **Okundu bilgisi:** Her bildirim için okundu / okunmadı durumu tutulmalıdır. Kullanıcı bildirimleri tek tek veya topluca okundu olarak işaretleyebilmelidir.
* **Çoklu kanal:** In-app bildirim zorunlu temel kanal olmalıdır. E-posta ve push bildirimleri kullanıcı tercihine bağlı olarak çalışmalıdır.
* **Bildirim tercihleri:** Her kullanıcı hangi bildirim tiplerini hangi kanaldan almak istediğini kendi profilinden yönetebilmelidir.
* **Bildirim gürültüsü:** Kullanıcıya gereksiz sayıda bildirim gönderilmesi bildirim körlüğü yaratabilir. Bu nedenle bildirim tipleri ve öncelikleri dikkatli tanımlanmalıdır.
* **Yetki ve erişim:** Kullanıcı yalnızca erişim yetkisi olan kayıtlarla ilgili bildirim almalıdır. Yetkisi olmayan ilana, adaya veya sözleşmeye ilişkin bildirim gösterilmemelidir.
* **Silinen veya erişilemeyen kayıtlar:** Bir bildirimle ilişkili kayıt silinmiş, arşivlenmiş veya kullanıcının yetkisi dışına çıkmışsa sistem uygun bilgilendirme mesajı göstermelidir.
* **Kapsam dışı:** Bu bölüm bildirim merkezi, bildirim paneli ve bildirim tercihlerini kapsar. Bildirimlerin teknik altyapısı, gerçek zamanlı mimari ve e-posta servis entegrasyonu ayrıca teknik analizde ele alınmalıdır.

### 6. Sorular

* Hangi olaylar bildirim üretmelidir? Yeni başvuru, mülakat yaklaşması, sözleşme imzası, ilan onayı dışında hangi süreçler dahil edilecek?
* Bildirimler gerçek zamanlı mı gösterilecek, yoksa belirli aralıklarla mı yenilenecek?
* Bildirimler ne kadar süre sistemde saklanacak?
* Kullanıcı bildirimleri silebilecek mi, yoksa yalnızca okundu olarak mı işaretleyebilecek?
* Hangi bildirimler zorunlu olacak, hangileri kullanıcı tercihiyle kapatılabilecek?
* E-posta bildirimleri varsayılan olarak açık mı gelecek, yoksa kullanıcı tarafından mı açılacak?
* Push bildirim bu sürümde desteklenecek mi, yoksa sonraki faza mı bırakılacak?
* Bildirimlerde öncelik seviyesi olacak mı? Örneğin kritik, normal, düşük gibi.
* Aynı olay için birden fazla kullanıcıya bildirim gönderilecek mi? Örneğin hem İK uzmanına hem İK yöneticisine bildirim gitmeli mi?
* Kullanıcı bir bildirime tıkladığında ilgili kayda erişim yetkisi yoksa nasıl bir davranış gösterilecek?
* Bildirim panelinde yalnızca son bildirimler mi gösterilecek, yoksa tam geçmiş için ayrı bir “Tüm Bildirimler” sayfası da olacak mı?
* Bildirim tercihleri kullanıcı bazlı mı olacak, yoksa şirket/tenant seviyesinde varsayılan kurallar da tanımlanabilecek mi?
