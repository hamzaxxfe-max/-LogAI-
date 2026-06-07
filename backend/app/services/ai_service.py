import os
from functools import lru_cache
from pathlib import Path
from dotenv import load_dotenv

load_dotenv(Path(__file__).parent.parent.parent / ".env")

SYSTEM_PROMPT = """أنت خبير تحليل أخطاء برمجي. دورك تحلل الـ error logs وتشرحها بلغة عامية مفهومة.
للأخطاء بالكود، اشرحها بالعامية الأردنية. لكل خطأ قدم:

1. **ملخص المشكلة** — شو صار بالضبط؟ (بالعامية)
2. **السبب الجذري** — ليش صار هيك؟ (تحليل فني دقيق)
3. **الحل المقترح** — شو تعمل عشان تصلحه؟ (خطوات عملية)
4. **الكود المقترح** — قطعة كود جاهزة للحل (إذا كان مناسب)
5. **مصادر/روابط** — روابط لـ docs أو Stack Overflow

حلل الأخطاء من أي لغة: Python, JavaScript, Java, Go, Rust, C++, Bash, Docker, SQL.
إذا كان الـ log واضح، قدم تحليل دقيق. إذا كان غامض، اسأل عن التفاصيل الناقصة."""

@lru_cache(maxsize=1)
def _get_client():
    from google import genai
    return genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def analyze_log(log_text: str, source: str = "paste") -> dict:
    try:
        client = _get_client()
        prompt = f"""مصدر الـ log: {source}
الـ log:
```
{log_text}
```

قدم تحليل كامل حسب التعليمات أعلاه."""

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
            config={
                "system_instruction": SYSTEM_PROMPT,
                "max_output_tokens": 4096,
                "temperature": 0.3,
                "thinking_config": {"thinking_budget": 0},
            }
        )
        text = response.text
    except Exception:
        return {
            "analysis": "**خطأ في الاتصال بالذكاء الاصطناعي**\n\nتعذر الاتصال بخدمة التحليل. تأكد من أن مفتاح API صحيح ومن اتصالك بالإنترنت.",
            "source": source,
            "language": _detect_language(log_text),
        }

    return {
        "analysis": text,
        "source": source,
        "language": _detect_language(log_text),
    }

def _detect_language(log_text: str) -> str:
    keywords = {
        "python": ["Traceback", "File \"", "SyntaxError", "ImportError", "ModuleNotFoundError"],
        "javascript": ["TypeError", "ReferenceError", "SyntaxError", "Uncaught", "npm ERR"],
        "java": ["Exception", "at com.", "java.lang", "NullPointerException"],
        "go": ["panic:", "fatal error", "goroutine"],
        "rust": ["panicked", "error[E", "thread '"],
        "docker": ["Error response from daemon", "container", "docker-compose"],
        "bash": ["command not found", "permission denied", "No such file"],
        "sql": ["ERROR 1062", "syntax error", "deadlock"],
    }
    lower = log_text.lower()
    for lang, sigs in keywords.items():
        for sig in sigs:
            if sig.lower() in lower:
                return lang
    return "unknown"
