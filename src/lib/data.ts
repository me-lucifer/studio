import { type Driver, type Vehicle, type Maintenance } from './types';

export const drivers: Driver[] = [
  { id: 'D001', name: 'John Doe', contact: '555-0101', licenseNumber: 'B64S-987P-342L', avatar: 'driver1' },
  { id: 'D002', name: 'Jane Smith', contact: '555-0102', licenseNumber: 'C75T-898Q-453M', avatar: 'driver2' },
  { id: 'D003', name: 'Mike Johnson', contact: '555-0103', licenseNumber: 'D86U-765R-564N', avatar: 'driver3' },
  { id: 'D004', name: 'Emily Davis', contact: '555-0104', licenseNumber: 'E97V-654S-675O', avatar: 'driver4' },
  { id: 'D005', name: 'Chris Brown', contact: '555-0105', licenseNumber: 'F08W-543T-786P', avatar: 'driver5' },
];

export const vehicles: Vehicle[] = [
  { id: 'V001', name: 'Ford Transit', model: 'Transit-250', year: 2022, vin: '1FTCR250XHEB12345', registration: '3XYZ567', driverId: 'D001', fuelLevel: 85, status: 'Active', odometer: 25678, lastServiceDate: '2024-05-15', nextService: '30000 mi' },
  { id: 'V002', name: 'Mercedes-Benz Sprinter', model: 'Sprinter 2500', year: 2023, vin: 'WDBPD7CCXPC12345', registration: '4ABC789', driverId: 'D002', fuelLevel: 45, status: 'Active', odometer: 15234, lastServiceDate: '2024-06-01', nextService: '2024-12-01' },
  { id: 'V003', name: 'Ram ProMaster', model: 'ProMaster 1500', year: 2021, vin: '3C6TRVAB6ME54321', registration: '5DEF901', driverId: 'D003', fuelLevel: 95, status: 'In-Shop', odometer: 45890, lastServiceDate: '2024-04-20', nextService: '45000 mi' },
  { id: 'V004', name: 'Chevrolet Express', model: 'Express 2500', year: 2022, vin: '1GCFGNFG6N112345', registration: '6GHI123', driverId: 'D004', fuelLevel: 15, status: 'Active', odometer: 31050, lastServiceDate: '2024-03-10', nextService: '35000 mi' },
  { id: 'V005', name: 'Ford F-150', model: 'F-150 Lightning', year: 2023, vin: '1FTEW1E8XPFB54321', registration: '7JKL345', driverId: 'D005', fuelLevel: 100, status: 'Active', odometer: 8950, lastServiceDate: '2024-07-01', nextService: '15000 mi' },
];

export const maintenanceSchedule: Maintenance[] = [
    { id: 'M001', vehicleId: 'V001', serviceType: 'Oil Change', date: '2024-08-15', cost: 75.00, notes: 'Routine 5k mile service.' },
    { id: 'M002', vehicleId: 'V003', serviceType: 'Brake Replacement', date: '2024-07-25', cost: 450.00, notes: 'Replaced front pads and rotors.' },
    { id: 'M004', vehicleId: 'V004', serviceType: 'Tire Rotation', date: '2024-07-30', cost: 50.00, notes: 'Also balanced all four wheels.' },
];

export const fuelConsumptionData = [
  { date: 'Mon', 'Ford Transit': 12, 'M-B Sprinter': 10 },
  { date: 'Tue', 'Ford Transit': 14, 'M-B Sprinter': 11 },
  { date: 'Wed', 'Ford Transit': 13, 'M-B Sprinter': 12 },
  { date: 'Thu', 'Ford Transit': 15, 'M-B Sprinter': 10 },
  { date: 'Fri', 'Ford Transit': 11, 'M-B Sprinter': 9 },
  { date: 'Sat', 'Ford Transit': 9, 'M-B Sprinter': 8 },
  { date: 'Sun', 'Ford Transit': 10, 'M-B Sprinter': 8.5 },
];

export const dashboardStats = {
  activeVehicles: vehicles.filter(v => v.status === 'Active').length,
  driversOnDuty: drivers.length,
  upcomingMaintenance: maintenanceSchedule.filter(m => new Date(m.date) > new Date()).length,
  lowFuelAlerts: vehicles.filter(v => v.fuelLevel < 20).length,
};

export function getVehicleById(id: string) {
    return vehicles.find(v => v.id === id);
}

export function getDriverById(id: string) {
    return drivers.find(d => d.id === id);
}

export const anomalyDetectionData = {
    "V001": { "fuel_consumption_l_100km": [8.5, 8.6, 8.4, 8.7, 14.2], "mileage_km": [120, 130, 125, 128, 110] },
    "V002": { "fuel_consumption_l_100km": [9.1, 9.0, 9.2, 9.3, 9.1], "mileage_km": [150, 145, 155, 160, 152] },
};
