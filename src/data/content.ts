export interface Stat {
  id: string;
  value: string;
  label: string;
}

export const STATS: readonly Stat[] = [
  { id: "rating", value: "4.9", label: "Sample rating" },
  { id: "cars", value: "1,280", label: "Cars detailed" },
  { id: "unit", value: "100%", label: "Own water & power" },
];

export interface Step {
  id: string;
  index: string;
  title: string;
  body: string;
}

export const HOW_IT_WORKS: readonly Step[] = [
  {
    id: "book",
    index: "01",
    title: "Book online",
    body: "Choose a size, a package, and a driveway time. The estimate updates before you send anything.",
  },
  {
    id: "arrive",
    index: "02",
    title: "We come to you",
    body: "The unit arrives with its own water and power. You do not need a hose, a bay, or an outlet.",
  },
  {
    id: "pay",
    index: "03",
    title: "Inspect and pay after",
    body: "Walk the car together. If heavy hair or stains change the quote, you see that before extra work starts.",
  },
];

export const PROCESS_STEPS: readonly Step[] = [
  {
    id: "decontaminate",
    index: "01",
    title: "Decontaminate",
    body: "Wheels, paint, and glass lose bonded dirt before a pad or a coating ever touches the car.",
  },
  {
    id: "correct",
    index: "02",
    title: "Correct",
    body: "Swirls and haze get a measured polish, only on the panels that need it — not a blanket cut.",
  },
  {
    id: "protect",
    index: "03",
    title: "Protect",
    body: "Sealant or ceramic goes onto clean paint, so the gloss you see is the product, not a spray shine.",
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export const GALLERY: readonly GalleryItem[] = [
  {
    id: "driveway",
    src: "/media/hero.jpg",
    alt: "A forest-green sedan with beaded paint parked in a residential driveway.",
    caption: "Driveway finish, morning light",
  },
  {
    id: "ceramic",
    src: "/media/ceramic.jpg",
    alt: "Tight water beads on dark automotive paint after a ceramic coating.",
    caption: "Coating, beading close-up",
  },
  {
    id: "interior",
    src: "/media/interior.jpg",
    alt: "A clean caramel leather cabin after an interior detail.",
    caption: "Interior reset",
  },
  {
    id: "wheel",
    src: "/media/wheel.jpg",
    alt: "A clean silver alloy wheel and dressed tire on wet concrete.",
    caption: "Wheel and tire",
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  detail: string;
}

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: "jordan",
    quote:
      "Booked the biweekly wash for a commuter sedan. They parked at the curb, used their own water, and the door jambs were actually dry.",
    name: "Jordan P.",
    detail: "Sample note · Express Wash",
  },
  {
    id: "avery",
    quote:
      "The interior quote warned me about pet hair, then the add-on was exactly the extra pass the seats needed. No surprise line at the end.",
    name: "Avery C.",
    detail: "Sample note · Full Interior",
  },
  {
    id: "samir",
    quote:
      "Signature Ceramic took most of a Saturday in the driveway. The paint still beads after a week of pollen in the sample write-up.",
    name: "Samir L.",
    detail: "Sample note · Signature Ceramic",
  },
];

export const PORTFOLIO_DISCLAIMER =
  "Gloss Row is a personal portfolio concept build by Zigh Rountree-Custer. Services, prices, reviews, photos, and bookings are fictional sample data — not a real business, and not client or agency work.";
