import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';

function FadeIn({ children, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setTimeout(() => setVisible(true), delay); } },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);
  return <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>{children}</div>;
}

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center px-6 pt-28 pb-20 text-center">
      <div className="max-w-2xl">
        <FadeIn>
          <div className="inline-block bg-donkey-brown/10 dark:bg-donkey-brown/20 text-donkey-brown dark:text-donkey-light px-4 py-1 rounded-full text-xs font-medium mb-6">
            AI-Powered Debugging
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-donkey-brown dark:text-donkey-light mb-4">
            Log<span className="text-donkey-dark dark:text-donkey-brown">AI</span>
          </h1>
          <p className="text-donkey-brown dark:text-donkey-light text-xl mb-2 font-semibold">
            ذكاء اصطناعي يحلل أخطاءك
          </p>
          <p className="text-donkey-light dark:text-gray-400 text-base mb-10 max-w-lg mx-auto leading-relaxed">
            الصق أي error log — من باكند، فرونت، Docker، أو أي لغة — واحصل على تحليل فوري بالعامية مع الكود المقترح.
          </p>
          <Link
            to="/analyze"
            className="inline-block bg-donkey-brown dark:bg-donkey-light text-ivory dark:text-gray-900 px-10 py-4 rounded-xl text-lg font-bold hover:bg-donkey-dark dark:hover:bg-donkey-brown transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
          >
            ابدأ التحليل
          </Link>
        </FadeIn>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-20 max-w-4xl w-full">
        {[
          { title: 'Paste & Analyze', desc: 'الصق الـ log مباشرة وحلل', icon: '📋' },
          { title: 'File Upload', desc: 'ارفع ملف logs كامل', icon: '📁' },
          { title: 'Multi-Language', desc: 'Python, JS, Java, Go, Rust, SQL', icon: '🌐' },
        ].map((f, i) => (
          <FadeIn key={i} delay={i * 150}>
            <div className="group bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 bg-donkey-brown/10 dark:bg-donkey-brown/20 rounded-xl flex items-center justify-center mb-4 text-xl group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="font-bold text-donkey-brown dark:text-donkey-light text-lg mb-1">{f.title}</h3>
              <p className="text-donkey-light dark:text-gray-400 text-sm">{f.desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
