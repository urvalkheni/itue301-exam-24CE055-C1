# Phase 3: `feat/03-rest-api-auth`

## Branch Name
`feat/03-rest-api-auth`

## Prerequisites
- Phase 2 (`feat/02-mongoose-models`) committed/approved.

## Implementation Instructions
1. Create each middleware in its own file under `backend/middleware/`:
   - `requestLogger.js`: logs `[METHOD] [PATH] [STATUS] [RESPONSE-TIME ms]` on `res.on('finish')`.
   - `authGuard.js`: verifies `Authorization: Bearer <token>`, sets `req.user = { id, role }`, returns `401` if missing/invalid/expired.
   - `authorize.js`: `authorize(...roles)` returns `403` if `req.user.role` is not included.
   - `validateParcel.js`: validates `destinationCity` (non-empty string), `weightKg` (number), `serviceType` (`standard` | `express`) before DB calls, returning `400`.
   - `errorHandler.js`: `notFoundHandler` and `errorHandler` returning `{ success: false, message }` (no stack trace). Map `ValidationError` → `400` (with messages list), `code === 11000` → `409`, `CastError` → `400`.
2. Wire `backend/server.js` in exact order: `requestLogger` → `cors()` → `express.json()` → `/api/v1/*` routers → `notFoundHandler` → `errorHandler`.
3. Implement routes under `backend/routes/`:
   - `POST /api/v1/auth/register` (public): bcrypt hash, always `role: 'customer'` (ignore client role), never return password.
   - `POST /api/v1/auth/login` (public): verify password, issue 1h JWT `{ id, role }`, never return password.
   - `GET /api/v1/hubs` (public): list hubs.
   - `PATCH /api/v1/hubs/:id` (agent): toggle `isOperational`.
   - `POST /api/v1/parcels` (customer + `validateParcel`): verify origin hub exists & `isOperational`, calculate `Math.round((50 + 20 * weightKg) * (serviceType === 'express' ? 1.5 : 1))`, generate unique `trackingId` (`SP` + timestamp + random digits), save and return `201`.
   - `GET /api/v1/parcels/my` (customer): filter `{ customerId: req.user.id }`, sort `{ createdAt: -1 }`, `.populate('originHubId', 'name city')`.
   - `PATCH /api/v1/parcels/:id/cancel` (customer owner): `403` if not owner, `400` if status !== `'booked'`, conditional update to `'cancelled'`.
   - `PATCH /api/v1/parcels/:id/status` (agent): `FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered']`, accept only `nextIndex === currentIndex + 1`, use conditional `findOneAndUpdate({ _id, status: currentStatus }, { status: nextStatus }, { new: true })`.
4. Document how to promote an agent account directly in MongoDB (`role: 'agent'`).

## Acceptance Checks
- Verify `2 kg express` computes `₹135`.
- Verify `401`, `403`, `400` (closed hub, invalid status transition, `ValidationError`/`CastError`), `409` (duplicate email), and `201`/`200` responses once MongoDB is connected.

## Evidence to Collect
- Postman screenshot: `POST /api/v1/parcels` returning `201`.
- Postman screenshot: `400` or `409` error response from Task 4.

## Proposed Commit
**Title:** `feat(api): implement 8 REST endpoints, JWT auth, and middleware pipeline`
**Body:**
```text
Add auth, hub, and parcel routes under /api/v1 with bcrypt and 1h JWTs.
Implement requestLogger, authGuard, authorize, validateParcel, 404, and error handlers.
Enforce server charge calculation, ownership checks, and atomic status transitions.
```
