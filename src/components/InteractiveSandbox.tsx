import { useRef, useEffect, useState } from 'react';
import p5 from 'p5';

export interface Control {
  name: string;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
}

interface InteractiveSandboxProps {
  title: string;
  sketch: (p: p5, stateRef: React.MutableRefObject<Record<string, number>>) => void;
  controls: Control[];
}

export const InteractiveSandbox: React.FC<InteractiveSandboxProps> = ({ title, sketch, controls }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const p5Instance = useRef<p5 | null>(null);
  
  // Initialize state with default values
  const [controlState, setControlState] = useState<Record<string, number>>(() => {
    const initialState: Record<string, number> = {};
    controls.forEach(c => {
      initialState[c.name] = c.defaultValue;
    });
    return initialState;
  });

  // We use a ref so the p5 draw loop always sees the latest state without needing to re-instantiate
  const stateRef = useRef(controlState);

  useEffect(() => {
    stateRef.current = controlState;
  }, [controlState]);

  useEffect(() => {
    if (!containerRef.current) return;
    
    let isMounted = true;
    containerRef.current.innerHTML = ''; // Clear just in case
    
    // Wrap the sketch to prevent async execution if unmounted
    const wrappedSketch = (p: p5) => {
      sketch(p, stateRef);
      
      const originalSetup = p.setup;
      p.setup = () => {
        if (!isMounted) return;
        if (originalSetup) originalSetup();
      };
      
      const originalDraw = p.draw;
      p.draw = () => {
        if (!isMounted) {
          p.noLoop();
          return;
        }
        if (originalDraw) originalDraw();
      };
    };

    p5Instance.current = new p5(wrappedSketch, containerRef.current);
    
    return () => {
      isMounted = false;
      p5Instance.current?.remove();
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [sketch]);

  const handleControlChange = (name: string, value: number) => {
    setControlState(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="sandbox-container">
      <div className="sandbox-canvas-wrapper" ref={containerRef}></div>
      <div className="sandbox-controls">
        <h4>{title}</h4>
        {controls.map(control => (
          <div className="control-group" key={control.name}>
            <label>
              <span>{control.label}</span>
              <span>{controlState[control.name]}</span>
            </label>
            <input
              type="range"
              min={control.min}
              max={control.max}
              step={control.step}
              value={controlState[control.name]}
              onChange={(e) => handleControlChange(control.name, parseFloat(e.target.value))}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
