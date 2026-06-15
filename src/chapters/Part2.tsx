import React from 'react';
import { MathComponent } from '../components/Math';
import { InteractiveSandbox } from '../components/InteractiveSandbox';
import { placeholderSketch } from '../sketches/placeholderSketch';

interface PartProps {
  currentView: string;
}

export const Part2: React.FC<PartProps> = ({ currentView }) => {
  return (
    <article className="reading-column">
      <h1>Part II: Statistical Thermodynamics</h1>
      
      {currentView === '2.1' && (
        <section id="2.1">
        <h2>2.1 Phase Space and Microstates</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor.</p>
        <MathComponent display math="E = mc^2" />
        <InteractiveSandbox 
          title="2.1 Simulation"
          sketch={placeholderSketch}
          controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
        />
        </section>
      )}

      {currentView === '2.2' && (
        <section id="2.2">
        <h2>2.2 Boltzmann Entropy and the Thermodynamic Limit</h2>
        <p>Ut tristique nisi vel elit mattis, sed feugiat lacus commodo. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Maecenas sed diam eget risus varius blandit sit amet non magna.</p>
        <MathComponent display math="E = mc^2" />
        <InteractiveSandbox 
          title="2.2 Simulation"
          sketch={placeholderSketch}
          controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
        />
        </section>
      )}

      {currentView === '2.3' && (
        <section id="2.3">
        <h2>2.3 The Statistical Definition of Temperature</h2>
        <p>Cras mattis consectetur purus sit amet fermentum. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Sed posuere consectetur est at lobortis.</p>
        <MathComponent display math="E = mc^2" />
        <InteractiveSandbox 
          title="2.3 Simulation"
          sketch={placeholderSketch}
          controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
        />
        </section>
      )}

      {currentView === '2.4' && (
        <section id="2.4">
        <h2>2.4 Free Expansion and the Second Law of Thermodynamics</h2>
        <p>Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Aenean lacinia bibendum nulla sed consectetur.</p>
        <MathComponent display math="E = mc^2" />
        <InteractiveSandbox 
          title="2.4 Simulation"
          sketch={placeholderSketch}
          controls={[{ name: "dummyValue", label: "Dummy Value", min: 0, max: 100, step: 1, defaultValue: 50 }]}
        />
        </section>
      )}
    </article>
  );
};
