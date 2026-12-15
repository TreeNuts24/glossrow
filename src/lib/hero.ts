// Responsive sources for the home-page hero (the LCP element). The JPEG in
// public/media/hero.jpg stays as the fallback for browsers without AVIF or WebP.
export const HERO_AVIF =
  "/media/hero-640.avif 640w, /media/hero-960.avif 960w, /media/hero-1280.avif 1280w";
export const HERO_WEBP =
  "/media/hero-640.webp 640w, /media/hero-960.webp 960w, /media/hero-1280.webp 1280w";
// One column below lg, half of the max-w-6xl grid from lg up.
export const HERO_SIZES = "(min-width: 1024px) 560px, calc(100vw - 2rem)";
