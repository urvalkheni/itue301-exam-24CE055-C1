# SwiftParcel Implementation Phases (`work_Tree`)

Roll Number: `24CE055` | Batch: `C1` | Set: `A`
Target Repository: `https://github.com/urvalkheni/itue301-exam-24CE055-C1`

## Phase Index

| **Phase** | **Branch** | **Task Card** | **Focus** |
| --- | --- | --- | --- |
| 1 | `chore/01-swiftparcel-setup` | [chore-01-swiftparcel-setup.md](https://github.com/urvalkheni/itue301-exam-24CE055-C1/blob/main/docs/work_Tree/chore-01-swiftparcel-setup.md) | Vite + React & Express scaffold, env examples, `.gitignore`, `work_Tree` |
| 2 | `feat/02-mongoose-models` | [feat-02-mongoose-models.md](https://github.com/urvalkheni/itue301-exam-24CE055-C1/blob/main/docs/work_Tree/feat-02-mongoose-models.md) | MongoDB connection, `Customer`/`Hub`/`Parcel` schemas, indexes, hub seed script |
| 3 | `feat/03-rest-api-auth` | [feat-03-rest-api-auth.md](https://github.com/urvalkheni/itue301-exam-24CE055-C1/blob/main/docs/work_Tree/feat-03-rest-api-auth.md) | 8 `/api/v1` endpoints, JWT + bcrypt, middleware pipeline, error mapping |
| 4 | `feat/04-react-pages-routing` | [feat-04-react-pages-routing.md](https://github.com/urvalkheni/itue301-exam-24CE055-C1/blob/main/docs/work_Tree/feat-04-react-pages-routing.md) | `AuthContext`, router, `NavBar`, `ProtectedRoute`, `ParcelCard`, 4 pages (eager `AgentPanel`) |
| 5 | `feat/05-api-integration-lazy-agent` | [feat-05-api-integration-lazy-agent.md](https://github.com/urvalkheni/itue301-exam-24CE055-C1/blob/main/docs/work_Tree/feat-05-api-integration-lazy-agent.md) | API wiring, 401 handling, status filter, `React.lazy` + `Suspense`, bundle & Slow 3G evidence |
| 6 | `feat/06-cache-parcel-events` | [feat-06-cache-parcel-events.md](https://github.com/urvalkheni/itue301-exam-24CE055-C1/blob/main/docs/work_Tree/feat-06-cache-parcel-events.md) | `node-cache` (60s TTL, `X-Cache`), `EventEmitter` (`parcel-booked`), async listener, timings |
| 7 | `docs/07-exam-report` | [docs-07-exam-report.md](https://github.com/urvalkheni/itue301-exam-24CE055-C1/blob/main/docs/work_Tree/docs-07-exam-report.md) | Root `README.md`, RMM Level 2, scaling analysis, `24CE055_SetA_Report.pdf`, final SHA |
| 8 | `fix/08-backend-reliability` | [fix-08-backend-reliability.md](https://github.com/urvalkheni/itue301-exam-24CE055-C1/blob/main/docs/work_Tree/fix-08-backend-reliability.md) | Booking consistency, `cacheEpoch` invalidation race fix, login validation, native `bcrypt`, setup docs |
| 9 | `chore/09-final-submission` | [chore-09-final-submission.md](https://github.com/urvalkheni/itue301-exam-24CE055-C1/blob/main/docs/work_Tree/chore-09-final-submission.md) | Repo cleanup under `docs/`, `submission-notes.md`, submission-ready tree on `main` |
| 10 | `fix/10-ui-login-and-tracking` | [fix-10-ui-login-and-tracking.md](https://github.com/urvalkheni/itue301-exam-24CE055-C1/blob/main/docs/work_Tree/fix-10-ui-login-and-tracking.md) | Login UX/recovery, responsive 360px+ layout, destination city dropdown, hub suggestion, live parcel refresh |

## Workflow Rules

1. Branch each phase from the previous approved phase commit.
2. Never commit real `.env` files, `node_modules/`, or `dist/` build artifacts.
3. Run checks and inspect `git diff` before each phase review.
4. Wait for user confirmation before pushing any branch or starting the next phase.
