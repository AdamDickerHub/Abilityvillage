import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { injectRouteCanonical } from "./_core/vite";

const viteDelivery = readFileSync(resolve(process.cwd(), "server/_core/vite.ts"), "utf8");
const baseDocument = readFileSync(resolve(process.cwd(), "client/index.html"), "utf8");
const shopPage = readFileSync(resolve(process.cwd(), "client/src/pages/Merchandise.tsx"), "utf8");
const seo = readFileSync(resolve(process.cwd(), "client/src/components/SEO.tsx"), "utf8");

describe("crawler-visible page preview images", () => {
  it("provides a compact branded fallback image in the base document and client SEO helper", () => {
    expect(baseDocument).toContain('ability-village-link-preview_aa85d366.jpg');
    expect(baseDocument).toContain('property="og:image:alt"');
    expect(baseDocument).toContain('name="twitter:image:alt"');
    expect(seo).toContain('ability-village-link-preview_aa85d366.jpg');
  });

  it("uses a dedicated product image for crawler-visible shop previews", () => {
    expect(shopPage).toContain('ability-village-shop-preview_92b590c7.jpg');
    expect(viteDelivery).toContain('ability-village-shop-preview_92b590c7.jpg');
    expect(viteDelivery).toContain('path === "/shop"');
    expect(viteDelivery).toContain('Wear the Message — Ability Village Shirts');
  });

  it("delivers the supplied campaign artwork to social crawlers for the dental petition", () => {
    const page = injectRouteCanonical(baseDocument, "/petiton_for_dental_care");
    const image = "https://abilityvillage.com/manus-storage/pasted_file_vJxVZ1_image_d13d7d57.png";
    expect(page).toContain(`<meta property="og:image" content="${image}" />`);
    expect(page).toContain(`<meta name="twitter:image" content="${image}" />`);
    expect(page).toContain('<meta property="og:image:width" content="1254" />');
    expect(page).toContain('<meta property="og:image:height" content="1254" />');
    expect(page).toContain('Sign the petition to help special-needs children and adults get the dental care they deserve');
    expect(page).toContain('Dental Access for Every Ability Petition — Special-Needs Dental Care');
  });

  it("delivers the Gardening hub's own preview now that it is one of the public hubs", () => {
    const page = injectRouteCanonical(baseDocument, "/gardening?utm_source=social");
    expect(page).toContain("<title>Gardening &amp; Gardens4Us Community</title>");
    expect(page).toContain('<meta property="og:image" content="https://abilityvillage.com/manus-storage/patrice_b89ac5c3.jpg" />');
    expect(page).toContain('<meta property="og:site_name" content="Ability Village · Gardening" />');
    expect(page).not.toContain("<title>Ability Village — Global Disability &amp; Special Needs Support</title>");
    expect(page).toContain('<link rel="canonical" href="https://abilityvillage.com/gardening" />');
  });

  it("delivers specific school safety guidance metadata before the client application loads", () => {
    const page = injectRouteCanonical(baseDocument, "/education/school-safety-emergency-guide?utm_source=family");
    expect(page).toContain("School Safety &amp; Emergency Planning Guide | Ability Village");
    expect(page).toContain("Trauma-informed school safety and emergency planning");
    expect(page).toContain('<link rel="canonical" href="https://abilityvillage.com/education/school-safety-emergency-guide" />');
  });

  it("delivers a no-index, self-contained preview for the embeddable petition action card", () => {
    const page = injectRouteCanonical(baseDocument, "/embed/dental-access-petition?utm_source=partner");
    const image = "https://abilityvillage.com/manus-storage/pasted_file_vJxVZ1_image_d13d7d57.png";
    expect(page).toContain("Embed the Dental Access for Every Ability Petition | Ability Village");
    expect(page).toContain(`<meta property="og:image" content="${image}" />`);
    expect(page).toContain('<meta name="robots" content="noindex, follow" />');
    expect(page).toContain('<link rel="canonical" href="https://abilityvillage.com/embed/dental-access-petition" />');
  });

  it("keeps the public Veterans resource intake form out of search indexes", () => {
    const page = injectRouteCanonical(baseDocument, "/veterans/directory/submit?utm_source=hub");
    expect(page).toContain("Submit a Veterans Resource | Ability Village");
    expect(page).toContain('<meta name="robots" content="noindex, follow" />');
    expect(page).toContain('<link rel="canonical" href="https://abilityvillage.com/veterans/directory/submit" />');
  });

  it("delivers public Veterans partnership metadata before the client application loads", () => {
    const page = injectRouteCanonical(baseDocument, "/veterans/partner-with-us?utm_source=partner");
    expect(page).toContain("Partner with the Veterans Resource Hub | Ability Village");
    expect(page).toContain("clear, review-first resource information");
    expect(page).toContain('<link rel="canonical" href="https://abilityvillage.com/veterans/partner-with-us" />');
    expect(page).toContain('<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />');
  });

  it("delivers hub-specific partnership metadata before the client application loads", () => {
    const education = injectRouteCanonical(baseDocument, "/education/partner-with-us?utm_source=partner");
    const dentistry = injectRouteCanonical(baseDocument, "/dentistry/partner-with-us?utm_source=partner");

    expect(education).toContain("Partner with the Education Resource Hub | Ability Village");
    expect(education).toContain("Review-first education support for informed family decisions.");
    expect(education).toContain('<link rel="canonical" href="https://abilityvillage.com/education/partner-with-us" />');
    expect(dentistry).toContain("Partner with the Dentistry Resource Hub | Ability Village");
    expect(dentistry).toContain("Find more welcoming, accessible paths to dental and oral-health support.");
    expect(dentistry).toContain('<link rel="canonical" href="https://abilityvillage.com/dentistry/partner-with-us" />');
  });

  it("delivers the Support Hubs and Community & Participation metadata before the client application loads", () => {
    const hubs = injectRouteCanonical(baseDocument, "/hubs?utm_source=home");
    const community = injectRouteCanonical(baseDocument, "/community-participation?utm_source=nav");

    expect(hubs).toContain("Support Hubs — Find a Clear Next Step | Ability Village");
    expect(hubs).toContain('<link rel="canonical" href="https://abilityvillage.com/hubs" />');
    expect(community).toContain("Community &amp; Participation | Ability Village");
    expect(community).toContain("inclusive volunteering, peer connection, civic participation");
    expect(community).toContain('<link rel="canonical" href="https://abilityvillage.com/community-participation" />');
  });

  it("marks administrator and editor workspaces as non-indexable before the client application loads", () => {
    const page = injectRouteCanonical(baseDocument, "/admin/petition-supporters");
    expect(page).toContain("Private Workspace | Ability Village");
    expect(page).toContain('<meta name="robots" content="noindex, nofollow" />');
    expect(page).toContain('<link rel="canonical" href="https://abilityvillage.com/admin/petition-supporters" />');
  });

  it("rewrites title, description, Open Graph, Twitter, image, and canonical tags before application delivery", () => {
    for (const selector of [
      'meta property="og:title"',
      'meta property="og:description"',
      'meta property="og:image"',
      'meta name="twitter:title"',
      'meta name="twitter:description"',
      'meta name="twitter:image"',
      'link rel="canonical"',
    ]) {
      expect(viteDelivery).toContain(selector);
    }
  });
});
