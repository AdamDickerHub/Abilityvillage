import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const merchandise = readFileSync(resolve(process.cwd(), "client/src/pages/Merchandise.tsx"), "utf8");
const app = readFileSync(resolve(process.cwd(), "client/src/App.tsx"), "utf8");
const resources = readFileSync(resolve(process.cwd(), "client/src/pages/Resources.tsx"), "utf8");
const header = readFileSync(resolve(process.cwd(), "client/src/components/Header.tsx"), "utf8");
const account = readFileSync(resolve(process.cwd(), "client/src/pages/Account.tsx"), "utf8");
const getInvolved = readFileSync(resolve(process.cwd(), "client/src/pages/GetInvolved.tsx"), "utf8");

describe("Ability Village shirt discovery", () => {
  it("uses managed product assets and preserves the supplied external purchase destinations", () => {
    expect(merchandise).toContain('/manus-storage/ability-village-shirt_96a9549e.jpg');
    expect(merchandise).toContain('/manus-storage/helpipedia-shirt_d7b63b8f.jpg');
    expect(merchandise).toContain('https://polarmagicdesigns.com/products/ability-village-1?variant=48636421341425');
    expect(merchandise).toContain('https://polarmagicdesigns.com/products/helpipedia-shirt3?variant=48619299406065');
    expect(merchandise).toContain('Purchases are completed on Polar Magic Designs.');
  });

  it("keeps the merchandise page easy to discover through Resources, navigation, and legacy store URLs", () => {
    expect(app).toContain('path="/shop" component={MerchandisePage}');
    expect(app).toContain('<RedirectTo to="/shop" />');
    expect(resources).toContain('Ability Village Shirts');
    expect(resources).toContain('href: "/shop"');
    expect(header).toContain('label: "Ability Village Shirts"');
    expect(header).toContain('href: "/shop"');
  });

  it("offers merchandise support at the free sign-up entry point without blocking registration", () => {
    expect(account).toContain('Want another way to support the village?');
    expect(account).toContain('This never affects your free account sign-in or registration.');
    expect(account).toContain('<Link href="/shop"');
  });

  it("explains on Get Involved how merchandise purchases support Ability Village", () => {
    expect(getInvolved).toContain("Support through merchandise");
    expect(getInvolved).toContain("$2.00 from every shirt sold");
    expect(getInvolved).toContain("free guides, tools, hub resources, and directory-improvement work");
    expect(getInvolved).toContain('href="/shop"');
    expect(getInvolved).toContain("Ability Village does not collect payment, size, shipping, or order information");
  });
});
