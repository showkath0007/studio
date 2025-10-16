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
import {
  analyzeSpendingHabits,
  type AnalyzeSpendingHabitsOutput,
} from '@/ai/flows/analyze-spending-habits';
import { Skeleton } from '../ui/skeleton';

const sampleSpendingData = `
- 2023-10-23, $75.40, Groceries
- 2023-10-21, $25.00, Entertainment
- 2023-10-20, $50.00, Transport
- 2023-10-15, $120.00, Utilities
- 2023-10-14, $15.50, Entertainment (Coffee)
- 2023-10-12, $85.00, Groceries
- 2023-10-10, $30.00, Other (Online subscription)
- 2023-10-05, $45.00, Transport (Ride share)
`;

export default function AiAdvisor() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeSpendingHabitsOutput | null>(
    null
  );
  const { toast } = useToast();

  const handleAnalysis = async () => {
    setLoading(true);
    setResult(null);
    try {
      const response = await analyzeSpendingHabits({
        spendingData: sampleSpendingData,
      });
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Could not get AI-powered insights. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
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

        {result && (
          <div className="animate-in fade-in-50 space-y-4">
            <Alert>
              <AlertTitle className="font-headline">
                Spending Summary
              </AlertTitle>
              <AlertDescription>{result.summary}</AlertDescription>
            </Alert>

            <div>
              <h4 className="mb-2 flex items-center gap-2 font-semibold">
                <Lightbulb className="h-4 w-4" /> Personalized Tips
              </h4>
              <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {result.tips.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
