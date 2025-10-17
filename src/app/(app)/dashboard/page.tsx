
'use client';

import { useState, useCallback } from 'react';
import OverallProgress from '@/components/dashboard/overall-progress';
import { RankMeter } from '@/components/points/rank-meter';
import type { Goal } from '@/lib/types';
import { useGoals } from '@/components/goals/goals-provider';
import GoalDetailDialog from '@/components/dashboard/goal-detail-dialog';
import { GoalsProvider } from '@/components/goals/goals-provider';
import { HobbiesProvider } from '@/components/hobbies/hobbies-provider';
import { StudyProvider } from '@/components/study/study-provider';

function DashboardPageContent() {
  const { goals } = useGoals();
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);

  const handleSelectGoal = (goal: Goal) => {
    setSelectedGoal(goal);
  };

  return (
    <>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            A high-level overview of your progress.
          </p>
        </div>

        <OverallProgress goals={goals} onGoalSelect={handleSelectGoal} />
        <RankMeter />
      </div>
      <GoalDetailDialog
        goal={selectedGoal}
        open={!!selectedGoal}
        onOpenChange={(isOpen) => !isOpen && setSelectedGoal(null)}
      />
    </>
  );
}

export default function DashboardPage() {
  return (
    <GoalsProvider>
      <HobbiesProvider>
        <StudyProvider>
          <DashboardPageContent />
        </StudyProvider>
      </HobbiesProvider>
    </GoalsProvider>
  );
}
