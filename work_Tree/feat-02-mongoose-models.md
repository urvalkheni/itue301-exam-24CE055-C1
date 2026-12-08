# Phase 2: `feat/02-mongoose-models`

## Branch Name
`feat/02-mongoose-models`

## Prerequisites
- Phase 1 (`chore/01-swiftparcel-setup`) committed/approved.
- `MONGO_URI` in `backend/.env` (optional for schema/seed code creation, required for live seed execution).

## Implementation Instructions
1. Create `backend/config/db.js` to connect Mongoose using `process.env.MONGO_URI`.
2. Create `backend/models/Customer.js` (exact collection name `Customer`, `{ timestamps: true }`):
   - `name`: String, required, trim
   - `email`: String, required, unique, lowercase, trim
   - `password`: String, required, `select: false`
   - `phone`: String
   - `role`: String, enum `['customer', 'agent', 'admin']`, default `'customer'`
3. Create `backend/models/Hub.js` (exact collection name `Hub`, `{ timestamps: true }`):
   - `name`: String, required, trim
   - `city`: String, required, trim
   - `pincode`: String, required, match `/^\d{6}$/`
   - `isOperational`: Boolean, default `true`
4. Create `backend/models/Parcel.js` (exact collection name `Parcel`, `{ timestamps: true }`):
   - `trackingId`: String, required, unique
   - `customerId`: ObjectId ref `'Customer'`, required
   - `originHubId`: ObjectId ref `'Hub'`, required
   - `destinationCity`: String, required, trim
   - `weightKg`: Number, required, min `0.1`, max `30`
   - `serviceType`: String, enum `['standard', 'express']`, default `'standard'`
   - `charge`: Number, min `0`
   - `status`: String, enum `['booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled']`, default `'booked'`
   - Compound index: `{ customerId: 1, createdAt: -1 }`
5. Create `backend/scripts/seedHubs.js` (idempotent/repeatable) seeding at least 3 fictional hubs, including one with `isOperational: false`. Add `"seed": "node scripts/seedHubs.js"` to `backend/package.json`.

## Acceptance Checks
- All models pass `node -c` syntax checks and schema validation checks.
- When `MONGO_URI` is present: `npm run seed` in `backend/` inserts/upserts the 3+ hubs cleanly on repeated runs.

## Evidence to Collect
- Seed script output showing 3+ hubs (at least 1 non-operational).
- Saved `Parcel` document screenshot in MongoDB Compass/Atlas (collected after Phase 3 booking).

## Proposed Commit
**Title:** `feat(models): add Customer, Hub, Parcel schemas and hub seed script`
**Body:**
```text
Implement Mongoose connection and schemas with exact collection names, timestamps,
validation rules, Customer password select:false, and Parcel compound index.
Add repeatable seedHubs script with three fictional hubs including one closed hub.
```
