import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function FuelQueuePage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Fuel Queue"
        description="Monitor vehicle fuel levels across the fleet."
      />
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>This feature is under construction.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>The fuel queue tracking system will be available here, providing real-time fuel level monitoring and low-fuel alerts.</p>
        </CardContent>
      </Card>
    </div>
  );
}
