import { Routes, Route, Link } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AnalyzePage from './pages/AnalyzePage';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-donkey-brown text-ivory px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-extrabold tracking-tight">LogAI</Link>
        <div className="flex gap-6 text-sm font-medium">
          <Link to="/" className="hover:opacity-80 transition">Home</Link>
          <Link to="/analyze" className="hover:opacity-80 transition">Analyze</Link>
        </div>
      </nav>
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
  );
}
