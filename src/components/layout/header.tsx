'use client';
import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { DateRangePicker } from '@/components/shared/date-range-picker';

const pathToTitle: { [key: string]: string } = {
  '/dashboard': 'Dashboard',
  '/vehicles': 'Vehicles',
  '/drivers': 'Drivers',
  '/fuel-queue': 'Fuel Queue',
  '/odometer': 'Odometer',
  '/maintenance': 'Maintenance',
  '/reports': 'Reports',
  '/profile': 'Profile',
};

export function AppHeader() {
  const pathname = usePathname();
  const title = pathToTitle[pathname] || 'Dashboard';

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex w-full items-center justify-between">
        <h1 className="text-xl md:text-2xl font-semibold font-headline">{title}</h1>
        <div className="flex items-center gap-4">
          <DateRangePicker />
        </div>
      </div>
    </header>
  );
}
