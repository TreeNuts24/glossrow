import { Calendar, ClipboardCheck, Droplets, Shield, Sparkles, Truck } from "lucide-react";
import { GALLERY, HOW_IT_WORKS, PROCESS_STEPS, STATS, TESTIMONIALS } from "@/data/content";
import { FAQS } from "@/data/faqs";
import { AreaChecker } from "./area-checker";
import { useState } from "react";

const HOW_ICONS = [Calendar, Truck, ClipboardCheck] as const;
const PROCESS_ICONS = [Droplets, Sparkles, Shield] as const;

export function StatsStrip() {
  return (
    <section aria-label="Sample figures" className="border-y border-line bg-surface">
      <dl className="mx-auto grid max-w-6xl grid-cols-3 gap-4 px-4 py-8 sm:px-6">
        {STATS.map((stat) => (
          <div key={stat.id} className="px-2 text-center sm:px-4">
            <dd className="font-display text-3xl leading-none tabular-nums text-ink sm:text-4xl">
              {stat.value}
            </dd>
            <dt className="mt-2 text-sm leading-snug text-muted">{stat.label}</dt>
          </div>
        ))}
      </dl>
      <p className="px-6 pb-6 text-center text-sm leading-relaxed text-muted">
        Sample figures for this portfolio concept — not live business metrics.
      </p>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <p className="text-sm font-medium tracking-wide text-brand">How it works</p>
      <h2 className="mt-3 font-display text-4xl text-ink">Three steps, then the driveway.</h2>
      <ol className="mt-10 grid gap-5 md:grid-cols-3">
        {HOW_IT_WORKS.map((step, index) => {
          const Icon = HOW_ICONS[index] ?? Calendar;
          return (
            <li key={step.id} className="rounded-2xl border border-line bg-surface p-6">
              <Icon className="size-5 text-brand" aria-hidden="true" />
              <p className="mt-5 font-display text-3xl leading-none text-brand">{step.index}</p>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-pretty text-muted">{step.body}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section id="process" className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="text-sm font-medium tracking-wide text-brand">The work</p>
        <h2 className="mt-3 font-display text-4xl text-ink">Decontaminate, correct, protect.</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = PROCESS_ICONS[index] ?? Droplets;
            return (
              <li key={step.id} className="rounded-2xl border border-line bg-canvas p-6">
                <Icon className="size-5 text-brand" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold leading-snug text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-pretty text-muted">{step.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function AreaSection() {
  const [zip, setZip] = useState("");
  return (
    <section id="area" className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-6 sm:pt-24 sm:pb-20">
      <p className="text-sm font-medium tracking-wide text-brand">Service area</p>
      <h2 className="mt-3 font-display text-4xl text-ink">Nashville, and a short drive out.</h2>
      <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted">
        Pick a neighborhood or type a ZIP. The list is sample coverage for this concept, not a live
        dispatch map.
      </p>
      <div className="mt-10">
        <AreaChecker zip={zip} onZip={setZip} />
      </div>
    </section>
  );
}

export function GallerySection() {
  return (
    <section id="gallery" className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="text-sm font-medium tracking-wide text-brand">Sample gallery</p>
        <h2 className="mt-3 font-display text-4xl text-ink">What the finish looks like.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
          Demo photography — not client work.
        </p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {GALLERY.map((item) => (
            <li key={item.id} className="overflow-hidden rounded-2xl border border-line bg-canvas">
              <img
                src={item.src}
                alt={item.alt}
                width={1600}
                height={1000}
                loading={item.id === "driveway" ? "eager" : "lazy"}
                className="aspect-video w-full object-cover"
              />
              <p className="px-5 py-4 text-sm leading-relaxed text-muted">{item.caption}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="sample-notes"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <p className="text-sm font-medium tracking-wide text-brand">Sample notes</p>
      <h2 id="sample-notes" className="mt-3 max-w-3xl font-display text-4xl text-ink">
        Written for the demo, not pulled from customers.
      </h2>
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((note) => (
          <li key={note.id} className="rounded-2xl border border-line bg-surface p-6">
            <blockquote className="text-base leading-relaxed text-pretty text-ink">
              “{note.quote}”
            </blockquote>
            <p className="mt-5 text-sm font-semibold leading-snug text-ink">{note.name}</p>
            <p className="mt-1 text-sm leading-snug text-muted">{note.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FaqSection() {
  return (
    <section id="faq" className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-6 sm:pt-24 sm:pb-20">
        <p className="text-sm font-medium tracking-wide text-brand">FAQ</p>
        <h2 className="mt-3 font-display text-4xl text-ink">Before you book a test visit.</h2>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {FAQS.map((faq) => (
            <details key={faq.id} className="group">
              <summary className="flex min-h-14 items-center justify-between gap-6 py-5 text-left text-base font-semibold leading-snug text-ink">
                {faq.question}
                <span aria-hidden="true" className="text-brand group-open:hidden">
                  +
                </span>
                <span aria-hidden="true" className="hidden text-brand group-open:inline">
                  –
                </span>
              </summary>
              <p className="max-w-3xl pb-6 text-sm leading-relaxed text-pretty text-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
