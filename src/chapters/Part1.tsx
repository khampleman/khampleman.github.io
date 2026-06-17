import React from 'react';
import { MathComponent } from '../components/Math';
import { InteractiveSandbox } from '../components/InteractiveSandbox';
import { placeholderSketch } from '../sketches/placeholderSketch';
import { collisionSketch } from '../sketches/collisionSketch';
import { idealGasSketch } from '../sketches/idealGasSketch';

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
          <h2>1.1 2D Elastic Collisions</h2>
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
            controls={[
              { type: 'checkbox', name: 'pauseOnCollision', label: 'Pause on Collision', defaultValue: true },
              { type: 'checkbox', name: 'showPlane', label: 'Show Collision Plane', defaultValue: true, dependsOn: 'pauseOnCollision' },
              { type: 'checkbox', name: 'showVectors', label: 'Show Velocity Vectors', defaultValue: true, dependsOn: 'pauseOnCollision' }
            ]}
          />
        </section>
      )}

      {/* Subsection 1.2 */}
      {currentView === '1.2' && (
        <section id="1.2">
          <h2>1.2 Pressure and the Ideal Gas Law</h2>
          <p>
            We begin by imagining a 2-dimensional square box with side length <MathComponent math="L" /> that contains <MathComponent math="N" /> particles, each of mass <MathComponent math="m" />. Each particle has two degrees of freedom, so the total kinetic energy of that particle can be expressed as
          </p>
          <MathComponent display math={String.raw`\begin{equation} E_{\text{particle}} = \frac{1}{2}mv_x^2 + \frac{1}{2}mv_y^2. \end{equation}`} />
          <p>
            So the total energy of the system can be written as
          </p>
          <MathComponent display math={String.raw`\begin{equation} E = \frac{1}{2}m\sum_{i=1}^{N}(v_{i,x}^2 + v_{i,y}^2), \end{equation}`} />
          <p>
            or, if we redefine our velocity vector to contain both the <MathComponent math="x" /> and <MathComponent math="y" /> components in the same 1D array,
          </p>
          <MathComponent display math={String.raw`\begin{equation} E = \frac{1}{2}m\sum_{i=1}^{2N}v_i^2, \end{equation}`} />
          <p>
            where the 2 in the <MathComponent math="2N" /> represents our two degrees of freedom.
          </p>
          <p>
            Pressure is defined as force over an area, so here we will derive the pressure on one wall of the box, meaning our "area" is <MathComponent math="L" />. To define force, we imagine a function <MathComponent math="F_{\text{particle}}(t)" /> that is the force exerted on the wall by a singular particle as a function of time. Beginning with Newton's second law, we find <MathComponent math="F = ma = \frac{dp}{dt}" />, where <MathComponent math="p" /> is momentum. We assume the collision is perfectly elastic, so the change in momentum of the particle from a collision with the wall is <MathComponent math="2mv_\perp" />, where <MathComponent math="v_\perp" /> is the component of the particle's velocity that is perpendicular to the wall. We also assume this collision happens in an infinitesimally small amount of time, so we use the Dirac delta function to express <MathComponent math="F_{\text{particle}}" /> as a function of time:
          </p>
          <MathComponent display math={String.raw`\begin{equation} F_{\text{particle}}(t) = 2mv_\perp\delta(t-t_i), \end{equation}`} />
          <p>
            where <MathComponent math="t_i" /> is the time at which a collision occurs.
          </p>
          <p>
            To find the average force on the wall, which is what we need to calculate pressure, we can take the time average of each collision's force function:
          </p>
          <MathComponent display math={String.raw`\begin{equation} F_{\text{avg}} = \frac{1}{\Delta t}\int_{t-\Delta t/2}^{t+\Delta t/2}2m\sum_{i=1}^Cv_{\perp,i}\delta(t-t_i)dt, \end{equation}`} />
          <p>
            where <MathComponent math="C" /> is the number of collisions that occurred in the time window <MathComponent math="\Delta t" />. An approximation we can make to simplify this integral is that all of the particles roughly move with some typical velocity <MathComponent math="\bar{v}" />. This would simplify our energy formula to just
          </p>
          <MathComponent display math={String.raw`\begin{equation} E = mN\bar{v}^2. \end{equation}`} />
          <p>
            Using this, we can pull out constants and simplify the integral to
          </p>
          <MathComponent display math={String.raw`\begin{equation} F_{\text{avg}} = \frac{2m\bar{v}}{\Delta t}\int_{t-\Delta t/2}^{t+\Delta t/2}\sum_{i=1}^C\delta(t-t_i)dt. \end{equation}`} />
          <p>
            Now, because the integral of the Dirac delta function is just 1, we rearrange the integral and evaluate it to find
          </p>
          <MathComponent display math={String.raw`\begin{equation} F_{\text{avg}} = \frac{2m\bar{v}}{\Delta t}C. \end{equation}`} />
          <p>
            In order to find <MathComponent math="C" />, the number of collisions in the time window <MathComponent math="\Delta t" />, we assume that each particle simply bounces straight off the wall, travels across the box, bounces off the other wall, and then returns. Thus, every particle will collide with the wall every <MathComponent math="\delta t = \frac{2L}{\bar{v}}" /> seconds. So the portion of the particles <MathComponent math="C" /> that collide with the wall in <MathComponent math="\Delta t" /> seconds is
          </p>
          <MathComponent display math={String.raw`\begin{equation} C = N\left(\frac{\Delta t}{\delta t}\right) = \frac{N\bar{v}\Delta t}{2L}. \end{equation}`} />
          <p>
            Plugging this into our expression for <MathComponent math="F_{\text{avg}}" /> gives
          </p>
          <MathComponent display math={String.raw`\begin{equation} F_{\text{avg}} = \frac{2m\bar{v}}{\Delta t}\left(\frac{N\bar{v}\Delta t}{2L}\right) = \frac{mN\bar{v}^2}{L}. \end{equation}`} />
          <p>
            Now we can use our definition of pressure of <MathComponent math="P = \frac{F_{\text{avg}}}{L}" /> to find
          </p>
          <MathComponent display math={String.raw`\begin{equation} P = \frac{mN\bar{v}^2}{L^2}. \end{equation}`} />
          <p>
            Here, we notice that the numerator is exactly our definition of the energy of the system <MathComponent math="E" />, and the denominator is exactly the volume of the square <MathComponent math="V = L^2" />. This simplifies nicely to <MathComponent math="P = \frac{E}{V}" />, which rearranges to become our ideal gas law,
          </p>
          <MathComponent display math={String.raw`\begin{equation} \boxed{PV = E}. \end{equation}`} />
          <p>
            However, this does not match the ideal gas law we all know, which is <MathComponent math="PV=nRT" />. Why? First, we need to define temperature. A very natural way to define temperature would be strictly through the average energy per particle,
          </p>
          <MathComponent display math={String.raw`\begin{equation} T = \frac{E}{N}. \end{equation}`} />
          <p>
            This works theoretically, but there is a unit mismatch with how we conventionally measure temperature. Here, <MathComponent math="T" /> would be measured in Joules, but in the real world, we measure temperature in Kelvin. To remedy this, we introduce a conversion factor. The Boltzmann constant (<MathComponent math="k_B" />) has units of Joules per Kelvin.
          </p>
          <p>
            By the equipartition theorem, each of our two spatial degrees of freedom contributes <MathComponent math="\frac{1}{2}k_BT" /> of energy per particle, meaning the total energy of our 2D system is exactly <MathComponent math="E = Nk_BT" />. Substituting this back into our pressure equation, our gas law becomes
          </p>
          <MathComponent display math={String.raw`\begin{equation} PV = Nk_BT. \end{equation}`} />
          <p>
            This is closer, but chemists and engineers generally use moles to measure the macroscopic amount of a substance, not the raw number of microscopic particles. Because there are Avogadro's number of particles in a mole (<MathComponent math="N_A \approx 6.022\times10^{23} \text{ particles/mole}" />), we can write <MathComponent math="N = nN_A" />, where <MathComponent math="n" /> is the number of moles. Now our ideal gas law becomes
          </p>
          <MathComponent display math={String.raw`\begin{equation} PV = nN_Ak_BT, \end{equation}`} />
          <p>
            and we can simply define the Universal Gas Constant as <MathComponent math="R = N_Ak_B" /> to arrive at the familiar ideal gas law,
          </p>
          <MathComponent display math={String.raw`\begin{equation} \boxed{PV = nRT}. \end{equation}`} />

          <InteractiveSandbox
            title="1.2 Simulation"
            sketch={idealGasSketch}
            controls={[
              { name: "volume", label: "Volume (Box Size)", min: 150, max: 400, step: 1, defaultValue: 350 },
              { name: "particles", label: "Number of Particles", min: 10, max: 1000, step: 10, defaultValue: 500 }
            ]}
          />
        </section>
      )}

      {/* Subsection 1.3 */}
      {currentView === '1.3' && (
        <section id="1.3">
          <h2>1.3 The First Law of Thermodynamics</h2>
          <p>
            We define the total energy of a system <MathComponent math="E" /> to be the weighted average of all the microstate energies, <MathComponent math="\epsilon_i" /> weighted by their corresponding probabilities, <MathComponent math="p_i" />,
          </p>
          <MathComponent display math={String.raw`\begin{equation} E=\sum_ip_i\epsilon_i. \end{equation}`} />
          <p>
            Taking the differential of this, we find the following.
          </p>
          <MathComponent display math={String.raw`\begin{equation} \mathrm dE=\sum_ip_i\mathrm d\epsilon_i+\sum_i\epsilon_i\mathrm dp_i. \end{equation}`} />
          <p>
            Thinking about what these two quantities mean physically, the first means that the probability of finding a particle in this microstate is remaining the same, but the energy of that microstate is changing. The only way to change the energy of a microstate is by doing work on it. Thus, we can write the following.
          </p>
          <MathComponent display math={String.raw`\begin{equation} \mathrm dE=\mathrm dW+\sum_i\epsilon_i\mathrm dp_i. \end{equation}`} />
          <p>
            Thinking about the second term, this means that the energy of a given microstate remains the same, but the probability of finding a particle in that microstate is changing. The only way to change that probability (making it more or less likely to find a particle in a higher energy state) is by adding/removing heat. Thus, we can write our first law that we know and love.
          </p>
          <MathComponent display math={String.raw`\begin{equation} \mathrm dE=\mathrm dW+\mathrm dQ. \end{equation}`} />
          <p>
            However, generally physicists use the sign convention that heat moving <i>into</i> a system is positive, and work being done <i>by</i> the system is positive. This results in the more common version of the first law.
          </p>
          <MathComponent display math={String.raw`\begin{equation} \mathrm dE=\mathrm dQ-\mathrm dW. \end{equation}`} />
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
          <h2>1.4 Specific Heats for a 2D Monatomic Gas</h2>
          <p>
            In thermodynamics it is very useful to know how much heat is needed to produce a given energy change in a system. For a constant volume process, we define the following.
          </p>
          <MathComponent display math={String.raw`\begin{equation} Q=c_v\Delta E\big |_V \end{equation}`} />
          <p>
            The quantity <MathComponent math="c_v" /> is a constant that defines the ratio of the heat input and the total change in energy. In the case of constant volume, all heat added to the system goes into increasing the energy of the system, so we know that
          </p>
          <MathComponent display math={String.raw`\begin{equation} c_v=1. \end{equation}`} />
          <p>
            However, for a constant pressure process the answer isn't so simple. Some of the heat that we add to the system goes into boundary work to increase the volume (such that the pressure is constant). This means that <MathComponent math="c_p>c_v" />.
          </p>
          <p>
            To find the value of <MathComponent math="c_p" /> we begin with the ideal gas law. If pressure is constant (<MathComponent math="P(t)=P_0" />), then we can write
          </p>
          <MathComponent display math={String.raw`\begin{equation} P_0V=E. \end{equation}`} />
          <p>
            Taking the differential of this, we find
          </p>
          <MathComponent display math={String.raw`\begin{equation} \mathrm dE=P_0\mathrm dV. \end{equation}`} />
          <p>
            We can plug this into our first law of thermodynamics
          </p>
          <MathComponent display math={String.raw`\begin{align} \mathrm dE&=\mathrm dQ-\mathrm dW\\ &\downarrow\nonumber\\ P_0\mathrm dV&=\mathrm dQ-\mathrm dW \end{align}`} />
          <p>
            If we think about what work is from a traditional physics standpoint, work is force times distance (<MathComponent math="W=Fx" />). Pressure is just force over area (<MathComponent math="P_0=\frac{F}{A}" />), so we can find the following equation.
          </p>
          <MathComponent display math={String.raw`\begin{equation} W=P_0Ax. \end{equation}`} />
          <p>
            Since pressure and area are constant, we can take the differential and find that
          </p>
          <MathComponent display math={String.raw`\begin{equation} \mathrm dW=P_0A\mathrm dx. \end{equation}`} />
          <p>
            The value <MathComponent math="A\mathrm dx" /> is simply equivalent to a small change in volume, so we can rewrite this equation as
          </p>
          <MathComponent display math={String.raw`\begin{equation} \mathrm dW=P_0\mathrm dV. \end{equation}`} />
          <p>
            Substituting this into our first law as well, we get
          </p>
          <MathComponent display math={String.raw`\begin{equation} P_0\mathrm dV=\mathrm dQ-P_0\mathrm dV\implies\mathrm dQ=2P_0\mathrm dV \end{equation}`} />
          <p>
            Converting this back to it's original form without the differentials, we find that
          </p>
          <MathComponent display math={String.raw`\begin{equation} Q=2P_0\Delta V=2\Delta E. \end{equation}`} />
          <p>
            Substituting this into our definition of <MathComponent math="c_p" />, we find
          </p>
          <MathComponent display math={String.raw`\begin{equation} c_p=\frac{Q}{\Delta E}=\frac{2\Delta E}{\Delta E}=2. \end{equation}`} />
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
