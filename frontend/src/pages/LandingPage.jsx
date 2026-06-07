import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
      <div className="max-w-2xl">
        <h1 className="text-5xl font-extrabold text-donkey-brown mb-4">
          Log<span className="text-donkey-dark">AI</span>
        </h1>
        <p className="text-donkey-brown text-xl mb-2 font-semibold">
          ذكاء اصطناعي يحلل أخطاءك
        </p>
        <p className="text-donkey-light text-base mb-10 max-w-lg mx-auto">
          الصق أي error log — من باكند، فرونت، Docker، أو أي لغة — واحصل على تحليل فوري بالعامية مع الكود المقترح.
        </p>
        <Link
          to="/analyze"
          className="inline-block bg-donkey-brown text-ivory px-10 py-4 rounded-xl text-lg font-bold hover:bg-donkey-dark transition shadow-lg"
        >
          ابدأ التحليل
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-20 max-w-4xl w-full">
        {[
          { title: 'Paste & Analyze', desc: 'الصق الـ log مباشرة' },
          { title: 'File Upload', desc: 'ارفع ملف logs كامل' },
          { title: 'Multi-Language', desc: 'Python, JS, Java, Go, Rust, SQL والمزيد' },
        ].map((f) => (
          <div key={f.title} className="bg-white/60 p-6 rounded-xl border border-donkey-brown/20 shadow-sm">
            <h3 className="font-bold text-donkey-brown text-lg mb-1">{f.title}</h3>
            <p className="text-donkey-light text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
