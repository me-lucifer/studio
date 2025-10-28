import Image from 'next/image';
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Trash2, Pencil } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { type Vehicle, type Driver } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface VehicleTableProps {
  vehicles: Vehicle[];
  drivers: Driver[];
}

const statusVariant = {
  Active: 'default',
  'In-Shop': 'secondary',
  'Out of Service': 'destructive',
} as const;

export function VehicleTable({ vehicles, drivers }: VehicleTableProps) {
  const getDriver = (driverId: string) => drivers.find((d) => d.id === driverId);
  
  return (
    <Card>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vehicle</TableHead>
              <TableHead>Driver</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Fuel Level</TableHead>
              <TableHead>Odometer</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vehicles.map((vehicle) => {
              const driver = getDriver(vehicle.driverId);
              const driverAvatar = PlaceHolderImages.find(img => img.id === driver?.avatar);

              return (
                <TableRow key={vehicle.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                       <div>
                        <div className="font-semibold">{vehicle.name}</div>
                        <div className="text-xs text-muted-foreground">{vehicle.registration}</div>
                       </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {driver ? (
                       <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                            {driverAvatar && <AvatarImage src={driverAvatar.imageUrl} alt={driver.name} />}
                            <AvatarFallback>{driver.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                         <span>{driver.name}</span>
                       </div>
                    ) : (
                      'Unassigned'
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[vehicle.status]}>{vehicle.status}</Badge>
                  </TableCell>
                  <TableCell>{vehicle.fuelLevel}%</TableCell>
                  <TableCell>{vehicle.odometer.toLocaleString()} mi</TableCell>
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
                        <DropdownMenuItem><Pencil className="mr-2 h-4 w-4" />Edit</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10"><Trash2 className="mr-2 h-4 w-4" />Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
