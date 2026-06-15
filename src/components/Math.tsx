import { useRef, useEffect } from 'react';
import katex from 'katex';

interface MathProps {
  math: string;
  display?: boolean;
}

export const MathComponent: React.FC<MathProps> = ({ math, display = false }) => {
  const containerRef = useRef<HTMLSpanElement | HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      katex.render(math, containerRef.current, {
        displayMode: display,
        throwOnError: false,
        trust: true,
        strict: false
      });
    }
  }, [math, display]);

  if (display) {
    return <div ref={containerRef as React.RefObject<HTMLDivElement>} className="math-display" />;
  }

  return <span ref={containerRef as React.RefObject<HTMLSpanElement>} className="math-inline" />;
};
