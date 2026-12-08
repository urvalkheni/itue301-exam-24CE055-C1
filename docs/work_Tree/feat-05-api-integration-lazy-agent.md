# Phase 5: `feat/05-api-integration-lazy-agent`

## Branch Name
`feat/05-api-integration-lazy-agent`

## Prerequisites
- Phase 4 (`feat/04-react-pages-routing`) committed/approved.

## Implementation Instructions
1. Create `frontend/src/api/client.js` using `import.meta.env.VITE_API_URL`.
2. Wire `LoginPage.jsx` to `POST /auth/login` (and register mode `POST /auth/register`), calling `login(...)` and navigating.
3. Wire `BookParcelPage.jsx` to `GET /hubs` and `POST /parcels`, displaying the returned `trackingId`.
4. Wire `MyParcelsPage.jsx` to `GET /parcels/my` inside `useEffect` with `Authorization: Bearer <token>`:
   - Maintain `parcels`, `loading`, `error` states (`loading` reset in `finally`).
   - Show loading indicator while fetching; show `"Unable to load your parcels. Please try again."` on failure.
   - On `401`, call `logout()` and redirect to `/`.
   - Add client-side status filter dropdown (`All | booked | in-transit | out-for-delivery | delivered | cancelled`) filtering `parcels` in memory at render time.
   - Wire `onCancel(trackingId)` to look up `_id`, call `PATCH /parcels/:id/cancel`, and update that parcel in state from the response.
5. Enforce `/agent` role check (redirect non-`agent` authenticated users to `/my-parcels`).
6. **Before** changing to lazy loading, run `npm run build` in `frontend/` and record the main JS bundle size.
7. Switch `AgentPanel` to `React.lazy(() => import('./pages/AgentPanel'))` wrapped in `<Suspense fallback={<p>Loading agent tools…</p>}>`.
8. Rebuild with `npm run build` using identical settings, record the new main JS bundle size, and save the build output showing the separate `AgentPanel` chunk.

## Acceptance Checks
- `npm run build` produces a separate `AgentPanel` JS chunk.
- `vite preview` (or built app) verified in DevTools Network under Slow 3G with cache disabled: `AgentPanel` chunk loads only when an authenticated agent opens `/agent`.

## Evidence to Collect
- Two-row eager vs. lazy main JS bundle size table (same unit/metric).
- Screenshot of build output showing separate `AgentPanel` chunk.
- Screenshot of DevTools Network tab (Slow 3G, cache disabled) loading `AgentPanel` on `/agent`.
- Screenshot of `MyParcelsPage` showing `ParcelCard`s with status badges and filter.

## Proposed Commit
**Title:** `feat(frontend): integrate REST APIs and lazy-load AgentPanel`
**Body:**
```text
Connect login, hubs, booking, parcel history, and cancellation to /api/v1.
Add 401 logout/redirect, in-memory status filter, and role guard for /agent.
Switch AgentPanel to React.lazy + Suspense and record eager vs lazy bundle sizes.
```
