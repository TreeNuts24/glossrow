import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/search-C99Is9Kq.js
var CADENCES = [
	{
		id: "once",
		label: "One-time",
		hint: "A single visit",
		bps: 1e4,
		popular: false
	},
	{
		id: "weekly",
		label: "Weekly",
		hint: "22% off each visit",
		bps: 7800,
		popular: false
	},
	{
		id: "biweekly",
		label: "Biweekly",
		hint: "14% off · cancel anytime",
		bps: 8600,
		popular: true
	},
	{
		id: "monthly",
		label: "Monthly",
		hint: "8% off · cancel anytime",
		bps: 9200,
		popular: false
	}
];
function isCadenceId(value) {
	return typeof value === "string" && CADENCES.some((cadence) => cadence.id === value);
}
function cadenceById(id) {
	const found = CADENCES.find((cadence) => cadence.id === id);
	if (!found) throw new Error(`Unknown cadence: ${id}`);
	return found;
}
var PACKAGES = [
	{
		id: "express",
		name: "Express Wash",
		category: "exterior",
		blurb: "A careful hand wash for paint that is already in decent shape.",
		baseCents: 8900,
		baseMinutes: 50,
		groups: [{
			title: "Exterior",
			items: [
				"pH-balanced hand wash, top to bottom",
				"Wheel faces, barrels, and a non-sling tire dressing",
				"Dry with clean microfiber, including mirrors and fuel door",
				"Exterior glass and a door-jamb wipe",
				"Spray sealant for a short gloss window"
			]
		}]
	},
	{
		id: "interior",
		name: "Full Interior",
		category: "interior",
		blurb: "Cabin, glass, and trunk — built for dust, school crumbs, and daily miles.",
		baseCents: 15900,
		baseMinutes: 95,
		groups: [{
			title: "Interior",
			items: [
				"Vacuum seats, carpets, mats, and the trunk",
				"Wipe the dash, console, cup holders, and door cards",
				"Clean interior glass, including the rear-view mirror",
				"Lightly dress plastics — matte, not greasy",
				"Spot-treat light marks on seats and mats"
			]
		}]
	},
	{
		id: "full",
		name: "Full Detail",
		category: "full",
		blurb: "Inside and out, with a measured polish and a sealant that lasts about a season of rain.",
		baseCents: 27900,
		baseMinutes: 180,
		groups: [{
			title: "Exterior",
			items: [
				"Everything in Express Wash",
				"Chemical decontamination on paint and wheels",
				"Clay-style pass where the panel still feels rough",
				"One-step polish on swirled areas only",
				"Sealant rated for about three months"
			]
		}, {
			title: "Interior",
			items: [
				"Everything in Full Interior",
				"Extra agitation on soiled touch points",
				"Crevice and vent brush-out",
				"Trunk mat and spare-well vacuum"
			]
		}]
	},
	{
		id: "ceramic",
		name: "Signature Ceramic",
		category: "protection",
		blurb: "The full reset, then a coating on clean paint so the gloss is the product, not a dressing.",
		baseCents: 48900,
		baseMinutes: 250,
		groups: [{
			title: "Prep",
			items: [
				"Full Detail interior and exterior wash steps",
				"Decontamination and a panel wipe before any coating",
				"Polish where the coating would otherwise lock a defect in"
			]
		}, {
			title: "Protection",
			items: [
				"Ceramic on painted panels",
				"Coating cure notes left with the keys",
				"Headlights, engine bay, and wheel-face coating stay optional add-ons"
			]
		}]
	}
];
var CATEGORIES = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "exterior",
		label: "Exterior"
	},
	{
		id: "interior",
		label: "Interior"
	},
	{
		id: "full",
		label: "Full Detail"
	},
	{
		id: "protection",
		label: "Protection"
	}
];
function isPackageId(value) {
	return typeof value === "string" && PACKAGES.some((item) => item.id === value);
}
function packageById(id) {
	const found = PACKAGES.find((item) => item.id === id);
	if (!found) throw new Error(`Unknown package: ${id}`);
	return found;
}
var VEHICLE_SIZES = [
	{
		id: "coupe",
		label: "Coupe / Sedan",
		examples: "Civic, Camry, Mustang",
		priceBps: 1e4,
		durationBps: 1e4,
		barClass: "w-1/2"
	},
	{
		id: "small",
		label: "Small SUV / Truck",
		examples: "RAV4, CR-V, Tacoma",
		priceBps: 11500,
		durationBps: 11e3,
		barClass: "w-2/3"
	},
	{
		id: "mid",
		label: "Mid-Size SUV",
		examples: "Highlander, Explorer, 4Runner",
		priceBps: 13200,
		durationBps: 12400,
		barClass: "w-5/6"
	},
	{
		id: "large",
		label: "Large SUV / Van",
		examples: "Suburban, Odyssey, Expedition",
		priceBps: 15500,
		durationBps: 14e3,
		barClass: "w-full"
	}
];
function isVehicleSizeId(value) {
	return typeof value === "string" && VEHICLE_SIZES.some((vehicle) => vehicle.id === value);
}
function vehicleById(id) {
	const found = VEHICLE_SIZES.find((vehicle) => vehicle.id === id);
	if (!found) throw new Error(`Unknown vehicle size: ${id}`);
	return found;
}
function buttonClass(variant = "primary") {
	return `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold leading-snug transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${{
		primary: "bg-brand text-on-brand hover:bg-brand-strong",
		secondary: "border border-line bg-surface text-ink hover:border-brand",
		ghost: "text-ink hover:bg-brand-soft"
	}[variant]}`;
}
function formatDollars(dollars) {
	const negative = dollars < 0;
	const grouped = Math.abs(dollars).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
	return `${negative ? "-" : ""}$${grouped}`;
}
function formatMoney(cents) {
	return formatDollars(Math.round(cents / 100));
}
/** Whole-dollar total of already-rounded lines, so the subtotal matches what is on screen. */
function formatLineSum(lineCents) {
	return formatDollars(lineCents.reduce((sum, cents) => sum + Math.round(cents / 100), 0));
}
function formatDuration(minutes) {
	if (!Number.isFinite(minutes) || minutes < 0) return "0 min";
	const whole = Math.round(minutes);
	const hours = Math.floor(whole / 60);
	const mins = whole % 60;
	if (hours === 0) return `${mins} min`;
	if (mins === 0) return hours === 1 ? "1 hr" : `${hours} hr`;
	return `${hours} hr ${mins} min`;
}
var ADDONS = [
	{
		id: "headlights",
		name: "Headlight restoration",
		detail: "Sand, polish, and UV-seal both lamps so the beam is clear again.",
		baseCents: 5500,
		minutes: 35
	},
	{
		id: "pet-hair",
		name: "Pet hair removal",
		detail: "An extra extraction pass for hair worked into seats and carpet.",
		baseCents: 4e3,
		minutes: 30
	},
	{
		id: "sealant",
		name: "Wheel & glass sealant",
		detail: "A dedicated coating on wheel faces and exterior glass.",
		baseCents: 4800,
		minutes: 25
	},
	{
		id: "engine",
		name: "Engine bay wash",
		detail: "Cover electronics, degrease, rinse low, and dress plastic covers.",
		baseCents: 3600,
		minutes: 25
	}
];
function isAddonId(value) {
	return typeof value === "string" && ADDONS.some((addon) => addon.id === value);
}
function addonById(id) {
	const found = ADDONS.find((addon) => addon.id === id);
	if (!found) throw new Error(`Unknown add-on: ${id}`);
	return found;
}
function uniqueAddons(ids) {
	const seen = /* @__PURE__ */ new Set();
	const unique = [];
	for (const id of ids) {
		if (seen.has(id)) continue;
		seen.add(id);
		unique.push(addonById(id).id);
	}
	return unique;
}
/** Fictional sample service area around Nashville. Not a live route map. */
var NEIGHBORHOODS = [
	{
		id: "green-hills",
		name: "Green Hills",
		zip: "37215"
	},
	{
		id: "belle-meade",
		name: "Belle Meade",
		zip: "37205"
	},
	{
		id: "brentwood",
		name: "Brentwood",
		zip: "37027"
	},
	{
		id: "franklin",
		name: "Franklin",
		zip: "37064"
	},
	{
		id: "cool-springs",
		name: "Cool Springs",
		zip: "37067"
	},
	{
		id: "east-nashville",
		name: "East Nashville",
		zip: "37206"
	},
	{
		id: "gulch",
		name: "The Gulch",
		zip: "37203"
	},
	{
		id: "twelve-south",
		name: "12 South",
		zip: "37204"
	},
	{
		id: "germantown",
		name: "Germantown",
		zip: "37208"
	},
	{
		id: "west-end",
		name: "West End",
		zip: "37212"
	},
	{
		id: "sylvan-park",
		name: "Sylvan Park",
		zip: "37209"
	},
	{
		id: "bellevue",
		name: "Bellevue",
		zip: "37221"
	},
	{
		id: "berry-hill",
		name: "Berry Hill",
		zip: "37210"
	},
	{
		id: "inglewood",
		name: "Inglewood",
		zip: "37216"
	},
	{
		id: "donelson",
		name: "Donelson",
		zip: "37214"
	},
	{
		id: "madison",
		name: "Madison",
		zip: "37115"
	},
	{
		id: "hermitage",
		name: "Hermitage",
		zip: "37076"
	},
	{
		id: "nolensville",
		name: "Nolensville",
		zip: "37135"
	}
];
function neighborhoodByZip(zip) {
	return NEIGHBORHOODS.find((area) => area.zip === zip);
}
var PERSON_NAME = /^[\p{L}][\p{L} .'-]{1,79}$/u;
var VEHICLE_TEXT = /^[\p{L}0-9][\p{L}0-9 .+'&/-]{0,39}$/u;
var EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
function validatePersonName(raw) {
	const value = raw.trim();
	if (!value) return "Enter the name we should put on the booking.";
	if (value.length < 2) return "Use at least 2 characters.";
	if (!PERSON_NAME.test(value)) return "Use letters, spaces, apostrophes, or hyphens.";
	return null;
}
function validateVehicleText(raw, label) {
	const value = raw.trim();
	if (!value) return label === "make" ? "Enter the vehicle make." : "Enter the vehicle model.";
	if (!VEHICLE_TEXT.test(value)) return label === "make" ? "That make looks off — use letters and numbers." : "That model looks off — use letters and numbers.";
	return null;
}
function validateEmailAddress(raw) {
	const value = raw.trim();
	if (!value || value.length > 120 || !EMAIL.test(value)) return "Enter a valid email address.";
	return null;
}
function validateNotes(raw) {
	if (raw.trim().length > 400) return "Keep notes under 400 characters.";
	return null;
}
function validateAck(checked) {
	if (!checked) return "Confirm you understand this is a portfolio demo.";
	return null;
}
function validateZipInput(raw) {
	const value = raw.trim();
	if (!value) return {
		status: "empty",
		message: "Enter a ZIP or choose a neighborhood."
	};
	if (!/^\d*$/.test(value)) return {
		status: "invalid",
		message: "Enter a 5-digit ZIP code."
	};
	if (value.length < 5) return {
		status: "partial",
		message: "Keep typing a 5-digit ZIP."
	};
	if (value.length > 5) return {
		status: "invalid",
		message: "Enter a 5-digit ZIP code."
	};
	const area = neighborhoodByZip(value);
	if (!area) return {
		status: "outside",
		message: "That ZIP is outside this demo service area."
	};
	return {
		status: "inside",
		message: `${area.zip} · ${area.name} is in the sample service area.`,
		zip: area.zip,
		neighborhood: area.name
	};
}
var STATS = [
	{
		id: "rating",
		value: "4.9",
		label: "Sample rating"
	},
	{
		id: "cars",
		value: "1,280",
		label: "Cars detailed"
	},
	{
		id: "unit",
		value: "100%",
		label: "Own water & power"
	}
];
var HOW_IT_WORKS = [
	{
		id: "book",
		index: "01",
		title: "Book online",
		body: "Choose a size, a package, and a driveway time. The estimate updates before you send anything."
	},
	{
		id: "arrive",
		index: "02",
		title: "We come to you",
		body: "The unit arrives with its own water and power. You do not need a hose, a bay, or an outlet."
	},
	{
		id: "pay",
		index: "03",
		title: "Inspect and pay after",
		body: "Walk the car together. If heavy hair or stains change the quote, you see that before extra work starts."
	}
];
var PROCESS_STEPS = [
	{
		id: "decontaminate",
		index: "01",
		title: "Decontaminate",
		body: "Wheels, paint, and glass lose bonded dirt before a pad or a coating ever touches the car."
	},
	{
		id: "correct",
		index: "02",
		title: "Correct",
		body: "Swirls and haze get a measured polish, only on the panels that need it — not a blanket cut."
	},
	{
		id: "protect",
		index: "03",
		title: "Protect",
		body: "Sealant or ceramic goes onto clean paint, so the gloss you see is the product, not a spray shine."
	}
];
var GALLERY = [
	{
		id: "driveway",
		src: "/media/hero.jpg",
		alt: "A forest-green sedan with beaded paint parked in a residential driveway.",
		caption: "Driveway finish, morning light"
	},
	{
		id: "ceramic",
		src: "/media/ceramic.jpg",
		alt: "Tight water beads on dark automotive paint after a ceramic coating.",
		caption: "Coating, beading close-up"
	},
	{
		id: "interior",
		src: "/media/interior.jpg",
		alt: "A clean caramel leather cabin after an interior detail.",
		caption: "Interior reset"
	},
	{
		id: "wheel",
		src: "/media/wheel.jpg",
		alt: "A clean silver alloy wheel and dressed tire on wet concrete.",
		caption: "Wheel and tire"
	}
];
var TESTIMONIALS = [
	{
		id: "jordan",
		quote: "Booked the biweekly wash for a commuter sedan. They parked at the curb, used their own water, and the door jambs were actually dry.",
		name: "Jordan P.",
		detail: "Sample note · Express Wash"
	},
	{
		id: "elena",
		quote: "The interior quote warned me about pet hair, then the add-on was exactly the extra pass the seats needed. No surprise line at the end.",
		name: "Elena R.",
		detail: "Sample note · Full Interior"
	},
	{
		id: "samir",
		quote: "Signature Ceramic took most of a Saturday in the driveway. The paint still beads after a week of pollen in the sample write-up.",
		name: "Samir L.",
		detail: "Sample note · Signature Ceramic"
	}
];
var PORTFOLIO_DISCLAIMER = "Gloss Row is a personal portfolio concept build by Zigh Ghaykub. Services, prices, reviews, photos, and bookings are fictional sample data — not a real business, and not client or agency work.";
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function parseAddonParam(value) {
	const parts = Array.isArray(value) ? value.flatMap((item) => typeof item === "string" ? item.split(",") : []) : typeof value === "string" ? value.split(",") : [];
	const ids = [];
	for (const part of parts) {
		const trimmed = part.trim();
		if (isAddonId(trimmed) && !ids.includes(trimmed)) ids.push(trimmed);
	}
	return ids;
}
var DEFAULT_BOOK_SEARCH = {
	vehicle: "coupe",
	pkg: "full",
	cadence: "biweekly",
	addons: []
};
function parseBookSearch(search) {
	const parsed = {
		vehicle: isVehicleSizeId(search.vehicle) ? search.vehicle : DEFAULT_BOOK_SEARCH.vehicle,
		pkg: isPackageId(search.pkg) ? search.pkg : DEFAULT_BOOK_SEARCH.pkg,
		cadence: isCadenceId(search.cadence) ? search.cadence : DEFAULT_BOOK_SEARCH.cadence,
		addons: parseAddonParam(search.addons)
	};
	if (typeof search.rs === "string" && /^[A-Za-z0-9-]{1,40}$/.test(search.rs)) parsed.rs = search.rs;
	return parsed;
}
//#endregion
export { validateNotes as A, isPackageId as C, uniqueAddons as D, parseBookSearch as E, validateVehicleText as M, validateZipInput as N, validateAck as O, vehicleById as P, isCadenceId as S, packageById as T, cn as _, GALLERY as a, formatMoney as b, PACKAGES as c, STATS as d, TESTIMONIALS as f, cadenceById as g, buttonClass as h, DEFAULT_BOOK_SEARCH as i, validatePersonName as j, validateEmailAddress as k, PORTFOLIO_DISCLAIMER as l, addonById as m, CADENCES as n, HOW_IT_WORKS as o, VEHICLE_SIZES as p, CATEGORIES as r, NEIGHBORHOODS as s, ADDONS as t, PROCESS_STEPS as u, formatDuration as v, isVehicleSizeId as w, isAddonId as x, formatLineSum as y };
