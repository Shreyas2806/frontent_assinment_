import React, { useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Insights from './pages/Insights';
import useStore from './store/useStore';

/**
 * App root — handles layout and page routing via Zustand state.
 * Initializes dark mode from persisted state on mount.
 */
const App = () => {
  const { activePage, initDarkMode } = useStore();

  // Initialize dark mode from persisted localStorage state
  useEffect(() => {
    initDarkMode();
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return <Transactions />;
      case 'insights':
        return <Insights />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-surface-100 dark:bg-surface-950 transition-colors duration-300">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Layout */}
      <div className="lg:pl-64 min-h-screen flex flex-col">
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;
