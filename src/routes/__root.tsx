import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { BookingsDrawer } from "@/components/bookings-drawer";
import { BookingProvider } from "@/components/booking-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { AuthProvider } from "@/lib/auth/provider";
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
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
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
        <PreviewHostBridge />
        <AuthProvider>
          <BookingProvider>
            <SiteHeader />
            <Outlet />
            <SiteFooter />
            <BookingsDrawer />
          </BookingProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
