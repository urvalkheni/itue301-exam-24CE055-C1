# Verification and report checklist

## Measurements for the root README

The [root README](../../README.md) contains setup, the bundle table, Richardson Level 2, and the scaling analysis.

- [ ] In Postman, send `GET /api/v1/hubs` twice after the 60-second expiry. Record the elapsed time for the `X-Cache: MISS` response and the immediate `X-Cache: HIT`. Repeat until you have three of each. Enter all six times, both averages, and one sentence interpreting the measured difference in the README.

## Screenshots for `24CE055_SetA_Report.pdf`

- [ ] **My Parcels.** Sign in as a customer and open `/my-parcels`. Capture the status dropdown and parcel cards with visible badges.
- [ ] **Booking 201.** In Postman, book a 2 kg express parcel with an open hub and a customer session. Capture the request URL and the response showing 201, tracking ID, and charge. Hide authorization values.
- [ ] **Task 4 error.** In Postman, repeat a booking with `weightKg: 31` and capture the 400 with validation messages, or capture a duplicate registration returning 409.
- [ ] **Build output.** Run `npm run build` in `frontend/` and capture the terminal showing the main JS bundle and separate `AgentPanel-*.js` chunk.
- [ ] **Deferred chunk.** Open the production preview in Chrome. In DevTools Network, enable Preserve log and Disable cache, choose Slow 3G, and filter for `AgentPanel`. Capture the empty filter before navigation and the chunk request after an agent opens `/agent`.
- [ ] **Cache headers.** In Postman, capture `X-Cache: MISS` followed by `X-Cache: HIT` under response headers, with elapsed times visible.
- [ ] **Notification logs.** Book a parcel with a fictional account and capture the server console showing `[NOTIFY] start`, `[POST] /api/v1/parcels 201` with elapsed time, and `[NOTIFY] done`.
- [ ] **Saved parcel.** In MongoDB Compass, open `swiftparcel_24ce055` → `Parcel` → Documents and filter by `{ "trackingId": "SP17967193705289287" }`. Capture the saved document.

## Final checks

- [ ] Verify an unauthenticated request returns 401, role restrictions return 403, and one customer cannot cancel another customer's booking.
- [ ] Verify closed-hub rejection, invalid status transitions, and successful booking, cancellation, and agent updates.
- [ ] Verify the public repository name `itue301-exam-24CE055-C1` and that the final SHA includes both applications, the root README, and environment examples. Keep real `.env` files local.
- [ ] Use the [submission notes](../submission-notes.md) for the faculty Google Form.
