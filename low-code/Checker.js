export default {
	// Fixed fictional bookings of the one room (same as the code-based solution: Boreal Lab)
	bookings: [
		{ id: "b3", title: "Lab Session A", start: "10:00", end: "11:00" },
		{ id: "b4", title: "Lab Session B", start: "14:00", end: "15:00" }
	],
	messages: {
		INVALID_TIME: "Enter a valid start time in HH:MM format (for example 12:00).",
		INVALID_DURATION: "Enter a whole number of minutes greater than 0 and at most 120.",
		INVALID_RANGE: "The booking would end after 24:00. Choose an earlier start or a shorter duration.",
		PAST_START: "The start time must be later than the current time.",
		OVERLAP: "Unavailable: this time overlaps an existing booking.",
		ROOM_BLOCKED: "Unavailable: the room is blocked for maintenance.",
		AVAILABLE: "Available: the room is free for the requested time."
	},
	toMin (t) {
		const m = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(String(t || "").trim());
		return m ? Number(m[1]) * 60 + Number(m[2]) : null;
	},
	result (code, kind) {
		return { available: code === "AVAILABLE", reasonCode: code, message: this.messages[code], kind: kind };
	},
	// Same order as the contract: validation first, then blocked, overlap, available
	evaluate (currentTime, startTime, durationText, roomBlocked) {
		const current = this.toMin(currentTime || "09:00");
		const start = this.toMin(startTime);
		if (start === null || current === null) return this.result("INVALID_TIME", "validation");
		const d = String(durationText ?? "").trim();
		const duration = /^-?\d+$/.test(d) ? Number(d) : null;
		if (duration === null || duration <= 0 || duration > 120) return this.result("INVALID_DURATION", "validation");
		const end = start + duration;
		if (end > 1440) return this.result("INVALID_RANGE", "validation");
		if (start <= current) return this.result("PAST_START", "validation");
		if (roomBlocked) return this.result("ROOM_BLOCKED", "decision");
		const overlap = this.bookings.find(b => start < this.toMin(b.end) && end > this.toMin(b.start));
		if (overlap) return this.result("OVERLAP", "decision");
		return this.result("AVAILABLE", "decision");
	},
	check () {
		const r = this.evaluate(CurrentTimeInput.text, StartTimeInput.text, DurationInput.text, BlockedSwitch.isSwitchedOn);
		storeValue("result", r);
		return r;
	},
	// T1-T8 inside the platform (T8: bookings unchanged after all checks)
	runTests () {
		const before = JSON.stringify(this.bookings);
		const cases = [
			["T1 valid free interval", "12:00", "60", false, "AVAILABLE"],
			["T2 overlap", "10:30", "60", false, "OVERLAP"],
			["T3 blocked room", "12:00", "60", true, "ROOM_BLOCKED"],
			["T4 duration 0", "12:00", "0", false, "INVALID_DURATION"],
			["T5 duration 121", "12:00", "121", false, "INVALID_DURATION"],
			["T6 past start", "08:30", "30", false, "PAST_START"],
			["T7 adjacent interval", "11:00", "60", false, "AVAILABLE"]
		];
		const rows = cases.map(c => { const r = this.evaluate("09:00", c[1], c[2], c[3]); return { test: c[0], expected: c[4], observed: r.reasonCode, pass: r.reasonCode === c[4] }; });
		const unchanged = JSON.stringify(this.bookings) === before;
		rows.push({ test: "T8 bookings unchanged", expected: "unchanged", observed: unchanged ? "unchanged" : "changed", pass: unchanged });
		storeValue("tests", rows);
		return rows;
	}
}
