import { z } from "zod";
import { existsSync } from "node:fs";
import { join } from "node:path";

const businessSchema = z.object({
  displayName: z.literal("Rapid Auto Glass"),
  canonicalOrigin: z.literal("https://rapidautoglass.com"),
  phone: z.object({
    display: z.string().regex(/^\d{3}-\d{3}-\d{4}$/),
    href: z.string().regex(/^tel:\+1\d{10}$/),
  }),
  email: z.string().email(),
  address: z.object({
    display: z.string().min(1),
    streetAddress: z.string().min(1),
    addressLocality: z.string().min(1),
    addressRegion: z.literal("BC"),
    postalCode: z.string().regex(/^[A-Z]\d[A-Z] \d[A-Z]\d$/),
    addressCountry: z.literal("CA"),
  }),
  mapsUrl: z.string().url(),
  sameAs: z.array(z.string().url()),
  physicalHours: z.array(z.string()),
  responseExpectation: z.string().optional(),
  contentReviewedOn: z.string().date(),
  approvalVersion: z.string().optional(),
});

/**
 * TODO(owner-verification): These are high-confidence proposed values from the
 * evidence package, not a substitute for owner sign-off. Vercel production is
 * blocked below until the approved configuration version is supplied.
 */
export const business = businessSchema.parse({
  displayName: "Rapid Auto Glass",
  canonicalOrigin: "https://rapidautoglass.com",
  phone: { display: "604-540-4527", href: "tel:+16045404527" },
  email: "info@rapidautoglass.com",
  address: {
    display: "Unit 1, 910 Tupper Ave, Coquitlam, BC V3K 1A5",
    streetAddress: "Unit 1, 910 Tupper Ave",
    addressLocality: "Coquitlam",
    addressRegion: "BC",
    postalCode: "V3K 1A5",
    addressCountry: "CA",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Unit%201%2C%20910%20Tupper%20Ave%2C%20Coquitlam%2C%20BC%20V3K%201A5",
  sameAs: [],
  physicalHours: [],
  responseExpectation: undefined,
  contentReviewedOn: "2026-08-09",
  approvalVersion: process.env.BUSINESS_CONFIG_APPROVAL_VERSION,
});

if (process.env.VERCEL_ENV === "production") {
  if (business.approvalVersion !== "owner-approved-v1") {
    throw new Error(
      "Production is blocked until BUSINESS_CONFIG_APPROVAL_VERSION=owner-approved-v1 is set after the NAP and publication gates are approved.",
    );
  }
  if (
    process.env.BRAND_LOGO_APPROVAL_VERSION !== "owner-approved-v1" ||
    !existsSync(join(process.cwd(), "public/brand/rapid-auto-glass.svg"))
  ) {
    throw new Error(
      "Production is blocked until the approved vector logo exists at public/brand/rapid-auto-glass.svg and BRAND_LOGO_APPROVAL_VERSION=owner-approved-v1 is set.",
    );
  }
  if (!process.env.SUBMISSION_WEBHOOK_URL || !process.env.SUBMISSION_WEBHOOK_TOKEN) {
    throw new Error("Production is blocked until the durable submission webhook URL and token are configured.");
  }
  if (!process.env.RATE_LIMIT_SECRET || process.env.RATE_LIMIT_SECRET.length < 32) {
    throw new Error("Production is blocked until RATE_LIMIT_SECRET contains at least 32 random characters.");
  }
}

export type BusinessConfig = z.infer<typeof businessSchema>;
