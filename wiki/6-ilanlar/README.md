# 6. İlanlar

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/212795400/6.+lanlar
> Son güncelleme: Haz 10, 2026
> Page ID: 212795400

---

1. **Genel Bakış**

“İlanlar” ekranı, tenant bazlı işe alım süreçlerinde oluşturulan tüm ilanların merkezi olarak listelendiği ve yönetildiği ana sayfadır. Bu ekran üzerinden kullanıcılar ilan oluşturma, düzenleme, başvuru görüntüleme ve ilan detaylarına erişim sağlayabilir.

Ekran, işe alım operasyonunun ana yönetim alanıdır ve İK ekiplerinin açık pozisyonları operasyonel olarak takip edebilmesini sağlar. İlanların yayın durumu, kalan yayın süresi, başvuru yoğunluğu, departman bilgisi ve sorumlu kullanıcı gibi kritik bilgiler bu ekran üzerinden merkezi olarak yönetilir. Sistem tenant bazlı çalıştığı için kullanıcılar yalnızca yetkili oldukları ilanları görüntüleyebilir ve işlem yapabilir.

2. **Sayfada Neler Var**

**2.1.           İlanlar Ekranı**

Sistemdeki tüm ilanların listelendiği ana tablodur.

Tablo alanları:

·         Referans Numarası

·         İlan Başlığı

·         Pozisyon Bölgesi

·         Çalışma Modeli

·         Kıdem Düzeyi

·         Çalışma Şekli

·         Yayın Tarihi

·         İlan Durumu (Yayında(Published) / Taslak/ Onay Bekliyor/ Kapalı (Closed)/Duraklatıldı (Paused)/Reddedildi (Rejected)/Arşivlendi (Archived))

·         İşe Alım Sorumlusu (Default olarak ilanı giren kullanıcı seçilsin)

·         Başvuru Sayısı (tıklanabilir)

·         Kalan Süre(Gün Bazlı): Kalan süreye göre renklendirme yapılmalıdır. 

·         Departman

**İlan Durumları**

* Taslak (Draft)
* Onay Bekliyor (Pending Review)
* Yayında (Published)
* Kapalı (Closed)
* Duraklatıldı (Paused)
* Reddedildi (Rejected)
* Arşivlendi (Archived)
* Onaylandı(Approved): Onaylanmış fakat yayına çıkmamış ilan durumudur

**Kalan Süre (Gün Bazlı)**

İlanın yayın bitiş tarihine kalan süreyi gösterir.

Sistem:

* mevcut tarih ile ilan bitiş tarihi arasındaki farkı hesaplar,
* kalan süreyi gün bazlı gösterir,
* görsel renklendirme(sayının renklendirilmesi) ile kullanıcıyı bilgilendirir.

Örnek:

* 15 Gün Kaldı
* 3 Gün Kaldı
* Süresi Doldu

**Renk Kuralları**

* Yeşil → 7 günden fazla
* Sarı/Turuncu → 3-7 gün arası
* Kırmızı → 0-3 gün arası
* Gri → Yayında değilse

**2.2.           Filtreleme Alanları**

Kullanıcıların ilanları daraltarak aramasını sağlayan alanlardır:

* Tarih Aralığı (ilan yayınlanma tarihi)
* İlan Bitiş Süresi : Kalan Süre(Gün Bazlı) alanına göre filtreleme yapar.(3 gün, 7 gün vb.)
* İlan Sorumlusu
* Referans Numarası
* İlan Başlığı
* Pozisyon Bölgesi
* Çalışma Modeli
* Kıdem Düzeyi
* Çalışma Şekli
* Engelli İlanı
* İlan Durumu
* Departman

**Aksiyonlar**

* Liste üzerinde sadece “Düzenle” butonu bulunur.
* Önizleme işlemi ilan adına tıklanarak yapılır.
* Diğer aksiyonlar ilan detay ekranına taşınmıştır.

**Başvuru Sayısı Alanı**

* Rakamsal olarak gösterilir.
* Tıklanabilir yapıdadır.
* İlgili ilanın başvuru sayısına tıklandığında başvurular popup olarak görüntülenir.
* Eğer kullanıcı başvuru detayını görüntülemek isterse detaylı görüntüle butonu aracılığıyla başvurular ekranına yönlendirilir. Ve ilgili ilana gelen başvuruları “Başvurular” ekranından inceler. 

**Onay Mekanizması Notu**

İlan pasife alınırken sistem onay mekanizması gerektirip gerektirmediğini tenant bazlı kontrol eder. Onay gerekiyorsa işlem önce onaya düşer.

3. **Kullanıcı Hikayeleri**

* Bir İK Uzmanı olarak ilanları listelemek istiyorum, çünkü açık pozisyonları hızlıca yönetmek istiyorum.
* Bir İK Uzmanı olarak ilan başvuru sayısına tıklayarak adayları görmek istiyorum, çünkü ilana gelen adaylara hızlı erişmek istiyorum.
* Bir Departman Yöneticisi olarak yalnızca bana atanmış ilanları filtrelemek istiyorum, çünkü kendi birimimle ilgili ilanları takip etmek istiyorum.
* Bir İK Yöneticisi olarak süresi dolmak üzere olan ilanları görmek istiyorum, çünkü ilanların kapanmadan önce güncellenmesini veya uzatılmasını sağlamak istiyorum.
* Bir İK Uzmanı olarak süresi dolmak üzere olan ilanları görmek istiyorum, çünkü işe alım operasyonumu kritiklik seviyesine göre planlamak istiyorum

4. **Kullanıcı Akışları**

**İlan Listeleme ve Filtreleme**

1. Kullanıcı “İlanlar” ekranına gider.
2. Sistem tüm ilanları tablo halinde listeler.
3. Kullanıcı filtre alanlarından kriter seçer.
4. Sistem filtrelenmiş ilanları gösterir.

**İlan Önizleme**

1. Kullanıcı ilan başlığına tıklar.
2. Sistem ilan detay görünümünü açar.(Sadece önizleme için popup açılması?)
3. Kullanıcı ilan içeriğini görüntüler.

**Başvuru Listeleme**

1. Kullanıcı **Başvuru Sayısı** alanına tıklar.
2. Sistem ilgili ilanın başvuru ekranına yönlendirir.
3. Başvurular liste/kanban halinde görüntülenir.

**5.Notlar**

* İlanlar tenant bazlıdır ve yalnızca yetkili kullanıcılar tarafından görüntülenebilir.
* “İşlemler” sütunu kaldırılmıştır; sadece düzenleme aksiyonu liste ekranında tutulur.
* Önizleme işlemi ayrı buton yerine ilan başlığı üzerinden yapılır.
* Başvuru sayısı tıklanabilir bir navigasyon alanıdır.

6. **Sorular**

* Başvuru popup ekranında hangi aday bilgileri gösterilecek?
