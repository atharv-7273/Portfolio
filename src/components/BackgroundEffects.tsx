import React, { useEffect, useState } from 'react';

interface BackgroundEffectsProps {
  particlesEnabled?: boolean;
}

export const BackgroundEffects: React.FC<BackgroundEffectsProps> = ({ particlesEnabled = true }) => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Base Deep Background */}
      <div className="absolute inset-0 bg-[#030712]" />

      {/* Radial Gradient Ambient Blobs */}
      <div 
        className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/15 rounded-full blur-[120px] animate-pulse-glow" 
      />
      <div 
        className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] bg-purple-600/15 rounded-full blur-[140px] animate-pulse-glow" 
        style={{ animationDelay: '3s' }}
      />
      <div 
        className="absolute -bottom-40 left-1/3 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] animate-pulse-glow" 
        style={{ animationDelay: '5s' }}
      />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      {/* Interactive Mouse Glow Light */}
      <div 
        className="hidden md:block absolute w-[400px] h-[400px] rounded-full blur-[100px] transition-transform duration-300 ease-out"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, rgba(139, 92, 246, 0.04) 50%, transparent 80%)',
          transform: `translate(${mousePos.x - 200}px, ${mousePos.y - 200}px)`
        }}
      />

      {/* Floating Star / Tech Particles */}
      {particlesEnabled && (
        <div className="absolute inset-0">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-float"
              style={{
                top: `${(i * 13 + 7) % 95}%`,
                left: `${(i * 19 + 5) % 95}%`,
                animationDuration: `${6 + (i % 5) * 2}s`,
                animationDelay: `${(i % 4) * 1.5}s`,
                boxShadow: i % 2 === 0 ? '0 0 8px rgba(59,130,246,0.6)' : '0 0 8px rgba(139,92,246,0.6)'
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
