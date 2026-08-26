# HumanOre — Mimari Analiz

> **Ürün:** HumanOre — çok kiracılı (multi-tenant) SaaS işe alım / aday takip sistemi (ATS)  
> **Kod tabanı:** `hr-react` (Next.js App Router, frontend-first yeniden yazım)  
> **Sürüm:** `0.1.22`  
> **Tarih:** 2026-08-18  
> **Kaynaklar:** kod (`src/`), `wiki/`, `docs/`, `CLAUDE.md`

Bu belge, bir mimari analizin **içermesi gereken konu başlıklarını** HumanOre bağlamına göre düzenler. Her başlığın altında (1) bölümün amacı, (2) mevcut kod tabanından gözlem, (3) doldurulması gereken boşluklar yer alır.

---

## 1. Belge bilgisi

**Ne yazılmalı:** belge sahibi, hedef kitle, güncelleme ritmi, ilişkili dokümanlar.

| Alan | Değer |
| --- | --- |
| Hedef kitle | Geliştirme ekibi, teknik lider, dış katkı sağlayan ekipler |
| İlişkili dokümanlar | [`CLAUDE.md`](CLAUDE.md), [`docs/frontend-architecture.md`](docs/frontend-architecture.md), [`docs/prd/`](docs/prd/), [`wiki/README.md`](wiki/README.md) |
| Karar kaynağı | `wiki/` (Confluence export) — yeni davranış uydurulmaz |
| Dil | Analiz Türkçe; kod/yorum/mühendislik dokümanları İngilizce; arayüz metinleri Türkçe (varsayılan i18n) |

---

## 2. Amaç ve kapsam

**Ne yazılmalı:** analizin neden yapıldığı, nelerin dahil / hariç olduğu.

- **Amaç:** mevcut frontend mimarisini, ürün spec’i ve hedef mimariyi karşılaştırarak “neredeyiz / nereye gidiyoruz / ne eksik” görünümü üretmek.
- **Kapsam (dahil):** uygulama katmanları, modül sınırları, rota grupları, i18n, RBAC/tenant hedefleri, UI/design system, DX/tooling.
- **Kapsam (hariç, henüz kodda yok):** gerçek backend, veritabanı şeması uygulaması, auth sağlayıcısı, hosting/CI pipeline, aday (candidate) ve platform admin yüzeyleri.

---

## 3. Yönetici özeti

**Ne yazılmalı:** 1 sayfalık durum özeti — olgunluk, ana risk, bir sonraki mimari adım.

- HumanOre, wiki kaynaklı bir ATS’nin **modüler Next.js 16 frontend yeniden yazımıdır**.
- **Hedef mimari** nettir: feature-based modüller, ince `app/` katmanı, tenant + RBAC her sorguda, KVKK, WCAG 2.1 AA, i18n.
- **Bugünkü gerçeklik:** yalnızca `(tenant)` iç kullanıcı kabuğu ve birkaç statik/mock modül (ilanlar, takvim, bildirimler, arama, ayarlar iskeleti) çalışır. `lib/auth`, `lib/rbac`, `lib/tenant`, `lib/db` henüz yok. Backend bağlı değildir; veriler mock.
- En kritik mimari risk: **tenant sızıntısı** ve **UI’da gizlemenin güvenlik sanılması**. Bunlar henüz sunucu tarafında uygulanamamıştır çünkü veri katmanı yoktur.

---

## 4. Ürün bağlamı ve iş hedefleri

**Ne yazılmalı:** ürün nedir, kimin problemini çözer, MVP dalgası nedir.

- **Ürün:** kiracı (şirket) bazlı işe alım süreci — ilan aç → başvuru topla/ele → adayı değerlendir.
- **MVP (PRD):** Recruiter Core Loop — Foundation + İlanlar + Başvurular + Adaylar.
- **Bu dalganın dışında (PRD):** aday arayüzleri, iş teklifi, referans, sözleşmeler, dashboard, platform admin vb. — fakat i18n / RBAC / tenant altyapısı **baştan** kurulmalıdır.
- Karar kaynağı: [`wiki/`](wiki/README.md) (87 sayfa). Mühendislik çevirisi: [`docs/prd/`](docs/prd/).

---

## 5. Paydaşlar, personalar ve kullanıcı yüzeyleri

**Ne yazılmalı:** kim kullanır, her persona hangi yüzeyde yaşar.

### 5.1 Personalar (wiki 0.2)

- İK Uzmanı, İK Yöneticisi, Departman Yöneticisi, Tenant Admin
- Aday (External User)
- Süper Admin (HumanOre çalışanı — kiracıya ait değil)

### 5.2 Yüzeyler (hedef)

| Yüzey | Route group | Politika | Kod durumu |
| --- | --- | --- | --- |
| İç kullanıcı (İK) | `(tenant)` | Desktop-first, mobilde sınırlı destek | **Var** — kabuk + kısmi sayfalar |
| Aday | `(candidate)` | Mobile-first | **Yok** |
| Platform admin | `(admin)` | Desktop-first | **Yok** |

---

## 6. Teknoloji yığını

**Ne yazılmalı:** seçilmiş teknolojiler, versiyonlar, bilinçli dışarıda bırakılanlar.

### 6.1 Kararlı (kodda mevcut)

| Katman | Teknoloji |
| --- | --- |
| Framework | Next.js 16.2 (App Router, Turbopack) |
| UI | React 19, TypeScript `strict` |
| Stil | Tailwind CSS v4, shadcn/ui (Base UI), CVA, `cn()` |
| Form / validasyon | react-hook-form, zod v4, `@hookform/resolvers` |
| i18n | next-intl v4 (TR varsayılan + EN) |
| Tema | next-themes (`light` / `dark` / `theme-1` / `theme-2`) |
| Animasyon | Motion (`motion/react`) — paylaşılan token katmanı |
| Editör | TipTap |
| İkon | lucide-react |
| Paket yöneticisi | pnpm |

### 6.2 Bilinçli olarak henüz yok

- Test runner / `test` script
- ORM / DB istemcisi
- Auth SDK
- CI/CD tanımı
- Gözlemlenebilirlik (APM, error tracking)

### 6.3 PRD’nin mühendisliğe bıraktığı seçimler

Backend, veritabanı, auth sağlayıcı, hosting — PRD dayatmaz; seçilen çözüm şunları **zorunlu** karşılamalıdır: tenant izolasyonu, sunucu tarafı RBAC, magic link auth, KVKK, audit log, sunucu tarafı sayfalama/filtre/arama, i18n.

---

## 7. Mimari stil, ilkeler ve değişmezler

**Ne yazılmalı:** hangi mimari stil, neden, bozulmaması gereken kurallar.

**Stil:** feature-based modular monolith (frontend). Domain’e göre klasörleme; teknik tipe göre (tüm component’ler bir arada) değil.

**Değişmezler (CLAUDE.md):**

1. Modüller birbirinin iç dosyasına **deep-import** yapmaz; yalnızca `@/features/<module>` barrel.
2. İş mantığı feature’da; `src/app/**` ince rota katmanıdır.
3. Varsayılan **Server Component**; `"use client"` yalnızca etkileşim için, yaprakta.
4. Form/API sınırında **zod**; `any` yok.
5. UI için **shadcn/ui** + Tailwind; inline style yok; token > hardcoded hex/px.
6. Her sorgu/mutasyon **tenant + RBAC** ile süzülür; aday verisi KVKK kapsamında role-based korunur.
7. **WCAG 2.1 AA** zorunlu.
8. Kullanıcıya görünen metin **i18n anahtarından** gelir.
9. Motion paylaşılan katmandan (`@/lib/motion`); `prefers-reduced-motion` onurlandırılır.
10. Responsiveness politika-driven: iç UI desktop-first, aday UI mobile-first.

**Bağımlılık yönü (hedef):**

```
app/  →  features/  →  lib/  →  (dış: db, sdk)
                 ↘  components/ui, components/common
```

- `lib` → `features` **yasak**
- `components/ui` → feature/lib **yasak** (primitifler saf kalır)

---

## 8. Sistem bağlamı (C4 — Context)

**Ne yazılmalı:** sistemin dış aktörleri ve dış sistemlerle ilişkisi.

```mermaid
C4Context
    title HumanOre — Sistem bağlamı (hedef)

    Person(ik, "İç kullanıcı", "İK / yönetici / tenant admin")
    Person(aday, "Aday", "İlan ve profil yüzeyleri")
    Person(super, "Süper Admin", "Platform operasyonu")

    System(ho, "HumanOre", "Çok kiracılı ATS")

    System_Ext(m365, "Microsoft 365 / Google Workspace", "Kullanıcı dizini")
    System_Ext(smtp, "SMTP", "E-posta gönderimi")
    System_Ext(channels, "İlan kanalları", "LinkedIn, Kariyer.net, kariyer sitesi")
    System_Ext(id, "Auth / Magic link", "Tek kullanımlık giriş")

    Rel(ik, ho, "İlan, başvuru, aday yönetimi")
    Rel(aday, ho, "Başvuru, profil, takvim")
    Rel(super, ho, "Kiracı / platform yönetimi")
    Rel(ho, m365, "Kullanıcı içe aktarma")
    Rel(ho, smtp, "Davet, bildirim, şablon")
    Rel(ho, channels, "İlan yayını")
    Rel(ho, id, "Oturum")
```

**Bugün:** yalnızca tarayıcı ↔ Next.js uygulaması. Dış sistemler spec’te var, kodda yok.

---

## 9. Konteyner görünümü (C4 — Container)

**Ne yazılmalı:** çalışan süreçler / deployable birimler.

**Hedef (tipik SaaS ATS):**

| Konteyner | Sorumluluk | Durum |
| --- | --- | --- |
| Next.js web uygulaması | UI, RSC, server actions | **Mevcut** (tek konteyner) |
| API / uygulama servisi | Domain kuralları, RBAC, tenant | Next.js içinde hedefleniyor; henüz yok |
| Veritabanı | Kiracıya izole kalıcı veri | **Yok** |
| Dosya / CV deposu | Aday belgeleri | **Yok** |
| E-posta / kuyruk | Magic link, bildirim | **Yok** |
| Arama indeksi | Global arama | Şimdilik istemci + mock ilan listesi |

Frontend-first strateji: tek Next.js uygulaması; veri katmanı `features/*/api` + `lib/db` ile içeri alınacak. Ayrı BFF kararı henüz alınmamış — bu bölümde netleştirilmeli.

---

## 10. Kod / katman görünümü

**Ne yazılmalı:** kaynak ağacının katmanları ve her katmanın görevi.

```
src/
  app/                 # Rota + layout (iş mantığı yok)
  features/            # Domain modülleri
  components/ui/       # shadcn primitifleri
  components/common/   # Kabuk: sidebar, header, page chrome, motion
  lib/                 # Çapraz kesen altyapı (hedef: auth, rbac, tenant, db)
  i18n/                # next-intl config + mesaj katalogları
  hooks/               # Global istemci hook’ları (ör. useIsMobile)
  config/              # Navigasyon vb. uygulama sabitleri
  styles / globals.css # Tailwind katmanları, tema token’ları
```

**Gözlem:** `src/lib/` bugün yalnızca `utils.ts` (`cn`) ve `motion.ts`. Mimari dokümandaki `auth/`, `rbac/`, `tenant/`, `db/` klasörleri henüz oluşturulmamış.

---

## 11. Dizin yapısı ve modül sınırları

**Ne yazılmalı:** bir feature’ın kanonik iskeleti ve public API kuralı.

Hedef feature iskeleti (`docs/frontend-architecture.md` + `/new-module`):

```
src/features/<module>/
  components/          # RSC varsayılan
  hooks/               # use-*.ts
  api/
    <module>.queries.ts
    <module>.actions.ts
  lib/
  types.ts
  schemas.ts
  constants.ts
  README.md
  index.ts             # PUBLIC BARREL
```

**Mevcut feature’lar:** `jobs`, `calendar`, `notifications`, `search`, `settings`.

**Sınır notu:** `jobs` en olgun; `settings` çoğunlukla nav/config + placeholder sayfalar; `search` header ⌘K paleti (ilan mock’u ile).

---

## 12. Rota ve bilgi mimarisi

**Ne yazılmalı:** URL yapısı, layout hiyerarşisi, hangi sayfanın gerçek / placeholder olduğu.

### 12.1 Layout hiyerarşisi

- `src/app/layout.tsx` — font (Inter), tema, next-intl, `<html lang>`
- `src/app/(tenant)/layout.tsx` — header + sidebar + `SearchProvider` + `PageTransition`
- `src/app/(tenant)/settings/layout.tsx` — iki panelli ayarlar kabuğu; içerik panosu `keyBy="path"` ile ayrı animate edilir
- `src/app/(tenant)/jobs/[id]/layout.tsx` — ilan detay master-detail

### 12.2 İç kullanıcı navigasyonu (wiki 4.1)

Kaynak: [`src/config/navigation.ts`](src/config/navigation.ts) — düz liste, rol sırası aynı; RBAC ile gizleme **ileride**.

| Rota | Durum |
| --- | --- |
| `/` (dashboard) | Placeholder |
| `/calendar` | Statik UI (mock) |
| `/jobs`, `/jobs/[id]/*` | En dolu yüzey (mock veri) |
| `/applications` | Placeholder |
| `/candidates` | Placeholder |
| `/reports` | Placeholder |
| `/contracts` | Placeholder |
| `/settings/*` | Kabuk + alt rotalar; içerik çoğunlukla placeholder |
| `/notifications` | Statik UI (mock) |

### 12.3 Henüz olmayan route group’lar

`(candidate)`, `(admin)`, auth (magic link) sayfaları.

---

## 13. Domain modül haritası (wiki ↔ feature ↔ durum)

**Ne yazılmalı:** spec’teki her domain’in koddaki karşılığı ve olgunluğu.

| Wiki | Feature (hedef) | Kod | Durum |
| --- | --- | --- | --- |
| 6. İlanlar | `jobs` | `src/features/jobs` | Statik / mock — liste + detay sekmeleri |
| 10. Takvim | `calendar` | `src/features/calendar` | Statik |
| 10. Bildirimler | `notifications` | `src/features/notifications` | Statik |
| 15. Global arama | `search` | `src/features/search` | Header ⌘K, mock ilan |
| 13. Sistem ayarları | `settings` | `src/features/settings` | Nav + placeholder sayfalar |
| 17. Lokalizasyon | (çapraz) | `src/i18n` | Aktif (TR/EN) |
| 7. Başvurular | `applications` | yok (rota placeholder) | İskelet |
| 8. Adaylar | `candidates` | yok | İskelet |
| 7.2 İş teklifi | `offers` | yok | Planlı |
| 7.3 Referans | `references` | yok | Planlı |
| 11. Sözleşmeler | `contracts` | yok | İskelet rota |
| 12. Dashboard | `dashboard` | yok | İskelet rota |
| 9. Mülakat ayarları | `interviews` | settings altı placeholder | Planlı |
| 5. Aday arayüzleri | `candidate-portal` | yok | Sonraki dalga |
| 1. Yetki/rol/kullanıcı/dept | `users`, `departments`, `lib/rbac` | settings placeholder | Foundation, kod yok |
| 2/3. Multi-tenant / admin | `tenants`, `admin`, `lib/tenant` | yok | Foundation kuralı var, kod yok |
| 16. White-label | `white-label` | tema token’ları kısmen | Ayarlar/brand placeholder |
| 18. Aday havuzu | — | yok | Sonraki dalga |

Modül doküman indeksi: [`docs/modules/README.md`](docs/modules/README.md). `pnpm docs:check` her `src/features/*` için doküman + indeks satırı ister.

---

## 14. Veri mimarisi

**Ne yazılmalı:** kavramsal model, sahiplik (`tenant_id`), yaşam döngüsü, soft-delete.

### 14.1 Kaynaklar

- Ürün modeli: [`wiki/0-genel-bilgiler/0.3-veri-modeli.md`](wiki/0-genel-bilgiler/0.3-veri-modeli.md)
- PRD genişletmesi: [`docs/prd/05_DATA_MODEL.md`](docs/prd/05_DATA_MODEL.md) (karar D2)

### 14.2 Hedef kurallar

- `Permission` hariç her varlık bir kiracıya aittir (`tenant_id`).
- Silme ≈ arşivleme (soft-delete); fiziksel silme istisna (KVKK).
- İlan durum makinesi kanonik (karar D3): red → Draft, yayından sonra düzenleme → review.

### 14.3 Bugünkü uygulama

- Kalıcı şema / ORM yok.
- `jobs.queries.ts`, `calendar.queries.ts`, `notifications.queries.ts` **in-memory mock**.
- Tip tanımları feature içinde (`types.ts`); zod `schemas.ts` çoğu modülde henüz yok.
- `jobs.queries.ts` içinde açık TODO: gerçek kaynağa bağlanınca tenant + RBAC filtresi zorunlu.

---

## 15. Uygulama katmanı: sorgular, mutasyonlar, validasyon

**Ne yazılmalı:** okuma/yazma sınırı, server actions, cache, hata sözleşmesi.

**Hedef:**

- Okuma: `*.queries.ts` — tenant + RBAC süzgeçli
- Yazma: `*.actions.ts` (`"use server"`) — zod ile validate
- `React.cache` ile istek içi dedupe (jobs queries’de kullanılıyor)

**Bugün:** yalnızca mock query’ler. Server action mutasyonları (oluştur/güncelle/yayınla) yok. Form sınırında zod kullanımı henüz sistemik değil.

---

## 16. Kimlik, oturum ve RBAC

**Ne yazılmalı:** auth akışı, oturum, izin modeli, UI vs sunucu kontrolü.

### 16.1 Auth (karar D1)

- İç kullanıcı: **yalnızca magic link** (şifre / sosyal giriş yok).
- Aynı e-posta birden fazla kiracıda kullanılamaz.
- Süper Admin ayrı tablo, ayrı URL, ayrı auth.
- Oturum: hareketsizlikte biter; dönüşte mümkünse son sayfaya.

**Kod:** auth rotası, session, magic-link doğrulama **yok**.

### 16.2 RBAC (wiki 1.x)

- Permission (kod-sabit, ~90 / 12 kategori — kesin liste KB-4) → Role (kiracıya ait) → User.
- Kullanıcıya **tek rol**.
- Scope: tüm kiracı / kendi departmanı (+ varyantlar).
- Varsayılan roller: Tenant Admin, İK Yöneticisi, İK Uzmanı, Departman Yöneticisi.
- UI’da gizleme **güvenlik değildir**; action katmanında tekrar doğrulanmalı.

**Kod:** `lib/rbac` yok. Navigasyon “ileride RBAC ile gizlenecek” notu taşıyor.

---

## 17. Çok kiracılı (multi-tenant) izolasyon

**Ne yazılmalı:** izolasyon stratejisi (shared DB + `tenant_id` vs ayrı şema), çözümlenme (subdomain/header/session), hata sınıfı.

- Hedef: her sorgu/mutasyon oturumdaki kiracı ile sınırlı.
- Kiracı alanları: `id, name, slug, status (active/suspended/cancelled), plan, timestamps, archived_at`.
- Askıya alınan / iptal kiracı erişimi kısıtlanır (parametrik karar D-Foundation-1).

**Kod:** `lib/tenant` yok; tenant çözümü (host/slug) yok.

---

## 18. Güvenlik, KVKK ve denetim

**Ne yazılmalı:** tehdit modeli, kişisel veri, maskeleme, audit, secret yönetimi.

- Aday PII (telefon, e-posta, CV, not) role-based korunur.
- Kalıcı silme yalnızca yasal zorunlulukta; kişisel veri temizlenir, eylemler anonimleşir.
- KVKK maskeleme matrisi (D5) bu dalgada kapsam dışı; üretim öncesi eklenmeli.
- Audit: ilan durumu, onay, aşama değişimi gibi kritik eylemler değişmez log.
- Super Admin “müşteri olarak gör” akışında tüm eylemler Super Admin adına yazılır.
- Repo kuralı: `.env` / secret dosyaları okunmaz; commit’e sır gitmez.

**Kod:** maskeleme, audit store, authz middleware yok.

---

## 19. Lokalizasyon (i18n)

**Ne yazılmalı:** üç katman, tespit hiyerarşisi, katalog yapısı, drift kontrolü.

### 19.1 Ürün kuralları (wiki 17)

1. Arayüz metni — sistem katalogları (JSON), koda gömülmez.
2. Kiracı içeriği (ilan, e-posta şablonu, sözleşme) — dil bazında kiracı üretir; otomatik çeviri yok.
3. Kullanıcı dil tercihi — profile yazılır.

MVP diller: TR (fallback) + EN. RTL MVP dışı, altyapı hazır olmalı.

Tespit (iç kullanıcı, kodda uygulanan): cookie `NEXT_LOCALE` → `Accept-Language` → (tenant default, backend gelince) → TR.

### 19.2 Kod

- `src/i18n/request.ts`, `locale-actions.ts`, `messages/{tr,en}/*.json`
- Namespace barrel: `calendar`, `common`, `editor`, `header`, `jobs`, `nav`, `notifications`, `pageHero`, `search`, `settings`, `userMenu`
- Araçlar: `pnpm i18n:scan` / `i18n:check`; skill: `/i18n-sync`

Aday yüzeyi path-based locale (`/tr`, `/en`) ile ayrı çözülecek — henüz yok.

---

## 20. UI mimarisi: tasarım sistemi, bileşenler, tema

**Ne yazılmalı:** token’lar, primitif envanteri, composite kabuk, white-label.

- Tasarım: modern minimalist, accent `#696cff`, Inter, light-first — [`docs/prd/06_DESIGN_SYSTEM.md`](docs/prd/06_DESIGN_SYSTEM.md)
- Primitifler: `src/components/ui/` (shadcn; elle yeniden yazılmaz)
- Kabuk: `app-header`, `app-sidebar`, `page-container`, `page-hero`, `data-table`, `module-placeholder`, `page-transition`
- Tema: `ThemeProvider` — `light`, `dark`, `theme-1`, `theme-2` (white-label token altyapısının tohumu)
- White-label MVP önerisi (KB-13): logo + temel palet + aday ekranı + e-posta şablonu; custom domain sonraki faz

---

## 21. Hareket (motion) ve sayfa geçişleri

**Ne yazılmalı:** otomatik geçiş, token, reduced-motion, master-detail istisnası.

- `(tenant)` altındaki her sayfa `PageTransition` ile girer (layout’ta bir kez).
- Varsayılan `keyBy="segment"` — bölüm içi gezinmede kabuk yeniden animate olmaz.
- Master-detail içerik panosu için `keyBy="path"` (settings layout örneği).
- Token: `src/lib/motion.ts` — `EASE_OUT`, `DURATION`, `pageVariants`, `fadeInUp`, stagger.
- In-page: `FadeIn`, `Stagger`, `StaggerItem`. Feature kodunda ham `motion.*` yerine primitif.

---

## 22. Responsiveness politikası

**Ne yazılmalı:** kimin hangi politika ile çizildiği, kabuğun verdiği çerçeve, bileşen kuralları.

- İç / admin: desktop-first; 375px’te taşma/örtüşme/erişilemez kontrol yok (taban, yeniden tasarım değil).
- Aday: mobile-first.
- Kabuk `md` (768px): sidebar → Sheet, header arama → ikon. `useIsMobile()` aynı eşik.
- Kural: çok sütunlu grid’e breakpoint prefix; geniş içerik `overflow-x-auto`; desktop-only `md:` arkasında.

Detay: [`docs/responsive.md`](docs/responsive.md).

---

## 23. Durum yönetimi ve istemci/sunucu sınırı

**Ne yazılmalı:** sunucu state, istemci state, URL state, cache.

- Varsayılan: RSC + sunucu fetch. Global client store (Redux/Zustand) yok ve şu an gerekmiyor.
- İstemci state örnekleri: sidebar açık/kapalı (cookie), arama paleti, son aramalar (`search` hook), tema, locale cookie.
- URL: ilan detay sekmeleri ayrı rotalar (`/jobs/[id]/detaylar` …) — paylaşılabilir durum.
- Mock query’lerde `React.cache`; gerçek cache (tag/revalidate) backend ile tasarlanmalı.

---

## 24. Entegrasyonlar ve dış sistemler

**Ne yazılmalı:** her entegrasyonun yönü, auth’u, hata/idempotency’si.

Spec’te görülenler (kod yok):

| Entegrasyon | Kullanım |
| --- | --- |
| Microsoft 365 / Google Workspace | Kullanıcı ekleme (dizin seçimi, manuel form değil) |
| SMTP | Davet magic link, bildirim, şablonlar |
| İlan kanalları | Kariyer.net, LinkedIn, şirket sitesi |
| Chatbot | Ayarlar altında yönetim (placeholder) |
| White-label e-posta | 9 şablon × aktif dil |

Bu bölüm, backend seçilince bir **entegrasyon katmanı** (adapter) kararı ile doldurulmalı; feature’ların sağlayıcı SDK’sına doğrudan bağlanması istenmez.

---

## 25. Gözlemlenebilirlik, hata yönetimi ve günlükleme

**Ne yazılmalı:** log, metrik, tracing, kullanıcıya hata, audit vs uygulama log ayrımı.

**Bugün:** standart bir observability yığını yok. Mimari analizin bu başlığı şu kararları bekler:

- Sunucu action hata sözleşmesi (kullanıcı mesajı i18n, iç detay log)
- Tenant/user id’li structured log (PII’siz)
- Audit store’un uygulama log’undan ayrılması
- İstemci error boundary + error tracking

---

## 26. Kalite güvencesi, test ve CI/CD

**Ne yazılmalı:** test piramidi, lint/type, hook’lar, merge kapıları.

**Mevcut:**

- `pnpm typecheck`, `lint`, `format`
- `i18n:check`, `docs:check` (pre-commit, i18n/docs drift uyarısı non-blocking)
- Conventional Commits hook (format uymayan mesaj **bloklanır**)
- Edit sonrası Prettier + ESLint (non-blocking)
- Review skill/agent: `/review-frontend`, `code-reviewer`, `design-reviewer`, `/a11y-audit`

**Eksik:**

- Test runner ve `test` script
- a11y otomatik test
- CI pipeline (typecheck/lint/i18n/docs/build)
- E2E (kritik akış: ilan yayınlama, başvuru aşama değişimi)

Önerilen piramit (mimari doküman): çoğunluk unit (saf logic, zod, rbac) → az entegrasyon (action + data) → birkaç e2e.

---

## 27. Dağıtım, ortamlar ve yapılandırma

**Ne yazılmalı:** ortamlar (dev/stage/prod), config stratejisi, secret, tenant routing (domain/slug).

**Bugün:** `next dev` / `next build` / `next start`. Hosting, preview ortamı, env şeması dokümante değil.

Doldurulacak kararlar: Vercel vs container, custom domain (white-label sonraki faz), `NEXT_PUBLIC_*` sınırı, kiracı çözümünün host’tan mı session’dan mı geldiği.

---

## 28. Geliştirici deneyimi ve tooling

**Ne yazılmalı:** skill/agent/hook, iskelet komutları, dokümantasyon sözleşmesi.

- Skills: `/new-module`, `/new-component`, `/spec-to-tasks`, `/commit`, `/review-frontend`, `/a11y-audit`, `/i18n-sync`, `/document-module`
- Agents: `frontend-engineer`, `code-reviewer`, `design-reviewer`, `spec-analyst`
- Modül dokümanı zorunluluğu: her `src/features/<x>` → `docs/modules/<M>.md` + indeks satırı
- Commit: Conventional Commits; scope listesi [`docs/commit-convention.md`](docs/commit-convention.md)

Bu katman, mimari tutarlılığı “hafızaya” değil **araçlara** bağlar; analizin “nasıl korunuyor?” cevabıdır.

---

## 29. Mevcut olgunluk ve boşluk analizi

**Ne yazılmalı:** hedefe göre heatmap — ne sağlam, ne iskelet, ne yok.

| Alan | Olgunluk |
| --- | --- |
| Feature-based klasörleme + barrel kuralı | Tanımlı; jobs örneği var |
| Tenant kabuğu (sidebar/header/motion/i18n) | Çalışır |
| İlanlar UI | Statik, mock veri ile görece olgun |
| Takvim / bildirim / arama | Statik |
| Başvuru / aday / dashboard / sözleşme | Rota placeholder |
| Candidate + admin yüzeyleri | Yok |
| `lib/auth`, `lib/rbac`, `lib/tenant`, `lib/db` | Yok |
| Zod schemas + server actions | Yok / sistemik değil |
| Gerçek veri, sayfalama, arama backend | Yok |
| Test / CI | Yok |
| KVKK maskeleme, audit | Spec var, kod yok |

---

## 30. Riskler ve teknik borç

**Ne yazılmalı:** olasılık × etki, erken karar gerektirenler.

1. **Tenant sızıntısı** — mock’tan gerçek DB’ye geçerken filtre unutulması (en kritik hata sınıfı).
2. **UI-only yetki** — sidebar gizleme ile yetinmek.
3. **Foundation gecikmesi** — i18n var; auth/RBAC/tenant kodu yok. Feature’lar çoğaldıkça geriye sarmak pahalı.
4. **Mock veri sözleşmesi** — `Job` tipleri gerçek modele drift ederse UI yeniden yazılır.
5. **Aday yüzeyi yokken white-label / kariyer sayfası** — token’lar erken, asıl yüzey geç.
6. **Test yokluğu** — durum makineleri (ilan, başvuru aşaması) kırılgan.
7. **Tek Next.js’te büyüyen sunucu mantığı** — ayrı API ihtiyacı netleşmeden sınır çizilmeli.

---

## 31. Mimari kararlar (ADR özeti)

**Ne yazılmalı:** verilen / bekleyen kararlar; her biri bağlam-seçenek-sonuç.

### 31.1 Kapanmış (ürün / PRD)

| ID | Karar |
| --- | --- |
| D1 | Auth = yalnızca magic link |
| D2 | Veri modeli genişletildi (`05_DATA_MODEL.md`) |
| D3 | İlan durum makinesi kanonik |
| D4 | Eşleşme skoru bileşen + ağırlık + açıklanabilirlik |
| D5 | KVKK maskeleme bu dalgada kapsam dışı (üretim öncesi) |
| — | Feature-based Next.js App Router, shadcn-first, next-intl, pnpm |
| — | İç UI desktop-first; aday mobile-first |
| — | Kullanıcıya tek rol; permission kod-sabit |

### 31.2 Bu analizde açık bırakılan mühendislik kararları

- Veritabanı ve izolasyon stratejisi (shared schema + `tenant_id` vs başka)
- Auth token/session saklama (httpOnly cookie vs …), süreler
- Server actions vs ayrı API
- Dosya depolama (CV)
- Arama: DB full-text vs harici indeks
- Hosting ve CI
- Test yığını
- Entegrasyon adapter sınırı

İleride her madde kısa bir ADR (`docs/adr/NNNN-baslik.md`) olarak kilitlenmeli.

---

## 32. Önerilen sonraki mimari adımlar

**Ne yazılmalı:** sıra; “önce iskelet, sonra ekran” kuralı.

1. **Foundation kodu:** `lib/tenant` (context), `lib/rbac` (permission check), `lib/auth` (session şekli, mock kullanıcı ile bile).
2. **Veri sınırı:** `lib/db` + zod şemaları; mock’u aynı arayüzün arkasına al (adapter), query imzasını değiştirme.
3. **İlan mutasyonları:** yayınlama / durum geçişi server action + audit iskeleti (core loop’un belkemiği).
4. **Başvurular + adaylar** feature iskeleti (`/new-module`) — placeholder rotaları gerçek modüle taşı.
5. Test runner + CI (typecheck, lint, i18n, docs, build).
6. Candidate ve admin route group’ları — IA hazır, kod yok; Foundation oturmadan açılmamalı.

---

## 33. Referanslar

| Belge | Rol |
| --- | --- |
| [`wiki/README.md`](wiki/README.md) | Ürün kararı kaynağı |
| [`docs/frontend-architecture.md`](docs/frontend-architecture.md) | Kod organizasyonu |
| [`docs/responsive.md`](docs/responsive.md) | Ekran politikası |
| [`docs/prd/00_FOUNDATION.md`](docs/prd/00_FOUNDATION.md) | Tenant, RBAC, auth, i18n, white-label |
| [`docs/prd/05_DATA_MODEL.md`](docs/prd/05_DATA_MODEL.md) | Varlıklar |
| [`docs/modules/README.md`](docs/modules/README.md) | Modül how-it-works indeksi |
| [`CLAUDE.md`](CLAUDE.md) | Repo sözleşmesi ve değişmezler |

---

## Ek A — Bölüm kontrol listesi

Yeni bir mimari analiz turunda (backend eklendiğinde, aday yüzeyi açıldığında) aşağıdaki başlıkların **hepsinin** güncellenmesi beklenir:

- [ ] 3. Yönetici özeti
- [ ] 6. Teknoloji yığını
- [ ] 8–10. C4 context / container / kod
- [ ] 12–13. Rota ve domain haritası
- [ ] 14–15. Veri ve uygulama katmanı
- [ ] 16–18. Auth, tenant, güvenlik
- [ ] 24–27. Entegrasyon, observability, test, dağıtım
- [ ] 29–32. Boşluk, risk, ADR, sonraki adımlar
