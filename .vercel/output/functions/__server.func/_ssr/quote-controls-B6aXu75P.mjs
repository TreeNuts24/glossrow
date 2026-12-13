import { i as __toESM } from "../_runtime.mjs";
import { D as uniqueAddons, N as validateZipInput, P as vehicleById, T as packageById, _ as cn, b as formatMoney, c as PACKAGES, g as cadenceById, m as addonById, n as CADENCES, p as VEHICLE_SIZES, r as CATEGORIES, s as NEIGHBORHOODS, t as ADDONS, v as formatDuration, y as formatLineSum } from "./search-C99Is9Kq.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quote-controls-B6aXu75P.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function addonDurationMinutes(addonId, vehicleSizeId) {
	return Math.round(addonById(addonId).minutes * vehicleById(vehicleSizeId).durationBps / 1e4);
}
function durationMinutes(packageId, vehicleSizeId, addonIds) {
	const vehicle = vehicleById(vehicleSizeId);
	return Math.round(packageById(packageId).baseMinutes * vehicle.durationBps / 1e4) + uniqueAddons(addonIds).reduce((sum, id) => sum + addonDurationMinutes(id, vehicleSizeId), 0);
}
/** Nearest cent after scaling by basis points (10000 = 100%). */
function applyBps(cents, bps) {
	return Math.round(cents * bps / 1e4);
}
function pricePackageCents(packageId, vehicleSizeId, cadenceId) {
	return applyBps(applyBps(packageById(packageId).baseCents, vehicleById(vehicleSizeId).priceBps), cadenceById(cadenceId).bps);
}
function priceAddonCents(addonId, vehicleSizeId, cadenceId) {
	return applyBps(applyBps(addonById(addonId).baseCents, vehicleById(vehicleSizeId).priceBps), cadenceById(cadenceId).bps);
}
function buildQuote(input) {
	const addonLines = uniqueAddons(input.addonIds).map((id) => ({
		id,
		label: addonById(id).name,
		cents: priceAddonCents(id, input.vehicleSizeId, input.cadenceId),
		minutes: addonDurationMinutes(id, input.vehicleSizeId)
	}));
	const packageCents = pricePackageCents(input.packageId, input.vehicleSizeId, input.cadenceId);
	const addonsCents = addonLines.reduce((sum, line) => sum + line.cents, 0);
	return {
		packageCents,
		addonsCents,
		subtotalCents: packageCents + addonsCents,
		durationMinutes: durationMinutes(input.packageId, input.vehicleSizeId, input.addonIds),
		addonLines
	};
}
function AreaChecker({ zip, onZip, id = "zip", error }) {
	const result = validateZipInput(zip);
	const describedBy = error ? `${id}-error` : `${id}-result`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: id,
			className: "text-sm font-semibold leading-snug text-ink",
			children: "Service-area ZIP"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			id,
			name: "postal-code",
			inputMode: "numeric",
			autoComplete: "postal-code",
			maxLength: 5,
			value: zip,
			"aria-invalid": error ? true : void 0,
			"aria-describedby": describedBy,
			onChange: (event) => onZip(event.target.value.replace(/[^\d]/g, "").slice(0, 5)),
			className: "mt-2.5 min-h-11 w-full rounded-xl border border-line bg-canvas px-4 text-ink outline-none focus-visible:border-brand",
			placeholder: "37215"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			id: `${id}-result`,
			"data-testid": id === "zip" ? "zip-result" : `${id}-result`,
			role: "status",
			className: cn("mt-3 text-sm leading-relaxed", result.status === "inside" ? "text-brand" : "text-muted"),
			children: result.message
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			id: `${id}-error`,
			role: "alert",
			className: "mt-2 text-sm leading-relaxed text-danger",
			children: error
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-5 flex flex-wrap gap-2.5",
			role: "group",
			"aria-label": "Nashville neighborhoods",
			children: NEIGHBORHOODS.map((area) => {
				const selected = zip === area.zip;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": selected,
					onClick: () => onZip(area.zip),
					className: cn("min-h-11 rounded-full border px-4 text-sm font-medium leading-snug", selected ? "border-brand bg-brand text-on-brand" : "border-line bg-surface text-ink hover:border-brand"),
					children: area.name
				}, area.id);
			})
		})
	] });
}
function VehicleSizeField({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
		className: "mb-4 text-sm font-semibold leading-snug text-ink",
		children: "Vehicle size"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-4 sm:grid-cols-2",
		children: VEHICLE_SIZES.map((vehicle) => {
			const selected = value === vehicle.id;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				"data-testid": `vehicle-${vehicle.id}`,
				className: cn("choice block cursor-pointer rounded-2xl border p-5", selected ? "border-brand bg-brand-soft" : "border-line bg-surface hover:border-brand"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "sr-only",
						type: "radio",
						name: "vehicle-size",
						value: vehicle.id,
						checked: value === vehicle.id,
						onChange: () => onChange(vehicle.id)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-semibold leading-snug text-ink",
						children: vehicle.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-2 block text-sm leading-relaxed text-muted",
						children: vehicle.examples
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-3 block h-1.5 rounded-full bg-line",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("block h-full rounded-full bg-brand", vehicle.barClass) })
					})
				]
			}, vehicle.id);
		})
	})] });
}
function CadenceField({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
			className: "mb-4 text-sm font-semibold leading-snug text-ink",
			children: "One-time or maintenance"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 sm:grid-cols-2",
			children: CADENCES.map((cadence) => {
				const selected = value === cadence.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					"data-testid": `cadence-${cadence.id}`,
					className: cn("choice block cursor-pointer rounded-2xl border p-5", selected ? "border-brand bg-brand-soft" : "border-line bg-surface hover:border-brand"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "sr-only",
							type: "radio",
							name: "cadence",
							value: cadence.id,
							checked: selected,
							onChange: () => onChange(cadence.id)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold leading-snug text-ink",
								children: cadence.label
							}), cadence.popular ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-brand px-2.5 py-1 text-xs font-semibold leading-none text-on-brand",
								children: "Most popular"
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-2 block text-sm leading-relaxed text-muted",
							children: cadence.hint
						})
					]
				}, cadence.id);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm leading-relaxed text-muted",
			children: "Maintenance plans can be canceled anytime between visits."
		})
	] });
}
function PackagePicker({ vehicle, cadence, value, onChange, showFilter = false }) {
	const [category, setCategory] = (0, import_react.useState)("all");
	const [openId, setOpenId] = (0, import_react.useState)(null);
	const visible = PACKAGES.filter((item) => category === "all" || item.category === category);
	const selectedVisible = visible.some((item) => item.id === value);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		showFilter ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2.5",
			role: "group",
			"aria-label": "Package category",
			children: CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"data-testid": `filter-${item.id}`,
				"aria-pressed": category === item.id,
				onClick: () => setCategory(item.id),
				className: cn("min-h-11 rounded-full border px-4 text-sm font-medium leading-snug", category === item.id ? "border-brand bg-brand text-on-brand" : "border-line bg-surface text-ink hover:border-brand"),
				children: item.label
			}, item.id))
		}) : null,
		showFilter && !selectedVisible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 mb-6 text-sm leading-relaxed text-muted",
			children: "This filter hides your current package. The estimate still uses it until you pick another."
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
			className: showFilter && selectedVisible ? "mt-6" : void 0,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
				className: "sr-only",
				children: "Service package"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4",
				children: visible.map((item) => {
					const selected = value === item.id;
					const price = pricePackageCents(item.id, vehicle, cadence);
					const minutes = durationMinutes(item.id, vehicle, []);
					const expanded = openId === item.id;
					const panelId = `package-panel-${item.id}`;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						"data-testid": `package-${item.id}`,
						className: "rounded-2xl border border-line bg-surface p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "choice block cursor-pointer rounded-xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "sr-only",
									type: "radio",
									name: "service-package",
									value: item.id,
									checked: selected,
									onChange: () => onChange(item.id)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-start justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block font-semibold leading-snug",
											children: item.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-2 block text-sm leading-relaxed text-muted",
											children: item.blurb
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "shrink-0 text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block font-semibold leading-snug tabular-nums",
											"data-testid": `price-${item.id}`,
											"data-cents": price,
											children: formatMoney(price)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1.5 block text-sm leading-snug text-muted tabular-nums",
											"data-testid": `duration-${item.id}`,
											children: formatDuration(minutes)
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-4 min-h-11 text-sm font-semibold leading-snug text-brand",
								"aria-expanded": expanded,
								"aria-controls": panelId,
								onClick: () => setOpenId(expanded ? null : item.id),
								children: expanded ? "Hide info" : "More info"
							}),
							expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								id: panelId,
								className: "mt-3 grid gap-5 sm:grid-cols-2",
								children: item.groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-semibold leading-snug text-ink",
									children: group.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted",
									children: group.items.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: step }, step))
								})] }, group.title))
							}) : null
						]
					}, item.id);
				})
			})]
		})
	] });
}
function AddonField({ vehicle, cadence, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
		className: "mb-4 text-sm font-semibold leading-snug text-ink",
		children: "Add-ons"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-4",
		children: ADDONS.map((addon) => {
			const selected = value.includes(addon.id);
			const cents = priceAddonCents(addon.id, vehicle, cadence);
			const minutes = addonDurationMinutes(addon.id, vehicle);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				"data-testid": `addon-${addon.id}`,
				className: cn("choice block cursor-pointer rounded-2xl border p-5", selected ? "border-brand bg-brand-soft" : "border-line bg-surface hover:border-brand"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "sr-only",
					type: "checkbox",
					name: "addons",
					value: addon.id,
					checked: selected,
					onChange: () => {
						onChange(selected ? value.filter((id) => id !== addon.id) : [...value, addon.id]);
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-semibold leading-snug text-ink",
							children: addon.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-2 block text-sm leading-relaxed text-muted",
							children: addon.detail
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "shrink-0 text-right text-sm leading-snug",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-semibold tabular-nums text-ink",
							children: formatMoney(cents)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-1.5 block text-muted tabular-nums",
							children: ["+", formatDuration(minutes)]
						})]
					})]
				})]
			}, addon.id);
		})
	})] });
}
function QuoteSummary({ quote, packageName }) {
	const shownSubtotal = formatLineSum([quote.packageCents, ...quote.addonLines.map((line) => line.cents)]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "summary-card",
		className: "min-w-0 rounded-2xl border border-line bg-surface p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl text-ink",
				children: "Estimate"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				"data-testid": "summary-package",
				children: packageName
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-5 space-y-3 text-sm leading-snug",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "min-w-0 text-muted",
						children: "Package"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "shrink-0 tabular-nums text-ink",
						children: formatMoney(quote.packageCents)
					})]
				}), quote.addonLines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "min-w-0 text-muted",
						children: "Add-ons"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "shrink-0 text-ink",
						"data-testid": "summary-addons",
						children: "None"
					})]
				}) : quote.addonLines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "min-w-0 text-muted",
						"data-testid": "summary-addons",
						children: line.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "shrink-0 tabular-nums text-ink",
						children: formatMoney(line.cents)
					})]
				}, line.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-5 flex min-w-0 items-end justify-between gap-4 border-t border-line pt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-semibold text-ink",
					children: "Subtotal"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0 font-display text-3xl leading-none tabular-nums text-ink",
					"data-testid": "subtotal",
					"data-cents": quote.subtotalCents,
					children: shownSubtotal
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted",
				"data-testid": "duration",
				"data-minutes": quote.durationMinutes,
				children: [
					"About ",
					formatDuration(quote.durationMinutes),
					" on site"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "sr-only",
				"aria-live": "polite",
				children: [
					"Estimated subtotal ",
					shownSubtotal,
					", about ",
					formatDuration(quote.durationMinutes),
					"."
				]
			})
		]
	});
}
//#endregion
export { QuoteSummary as a, PackagePicker as i, AreaChecker as n, VehicleSizeField as o, CadenceField as r, buildQuote as s, AddonField as t };
