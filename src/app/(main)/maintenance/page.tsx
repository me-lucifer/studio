'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/shared/page-header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { maintenanceTickets, vehicles } from '@/lib/data';
import { MaintenanceBoard } from '@/components/maintenance/maintenance-board';
import { MaintenanceCalendar } from '@/components/maintenance/maintenance-calendar';
import { MaintenanceFilters } from '@/components/maintenance/maintenance-filters';
import { MaintenanceTicket } from '@/lib/types';
import { CreateWorkOrderDialog } from '@/components/maintenance/create-work-order-dialog';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Vehicle } from '@/lib/types';

export default function MaintenancePage() {
  const [filters, setFilters] = useState({
    fleet: 'all',
    vehicle: 'all',
    priority: 'all',
    vendor: 'all',
  });
  const [isWorkOrderDialogOpen, setIsWorkOrderDialogOpen] = useState(false);
  
  // This is a stand-in. In a real app, you'd select a vehicle in a more sophisticated way.
  const firstVehicle = vehicles[0];

  const filteredTickets = maintenanceTickets.filter((ticket) => {
    const vehicle = vehicles.find((v) => v.id === ticket.vehicle_id);
    return (
      (filters.fleet === 'all' || vehicle?.fleet === filters.fleet) &&
      (filters.vehicle === 'all' || ticket.vehicle_id === filters.vehicle) &&
      (filters.priority === 'all' || ticket.priority === filters.priority) &&
      (filters.vendor === 'all' || ticket.vendor === filters.vendor)
    );
  });
  
  const handleCreateWorkOrder = () => setIsWorkOrderDialogOpen(true);

  return (
    <>
      <div className="flex flex-col gap-6">
        <PageHeader
          title="Maintenance"
          description="Track and manage all maintenance tasks."
        >
          <Button onClick={handleCreateWorkOrder}>
            <PlusCircle className="mr-2" />
            Create Work Order
          </Button>
        </PageHeader>
        <MaintenanceFilters onFilterChange={setFilters} />
        <Tabs defaultValue="board">
          <TabsList>
            <TabsTrigger value="board">Board</TabsTrigger>
            <TabsTrigger value="calendar">Calendar</TabsTrigger>
          </TabsList>
          <TabsContent value="board">
            <MaintenanceBoard tickets={filteredTickets} onCreateWorkOrder={handleCreateWorkOrder} />
          </TabsContent>
          <TabsContent value="calendar">
            <MaintenanceCalendar tickets={filteredTickets} />
          </TabsContent>
        </Tabs>
      </div>
      {firstVehicle && (
        <CreateWorkOrderDialog
            isOpen={isWorkOrderDialogOpen}
            setIsOpen={setIsWorkOrderDialogOpen}
            vehicle={firstVehicle}
        />
      )}
    </>
  );
}
