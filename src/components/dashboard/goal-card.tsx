
'use client';

import { useState, useMemo, useEffect, useCallback, memo } from 'react';
import type { Goal, Task } from '@/lib/types';
import { useGoals } from '@/components/goals/goals-provider';
import {
  Card,
  CardContent,
  CardFooter,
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
import { useToast } from '@/hooks/use-toast';
import { showNotification } from '@/lib/notifications';
import { formatDistanceToNow, isToday, isPast } from 'date-fns';
import { CalendarIcon, ClockIcon } from 'lucide-react';

interface GoalCardProps {
  goal: Goal;
  onGoalComplete: (goal: Goal) => void;
}

const TaskItem = ({ task, onTaskToggle }: { task: Task, onTaskToggle: (taskId: string, checked: boolean) => void }) => {
  const dueDateText = useMemo(() => {
    if (!task.dueDate) return '';
    const date = new Date(task.dueDate);
    if (isToday(date)) return 'Due today';
    if (isPast(date)) return 'Overdue';
    return `Due in ${formatDistanceToNow(date)}`;
  }, [task.dueDate]);

  return (
    <div className="flex items-center space-x-3">
      <Checkbox
        id={task.id}
        checked={task.completed}
        onCheckedChange={(checked) => onTaskToggle(task.id, !!checked)}
      />
      <Label
        htmlFor={task.id}
        className={`flex-1 cursor-pointer transition-colors ${
          task.completed ? 'text-muted-foreground line-through' : ''
        }`}
      >
        {task.text}
      </Label>
      {task.dueDate && !task.completed && (
        <Badge
          variant={isPast(new Date(task.dueDate)) ? 'destructive' : 'secondary'}
          className="flex items-center gap-1"
        >
          <CalendarIcon className="h-3 w-3" />
          {dueDateText}
        </Badge>
      )}
    </div>
  );
};


function GoalCard({ goal, onGoalComplete }: GoalCardProps) {
  const { updateTask } = useGoals();
  const [wasCompleted, setWasCompleted] = useState(goal.progress === 100);
  const { toast } = useToast();

  const progress = useMemo(() => {
    if (!goal) return 0;
    if (goal.tasks.length === 0) {
      return goal.progress || 0;
    }
    const completedTasks = goal.tasks.filter((t) => t.completed).length;
    return Math.round((completedTasks / goal.tasks.length) * 100);
  }, [goal]);


  const handleTaskToggle = useCallback((taskId: string, checked: boolean) => {
    updateTask(goal.id, taskId, checked);
    if (checked) {
      const title = 'Great job!';
      const description = 'One step closer to your goal. Keep it up!';
      toast({
        title,
        description,
      });
      showNotification(title, description);
    } else {
      const title = "It's okay!";
      const description = 'Every step counts, even the ones you re-take. You can do it!';
      toast({
        title,
        description,
      });
      showNotification(title, description);
    }
  }, [goal.id, updateTask, toast]);

  useEffect(() => {
    const isCompleted = progress === 100;
    if (isCompleted && !wasCompleted) {
      onGoalComplete(goal);
      setWasCompleted(true);
    } else if (!isCompleted && wasCompleted) {
      setWasCompleted(false);
    }
  }, [progress, wasCompleted, goal, onGoalComplete]);


  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <CardTitle className="font-headline text-lg pr-4">
              {goal.title}
            </CardTitle>
            <div className="flex gap-2 flex-wrap">
              <Badge variant="secondary" className="w-fit">
                {goal.category}
              </Badge>
              {goal.type === 'daily' && goal.startTime && goal.endTime && (
                <Badge variant="outline" className="flex items-center gap-1">
                  <ClockIcon className="h-3 w-3" />
                  {goal.startTime} - {goal.endTime}
                </Badge>
              )}
            </div>
          </div>
          <div className="transition-transform duration-500 hover:scale-110 flex-shrink-0">
            <TreeGrowth progress={progress} />
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <div>
          <div className="mb-1 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Progress</p>
            <p className="text-sm font-medium">{progress}%</p>
          </div>
          <Progress value={progress} aria-label={`${progress}% complete`} />
        </div>
        
      </CardContent>
       {goal.tasks.length > 0 && (
        <CardFooter className="p-0">
          <Accordion type="single" collapsible className="w-full px-6 pb-4">
            <AccordionItem value="tasks" className="border-b-0">
              <AccordionTrigger>Milestones / Tasks</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3">
                  {goal.tasks.map((task) => (
                    <TaskItem key={task.id} task={task} onTaskToggle={handleTaskToggle} />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardFooter>
      )}
    </Card>
  );
}

export default memo(GoalCard);
