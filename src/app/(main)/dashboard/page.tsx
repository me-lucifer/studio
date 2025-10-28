import { StatsCards } from '@/components/dashboard/stats-cards';
import { FuelChart } from '@/components/dashboard/fuel-chart';
import { MaintenanceTable } from '@/components/dashboard/maintenance-table';
import { AnomalyDetector } from '@/components/dashboard/anomaly-detector';
import { fuelEntries, maintenanceTickets } from '@/lib/data';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <StatsCards />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <FuelChart data={fuelEntries} />
        </div>
        <div className="lg:col-span-1">
          <AnomalyDetector />
        </div>
      </div>
      <MaintenanceTable maintenanceSchedule={maintenanceTickets.slice(0, 5)} />
    </div>
  );
}
