import { PageHeader } from '@/components/shared/page-header';
import { Badge } from '@/components/ui/badge';
import type { Vehicle, Driver, Fleet } from '@/lib/types';
import { Button } from '../ui/button';
import { Pencil } from 'lucide-react';

interface VehicleDetailHeaderProps {
  vehicle: Vehicle;
  driver?: Driver;
  fleet?: Fleet;
}

const statusVariant = {
  Active: 'default',
  Maintenance: 'secondary',
  Down: 'destructive',
} as const;

export function VehicleDetailHeader({ vehicle, driver, fleet }: VehicleDetailHeaderProps) {
  return (
    <PageHeader
      title={
        <div className="flex items-center gap-4">
          <span>{vehicle.plate}</span>
          <Badge variant={statusVariant[vehicle.status]}>{vehicle.status}</Badge>
        </div>
      }
      description={`VIN: ${vehicle.id} • ${vehicle.type}`}
    >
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
    </PageHeader>
  );
}
