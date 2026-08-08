# 10. Takvim

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/212402192/10.+Takvim
> Son güncelleme: dün 1:58 ÖS
> Page ID: 212402192

---

## 1. Genel Bakış

Takvim sayfası; İK ekipleri, iç paydaşlar (departman yöneticileri, teknik görüşmeciler) ve adaylar arasında gerçekleştirilecek mülakatların ve işe alım süreçlerine bağlı etkinliklerin planlanmasını ve görüntülenmesini sağlayan merkezi zaman yönetimi ekranıdır.

Sayfa temel olarak; **Microsoft Teams ve Outlook takvim entegrasyonu** altyapısıyla çalışır. Manuel müsaitlik işaretleme eforunu ortadan kaldırarak; İK personelinin, adayların ve mülakata katılacak diğer şirket içi yetkililerin ortak müsait zamanlarını otomatik olarak koordine eder ve ilgili etkinlikleri takvim üzerinden canlı olarak yönetir.

Takvim yapısı aylık görünüm üzerine kuruludur; etkinlik yoğunluğu ve katılımcıların doluluk durumları görsel olarak gün bazında gösterilir.

## 2. Sayfada Neler Var

### Yaklaşan Etkinlik Bildirim Yazısı

* Takvim yazısı altında yaklaşan etkinliğin uyarısı verilir. Bu yazı, Outlook takviminden beslenerek anlık ve dinamik olarak güncellenir.

### Üst Özet Kartları

Sayfanın üst bölümünde İK süreçlerine ve entegre takvim verilerine dair hızlı metrikler yer alır:

* **Bugünkü Etkinlik Sayısı:** O gün planlanmış toplam Teams ve mülakat sayısı.
* **Bu Hafta Görüşme Sayısı:** Mevcut hafta içindeki toplam randevu yoğunluğu.
* **Hatırlatma Sayısı:** İK uzmanının kendisine veya ilan kapanışlarına kurduğu anımsatıcılar.
* **Online Görüşme Sayısı:** İlk aşama olan online mülakatlarının haftalık/aylık toplamı.
* **Yüzyüze Görüşme Sayısı:** Yüzyüze olan görüşmelerin aylık toplamı.
* **Aylık Kalan Etkinlik Sayısı:** Ayın geri kalanındaki planlı iş yükü.

### Mülakat Tipi ve Katılımcı Filtreleri

Takvim üzerindeki yoğunluğun daraltılmasını sağlar:

* **Filtre Seçenekleri:** Hepsi, Bloke edilmiş zaman, Yüz yüze mülakat, Telefon görüşmesi, Online görüşme (Teams).
* **Katılımcı/Yönetici Dropdown Filtresi :** İlgili katılımcı ile olan görüşmeleri filtreleyebilir.

### Arama Alanı

Kullanıcının takvim içerisindeki etkinlikleri hızlı şekilde bulmasını sağlar.

* **Arama Kapsamı:** Etkinlik adı, Aday adı, İlan adı vb.
* Arama alanı ile birlikte tüm filtreleri temizleyen **"Sıfırla"** aksiyon butonu bulunur.

### Takvim Görünümü

Sayfanın ana bileşenidir ve Outlook senkronizasyonuyla dinamik çalışır.

* Aylık görünüm (varsayılan) ve haftalık görünüm seçeneği (toggle).
* **Akıllı Katman (Smart Overlay):** Gün bazlı yoğunluk göstergesinde sadece mülakatlar değil, katılımcıların Outlook'taki dolu/boş zamanları da referans alınır. Haftalık görünümde Outlook'ta dolu olan saat dilimleri flanık/gri (disabled) görünür.
* Etkinlik bulunan günlerde görsel highlight ve seçili günün detay vurgusu (tıklanabilir yapı).

### Seçilen Gün Paneli (Sol Panel)

İK uzmanının seçtiği güne ait etkinlik kartlarını ve kişisel Outlook bloklarını gösterir.

**İçerik:**

* Seçilen tarih bilgisi
* O güne ait etkinlik kartları.

**Etkinlik Kartı Detayları:**

* Etkinlik tipi
* İlan adı
* Aday adı-soyadı (Aday profil sayfasına yönlendirir tıklanınca)
* Katılımcılar
* Görüşme saat bilgisi
* "Teams Toplantısına Katıl" hızlı aksiyon linki oluşur

Eğer etkinlik yoksa "Etkinlik yok" boş durum (empty state) görseli.

### Önümüzdeki Görüşmeler Paneli (Sağ Panel)

Yaklaşan etkinlikleri (önümüzdeki ilk 5 etkinliği mesela) listeler.

**İçerik:**

* Seçilen tarih bilgisi
* Yaklaşan etkinlik kartları.

İçerik:

* Etkinlik tipi
* Pozisyon adı (varsa)
* Aday adı-soyadı
* Katılımcılar
* Görüşme saat bilgisi

Bu panel kullanıcıya ileriye dönük planlama görünürlüğü sağlar.

‌

### Takvim Navigasyonu ve Senkronizasyon

* Ay ileri/geri geçiş butonları, **"Bugün"** butonu, ay ve yıl başlığı (Örn: Haziran 2026).
* **Takvim Senkronizasyon İkonu:** Outlook ile bağlantı durumunu (Bağlı/Bağlantı Kesildi) ve son senkronizasyon zamanını gösteren durum göstergesi.//Saatlik bir senkronizasyon olacak
* “**Şimdi Senkronize Et**” butonu ile kullanıcılar sekme değişmesine ya da sayfa yenilenmesine gerek kalmadan hızlıca takvimi senkronize edebilmeli.

### **Zamanı Bloke Et Aksiyonu**

İK uzmanının, Outlook takvimine gitmesine gerek kalmadan doğrudan bu ekran üzerinden kendisi için müsait olmayan zaman dilimleri yaratmasını sağlar.

* **Buton Konumu:** Takvim sağ üst köşesi.
* **Zaman Bloke Etme Modalı (Pop-up İçeriği):**

    * Başlık / Açıklama alanı (Örn: Özel Proje, İzinli, Eğitim vb.)
    * Başlangıç-Bitiş Tarihi ve Saat aralığı
    * "Tüm Gün" Seçeneği (Toggle)
    * "Gizli (Private) Etkinlik" Seçeneği (Checkbox): Seçildiğinde, Outlook üzerinde etkinliğin içeriği diğer şirket çalışanlarından gizlenir, sadece "Meşgul" olarak görünür.
    

### İlan Bazlı Müsaitlik

Takvim ekranının sağ üst bölümünde, **Zamanı Bloke Et** butonunun yanında **İlan Bazlı Müsaitlik** aksiyonu bulunur.

Bu özellik sayesinde İK uzmanı, belirli tarih ve saat aralıklarını yalnızca seçilen iş ilanlarına başvuran adaylar için uygun hale getirebilir.

İlan Bazlı Müsaitlik aksiyonu seçildiğinde kullanıcıya bir modal açılır.

### İlan Bazlı Müsaitlik Modalı

Modal içerisinde aşağıdaki alanlar yer alır:

* Başlangıç Tarihi
* Bitiş Tarihi
* Başlangıç Saati
* Bitiş Saati
* **Tüm Gün** seçeneği (Toggle)
* **İlanlar** (Multi Select Dropdown)

İlanlar alanında kullanıcının erişim yetkisine sahip olduğu aktif ilanlar listelenir.

Varsayılan olarak **Tüm İlanlar** seçili gelir.

Kullanıcı isterse **Tüm İlanlar** seçimini kaldırarak bir veya birden fazla ilan seçebilir.

Kaydedilen ilan bazlı müsaitlik yalnızca seçilen ilanlara başvuran adaylara gösterilir.

Seçilmeyen ilanlara başvuran adaylar ilgili tarih ve saat aralığını uygun zaman olarak görüntüleyemez.

Bu yapı sayesinde İK uzmanı belirli gün veya saatlerini yalnızca belirli işe alım süreçlerine ayırabilir.

Örneğin;

* Pazartesi günü yalnızca **Senior Backend Developer**
* Salı günü yalnızca **UI/UX Designer**
* Çarşamba günü tüm ilanlar

için ilan bazlı müsaitlik tanımlanabilir.

## 3. Kullanıcı Hikayeleri

* Bir İK uzmanı olarak, planlanmış tüm görüşmeleri tek ekrandan görüntülemek istiyorum, çünkü günlük iş yükümü yönetmek istiyorum.
* Bir İK uzmanı olarak, müsait olduğum zamanları yalnızca belirli iş ilanları için ayırmak istiyorum, çünkü aynı gün içerisinde farklı işe alım süreçlerini birbirinden bağımsız yönetebilmek istiyorum.
* Bir İK uzmanı olarak, Outlook tarafından belirlenen müsait zamanlarımı yalnızca belirli iş ilanlarına açmak istiyorum, çünkü aynı gün içerisinde farklı işe alım süreçlerini birbirinden bağımsız yönetebilmek istiyorum.
* Bir İK uzmanı olarak, belirli bir ilan için tanımladığım müsait zamanların diğer ilanlara başvuran adaylara gösterilmemesini istiyorum, çünkü kapasitemi ilgili işe alım sürecine ayırmak istiyorum.
* Bir İK uzmanı olarak, varsayılan olarak tüm ilanların müsait zamanlarımı kullanabilmesini ancak gerektiğinde bunu ilan bazında sınırlandırabilmeyi istiyorum, çünkü standart çalışma düzenimi korurken ihtiyaç halinde planlama yapabilmek istiyorum.
* Bir İK uzmanı olarak, belirli bir ilan için oluşturduğum müsaitliklerin diğer ilanlara başvuran adaylara gösterilmemesini istiyorum, çünkü kapasitemi ilgili işe alım sürecine ayırmak istiyorum.
* Bir İK uzmanı olarak, varsayılan olarak tüm ilanların müsaitliklerimi kullanabilmesini ancak gerektiğinde bunu ilan bazında sınırlandırabilmeyi istiyorum, çünkü ekstra tanımlama yapmadan standart çalışma düzenimi koruyabilmek istiyorum.
* Bir İK uzmanı olarak, mülakat planlarken katılımcıların müsaitlik durumlarını otomatik görmek istiyorum, çünkü uygun zamanı manuel olarak araştırmak istemiyorum.
* Bir İK uzmanı olarak, ortak uygun zaman bulunamadığında alternatif planlama seçenekleri görmek istiyorum, çünkü sürecin durmasını istemiyorum.//süreç içerisinde
* Bir İK yöneticisi olarak, yaklaşan görüşmeleri ve ekip yoğunluğunu görüntülemek istiyorum, çünkü kaynak planlamasını doğru yapmak istiyorum.
* Bir İK uzmanı olarak, adaya gönderilen mülakat davetinin durumunu takip etmek istiyorum, çünkü adayın görüşme zamanını seçip seçmediğini görebilmek istiyorum. //durum takibi olmalı burada mülkatın oluşturulduğu aşamada durum kontrolü olmalı veriler oradan çekilmeli.

## 4. Kullanıcı Akışları

### Takvim Üzerinden Etkinlik Görüntüleme

1. Kullanıcı Takvim sayfasını açar.
2. Sistem kullanıcının etkinliklerini ve takvim verilerini yükler.
3. Takvim aylık görünümde açılır.
4. Kullanıcı bir gün seçer.
5. Sistem seçilen güne ait etkinlikleri seçilen gün paneli içerisinde görüntüler.

---

### Etkinlik Türüne Göre Filtreleme

1. Kullanıcı etkinlik filtresini seçer.
2. Sistem filtre kriterlerini uygular.
3. Takvim görünümü güncellenir.
4. Yalnızca ilgili etkinlikler görüntülenir.

---

### Takvim İçerisinde Arama Yapma

1. Kullanıcı arama alanına metin girer.
2. Sistem eşleşen etkinlikleri bulur.
3. Sonuçlar takvim üzerinde görüntülenir.

---

### İlan Bazlı Müsaitlik Oluşturma

1.Kullanıcı Takvim sayfasını açar.

2.Kullanıcı **İlan Bazlı Müsaitlik** butonuna tıklar.

3.Sistem kullanıcıya İlan Bazlı Müsaitlik oluşturma modalını açar.

Kullanıcı;

* Aktif İlanlar(Multi Select Dropdown)
* Başlangıç Tarihini
* Bitiş Tarihini
* Başlangıç Saatini
* Bitiş Saatini

belirler.

4.Gerekirse **Tüm Gün** seçeneğini aktif hale getirir.

5.Sistem varsayılan olarak **Tüm İlanlar** seçeneğini seçili getirir.

6.Kullanıcı isterse **Tüm İlanlar** seçimini kaldırarak ilgili ilan veya ilanları seçer.

7.Kullanıcı **Kaydet** butonuna tıklar.

8.Sistem gerekli doğrulamaları gerçekleştirir.

9.Doğrulama başarılı ise ilan bazlı müsaitlik kaydını oluşturur.

10.Sistem

**"İlan bazlı müsaitlik başarıyla oluşturuldu."**

mesajını gösterir.

Adaylar mülakat planlama ekranında yalnızca başvurdukları ilana ait ilan bazlı müsaitlikleri görüntüleyebilir.

---

### Zamanı Bloke Etme Akışı

1. Kullanıcı "Zamanı Bloke Et" butonuna tıklar.
2. Sistem kullanıcıya Tarih, Saat ve Başlık/Açıklama alanlarını içeren bir form açar.
3. Kullanıcı bilgileri girer ve "Onayla" butonuna tıklar.
4. Sistem, kullanıcının "Meşgul (Busy)" etkinliğini gönderir.
5. Senkronizasyon tamamlanır, takvim görünümünde ilgili zaman dilimi gri/flanık (dolu) hale gelir.

## 5. Notlar

* Bu ekran Tenant (İç Kullanıcı) bilgi mimarisine aittir.
* Takvim modülü Microsoft Outlook ve Microsoft Teams entegrasyonu ile çalışmalıdır.
* Katılımcıların müsaitlik bilgileri Outlook takvimlerinden alınmalıdır.
* Kullanıcıların Humanore takvimi üzerinde yapacağı manuel zaman kapatma işlemleri, sistem tarafından Sistem içerisinde lokal/bağımsız bir doluluk verisi tutulur.
* İlan Bazlı Müsaitlik Kuralları:

    * İlan bazlı müsaitlik tanımlamaları Outlook takviminde yeni bir etkinlik oluşturmaz ve mevcut etkinlikleri değiştirmez.
    * Outlook yalnızca gerçek doluluk ve müsaitlik bilgisinin kaynağıdır.
    * İlan bazlı müsaitlik kuralları yalnızca Humanore tarafında tutulur.
    * Varsayılan olarak tüm müsait zaman aralıkları **Tüm İlanlar** için geçerlidir.
    * İK uzmanı isterse belirli zaman aralıklarını yalnızca seçilen ilanlara başvuran adaylara açabilir.
    * Bir zaman aralığı bir veya birden fazla ilan ile ilişkilendirilebilir.
    * Aday randevu oluştururken sistem hem Outlook uygunluk bilgisini hem de ilan bazlı müsaitlik kurallarını birlikte değerlendirir.
    * Outlook üzerinde boş görünen bir zaman aralığı, Humanore tarafında ilan bazlı kural nedeniyle bazı adaylar için uygun olarak gösterilmeyebilir.
    
* Bir mülakata birden fazla katılımcı eklenebilir.
* Mülakat oluşturulduğunda ilgili Outlook takvimlerine otomatik kayıt oluşturulmalıdır.
* Başvuru aşamalarındaki değişiklikler mülakat planlama sürecini tetikleyebilir.
* Geçmiş etkinlikler ve tamamlanan görüşmeler raporlama amacıyla saklanmalıdır.

---

## 6. Sorular

* İptal edilen mülakatlarda Outlook takvim kayıtları otomatik kaldırılacak mıdır? Evet
* Ortak müsaitlik hesaplanırken Outlook'taki özel/gizli etkinlikler dolu zaman olarak mı değerlendirilecektir? Evet
