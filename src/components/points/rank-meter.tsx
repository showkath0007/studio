
'use client';

import { usePoints } from '@/components/points/points-provider';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Shield } from 'lucide-react';

const ranks = [
  { name: 'Novice', minXp: 0, maxXp: 99 },
  { name: 'Apprentice', minXp: 100, maxXp: 249 },
  { name: 'Adept', minXp: 250, maxXp: 499 },
  { name: 'Expert', minXp: 500, maxXp: 999 },
  { name: 'Master', minXp: 1000, maxXp: Infinity },
];

const getRank = (xp: number) => {
  return ranks.find((r) => xp >= r.minXp && xp <= r.maxXp) || ranks[0];
};

export function RankMeter() {
  const { points } = usePoints();
  const currentRank = getRank(points);
  const nextRank = ranks[ranks.indexOf(currentRank) + 1];

  const progressToNextRank = nextRank
    ? Math.round(
        ((points - currentRank.minXp) /
          (nextRank.minXp - currentRank.minXp)) *
          100
      )
    : 100;

  const xpForNext = nextRank ? nextRank.minXp - points : 0;

  return (
    <Card>
      <CardHeader className="p-4">
        <div className="flex items-center gap-3">
          <Shield className="h-5 w-5 text-primary" />
          <CardTitle className="font-headline text-lg">Your Rank</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 p-4 pt-0">
        <div>
          <Progress value={progressToNextRank} className="h-2" />
          {nextRank && (
            <p className="mt-1 text-right text-xs text-muted-foreground">
              {xpForNext} XP to {nextRank.name}
            </p>
          )}
        </div>
        <div className="flex items-baseline justify-between">
          <p className="text-xl font-bold text-primary">{currentRank.name}</p>
          <p className="text-sm text-muted-foreground">{points} XP</p>
        </div>
      </CardContent>
    </Card>
  );
}
