I've added the Boreal Lab checker and switched `src/main.tsx` to render it. I couldn't run anything, so none of it has been tested, type-checked, linted or built. Please run `npx vitest run`, `npm run typecheck`, `npm run lint` and `npm run build`. Also look at the page at desktop width and at 375 px.

I read AGENTS.md first and followed it.

**New files**
- `src/p13/contract.ts`
  - It holds the types, `BOREAL_LAB`, `BOREAL_BOOKINGS` (filtered from `SAMPLE_BOOKINGS` for room "r2"), the `MESSAGES` texts, `validateRequest` and `checkRequest`.
  - Validation runs in the order INVALID_TIME, INVALID_DURATION, INVALID_RANGE, PAST_START. After that, `checkRequest` calls the existing `checkAvailability` with end = start + duration and maps its code.
  - The room is passed as a copy with `blocked` set from the input, so the fixtures are never touched.
- `src/p13/contract.test.ts`
  - It has T1–T8 and the 120-minute case.
  - It also covers empty, non-integer and negative durations, bad start times, 24:00 boundaries, start equal to current time, and defaults. It checks that validation wins over a blocked room, and that touching endpoints are not an overlap.
- `src/p13/P13App.tsx` is the single page with labelled inputs, the checkbox, the button, a `role="status"` result panel and the bookings list. The inputs stack in one column on narrow screens and sit in three columns from `sm` up.

**Changed file**
- `src/main.tsx` now renders `P13App` instead of `App`.

`App.tsx`, the rules, the existing tests and `src/availability.ts` are unchanged.

**Things you didn't ask for**
- Extra tests beyond the eight cases and the 120-minute one.
- `durationMinutes` also accepts numeric strings, because the number input produces text. `currentTime`, `roomBlocked` and `bookings` are optional inputs with defaults.
- A malformed `currentTime` returns INVALID_TIME, which the contract doesn't spell out.
- The OVERLAP message is generic. It doesn't name the conflicting booking, to keep one fixed message per code.
- The form starts with 12:00 and 60 minutes, and no result is shown until you press the button.
- `contract.ts` throws at load time if "r2" is missing from the sample data.
- `contract.ts` has an unreachable fallback for engine codes that validation already prevents.

I didn't touch git.