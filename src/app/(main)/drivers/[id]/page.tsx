'use client';

import { useParams } from 'next/navigation';
import { getDriverById } from '@/lib/data';
import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DriverDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const driver = getDriverById(id);

  if (!driver) {
    return <div>Driver not found</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={driver.name}
        description={`Driver ID: ${driver.id}`}
      />
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>Driver detail view is under construction.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>The full driver detail page with profile information, assignment history, recent submissions, and notes will be built here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
