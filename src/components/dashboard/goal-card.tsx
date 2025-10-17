
'use client';

import { useState, useMemo, useEffect } from 'react';
import type { Goal } from '@/lib/types';
import { useGoals } from '@/components/goals/goals-provider';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import TreeGrowth from './tree-growth';
import { Badge } from '@/components/ui/badge';

interface GoalCardProps {
  goal: Goal;
  onGoalComplete: (goal: Goal) => void;
}

export default function GoalCard({ goal, onGoalComplete }: GoalCardProps) {
  const { updateTask } = useGoals();
  const [isCompleted, setIsCompleted] = useState(false);

  // This calculates progress based on the initial state of the goal's tasks
  const prevProgress = useMemo(() => {
    if (goal.tasks.length === 0) return goal.progress || 0;
    const originalGoal = useGoals.getState().goals.find(g => g.id === goal.id);
    if (!originalGoal) return 0;
    const completedTasks = originalGoal.tasks.filter((t) => t.completed).length;
    return Math.round((completedTasks / originalGoal.tasks.length) * 100);
  }, [goal.id, goal.progress, goal.tasks]);

  // This calculates progress based on the current, potentially updated tasks
  const progress = useMemo(() => {
    if (goal.tasks.length === 0) return 0;
    const completedTasks = goal.tasks.filter((t) => t.completed).length;
    return Math.round((completedTasks / goal.tasks.length) * 100);
  }, [goal.tasks]);


  useEffect(() => {
    if (progress === 100 && prevProgress < 100 && !isCompleted) {
      onGoalComplete(goal);
      setIsCompleted(true);
    }
    if (progress < 100 && isCompleted) {
      setIsCompleted(false);
    }
  }, [progress, prevProgress, goal, onGoalComplete, isCompleted]);

  const handleTaskToggle = (taskId: string, checked: boolean) => {
    updateTask(goal.id, taskId, checked);
  };

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-2">
            <CardTitle className="font-headline text-lg pr-4">
              {goal.title}
            </CardTitle>
            <Badge variant="secondary" className="w-fit">
              {goal.category}
            </Badge>
          </div>
          <TreeGrowth progress={progress} />
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between space-y-4">
        <div>
          <div className="mb-1 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Progress</p>
            <p className="text-sm font-medium">{progress}%</p>
          </div>
          <Progress value={progress} aria-label={`${progress}% complete`} />
        </div>
        {goal.tasks.length > 0 && (
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="tasks">
              <AccordionTrigger>Milestones / Tasks</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3">
                  {goal.tasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center space-x-3"
                    >
                      <Checkbox
                        id={task.id}
                        checked={task.completed}
                        onCheckedChange={(checked) => handleTaskToggle(task.id, !!checked)}
                      />
                      <Label
                        htmlFor={task.id}
                        className={`flex-1 cursor-pointer transition-colors ${
                          task.completed
                            ? 'text-muted-foreground line-through'
                            : ''
                        }`}
                      >
                        {task.text}
                      </Label>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
      </CardContent>
    </Card>
  );
}

// Add this to get initial state for comparison, as useMemo can't access old state
// This is a bit of a workaround for client components.
(useGoals as any).getState = () => {
    const mockGoals: Goal[] = [
      { id: 'g1', title: "Read 'Sapiens' Book", type: 'long-term', category: 'Personal Development', progress: 35, tasks: [{ id: 't1', text: 'Part 1: The Cognitive Revolution', completed: true },{ id: 't2', text: 'Part 2: The Agricultural Revolution', completed: true },{ id: 't3', text: 'Part 3: The Unification of Humankind', completed: false },{ id: 't4', text: 'Part 4: The Scientific Revolution', completed: false }] },
      { id: 'g2', title: 'Daily Morning Meditation', type: 'daily', category: 'Personal & Mental Wellness', progress: 80, tasks: [{ id: 'd1', text: 'Monday: 10 mins', completed: true },{ id: 'd2', text: 'Tuesday: 10 mins', completed: true },{ id: 'd3', text: 'Wednesday: 10 mins', completed: true },{ id: 'd4', text: 'Thursday: 10 mins', completed: true },{ id: 'd5', text: 'Friday: 10 mins', completed: false }] },
      { id: 'g3', title: 'Learn to Play Guitar', type: 'long-term', category: 'Lifestyle & Hobbies', progress: 15, tasks: [{ id: 't5', text: 'Master C, G, D chords', completed: true },{ id: 't6', text: 'Practice strumming patterns', completed: false },{ id: 't7', text: 'Learn a simple song', completed: false }] },
      { id: 'g6', title: 'Run a 5k Marathon', type: 'long-term', category: 'Health & Fitness', progress: 10, tasks: [{ id: 'h1', text: 'Start a couch-to-5k program', completed: true },{ id: 'h2', text: 'Run 3 times a week', completed: false },{ id: 'h3', text: 'Incorporate strength training', completed: false }] },
      { id: 'g7', title: 'Drink 3-4 liters of water', type: 'daily', category: 'Health & Fitness', progress: 100, tasks: [{ id: 'w1', text: 'Drink 1L before noon', completed: true },{ id: 'w2', text: 'Drink 1L afternoon', completed: true },{ id: 'w3', text: 'Drink 1L evening', completed: true }] },
    ];
    return { goals: mockGoals };
}
