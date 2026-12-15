import { Link } from "@tanstack/react-router";
import {
  AreaSection,
  FaqSection,
  GallerySection,
  HowItWorks,
  ProcessSection,
  StatsStrip,
  TestimonialsSection,
} from "@/components/content-sections";
import { PricingSection } from "@/components/pricing-section";
import { buttonClass } from "@/lib/button-styles";
import { HERO_AVIF, HERO_SIZES, HERO_WEBP } from "@/lib/hero";
import { DEFAULT_BOOK_SEARCH } from "@/lib/search";

export function HomePage() {
  return (
    <main id="content">
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="text-sm font-medium tracking-wide text-brand">Nashville mobile studio</p>
          <h1 className="mt-4 font-display text-5xl text-ink sm:text-6xl">We come to you.</h1>
          <p className="mt-5 font-display text-2xl leading-snug text-ink">
            Studio-grade detailing, parked in your driveway.
          </p>
          <p className="mt-5 max-w-xl text-pretty leading-relaxed text-muted">
            Gloss Row brings water, power, and a fixed shop’s steps to the curb. Book a time, leave
            the keys, and come back to paint that looks finished — not just rinsed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/book" search={DEFAULT_BOOK_SEARCH} className={buttonClass("primary")}>
              Book now
            </Link>
            <a href="#pricing" className={buttonClass("secondary")}>
              See packages
            </a>
          </div>
        </div>
        <figure className="overflow-hidden rounded-2xl border border-line bg-surface">
          <picture>
            <source type="image/avif" srcSet={HERO_AVIF} sizes={HERO_SIZES} />
            <source type="image/webp" srcSet={HERO_WEBP} sizes={HERO_SIZES} />
            <img
              src="/media/hero.jpg"
              alt="A white sports car parked in a residential driveway."
              width={1920}
              height={1080}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="aspect-video w-full object-cover"
            />
          </picture>
          <figcaption className="px-5 py-4 text-sm leading-relaxed text-muted">
            Self-contained unit — sample photograph, not a client car.
          </figcaption>
        </figure>
      </section>
      <StatsStrip />
      <HowItWorks />
      <PricingSection />
      <ProcessSection />
      <AreaSection />
      <GallerySection />
      <TestimonialsSection />
      <FaqSection />
    </main>
  );
}
