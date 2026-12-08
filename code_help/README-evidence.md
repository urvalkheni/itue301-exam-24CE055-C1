# Verification and report checklist

## Measurements and analysis for the root README

- [ ] Document frontend and backend startup, MongoDB setup, and required environment variables. The backend must start with `node server.js` or `npm start`.
- [ ] Run `npm run build` with the eager Agent Panel import, then with the lazy import. Record main JavaScript output sizes in a two-row table using the same unit. Keep the build output that shows the separate chunk.
- [ ] Record three Postman response times for hub cache misses and three for hits. Confirm the `X-Cache` header for each request and record the averages in milliseconds. Use the 60-second expiry or a hub toggle to obtain fresh misses. Interpret the measured difference in one sentence.
- [ ] Explain the API's planned Richardson Maturity Model Level 2 in two lines. The API uses resource paths, HTTP methods, and status codes, and has no hypermedia controls.
- [ ] Explain in three to five lines how three backend instances would each have their own cache and in-process events. Discuss a shared cache such as Redis and a durable message queue for background work, keeping API instances stateless.

## Screenshots for `24CE055_SetA_Report.pdf`

- [ ] My Parcels displays real parcel cards with status badges and the filter.
- [ ] Postman shows `POST /api/v1/parcels` returning 201.
- [ ] Postman shows a database validation-related 400 or a duplicate-key 409, such as duplicate registration.
- [ ] Build output shows the separate Agent Panel chunk.
- [ ] DevTools Network under Slow 3G shows the chunk requested when an agent opens `/agent`. Use the built frontend for this capture and disable the browser cache.
- [ ] Postman headers show `X-Cache: MISS` followed by `X-Cache: HIT`. Also verify a hub toggle causes another miss with the changed data.
- [ ] Console shows the booking request's 201 response log before `[NOTIFY] done`.
- [ ] MongoDB Compass or Atlas shows a saved Parcel document.

## Final checks

- [ ] Verify an unauthenticated request returns 401, role restrictions return 403, and one customer cannot cancel another customer's booking.
- [ ] Verify closed-hub rejection, invalid status transitions, and successful booking, cancellation, and agent updates.
- [ ] Verify the public repository name `itue301-exam-24CE055-C1` and that the final SHA includes both applications, the root README, and environment examples. Keep real `.env` files local.
- [ ] Submit the public repository URL and final commit SHA together with the report PDF through the faculty Google Form.
