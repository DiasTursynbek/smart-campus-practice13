# Low-code solution — Appsmith Cloud (free plan)

- Live app (public, view only): https://app.appsmith.com/app/smart-campus-low-code-p13/page1-6b0812e5a11da8c85e01ac9f
- `Smart_Campus_Low-code_P13.appsmith.json` — Appsmith export of the whole app (import: Appsmith → Create new → Import → From file). No datasources, no secrets.
- `Checker.js` — the JS Object with the availability workflow (bookings, `evaluate`, `check`, `runTests`).
- `layout_patch.js` — disclosure: the widget positions, names, labels, defaults and bindings were saved with Appsmith's own page-layout save request after the widgets were dropped in the editor (automated drag-and-drop could only drop at the canvas centre).

Widgets: CurrentTimeInput, StartTimeInput, DurationInput, BlockedSwitch, CheckButton (`{{Checker.check()}}`), ResultText (bound to `appsmith.store.result`), BookingsTable (`{{Checker.bookings}}`), TestsButton + TestsText (in-platform T1–T8 helper).
