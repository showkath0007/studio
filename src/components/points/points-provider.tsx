'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Gem } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PointsContextType {
  points: number;
  addPoints: (amount: number) => void;
}

const PointsContext = createContext<PointsContextType | undefined>(undefined);

export const PointsProvider = ({ children }: { children: ReactNode }) => {
  const [points, setPoints] = useState(0);

  const addPoints = (amount: number) => {
    setPoints((prevPoints) => prevPoints + amount);
  };

  return (
    <PointsContext.Provider value={{ points, addPoints }}>
      {children}
    </PointsContext.Provider>
  );
};

export const usePoints = () => {
  const context = useContext(PointsContext);
  if (context === undefined) {
    throw new Error('usePoints must be used within a PointsProvider');
  }
  return context;
};

export const PointsDisplay = () => {
  const { points } = usePoints();

  return (
    <Button variant="outline" className="relative">
      <Gem className="mr-2 h-4 w-4 text-primary" />
      <span className="font-bold">{points}</span>
      <span className="sr-only">Points</span>
    </Button>
  );
};
