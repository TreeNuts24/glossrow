import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { BookPage } from "@/pages/book-page";
import { parseBookSearch, type BookSearch } from "@/lib/search";
import { useBookings } from "@/lib/use-bookings";

export const Route = createFileRoute("/book")({
  validateSearch: (search: Record<string, unknown>): BookSearch => parseBookSearch(search),
  search: {
    middlewares: [
      stripSearchParams({ vehicle: "coupe", pkg: "full", cadence: "biweekly", addons: [] }),
    ],
  },
  head: () => ({
    links: [{ rel: "canonical", href: "https://glossrow.zighresume.com/book" }],
    meta: [
      { title: "Book a visit · Gloss Row" },
      {
        name: "description",
        content:
          "Book a sample mobile detailing visit. Portfolio concept with fictional pricing for the Nashville area.",
      },
    ],
  }),
  component: BookRoute,
});

function BookRoute() {
  const search = Route.useSearch();
  const { bookings, ready, rescheduleToken } = useBookings();
  const existing = search.rs ? (bookings.find((item) => item.id === search.rs) ?? null) : null;
  if (search.rs && !ready) {
    return (
      <main id="content" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="text-sm font-medium tracking-wide text-brand">
          Portfolio concept · fictional sample booking
        </p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
          Reschedule demo booking {search.rs}
        </h1>
        <p className="mt-4 leading-relaxed text-muted">Loading the saved demo booking…</p>
      </main>
    );
  }
  const key = `${search.vehicle}|${search.pkg}|${search.cadence}|${search.addons.join(",")}|${search.rs ?? ""}|${rescheduleToken}`;
  return <BookPage key={key} initial={search} existing={search.rs ? existing : null} />;
}
