# Phase 6: `feat/06-cache-parcel-events`

## Branch Name
`feat/06-cache-parcel-events`

## Prerequisites
- Phase 5 (`feat/05-api-integration-lazy-agent`) committed/approved.

## Implementation Instructions
1. Add `node-cache` (60-second TTL, key `'hubs:all'`) to `GET /api/v1/hubs`:
   - Set `X-Cache: MISS` when fetched from MongoDB and stored in cache.
   - Set `X-Cache: HIT` when served from `node-cache`.
2. In `PATCH /api/v1/hubs/:id`, delete `'hubs:all'` from cache after a successful toggle so the next `GET /api/v1/hubs` is a `MISS` with updated data.
3. Create `backend/events/parcelEvents.js` exporting a single shared instance of a custom class extending `EventEmitter`.
4. Create `backend/listeners/notificationListener.js` listening for `'parcel-booked'` (`{ trackingId, destinationCity, email }`):
   - Log `[NOTIFY] start` with ISO timestamp.
   - Simulate 2 seconds of async work (`setTimeout` / awaited delay).
   - Log `[NOTIFY] done` with ISO timestamp.
   - Wrap in `try/catch` so listener errors are logged and never crash the server.
5. Require `./listeners/notificationListener` once in `backend/server.js`.
6. Emit `'parcel-booked'` in `POST /api/v1/parcels` after saving the parcel, and return `201` immediately without awaiting the 2-second notification.

## Acceptance Checks
- `GET /api/v1/hubs` returns `X-Cache: MISS` then `X-Cache: HIT`; `PATCH /api/v1/hubs/:id` invalidates cache.
- Console shows `POST /api/v1/parcels 201 ...` logged before `[NOTIFY] done`.

## Evidence to Collect
- Postman screenshots showing `X-Cache: MISS` then `X-Cache: HIT`.
- 3 actual `MISS` and 3 actual `HIT` response times (ms) from Postman + averages + 1-sentence interpretation.
- Console log screenshot showing `POST /api/v1/parcels` `201` before `[NOTIFY] done`.

## Proposed Commit
**Title:** `feat(backend): add node-cache for hubs and async parcel-booked EventEmitter`
**Body:**
```text
Cache GET /api/v1/hubs with 60s TTL and X-Cache MISS/HIT headers, invalidating on PATCH.
Add shared ParcelEvents emitter and notificationListener with 2s async delay and error guard.
Emit parcel-booked after saving parcel without blocking the 201 response.
```
