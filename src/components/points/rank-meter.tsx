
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
  { name: 'Novice', minXp: 0,maxXp: 99 },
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
      <CardHeader>
        <div className="flex items-center gap-3">
          <Shield className="h-6 w-6 text-primary" />
          <CardTitle className="font-headline">Your Rank</CardTitle>
        </div>
        <CardDescription>
          Earn XP by completing goals and hobbies to level up.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">{currentRank.name}</p>
          <p className="text-sm text-muted-foreground">{points} XP</p>
        </div>
        <div>
          <div className="mb-2 flex justify-between text-xs font-medium text-muted-foreground">
            <span>Progress to next rank</span>
            {nextRank ? (
              <span>{xpForNext} XP to {nextRank.name}</span>
            ) : (
              <span>Max Rank Reached!</span>
            )}
          </div>
          <Progress value={progressToNextRank} />
        </div>
      </CardContent>
    </Card>
  );
}
