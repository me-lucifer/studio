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
import { maintenanceSchedule, getVehicleById } from '@/lib/data';

export function MaintenanceTable() {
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
              const vehicle = getVehicleById(item.vehicleId);
              return (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{vehicle?.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.serviceType}</Badge>
                  </TableCell>
                  <TableCell className="text-right">{item.date}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
