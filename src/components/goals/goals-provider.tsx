
'use client';

import type { Goal, Task } from '@/lib/types';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { isToday, isPast } from 'date-fns';
import { showNotification } from '@/lib/notifications';

const mockGoals: Goal[] = [];


interface GoalsContextType {
  goals: Goal[];
  setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
  updateTask: (goalId: string, taskId: string, completed: boolean) => void;
}

const GoalsContext = createContext<GoalsContextType | undefined>(undefined);

export const GoalsProvider = ({ children }: { children: ReactNode }) => {
  const [goals, setGoals] = useState<Goal[]>(mockGoals);

  useEffect(() => {
    // Check for due tasks on initial load
    goals.forEach(goal => {
      goal.tasks.forEach(task => {
        if (task.dueDate && !task.completed) {
          const dueDate = new Date(task.dueDate);
          if (isToday(dueDate)) {
            showNotification('Task Due Today!', `Your task "${task.text}" is due today.`);
          } else if (isPast(dueDate)) {
            showNotification('Task Overdue!', `Your task "${task.text}" is overdue.`);
          }
        }
      });
    });
  }, [goals]);


  const updateTask = (goalId: string, taskId: string, completed: boolean) => {
    setGoals(prevGoals =>
      prevGoals.map(goal => {
        if (goal.id === goalId) {
          const updatedTasks = goal.tasks.map(task =>
            task.id === taskId ? { ...task, completed } : task
          );

          const completedTasks = updatedTasks.filter(t => t.completed).length;
          const newProgress =
            updatedTasks.length > 0
              ? Math.round((completedTasks / updatedTasks.length) * 100)
              : 0;

          return {
            ...goal,
            tasks: updatedTasks,
            progress: newProgress,
          };
        }
        return goal;
      })
    );
  };

  return (
    <GoalsContext.Provider value={{ goals, setGoals, updateTask }}>
      {children}
    </GoalsContext.Provider>
  );
};

export const useGoals = () => {
  const context = useContext(GoalsContext);
  if (context === undefined) {
    throw new Error('useGoals must be used within a GoalsProvider');
  }
  return context;
};
