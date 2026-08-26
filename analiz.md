# HumanOre — Mimari Analiz

## 1. Belge bilgisi

| Alan | Değer |
| --- | --- |
| Belge adı | HumanOre Mimari Analiz |
| Ürün | HumanOre — çok kiracılı (multi-tenant) SaaS işe alım / aday takip sistemi (ATS) |
| Kod tabanı | `hr-react` (`package.json` adı: `humanore`) |
| Uygulama sürümü | `0.1.22` |
| Belge sürümü | 0.1 |
| Tarih | 2026-08-18 |
| Belge sahibi | HumanOre geliştirme ekibi |
| Hedef kitle | Geliştirme ekibi, teknik lider, dış katkı sağlayan ekipler |
| Güncelleme ritmi | Mimariyi değiştiren her işte (yeni feature, rota grubu, `lib/` katmanı, veri/auth kararı). PRD veya wiki kararı kodu etkilediğinde aynı turda gözden geçirilir. |
| Karar kaynağı | [`wiki/`](wiki/README.md) — Confluence *HumanOre Analiz* alanının 2026-07-11 tarihli dışa aktarımı (87 sayfa). Yeni davranış uydurulmaz. |
| İlişkili dokümanlar | [`CLAUDE.md`](CLAUDE.md), [`docs/frontend-architecture.md`](docs/frontend-architecture.md), [`docs/prd/`](docs/prd/), [`docs/modules/README.md`](docs/modules/README.md), [`docs/responsive.md`](docs/responsive.md), [`wiki/README.md`](wiki/README.md) |
| Dil | Bu analiz Türkçe. Kod, yorum ve mühendislik dokümanları (`docs/`, `CLAUDE.md`) İngilizce. Kullanıcıya görünen arayüz metinleri Türkçe (varsayılan i18n locale). |
| Durum | 0.1 — analiz tamamlandı (2026-08-18). |

---

## 2. Amaç ve kapsam

Bu analizin amacı, HumanOre’un mevcut frontend mimarisini (`src/`), ürün spec’ini (`wiki/`, `docs/prd/`) ve hedef mimariyi (`docs/frontend-architecture.md`, `CLAUDE.md`) karşılaştırarak **neredeyiz, nereye gidiyoruz, ne eksik** görünümünü üretmektir. Ürün davranışı bu belgede uydurulmaz; karar kaynağı wiki’dir.

Kapsam şunları içerir:

- **Uygulama katmanları** — `app/`, `features/`, `components/`, `lib/`, `i18n/`, `config/` ve aralarındaki bağımlılık yönü
- **Modül sınırları** — wiki modülü ↔ `src/features/<module>` eşlemesi, barrel (`index.ts`) public API, deep-import yasağı
- **Rota grupları** — hedef `(tenant)`, `(candidate)`, `(admin)`; bugünkü kodda yaşayan `(tenant)` kabuğu ve sayfaları
- **i18n** — next-intl, TR/EN kataloglar, tespit hiyerarşisi, kullanıcıya görünen metnin anahtardan gelmesi
- **RBAC ve tenant hedefleri** — her sorgu/mutasyonun tenant + yetki ile süzülmesi, KVKK, `lib/auth` · `lib/rbac` · `lib/tenant` · `lib/db` hedefi
- **UI / design system** — shadcn/ui, ortak kabuk, tema / white-label token’ları, motion, responsiveness politikası
- **DX / tooling** — `/new-module`, `/new-component`, i18n ve docs taramaları, Conventional Commits, review skill’leri

---

## 3. Yönetici özeti

HumanOre, wiki kaynaklı bir ATS’nin **modüler Next.js 16 frontend yeniden yazımıdır** (`hr-react`, sürüm `0.1.22`). Karar kaynağı Confluence analizidir; kod o kararı uygular, yeni davranış üretmez.

**Hedef mimari** nettir: domain’e göre `src/features/<module>`, ince `app/` rota katmanı, her sorgu ve mutasyonda tenant + RBAC, KVKK ile aday PII koruması, WCAG 2.1 AA, i18n (TR varsayılan + EN).

**Olgunluk.** İç kullanıcı kabuğu çalışır: `(tenant)` layout, sidebar, header, tema, sayfa geçişi, mobil taban. i18n aktiftir. Feature olarak duranlar `jobs`, `calendar`, `notifications`, `search`, `settings` — hepsi **statik / mock** veri; en dolu yüzey ilanlardır. Dashboard, başvurular, adaylar, raporlar, sözleşmeler `ModulePlaceholder`. `(candidate)` ve `(admin)` yok. `src/lib/` bugün yalnızca `utils` ve `motion`; `auth`, `rbac`, `tenant`, `db` klasörleri yok. Backend bağlı değil. Test runner ve CI yok.

**Ana risk.** En kritik hata sınıfı **tenant sızıntısı**dır. İkincisi, menüden gizlemenin güvenlik sanılması. İkisi de sunucu tarafında henüz uygulanamaz: veri katmanı ve `lib/rbac` yoktur. Mock’tan gerçek kaynağa geçilirken query imzası tenant + yetki süzgecine zorlanmazsa sızıntı yapısal olur.

**Sonraki mimari adım.** Feature ekranı çoğaltmadan önce Foundation kodu: `lib/tenant` (kiracı bağlamı), `lib/rbac` (izin kontrolü), `lib/auth` (oturum şekli; gerekirse mock kullanıcı). Ardından aynı arayüzün arkasına `lib/db` — mock query’ler yerinde kalır, imza değişmez.

---

## 4. Ürün bağlamı ve iş hedefleri

HumanOre, kiracı (şirket) bazlı **işe alım ve aday takip sistemidir** (ATS). Uygulama metadata’sı bunu “İşe alım ve aday takip sistemi” olarak tanımlar. Çözdüğü problem, bir şirketin kendi kiracı alanında ilan açması, başvuruları toplaması ve elemesi, adayı değerlendirmesidir — recruiter core loop.

Bu işi iç kullanıcılar görür: İK uzmanı, İK yöneticisi, departman yöneticisi, tenant admin. Ürün kararı [`wiki/`](wiki/README.md) üzerindedir (87 sayfa, 2026-07-11 dışa aktarım). Mühendislik çevirisi [`docs/prd/`](docs/prd/) — PRD v1, beş engelleyici karar kapalı.

**MVP dalgası** (PRD: Recruiter Core Loop) şunları içerir:

- Foundation — çok kiracılık, RBAC, magic-link auth, i18n, white-label token altyapısı (wiki 0.x, 1.x, 14, 16, 17); i18n / RBAC / tenant **baştan** kurulur
- İlanlar — liste, yaşam döngüsü, oluşturma (wiki 6, 6.1–6.3)
- Başvurular — liste ve başvuru raporu (wiki 7, 7.1)
- Adaylar — aday ve aday profili (wiki 8, 8.1)
- Veri modeli ve tasarım sistemi — [`05_DATA_MODEL.md`](docs/prd/05_DATA_MODEL.md), [`06_DESIGN_SYSTEM.md`](docs/prd/06_DESIGN_SYSTEM.md)

Kodda bu dalganın omurgası henüz tam değil: ilan yüzeyi mock ile en ileride; başvuru ve aday sayfaları placeholder; Foundation’dan i18n var, tenant/RBAC/auth `lib/` henüz yok.

---

## 5. Paydaşlar, personalar ve kullanıcı yüzeyleri

Kim kullanır ve her persona hangi yüzeyde yaşar, wiki 0.2 (personalar) ve wiki 4 (bilgi mimarisi) ile sabittir.

### 5.1 Personalar

| Persona | Kim | Yüzey |
| --- | --- | --- |
| İK Uzmanı | Tenant İK operasyonu; günlük en aktif kullanıcı. İlan, başvuru, aday, mülakat. | `(tenant)` |
| İK Yöneticisi | İK ekibinin yöneticisi; onay, üst seviye görünürlük, rapor, sözleşme onayı. | `(tenant)` |
| Departman Yöneticisi | Kendi departmanının ilan onayı ve mülakatı; seyrek kullanıcı. | `(tenant)` |
| Tenant Admin | Kiracı kurulumu: kullanıcı, rol, sistem ayarları. Yetki tanımı kod-sabit; UI’dan eklenmez. | `(tenant)` |
| Aday | Kiracıya başvuran dış kullanıcı; ilan, başvuru, time-slot, sözleşme. HumanOre çalışanı değil. | `(candidate)` |
| Süper Admin | HumanOre çalışanı; kiracıya ait değil. Tenant açma/askıya alma, impersonate (kayıtlı). Ayrı adres, ayrı auth. | `(admin)` |

İç kullanıcıda sol menü sırası tüm roller için aynıdır; yetkisiz öğe gizlenir (wiki 4.1). Hangi rolün hangi menü öğesini göreceği wiki’de iş birimine bırakılmıştır; kodda `MAIN_NAV` henüz RBAC’siz tam listedir.

### 5.2 Kullanıcı yüzeyleri

Wiki 4 üç bilgi mimarisi tanımlar. Kodda bugün yalnızca iç kullanıcı kabuğu vardır.

| Yüzey | Route group | Politika (wiki) | Kod |
| --- | --- | --- | --- |
| İç kullanıcı | `(tenant)` | Desktop-first; tablette kullanılabilir; mobilde sınırlı destek (375px taban) | `src/app/(tenant)/` — header, sidebar, `PageTransition`, arama ⌘K, bildirimler |
| Aday | `(candidate)` | Mobile-first; tenant markası (logo, renk); ilan/detay girişsiz, başvuru magic link | Route group yok |
| Platform admin | `(admin)` | Tenant uygulamasından ayrı URL; aday ekranı yok; IA henüz tam netleşmemiş (wiki 4.3) | Route group yok |

İç kullanıcı navigasyonu (wiki 4.1 = `src/config/navigation.ts`): Anasayfa, Takvim, İlanlar, Başvurular, Adaylar, Raporlar, Sözleşmeler, Sistem Ayarları. Üst bar: global arama, bildirim, profil menüsü (dil seçimi kodda var).

---

## 6. Teknoloji yığını

Seçilmiş teknolojiler `package.json` (sürüm `0.1.22`) ve `tsconfig.json` (`strict: true`) ile sabittir. Paket yöneticisi **pnpm**.

| Katman | Teknoloji | Sürüm / not |
| --- | --- | --- |
| Framework | Next.js, App Router | `16.2.10` (`next.config.ts` + next-intl plugin) |
| UI | React, TypeScript | React `19.2.4`, TS `strict` |
| Stil | Tailwind CSS v4, shadcn/ui | shadcn `4.13.0`, stil `base-nova`, RSC; Base UI (`@base-ui/react`); CVA, `cn()` (`clsx` + `tailwind-merge`) |
| Form / validasyon | react-hook-form, zod | zod `^4.4.3`, `@hookform/resolvers` |
| i18n | next-intl | `^4.13.3`; locale `tr` (varsayılan) + `en` |
| Tema | next-themes | `light` / `dark` / `theme-1` / `theme-2` |
| Animasyon | Motion | `motion` `^12.42.2`; token’lar `@/lib/motion` |
| Editör | TipTap | starter-kit + link, placeholder, underline |
| Komut paleti | cmdk | global arama |
| İkon | lucide-react | shadcn `iconLibrary`: lucide |
| Kalite | ESLint 9, Prettier | `eslint-config-next` 16.2.10; `prettier-plugin-tailwindcss` |

Bilinçli olarak henüz seçilmeyenler: test runner (`test` script yok), ORM / DB istemcisi, auth SDK, CI/CD tanımı, gözlemlenebilirlik (APM, error tracking).

PRD frontend yığınını dayatır (Next App Router, shadcn-first, zod, pnpm). Backend, veritabanı, auth sağlayıcı ve hosting mühendisliğe bırakılır; seçilen çözüm şunları karşılar: tenant izolasyonu, sunucu tarafı RBAC, magic link, KVKK, audit log, sunucu tarafı sayfalama/filtre/arama, i18n.

---

## 7. Mimari stil, ilkeler ve değişmezler

Stil: **feature-based modular monolith** (frontend). Kod domain’e göre gruplanır; “tüm component’ler / tüm hook’lar” diye teknik tipe göre değil. Neden: wiki modülü ≈ bir `src/features/<module>` klasörü; modül bağımsız taşınır ve değişir.

Değişmezler (`CLAUDE.md`, `docs/frontend-architecture.md`):

1. Modüller birbirinin iç dosyasına **deep-import** yapmaz; yalnızca `@/features/<module>` barrel (`index.ts`).
2. İş mantığı feature’da; `src/app/**` ince rota katmanıdır.
3. Varsayılan **Server Component**; `"use client"` yalnızca etkileşim için, yaprakta.
4. Form/API sınırında **zod**; `any` yok.
5. UI için **shadcn/ui** + Tailwind; inline style yok; token > hardcoded hex/px.
6. Her sorgu/mutasyon **tenant + RBAC** ile süzülür; aday verisi KVKK kapsamında role-based korunur.
7. **WCAG 2.1 AA** zorunlu.
8. Kullanıcıya görünen metin **i18n anahtarından** gelir.
9. Motion paylaşılan katmandan (`@/lib/motion`); `prefers-reduced-motion` onurlandırılır.
10. Responsiveness politika-driven: iç UI desktop-first, aday UI mobile-first.

Bağımlılık yönü:

```
app/  →  features/  →  lib/  →  (dış: db, sdk)
                 ↘  components/ui, components/common
```

`lib` → `features` yok. `components/ui` → feature/lib yok (primitifler saf kalır). `features/A` → `features/B` yalnızca barrel üzerinden.

---

## 8. Sistem bağlamı (C4 — Context)

Sistemin dış aktörleri ve dış sistemleri wiki/PRD’den gelir. Kodda bugün yalnızca tarayıcı ↔ Next.js vardır.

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

---

## 9. Konteyner görünümü (C4 — Container)

Çalışan süreçler / deployable birimler. Strateji frontend-first: tek Next.js uygulaması; veri `features/*/api` + `lib/db` ile içeri alınır. Ayrı BFF henüz kararlaştırılmamıştır.

| Konteyner | Sorumluluk | Durum |
| --- | --- | --- |
| Next.js web uygulaması | UI, RSC, (hedef) server actions | Mevcut — tek konteyner |
| Domain / RBAC / tenant | `features/*/api` + `lib/{rbac,tenant,auth}` | Hedef; `lib/` henüz utils + motion |
| Veritabanı | Kiracıya izole kalıcı veri | Yok |
| Dosya / CV deposu | Aday belgeleri | Yok |
| E-posta / kuyruk | Magic link, bildirim | Yok |
| Arama indeksi | Global arama | İstemci + mock ilan listesi (`getJobs` → `SearchProvider`) |

---

## 10. Kod / katman görünümü

Kaynak ağacı ve her katmanın görevi:

```
src/
  app/                 # Rota + layout (iş mantığı yok)
  features/            # Domain modülleri
  components/ui/       # shadcn primitifleri
  components/common/   # Kabuk: sidebar, header, page chrome, motion
  lib/                 # Çapraz kesen altyapı (hedef: auth, rbac, tenant, db)
  i18n/                # next-intl config + mesaj katalogları
  hooks/               # Global istemci hook’ları (useIsMobile)
  config/              # Navigasyon (MAIN_NAV)
  app/globals.css      # Tailwind katmanları, tema token’ları
```

`src/lib/` bugün `utils.ts` (`cn`) ve `motion.ts`. Hedefteki `auth/`, `rbac/`, `tenant/`, `db/` klasörleri yok.

---

## 11. Dizin yapısı ve modül sınırları

Kanonik feature iskeleti (`docs/frontend-architecture.md`, `/new-module`):

```
src/features/<module>/
  components/
  hooks/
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

Mevcut feature’lar ve sınır:

| Feature | Public API (`index.ts`) | Gözlem |
| --- | --- | --- |
| `jobs` | ekranlar, paneller, `getJobs` / `getJobById`, tipler | En olgun; `schemas.ts` / `actions.ts` yok |
| `calendar` | `CalendarScreen`, query, tipler | Statik haftalık ızgara |
| `notifications` | ekran, query, tipler | Statik liste |
| `search` | `SearchProvider`, `SearchTrigger`, tipler | Header ⌘K; ilan mock’u layout’tan enjekte |
| `settings` | nav/config, `SettingsNav` / `SettingsSection` | Alt sayfalar placeholder |

Hiçbir feature’da `schemas.ts` yok. Barrel kuralı jobs layout’ta uygulanır: `@/features/jobs`.

---

## 12. Rota ve bilgi mimarisi

URL, layout hiyerarşisi ve sayfa olgunluğu.

**Layout**

- `src/app/layout.tsx` — Inter, `ThemeProvider`, next-intl, `<html lang>`
- `src/app/(tenant)/layout.tsx` — `AppHeader`, `AppSidebar`, `SearchProvider` (`getJobs()`), `PageTransition` (`keyBy="segment"`)
- `src/app/(tenant)/settings/layout.tsx` — iki panelli ayarlar; içerik `PageTransition keyBy="path"`
- `src/app/(tenant)/jobs/[id]/layout.tsx` — master-detail; `/jobs/[id]` → `DEFAULT_JOB_DETAIL_TAB` (detaylar)

**İç kullanıcı rotaları** (`MAIN_NAV` + header)

| Rota | Durum |
| --- | --- |
| `/` | `ModulePlaceholder` |
| `/calendar` | Statik UI, mock |
| `/jobs` | Liste + filtre, mock |
| `/jobs/[id]/detaylar` · `ek-ozellikler` · `yetkililer` · `mulakat-ayarlari` · `onerilen-adaylar` · `gecmis` | Detay sekmeleri, mock |
| `/applications` · `/candidates` · `/reports` · `/contracts` | `ModulePlaceholder` |
| `/notifications` | Statik UI, mock |
| `/settings/*` | Kabuk + `SETTINGS_NAV`; içerik placeholder |

Ayar alt yolları: `company`, `brand`, `localization`, `permissions`, `roles`, `users`, `departments`, `smtp`, `email-templates`, `interview-settings`, `interview-results`, `interview-result-codes`, `integrations`, `chatbot`. `/settings` ilk öğeye (`company`) yönlenir.

`(candidate)`, `(admin)` ve magic-link auth sayfaları yok.

---

## 13. Domain modül haritası (wiki ↔ feature ↔ durum)

Spec’teki her domain’in koddaki karşılığı:

| Wiki | Feature (hedef) | Kod | Durum |
| --- | --- | --- | --- |
| 6. İlanlar | `jobs` | `src/features/jobs` | Statik / mock — liste + detay sekmeleri |
| 10. Takvim | `calendar` | `src/features/calendar` | Statik |
| 10. Bildirimler | `notifications` | `src/features/notifications` | Statik |
| 15. Global arama | `search` | `src/features/search` | Header ⌘K, mock ilan |
| 13. Sistem ayarları | `settings` | `src/features/settings` | Nav + placeholder |
| 17. Lokalizasyon | (çapraz) | `src/i18n` | Aktif (TR/EN) |
| 7. Başvurular | `applications` | rota placeholder | İskelet |
| 8. Adaylar | `candidates` | rota placeholder | İskelet |
| 7.2 İş teklifi | `offers` | — | Planlı |
| 7.3 Referans | `references` | — | Planlı |
| 11. Sözleşmeler | `contracts` | rota placeholder | İskelet |
| 12. Dashboard | `dashboard` | rota placeholder | İskelet |
| 9. Mülakat ayarları | `interviews` | settings placeholder | Planlı |
| 5. Aday arayüzleri | `candidate-portal` | — | Sonraki dalga |
| 1. Yetki/rol/kullanıcı/dept | `users`, `departments`, `lib/rbac` | settings placeholder | Foundation kuralı var |
| 2/3. Multi-tenant / admin | `tenants`, `admin`, `lib/tenant` | — | Foundation kuralı var |
| 16. White-label | `white-label` | tema token’ları + `/settings/brand` | Placeholder |
| 18. Aday havuzu | — | — | Sonraki dalga |

İndeks: [`docs/modules/README.md`](docs/modules/README.md). `pnpm docs:check` her `src/features/*` için doküman + satır ister. Mevcut dokümanlar: JOB_POSTS, CALENDAR, NOTIFICATIONS, SETTINGS, SEARCH, LOCALIZATION (çapraz, status **active**; diğerleri **static**).

---

## 14. Veri mimarisi

Kavramsal model, sahiplik, yaşam döngüsü.

Kaynaklar: [`wiki/0-genel-bilgiler/0.3-veri-modeli.md`](wiki/0-genel-bilgiler/0.3-veri-modeli.md), [`docs/prd/05_DATA_MODEL.md`](docs/prd/05_DATA_MODEL.md) (D2; kavramsal anlaşma, alan tipleri backend’de kilitlenir).

Kurallar:

- `id` uuid. `Permission` dışındaki her varlık `tenant_id` taşır.
- Zaman damgaları `created_at` / `updated_at`; soft-delete `archived_at?` (silme ≈ arşiv).
- KVKK silme: kişisel alanlar temizlenir, kayıt kalır (`anonymized_at?`).
- İlan durum makinesi kanonik (D3): red → Draft; yayından sonra düzenleme → review.
- SuperAdmin ayrı tablo, `tenant_id` yok.

Kod: kalıcı şema / ORM yok. `jobs.queries.ts`, `calendar.queries.ts`, `notifications.queries.ts` in-memory mock. Tipler feature `types.ts` içinde. `jobs.queries.ts` TODO: gerçek kaynağa bağlanınca tenant + RBAC (`own department`) süzgeci zorunlu.

---

## 15. Uygulama katmanı: sorgular, mutasyonlar, validasyon

Okuma/yazma sınırı, server actions, cache, hata sözleşmesi.

Hedef: okuma `*.queries.ts` (tenant + RBAC); yazma `*.actions.ts` (`"use server"`) + `schemas.ts` (zod); istek içi dedupe `React.cache`.

Bugün: `getJobs` / `getJobById` `React.cache` ile sarıldı. Mutasyon action’ları (oluştur / güncelle / yayınla) yok. Zod form/API sınırı sistemik değil (bağımlılık var, feature şeması yok). Action hata sözleşmesi (i18n kullanıcı mesajı vs iç log) tanımlanmamış.

---

## 16. Kimlik, oturum ve RBAC

Auth akışı, oturum, izin modeli, UI ve sunucu kontrolü.

**Auth (D1).** İç kullanıcı yalnızca magic link; şifre / sosyal giriş yok. Aynı e-posta birden fazla kiracıda kullanılamaz. Süper Admin ayrı tablo, ayrı URL, ayrı auth. Oturum hareketsizlikte biter; dönüşte mümkünse son sayfa. Kod: auth rotası, session, magic-link doğrulama yok.

**RBAC (wiki 1.x).** Permission kod-sabit (~90 / 12 kategori; kesin liste KB-4) → Role (kiracıya ait) → User. Kullanıcıya tek rol. Scope: tüm kiracı / kendi departmanı (+ varyantlar). Yeni kiracıda varsayılan roller: Tenant Admin, İK Yöneticisi, İK Uzmanı, Departman Yöneticisi. UI gizleme güvenlik değildir; action katmanında tekrar doğrulanır.

Kod: `lib/rbac` yok. `navigation.ts`: “items will be hidden per RBAC later”.

---

## 17. Çok kiracılı (multi-tenant) izolasyon

İzolasyon stratejisi, kiracı çözümü, hata sınıfı.

Hedef: her sorgu/mutasyon oturumdaki kiracı ile sınırlı. En kritik hata sınıfı tenant sızıntısıdır.

Kiracı alanları (PRD): `id, name, slug, status (active/suspended/cancelled), plan, created_at, updated_at, archived_at?`. Askıya alınan / iptal kiracı erişimi kısıtlanır (D-Foundation-1, parametrik).

Paylaşılan şema + `tenant_id` vs ayrı şema / ayrı DB henüz kilitlenmedi. Çözüm yolu (subdomain / header / session) yok. Kod: `lib/tenant` yok.

---

## 18. Güvenlik, KVKK ve denetim

Tehdit modeli, kişisel veri, maskeleme, audit, secret.

- Aday PII (telefon, e-posta, CV, not) role-based korunur; export yetkiye bağlıdır.
- Kalıcı silme yalnızca yasal zorunlulukta; kişisel veri temizlenir, eylemler anonimleşir.
- D5 maskeleme matrisi bu dalgada uygulanmaz (yetkili kullanıcıda açık); üretim öncesi eklenir.
- Audit: ilan durumu, onay, aşama değişimi değişmez log. Impersonate eylemleri Super Admin adına yazılır.
- Repo: `.env` / secret okunmaz; commit’e sır gitmez.

Kod: maskeleme, audit store, authz middleware yok.

---

## 19. Lokalizasyon (i18n)

Üç katman, tespit hiyerarşisi, katalog, drift.

Wiki 17:

1. Arayüz metni — sistem JSON katalogları; koda gömülmez.
2. Kiracı içeriği (ilan, e-posta şablonu, sözleşme) — dil bazında kiracı üretir; otomatik çeviri yok.
3. Kullanıcı dil tercihi — profile yazılır (cihazdan bağımsız).

MVP: TR (sistem fallback) + EN. RTL MVP dışı; altyapı hazır olmalı (`components.json` `rtl: false`).

İç kullanıcı tespiti (`src/i18n/request.ts`): cookie `NEXT_LOCALE` → `Accept-Language` → (tenant default, backend gelince) → `tr`. Aday yüzeyi path-based (`/tr`, `/en`) ile ayrı çözülecek.

Kod: `src/i18n/{config,request,locale-actions}.ts`; `messages/{tr,en}/` namespace’ler: `calendar`, `common`, `editor`, `header`, `jobs`, `nav`, `notifications`, `pageHero`, `search`, `settings`, `userMenu`. TR kanonik (`src/global.d.ts`). Araç: `pnpm i18n:scan` / `i18n:check`; skill `/i18n-sync`.

---

## 20. UI mimarisi: tasarım sistemi, bileşenler, tema

Token’lar, primitifler, kabuk, white-label.

Tasarım: modern minimalist, accent `#696cff`, Inter, light-first — [`docs/prd/06_DESIGN_SYSTEM.md`](docs/prd/06_DESIGN_SYSTEM.md). shadcn `base-nova`, `rsc: true`, CSS variables, `baseColor: neutral`.

Primitifler (`src/components/ui/`): button, input, textarea, select, table, card, badge, avatar, dialog, sheet, dropdown-menu, tooltip, separator, skeleton, command, sidebar, input-group.

Kabuk (`src/components/common/`): `app-header`, `app-sidebar`, `sidebar-toggle`, `page-container`, `page-hero`, `page-transition`, `data-table`, `data-table-empty`, `module-placeholder`, `user-menu`, `brand-mark`, `theme-provider`, `rich-text-editor`, `motion`, `collapsible-hero-band`.

Tema: `light`, `dark`, `theme-1`, `theme-2`. White-label MVP önerisi (KB-13): logo + temel palet + aday ekranı + e-posta şablonu; custom domain sonraki faz. `/settings/brand` placeholder.

---

## 21. Hareket (motion) ve sayfa geçişleri

Otomatik geçiş, token, reduced-motion, master-detail.

`(tenant)` çocukları layout’taki `PageTransition` ile girer (enter-only). Varsayılan `keyBy="segment"`: bölüm içi gezinmede kabuk yeniden animate olmaz. Master-detail içerik panosu `keyBy="path"`: settings layout ve ilan detay layout.

Token: `src/lib/motion.ts` — `EASE_OUT`, `DURATION`, `pageVariants`, `fadeInUp`, `staggerContainer` / `staggerItem`. In-page: `FadeIn`, `Stagger`, `StaggerItem`. Feature kodunda ham `motion.*` yerine bu primitifler. `prefers-reduced-motion` anında geçiş.

---

## 22. Responsiveness politikası

Kimin hangi politika ile çizildiği, kabuk, bileşen kuralları. Detay: [`docs/responsive.md`](docs/responsive.md).

- `(tenant)` / `(admin)`: desktop-first; 375px’te taşma, örtüşme, erişilemez kontrol yok (taban).
- `(candidate)`: mobile-first.
- Kabuk `md` (768px): sidebar → Sheet (navigasyonda kapanır); arama → ikon. `useIsMobile()` aynı eşik.
- Çok sütunlu grid’e breakpoint prefix; geniş içerik `overflow-x-auto` (`ui/table` zaten sarar); desktop-only `md:` arkasında.

Yeni `(tenant)` sayfası ek kabuk wiring’i istemez.

---

## 23. Durum yönetimi ve istemci/sunucu sınırı

Sunucu state, istemci state, URL state, cache.

Varsayılan: RSC + sunucu fetch. Global client store (Redux/Zustand) yok.

İstemci: sidebar açık/kapalı (`sidebar_state` cookie), arama paleti ve son aramalar (`search`), tema (`next-themes`), locale (`NEXT_LOCALE`), ilan detay canlı düzenleme (`JobDetailLiveProvider`).

URL: ilan sekmeleri ayrı yollar (`/jobs/[id]/detaylar` …) — paylaşılabilir. Mock query’lerde `React.cache`. Gerçek cache (tag / revalidate) backend ile tasarlanır.

---

## 24. Entegrasyonlar ve dış sistemler

Yön, auth, hata/idempotency — spec’te tanımlı, kodda bağlanmamış. Feature doğrudan sağlayıcı SDK’sına bağlanmaz; backend seçilince **adapter** katmanı.

| Entegrasyon | Kullanım |
| --- | --- |
| Microsoft 365 / Google Workspace | Kullanıcı ekleme (dizin seçimi; manuel form yok) |
| SMTP | Davet magic link, bildirim, şablon |
| İlan kanalları | Kariyer.net, LinkedIn, şirket sitesi (`jobs` mock `channels`) |
| Chatbot | `/settings/chatbot` placeholder |
| White-label e-posta | 9 şablon × aktif dil |

---

## 25. Gözlemlenebilirlik, hata yönetimi ve günlükleme

Log, metrik, tracing, kullanıcıya hata, audit ile uygulama log ayrımı.

Standart observability yığını yok. Kilitlenecek kararlar:

- Server action hata sözleşmesi: kullanıcı mesajı i18n, iç detay log
- Tenant/user id’li structured log (PII’siz)
- Audit store’un uygulama log’undan ayrılması
- İstemci error boundary + error tracking

---

## 26. Kalite güvencesi, test ve CI/CD

Test piramidi, lint/type, hook’lar, merge kapıları.

Mevcut: `pnpm typecheck`, `lint`, `format`; `i18n:check` / `docs:check` (pre-commit, drift uyarısı non-blocking); Conventional Commits (format uymayan mesaj bloklanır); edit sonrası Prettier + ESLint (non-blocking); `.githooks` ile `package.json` patch bump. Review: `/review-frontend`, `code-reviewer`, `design-reviewer`, `/a11y-audit`. `.github/` CI yok.

Önerilen piramit: çoğunluk unit (saf logic, zod, rbac) → az entegrasyon (action + data) → birkaç e2e (ilan yayınlama, başvuru aşama değişimi). Test runner, `test` script, a11y otomasyonu ve CI pipeline (typecheck / lint / i18n / docs / build) henüz yok.

---

## 27. Dağıtım, ortamlar ve yapılandırma

Ortamlar, config, secret, tenant routing.

Bugün: `pnpm dev` / `build` / `start`. Hosting, preview, env şeması dokümante değil.

Kilitlenecekler: Vercel vs container; custom domain (white-label sonraki faz); `NEXT_PUBLIC_*` sınırı; kiracı çözümünün host’tan mı session’dan mı geldiği.

---

## 28. Geliştirici deneyimi ve tooling

Skill, agent, hook, iskelet, doküman sözleşmesi. Tutarlılık hafızaya değil araçlara bağlıdır.

Skills: `/new-module`, `/new-component`, `/spec-to-tasks`, `/commit`, `/review-frontend`, `/a11y-audit`, `/i18n-sync`, `/document-module`.

Agents: `frontend-engineer`, `code-reviewer`, `design-reviewer`, `spec-analyst`.

Her `src/features/<x>` → `docs/modules/<M>.md` + indeks satırı. Commit: Conventional Commits; scope [`docs/commit-convention.md`](docs/commit-convention.md) (`jobs`, `applications`, `rbac`, `i18n`, …).

---

## 29. Mevcut olgunluk ve boşluk analizi

Hedefe göre heatmap:

| Alan | Olgunluk |
| --- | --- |
| Feature-based klasörleme + barrel | Tanımlı; jobs örneği var |
| Tenant kabuğu (sidebar / header / motion / i18n) | Çalışır |
| İlanlar UI | Statik, mock ile görece olgun |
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

Olasılık × etki; erken karar gerektirenler:

1. **Tenant sızıntısı** — mock’tan gerçek DB’ye geçerken filtre unutulması (en kritik).
2. **UI-only yetki** — sidebar gizleme ile yetinmek.
3. **Foundation gecikmesi** — i18n var; auth/RBAC/tenant kodu yok. Feature çoğaldıkça geriye sarmak pahalı.
4. **Mock veri sözleşmesi** — `Job` tipleri gerçek modele drift ederse UI yeniden yazılır.
5. **Aday yüzeyi yokken white-label** — tema token’ları erken; asıl yüzey (`(candidate)`) yok.
6. **Test yokluğu** — ilan ve başvuru durum makineleri kırılgan.
7. **Tek Next.js’te büyüyen sunucu mantığı** — ayrı API ihtiyacı netleşmeden sınır çizilmeli.

---

## 31. Mimari kararlar (ADR özeti)

Verilen ve bekleyen kararlar (bağlam–seçenek–sonuç). İleride her açık madde `docs/adr/NNNN-baslik.md`.

**Kapanmış (ürün / PRD)**

| ID | Karar |
| --- | --- |
| D1 | Auth = yalnızca magic link |
| D2 | Veri modeli genişletildi (`05_DATA_MODEL.md`) |
| D3 | İlan durum makinesi kanonik (red → Draft; yayından sonra edit → review) |
| D4 | Eşleşme skoru: bileşen + ağırlık + açıklanabilirlik |
| D5 | KVKK maskeleme bu dalgada uygulanmaz; üretim öncesi |
| — | Feature-based Next.js App Router, shadcn-first, next-intl, pnpm |
| — | İç UI desktop-first; aday mobile-first |
| — | Kullanıcıya tek rol; permission kod-sabit |

**Açık mühendislik kararları**

- Veritabanı ve izolasyon (shared schema + `tenant_id` vs başka)
- Session saklama (httpOnly cookie vb.) ve süreler
- Server actions vs ayrı API
- CV / dosya depolama
- Arama: DB full-text vs harici indeks
- Hosting ve CI
- Test yığını
- Entegrasyon adapter sınırı

---

## 32. Önerilen sonraki mimari adımlar

Sıra: önce iskelet (Foundation), sonra ekran.

1. **Foundation kodu** — `lib/tenant` (kiracı bağlamı), `lib/rbac` (izin), `lib/auth` (oturum şekli; gerekirse mock kullanıcı).
2. **Veri sınırı** — `lib/db` + zod şemaları; mock aynı arayüzün arkasında; query imzası değişmez.
3. **İlan mutasyonları** — yayınlama / durum geçişi server action + audit iskeleti (core loop belkemiği).
4. **Başvurular + adaylar** — `/new-module`; placeholder rotaları gerçek feature’a taşınır.
5. **Test runner + CI** — typecheck, lint, i18n, docs, build.
6. **`(candidate)` ve `(admin)`** — IA hazır; Foundation oturmadan açılmaz.

---

## 33. Referanslar

| Belge | Rol |
| --- | --- |
| [`wiki/README.md`](wiki/README.md) | Ürün kararı kaynağı |
| [`docs/frontend-architecture.md`](docs/frontend-architecture.md) | Kod organizasyonu |
| [`docs/responsive.md`](docs/responsive.md) | Ekran politikası |
| [`docs/prd/00_FOUNDATION.md`](docs/prd/00_FOUNDATION.md) | Tenant, RBAC, auth, i18n, white-label |
| [`docs/prd/05_DATA_MODEL.md`](docs/prd/05_DATA_MODEL.md) | Varlıklar |
| [`docs/prd/06_DESIGN_SYSTEM.md`](docs/prd/06_DESIGN_SYSTEM.md) | Token ve bileşen kuralları |
| [`docs/modules/README.md`](docs/modules/README.md) | Modül how-it-works indeksi |
| [`docs/commit-convention.md`](docs/commit-convention.md) | Conventional Commits |
| [`CLAUDE.md`](CLAUDE.md) | Repo sözleşmesi ve değişmezler |

---

## Ek A — Bölüm kontrol listesi

Backend eklendiğinde veya aday yüzeyi açıldığında güncellenecek başlıklar:

- [ ] 3. Yönetici özeti
- [ ] 6. Teknoloji yığını
- [ ] 8–10. C4 context / container / kod
- [ ] 12–13. Rota ve domain haritası
- [ ] 14–15. Veri ve uygulama katmanı
- [ ] 16–18. Auth, tenant, güvenlik
- [ ] 24–27. Entegrasyon, observability, test, dağıtım
- [ ] 29–32. Boşluk, risk, ADR, sonraki adımlar





