# 17. Lokalizasyon ve Dil Desteği

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/212041743/17.+Lokalizasyon+ve+Dil+Deste+i
> Son güncelleme: Haz 09, 2026
> Page ID: 212041743

---

# 1. Genel Bakış

Sistem genelinde dil desteğinin nasıl çalıştığını tanımlar. HumanOre çok tenant'lı ve çok uluslu kullanıma açık bir platform olduğu için dil esnekliği önemlidir.

Lokalizasyon üç katmanda ele alınır: **arayüz metinleri** (sistem yönetir, dil dosyalarında tutulur), **tenant içeriği** (tenant her dilde ayrı oluşturur, sistem otomatik çevirmez), **kullanıcının dil tercihi** (kullanıcı seçer, sistem hatırlar).

**Lokalizasyon** **altyapısı** (çeviri sistemi, tarih ve sayı format kuralları, saat dilimi, dil tespit hiyerarşisi) ürün geliştirme sürecinin başında entegre edilir. Sonradan eklenmesi ciddi refactoring gerektirir.

# 2. Sayfada Neler Var

### Desteklenen Diller (MVP)

* Türkçe (varsayılan)
* İngilizce

İlk sürümde bu iki dil desteklenir. Sonraki sürümlerde Almanca, Fransızca, Arapça gibi diller değerlendirilebilir. Yeni dil eklendiğinde sistem genelindeki tüm metinlerin (arayüz, mail şablonu, sistem mesajları) o dile çevrilmesi gerekir.

### Dil Tespit ve Seçim Hiyerarşisi

Sistem kullanıcıya hangi dili göstereceğine şu sıraya göre karar verir:

1. **Kullanıcı tercihi:** En yüksek öncelik kullanıcının kendi seçimidir. Giriş yapmış kullanıcı için bu tercih hesap profilinde saklanır ve cihazdan bağımsız çalışır. Giriş yapmamış kullanıcı için son manuel dil seçimi cookie veya localStorage'da tutulur ve aynı tarayıcıda korunur.
2. **Tarayıcı dili:** Kullanıcı tercihi yoksa sistem tarayıcının `Accept-Language` header'ına bakar. Bu header tarayıcı veya işletim sistemi ayarlarındaki dil sıralamasını taşır. Sistem listedeki ilk desteklediği dili kullanır; böylece aday manuel seçim yapmasa bile kendi anadiline yakın bir deneyim ile karşılaşır.
3. **Tenant varsayılan dili:** Tarayıcı dilinin değeri sistem tarafından desteklenmiyorsa (örneğin Almanca tarayıcı kullanan biri, sistem yalnızca Türkçe ve İngilizce destekliyorsa), ziyaret edilen tenant'ın Sistem Ayarları'nda tanımladığı varsayılan dil kullanılır.
4. **Sistem fallback dili:** Yukarıdaki kuralların hiçbiri eşleşmezse sistem Türkçe'ye düşer. Bu son güvence katmanıdır; kullanıcı her durumda boş veya hatalı bir arayüzle karşılaşmaz.

Bu hiyerarşi tüm kullanıcılar (iç kullanıcı, aday) için geçerlidir.

### Tenant Tarafında Dil Ayarları

Sistem Ayarları altındaki **Lokalizasyon ve Dil Ayarları** sayfasında Tenant Admin aşağıdaki ayarları yapar:

* **Varsayılan Tenant Dili:** Tenant uygulamasının başlangıç arayüz dili. Yeni eklenen iç kullanıcılar bu dili görür. Aday için fallback dil olarak da kullanılır.
* **Aktif Diller:** Tenant'ın kullanmaya açtığı dillerin listesi. Pasif diller arayüz dil seçicisinde görünmez. Sistemde desteklenen her dil burada tenant tarafından aktif edilebilir veya pasif bırakılabilir.
* **Saat Dilimi:** Tenant'ın merkezi saat dilimi (örneğin Europe/Istanbul). Sistem bildirimleri, mülakat saatleri ve raporlardaki tarihler bu zaman dilimine göre gösterilir.
* **Tarih ve Sayı Formatı:** Tenant genelinde standart format tercihi. Genelde dil seçimine bağlı otomatik gelir ancak tenant özelleştirebilir.

### İç Kullanıcı Dil Seçimi

İç kullanıcı (İK Uzmanı, Tenant Admin gibi) sağ üstteki **Profil Menüsü** altında bir dil seçicisi görür. Tenant Admin tarafından aktif edilmiş diller arasından seçim yapar. Seçim:

* Anında uygulanır; sayfa yenilenmeden arayüz değişir.
* Kullanıcının hesap profiline kaydedilir; aynı hesapla farklı cihazlardan girildiğinde aynı dil gösterilir.
* Tenant Admin'in tenant varsayılan dilini değiştirmesi, mevcut kullanıcıların seçimini etkilemez.

### Aday Tarafı Dil Davranışı

Aday tarafında dil davranışı iç kullanıcıya göre daha esnek olmalıdır. Sistem aşağıdaki kuralları izler:

* **Giriş yapmamış aday:** İlk ziyarette sistem dil tespit hiyerarşisini uygular (yukarıdaki sıraya göre). Aday tarayıcı dilinin desteklendiği dilde sayfayı görür; desteklenmiyorsa tenant'ın varsayılan diline düşer.
* **Manuel dil değiştirme (giriş yapmadan):** Her aday tarafı sayfasında **footer'da** veya **üst barın bir köşesinde** bir dil seçicisi yer alır. Aday istediği an dili değiştirebilir; seçim cookie/localStorage'a kaydedilir ve sonraki sayfalarda korunur.
* **Giriş yaptıktan sonra:** Aday Hesabım sayfasındaki dil ayarından kalıcı tercihini belirler. Bu tercih hesabına kaydedilir; sonraki ziyaretlerde (farklı cihaz dahil) aynı dil gösterilir.
* **Anlık dil değiştirme (giriş yaptıktan sonra):** Adayın oturumu açıkken de footer'daki veya üst bardaki dil seçicisi çalışır. Bu seçim hem o oturumda uygulanır hem de Hesabım'daki kalıcı tercihi günceller.

### İlan Dili ve Çok Dilli İlanlar

Her ilan bir varsayılan dile sahiptir; bu dil ilan oluşturulurken seçilir. Tenant aynı pozisyonu birden fazla dilde sunmak isterse, ayrı ilan oluşturmak yerine **mevcut ilanın dil varyasyonu** olarak ekler. İlan tek bir varlık olarak yaşar; sadece başlık, açıklama, gereksinimler gibi metin alanları dil bazında tutulur. Departman, maaş aralığı, statü gibi ortak alanlar tek yerde yönetilir.

İK Uzmanı ilan düzenleme ekranında **Diller sekmesi** görür: "Türkçe (Varsayılan)", "İngilizce" gibi. Hangi dillerde yayınlamak istiyorsa o sekmeyi doldurur; doldurulmayan diller ilanda yer almaz.

Aday tarafında her aktif dil için ayrı URL üretilir (`/tr/ilan/123`, `/en/job/123`). Hepsi aynı ilanın farklı dil gösterimidir; başvuru tek bir havuza düşer. URL'ler arasında hreflang etiketleri otomatik olarak kurulur. Bu yaklaşım Teamtailor, Pinpoint gibi modern ATS'lerin standartıdır.

### Sistem Mailleri ve Bildirimler

Sistem mailleri (davet, mülakat daveti, sözleşme bildirimi gibi) kullanıcının dil tercihine göre yazılır. Tercih bilinmiyorsa tenant'ın varsayılan dili kullanılır.

Tenant her mail tipi için her aktif dilde **ayrı bir şablon** oluşturur. Örneğin Türkçe ve İngilizce aktif olan bir tenant'ın "Mülakat Daveti" şablonunun hem Türkçe hem İngilizce versiyonu olur. Şablonlar Sistem Ayarları altındaki E-Posta Şablonları'nda yönetilir. Push bildirimleri ve uygulama içi bildirimler de aynı kurala tabidir.

### Tarih, Saat, Sayı ve Para Birimi Formatları

Tüm tarih, saat, sayı ve para birimi gösterimleri kullanıcının diline ve tenant'ın saat dilimine göre lokalize edilir:

|  | Türkçe | İngilizce |
| --- | --- | --- |
| Tarih | 15 Mayıs 2026 | May 15, 2026 |
| Saat | 14:30 | 2:30 PM |
| Sayı | 1.000,50 | 1,000.50 |
| Para birimi | ₺1.000,00 | $1,000.00 |

Saat dilimi gösterimi: "15.05.2026, 14:30 (TRT)".

### SEO ve URL Yapısı

Aday tarafı public olduğu için lokalizasyonun SEO etkisi vardır:

* Her dil versiyonu için ayrı bir URL kullanılır (`/tr/ilan/123`, `/en/job/123` gibi).
* HTML `<head>` içine her dil için **hreflang** etiketi eklenir. Bu etiket Google'a "bu sayfanın Türkçe versiyonu şurada, İngilizcesi şurada" sinyalini verir ve duplicate content sorununu önler.
* Sitemap her dil için ayrı bir bölüm içerir.
* HTML `lang` attribute'u her sayfanın sunulduğu dile göre belirlenir; ekran okuyucular bunu kullanır.

## 3. Kullanıcı Hikayeleri

* Bir Tenant Admin olarak, sistemin varsayılan dilini değiştirebilmek istiyorum, çünkü iç iletişim dilim Türkçe'den farklı olabilir.
* Bir İK Uzmanı olarak, sistemi kendi tercih ettiğim dilde kullanabilmek istiyorum, çünkü ekipteki herkesin tercihi aynı değil.
* Bir aday olarak, tenant'ın kariyer sayfasına geldiğimde sayfayı kendi dilimde görmek istiyorum, çünkü farklı bir dilde başlamak hata yapma riskimi artırıyor.
* Bir aday olarak, sistemin bana tahmin ettiği dili istemiyorsam tek tıkla başka bir dile geçebilmek istiyorum, çünkü birden fazla dilde rahatım ama bazılarında daha iyi başvuru yazabiliyorum.
* Bir aday olarak, sistem maillerini ana dilimde almak istiyorum, çünkü süreç bilgisini hızlı kavramam gerekiyor.
* Bir Tenant Admin olarak, aynı pozisyon için hem Türkçe hem İngilizce ilan açabilmek istiyorum, çünkü hedef kitlem her iki dili de konuşan adaylar.
* Bir geliştirici olarak, arayüz metinlerinin çeviri dosyaları üzerinden yönetilmesini istiyorum, çünkü kod içine gömülü metin yeni dil eklemeyi imkansız hale getirir.

## 4. Kullanıcı Akışları

**Tenant'ın varsayılan dilini değiştirme**

1. Tenant Admin Sistem Ayarları > Lokalizasyon sayfasına gider.
2. "Varsayılan Tenant Dili" alanından yeni bir dil seçer ve "Kaydet" butonuna basar.
3. Sistem, mevcut kullanıcıların dil tercihinin etkilenmediğini, ayarın yeni eklenen kullanıcılar ve aday tarafı fallback'i için geçerli olduğunu bildirir.

**Bir kullanıcının kendi dilini değiştirmesi**

1. İç kullanıcı sağ üstteki profil menüsünden, aday footer'daki seçiciden veya Hesabım sayfasından dil seçer.
2. Arayüz anında yeni dilde yenilenir ve seçim hesap profiline kaydedilir.

**Adayın ilk ziyaretinde dil tespiti**

1. Aday kariyer sayfasına bir bağlantı üzerinden gelir.
2. Sistem dil tespit hiyerarşisini uygular: tarayıcı dili desteklenen bir dilse onu kullanır; yoksa tenant'ın varsayılan diline düşer.
3. Aday istediğinde footer'daki seçici ile değiştirebilir.

**Mevcut ilana yeni dil varyasyonu ekleme**

1. İK Uzmanı ilan düzenleme sayfasına gider.
2. Diller sekmesinden "Yeni dil ekle" aksiyonunu seçer.
3. Eklenecek dili (örneğin İngilizce) seçer.
4. Açılan formda başlık, açıklama, gereksinimler gibi metin alanlarını o dilde doldurur.
5. "Kaydet" butonuna basar; yeni dil varyasyonu yayına alınır ve hreflang etiketleri otomatik güncellenir.

## 5. Notlar

* Sistem arayüzünün metinleri merkezi çeviri dosyalarında tutulur (i18n). Metinler doğrudan koda gömülü olmaz; her metin bir çeviri anahtarına bağlanır. Çevirisi olmayan metin için sistem fallback diline (Türkçe) düşer.
* Tenant'ın oluşturduğu içerikler (ilan, e-posta şablonu, sözleşme metni, departman adı) sistem tarafından otomatik çevrilmez. Tenant aynı içeriğin farklı dil versiyonlarını ayrı ayrı oluşturur.
* Sağdan sola yazılan diller (Arapça, İbranice) MVP'de desteklenmez. Sistem altyapısı (CSS, layout) RTL eklemeyi mümkün kılacak şekilde tasarlanır.
* Mail şablonu fallback davranışı: kullanıcının dilinde şablon yoksa tenant varsayılan dilindeki şablon, o da yoksa sistem fallback diline (Türkçe) düşülür.
* HTML `lang` attribute'u her sayfanın sunulduğu dile göre ayarlanır; SEO ve ekran okuyucu erişilebilirliği için kritiktir.
* KVKK aydınlatma metni ve onay kutuları adayın gördüğü dilde sunulur. Tenant her dilde KVKK metnini ayrıca sağlamak zorundadır.
* Geliştirme tarafında standart bir i18n kütüphanesi kullanılır (`react-i18next` veya `next-intl` gibi). Çeviri dosyaları JSON formatında, dil bazında bölünmüş halde tutulur.
* İlan dil varyasyonları tek bir Job kaydı üzerinden yönetilir; her dil için ayrı bir kayıt oluşturulmaz. Başvurular, raporlama ve durum yönetimi tek bir pozisyon kavramı üzerinden çalışır.

# 8. Sorular

* İlk sürümde hangi diller desteklenecek?
* Adayın CV'si ilanın dilinden farklı olduğunda sistem ne yapar? İK Uzmanı tarafında bu durum nasıl gösterilir?
* Aday tarafında URL yapısı `/tr/ilan/123` gibi yol bazlı mı, parametre bazlı mı, yoksa subdomain (`tr.kariyer.borusan.com`) mı? SEO açısından farklı sonuçları var.
* Sözleşme metinleri her dilde ayrı şablon olarak mı tutulur? Aday Türkçe başvuru yaptı ama sözleşme metni İngilizce ise ne olur?
* Çevirilerin tutarlılığı için bir çeviri rehberi (style guide) hazırlanmalı mı?
* RTL desteği ilk sürümde gerekli mi?
* Saat dilimi (timezone) yönetimi nasıl çalışmalı: sadece tenant bazlı (tenant'ın saat dilimi herkes için geçerli), sadece kullanıcı bazlı (her kullanıcı kendi seçer), yoksa hibrit (veri UTC saklanır, tenant referans timezone tanımlar, kullanıcı isterse Hesabım'dan kendi timezone'unu seçebilir; aynı mülakat farklı kullanıcılara kendi yerel saatinde gösterilir) mi? Hibrit yaklaşım Google Calendar, Cal.com gibi modern uygulamaların standardıdır; uzaktan çalışan ekipler ve farklı ülkelerdeki adaylar için kritiktir. MVP'de kullanıcı timezone tercihinin UI'da yer alıp almayacağı kararı verilmeli.
