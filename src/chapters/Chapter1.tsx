
import { MathComponent } from '../components/Math';
import { InteractiveSandbox } from '../components/InteractiveSandbox';
import { bouncingParticleSketch } from '../sketches/bouncingParticle';

export const Chapter1: React.FC = () => {
  return (
    <article className="reading-column">
      <h1>Chapter 1: The First Law and Equipartition</h1>
      
      <p>
        The study of thermodynamics begins with the realization that macroscopic properties of materials—such as temperature, pressure, and volume—are the statistical manifestations of countless microscopic interactions. 
        In this chapter, we consider a simplified model of an ideal gas: a collection of non-interacting point particles bouncing continuously within a rigid container.
      </p>

      <p>
        To formalize this, consider the partition function <MathComponent math="Z" /> for a classical ideal gas of <MathComponent math="N" /> indistinguishable particles. The energy of each particle depends solely on its kinetic energy, allowing the partition function to be factored into a momentum integral and a spatial volume integral:
      </p>

      <MathComponent display math={`Z = \\frac{1}{N! h^{3N}} \\int e^{-\\beta H(\\mathbf{p}, \\mathbf{q})} d^{3N}p \\, d^{3N}q`} />
      
      <p>
        When evaluated for a monoatomic ideal gas, this multidimensional integral yields the familiar relationship for the average energy <MathComponent math={`\\langle E \\rangle`} />, demonstrating the Equipartition Theorem where each quadratic degree of freedom contributes <MathComponent math={`\\frac{1}{2} k_B T`} /> to the total internal energy:
      </p>
      
      <MathComponent display math={`\\langle E \\rangle = -\\frac{\\partial}{\\partial \\beta} \\ln Z = \\frac{3}{2} N k_B T`} />

      <p>
        In the interactive simulation below, you can manipulate the velocity (analogous to the temperature <MathComponent math="T" /> of our single-particle system) and observe how the particle explores its available phase space.
      </p>

      <InteractiveSandbox 
        title="Single Particle Phase Space Exploration"
        sketch={bouncingParticleSketch}
        controls={[
          {
            name: 'speed',
            label: 'Particle Velocity (v)',
            min: 0,
            max: 15,
            step: 0.5,
            defaultValue: 3
          },
          {
            name: 'radius',
            label: 'Particle Radius (r)',
            min: 5,
            max: 50,
            step: 1,
            defaultValue: 10
          }
        ]}
      />
    </article>
  );
};
