
'use client';

import * as React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableFooter
  } from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { type FuelEntry } from '@/lib/types';
import { format } from 'date-fns';
import { useMemo } from 'react';

interface DailyFuelLogTableProps {
    entries: FuelEntry[];
}

export function DailyFuelLogTable({ entries }: DailyFuelLogTableProps) {
    const [isClient, setIsClient] = React.useState(false);

    React.useEffect(() => {
      setIsClient(true);
    }, []);

    const totals = useMemo(() => {
        return entries.reduce((acc, entry) => {
            acc.quantity += entry.fuel_l;
            acc.totalCost += entry.total_cost;
            acc.deltaOdometer += entry.odo_delta_km;
            return acc;
        }, { quantity: 0, totalCost: 0, deltaOdometer: 0 });
    }, [entries]);

  return (
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Issue Date/Time</TableHead>
              <TableHead>Vehicle Plate</TableHead>
              <TableHead>Odometer</TableHead>
              <TableHead>Delta Odometer</TableHead>
              <TableHead>Quantity (L)</TableHead>
              <TableHead>Unit Cost</TableHead>
              <TableHead>Total Cost</TableHead>
              <TableHead>Station</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isClient && entries.length > 0 ? entries.map((entry) => (
              <TableRow key={entry.id}>
                <TableCell>{format(new Date(entry.ts), 'PPpp')}</TableCell>
                <TableCell>{entry.vehicle_id}</TableCell>
                <TableCell>{entry.odo_km.toLocaleString()}</TableCell>
                <TableCell>{entry.odo_delta_km.toLocaleString()}</TableCell>
                <TableCell>{entry.fuel_l.toFixed(2)}</TableCell>
                <TableCell>{entry.price_per_l.toFixed(3)}</TableCell>
                <TableCell>{entry.total_cost.toFixed(2)}</TableCell>
                <TableCell>{entry.station}</TableCell>
              </TableRow>
            )) : (
                <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center">
                        {isClient ? 'No results found.' : 'Loading...'}
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
          {isClient && entries.length > 0 && (
            <TableFooter>
                <TableRow>
                    <TableCell colSpan={3}><strong>Totals</strong></TableCell>
                    <TableCell><strong>{totals.deltaOdometer.toLocaleString()} km</strong></TableCell>
                    <TableCell><strong>{totals.quantity.toFixed(2)} L</strong></TableCell>
                    <TableCell></TableCell>
                    <TableCell><strong>{totals.totalCost.toFixed(2)} OMR</strong></TableCell>
                    <TableCell></TableCell>
                </TableRow>
            </TableFooter>
          )}
        </Table>
      </CardContent>
    </Card>
  );
}
