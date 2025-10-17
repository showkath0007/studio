'use client';
import { useMemo } from 'react';
import type { Goal } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Target } from 'lucide-react';

interface OverallProgressProps {
  goals: Goal[];
}

export default function OverallProgress({ goals }: OverallProgressProps) {
  const overallProgress = useMemo(() => {
    if (goals.length === 0) return 0;
    const totalProgress = goals.reduce((sum, goal) => {
      const completedTasks = goal.tasks.filter((t) => t.completed).length;
      const progress =
        goal.tasks.length > 0
          ? Math.round((completedTasks / goal.tasks.length) * 100)
          : 0;
      return sum + progress;
    }, 0);
    return Math.round(totalProgress / goals.length);
  }, [goals]);

  const progressByGoal = useMemo(() => {
    return goals.map((goal) => {
      const completedTasks = goal.tasks.filter((t) => t.completed).length;
      return {
        id: goal.id,
        title: goal.title,
        progress:
          goal.tasks.length > 0
            ? Math.round((completedTasks / goal.tasks.length) * 100)
            : 0,
      };
    });
  }, [goals]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Target className="h-6 w-6" />
          Overall Progress
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="mb-2 flex justify-between">
            <span className="text-lg font-bold">Total Progress</span>
            <span className="text-lg font-bold">{overallProgress}%</span>
          </div>
          <Progress
            value={overallProgress}
            aria-label={`Overall progress: ${overallProgress}%`}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {progressByGoal.map((goal) => (
            <div key={goal.id}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-muted-foreground">{goal.title}</span>
                <span className="font-medium">{goal.progress}%</span>
              </div>
              <Progress value={goal.progress} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
