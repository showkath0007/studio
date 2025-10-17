
'use client';

import AddGoalDialog from '@/components/goals/add-goal-dialog';
import GoalCard from '@/components/dashboard/goal-card';
import type { Goal } from '@/lib/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
    id: 'g4',
    title: 'Launch a Side Project',
    type: 'long-term',
    category: 'Career & Education',
    progress: 0,
    tasks: [
      { id: 'p1', text: 'Brainstorm ideas', completed: false },
      { id: 'p2', text: 'Create a business plan', completed: false },
      { id: 'p3', text: 'Develop MVP', completed: false },
      { id: 'p4', text: 'Market the project', completed: false },
    ],
  },
  {
    id: 'g5',
    title: 'Save ₹10 lakhs',
    type: 'long-term',
    category: 'Financial',
    progress: 20,
    tasks: [
      { id: 'f1', text: 'Open a high-yield savings account', completed: true },
      { id: 'f2', text: 'Set up automatic monthly transfers', completed: true },
      { id: 'f3', text: 'Track monthly progress', completed: false },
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

const longTermCategories = [
  'All',
  'Career & Education',
  'Financial',
  'Health & Fitness',
  'Personal Development',
  'Relationships & Social',
  'Lifestyle & Hobbies',
  'Spiritual & Mental Well-being',
  'Other',
];

const dailyCategories = [
  'All',
  'Health & Fitness',
  'Work & Productivity',
  'Learning & Growth',
  'Finance',
  'Personal & Mental Wellness',
  'Social & Relationships',
  'Passion & Creativity',
  'Other',
];

const GoalCategorySection = ({
  title,
  goals,
  onGoalComplete,
}: {
  title: string;
  goals: Goal[];
  onGoalComplete: (goal: Goal) => void;
}) => {
  if (goals.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold font-headline">{title}</h3>
      <div className="grid gap-4 md:grid-cols-1">
        {goals.map((goal) => (
          <GoalCard key={goal.id} goal={goal} onGoalComplete={onGoalComplete} />
        ))}
      </div>
    </div>
  );
};

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(mockGoals);
  const [longTermFilter, setLongTermFilter] = useState('All');
  const [dailyFilter, setDailyFilter] = useState('All');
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

  const filteredLongTermGoals =
    longTermFilter === 'All'
      ? longTermGoals
      : longTermGoals.filter((g) => g.category === longTermFilter);

  const filteredDailyGoals =
    dailyFilter === 'All'
      ? dailyGoals
      : dailyGoals.filter((g) => g.category === dailyFilter);

  const longTermGoalsByCategory = filteredLongTermGoals.reduce(
    (acc, goal) => {
      const category = goal.category || 'Other';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(goal);
      return acc;
    },
    {} as Record<string, Goal[]>
  );

  const dailyGoalsByCategory = filteredDailyGoals.reduce(
    (acc, goal) => {
      const category = goal.category || 'Other';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(goal);
      return acc;
    },
    {} as Record<string, Goal[]>
  );

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Your Forest of Goals
        </h1>
        <p className="text-muted-foreground">
          Nurture your ambitions and watch them grow.
        </p>
      </div>
      <div className="flex justify-end">
        <AddGoalDialog
          open={isAddGoalOpen}
          onOpenChange={setIsAddGoalOpen}
          onAddGoal={handleAddGoal}
        >
          <Button onClick={() => setIsAddGoalOpen(true)}>Add Goal</Button>
        </AddGoalDialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold font-headline">Long-term Goals</h2>
            <Select value={longTermFilter} onValueChange={setLongTermFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                {longTermCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {Object.keys(longTermGoalsByCategory).length > 0 ? (
            <div className="space-y-6">
              {Object.entries(longTermGoalsByCategory).map(
                ([category, goals]) => (
                  <GoalCategorySection
                    key={category}
                    title={category}
                    goals={goals}
                    onGoalComplete={handleGoalComplete}
                  />
                )
              )}
            </div>
          ) : (
            <p className="text-muted-foreground">
              No long-term goals in this category yet.
            </p>
          )}
        </div>

        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold font-headline">Daily Goals</h2>
            <Select value={dailyFilter} onValueChange={setDailyFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                {dailyCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {Object.keys(dailyGoalsByCategory).length > 0 ? (
            <div className="space-y-6">
              {Object.entries(dailyGoalsByCategory).map(
                ([category, goals]) => (
                  <GoalCategorySection
                    key={category}
                    title={category}
                    goals={goals}
                    onGoalComplete={handleGoalComplete}
                  />
                )
              )}
            </div>
          ) : (
            <p className="text-muted-foreground">
              No daily goals in this category yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
