import { describe, expect, it, vi } from "vitest";
import { sanitizeAnalyticsPayload, track } from "@/lib/analytics/events";

describe("privacy-safe analytics", () => {
  it("passes only allowlisted non-PII dimensions", () => {
    expect(sanitizeAnalyticsPayload("service_cta_click", {
      service_id: "windshield-replacement",
      placement: "hero",
    })).toEqual({ service_id: "windshield-replacement", placement: "hero" });
  });

  it("rejects contact details and free-text fields", () => {
    expect(() => sanitizeAnalyticsPayload("booking_validation_error", {
      email: "alex@example.com",
    })).toThrow(/not allowlisted/);
    expect(() => sanitizeAnalyticsPayload("booking_validation_error", {
      field_id: "email",
      error_code: "required",
    })).not.toThrow();
  });

  it("does not emit without explicit consent", () => {
    const previousWindow = globalThis.window;
    const gtag = vi.fn();
    Object.assign(globalThis, { window: { gtag } });
    track("phone_click", { placement: "header" });
    expect(gtag).not.toHaveBeenCalled();
    Object.assign(globalThis, { window: previousWindow });
  });
});
