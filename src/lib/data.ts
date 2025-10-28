import {
  type Driver,
  type Vehicle,
  type MaintenanceTicket,
  type FuelEntry,
  type Fleet,
  type Station,
} from './types';
import { subDays, addDays, format } from 'date-fns';

export const fleets: Fleet[] = [
  { id: 'F001', name: 'North Fleet' },
  { id: 'F002', name: 'South Fleet' },
];

export const stations: Station[] = [
  { id: 'S001', name: 'ENOC' },
  { id: 'S002', name: 'Adnoc' },
  { id: 'S003', name: 'Shell' },
];

export const drivers: Driver[] = [
  { id: 'D001', name: 'John Doe', contact: '555-0101', licenseNumber: 'B64S-987P-342L', avatar: 'driver1', status: 'Active' },
  { id: 'D002', name: 'Jane Smith', contact: '555-0102', licenseNumber: 'C75T-898Q-453M', avatar: 'driver2', status: 'Active' },
  { id: 'D003', name: 'Mike Johnson', contact: '555-0103', licenseNumber: 'D86U-765R-564N', avatar: 'driver3', status: 'On Leave' },
  { id: 'D004', name: 'Emily Davis', contact: '555-0104', licenseNumber: 'E97V-654S-675O', avatar: 'driver4', status: 'Active' },
  { id: 'D005', name: 'Chris Brown', contact: '555-0105', licenseNumber: 'F08W-543T-786P', avatar: 'driver5', status: 'Active' },
  { id: 'D006', name: 'Patricia Miller', contact: '555-0106', licenseNumber: 'G19X-432U-897Q', avatar: 'driver6', status: 'Active' },
  { id: 'D007', name: 'Robert Wilson', contact: '555-0107', licenseNumber: 'H20Y-321V-908R', avatar: 'driver7', status: 'On Leave' },
  { id: 'D008', name: 'Linda Moore', contact: '555-0108', licenseNumber: 'I31Z-210W-019S', avatar: 'driver8', status: 'Active' },
  { id: 'D009', name: 'David Taylor', contact: '555-0109', licenseNumber: 'J42A-109X-120T', status: 'Active' },
  { id: 'D010', name: 'Susan Anderson', contact: '555-0110', licenseNumber: 'K53B-098Y-231U', status: 'Active' },
];

export const vehicles: Vehicle[] = [
    { id: 'V001', plate: 'A 12345', type: 'Van', fleet: 'North Fleet', status: 'Active', driver_id: 'D001', fuel_level_percent: 85, odo_km: 25678 },
    { id: 'V002', plate: 'B 67890', type: 'Truck', fleet: 'North Fleet', status: 'Active', driver_id: 'D002', fuel_level_percent: 45, odo_km: 15234 },
    { id: 'V003', plate: 'C 24680', type: 'Crane', fleet: 'South Fleet', status: 'Maintenance', driver_id: 'D003', fuel_level_percent: 95, odo_km: 45890 },
    { id: 'V004', plate: 'D 13579', type: 'Van', fleet: 'South Fleet', status: 'Active', driver_id: 'D004', fuel_level_percent: 15, odo_km: 31050 },
    { id: 'V005', plate: 'E 98765', type: 'Truck', fleet: 'North Fleet', status: 'Down', driver_id: 'D005', fuel_level_percent: 100, odo_km: 8950 },
    { id: 'V006', plate: 'F 54321', type: 'Sedan', fleet: 'North Fleet', status: 'Active', driver_id: 'D006', fuel_level_percent: 60, odo_km: 56789 },
    { id: 'V007', plate: 'G 11223', type: 'SUV', fleet: 'South Fleet', status: 'Active', driver_id: 'D007', fuel_level_percent: 75, odo_km: 12345 },
    { id: 'V008', plate: 'H 33445', type: 'Van', fleet: 'North Fleet', status: 'Maintenance', driver_id: 'D008', fuel_level_percent: 30, odo_km: 98765 },
    { id: 'V009', plate: 'I 55667', type: 'Truck', fleet: 'South Fleet', status: 'Active', driver_id: 'D009', fuel_level_percent: 90, odo_km: 43210 },
    { id: 'V010', plate: 'J 77889', type: 'Crane', fleet: 'North Fleet', status: 'Active', fuel_level_percent: 50, odo_km: 67890 },
    { id: 'V011', plate: 'K 99001', type: 'Sedan', fleet: 'South Fleet', status: 'Down', fuel_level_percent: 5, odo_km: 123456 },
    { id: 'V012', plate: 'L 22446', type: 'SUV', fleet: 'North Fleet', status: 'Active', driver_id: 'D010', fuel_level_percent: 65, odo_km: 87654 },
];

export let maintenanceTickets: MaintenanceTicket[] = [
    { id: 'M001', vehicle_id: 'V003', type: 'Repair', priority: 'High', due_date: format(new Date(), 'yyyy-MM-dd'), status: 'In Progress', vendor: 'City Garage', est_cost: 1200, notes: 'Engine overheating issue.' },
    { id: 'M002', vehicle_id: 'V008', type: 'Service', priority: 'Medium', due_date: format(addDays(new Date(), 2), 'yyyy-MM-dd'), status: 'Scheduled', vendor: 'Fleet Maintenance Inc.', est_cost: 350, notes: 'Routine 100k km service.' },
    { id: 'M003', vehicle_id: 'V011', type: 'Repair', priority: 'High', due_date: format(new Date(), 'yyyy-MM-dd'), status: 'In Progress', vendor: 'Heavy Duty Repairs', est_cost: 2500, notes: 'Transmission failure.' },
    { id: 'M004', vehicle_id: 'V001', type: 'Inspection', priority: 'Low', due_date: format(addDays(new Date(), 5), 'yyyy-MM-dd'), status: 'Scheduled', vendor: 'Quick Check', est_cost: 150, notes: 'Annual safety inspection.' },
    { id: 'M005', vehicle_id: 'V005', type: 'Repair', priority: 'High', due_date: format(addDays(new Date(), 1), 'yyyy-MM-dd'), status: 'Scheduled', vendor: 'City Garage', est_cost: 850, notes: 'Brake system failure. Vehicle is not safe to operate.' },
    { id: 'M006', vehicle_id: 'V002', type: 'Service', priority: 'Medium', due_date: format(addDays(new Date(), 10), 'yyyy-MM-dd'), status: 'Scheduled', vendor: 'Fleet Maintenance Inc.', est_cost: 250, notes: 'Oil change and filter replacement.' },
    { id: 'M007', vehicle_id: 'V007', type: 'Repair', priority: 'Low', due_date: format(addDays(new Date(), 12), 'yyyy-MM-dd'), status: 'Scheduled', vendor: 'Body Shop Experts', est_cost: 500, notes: 'Minor body damage repair.' },
    { id: 'M008', vehicle_id: 'V010', type: 'Inspection', priority: 'High', due_date: format(new Date(), 'yyyy-MM-dd'), status: 'Completed', vendor: 'Crane Specialists', est_cost: 1000, notes: 'Hydraulic system certification.', actual_cost: 1150 },
    { id: 'M009', vehicle_id: 'V004', type: 'Service', priority: 'Medium', due_date: format(addDays(new Date(), 3), 'yyyy-MM-dd'), status: 'In Progress', vendor: 'Quick Lube', est_cost: 180, notes: 'Fluid check and top-up.' },
    { id: 'M010', vehicle_id: 'V009', type: 'Repair', priority: 'High', due_date: format(subDays(new Date(), 2), 'yyyy-MM-dd'), status: 'Completed', vendor: 'Tire World', est_cost: 600, notes: 'Four new tires mounted and balanced.', actual_cost: 625 },
    { id: 'M011', vehicle_id: 'V006', type: 'Inspection', priority: 'Low', due_date: format(addDays(new Date(), 15), 'yyyy-MM-dd'), status: 'Scheduled', vendor: 'State Vehicle Inspectors', est_cost: 50, notes: 'Emissions test.' },
    { id: 'M012', vehicle_id: 'V012', type: 'Service', priority: 'Medium', due_date: format(addDays(new Date(), 8), 'yyyy-MM-dd'), status: 'Scheduled', vendor: 'Dealership Service Center', est_cost: 400, notes: 'Scheduled 90k km service.' },
    { id: 'M013', vehicle_id: 'V003', type: 'Repair', priority: 'High', due_date: format(addDays(new Date(), -1), 'yyyy-MM-dd'), status: 'Deferred', vendor: 'City Garage', est_cost: 300, notes: 'A/C compressor replacement deferred to next service.' },
    { id: 'M014', vehicle_id: 'V001', type: 'Repair', priority: 'Low', due_date: format(subDays(new Date(), 3), 'yyyy-MM-dd'), status: 'Completed', vendor: 'Windshield Repair Pro', est_cost: 100, notes: 'Fixed chip in windshield.', actual_cost: 100 },
    { id: 'M015', vehicle_id: 'V008', type: 'Service', priority: 'High', due_date: format(new Date(), 'yyyy-MM-dd'), status: 'In Progress', vendor: 'Fleet Maintenance Inc.', est_cost: 900, notes: 'Timing belt replacement.' },
];


let fuelEntries: FuelEntry[] = [];
const today = new Date();
let lastOdo: { [key: string]: number } = {};

vehicles.forEach(v => {
    lastOdo[v.id] = v.odo_km - Math.floor(Math.random() * 2000);
});

// Demo Scenario: Flagged entries
// 1. odo delta high
fuelEntries.push({
    id: 'FE_DEMO_1',
    ts: subDays(today, 2).toISOString(),
    fleet: 'North Fleet',
    vehicle_id: 'V001',
    driver_id: 'D001',
    station: 'ENOC',
    fuel_l: 35.5,
    price_per_l: 2.41,
    total_cost: 35.5 * 2.41,
    odo_km: lastOdo['V001'] + 350,
    odo_delta_km: 350, // High delta
    payment: 'petrocard',
    flags: ["odo delta high"],
    status: 'Submitted',
    ocr_confidence: 98,
});
lastOdo['V001'] += 350;

// 2. low ocr
fuelEntries.push({
    id: 'FE_DEMO_2',
    ts: subDays(today, 1).toISOString(),
    fleet: 'South Fleet',
    vehicle_id: 'V004',
    driver_id: 'D004',
    station: 'Adnoc',
    fuel_l: 42.0,
    price_per_l: 2.35,
    total_cost: 42.0 * 2.35,
    odo_km: lastOdo['V004'] + 120,
    odo_delta_km: 120,
    payment: 'card',
    flags: ["low ocr"],
    status: 'Submitted',
    ocr_confidence: 62, // low confidence
});
lastOdo['V004'] += 120;

// 3. fuel over max
fuelEntries.push({
    id: 'FE_DEMO_3',
    ts: today.toISOString(),
    fleet: 'North Fleet',
    vehicle_id: 'V002',
    driver_id: 'D002',
    station: 'Shell',
    fuel_l: 55.0, // High fuel amount
    price_per_l: 2.45,
    total_cost: 55.0 * 2.45,
    odo_km: lastOdo['V002'] + 150,
    odo_delta_km: 150,
    payment: 'cash',
    flags: ["fuel over max"],
    status: 'Submitted',
    ocr_confidence: 99,
});
lastOdo['V002'] += 150;


// Generate random entries for lively graphs
for (let i = 13; i >= 0; i--) {
    const date = subDays(today, i);
    const entriesForDay = Math.floor(Math.random() * 5) + 3; // 3 to 7 entries per day

    for (let j = 0; j < entriesForDay; j++) {
        const vehicle = vehicles[Math.floor(Math.random() * vehicles.length)];
        // Skip demo vehicles to avoid duplicate entries on the same day
        if (vehicle.id === 'V001' || vehicle.id === 'V002' || vehicle.id === 'V004') continue;

        const driver = vehicle.driver_id ? drivers.find(d => d.id === vehicle.driver_id) : drivers[Math.floor(Math.random() * drivers.length)];
        const station = stations[Math.floor(Math.random() * stations.length)];
        const fuel_l = Math.floor(Math.random() * 40) + 10; // 10 to 50 liters
        const price_per_l = Math.random() * 0.2 + 2.3; // Price between 2.3 and 2.5
        const total_cost = fuel_l * price_per_l;
        const odo_delta_km = Math.floor(Math.random() * 150) + 50; // 50 to 200 km
        const odo_km = lastOdo[vehicle.id] + odo_delta_km;
        lastOdo[vehicle.id] = odo_km;

        const flags: ('odo delta high' | 'fuel over max' | 'low ocr')[] = [];
        let ocr_confidence = Math.floor(Math.random() * 11) + 90; // 90 to 100

        fuelEntries.push({
            id: `FE${fuelEntries.length + 1}`,
            ts: date.toISOString(),
            fleet: vehicle.fleet,
            vehicle_id: vehicle.id,
            driver_id: driver!.id,
            station: station.name,
            fuel_l,
            price_per_l,
            total_cost,
            odo_km,
            odo_delta_km,
            payment: ['card', 'cash', 'petrocard'][Math.floor(Math.random() * 3)] as 'card' | 'cash' | 'petrocard',
            flags,
            status: ['Submitted', 'Approved', 'Rejected'][Math.floor(Math.random() * 3)] as 'Submitted' | 'Approved' | 'Rejected',
            ocr_confidence,
        });
    }
}

// Sort all entries by date
fuelEntries.sort((a, b) => new Date(b.ts).getTime() - new Date(a.ts).getTime());

export { fuelEntries };

export function getVehicleById(id: string) {
    return vehicles.find(v => v.id === id);
}

export function getDriverById(id: string) {
    return drivers.find(d => d.id === id);
}

export function getTicketById(id: string) {
    return maintenanceTickets.find(t => t.id === id);
}

export const anomalyDetectionData = {
    "V001": { "fuel_consumption_l_100km": [8.5, 8.6, 8.4, 8.7, 14.2], "mileage_km": [120, 130, 125, 128, 110] },
    "V002": { "fuel_consumption_l_100km": [9.1, 9.0, 9.2, 9.3, 9.1], "mileage_km": [150, 145, 155, 160, 152] },
};
