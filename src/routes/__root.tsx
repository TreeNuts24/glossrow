import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { BookingsDrawer } from "@/components/bookings-drawer";
import { BookingProvider } from "@/components/booking-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { THEME_BOOT } from "@/lib/theme";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Gloss Row — We come to you" },
      {
        name: "description",
        content:
          "Gloss Row is a portfolio concept for studio-grade mobile auto detailing in Nashville. Fictional sample pricing and bookings — not a real business.",
      },
      { name: "theme-color", content: "#145C42" },
      { name: "color-scheme", content: "light dark" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Gloss Row" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://glossrow.zighresume.com/og.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://glossrow.zighresume.com/og.jpg" },
      { name: "apple-mobile-web-app-title", content: "Gloss Row" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black" },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  component: RootLayout,
});

function RootLayout() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <HeadContent />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <BookingProvider>
          <SiteHeader />
          <Outlet />
          <SiteFooter />
          <BookingsDrawer />
        </BookingProvider>
        <Scripts />
      </body>
    </html>
  );
}
