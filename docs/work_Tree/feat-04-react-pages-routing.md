# Phase 4: `feat/04-react-pages-routing`

## Branch Name
`feat/04-react-pages-routing`

## Prerequisites
- Phase 3 (`feat/03-rest-api-auth`) committed/approved.

## Implementation Instructions
1. Create `frontend/src/context/AuthContext.jsx` holding `{ customer, token, role }` plus `login()` and `logout()`.
2. Create `frontend/src/components/ProtectedRoute.jsx` (redirect to `/` when `!token`).
3. Create `frontend/src/components/NavBar.jsx` using React Router `<Link>` (no full-page reload).
4. Create `frontend/src/components/ParcelCard.jsx` accepting `trackingId`, `destinationCity`, `weightKg`, `serviceType`, `status`, `charge`, and `onCancel`:
   - Render status as a coloured pill badge using a colour-map object (`booked` blue, `in-transit` orange, `out-for-delivery` purple, `delivered` green, `cancelled` grey).
   - Show `"EXPRESS"` tag only when `serviceType === 'express'`.
   - Show `"Cancel"` button only when `status === 'booked'`, calling `onCancel(trackingId)`.
5. Create pages under `frontend/src/pages/`:
   - `LoginPage.jsx` (`/`)
   - `BookParcelPage.jsx` (`/book`, protected): controlled inputs (`originHubId`, `destinationCity`, `weightKg`, `serviceType`) and live `"Estimated charge: ₹___"` derived during render (`Math.round((50 + 20 * w) * (serviceType === 'express' ? 1.5 : 1))`).
   - `MyParcelsPage.jsx` (`/my-parcels`, protected)
   - `AgentPanel.jsx` (`/agent`, protected + role `agent`): heading + status update placeholder.
6. Keep `AgentPanel` **eagerly imported** in `App.jsx` for this phase so Phase 5 can measure the eager baseline build.

## Acceptance Checks
- `cd frontend && npm run build` succeeds with clean routes `/`, `/book`, `/my-parcels`, `/agent`.
- `ParcelCard` remains purely presentational.

## Evidence to Collect
- None yet (eager baseline build is measured at the start of Phase 5).

## Proposed Commit
**Title:** `feat(frontend): add AuthContext, router, ParcelCard, and SwiftParcel pages`
**Body:**
```text
Implement LoginPage, BookParcelPage, MyParcelsPage, AgentPanel, NavBar,
ProtectedRoute, AuthContext, and presentational ParcelCard.
Keep AgentPanel eagerly imported as baseline for lazy-loading comparison.
```
