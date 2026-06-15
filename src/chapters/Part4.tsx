import React from 'react';
import { MathComponent } from '../components/Math';
import { InteractiveSandbox } from '../components/InteractiveSandbox';
import { placeholderSketch } from '../sketches/placeholderSketch';

interface PartProps {
  currentView: string;
}

export const Part4: React.FC<PartProps> = ({ currentView }) => {
  return (
    <article className="reading-column">
      <h1>Part IV: Macroscopic Thermodynamic Cycles</h1>
      
      {currentView === '4.1' && (
        <section id="4.1">
        <h2>4.1 Open Systems and Enthalpy</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Etiam porta sem malesuada magna mollis euismod.</p>
        <MathComponent display math="E = mc^2" />
        <InteractiveSandbox 
          title="4.1 Simulation"
          sketch={placeholderSketch}
          controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
        />
        </section>
      )}

      {currentView === '4.2' && (
        <section id="4.2">
        <h2>4.2 The Carnot Cycle and Maximum Efficiency</h2>
        <p>Sed posuere consectetur est at lobortis. Nulla vitae elit libero, a pharetra augue. Aenean lacinia bibendum nulla sed consectetur.</p>
        <MathComponent display math="E = mc^2" />
        <InteractiveSandbox 
          title="4.2 Simulation"
          sketch={placeholderSketch}
          controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
        />
        </section>
      )}

      {currentView === '4.3' && (
        <section id="4.3">
        <h2>4.3 Closed Cycles: Otto and Diesel</h2>
        <p>Donec id elit non mi porta gravida at eget metus. Nullam id dolor id nibh ultricies vehicula ut id elit. Maecenas sed diam eget risus varius blandit sit amet non magna.</p>
        <MathComponent display math="E = mc^2" />
        <InteractiveSandbox 
          title="4.3 Simulation"
          sketch={placeholderSketch}
          controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
        />
        </section>
      )}

      {currentView === '4.4' && (
        <section id="4.4">
        <h2>4.4 Open Cycles: Brayton and Rankine</h2>
        <p>Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.</p>
        <MathComponent display math="E = mc^2" />
        <InteractiveSandbox 
          title="4.4 Simulation"
          sketch={placeholderSketch}
          controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
        />
        </section>
      )}
    </article>
  );
};
