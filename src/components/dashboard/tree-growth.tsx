'use client';

import { Sprout, TreePine, Leaf } from 'lucide-react';
import type { SVGProps } from 'react';

const SeedIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 8a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 1 0-5z" />
    <path d="M12,13 C7,13 5,17 5,17 C5,17 7,21 12,21 C17,21 19,17 19,17 C19,17 17,13 12,13Z" />
  </svg>
);

export default function TreeGrowth({ progress }: { progress: number }) {
  const getTreeStage = () => {
    const commonClass =
      'w-10 h-10 transition-all duration-500 ease-in-out';
    if (progress === 0) {
      return (
        <SeedIcon
          className={`${commonClass} text-muted-foreground/50`}
          aria-label="Seed"
        />
      );
    }
    if (progress < 30) {
      return (
        <Sprout
          className={`${commonClass} text-muted-foreground`}
          aria-label="Sprout"
        />
      );
    }
    if (progress < 75) {
      return (
        <Leaf
          className={`${commonClass} text-primary/70`}
          aria-label="Small Tree"
        />
      );
    }
    return (
      <TreePine
        className={`${commonClass} text-primary`}
        aria-label="Full Grown Tree"
      />
    );
  };

  return (
    <div className="flex h-10 w-10 items-center justify-center transition-transform duration-500 hover:scale-110">
      {getTreeStage()}
    </div>
  );
}
