import React from 'react';
import { MathComponent } from '../components/Math';
import { InteractiveSandbox } from '../components/InteractiveSandbox';
import { placeholderSketch } from '../sketches/placeholderSketch';

interface PartProps {
  currentView: string;
}

export const Part3: React.FC<PartProps> = ({ currentView }) => {
  return (
    <article className="reading-column">
      <h1>Part III: Real Gases and Phase Transitions</h1>
      
      {currentView === '3.1' && (
        <section id="3.1">
        <h2>3.1 Intermolecular Forces and the van der Waals Equation</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
        <MathComponent display math="E = mc^2" />
        <InteractiveSandbox 
          title="3.1 Simulation"
          sketch={placeholderSketch}
          controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
        />
        </section>
      )}

      {currentView === '3.2' && (
        <section id="3.2">
        <h2>3.2 The Ising Model and Condensation</h2>
        <p>Vestibulum id ligula porta felis euismod semper. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec id elit non mi porta gravida at eget metus.</p>
        <MathComponent display math="E = mc^2" />
        <InteractiveSandbox 
          title="3.2 Simulation"
          sketch={placeholderSketch}
          controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
        />
        </section>
      )}

      {currentView === '3.3' && (
        <section id="3.3">
        <h2>3.3 Macroscopic P-v and T-s Phase Diagrams</h2>
        <p>Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Maecenas sed diam eget risus varius blandit sit amet non magna.</p>
        <MathComponent display math="E = mc^2" />
        <InteractiveSandbox 
          title="3.3 Simulation"
          sketch={placeholderSketch}
          controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
        />
        </section>
      )}

      {currentView === '3.4' && (
        <section id="3.4">
        <h2>3.4 Thermodynamic Property Tables</h2>
        <p>Curabitur blandit tempus porttitor. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Nullam id dolor id nibh ultricies vehicula ut id elit.</p>
        <MathComponent display math="E = mc^2" />
        <InteractiveSandbox 
          title="3.4 Simulation"
          sketch={placeholderSketch}
          controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
        />
        </section>
      )}
    </article>
  );
};
