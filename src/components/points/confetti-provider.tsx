
'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
  useEffect,
} from 'react';

interface ConfettiContextType {
  triggerConfetti: () => void;
}

const ConfettiContext = createContext<ConfettiContextType | undefined>(
  undefined
);

export const ConfettiProvider = ({ children }: { children: ReactNode }) => {
  const [isConfettiActive, setIsConfettiActive] = useState(false);

  const triggerConfetti = useCallback(() => {
    setIsConfettiActive(true);
  }, []);

  return (
    <ConfettiContext.Provider value={{ triggerConfetti }}>
      {children}
      {isConfettiActive && <Confetti onComplete={() => setIsConfettiActive(false)} />}
    </ConfettiContext.Provider>
  );
};

export const useConfetti = () => {
  const context = useContext(ConfettiContext);
  if (context === undefined) {
    throw new Error('useConfetti must be used within a ConfettiProvider');
  }
  return context;
};

const celebrationEmojis = ['🎉', '🎊', '🎈', '🥳', '🏆', '⭐'];

const Confetti = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 5000); // Animation lasts 5 seconds
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      {Array.from({ length: 100 }).map((_, i) => {
        const type = Math.random() > 0.4 ? 'emoji' : 'ribbon';
        
        const style = {
          left: `50%`,
          '--start-y': `${100 + Math.random() * 20}vh`,
          '--end-y': `${Math.random() * -100}vh`,
          '--x-amplitude': `${Math.random() * 80 - 40}vw`,
          '--x-frequency': `${Math.random() * 10 - 5}`,
          animationDelay: `${Math.random() * 0.5}s`,
          animationDuration: `${2.5 + Math.random() * 2.5}s`,
        };

        if (type === 'emoji') {
          return (
            <div
              key={i}
              className="absolute animate-burst text-2xl"
              style={style}
            >
              {celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)]}
            </div>
          );
        } else {
          return (
            <div
              key={i}
              className="absolute h-4 w-2 animate-burst"
              style={{
                ...style,
                backgroundColor: `hsl(${Math.random() * 360}, 90%, 65%)`,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            />
          );
        }
      })}
      <style jsx>{`
        @keyframes burst {
          from {
            transform: translateY(var(--start-y)) translateX(-50%) rotate(0);
            opacity: 1;
          }
          to {
            transform: 
              translateY(var(--end-y)) 
              translateX(calc(-50% + ${'sin(var(--x-frequency) * 3.141592 * var(--end-y)/-100vh) * var(--x-amplitude)'})) 
              rotate(720deg);
            opacity: 0;
          }
        }
        .animate-burst {
          animation-name: burst;
          animation-timing-function: cubic-bezier(0.1, 0.8, 0.2, 1);
          animation-iteration-count: 1;
          animation-fill-mode: forwards;
        }
      `}</style>
    </div>
  );
};
