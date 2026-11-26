# AI-Driven Software Engineering — Practice #13

**Compare code-based and low-code solutions — Smart Campus Room Availability Checker**

- Student: Dias Tursynbek, ID 24B032073
- Class time: Thursday 14:00–17:00 (practice lesson: November 26, 2026)
- AI tool: Claude Code 2.1.322 (Anthropic) — Claude Sonnet 5.5 (code-based implementation), Claude Opus 5.5 (Appsmith editor, tests, evidence)
- Low-code platform: Appsmith Cloud, free plan
- Live demo, code-based (GitHub Pages): https://diastursynbek.github.io/smart-campus-practice13/
- Live demo, low-code (Appsmith, public): https://app.appsmith.com/app/smart-campus-low-code-p13/page1-6b0812e5a11da8c85e01ac9f
- Report: [report/Practice13_Tursynbek_Dias.pdf](report/Practice13_Tursynbek_Dias.pdf)

## Shared contract
One fictional room (Boreal Lab; bookings 10:00–11:00 and 14:00–15:00). Inputs: current time (default 09:00), start time, duration (minutes), room-blocked flag. Outputs: available, reason code, message.
AC1 start in the future · AC2 0 < duration ≤ 120 · AC3 overlap → unavailable (touching allowed) · AC4 blocked → unavailable · AC5 bookings never change · AC6 understandable feedback.

## Results (same 8 inputs through the UI)
| | Code-based | Low-code |
|---|---|---|
| Functional tests | 8 / 8 | 8 / 8 |
| Automated tests | 86 pass (20 for this contract) | no framework; in-platform helper 8/8 |
| Build + repair time | ≈ 2 min + 0 | ≈ 8 min + 0 |
| Versioning / portability | git, plain React/TS | Appsmith JSON export only |

Recommendation: code-based for this checker; low-code for quick internal prototypes.

## Repository structure
```
code-based/   React + TypeScript (Vite). New: src/p13/ (contract.ts, contract.test.ts, P13App.tsx); rule engine src/availability.ts unchanged
low-code/     Appsmith export (JSON), JS Object Checker.js, layout disclosure
report/       Practice13_Tursynbek_Dias.pdf
screenshots/  both implementations, tests, evidence
evidence/     command outputs, UI test results (JSON), DAST checks
ai/           Claude Code session (prompt, response, metadata)
```
Commit 1 = baseline (final checker from Assignment #05); commit 2 = this practice.

## Run the code-based app
```bash
cd code-based
npm ci
npm run dev        # http://localhost:5173
npx vitest run     # 86 tests
```
All data is fictional. No login, database, secrets or personal data.
