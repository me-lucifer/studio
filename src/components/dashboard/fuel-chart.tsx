'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { FuelEntry } from '@/lib/types';
import { useMemo } from 'react';
import { format } from 'date-fns';

const chartConfig = {
  fuel: {
    label: 'Fuel (L)',
    color: 'hsl(var(--chart-1))',
  },
};

export function FuelChart({ data }: { data: FuelEntry[] }) {
  const chartData = useMemo(() => {
    const dailyFuel = data.reduce((acc, entry) => {
      const date = format(new Date(entry.ts), 'yyyy-MM-dd');
      if (!acc[date]) {
        acc[date] = 0;
      }
      acc[date] += entry.fuel_l;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(dailyFuel)
      .map(([date, fuel]) => ({ date: format(new Date(date), 'MMM d'), fuel }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [data]);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fuel Consumption</CardTitle>
        <CardDescription>Last 14 Days (in Liters)</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="fuel" fill="var(--color-fuel)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
