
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
  const stage = (() => {
    if (progress === 0) return 'seed';
    if (progress < 30) return 'sprout';
    if (progress < 75) return 'leaf';
    return 'tree';
  })();

  const commonClass = 'absolute transition-all duration-1000 ease-in-out';
  const activeClass = 'opacity-100 scale-100 rotate-0 animate-pulse';
  const inactiveClass = 'opacity-0 scale-50 -rotate-12';

  return (
    <div className="relative flex h-10 w-10 items-center justify-center transition-transform duration-500 hover:scale-110">
      <SeedIcon
        className={`${commonClass} text-muted-foreground/50 ${
          stage === 'seed' ? activeClass : inactiveClass
        }`}
        aria-label="Seed"
      />
      <Sprout
        className={`${commonClass} text-muted-foreground ${
          stage === 'sprout' ? activeClass : inactiveClass
        }`}
        aria-label="Sprout"
      />
      <Leaf
        className={`${commonClass} text-primary/70 ${
          stage === 'leaf' ? activeClass : inactiveClass
        }`}
        aria-label="Small Tree"
      />
      <TreePine
        className={`${commonClass} text-primary ${
          stage === 'tree' ? activeClass : inactiveClass
        }`}
        aria-label="Full Grown Tree"
      />
      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
        .animate-pulse {
          animation: pulse 2.5s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
