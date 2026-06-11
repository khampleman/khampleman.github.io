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
          <strong>Part I: The Microscopic Engine</strong>
          <ul>
            <li><a href="#1.1" className={currentView === '1.1' ? 'active' : ''} onClick={(e) => navigate(e, '1.1')}>1.1 The Newtonian Sandbox</a></li>
            <li><a href="#1.2" className={currentView === '1.2' ? 'active' : ''} onClick={(e) => navigate(e, '1.2')}>1.2 The Statistical Bridge</a></li>
            <li><a href="#1.3" className={currentView === '1.3' ? 'active' : ''} onClick={(e) => navigate(e, '1.3')}>1.3 The First Law</a></li>
            <li><a href="#1.4" className={currentView === '1.4' ? 'active' : ''} onClick={(e) => navigate(e, '1.4')}>1.4 Specific Heats</a></li>
          </ul>
        </li>
        <li>
          <strong>Part II: The Arrow of Time</strong>
          <ul>
            <li><a href="#2.1" className={currentView === '2.1' ? 'active' : ''} onClick={(e) => navigate(e, '2.1')}>2.1 Discretizing the Universe</a></li>
            <li><a href="#2.2" className={currentView === '2.2' ? 'active' : ''} onClick={(e) => navigate(e, '2.2')}>2.2 The Statistical Arrow</a></li>
            <li><a href="#2.3" className={currentView === '2.3' ? 'active' : ''} onClick={(e) => navigate(e, '2.3')}>2.3 Thermal Equilibrium</a></li>
            <li><a href="#2.4" className={currentView === '2.4' ? 'active' : ''} onClick={(e) => navigate(e, '2.4')}>2.4 The Illusion of Reversibility</a></li>
          </ul>
        </li>
        <li>
          <strong>Part III: Breaking the Ideal</strong>
          <ul>
            <li><a href="#3.1" className={currentView === '3.1' ? 'active' : ''} onClick={(e) => navigate(e, '3.1')}>3.1 Beyond Point Masses</a></li>
            <li><a href="#3.2" className={currentView === '3.2' ? 'active' : ''} onClick={(e) => navigate(e, '3.2')}>3.2 Condensation</a></li>
            <li><a href="#3.3" className={currentView === '3.3' ? 'active' : ''} onClick={(e) => navigate(e, '3.3')}>3.3 Macroscopic Phase Diagrams</a></li>
            <li><a href="#3.4" className={currentView === '3.4' ? 'active' : ''} onClick={(e) => navigate(e, '3.4')}>3.4 Tabulated Shortcuts</a></li>
          </ul>
        </li>
        <li>
          <strong>Part IV: Macroscopic Engines</strong>
          <ul>
            <li><a href="#4.1" className={currentView === '4.1' ? 'active' : ''} onClick={(e) => navigate(e, '4.1')}>4.1 Continuous Flow</a></li>
            <li><a href="#4.2" className={currentView === '4.2' ? 'active' : ''} onClick={(e) => navigate(e, '4.2')}>4.2 The Ultimate Limit</a></li>
            <li><a href="#4.3" className={currentView === '4.3' ? 'active' : ''} onClick={(e) => navigate(e, '4.3')}>4.3 Closed Cycles</a></li>
            <li><a href="#4.4" className={currentView === '4.4' ? 'active' : ''} onClick={(e) => navigate(e, '4.4')}>4.4 Open Cycles</a></li>
          </ul>
        </li>
      </ul>
    </aside>
  );
};
