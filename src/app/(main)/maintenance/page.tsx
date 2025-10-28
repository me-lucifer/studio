import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function MaintenancePage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Maintenance Scheduling"
        description="Schedule and track vehicle maintenance."
      />
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>This feature is under construction.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>The maintenance scheduling system will be available here, helping you track service history and receive timely reminders.</p>
        </CardContent>
      </Card>
    </div>
  );
}
