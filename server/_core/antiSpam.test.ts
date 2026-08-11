import { describe, expect, it } from "vitest";
import { isHoneypotTriggered } from "./antiSpam";

describe("isHoneypotTriggered", () => {
  it("allows omitted and blank honeypot values", () => {
    expect(isHoneypotTriggered(undefined)).toBe(false);
    expect(isHoneypotTriggered("   ")).toBe(false);
  });

  it("detects a filled decoy field", () => {
    expect(isHoneypotTriggered("https://spam.example")).toBe(true);
  });
});
