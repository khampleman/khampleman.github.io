import React from 'react';
import { MathComponent } from '../components/Math';
import { InteractiveSandbox } from '../components/InteractiveSandbox';
import { placeholderSketch } from '../sketches/placeholderSketch';

interface PartProps {
  currentView: string;
}

export const Part1: React.FC<PartProps> = ({ currentView }) => {
  // If the prompt wanted conditional rendering of sections, we can do it here,
  // or just render the whole part and let the user scroll.
  // The instruction said: "Wrap the entire part in <article className="reading-column">. For every single subsection include an <h2>...".
  return (
    <article className="reading-column">
      <h1>Part I: Kinetic Theory of Gases</h1>
      
      {/* Subsection 1.1 */}
      {(currentView === '1.1' || currentView.startsWith('1')) && (
        <section id="1.1">
          <h2>1.1 2D Elastic Collisions and Macroscopic Pressure</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          <MathComponent display math="E = mc^2" />
          <InteractiveSandbox 
            title="1.1 Simulation"
            sketch={placeholderSketch}
            controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
          />
        </section>
      )}

      {/* Subsection 1.2 */}
      {(currentView === '1.2' || currentView.startsWith('1')) && (
        <section id="1.2">
          <h2>1.2 The Equipartition Theorem and the Ideal Gas Law</h2>
          <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
          <MathComponent display math="E = mc^2" />
          <InteractiveSandbox 
            title="1.2 Simulation"
            sketch={placeholderSketch}
            controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
          />
        </section>
      )}

      {/* Subsection 1.3 */}
      {(currentView === '1.3' || currentView.startsWith('1')) && (
        <section id="1.3">
          <h2>1.3 Internal Energy and the First Law of Thermodynamics</h2>
          <p>Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.</p>
          <MathComponent display math="E = mc^2" />
          <InteractiveSandbox 
            title="1.3 Simulation"
            sketch={placeholderSketch}
            controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
          />
        </section>
      )}

      {/* Subsection 1.4 */}
      {(currentView === '1.4' || currentView.startsWith('1')) && (
        <section id="1.4">
          <h2>1.4 Specific Heat at Constant Volume and Pressure</h2>
          <p>Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper.</p>
          <MathComponent display math="E = mc^2" />
          <InteractiveSandbox 
            title="1.4 Simulation"
            sketch={placeholderSketch}
            controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
          />
        </section>
      )}
    </article>
  );
};
