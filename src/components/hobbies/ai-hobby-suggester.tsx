'use client';

import { useState } from 'react';
import {
  suggestHobbies,
  type SuggestHobbiesOutput,
} from '@/ai/flows/suggest-hobbies';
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
  const [result, setResult] = useState<SuggestHobbiesOutput | null>(null);
  const { toast } = useToast();

  const handleSuggestion = async () => {
    setLoading(true);
    setResult(null);
    try {
      const response = await suggestHobbies();
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Suggestion Failed',
        description: 'Could not get AI-powered suggestions. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = (suggestion: SuggestHobbiesOutput['suggestions'][0]) => {
    onAddHobby({
      name: suggestion.name,
      description: suggestion.description,
      category: suggestion.category,
      weeklyGoal: 1, // Default weekly goal
    });
    toast({
      title: 'Hobby Added!',
      description: `"${suggestion.name}" has been added to your list.`,
    });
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

        {result && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in fade-in-50">
            {result.suggestions.map((suggestion, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-headline text-base">
                    <Lightbulb className="h-5 w-5 text-amber-500" />
                    {suggestion.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    {suggestion.description}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAdd(suggestion)}
                  >
                    <Plus className="mr-2 h-4 w-4" /> Add to My Hobbies
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
