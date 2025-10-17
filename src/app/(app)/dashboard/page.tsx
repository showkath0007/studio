
import OverallProgress from '@/components/dashboard/overall-progress';
import { RankMeter } from '@/components/points/rank-meter';
import type { Goal } from '@/lib/types';

// The mockGoals data is now primarily used for the OverallProgress component on the dashboard.
const mockGoals: Goal[] = [
  {
    id: 'g1',
    title: "Read 'Sapiens' Book",
    type: 'long-term',
    progress: 35,
    category: 'Personal Development',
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
    progress: 80,
    category: 'Personal & Mental Wellness',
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
    progress: 15,
    category: 'Lifestyle & Hobbies',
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
    progress: 0,
    category: 'Career & Education',
    tasks: [
      { id: 'p1', text: 'Brainstorm ideas', completed: false },
      { id: 'p2', text: 'Create a business plan', completed: false },
      { id: 'p3', text: 'Develop MVP', completed: false },
      { id: 'p4', text: 'Market the project', completed: false },
    ],
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          A high-level overview of your progress.
        </p>
      </div>

      <OverallProgress goals={mockGoals} />
      <RankMeter />
    </div>
  );
}
