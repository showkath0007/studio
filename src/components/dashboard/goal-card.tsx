
'use client';

import { useState, useMemo, useEffect } from 'react';
import type { Goal } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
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
  const [tasks, setTasks] = useState(goal.tasks);
  const [isCompleted, setIsCompleted] = useState(false);

  const prevProgress = useMemo(() => {
    if (tasks.length === 0) return goal.progress || 0;
    const completedTasks = goal.tasks.filter((t) => t.completed).length;
    return Math.round((completedTasks / tasks.length) * 100);
  }, [goal.tasks, tasks.length, goal.progress]);

  const progress = useMemo(() => {
    if (tasks.length === 0) return 0;
    const completedTasks = tasks.filter((t) => t.completed).length;
    return Math.round((completedTasks / tasks.length) * 100);
  }, [tasks]);

  useEffect(() => {
    if (progress === 100 && prevProgress < 100 && !isCompleted) {
      onGoalComplete(goal);
      setIsCompleted(true); // Prevents firing multiple times
    }
    if (progress < 100 && isCompleted) {
      setIsCompleted(false);
    }
  }, [progress, prevProgress, goal, onGoalComplete, isCompleted]);

  const handleTaskToggle = (taskId: string) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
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
        {tasks.length > 0 && (
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="tasks">
              <AccordionTrigger>Milestones / Tasks</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center space-x-3"
                    >
                      <Checkbox
                        id={task.id}
                        checked={task.completed}
                        onCheckedChange={() => handleTaskToggle(task.id)}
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
