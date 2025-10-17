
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
          top: `50%`,
          '--angle': `${Math.random() * 360}deg`,
          '--distance': `${50 + Math.random() * 50}vmax`,
          '--duration': `${2.5 + Math.random() * 2.5}s`,
          animationDelay: `${Math.random() * 0.5}s`,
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
            transform: translate(-50%, -50%) rotate(0) scale(1);
            opacity: 1;
          }
          to {
            transform: 
              translate(calc(-50% + cos(var(--angle)) * var(--distance)), calc(-50% + sin(var(--angle)) * var(--distance)))
              rotate(720deg)
              scale(0);
            opacity: 0;
          }
        }
        .animate-burst {
          animation-name: burst;
          animation-duration: var(--duration);
          animation-timing-function: cubic-bezier(0.1, 0.8, 0.2, 1);
          animation-iteration-count: 1;
          animation-fill-mode: forwards;
        }
      `}</style>
    </div>
  );
};
