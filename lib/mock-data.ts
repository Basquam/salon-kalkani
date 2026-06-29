export const salon = {
  name: "Işıl Beauty Studio",
  phone: "05XX XXX XX 00",
  location: "Kadıköy, İstanbul",
  hours: "09:00 - 19:00",
  services: "Saç, kaş, kirpik, cilt bakımı, tırnak",
};

export const salonSettings = [
  {
    id: "kapora",
    label: "Kapora politikası",
    value: "Riskli müşteri ve yoğun saatlerde öner",
  },
  {
    id: "hatirlatma",
    label: "Randevu hatırlatma",
    value: "Randevudan 24 saat önce",
  },
  {
    id: "iptal",
    label: "İptal politikası",
    value: "6 saat öncesine kadar ücretsiz",
  },
  { id: "paket", label: "Paket takibi", value: "Aktif" },
];

export const whatsappTemplates = [
  {
    id: "onay",
    name: "Randevu onayı",
    tag: "Onay",
    text: "Merhaba {müşteri}, {tarih} {saat} randevunuzu onaylıyor musunuz?",
  },
  {
    id: "hatirlatma",
    name: "Randevu hatırlatma",
    tag: "Hatırlatma",
    text: "Merhaba {müşteri}, yarın {saat} randevunuz var. Bekliyoruz.",
  },
  {
    id: "kapora",
    name: "Kapora isteği",
    tag: "Kapora",
    text: "Merhaba {müşteri}, randevunuzu netleştirmek için {tutar} TL kapora rica ediyoruz.",
  },
  {
    id: "bosluk",
    name: "Boş saat mesajı",
    tag: "Fırsat",
    text: "Bugün {saat} için boşluk oluştu. Uygunsanız sizi alabiliriz.",
  },
  {
    id: "paket",
    name: "Paket / seans hatırlatma",
    tag: "Paket",
    text: "Merhaba {müşteri}, paketinizde {kalan} seansınız kaldı.",
  },
];

export const todaySummary = {
  appointmentsToday: 8,
  confirmedAppointments: 5,
  waitingConfirmations: 3,
  riskyCustomers: 2,
  depositRecommendations: 1,
  estimatedLostRevenueTl: 1200,
  protectedRevenueTl: 2800,
  savedTimeThisWeekHours: 4,
};

export const riskyAppointments = [
  {
    id: "r1",
    customerName: "Elif Yıldız",
    time: "14:30",
    service: "Saç Boyama",
    reason: "Son 3 randevudan 2'sine gelmedi",
  },
  {
    id: "r2",
    customerName: "Mert Aydın",
    time: "17:00",
    service: "Sakal Tıraşı",
    reason: "Randevuyu hiç onaylamadı",
  },
];

export const waitingConfirmations = [
  {
    id: "w1",
    customerName: "Buse Kara",
    time: "11:00",
    service: "Cilt Bakımı",
    revenueTl: 750,
  },
  {
    id: "w2",
    customerName: "Cem Polat",
    time: "13:00",
    service: "Saç Kesimi",
    revenueTl: 350,
  },
  {
    id: "w3",
    customerName: "Selin Demir",
    time: "16:30",
    service: "Manikür",
    revenueTl: 450,
  },
];

export const depositRecommendation = {
  customerName: "Elif Yıldız",
  time: "14:30",
  service: "Saç Boyama",
  amountTl: 200,
  reason: "Yüksek değerli randevu ve gelmeme riski",
};

export const backupSlotOpportunity = {
  time: "15:15",
  riskReason: "Mert Aydın randevuyu hiç onaylamadı",
  estimatedLostRevenueTl: 400,
  backupCandidates: [
    { id: "kb1", name: "Derya Şahin", service: "Sakal Tıraşı", trustScore: 58, reason: "Bu saatte daha önce randevu almak istedi" },
    { id: "kb2", name: "Rana Yılmaz", service: "Fön", trustScore: 88, reason: "Son dakika randevuya açık" },
    { id: "kb3", name: "Hale Öztürk", service: "Saç kesimi", trustScore: 75, reason: "Bekleme listesinde" },
  ],
};

export type AppointmentStatus =
  | "onayBekliyor"
  | "onaylandı"
  | "kaporaOnerilir"
  | "bosluqRiski"
  | "geldi"
  | "gelmedi";

export const todaysAppointments: Array<{
  id: string;
  time: string;
  customerName: string;
  service: string;
  staffName: string;
  status: AppointmentStatus;
  risky: boolean;
  priceTl?: number;
}> = [
  {
    id: "a1",
    time: "09:30",
    customerName: "Elif Yıldız",
    service: "Saç kesim & fön",
    staffName: "Aslı",
    status: "onayBekliyor",
    risky: true,
    priceTl: 450,
  },
  {
    id: "a2",
    time: "11:00",
    customerName: "Merve Aksoy",
    service: "Kaş tasarım",
    staffName: "Buse",
    status: "onaylandı",
    risky: false,
    priceTl: 200,
  },
  {
    id: "a3",
    time: "13:30",
    customerName: "Derya Şahin",
    service: "Cilt bakımı",
    staffName: "Aslı",
    status: "kaporaOnerilir",
    risky: false,
    priceTl: 650,
  },
  {
    id: "a4",
    time: "15:00",
    customerName: "Selin Kaya",
    service: "Protez tırnak",
    staffName: "Buse",
    status: "onayBekliyor",
    risky: false,
    priceTl: 500,
  },
  {
    id: "a5",
    time: "17:30",
    customerName: "Ayça Demir",
    service: "Kirpik lifting",
    staffName: "Aslı",
    status: "bosluqRiski",
    risky: false,
    priceTl: 350,
  },
];

export type TrustStatus = "guvenilir" | "dikkat" | "riskli" | "kaporaOnerilir";

export const customers: Array<{
  id: string;
  name: string;
  phone: string;
  trustStatus: TrustStatus;
  trustScore: number;
  lastService: string;
  note: string;
  actionLabel: string;
  noShowCount: number;
  lastMinuteCancelCount: number;
  confirmedCount: number;
  history: Array<{ date: string; service: string; result: string }>;
  packageInfo?: { name: string; sessionsLeft: number };
}> = [
  {
    id: "elif-yildiz",
    name: "Elif Yıldız",
    phone: "05XX XXX XX 12",
    trustStatus: "riskli",
    trustScore: 42,
    lastService: "Saç kesim & fön",
    note: "Son 2 randevudan birine gelmedi, bugün onay bekliyor.",
    actionLabel: "Kapora iste",
    noShowCount: 2,
    lastMinuteCancelCount: 1,
    confirmedCount: 3,
    history: [
      { date: "12 Haziran", service: "Saç kesim & fön", result: "Gelmedi" },
      { date: "28 Mayıs", service: "Fön", result: "Geldi" },
      { date: "10 Mayıs", service: "Saç bakım", result: "Son dakika erteledi" },
    ],
  },
  {
    id: "merve-aksoy",
    name: "Merve Aksoy",
    phone: "05XX XXX XX 34",
    trustStatus: "guvenilir",
    trustScore: 91,
    lastService: "Kaş tasarım",
    note: "Son 6 randevusuna zamanında geldi.",
    actionLabel: "Hatırlatma gönder",
    noShowCount: 0,
    lastMinuteCancelCount: 0,
    confirmedCount: 6,
    history: [
      { date: "20 Haziran", service: "Kaş tasarım", result: "Geldi" },
      { date: "30 Mayıs", service: "Kaş tasarım", result: "Geldi" },
      { date: "5 Mayıs", service: "Kaş laminasyon", result: "Geldi" },
    ],
  },
  {
    id: "derya-sahin",
    name: "Derya Şahin",
    phone: "05XX XXX XX 56",
    trustStatus: "kaporaOnerilir",
    trustScore: 58,
    lastService: "Cilt bakımı",
    note: "Yoğun saatlerde sık değişiklik yapıyor.",
    actionLabel: "Kapora iste",
    noShowCount: 1,
    lastMinuteCancelCount: 2,
    confirmedCount: 4,
    history: [
      { date: "18 Haziran", service: "Cilt bakımı", result: "Son dakika erteledi" },
      { date: "2 Haziran", service: "Cilt bakımı", result: "Geldi" },
      { date: "15 Mayıs", service: "Cilt bakımı", result: "Gelmedi" },
    ],
  },
  {
    id: "selin-kaya",
    name: "Selin Kaya",
    phone: "05XX XXX XX 78",
    trustStatus: "dikkat",
    trustScore: 67,
    lastService: "Protez tırnak",
    note: "İki kez son dakika erteleme yaptı.",
    actionLabel: "Onay mesajı gönder",
    noShowCount: 0,
    lastMinuteCancelCount: 2,
    confirmedCount: 5,
    history: [
      { date: "19 Haziran", service: "Protez tırnak", result: "Son dakika erteledi" },
      { date: "1 Haziran", service: "Protez tırnak", result: "Geldi" },
      { date: "12 Mayıs", service: "Protez tırnak", result: "Son dakika erteledi" },
    ],
  },
  {
    id: "ayca-demir",
    name: "Ayça Demir",
    phone: "05XX XXX XX 90",
    trustStatus: "guvenilir",
    trustScore: 86,
    lastService: "Kirpik lifting",
    note: "Paket müşterisi, 3 seansı kaldı.",
    actionLabel: "Paket hatırlat",
    noShowCount: 0,
    lastMinuteCancelCount: 0,
    confirmedCount: 7,
    history: [
      { date: "21 Haziran", service: "Kirpik lifting", result: "Geldi" },
      { date: "24 Mayıs", service: "Kirpik lifting", result: "Geldi" },
      { date: "27 Nisan", service: "Kirpik lifting", result: "Geldi" },
    ],
    packageInfo: { name: "Kirpik lifting paketi", sessionsLeft: 3 },
  },
];

export const todayEmptySlot = {
  time: "16:00",
  estimatedLostRevenueTl: 450,
  note: "16:00 saatinde iptal riski var",
  backupCandidates: [
    { id: "bc1", name: "Rana Yılmaz", service: "Fön", trustScore: 88, reason: "Bugün müsait, daha önce bu saati istedi" },
    { id: "bc2", name: "Hale Öztürk", service: "Saç kesimi", trustScore: 75, reason: "Son dakika randevuya açık" },
    { id: "bc3", name: "Damla Çetin", service: "Kaş tasarım", trustScore: 82, reason: "Bekleme listesinde" },
  ],
};

export const tomorrowAppointments: Array<{
  id: string;
  time: string;
  customerName: string;
  service: string;
  staffName: string;
  status: AppointmentStatus;
  risky: boolean;
  priceTl?: number;
}> = [
  { id: "t1", time: "10:00", customerName: "Nisa Çelik", service: "Kaş tasarım", staffName: "Buse", status: "onayBekliyor", risky: false, priceTl: 200 },
  { id: "t2", time: "12:30", customerName: "Elif Yıldız", service: "Fön", staffName: "Aslı", status: "kaporaOnerilir", risky: true, priceTl: 250 },
  { id: "t3", time: "15:00", customerName: "Zeynep Arslan", service: "Manikür & pedikür", staffName: "Buse", status: "onaylandı", risky: false, priceTl: 400 },
  { id: "t4", time: "17:00", customerName: "Ayça Demir", service: "Kirpik lifting", staffName: "Aslı", status: "onayBekliyor", risky: false, priceTl: 350 },
];

export const tomorrowEmptySlot = {
  time: "13:30",
  estimatedLostRevenueTl: 350,
  note: "13:30 saatinde iptal riski var",
  backupCandidates: [
    { id: "bt1", name: "Seda Kılıç", service: "Cilt bakımı", trustScore: 90, reason: "Bekleme listesinde" },
    { id: "bt2", name: "Gül Arslan", service: "Manikür", trustScore: 72, reason: "Son dakika randevuya açık" },
  ],
};

export const tomorrowSummary = {
  appointmentsToday: 4,
  waitingConfirmations: 2,
  riskyCustomers: 1,
  depositRecommendations: 1,
};

export const saturdayAppointments: Array<{
  id: string;
  time: string;
  customerName: string;
  service: string;
  staffName: string;
  status: AppointmentStatus;
  risky: boolean;
  priceTl?: number;
}> = [
  { id: "s1", time: "09:00", customerName: "Deniz Akar", service: "Saç boyama", staffName: "Aslı", status: "onaylandı", risky: false, priceTl: 800 },
  { id: "s2", time: "10:30", customerName: "Buse Kara", service: "Cilt bakımı", staffName: "Aslı", status: "onayBekliyor", risky: false, priceTl: 650 },
  { id: "s3", time: "12:00", customerName: "Selin Kaya", service: "Protez tırnak", staffName: "Buse", status: "onaylandı", risky: false, priceTl: 500 },
  { id: "s4", time: "14:00", customerName: "Merve Aksoy", service: "Kaş laminasyon", staffName: "Buse", status: "onaylandı", risky: false, priceTl: 300 },
  { id: "s5", time: "15:30", customerName: "Ece Güneş", service: "Kirpik tasarım", staffName: "Aslı", status: "kaporaOnerilir", risky: false, priceTl: 400 },
  { id: "s6", time: "17:00", customerName: "Derya Şahin", service: "Cilt bakımı", staffName: "Aslı", status: "bosluqRiski", risky: false, priceTl: 650 },
];

export const saturdaySummary = {
  appointmentsToday: 6,
  waitingConfirmations: 1,
  riskyCustomers: 0,
  depositRecommendations: 1,
};
