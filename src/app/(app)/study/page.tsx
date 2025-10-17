
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useStudy, StudyProvider } from '@/components/study/study-provider';
import AddStudyTopicDialog from '@/components/study/add-study-topic-dialog';
import StudyTopicCard from '@/components/study/study-topic-card';
import type { StudyTopic } from '@/lib/types';

function StudyPageContent() {
  const { studyTopics, addStudyTopic } = useStudy();
  const [isAddTopicOpen, setIsAddTopicOpen] = useState(false);

  const handleAddTopic = (newTopic: Omit<StudyTopic, 'id' | 'log'>) => {
    addStudyTopic(newTopic);
    setIsAddTopicOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">Study Hub</h1>
          <p className="text-muted-foreground">
            Focus your mind and track your learning journey.
          </p>
        </div>
        <AddStudyTopicDialog
          open={isAddTopicOpen}
          onOpenChange={setIsAddTopicOpen}
          onAddTopic={handleAddTopic}
        >
          <Button>Add Study Topic</Button>
        </AddStudyTopicDialog>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {studyTopics.map((topic) => (
          <StudyTopicCard key={topic.id} topic={topic} />
        ))}
      </div>
    </div>
  );
}

export default function StudyPage() {
  return (
    <StudyProvider>
      <StudyPageContent />
    </StudyProvider>
  );
}
