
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
import { Plus } from 'lucide-react';
import type { Hobby } from '@/lib/types';
import { useHobbies, HobbiesProvider } from '@/components/hobbies/hobbies-provider';
import AddHobbyDialog from '@/components/hobbies/add-hobby-dialog';
import { Badge } from '@/components/ui/badge';
import AiHobbySuggester from '@/components/hobbies/ai-hobby-suggester';

function HobbyCard({ hobby }: { hobby: Hobby }) {
  const { updateHobbyLog } = useHobbies();
  const [minutes, setMinutes] = useState('');
  const [hours, setHours] = useState('');

  const totalMinutes = hobby.log.reduce((a, b) => a + b, 0);
  const progress = Math.min(
    100,
    (totalMinutes / (hobby.weeklyGoal * 60)) * 100
  );

  const handleLogTime = (e: React.FormEvent) => {
    e.preventDefault();
    const newMinutes = (parseInt(hours) || 0) * 60 + (parseInt(minutes) || 0);
    if (newMinutes > 0) {
      updateHobbyLog(hobby.id, newMinutes);
      setMinutes('');
      setHours('');
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <hobby.icon className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="font-headline">{hobby.name}</CardTitle>
              <CardDescription>{hobby.description}</CardDescription>
            </div>
          </div>
          <Badge variant="secondary" className="w-fit">
            {hobby.category}
          </Badge>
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
      </CardContent>
    </Card>
  );
}

function HobbiesPageContent() {
  const { hobbies, addHobby } = useHobbies();
  const [isAddHobbyOpen, setIsAddHobbyOpen] = useState(false);

  const handleAddHobby = (newHobby: Omit<Hobby, 'icon' | 'id' | 'log'>) => {
    addHobby(newHobby);
    setIsAddHobbyOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">Hobby Hub</h1>
          <p className="text-muted-foreground">
            Track your passions and make time for what you love.
          </p>
        </div>
        <AddHobbyDialog
          open={isAddHobbyOpen}
          onOpenChange={setIsAddHobbyOpen}
          onAddHobby={handleAddHobby}
        >
          <Button>Add Hobby</Button>
        </AddHobbyDialog>
      </div>

      <AiHobbySuggester onAddHobby={handleAddHobby} />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {hobbies.map((hobby) => (
          <HobbyCard key={hobby.id} hobby={hobby} />
        ))}
      </div>
    </div>
  );
}

export default function HobbiesPage() {
  return (
    <HobbiesProvider>
      <HobbiesPageContent />
    </HobbiesProvider>
  );
}
