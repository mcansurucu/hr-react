import { cache } from "react";
import type { Job, JobDetail } from "../types";

// TODO(D2): connect to the real data source. Every query must be filtered by
// the current tenant + RBAC ("own department" scope) (PRD Foundation §1-2).
const MOCK_JOB_DETAILS: JobDetail[] = [
  {
    id: "1",
    referenceNo: "HR-2041",
    title: "Kıdemli Frontend Geliştirici",
    department: "Ürün",
    location: "İstanbul",
    workModel: "hybrid",
    seniorityLevel: "senior",
    status: "published",
    applicationCount: 37,
    deadline: daysFromNow(12),
    ownerName: "Halil Çakıroğlu",
    employmentType: "full_time",
    publishedAt: daysFromNow(-6),
    deadlineTime: "18:00",
    channels: ["career_net", "linkedin", "company_site"],
    hiringReason: "growth",
    isDisabilityPost: false,
    slug: "kidemli-frontend-gelistirici",
    description:
      "Ürün ekibimizde, modern web uygulamalarımızı geliştirecek kıdemli bir frontend geliştirici arıyoruz.\n\nAranan nitelikler: React ve TypeScript ile en az 5 yıl deneyim, erişilebilirlik (WCAG) ve performans konularında hassasiyet, tasarım sistemleriyle çalışma deneyimi.",
    hiddenCriteria:
      "Ölçekli bir SaaS ürününde çalışmış olmak. Tasarım sistemi kurma veya sürdürme deneyimi. Açık kaynak katkısı artı puandır.\n\nNot: Bu kriterler ilan metninde adaylara gösterilmez; yalnızca CV puanlama ve eşleştirme sürecinde kullanılır.",
    interviews: [
      {
        id: "iv1",
        name: "İK Mülakatı",
        description: "Genel uyum, motivasyon ve beklenti görüşmesi.",
        defaultAssignee: "Deniz Aksu",
        order: 1,
        status: "active",
      },
      {
        id: "iv2",
        name: "Teknik Mülakat",
        description: "React/TypeScript derinliği ve canlı kodlama.",
        defaultAssignee: "Selin Yıldız",
        order: 2,
        status: "active",
      },
      {
        id: "iv3",
        name: "Yönetici Mülakatı",
        description: "Takım uyumu ve kariyer beklentileri.",
        defaultAssignee: "Halil Çakıroğlu",
        order: 3,
        status: "active",
      },
    ],
    recommendedCandidates: [
      {
        id: "rc1",
        name: "Ayşe Demir",
        matchScore: 92,
        previousJobTitle: "Frontend Geliştirici",
        lastStage: "Teknik Mülakat",
        status: "Havuzda",
      },
      {
        id: "rc2",
        name: "Mehmet Kaya",
        matchScore: 81,
        previousJobTitle: "UI Geliştirici",
        lastStage: "İK Mülakatı",
        status: "Reddedildi",
      },
      {
        id: "rc3",
        name: "Can Yılmaz",
        matchScore: 67,
        previousJobTitle: "Fullstack Geliştirici",
        lastStage: "Başvuru",
        status: "Havuzda",
      },
    ],
    authorizedUsers: [
      { id: "u1", name: "Halil Çakıroğlu", role: "İK Uzmanı" },
      { id: "u2", name: "Selin Yıldız", role: "Departman Yöneticisi" },
    ],
    history: [
      {
        id: "h1",
        at: daysFromNow(-9, "09:12"),
        actorName: "Halil Çakıroğlu",
        actorType: "user",
        action: "İlan oluşturuldu",
      },
      {
        id: "h2",
        at: daysFromNow(-8, "16:40"),
        actorName: "Halil Çakıroğlu",
        actorType: "user",
        action: "Onaya gönderildi",
      },
      {
        id: "h3",
        at: daysFromNow(-7, "11:05"),
        actorName: "Selin Yıldız",
        actorType: "user",
        action: "Onaylandı",
        note: "Açıklama ve nitelikler yeterli, yayınlanabilir.",
      },
      {
        id: "h4",
        at: daysFromNow(-6, "08:00"),
        actorName: "Sistem",
        actorType: "system",
        action: "Yayınlandı",
      },
      {
        id: "h5",
        at: daysFromNow(-4, "14:22"),
        actorName: "Halil Çakıroğlu",
        actorType: "user",
        action: "Güncellendi",
        field: "Son başvuru tarihi",
        oldValue: "5 gün",
        newValue: "12 gün",
      },
      {
        id: "h6",
        at: daysFromNow(-3, "10:15"),
        actorName: "Halil Çakıroğlu",
        actorType: "user",
        action: "Yetkili kullanıcı eklendi",
        newValue: "Selin Yıldız",
      },
    ],
  },
  {
    id: "2",
    referenceNo: "HR-2039",
    title: "İK Uzmanı",
    department: "İnsan Kaynakları",
    location: "Ankara",
    workModel: "onsite",
    seniorityLevel: "specialist",
    status: "pending_review",
    applicationCount: 0,
    deadline: daysFromNow(4),
    ownerName: "Deniz Aksu",
    employmentType: "full_time",
    publishedAt: null,
    deadlineTime: "23:59",
    channels: ["company_site"],
    hiringReason: "backfill",
    isDisabilityPost: false,
    slug: "ik-uzmani",
    description:
      "İnsan kaynakları ekibimize işe alım süreçlerini yürütecek bir İK Uzmanı arıyoruz.\n\nAdayların değerlendirilmesi, mülakat organizasyonu ve işe alım operasyonlarının takibinden sorumlu olacaktır.",
    hiddenCriteria:
      "İK operasyonlarında en az 3 yıl deneyim. KVKK ve özlük süreçlerine hâkimiyet.",
    interviews: [
      {
        id: "iv1",
        name: "İK Mülakatı",
        description: "Deneyim ve süreç bilgisi görüşmesi.",
        defaultAssignee: "Deniz Aksu",
        order: 1,
        status: "active",
      },
      {
        id: "iv2",
        name: "Yönetici Mülakatı",
        description: "Ekip uyumu ve beklentiler.",
        defaultAssignee: "Halil Çakıroğlu",
        order: 2,
        status: "draft",
      },
    ],
    recommendedCandidates: [
      {
        id: "rc1",
        name: "Elif Şahin",
        matchScore: 74,
        previousJobTitle: "İK Asistanı",
        lastStage: "İK Mülakatı",
        status: "Havuzda",
      },
    ],
    authorizedUsers: [{ id: "u3", name: "Deniz Aksu", role: "İK Uzmanı" }],
    history: [
      {
        id: "h1",
        at: daysFromNow(-2, "13:30"),
        actorName: "Deniz Aksu",
        actorType: "user",
        action: "İlan oluşturuldu",
      },
      {
        id: "h2",
        at: daysFromNow(-1, "09:45"),
        actorName: "Deniz Aksu",
        actorType: "user",
        action: "Onaya gönderildi",
      },
    ],
  },
  {
    id: "3",
    referenceNo: "HR-2044",
    title: "Veri Analisti",
    department: "Analitik",
    location: "Uzaktan",
    workModel: "remote",
    seniorityLevel: "specialist",
    status: "published",
    applicationCount: 61,
    deadline: daysFromNow(1),
    ownerName: "Halil Çakıroğlu",
    employmentType: "full_time",
    publishedAt: daysFromNow(-20),
    deadlineTime: "18:00",
    channels: ["career_net", "linkedin"],
    hiringReason: "new_position",
    isDisabilityPost: true,
    slug: "veri-analisti",
    description:
      "Analitik ekibimize iş kararlarını veriyle destekleyecek bir Veri Analisti arıyoruz.\n\nSQL, veri görselleştirme araçları ve raporlama konusunda deneyim beklenmektedir. Bu ilan engelli adaylara yöneliktir.",
    hiddenCriteria:
      "İleri seviye SQL ve Python ile analiz deneyimi. Dashboard/BI aracı (Metabase, Looker vb.) tecrübesi.",
    interviews: [
      {
        id: "iv1",
        name: "İK Mülakatı",
        description: "Genel uyum görüşmesi.",
        defaultAssignee: "Deniz Aksu",
        order: 1,
        status: "active",
      },
      {
        id: "iv2",
        name: "Teknik Mülakat",
        description: "SQL ve analiz senaryoları.",
        defaultAssignee: "Halil Çakıroğlu",
        order: 2,
        status: "active",
      },
      {
        id: "iv3",
        name: "Vaka Çalışması",
        description: "Gerçek veri seti üzerinde analiz sunumu.",
        defaultAssignee: "Halil Çakıroğlu",
        order: 3,
        status: "active",
      },
    ],
    recommendedCandidates: [
      {
        id: "rc1",
        name: "Zeynep Arslan",
        matchScore: 88,
        previousJobTitle: "İş Analisti",
        lastStage: "Vaka Çalışması",
        status: "Havuzda",
      },
      {
        id: "rc2",
        name: "Burak Koç",
        matchScore: 70,
        previousJobTitle: "Raporlama Uzmanı",
        lastStage: "İK Mülakatı",
        status: "Reddedildi",
      },
    ],
    authorizedUsers: [{ id: "u1", name: "Halil Çakıroğlu", role: "İK Uzmanı" }],
    history: [
      {
        id: "h1",
        at: daysFromNow(-22, "10:00"),
        actorName: "Halil Çakıroğlu",
        actorType: "user",
        action: "İlan oluşturuldu",
      },
      {
        id: "h2",
        at: daysFromNow(-20, "08:00"),
        actorName: "Sistem",
        actorType: "system",
        action: "Yayınlandı",
      },
    ],
  },
  {
    id: "4",
    referenceNo: "HR-2046",
    title: "Satış Temsilcisi",
    department: "Satış",
    location: "İzmir",
    workModel: "field",
    seniorityLevel: "junior",
    status: "draft",
    applicationCount: 0,
    deadline: null,
    ownerName: "Deniz Aksu",
    employmentType: "full_time",
    publishedAt: null,
    deadlineTime: null,
    channels: [],
    hiringReason: "growth",
    isDisabilityPost: false,
    slug: "satis-temsilcisi",
    description:
      "Saha satış ekibimizi büyütmek için Satış Temsilcisi arıyoruz. İlan içeriği hazırlanmaktadır.",
    hiddenCriteria: "",
    interviews: [],
    recommendedCandidates: [],
    authorizedUsers: [{ id: "u3", name: "Deniz Aksu", role: "İK Uzmanı" }],
    history: [
      {
        id: "h1",
        at: daysFromNow(-1, "15:10"),
        actorName: "Deniz Aksu",
        actorType: "user",
        action: "İlan oluşturuldu",
      },
      {
        id: "h2",
        at: daysFromNow(-1, "15:11"),
        actorName: "Sistem",
        actorType: "system",
        action: "Taslak olarak kaydedildi",
      },
    ],
  },
  {
    id: "5",
    referenceNo: "HR-2033",
    title: "Ürün Yöneticisi",
    department: "Ürün",
    location: "İstanbul",
    workModel: "hybrid",
    seniorityLevel: "manager",
    status: "closed",
    applicationCount: 88,
    deadline: daysFromNow(-3),
    ownerName: "Halil Çakıroğlu",
    employmentType: "full_time",
    publishedAt: daysFromNow(-45),
    deadlineTime: "18:00",
    channels: ["career_net", "linkedin", "company_site"],
    hiringReason: "new_position",
    isDisabilityPost: false,
    slug: "urun-yoneticisi",
    description:
      "Ürün organizasyonumuza yeni bir ürün alanını sahiplenecek bir Ürün Yöneticisi arıyorduk. Bu ilan için işe alım tamamlanmıştır.",
    hiddenCriteria:
      "B2B SaaS ürün yönetiminde 5+ yıl. Veri odaklı karar alma ve deneyleme kültürü.",
    interviews: [
      {
        id: "iv1",
        name: "İK Mülakatı",
        description: "Genel uyum görüşmesi.",
        defaultAssignee: "Deniz Aksu",
        order: 1,
        status: "active",
      },
      {
        id: "iv2",
        name: "Yönetici Mülakatı",
        description: "Ürün vizyonu ve liderlik.",
        defaultAssignee: "Halil Çakıroğlu",
        order: 2,
        status: "active",
      },
      {
        id: "iv3",
        name: "Direktör Mülakatı",
        description: "Strateji ve kültür uyumu.",
        defaultAssignee: "Halil Çakıroğlu",
        order: 3,
        status: "active",
      },
    ],
    recommendedCandidates: [],
    authorizedUsers: [{ id: "u1", name: "Halil Çakıroğlu", role: "İK Uzmanı" }],
    history: [
      {
        id: "h1",
        at: daysFromNow(-47, "10:00"),
        actorName: "Halil Çakıroğlu",
        actorType: "user",
        action: "İlan oluşturuldu",
      },
      {
        id: "h2",
        at: daysFromNow(-45, "08:00"),
        actorName: "Sistem",
        actorType: "system",
        action: "Yayınlandı",
      },
      {
        id: "h3",
        at: daysFromNow(-3, "17:30"),
        actorName: "Halil Çakıroğlu",
        actorType: "user",
        action: "Kapatıldı",
        note: "İşe alım tamamlandı.",
      },
    ],
  },
  {
    id: "6",
    referenceNo: "HR-2050",
    title: "DevOps Mühendisi",
    department: "Altyapı",
    location: "İstanbul",
    workModel: "hybrid",
    seniorityLevel: "senior",
    status: "published",
    applicationCount: 14,
    deadline: daysFromNow(6),
    ownerName: "Deniz Aksu",
    employmentType: "full_time",
    publishedAt: daysFromNow(-8),
    deadlineTime: "18:00",
    channels: ["linkedin", "company_site"],
    hiringReason: "growth",
    isDisabilityPost: false,
    slug: "devops-muhendisi",
    description:
      "Altyapı ekibimize CI/CD, gözlemlenebilirlik ve bulut altyapısı konularında deneyimli bir DevOps Mühendisi arıyoruz.",
    hiddenCriteria:
      "AWS veya GCP + Kubernetes production deneyimi. Nöbet (on-call) rotasyonuna uygunluk.",
    interviews: [
      {
        id: "iv1",
        name: "İK Mülakatı",
        description: "Genel uyum görüşmesi.",
        defaultAssignee: "Deniz Aksu",
        order: 1,
        status: "active",
      },
      {
        id: "iv2",
        name: "Teknik Mülakat",
        description: "Altyapı, CI/CD ve senaryo çözümleri.",
        defaultAssignee: "Deniz Aksu",
        order: 2,
        status: "active",
      },
    ],
    recommendedCandidates: [
      {
        id: "rc1",
        name: "Onur Çelik",
        matchScore: 79,
        previousJobTitle: "Sistem Mühendisi",
        lastStage: "Teknik Mülakat",
        status: "Havuzda",
      },
    ],
    authorizedUsers: [{ id: "u3", name: "Deniz Aksu", role: "İK Uzmanı" }],
    history: [
      {
        id: "h1",
        at: daysFromNow(-10, "09:00"),
        actorName: "Deniz Aksu",
        actorType: "user",
        action: "İlan oluşturuldu",
      },
      {
        id: "h2",
        at: daysFromNow(-8, "08:00"),
        actorName: "Sistem",
        actorType: "system",
        action: "Yayınlandı",
      },
    ],
  },
];

function daysFromNow(days: number, time?: string): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  if (time) {
    const [h, m] = time.split(":").map(Number);
    d.setHours(h, m, 0, 0);
  }
  return d.toISOString();
}

/** List-row projection: only the summary fields the table needs. */
function toSummary(job: JobDetail): Job {
  const {
    id,
    referenceNo,
    title,
    department,
    location,
    workModel,
    seniorityLevel,
    status,
    applicationCount,
    deadline,
    ownerName,
  } = job;
  return {
    id,
    referenceNo,
    title,
    department,
    location,
    workModel,
    seniorityLevel,
    status,
    applicationCount,
    deadline,
    ownerName,
  };
}

export async function getJobs(): Promise<Job[]> {
  return MOCK_JOB_DETAILS.map(toSummary);
}

/**
 * Cached per-request so the detail layout and each tab page share a single
 * lookup instead of re-fetching (React `cache`).
 */
export const getJobById = cache(
  async (id: string): Promise<JobDetail | null> => {
    return MOCK_JOB_DETAILS.find((job) => job.id === id) ?? null;
  },
);
