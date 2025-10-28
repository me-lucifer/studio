import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Vehicle } from '@/lib/types';

interface VehicleDetailTabsProps {
    vehicle: Vehicle;
}

export function VehicleDetailTabs({ vehicle }: VehicleDetailTabsProps) {
  return (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="fuel">Fuel</TabsTrigger>
        <TabsTrigger value="odometer">Odometer</TabsTrigger>
        <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
        <TabsTrigger value="documents">Documents</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <Card>
          <CardHeader>
            <CardTitle>Overview</CardTitle>
            <CardDescription>High-level summary and recent activity for {vehicle.plate}.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Overview content coming soon...</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="fuel">
        <Card>
          <CardHeader>
            <CardTitle>Fuel History</CardTitle>
            <CardDescription>Detailed fuel entry records for {vehicle.plate}.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Fuel history content coming soon...</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="odometer">
        <Card>
          <CardHeader>
            <CardTitle>Odometer History</CardTitle>
            <CardDescription>Odometer readings and mileage analysis for {vehicle.plate}.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Odometer history content coming soon...</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="maintenance">
        <Card>
          <CardHeader>
            <CardTitle>Maintenance History</CardTitle>
            <CardDescription>All maintenance tickets and work orders for {vehicle.plate}.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Maintenance history content coming soon...</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="documents">
        <Card>
          <CardHeader>
            <CardTitle>Vehicle Documents</CardTitle>
            <CardDescription>Registration, insurance, and other documents for {vehicle.plate}.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Document management coming soon...</p>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
