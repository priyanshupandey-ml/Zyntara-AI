# Zyntara A.I. — Hotel Business Management Platform

3rd-year mini project. Zyntara A.I. is an AI-powered platform for hotel management. It has two parts:

| Part | Folder | Stack | Purpose |
|------|--------|-------|---------|
| **Dashboard (frontend)** | `zyntara-src/zyntara` | React 18 + Vite | Multi-agent chat dashboard for hotel managers |
| **Booking Agent (backend)** | `Booking Agent1/Booking Agent` | Python, FastAPI, LangChain, Groq, SQLAlchemy, PostgreSQL | Conversational room-booking agent with a real database |

The project reports are included: `Project Report.docx`, `Zyntara_Mini_Project_Report.docx`, `Mini Project file Format Vth Sem.pdf`.

---

## 1. Frontend — Zyntara Dashboard

A single-page React app with three specialised AI agents. Each has its own chat, quick prompts, system prompt and sample metrics.

| Agent | Role |
|-------|------|
| **BookMind** | Room booking intelligence: availability, dynamic pricing, guest profiling, upselling |
| **StaffCore** | Staff management: shift scheduling, performance, payroll, training |
| **RevMax** | OTA & commission optimizer |

Agents are defined in `src/constants/agents.js`. Responses are streamed token by token from the Claude API (`src/services/claudeApi.js`).

### Structure
```
zyntara-src/zyntara/
├── index.html, vite.config.js, package.json
└── src/
    ├── App.jsx, main.jsx
    ├── components/
    │   ├── agents/   AgentCard, AgentSection, MetricBar
    │   ├── chat/     ChatInterface, ChatInput, MessageBubble
    │   ├── layout/   NavBar, Sidebar, MainPanel
    │   └── shared/   PulseRing, QuickPrompts
    ├── constants/    agents.js, theme.js
    ├── hooks/        useChat.js, useHistory.js
    └── services/     claudeApi.js
```

### Run
```bash
cd zyntara-src/zyntara
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
```

> **Note:** `claudeApi.js` calls `https://api.anthropic.com/v1/messages` directly from the browser and sends no API key or auth header. It will not work as-is. To make it work, route the call through a backend proxy that adds your key. Never put an API key in frontend code.

---

## 2. Backend — Hotel Booking Agent

An LLM agent (LangChain `create_agent` + Groq `openai/gpt-oss-20b`) that talks to guests, checks room availability and books rooms. The agent has two tools:

- `find_available_rooms_tool`: given check-in and check-out dates, returns the rooms that are free.
- `book_room_execution_tool`: creates the reservation once it has the guest's name, email, phone, room and dates.

Conversation history is kept per session in a `BookingState` object. The session store is in memory, so use Redis or a database for production.

### Layered architecture
```
Booking Agent/
├── Agents/         booking_agent.py (LLM agent + prompt), booking_state.py (chat memory)
├── tools/bookings/ check_avail.py, book_tool.py     (LangChain tools)
├── services/       booking, availability, pricing, room business logic
├── repositories/   room, reservation, customer DB access
├── models/         room, reservation, customer
├── database/       conncetion.py (SQLAlchemy engine/session), seed.py
├── FastAPI/        main.py (app + CORS), routes.py, schemas.py
├── utils/          helpers.py, validators.py
└── main2.py        scripts for manual testing
```

### API endpoints (prefix `/api`)
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/availability` | Available rooms for a date range |
| POST | `/api/bookings` | Create a booking directly |
| POST | `/api/chat` | Chat with the booking agent |

Interactive docs are at `http://localhost:8000/docs` once the server is running.

### Setup
```bash
cd "Booking Agent1/Booking Agent"
python -m venv venv && venv\Scripts\activate     # Windows
pip install fastapi uvicorn sqlalchemy psycopg[binary] python-dotenv \
            langchain langchain-core langchain-groq langgraph pydantic

cp .env.example .env     # then fill in the values
```

`.env`:
```
DB_URL=postgresql://user:password@localhost:5432/dbname
GROQ_API_KEY=your_groq_key        # https://console.groq.com
```

Create the tables and seed rooms with `database/seed.py`, then start the API:
```bash
uvicorn FastAPI.main:app --reload --port 8000
```
CORS allows `http://localhost:5173`, which is the Vite dev server.

---

## Security notes
- `.env` files and `*.zip` are git-ignored, so keep secrets out of the repo.
- Rotate any API key that was ever committed or shared.

## Author
Priyanshu Pandey — 3rd Year Mini Project
