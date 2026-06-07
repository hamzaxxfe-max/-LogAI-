import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import LandingPage from './pages/LandingPage';
import AnalyzePage from './pages/AnalyzePage';

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-donkey-brown text-ivory px-6 py-4">
      <div className="flex items-center justify-between">
        <Link to="/" className="text-2xl font-extrabold tracking-tight">LogAI</Link>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          )}
        </button>
        <div className="hidden lg:flex gap-6 text-sm font-medium">
          <Link to="/" className="hover:opacity-80 transition">Home</Link>
          <Link to="/analyze" className="hover:opacity-80 transition">Analyze</Link>
        </div>
      </div>
      {open && (
        <div className="lg:hidden mt-4 flex flex-col gap-2 border-t border-donkey-light pt-4">
          <Link to="/" onClick={() => setOpen(false)} className="hover:opacity-80 transition py-1">Home</Link>
          <Link to="/analyze" onClick={() => setOpen(false)} className="hover:opacity-80 transition py-1">Analyze</Link>
        </div>
      )}
    </nav>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/analyze" element={<AnalyzePage />} />
          </Routes>
        </main>
        <footer className="bg-donkey-dark text-ivory text-center text-xs py-3 opacity-70">
          LogAI — AI-Powered Error Analysis
        </footer>
      </div>
    </ErrorBoundary>
  );
}
