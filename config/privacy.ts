import { z } from "zod";

const approvedPrivacy = z.object({
  state: z.literal("approved"),
  approvalVersion: z.literal("owner-approved-v1"),
  contactEmail: z.string().email(),
  retentionSummary: z.string().min(30),
  providerSummary: z.string().min(30),
});

const withheldPrivacy = z.object({
  state: z.literal("withheld"),
  contactEmail: z.literal("info@rapidautoglass.com"),
  retentionSummary: z.literal("Development preview: production retention details have not been configured."),
  providerSummary: z.literal("Development preview: production hosting and delivery providers have not been configured."),
});

export const privacyConfig = process.env.PRIVACY_POLICY_APPROVAL_VERSION === "owner-approved-v1"
  ? approvedPrivacy.parse({
      state: "approved",
      approvalVersion: process.env.PRIVACY_POLICY_APPROVAL_VERSION,
      contactEmail: process.env.PRIVACY_CONTACT_EMAIL,
      retentionSummary: process.env.PRIVACY_RETENTION_SUMMARY,
      providerSummary: process.env.PRIVACY_PROVIDER_SUMMARY,
    })
  : withheldPrivacy.parse({
      state: "withheld",
      contactEmail: "info@rapidautoglass.com",
      retentionSummary: "Development preview: production retention details have not been configured.",
      providerSummary: "Development preview: production hosting and delivery providers have not been configured.",
    });

if (process.env.VERCEL_ENV === "production" && privacyConfig.state !== "approved") {
  throw new Error(
    "Production is blocked until the privacy contact, retention and provider summaries are approved and PRIVACY_POLICY_APPROVAL_VERSION=owner-approved-v1 is set.",
  );
}
