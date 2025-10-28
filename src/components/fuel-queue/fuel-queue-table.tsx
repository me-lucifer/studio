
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Eye, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { type Vehicle, type Driver, type FuelEntry } from '@/lib/types';
import { format } from 'date-fns';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Textarea } from '../ui/textarea';

interface FuelQueueTableProps {
  fuelEntries: FuelEntry[];
  vehicles: Vehicle[];
  drivers: Driver[];
}

type TabValue = 'all' | 'submitted' | 'flagged' | 'approved' | 'rejected';

const statusVariant = {
  Submitted: 'secondary',
  Approved: 'default',
  Rejected: 'destructive',
} as const;

export function FuelQueueTable({
  fuelEntries,
  vehicles,
  drivers,
}: FuelQueueTableProps) {
  const [activeTab, setActiveTab] = React.useState<TabValue>('all');

  const getVehicle = (vehicleId: string) => vehicles.find((v) => v.id === vehicleId);
  const getDriver = (driverId: string) => drivers.find((d) => d.id === driverId);

  const filteredEntries = React.useMemo(() => {
    if (activeTab === 'all') return fuelEntries;
    if (activeTab === 'flagged') return fuelEntries.filter(e => e.flags.length > 0);
    return fuelEntries.filter(
      (entry) => entry.status.toLowerCase() === activeTab
    );
  }, [activeTab, fuelEntries]);

  const flagIcons: { [key: string]: React.ElementType } = {
    'odo delta high': AlertTriangle,
    'fuel over max': AlertTriangle,
    'low ocr': AlertTriangle,
  };

  return (
    <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TabValue)}>
      <TabsList>
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="submitted">Submitted</TabsTrigger>
        <TabsTrigger value="flagged">Flagged</TabsTrigger>
        <TabsTrigger value="approved">Approved</TabsTrigger>
        <TabsTrigger value="rejected">Rejected</TabsTrigger>
      </TabsList>
      <TabsContent value={activeTab}>
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date/Time</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Driver</TableHead>
                  <TableHead>Station</TableHead>
                  <TableHead>Fuel (L)</TableHead>
                  <TableHead>Price/L</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Odo (km)</TableHead>
                  <TableHead>Δ km</TableHead>
                  <TableHead>Flags</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEntries.map((entry) => {
                  const vehicle = getVehicle(entry.vehicle_id);
                  const driver = getDriver(entry.driver_id);
                  return (
                    <TableRow key={entry.id}>
                      <TableCell>{format(new Date(entry.ts), 'PPpp')}</TableCell>
                      <TableCell>{vehicle?.plate || entry.vehicle_id}</TableCell>
                      <TableCell>{driver?.name || entry.driver_id}</TableCell>
                      <TableCell>{entry.station}</TableCell>
                      <TableCell>{entry.fuel_l.toFixed(2)}</TableCell>
                      <TableCell>{entry.price_per_l.toFixed(3)}</TableCell>
                      <TableCell>{entry.total_cost.toFixed(2)}</TableCell>
                      <TableCell>{entry.odo_km.toLocaleString()}</TableCell>
                      <TableCell>{entry.odo_delta_km.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {entry.flags.map((flag, i) => {
                            const Icon = flagIcons[flag] || AlertTriangle;
                            return <Icon key={i} className="h-4 w-4 text-destructive" title={flag} />;
                          })}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusVariant[entry.status]}>{entry.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <Sheet>
                          <AlertDialog>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                  <MoreHorizontal className="h-4 w-4" />
                                  <span className="sr-only">Toggle menu</span>
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <SheetTrigger asChild>
                                    <DropdownMenuItem>
                                      <Eye className="mr-2 h-4 w-4" />
                                      View
                                    </DropdownMenuItem>
                                </SheetTrigger>
                                <DropdownMenuSeparator />
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem>
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Approve
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10">
                                    <XCircle className="mr-2 h-4 w-4" />
                                    Reject
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                              </DropdownMenuContent>
                            </DropdownMenu>
                            {/* Using two separate dialogs for simplicity, could be one with dynamic content */}
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Approve Fuel Entry?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action will mark the fuel entry as approved. You can add an optional note.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <Textarea placeholder="Optional note..."/>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction>Approve</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                            {/* This should be a different AlertDialog, but for now we reuse for simplicity.
                                A real implementation would manage multiple dialog states. */}
                             <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Reject Fuel Entry?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action will mark the fuel entry as rejected. Please provide a reason.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <Textarea placeholder="Reason for rejection..."/>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction>Reject</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>

                          <SheetContent>
                            <SheetHeader>
                              <SheetTitle>Fuel Entry Details</SheetTitle>
                              <SheetDescription>
                                Photos and metadata for the fuel entry. This feature is under construction.
                              </SheetDescription>
                            </SheetHeader>
                            <div className="py-4">
                               <p>Coming soon...</p>
                            </div>
                          </SheetContent>
                        </Sheet>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
