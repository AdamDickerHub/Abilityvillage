import { describe, expect, it } from "vitest";
import { parseOutrankMarkdownDraft } from "./outrankDraftRecovery";

describe("parseOutrankMarkdownDraft", () => {
  it("creates a draft-safe, education-classified 504 Plan record", () => {
    const draft = parseOutrankMarkdownDraft(
      "# 504 Plan Requirements: A Practical Guide for Families\n\nFamilies need a clear explanation of school accommodations.\n\n![Plan](https://images.example.test/plan.jpg)",
    );

    expect(draft.slug).toBe("504-plan-requirements-a-practical-guide-for-families");
    expect(draft.category).toBe("education");
    expect(draft.published).toBe(false);
    expect(draft.publishedAt).toBeNull();
    expect(draft.coverImage).toBe("https://images.example.test/plan.jpg");
  });

  it("uses health for speech therapy and never turns an import into a public post", () => {
    const draft = parseOutrankMarkdownDraft("# 10 Speech Therapy Exercises for Every Goal\n\nSafe home practice should support, not replace, individualized therapy.");
    expect(draft.category).toBe("health");
    expect(draft.published).toBe(false);
  });

  it("rejects a Markdown export without a top-level title", () => {
    expect(() => parseOutrankMarkdownDraft("## A heading without an article title\n\nContent")).toThrow("first-level");
  });
});
