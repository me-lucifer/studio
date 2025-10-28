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
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { fuelConsumptionData } from '@/lib/data';

const chartConfig = {
  'Ford Transit': {
    label: 'Ford Transit',
    color: 'hsl(var(--chart-1))',
  },
  'M-B Sprinter': {
    label: 'M-B Sprinter',
    color: 'hsl(var(--chart-2))',
  },
};

export function FuelChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fuel Consumption</CardTitle>
        <CardDescription>Last 7 Days (in Gallons)</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart data={fuelConsumptionData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="Ford Transit" fill="var(--color-Ford Transit)" radius={4} />
            <Bar dataKey="M-B Sprinter" fill="var(--color-M-B Sprinter)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
