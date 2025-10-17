
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Bot, Lightbulb, Plus, Sparkles } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import type { Hobby } from '@/lib/types';

interface AiHobbySuggesterProps {
  onAddHobby: (newHobby: Omit<Hobby, 'id' | 'icon' | 'log'>) => void;
}

export default function AiHobbySuggester({ onAddHobby }: AiHobbySuggesterProps) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSuggestion = async () => {
    setLoading(true);
    toast({
      title: 'AI Suggester Not Available',
      description: 'The AI features are currently disabled. Please try again later.',
      variant: 'destructive'
    })
    setLoading(false);
  };

  return (
    <Card className="bg-card/50 border-dashed">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Bot className="h-6 w-6 text-primary" />
          <CardTitle>Looking for Inspiration?</CardTitle>
        </div>
        <CardDescription>
          Let our AI suggest some new hobbies you might enjoy.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleSuggestion} disabled={loading}>
          {loading ? (
            'Getting Ideas...'
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" /> Suggest Hobbies
            </>
          )}
        </Button>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
