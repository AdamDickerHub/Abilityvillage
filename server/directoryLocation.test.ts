import { describe, expect, it } from "vitest";
import {
  buildDirectoryLocationHref,
  normalizeDirectoryListingType,
  normalizeDirectoryLocationScope,
} from "../client/src/lib/directoryLocation";

const stateNames: Record<string, string> = { AL: "Alabama", ON: "Ontario" };
const resolveState = (value: string) => stateNames[value.toUpperCase()] ?? value;

describe("directory location contract", () => {
  it("maps an Alabama header selection to an exact USA directory URL", () => {
    expect(buildDirectoryLocationHref({
      region: "usa",
      level2Label: "Alabama",
      level2Kind: "State",
    })).toBe("/directory?region=usa&state=Alabama");
  });

  it("maps Canadian provinces and multi-country region choices without leaking unrelated scope", () => {
    expect(buildDirectoryLocationHref({
      region: "canada",
      level2Label: "Ontario",
      level2Kind: "Province / Territory",
    })).toBe("/directory?region=canada&state=Ontario");
    expect(buildDirectoryLocationHref({
      region: "europe",
      level2Label: "France",
      level2Kind: "Country",
    })).toBe("/directory?region=europe&country=France");
  });

  it("does not mislabel a UK county or region choice as a city filter", () => {
    expect(buildDirectoryLocationHref({
      region: "uk",
      level2Label: "England",
      level2Kind: "Country",
      level3Label: "Greater London",
      level3Kind: "County / Region",
    })).toBe("/directory?region=uk&state=England");
  });

  it("keeps exact full names when a location is not a USA or Canada abbreviation", () => {
    expect(normalizeDirectoryLocationScope({
      region: "uk",
      country: null,
      state: "Northern Ireland",
      city: null,
      resolveState,
    })).toEqual({ region: "uk", country: "", state: "Northern Ireland", city: "" });
  });

  it("resets country, state, and city when a new location URL omits them", () => {
    expect(normalizeDirectoryLocationScope({
      region: "usa",
      country: null,
      state: "AL",
      city: null,
      resolveState,
    })).toEqual({ region: "usa", country: "", state: "Alabama", city: "" });
    expect(normalizeDirectoryLocationScope({
      region: "canada",
      country: null,
      state: null,
      city: null,
      resolveState,
    })).toEqual({ region: "canada", country: "", state: "", city: "" });
  });

  it("treats Healthcare Professionals as professional-only results", () => {
    expect(normalizeDirectoryListingType("healthcare", "")).toBe("Professional");
    expect(normalizeDirectoryListingType("Organization", "")).toBe("Organization");
    expect(normalizeDirectoryListingType("", "Autism")).toBe("Professional");
  });
});
