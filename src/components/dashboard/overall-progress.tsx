
'use client';
import { useMemo } from 'react';
import type { Goal } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target } from 'lucide-react';
import { CircularProgress } from '@/components/ui/circular-progress';
import TreeGrowth from './tree-growth';
import { Button } from '../ui/button';
import { memo } from 'react';

interface OverallProgressProps {
  goals: Goal[];
  onGoalSelect: (goal: Goal) => void;
}

function OverallProgress({ goals, onGoalSelect }: OverallProgressProps) {
  const overallProgress = useMemo(() => {
    if (goals.length === 0) return 0;
    const totalProgress = goals.reduce((sum, goal) => {
      const completedTasks = goal.tasks.filter((t) => t.completed).length;
      const progress =
        goal.tasks.length > 0
          ? Math.round((completedTasks / goal.tasks.length) * 100)
          : goal.progress || 0;
      return sum + progress;
    }, 0);
    return Math.round(totalProgress / goals.length);
  }, [goals]);

  const progressByGoal = useMemo(() => {
    return goals.map((goal) => {
      const completedTasks = goal.tasks.filter((t) => t.completed).length;
      return {
        ...goal,
        progress:
          goal.tasks.length > 0
            ? Math.round((completedTasks / goal.tasks.length) * 100)
            : goal.progress || 0,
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
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center justify-center gap-4">
          <CircularProgress
            progress={overallProgress}
            size={120}
            strokeWidth={12}
          >
            <div className="absolute flex flex-col items-center justify-center">
              <Target className="h-10 w-10 animate-pulse text-primary opacity-75" />
            </div>
          </CircularProgress>
          <div className="text-center">
            <p className="text-3xl font-bold">{overallProgress}%</p>
            <p className="text-muted-foreground">Total Progress</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
          {progressByGoal.map((goal) => (
            <div
              key={goal.id}
              className="flex flex-col items-center gap-2 text-center"
            >
              <Button variant="ghost" className="h-auto p-0 rounded-full" onClick={() => onGoalSelect(goal)}>
                <CircularProgress
                  progress={goal.progress}
                  size={80}
                  strokeWidth={8}
                >
                  <TreeGrowth progress={goal.progress} />
                </CircularProgress>
              </Button>
              <div className="w-full">
                <p className="truncate text-sm font-medium">{goal.title}</p>
                <p className="text-xs text-muted-foreground">{goal.progress}%</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
        .animate-pulse {
          animation: pulse 2.5s infinite ease-in-out;
        }
      `}</style>
    </Card>
  );
}

export default memo(OverallProgress);
