
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Trophy, Users } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function LeaderboardPage() {
  const [isOptedIn, setIsOptedIn] = useState(false);
  const { toast } = useToast();

  const handleOptInToggle = (checked: boolean) => {
    setIsOptedIn(checked);
    if (checked) {
      toast({
        title: '✅ You are now on the leaderboard!',
        description:
          'Your progress will be visible to others. Keep completing goals to climb the ranks!',
      });
    } else {
      toast({
        title: 'You have left the leaderboard.',
        description: 'Your progress will no longer be publicly visible.',
      });
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-headline tracking-tight text-primary">
          Leaderboards
        </h1>
        <p className="text-muted-foreground mt-2">
          See how you stack up against others and stay motivated!
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Trophy className="h-8 w-8 text-amber-500" />
            <div>
              <CardTitle>Join the Competition</CardTitle>
              <CardDescription>
                Opt-in to appear on the weekly and monthly leaderboards.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <Label htmlFor="opt-in-switch" className="font-medium">
              Show my progress on leaderboards
            </Label>
            <Switch
              id="opt-in-switch"
              checked={isOptedIn}
              onCheckedChange={handleOptInToggle}
            />
          </div>
        </CardContent>
        <CardFooter>
          <p className="text-xs text-muted-foreground">
            Leaderboards are coming soon! By opting in now, you'll be one of
            the first to see your rank when the feature goes live.
          </p>
        </CardFooter>
      </Card>

      <Card className="bg-card/50 border-dashed">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Users className="h-8 w-8 text-muted-foreground" />
            <div>
              <CardTitle>Coming Soon: Weekly & Monthly Ranks</CardTitle>
              <CardDescription>
                A new way to track your success is on the horizon.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground py-8">
            <p className="mb-2">
              We're working hard to bring you exciting leaderboards where you
              can compete with friends and other users.
            </p>
            <p>
              Earn XP for every goal and hobby you complete. The more you achieve,
              the higher you'll climb!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
