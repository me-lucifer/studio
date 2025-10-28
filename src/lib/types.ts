export type Vehicle = {
  id: string;
  name: string;
  model: string;
  year: number;
  vin: string;
  registration: string;
  driverId: string;
  fuelLevel: number;
  status: 'Active' | 'In-Shop' | 'Out of Service';
  odometer: number;
  lastServiceDate: string;
  nextService: string; // Could be date or mileage
};

export type Driver = {
  id: string;
  name: string;
  contact: string;
  licenseNumber: string;
  avatar: string;
};

export type Maintenance = {
  id: string;
  vehicleId: string;
  serviceType: string;
  date: string;
  cost: number;
  notes: string;
};
