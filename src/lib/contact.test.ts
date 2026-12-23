import { describe, expect, it, vi } from "vitest";
import { sendContactForm } from "./contact";

describe("sendContactForm", () => {
  it("does not send a request when the endpoint is missing", async () => {
    const fetcher = vi.fn<typeof fetch>();

    await expect(sendContactForm(null, new FormData(), fetcher)).resolves.toBe(false);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("posts the submitted form and returns true for a successful response", async () => {
    const endpoint = "https://formspree.io/f/demo";
    const data = new FormData();
    data.set("name", "Joseph");
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 200 }));

    await expect(sendContactForm(endpoint, data, fetcher)).resolves.toBe(true);

    const [url, options] = fetcher.mock.calls[0]!;
    expect(url).toBe(endpoint);
    expect(options?.method).toBe("POST");
    expect(options?.body).toBe(data);
    expect(options?.headers).toEqual({ Accept: "application/json" });
  });

  it("returns false for a non-OK response", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 503 }));

    await expect(sendContactForm("https://formspree.io/f/demo", new FormData(), fetcher)).resolves.toBe(false);
  });

  it("returns false for a network failure", async () => {
    const fetcher = vi.fn<typeof fetch>().mockRejectedValue(new Error("network error"));

    await expect(sendContactForm("https://formspree.io/f/demo", new FormData(), fetcher)).resolves.toBe(false);
  });
});
