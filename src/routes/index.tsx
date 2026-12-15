import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/pages/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://glossrow.zighresume.com/" }],
  }),
  component: HomePage,
});
