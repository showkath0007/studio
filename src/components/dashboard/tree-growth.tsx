'use client';

import { Leaf, Sprout, TreeDeciduous } from 'lucide-react';

export default function TreeGrowth({ progress }: { progress: number }) {
  if (progress === 100) {
    return (
      <div className="relative flex h-10 w-10 items-center justify-center transition-transform duration-500 hover:scale-110">
        <TreeDeciduous className="h-8 w-8 text-primary" />
      </div>
    );
  }

  if (progress > 0) {
    return (
      <div className="relative flex h-10 w-10 items-center justify-center transition-transform duration-500 hover:scale-110">
        <Sprout className="h-8 w-8 text-primary/70" />
      </div>
    );
  }

  return (
    <div className="relative flex h-10 w-10 items-center justify-center transition-transform duration-500 hover:scale-110">
      <Leaf className="h-8 w-8 text-muted-foreground/50" />
    </div>
  );
}
