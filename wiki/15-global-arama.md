# 15. Global Arama

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/212271115/15.+Global+Arama
> Son güncelleme: Haz 08, 2026
> Page ID: 212271115

---

## Global Arama

### 1. Genel Bakış

Global Arama, kullanıcının sistem içinde ilan, aday, başvuru, kullanıcı, mülakat, sözleşme ve sayfa gibi farklı kayıt türlerini tek bir noktadan arayabilmesini sağlayan merkezi arama deneyimidir. ATS gibi sürekli kayıtlar arasında geçiş yapılan bir uygulamada global arama, kullanıcının menüler arasında dolaşmadan, klavyeden kopmadan ve zaman kaybetmeden aradığı bilgiye ulaşmasını sağlar.

HumanOre’da mevcut durumda global bir arama özelliği bulunmamaktadır. Kullanıcı bir adayı, ilanı veya başvuruyu bulmak için ilgili modüle gitmek, doğru sayfayı açmak, ardından o sayfanın kendi arama veya filtreleme alanını kullanmak zorundadır. Bu durum özellikle yoğun işe alım süreçlerinde sistemi yavaş, parçalı ve hantal hissettirebilir.

Önerilen yapı, modern SaaS ürünlerinde yaygın kullanılan **komut paleti / command palette** deneyimidir. Kullanıcı klavye kısayolu ile, örneğin “⌘K” veya “Ctrl+K”, global arama panelini açar; ilan, aday, başvuru, sayfa ve aksiyonları tek bir arama alanından bulur. Bu yapı yalnızca arama değil, aynı zamanda hızlı navigasyon ve hızlı aksiyon alma deneyimi sunar.

### 2. Sayfada Neler Var

#### Global Arama Giriş Noktası

Global aramanın sistem genelinde kolay erişilebilir olması gerekir. Kullanıcı hangi sayfada olursa olsun global aramaya ulaşabilmelidir.

Erişim yöntemleri:

* Header üzerinde global arama alanı
* Header üzerinde arama ikonu
* “⌘K” klavye kısayolu
* Windows kullanıcıları için “Ctrl+K” klavye kısayolu

Global arama yalnızca belirli bir sayfaya bağlı olmamalıdır. Kullanıcı Başvurular, Adaylar, İlanlar, Dashboard veya Ayarlar sayfasındayken aynı arama deneyimine erişebilmelidir.

#### Komut Paleti

Kullanıcının global arama yaptığında açılan merkezi paneldir. Bu panel, ekranın üzerinde modal benzeri bir yapı olarak açılabilir ve kullanıcı klavye ile arama yapabilir.

Komut paleti içinde yer alabilecek bileşenler:

* Arama input alanı
* Son aramalar
* Son ziyaret edilen kayıtlar
* Kayıt türlerine göre gruplanmış sonuçlar
* Klavye ile gezinme desteği
* Hızlı aksiyonlar
* Sonuç bulunamadı mesajı

Komut paleti açıldığında imleç otomatik olarak arama alanına odaklanmalıdır. Kullanıcı herhangi bir yere tıklamadan direkt yazmaya başlayabilmelidir.

#### Çoklu Kayıt Türü Araması

Global arama tek bir kayıt türüyle sınırlı olmamalıdır. Kullanıcı tek bir sorgu ile farklı kayıt türleri arasında arama yapabilmelidir.

Aranabilecek kayıt türleri:

* Adaylar
* İlanlar
* Başvurular
* Kullanıcılar
* Mülakatlar
* Sözleşmeler
* Teklifler
* Sayfalar
* Sistem aksiyonları

Örneğin kullanıcı “Ayşe” yazdığında sistem şu sonuçları aynı panelde gösterebilir:

* Aday: Ayşe Yılmaz
* Başvuru: Ayşe Yılmaz - Frontend Developer başvurusu
* Mülakat: Ayşe Yılmaz teknik mülakatı
* Sözleşme: Ayşe Yılmaz imza bekleyen sözleşme

Bu yapı, kullanıcının hangi modülde arama yapması gerektiğini düşünmeden doğrudan sonuca ulaşmasını sağlar.

#### Kayıt Türüne Göre Gruplama

Arama sonuçları kayıt türlerine göre gruplanmalıdır. Bu sayede kullanıcı sonuç listesini daha kolay okuyabilir ve doğru kaydı daha hızlı seçebilir.

Gruplama örnekleri:

* Adaylar
* İlanlar
* Başvurular
* Mülakatlar
* Sözleşmeler
* Sayfalar
* Aksiyonlar

Her sonuç kaydında ilgili türü gösteren kısa bir etiket veya ikon yer almalıdır. Örneğin aday sonucu ile ilan sonucu görsel ve metinsel olarak ayrıştırılmalıdır.

#### Sonuç Kartı / Sonuç Satırı

Her arama sonucu, kullanıcının doğru kaydı seçmesini sağlayacak kadar bilgi göstermelidir.

Aday sonucu için gösterilebilecek bilgiler:

* Aday adı soyadı
* E-posta
* Telefon
* Son başvurduğu ilan
* Mevcut aşama
* Son etkileşim tarihi

İlan sonucu için gösterilebilecek bilgiler:

* İlan adı
* Departman
* Lokasyon
* İlan durumu
* Başvuru sayısı
* Sorumlu İK uzmanı

Başvuru sonucu için gösterilebilecek bilgiler:

* Aday adı soyadı
* İlgili ilan
* Başvuru aşaması
* Başvuru tarihi
* Sorumlu İK uzmanı

Mülakat sonucu için gösterilebilecek bilgiler:

* Aday adı soyadı
* İlgili ilan
* Mülakat tarihi
* Mülakat türü
* Görüşmeci

Sözleşme veya teklif sonucu için gösterilebilecek bilgiler:

* Aday adı soyadı
* İlgili ilan
* Durum
* Son işlem tarihi

#### Sayfa Araması

Global arama yalnızca kayıtları değil, sistemdeki sayfaları da bulmalıdır. Kullanıcı menüde sayfa aramak yerine global aramadan ilgili sayfaya gidebilmelidir.

Aranabilecek sayfa örnekleri:

* Adaylar
* Başvurular
* İlanlar
* Mülakat Şablonları
* Bildirimler
* Sistem Ayarları
* Marka ve Görsel Kimlik
* Kullanıcı Yönetimi
* Dashboard

Örneğin kullanıcı “mülakat” yazdığında hem mülakat kayıtları hem de “Mülakat Şablonları” sayfası sonuçlarda gösterilebilir.

#### Aksiyon Araması

Global arama, yalnızca kayıt bulmak için değil, belirli aksiyonları hızlı başlatmak için de kullanılabilir. Bu özellik command palette deneyimini güçlendirir.

Aksiyon örnekleri:

* Yeni ilan oluştur
* Yeni aday ekle
* Mülakat planla
* Mülakat şablonu oluştur
* Bildirimleri aç
* Kullanıcı davet et
* Teklif oluştur

Örneğin kullanıcı “yeni ilan” yazdığında “Yeni İlan Oluştur” aksiyonu sonuçlarda görünebilir. Kullanıcı bu aksiyonu seçtiğinde ilgili sayfaya yönlendirilir.

#### Klavye ile Navigasyon

Global arama klavye ile tam kullanılabilir olmalıdır. Kullanıcı fare kullanmadan arama yapabilmeli, sonuçlar arasında gezinebilmeli ve seçili sonucu açabilmelidir.

Desteklenmesi gereken davranışlar:

* “⌘K” veya “Ctrl+K” ile panel açma
* Yazmaya başlayınca sonuçları getirme
* Yukarı / aşağı ok tuşlarıyla sonuçlar arasında gezinme
* Enter ile seçili sonucu açma
* Esc ile paneli kapatma
* Tab ile aksiyonlar arasında geçiş

Bu yapı, sistemi sık kullanan İK kullanıcıları için ciddi hız kazandırır.

#### Türkçe Karakter Normalleştirmesi

Global arama Türkçe karakterleri desteklemelidir. Kullanıcı Türkçe karakter yazsa da yazmasa da ilgili kayıtları bulabilmelidir.

Desteklenmesi gereken eşleşmeler:

* ç ↔ c
* ğ ↔ g
* ı ↔ i
* ö ↔ o
* ş ↔ s
* ü ↔ u

Örnek:

* Kullanıcı “Ayse” yazdığında “Ayşe” bulunmalıdır.
* Kullanıcı “Cagri” yazdığında “Çağrı” bulunmalıdır.
* Kullanıcı “Ozlem” yazdığında “Özlem” bulunmalıdır.

Bu ihtiyaç Türkiye’de kullanılan bir ATS için kritik seviyededir. Standart metin araması bu deneyimi sağlamaz.

#### Kısmi Eşleşme

Kullanıcı tam kelime yazmak zorunda kalmadan sonuç alabilmelidir.

Örnekler:

* “front” → Frontend Developer ilanı
* “meh” → Mehmet Yılmaz
* “teklif” → teklif aşamasındaki başvurular veya teklif sayfası
* “bor” → Borusan ilanları veya Borusan tenant bilgisi

Kısmi eşleşme, kullanıcıların hızlı arama deneyimini güçlendirir.

#### Tipo Toleransı / Fuzzy Matching

Kullanıcı küçük yazım hataları yaptığında da sonuçlar getirilebilmelidir.

Örnekler:

* “Ayse Yilamz” yazıldığında “Ayşe Yılmaz” bulunabilir.
* “Forntend” yazıldığında “Frontend” sonuçları önerilebilir.
* “Mulakat” yazıldığında “Mülakat” sonuçları bulunabilir.

Bu özellik özellikle hızlı yazma sırasında kullanıcı hatalarını tolere eder.

#### Son Aramalar

Kullanıcının daha önce yaptığı aramaları veya açtığı kayıtları hızlıca tekrar bulmasını sağlar.

Gösterilebilecek bilgiler:

* Son aranan ifadeler
* Son açılan adaylar
* Son görüntülenen ilanlar
* Son gidilen sayfalar

Bu alan kullanıcı bazlı çalışmalıdır.

#### Yetkiye Göre Sonuç Gösterimi

Global arama sonuçları kullanıcının erişim yetkilerine göre filtrelenmelidir. Kullanıcı erişim yetkisi olmayan adayı, ilanı, başvuruyu, sözleşmeyi veya teklif kaydını arama sonuçlarında görmemelidir.

Örneğin bir departman yöneticisi yalnızca kendi departmanına ait pozisyon ve adayları görebiliyorsa global arama da bu sınırı korumalıdır.

#### Sonuç Bulunamadı Durumu

Arama sorgusuna uygun kayıt bulunamadığında kullanıcıya açık bir mesaj gösterilmelidir.

Örnek mesajlar:

* “Aramanızla eşleşen sonuç bulunamadı.”
* “Farklı bir anahtar kelime deneyin.”
* “Bu kayda erişim yetkiniz olmayabilir.”

Eğer aranan kayıt türüne göre hızlı aksiyon mantıklıysa sistem alternatif aksiyon önerebilir. Örneğin “Yeni aday oluştur” gibi.

### 3. Kullanıcı Hikayeleri

* Bir İK uzmanı olarak, aday, ilan ve başvuruları tek bir arama alanından bulmak istiyorum, çünkü modüller arasında sürekli geçiş yapmak istemiyorum.
* Bir İK uzmanı olarak, “⌘K” veya “Ctrl+K” ile global aramayı açmak istiyorum, çünkü klavyeden kopmadan hızlıca arama yapabilmek istiyorum.
* Bir İK uzmanı olarak, aday adını Türkçe karakter kullanmadan yazdığımda da doğru adayı bulmak istiyorum, çünkü hızlı aramada “Ayşe” yerine “Ayse” yazabilirim.
* Bir İK yöneticisi olarak, arama sonuçlarında ilan, aday, başvuru ve mülakat kayıtlarını türlerine göre gruplanmış görmek istiyorum, çünkü aradığım kaydı daha hızlı ayırt etmek istiyorum.
* Bir departman yöneticisi olarak, yalnızca erişim yetkim olan aday ve ilanları arama sonuçlarında görmek istiyorum, çünkü yetkim olmayan kayıtların görünmemesi gerekir.
* Bir İK uzmanı olarak, global aramadan “Yeni ilan oluştur” veya “Mülakat planla” gibi aksiyonları başlatmak istiyorum, çünkü sık kullandığım işlemlere menüden dolaşmadan ulaşmak istiyorum.
* Bir İK uzmanı olarak, son aradığım veya son açtığım kayıtları global arama panelinde görmek istiyorum, çünkü aynı aday veya ilana tekrar hızlıca dönmek istiyorum.

### 4. Kullanıcı Akışları

**Global aramayı açma**

1. Kullanıcı sistemde herhangi bir sayfadayken header alanındaki “Arama” ikonuna tıklar veya “⌘K / Ctrl+K” kısayolunu kullanır.
2. Sistem global arama panelini açar.
3. İmleç otomatik olarak arama alanına odaklanır.
4. Kullanıcı yazmaya başlar.
5. Sistem arama sorgusuna göre sonuçları listeler.
6. Kullanıcı “Esc” tuşuna basarsa sistem arama panelini kapatır.

**Aday arama ve aday detayına gitme**

1. Kullanıcı global arama panelini açar.
2. Kullanıcı arama alanına aday adı, soyadı, telefon veya e-posta yazar.
3. Sistem eşleşen adayları “Adaylar” grubu altında listeler.
4. Kullanıcı ilgili adayı seçer.
5. Sistem kullanıcıyı aday detay sayfasına yönlendirir.
6. Kullanıcının adaya erişim yetkisi yoksa sonuç listede gösterilmez veya kayıt açılırken “Bu adaya erişim yetkiniz bulunmamaktadır.” mesajı gösterilir.

**Başvuru arama ve başvuru detayına gitme**

1. Kullanıcı global arama panelini açar.
2. Kullanıcı aday adı, ilan adı veya başvuru bilgisi yazar.
3. Sistem eşleşen başvuruları “Başvurular” grubu altında listeler.
4. Kullanıcı ilgili başvuruyu seçer.
5. Sistem kullanıcıyı ilgili başvuru detayına yönlendirir.
6. Başvuru kaydı silinmiş veya arşivlenmişse sistem “Başvuru kaydı bulunamadı veya erişim yetkiniz bulunmamaktadır.” mesajını gösterir.

**İlan arama ve ilan detayına gitme**

1. Kullanıcı global arama panelini açar.
2. Kullanıcı ilan adını, departmanı veya pozisyon adını yazar.
3. Sistem eşleşen ilanları “İlanlar” grubu altında listeler.
4. Kullanıcı ilgili ilanı seçer.
5. Sistem kullanıcıyı ilan detay sayfasına yönlendirir.
6. İlan pasif veya kapalıysa sonuçta durum bilgisi gösterilir.

**Sayfa arama**

1. Kullanıcı global arama panelini açar.
2. Kullanıcı gitmek istediği sayfanın adını yazar.
3. Sistem eşleşen sayfaları “Sayfalar” grubu altında listeler.
4. Kullanıcı örneğin “Mülakat Şablonları” sonucunu seçer.
5. Sistem kullanıcıyı ilgili sayfaya yönlendirir.
6. Kullanıcının ilgili sayfaya erişim yetkisi yoksa sayfa sonucu gösterilmez.

**Aksiyon arama**

1. Kullanıcı global arama panelini açar.
2. Kullanıcı yapmak istediği işlemi yazar.
3. Sistem eşleşen aksiyonları “Aksiyonlar” grubu altında listeler.
4. Kullanıcı örneğin “Yeni İlan Oluştur” aksiyonunu seçer.
5. Sistem kullanıcıyı ilan oluşturma sayfasına yönlendirir.
6. Kullanıcının ilan oluşturma yetkisi yoksa bu aksiyon sonuçlarda gösterilmez.

**Türkçe karakter normalleştirme ile arama**

1. Kullanıcı global arama panelini açar.
2. Kullanıcı “Ayse” yazar.
3. Sistem “Ayşe” isimli adayları da sonuçlarda listeler.
4. Kullanıcı “Cagri” yazarsa sistem “Çağrı” kayıtlarını da bulur.
5. Kullanıcı ilgili sonucu seçer.
6. Sistem kullanıcıyı ilgili detay sayfasına yönlendirir.

**Kısmi eşleşme ile arama**

1. Kullanıcı global arama panelini açar.
2. Kullanıcı “front” yazar.
3. Sistem “Frontend Developer” ilanlarını, ilgili başvuruları veya mülakat şablonlarını listeler.
4. Kullanıcı ilgili sonucu seçer.
5. Sistem kullanıcıyı ilgili kayıt veya sayfaya yönlendirir.

**Yazım hatalı arama**

1. Kullanıcı global arama panelini açar.
2. Kullanıcı “Forntend” yazar.
3. Sistem fuzzy matching desteğiyle “Frontend” ile ilgili sonuçları önerir.
4. Sistem gerekirse “Frontend için sonuçlar gösteriliyor.” bilgisini gösterebilir.
5. Kullanıcı ilgili sonucu seçer.

**Klavye ile sonuç seçme**

1. Kullanıcı global arama panelini açar.
2. Kullanıcı arama sorgusunu yazar.
3. Sistem sonuçları listeler.
4. Kullanıcı aşağı/yukarı ok tuşlarıyla sonuçlar arasında gezinir.
5. Kullanıcı “Enter” tuşuna basar.
6. Sistem seçili sonucu açar.
7. Kullanıcı “Esc” tuşuna basarsa panel kapanır.

**Son aramaları görüntüleme**

1. Kullanıcı global arama panelini açar.
2. Kullanıcı henüz arama yapmadan panelde son aramalar veya son ziyaret edilen kayıtları görür.
3. Kullanıcı bu kayıtlardan birini seçer.
4. Sistem ilgili kayıt veya sayfayı açar.

### 5. Notlar

* **Eksik özellik:** HumanOre’da mevcut durumda global arama özelliği bulunmamaktadır. Bu eksiklik, ATS gibi kayıtlar arasında yoğun geçiş yapılan bir uygulamada kullanıcı deneyimini yavaşlatır.
* **Global arama temel ihtiyaçtır:** Global arama yalnızca yardımcı bir özellik değil, yoğun operasyon yapılan SaaS ürünlerinde temel navigasyon bileşenidir.
* **Komut paleti yaklaşımı:** Modern SaaS ürünlerinde yaygınlaşan “⌘K / Ctrl+K” ile açılan komut paleti yapısı önerilir.
* **Çoklu kayıt türü:** Global arama yalnızca aday veya ilan aramamalıdır. Aday, ilan, başvuru, kullanıcı, mülakat, sözleşme, teklif, sayfa ve aksiyonları kapsamalıdır.
* **Backend ihtiyacı:** Çoklu kayıt türü araması backend tarafında özel bir altyapı gerektirir. Her kayıt türü için ayrı endpoint’e frontend’den tek tek istek atılması önerilmez.
* **Tek endpoint ihtiyacı:** Global arama için tek bir birleşik endpoint oluşturulmalıdır. Örneğin tek sorguyla aday, ilan, başvuru ve sayfa sonuçları döndürülebilmelidir.
* **Sıralama / skorlama:** Arama sonuçları yalnızca alfabetik veya rastgele sıralanmamalıdır. En yüksek eşleşmeye sahip ve kullanıcının bağlamına en yakın sonuçlar üstte gösterilmelidir.
* **Türkçe karakter normalleştirmesi:** Arama altyapısı ç/c, ğ/g, ı/i, ö/o, ş/s, ü/u eşleşmelerini desteklemelidir.
* **Tipo toleransı:** Kullanıcı yazım hatası yaptığında sistem yakın eşleşmeleri önerebilmelidir.
* **Kısmi eşleşme:** Kullanıcı tam kelime yazmadan da sonuç alabilmelidir.
* **Standart LIKE yetersizliği:** Standart `LIKE '%kelime%'` sorguları global arama deneyimi için yeterli değildir. Arama performansı, skorlaması, karakter normalleştirmesi ve typo toleransı için daha güçlü bir altyapı gerekir.
* **Olası teknik yaklaşımlar:** Elasticsearch, Algolia, Meilisearch gibi arama motorları veya PostgreSQL tarafında `pg_trgm` ve `unaccent` gibi eklentiler değerlendirilebilir.
* **Yetki filtresi:** Global arama sonuçları mutlaka kullanıcının rol ve erişim yetkilerine göre filtrelenmelidir. Yetkisiz kayıtlar sonuçlarda görünmemelidir.
* **KVKK:** Adaylara ait telefon, e-posta, CV veya hassas bilgiler global arama sonuçlarında kontrollü gösterilmelidir. Her bilgi her kullanıcıya açık olmamalıdır.
* **Performans:** Arama sonuçları hızlı dönmelidir. Komut paleti deneyiminde gecikme kullanıcı tarafından çok net hissedilir. Sonuçlar mümkünse milisaniye seviyesinde veya hissedilir gecikme yaratmayacak şekilde dönmelidir.
* **Debounce:** Kullanıcı yazarken her karakterde kontrolsüz istek atılmamalıdır. Arama input’unda debounce mekanizması kullanılmalıdır.
* **Minimum karakter sayısı:** Performans için arama sorgusu belirli bir karakter sayısından sonra çalışabilir. Örneğin minimum 2 veya 3 karakter.
* **Sonuç sayısı:** Komut paletinde her kayıt türü için sınırlı sayıda sonuç gösterilebilir. Örneğin her grup için ilk 5 sonuç; “Tüm sonuçları gör” aksiyonu ayrıca sunulabilir.
* **Kullanıcı bazlı son aramalar:** Son aramalar ve son ziyaret edilen kayıtlar kullanıcı bazlı tutulmalıdır.
* **Kapsam dışı:** Bu bölüm global arama ve komut paleti deneyimini kapsar. Gelişmiş arama sayfası, detaylı rapor araması, semantik CV araması ve AI destekli aday önerme sistemi ayrıca analiz edilmelidir.

### 6. Sorular

* Global arama MVP kapsamına dahil edilecek mi?
* Global arama header üzerinde görünür bir arama alanı olarak mı yer alacak, yoksa yalnızca ikon ve klavye kısayolu ile mi açılacak?
* Klavye kısayolu olarak “⌘K / Ctrl+K” kullanılacak mı?
* Global aramada hangi kayıt türleri ilk fazda desteklenecek? Aday, ilan ve başvuru ile mi başlanacak?
* Kullanıcılar, mülakatlar, sözleşmeler ve teklifler ilk fazda arama kapsamına dahil edilecek mi?
* Sayfa araması desteklenecek mi? Örneğin kullanıcı “Bildirimler” yazarak Bildirimler sayfasına gidebilecek mi?
* Aksiyon araması desteklenecek mi? Örneğin “Yeni ilan oluştur” araması doğrudan aksiyon başlatacak mı?
* Arama sonuçları hangi kritere göre sıralanacak? Tam eşleşme, kısmi eşleşme, son kullanılan kayıtlar ve yetki bağlamı dikkate alınacak mı?
* Türkçe karakter normalleştirmesi backend tarafında mı yapılacak?
* Typo toleransı desteklenecek mi?
* Kısmi eşleşme desteklenecek mi?
* Global arama için ayrı bir arama motoru kullanılacak mı? Elasticsearch, Algolia, Meilisearch veya PostgreSQL `pg_trgm` / `unaccent` seçeneklerinden hangisi değerlendirilecek?
* Global search için tek endpoint mi oluşturulacak, yoksa frontend farklı endpoint’lerden sonuçları birleştirecek mi?
* Arama sonuçlarında telefon ve e-posta gibi kişisel veriler gösterilecek mi? Gösterilecekse hangi rollere açık olacak?
* Kullanıcının yetkisi olmayan kayıtlar sonuçlarda tamamen gizlenecek mi?
* Son aramalar kullanıcı bazlı tutulacak mı?
* Son ziyaret edilen kayıtlar global arama panelinde gösterilecek mi?
* Arama sonucuna tıklandığında kullanıcı detay sayfasına mı gidecek, yoksa yan panel önizleme mi açılacak?
* Komut paleti içinde “Tüm sonuçları gör” seçeneği olacak mı?
* Minimum kaç karakterden sonra arama çalışacak?
* Arama input’unda debounce süresi ne olacak?
* Global arama mobil görünümde nasıl çalışacak?
* Global arama sonucu bulunamadığında kullanıcıya alternatif aksiyon önerilecek mi?
* Global arama kayıtlarının loglanması gerekiyor mu? Örneğin kullanıcıların en çok ne aradığı ürün iyileştirmesi için takip edilecek mi?
