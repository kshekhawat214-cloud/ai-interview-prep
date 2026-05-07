<div align="center">

# 🤖 AI Interview Prep Platform

### _The Future of AI-Powered Recruitment Preparation_

[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Next.js](https://img.shields.io/badge/Next.js-14+-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.0+-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Redis](https://img.shields.io/badge/Redis-7.0+-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docker.com)

> A cinematic, enterprise-grade AI interview preparation ecosystem powered by multi-agent LLMs, real-time voice AI, and adaptive intelligence — built to feel like the future of recruitment.

</div>

---

## ✨ Overview

**AI Interview Prep** is a full-stack, production-ready platform that simulates the complete recruitment lifecycle using advanced AI. From AI-driven mock interviews and live coding sandboxes to voice-based interaction and recruiter-grade analytics — every feature is designed to give candidates a genuine edge.

The platform combines:
- 🧠 **Multi-Agent AI System** (LangChain + LangGraph + CrewAI)
- 🎙️ **Real-Time Voice AI** (Whisper + ElevenLabs + WebRTC)
- 📄 **Intelligent Resume Analysis** with ATS scoring
- 💻 **Live Coding Interviews** (Monaco Editor + isolated execution)
- 📊 **Recruiter-Grade Analytics Dashboard**
- 🧬 **Persistent AI Memory** with vector embeddings (ChromaDB)

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (Next.js 14)                 │
│   React · TypeScript · TailwindCSS · Framer Motion      │
└───────────────────┬─────────────────────────────────────┘
                    │  REST + WebSockets
┌───────────────────▼─────────────────────────────────────┐
│                  BACKEND (FastAPI + Python)               │
│  AsyncIO · JWT Auth · WebSocket Manager · Celery Tasks  │
├────────────┬──────────────┬──────────────┬──────────────┤
│  AI Engine │ Voice Service│Resume Service│  Code Engine │
│  LangGraph │   Whisper    │  PDF Parser  │    Monaco    │
│  LangChain │  ElevenLabs  │ NLP Extractor│  Sandboxed  │
└──────┬─────┴──────┬───────┴──────┬───────┴──────────────┘
       │            │              │
┌──────▼────┐ ┌─────▼────┐ ┌──────▼─────┐ ┌─────────────┐
│  MongoDB  │ │  Redis   │ │ PostgreSQL │ │  ChromaDB   │
│  (NoSQL)  │ │ (Cache)  │ │   (Auth)   │ │  (Vectors)  │
└───────────┘ └──────────┘ └────────────┘ └─────────────┘
```

---

## 🚀 Features

### 🤖 AI Interview Engine
- **7 Interview Modes**: HR, Technical, Behavioral, Coding, Voice, Stress, Company-Specific
- **Adaptive Questioning** — dynamically adjusts difficulty based on real-time performance
- **Conversational Memory** — AI remembers context across entire sessions
- **Recruiter Behavior Simulation** — follow-up questions, pressure testing, tone analysis

### 🧠 Multi-Agent AI System
| Agent | Role |
|-------|------|
| `ResumeAnalyzerAgent` | Parses, evaluates, and ATS-scores resumes |
| `TechnicalInterviewerAgent` | Conducts deep technical Q&A |
| `HRInterviewerAgent` | Soft skills, culture fit, behavioral evaluation |
| `CodingEvaluatorAgent` | Reviews code quality, complexity, edge cases |
| `CommunicationAnalyzerAgent` | Fluency, filler words, tone, confidence |
| `RecommendationAgent` | Personalized roadmap generation |
| `AIMentorAgent` | Long-term coaching and growth tracking |
| `ATSOptimizationAgent` | Resume keyword alignment for target roles |

### 🎙️ Voice AI System
- **Speech-to-Text**: Whisper (local) / Deepgram (cloud)
- **Text-to-Speech**: ElevenLabs with emotion-aware synthesis
- **Real-Time Streaming**: WebRTC + WebSockets, sub-300ms latency
- **Interruption Handling** & multilingual support

### 📄 Resume Intelligence
- Multi-format parsing (PDF, DOCX)
- Skill extraction & experience level detection
- ATS compatibility scoring
- Gap analysis & improvement suggestions
- Company-specific keyword alignment

### 💻 Coding Interview Engine
- Monaco Editor (VS Code in browser)
- 5 languages: Python, Java, C++, JavaScript, Go
- Isolated container execution
- Hidden test cases, complexity analysis, plagiarism detection

### 📊 Analytics Dashboard
- Interview history & skill progression graphs
- Confidence scoring & communication heatmaps
- AI-generated recruiter readiness score
- Company-specific performance benchmarks

---

## 🗂️ Project Structure

```
ai-interview-prep/
├── backend/                        # FastAPI Python Backend
│   ├── app/
│   │   ├── api/
│   │   │   └── routers/            # API route handlers
│   │   │       ├── auth.py         # JWT authentication
│   │   │       ├── interview.py    # Interview sessions
│   │   │       ├── resume.py       # Resume analysis
│   │   │       └── health.py       # Health checks
│   │   ├── core/
│   │   │   ├── config.py           # App configuration
│   │   │   ├── security.py         # Auth & JWT
│   │   │   ├── database.py         # DB connections
│   │   │   └── vector_db.py        # ChromaDB vector store
│   │   ├── services/
│   │   │   ├── interview_agent.py  # Multi-agent orchestration
│   │   │   ├── resume_analyzer.py  # Resume AI pipeline
│   │   │   └── voice_service.py    # Voice AI integration
│   │   └── models/                 # Pydantic data models
│   └── requirements.txt
├── frontend/                       # Next.js 14 Frontend
│   ├── src/
│   │   ├── app/                    # Next.js App Router pages
│   │   ├── components/             # Reusable UI components
│   │   ├── hooks/                  # Custom React hooks
│   │   ├── lib/                    # Utilities & API clients
│   │   └── store/                  # Zustand state management
│   ├── public/                     # Static assets
│   └── package.json
├── infrastructure/
│   └── docker-compose.yml          # Full stack orchestration
└── README.md
```

---

## ⚙️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| Next.js 14 | React framework with App Router |
| TypeScript | Type safety |
| TailwindCSS | Utility-first styling |
| Framer Motion | Cinematic animations |
| Zustand | Lightweight state management |
| TanStack Query | Server state & caching |
| Axios | HTTP client |

### Backend
| Technology | Purpose |
|-----------|---------|
| FastAPI | Async REST + WebSocket API |
| Python 3.11+ | Core backend language |
| LangChain / LangGraph | LLM orchestration |
| MongoDB | Interview sessions & analytics |
| PostgreSQL | Auth & structured data |
| Redis | Caching, queues, sessions |
| ChromaDB | Vector embeddings & RAG |
| Celery | Async task processing |
| Whisper | Speech-to-text |
| ElevenLabs | Text-to-speech |

### Infrastructure
| Technology | Purpose |
|-----------|---------|
| Docker Compose | Local development stack |
| Kubernetes | Production orchestration |
| GitHub Actions | CI/CD pipeline |
| AWS S3 | File storage (resumes, reports) |

---

## 🛠️ Local Development Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- Docker & Docker Compose
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/ai-interview-prep.git
cd ai-interview-prep
```

### 2. Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your API keys and database credentials

# Start the backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.local.example .env.local
# Edit with your API endpoints

# Start the frontend
npm run dev
```

### 4. Start All Services with Docker
```bash
cd infrastructure
docker-compose up -d
```

This starts:
- MongoDB on `27017`
- PostgreSQL on `5432`
- Redis on `6379`

---

## 🔐 Environment Variables

Create a `.env` file in the `backend/` directory. **Never commit this file.**

```env
# Application
SECRET_KEY=your-super-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Databases
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=ai_interview_prep
POSTGRES_URL=postgresql://user:pass@localhost:5432/db
REDIS_URL=redis://localhost:6379

# AI APIs
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
GOOGLE_AI_API_KEY=...

# Voice AI
ELEVENLABS_API_KEY=...
DEEPGRAM_API_KEY=...

# Storage
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=...
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📜 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ to make AI-powered interview prep accessible to everyone**

_Feel free to ⭐ this repo if you find it useful!_

</div>
