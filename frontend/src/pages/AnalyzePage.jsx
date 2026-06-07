import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function AnalyzePage() {
  const [logText, setLogText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const analyze = async () => {
    if (!logText.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ log_text: logText }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Error');
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold text-donkey-brown mb-6">Analyze Error Log</h2>

      <textarea
        value={logText}
        onChange={(e) => setLogText(e.target.value)}
        rows={10}
        placeholder="الصق الـ error log هنا..."
        className="w-full p-4 rounded-xl border border-donkey-brown/30 bg-white/80 text-donkey-dark placeholder-donkey-light/60 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-donkey-brown/50 resize-y"
      />

      <div className="mt-4 flex gap-3 flex-wrap">
        <button
          onClick={analyze}
          disabled={loading || !logText.trim()}
          className="bg-donkey-brown text-ivory px-8 py-3 rounded-xl font-bold hover:bg-donkey-dark transition disabled:opacity-40 shadow"
        >
          {loading ? 'جارٍ التحليل...' : 'حلل'}
        </button>
      </div>

      {error && (
        <div className="mt-6 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-8 bg-white/70 rounded-xl border border-donkey-brown/20 p-6 shadow-sm">
          <div className="flex gap-2 mb-4">
            <span className="bg-donkey-brown/10 text-donkey-brown px-3 py-1 rounded-full text-xs font-semibold">
              {result.language}
            </span>
            <span className="bg-donkey-brown/10 text-donkey-brown px-3 py-1 rounded-full text-xs font-semibold">
              {result.source}
            </span>
          </div>
          <div className="prose prose-donkey-brown max-w-none text-sm leading-relaxed text-donkey-dark">
            <ReactMarkdown>{result.analysis}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}
