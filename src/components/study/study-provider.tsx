
'use client';

import type { StudyTopic } from '@/lib/types';
import { createContext, useContext, useState, ReactNode } from 'react';

const initialStudyTopics: StudyTopic[] = [
  { id: 's1', name: 'Quantum Physics', description: 'Exploring the weird world of particles.', category: 'Science', log: [60, 45], weeklyGoal: 4 },
  { id: 's2', name: 'Next.js 14', description: 'Deep dive into App Router and Server Components.', category: 'Programming', log: [90, 120, 30], weeklyGoal: 8 },
];

interface StudyContextType {
  studyTopics: StudyTopic[];
  addStudyTopic: (topic: Omit<StudyTopic, 'id' | 'log'>) => void;
  updateStudyLog: (topicId: string, minutes: number) => void;
}

const StudyContext = createContext<StudyContextType | undefined>(undefined);

export const StudyProvider = ({ children }: { children: ReactNode }) => {
  const [studyTopics, setStudyTopics] = useState<StudyTopic[]>(initialStudyTopics);

  const addStudyTopic = (newTopicData: Omit<StudyTopic, 'id' | 'log'>) => {
    const newTopic: StudyTopic = {
      id: `s${Date.now()}`,
      ...newTopicData,
      log: [],
    };
    setStudyTopics(prevTopics => [newTopic, ...prevTopics]);
  };

  const updateStudyLog = (topicId: string, minutes: number) => {
    setStudyTopics(prevTopics => 
      prevTopics.map(topic => 
        topic.id === topicId 
          ? { ...topic, log: [...topic.log, minutes] }
          : topic
      )
    );
  };

  return (
    <StudyContext.Provider value={{ studyTopics, addStudyTopic, updateStudyLog }}>
      {children}
    </StudyContext.Provider>
  );
};

export const useStudy = () => {
  const context = useContext(StudyContext);
  if (context === undefined) {
    throw new Error('useStudy must be used within a StudyProvider');
  }
  return context;
};
