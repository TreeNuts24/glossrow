export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: readonly Faq[] = [
  {
    id: "water-power",
    question: "Do you bring water and power?",
    answer:
      "Yes. In this sample service the unit is self-contained: fresh water, recovery, and power ride with the visit. A hose or outdoor outlet is useful, not required.",
  },
  {
    id: "access",
    question: "What vehicle access do you need?",
    answer:
      "A driveway, alley, or legal street space wide enough to open the doors. Leave the keys, a lockbox note, or someone who can move the car. Tight garages are a poor fit for the sample setup.",
  },
  {
    id: "which-package",
    question: "Which package should I pick?",
    answer:
      "Express Wash if the paint is already clean and you want it maintained. Full Interior for cabin grime only. Full Detail when both sides need a reset. Signature Ceramic when you want that reset protected. Add pet hair or headlight restoration only if those problems are actually there.",
  },
  {
    id: "cancellations",
    question: "How do cancellations work?",
    answer:
      "This demo lets you cancel a test booking anytime from My Demo Bookings. The fictional policy on a real visit would be 24 hours' notice, with maintenance plans cancelable between visits.",
  },
  {
    id: "quote",
    question: "Is the price on screen the final invoice?",
    answer:
      "No. It is a sample estimate. Heavy pet hair, stained seats, or neglected paint can move the quote after the on-site look. You would approve that change before extra work starts.",
  },
  {
    id: "area",
    question: "Which neighborhoods are in the sample area?",
    answer:
      "The checker lists Nashville and nearby ZIPs used for this portfolio — Green Hills, Belle Meade, Brentwood, Franklin, East Nashville, The Gulch, and others on the chip row. Anywhere else is treated as outside the demo area.",
  },
];
