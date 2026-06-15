import React from 'react';
import { MathComponent } from '../components/Math';
import { InteractiveSandbox } from '../components/InteractiveSandbox';
import { placeholderSketch } from '../sketches/placeholderSketch';
import { collisionSketch } from '../sketches/collisionSketch';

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
      {currentView === '1.1' && (
        <section id="1.1">
          <h2>1.1 2D Elastic Collisions and Macroscopic Pressure</h2>
          <p>
            In order to model the collision of two particles, we seek an equation for the final velocity of each particle given the initial velocities (<MathComponent math={String.raw`\mathbf{v}_1`} /> and <MathComponent math={String.raw`\mathbf{v}_2`} />) and positions (<MathComponent math={String.raw`\mathbf{r}_1`} /> and <MathComponent math={String.raw`\mathbf{r}_2`} />). We assume that the two particles each have the same mass <MathComponent math={String.raw`m`} />. When these two particles collide, they must transfer momentum in a direction perpendicular to the collision plane. A unit normal vector in this direction can be defined as
          </p>
          <MathComponent display math={String.raw`\begin{equation} \hat{\mathbf{n}} = \frac{\mathbf{r}_1 - \mathbf{r}_2}{\|\mathbf{r}_1 - \mathbf{r}_2\|}. \end{equation}`} />
          <p>
            Since each particle's velocity must only change in this direction, the change in velocity must be some scalar multiple of <MathComponent math={String.raw`\hat{\mathbf{n}}`} />. Thus:
          </p>
          <MathComponent display math={String.raw`\begin{align} \mathbf{v}_1' &= \mathbf{v}_1 + \Delta v_1 \hat{\mathbf{n}}, \\ \mathbf{v}_2' &= \mathbf{v}_2 + \Delta v_2 \hat{\mathbf{n}}. \end{align}`} />
          <p>
            We can then apply conservation of momentum, <MathComponent math={String.raw`m_1(\mathbf{v}_1' - \mathbf{v}_1) + m_2(\mathbf{v}_2' - \mathbf{v}_2) = 0`} />, and utilize the fact that we assumed our particles to have the same mass to find
          </p>
          <MathComponent display math={String.raw`\begin{equation} \Delta v_1\hat{\mathbf{n}} + \Delta v_2\hat{\mathbf{n}} = 0 \implies \Delta v_2 = -\Delta v_1 = -\Delta v. \end{equation}`} />
          <p>
            Next, we apply the conservation of kinetic energy:
          </p>
          <MathComponent display math={String.raw`\begin{equation} \frac{1}{2}m\|\mathbf{v}_1\|^2 + \frac{1}{2}m\|\mathbf{v}_2\|^2 = \frac{1}{2}m\|\mathbf{v}_1'\|^2 + \frac{1}{2}m\|\mathbf{v}_2'\|^2. \end{equation}`} />
          <p>
            This can be simplified by canceling the mass terms and utilizing the fact that the magnitude squared of a vector is just the dot product of that vector with itself. For the case of <MathComponent math={String.raw`\|\mathbf{v}_1'\|^2`} /> we have:
          </p>
          <MathComponent display math={String.raw`\begin{align*} \|\mathbf{v}_1'\|^2 &= \left(\mathbf{v}_1 + \Delta v \hat{\mathbf{n}}\right) \cdot \left(\mathbf{v}_1 + \Delta v \hat{\mathbf{n}}\right) \\ &= \mathbf{v}_1 \cdot \mathbf{v}_1 + 2\Delta v\left(\mathbf{v}_1 \cdot \hat{\mathbf{n}}\right) + \Delta v^2\left(\hat{\mathbf{n}} \cdot \hat{\mathbf{n}}\right) \\ &= \|\mathbf{v}_1\|^2 + 2\Delta v\left(\mathbf{v}_1 \cdot \hat{\mathbf{n}}\right) + \Delta v^2. \end{align*}`} />
          <p>
            The exact same logic applies for <MathComponent math={String.raw`\|\mathbf{v}_2'\|^2`} />. Plugging these expansions into our energy equation and canceling out terms where possible, we find
          </p>
          <MathComponent display math={String.raw`\begin{equation} \Delta v = \left(\mathbf{v}_2 - \mathbf{v}_1\right) \cdot \hat{\mathbf{n}}. \end{equation}`} />
          <p>
            Now that we have solved for our unknown scalar <MathComponent math={String.raw`\Delta v`} />, we can plug this result back into our equations for <MathComponent math={String.raw`\mathbf{v}_1'`} /> and <MathComponent math={String.raw`\mathbf{v}_2'`} /> to yield the final post-collision velocities.
          </p>
          <InteractiveSandbox 
            title="1.1 Simulation"
            sketch={collisionSketch}
            controls={[]}
          />
        </section>
      )}

      {/* Subsection 1.2 */}
      {currentView === '1.2' && (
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
      {currentView === '1.3' && (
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
      {currentView === '1.4' && (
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
