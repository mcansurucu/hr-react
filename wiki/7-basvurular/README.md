# 7. Başvurular

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/212860929/7.+Ba+vurular
> Son güncelleme: Haz 10, 2026
> Page ID: 212860929

---

## Başvurular Sayfası

### 1. Genel Bakış

Bir ATS ürününde **Başvurular** sayfası, işe alım operasyonunun ana çalışma alanlarından biridir. Adaylar sisteme farklı ilanlar üzerinden başvursa da İK ekibinin günlük işi yalnızca ilan bazlı takip yapmak değildir. İK kullanıcıları çoğu zaman tüm başvuruları; aşama, tarih, kaynak, sorumlu kişi, mülakat durumu ve teklif süreci gibi kriterlere göre birlikte yönetmek ister.

Bu nedenle sistemde ana menüden erişilebilen merkezi bir **Başvurular** sayfası bulunmalıdır. Bu sayfa varsayılan olarak tüm başvuruları göstermeli; kullanıcı ihtiyaç duyduğunda ilan filtresiyle belirli bir ilana ait başvuruları görüntüleyebilmelidir. İlan filtresi kaldırıldığında liste yeniden tüm başvuruları göstermelidir.

Başvuru verisi ilana, adaya, başvuru tarihine, başvuru aşamasına, mülakat sonucuna, uyum puanına ve süreç aksiyonlarına bağlıdır. Bu sayfanın temel sorumluluğu İK kullanıcılarına aittir. Yetki modeline göre İK uzmanı yalnızca sorumlu olduğu ilanların başvurularını, İK yöneticisi ise daha geniş kapsamlı başvuru listesini görüntüleyebilmelidir.

### 2. Sayfada Neler Var

#### Başvuran Adaylar Tablosu

İlgili ilana başvuran adayların listelendiği ana tablodur. Kullanıcı bu tablo üzerinden adayları görüntüler, başvuru aşamalarını takip eder, mülakat sonucu ve uyum puanı gibi değerlendirme bilgilerine ulaşır.

Ekranda tabloda şu alanlar yer almaktadır:

* Check box (bu seçenek her satırda olacak, en üstte de hepsini seç işlevi görecek.)
* Ad Soyad
* Telefon
* Başvuru Tarihi 
* Başvurduğu Pozisyon (tüm başvurular listelendiği zaman gözükecek.)
* Başvuru Aşaması (stage status)
* Başvuru Detay Durumu (application status)
* Mülakat Sonucu (final status)
* İlan Uyum Puanı (rating yapılmadıysa boş olacak.)
* İşlemler (CV görüntüleme, hiyerarşik not ekleme yapısı)
* Favori adayın işaretlenebilmesi için yıldız ya da kalp ikonu (yıldızlı başvurular filtrelenebilir olmalı)

Sistem kullanıcısı hangi sütunları tabloda görmek istiyorsa onu seçebilir. Örnek filtreler;

* E-posta
* Lokasyon
* Başvuru Kaynağı
* Son etkileşim tarihi (aday ile ne son ne zaman etkileşim kurulmuş bilgisi)
* Mülakat tarihi
* Not var/yok bilgisi
* CV görüntüleme durumu
* Bekleme süresi (ne kadar zamandır mevcut aşamada bekliyor)

**-İlana gelen yeni başvuru sayısı tabloda yer alır. Örneğin 5 yeni başvuru var şeklinde. Bu 5 yeni başvuruya tıklanıldığında başvuranlar listesinde bu 5 başvuru daha koyu/dikkat çekici şekilde belirtilebilir ya da sadece 5 yeni başvuruyu gösterebilir? İlan detaylı ve merkezi başvurular listesinde olacak.**

\-Yeni başvuru sayısını, kullanıcının ilana girdiği zamanı baz alarak, başvurulara baktığı günden sonra gelen başvurular yeni başvurular şeklinde değerlendirilmeli. (İlan bazlı başvuranlar sayfasında belirtilmeli.İlanlar sayfasında yer almalı))

### Olumsuz başvuruları göster/gizle kontrolü 

Başvuru listesinde varsayılan olarak aktif süreçte olan adaylar gösterilmelidir. Olumsuz durumdaki başvurular, varsayılan listede görünmemelidir.

Bu davranışın temel amacı, İK kullanıcısının aktif olarak işlem yapması gereken adaylara odaklanmasını sağlamaktır. Olumsuz sonuçlandırılmış adaylar operasyonel olarak artık aktif takip gerektirmediği için ana listeyi kalabalıklaştırmamalıdır.

Kullanıcı ihtiyaç duyduğunda bu olumsuz adaylara da erişebilmelidir. Bu nedenle başvuru listesinde **“Olumsuzları Göster”** şeklinde filtre seçeneği yer almalıdır. Kullanıcı bu alanı aktif ettiğinde olumsuz durumdaki başvurular da listeye dahil edilmelidir.

Bu kontrol aşağıdaki şekilde çalışabilir:

* Varsayılan durumda olumsuz başvurular gizlenir.
* Kullanıcı “Olumsuzları Göster” seçeneğini aktif ettiğinde reddedilen / olumsuz başvurular listeye eklenir.
* Kullanıcı tekrar pasif hale getirdiğinde liste yalnızca aktif başvuruları gösterir.
* Filtre aktifken kullanıcıya bunun görünür olması gerekir. Örneğin “Olumsuz başvurular dahil” şeklinde bir filtre etiketi gösterilebilir.
* Olumsuz başvurular listede gösterildiğinde mevcut aktif başvurularla karışmaması için durum kolonu üzerinden net şekilde ayrıştırılmalıdır.

Bu özellik, özellikle çok başvuru alan ilanlarda listenin kullanılabilirliğini artırır. İK personeli günlük çalışmasında aktif adaylara odaklanırken, gerektiğinde geçmişte olumsuz sonuçlandırılmış adayları da inceleyebilir.

### Sayfalama ve Kayıt Görüntüleme Alanı

Tablonun alt bölümünde, başvuru listesinin sayfa sayfa görüntülenmesini sağlayan sayfalama alanı yer almalıdır. Bu alan, özellikle çok sayıda başvuru bulunan durumlarda kullanıcının listeyi daha kontrollü ve anlaşılır şekilde incelemesini sağlar.

Kullanıcı, sayfa başına gösterilecek kayıt sayısını seçebilmeli ve önceki/sonraki sayfalara kolayca geçebilmelidir. Sayfalama alanında yalnızca sayfa numaraları değil, kullanıcının mevcut listede nerede olduğunu gösteren bilgilendirici metinler de yer almalıdır.

Önerilen yapı:

**Sol taraf:**  
“Toplam 248 başvurudan 1–10 arası gösteriliyor” (1-20, 1-50 gibi değiştirebilir.)

\-Direkt olarak gidilmesi gereken sayfayı da girebilmeliyim.

#### Arama Alanı

Kullanıcının aday listesinde hızlı arama yapmasını sağlar. 

Arama yapılabilecek alanlar:

* Ad
* Soyad
* Telefon
* E-posta
* Başvuru ID 

Ek geliştirme olarak arama yapısı Türkçe karakter normalleştirmesini desteklemelidir. Örneğin kullanıcı “Ayse” yazdığında “Ayşe” isimli aday da bulunabilmelidir. 

“Smart Suggestion” desteklenebilir. (tartışılabilir.)

Listeleme ekranında Başvuru ID gösterilecek.

#### Filtreleme Butonu

“Filtrele” butonu, adayların belirli kriterlere göre daraltılmasını sağlamalıdır.

Filtrelenebilir alanlar:

* Başvuru aşaması
* Başvuru tarihi
* Mülakat sonucu
* Uyum puanı aralığı
* Aday kaynağı
* CV İncelenme durumu 
* Son görüşme tarihi
* Atanmış İK uzmanı
* Son işlem tarihi
* Departman bazlı (ilan detayına da yazılmalı.)

Filtreleme yapısı yalnızca tekil filtrelerden oluşmamalı, kullanıcının birden fazla kriteri birlikte kullanmasına izin vermelidir.

Filtrelemeleri temizle bölümleri default olarak olmalı.

#### Toplu İşlemler Alanı

“Toplu İşlemler” butonu bulunmaktadır. Kullanıcı birden fazla adayı seçerek toplu işlem yapabilmelidir.

Toplu işlem örnekleri:

* Başvuru aşaması değiştirme
* Toplu e-posta gönderme
* Adayları dışa aktarma

Toplu işlemler yalnızca seçili adaylar üzerinde uygulanmalıdır. Hiç aday seçilmeden işlem yapılmak istenirse sistem kullanıcıyı uyarmalıdır.

“Toplu işlemler” butonu bir veya birden fazla seçim yapıldığında aktif olmalı.

Liste ve kanban görünümü bu toplu işlemler davranışını desteklemelidir.

Bir tek e-posta gönderme seçeneği olsun, hangi e-postayı göndereceğini detay popup ekranında gösterilsin (red maili, hatırlatma maili vb.).

#### Görünüm Değiştirme Butonları

Mevcut ekranda tablo / liste görünümü gibi görünüm değiştirme ikonları bulunmaktadır. Bu yapı, kullanıcının adayları farklı görünüm tipleriyle incelemesini sağlayabilir.

Desteklenebilecek görünüm tipleri:

* Liste görünümü
* Kanban görünümü

Bu özellik özellikle yoğun başvuru listelerinde kullanıcı tercihine göre daha verimli çalışma imkânı sunabilir.

#### Başvuru Aşaması Alanı

Tabloda her aday için “Başvuru Aşaması” alanı bulunmaktadır. Bu sütun, adayın süreçte hangi aşamada olduğunu gösterir. İK uzmanı ya da yetkili kişiler bu aşamayı değiştirebilir. 

Aday tüm aşamaları tamamlamak zorunda değildir, istediğimiz adayları istediğimiz aşamaya getirebiliriz, mülakat sıralamasını takip etmek zorunda değildir. 

Başvuru aşaması örnekleri: (fotoğraftaki aşamalar yazılacak.)

* Başvuru alındı
* Telefon mülakatı
* Online Mülakat
* Yüz Yüze Mülakat
* Teknik Test
* Referans Araştırması
* Online Randevu
* İş Teklifi (iş teklifi süreci sabittir, tüm başvuru aşamalarında default olarak gelecektir.)(pop-up olacak.)

Bu alan üzerinden aşama değişikliği yapılacaksa sistem değişiklik sonrası kullanıcıya başarı mesajı göstermelidir.

Sistemde başvuru aşaması olarak; telefon mülakatı, online mülakat, yüz yüze mülakat, teknik test, referans araştırması, online randevu, iş teklifi default olarak gelecektir. 

#### Mülakat Sonucu Alanı Pop-Up

Mülakat Sonucu Pop-up’ı, adayın başvuru sürecindeki herhangi bir mülakat aşamasına ait sonucun girildiği, sonuç kodunun seçildiği ve değerlendirme notunun eklendiği alandır. Bu pop-up, başvurular tablosundaki “Mülakat Sonucu” alanından veya başvuru detay sayfasındaki ilgili mülakat aşamasından açılabilir.

Bu yapı tüm mülakat aşamaları için geçerli olmalıdır. Telefon mülakatı, online İK mülakatı, yönetici görüşmesi, yüz yüze görüşme, teknik mülakat veya final görüşmesi fark etmeksizin kullanıcı aynı mantıkla sonuç girişi yapabilmelidir. Böylece farklı mülakat aşamalarında ortak, tutarlı ve raporlanabilir bir sonuç yapısı oluşur.

Pop-up içinde bulunması gereken temel alanlar;

* Adayın adı-soyadı
* İlgili Pozisyonu
* Başvuru Aşaması
* Mülakat Sonucu
* Mülakat Sonuç Kodu
* Mülakat Not Alanı

Mülakat aşaması değiştirilmek istendiğinde açılan pop-up’ta default olarak adayın en son aşaması seçili gelecek ama sistemin, kullanıcı isterse geçmiş mülakat aşamasının notlarını girmesine de olanak tanıyacak (dropdown şeklinde adayın bu zamana kadar girmiş olduğu mülakat aşamaları listelenecek, hangi aşamanın notunu girmek istiyorsa kullanıcı, o aşamayı seçebilecek.). 

Mülakat sonuçları sistemde varsayılan olarak gelmelidir. Mülakat sonuç kodları ise **Sistem Ayarları → Tanımlamalar** ekranından tanımlanmalı ve bu pop-up ile ilişkili çalışmalıdır. Böylece şirketler kendi süreçlerine uygun sonuç kodları tanımlayabilir ve bu kodları tüm mülakat aşamalarında kullanabilir.

Default olarak gösterilecek mülakat sonuçları:

* Olumlu
* Olumsuz 
* Yedek
* Kara Liste

Mülakat sonucu seçildiği zaman mülakat sonuç kodu alanı ve mülakat not alanı aktif olacak. Mülakat sonuç kodunu da tanımlamalar ekranından 

Aday kartı, aday isminin gelindiğinde açılan özet bilgidir. Adayın adı-soyadı-telefonu-maili-başvurduğu pozisyon ve adaya İK uzmanı tarafından yapılan yorumların vs görüntülendiği ekrandır.

#### Uyum Puanı Alanı

Bu alan adayın ilana uygunluk seviyesini göstermek için faydalıdır ancak skorun nasıl hesaplandığı kullanıcıya açıklanabilir olmalıdır.

Uyum puanı alanında yer alabilecek durumlar:

* Yüzdelik uyum skoru

Kullanıcı skor alanına tıkladığında skorun hangi kriterlere göre oluştuğunu görebilmelidir. Bu açıklama olmadan puan tek başına karar verdirici olmamalıdır. Aday profili ekranında puanını oluşturan parametreleri ve aldığı puanları görüntüleyebiliyor olmamız lazım. 

#### İşlemler Alanı 

Bu alan kullanıcıya aday bazlı hızlı aksiyon alma imkânı verir.

İşlem aksiyonları şu şekilde netleştirilebilir:

* CV görüntüle
* Not ekle

Başvurular kapsamında daha detaylı bir görüntüleme istendiği zaman belirli filtrelemeler kapsamında başvurular ekranına yönlendirilir. (Bu cümle ilanlar sayfasında olması gerekiyor. İlanlar sayfasında başvurular pop-up şeklinde görüntülenmeli. başvuru detayı için merkezi başvurular sayfasına gelmeli.)

#### Dışa Aktarma Alanı

Başvuran aday listesinin raporlama veya paylaşım amacıyla dışa aktarılmasını sağlar.

Dışa aktarılabilecek formatlar:

* Excel
* CSV
* PDF

Dışa aktarma yetkisi her kullanıcıya açık olmayabilir. Özellikle aday verileri KVKK kapsamında olduğu için bu işlem rol bazlı sınırlandırılmalıdır.

### 3. Kullanıcı Hikayeleri

* Bir **İK uzmanı** olarak, belirli bir ilana gelen tüm başvuruları tek tabloda görmek istiyorum, çünkü adayları hızlıca inceleyip süreci yönetmek istiyorum.
* Bir **İK uzmanı** olarak, başvuran adayları ad, soyad, telefon veya e-posta ile aramak istiyorum, çünkü çok sayıda aday arasında doğru kişiye hızlıca ulaşmak istiyorum.
* Bir **İK uzmanı** olarak, adayların başvuru aşamasını tablo üzerinden değiştirmek istiyorum, çünkü her aday için ayrı detay sayfasına gitmeden süreci ilerletmek istiyorum.
* Bir **İK yöneticisi** olarak, adayların mülakat sonucu ve uyum puanını aynı ekranda görmek istiyorum, çünkü ilanın aday kalitesini ve süreç durumunu hızlıca değerlendirmek istiyorum.
* Bir **İK uzmanı** olarak, birden fazla adayı seçip toplu işlem yapmak istiyorum, çünkü yoğun başvuru dönemlerinde manuel işlem yükünü azaltmak istiyorum.
* Bir **İK uzmanı** olarak, aday satırından başvuru detayına doğrudan gitmek istiyorum, çünkü ilgili kaydı farklı menülerden manuel aramak istemiyorum.
* Bir **İK uzmanı** olarak, olumsuz sonuçlandırdığım başvuruları varsayılan başvuru listesinde görmek istemiyorum, çünkü aktif değerlendirme sürecindeki adaylara odaklanmak istiyorum.
* Bir **İK uzmanı** olarak, ihtiyaç duyduğumda “Olumsuzları Göster” seçeneğiyle olumsuz başvuruları listeye dahil etmek istiyorum, çünkü geçmiş kararları veya reddedilen adayları gerektiğinde kontrol etmek istiyorum.
* Bir **İK Uzmanı** olarak, her aşamada başvuruları olumsuza çekmek istiyorum, (cv’sinin olumsuz olması durumu dahil) böylelikle daha önce inceledim mi incelemedim mi sorununu da çözmek istiyorum. 
* Bir **İK yöneticisi** olarak, olumsuz başvuruların listeden tamamen silinmeden filtreyle erişilebilir olmasını istiyorum, çünkü süreç geçmişinin korunmasını ve gerektiğinde denetlenebilmesini istiyorum.
* Bir **İK uzmanı** olarak, CV’sini uygun bulmadığım adayı başvuru sürecinin ilk aşamasında olumsuza çekebilmek istiyorum; böylece aynı adayı daha sonra tekrar incelemek zorunda kalmadan aktif başvuru listemi daha verimli yönetebilirim.

### 4. Kullanıcı Akışları

**Aday arama**

1. Kullanıcı arama alanına ad, soyad, telefon veya e-posta bilgisi yazar.
2. Sistem arama kriterine uygun adayları listeler.
3. Türkçe karakter farkı varsa sistem eşleşmeleri yine göstermelidir.
4. Uygun kayıt yoksa sistem “Aramanızla eşleşen aday bulunamadı.” mesajını gösterir.
5. Kullanıcı arama alanını temizlediğinde sistem tüm aday listesini tekrar gösterir.

**Başvuruları filtreleme (pop-up ekranında bu çıkar, detayda şu çıakr gibi detaylandır.)**

1. Kullanıcı “Başvuran Adaylar”a gelir.
2. Kullanıcı “Filtrele” butonuna tıklar.
3. Sistem filtreleme panelini veya modalını açar.
4. Kullanıcı başvuru aşaması, mülakat sonucu veya uyum puanı aralığı seçer.Burada önemli olan ilk seferde en önemli olan filtreleri seçebilmesidir. Daha fazlasına ihtiyaç duyduğunda başvurular ekranına yönlendirilir.
5. Kullanıcı “Filtrele” butonuna basar.
6. Sistem seçilen kriterlere uygun adayları tabloda listeler.
7. Uygun kayıt yoksa sistem “Seçilen kriterlere uygun başvuru bulunamadı.” mesajını gösterir.
8. Kullanıcı “Filtreleri Temizle” aksiyonuna tıklarsa sistem listeyi varsayılan haline döndürür.
9. Olumsuz adayları göster sürecini buraya yaz, default oalrak otomatik olarak olumlu adaylar gelir vs. 

Başvurular ekranındaki filtreleme daha detaylı olacak (filtreler detaylandırılacak.)

**Başvuru aşaması değiştirme **

1. Kullanıcı başvurular tablosunda ilgili adayı bulur.
2. Kullanıcı aday satırındaki “Başvuru Aşaması” alanına tıklar.
3. Sistem seçilebilir aşamaları listeler.
4. Kullanıcı yeni aşamayı seçer.
5. Sistem aşama değişikliğini kaydeder.
6. Sistem “Başvuru aşaması başarıyla güncellendi.” mesajını gösterir.
7. Kullanıcı “Olumsuz” veya “İşe alındı” gibi kritik bir aşama seçerse sistem onay modalı gösterebilir. 
8. Sistem hatası oluşursa kullanıcıya “Başvuru aşaması güncellenemedi. Lütfen tekrar deneyin.” hatası gösterilir. Toplu seçim yapılırsa ve bu hata alınırsa hata alan kullanıcıların yanında ünlem işareti kutucuğu belirtilir, adayın aşaması veya mülakat sonucu değiştirilene kadar bu ünlem işareti kalır.
9. durum-statü-sonuç eşit aynı kullan.)

**Başvuru detayına gitme**

1. Kullanıcı başvuran adaylar tablosunda ilgili adayın ismine tıklar.
2. Kullanıcı, pop-up şeklinde başvuru raporuna gider. (7.1)

**Adaya not ekleme** 

1. Kullanıcı başvuran adaylar tablosunda ilgili adayı bulur.
2. Kullanıcı işlem alanından “Not Ekle” aksiyonuna tıklar.
3. Sistem mülakat aşaması ve not ekleme modalını açar.
4. Adayın mevcut aşaması default olarak gelir.
5. Kullanıcı not metnini girer.
6. Kullanıcı “Kaydet” butonuna basar.
7. Sistem notu adayın ilgili başvurusuna kaydeder.
8. Sistem “Not başarıyla eklendi.” mesajını gösterir.
9. Not alanı boş bırakılırsa sistem “Lütfen not metni giriniz.” uyarısını gösterir.

**Toplu işlem uygulama** 

1. Kullanıcı bir veya birden fazla seçenek seçtiği zaman burası aktif olur.
2. Kullanıcı başvuran adaylar tablosunda bir veya birden fazla adayı seçim kutusu ile seçer.
3. Kullanıcı “Toplu İşlemler” butonuna tıklar.
4. Sistem kullanılabilir toplu işlem seçeneklerini listeler.
5. Kullanıcı örneğin “Aşama Değiştir” aksiyonunu seçer.
6. Sistem seçilen aday sayısını gösteren bir modal açar.
7. Kullanıcı yeni aşamayı seçer.
8. Kullanıcı “Kaydet” butonuna basar.
9. Sistem seçili adayların aşamasını günceller.
10. Sistem “Seçilen başvurular başarıyla güncellendi.” mesajını gösterir.
11. Hiç aday seçilmeden toplu işlem yapılmak istenirse sistem “Lütfen işlem yapmak için en az bir aday seçiniz.” uyarısını gösterir.

Toplu işlem butonu birden fazla seçim yapıldığında gösterilir, aktif olur.

Toplu işlemlerde toplu olumsuza çekilme sürecini yaz. aşamasının değişmesi gibi olumsuza çekmeyi de yaz. (cv yetersiz gibi)(toplu aşama değiştir, transfer, dışa aktar gibi)

Transfer et durumunu ayrı olarak incele.

**Adayları dışa aktarma**

1. Kullanıcı başvuran adaylar tablosunda adayları görüntüler.
2. Kullanıcı isterse önce filtre veya arama uygular.
3. Hangi filtreler seçildiyse dışa aktarma o filtreler ile yapılır.
4. Kullanıcı “Toplu İşlemler” alanından “Dışa Aktar” seçeneğini seçer.
5. Sistem dosyayı oluşturur.
6. Sistem “Başvurular başarıyla dışa aktarıldı.” mesajını gösterir.
7. Dışa aktarılacak kayıt yoksa sistem “Dışa aktarılacak başvuru bulunamadı.” mesajını gösterir.

**Sayfa başına kayıt sayısı değiştirme**

1. Kullanıcı başvuran adaylar tablosunun üst kısmındaki kayıt sayısı alanını görüntüler.
2. Kullanıcı sayfa başına gösterilecek kayıt sayısını değiştirir.
3. Sistem tabloyu seçilen kayıt sayısına göre yeniden yükler.
4. Kayıt sayısı değiştirildiğinde sayfa yenilenir. 
5. Sistem hata alırsa “Kayıtlar yüklenemedi. Lütfen tekrar deneyin.” mesajını gösterir.

### 5. Notlar

* **Mevcut yapı:** Ekran ilan bazlı başvuru listesini göstermektedir. Bu yapı korunmalıdır; çünkü bir ilana özel başvuruları hızlıca görmek için kullanışlıdır.
* **Merkezi sayfa ihtiyacı:** İlan bazlı ekranın yanında ana menüde merkezi bir “Başvurular” sayfası da olmalıdır. İK personeli tüm aktif başvuruları ilanlara tek tek girmeden de görebilmelidir.
* **Başvuru ve aday ayrımı:** Aday kişiyi, başvuru ise adayın belirli bir ilana yaptığı başvuru olayını temsil eder. Bu ekranda görüntülenen kayıtlar aday değil, ilana bağlı başvuru kayıtları olarak ele alınmalıdır.
* **Aday adı tıklanabilir olmalıdır:** Tablodaki aday adı kullanıcıyı aday başvuru detay paneline götürmelidir.
* **İşlem ikonları açıklanmalıdır:** Mevcut işlem ikonları kullanıcı için yeterince açıklayıcı olmayabilir. Her ikona tooltip eklenmeli veya ikonlar açıklamalı aksiyon menüsü altında toplanmalıdır.
* **Uyum puanı açıklanabilir olmalıdır:** Uyum puanı karar destek göstergesidir. Kullanıcı bu skorun hangi kriterlere göre oluştuğunu görebilmelidir.
* **Değerlendirme bekleniyor durumu:** Uyum puanı henüz oluşmamış adaylar için “Değerlendirme bekleniyor” durumu gösterilmelidir. Bu adaylar filtrelenebilir olmalıdır.(burası olmayacak.)
* **Aşama değişikliği:** Başvuru aşaması tablodan değiştirilebiliyorsa bu işlem kayıt altına alınmalıdır. Aşama geçmişi başvuru detayında görüntülenmelidir.
* **Kritik aşama onayı:** “Reddedildi”, “İşe alındı” veya “Teklif kabul edildi” gibi kritik aşamalarda kullanıcıdan onay alınmalıdır.
* **Toplu işlemler:** Toplu işlemler yalnızca seçili adaylarda çalışmalıdır. Toplu ret, toplu aşama değişikliği gibi aksiyonlarda onay modalı kullanılmalıdır.
* **Yetki ve erişim:** İK uzmanı yalnızca yetkili olduğu ilanların başvurularını görebilmelidir. İK yöneticisi tüm ilanlara ait başvuruları görebilir.
* **KVKK:** Aday bilgileri KVKK kapsamındadır. Telefon, e-posta, CV, notlar ve değerlendirme sonuçlarına erişim rol bazlı sınırlandırılmalıdır.
* **Dışa aktarma:** Başvuru verilerinin dışa aktarılması yetkiyle sınırlandırılmalıdır. Her kullanıcı aday verisini dışa aktaramamalıdır.
* **Performans:** Çok sayıda başvuru olduğunda sayfalama, arama ve filtreleme sunucu taraflı çalışmalıdır. Tüm kayıtların istemciye yüklenmesi performans sorunu yaratabilir.
* **Bildirim ilişkisi:** Yeni başvuru geldiğinde ilgili İK uzmanına ve bildirim alacak kişilere bildirim oluşturulmalıdır. Dashboard ve Bildirimler yapısıyla entegre çalışmalıdır. 
* **Varsayılan liste davranışı:** Başvuru listesi varsayılan olarak yalnızca aktif süreçteki başvuruları göstermelidir. Olumsuz, reddedilmiş veya süreci sonlandırılmış başvurular varsayılan listede yer almamalıdır.
* **Veri kaybı olmamalıdır:** Olumsuz başvurular listeden gizlenmeli, ancak sistemden silinmemelidir. Kullanıcı ihtiyaç duyduğunda “Olumsuzları Göster” seçeneği ile bu kayıtlara erişebilmelidir.
* **Geri alma davranışı:** Olumsuz durumdaki bir başvuru tekrar aktif aşamaya alınırsa, başvuru varsayılan aktif listede yeniden görünmelidir.
* Aynı ilanlarda olduğu gibi başvurulara da bir ID atanması durumu tartışılsın. Bir aday birden fazla ilana başvuru yapmış olabilir ve benim ihtiyacım olan başvuruya gidebilmek için adayı ID numarasıyla arama yapabiliyor olmam gerekiyor. (tartışılsın)
* Listedeki her başvurunun başında check box olur. en üstte de tümünü seç check boxı olur.

### 6. Sorular

* Telefon ve e-posta gibi kişisel veriler tüm kullanıcılara açık mı olacak, yoksa maskeleme uygulanacak mı? (Rol ile yönetilecek.)
