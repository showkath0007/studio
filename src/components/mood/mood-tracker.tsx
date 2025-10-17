
'use client';

import { useMemo } from 'react';
import { useGoals } from '@/components/goals/goals-provider';
import { useHobbies } from '@/components/hobbies/hobbies-provider';
import { useStudy } from '@/components/study/study-provider';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const moodEmojis = ['😞', '😕', '😐', '🙂', '😊', '😁', '🤩'];
const moodTooltips = [
  "Don't worry, a single step is all it takes to start!",
  'A little progress goes a long way. Keep going!',
  "You're on your way. Stay consistent!",
  'Good job! You\'re making steady progress.',
  "You're doing great! Keep up the momentum.",
  "Excellent work! You're crushing your goals.",
  "You're on fire! Absolutely unstoppable!",
];

export function MoodTracker() {
  const { goals } = useGoals();
  const { hobbies } = useHobbies();
  const { studyTopics } = useStudy();

  const overallProgress = useMemo(() => {
    // Calculate goal progress
    let goalProgress = 0;
    if (goals.length > 0) {
      const totalGoalProgress = goals.reduce((sum, goal) => {
        if (goal.tasks.length === 0) {
          return sum + (goal.progress === 100 ? 100 : (goal.progress || 0));
        }
        const completedTasks = goal.tasks.filter((t) => t.completed).length;
        return sum + Math.round((completedTasks / goal.tasks.length) * 100);
      }, 0);
      goalProgress = totalGoalProgress / goals.length;
    }

    // Calculate hobby progress
    let hobbyProgress = 0;
    if (hobbies.length > 0) {
      const totalMinutesLogged = hobbies.reduce(
        (sum, hobby) => sum + hobby.log.reduce((a, b) => a + b, 0),
        0
      );
      const totalMinutesGoal = hobbies.reduce(
        (sum, hobby) => sum + hobby.weeklyGoal * 60,
        0
      );
      hobbyProgress =
        totalMinutesGoal > 0
          ? Math.min(100, (totalMinutesLogged / totalMinutesGoal) * 100)
          : 0;
    }

    // Calculate study progress
    let studyProgress = 0;
    if (studyTopics.length > 0) {
      const totalMinutesLogged = studyTopics.reduce(
        (sum, topic) => sum + topic.log.reduce((a, b) => a + b, 0),
        0
      );
      const totalMinutesGoal = studyTopics.reduce(
        (sum, topic) => sum + topic.weeklyGoal * 60,
        0
      );
      studyProgress =
        totalMinutesGoal > 0
          ? Math.min(100, (totalMinutesLogged / totalMinutesGoal) * 100)
          : 0;
    }

    // Average all progresses
    const validProgresses = [];
    if (goals.length > 0) validProgresses.push(goalProgress);
    if (hobbies.length > 0) validProgresses.push(hobbyProgress);
    if (studyTopics.length > 0) validProgresses.push(studyProgress);

    if (validProgresses.length === 0) return 0;
    
    const totalAverage = validProgresses.reduce((sum, p) => sum + p, 0) / validProgresses.length;
    return totalAverage;
  }, [goals, hobbies, studyTopics]);
  
  const roundedProgress = Math.round(overallProgress);

  const moodIndex = Math.floor((roundedProgress / 100) * (moodEmojis.length - 1));
  const emoji = roundedProgress === 100 ? '🤩' : moodEmojis[moodIndex] || '😐';
  const tooltipText = roundedProgress === 100 ? moodTooltips[moodEmojis.length - 1] : moodTooltips[moodIndex] || 'Keep it up!';

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-card text-2xl transition-transform duration-200 hover:scale-110">
            {emoji}
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>{tooltipText}</p>
          <p className="text-xs text-muted-foreground">Overall Progress: {roundedProgress}%</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
