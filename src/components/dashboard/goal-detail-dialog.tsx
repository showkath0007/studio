
'use client';

import { useMemo, useCallback, useEffect, useState } from 'react';
import type { Goal, Task } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import TreeGrowth from './tree-growth';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { useGoals } from '../goals/goals-provider';
import { Button } from '../ui/button';
import { useToast } from '@/hooks/use-toast';
import { useConfetti } from '../points/confetti-provider';
import { usePoints } from '../points/points-provider';
import { showNotification } from '@/lib/notifications';
import { formatDistanceToNow, isToday, isPast } from 'date-fns';
import { CalendarIcon } from 'lucide-react';

interface GoalDetailDialogProps {
  goal: Goal | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const TaskDetailItem = ({ task, onTaskToggle }: { task: Task, onTaskToggle: (taskId: string, checked: boolean) => void }) => {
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
        id={`detail-${task.id}`}
        checked={task.completed}
        onCheckedChange={(checked) =>
          onTaskToggle(task.id, !!checked)
        }
      />
      <Label
        htmlFor={`detail-${task.id}`}
        className={`flex-1 cursor-pointer transition-colors ${
          task.completed
            ? 'text-muted-foreground line-through'
            : ''
        }`}
      >
        {task.text}
      </Label>
      {task.dueDate && !task.completed && (
        <Badge
          variant={isPast(new Date(task.dueDate)) ? 'destructive' : 'secondary'}
          className="flex items-center gap-1 text-xs"
        >
          <CalendarIcon className="h-3 w-3" />
          {dueDateText}
        </Badge>
      )}
    </div>
  );
};


export default function GoalDetailDialog({
  goal: initialGoal,
  open,
  onOpenChange,
}: GoalDetailDialogProps) {
  const { updateTask } = useGoals();
  const { toast } = useToast();
  const { triggerConfetti } = useConfetti();
  const { addPoints } = usePoints();
  const [goal, setGoal] = useState<Goal | null>(initialGoal);

  useEffect(() => {
    setGoal(initialGoal);
  }, [initialGoal]);

  const [wasCompleted, setWasCompleted] = useState(initialGoal?.progress === 100);

  const progress = useMemo(() => {
    if (!goal) return 0;
    if (goal.tasks.length === 0) return goal.progress || 0;
    const completedTasks = goal.tasks.filter((t) => t.completed).length;
    return Math.round((completedTasks / goal.tasks.length) * 100);
  }, [goal]);

  useEffect(() => {
    if (!goal) return;
    const isCompleted = progress === 100;
    if (isCompleted && !wasCompleted) {
      const points = goal.type === 'long-term' ? 100 : 10;
      addPoints(points);
      triggerConfetti();
      toast({
        title: '🎉 Goal Completed! 🎉',
        description: `You've earned ${points} points for completing "${goal.title}". Keep it up!`,
      });
      setWasCompleted(true);
    } else if (!isCompleted && wasCompleted) {
      setWasCompleted(false);
    }
  }, [progress, wasCompleted, goal, addPoints, triggerConfetti, toast]);
  
  const handleTaskToggle = (taskId: string, checked: boolean) => {
    if (!goal) return;
    
    updateTask(goal.id, taskId, checked);

    // Update local state to reflect the change immediately
    const updatedTasks = goal.tasks.map(t => 
      t.id === taskId ? { ...t, completed: checked } : t
    );
    const updatedGoal = { ...goal, tasks: updatedTasks };
    
    const completedTasks = updatedTasks.filter(t => t.completed).length;
    updatedGoal.progress = updatedTasks.length > 0 ? Math.round((completedTasks / updatedTasks.length) * 100) : updatedGoal.progress;
    
    setGoal(updatedGoal);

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
  };

  const handleCompleteGoal = useCallback(() => {
    if (!goal) return;

    goal.tasks.forEach(task => {
      if (!task.completed) {
        updateTask(goal.id, task.id, true);
      }
    });

    onOpenChange(false);
  }, [goal, updateTask, onOpenChange]);

  if (!goal) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-2">
              <DialogTitle className="font-headline text-2xl pr-4">
                {goal.title}
              </DialogTitle>
              <DialogDescription>
                <Badge variant="secondary" className="w-fit">
                  {goal.category}
                </Badge>
              </DialogDescription>
            </div>
            <TreeGrowth progress={progress} />
          </div>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Progress</p>
              <p className="text-sm font-medium">{progress}%</p>
            </div>
            <Progress value={progress} aria-label={`${progress}% complete`} />
          </div>

          {goal.tasks.length > 0 && (
            <div>
              <h4 className="font-medium mb-2">Milestones / Tasks</h4>
              <div className="space-y-3 rounded-md border p-4">
                {goal.tasks.map((task) => (
                  <TaskDetailItem key={task.id} task={task} onTaskToggle={handleTaskToggle} />
                ))}
              </div>
            </div>
          )}
        </div>
        <DialogFooter>
          {progress < 100 && (
            <Button onClick={handleCompleteGoal}>Complete Goal</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
