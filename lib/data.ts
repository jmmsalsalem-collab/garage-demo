// ---------------------------------------------------------------------------
// Mock data for the AutoPulse AI garage CRM demo (Kuwait / KWD edition).
// Internally consistent: customers ↔ vehicles ↔ work orders link by id.
// ---------------------------------------------------------------------------

import type { Lang } from "@/lib/i18n";

export type Loyalty = "New" | "Regular" | "VIP";
export type WorkOrderStatus =
  | "In Progress"
  | "Waiting Parts"
  | "Completed"
  | "Picked Up";

export type Customer = {
  id: string;
  name: string;
  nameAr: string;
  phone: string;
  email: string;
  vehicleIds: string[];
  lastVisit: string;
  totalSpent: number;
  loyalty: Loyalty;
};

export type Vehicle = {
  id: string;
  vin: string;
  year: number;
  make: string;
  model: string;
  ownerId: string;
  mileage: number;
  nextServiceDue: string;
};

export type WorkOrder = {
  id: string;
  customerId: string;
  vehicleId: string;
  serviceType: string;
  mechanic: string;
  status: WorkOrderStatus;
  estimatedCost: number;
  actualCost: number | null;
  createdAt: string;
};

export type Part = {
  id: string;
  name: string;
  nameAr: string;
  partNo: string;
  inStock: number;
  reorderLevel: number;
  supplier: string;
  unitCost: number;
};

export const MECHANICS = [
  "Ahmad Al-Rashidi",
  "Sara Al-Otaibi",
  "Khalid Al-Sabah",
  "Yousef Al-Ajmi",
  "Maryam Al-Failakawi",
];

// Labor rates in KWD.
export const SERVICE_TYPES: { name: string; rate: number }[] = [
  { name: "Oil Change", rate: 10 },
  { name: "Brake Repair", rate: 60 },
  { name: "Diagnostics", rate: 12 },
  { name: "Tire Service", rate: 20 },
  { name: "Engine Repair", rate: 280 },
  { name: "AC Service", rate: 45 },
  { name: "Transmission", rate: 320 },
  { name: "Battery Replacement", rate: 35 },
];

export const STATUSES: WorkOrderStatus[] = [
  "In Progress",
  "Waiting Parts",
  "Completed",
  "Picked Up",
];

export const VEHICLES: Vehicle[] = [
  { id: "V01", vin: "JTMHV05J104221031", year: 2021, make: "Toyota", model: "Land Cruiser", ownerId: "C01", mileage: 64210, nextServiceDue: "2026-08-15" },
  { id: "V02", vin: "JN8AY2NF0M9300215", year: 2022, make: "Nissan", model: "Patrol", ownerId: "C02", mileage: 38940, nextServiceDue: "2026-07-02" },
  { id: "V03", vin: "58ABK1GG7KU012933", year: 2019, make: "Lexus", model: "ES 350", ownerId: "C03", mileage: 71800, nextServiceDue: "2026-06-29" },
  { id: "V04", vin: "1GKS2CKJ0PR318204", year: 2023, make: "GMC", model: "Yukon", ownerId: "C04", mileage: 24100, nextServiceDue: "2026-09-10" },
  { id: "V05", vin: "4T1B11HK5JU557120", year: 2018, make: "Toyota", model: "Camry", ownerId: "C05", mileage: 98750, nextServiceDue: "2026-07-18" },
  { id: "V06", vin: "JTJGVCAW5N5010448", year: 2022, make: "Lexus", model: "LX 600", ownerId: "C06", mileage: 31200, nextServiceDue: "2026-10-05" },
  { id: "V07", vin: "1GNSKBKC2LR250119", year: 2020, make: "Chevrolet", model: "Tahoe", ownerId: "C07", mileage: 76500, nextServiceDue: "2026-06-30" },
  { id: "V08", vin: "1FMJU1JT8MEA60213", year: 2021, make: "Ford", model: "Expedition", ownerId: "C08", mileage: 42900, nextServiceDue: "2026-11-20" },
  { id: "V09", vin: "4JGDA5HB9KB210337", year: 2019, make: "Mercedes-Benz", model: "GLE 450", ownerId: "C09", mileage: 58300, nextServiceDue: "2026-07-25" },
  { id: "V10", vin: "JTMHV05J802110874", year: 2017, make: "Toyota", model: "Land Cruiser", ownerId: "C10", mileage: 134800, nextServiceDue: "2026-06-28" },
  { id: "V11", vin: "5NPE34AF2LH012640", year: 2020, make: "Hyundai", model: "Sonata", ownerId: "C11", mileage: 67200, nextServiceDue: "2026-08-30" },
  { id: "V12", vin: "KNDPMCAC4M7920118", year: 2021, make: "Kia", model: "Sportage", ownerId: "C12", mileage: 39600, nextServiceDue: "2026-09-22" },
  { id: "V13", vin: "4T1G11AK7NU667240", year: 2023, make: "Toyota", model: "Camry", ownerId: "C01", mileage: 21400, nextServiceDue: "2026-10-12" },
  { id: "V14", vin: "5UXCR6C09L9C20418", year: 2019, make: "BMW", model: "X5", ownerId: "C04", mileage: 61800, nextServiceDue: "2026-07-08" },
  { id: "V15", vin: "1N4BL4BV6LC190552", year: 2020, make: "Nissan", model: "Altima", ownerId: "C13", mileage: 54900, nextServiceDue: "2026-08-05" },
];

export const CUSTOMERS: Customer[] = [
  { id: "C01", name: "Mohammed Al-Sabah", nameAr: "محمد الصباح", phone: "+965 9912 0182", email: "m.alsabah@gmail.com", vehicleIds: ["V01", "V13"], lastVisit: "2026-06-21", totalSpent: 1840, loyalty: "VIP" },
  { id: "C02", name: "Fatima Al-Mutairi", nameAr: "فاطمة المطيري", phone: "+965 6650 0143", email: "fatima.m@outlook.com", vehicleIds: ["V02"], lastVisit: "2026-06-24", totalSpent: 460, loyalty: "Regular" },
  { id: "C03", name: "Abdullah Al-Enezi", nameAr: "عبدالله العنزي", phone: "+965 5511 0117", email: "a.alenezi@yahoo.com", vehicleIds: ["V03"], lastVisit: "2026-06-25", totalSpent: 1320, loyalty: "VIP" },
  { id: "C04", name: "Noura Al-Qattan", nameAr: "نورة القطان", phone: "+965 9988 0199", email: "noura.q@gmail.com", vehicleIds: ["V04", "V14"], lastVisit: "2026-06-18", totalSpent: 2070, loyalty: "VIP" },
  { id: "C05", name: "Saud Al-Dosari", nameAr: "سعود الدوسري", phone: "+965 6604 0164", email: "saud.d@protonmail.com", vehicleIds: ["V05"], lastVisit: "2026-05-30", totalSpent: 280, loyalty: "Regular" },
  { id: "C06", name: "Dana Al-Khaled", nameAr: "دانة الخالد", phone: "+965 9123 0128", email: "dana.k@gmail.com", vehicleIds: ["V06"], lastVisit: "2026-06-26", totalSpent: 90, loyalty: "New" },
  { id: "C07", name: "Bader Al-Hajri", nameAr: "بدر الهاجري", phone: "+965 5078 0153", email: "bader.h@icloud.com", vehicleIds: ["V07"], lastVisit: "2026-06-20", totalSpent: 760, loyalty: "Regular" },
  { id: "C08", name: "Hessa Al-Roumi", nameAr: "حصة الرومي", phone: "+965 9745 0176", email: "hessa.r@gmail.com", vehicleIds: ["V08"], lastVisit: "2026-06-15", totalSpent: 210, loyalty: "Regular" },
  { id: "C09", name: "Faisal Al-Mansour", nameAr: "فيصل المنصور", phone: "+965 6692 0138", email: "faisal.m@gmail.com", vehicleIds: ["V09"], lastVisit: "2026-06-23", totalSpent: 640, loyalty: "Regular" },
  { id: "C10", name: "Latifa Al-Saleh", nameAr: "لطيفة الصالح", phone: "+965 9934 0191", email: "latifa.s@yahoo.com", vehicleIds: ["V10"], lastVisit: "2026-06-27", totalSpent: 2280, loyalty: "VIP" },
  { id: "C11", name: "Omar Al-Fadhli", nameAr: "عمر الفضلي", phone: "+965 5519 0109", email: "omar.f@gmail.com", vehicleIds: ["V11"], lastVisit: "2026-06-12", totalSpent: 370, loyalty: "Regular" },
  { id: "C12", name: "Shaikha Al-Awadhi", nameAr: "شيخة العوضي", phone: "+965 9947 0147", email: "shaikha.a@outlook.com", vehicleIds: ["V12"], lastVisit: "2026-06-22", totalSpent: 130, loyalty: "New" },
  { id: "C13", name: "Nasser Al-Bahar", nameAr: "ناصر البحر", phone: "+965 6685 0185", email: "nasser.b@gmail.com", vehicleIds: ["V15"], lastVisit: "2026-06-19", totalSpent: 690, loyalty: "Regular" },
];

export const WORK_ORDERS: WorkOrder[] = [
  { id: "WO-1042", customerId: "C10", vehicleId: "V10", serviceType: "Transmission", mechanic: "Ahmad Al-Rashidi", status: "In Progress", estimatedCost: 320, actualCost: null, createdAt: "2026-06-22" },
  { id: "WO-1041", customerId: "C03", vehicleId: "V03", serviceType: "Engine Repair", mechanic: "Khalid Al-Sabah", status: "Waiting Parts", estimatedCost: 280, actualCost: null, createdAt: "2026-06-21" },
  { id: "WO-1040", customerId: "C02", vehicleId: "V02", serviceType: "Brake Repair", mechanic: "Sara Al-Otaibi", status: "In Progress", estimatedCost: 65, actualCost: null, createdAt: "2026-06-24" },
  { id: "WO-1039", customerId: "C06", vehicleId: "V06", serviceType: "Oil Change", mechanic: "Maryam Al-Failakawi", status: "Completed", estimatedCost: 10, actualCost: 10, createdAt: "2026-06-26" },
  { id: "WO-1038", customerId: "C04", vehicleId: "V04", serviceType: "Diagnostics", mechanic: "Yousef Al-Ajmi", status: "In Progress", estimatedCost: 12, actualCost: null, createdAt: "2026-06-25" },
  { id: "WO-1037", customerId: "C07", vehicleId: "V07", serviceType: "AC Service", mechanic: "Sara Al-Otaibi", status: "Waiting Parts", estimatedCost: 55, actualCost: null, createdAt: "2026-06-20" },
  { id: "WO-1036", customerId: "C01", vehicleId: "V01", serviceType: "Brake Repair", mechanic: "Ahmad Al-Rashidi", status: "Completed", estimatedCost: 70, actualCost: 72, createdAt: "2026-06-21" },
  { id: "WO-1035", customerId: "C09", vehicleId: "V09", serviceType: "Tire Service", mechanic: "Maryam Al-Failakawi", status: "Picked Up", estimatedCost: 24, actualCost: 24, createdAt: "2026-06-23" },
  { id: "WO-1034", customerId: "C13", vehicleId: "V15", serviceType: "Battery Replacement", mechanic: "Khalid Al-Sabah", status: "Picked Up", estimatedCost: 35, actualCost: 32, createdAt: "2026-06-19" },
  { id: "WO-1033", customerId: "C05", vehicleId: "V05", serviceType: "Diagnostics", mechanic: "Yousef Al-Ajmi", status: "Completed", estimatedCost: 12, actualCost: 12, createdAt: "2026-06-18" },
  { id: "WO-1032", customerId: "C08", vehicleId: "V08", serviceType: "Tire Service", mechanic: "Maryam Al-Failakawi", status: "Picked Up", estimatedCost: 20, actualCost: 20, createdAt: "2026-06-15" },
  { id: "WO-1031", customerId: "C11", vehicleId: "V11", serviceType: "AC Service", mechanic: "Sara Al-Otaibi", status: "Picked Up", estimatedCost: 48, actualCost: 45, createdAt: "2026-06-12" },
  { id: "WO-1030", customerId: "C12", vehicleId: "V12", serviceType: "Oil Change", mechanic: "Maryam Al-Failakawi", status: "Picked Up", estimatedCost: 12, actualCost: 12, createdAt: "2026-06-22" },
  { id: "WO-1029", customerId: "C04", vehicleId: "V14", serviceType: "Brake Repair", mechanic: "Ahmad Al-Rashidi", status: "Waiting Parts", estimatedCost: 75, actualCost: null, createdAt: "2026-06-23" },
  { id: "WO-1028", customerId: "C10", vehicleId: "V10", serviceType: "Oil Change", mechanic: "Khalid Al-Sabah", status: "Picked Up", estimatedCost: 11, actualCost: 11, createdAt: "2026-06-05" },
  { id: "WO-1027", customerId: "C01", vehicleId: "V13", serviceType: "Diagnostics", mechanic: "Yousef Al-Ajmi", status: "Picked Up", estimatedCost: 12, actualCost: 12, createdAt: "2026-06-08" },
  { id: "WO-1026", customerId: "C03", vehicleId: "V03", serviceType: "Tire Service", mechanic: "Maryam Al-Failakawi", status: "Picked Up", estimatedCost: 28, actualCost: 28, createdAt: "2026-06-02" },
  { id: "WO-1025", customerId: "C07", vehicleId: "V07", serviceType: "Engine Repair", mechanic: "Khalid Al-Sabah", status: "Picked Up", estimatedCost: 240, actualCost: 265, createdAt: "2026-05-28" },
];

// Unit costs in KWD.
export const INVENTORY: Part[] = [
  { id: "P01", name: "Synthetic Oil 5W-30 (1L)", nameAr: "زيت صناعي 5W-30 (لتر)", partNo: "OIL-5W30-1L", inStock: 84, reorderLevel: 40, supplier: "Valvoline", unitCost: 2.5 },
  { id: "P02", name: "Oil Filter (Standard)", nameAr: "فلتر زيت (قياسي)", partNo: "FLT-OIL-STD", inStock: 22, reorderLevel: 30, supplier: "Fram", unitCost: 2.0 },
  { id: "P03", name: "Front Brake Pads (Ceramic)", nameAr: "تيل فرامل أمامي (سيراميك)", partNo: "BRK-PAD-FC", inStock: 12, reorderLevel: 15, supplier: "Bosch", unitCost: 12.0 },
  { id: "P04", name: "Brake Rotor (Vented)", nameAr: "ديسك فرامل (مهوّى)", partNo: "BRK-ROT-V", inStock: 8, reorderLevel: 10, supplier: "Bosch", unitCost: 18.0 },
  { id: "P05", name: "Tire 275/60R20", nameAr: "إطار 275/60R20", partNo: "TIRE-2756020", inStock: 16, reorderLevel: 12, supplier: "Michelin", unitCost: 34.0 },
  { id: "P06", name: "12V AGM Battery", nameAr: "بطارية 12 فولت AGM", partNo: "BAT-12V-AGM", inStock: 6, reorderLevel: 8, supplier: "ACDelco", unitCost: 28.0 },
  { id: "P07", name: "Engine Air Filter", nameAr: "فلتر هواء المحرك", partNo: "FLT-AIR-ENG", inStock: 34, reorderLevel: 20, supplier: "K&N", unitCost: 6.0 },
  { id: "P08", name: "Cabin Air Filter", nameAr: "فلتر هواء المقصورة", partNo: "FLT-AIR-CAB", inStock: 28, reorderLevel: 20, supplier: "Fram", unitCost: 4.5 },
  { id: "P09", name: "Spark Plug (Iridium)", nameAr: "بوجيه (إيريديوم)", partNo: "SPK-IRID", inStock: 96, reorderLevel: 50, supplier: "NGK", unitCost: 3.0 },
  { id: "P10", name: "Serpentine Belt", nameAr: "سير المحرك", partNo: "BLT-SERP", inStock: 9, reorderLevel: 10, supplier: "Gates", unitCost: 9.0 },
  { id: "P11", name: "AC Refrigerant R-134a", nameAr: "غاز تكييف R-134a", partNo: "AC-R134A", inStock: 4, reorderLevel: 6, supplier: "Honeywell", unitCost: 14.0 },
  { id: "P12", name: "Wiper Blade Set", nameAr: "طقم مساحات", partNo: "WPR-SET", inStock: 41, reorderLevel: 25, supplier: "Bosch", unitCost: 6.5 },
  { id: "P13", name: "Coolant / Antifreeze (1gal)", nameAr: "سائل تبريد (جالون)", partNo: "CLT-1G", inStock: 19, reorderLevel: 15, supplier: "Prestone", unitCost: 5.0 },
  { id: "P14", name: "Transmission Fluid ATF (1L)", nameAr: "زيت ناقل حركة ATF (لتر)", partNo: "TRN-ATF-1L", inStock: 7, reorderLevel: 18, supplier: "Valvoline", unitCost: 3.5 },
  { id: "P15", name: "Alternator (Reman)", nameAr: "دينمو (مُجدَّد)", partNo: "ALT-REMAN", inStock: 3, reorderLevel: 4, supplier: "Denso", unitCost: 32.0 },
];

// --- Revenue: last 12 months (KWD). Totals derived from byService. -------
export type MonthRevenue = {
  month: string;
  total: number;
  byService: Record<string, number>;
};

const RAW_MONTHS: { month: string; by: Record<string, number> }[] = [
  { month: "Jul '25", by: { "Oil Change": 420, "Brake Repair": 980, Diagnostics: 320, "Tire Service": 460, "Engine Repair": 1240, "AC Service": 720, Transmission: 630, "Battery Replacement": 260 } },
  { month: "Aug '25", by: { "Oil Change": 450, "Brake Repair": 1020, Diagnostics: 360, "Tire Service": 510, "Engine Repair": 1380, "AC Service": 980, Transmission: 590, "Battery Replacement": 270 } },
  { month: "Sep '25", by: { "Oil Change": 430, "Brake Repair": 1100, Diagnostics: 340, "Tire Service": 490, "Engine Repair": 1160, "AC Service": 680, Transmission: 670, "Battery Replacement": 310 } },
  { month: "Oct '25", by: { "Oil Change": 480, "Brake Repair": 1210, Diagnostics: 390, "Tire Service": 620, "Engine Repair": 1320, "AC Service": 460, Transmission: 810, "Battery Replacement": 340 } },
  { month: "Nov '25", by: { "Oil Change": 510, "Brake Repair": 1280, Diagnostics: 420, "Tire Service": 740, "Engine Repair": 1390, "AC Service": 380, Transmission: 820, "Battery Replacement": 370 } },
  { month: "Dec '25", by: { "Oil Change": 460, "Brake Repair": 1140, Diagnostics: 380, "Tire Service": 680, "Engine Repair": 1210, "AC Service": 340, Transmission: 800, "Battery Replacement": 430 } },
  { month: "Jan '26", by: { "Oil Change": 440, "Brake Repair": 1190, Diagnostics: 400, "Tire Service": 560, "Engine Repair": 1180, "AC Service": 320, Transmission: 720, "Battery Replacement": 380 } },
  { month: "Feb '26", by: { "Oil Change": 470, "Brake Repair": 1230, Diagnostics: 410, "Tire Service": 590, "Engine Repair": 1340, "AC Service": 410, Transmission: 760, "Battery Replacement": 360 } },
  { month: "Mar '26", by: { "Oil Change": 520, "Brake Repair": 1310, Diagnostics: 440, "Tire Service": 670, "Engine Repair": 1420, "AC Service": 630, Transmission: 770, "Battery Replacement": 360 } },
  { month: "Apr '26", by: { "Oil Change": 540, "Brake Repair": 1360, Diagnostics: 460, "Tire Service": 710, "Engine Repair": 1480, "AC Service": 840, Transmission: 740, "Battery Replacement": 350 } },
  { month: "May '26", by: { "Oil Change": 560, "Brake Repair": 1410, Diagnostics: 480, "Tire Service": 760, "Engine Repair": 1520, "AC Service": 1090, Transmission: 640, "Battery Replacement": 370 } },
  { month: "Jun '26", by: { "Oil Change": 590, "Brake Repair": 1480, Diagnostics: 510, "Tire Service": 820, "Engine Repair": 1560, "AC Service": 1340, Transmission: 580, "Battery Replacement": 370 } },
];

export const MONTHLY_REVENUE: MonthRevenue[] = RAW_MONTHS.map((m) => ({
  month: m.month,
  byService: m.by,
  total: Object.values(m.by).reduce((a, b) => a + b, 0),
}));

export const WEEKLY_REVENUE = [
  { week: "Week 1", amount: 1680 },
  { week: "Week 2", amount: 1920 },
  { week: "Week 3", amount: 2110 },
  { week: "Week 4", amount: 1540 },
];

export const REVENUE_BY_MECHANIC = [
  { mechanic: "Ahmad Al-Rashidi", amount: 2280, jobs: 41 },
  { mechanic: "Khalid Al-Sabah", amount: 2040, jobs: 28 },
  { mechanic: "Sara Al-Otaibi", amount: 1560, jobs: 37 },
  { mechanic: "Yousef Al-Ajmi", amount: 1180, jobs: 33 },
  { mechanic: "Maryam Al-Failakawi", amount: 940, jobs: 52 },
];

export type Activity = {
  id: string;
  type: "completed" | "new" | "payment" | "parts" | "customer";
  text: string;
  textAr: string;
  time: string;
  timeAr: string;
};

export const ACTIVITY: Activity[] = [
  { id: "A1", type: "completed", text: "WO-1039 marked Completed — Oil Change for Dana Al-Khaled", textAr: "اكتمل الأمر WO-1039 — تغيير زيت لدانة الخالد", time: "12 min ago", timeAr: "قبل ١٢ دقيقة" },
  { id: "A2", type: "payment", text: "Payment received — 265 KD from Bader Al-Hajri (WO-1025)", textAr: "تم استلام دفعة — ٢٦٥ د.ك من بدر الهاجري (WO-1025)", time: "48 min ago", timeAr: "قبل ٤٨ دقيقة" },
  { id: "A3", type: "new", text: "New work order WO-1040 created — Brake Repair, Nissan Patrol", textAr: "أمر عمل جديد WO-1040 — إصلاح فرامل، نيسان باترول", time: "1 hr ago", timeAr: "قبل ساعة" },
  { id: "A4", type: "parts", text: "AC Refrigerant R-134a is below reorder level (4 left)", textAr: "غاز التكييف R-134a تحت حد الطلب (٤ متبقية)", time: "2 hr ago", timeAr: "قبل ساعتين" },
  { id: "A5", type: "customer", text: "New customer added — Shaikha Al-Awadhi (Kia Sportage)", textAr: "عميل جديد — شيخة العوضي (كيا سبورتاج)", time: "3 hr ago", timeAr: "قبل ٣ ساعات" },
  { id: "A6", type: "completed", text: "WO-1033 marked Completed — Diagnostics for Saud Al-Dosari", textAr: "اكتمل الأمر WO-1033 — فحص لسعود الدوسري", time: "5 hr ago", timeAr: "قبل ٥ ساعات" },
  { id: "A7", type: "new", text: "WO-1042 assigned to Ahmad Al-Rashidi — Transmission, Land Cruiser", textAr: "تم إسناد WO-1042 لأحمد الرشيدي — ناقل حركة، لاندكروزر", time: "Yesterday", timeAr: "أمس" },
];

// --- Selectors / helpers --------------------------------------------------

export const customerById = (id: string) => CUSTOMERS.find((c) => c.id === id);
export const vehicleById = (id: string) => VEHICLES.find((v) => v.id === id);

export const vehicleLabel = (v?: Vehicle) =>
  v ? `${v.year} ${v.make} ${v.model}` : "—";

export const customerName = (c: Customer | undefined, lang: Lang) =>
  c ? (lang === "ar" ? c.nameAr : c.name) : "—";

export const partName = (p: Part, lang: Lang) =>
  lang === "ar" ? p.nameAr : p.name;

export const ordersForCustomer = (customerId: string) =>
  WORK_ORDERS.filter((w) => w.customerId === customerId);

export const ordersForVehicle = (vehicleId: string) =>
  WORK_ORDERS.filter((w) => w.vehicleId === vehicleId);

export const vehiclesForCustomer = (customerId: string) =>
  VEHICLES.filter((v) => v.ownerId === customerId);

export function dashboardStats() {
  const monthRevenue = MONTHLY_REVENUE[MONTHLY_REVENUE.length - 1].total;
  const prevRevenue = MONTHLY_REVENUE[MONTHLY_REVENUE.length - 2].total;
  const openItems = WORK_ORDERS.filter(
    (w) => w.status === "In Progress" || w.status === "Waiting Parts",
  );
  const inShop = new Set(openItems.map((w) => w.vehicleId)).size;
  const completed = WORK_ORDERS.filter((w) => w.actualCost != null);
  const avgRepair = Math.round(
    completed.reduce((s, w) => s + (w.actualCost ?? 0), 0) / completed.length,
  );
  return {
    monthRevenue,
    revenueDelta: ((monthRevenue - prevRevenue) / prevRevenue) * 100,
    openOrders: openItems.length,
    inShop,
    avgRepair,
    satisfaction: 96,
  };
}

export function jobsByService() {
  const counts: Record<string, number> = {};
  for (const w of WORK_ORDERS) {
    counts[w.serviceType] = (counts[w.serviceType] ?? 0) + 1;
  }
  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}
