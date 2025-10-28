
'use client';

import { PageHeader } from '@/components/shared/page-header';
import { OdometerTable } from '@/components/odometer/odometer-table';
import { fuelEntries, vehicles, drivers } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { exportToCsv } from '@/lib/utils';
import { format } from 'date-fns';

export default function OdometerPage() {

    const handleExport = () => {
        const dataToExport = fuelEntries.map(entry => {
            const vehicle = vehicles.find(v => v.id === entry.vehicle_id);
            const driver = drivers.find(d => d.id === entry.driver_id);
            return {
                'Date Time': format(new Date(entry.ts), 'yyyy-MM-dd HH:mm:ss'),
                'Vehicle Plate': vehicle?.plate,
                'Driver Name': driver?.name,
                'Odometer (km)': entry.odo_km,
                'Delta (km)': entry.odo_delta_km,
                'OCR Confidence (%)': entry.ocr_confidence.toFixed(0),
                'Status': entry.status,
                'Flags': entry.flags.join(', '),
            }
        });
        exportToCsv(dataToExport, 'odometer_submissions');
      };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Odometer Submissions"
        description="Review and manage vehicle odometer readings."
      >
        <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2" />
            Export CSV
        </Button>
      </PageHeader>
      <OdometerTable
        fuelEntries={fuelEntries}
        vehicles={vehicles}
        drivers={drivers}
      />
    </div>
  );
}
