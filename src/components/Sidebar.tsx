

export const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-title">Applied Mathematics & Physics</div>
      <ul className="sidebar-menu">
        <li>
          <strong>Part I: Thermodynamics</strong>
          <ul>
            <li><a href="#" className="active">1. The First Law and Equipartition</a></li>
            <li><a href="#">2. The Second Law</a></li>
          </ul>
        </li>
        <li>
          <strong>Part II: Quantum Mechanics</strong>
          <ul>
            <li><a href="#">3. Wave-Particle Duality</a></li>
            <li><a href="#">4. The Schrödinger Equation</a></li>
          </ul>
        </li>
      </ul>
    </aside>
  );
};
