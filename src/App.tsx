
import { Sidebar } from './components/Sidebar';
import { Chapter1 } from './chapters/Chapter1';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="content-container">
        <Chapter1 />
      </main>
    </div>
  );
}

export default App;
