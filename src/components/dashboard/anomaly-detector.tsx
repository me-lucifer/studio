'use client';

import React, { useState, useTransition } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, AlertTriangle, CheckCircle, Loader } from 'lucide-react';
import { getAnomalyAlert } from '@/app/actions';

export function AnomalyDetector() {
  const [isPending, startTransition] = useTransition();
  const [alert, setAlert] = useState<{
    type: 'default' | 'anomaly' | 'none';
    message: string;
  } | null>({ type: 'default', message: 'Click "Analyze Data" to check for anomalies in the latest fleet reports.'});

  const handleAnalysis = () => {
    startTransition(async () => {
      const result = await getAnomalyAlert();
      if (result.success) {
        if (result.message.includes('no anomalies')) {
            setAlert({ type: 'none', message: result.message });
        } else {
            setAlert({ type: 'anomaly', message: result.message });
        }
      } else {
        setAlert({ type: 'anomaly', message: result.message });
      }
    });
  };

  const getAlertContent = () => {
    if (!alert) return null;
    switch (alert.type) {
      case 'anomaly':
        return { icon: AlertTriangle, variant: 'destructive', title: 'Anomaly Detected!' };
      case 'none':
        return { icon: CheckCircle, variant: 'default', title: 'All Clear' };
      default:
        return { icon: Lightbulb, variant: 'default', title: 'Ready to Analyze' };
    }
  }

  const alertContent = getAlertContent();

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>AI Anomaly Detector</CardTitle>
        <CardDescription>
          Use AI to find unusual patterns in your fleet data.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {alertContent && (
            <Alert variant={alertContent.variant as 'default' | 'destructive'}>
                <alertContent.icon className="h-4 w-4" />
                <AlertTitle>{alertContent.title}</AlertTitle>
                <AlertDescription>
                    {alert.message}
                </AlertDescription>
            </Alert>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleAnalysis} disabled={isPending} className="w-full">
          {isPending ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
          {isPending ? 'Analyzing...' : 'Analyze Data'}
        </Button>
      </CardFooter>
    </Card>
  );
}
