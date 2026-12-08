# SwiftParcel implementation plan

Roll number **24CE055**, Set **A**, batch **C1** as shown in the root README and the configured Git remote. The workspace contains the assignment brief in Markdown and PDF. Implementation starts with a new React/Vite frontend and Express/Mongoose backend.

SwiftParcel lets customers book parcels, view their own shipments, and cancel bookings before dispatch. Agents advance shipment statuses and toggle hub operations through the API. Customers see an estimated charge while booking. The server calculates the final charge, and a simulated notification runs after the parcel is saved.

## Proposed structure

```text
frontend/
  src/
    api/           Fetch requests and Vite API URL
    components/    NavBar, ProtectedRoute, ParcelCard
    context/       AuthContext
    pages/         LoginPage, BookParcelPage, MyParcelsPage, AgentPanel
  .env.example
backend/
  server.js       Connect to MongoDB and start Express
  routes/         Auth, hub, and parcel endpoints
  middleware/     Logging, authentication, authorization, validation, errors
  models/         Customer, Hub, Parcel
  events/         Shared Parcel EventEmitter
  listeners/      Booking notification handler
  scripts/        Hub seed script
  .env.example
README.md          Final setup instructions, measurements, and analysis
```

## Build order

1. **Tasks 3 and 4 — Build the API and database together.** Define the schemas and seed three fictional hubs, including one closed hub. Build registration and login first, then hubs, booking, parcel history, cancellation, and delivery status updates. Verify customer and agent access independently.
2. **Tasks 1 and 2 — Connect the React pages.** Add the auth context and router, connect login, booking, and history to the API, and verify cancellation and filtering. Build once with the same Agent Panel imported eagerly and record the main JavaScript bundle size. Switch the import to `React.lazy` and rebuild. Verify the separate chunk loads when an authenticated agent visits `/agent`.
3. **Task 5 — Add and measure caching and notifications.** Cache the hub list for 60 seconds, invalidate it after a successful hub toggle, and record three misses and three hits in Postman. Trigger the simulated notification after saving a booking and verify that the request finishes before the notification does.
4. **Verify and prepare the submission.** Fill the root README with actual measurements and setup steps, capture the report evidence, and prepare the public repository link, final commit SHA, and `24CE055_SetA_Report.pdf`. Use the [evidence checklist](README-evidence.md) while testing.

## Frontend behavior

- `/` renders `LoginPage`. `/book` and `/my-parcels` require a token. `/agent` requires an agent role and uses `Suspense` with a loading message. Signed-out visitors go to `/`, and signed-in users with other roles go to `/my-parcels` when they try `/agent`. The panel can be a heading and a status-update placeholder.
- `AuthContext` holds `customer`, `token`, and `role` with `login()` and `logout()`. `NavBar` uses router links.
- The booking page uses controlled hub, destination, weight, and service fields. It derives the estimate during render and displays the tracking ID returned by the booking API.
- My Parcels fetches the customer's data in `useEffect` using `VITE_API_URL` and the Bearer token. It tracks loading, parcels, and errors, displays “Unable to load your parcels. Please try again.” on fetch failure, and logs out and redirects on a 401. The status filter uses the fetched list in memory.
- `ParcelCard` displays tracking ID, destination, weight, service, status, and charge. It renders colored status badges, shows `EXPRESS` for express service, and calls `onCancel(trackingId)` for booked parcels. The page can use that tracking ID in its fetched list to find the MongoDB `_id` for the PATCH URL, then replace the updated parcel in state using the response.

## API and data rules

| Method | Path under `/api/v1` | Access |
| --- | --- | --- |
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |
| GET | `/hubs` | Public |
| PATCH | `/hubs/:id` | Agent |
| POST | `/parcels` | Customer |
| GET | `/parcels/my` | Customer |
| PATCH | `/parcels/:id/cancel` | Parcel owner |
| PATCH | `/parcels/:id/status` | Agent |

- Use the exact collection names `Customer`, `Hub`, and `Parcel`, with timestamps on all three. Validate the customer fields, unique lowercase email, roles, six-digit hub pincodes, parcel references, unique tracking IDs, weight from 0.1 to 30 kg, service and status enums, and nonnegative charges. Index parcels by `customerId` and descending `createdAt`.
- Hash passwords with bcrypt and exclude hashes from responses. Public registration always creates a customer. Set the demo agent's role directly in MongoDB. Login issues a one-hour JWT containing the user ID and role.
- Install the global request logger before JSON parsing and routers. Log method, path, final response status, and elapsed time on the response's `finish` event. Protected routes verify the JWT, apply role restrictions where required, and validate booking input before database queries. End the middleware chain with structured JSON 404 and error handlers.
- Booking requires an existing operational hub. Compute `Math.round((50 + 20 * weightKg) * multiplier)` with a multiplier of 1 for standard and 1.5 for express. A 2 kg express parcel costs ₹135. The server generates the unique tracking ID and returns 201.
- Parcel history is owner-scoped, newest first, with hub name and city populated. Cancellation is allowed by the owner while booked. Agents can advance one step at a time through booked, in-transit, out-for-delivery, and delivered. Include the current status in the database update condition to handle overlapping updates.
- Use the required HTTP statuses and structured error messages. Map Mongoose validation errors and invalid ObjectIds to 400, and duplicate keys to 409.
- Cache the public hub response under one key with a 60-second TTL. Send `X-Cache: MISS` for a database read and `X-Cache: HIT` for a cache read. Clear the key after updating a hub.
- Export a single instance of a custom `EventEmitter` class and register the listener once at startup. A saved parcel emits `parcel-booked` with tracking ID, destination city, and customer email. The listener logs timestamped start and finish messages around a two-second delay and catches its own errors. The route sends 201 without awaiting that delay.
