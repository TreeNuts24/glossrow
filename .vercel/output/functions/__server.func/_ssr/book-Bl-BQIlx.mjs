import { i as __toESM } from "../_runtime.mjs";
import { A as validateNotes, D as uniqueAddons, M as validateVehicleText, N as validateZipInput, O as validateAck, P as vehicleById, T as packageById, _ as cn, b as formatMoney, g as cadenceById, h as buttonClass, j as validatePersonName, k as validateEmailAddress, l as PORTFOLIO_DISCLAIMER, v as formatDuration } from "./search-C99Is9Kq.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { i as useBookings, n as Route, r as SLOT_TIMES } from "./router-B23MtErS.mjs";
import { a as QuoteSummary, i as PackagePicker, n as AreaChecker, o as VehicleSizeField, r as CadenceField, s as buildQuote, t as AddonField } from "./quote-controls-B6aXu75P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/book-Bl-BQIlx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function createBookingReference(random = Math.random) {
	let reference = "GR-";
	for (let index = 0; index < 6; index += 1) {
		const roll = random();
		reference += ALPHABET[Math.floor((Number.isFinite(roll) ? Math.min(.999999, Math.max(0, roll)) : 0) * 32)];
	}
	return reference;
}
function createUniqueBookingReference(existing, random = Math.random) {
	const taken = new Set(existing);
	for (let attempt = 0; attempt < 8; attempt += 1) {
		const reference = createBookingReference(random);
		if (!taken.has(reference)) return reference;
	}
	return createBookingReference(random);
}
var WEEKDAYS = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
];
var MONTHS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
function formatDateISO(date) {
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${date.getFullYear()}-${month}-${day}`;
}
function formatDayLabel(date) {
	return `${WEEKDAYS[date.getDay()]}, ${MONTHS[date.getMonth()]} ${date.getDate()}`;
}
function hashString(input) {
	let hash = 2166136261;
	for (let index = 0; index < input.length; index += 1) {
		hash ^= input.charCodeAt(index);
		hash = Math.imul(hash, 16777619);
	}
	return hash >>> 0;
}
/** About one in four future slots is reserved. The pattern is stable for a date and slot. */
function isSlotReserved(dateISO, slotId) {
	return hashString(`${dateISO}:${slotId}`) % 4 === 0;
}
function buildSchedule(now, dayCount = 14) {
	if (!Number.isInteger(dayCount) || dayCount < 1) throw new Error("dayCount must be a positive integer");
	const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	const days = [];
	for (let offset = 0; offset < dayCount; offset += 1) {
		const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + offset);
		const dateISO = formatDateISO(date);
		const slots = SLOT_TIMES.map((slot) => {
			const slotAt = new Date(date.getFullYear(), date.getMonth(), date.getDate(), slot.hour, slot.minute, 0, 0);
			let status = "open";
			if (slotAt.getTime() <= now.getTime()) status = "past";
			else if (isSlotReserved(dateISO, slot.id)) status = "booked";
			return {
				id: slot.id,
				label: slot.label,
				status
			};
		});
		days.push({
			dateISO,
			label: formatDayLabel(date),
			isToday: offset === 0,
			slots
		});
	}
	return days;
}
function validateSlotChoice(schedule, dateISO, slotId) {
	const day = schedule.find((item) => item.dateISO === dateISO);
	if (!day) return "Choose a date in the next 14 days.";
	const slot = day.slots.find((item) => item.id === slotId);
	if (!slot || slot.status !== "open") return "Choose an open time slot.";
	return null;
}
function SlotPicker({ schedule, dateISO, slotId, onDate, onSlot, error }) {
	const day = schedule.find((item) => item.dateISO === dateISO);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-semibold leading-snug text-ink",
			id: "date-label",
			children: "Date"
		}),
		schedule.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "Loading available times…"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex gap-2.5 overflow-x-auto pb-3",
				role: "group",
				"aria-labelledby": "date-label",
				children: schedule.map((item) => {
					const selected = item.dateISO === dateISO;
					const weekday = item.isToday ? "Today" : item.label.slice(0, 3);
					const dayNumber = item.dateISO.slice(-2);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"data-testid": "day",
						"data-date": item.dateISO,
						"aria-pressed": selected,
						onClick: () => onDate(item.dateISO),
						className: cn("min-h-16 min-w-16 shrink-0 rounded-2xl border px-3 py-2.5 text-center", selected ? "border-brand bg-brand text-on-brand" : "border-line bg-surface text-ink"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs leading-snug",
							children: weekday
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1.5 block text-lg font-semibold leading-none tabular-nums",
							children: dayNumber
						})]
					}, item.dateISO);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 text-sm font-semibold leading-snug text-ink",
				id: "time-label",
				children: "Time"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				children: "Past times are closed. Booked slots are a fixed sample pattern, not a live calendar."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3",
				role: "group",
				"aria-labelledby": "time-label",
				children: (day?.slots ?? []).map((slot) => {
					const selected = slot.id === slotId && slot.status === "open";
					const statusLabel = slot.status === "open" ? "Open" : slot.status === "booked" ? "Booked" : "Past";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"data-testid": "slot",
						"data-slot-id": slot.id,
						"data-status": slot.status,
						disabled: slot.status !== "open",
						"aria-pressed": selected,
						onClick: () => onSlot(slot.id),
						className: cn("min-h-14 rounded-xl border px-3.5 py-2.5 text-left text-sm leading-snug disabled:cursor-not-allowed disabled:opacity-50", selected ? "border-brand bg-brand text-on-brand" : "border-line bg-canvas text-ink"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-semibold tabular-nums",
							children: slot.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-0.5 block text-xs leading-snug",
							children: statusLabel
						})]
					}, slot.id);
				})
			})
		] }),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			id: "slot-error",
			role: "alert",
			className: "mt-3 text-sm leading-relaxed text-danger",
			children: error
		}) : null
	] });
}
var STEPS = [
	{
		id: 1,
		label: "Vehicle"
	},
	{
		id: 2,
		label: "Package"
	},
	{
		id: 3,
		label: "Schedule"
	},
	{
		id: 4,
		label: "Contact"
	}
];
function BookingWizard({ initial }) {
	const { bookings, save, setDrawerOpen } = useBookings();
	const [step, setStep] = (0, import_react.useState)(1);
	const [vehicle, setVehicle] = (0, import_react.useState)(initial.vehicle);
	const [make, setMake] = (0, import_react.useState)("");
	const [model, setModel] = (0, import_react.useState)("");
	const [packageId, setPackageId] = (0, import_react.useState)(initial.pkg);
	const [cadence, setCadence] = (0, import_react.useState)(initial.cadence);
	const [addons, setAddons] = (0, import_react.useState)(initial.addons);
	const [zip, setZip] = (0, import_react.useState)("");
	const [dateISO, setDateISO] = (0, import_react.useState)("");
	const [slotId, setSlotId] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)("");
	const [ack, setAck] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [now, setNow] = (0, import_react.useState)(null);
	const [confirmed, setConfirmed] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setNow(/* @__PURE__ */ new Date());
	}, []);
	const schedule = (0, import_react.useMemo)(() => now ? buildSchedule(now) : [], [now]);
	(0, import_react.useEffect)(() => {
		if (!now || dateISO) return;
		const first = buildSchedule(now)[0];
		if (first) setDateISO(first.dateISO);
	}, [now, dateISO]);
	const quote = (0, import_react.useMemo)(() => buildQuote({
		packageId,
		vehicleSizeId: vehicle,
		cadenceId: cadence,
		addonIds: addons
	}), [
		packageId,
		vehicle,
		cadence,
		addons
	]);
	function currentSchedule() {
		const live = /* @__PURE__ */ new Date();
		setNow(live);
		return buildSchedule(live);
	}
	function closeConfirmation(openBookings = false) {
		setConfirmed(null);
		setStep(1);
		setMake("");
		setModel("");
		setZip("");
		setSlotId("");
		setName("");
		setEmail("");
		setNotes("");
		setAck(false);
		setErrors({});
		if (openBookings) setDrawerOpen(true);
	}
	function selectDate(nextDate) {
		setDateISO(nextDate);
		setSlotId((current) => {
			return (schedule.find((item) => item.dateISO === nextDate)?.slots.find((item) => item.id === current))?.status === "open" ? current : "";
		});
		setErrors((current) => ({
			...current,
			slot: ""
		}));
	}
	function scheduleErrors(days) {
		const zipCheck = validateZipInput(zip);
		const next = {};
		if (zipCheck.status !== "inside") next.zip = zipCheck.status === "outside" || zipCheck.status === "invalid" ? zipCheck.message : "Enter a 5-digit ZIP code.";
		const slotError = validateSlotChoice(days, dateISO, slotId);
		if (slotError) next.slot = slotError;
		return next;
	}
	function goNext() {
		if (step === 1) {
			const makeError = validateVehicleText(make, "make");
			const modelError = validateVehicleText(model, "model");
			if (makeError || modelError) {
				setErrors({
					...makeError ? { make: makeError } : {},
					...modelError ? { model: modelError } : {}
				});
				return;
			}
			setErrors({});
			setStep(2);
			return;
		}
		if (step === 2) {
			setErrors({});
			setStep(3);
			return;
		}
		if (step === 3) {
			const found = scheduleErrors(currentSchedule());
			if (Object.keys(found).length > 0) {
				setErrors(found);
				return;
			}
			setErrors({});
			setStep(4);
		}
	}
	function submit() {
		const nextErrors = {};
		const makeError = validateVehicleText(make, "make");
		const modelError = validateVehicleText(model, "model");
		const nameError = validatePersonName(name);
		const emailError = validateEmailAddress(email);
		const notesError = validateNotes(notes);
		const ackError = validateAck(ack);
		const zipCheck = validateZipInput(zip);
		const days = currentSchedule();
		const slotError = validateSlotChoice(days, dateISO, slotId);
		if (makeError) nextErrors.make = makeError;
		if (modelError) nextErrors.model = modelError;
		if (nameError) nextErrors.name = nameError;
		if (emailError) nextErrors.email = emailError;
		if (notesError) nextErrors.notes = notesError;
		if (ackError) nextErrors.ack = ackError;
		if (zipCheck.status !== "inside") nextErrors.zip = zipCheck.status === "outside" || zipCheck.status === "invalid" ? zipCheck.message : "Enter a 5-digit ZIP code.";
		if (slotError) nextErrors.slot = slotError;
		if (Object.keys(nextErrors).length > 0) {
			setErrors(nextErrors);
			if (nextErrors.make || nextErrors.model) setStep(1);
			else if (nextErrors.zip || nextErrors.slot) setStep(3);
			return;
		}
		if (zipCheck.status !== "inside") return;
		const slot = days.find((item) => item.dateISO === dateISO)?.slots.find((item) => item.id === slotId);
		if (!slot) return;
		const booking = {
			id: createUniqueBookingReference(bookings.map((item) => item.id)),
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			vehicleSizeId: vehicle,
			make: make.trim(),
			model: model.trim(),
			packageId,
			cadenceId: cadence,
			addonIds: uniqueAddons(addons),
			zip: zipCheck.zip,
			neighborhood: zipCheck.neighborhood,
			date: dateISO,
			slotId,
			slotLabel: slot.label,
			name: name.trim(),
			email: email.trim(),
			notes: notes.trim(),
			subtotalCents: quote.subtotalCents,
			durationMinutes: quote.durationMinutes
		};
		try {
			save(booking);
		} catch {
			setErrors({ form: "Could not save this demo booking in this browser." });
			return;
		}
		setConfirmed(booking);
		setErrors({});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		noValidate: true,
		className: "grid min-w-0 gap-8 lg:grid-cols-3",
		onSubmit: (event) => {
			event.preventDefault();
			if (step < 4) goNext();
			else submit();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 lg:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "grid grid-cols-2 gap-2.5 sm:grid-cols-4",
						"aria-label": "Booking steps",
						children: STEPS.map((item) => {
							const current = step === item.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: cn("min-h-11 w-full rounded-full border px-3 text-sm font-medium leading-snug", current ? "border-brand bg-brand text-on-brand" : "border-line bg-surface text-ink"),
								"aria-current": current ? "step" : void 0,
								disabled: item.id > step,
								onClick: () => {
									if (item.id < step) setStep(item.id);
								},
								children: [
									item.id,
									". ",
									item.label
								]
							}) }, item.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8",
						"data-testid": "step-panel",
						children: [
							step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VehicleSizeField, {
									value: vehicle,
									onChange: setVehicle
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										id: "make",
										label: "Make",
										value: make,
										error: errors.make,
										autoComplete: "off",
										onChange: (value) => {
											setMake(value);
											setErrors((current) => ({
												...current,
												make: ""
											}));
										}
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										id: "model",
										label: "Model",
										value: model,
										error: errors.model,
										autoComplete: "off",
										onChange: (value) => {
											setModel(value);
											setErrors((current) => ({
												...current,
												model: ""
											}));
										}
									})]
								})]
							}) : null,
							step === 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackagePicker, {
										vehicle,
										cadence,
										value: packageId,
										onChange: setPackageId,
										showFilter: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CadenceField, {
										value: cadence,
										onChange: setCadence
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddonField, {
										vehicle,
										cadence,
										value: addons,
										onChange: setAddons
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: "Heavy pet hair or stains may adjust the final quote. This screen is still an estimate."
									})
								]
							}) : null,
							step === 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaChecker, {
									zip,
									error: errors.zip || void 0,
									onZip: (value) => {
										setZip(value);
										setErrors((current) => ({
											...current,
											zip: ""
										}));
									}
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotPicker, {
									schedule,
									dateISO,
									slotId,
									error: errors.slot || void 0,
									onDate: selectDate,
									onSlot: (id) => {
										setSlotId(id);
										setErrors((current) => ({
											...current,
											slot: ""
										}));
									}
								})]
							}) : null,
							step === 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										id: "guest-name",
										label: "Name",
										value: name,
										autoComplete: "name",
										error: errors.name,
										onChange: (value) => {
											setName(value);
											setErrors((current) => ({
												...current,
												name: ""
											}));
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										id: "guest-email",
										label: "Email",
										value: email,
										type: "email",
										autoComplete: "email",
										error: errors.email,
										onChange: (value) => {
											setEmail(value);
											setErrors((current) => ({
												...current,
												email: ""
											}));
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											htmlFor: "notes",
											className: "text-sm font-semibold leading-snug text-ink",
											children: ["Driveway notes ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-normal text-muted",
												children: "(optional)"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											id: "notes",
											name: "notes",
											rows: 4,
											maxLength: 400,
											value: notes,
											"aria-invalid": errors.notes ? true : void 0,
											"aria-describedby": errors.notes ? "notes-error" : void 0,
											onChange: (event) => {
												setNotes(event.target.value);
												setErrors((current) => ({
													...current,
													notes: ""
												}));
											},
											className: "mt-2.5 w-full rounded-xl border border-line bg-canvas px-4 py-3 leading-relaxed text-ink outline-none focus-visible:border-brand"
										}),
										errors.notes ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											id: "notes-error",
											role: "alert",
											className: "mt-2 text-sm leading-relaxed text-danger",
											children: errors.notes
										}) : null
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex min-h-11 items-start gap-3 text-sm leading-relaxed text-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "demo-ack",
											type: "checkbox",
											className: "mt-1 size-4 accent-brand",
											checked: ack,
											"aria-invalid": errors.ack ? true : void 0,
											"aria-describedby": errors.ack ? "ack-error" : void 0,
											onChange: (event) => {
												setAck(event.target.checked);
												setErrors((current) => ({
													...current,
													ack: ""
												}));
											}
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I understand this is a portfolio demo and does not schedule a real detailing visit." })]
									}),
									errors.ack ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										id: "ack-error",
										role: "alert",
										className: "text-sm leading-relaxed text-danger",
										children: errors.ack
									}) : null,
									errors.form ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										role: "alert",
										className: "text-sm text-danger",
										children: errors.form
									}) : null
								]
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [step > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: buttonClass("secondary"),
							onClick: () => setStep(step - 1),
							children: "Back"
						}) : null, step < 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: buttonClass("primary"),
							children: "Continue"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: buttonClass("primary"),
							children: "Confirm demo booking"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "min-w-0 space-y-5 lg:sticky lg:top-40 lg:self-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-line bg-canvas px-5 py-4 text-sm leading-relaxed text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-testid": "summary-vehicle",
							children: vehicleById(vehicle).label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-testid": "summary-cadence",
							children: cadenceById(cadence).label
						}),
						make || model ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							make,
							" ",
							model
						] }) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteSummary, {
					quote,
					packageName: packageById(packageId).name
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: confirmed !== null,
				onOpenChange: (open) => {
					if (!open) closeConfirmation();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-scrim" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "fixed inset-x-4 top-16 z-50 mx-auto max-h-[85vh] max-w-lg overflow-y-auto rounded-2xl border border-line bg-surface p-6 focus:outline-none sm:top-24 sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "font-display text-3xl text-ink",
							children: "Demo booking saved"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
							className: "mt-4 text-sm leading-relaxed text-pretty text-muted",
							children: PORTFOLIO_DISCLAIMER
						}),
						confirmed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 space-y-2.5 text-sm leading-relaxed text-ink",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-2xl tabular-nums",
									"data-testid": "booking-reference",
									children: confirmed.id
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									packageById(confirmed.packageId).name,
									" · ",
									confirmed.make,
									" ",
									confirmed.model
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									confirmed.date,
									" · ",
									confirmed.slotLabel,
									" · ",
									confirmed.neighborhood,
									" ",
									confirmed.zip
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "tabular-nums",
									children: [
										formatMoney(confirmed.subtotalCents),
										" ·",
										" ",
										formatDuration(confirmed.durationMinutes)
									]
								})
							]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: buttonClass("primary"),
								onClick: () => closeConfirmation(true),
								children: "View demo bookings"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
								type: "button",
								className: buttonClass("secondary"),
								children: "Close"
							})]
						})
					]
				})] })
			})
		]
	});
}
function Field({ id, label, value, onChange, error, type = "text", autoComplete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: id,
			className: "text-sm font-semibold leading-snug text-ink",
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			id,
			name: id,
			type,
			value,
			autoComplete,
			"aria-invalid": error ? true : void 0,
			"aria-describedby": error ? `${id}-error` : void 0,
			onChange: (event) => onChange(event.target.value),
			className: "mt-2.5 min-h-11 w-full rounded-xl border border-line bg-canvas px-4 text-ink outline-none focus-visible:border-brand"
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			id: `${id}-error`,
			role: "alert",
			className: "mt-2 text-sm leading-relaxed text-danger",
			children: error
		}) : null
	] });
}
function BookPage({ initial }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "content",
		className: "mx-auto max-w-6xl px-4 py-12 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium tracking-wide text-brand",
				children: "Portfolio concept · fictional sample booking"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-4xl text-ink sm:text-5xl",
				children: "Book a driveway visit"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-2xl text-pretty leading-relaxed text-muted",
				children: "Four steps. Nothing here contacts a real shop — the confirmation is a demo reference stored in this browser."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookingWizard, { initial })
			})
		]
	});
}
function BookRoute() {
	const search = Route.useSearch();
	const key = `${search.vehicle}|${search.pkg}|${search.cadence}|${search.addons.join(",")}|${search.rs ?? ""}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookPage, { initial: search }, key);
}
//#endregion
export { BookRoute as component };
