import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import LandingPage from './pages/LandingPage';
import AnalyzePage from './pages/AnalyzePage';

function useDarkMode() {
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('logai-dark');
      if (saved !== null) return saved === 'true';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('logai-dark', dark);
  }, [dark]);

  return [dark, () => setDark((d) => !d)];
}

function Nav({ dark, onToggleDark }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-donkey-brown/95 dark:bg-gray-900/95 backdrop-blur-md text-ivory px-6 py-3 shadow-lg">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:rotate-12 transition-transform duration-300"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
          <span className="text-2xl font-extrabold tracking-tight">LogAI</span>
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleDark}
            className="p-2 rounded-lg hover:bg-white/10 transition"
            aria-label="Toggle theme"
          >
            {dark ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            )}
          </button>
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            )}
          </button>
          <div className="hidden lg:flex gap-6 text-sm font-medium">
            <Link to="/" className="hover:opacity-80 transition">Home</Link>
            <Link to="/analyze" className="hover:opacity-80 transition">Analyze</Link>
          </div>
        </div>
      </div>
      {open && (
        <div className="lg:hidden mt-3 flex flex-col gap-2 border-t border-white/20 pt-3 animate-fadeIn">
          <Link to="/" onClick={() => setOpen(false)} className="hover:opacity-80 transition py-1">Home</Link>
          <Link to="/analyze" onClick={() => setOpen(false)} className="hover:opacity-80 transition py-1">Analyze</Link>
        </div>
      )}
    </nav>
  );
}

export default function App() {
  const [dark, toggleDark] = useDarkMode();

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-ivory dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Nav dark={dark} onToggleDark={toggleDark} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/analyze" element={<AnalyzePage />} />
          </Routes>
        </main>
        <footer className="bg-donkey-dark dark:bg-gray-800 text-ivory dark:text-gray-400 text-center text-xs py-3 opacity-70">
          LogAI — AI-Powered Error Analysis
        </footer>
      </div>
    </ErrorBoundary>
  );
}
