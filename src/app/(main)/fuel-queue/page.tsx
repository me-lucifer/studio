
'use client';

import { PageHeader } from '@/components/shared/page-header';
import { FuelQueueTable } from '@/components/fuel-queue/fuel-queue-table';
import { fuelEntries, vehicles, drivers } from '@/lib/data';

export default function FuelQueuePage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Fuel Queue"
        description="Monitor and manage vehicle fuel entries."
      />
      <FuelQueueTable
        fuelEntries={fuelEntries}
        vehicles={vehicles}
        drivers={drivers}
      />
    </div>
  );
}
