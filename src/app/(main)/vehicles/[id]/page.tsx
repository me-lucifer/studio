'use client';

import { useParams } from 'next/navigation';
import { getVehicleById, getDriverById, fleets } from '@/lib/data';
import { VehicleDetailHeader } from '@/components/vehicles/vehicle-detail-header';
import { VehicleDetailTabs } from '@/components/vehicles/vehicle-detail-tabs';
import { CreateWorkOrderDialog } from '@/components/maintenance/create-work-order-dialog';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Pencil } from 'lucide-react';

export default function VehicleDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [isWorkOrderDialogOpen, setIsWorkOrderDialogOpen] = useState(false);

  const vehicle = getVehicleById(id);
  const driver = vehicle ? getDriverById(vehicle.driver_id) : undefined;
  const fleet = fleets.find(f => f.name === vehicle?.fleet);

  if (!vehicle) {
    return <div>Vehicle not found</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <VehicleDetailHeader vehicle={vehicle} driver={driver} fleet={fleet}>
        <div className="flex items-center gap-4">
            <div className="text-right">
                <p className="font-semibold text-sm">Driver</p>
                <p className="text-muted-foreground">{driver?.name || 'Unassigned'}</p>
            </div>
            <div className="text-right">
                <p className="font-semibold text-sm">Fleet</p>
                <p className="text-muted-foreground">{fleet?.name || 'N/A'}</p>
            </div>
            <Button variant="outline"><Pencil className="mr-2"/>Edit Vehicle</Button>
        </div>
      </VehicleDetailHeader>
      <VehicleDetailTabs vehicle={vehicle} onScheduleMaintenance={() => setIsWorkOrderDialogOpen(true)} />
      <CreateWorkOrderDialog 
        isOpen={isWorkOrderDialogOpen}
        setIsOpen={setIsWorkOrderDialogOpen}
        vehicle={vehicle}
      />
    </div>
  );
}
