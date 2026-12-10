import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Detection from './pages/Detection';
import Dashboard from './pages/Dashboard';
import HistoryPage from './pages/History';
import ModelInfo from './pages/ModelInfo';
import About from './pages/About';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [initialDetectionMode, setInitialDetectionMode] = useState('image');

  const renderCurrentPage = () => {
    switch (activePage) {
      case 'home':
        return (
          <Home 
            setActivePage={setActivePage} 
            setInitialDetectionMode={setInitialDetectionMode} 
          />
        );
      case 'detect':
        return (
          <Detection 
            initialMode={initialDetectionMode} 
          />
        );
      case 'dashboard':
        return (
          <Dashboard 
            setActivePage={setActivePage} 
            setInitialDetectionMode={setInitialDetectionMode} 
          />
        );
      case 'history':
        return <HistoryPage />;
      case 'model':
        return <ModelInfo />;
      case 'about':
        return <About />;
      default:
        return (
          <Home 
            setActivePage={setActivePage} 
            setInitialDetectionMode={setInitialDetectionMode} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050814] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Navbar */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Main Content Area */}
      <main className="flex-1 pt-6 pb-16">
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}
