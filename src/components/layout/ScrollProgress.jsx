import React, { useState, useEffect } from 'react';

export function ScrollProgress() {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const currentScroll = window.scrollY;
      const progress = (currentScroll / documentHeight) * 100;
      setScrollPercentage(Math.min(progress, 100));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent transition-all duration-150 ease-out shadow-sm shadow-brand-primary/50"
        style={{ width: `${scrollPercentage}%` }}
      />
    </div>
  );
}
