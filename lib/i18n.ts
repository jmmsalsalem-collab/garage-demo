export type Lang = "en" | "ar";

// ---------------------------------------------------------------------------
// UI string dictionary. Keys are stable; values localize per language.
// ---------------------------------------------------------------------------
export const DICT = {
  en: {
    garageCRM: "Garage CRM",
    shopOwner: "Shop Owner",

    // nav
    dashboard: "Dashboard",
    workOrders: "Work Orders",
    customers: "Customers",
    vehicles: "Vehicles",
    inventory: "Inventory",
    revenue: "Revenue",
    aiAssistant: "AI Assistant",
    settings: "Settings",

    // common
    save: "Save changes",
    saved: "Saved",
    reset: "Reset",
    resetDefaults: "Reset to defaults",
    add: "Add",
    cancel: "Cancel",
    search: "Search",
    all: "All",
    open: "open",
    jobs: "jobs",
    onRecord: "on record",
    noResults: "No results found.",
    backToCustomers: "Back to customers",

    // dashboard
    shopOverview: "Shop overview",
    todayDate: "Friday, June 27, 2026",
    newWorkOrder: "New Work Order",
    revenueMonth: "Revenue (June)",
    openWorkOrders: "Open Work Orders",
    carsInShop: "Cars In Shop",
    avgRepairValue: "Avg Repair Value",
    satisfaction: "Satisfaction",
    vsMay: "vs May",
    inProgressWaiting: "in progress + waiting",
    onLotNow: "on the lot now",
    last30Days: "last 30 days",
    revenueByWeek: "Revenue by week",
    currentMonth: "Current month",
    jobsByService: "Jobs by service type",
    recentActivity: "Recent activity",
    liveShopEvents: "Live shop events",
    todayAtAGlance: "Today at a glance",
    apptsBooked: "Appointments booked",
    jobsCompleted: "Jobs completed",
    carsPickedUp: "Cars picked up",
    partsOrdered: "Parts orders placed",
    baysInUse: "Bays in use",
    techsOnShift: "Techs on shift",

    // work orders
    woSubtitle: "jobs",
    orderNo: "Order #",
    customer: "Customer",
    vehicle: "Vehicle",
    service: "Service",
    mechanic: "Mechanic",
    status: "Status",
    estimate: "Est.",
    actual: "Actual",
    noOrders: "No work orders with this status.",
    assignMechanic: "Assign mechanic",
    estimatedCost: "Estimated cost",
    notesOptional: "Notes (optional)",
    createWorkOrder: "Create work order",
    woCreated: "Work order created",
    demoNotSaved: "Demo only — not saved to a database.",
    notSureDiagnose: "Not sure — diagnose it",
    symptomsPlaceholder: "Reported symptoms, customer requests…",

    // statuses
    "In Progress": "In Progress",
    "Waiting Parts": "Waiting Parts",
    Completed: "Completed",
    "Picked Up": "Picked Up",

    // loyalty
    VIP: "VIP",
    Regular: "Regular",
    New: "New",

    // customers
    customersOnRecord: "customers on record",
    searchCustomers: "Search by name, email, or phone…",
    contact: "Contact",
    lastVisit: "Last Visit",
    totalSpent: "Total Spent",
    loyalty: "Loyalty",
    nVehicles: "vehicles",
    customerProfile: "Customer profile",
    phone: "Phone",
    email: "Email",
    workOrderHistory: "Work order history",
    date: "Date",
    total: "Total",

    // vehicles
    vehiclesOnRecord: "vehicles on record",
    vin: "VIN",
    owner: "Owner",
    mileage: "Mileage",
    history: "History",
    nextServiceDue: "Next Service Due",
    nextService: "Next service",
    overdue: "Overdue",
    dueIn: "Due in",
    mi: "km",

    // inventory
    partsTracked: "parts tracked",
    partsSKUs: "Parts SKUs",
    lowReorder: "Low / Reorder",
    atBelowLevel: "at or below level",
    stockValue: "Stock Value",
    lowAlertA: "parts are at or below their reorder level:",
    part: "Part",
    partNo: "Part #",
    inStock: "In Stock",
    reorderAt: "Reorder At",
    supplier: "Supplier",
    unitCost: "Unit Cost",

    // revenue
    last12Months: "Last 12 months",
    twelveMonthRevenue: "12-Month Revenue",
    yoy: "YoY",
    avgPerMonth: "Avg / Month",
    bestMonth: "Best Month",
    monthlyTrend: "Monthly revenue trend",
    revenueByService: "Revenue by service type",
    twelveMonthTotal: "12-month total",
    revenueByMechanic: "Revenue by mechanic",
    monthlyBreakdown: "Monthly breakdown",
    month: "Month",
    topService: "Top Service",
    vsPrev: "vs Prev",

    // ai
    aiSubtitle: "Natural-language insights for your garage",
    aiAgentName: "AutoPulse AI Agent",
    aiAgentDesc:
      "Ask questions about work orders, revenue, customers, and inventory in plain English.",
    addApiKey: "Add API Key to Activate",
    active: "Active",
    q1: "Which work orders have been open more than 3 days?",
    q2: "What's our revenue vs last month?",
    q3: "Which parts are running low?",
    connectBanner1: "Connect your API key in",
    connectBanner2: "to activate live responses on your real shop data.",
    askPlaceholder: "Ask about your garage data…",
    connectedNote:
      "Connected · responses run locally against your shop data in this demo.",

    // settings
    settingsSubtitle: "Customize your garage CRM template",
    businessIdentity: "Business identity",
    logoPlaceholder: "Logo placeholder",
    uploadSoon: "Upload coming soon — uses the initials mark for now.",
    businessName: "Business name",
    address: "Address",
    colorTheme: "Color theme",
    mechanicRoster: "Mechanic roster",
    serviceRates: "Service types & labor rates",
    aiIntegration: "AI Integration",
    aiIntegrationDesc: "Power the AI Assistant with your own Anthropic key",
    anthropicKey: "Anthropic API Key",
    keyHelp1: "Your key is stored locally and never sent to our servers. Get a key at",
    aiModel: "AI Model",
    enableAi: "Enable AI Assistant",
    enableAiDesc: "Turns the assistant from locked demo to active.",
    willShowActive: "AI Assistant will show as Active once you save.",
    language: "Language",
  },
  ar: {
    garageCRM: "نظام إدارة الورشة",
    shopOwner: "صاحب الورشة",

    dashboard: "لوحة التحكم",
    workOrders: "أوامر العمل",
    customers: "العملاء",
    vehicles: "المركبات",
    inventory: "المخزون",
    revenue: "الإيرادات",
    aiAssistant: "المساعد الذكي",
    settings: "الإعدادات",

    save: "حفظ التغييرات",
    saved: "تم الحفظ",
    reset: "إعادة تعيين",
    resetDefaults: "استعادة الافتراضي",
    add: "إضافة",
    cancel: "إلغاء",
    search: "بحث",
    all: "الكل",
    open: "مفتوح",
    jobs: "مهمة",
    onRecord: "مسجلة",
    noResults: "لا توجد نتائج.",
    backToCustomers: "العودة إلى العملاء",

    shopOverview: "نظرة عامة على الورشة",
    todayDate: "الجمعة، ٢٧ يونيو ٢٠٢٦",
    newWorkOrder: "أمر عمل جديد",
    revenueMonth: "الإيرادات (يونيو)",
    openWorkOrders: "أوامر العمل المفتوحة",
    carsInShop: "السيارات في الورشة",
    avgRepairValue: "متوسط قيمة الإصلاح",
    satisfaction: "رضا العملاء",
    vsMay: "مقارنة بمايو",
    inProgressWaiting: "قيد التنفيذ + بانتظار القطع",
    onLotNow: "في الورشة الآن",
    last30Days: "آخر ٣٠ يوماً",
    revenueByWeek: "الإيرادات الأسبوعية",
    currentMonth: "الشهر الحالي",
    jobsByService: "المهام حسب نوع الخدمة",
    recentActivity: "النشاط الأخير",
    liveShopEvents: "أحداث الورشة المباشرة",
    todayAtAGlance: "اليوم في لمحة",
    apptsBooked: "المواعيد المحجوزة",
    jobsCompleted: "المهام المكتملة",
    carsPickedUp: "السيارات المستلمة",
    partsOrdered: "طلبات القطع",
    baysInUse: "المنصات المستخدمة",
    techsOnShift: "الفنيون في الدوام",

    woSubtitle: "مهمة",
    orderNo: "رقم الأمر",
    customer: "العميل",
    vehicle: "المركبة",
    service: "الخدمة",
    mechanic: "الفني",
    status: "الحالة",
    estimate: "المقدّر",
    actual: "الفعلي",
    noOrders: "لا توجد أوامر عمل بهذه الحالة.",
    assignMechanic: "إسناد لفني",
    estimatedCost: "التكلفة المقدّرة",
    notesOptional: "ملاحظات (اختياري)",
    createWorkOrder: "إنشاء أمر العمل",
    woCreated: "تم إنشاء أمر العمل",
    demoNotSaved: "عرض توضيحي فقط — لا يُحفظ في قاعدة بيانات.",
    notSureDiagnose: "غير متأكد — افحصها",
    symptomsPlaceholder: "الأعراض المُبلّغ عنها، طلبات العميل…",

    "In Progress": "قيد التنفيذ",
    "Waiting Parts": "بانتظار القطع",
    Completed: "مكتمل",
    "Picked Up": "تم الاستلام",

    VIP: "كبار العملاء",
    Regular: "عادي",
    New: "جديد",

    customersOnRecord: "عميل مسجل",
    searchCustomers: "ابحث بالاسم أو البريد أو الهاتف…",
    contact: "التواصل",
    lastVisit: "آخر زيارة",
    totalSpent: "إجمالي الإنفاق",
    loyalty: "الفئة",
    nVehicles: "مركبات",
    customerProfile: "ملف العميل",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    workOrderHistory: "سجل أوامر العمل",
    date: "التاريخ",
    total: "الإجمالي",

    vehiclesOnRecord: "مركبة مسجلة",
    vin: "رقم الهيكل",
    owner: "المالك",
    mileage: "المسافة",
    history: "السجل",
    nextServiceDue: "موعد الصيانة القادمة",
    nextService: "الصيانة القادمة",
    overdue: "متأخرة",
    dueIn: "خلال",
    mi: "كم",

    partsTracked: "قطعة مُتتبَّعة",
    partsSKUs: "أصناف القطع",
    lowReorder: "منخفض / إعادة طلب",
    atBelowLevel: "عند أو تحت الحد",
    stockValue: "قيمة المخزون",
    lowAlertA: "قطعة عند أو تحت حد إعادة الطلب:",
    part: "القطعة",
    partNo: "رقم القطعة",
    inStock: "المتوفر",
    reorderAt: "حد الطلب",
    supplier: "المورّد",
    unitCost: "سعر الوحدة",

    last12Months: "آخر ١٢ شهراً",
    twelveMonthRevenue: "إيرادات ١٢ شهراً",
    yoy: "سنوياً",
    avgPerMonth: "المتوسط الشهري",
    bestMonth: "أفضل شهر",
    monthlyTrend: "اتجاه الإيرادات الشهرية",
    revenueByService: "الإيرادات حسب الخدمة",
    twelveMonthTotal: "إجمالي ١٢ شهراً",
    revenueByMechanic: "الإيرادات حسب الفني",
    monthlyBreakdown: "التفصيل الشهري",
    month: "الشهر",
    topService: "أعلى خدمة",
    vsPrev: "مقارنة بالسابق",

    aiSubtitle: "تحليلات بلغة طبيعية لورشتك",
    aiAgentName: "وكيل أوتوبلس الذكي",
    aiAgentDesc:
      "اطرح أسئلة عن أوامر العمل والإيرادات والعملاء والمخزون بلغة بسيطة.",
    addApiKey: "أضف مفتاح API للتفعيل",
    active: "مُفعّل",
    q1: "أي أوامر عمل مفتوحة لأكثر من ٣ أيام؟",
    q2: "كم إيراداتنا مقارنة بالشهر الماضي؟",
    q3: "أي قطع غيار تكاد تنفد؟",
    connectBanner1: "أضف مفتاح API في",
    connectBanner2: "لتفعيل الردود المباشرة على بيانات ورشتك الحقيقية.",
    askPlaceholder: "اسأل عن بيانات ورشتك…",
    connectedNote: "متصل · تعمل الردود محلياً على بيانات ورشتك في هذا العرض.",

    settingsSubtitle: "خصّص قالب نظام إدارة ورشتك",
    businessIdentity: "هوية النشاط",
    logoPlaceholder: "شعار مؤقت",
    uploadSoon: "رفع الشعار قريباً — يُستخدم الحرفان الأوليان حالياً.",
    businessName: "اسم النشاط",
    address: "العنوان",
    colorTheme: "لون الواجهة",
    mechanicRoster: "قائمة الفنيين",
    serviceRates: "أنواع الخدمات وأجور العمل",
    aiIntegration: "تكامل الذكاء الاصطناعي",
    aiIntegrationDesc: "شغّل المساعد الذكي بمفتاح Anthropic الخاص بك",
    anthropicKey: "مفتاح Anthropic API",
    keyHelp1:
      "يُحفظ مفتاحك محلياً ولا يُرسل إلى خوادمنا أبداً. احصل على مفتاح من",
    aiModel: "نموذج الذكاء الاصطناعي",
    enableAi: "تفعيل المساعد الذكي",
    enableAiDesc: "يحوّل المساعد من وضع العرض المقفل إلى مُفعّل.",
    willShowActive: "سيظهر المساعد الذكي كـ«مُفعّل» بعد الحفظ.",
    language: "اللغة",
  },
} as const;

export type DictKey = keyof (typeof DICT)["en"];

export function translate(lang: Lang, key: DictKey): string {
  return (DICT[lang] as Record<string, string>)[key] ?? (DICT.en[key] as string);
}

// --- Domain value localization maps --------------------------------------

export const SERVICE_AR: Record<string, string> = {
  "Oil Change": "تغيير الزيت",
  "Brake Repair": "إصلاح الفرامل",
  Diagnostics: "الفحص والتشخيص",
  "Tire Service": "خدمة الإطارات",
  "Engine Repair": "إصلاح المحرك",
  "AC Service": "خدمة التكييف",
  Transmission: "ناقل الحركة",
  "Battery Replacement": "تبديل البطارية",
};

export const MECHANIC_AR: Record<string, string> = {
  "Ahmad Al-Rashidi": "أحمد الرشيدي",
  "Sara Al-Otaibi": "سارة العتيبي",
  "Khalid Al-Sabah": "خالد الصباح",
  "Yousef Al-Ajmi": "يوسف العجمي",
  "Maryam Al-Failakawi": "مريم الفيلكاوي",
};

export const MONTH_AR: Record<string, string> = {
  Jul: "يوليو",
  Aug: "أغسطس",
  Sep: "سبتمبر",
  Oct: "أكتوبر",
  Nov: "نوفمبر",
  Dec: "ديسمبر",
  Jan: "يناير",
  Feb: "فبراير",
  Mar: "مارس",
  Apr: "أبريل",
  May: "مايو",
  Jun: "يونيو",
};

export function localizeService(name: string, lang: Lang): string {
  return lang === "ar" ? SERVICE_AR[name] ?? name : name;
}

export function localizeMechanic(name: string, lang: Lang): string {
  return lang === "ar" ? MECHANIC_AR[name] ?? name : name;
}

/** Localize a "Jul '25" style month label. */
export function localizeMonth(label: string, lang: Lang): string {
  if (lang !== "ar") return label;
  const [mon, yr] = label.split(" ");
  return `${MONTH_AR[mon] ?? mon} ${yr ?? ""}`.trim();
}
