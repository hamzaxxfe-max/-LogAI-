# LogAI — AI Error Log Analyzer

AI-powered error log analysis in Levantine Arabic. Paste any error log and get instant analysis with root cause, solution, and code fix.

## Setup

```bash
# 1. Backend
cd backend
python -m venv logai-venv
.\logai-venv\Scripts\activate
pip install -r requirements.txt

# 2. Environment
copy .env.example .env   # add your GEMINI_API_KEY

# 3. Frontend
cd ../frontend
npm install
npm run build

# 4. Run
cd ../backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8082
```

Open http://localhost:8082

## API

### `POST /api/analyze`
Analyze an error log.

```json
// Request
{ "log_text": "Traceback (most recent call last):\n  File \"app.py\", line 5, in <module>\n    print(1/0)\nZeroDivisionError: division by zero", "source": "paste" }

// Response
{
  "analysis": "**ملخص المشكلة**...",
  "source": "paste",
  "language": "python"
}
```

### `GET /api/health`
`{ "status": "ok" }`

**Rate limits:** `/analyze` = 20/min.

## Supported Languages
Python, JavaScript, Java, Go, Rust, Docker, Bash, SQL (auto-detected)

## Docker
```bash
docker build -t logai .
docker run -p 8082:8082 -e GEMINI_API_KEY=your_key logai
```

## Tech
FastAPI, React 18, Vite, Tailwind CSS, Google Gemini

## Architecture
```
LogAI/
├── backend/          # FastAPI (port 8082)
│   ├── app/
│   │   ├── main.py           # App setup, CORS, rate limiting
│   │   ├── limiter.py        # Rate limiter config
│   │   ├── routes/           # API endpoints
│   │   └── services/         # AI service (lazy Gemini client)
│   ├── .env.example
│   └── requirements.txt
├── frontend/         # React 18 + Vite + Tailwind
│   ├── src/
│   │   ├── pages/            # LandingPage, AnalyzePage
│   │   └── App.jsx
│   ├── vite.config.js        # Proxy /api -> 127.0.0.1:8082
│   └── package.json
└── Dockerfile        # Multi-stage (frontend build + backend)
```
