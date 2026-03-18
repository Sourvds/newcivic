# LocalPulse

LocalPulse is an AI-powered civic issue tracker built as a monorepo with a React frontend, an Express backend, and a FastAPI AI microservice.

## Stack
- Frontend: React, TypeScript, Tailwind CSS, React Query, Leaflet
- Backend: Express, TypeScript, MongoDB, Mongoose, JWT, Socket.IO
- AI engine: FastAPI, scikit-learn, TF-IDF, Logistic Regression

## Quick Start
1. Copy `.env.example` to `.env`.
2. Start MongoDB locally or run `docker compose up --build`.
3. Install frontend dependencies: `npm install --prefix frontend`
4. Install backend dependencies: `npm install --prefix backend`
5. Install root tooling: `npm install`
6. Install Python dependencies: `pip install -r ai-engine/requirements.txt`
7. Start the services:
   - `npm run dev:frontend`
   - `npm run dev:backend`
   - `npm run dev:ai`

## Demo Accounts
- Admin: `admin@localpulse.demo` / `password123`
- Citizen: `citizen@localpulse.demo` / `password123`

## Seed Data
Run `npm --prefix backend run seed` after MongoDB is available.

## Submission Notes
- `docs/` contains architecture, API, AI, and viva support notes.
- `database/` contains schema notes and example seed data.
- `ai-engine/app/data/complaints.csv` is the starter training dataset for the hybrid AI engine.

