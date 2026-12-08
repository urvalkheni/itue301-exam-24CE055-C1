# SwiftParcel — Courier Booking & Tracking System

**Course:** ITUE301: Advanced Web Development Frameworks (Set A)  
**Roll Number:** 24CE055 | **Batch:** C1  
**Repository:** `https://github.com/urvalkheni/itue301-exam-24CE055-C1`  
*(Original exam brief preserved at [`code_help/Set-A-brief.md`](code_help/Set-A-brief.md).)*

---

## Tech Stack

- **Frontend:** React (Vite) + React Router (`react-router-dom`)
- **Backend:** Express.js + Mongoose (`Customer`, `Hub`, `Parcel`)
- **Auth & Utilities:** `jsonwebtoken` (1h JWT), `bcryptjs`, `node-cache` (60s TTL), Node.js `events` (`EventEmitter`)

---

## Environment Setup

### 1. Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env` and set your values (never commit `backend/.env`):

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/swiftparcel_24ce055?retryWrites=true&w=majority
JWT_SECRET=<strong-random-secret>
PORT=5000
```

### 2. Frontend (`frontend/.env`)

Copy `frontend/.env.example` to `frontend/.env` (optional; defaults to `http://localhost:5000/api/v1`):

```env
VITE_API_URL=http://localhost:5000/api/v1
```

---

## MongoDB & Demo Account Setup

1. Ensure local MongoDB (`mongod` on `mongodb://127.0.0.1:27017/swiftparcel_24ce055`) or MongoDB Atlas is running and `MONGO_URI` is configured in `backend/.env`.
2. Install backend dependencies and seed the three fictional hubs (including one closed hub `SwiftParcel Surat South` with `isOperational: false`):
   ```bash
   cd backend
   npm install
   npm run seed
   ```
3. Register a customer via `POST /api/v1/auth/register` (or the UI). Public registration always assigns `role: 'customer'`.
4. To create a demo delivery agent, promote a registered account directly in MongoDB Compass/Atlas or `mongosh`:
   ```js
   db.Customer.updateOne({ email: "agent@swiftparcel.demo" }, { $set: { role: "agent" } })
   ```

---

## Running the Application

### Backend (`backend/`)

Supports both `node server.js` and `npm start`:

```bash
cd backend
npm install
npm start
# or: node server.js
```

### Frontend (`frontend/`)

```bash
cd frontend
npm install
npm run dev
# Production build & preview:
npm run build
npm run preview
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

This API reaches **Richardson Maturity Model Level 2** because it exposes distinct resource URIs (`/api/v1/hubs`, `/api/v1/parcels`) and uses standard HTTP verbs (`GET`, `POST`, `PATCH`) with meaningful status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`). It does not reach Level 3 because responses return JSON data without HATEOAS hypermedia links.

---

## Bundle Size Measurement (Task 2)

Measured with `npm --prefix frontend run build` (`vite build`, production mode):

| Build Configuration | Main JS Bundle | Separate `AgentPanel` Chunk |
| --- | --- | --- |
| Eager import (`import AgentPanel from './pages/AgentPanel.jsx'`) | `273.53 kB` (`86.77 kB` gzip) | None |
| Lazy import (`React.lazy` + `Suspense`) | `274.37 kB` (`87.14 kB` gzip) | `0.54 kB` (`0.35 kB` gzip) (`AgentPanel-dXORKBQO.js`) |

---

## Hub Cache Response-Time Evidence (Task 5)

Measured in Postman for `GET /api/v1/hubs` (`node-cache`, 60-second TTL, key `'hubs:all'`):

| Run | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| --- | --- | --- |
| 1 | Pending Postman capture | Pending Postman capture |
| 2 | Pending Postman capture | Pending Postman capture |
| 3 | Pending Postman capture | Pending Postman capture |
| **Average** | **Pending** | **Pending** |

**Interpretation:** *Pending live Postman timings — expected `HIT` responses to be substantially faster than `MISS` responses because serving from in-memory `node-cache` avoids a MongoDB network round-trip and query.*

---

## Scaling Analysis (Task 5)

If SwiftParcel runs 3 backend instances behind a load balancer, each instance holds its own isolated `node-cache` in RAM, so toggling a hub on Instance A leaves stale hub data in Instances B and C until their 60s TTL expires. Likewise, an in-process `EventEmitter` only notifies listeners inside the same Node process and loses pending `parcel-booked` work if that instance restarts. To keep API instances stateless, replace `node-cache` with a shared Redis cache and replace `EventEmitter` with a durable message queue (such as BullMQ/Redis or RabbitMQ) consumed by background workers.

---

## Report & Submission Checklist (`24CE055_SetA_Report.pdf`)

- [ ] `MyParcelsPage` showing `ParcelCard`s with status badges and status filter
- [ ] Postman showing `POST /api/v1/parcels` returning `201`
- [ ] Postman showing a Task 4 `400` (`ValidationError` / `CastError` / closed hub) or `409` (duplicate key) error
- [x] `npm run build` output showing separate `AgentPanel` chunk
- [ ] DevTools Network tab (Slow 3G, cache disabled) showing `AgentPanel` chunk downloads only when `/agent` is opened
- [ ] Postman headers showing `X-Cache: MISS` then `X-Cache: HIT`
- [ ] Console log showing `POST /api/v1/parcels` `201` logged before `[NOTIFY] done`
- [ ] MongoDB Compass / Atlas showing a saved `Parcel` document
