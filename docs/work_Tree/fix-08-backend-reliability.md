# Phase 8: `fix/08-backend-reliability`

## Branch Name
`fix/08-backend-reliability`

## Prerequisites
- Merged `main` (`e15981b`) containing Phases 1–7.

## Implementation Instructions
1. Resolve `Hub` and `Customer` email before `Parcel.create`, and isolate `parcelEvents.emit` in `try/catch` so a saved booking never returns `500`.
2. Add `cacheEpoch` to `backend/routes/hubRoutes.js` so an overlapping `GET /api/v1/hubs` never repopulates `node-cache` with stale data after `PATCH /api/v1/hubs/:id`.
3. Validate `email` and `password` are non-empty strings in `POST /api/v1/auth/login` (`400`) before DB lookup or `bcrypt.compare`.
4. Replace `bcryptjs` with native `bcrypt` in `backend/package.json` and `backend/routes/authRoutes.js`.
5. Update MongoDB setup steps in `README.md` (`npm install` before `npm run seed`) and `REQUIRED_FROM_YOU.md`.

## Acceptance Checks
- Disposable DB regression suite passes for booking consistency, cache race, login validation, and `bcrypt` compatibility.
- `npm --prefix frontend run build` passes.

## Proposed Commit
**Title:** `fix(backend): harden booking consistency, cache invalidation, login validation, and bcrypt`
