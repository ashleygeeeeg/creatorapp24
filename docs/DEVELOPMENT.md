# Local development

## Prerequisites

- Node 20+ and Yarn 1
- Python 3.11+
- MongoDB (Docker Compose or a local install)
- Git

## Clone and configure

```bash
git clone https://github.com/ashleygeeeeg/creatorapp24.git
cd creatorapp24
cp .env.example .env
cp frontend/.env.example frontend/.env.local
```

Leave AI keys empty for local mock chat. Set `JWT_SECRET` before any shared deployment.

## API

With Docker:

```bash
docker compose up --build
# API: http://localhost:8000
# Docs: http://localhost:8000/docs
```

Without Docker (MongoDB must already be running):

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt -r backend/requirements-dev.txt
cd backend
uvicorn server:app --reload --host 0.0.0.0 --port 8000
```

## Frontend

```bash
cd frontend
yarn install
yarn start
```

The web app runs at http://localhost:3000 and talks to `REACT_APP_BACKEND_URL` (default `http://localhost:8000`).

## Tests

```bash
pytest -q
cd frontend && yarn test --watchAll=false
cd apps/mobile && npm install && npm test -- --watchAll=false
```

## Related repos

| Repo | Role |
|------|------|
| **creatorapp24** | Production target |
| **Clone** | Reference implementation (CRA + full pages) |
