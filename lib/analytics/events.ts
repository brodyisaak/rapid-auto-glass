export const analyticsEvents = [
  "phone_click",
  "email_click",
  "directions_click",
  "booking_start",
  "booking_step_view",
  "booking_step_complete",
  "booking_validation_error",
  "booking_submit_attempt",
  "booking_submit_success",
  "booking_submit_failure",
  "service_cta_click",
  "icbc_official_link_click",
  "review_profile_click",
  "insurance_path_select",
  "convenience_request_select",
  "resource_service_click",
] as const;

export type AnalyticsEvent = (typeof analyticsEvents)[number];
export type AnalyticsValue = string | number | boolean;

const safeKeys = new Set([
  "page_type",
  "page_path",
  "service_id",
  "placement",
  "entry_page_type",
  "prefill_service_id",
  "step_id",
  "step_number",
  "error_code",
  "field_id",
  "insurance_path",
  "failure_code",
  "source_page",
  "platform",
  "intent",
  "option_id",
  "resource_id",
  "destination_type",
]);

const suspiciousKey = /(name|email|phone|vin|claim|note|date|file|reference|query|value)/i;

export function sanitizeAnalyticsPayload(
  event: AnalyticsEvent,
  payload: Record<string, AnalyticsValue>,
): Record<string, AnalyticsValue> {
  if (!analyticsEvents.includes(event)) throw new Error(`Unknown analytics event: ${event}`);
  const safe: Record<string, AnalyticsValue> = {};

  for (const [key, value] of Object.entries(payload)) {
    if (!safeKeys.has(key) || suspiciousKey.test(key)) {
      if (process.env.NODE_ENV !== "production") {
        throw new Error(`Analytics parameter is not allowlisted: ${key}`);
      }
      continue;
    }
    if (typeof value === "string" && value.length > 80) continue;
    safe[key] = value;
  }
  return safe;
}

export function track(
  event: AnalyticsEvent,
  payload: Record<string, AnalyticsValue>,
  consentGranted = false,
) {
  const safe = sanitizeAnalyticsPayload(event, payload);
  if (!consentGranted || typeof window === "undefined" || !process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID) return;
  const gtag = (window as typeof window & { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", event, safe);
}
