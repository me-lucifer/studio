
'use client';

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
import { MoreHorizontal, Pencil, AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { type Vehicle, type Driver, type FuelEntry } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { format, isAfter, parseISO } from 'date-fns';
import Link from 'next/link';
import { useMemo, useState, useEffect } from 'react';

interface DriverTableProps {
  drivers: Driver[];
  vehicles: Vehicle[];
  fuelEntries: FuelEntry[];
}

const statusVariant = {
  Active: 'success',
  'On Leave': 'secondary',
} as const;

export function DriverTable({ drivers, vehicles, fuelEntries }: DriverTableProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const driverData = useMemo(() => {
    return drivers.map(driver => {
      const assignedVehicle = vehicles.find(v => v.driver_id === driver.id);
      const driverFuelEntries = fuelEntries.filter(fe => fe.driver_id === driver.id);

      const lastSubmission = driverFuelEntries.sort((a, b) =>
        isAfter(parseISO(b.ts), parseISO(a.ts)) ? 1 : -1
      )[0];

      const flagCount = driverFuelEntries.reduce((acc, entry) => acc + entry.flags.length, 0);

      return {
        ...driver,
        assignedVehicle,
        lastSubmissionDate: lastSubmission ? parseISO(lastSubmission.ts) : null,
        flagCount,
      };
    });
  }, [drivers, vehicles, fuelEntries]);

  return (
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Fleet</TableHead>
              <TableHead>Assigned Vehicle</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Last Submission</TableHead>
              <TableHead>Flags</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isClient && driverData.length > 0 ? driverData.map((driver) => {
              const driverAvatar = PlaceHolderImages.find(img => img.id === driver.avatar);
              return (
                <TableRow key={driver.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        {driverAvatar && <AvatarImage src={driverAvatar.imageUrl} alt={driver.name} />}
                        <AvatarFallback>{driver.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{driver.name}</div>
                        <div className="text-xs text-muted-foreground">ID: {driver.id}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{driver.assignedVehicle?.fleet || 'N/A'}</TableCell>
                  <TableCell>{driver.assignedVehicle?.plate || <span className="text-muted-foreground">Unassigned</span>}</TableCell>
                  <TableCell>{driver.contact}</TableCell>
                  <TableCell>{driver.lastSubmissionDate ? format(driver.lastSubmissionDate, 'PP') : 'N/A'}</TableCell>
                  <TableCell>
                    {driver.flagCount > 0 ? (
                      <Badge variant="destructive" className="gap-1.5 pl-1.5">
                        <AlertTriangle className="h-3 w-3" />
                        {driver.flagCount}
                      </Badge>
                    ) : (
                      '0'
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[driver.status]}>{driver.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                          <Link href={`/drivers/${driver.id}`}>
                            <Pencil className="mr-2 h-4 w-4" />View Details
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            }) : (
                <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center">
                        {isClient ? 'No drivers found.' : 'Loading...'}
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
