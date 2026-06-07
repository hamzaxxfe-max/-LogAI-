import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { Loader2, AlertTriangle } from '../lib/icons';

export default function AnalyzePage() {
  const [logText, setLogText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const resultRef = useRef(null);

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [result]);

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
      if (!res.ok) {
        if (res.status === 422) throw new Error('الرجاء إدخال log أطول.');
        else if (res.status === 429) throw new Error('عدد الطلبات كبير جداً. انتظر قليلاً.');
        else throw new Error(data.detail || 'خطأ في التحليل');
      }
      setResult(data);
    } catch (e) {
      if (e.message === 'Failed to fetch') {
        setError('لا يمكن الاتصال بالخادم. تأكد من تشغيل الخادم على المنفذ 8082.');
      } else {
        setError(e.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      analyze();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 pt-24 pb-12">
      <div className="mb-8">
        <div className="inline-block bg-donkey-brown/10 dark:bg-donkey-brown/20 text-donkey-brown dark:text-donkey-light px-4 py-1 rounded-full text-xs font-medium mb-4">
          Error Analysis
        </div>
        <h2 className="text-3xl font-bold text-donkey-brown dark:text-donkey-light">
          Analyze Error Log
        </h2>
        <p className="text-donkey-light dark:text-gray-400 text-sm mt-2">
          Paste any error log — backend, frontend, Docker, any language — and get instant analysis.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700">
        <textarea
          value={logText}
          onChange={(e) => setLogText(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={10}
          placeholder="الصق الـ error log هنا..."
          className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-600 bg-transparent text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-donkey-brown/50 dark:focus:ring-donkey-light/50 resize-y transition"
        />
        <div className="mt-4 flex items-center gap-3">
          <button
            onClick={analyze}
            disabled={loading || !logText.trim()}
            className="bg-donkey-brown dark:bg-donkey-light text-ivory dark:text-gray-900 px-8 py-3 rounded-xl font-bold hover:bg-donkey-dark dark:hover:bg-donkey-brown transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-md hover:shadow-lg active:scale-[0.98] flex items-center gap-2"
          >
            {loading ? <><Loader2 size={18} className="animate-spin" /> جارٍ التحليل...</> : 'حلل'}
          </button>
          <span className="text-xs text-gray-400 dark:text-gray-500">Ctrl+Enter ↵</span>
        </div>
      </div>

      {error && (
        <div className="mt-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 p-4 rounded-xl flex items-start gap-3 animate-fadeIn">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      {loading && (
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-12 text-center animate-fadeIn">
          <Loader2 size={36} className="animate-spin text-donkey-brown dark:text-donkey-light mx-auto mb-4" />
          <div className="h-1.5 w-40 bg-gray-200 dark:bg-gray-600 rounded-full mx-auto mb-3 overflow-hidden">
            <div className="h-full w-1/3 bg-donkey-brown dark:bg-donkey-light rounded-full animate-pulse" />
          </div>
          <p className="text-gray-400 dark:text-gray-500 text-sm">جارٍ تحليل الـ log...</p>
        </div>
      )}

      {result && (
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-6 animate-fadeIn" ref={resultRef}>
          <div className="flex flex-wrap gap-2 mb-5 pb-4 border-b border-gray-100 dark:border-gray-700">
            {result.language && (
              <span className="bg-donkey-brown/10 dark:bg-donkey-brown/20 text-donkey-brown dark:text-donkey-light px-3 py-1 rounded-full text-xs font-semibold">
                {result.language}
              </span>
            )}
            {result.source && (
              <span className="bg-donkey-brown/10 dark:bg-donkey-brown/20 text-donkey-brown dark:text-donkey-light px-3 py-1 rounded-full text-xs font-semibold">
                {result.source}
              </span>
            )}
          </div>
          <div className="prose dark:prose-invert prose-donkey-brown max-w-none text-sm leading-relaxed">
            <ReactMarkdown>{result.analysis || result.result || ''}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}
