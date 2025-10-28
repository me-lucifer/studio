
'use client';

import { PageHeader } from '@/components/shared/page-header';
import { FuelQueueTable } from '@/components/fuel-queue/fuel-queue-table';
import { fuelEntries, vehicles, drivers } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { exportToCsv } from '@/lib/utils';
import { format } from 'date-fns';
import { useState, useEffect } from 'react';
import { FuelEntry } from '@/lib/types';
import { useSearchParams } from 'next/navigation';

export default function FuelQueuePage() {
  const [filteredEntries, setFilteredEntries] = useState<FuelEntry[]>(fuelEntries);
  const searchParams = useSearchParams();
  const entryId = searchParams.get('entryId');

  const handleExport = () => {
    const dataToExport = filteredEntries.map(entry => {
        const vehicle = vehicles.find(v => v.id === entry.vehicle_id);
        const driver = drivers.find(d => d.id === entry.driver_id);
        return {
            'Date Time': format(new Date(entry.ts), 'yyyy-MM-dd HH:mm:ss'),
            'Vehicle Plate': vehicle?.plate,
            'Driver Name': driver?.name,
            'Station': entry.station,
            'Fuel (L)': entry.fuel_l.toFixed(2),
            'Price/L (OMR)': entry.price_per_l.toFixed(3),
            'Total Cost (OMR)': entry.total_cost.toFixed(2),
            'Odometer (km)': entry.odo_km,
            'Delta (km)': entry.odo_delta_km,
            'Status': entry.status,
            'Flags': entry.flags.join(', '),
        }
    });
    exportToCsv(dataToExport, 'fuel_queue');
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Fuel Queue"
        description="Monitor and manage vehicle fuel entries."
      >
        <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2" />
            Export CSV
        </Button>
      </PageHeader>
      <FuelQueueTable
        fuelEntries={fuelEntries}
        vehicles={vehicles}
        drivers={drivers}
        onFilteredEntriesChange={setFilteredEntries}
        initialSelectedEntryId={entryId}
      />
    </div>
  );
}
