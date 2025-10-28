'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { vehicles, fuelEntries } from '@/lib/data';
import { Truck, Wrench, Fuel, Gauge, CircleOff, Banknote } from 'lucide-react';
import { useMemo, useState, useEffect } from 'react';
import { DateRange } from 'react-day-picker';
import { isWithinInterval } from 'date-fns';

interface StatsCardsProps {
  dateRange?: DateRange;
}

export function StatsCards({ dateRange }: StatsCardsProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredData = useMemo(() => {
    if (!dateRange || !dateRange.from || !dateRange.to) {
      const today = new Date();
      const from = new Date(today.setHours(0, 0, 0, 0));
      const to = new Date(today.setHours(23, 59, 59, 999));
      return {
        fuelToday: fuelEntries.filter(entry => isWithinInterval(new Date(entry.ts), { start: from, end: to })),
      };
    }

    const { from, to } = dateRange;
    to.setHours(23, 59, 59, 999);

    const fuelToday = fuelEntries.filter(entry =>
      isWithinInterval(new Date(entry.ts), { start: from, end: to })
    );

    return { fuelToday };
  }, [dateRange]);

  const fuelTodayLiters = useMemo(() => {
    return filteredData.fuelToday.reduce((sum, entry) => sum + entry.fuel_l, 0);
  }, [filteredData.fuelToday]);

  const costTodayOMR = useMemo(() => {
    return filteredData.fuelToday.reduce((sum, entry) => sum + entry.total_cost, 0);
  }, [filteredData.fuelToday]);
  
  const odoDeltaToday = useMemo(() => {
    return filteredData.fuelToday.reduce((sum, entry) => sum + entry.odo_delta_km, 0);
  }, [filteredData.fuelToday]);

  const stats = [
    {
      title: 'Active Vehicles',
      value: vehicles.filter((v) => v.status === 'Active').length,
      icon: Truck,
      color: 'text-green-500',
    },
    {
      title: 'In Maintenance',
      value: vehicles.filter((v) => v.status === 'Maintenance').length,
      icon: Wrench,
      color: 'text-yellow-500',
    },
    {
      title: 'Down',
      value: vehicles.filter((v) => v.status === 'Down').length,
      icon: CircleOff,
      color: 'text-red-500',
    },
    {
      title: 'Fuel Today',
      value: `${fuelTodayLiters.toFixed(2)} L`,
      icon: Fuel,
      color: 'text-blue-500',
    },
    {
      title: 'Cost Today',
      value: `${costTodayOMR.toFixed(2)} OMR`,
      icon: Banknote,
      color: 'text-purple-500',
    },
    {
      title: 'Odo Δ Today',
      value: `${odoDeltaToday.toLocaleString()} km`,
      icon: Gauge,
      color: 'text-indigo-500',
    },
  ];

  if (!isClient) {
    return null;
  }
  
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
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
