import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { buttonClass } from "@/lib/button-styles";
import { cn } from "@/lib/cn";
import { DEFAULT_BOOK_SEARCH } from "@/lib/search";
import { useBookings } from "@/lib/use-bookings";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { ThemeToggle } from "./theme-toggle";

function AppLink({
  href,
  to,
  hash,
  current = false,
  className,
  testId,
  onNavigate,
  children,
}: {
  href: string;
  to: "/" | "/book";
  hash?: string;
  current?: boolean;
  className?: string;
  testId?: string;
  onNavigate?: () => void;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  return (
    <a
      href={href}
      data-testid={testId}
      className={className}
      {...(current ? { "aria-current": "page" as const } : {})}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        event.preventDefault();
        onNavigate?.();
        if (to === "/book") {
          void navigate({ to: "/book", search: DEFAULT_BOOK_SEARCH });
          return;
        }
        void navigate({ to: "/", hash, resetScroll: !hash });
      }}
    >
      {children}
    </a>
  );
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { ready, bookings, setDrawerOpen } = useBookings();
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeMenu = useCallback(() => setOpen(false), []);
  useFocusTrap(open, navRef, closeMenu);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const onHome = pathname === "/";
  const onBook = pathname === "/book";
  const count = ready ? bookings.length : 0;

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-canvas"
      data-bookings-ready={ready ? "true" : "false"}
    >
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:h-16">
        <AppLink
          href="/"
          to="/"
          onNavigate={closeMenu}
          className="font-display text-xl font-semibold text-ink"
        >
          Gloss Row
        </AppLink>
        <nav
          id="primary-nav"
          ref={navRef}
          aria-label={open ? "Menu" : "Primary"}
          role={open ? "dialog" : undefined}
          aria-modal={open ? true : undefined}
          className={cn(
            "items-center gap-1",
            open
              ? "fixed inset-0 z-50 flex flex-col items-stretch gap-1 overflow-y-auto bg-canvas px-6 py-8"
              : "hidden lg:flex",
          )}
        >
          {open ? (
            <div className="mb-6 flex items-center justify-between">
              <p className="font-display text-xl">Menu</p>
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line"
                onClick={closeMenu}
                aria-label="Close menu"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
          ) : null}
          <AppLink
            href="/"
            to="/"
            current={onHome}
            onNavigate={closeMenu}
            testId="header-home"
            className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink hover:bg-brand-soft"
          >
            Home
          </AppLink>
          <AppLink
            href="/#pricing"
            to="/"
            hash="pricing"
            onNavigate={closeMenu}
            className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink hover:bg-brand-soft"
          >
            Packages
          </AppLink>
          <AppLink
            href="/#area"
            to="/"
            hash="area"
            onNavigate={closeMenu}
            className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink hover:bg-brand-soft"
          >
            Area
          </AppLink>
          <AppLink
            href="/#faq"
            to="/"
            hash="faq"
            onNavigate={closeMenu}
            className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink hover:bg-brand-soft"
          >
            FAQ
          </AppLink>
          <button
            type="button"
            className="min-h-11 rounded-full px-3 py-2.5 text-left text-sm font-medium leading-snug text-ink hover:bg-brand-soft lg:hidden"
            onClick={() => {
              closeMenu();
              setDrawerOpen(true);
            }}
          >
            My demo bookings
            {count > 0 ? <span className="ml-2 tabular-nums text-brand">{count}</span> : null}
          </button>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            className="hidden min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink hover:bg-brand-soft lg:inline-flex"
            onClick={() => setDrawerOpen(true)}
          >
            My demo bookings
            {count > 0 ? (
              <span className="ml-2 inline-flex min-w-6 justify-center rounded-full bg-brand px-2 py-0.5 text-xs text-on-brand tabular-nums">
                {count}
              </span>
            ) : null}
          </button>
          <ThemeToggle />
          <AppLink
            href="/book"
            to="/book"
            current={onBook}
            testId="header-book"
            className={buttonClass("primary")}
          >
            <span className="lg:hidden">Book</span>
            <span className="hidden lg:inline">Book now</span>
          </AppLink>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="bg-brand-soft px-5 py-2 text-center text-sm leading-snug text-ink lg:py-3 lg:leading-relaxed">
        Portfolio concept · fictional sample data · not a real detailing business
      </p>
    </header>
  );
}
