'use client';

import { PageHeader } from '@/components/shared/page-header';
import { OdometerTable } from '@/components/odometer/odometer-table';
import { fuelEntries, vehicles, drivers } from '@/lib/data';

export default function OdometerPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Odometer Submissions"
        description="Review and manage vehicle odometer readings."
      />
      <OdometerTable
        fuelEntries={fuelEntries}
        vehicles={vehicles}
        drivers={drivers}
      />
    </div>
  );
}
