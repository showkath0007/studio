
'use client';

import AddGoalDialog from '@/components/goals/add-goal-dialog';
import GoalCard from '@/components/dashboard/goal-card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useConfetti } from '@/components/points/confetti-provider';
import { usePoints } from '@/components/points/points-provider';
import { useGoals, GoalsProvider } from '@/components/goals/goals-provider';
import type { Goal } from '@/lib/types';
import { useState, useCallback } from 'react';

function GoalsPageContent() {
  const { goals, setGoals } = useGoals();
  const [isAddGoalOpen, setIsAddGoalOpen] = useState(false);
  const { addPoints } = usePoints();
  const { toast } = useToast();
  const { triggerConfetti } = useConfetti();

  const handleGoalComplete = useCallback((goal: Goal) => {
    const points = goal.type === 'long-term' ? 100 : 10;
    addPoints(points);
    triggerConfetti();
    toast({
      title: '🎉 Goal Completed! 🎉',
      description: `You've earned ${points} points for completing "${goal.title}". Keep it up!`,
    });
  }, [addPoints, triggerConfetti, toast]);

  const handleAddGoal = (newGoal: Goal) => {
    setGoals((prevGoals) => [newGoal, ...prevGoals]);
    setIsAddGoalOpen(false);
  };

  const longTermGoals = goals.filter((g) => g.type === 'long-term');
  const dailyGoals = goals.filter((g) => g.type === 'daily');

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Your Forest of Goals
          </h1>
          <p className="text-muted-foreground">
            Nurture your ambitions and watch them grow.
          </p>
        </div>
        <AddGoalDialog
          open={isAddGoalOpen}
          onOpenChange={setIsAddGoalOpen}
          onAddGoal={handleAddGoal}
        >
          <Button>Add Goal</Button>
        </AddGoalDialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start md:gap-8">
        {/* Long-term Goals Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold font-headline">Long-term Goals</h2>
          {longTermGoals.length > 0 ? (
            <div className="space-y-4">
              {longTermGoals.map((goal) => (
                <GoalCard
                  key={goal.id}
                  goal={goal}
                  onGoalComplete={handleGoalComplete}
                />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">
              No long-term goals yet. Add one to get started!
            </p>
          )}
        </section>

        {/* Daily Goals Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold font-headline">Daily Goals</h2>
          {dailyGoals.length > 0 ? (
            <div className="space-y-4">
              {dailyGoals.map((goal) => (
                <GoalCard
                  key={goal.id}
                  goal={goal}
                  onGoalComplete={handleGoalComplete}
                />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">
              No daily goals yet. Add one to build good habits!
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

export default function GoalsPage() {
  return (
    <GoalsProvider>
      <GoalsPageContent />
    </GoalsProvider>
  );
}
