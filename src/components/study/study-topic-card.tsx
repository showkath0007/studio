
'use client';
import { useState, useEffect, useCallback, memo, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { BookOpen, Play, Pause, Square, Timer } from 'lucide-react';
import type { StudyTopic } from '@/lib/types';
import { useStudy } from './study-provider';
import { Badge } from '../ui/badge';
import { useToast } from '@/hooks/use-toast';

function formatTime(seconds: number) {
  const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
  const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function StudyTopicCard({ topic }: { topic: StudyTopic }) {
  const { updateStudyLog } = useStudy();
  const { toast } = useToast();

  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const totalMinutesStudied = useMemo(() => topic.log.reduce((acc, time) => acc + time, 0), [topic.log]);
  const progress = useMemo(() => Math.min(100, (totalMinutesStudied / (topic.weeklyGoal * 60)) * 100), [totalMinutesStudied, topic.weeklyGoal]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning) {
      interval = setInterval(() => {
        setElapsedTime(prevTime => prevTime + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  const handleStartPause = useCallback(() => {
    setIsRunning(prev => !prev);
  }, []);

  const handleStopAndLog = useCallback(() => {
    if (elapsedTime > 0) {
      const minutesToLog = Math.floor(elapsedTime / 60);
      if (minutesToLog > 0) {
        updateStudyLog(topic.id, minutesToLog);
        toast({
          title: "Study Session Logged!",
          description: `You logged ${minutesToLog} minute(s) for "${topic.name}". Great job!`
        });
      }
    }
    setIsRunning(false);
    setElapsedTime(0);
  }, [elapsedTime, topic.id, topic.name, toast, updateStudyLog]);

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-primary flex-shrink-0" />
            <div>
              <CardTitle className="font-headline">{topic.name}</CardTitle>
              <CardDescription>{topic.description}</CardDescription>
            </div>
          </div>
          <Badge variant="secondary" className="whitespace-nowrap">
            {topic.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <div>
          <div className="mb-1 flex justify-between text-sm">
            <span className="text-muted-foreground">Weekly Goal</span>
            <span className="font-medium">
              {Math.floor(totalMinutesStudied / 60)}h {totalMinutesStudied % 60}m / {topic.weeklyGoal}h
            </span>
          </div>
          <Progress value={progress} />
        </div>
        <div className="rounded-lg border bg-muted p-4 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 text-xl font-mono text-foreground">
                <Timer className="h-6 w-6"/>
                <span>{formatTime(elapsedTime)}</span>
            </div>
            <div className="flex gap-2">
                <Button size="icon" onClick={handleStartPause} aria-label={isRunning ? "Pause timer" : "Start timer"}>
                    {isRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </Button>
                <Button size="icon" variant="destructive" onClick={handleStopAndLog} disabled={elapsedTime === 0 && !isRunning} aria-label="Stop and log time">
                    <Square className="h-5 w-5" />
                </Button>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default memo(StudyTopicCard);
