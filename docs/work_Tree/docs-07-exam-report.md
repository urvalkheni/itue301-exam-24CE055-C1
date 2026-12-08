# Phase 7: `docs/07-exam-report`

## Branch Name
`docs/07-exam-report`

## Prerequisites
- Phases 1–6 committed/approved and MongoDB + Postman/DevTools captures completed.

## Implementation Instructions
1. Verify all five tasks end-to-end against the [Set A brief](../Set%20-%20A.pdf) and the [evidence checklist](../code_help/README-evidence.md).
2. Update root `README.md` with:
   - Project name (`SwiftParcel`), roll number (`24CE055`), batch (`C1`), Set (`A`).
   - Frontend and backend startup steps (`node server.js` and `npm start` for backend), MongoDB setup, and demo agent promotion steps.
   - Two-row eager vs. lazy bundle size table (actual measurements).
   - Cache timing table (3 MISS, 3 HIT, averages, 1-sentence interpretation).
   - Two-line Richardson Maturity Model Level 2 explanation.
   - 3–5 line scaling analysis (3 backend instances behind load balancer, stateless design, Redis + durable queue).
3. Assemble `24CE055_SetA_Report.pdf` with all eight evidence views.
4. Verify repo name (`urvalkheni/itue301-exam-24CE055-C1`), public visibility, no tracked `.env` or secrets, and record final commit SHA.

## Acceptance Checks
- All items in the [evidence checklist](../code_help/README-evidence.md) are checked off.
- Root `README.md` contains no placeholder numbers.

## Evidence to Collect
- Final public GitHub URL + final commit SHA + `24CE055_SetA_Report.pdf`.

## Proposed Commit
**Title:** `docs: complete root README measurements, analysis, and exam report`
**Body:**
```text
Document SwiftParcel setup, bundle-size comparison, cache timing measurements,
Richardson Maturity Model Level 2 justification, and multi-instance scaling analysis.
Add final exam report PDF for ITUE301 Set A submission.
```
