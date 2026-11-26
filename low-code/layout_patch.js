(async () => {
  const pid = "6b0812e5a11da8c85e01ac9f", appId = "6b0812e5a11da8c85e01ac9d", layoutId = "6b0812e5a11da8c85e01ac9e";
  const H = { "X-Requested-By": "Appsmith", "Content-Type": "application/json" };
  const page = (await (await fetch(`/api/v1/pages/${pid}?migrateDsl=true`, { headers: H })).json()).data;
  const dsl = page.layouts[0].dsl;
  const by = n => dsl.children.find(c => c.widgetName === n);
  const pos = (w, l, r, t, b) => Object.assign(w, { leftColumn: l, rightColumn: r, topRow: t, bottomRow: b });
  const bind = (w, key) => { w.dynamicBindingPathList = (w.dynamicBindingPathList || []).filter(x => x.key !== key).concat([{ key }]); };
  const trig = (w, key) => { w.dynamicTriggerPathList = (w.dynamicTriggerPathList || []).filter(x => x.key !== key).concat([{ key }]); };
  const title = by("Text1"), cur = by("Input1"), st = by("Input2"), du = by("Input3"), sw = by("Switch1"), btn = by("Button1"), res = by("Text2"), tbl = by("Table1");
  Object.assign(title, { widgetName: "TitleText", text: "Smart Campus Room Availability — Boreal Lab (low-code: Appsmith)", fontSize: "1.25rem", fontStyle: "BOLD" });
  pos(title, 0, 64, 0, 5); title.dynamicBindingPathList = (title.dynamicBindingPathList || []).filter(x => x.key !== "text");
  Object.assign(cur, { widgetName: "CurrentTimeInput", label: "Current time (HH:MM)", defaultText: "09:00", inputType: "TEXT" }); pos(cur, 0, 21, 6, 13);
  Object.assign(st, { widgetName: "StartTimeInput", label: "Start time (HH:MM)", defaultText: "12:00", inputType: "TEXT" }); pos(st, 21, 42, 6, 13);
  Object.assign(du, { widgetName: "DurationInput", label: "Duration (minutes)", defaultText: "60", inputType: "NUMBER" }); pos(du, 42, 64, 6, 13);
  Object.assign(sw, { widgetName: "BlockedSwitch", label: "Room blocked (maintenance)", defaultSwitchState: false }); pos(sw, 0, 32, 14, 18);
  Object.assign(btn, { widgetName: "CheckButton", text: "Check availability", onClick: "{{Checker.check()}}" }); pos(btn, 32, 64, 14, 18); trig(btn, "onClick");
  Object.assign(res, { widgetName: "ResultText", fontSize: "1rem", text: "{{ appsmith.store.result ? (appsmith.store.result.kind === 'validation' ? 'Invalid input' : (appsmith.store.result.available ? 'AVAILABLE' : 'UNAVAILABLE')) + ' — reason code: ' + appsmith.store.result.reasonCode + ' — ' + appsmith.store.result.message : 'Press Check availability to see the decision.' }}" });
  pos(res, 0, 64, 19, 27); bind(res, "text");
  Object.assign(tbl, { widgetName: "BookingsTable", tableData: "{{Checker.bookings}}" }); pos(tbl, 0, 64, 28, 48); bind(tbl, "tableData");
  // second button + text for the in-platform T1-T8 run (copies of existing widgets with new ids)
  const clone = (w, name) => { const c = JSON.parse(JSON.stringify(w)); c.widgetId = Math.random().toString(36).slice(2, 12); c.widgetName = name; return c; };
  if (!by("TestsButton")) {
    const tb = clone(btn, "TestsButton"); Object.assign(tb, { text: "Run T1–T8 (in-platform)", onClick: "{{Checker.runTests()}}", buttonVariant: "SECONDARY" }); pos(tb, 0, 32, 49, 53); trig(tb, "onClick");
    const tt = clone(res, "TestsText"); Object.assign(tt, { text: "{{ (appsmith.store.tests || []).map(t => (t.pass ? 'PASS  ' : 'FAIL  ') + t.test + ': expected ' + t.expected + ', observed ' + t.observed).join('\\n') }}" }); pos(tt, 0, 64, 54, 76); bind(tt, "text");
    dsl.children.push(tb, tt);
  }
  dsl.bottomRow = Math.max(dsl.bottomRow, 800);
  const r = await fetch(`/api/v1/layouts/${layoutId}/pages/${pid}?applicationId=${appId}`, { method: "PUT", headers: H, body: JSON.stringify({ dsl }) });
  const j = await r.json();
  return { status: r.status, ok: j.responseMeta && j.responseMeta.success, err: j.responseMeta && j.responseMeta.error, names: dsl.children.map(c => c.widgetName) };
})()
