
'use client';

import type { Hobby } from '@/lib/types';
import { BookOpen, Sprout, Guitar, Dumbbell, Code, Palette, Gamepad } from 'lucide-react';
import { createContext, useContext, useState, ReactNode } from 'react';

const hobbyIcons: { [key: string]: React.ElementType } = {
  Reading: BookOpen,
  Gardening: Sprout,
  'Playing Guitar': Guitar,
  'Health & Fitness': Dumbbell,
  Learning: Code,
  Creative: Palette,
  Gaming: Gamepad,
  default: Palette,
};

const initialHobbies: Hobby[] = [];

interface HobbiesContextType {
  hobbies: Hobby[];
  updateHobbyLog: (hobbyId: string, minutes: number) => void;
  addHobby: (hobby: Omit<Hobby, 'id' | 'icon' | 'log'>) => void;
}

const HobbiesContext = createContext<HobbiesContextType | undefined>(undefined);

export const HobbiesProvider = ({ children }: { children: ReactNode }) => {
  const [hobbies, setHobbies] = useState<Hobby[]>(initialHobbies);

  const updateHobbyLog = (hobbyId: string, minutes: number) => {
    setHobbies(prevHobbies => 
      prevHobbies.map(hobby => 
        hobby.id === hobbyId 
          ? { ...hobby, log: [...hobby.log, minutes] }
          : hobby
      )
    );
  };

  const addHobby = (newHobbyData: Omit<Hobby, 'id' | 'icon' | 'log'>) => {
    const newHobby: Hobby = {
      id: `h${Date.now()}`,
      ...newHobbyData,
      icon: hobbyIcons[newHobbyData.name] || hobbyIcons[newHobbyData.category] || hobbyIcons.default,
      log: [],
    };
    setHobbies(prevHobbies => [newHobby, ...prevHobbies]);
  };

  return (
    <HobbiesContext.Provider value={{ hobbies, updateHobbyLog, addHobby }}>
      {children}
    </HobbiesContext.Provider>
  );
};

export const useHobbies = () => {
  const context = useContext(HobbiesContext);
  if (context === undefined) {
    throw new Error('useHobbies must be used within a HobbiesProvider');
  }
  return context;
};
