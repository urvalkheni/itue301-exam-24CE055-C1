# Phase 1: `chore/01-swiftparcel-setup`

## Branch Name
`chore/01-swiftparcel-setup`

## Prerequisites
- Base branch: `main` (existing initial commit).
- Preserve the [exam PDF](../Set%20-%20A.pdf), [submission notes](../submission-notes.md), and [implementation plan](../code_help/README.md). The original assignment text is available as a [searchable transcript](../code_help/Set-A-brief.md).

## Implementation Instructions
1. Create `.gitignore` ignoring `node_modules/`, `.env`, `.env.*` (except `!.env.example`), `dist/`, `build/`, and logs.
2. Scaffold `frontend/` with React + Vite (`react`, `react-dom`, `react-router-dom`) and `frontend/.env.example` containing `VITE_API_URL=http://localhost:5000/api/v1`.
3. Scaffold `backend/` with Express (`express`, `cors`, `dotenv`, `mongoose`, `bcryptjs`, `jsonwebtoken`, `node-cache`) and `backend/.env.example` containing `MONGO_URI=`, `JWT_SECRET=`, and `PORT=5000`.
4. Support both `node server.js` and `npm start` from `backend/`. Keep a minimal health route (`GET /api/v1/health`) and `src/App.jsx` placeholder so both apps boot cleanly.
5. Generate `package-lock.json` in both `frontend/` and `backend/`.
6. Create `work_Tree/README.md` and all seven phase task cards.

## Acceptance Checks
- `cd frontend && npm install && npm run build` succeeds.
- `cd backend && npm install && node -c server.js` succeeds.
- `git status` shows no `.env`, `node_modules/`, or `dist/` tracked.

## Evidence to Collect
- Clean `npm run build` output in `frontend/`.
- Confirmation of `backend/` env config and lockfiles.

## Proposed Commit
**Title:** `chore: scaffold swiftparcel frontend, backend, and work_Tree`
**Body:**
```text
Initialize Vite React frontend and Express backend structure for ITUE301 Set A.
Add .gitignore, .env.example templates, lockfiles, and phase task cards in work_Tree/.
Preserve assignment brief under code_help/Set-A-brief.md.
```
