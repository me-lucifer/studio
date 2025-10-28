'use client';

import { MaintenanceTicket } from '@/lib/types';
import { MaintenanceTicketCard } from './maintenance-ticket-card';

interface MaintenanceBoardProps {
  tickets: MaintenanceTicket[];
}

type Status = 'Scheduled' | 'In Progress' | 'Completed' | 'Deferred';

const columns: Status[] = ['Scheduled', 'In Progress', 'Completed', 'Deferred'];

export function MaintenanceBoard({ tickets }: MaintenanceBoardProps) {
  const ticketsByStatus = columns.reduce((acc, status) => {
    acc[status] = tickets.filter((ticket) => ticket.status === status);
    return acc;
  }, {} as Record<Status, MaintenanceTicket[]>);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
      {columns.map((status) => (
        <div key={status} className="bg-muted/50 rounded-lg p-4 h-full">
          <h3 className="font-semibold text-lg mb-4">{status} ({ticketsByStatus[status].length})</h3>
          <div className="space-y-4">
            {ticketsByStatus[status].length > 0 ? (
                ticketsByStatus[status].map((ticket) => (
                    <MaintenanceTicketCard key={ticket.id} ticket={ticket} />
                ))
            ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No tickets in this status.</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
