import React from 'react';

export const PAGES = [
  '1.1', '1.2', '1.3', '1.4',
  '2.1', '2.2', '2.3', '2.4',
  '3.1', '3.2', '3.3', '3.4',
  '4.1', '4.2', '4.3', '4.4'
];

interface PaginationProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ currentView, setCurrentView }) => {
  const currentIndex = PAGES.indexOf(currentView);

  const goToPage = (index: number) => {
    if (index >= 0 && index < PAGES.length) {
      setCurrentView(PAGES[index]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="pagination-container">
      <button 
        className="pagination-btn" 
        onClick={() => goToPage(currentIndex - 1)}
        disabled={currentIndex <= 0}
      >
        &laquo; Previous
      </button>

      <select 
        className="pagination-select"
        value={currentView}
        onChange={(e) => goToPage(PAGES.indexOf(e.target.value))}
      >
        {PAGES.map(page => (
          <option key={page} value={page}>Section {page}</option>
        ))}
      </select>

      <button 
        className="pagination-btn" 
        onClick={() => goToPage(currentIndex + 1)}
        disabled={currentIndex >= PAGES.length - 1}
      >
        Next &raquo;
      </button>
    </div>
  );
};
