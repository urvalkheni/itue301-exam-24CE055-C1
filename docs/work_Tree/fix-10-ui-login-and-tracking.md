# Phase 10: `fix/10-ui-login-and-tracking`

## Branch Name
`fix/10-ui-login-and-tracking`

## Prerequisites
- `main` (`1151b8d`) containing backend reliability fixes (`fix/08-backend-reliability`) and `docs/` cleanup (`chore/09-final-submission`).

## Implementation Instructions
1. Fix login validation, pending state, error recovery, single-submit guard, and `NavBar` active links (`NavLink`).
2. Make layout responsive across desktop, tablet, and `360px` mobile without horizontal overflow; wrap long tracking IDs and badges cleanly in `ParcelCard`.
3. Add destination city dropdown (`Ahmedabad`, `Surat`, `Vadodara`, `Rajkot`, `Gandhinagar`, `Anand`, plus `Other city…` custom input) to `BookParcelPage`.
4. Add optional `"Suggest origin hub"` using browser `navigator.geolocation` + local city coordinates (no external map API/key) and `"Refresh"` + visibility-aware auto-refresh (`15s`) in `MyParcelsPage`.
5. Measure comparable eager vs. lazy `AgentPanel` builds and update `README.md`.

## Acceptance Checks
- Production `vite build` passes; `AgentPanel` emits as a separate chunk.
- Headless Chromium checks pass on desktop (`1280px`) and mobile (`360px`) against `vite preview` (`4173`) and live backend on a disposable DB.

## Proposed Commit
**Title:** `fix(frontend): improve login recovery, responsive layout, city dropdown, and live status refresh`
**Body:**
```text
Harden LoginPage validation/error recovery and NavBar active states.
Make forms, cards, and headers responsive down to 360px without overflow.
Add destination city dropdown with custom Other option, local geolocation
origin hub suggestion, and non-overlapping live status refresh on MyParcelsPage.
Update docs/work_Tree phase index and eager/lazy bundle sizes in README.md.
```
