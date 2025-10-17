
export type Task = {
  id: string;
  text: string;
  completed: boolean;
  dueDate?: Date;
};

export type Goal = {
  id: string;
  title: string;
  type: 'daily' | 'long-term';
  category: string;
  progress: number;
  tasks: Task[];
  dueDate?: Date;
  startTime?: string;
  endTime?: string;
};

export type Hobby = {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
  category: string;
  log: number[];
  weeklyGoal: number;
};

export type Expense = {
  id: string;
  description: string;
  amount: number;
  category:
    | 'Groceries'
    | 'Utilities'
    | 'Entertainment'
    | 'Transport'
    | 'Other';
  date: string;
};

export type StudyTopic = {
  id: string;
  name: string;
  description: string;
  category: string;
  log: number[]; // in minutes
  weeklyGoal: number; // in hours
};
