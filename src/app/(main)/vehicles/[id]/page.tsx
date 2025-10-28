'use client';

import { useParams } from 'next/navigation';
import { getVehicleById, getDriverById, fleets } from '@/lib/data';
import { VehicleDetailHeader } from '@/components/vehicles/vehicle-detail-header';
import { VehicleDetailTabs } from '@/components/vehicles/vehicle-detail-tabs';

export default function VehicleDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const vehicle = getVehicleById(id);
  const driver = vehicle ? getDriverById(vehicle.driver_id) : undefined;
  const fleet = fleets.find(f => f.name === vehicle?.fleet);

  if (!vehicle) {
    return <div>Vehicle not found</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <VehicleDetailHeader vehicle={vehicle} driver={driver} fleet={fleet} />
      <VehicleDetailTabs vehicle={vehicle} />
    </div>
  );
}
