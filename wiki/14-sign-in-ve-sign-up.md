# 14. Sign In ve Sign Up

> Kaynak: https://fabit.atlassian.net/wiki/spaces/HumanOre/pages/212205582/14.+Sign+In+ve+Sign+Up
> Son güncelleme: Haz 11, 2026
> Page ID: 212205582

---

## Sign In & Sign Up

### 1. Genel Bakış

Sign In & Sign Up ekranları, kullanıcıların sisteme güvenli şekilde giriş yapmasını ve yeni kullanıcıların platforma dahil olmasını sağlayan kimlik doğrulama alanıdır. Bu ekranlar, sistemin ilk temas noktası olduğu için kullanıcı deneyimi, erişim güvenliği ve hata yönetimi açısından kritik bir rol oynar.

Sistemde kullanıcılar farklı yöntemlerle giriş yapabilir:

* E-posta ve şifre ile giriş
* Magic link ile giriş (şifresiz erişim)

Ayrıca yeni kullanıcı oluşturma, şifre sıfırlama, e-posta doğrulama ve oturum yönetimi (session timeout) gibi süreçler bu yapı içerisinde ele alınır.

Amaç, kullanıcıların minimum sürtünme ile sisteme erişmesini sağlamak ve farklı kullanıcı tipleri için uygun giriş deneyimini sunmaktır.

## 2. Sayfada Neler Var

### Giriş Yöntemleri

#### 2.1 E-posta ve Şifre ile Giriş

Kullanıcının klasik kimlik bilgileri ile sisteme giriş yapmasını sağlar.

Alanlar:

* E-posta adresi
* Şifre
* “Giriş Yap” butonu
* “Şifremi Unuttum” bağlantısı

Hatalı giriş durumunda kullanıcıya anlaşılır bir bilgilendirme mesajı gösterilir.

---

#### 2.4 Magic Link ile Giriş (Şifresiz Giriş)

Kullanıcının sadece e-posta adresi ile giriş yapmasını sağlar.

Alanlar:

* E-posta adresi
* “Giriş Linki Gönder” butonu

Akış:

* Kullanıcı e-posta adresini girer
* Sistem kullanıcıya tek kullanımlık giriş bağlantısı gönderir
* Kullanıcı e-posta üzerinden bağlantıya tıklayarak sisteme giriş yapar

Bağlantı:

* Süre sınırlıdır
* Tek kullanımlıktır
* Süresi dolduğunda yeniden talep edilmesi gerekir

---

### 2.6 Şifremi Unuttum

Kullanıcının şifresini sıfırlamasını sağlar.

Akış:

* Kullanıcı e-posta adresini girer
* Sistem şifre sıfırlama linki gönderir
* Kullanıcı yeni şifre belirler

---

### 2.8 Session Timeout (Oturum Süresi Dolması)

Kullanıcı belirli süre işlem yapmadığında oturum sonlandırılır.

* Kullanıcı bilgilendirilir
* Tekrar giriş yapması istenir
* Mümkünse kaldığı sayfaya yönlendirme yapılır

## 3. Kullanıcı Hikayeleri

* Bir kullanıcı olarak e-posta ve şifre ile giriş yapmak istiyorum, çünkü hesabıma güvenli şekilde erişmek istiyorum.
* Bir kullanıcı olarak Google veya LinkedIn ile giriş yapmak istiyorum, çünkü hızlı ve ek şifre girmeden erişim sağlamak istiyorum.
* Bir kullanıcı olarak magic link ile giriş yapmak istiyorum, çünkü şifre hatırlamak istemiyorum.
* Bir kullanıcı olarak şifremi unuttuğumda kolayca sıfırlamak istiyorum, çünkü hesabıma tekrar erişmek istiyorum.

---

## 4. Kullanıcı Akışları

### 4.1 E-posta & Şifre ile Giriş

* Kullanıcı giriş ekranına gelir
* E-posta ve şifresini girer
* “Giriş Yap” butonuna basar
* Sistem bilgileri doğrular
* Başarılıysa kullanıcı sisteme giriş yapar
* Hatalıysa kullanıcıya bilgilendirme mesajı gösterilir

---

### 4.4 Magic Link ile Giriş

* Kullanıcı e-posta adresini girer
* “Giriş Linki Gönder” butonuna basar
* Sistem e-posta gönderir
* Kullanıcı e-postadaki linke tıklar
* Sistem kullanıcıyı otomatik olarak giriş yaptırır
* Link süresi dolmuşsa kullanıcı yeniden talep eder

---

### 4.6 Şifre Sıfırlama

* Kullanıcı “Şifremi Unuttum”a tıklar
* E-posta girer
* Sistem sıfırlama linki gönderir
* Kullanıcı yeni şifre belirler
* Sistem şifreyi günceller

---

### 4.7 Session Timeout

* Kullanıcı uzun süre işlem yapmaz
* Sistem oturumu sonlandırır
* Kullanıcı giriş ekranına yönlendirilir
* Tekrar giriş sonrası mümkünse kaldığı sayfaya döner

---

## 5. Notlar

* Magic link, sistemde şifresiz giriş alternatifi olarak desteklenmelidir
* Session timeout güvenlik nedeniyle zorunlu bir davranıştır
* Kullanıcıya gösterilen hata mesajları teknik değil yönlendirici olmalıdır
* Aynı e-posta ile birden fazla kayıt oluşturulmamalı.
* Magic link bağlantıları tek kullanımlık ve süre sınırlı olmalıdır

---

## 6. Sorular

* Aynı e-posta birden fazla tenant altında kullanılabilecek mi? Hayır
* Session timeout süresi ne olacak?
