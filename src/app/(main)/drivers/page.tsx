import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DriversPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Driver Management"
        description="Manage your team of drivers."
      />
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>This feature is under construction.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>The driver management interface will be available here, allowing you to add, edit, and view driver profiles and assignments.</p>
        </CardContent>
      </Card>
    </div>
  );
}
