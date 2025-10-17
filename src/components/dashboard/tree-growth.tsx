
'use client';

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
  const trunkHeight = Math.min(100, progress * 1.5);
  const leavesScale = progress / 100;
  const branch1Rotation = -30 + progress * 0.1;
  const branch2Rotation = 30 - progress * 0.1;
  const branch3Rotation = -15 + progress * 0.15;
  const branch4Rotation = 15 - progress * 0.05;

  if (progress === 0) {
    return (
      <div className="relative flex h-10 w-10 items-center justify-center transition-transform duration-500 hover:scale-110">
        <SeedIcon className="h-8 w-8 text-muted-foreground/50 animate-pulse" />
      </div>
    );
  }

  return (
    <div
      className="relative flex h-10 w-10 items-end justify-center transition-transform duration-500 hover:scale-110"
      aria-label={`A tree that is ${progress}% grown.`}
    >
      {/* Trunk */}
      <div
        className="absolute bottom-0 w-1.5 rounded-t-full bg-primary/70 transition-all duration-500 ease-out"
        style={{ height: `${trunkHeight}%` }}
      />

      {/* Branches */}
      {progress > 10 && (
         <div className="absolute bottom-0 w-full h-full" style={{transform: `scale(${Math.min(1, leavesScale + 0.2)})`}}>
            {/* Branch 1 */}
            <div className="absolute bottom-[20%] left-1/2 w-0.5 h-[25%] bg-primary/60 origin-bottom" style={{transform: `translateX(-50%) rotate(${branch1Rotation}deg) scaleY(${Math.max(0, progress-10)/90})`}}/>
            {/* Branch 2 */}
            <div className="absolute bottom-[30%] left-1/2 w-0.5 h-[30%] bg-primary/60 origin-bottom" style={{transform: `translateX(-50%) rotate(${branch2Rotation}deg) scaleY(${Math.max(0, progress-20)/80})`}}/>
             {/* Branch 3 */}
             {progress > 35 && (
                 <div className="absolute bottom-[45%] left-1/2 w-0.5 h-[25%] bg-primary/60 origin-bottom" style={{transform: `translateX(-50%) rotate(${branch3Rotation}deg) scaleY(${Math.max(0, progress-35)/65})`}}/>
             )}
             {/* Branch 4 */}
             {progress > 50 && (
                 <div className="absolute bottom-[55%] left-1/2 w-0.5 h-[20%] bg-primary/60 origin-bottom" style={{transform: `translateX(-50%) rotate(${branch4Rotation}deg) scaleY(${Math.max(0, progress-50)/50})`}}/>
             )}
         </div>
      )}

      {/* Leaves/Canopy */}
      {progress > 20 && (
        <div
          className="absolute -top-1 h-8 w-8"
          style={{
            opacity: Math.min(1, (progress-20)/80),
            transform: `translateY(-${trunkHeight * 0.4}px) scale(${leavesScale})`,
            transition: 'all 0.5s ease-out'
          }}
        >
            <div className="absolute top-1/2 left-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/50" />
            <div className="absolute top-1/4 left-1/4 h-4 w-4 rounded-full bg-primary/40" />
            <div className="absolute top-1/4 right-1/4 h-4 w-4 rounded-full bg-primary/40" />
            <div className="absolute bottom-1/4 left-1/3 h-3 w-3 rounded-full bg-primary/30" />
            <div className="absolute bottom-1/4 right-1/3 h-3 w-3 rounded-full bg-primary/30" />
        </div>
      )}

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
