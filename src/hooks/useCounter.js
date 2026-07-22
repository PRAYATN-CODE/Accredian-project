import { useState, useEffect } from 'react';

export function useCounter(endValue, duration = 2000, startOnView = true, inView = true) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startOnView || !inView) return;

    let startTimestamp = null;
    const numericEnd = parseFloat(String(endValue).replace(/[^0-9.]/g, '')) || 0;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeProgress * numericEnd));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [endValue, duration, startOnView, inView]);

  return count;
}
