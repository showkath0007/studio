'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Sprout, Guitar } from 'lucide-react';
import type { Hobby } from '@/lib/types';
import { Plus } from 'lucide-react';

const initialHobbies: Hobby[] = [
  { id: 'h1', name: 'Reading', icon: BookOpen, description: 'Expand your mind, one page at a time.', log: [60, 30, 45], weeklyGoal: 5 },
  { id: 'h2', name: 'Gardening', icon: Sprout, description: 'Cultivate your own green space.', log: [45, 60], weeklyGoal: 3 },
  { id: 'h3', name: 'Playing Guitar', icon: Guitar, description: 'Strum your way to new melodies.', log: [20, 20, 30], weeklyGoal: 4 },
];

function HobbyCard({ hobby }: { hobby: Hobby }) {
  const [log, setLog] = useState(hobby.log);
  const [minutes, setMinutes] = useState('');
  const [hours, setHours] = useState('');

  const totalMinutes = log.reduce((a, b) => a + b, 0);
  const progress = Math.min(
    100,
    (totalMinutes / (hobby.weeklyGoal * 60)) * 100
  );

  const handleLogTime = (e: React.FormEvent) => {
    e.preventDefault();
    const newMinutes = (parseInt(hours) || 0) * 60 + (parseInt(minutes) || 0);
    if (newMinutes > 0) {
      setLog([...log, newMinutes]);
      setMinutes('');
      setHours('');
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <hobby.icon className="h-8 w-8 text-primary" />
          <div>
            <CardTitle className="font-headline">{hobby.name}</CardTitle>
            <CardDescription>{hobby.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="mb-1 flex justify-between text-sm">
            <span className="text-muted-foreground">Weekly Goal</span>
            <span className="font-medium">
              {Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m /{' '}
              {hobby.weeklyGoal}h
            </span>
          </div>
          <Progress value={progress} />
        </div>
        <form onSubmit={handleLogTime} className="flex gap-2">
          <Input
            type="number"
            placeholder="Hours"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className="w-24"
            aria-label={`Log hours for ${hobby.name}`}
          />
          <Input
            type="number"
            placeholder="Mins"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            className="w-24"
            aria-label={`Log minutes for ${hobby.name}`}
          />
          <Button type="submit" size="icon" aria-label="Log Time">
            <Plus className="h-4 w-4" />
          </Button>
        </form>
        <div>
          <h4 className="font-semibold text-sm">Recommendation</h4>
          <p className="text-sm text-muted-foreground">
            Try dedicating 15 minutes every morning to this hobby for consistent progress.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function HobbiesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Hobby Hub</h1>
        <p className="text-muted-foreground">
          Track your passions and make time for what you love.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {initialHobbies.map((hobby) => (
          <HobbyCard key={hobby.id} hobby={hobby} />
        ))}
      </div>
    </div>
  );
}
