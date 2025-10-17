
'use client';

import { useState } from 'react';
import { Bot, Lightbulb, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '../ui/skeleton';

const sampleSpendingData = `
- 2023-10-23, ₹5500, Groceries
- 2023-10-21, ₹1500, Entertainment
- 2023-10-20, ₹3000, Transport
- 2023-10-15, ₹8000, Utilities
- 2023-10-14, ₹350, Entertainment (Coffee)
- 2023-10-12, ₹6000, Groceries
- 2023-10-10, ₹2000, Other (Online subscription)
- 2023-10-05, ₹2500, Transport (Ride share)
`;

export default function AiAdvisor() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleAnalysis = async () => {
    setLoading(true);
    toast({
      title: 'AI Advisor Not Available',
      description: 'The AI features are currently disabled. Please try again later.',
      variant: 'destructive'
    })
    setLoading(false);
  };

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Bot className="h-6 w-6 text-primary" />
          <CardTitle>AI Financial Advisor</CardTitle>
        </div>
        <CardDescription>
          Get personalized tips based on your spending.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleAnalysis} disabled={loading} className="w-full">
          {loading ? (
            'Analyzing...'
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" /> Analyze My Spending
            </>
          )}
        </Button>

        {loading && (
          <div className="space-y-4 pt-2">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <div className="space-y-2 pt-4">
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
