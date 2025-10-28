import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function OdometerPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Odometer Tracking"
        description="Record and display vehicle odometer readings."
      />
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>This feature is under construction.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>The odometer tracking interface will be available here, allowing you to view historical mileage data and detect potential misuse.</p>
        </CardContent>
      </Card>
    </div>
  );
}
