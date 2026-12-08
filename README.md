# SwiftParcel — Courier Booking & Tracking System

**Course:** ITUE301: Advanced Web Development Frameworks (Set A)  
**Roll Number:** 24CE055 | **Batch:** C1  
**Repository:** `https://github.com/urvalkheni/itue301-exam-24CE055-C1`  
[Set A exam brief (PDF)](docs/Set%20-%20A.pdf) · [Searchable transcript](docs/code_help/Set-A-brief.md) · [Implementation phases](docs/work_Tree/README.md)

---

## Tech Stack

- **Frontend:** React (Vite) + React Router (`react-router-dom`)
- **Backend:** Express.js + Mongoose (`Customer`, `Hub`, `Parcel`)
- **Auth & Utilities:** `jsonwebtoken` (1h JWT), `bcrypt`, `node-cache` (60s TTL), Node.js `events` (`EventEmitter`)

---

## Local Setup

The setup was verified with Node.js 24 and npm 11. Start a local MongoDB instance at `127.0.0.1:27017` or use the connection string for your Atlas database.

### Backend

From the repository root, install the backend from its lockfile and create the local environment file if needed.

```bash
cd backend
npm ci
cp -n .env.example .env
```

In `backend/.env`, set `MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel_24ce055`, replace the `JWT_SECRET` placeholder with a long random value generated locally, and set `PORT=5000`. Keep the real `.env` local.

From `backend/`, seed the three fictional hubs, including the closed SwiftParcel Surat South hub, then start the server.

```bash
npm run seed
npm start
```

You can also start the backend with `node server.js` from `backend/`. Check `http://localhost:5000/api/v1/health` after startup. Each seed run reapplies the seed hubs' default operational states.

### Frontend

In a second terminal, from the repository root, install the frontend from its lockfile. Keep `VITE_API_URL=http://localhost:5000/api/v1` in `frontend/.env` for the default backend port. The client appends resource paths such as `/hubs` to that URL.

```bash
cd frontend
npm ci
cp -n .env.example .env
npm run dev
```

Open `http://localhost:5173`. For the production preview, run these commands from `frontend/` and open `http://localhost:4173`.

```bash
npm run build
npm run preview
```

### Demo accounts

Register a customer in the UI or through `POST /api/v1/auth/register`. Public registration always assigns the customer role. To set up an agent, register a second fictional account, select the project database in Compass or `mongosh`, and update that account's role. Sign in again after the update to receive an agent JWT.

```js
db.Customer.updateOne(
  { email: "agent@swiftparcel.demo" },
  { $set: { role: "agent" } }
)
```

---

## REST API Endpoints (`/api/v1`)

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/v1/auth/register` | Public | Register a customer (`role` forced to `'customer'`) |
| `POST` | `/api/v1/auth/login` | Public | Verify password, issue 1h JWT (`id`, `role`) |
| `GET` | `/api/v1/hubs` | Public | List hubs (`node-cache` 60s TTL, `X-Cache: MISS/HIT`) |
| `PATCH` | `/api/v1/hubs/:id` | Agent | Toggle `isOperational` and invalidate `'hubs:all'` cache |
| `POST` | `/api/v1/parcels` | Customer | Validate hub/input, compute charge, save (`201`), emit `parcel-booked` |
| `GET` | `/api/v1/parcels/my` | Customer | List logged-in customer's parcels (newest first, populated hub) |
| `PATCH` | `/api/v1/parcels/:id/cancel` | Owner only | Cancel own `booked` parcel (`403` if not owner) |
| `PATCH` | `/api/v1/parcels/:id/status` | Agent | Advance status one step (`booked → in-transit → out-for-delivery → delivered`) |

### Richardson Maturity Model (Task 3)

The API reaches **Richardson Maturity Model Level 2** through resource URLs, HTTP methods, and status codes that describe each outcome.\
Clients use the documented URLs because the JSON responses contain no hypermedia controls.

---

## Bundle Size Measurement (Task 2)

Both production builds use the frontend lockfile, the same API URL, and the same source apart from the AgentPanel import and its Suspense wrapper. Sizes are raw JavaScript file bytes.

| Build Configuration | Main JS Bundle | Separate `AgentPanel` Chunk |
| --- | --- | --- |
| Eager import | 277,515 bytes | None |
| Lazy import with `React.lazy` and `Suspense` | 278,354 bytes | 535 bytes (`AgentPanel-DXxRYS1b.js`) |

The lazy build increased the main bundle by 839 bytes and emitted AgentPanel separately for the agent route.

---

## Hub Cache Response-Time Evidence (Task 5)

Measured against `GET http://localhost:5000/api/v1/hubs` (`node-cache`, 60-second TTL, key `'hubs:all'`) via `curl` (after invalidating with `PATCH /api/v1/hubs/:id` between runs):

| Run | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| --- | --- | --- |
| 1 | 1.84 | 0.75 |
| 2 | 2.15 | 1.07 |
| 3 | 2.95 | 0.70 |
| **Average** | **2.31** | **0.84** |

Cache hits averaged 0.84 ms compared to 2.31 ms for misses (~2.75x faster) because serving the hub list from in-memory `node-cache` avoids a MongoDB query round-trip.

---

## Scaling Analysis (Task 5)

Across three backend instances, each `node-cache` has its own copy, so a hub toggle can leave the other two instances serving stale data.\
An in-process `EventEmitter` reaches only its own process, and a restart can lose pending notification work.\
Use a shared Redis cache for hub data and a durable queue consumed by notification workers.\
API instances can then serve requests without owning cache state or pending notification work.

---

## Final Submission

Use the [evidence checklist](docs/code_help/README-evidence.md) to assemble `24CE055_SetA_Report.pdf`. The [submission notes](docs/submission-notes.md) list the items needed for the faculty form.
