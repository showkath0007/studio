import GoalCard from '@/components/dashboard/goal-card';
import type { Goal } from '@/lib/types';
import OverallProgress from '@/components/dashboard/overall-progress';

const mockGoals: Goal[] = [
  {
    id: 'g1',
    title: "Read 'Sapiens' Book",
    type: 'long-term',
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
    progress: 0,
    tasks: [
      { id: 'p1', text: 'Brainstorm ideas', completed: false },
      { id: 'p2', text: 'Create a business plan', completed: false },
      { id: 'p3', text: 'Develop MVP', completed: false },
      { id: 'p4', text: 'Market the project', completed: false },
    ],
  },
];

export default function DashboardPage() {
  const dailyGoals = mockGoals.filter((g) => g.type === 'daily');
  const longTermGoals = mockGoals.filter((g) => g.type === 'long-term');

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

      <OverallProgress goals={mockGoals} />

      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-headline">Long-term Goals</h2>
        {longTermGoals.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {longTermGoals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No long-term goals yet.</p>
        )}
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-headline">Daily Goals</h2>
        {dailyGoals.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {dailyGoals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No daily goals yet.</p>
        )}
      </div>
    </div>
  );
}
