# itue301-exam-24CE055-C1
Charotar University of Science and Technology, CHARUSAT
Chandubhai S. Patel Institute of Technology (CSPIT)
Devang Patel Institute of Advance Technology and Research
(DEPSTAR)
Information Technology / Computer Engineering / Computer Science & Engineering / Artificial
Intelligence and Machine Learning
ITUE301: Advanced Web Development Frameworks
Open-Book Practical Examination  |  B.Tech. Semester 5  |  AY 2026-27
Date 08/12/2026
Branch CE / CSE / IT / AIML
Duration 3 Hours
Total Marks 20 Marks (4 Marks × 5 Tasks)
Syllabus Coverage Units 1-4 (Frontend & Component Architecture, Frontend Engineering,
Backend Architecture & Data Engineering, Scalable Web Systems) ·
Practicals 1-10
Tech Stack React (Vite) + Express.js + MongoDB with Mongoose · jsonwebtoken,
bcrypt, node-cache, Node.js events
Internet Permitted for official documentation, MDN, Stack Overflow reference.
AI Tools Permitted: ChatGPT, GitHub Copilot, Claude, Gemini, etc. may be used.
Students must be able to explain every line of submitted code during viva.
Code Sharing Strictly prohibited: identical submissions across students will be awarded
zero.
General Instructions
1. Read the complete question paper before starting implementation. Plan your folder structure first.
2. Attempt all five tasks in your allotted set. Partial implementation earns partial marks: do not leave any task
blank.
3. Use React for frontend tasks, Express.js for backend tasks, and MongoDB with Mongoose for database tasks.
No other database is permitted.
4. GitHub repository must be public and named exactly: itue301-exam-[roll-number]-[batch] (e.g. itue301-
exam-24it045-A).
12/8/26, 1:19 PM ITUE301:AWDF - Open-Book Practical Examination (CSPIT, CHARUSAT)
https://dfms.charusat.ac.in/itue301/ue/SetA/ 1/7
5. Use a .env file for MONGO_URI, JWT_SECRET and PORT. Do not hardcode credentials. Commit a .env.example;
never commit the real .env.
6. Backend must start with node server.js or npm start. Document this in README.md.
7. AI code-generation tools are permitted for this exam (see AI Tools row above). Regardless of how the code
was produced, you must be able to explain it in viva: code you cannot explain will be marked zero for that
task.
8. Sharing code with another student is strictly prohibited. Copying another student's code results in a zero for
both students.
9. Include a README.md with project name, frontend/backend run instructions, MongoDB setup steps, and the
measurement tables and analysis asked for in Tasks 2, 3 and 5.
10. Final submission must include both of the following before the examination window closes: (a) your public
GitHub repository link together with the final commit SHA, and (b) the PDF report named as specified in your
set. Submit both via the Google Form shared by faculty. Late submissions lose 1 mark per 5 minutes beyond a
5-minute grace period.
SET A: SwiftParcel Courier Booking & Tracking System
ITUE301 · Open-Book Practical Examination · CSPIT, CHARUSAT
Scenario: SwiftParcel, a regional courier company, books parcels over the phone and tracks them in a
spreadsheet. Customers cannot see where their parcel is, agents overwrite each other's updates, and the
hub list page slows down at peak hours. Build a web platform where customers book and track parcels,
delivery agents update parcel status, and frequently read data is served quickly without blocking the API.
Data Entities (use exactly these collection names):
User Roles: Customer Delivery Agent Admin
Charge rule used in Tasks 1 and 4: charge = ₹50 + ₹20 × weightKg; multiply by 1.5 for express; round to the nearest rupee.
Example: 2 kg express = (50 + 40) × 1.5 = ₹135.
Mandatory Requirements
- Customer: name, email, password (hashed), phone, role (customer | agent | admin)
- Hub: name, city, pincode, isOperational (Boolean)
Parcel: trackingId, customerId (ref), originHubId (ref), destinationCity, weightKg, serviceType (standard |
express), charge, status (booked | in-transit | out-for-delivery | delivered | cancelled)
-
- React frontend with at least three distinct pages (Login, BookParcel, MyParcels) plus a lazy-loaded Agent Panel.
- Client-side routing: BookParcel and MyParcels must be protected routes; Agent Panel requires role agent.
- A reusable ParcelCard component that accepts props and renders parcel details.
- Global auth state via useState / useContext or Zustand.
12/8/26, 1:19 PM ITUE301:AWDF - Open-Book Practical Examination (CSPIT, CHARUSAT)
https://dfms.charusat.ac.in/itue301/ue/SetA/ 2/7
Task 1: React Component Architecture, Routing and State 4 Marks
Unit 1 · Practicals 1, 2 · CO1
Create the React frontend for SwiftParcel using Vite.
Create the following pages/components: LoginPage, BookParcelPage, MyParcelsPage, AgentPanel,
ParcelCard, NavBar, ProtectedRoute. Place reusable components inside a suitable /components folder and
pages inside /pages.
The ParcelCard component must accept the props trackingId, destinationCity, weightKg, serviceType,
status, charge, and a callback prop onCancel. Display all six values.
Inside ParcelCard: (a) render the status as a coloured pill badge using a colour-map object (for example: blue
= booked, orange = in-transit, purple = out-for-delivery, green = delivered, grey = cancelled); (b) show an
"EXPRESS" tag only when serviceType is express; (c) show a "Cancel" button only when status is booked,
and call onCancel(trackingId) when clicked.
Configure React Router with the following routes and a NavBar that uses Link (no full-page reload):
Route Component
/ LoginPage
/book BookParcelPage (protected)
/my-parcels MyParcelsPage (protected)
/agent AgentPanel (lazy-loaded, role agent required: see Task 2)
Implement an AuthContext holding { customer, token, role } plus login() and logout().
ProtectedRoute must redirect users without a token to /.
In BookParcelPage, build a form with controlled inputs (useState) for: origin hub, destination city, weight (kg)
and service type. Show a live "Estimated charge: ₹___" that updates as the user types, using the charge rule
in the scenario. The estimated charge must be derived during render from the other state values, not stored
in a separate state variable.
Express backend exposing at least 8 REST endpoints at /api/v1/, with JWT authentication and bcrypt password
hashing.
-
All protected routes pass through a custom authGuard middleware; role-restricted routes also pass through
authorize(role); a global requestLogger is applied to every request.
-
MongoDB collections for Customer, Hub, and Parcel with Mongoose schemas and schema-level validation
(required, unique, enum, min/max, match).
-
- Lazy-loaded route using React.lazy + Suspense, with evidence that it produces a separate bundle chunk.
In-memory caching with node-cache and asynchronous background work with a custom Node.js EventEmitter,
both supported by measured evidence.
-
- API call from React using fetch or Axios; display a loading state while data is fetched.
12/8/26, 1:19 PM ITUE301:AWDF - Open-Book Practical Examination (CSPIT, CHARUSAT)
https://dfms.charusat.ac.in/itue301/ue/SetA/ 3/7
4 Marks
4 Marks
Hint: keep ParcelCard presentational: it receives data and an onCancel function but never calls the API itself. A
derived value is just const estimate = ... inside the component body.
Task 2: API Consumption, Lazy Loading and Measured Performance
Units 1, 2 · Practicals 3, 6, 8 · CO1
Connect the React frontend to the Express API from Task 3 (backend base URL from a Vite environment
variable such as VITE_API_URL).
In MyParcelsPage, retrieve the logged-in customer's parcels using GET /api/v1/parcels/my inside
useEffect(), sending the token as Authorization: Bearer <token>. Maintain three states: parcels,
loading, and error.
The page must: 1) show a loading indicator while the request is in progress; 2) show "Unable to load your
parcels. Please try again." on failure; 3) render each parcel through ParcelCard. If the server returns 401, call
logout() and redirect to /. Parcel data must come from the API response, not be hardcoded.
Add a client-side status filter dropdown (All | booked | in-transit | out-for-delivery | delivered | cancelled)
that filters the already-fetched array without a new API request.
Wire onCancel to PATCH /api/v1/parcels/:id/cancel and update that parcel in state from the response (no
full re-fetch). Wire the BookParcelPage form to POST /api/v1/parcels and display the trackingId returned
by the server.
Load AgentPanel with React.lazy + Suspense using a meaningful fallback (e.g. "Loading agent tools…"). If the
logged-in role is not agent, redirect to /my-parcels. The panel only needs to list a heading and a placeholder
for status updates.
Performance evidence: (a) run npm run build before and after adding lazy loading and record the main JS
bundle size in a two-row table in README.md; (b) screenshot the build output showing a separate chunk for
AgentPanel; (c) screenshot the DevTools Network tab (Slow 3G) showing that chunk downloads only when
/agent is opened.
Hint: set loading to false in a finally block so it is reset on both success and failure. Derive the filtered list with
.filter() at render time; keep the full array in state.
Task 3: Express REST API, Middleware Pipeline and JWT Authentication
Unit 3 · Practicals 4, 7 · CO2, CO6
Build the Express backend for SwiftParcel and implement the following REST endpoints:
Method Endpoint Access Purpose
POST /api/v1/auth/register Public Register a customer (bcrypt hash, role always
customer)
POST /api/v1/auth/login Public Verify password, issue JWT containing id and
role (expiry 1h)
12/8/26, 1:19 PM ITUE301:AWDF - Open-Book Practical Examination (CSPIT, CHARUSAT)
https://dfms.charusat.ac.in/itue301/ue/SetA/ 4/7
4 Marks
GET /api/v1/hubs Public List hubs (cached in Task 5)
PATCH /api/v1/hubs/:id Agent Toggle isOperational (cache invalidation in
Task 5)
POST /api/v1/parcels Customer Book a parcel
GET /api/v1/parcels/my Customer List the logged-in customer's parcels
PATCH /api/v1/parcels/:id/cancel Owner
only
Cancel own parcel (403 if not the owner)
PATCH /api/v1/parcels/:id/status Agent Move parcel to the next status
Create the following middleware, each in its own file under /middleware:
Never return the password hash in any response. Use status codes 200, 201, 400, 401, 403, 404, 409 and 500
as applicable, and test with Postman or Thunder Client.
In README.md, state which level of the Richardson Maturity Model your API reaches and justify it in two lines.
Hint: order matters: app.use(requestLogger) → express.json() → routers → 404 handler → error handler.
Create the agent account by setting role: 'agent' directly in MongoDB: the register endpoint must ignore any
role sent by the client.
Task 4: MongoDB + Mongoose Schema Design, Validation and Business Rules
Unit 3 · Practical 5 · CO2, CO3
Connect to MongoDB with Mongoose using MONGO_URI from .env. Create the following three schemas (use {
timestamps: true } on all three):
Schema Field Requirement
Customer name required; email required, unique, lowercase; password required, select: false; phone
String; role enum customer | agent | admin, default 'customer'
requestLogger (global): logs [METHOD] [PATH] [STATUS] [RESPONSE-TIME ms], using res.on('finish')
to capture the final status code.
-
authGuard: verifies the Bearer JWT, attaches req.user = { id, role }, returns 401 if the token is missing,
invalid or expired.
-
- authorize(...roles): returns 403 if req.user.role is not allowed.
validateParcel: checks the POST body (destinationCity non-empty, weightKg a number, serviceType
allowed) and returns 400 before any database call.
-
A 404 handler for unknown routes and a global error handler registered last, both returning structured
JSON { success:false, message } with no stack trace.
-
12/8/26, 1:19 PM ITUE301:AWDF - Open-Book Practical Examination (CSPIT, CHARUSAT)
https://dfms.charusat.ac.in/itue301/ue/SetA/ 5/7
4 Marks
Hub name required; city required; pincode required, must match a 6-digit pattern; isOperational
Boolean, default true
Parcel trackingId required, unique; customerId ref Customer, required; originHubId ref Hub,
required; destinationCity required; weightKg required, min 0.1, max 30; serviceType enum,
default 'standard'; charge min 0; status enum, default 'booked'
Add a compound index on Parcel { customerId: 1, createdAt: -1 }. Seed at least 3 hubs (one with
isOperational: false) using Compass, mongosh or a seed script.
POST /api/v1/parcels must: (a) return 400 if the origin hub does not exist or is not operational; (b) compute
charge on the server using the scenario rule, ignoring any charge sent by the client; (c) generate a unique
trackingId (e.g. SP + timestamp + random digits); (d) save and return 201.
PATCH /parcels/:id/cancel is allowed only when status is booked (else 400). PATCH /parcels/:id/status
must move forward only, in the order booked → in-transit → out-for-delivery → delivered; any
backward or skipped move returns 400.
GET /api/v1/parcels/my must filter by req.user.id, sort newest first, and use .populate('originHubId',
'name city').
Map database errors to meaningful JSON instead of exposing the raw Mongoose error: ValidationError →
400 with a list of messages; duplicate key (code 11000, e.g. email already registered) → 409; invalid ObjectId
(CastError) → 400. Show at least one of these in the report.
Hint: keep the allowed order in an array, const FLOW = ['booked','in-transit','out-fordelivery','delivered'], and accept a move only when the new index equals the current index + 1.
Task 5: Caching, Event-Driven Asynchronous Processing and Scaling Analysis
Units 3, 4 · Practicals 9, 10 · CO4
(a) In-memory caching. Cache the response of GET /api/v1/hubs with node-cache using a 60-second TTL.
Add an X-Cache response header with value MISS (served from MongoDB) or HIT (served from cache). When
an agent calls PATCH /api/v1/hubs/:id, delete the cached key so the next GET is a MISS and shows the
updated hub.
(b) Response-time evidence. In Postman, record 3 MISS and 3 HIT response times for GET /hubs. Put them
in a table in README.md with the average of each, and write one sentence interpreting the difference.
(c) Event-driven background work. Create a custom class extending Node.js EventEmitter in
events/parcelEvents.js and export a single shared instance. After a parcel is saved in POST /parcels, emit
parcel-booked with the parcel's trackingId, destinationCity and customer email. In a separate file
listeners/notificationListener.js, handle the event by simulating an SMS notification that takes 2
seconds (setTimeout or an awaited delay), logging [NOTIFY] start and [NOTIFY] done with timestamps.
Errors in the listener must be caught and logged, never crash the server.
The API must send its 201 response without waiting for the notification. Provide console-log evidence where
the requestLogger line for POST /parcels (with its response time) appears before [NOTIFY] done.
12/8/26, 1:19 PM ITUE301:AWDF - Open-Book Practical Examination (CSPIT, CHARUSAT)
https://dfms.charusat.ac.in/itue301/ue/SetA/ 6/7
(d) Scaling analysis. In README.md, answer in 3-5 lines: SwiftParcel will run the backend as 3 instances behind
a load balancer. What goes wrong with your node-cache and your in-process EventEmitter, and what would
you replace each with? Relate your answer to stateless service design.
Hint: use one cache key such as 'hubs:all' so invalidation is a single cache.del(). Register the listener once
at server start (require('./listeners/notificationListener') in server.js).
Submission Requirements
1. Public GitHub repo itue301-exam-[roll-number]-[batch] containing /frontend and /backend, a
README.md (run steps, Richardson level, bundle-size table, cache timing table, scaling analysis)
and .env.example.
2. Submit a PDF [RollNo]_SetA_Report.pdf with these screenshots:
MyParcelsPage showing ParcelCards with status badges and the filter;
Postman showing POST /api/v1/parcels returning 201;
Postman showing a 400 or 409 error response from Task 4;
Build output with the separate AgentPanel chunk and the Network tab under Slow 3G;
Postman headers showing X-Cache: MISS then HIT;
Console log showing the POST response logged before [NOTIFY] done;
MongoDB Compass/Atlas showing a saved Parcel document.
Final Submission (both required): ① GitHub repository link + final commit SHA  ·  ②
[RollNo]_SetA_Report.pdf: submit both through the Google Form shared by faculty before the exam ends.
12/8/26, 1:19 PM ITUE301:AWDF - Open-Book Practical Examination (CSPIT, CHARUSAT)
https://dfms.charusat.ac.in/itue301/ue/SetA/ 7/7