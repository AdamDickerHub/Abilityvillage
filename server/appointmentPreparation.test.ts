import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (relative: string) => fs.readFileSync(path.join(root, relative), "utf8");

describe("Appointment Preparation Worksheet", () => {
  const worksheet = read("client/src/pages/tools/AppointmentPreparation.tsx");
  const cta = read("client/src/components/AppointmentPreparationCta.tsx");
  const app = read("client/src/App.tsx");
  const sitemap = read("server/sitemap.ts");

  it("registers the canonical public route and sitemap entry", () => {
    expect(app).toContain('path="/tools/appointment-preparation"');
    expect(sitemap).toContain('url: "/tools/appointment-preparation", priority: "0.8", changefreq: "monthly"');
    expect(sitemap).toContain('"/sitemap-hubs-guides.xml"');
  });

  it("keeps planning browser-local, printable, and clear about sensitive information", () => {
    expect(worksheet).toContain('key: "av-appointment-preparation:v1"');
    expect(worksheet).toContain("window.print()");
    expect(worksheet).toContain("This worksheet saves only in this browser");
    expect(worksheet).toContain("It does not submit a form, contact a provider");
    expect(worksheet).toContain("Avoid account numbers, Social Security numbers");
    expect(worksheet).toContain("@media print");
    expect(worksheet).toContain(".appointment-screen-only");
  });

  it("uses one accessible CTA link and exposes it from care-planning entry points", () => {
    expect(cta).toContain('href="/tools/appointment-preparation"');
    expect(cta).toContain("Open worksheet");
    for (const page of ["client/src/pages/HealthHubs.tsx", "client/src/pages/Dentistry.tsx", "client/src/pages/MedicalTourism.tsx", "client/src/pages/Caregivers.tsx", "client/src/pages/FundingHub.tsx", "client/src/pages/EducationHub.tsx", "client/src/pages/Advocates.tsx"]) {
      expect(read(page)).toContain("AppointmentPreparationCta");
    }
  });

  it("keeps the worksheet discoverable in the parent library and homepage planning tools", () => {
    const parentLibrary = read("client/src/pages/ParentResourceLibrary.tsx");
    const home = read("client/src/pages/Home.tsx");
    expect(parentLibrary).toContain('title: "Appointment Preparation Worksheet"');
    expect(parentLibrary).toContain('href: "/tools/appointment-preparation"');
    expect(home).toContain('title: "Appointment Preparation"');
    expect(home).toContain('href: "/tools/appointment-preparation"');
    expect(home).toContain("lg:grid-cols-4");
  });
});
