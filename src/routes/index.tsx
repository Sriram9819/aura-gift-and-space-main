import { createFileRoute } from "@tanstack/react-router";
import { AuraSite } from "../components/aura-site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aura Corporate Gifting & Furniture | Thoughtful. Premium. Memorable." },
      {
        name: "description",
        content:
          "Meaningful connections through premium corporate gifts, personalised welcome kits, branded merchandise and stylish office furniture.",
      },
      { property: "og:title", content: "Aura Corporate Gifting & Furniture" },
      {
        property: "og:description",
        content: "Thoughtful corporate gifting, customised for your business.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuraSite,
});
