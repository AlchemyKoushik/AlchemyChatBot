# Alchemy Research Website Assistant Chatbot

A premium floating website assistant for Alchemy Research & Analytics, built for guided conversations, lead capture, and future AI expansion.

## What This Includes

- React + Vite + TailwindCSS + Framer Motion frontend
- FastAPI backend with structured validation and JSON storage
- Config-driven question and answer flow
- Floating launcher, unread indicator, auto-open, minimize, dismiss, and session persistence
- Lead form submission to `backend/data/leads.json`
- Future-ready AI placeholder architecture for OpenAI integration
- Windows launcher via `start_alchemy_chatbot.bat`

## Folder Structure

```text
alchemy-chatbot/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── config.py
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── services.py
│   │   └── storage.py
│   ├── data/
│   │   ├── chatbot_config.json
│   │   └── leads.json
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/chat/
│   │   ├── config/
│   │   ├── data/
│   │   ├── lib/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── start_alchemy_chatbot.bat
└── README.md
```

## Local Setup

### Requirements

- Node.js 20+
- Python 3.11 preferred
- npm
- Windows PowerShell or Command Prompt

### Quick Start

Run:

```bat
start_alchemy_chatbot.bat
```

This launcher will:

1. Create the backend virtual environment if missing
2. Install backend dependencies
3. Install frontend dependencies if `node_modules` is missing
4. Start FastAPI on `http://localhost:8000`
5. Start Vite on `http://localhost:5173`
6. Open the frontend automatically in your browser

## Manual Terminal Commands

### Backend

```powershell
cd backend
py -3.11 -m venv .venv
.venv\Scripts\python -m pip install --upgrade pip
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

### Frontend

```powershell
cd frontend
npm install
npm run dev -- --host 127.0.0.1 --port 5173
```

## API Endpoints

### `GET /health`

Health check endpoint.

### `GET /api/config`

Returns the chatbot flow and display content from `backend/data/chatbot_config.json`.

### `POST /api/submit-lead`

Accepts:

```json
{
  "full_name": "Jane Smith",
  "company_name": "Example Capital",
  "work_email": "jane@example.com",
  "phone_number": "+1 555 100 2000",
  "support_type": "Commercial due diligence support",
  "timeline": "Within 5 business days",
  "project_description": "Need a company profile and market landscape for a live deal.",
  "source": "website-chatbot"
}
```

Response:

```json
{
  "status": "success",
  "message": "Lead submitted successfully.",
  "lead_id": "lead_ab12cd34ef56"
}
```

## How Configuration Works

The chatbot questions and answers are controlled by JSON:

- Frontend fallback config: `frontend/src/data/chatbot-config.json`
- Backend source-of-truth config: `backend/data/chatbot_config.json`

For future production hardening, you can move this config to PostgreSQL, an admin panel, or a CMS-backed endpoint without changing the core widget architecture.

## WordPress Embedding Options

### Option 1: Script-Based Widget

After production build, package the frontend widget as an embeddable bundle and load it from the website:

```html
<div id="alchemy-chatbot-root"></div>
<script src="https://your-domain.com/widget.js"></script>
```

Recommended future steps:

1. Build a dedicated widget entry file that mounts into `#alchemy-chatbot-root`
2. Host the compiled JS and CSS on the same domain or CDN
3. Point API requests to your deployed FastAPI service
4. Add website-specific props such as page context or UTM metadata

### Option 2: iframe Embed

Embed the chatbot as an isolated app:

```html
<iframe
  src="https://your-domain.com/alchemy-chatbot"
  width="420"
  height="720"
  style="border:none; position:fixed; right:24px; bottom:24px; z-index:9999;"
></iframe>
```

This is the simplest approach for early rollout because styling is fully isolated from WordPress themes.

## Future OpenAI Integration Guide

The current build intentionally does not call AI. The architecture is ready for it.

### Frontend integration point

Use:

- `frontend/src/lib/api.ts`

There is a `requestAiReply()` placeholder with comments showing where the future AI request flow should go.

### Backend integration point

Recommended future endpoint:

- `POST /api/chat`

Suggested backend responsibilities:

1. Validate incoming chat messages
2. Add website context and retrieval context
3. Call OpenAI through a server-side integration
4. Return structured assistant replies
5. Log conversation metadata safely

### Suggested future backend expansion

Create files such as:

```text
backend/app/ai_client.py
backend/app/chat_routes.py
backend/app/prompt_builder.py
backend/app/retrieval.py
backend/app/settings.py
```

### Suggested OpenAI rollout steps

1. Add an `OPENAI_API_KEY` environment variable to the backend
2. Create `/api/chat` in FastAPI
3. Send the AI placeholder UI to that endpoint
4. Add conversation memory storage
5. Add guardrails, rate limits, analytics, and fallback handling

## PostgreSQL Migration Path

Current storage is JSON-based to keep setup simple.

When ready to migrate:

1. Replace `JsonStore` with a repository layer
2. Move `LeadService` to use SQLAlchemy or SQLModel
3. Store chatbot config and lead records in relational tables
4. Add Alembic migrations
5. Keep the API contract unchanged

## Deployment Guidance

### Frontend

- Build with `npm run build`
- Deploy the static files to Vercel, Netlify, Cloudflare Pages, S3, or your web server

### Backend

- Run FastAPI behind a production ASGI server
- Use a reverse proxy such as Nginx
- Replace JSON file storage with PostgreSQL before higher-scale production usage
- Move CORS settings to environment-based config
- Use Python 3.11 or 3.12 in deployment for the smoothest dependency compatibility

### Recommended production hardening

1. Add environment-based settings
2. Add rate limiting
3. Add anti-spam form validation
4. Add email delivery for new lead notifications
5. Add audit logs and monitoring

## UX Notes

- Auto-opens after 3 seconds
- Can be minimized or dismissed
- Persists state with `localStorage`
- Uses smooth Framer Motion transitions
- Mobile-friendly and desktop-friendly
- Keeps AI visually present without enabling it yet

## Beginner-Friendly Editing Guide

If you want to make quick changes later:

1. Edit question flow in `backend/data/chatbot_config.json`
2. Adjust colors in `frontend/src/config/theme.ts` and `frontend/src/index.css`
3. Extend backend logic in `backend/app/main.py` and `backend/app/services.py`
4. Replace the AI placeholder when OpenAI integration is approved
