# Backlog

Ordered, executable tasks. IDs are stable: never renumber, only add, split (e.g. `P0-7a`) or mark done with a date. Every item names a `file:line` surface and a testable "Done when". Status values: `OPEN`, `SPLIT`, `BLOCKED (reason)`, `DONE (date)`, plus `OPEN — re-authorised <date>` for items reopened by a new user decision. Baseline evidence is in [`progress.md`](progress.md).

## Horizon map

| Horizon | IDs | Meaning |
|---|---|---|
| Short term | `P0-1` … `P0-10`, `P0-11`, `P1-1`, `P1-2`, `V1-1` … `V1-3`, `CV-1` … `CV-4` | Next assistant sessions. Concrete, local, verifiable (`P1-1`/`P1-2` re-authorised 2026-11-26; no push/publish/spend without final confirmation). |
| Midterm | `M1-1` … `M1-6`, `M2-1` … `M2-3` | Real-world validation, product/team milestones, GTM proof. |
| Long term | `M3-1` … | Product shape, deployment posture, business model, scale exits. |

Gate: `P1-1` and `P1-2` were **re-authorised 2026-11-26** and are now `DONE (2026-11-26)`; all short-term IDs are done. The next work is human only — see `docs/PILOT_HANDOFF.md`. Do not push, publish or spend without final explicit confirmation.

---

## Short term

- [x] **`P0-1` — Replace the broken `lint` script and add `typecheck`.** `DONE (2026-11-26)`
  - Surface: `package.json:6-11` (`"lint": "next lint"`); `next lint` removed in `next@16.2.9` — verified failure: `Invalid project directory provided, no such directory: ...\synodos\lint`.
  - Do: choose ESLint flat config or `tsc --noEmit`; add scripts; ensure Windows/PowerShell ergonomics (`npm.cmd`, since plain `npm` is blocked by execution policy).
  - **Done when:** `npm.cmd run lint` and `npm.cmd run typecheck` both exit 0; no `next lint` remains; result recorded in `progress.md`.

- [x] **`P0-2` — Add a test runner and first unit tests for pure logic.** `DONE (2026-11-26)`
  - Surface: no test runner/config/script exists; targets `lib/itineraries.ts:130-150` (`buildItinerary`), `:156-190` (`rebuildDay`), `lib/feasibility.ts:62-66` (`travelMinutes`), `:68-119` (`validateDay`).
  - Do: add `test` script; cover duplicate-stop exhaustion, closed-weekday handling, past-midnight close, swap behaviour and a malformed-title fallback.
  - **Done when:** `npm.cmd test` exits 0 and each named function has at least one assertion that fails on the current known defect.

- [x] **`P0-3` — Validate each day with its own date; separate hard from advisory constraints.** `DONE (2026-11-26)`
  - Surface: `lib/feasibility.ts:121-122` (one `date` for all days), `:68-69` (weekday from that date), `:91-104,118` (all warnings), `:80-81,94-97` (last-entry blamed on closing), `components/planner/Planner.tsx:112`.
  - Do: per-day date = start + index; closed/past-closing → infeasible; long transfer → advisory; fix or remove the unused `city` parameter.
  - **Done when:** a Fri/Sat/Sun 3-day test reports three different weekdays; a closed venue produces `feasible: false`; a >60 min transfer remains visible but advisory.

- [x] **`P0-4` — Eliminate repeated stops on 4–7 day plans.** `DONE (2026-11-26)`
  - Surface: `lib/itineraries.ts:139-143` (`pool[0] ?? fallback[d % fallback.length]`); only 3 items per slot per city (`:49-59` ff.); UI allows 2–7 days at `Planner.tsx:190`.
  - Do: explicitly cap, expand the dataset, or degrade gracefully with a visible notice; make `rebuildDay` re-check feasibility (`:167-187`); fix the contradicting comment (`:152-155`).
  - **Done when:** a 7-day plan for every city has no repeated item in any slot; `rebuildDay` output passes `validatePlan`.

- [x] **`P0-5` — Reconcile per-stop currency with the USD-equivalent model.** `DONE (2026-11-26)`
  - Surface: `components/planner/Planner.tsx:319` renders `item.price` with `city.currency`; `lib/itineraries.ts:195-197` says the aggregate is USD; `Planner.tsx:222-225` claims local stop prices; no FX code exists.
  - Do: pick one truth (convert, relabel, or remove per-stop prices) and apply it to data comment, form note and rendered output.
  - **Done when:** no displayed number is followed by a currency it does not represent; a test asserts the rendered symbol for Tokyo and Bali.

- [x] **`P0-6` — Implement or retract "Save plan".** `DONE (2026-11-26)`
  - Surface: `components/planner/Planner.tsx:78` (`setItem` only); no `getItem` in the repo; `README.md:18` advertises save.
  - Do: versioned read path with corrupt-payload handling, or remove the button and correct the README.
  - **Done when:** a generated plan is restored after reload, or neither UI nor docs claim saving works.

- [x] **`P0-7` — Resolve the critical/high dependency advisories.** `DONE (2026-11-26)`
  - Surface: `package.json:13` pins `next@16.2.9`; `npm.cmd audit` → 3 vulnerabilities (2 high, 1 critical) in next/postcss/sharp; suggested fix `next@16.4.6` is outside the stated range.
  - Do: upgrade in a controlled branch, run build + tests, or record a written risk acceptance in `decisions.md`.
  - **Done when:** `npm.cmd audit` exits 0, or an explicit accepted-risk decision is appended and the build still exits 0.

- [x] **`P0-8` — Harden the waitlist form's data handling.** `DONE (2026-11-26)`
  - Surface: `components/ui/WaitlistForm.tsx:7` (hard-coded personal Gmail), `:34` (`_captcha: 'false'`), `:59-74` (client-only regex, `noValidate`), no consent/retention/privacy link; `README.md:19`.
  - Do: env-configured endpoint, CAPTCHA on, consent checkbox, privacy link, server-side validation where possible; no secrets in tracked files.
  - **Done when:** no personal address in tracked source; submission requires consent; a privacy-policy URL is linked or the form is disabled pending one.

- [x] **`P0-9` — Reconcile marketing claims with implemented capabilities.** `DONE (2026-11-26)`
  - Surface: `lib/site.ts:10,49-54`, `README.md:3,5`, `components/ui/ConceptModal.tsx:24,51`, `components/sections/Idea.tsx:22-25`, `components/sections/Features.tsx:9-14`, `app/layout.tsx:44` (no OG image), `Idea.tsx:1` (unused import).
  - Do: downgrade or implement claims; label concept data consistently; add an OG image or lower the Twitter card type.
  - **Done when:** each public claim maps to an implementing `file:line` or is labelled concept; no unused import; social card has an image or no image claim.

- [x] **`P0-10` — Verify generated artefacts against source, repeatably.** `DONE (2026-11-26)`
  - Surface: `next.config.ts:6-10`, `out/index.html` (42,979 bytes; 0 Google-font requests; 8 `.woff2` preloads; 1 FormSubmit disclosure mention).
  - Do: encode the check (clean build → assert route set, asset URLs carry `/synodos`, no CDN font requests) in a script.
  - **Done when:** the check runs from one command and fails on a deliberately broken `basePath`.

- [x] **`P1-1` — Add a CI quality gate before deploy.** `DONE (2026-11-26)`
  - Surface: `.github/workflows/deploy-pages.yml:20-31` (no lint/test/typecheck); `desktop-release.yml:9-10` grants `contents: write` workflow-wide.
  - Do: gate `npm ci → typecheck → lint → test → build → deploy`; least-privilege permissions.
  - **Done when:** a deliberately failing test blocks the Pages job; no write permission on build-only jobs.

- [x] **`P1-2` — Public-repo scaffolding (LICENSE notice, THIRD_PARTY_NOTICES, CONTRIBUTING, CHANGELOG, CI badge).** `DONE (2026-11-26)`
  - Surface: repo is already `PUBLIC` with `licenseInfo: null` (`gh repo view`); no `LICENSE`, `CONTRIBUTING.md`, `CHANGELOG.md`, `SECURITY.md` or `THIRD_PARTY_NOTICES` exists at the 2026-11-25 baseline.
  - Do: proprietary notice per the 2026-11-25 licence choice, re-authorised 2026-11-26; source-linked third-party notices; contribution/change policy; CI badge. Never make the repo public or push without fresh confirmation.
  - **Done when:** files exist and are linked from `README.md` (badge included), and no push/publication happened without fresh confirmation. Rendering the badge is post-push human work.

- [x] **`P0-11` — Static privacy page and waitlist consent/endpoint hardening.** `DONE (2026-11-26)`
  - Surface: `app/privacy/page.tsx` (new); `components/ui/WaitlistForm.tsx:7,34,59-74` (hard-coded Gmail, `_captcha: 'false'`); `.env.example` (new key).
  - Do: require `NEXT_PUBLIC_WAITLIST_ENDPOINT`; disable the form with a visible notice when it is unset; restore the CAPTCHA default; require explicit consent; link the static privacy page. No external account is created by the agent.
  - **Done when:** no personal address is hard-coded in tracked source; the form cannot submit without consent or an endpoint; the privacy page builds and is linked; no account or money was committed.

- [x] **`V1-1` — Full verification matrix with exact commands and results.** `DONE (2026-11-26)`
  - Surface: `progress.md` (append-only command/result log); `package.json:6-11` (script surface).
  - Do: record one matrix covering build, typecheck, lint, test, audit, artifact check, e2e smoke and both build variants, each with the exact command, exit code and observed output.
  - **Done when:** every row names a command actually run in this repo and a result actually observed; no cell is a target, estimate or inferred pass.

- [x] **`V1-2` — Reproducible artifact check, root-path and subpath variants.** `DONE (2026-11-26)`
  - Surface: `scripts/verify-artifact.mjs`, `scripts/verify-variants.mjs` (new); `next.config.ts:6-10` (`basePath: '/synodos'`); `lib/site.ts` (site URL/path config).
  - Do: encode clean-build artifact assertions and run them for both the root path and `/synodos`, without hand-editing tracked config between variants; record both runs in `progress.md`.
  - **Done when:** one command verifies route set, asset URLs and self-hosted fonts for each variant, and the check fails on a deliberately broken `basePath`.

- [x] **`V1-3` — Browser e2e smoke test on locally installed Edge/Chrome.** `DONE (2026-11-26)`
  - Surface: `tests/e2e` (new); `package.json:6-11` (script surface).
  - Do: use `playwright-core` against a locally installed Edge/Chrome binary (no browser download, no external service); exercise load → city/day select → plan → rebuild → artifact assertions.
  - **Done when:** the smoke command exits 0 locally using the discovered browser path, with the exact command and result recorded in `progress.md`.

- [x] **`CV-1` — CV-ready documentation set.** `DONE (2026-11-26)`
  - Surface: root `README.md`; `CONTRIBUTING.md`, `CHANGELOG.md`, `THIRD_PARTY_NOTICES.md`, `LICENSE` (new).
  - Do: rewrite `README.md` around verified capabilities and exact commands; add contribution/change policy, source-linked third-party notices and a proprietary notice per the 2026-11-25 licence decision. No push or publication.
  - **Done when:** all five files exist, every claim maps to a file:line or a recorded command, and the licence posture still says proprietary.

- [x] **`CV-2` — Scripted walkthrough with deterministic fixtures.** `DONE (2026-11-26)`
  - Surface: `docs/WALKTHROUGH.md`, `scripts/capture-walkthrough.mjs` (new).
  - Do: freeze fixture inputs and expected outputs, then capture a repeatable narrative walkthrough from the local build; store captures locally only.
  - **Done when:** a fresh run of the script reproduces the documented outputs from the committed fixtures.

- [x] **`CV-3` — Content-free event harness.** `DONE (2026-11-26)`
  - Surface: `lib/events.ts` (new) and its unit test.
  - Do: emit only allowlisted event names plus a timestamp; never include user text, emails, itinerary content or free-form fields; never transmit over the network.
  - **Done when:** a test asserts an allowlisted event carries only name + timestamp and that arbitrary user input cannot enter the payload or trigger a request.

- [x] **`CV-4` — Pilot handoff document.** `DONE (2026-11-26)`
  - Surface: `docs/PILOT_HANDOFF.md` (new).
  - Do: define the seven-day pilot script, what to ask in real interviews, how real waitlist signups and partner conversations are recorded, and the exact boundary where the agent stops and humans take over.
  - **Done when:** the document lists the human-only steps as unstarted targets and contains no claimed interviews, signups or partner outcomes.

---

## Midterm

- [ ] **`M1-1` — Per-stop verification ledger.** `OPEN`
  - The planner has stable stop IDs, a stop-level evidence ledger, explicit unknown states and v1 save recovery. The real-catalog test checks ID coverage, and Belém's Monday-closure test exercises title-independent lookup.
  - Evidence coverage is 30 of 36 stops. See the November 29 evidence follow-up in `progress.md` for the six remaining stops by city.
  - Exit: all items carry `source`, `checkedAt` and confidence. Each source must identify the claim it supports.

- [ ] **`M1-2` — Hard-constraint solver with per-day dates and timezones.** `OPEN`
  - Surface: `lib/feasibility.ts:27,61-66,68-119,121-128`; `docs/REVISED_PLAN.md:7,24,77,90`.
  - Exit: closed venues block a day; timezones handled per city; no seasonal/holiday claim remains undocumented; test matrix covers 4 cities × 7 weekdays.
  - Delivered slice: **Replace stop** validates the selected day against its calendar date and estimated transfers, avoids stops used elsewhere, and preserves every other stop. Saved plans retain their date and pre-date v1 saves still restore. Broader seasonal and holiday coverage remains open.

- [ ] **`M1-3` — Budget truth: input constrains plan, prices display honestly.** `OPEN`
  - Surface: `Planner.tsx:28,45-56,165,319`, `lib/itineraries.ts:192-215`, `docs/REVISED_PLAN.md:36`.
  - Exit: an over-budget plan is flagged in the UI; category sums equal the headline total; no FX mislabelling.
  - Replace stop shows the old and new USD stop estimates. The city budget estimate remains separate from those stop prices.

- [ ] **`M1-4` — Consent, retention and deletion for waitlist data.** `OPEN`
  - Surface: `WaitlistForm.tsx:7,34,79-82`, `docs/PRODUCT_RESEARCH.md:79-90` (none implemented).
  - Exit: privacy policy live; consent recorded; export/delete path tested; Human/legal sign-off appended to `decisions.md`.

- [ ] **`M1-5` — Real-world validation.** `OPEN`
  - Surface: `docs/CONSUMER_RESEARCH.md`, `docs/REVISED_PLAN.md:21-54` (targets only, no instrumentation).
  - Exit: ≥10 structured interviews (target), ≥3 partner conversations (target), go/no-go recorded against each documented gate.

- [ ] **`M1-6` — Desktop packaging quality.** `OPEN`
  - Surface: `desktop/package.json:20-51` (no icon, minimal deb metadata), `:29` (`../out` coupling), `desktop-release.yml:19-20` (unsigned), `README.md:42`.
  - Exit: root `dist:desktop` script; icons + deb fields set; signed builds on Windows/macOS; no stale-`out` packaging.

- [ ] **`M2-1` — LLM drafting with eval harness.** `OPEN`
  - Surface: `docs/REVISED_PLAN.md:77-78` (documented only); no AI/eval code exists.
  - Exit: eval dataset + scorer in repo; solver remains authoritative; cost per plan < $0.05 target measured, not assumed.

- [ ] **`M2-2` — One live inventory/bookings handoff.** `OPEN`
  - Surface: `lib/itineraries.ts:217-245` (four static provider links), `Planner.tsx:340`, `docs/REVISED_PLAN.md:40-41`.
  - Exit: one city with live data; merchant of record and refund path stated; no unauthorised affiliate IDs.

- [ ] **`M2-3` — Funnel instrumentation for documented gates.** `OPEN`
  - Surface: `docs/REVISED_PLAN.md:21-54`; no analytics found in source or built HTML.
  - Exit: each gate has a measurable event and a dashboard; consent respected; "no tracking" copy reconciled first.

---

## Long term

- [ ] **`M3-1` — Product shape: solver-governed companion with a verified place graph.** `OPEN`
  - Exit: in-trip disruption mode, PWA/offline support (currently claimed at `lib/site.ts:10` with no manifest), and ≥3 live partner cities.

- [ ] **`M3-2` — Deployment posture: static client + optional self-hosted API.** `OPEN`
  - Exit: no runtime secret in tracked files (`.gitignore:4`); documented self-host path; on-prem/desktop package maintained.

- [ ] **`M3-3` — Business model and scale exit.** `OPEN`
  - Exit (targets): ≥1,000 paying subscribers; ≥40% 30-day retention; ≥99% sourced stops; p95 plan generation < 2 s; cost per plan < $0.05; zero critical advisories; signed releases on all three platforms.

---

## Final constraint-engine validation — 2026-11-26

- [x] **`F1-1` — Systematic validation matrix for every city and duration.** `DONE (2026-11-26)`
  - Surface: `scripts/validate-matrix.ts`, `tests/unit/matrix.test.ts`.
  - Evidence: 196 combinations (4 cities × supported durations × 7 weekdays × 4 interest sets), 476 generated days, 0 hard conflicts, 28 advisories, 0 duplicates, 0 incomplete builds; SHA-256 `f85b4f30002cb31f6ee94a6c05e86a143fa7816efc48d855426291c18eca22dd`.
  - **Done when:** `npm.cmd run validate:matrix` exits 0 and the same invariants run in `npm test`. Verified.

- [x] **`F1-2` — One-day rebuild could place a venue closed on that date.** `DONE (2026-11-26)`
  - Surface: `lib/itineraries.ts` (`rebuildDayWithStatus`, `buildItineraryWithStatus`), `components/planner/Planner.tsx`, `app/globals.css`.
  - Before: 60 of 476 rebuilds produced a hard closure conflict. After: 0 of 476. A rebuild with no open alternative is reported as `limited` and the UI says no attraction was invented.
  - **Done when:** `npm.cmd run validate:matrix` reports `rebuildHardConflicts: 0` and a matrix test asserts limited rebuilds stay conflict-free. Verified.

- [x] **`F1-3` — Invalid dates and group sizes had no pure validation path.** `DONE (2026-11-26)`
  - Surface: `lib/planner-input.ts`, `components/planner/Planner.tsx`, `tests/unit/planner-input.test.ts`.
  - **Done when:** strict ISO dates and 1–4 travellers are rejected with visible messages; e2e proves no plan is generated. Verified.

- [x] **`F1-4` — Electron static server was not testable without Electron.** `DONE (2026-11-26)`
  - Surface: `desktop/server.js`, `desktop/main.js`, `desktop/package.json`, `tests/unit/desktop-server.test.ts`.
  - **Done when:** a real HTTP test serves both `/synodos/` and root-path exports and rejects out-of-prefix paths. Verified. Full Electron packaging remains unsigned/unsupported on some platforms and is documented in `docs/DESKTOP.md`.

- [x] **`F1-5` — CV-ready case study, architecture, examples and canonical demo.** `DONE (2026-11-26)`
  - Surface: `docs/CASE_STUDY.md`, `docs/ARCHITECTURE.md`, `docs/EXAMPLE_ITINERARIES.md`, `docs/DESKTOP.md`, `README.md`.
  - **Done when:** numbers trace to recorded commands; no live-inventory, booking or generative-AI claim; canonical demo URL and deterministic fixtures documented. Verified.

- [ ] **`F1-6` — Owner-only publication of the freeze.** `HUMAN ONLY`
  - Push, CI watch, GitHub Pages/Vercel deployment confirmation, signed desktop releases and the student pilot. Agent work stops at the boundary in `docs/PILOT_HANDOFF.md`.
