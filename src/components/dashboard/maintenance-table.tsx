import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { vehicles, getVehicleById } from '@/lib/data';
import { MaintenanceTicket } from '@/lib/types';

export function MaintenanceTable({ maintenanceSchedule }: { maintenanceSchedule: MaintenanceTicket[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Maintenance</CardTitle>
        <CardDescription>
          Vehicles scheduled for service in the near future.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vehicle</TableHead>
              <TableHead>Service</TableHead>
              <TableHead className="text-right">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {maintenanceSchedule.map((item) => {
              const vehicle = getVehicleById(item.vehicle_id);
              return (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{vehicle?.plate}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.type}</Badge>
                  </TableCell>
                  <TableCell className="text-right">{item.due_date}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
