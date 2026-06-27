// ---------------------------------------------------------------------------
// Mock data for the AutoPulse AI garage CRM demo.
// Internally consistent: customers ↔ vehicles ↔ work orders link by id.
// ---------------------------------------------------------------------------

export type Loyalty = "New" | "Regular" | "VIP";
export type WorkOrderStatus =
  | "In Progress"
  | "Waiting Parts"
  | "Completed"
  | "Picked Up";

export type Customer = {
  id: string;
  name: string;
  phone: string;
  email: string;
  vehicleIds: string[];
  lastVisit: string; // ISO date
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
  nextServiceDue: string; // ISO date
};

export type WorkOrder = {
  id: string; // order number, e.g. "WO-1042"
  customerId: string;
  vehicleId: string;
  serviceType: string;
  mechanic: string;
  status: WorkOrderStatus;
  estimatedCost: number;
  actualCost: number | null;
  createdAt: string; // ISO date
};

export type Part = {
  id: string;
  name: string;
  partNo: string;
  inStock: number;
  reorderLevel: number;
  supplier: string;
  unitCost: number;
};

export const MECHANICS = [
  "Mike Torres",
  "Sarah Chen",
  "Dave Wilson",
  "Luis Hernandez",
  "Amy Patel",
];

export const SERVICE_TYPES: { name: string; rate: number }[] = [
  { name: "Oil Change", rate: 49 },
  { name: "Brake Repair", rate: 189 },
  { name: "Diagnostics", rate: 89 },
  { name: "Tire Service", rate: 25 },
  { name: "Engine Repair", rate: 1200 },
  { name: "AC Service", rate: 129 },
  { name: "Transmission", rate: 1800 },
  { name: "Battery Replacement", rate: 179 },
];

export const STATUSES: WorkOrderStatus[] = [
  "In Progress",
  "Waiting Parts",
  "Completed",
  "Picked Up",
];

export const VEHICLES: Vehicle[] = [
  { id: "V01", vin: "1HGCM82633A004352", year: 2019, make: "Honda", model: "Accord", ownerId: "C01", mileage: 64210, nextServiceDue: "2026-08-15" },
  { id: "V02", vin: "5TFUW5F19EX371025", year: 2021, make: "Toyota", model: "Tacoma", ownerId: "C02", mileage: 38940, nextServiceDue: "2026-07-02" },
  { id: "V03", vin: "1FTFW1ET5DFC10312", year: 2017, make: "Ford", model: "F-150", ownerId: "C03", mileage: 98750, nextServiceDue: "2026-06-29" },
  { id: "V04", vin: "WBA3A5C50DF358390", year: 2020, make: "BMW", model: "330i", ownerId: "C04", mileage: 41300, nextServiceDue: "2026-09-10" },
  { id: "V05", vin: "3VWLL7AJ9BM053791", year: 2016, make: "Volkswagen", model: "Jetta", ownerId: "C05", mileage: 112400, nextServiceDue: "2026-07-18" },
  { id: "V06", vin: "1G1ZD5ST7JF182740", year: 2022, make: "Chevrolet", model: "Malibu", ownerId: "C06", mileage: 22100, nextServiceDue: "2026-10-05" },
  { id: "V07", vin: "JN8AZ2NF7K9680213", year: 2018, make: "Nissan", model: "Armada", ownerId: "C07", mileage: 76500, nextServiceDue: "2026-06-30" },
  { id: "V08", vin: "5YJ3E1EA7KF328914", year: 2023, make: "Tesla", model: "Model 3", ownerId: "C08", mileage: 18900, nextServiceDue: "2026-11-20" },
  { id: "V09", vin: "2C3CDXBG7KH512203", year: 2019, make: "Dodge", model: "Charger", ownerId: "C09", mileage: 58300, nextServiceDue: "2026-07-25" },
  { id: "V10", vin: "1C4RJFBG2FC602871", year: 2015, make: "Jeep", model: "Grand Cherokee", ownerId: "C10", mileage: 134800, nextServiceDue: "2026-06-28" },
  { id: "V11", vin: "KM8J3CA46JU620114", year: 2018, make: "Hyundai", model: "Tucson", ownerId: "C11", mileage: 67200, nextServiceDue: "2026-08-30" },
  { id: "V12", vin: "4S4BSANC8K3290117", year: 2020, make: "Subaru", model: "Outback", ownerId: "C12", mileage: 49600, nextServiceDue: "2026-09-22" },
  { id: "V13", vin: "1HGCV1F30LA025519", year: 2021, make: "Honda", model: "Accord", ownerId: "C01", mileage: 27400, nextServiceDue: "2026-10-12" },
  { id: "V14", vin: "WAUAUGFF9J1080362", year: 2018, make: "Audi", model: "A3", ownerId: "C04", mileage: 71800, nextServiceDue: "2026-07-08" },
  { id: "V15", vin: "3GNAXUEV1LS590428", year: 2020, make: "Chevrolet", model: "Equinox", ownerId: "C13", mileage: 44900, nextServiceDue: "2026-08-05" },
];

export const CUSTOMERS: Customer[] = [
  { id: "C01", name: "James Carter", phone: "(415) 555-0182", email: "james.carter@gmail.com", vehicleIds: ["V01", "V13"], lastVisit: "2026-06-21", totalSpent: 4820, loyalty: "VIP" },
  { id: "C02", name: "Maria Gonzalez", phone: "(415) 555-0143", email: "maria.g@outlook.com", vehicleIds: ["V02"], lastVisit: "2026-06-24", totalSpent: 1290, loyalty: "Regular" },
  { id: "C03", name: "Robert Nguyen", phone: "(510) 555-0117", email: "rob.nguyen@yahoo.com", vehicleIds: ["V03"], lastVisit: "2026-06-25", totalSpent: 3760, loyalty: "VIP" },
  { id: "C04", name: "Emily Rodriguez", phone: "(415) 555-0199", email: "emily.rodriguez@gmail.com", vehicleIds: ["V04", "V14"], lastVisit: "2026-06-18", totalSpent: 5310, loyalty: "VIP" },
  { id: "C05", name: "David Kim", phone: "(650) 555-0164", email: "dkim@protonmail.com", vehicleIds: ["V05"], lastVisit: "2026-05-30", totalSpent: 880, loyalty: "Regular" },
  { id: "C06", name: "Jessica Brown", phone: "(415) 555-0128", email: "jess.brown@gmail.com", vehicleIds: ["V06"], lastVisit: "2026-06-26", totalSpent: 340, loyalty: "New" },
  { id: "C07", name: "Michael Davis", phone: "(408) 555-0153", email: "mdavis@icloud.com", vehicleIds: ["V07"], lastVisit: "2026-06-20", totalSpent: 2470, loyalty: "Regular" },
  { id: "C08", name: "Sophia Martinez", phone: "(415) 555-0176", email: "sophia.m@gmail.com", vehicleIds: ["V08"], lastVisit: "2026-06-15", totalSpent: 620, loyalty: "Regular" },
  { id: "C09", name: "William Johnson", phone: "(925) 555-0138", email: "wjohnson@gmail.com", vehicleIds: ["V09"], lastVisit: "2026-06-23", totalSpent: 1940, loyalty: "Regular" },
  { id: "C10", name: "Olivia Wilson", phone: "(415) 555-0191", email: "olivia.wilson@yahoo.com", vehicleIds: ["V10"], lastVisit: "2026-06-27", totalSpent: 6180, loyalty: "VIP" },
  { id: "C11", name: "Daniel Lee", phone: "(510) 555-0109", email: "daniel.lee@gmail.com", vehicleIds: ["V11"], lastVisit: "2026-06-12", totalSpent: 1120, loyalty: "Regular" },
  { id: "C12", name: "Ava Thompson", phone: "(415) 555-0147", email: "ava.t@outlook.com", vehicleIds: ["V12"], lastVisit: "2026-06-22", totalSpent: 450, loyalty: "New" },
  { id: "C13", name: "Christopher Hall", phone: "(650) 555-0185", email: "chris.hall@gmail.com", vehicleIds: ["V15"], lastVisit: "2026-06-19", totalSpent: 2030, loyalty: "Regular" },
];

export const WORK_ORDERS: WorkOrder[] = [
  { id: "WO-1042", customerId: "C10", vehicleId: "V10", serviceType: "Transmission", mechanic: "Mike Torres", status: "In Progress", estimatedCost: 2400, actualCost: null, createdAt: "2026-06-22" },
  { id: "WO-1041", customerId: "C03", vehicleId: "V03", serviceType: "Engine Repair", mechanic: "Dave Wilson", status: "Waiting Parts", estimatedCost: 1850, actualCost: null, createdAt: "2026-06-21" },
  { id: "WO-1040", customerId: "C02", vehicleId: "V02", serviceType: "Brake Repair", mechanic: "Sarah Chen", status: "In Progress", estimatedCost: 420, actualCost: null, createdAt: "2026-06-24" },
  { id: "WO-1039", customerId: "C06", vehicleId: "V06", serviceType: "Oil Change", mechanic: "Amy Patel", status: "Completed", estimatedCost: 49, actualCost: 49, createdAt: "2026-06-26" },
  { id: "WO-1038", customerId: "C04", vehicleId: "V04", serviceType: "Diagnostics", mechanic: "Luis Hernandez", status: "In Progress", estimatedCost: 89, actualCost: null, createdAt: "2026-06-25" },
  { id: "WO-1037", customerId: "C07", vehicleId: "V07", serviceType: "AC Service", mechanic: "Sarah Chen", status: "Waiting Parts", estimatedCost: 380, actualCost: null, createdAt: "2026-06-20" },
  { id: "WO-1036", customerId: "C01", vehicleId: "V01", serviceType: "Brake Repair", mechanic: "Mike Torres", status: "Completed", estimatedCost: 540, actualCost: 575, createdAt: "2026-06-21" },
  { id: "WO-1035", customerId: "C09", vehicleId: "V09", serviceType: "Tire Service", mechanic: "Amy Patel", status: "Picked Up", estimatedCost: 160, actualCost: 160, createdAt: "2026-06-23" },
  { id: "WO-1034", customerId: "C13", vehicleId: "V15", serviceType: "Battery Replacement", mechanic: "Dave Wilson", status: "Picked Up", estimatedCost: 220, actualCost: 205, createdAt: "2026-06-19" },
  { id: "WO-1033", customerId: "C05", vehicleId: "V05", serviceType: "Diagnostics", mechanic: "Luis Hernandez", status: "Completed", estimatedCost: 89, actualCost: 89, createdAt: "2026-06-18" },
  { id: "WO-1032", customerId: "C08", vehicleId: "V08", serviceType: "Tire Service", mechanic: "Amy Patel", status: "Picked Up", estimatedCost: 140, actualCost: 140, createdAt: "2026-06-15" },
  { id: "WO-1031", customerId: "C11", vehicleId: "V11", serviceType: "AC Service", mechanic: "Sarah Chen", status: "Picked Up", estimatedCost: 310, actualCost: 295, createdAt: "2026-06-12" },
  { id: "WO-1030", customerId: "C12", vehicleId: "V12", serviceType: "Oil Change", mechanic: "Amy Patel", status: "Picked Up", estimatedCost: 65, actualCost: 65, createdAt: "2026-06-22" },
  { id: "WO-1029", customerId: "C04", vehicleId: "V14", serviceType: "Brake Repair", mechanic: "Mike Torres", status: "Waiting Parts", estimatedCost: 610, actualCost: null, createdAt: "2026-06-23" },
  { id: "WO-1028", customerId: "C10", vehicleId: "V10", serviceType: "Oil Change", mechanic: "Dave Wilson", status: "Picked Up", estimatedCost: 75, actualCost: 75, createdAt: "2026-06-05" },
  { id: "WO-1027", customerId: "C01", vehicleId: "V13", serviceType: "Diagnostics", mechanic: "Luis Hernandez", status: "Picked Up", estimatedCost: 89, actualCost: 89, createdAt: "2026-06-08" },
  { id: "WO-1026", customerId: "C03", vehicleId: "V03", serviceType: "Tire Service", mechanic: "Amy Patel", status: "Picked Up", estimatedCost: 200, actualCost: 200, createdAt: "2026-06-02" },
  { id: "WO-1025", customerId: "C07", vehicleId: "V07", serviceType: "Engine Repair", mechanic: "Dave Wilson", status: "Picked Up", estimatedCost: 1600, actualCost: 1720, createdAt: "2026-05-28" },
];

export const INVENTORY: Part[] = [
  { id: "P01", name: "Synthetic Oil 5W-30 (1qt)", partNo: "OIL-5W30-1Q", inStock: 84, reorderLevel: 40, supplier: "Valvoline", unitCost: 7.5 },
  { id: "P02", name: "Oil Filter (Standard)", partNo: "FLT-OIL-STD", inStock: 22, reorderLevel: 30, supplier: "Fram", unitCost: 6.25 },
  { id: "P03", name: "Front Brake Pads (Ceramic)", partNo: "BRK-PAD-FC", inStock: 12, reorderLevel: 15, supplier: "Bosch", unitCost: 38.0 },
  { id: "P04", name: "Brake Rotor (Vented)", partNo: "BRK-ROT-V", inStock: 8, reorderLevel: 10, supplier: "Bosch", unitCost: 62.0 },
  { id: "P05", name: "All-Season Tire 225/65R17", partNo: "TIRE-2256517", inStock: 16, reorderLevel: 12, supplier: "Michelin", unitCost: 124.0 },
  { id: "P06", name: "12V AGM Battery", partNo: "BAT-12V-AGM", inStock: 6, reorderLevel: 8, supplier: "Interstate", unitCost: 142.0 },
  { id: "P07", name: "Engine Air Filter", partNo: "FLT-AIR-ENG", inStock: 34, reorderLevel: 20, supplier: "K&N", unitCost: 18.5 },
  { id: "P08", name: "Cabin Air Filter", partNo: "FLT-AIR-CAB", inStock: 28, reorderLevel: 20, supplier: "Fram", unitCost: 14.0 },
  { id: "P09", name: "Spark Plug (Iridium)", partNo: "SPK-IRID", inStock: 96, reorderLevel: 50, supplier: "NGK", unitCost: 9.75 },
  { id: "P10", name: "Serpentine Belt", partNo: "BLT-SERP", inStock: 9, reorderLevel: 10, supplier: "Gates", unitCost: 31.0 },
  { id: "P11", name: "AC Refrigerant R-1234yf", partNo: "AC-R1234YF", inStock: 4, reorderLevel: 6, supplier: "Honeywell", unitCost: 58.0 },
  { id: "P12", name: "Wiper Blade Set", partNo: "WPR-SET", inStock: 41, reorderLevel: 25, supplier: "Rain-X", unitCost: 22.0 },
  { id: "P13", name: "Coolant / Antifreeze (1gal)", partNo: "CLT-1G", inStock: 19, reorderLevel: 15, supplier: "Prestone", unitCost: 16.5 },
  { id: "P14", name: "Transmission Fluid ATF (1qt)", partNo: "TRN-ATF-1Q", inStock: 7, reorderLevel: 18, supplier: "Valvoline", unitCost: 11.0 },
  { id: "P15", name: "Alternator (Reman)", partNo: "ALT-REMAN", inStock: 3, reorderLevel: 4, supplier: "Denso", unitCost: 168.0 },
];

// --- Revenue: last 12 months, total + breakdown by service type ----------
export type MonthRevenue = {
  month: string; // "Jul", "Aug", ...
  total: number;
  byService: Record<string, number>;
};

export const MONTHLY_REVENUE: MonthRevenue[] = [
  { month: "Jul '25", total: 48200, byService: { "Oil Change": 4100, "Brake Repair": 9800, Diagnostics: 3200, "Tire Service": 4600, "Engine Repair": 12400, "AC Service": 5200, Transmission: 6300, "Battery Replacement": 2600 } },
  { month: "Aug '25", total: 52600, byService: { "Oil Change": 4500, "Brake Repair": 10200, Diagnostics: 3600, "Tire Service": 5100, "Engine Repair": 13800, "AC Service": 6800, Transmission: 5900, "Battery Replacement": 2700 } },
  { month: "Sep '25", total: 49800, byService: { "Oil Change": 4300, "Brake Repair": 11000, Diagnostics: 3400, "Tire Service": 4900, "Engine Repair": 11600, "AC Service": 4800, Transmission: 6700, "Battery Replacement": 3100 } },
  { month: "Oct '25", total: 55300, byService: { "Oil Change": 4800, "Brake Repair": 12100, Diagnostics: 3900, "Tire Service": 6200, "Engine Repair": 13200, "AC Service": 3600, Transmission: 8100, "Battery Replacement": 3400 } },
  { month: "Nov '25", total: 58100, byService: { "Oil Change": 5100, "Brake Repair": 12800, Diagnostics: 4200, "Tire Service": 7400, "Engine Repair": 13900, "AC Service": 2800, Transmission: 8200, "Battery Replacement": 3700 } },
  { month: "Dec '25", total: 53400, byService: { "Oil Change": 4600, "Brake Repair": 11400, Diagnostics: 3800, "Tire Service": 6800, "Engine Repair": 12100, "AC Service": 2400, Transmission: 8000, "Battery Replacement": 4300 } },
  { month: "Jan '26", total: 50900, byService: { "Oil Change": 4400, "Brake Repair": 11900, Diagnostics: 4000, "Tire Service": 5600, "Engine Repair": 11800, "AC Service": 2200, Transmission: 7200, "Battery Replacement": 3800 } },
  { month: "Feb '26", total: 54700, byService: { "Oil Change": 4700, "Brake Repair": 12300, Diagnostics: 4100, "Tire Service": 5900, "Engine Repair": 13400, "AC Service": 3100, Transmission: 7600, "Battery Replacement": 3600 } },
  { month: "Mar '26", total: 59200, byService: { "Oil Change": 5200, "Brake Repair": 13100, Diagnostics: 4400, "Tire Service": 6700, "Engine Repair": 14200, "AC Service": 4300, Transmission: 7700, "Battery Replacement": 3600 } },
  { month: "Apr '26", total: 61800, byService: { "Oil Change": 5400, "Brake Repair": 13600, Diagnostics: 4600, "Tire Service": 7100, "Engine Repair": 14800, "AC Service": 5400, Transmission: 7400, "Battery Replacement": 3500 } },
  { month: "May '26", total: 64300, byService: { "Oil Change": 5600, "Brake Repair": 14100, Diagnostics: 4800, "Tire Service": 7600, "Engine Repair": 15200, "AC Service": 6900, Transmission: 6400, "Battery Replacement": 3700 } },
  { month: "Jun '26", total: 67500, byService: { "Oil Change": 5900, "Brake Repair": 14800, Diagnostics: 5100, "Tire Service": 8200, "Engine Repair": 15600, "AC Service": 8400, Transmission: 5800, "Battery Replacement": 3700 } },
];

// Weekly revenue for the current month (dashboard bar chart).
export const WEEKLY_REVENUE = [
  { week: "Week 1", amount: 14200 },
  { week: "Week 2", amount: 16800 },
  { week: "Week 3", amount: 18400 },
  { week: "Week 4", amount: 18100 },
];

// Revenue by mechanic (current month) — used on Revenue page.
export const REVENUE_BY_MECHANIC = [
  { mechanic: "Mike Torres", amount: 18600, jobs: 41 },
  { mechanic: "Dave Wilson", amount: 16900, jobs: 28 },
  { mechanic: "Sarah Chen", amount: 13400, jobs: 37 },
  { mechanic: "Luis Hernandez", amount: 10200, jobs: 33 },
  { mechanic: "Amy Patel", amount: 8400, jobs: 52 },
];

export type Activity = {
  id: string;
  type: "completed" | "new" | "payment" | "parts" | "customer";
  text: string;
  time: string;
};

export const ACTIVITY: Activity[] = [
  { id: "A1", type: "completed", text: "WO-1039 marked Completed — Oil Change for Jessica Brown", time: "12 min ago" },
  { id: "A2", type: "payment", text: "Payment received — $1,720 from Michael Davis (WO-1025)", time: "48 min ago" },
  { id: "A3", type: "new", text: "New work order WO-1040 created — Brake Repair, Toyota Tacoma", time: "1 hr ago" },
  { id: "A4", type: "parts", text: "AC Refrigerant R-1234yf is below reorder level (4 left)", time: "2 hr ago" },
  { id: "A5", type: "customer", text: "New customer added — Ava Thompson (Subaru Outback)", time: "3 hr ago" },
  { id: "A6", type: "completed", text: "WO-1033 marked Completed — Diagnostics for David Kim", time: "5 hr ago" },
  { id: "A7", type: "new", text: "WO-1042 assigned to Mike Torres — Transmission, Jeep Grand Cherokee", time: "Yesterday" },
];

// --- Selectors / helpers --------------------------------------------------

export const customerById = (id: string) => CUSTOMERS.find((c) => c.id === id);
export const vehicleById = (id: string) => VEHICLES.find((v) => v.id === id);

export const vehicleLabel = (v?: Vehicle) =>
  v ? `${v.year} ${v.make} ${v.model}` : "—";

export const ordersForCustomer = (customerId: string) =>
  WORK_ORDERS.filter((w) => w.customerId === customerId);

export const ordersForVehicle = (vehicleId: string) =>
  WORK_ORDERS.filter((w) => w.vehicleId === vehicleId);

export const vehiclesForCustomer = (customerId: string) =>
  VEHICLES.filter((v) => v.ownerId === customerId);

// --- Derived dashboard KPIs ----------------------------------------------

export function dashboardStats() {
  const monthRevenue = MONTHLY_REVENUE[MONTHLY_REVENUE.length - 1].total;
  const prevRevenue = MONTHLY_REVENUE[MONTHLY_REVENUE.length - 2].total;
  const open = WORK_ORDERS.filter(
    (w) => w.status === "In Progress" || w.status === "Waiting Parts",
  );
  const inShop = new Set(open.map((w) => w.vehicleId)).size;
  const completed = WORK_ORDERS.filter((w) => w.actualCost != null);
  const avgRepair = Math.round(
    completed.reduce((s, w) => s + (w.actualCost ?? 0), 0) / completed.length,
  );
  return {
    monthRevenue,
    revenueDelta: ((monthRevenue - prevRevenue) / prevRevenue) * 100,
    openOrders: open.length,
    inShop,
    avgRepair,
    satisfaction: 96,
  };
}

// Jobs by service type (counts) for the dashboard pie.
export function jobsByService() {
  const counts: Record<string, number> = {};
  for (const w of WORK_ORDERS) {
    counts[w.serviceType] = (counts[w.serviceType] ?? 0) + 1;
  }
  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}
