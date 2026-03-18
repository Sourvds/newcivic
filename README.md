# LocalPulse

LocalPulse is an AI-powered civic issue tracker built as a monorepo with a React frontend, an Express backend, and a FastAPI AI microservice. The frontend and backend are now prepared for Vercel deployment as two separate projects from the same GitHub repository.

## Stack
- Frontend: React, TypeScript, Tailwind CSS, React Query, Leaflet
- Backend: Express, TypeScript, MongoDB, Mongoose, JWT, Vercel serverless function
- AI engine: FastAPI, scikit-learn, TF-IDF, Logistic Regression
- Vercel-ready fallback: built-in backend analyzer when `AI_SERVICE_URL` is not configured

## Quick Start
1. Copy `.env.example` to `.env`.
2. Start MongoDB locally or use the included in-memory demo database.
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
Run `npm --prefix backend run seed` after MongoDB is available. For local demo mode, `.env` already supports `USE_IN_MEMORY_DB=true` and `AUTO_SEED=true`.

## Vercel Deployment
Deploy the frontend and backend as two Vercel projects from this same repository.

### Backend project
- In Vercel, set the project root directory to `backend/`.
- The serverless entrypoint is `backend/api/[...all].ts`.
- Add environment variables from `backend/.env.example`.
- Use a real MongoDB Atlas connection for `MONGODB_URI`.
- Set `CLIENT_URL` to your frontend Vercel URL.
- Leave `AI_SERVICE_URL` empty if you want to use the built-in local hybrid analyzer.

### Frontend project
- In Vercel, set the project root directory to `frontend/`.
- Add `VITE_API_URL` from `frontend/.env.example`.
- Point `VITE_API_URL` to your deployed backend URL ending in `/api`.
- `frontend/vercel.json` keeps React Router routes working on refresh.

### Recommended order
1. Deploy the backend project first.
2. Copy the backend production URL.
3. Set `VITE_API_URL` in the frontend project.
4. Deploy the frontend project.

## Submission Notes
- `docs/` contains architecture, API, AI, and viva support notes.
- `database/` contains schema notes and example seed data.
- `ai-engine/app/data/complaints.csv` is the starter training dataset for the hybrid AI engine.
