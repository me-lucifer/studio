import { PageHeader } from '@/components/shared/page-header';
import { VehicleTable } from '@/components/vehicles/vehicle-table';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { vehicles, drivers } from '@/lib/data';

export default function VehiclesPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Vehicle Fleet"
        description="Manage your fleet of vehicles."
      >
        <Button>
          <PlusCircle className="mr-2" />
          Add Vehicle
        </Button>
      </PageHeader>
      <VehicleTable vehicles={vehicles} drivers={drivers} />
    </div>
  );
}
