import { i as __toESM } from "../_runtime.mjs";
import { A as validateNotes, C as isPackageId, E as parseBookSearch, M as validateVehicleText, P as vehicleById, S as isCadenceId, T as packageById, _ as cn, b as formatMoney, g as cadenceById, h as buttonClass, i as DEFAULT_BOOK_SEARCH, j as validatePersonName, k as validateEmailAddress, l as PORTFOLIO_DISCLAIMER, v as formatDuration, w as isVehicleSizeId, x as isAddonId } from "./search-C99Is9Kq.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as useRouter, _ as lazyRouteComponent, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useNavigate, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as stripSearchParams } from "../_libs/@tanstack/router-core+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { c as Menu, i as Sun, r as TriangleAlert, s as Moon, t as X } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-B23MtErS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
var BookingContext = (0, import_react.createContext)(null);
function useBookings() {
	const value = (0, import_react.useContext)(BookingContext);
	if (!value) throw new Error("useBookings must be used within BookingProvider");
	return value;
}
function BookingsDrawer() {
	const navigate = useNavigate();
	const { bookings, drawerOpen, setDrawerOpen, cancel } = useBookings();
	const [pendingCancelId, setPendingCancelId] = (0, import_react.useState)(null);
	function reschedule(booking) {
		setDrawerOpen(false);
		setPendingCancelId(null);
		navigate({
			to: "/book",
			search: {
				vehicle: booking.vehicleSizeId,
				pkg: booking.packageId,
				cadence: booking.cadenceId,
				addons: booking.addonIds,
				rs: `${booking.id}-${Date.now()}`
			}
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: drawerOpen,
		onOpenChange: (open) => {
			setDrawerOpen(open);
			if (!open) setPendingCancelId(null);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-scrim" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-line bg-surface p-6 focus:outline-none",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "font-display text-2xl text-ink",
						children: "My demo bookings"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
						className: "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line",
						"aria-label": "Close bookings",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "size-5",
							"aria-hidden": "true"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "mt-3 text-sm leading-relaxed text-muted",
					children: "Saved in this browser only. Reload the page and they stay. Cancel removes a test booking."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 flex-1 space-y-4 overflow-y-auto",
					children: bookings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-2xl border border-dashed border-line px-5 py-8 text-sm leading-relaxed text-muted",
						children: "No demo bookings yet. Finish the booking flow to park one here."
					}) : bookings.map((booking) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border border-line bg-canvas p-5",
						"data-testid": "saved-booking",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold tabular-nums text-ink",
								"data-testid": "saved-booking-id",
								children: booking.id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm leading-relaxed text-ink",
								children: [
									packageById(booking.packageId).name,
									" ·",
									" ",
									vehicleById(booking.vehicleSizeId).label
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted",
								children: [
									booking.make,
									" ",
									booking.model,
									" · ",
									cadenceById(booking.cadenceId).label
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted",
								children: [
									booking.date,
									" · ",
									booking.slotLabel,
									" · ",
									booking.neighborhood
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-sm leading-snug tabular-nums text-ink",
								children: [
									formatMoney(booking.subtotalCents),
									" · ",
									formatDuration(booking.durationMinutes)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex flex-wrap gap-2",
								children: pendingCancelId === booking.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "w-full text-sm leading-relaxed text-ink",
										children: "Cancel this demo booking?"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: buttonClass("primary"),
										"aria-label": `Yes, cancel booking ${booking.id}`,
										onClick: () => {
											cancel(booking.id);
											setPendingCancelId(null);
										},
										children: "Yes, cancel"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: buttonClass("secondary"),
										onClick: () => setPendingCancelId(null),
										children: "Keep booking"
									})
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: buttonClass("secondary"),
									"aria-label": `Reschedule booking ${booking.id}`,
									onClick: () => reschedule(booking),
									children: "Reschedule"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: buttonClass("secondary"),
									onClick: () => setPendingCancelId(booking.id),
									"aria-label": `Cancel booking ${booking.id}`,
									children: "Cancel booking"
								})] })
							})
						]
					}, booking.id))
				})
			]
		})] })
	});
}
var SLOT_TIMES = [
	{
		id: "0800",
		label: "8:00 AM",
		hour: 8,
		minute: 0
	},
	{
		id: "0930",
		label: "9:30 AM",
		hour: 9,
		minute: 30
	},
	{
		id: "1100",
		label: "11:00 AM",
		hour: 11,
		minute: 0
	},
	{
		id: "1230",
		label: "12:30 PM",
		hour: 12,
		minute: 30
	},
	{
		id: "1400",
		label: "2:00 PM",
		hour: 14,
		minute: 0
	},
	{
		id: "1530",
		label: "3:30 PM",
		hour: 15,
		minute: 30
	},
	{
		id: "1700",
		label: "5:00 PM",
		hour: 17,
		minute: 0
	}
];
function isSlotId(value) {
	return typeof value === "string" && SLOT_TIMES.some((slot) => slot.id === value);
}
var BOOKING_STORAGE_KEY = "gloss-row.demo-bookings.v1";
var THEME_STORAGE_KEY = "gloss-row.theme";
var ID_RE = /^GR-[A-Z2-9]{6}$/;
var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function isString(value) {
	return typeof value === "string";
}
function isDemoBooking(value) {
	if (!value || typeof value !== "object") return false;
	const row = value;
	if (!isString(row.id) || !ID_RE.test(row.id)) return false;
	if (!isString(row.createdAt) || row.createdAt.length < 10 || row.createdAt.length > 40) return false;
	if (!isVehicleSizeId(row.vehicleSizeId)) return false;
	if (!isString(row.make) || validateVehicleText(row.make, "make")) return false;
	if (!isString(row.model) || validateVehicleText(row.model, "model")) return false;
	if (!isPackageId(row.packageId)) return false;
	if (!isCadenceId(row.cadenceId)) return false;
	if (!Array.isArray(row.addonIds)) return false;
	if (row.addonIds.some((id) => !isAddonId(id))) return false;
	const addonIds = row.addonIds;
	if (new Set(addonIds).size !== addonIds.length) return false;
	if (!isString(row.zip) || !/^\d{5}$/.test(row.zip)) return false;
	if (!isString(row.neighborhood) || row.neighborhood.trim().length < 2 || row.neighborhood.length > 40) return false;
	if (!isString(row.date) || !DATE_RE.test(row.date)) return false;
	if (!isString(row.slotId) || !isSlotId(row.slotId)) return false;
	if (!isString(row.slotLabel) || row.slotLabel.length < 3 || row.slotLabel.length > 20) return false;
	if (!isString(row.name) || validatePersonName(row.name)) return false;
	if (!isString(row.email) || validateEmailAddress(row.email)) return false;
	if (!isString(row.notes) || validateNotes(row.notes)) return false;
	if (typeof row.subtotalCents !== "number" || !Number.isInteger(row.subtotalCents) || row.subtotalCents < 0) return false;
	if (typeof row.durationMinutes !== "number" || !Number.isInteger(row.durationMinutes) || row.durationMinutes < 0) return false;
	return true;
}
function loadBookings(store) {
	let raw;
	try {
		raw = store.getItem(BOOKING_STORAGE_KEY);
	} catch {
		return [];
	}
	if (raw === null) return [];
	try {
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) {
			try {
				store.removeItem(BOOKING_STORAGE_KEY);
			} catch {}
			return [];
		}
		const valid = parsed.filter(isDemoBooking);
		if (valid.length !== parsed.length) try {
			store.setItem(BOOKING_STORAGE_KEY, JSON.stringify(valid));
		} catch {}
		return valid;
	} catch {
		try {
			store.removeItem(BOOKING_STORAGE_KEY);
		} catch {}
		return [];
	}
}
function saveBooking(store, booking) {
	if (!isDemoBooking(booking)) throw new Error("Refusing to store an invalid demo booking.");
	const next = [booking, ...loadBookings(store).filter((item) => item.id !== booking.id)];
	store.setItem(BOOKING_STORAGE_KEY, JSON.stringify(next));
	return next;
}
function cancelBooking(store, id) {
	const next = loadBookings(store).filter((item) => item.id !== id);
	store.setItem(BOOKING_STORAGE_KEY, JSON.stringify(next));
	return next;
}
function BookingProvider({ children }) {
	const [bookings, setBookings] = (0, import_react.useState)([]);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [drawerOpen, setDrawerOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setBookings(loadBookings(window.localStorage));
		setReady(true);
	}, []);
	const save = (0, import_react.useCallback)((booking) => {
		setBookings(saveBooking(window.localStorage, booking));
	}, []);
	const cancel = (0, import_react.useCallback)((id) => {
		setBookings(cancelBooking(window.localStorage, id));
	}, []);
	const value = (0, import_react.useMemo)(() => ({
		bookings,
		ready,
		drawerOpen,
		setDrawerOpen,
		save,
		cancel
	}), [
		bookings,
		ready,
		drawerOpen,
		save,
		cancel
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookingContext.Provider, {
		value,
		children
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-line bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xl text-ink",
				children: "Gloss Row"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-xl text-sm leading-relaxed text-pretty text-muted",
				children: PORTFOLIO_DISCLAIMER
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-sm leading-relaxed",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold text-ink",
					children: "Portfolio"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "inline-flex min-h-11 items-center text-brand underline-offset-4 hover:underline",
							href: "https://zighresume.com",
							children: "Resume"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "inline-flex min-h-11 items-center text-brand underline-offset-4 hover:underline",
							href: "mailto:zghaykub@gmail.com",
							children: "zghaykub@gmail.com"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "inline-flex min-h-11 items-center text-brand underline-offset-4 hover:underline",
							href: "https://github.com/TreeNuts24/glossrow",
							children: "TreeNuts24/glossrow"
						}) })
					]
				})]
			})]
		})
	});
}
var FOCUSABLE = "a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex=\"-1\"])";
function focusable(root) {
	return [...root.querySelectorAll(FOCUSABLE)].filter((element) => !element.hasAttribute("disabled") && element.tabIndex !== -1);
}
function useFocusTrap(active, containerRef, onEscape) {
	(0, import_react.useEffect)(() => {
		if (!active) return;
		const root = containerRef.current;
		if (!root) return;
		const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		(root.querySelector("a[href]") ?? focusable(root)[0])?.focus();
		const onKey = (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				onEscape();
				return;
			}
			if (event.key !== "Tab") return;
			const items = focusable(root);
			if (items.length === 0) {
				event.preventDefault();
				return;
			}
			const first = items[0];
			const last = items[items.length - 1];
			const current = document.activeElement;
			if (!(current instanceof Node) || !root.contains(current)) {
				event.preventDefault();
				first?.focus();
				return;
			}
			if (event.shiftKey && current === first) {
				event.preventDefault();
				last?.focus();
			} else if (!event.shiftKey && current === last) {
				event.preventDefault();
				first?.focus();
			}
		};
		document.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("keydown", onKey);
			previouslyFocused?.focus();
		};
	}, [
		active,
		containerRef,
		onEscape
	]);
}
function ThemeToggle({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: cn("inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-surface text-ink", className),
		"aria-label": "Switch color theme",
		onClick: () => {
			const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
			document.documentElement.dataset.theme = next;
			try {
				localStorage.setItem(THEME_STORAGE_KEY, next);
			} catch {}
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
			className: "theme-sun size-5",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
			className: "theme-moon size-5",
			"aria-hidden": "true"
		})]
	});
}
function AppLink({ href, to, hash, current = false, className, testId, onNavigate, children }) {
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		"data-testid": testId,
		className,
		...current ? { "aria-current": "page" } : {},
		onClick: (event) => {
			if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
			event.preventDefault();
			onNavigate?.();
			if (to === "/book") {
				navigate({
					to: "/book",
					search: DEFAULT_BOOK_SEARCH
				});
				return;
			}
			navigate({
				to: "/",
				hash,
				resetScroll: !hash
			});
		},
		children
	});
}
function SiteHeader() {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const { ready, bookings, setDrawerOpen } = useBookings();
	const [open, setOpen] = (0, import_react.useState)(false);
	const navRef = (0, import_react.useRef)(null);
	const closeMenu = (0, import_react.useCallback)(() => setOpen(false), []);
	useFocusTrap(open, navRef, closeMenu);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previous;
		};
	}, [open]);
	(0, import_react.useEffect)(() => {
		const media = window.matchMedia("(min-width: 1024px)");
		const onChange = () => {
			if (media.matches) setOpen(false);
		};
		media.addEventListener("change", onChange);
		return () => media.removeEventListener("change", onChange);
	}, []);
	const onHome = pathname === "/";
	const onBook = pathname === "/book";
	const count = ready ? bookings.length : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 border-b border-line bg-canvas",
		"data-bookings-ready": ready ? "true" : "false",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip-link",
				href: "#content",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex h-14 max-w-6xl items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:h-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppLink, {
						href: "/",
						to: "/",
						onNavigate: closeMenu,
						className: "font-display text-xl font-semibold text-ink",
						children: "Gloss Row"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						id: "primary-nav",
						ref: navRef,
						"aria-label": open ? "Menu" : "Primary",
						role: open ? "dialog" : void 0,
						"aria-modal": open ? true : void 0,
						className: cn("items-center gap-1", open ? "fixed inset-0 z-50 flex flex-col items-stretch gap-1 overflow-y-auto bg-canvas px-6 py-8" : "hidden lg:flex"),
						children: [
							open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-6 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-xl",
									children: "Menu"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line",
									onClick: closeMenu,
									"aria-label": "Close menu",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
										className: "size-5",
										"aria-hidden": "true"
									})
								})]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppLink, {
								href: "/",
								to: "/",
								current: onHome,
								onNavigate: closeMenu,
								testId: "header-home",
								className: "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink hover:bg-brand-soft",
								children: "Home"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppLink, {
								href: "/#pricing",
								to: "/",
								hash: "pricing",
								onNavigate: closeMenu,
								className: "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink hover:bg-brand-soft",
								children: "Packages"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppLink, {
								href: "/#area",
								to: "/",
								hash: "area",
								onNavigate: closeMenu,
								className: "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink hover:bg-brand-soft",
								children: "Area"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppLink, {
								href: "/#faq",
								to: "/",
								hash: "faq",
								onNavigate: closeMenu,
								className: "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink hover:bg-brand-soft",
								children: "FAQ"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "min-h-11 rounded-full px-3 py-2.5 text-left text-sm font-medium leading-snug text-ink hover:bg-brand-soft lg:hidden",
								onClick: () => {
									closeMenu();
									setDrawerOpen(true);
								},
								children: ["My demo bookings", count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 tabular-nums text-brand",
									children: count
								}) : null]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-auto flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "hidden min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink hover:bg-brand-soft lg:inline-flex",
								onClick: () => setDrawerOpen(true),
								children: ["My demo bookings", count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 inline-flex min-w-6 justify-center rounded-full bg-brand px-2 py-0.5 text-xs text-on-brand tabular-nums",
									children: count
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppLink, {
								href: "/book",
								to: "/book",
								current: onBook,
								testId: "header-book",
								className: buttonClass("primary"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "lg:hidden",
									children: "Book"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden lg:inline",
									children: "Book now"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line lg:hidden",
								"aria-expanded": open,
								"aria-controls": "primary-nav",
								"aria-label": "Open menu",
								onClick: () => setOpen(true),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
									className: "size-5",
									"aria-hidden": "true"
								})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "bg-brand-soft px-5 py-2 text-center text-sm leading-snug text-ink lg:py-3 lg:leading-relaxed",
				children: "Portfolio concept · fictional sample data · not a real detailing business"
			})
		]
	});
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var THEME_BOOT = "(function(){try{var k=\"gloss-row.theme\";var t=localStorage.getItem(k);if(t!==\"light\"&&t!==\"dark\"){t=window.matchMedia(\"(prefers-color-scheme: dark)\").matches?\"dark\":\"light\";}document.documentElement.setAttribute(\"data-theme\",t);}catch(e){document.documentElement.setAttribute(\"data-theme\",\"light\");}})();";
var styles_default = "/assets/styles-ez83zVJc.css";
var Route$2 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Gloss Row — We come to you" },
			{
				name: "description",
				content: "Gloss Row is a portfolio concept for studio-grade mobile auto detailing in Nashville. Fictional sample pricing and bookings — not a real business."
			},
			{
				name: "theme-color",
				content: "#145C42"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: RootLayout
});
function RootLayout() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: THEME_BOOT } }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "min-h-screen bg-canvas font-sans text-ink antialiased",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BookingProvider, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookingsDrawer, {})
				] }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	});
}
var $$splitComponentImporter$1 = () => import("./routes-DxG3REcG.mjs");
var Route$1 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./book-Bl-BQIlx.mjs");
var Route = createFileRoute("/book")({
	validateSearch: (search) => parseBookSearch(search),
	search: { middlewares: [stripSearchParams({ addons: [] })] },
	head: () => ({ meta: [{ title: "Book a visit · Gloss Row" }, {
		name: "description",
		content: "Book a sample mobile detailing visit. Portfolio concept with fictional pricing for the Nashville area."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$1.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$2
	}),
	BookRoute: Route.update({
		id: "/book",
		path: "/book",
		getParentRoute: () => Route$2
	})
};
var routeTree = Route$2._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { useBookings as i, Route as n, SLOT_TIMES as r, router_exports as t };
