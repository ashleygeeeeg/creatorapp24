# CreatorApp24 (maligeeAi)

[![CI](https://github.com/ashleygeeeeg/creatorapp24/actions/workflows/ci.yml/badge.svg)](https://github.com/ashleygeeeeg/creatorapp24/actions/workflows/ci.yml)
[![CodeQL](https://github.com/ashleygeeeeg/creatorapp24/actions/workflows/codeql-analysis.yml/badge.svg)](https://github.com/ashleygeeeeg/creatorapp24/actions/workflows/codeql-analysis.yml)

CreatorApp24 / AppMaker24: web app, FastAPI backend, and Expo mobile shell.

- **GitHub:** https://github.com/ashleygeeeeg/creatorapp24
- **UI reference:** https://github.com/ashleygeeeeg/Clone

## Stack

| Layer | Path | Notes |
|--------|------|--------|
| API | `backend/` | FastAPI + MongoDB |
| Web | `frontend/` | React (CRA + Craco) |
| Mobile shell | `apps/mobile/` | Expo WebView |
| DB | MongoDB | Local Docker or Atlas |

## Prerequisites

- Python 3.11+
- Node 20+ and Yarn 1
- MongoDB (Docker Compose is the easiest path)

## Quick start

From the repository root:

```bash
cp .env.example .env
cp frontend/.env.example frontend/.env.local

# Terminal 1: database + API
docker compose up --build

# Terminal 2: web app
cd frontend
yarn install
yarn start
```

Then open:

- Web app: http://localhost:3000
- API docs: http://localhost:8000/docs
- Health check: http://localhost:8000/api/system/health

The API starts without paid AI keys. Chat runs in local mock mode until you set `EMERGENT_LLM_KEY` or `OPENAI_API_KEY` in `.env`.

### Run without Docker

1. Start MongoDB on `mongodb://localhost:27017`.
2. Start the API:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt -r backend/requirements-dev.txt
cd backend
uvicorn server:app --reload --host 0.0.0.0 --port 8000
```

3. Start the frontend as above.

## Tests

```bash
source .venv/bin/activate
pytest -q

cd frontend && yarn test --watchAll=false
cd ../apps/mobile && npm install && npm test -- --watchAll=false
```

Backend tests mock MongoDB, so a running database is not required for `pytest`.

## Optional keys

| Variable | Required to start? | Purpose |
|----------|--------------------|---------|
| `MONGO_URL` | Yes for real data | Defaults to `mongodb://localhost:27017` |
| `JWT_SECRET` | Change in production | Signs login tokens |
| `EMERGENT_LLM_KEY` or `OPENAI_API_KEY` | No | Live AI chat; mock replies are used if empty |

## Docs

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — production layout
- [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md) — local development
- [`docs/APPMAKER24.md`](docs/APPMAKER24.md) — Android WebView shell
- [`docs/EXPO_GO.md`](docs/EXPO_GO.md) — Expo Go mobile shell
- [`contracts.md`](contracts.md) — API contracts
