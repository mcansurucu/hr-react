import type { AppNotification } from "../types";

// TODO: connect to the real data source. Every query must be filtered by the
// current tenant + RBAC; a user should only see notifications for records they
// are authorized to access (wiki 10 Notes: "Permission and access").
const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: "1",
    type: "application",
    priority: "normal",
    title: "Yeni başvuru alındı",
    description: "Ayşe Yılmaz, Kıdemli Frontend Geliştirici ilanına başvurdu.",
    createdAt: minutesAgo(8),
    read: false,
    actionRequired: true,
    href: "/applications",
    relatedLabel: "HR-2041 · Kıdemli Frontend Geliştirici",
  },
  {
    id: "2",
    type: "interview",
    priority: "high",
    title: "Mülakat yaklaşıyor",
    description: "Mehmet Demir ile teknik mülakatınız 1 saat içinde başlıyor.",
    createdAt: minutesAgo(45),
    read: false,
    actionRequired: true,
    href: "/calendar",
    relatedLabel: "Teknik Mülakat · 14:00",
  },
  {
    id: "3",
    type: "job",
    priority: "high",
    title: "İlan onayınızı bekliyor",
    description: "İK Uzmanı ilanı yayına alınmadan önce onayınızı bekliyor.",
    createdAt: hoursAgo(3),
    read: false,
    actionRequired: true,
    href: "/jobs",
    relatedLabel: "HR-2039 · İK Uzmanı",
  },
  {
    id: "4",
    type: "contract",
    priority: "critical",
    title: "Sözleşme imza bekliyor",
    description: "Zeynep Kaya'nın iş sözleşmesi imzanızı bekliyor.",
    createdAt: hoursAgo(6),
    read: false,
    actionRequired: true,
    href: "/contracts",
    relatedLabel: "SZL-1180 · Zeynep Kaya",
  },
  {
    id: "5",
    type: "application",
    priority: "normal",
    title: "3 yeni başvuru alındı",
    description: "Veri Analisti ilanına son 24 saatte 3 yeni başvuru geldi.",
    createdAt: hoursAgo(20),
    read: true,
    actionRequired: false,
    href: "/applications",
    relatedLabel: "HR-2044 · Veri Analisti",
  },
  {
    id: "6",
    type: "interview",
    priority: "normal",
    title: "Mülakat geri bildirimi bekleniyor",
    description:
      "Can Öztürk ile yapılan mülakat için değerlendirmeniz bekleniyor.",
    createdAt: daysAgo(2),
    read: false,
    actionRequired: true,
    href: "/applications",
    relatedLabel: "HR-2050 · DevOps Mühendisi",
  },
  {
    id: "7",
    type: "job",
    priority: "info",
    title: "İlanınız yayına alındı",
    description:
      "DevOps Mühendisi ilanı onaylandı ve kariyer sayfasında yayında.",
    createdAt: daysAgo(3),
    read: true,
    actionRequired: false,
    href: "/jobs",
    relatedLabel: "HR-2050 · DevOps Mühendisi",
  },
  {
    id: "8",
    type: "contract",
    priority: "normal",
    title: "Sözleşme imzalandı",
    description: "Elif Şahin iş sözleşmesini imzaladı, süreç tamamlandı.",
    createdAt: daysAgo(5),
    read: true,
    actionRequired: false,
    href: "/contracts",
    relatedLabel: "SZL-1172 · Elif Şahin",
  },
  {
    id: "9",
    type: "system",
    priority: "info",
    title: "Hoş geldiniz",
    description:
      "HumanOre hesabınız hazır. Bildirim tercihlerinizi ayarlardan yönetebilirsiniz.",
    createdAt: daysAgo(9),
    read: true,
    actionRequired: false,
    href: "/settings",
  },
];

function minutesAgo(minutes: number): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() - minutes);
  return d.toISOString();
}

function hoursAgo(hours: number): string {
  return minutesAgo(hours * 60);
}

function daysAgo(days: number): string {
  return minutesAgo(days * 60 * 24);
}

export async function getNotifications(): Promise<AppNotification[]> {
  return MOCK_NOTIFICATIONS;
}
