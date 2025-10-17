
'use client';

import AddGoalDialog from '@/components/goals/add-goal-dialog';
import GoalCard from '@/components/dashboard/goal-card';
import type { Goal } from '@/lib/types';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { usePoints } from '@/components/points/points-provider';
import { useToast } from '@/hooks/use-toast';
import { useConfetti } from '@/components/points/confetti-provider';

const mockGoals: Goal[] = [
  {
    id: 'g1',
    title: "Read 'Sapiens' Book",
    type: 'long-term',
    category: 'Personal Development',
    progress: 35,
    tasks: [
      { id: 't1', text: 'Part 1: The Cognitive Revolution', completed: true },
      { id: 't2', text: 'Part 2: The Agricultural Revolution', completed: true },
      {
        id: 't3',
        text: 'Part 3: The Unification of Humankind',
        completed: false,
      },
      { id: 't4', text: 'Part 4: The Scientific Revolution', completed: false },
    ],
  },
  {
    id: 'g2',
    title: 'Daily Morning Meditation',
    type: 'daily',
    category: 'Personal & Mental Wellness',
    progress: 80,
    tasks: [
      { id: 'd1', text: 'Monday: 10 mins', completed: true },
      { id: 'd2', text: 'Tuesday: 10 mins', completed: true },
      { id: 'd3', text: 'Wednesday: 10 mins', completed: true },
      { id: 'd4', text: 'Thursday: 10 mins', completed: true },
      { id: 'd5', text: 'Friday: 10 mins', completed: false },
    ],
  },
  {
    id: 'g3',
    title: 'Learn to Play Guitar',
    type: 'long-term',
    category: 'Lifestyle & Hobbies',
    progress: 15,
    tasks: [
      { id: 't5', text: 'Master C, G, D chords', completed: true },
      { id: 't6', text: 'Practice strumming patterns', completed: false },
      { id: 't7', text: 'Learn a simple song', completed: false },
    ],
  },
  {
    id: 'g6',
    title: 'Run a 5k Marathon',
    type: 'long-term',
    category: 'Health & Fitness',
    progress: 10,
    tasks: [
      { id: 'h1', text: 'Start a couch-to-5k program', completed: true },
      { id: 'h2', text: 'Run 3 times a week', completed: false },
      { id: 'h3', text: 'Incorporate strength training', completed: false },
    ],
  },
  {
    id: 'g7',
    title: 'Drink 3-4 liters of water',
    type: 'daily',
    category: 'Health & Fitness',
    progress: 100,
    tasks: [
      { id: 'w1', text: 'Drink 1L before noon', completed: true },
      { id: 'w2', text: 'Drink 1L afternoon', completed: true },
      { id: 'w3', text: 'Drink 1L evening', completed: true },
    ],
  },
];

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(mockGoals);
  const [isAddGoalOpen, setIsAddGoalOpen] = useState(false);
  const { addPoints } = usePoints();
  const { toast } = useToast();
  const { triggerConfetti } = useConfetti();

  const handleGoalComplete = (goal: Goal) => {
    const points = goal.type === 'long-term' ? 100 : 10;
    addPoints(points);
    triggerConfetti();
    toast({
      title: '🎉 Goal Completed! 🎉',
      description: `You've earned ${points} points for completing "${goal.title}". Keep it up!`,
    });
  };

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
          <Button onClick={() => setIsAddGoalOpen(true)}>Add Goal</Button>
        </AddGoalDialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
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
