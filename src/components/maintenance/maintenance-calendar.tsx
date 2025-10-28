'use client';

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent } from '@/components/ui/card';
import { MaintenanceTicket } from '@/lib/types';
import { parseISO, isSameDay } from 'date-fns';
import { MaintenanceTicketCard } from './maintenance-ticket-card';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '../ui/button';

interface MaintenanceCalendarProps {
  tickets: MaintenanceTicket[];
}

export function MaintenanceCalendar({ tickets }: MaintenanceCalendarProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const ticketsByDay = tickets.reduce((acc, ticket) => {
    const day = ticket.due_date;
    if (!acc[day]) {
      acc[day] = [];
    }
    acc[day].push(ticket);
    return acc;
  }, {} as Record<string, MaintenanceTicket[]>);

  const modifiers = {
    scheduled: (day: Date) => {
      return Object.keys(ticketsByDay).some((scheduledDay) =>
        isSameDay(parseISO(scheduledDay), day)
      );
    },
  };

  const modifiersStyles = {
    scheduled: {
      fontWeight: 'bold',
      backgroundColor: 'hsl(var(--primary) / 0.1)',
      borderRadius: '9999px'
    },
  };

  return (
    <Card>
      <CardContent className="p-2 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 flex justify-center">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
              modifiers={modifiers}
              modifiersStyles={modifiersStyles}
              components={{
                DayContent: (props) => {
                  const dayTickets = ticketsByDay[props.date.toISOString().split('T')[0]] || [];
                  if (dayTickets.length > 0) {
                    return (
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-9 w-9 relative">
                                    {props.date.getDate()}
                                    <span className="absolute top-0 right-0 block h-2 w-2 transform translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-2 ring-background"></span>
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80">
                                <div className="grid gap-4">
                                <div className="space-y-2">
                                    <h4 className="font-medium leading-none">
                                    Maintenance for {props.date.toLocaleDateString()}
                                    </h4>
                                    <p className="text-sm text-muted-foreground">
                                    {dayTickets.length} ticket(s) scheduled.
                                    </p>
                                </div>
                                <div className="grid gap-2">
                                    {dayTickets.map(ticket => (
                                        <div key={ticket.id} className="text-sm">{ticket.type} for {ticket.vehicle_id}</div>
                                    ))}
                                </div>
                                </div>
                            </PopoverContent>
                        </Popover>
                    );
                  }
                  return <div className="flex items-center justify-center h-9 w-9">{props.date.getDate()}</div>;
                },
              }}
            />
          </div>
          <div className="md:col-span-1">
            <h3 className="font-semibold text-lg mb-4">
              Tickets for {date ? date.toLocaleDateString() : 'selected date'}
            </h3>
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {date &&
              (ticketsByDay[date.toISOString().split('T')[0]] || []).length > 0 ? (
                (ticketsByDay[date.toISOString().split('T')[0]] || []).map(
                  (ticket) => <MaintenanceTicketCard key={ticket.id} ticket={ticket} />
                )
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No tickets scheduled for this day.
                </p>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
