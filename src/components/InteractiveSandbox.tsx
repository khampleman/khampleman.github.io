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
    
    // Clear any existing children just in case
    containerRef.current.innerHTML = '';
    
    // Create a unique wrapper node for this specific p5 instance.
    // If React StrictMode double-invokes this, the cleanup function will
    // completely remove this node from the DOM, so any asynchronously
    // created canvases by the 'ghost' p5 instance will never be seen.
    const sketchNode = document.createElement('div');
    sketchNode.style.width = '100%';
    sketchNode.style.display = 'flex';
    sketchNode.style.justifyContent = 'center';
    containerRef.current.appendChild(sketchNode);

    p5Instance.current = new p5((p: p5) => sketch(p, stateRef), sketchNode);
    
    return () => {
      p5Instance.current?.remove();
      if (containerRef.current && sketchNode.parentNode === containerRef.current) {
        containerRef.current.removeChild(sketchNode);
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
