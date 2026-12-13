import { i as __toESM } from "../_runtime.mjs";
import { T as packageById, a as GALLERY, d as STATS, f as TESTIMONIALS, h as buttonClass, i as DEFAULT_BOOK_SEARCH, o as HOW_IT_WORKS, u as PROCESS_STEPS } from "./search-C99Is9Kq.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as Sparkles, d as Calendar, l as Droplets, n as Truck, o as Shield, u as ClipboardCheck } from "../_libs/lucide-react.mjs";
import { a as QuoteSummary, i as PackagePicker, n as AreaChecker, o as VehicleSizeField, r as CadenceField, s as buildQuote, t as AddonField } from "./quote-controls-B6aXu75P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DxG3REcG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FAQS = [
	{
		id: "water-power",
		question: "Do you bring water and power?",
		answer: "Yes. In this sample service the unit is self-contained: fresh water, recovery, and power ride with the visit. A hose or outdoor outlet is useful, not required."
	},
	{
		id: "access",
		question: "What vehicle access do you need?",
		answer: "A driveway, alley, or legal street space wide enough to open the doors. Leave the keys, a lockbox note, or someone who can move the car. Tight garages are a poor fit for the sample setup."
	},
	{
		id: "which-package",
		question: "Which package should I pick?",
		answer: "Express Wash if the paint is already clean and you want it maintained. Full Interior for cabin grime only. Full Detail when both sides need a reset. Signature Ceramic when you want that reset protected. Add pet hair or headlight restoration only if those problems are actually there."
	},
	{
		id: "cancellations",
		question: "How do cancellations work?",
		answer: "This demo lets you cancel a test booking anytime from My Demo Bookings. The fictional policy on a real visit would be 24 hours' notice, with maintenance plans cancelable between visits."
	},
	{
		id: "quote",
		question: "Is the price on screen the final invoice?",
		answer: "No. It is a sample estimate. Heavy pet hair, stained seats, or neglected paint can move the quote after the on-site look. You would approve that change before extra work starts."
	},
	{
		id: "area",
		question: "Which neighborhoods are in the sample area?",
		answer: "The checker lists Nashville and nearby ZIPs used for this portfolio — Green Hills, Belle Meade, Brentwood, Franklin, East Nashville, The Gulch, and others on the chip row. Anywhere else is treated as outside the demo area."
	}
];
var HOW_ICONS = [
	Calendar,
	Truck,
	ClipboardCheck
];
var PROCESS_ICONS = [
	Droplets,
	Sparkles,
	Shield
];
function StatsStrip() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "Sample figures",
		className: "border-y border-line bg-surface",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
			className: "mx-auto grid max-w-6xl grid-cols-3 gap-4 px-4 py-8 sm:px-6",
			children: STATS.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-2 text-center sm:px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "font-display text-3xl leading-none tabular-nums text-ink sm:text-4xl",
					children: stat.value
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "mt-2 text-sm leading-snug text-muted",
					children: stat.label
				})]
			}, stat.id))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-6 pb-6 text-center text-sm leading-relaxed text-muted",
			children: "Sample figures for this portfolio concept — not live business metrics."
		})]
	});
}
function HowItWorks() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "how",
		className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium tracking-wide text-brand",
				children: "How it works"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 font-display text-4xl text-ink",
				children: "Three steps, then the driveway."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-10 grid gap-5 md:grid-cols-3",
				children: HOW_IT_WORKS.map((step, index) => {
					const Icon = HOW_ICONS[index] ?? Calendar;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl border border-line bg-surface p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-5 text-brand",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 font-display text-3xl leading-none text-brand",
								children: step.index
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-3 text-lg font-semibold leading-snug text-ink",
								children: step.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-pretty text-muted",
								children: step.body
							})
						]
					}, step.id);
				})
			})
		]
	});
}
function ProcessSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "process",
		className: "bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium tracking-wide text-brand",
					children: "The work"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-4xl text-ink",
					children: "Decontaminate, correct, protect."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-10 grid gap-5 md:grid-cols-3",
					children: PROCESS_STEPS.map((step, index) => {
						const Icon = PROCESS_ICONS[index] ?? Droplets;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl border border-line bg-canvas p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "size-5 text-brand",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-5 text-lg font-semibold leading-snug text-ink",
									children: step.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-pretty text-muted",
									children: step.body
								})
							]
						}, step.id);
					})
				})
			]
		})
	});
}
function AreaSection() {
	const [zip, setZip] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "area",
		className: "mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-6 sm:pt-24 sm:pb-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium tracking-wide text-brand",
				children: "Service area"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 font-display text-4xl text-ink",
				children: "Nashville, and a short drive out."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-2xl text-pretty leading-relaxed text-muted",
				children: "Pick a neighborhood or type a ZIP. The list is sample coverage for this concept, not a live dispatch map."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaChecker, {
					zip,
					onZip: setZip
				})
			})
		]
	});
}
function GallerySection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "gallery",
		className: "bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium tracking-wide text-brand",
					children: "Sample gallery"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-4xl text-ink",
					children: "What the finish looks like."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-sm leading-relaxed text-muted",
					children: "Demo photography — not client work."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-10 grid gap-5 sm:grid-cols-2",
					children: GALLERY.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "overflow-hidden rounded-2xl border border-line bg-canvas",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: item.src,
							alt: item.alt,
							width: 1600,
							height: 1e3,
							loading: item.id === "driveway" ? "eager" : "lazy",
							className: "aspect-video w-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-5 py-4 text-sm leading-relaxed text-muted",
							children: item.caption
						})]
					}, item.id))
				})
			]
		})
	});
}
function TestimonialsSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-labelledby": "sample-notes",
		className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium tracking-wide text-brand",
				children: "Sample notes"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id: "sample-notes",
				className: "mt-3 max-w-3xl font-display text-4xl text-ink",
				children: "Written for the demo, not pulled from customers."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-10 grid gap-5 md:grid-cols-3",
				children: TESTIMONIALS.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-2xl border border-line bg-surface p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
							className: "text-base leading-relaxed text-pretty text-ink",
							children: [
								"“",
								note.quote,
								"”"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 text-sm font-semibold leading-snug text-ink",
							children: note.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm leading-snug text-muted",
							children: note.detail
						})
					]
				}, note.id))
			})
		]
	});
}
function FaqSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "faq",
		className: "bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-6 sm:pt-24 sm:pb-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium tracking-wide text-brand",
					children: "FAQ"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-4xl text-ink",
					children: "Before you book a test visit."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 divide-y divide-line border-y border-line",
					children: FAQS.map((faq) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "group",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
							className: "flex min-h-14 items-center justify-between gap-6 py-5 text-left text-base font-semibold leading-snug text-ink",
							children: [
								faq.question,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "text-brand group-open:hidden",
									children: "+"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "hidden text-brand group-open:inline",
									children: "–"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-3xl pb-6 text-sm leading-relaxed text-pretty text-muted",
							children: faq.answer
						})]
					}, faq.id))
				})
			]
		})
	});
}
function PricingSection() {
	const [vehicle, setVehicle] = (0, import_react.useState)("coupe");
	const [cadence, setCadence] = (0, import_react.useState)("biweekly");
	const [packageId, setPackageId] = (0, import_react.useState)("full");
	const [addons, setAddons] = (0, import_react.useState)([]);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "pricing",
		className: "mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-6 sm:pt-24 sm:pb-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium tracking-wide text-brand",
				children: "Pricing"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 font-display text-4xl text-ink",
				children: "Size first, then the work."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-2xl text-pretty leading-relaxed text-muted",
				children: "Every package price and time updates with the vehicle and the visit rhythm. Add-ons fold into the same subtotal."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 grid min-w-0 gap-10 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 space-y-9 lg:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VehicleSizeField, {
							value: vehicle,
							onChange: setVehicle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CadenceField, {
							value: cadence,
							onChange: setCadence
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackagePicker, {
							vehicle,
							cadence,
							value: packageId,
							onChange: setPackageId,
							showFilter: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-muted",
							children: "Heavy pet hair, stains, or neglected paint may adjust the final quote after an on-site look. Maintenance pricing applies to the package and the add-ons you select."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddonField, {
							vehicle,
							cadence,
							value: addons,
							onChange: setAddons
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 lg:sticky lg:top-40 lg:self-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteSummary, {
						quote,
						packageName: packageById(packageId).name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/book",
						search: {
							vehicle,
							pkg: packageId,
							cadence,
							addons
						},
						className: `${buttonClass("primary")} mt-5 w-full`,
						"data-testid": "book-this-package",
						children: "Book this package"
					})]
				})]
			})
		]
	});
}
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "content",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium tracking-wide text-brand",
						children: "Nashville mobile studio"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 font-display text-5xl text-ink sm:text-6xl",
						children: "We come to you."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 font-display text-2xl leading-snug text-ink",
						children: "Studio-grade detailing, parked in your driveway."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-xl text-pretty leading-relaxed text-muted",
						children: "Gloss Row brings water, power, and a fixed shop’s steps to the curb. Book a time, leave the keys, and come back to paint that looks finished — not just rinsed."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/book",
							search: DEFAULT_BOOK_SEARCH,
							className: buttonClass("primary"),
							children: "Book now"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#pricing",
							className: buttonClass("secondary"),
							children: "See packages"
						})]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "overflow-hidden rounded-2xl border border-line bg-surface",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/media/hero.jpg",
						alt: "A forest-green sedan with beaded paint parked in a residential driveway.",
						width: 1792,
						height: 1008,
						className: "aspect-video w-full object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
						className: "px-5 py-4 text-sm leading-relaxed text-muted",
						children: "Self-contained unit — sample photograph, not a client car."
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatsStrip, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HowItWorks, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PricingSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProcessSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GallerySection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestimonialsSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqSection, {})
		]
	});
}
var SplitComponent = HomePage;
//#endregion
export { SplitComponent as component };
