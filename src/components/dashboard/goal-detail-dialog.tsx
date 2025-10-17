
'use client';

import { useMemo } from 'react';
import type { Goal } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import TreeGrowth from './tree-growth';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { useGoals } from '../goals/goals-provider';

interface GoalDetailDialogProps {
  goal: Goal | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function GoalDetailDialog({
  goal,
  open,
  onOpenChange,
}: GoalDetailDialogProps) {
  const { updateTask } = useGoals();

  const progress = useMemo(() => {
    if (!goal || goal.tasks.length === 0) return 0;
    const completedTasks = goal.tasks.filter((t) => t.completed).length;
    return Math.round((completedTasks / goal.tasks.length) * 100);
  }, [goal]);

  if (!goal) return null;

  const handleTaskToggle = (taskId: string, checked: boolean) => {
    updateTask(goal.id, taskId, checked);
  };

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
                  <div key={task.id} className="flex items-center space-x-3">
                    <Checkbox
                      id={`detail-${task.id}`}
                      checked={task.completed}
                      onCheckedChange={(checked) =>
                        handleTaskToggle(task.id, !!checked)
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
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
