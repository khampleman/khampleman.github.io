import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Part1 } from './chapters/Part1';
import { Part2 } from './chapters/Part2';
import { Part3 } from './chapters/Part3';
import { Part4 } from './chapters/Part4';
import { Pagination } from './components/Pagination';

function App() {
  const [currentView, setCurrentView] = useState('1.1');

  return (
    <div className="app-container">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="content-container">
        {currentView.startsWith('1') && <Part1 currentView={currentView} />}
        {currentView.startsWith('2') && <Part2 currentView={currentView} />}
        {currentView.startsWith('3') && <Part3 currentView={currentView} />}
        {currentView.startsWith('4') && <Part4 currentView={currentView} />}
        <Pagination currentView={currentView} setCurrentView={setCurrentView} />
      </main>
    </div>
  );
}

export default App;
