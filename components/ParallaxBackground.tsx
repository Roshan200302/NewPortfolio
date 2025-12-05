import React, { useEffect, useState } from 'react';

const ParallaxBackground: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dynamic Grid */}
      <div 
        className="absolute inset-0 bg-grid-white opacity-[0.03]"
        style={{ 
          transform: `translateY(${scrollY * 0.1}px)`,
          backgroundSize: '30px 30px'
        }} 
      />

      {/* Floating Blobs */}
      <div 
        className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-cyan-500/10 rounded-full blur-[100px] mix-blend-screen transition-transform duration-75"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      />
      <div 
        className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-indigo-500/10 rounded-full blur-[100px] mix-blend-screen transition-transform duration-75"
        style={{ transform: `translateY(${-scrollY * 0.1}px)` }}
      />
      <div 
        className="absolute top-[40%] right-[30%] w-[20vw] h-[20vw] bg-blue-600/10 rounded-full blur-[80px] mix-blend-screen transition-transform duration-75"
        style={{ transform: `translateY(${scrollY * 0.15}px)` }}
      />
    </div>
  );
};

export default ParallaxBackground;