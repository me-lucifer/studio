
'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Eye, AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { type Vehicle, type Driver, type FuelEntry } from '@/lib/types';
import { format } from 'date-fns';

interface OdometerTableProps {
  fuelEntries: FuelEntry[];
  vehicles: Vehicle[];
  drivers: Driver[];
}

const statusVariant = {
  Submitted: 'warning',
  Approved: 'success',
  Rejected: 'destructive',
} as const;

export function OdometerTable({
  fuelEntries,
  vehicles,
  drivers,
}: OdometerTableProps) {
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const getVehicle = (vehicleId: string) =>
    vehicles.find((v) => v.id === vehicleId);
  const getDriver = (driverId: string) =>
    drivers.find((d) => d.id === driverId);

  const getOcrBadgeVariant = (confidence: number) => {
    if (confidence > 95) return 'success';
    if (confidence > 85) return 'warning';
    return 'destructive';
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date/Time</TableHead>
              <TableHead>Vehicle</TableHead>
              <TableHead>Driver</TableHead>
              <TableHead>Odometer (km)</TableHead>
              <TableHead>Δ km</TableHead>
              <TableHead>OCR %</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Flags</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isClient && fuelEntries.length > 0 ? fuelEntries.map((entry) => {
              const vehicle = getVehicle(entry.vehicle_id);
              const driver = getDriver(entry.driver_id);
              return (
                <TableRow key={entry.id}>
                  <TableCell>{format(new Date(entry.ts), 'PPpp')}</TableCell>
                  <TableCell>{vehicle?.plate || entry.vehicle_id}</TableCell>
                  <TableCell>{driver?.name || entry.driver_id}</TableCell>
                  <TableCell>{entry.odo_km.toLocaleString()}</TableCell>
                  <TableCell>{entry.odo_delta_km.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={getOcrBadgeVariant(entry.ocr_confidence)}>
                        {entry.ocr_confidence.toFixed(0)}%
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[entry.status]}>
                      {entry.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {entry.flags.map((flag, i) => (
                        <AlertTriangle
                          key={i}
                          className="h-4 w-4 text-destructive"
                          title={flag}
                        />
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            }) : (
              <TableRow>
                <TableCell colSpan={9} className="h-24 text-center">
                  {isClient ? 'No odometer entries found.' : 'Loading...'}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
