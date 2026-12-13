import { PORTFOLIO_DISCLAIMER } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:py-16">
        <div>
          <p className="font-display text-xl text-ink">Gloss Row</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-pretty text-muted">
            {PORTFOLIO_DISCLAIMER}
          </p>
        </div>
        <div className="text-sm leading-relaxed">
          <p className="font-semibold text-ink">Portfolio</p>
          <ul className="mt-3">
            <li>
              <a
                className="inline-flex min-h-11 items-center text-brand underline-offset-4 hover:underline"
                href="https://zighresume.com"
              >
                Resume
              </a>
            </li>
            <li>
              <a
                className="inline-flex min-h-11 items-center text-brand underline-offset-4 hover:underline"
                href="mailto:zghaykub@gmail.com"
              >
                zghaykub@gmail.com
              </a>
            </li>
            <li>
              <a
                className="inline-flex min-h-11 items-center text-brand underline-offset-4 hover:underline"
                href="https://github.com/TreeNuts24/glossrow"
              >
                TreeNuts24/glossrow
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
