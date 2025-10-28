import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { vehicles, drivers, maintenanceTickets, fuelEntries } from '@/lib/data';
import { Truck, Users, Wrench, Fuel } from 'lucide-react';

const stats = [
  {
    title: 'Active Vehicles',
    value: vehicles.filter(v => v.status === 'Active').length,
    icon: Truck,
    color: 'text-blue-500',
  },
  {
    title: 'Drivers on Duty',
    value: drivers.length,
    icon: Users,
    color: 'text-green-500',
  },
  {
    title: 'Upcoming Maintenance',
    value: maintenanceTickets.filter(m => new Date(m.due_date) > new Date() && m.status === 'Scheduled').length,
    icon: Wrench,
    color: 'text-yellow-500',
  },
  {
    title: 'Low Fuel Alerts',
    value: vehicles.filter(v => v.fuel_level_percent < 20).length,
    icon: Fuel,
    color: 'text-red-500',
  },
];

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
