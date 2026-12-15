import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/pages/home-page";
import { HERO_AVIF, HERO_SIZES } from "@/lib/hero";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "canonical", href: "https://glossrow.zighresume.com/" },
      // Preload the LCP hero in the format most browsers pick (AVIF). Never lazy-load it.
      {
        rel: "preload",
        as: "image",
        type: "image/avif",
        imageSrcSet: HERO_AVIF,
        imageSizes: HERO_SIZES,
        fetchPriority: "high",
      },
    ],
  }),
  component: HomePage,
});
