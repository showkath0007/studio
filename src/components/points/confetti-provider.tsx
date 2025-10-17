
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
      {Array.from({ length: 50 }).map((_, i) => {
        const type = Math.random() > 0.4 ? 'emoji' : 'ribbon';
        const fromSide = i % 2 === 0 ? 'left' : 'right';

        const style = {
          left: fromSide === 'left' ? `${Math.random() * 20}%` : `${80 + Math.random() * 20}%`,
          animationDelay: `${Math.random() * 2}s`,
          animationDuration: `${2.5 + Math.random() * 2.5}s`,
          transform: `rotate(${Math.random() * 360}deg)`,
        };

        if (type === 'emoji') {
          return (
            <div
              key={i}
              className="absolute animate-rise text-2xl"
              style={{
                ...style,
                '--translateX': fromSide === 'left' ? `${Math.random() * 20 - 10}vw` : `${Math.random() * -20 + 10}vw`
              }}
            >
              {celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)]}
            </div>
          );
        } else {
          return (
            <div
              key={i}
              className="absolute h-4 w-2 animate-rise"
              style={{
                ...style,
                '--translateX': fromSide === 'left' ? `${Math.random() * 20 - 10}vw` : `${Math.random() * -20 + 10}vw`,
                backgroundColor: `hsl(${Math.random() * 360}, 90%, 65%)`,
              }}
            />
          );
        }
      })}
      <style jsx>{`
        @keyframes rise {
          0% {
            transform: translateY(110vh) translateX(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-10vh) translateX(var(--translateX)) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-rise {
          animation-name: rise;
          animation-timing-function: ease-out;
          animation-iteration-count: 1;
          animation-fill-mode: forwards;
        }
      `}</style>
    </div>
  );
};
