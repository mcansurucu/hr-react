# 16. Özelleştirme (White-Labeling)

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/212729861/16.+zelle+tirme+White-Labeling
> Son güncelleme: May 20, 2026
> Page ID: 212729861

---

## Özelleştirilebilir Marka Sayfaları / White-Labeling

### 1. Genel Bakış

Özelleştirilebilir Marka Sayfaları, HumanOre’un multi-tenant yani çok kiracılı SaaS yapısında her müşterinin kendi marka kimliğini sisteme yansıtmasını sağlayan yapılandırma alanıdır. Bu yapı sayesinde her firma, hem kendi iç kullanıcılarına hem de adaylara HumanOre markası yerine kendi kurumsal kimliğiyle deneyim sunabilir.

Enterprise müşteriler açısından white-labeling yalnızca görsel bir tercih değildir; güven, sahiplenme ve kurumsal uyum açısından kritik bir gerekliliktir. Örneğin Borusan gibi kurumsal bir müşteri HumanOre’u kullandığında, adayların “HumanOre’a başvurduğunu” değil, Borusan’a başvurduğunu hissetmesi gerekir. Aynı şekilde iç kullanıcılar da sistemi kendi kurumlarına ait bir işe alım platformu gibi deneyimlemelidir.

Mevcut “Firma Bilgileri” sayfası yalnızca firma adı, adres, vergi numarası gibi temel kayıt bilgilerini toplamaktadır. Ancak gerçek bir kurumsal müşterinin ihtiyacı bunun çok ötesindedir. Logo, renk paleti, mail şablonları, aday ekranları, kariyer sayfası ve ileride özel domain kullanımı gibi alanlar merkezi olarak yönetilebilmelidir. Bu nedenle Sistem Ayarları altında **“Marka ve Görsel Kimlik”** adında ayrı bir sekme açılması önerilir.

### 2. Sayfada Neler Var

#### Marka ve Görsel Kimlik Ayarları

Firmanın sistem genelinde kullanılacak marka varlıklarını yönettiği ana ayar alanıdır. Bu bölüm, tenant bazlı çalışmalı ve her müşterinin kendi marka ayarlarını tanımlamasına izin vermelidir.

Bu alanda yer alabilecek temel bilgiler:

* Firma adı
* Marka adı
* Kısa marka açıklaması
* Logo
* Favicon
* Renk paleti
* E-posta imza bilgileri
* Kariyer sayfası görünüm ayarları
* Aday ekranı marka ayarları

#### Logo Yönetimi

Firmanın farklı kullanım alanları için logo yükleyebilmesini sağlar. Tek bir logo tüm ekranlarda yeterli olmayabilir; bu nedenle farklı boyut ve kullanım tipleri desteklenmelidir.

Logo türleri:

* Ana logo
* Sol menü logosu
* Login ekranı logosu
* E-posta logosu
* Aday ekranı logosu
* Favicon
* Açık zemin logo
* Koyu zemin logo

Sistem yüklenen logolar için dosya tipi, boyut ve çözünürlük kuralları belirlemelidir.

#### Renk Paleti Yönetimi

Firmanın kurumsal renklerinin sisteme tanımlanmasını sağlar. Bu renkler iç kullanıcı ekranlarında, aday ekranlarında, butonlarda, bağlantılarda ve bazı vurgu alanlarında kullanılabilir.

Tanımlanabilecek renk alanları:

* Ana marka rengi
* İkincil renk
* Buton rengi
* Link rengi
* Arka plan rengi
* Vurgu rengi
* Hata / uyarı / başarı renkleri

Renk tanımlamaları yapılırken erişilebilirlik ve okunabilirlik kuralları dikkate alınmalıdır.

#### İç Kullanıcı Ekranı Özelleştirmeleri

Müşteri firma çalışanlarının kullandığı sistem içi ekranlarda marka kimliğinin uygulanmasını sağlar.

Özelleştirilebilecek alanlar:

* Sol menü logosu
* Header alanı
* Login ekranı
* Sistem içi bildirimlerde marka adı
* Temel renk paleti
* Buton ve link stilleri
* Kurumsal karşılama metni

Bu alanlarda amaç, HumanOre’un teknik altyapıda çalışmaya devam ederken kullanıcı deneyiminde müşteri markasının öne çıkmasıdır.

#### Aday Ekranı Özelleştirmeleri

Adayların karşılaştığı tüm temas noktalarının müşteri markasına uygun hale getirilmesini sağlar. Bu alan, aday deneyimi açısından kritik önemdedir.

Özelleştirilebilecek aday temas noktaları:

* İş ilanı sayfaları
* Başvuru formu
* Time-slot seçim ekranı
* Chatbot arayüzü
* Mülakat davet ekranı
* Sözleşme imza akışı
* Aday bilgilendirme ekranları
* Teşekkür / başvuru tamamlandı ekranı

Aday tarafında kullanılacak tüm ekranlarda aday, başvurusunu HumanOre üzerinden teknik olarak yapsa bile marka deneyimi olarak müşteri firmayla temas ettiğini hissetmelidir.

#### E-posta Şablonu Özelleştirme

Müşterinin adaylara ve iç kullanıcılara gönderilen e-postaları kendi marka diline göre özelleştirmesini sağlar.

Özelleştirilebilecek e-posta türleri:

* Başvuru alındı e-postası
* Mülakat daveti
* Mülakat hatırlatma
* Değerlendirme süreci bilgilendirmesi
* Ret e-postası
* Teklif e-postası
* Sözleşme imza e-postası
* Kullanıcı davet e-postası
* Magic link giriş e-postası

E-posta şablonlarında logo, renk, imza, gönderici adı ve metin içeriği müşteri bazlı düzenlenebilmelidir.

#### Kariyer Sayfası Özelleştirme

Firmanın adaylara açık iş ilanlarını yayınladığı kariyer sayfasının marka kimliğine uygun şekilde düzenlenmesini sağlar.

Kariyer sayfasında özelleştirilebilecek alanlar:

* Sayfa logosu
* Kapak görseli
* Marka renkleri
* Firma açıklaması
* Açık pozisyon listesi görünümü
* Başvuru butonu metni
* Sosyal medya bağlantıları
* Footer bilgileri

#### Domain Bağlama

İlerleyen fazlarda müşterinin kendi domain veya subdomain’i üzerinden aday deneyimini sunmasını sağlar.

Örnek domain kullanımı:

* `kariyer.borusan.com`
* `jobs.firmaadi.com`
* `career.firmaadi.com`

Bu yapı enterprise müşteriler için güven ve marka bütünlüğü açısından önemlidir.

#### Önizleme Alanı

Yapılan marka ayarlarının kaydedilmeden önce nasıl görüneceğini gösterir. Kullanıcı, logo ve renk değişikliklerinin login ekranı, aday ekranı veya e-posta şablonunda nasıl görüneceğini önizleyebilmelidir.

Önizleme yapılabilecek alanlar:

* Login ekranı
* Aday başvuru ekranı
* Time-slot seçim ekranı
* E-posta şablonu
* Kariyer sayfası

#### Varsayılan HumanOre Markasına Dönme

Müşteri marka ayarlarını kaldırmak veya geçici olarak devre dışı bırakmak isterse sistem varsayılan HumanOre görünümüne dönebilmelidir. Bu işlem kontrollü yapılmalı ve kullanıcıdan onay alınmalıdır.

### 3. Kullanıcı Hikayeleri

* Bir **müşteri admini** olarak, şirket logomu ve kurumsal renklerimi sisteme tanımlamak istiyorum, çünkü iç kullanıcıların sistemi kendi şirketimizin platformu gibi deneyimlemesini istiyorum.
* Bir **İK yöneticisi** olarak, adayların iş ilanı ve başvuru ekranlarında şirket markamızı görmesini istiyorum, çünkü aday deneyiminin şirket kimliğimizle tutarlı olmasını istiyorum.
* Bir **müşteri admini** olarak, e-posta şablonlarını şirket dilimize ve görsel kimliğimize göre düzenlemek istiyorum, çünkü adaylara giden iletişimlerin kurumsal görünmesini istiyorum.
* Bir **enterprise müşteri** olarak, kariyer sayfamı kendi domain’im üzerinden yayınlamak istiyorum, çünkü adayların güvenilir ve markamıza ait bir deneyim yaşamasını istiyorum.
* Bir **HumanOre admini** olarak, müşterilerin marka ayarlarını tenant bazlı yönetebilmesini istiyorum, çünkü her müşteriye ayrı ve kurumsal bir deneyim sunmak istiyorum.

### 4. Kullanıcı Akışları

**Marka ve Görsel Kimlik ayarlarına erişim**

1. Kullanıcı sisteme giriş yapar.
2. Kullanıcı ana menüden “Sistem Ayarları” alanına gider.
3. Kullanıcı “Marka ve Görsel Kimlik” sekmesine tıklar.
4. Sistem ilgili tenant’a ait mevcut marka ayarlarını getirir.
5. Daha önce marka ayarı yapılmamışsa sistem varsayılan HumanOre marka görünümünü gösterir.

**Logo yükleme**

1. Kullanıcı “Marka ve Görsel Kimlik” sayfasına gelir.
2. Kullanıcı “Logo Yönetimi” alanına gider.
3. Kullanıcı “Logo Yükle” butonuna tıklar.
4. Sistem dosya yükleme alanını açar.
5. Kullanıcı uygun formatta logo dosyasını seçer.
6. Sistem dosya formatını ve boyutunu kontrol eder.
7. Dosya uygunsa logo önizlemesi gösterilir.
8. Kullanıcı “Kaydet” butonuna basar.
9. Sistem “Logo başarıyla güncellendi.” mesajını gösterir.
10. Dosya uygun değilse sistem “Lütfen desteklenen formatta ve uygun boyutta bir logo yükleyiniz.” uyarısını gösterir.

**Renk paleti tanımlama**

1. Kullanıcı “Marka ve Görsel Kimlik” sayfasına gelir.
2. Kullanıcı “Renk Paleti” alanını açar.
3. Kullanıcı ana renk, ikincil renk, buton rengi ve link rengini seçer.
4. Sistem seçilen renkleri önizleme alanında gösterir.
5. Kullanıcı “Kaydet” butonuna basar.
6. Sistem “Renk paleti başarıyla güncellendi.” mesajını gösterir.
7. Seçilen renkler erişilebilirlik açısından düşük kontrasta sahipse sistem “Seçilen renkler okunabilirlik açısından düşük kontrast oluşturabilir.” uyarısını gösterebilir.

**Aday ekranı marka ayarlarını düzenleme**

1. Kullanıcı “Marka ve Görsel Kimlik” sayfasına gelir.
2. Kullanıcı “Aday Ekranları” bölümüne geçer.
3. Kullanıcı iş ilanı sayfası, başvuru formu, time-slot ekranı ve chatbot arayüzü için marka ayarlarını düzenler.
4. Kullanıcı ilgili ekranlar için logo, renk ve karşılama metinlerini belirler.
5. Kullanıcı “Önizle” butonuna basar.
6. Sistem aday ekranlarının marka uygulanmış halini gösterir.
7. Kullanıcı “Kaydet” butonuna basar.
8. Sistem “Aday ekranı marka ayarları başarıyla güncellendi.” mesajını gösterir.

**E-posta şablonu özelleştirme**

1. Kullanıcı “Marka ve Görsel Kimlik” sayfasına gelir.
2. Kullanıcı “E-posta Şablonları” alanına gider.
3. Kullanıcı düzenlemek istediği e-posta tipini seçer.
4. Sistem ilgili e-posta şablonunu açar.
5. Kullanıcı konu, gövde metni, logo, imza ve buton metinlerini düzenler.
6. Kullanıcı “Önizle” butonuna basar.
7. Sistem e-postanın aday veya kullanıcı tarafında nasıl görüneceğini gösterir.
8. Kullanıcı “Kaydet” butonuna basar.
9. Sistem “E-posta şablonu başarıyla güncellendi.” mesajını gösterir.
10. Zorunlu değişken alanları eksikse sistem “Lütfen zorunlu değişken alanlarını kaldırmadan şablonu kaydediniz.” uyarısını gösterir.

**Kariyer sayfasını özelleştirme**

1. Kullanıcı “Marka ve Görsel Kimlik” sayfasına gelir.
2. Kullanıcı “Kariyer Sayfası” bölümünü açar.
3. Kullanıcı logo, kapak görseli, firma açıklaması, renkler ve footer bilgilerini düzenler.
4. Kullanıcı “Önizle” butonuna basar.
5. Sistem kariyer sayfasının aday tarafındaki görünümünü gösterir.
6. Kullanıcı “Yayınla” butonuna basar.
7. Sistem “Kariyer sayfası başarıyla güncellendi.” mesajını gösterir.

**Özel domain bağlama**

1. Kullanıcı “Marka ve Görsel Kimlik” sayfasında “Domain Ayarları” bölümüne gelir.
2. Kullanıcı kullanmak istediği domain veya subdomain bilgisini girer.
3. Kullanıcı “Doğrulama Bilgilerini Oluştur” butonuna basar.
4. Sistem gerekli DNS doğrulama kayıtlarını gösterir.
5. Kullanıcı bu kayıtları kendi domain yönetim paneline ekler.
6. Kullanıcı “Doğrula” butonuna basar.
7. Sistem DNS kayıtlarını kontrol eder.
8. Doğrulama başarılıysa sistem “Domain başarıyla doğrulandı.” mesajını gösterir.
9. Doğrulama başarısızsa sistem “Domain doğrulanamadı. Lütfen DNS kayıtlarını kontrol ediniz.” mesajını gösterir.

**Varsayılan HumanOre markasına dönme**

1. Kullanıcı “Marka ve Görsel Kimlik” sayfasına gelir.
2. Kullanıcı “Varsayılan Markaya Dön” aksiyonuna tıklar.
3. Sistem kullanıcıya onay modalı gösterir.
4. Kullanıcı “Onayla” butonuna basar.
5. Sistem tenant’a özel marka ayarlarını pasif hale getirir.
6. Sistem varsayılan HumanOre marka görünümünü uygular.
7. Sistem “Varsayılan marka görünümüne dönüldü.” mesajını gösterir.

### 5. Notlar

* **White-labeling önemi:** White-labeling kurumsal SaaS ürünlerinde yalnızca görsel bir özellik değildir. Özellikle enterprise müşteriler için satın alma kararını doğrudan etkileyebilecek kritik bir ihtiyaçtır.
* **MVP kapsamı:** Bu özellik tamamen sonraki faza bırakılmamalıdır. En azından logo, temel renk paleti, aday ekranı markalama ve e-posta şablonu özelleştirme MVP kapsamında değerlendirilmelidir.
* **Multi-tenant yapı:** Marka ayarları tenant bazlı tutulmalıdır. Her müşteri kendi logo, renk ve iletişim ayarlarını yönetebilmelidir.
* **İç kullanıcı ve aday ayrımı:** Marka özelleştirme iki ayrı bağlamda ele alınmalıdır: iç kullanıcı ekranları ve aday ekranları. Bu iki deneyim aynı marka kimliğini taşısa da farklı temas noktalarına sahiptir.
* **İç kullanıcı ekranları:** Sol menü logosu, login ekranı, renk paleti ve sistem içi bildirimlerde müşteri markası görünmelidir.
* **Aday ekranları:** İş ilanı sayfası, başvuru formu, time-slot seçim ekranı, chatbot arayüzü, sözleşme imza akışı ve aday e-postaları müşteri markasıyla uyumlu olmalıdır.
* **Mevcut Firma Bilgileri sayfası:** Firma adı, adres ve vergi numarası gibi alanlar white-labeling ihtiyacını karşılamaz. Bu nedenle ayrı bir “Marka ve Görsel Kimlik” sekmesi gereklidir.
* **E-posta şablonları:** Adaya veya kullanıcıya giden e-postalarda HumanOre markası yerine müşteri markası öne çıkmalıdır. Ancak teknik altyapı veya yasal dipnotlarda HumanOre referansı gerekip gerekmediği ayrıca değerlendirilmelidir.
* **Domain bağlama:** `kariyer.borusan.com` gibi özel domain desteği enterprise müşteriler için önemli bir beklentidir. Bu özellik teknik olarak daha kapsamlı olduğu için fazlandırılabilir.
* **Önizleme ihtiyacı:** Kullanıcı yaptığı marka değişikliklerini yayına almadan önce aday ekranında, login ekranında ve e-posta şablonunda önizleyebilmelidir.
* **Erişilebilirlik:** Müşterinin seçtiği renkler okunabilirlik ve kontrast açısından kontrol edilmelidir. Marka rengi uygulanırken temel kullanıcı deneyimi bozulmamalıdır.
* **Yetki ve erişim:** Marka ayarlarını yalnızca tenant admin, müşteri admini veya yetkilendirilmiş kullanıcılar düzenleyebilmelidir.
* **Kapsam dışı:** Bu bölüm marka ve görsel kimlik özelleştirmelerini kapsar. Teknik domain doğrulama altyapısı, SSL yönetimi, CDN yapılandırması ve detaylı tema motoru ayrıca teknik analizde ele alınmalıdır.

### 6. Sorular

* “Marka ve Görsel Kimlik” ayarları MVP kapsamında hangi seviyede desteklenecek?
* İlk fazda yalnızca logo ve renk paleti mi olacak, yoksa e-posta şablonları ve aday ekranları da dahil edilecek mi?
* İç kullanıcı ekranları ve aday ekranları için ayrı marka ayarları yapılabilecek mi?
* Müşteri, HumanOre markasını tamamen gizleyebilecek mi, yoksa belirli alanlarda “Powered by HumanOre” ibaresi yer alacak mı?
* Hangi logo formatları desteklenecek? PNG, JPG, SVG gibi formatların tamamı kabul edilecek mi?
* Logo için maksimum dosya boyutu ve önerilen çözünürlük ne olacak?
* Renk paleti kaç ana renkten oluşacak? Ana renk, ikincil renk, buton rengi ve link rengi ayrı ayrı tanımlanacak mı?
* Sistem düşük kontrastlı renk seçimlerinde kullanıcıyı uyaracak mı?
* E-posta şablonları tamamen serbest şekilde mi düzenlenecek, yoksa belirli alanlar sabit mi kalacak?
* Adaylara giden e-postalarda gönderici adı müşteri markası olarak mı görünecek?
* Kariyer sayfası ilk fazda HumanOre subdomain’i üzerinden mi yayınlanacak, yoksa özel domain desteği de olacak mı?
* Özel domain bağlama bu sürümde desteklenecek mi, yoksa enterprise paket kapsamında sonraki faza mı bırakılacak?
* Her tenant yalnızca tek marka kimliği mi kullanacak, yoksa aynı şirket altında birden fazla marka veya alt şirket için farklı görünümler desteklenecek mi?
* Marka ayarlarında yapılan değişiklikler hemen yayına mı alınacak, yoksa “Taslak / Yayınla” mantığı olacak mı?
* Marka değişikliklerinin geçmiş e-postalara veya eski başvuru sayfalarına etkisi olacak mı?
