import { createFileRoute } from "@tanstack/react-router";
import { BookPage } from "@/pages/book-page";
import { parseBookSearch, type BookSearch } from "@/lib/search";

export const Route = createFileRoute("/book")({
  validateSearch: (search: Record<string, unknown>): BookSearch => parseBookSearch(search),
  head: () => ({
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
  const key = `${search.vehicle}|${search.pkg}|${search.cadence}|${search.addons.join(",")}`;
  return <BookPage key={key} initial={search} />;
}
