import React from 'react';

// A few festive, brand-aligned colors
const CONFETTI_COLORS = ['#6ECB63', '#FFFFFF', '#FACC15', '#4ADE80'];
const TOTAL_CONFETTI = 150;

const Confetti: React.FC = () => {
  const confettiPieces = React.useMemo(() => {
    return Array.from({ length: TOTAL_CONFETTI }).map((_, index) => {
      const style: React.CSSProperties = {
        left: `${Math.random() * 100}%`,
        backgroundColor: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        // Use a custom property to stagger the animation
        animationDelay: `${Math.random() * 2}s`,
        // Vary the duration for a more natural effect
        animationDuration: `${2 + Math.random() * 3}s`,
        // Vary the shape/size slightly
        width: `${Math.floor(Math.random() * 8) + 5}px`,
        height: `${Math.floor(Math.random() * 10) + 8}px`,
        opacity: 0, // Start invisible, animation will make it visible
      };
      return <div key={index} className="absolute animate-fall" style={style} />;
    });
  }, []);

  return (
    <div aria-hidden="true" className="fixed top-0 left-0 w-full h-full pointer-events-none z-50">
      {confettiPieces}
    </div>
  );
};

export default Confetti;