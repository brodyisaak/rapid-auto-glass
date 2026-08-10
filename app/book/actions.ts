"use server";

import { createHash, randomUUID } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { appointmentSchema, formDataToCandidate } from "@/lib/forms/schema";
import { DeliveryUnavailableError, getSubmissionSink } from "@/lib/forms/sink";
import { checkRateLimit, privacySafeRateKey } from "@/lib/security/rate-limit";
import type { BookingState } from "./state";

function publicValues(candidate: Record<string, unknown>) {
  return Object.fromEntries(Object.entries(candidate).filter(([key]) => !["companyWebsite", "startedAt"].includes(key))) as Record<string, string | boolean>;
}

export async function submitAppointment(_previous: BookingState, formData: FormData): Promise<BookingState> {
  let candidate: ReturnType<typeof formDataToCandidate>;
  try {
    candidate = formDataToCandidate(formData);
  } catch {
    return { status: "error", message: "The request contained fields this form does not accept. Please reload and try again." };
  }

  if (candidate.companyWebsite) {
    return { status: "error", message: "We could not accept this request. Call the shop if you need help.", values: publicValues(candidate) };
  }
  if (candidate.startedAt && Date.now() - Number(candidate.startedAt) < 2_500) {
    return { status: "error", message: "The form was sent too quickly. Review the details and try again.", values: publicValues(candidate) };
  }

  const parsed = appointmentSchema.safeParse(candidate);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      errors[key] ??= issue.message;
    }
    return { status: "error", message: "Review the highlighted fields. Your information is still here.", errors, values: publicValues(candidate) };
  }

  const requestHeaders = await headers();
  const origin = requestHeaders.get("origin");
  const host = requestHeaders.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return { status: "error", message: "We could not verify where this request came from. Reload the page or call the shop.", values: publicValues(candidate) };
  }

  const forwarded = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  const limit = checkRateLimit(privacySafeRateKey(forwarded));
  if (!limit.allowed) {
    return { status: "error", message: "We could not accept another request yet. Wait a moment or call the shop.", values: publicValues(candidate) };
  }

  const reference = `RAG-${randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase()}`;
  const normalized = parsed.data;
  const idempotencyKey = createHash("sha256")
    .update(`${normalized.name}|${normalized.phone}|${normalized.email}|${normalized.vehicleYear}|${normalized.vehicleMake}|${normalized.vehicleModel}|${normalized.damageDescription}`)
    .digest("hex");
  const { companyWebsite, startedAt, privacyAccepted, ...safeRequest } = normalized;
  void companyWebsite;
  void startedAt;
  void privacyAccepted;

  try {
    await getSubmissionSink().accept({ reference, idempotencyKey, receivedAt: new Date().toISOString(), request: safeRequest });
  } catch (error) {
    const message = error instanceof DeliveryUnavailableError
      ? "Your request was not sent because delivery is unavailable. Your appointment is not confirmed. Please try again or call 604-540-4527."
      : "Your request was not sent. Try again or call 604-540-4527.";
    return { status: "error", message, values: publicValues(candidate) };
  }

  const receiptCookie = await cookies();
  receiptCookie.set("rapid_submission_receipt", reference, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/thank-you",
    maxAge: 15 * 60,
  });
  redirect("/thank-you");
}
