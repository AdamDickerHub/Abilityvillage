import { afterEach, describe, expect, it, vi } from "vitest";
import { escapeEmailHtml, sendEmail } from "./email";
import { ENV } from "./env";

describe("confirmation email helper", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("escapes untrusted text before it is inserted into email markup", () => {
    expect(escapeEmailHtml(`<script>alert('x')</script> &`)).toBe("&lt;script&gt;alert(&#39;x&#39;)&lt;/script&gt; &amp;");
  });

  it("submits a transactional email to Resend with the configured sender", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "email_test" }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    // Delivery is skipped unless Resend is configured, so supply test-only settings.
    vi.spyOn(ENV, "resendApiKey", "get").mockReturnValue("re_test_key");
    vi.spyOn(ENV, "resendFromEmail", "get").mockReturnValue("Ability Village <test@example.com>");

    await expect(sendEmail({ to: "family@example.com", subject: "Received", html: "<p>Received</p>", text: "Received" })).resolves.toBe(true);
    expect(fetchMock).toHaveBeenCalledWith("https://api.resend.com/emails", expect.objectContaining({ method: "POST" }));
  });
});
