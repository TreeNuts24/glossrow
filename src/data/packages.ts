import type { PackageCategory, PackageId } from "./types";

export interface PackageStepGroup {
  title: string;
  items: readonly string[];
}

export interface ServicePackage {
  id: PackageId;
  name: string;
  category: PackageCategory;
  blurb: string;
  baseCents: number;
  baseMinutes: number;
  groups: readonly PackageStepGroup[];
}

export const PACKAGES: readonly ServicePackage[] = [
  {
    id: "express",
    name: "Express Wash",
    category: "exterior",
    blurb: "A careful hand wash for paint that is already in decent shape.",
    baseCents: 8900,
    baseMinutes: 50,
    groups: [
      {
        title: "Exterior",
        items: [
          "pH-balanced hand wash, top to bottom",
          "Wheel faces, barrels, and a non-sling tire dressing",
          "Dry with clean microfiber, including mirrors and fuel door",
          "Exterior glass and a door-jamb wipe",
          "Spray sealant for a short gloss window",
        ],
      },
    ],
  },
  {
    id: "interior",
    name: "Full Interior",
    category: "interior",
    blurb: "Cabin, glass, and trunk — built for dust, school crumbs, and daily miles.",
    baseCents: 15900,
    baseMinutes: 95,
    groups: [
      {
        title: "Interior",
        items: [
          "Vacuum seats, carpets, mats, and the trunk",
          "Wipe the dash, console, cup holders, and door cards",
          "Clean interior glass, including the rear-view mirror",
          "Lightly dress plastics — matte, not greasy",
          "Spot-treat light marks on seats and mats",
        ],
      },
    ],
  },
  {
    id: "full",
    name: "Full Detail",
    category: "full",
    blurb:
      "Inside and out, with a measured polish and a sealant that lasts about a season of rain.",
    baseCents: 27900,
    baseMinutes: 180,
    groups: [
      {
        title: "Exterior",
        items: [
          "Everything in Express Wash",
          "Chemical decontamination on paint and wheels",
          "Clay-style pass where the panel still feels rough",
          "One-step polish on swirled areas only",
          "Sealant rated for about three months",
        ],
      },
      {
        title: "Interior",
        items: [
          "Everything in Full Interior",
          "Extra agitation on soiled touch points",
          "Crevice and vent brush-out",
          "Trunk mat and spare-well vacuum",
        ],
      },
    ],
  },
  {
    id: "ceramic",
    name: "Signature Ceramic",
    category: "protection",
    blurb:
      "The full reset, then a coating on clean paint so the gloss is the product, not a dressing.",
    baseCents: 48900,
    baseMinutes: 250,
    groups: [
      {
        title: "Prep",
        items: [
          "Full Detail interior and exterior wash steps",
          "Decontamination and a panel wipe before any coating",
          "Polish where the coating would otherwise lock a defect in",
        ],
      },
      {
        title: "Protection",
        items: [
          "Ceramic on painted panels",
          "Coating cure notes left with the keys",
          "Headlights, engine bay, and wheel-face coating stay optional add-ons",
        ],
      },
    ],
  },
];

export const CATEGORIES: readonly { id: "all" | PackageCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "exterior", label: "Exterior" },
  { id: "interior", label: "Interior" },
  { id: "full", label: "Full Detail" },
  { id: "protection", label: "Protection" },
];

export function isPackageId(value: unknown): value is PackageId {
  return typeof value === "string" && PACKAGES.some((item) => item.id === value);
}

export function packageById(id: PackageId): ServicePackage {
  const found = PACKAGES.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown package: ${id}`);
  return found;
}
