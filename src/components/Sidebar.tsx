import React from 'react';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const navigate = (e: React.MouseEvent, view: string) => {
    e.preventDefault();
    setCurrentView(view);
    // Smooth scroll to the section if it is on the page
    setTimeout(() => {
      const el = document.getElementById(view);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 0);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-title">Interactive Physics</div>
      <ul className="sidebar-menu">
        <li>
          <strong>Part I: Kinetic Theory of Gases</strong>
          <ul>
            <li><a href="#1.1" className={currentView === '1.1' ? 'active' : ''} onClick={(e) => navigate(e, '1.1')}>1.1 2D Elastic Collisions and Macroscopic Pressure</a></li>
            <li><a href="#1.2" className={currentView === '1.2' ? 'active' : ''} onClick={(e) => navigate(e, '1.2')}>1.2 The Equipartition Theorem and the Ideal Gas Law</a></li>
            <li><a href="#1.3" className={currentView === '1.3' ? 'active' : ''} onClick={(e) => navigate(e, '1.3')}>1.3 Internal Energy and the First Law of Thermodynamics</a></li>
            <li><a href="#1.4" className={currentView === '1.4' ? 'active' : ''} onClick={(e) => navigate(e, '1.4')}>1.4 Specific Heat at Constant Volume and Pressure</a></li>
          </ul>
        </li>
        <li>
          <strong>Part II: Statistical Thermodynamics</strong>
          <ul>
            <li><a href="#2.1" className={currentView === '2.1' ? 'active' : ''} onClick={(e) => navigate(e, '2.1')}>2.1 Phase Space and Microstates</a></li>
            <li><a href="#2.2" className={currentView === '2.2' ? 'active' : ''} onClick={(e) => navigate(e, '2.2')}>2.2 Boltzmann Entropy and the Thermodynamic Limit</a></li>
            <li><a href="#2.3" className={currentView === '2.3' ? 'active' : ''} onClick={(e) => navigate(e, '2.3')}>2.3 The Statistical Definition of Temperature</a></li>
            <li><a href="#2.4" className={currentView === '2.4' ? 'active' : ''} onClick={(e) => navigate(e, '2.4')}>2.4 Free Expansion and the Second Law of Thermodynamics</a></li>
          </ul>
        </li>
        <li>
          <strong>Part III: Real Gases and Phase Transitions</strong>
          <ul>
            <li><a href="#3.1" className={currentView === '3.1' ? 'active' : ''} onClick={(e) => navigate(e, '3.1')}>3.1 Intermolecular Forces and the van der Waals Equation</a></li>
            <li><a href="#3.2" className={currentView === '3.2' ? 'active' : ''} onClick={(e) => navigate(e, '3.2')}>3.2 The Ising Model and Condensation</a></li>
            <li><a href="#3.3" className={currentView === '3.3' ? 'active' : ''} onClick={(e) => navigate(e, '3.3')}>3.3 Macroscopic P-v and T-s Phase Diagrams</a></li>
            <li><a href="#3.4" className={currentView === '3.4' ? 'active' : ''} onClick={(e) => navigate(e, '3.4')}>3.4 Thermodynamic Property Tables</a></li>
          </ul>
        </li>
        <li>
          <strong>Part IV: Macroscopic Thermodynamic Cycles</strong>
          <ul>
            <li><a href="#4.1" className={currentView === '4.1' ? 'active' : ''} onClick={(e) => navigate(e, '4.1')}>4.1 Open Systems and Enthalpy</a></li>
            <li><a href="#4.2" className={currentView === '4.2' ? 'active' : ''} onClick={(e) => navigate(e, '4.2')}>4.2 The Carnot Cycle and Maximum Efficiency</a></li>
            <li><a href="#4.3" className={currentView === '4.3' ? 'active' : ''} onClick={(e) => navigate(e, '4.3')}>4.3 Closed Cycles: Otto and Diesel</a></li>
            <li><a href="#4.4" className={currentView === '4.4' ? 'active' : ''} onClick={(e) => navigate(e, '4.4')}>4.4 Open Cycles: Brayton and Rankine</a></li>
          </ul>
        </li>
      </ul>
    </aside>
  );
};
