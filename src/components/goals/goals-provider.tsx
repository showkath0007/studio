
'use client';

import type { Goal, Task } from '@/lib/types';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { isToday, isPast } from 'date-fns';
import { showNotification } from '@/lib/notifications';

const mockGoals: Goal[] = [
  {
    id: 'g1',
    title: "Read 'Sapiens' Book",
    type: 'long-term',
    category: 'Personal Development',
    progress: 50,
    dueDate: new Date(new Date().setDate(new Date().getDate() + 30)),
    tasks: [
      { id: 't1', text: 'Part 1: The Cognitive Revolution', completed: true },
      { id: 't2', text: 'Part 2: The Agricultural Revolution', completed: true, dueDate: new Date() },
      {
        id: 't3',
        text: 'Part 3: The Unification of Humankind',
        completed: false,
        dueDate: new Date(new Date().setDate(new Date().getDate() + 7)),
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
    progress: 33,
    tasks: [
      { id: 't5', text: 'Master C, G, D chords', completed: true },
      { id: 't6', text: 'Practice strumming patterns', completed: false, dueDate: new Date(new Date().setDate(new Date().getDate() - 2)) },
      { id: 't7', text: 'Learn a simple song', completed: false },
    ],
  },
  {
    id: 'g6',
    title: 'Run a 5k Marathon',
    type: 'long-term',
    category: 'Health & Fitness',
    progress: 33,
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
