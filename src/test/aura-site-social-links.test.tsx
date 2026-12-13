import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AuraSite } from "@/components/aura-site";

describe("Aura social links", () => {
  it("opens WhatsApp with a prefilled message and links to Instagram", () => {
    const container = document.createElement("div");
    container.innerHTML = renderToStaticMarkup(createElement(AuraSite));

    const whatsappLink = container.querySelector<HTMLAnchorElement>(
      '[aria-label="Contact Aura on WhatsApp"]',
    );
    const instagramLink = container.querySelector<HTMLAnchorElement>(
      '[aria-label="Visit Aura on Instagram"]',
    );
    if (!whatsappLink || !instagramLink) throw new Error("Social links were not rendered");
    const whatsappUrl = new URL(whatsappLink.href);

    expect(whatsappUrl.origin + whatsappUrl.pathname).toBe("https://wa.me/919392998782");
    expect(whatsappUrl.searchParams.get("text")).toBe(
      "Hi, I'm interested in Aura's corporate gifting services. Please share more details.",
    );
    expect(instagramLink.href).toBe(
      "https://www.instagram.com/auracorporategifting_furniture?cnvx=ZDRlcDlucDBuejdn",
    );
  });
});
