# LocalPulse Architecture

## Services
- `frontend`: React + TypeScript client for citizens and administrators.
- `backend`: Express API for authentication, complaint workflows, analytics, uploads, and Socket.IO events.
- `ai-engine`: FastAPI microservice for category prediction, severity scoring, department routing, and ETA estimation.
- `mongodb`: persistent data store for users, complaints, departments, and audit logs.

## Request Flow
1. Citizen submits a complaint from the React app.
2. Backend validates the request, stores the complaint, and uploads the optional image.
3. Backend sends complaint text to the AI microservice.
4. AI service returns category, severity, department, confidence, and predicted resolution days.
5. Backend saves the AI analysis, emits Socket.IO updates, and returns the enriched complaint.
6. Citizen and admin dashboards refresh through React Query invalidation plus live socket events.

