import { z } from "zod";
import { serviceIds } from "@/config/services";

export const glassOptions = [
  "windshield",
  "door-side-glass",
  "rear-back-glass",
  "vent-quarter-glass",
  "not-sure",
] as const;
export const insuranceOptions = ["icbc", "other", "direct-pay", "not-sure"] as const;
export const replyOptions = ["phone", "email"] as const;
export const timingOptions = ["contact-me", "preferred-date"] as const;
export const timePreferences = ["any", "morning", "afternoon"] as const;
export const desiredServiceOptions = [...serviceIds, "not-sure"] as const;

const optionalTrimmed = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

export const appointmentSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your name so the team can respond.").max(100),
    preferredReply: z.enum(replyOptions),
    phone: optionalTrimmed(30),
    email: optionalTrimmed(254),
    vehicleUnknown: z.boolean(),
    vehicleYear: optionalTrimmed(4),
    vehicleMake: optionalTrimmed(60),
    vehicleModel: optionalTrimmed(80),
    affectedGlass: z.enum(glassOptions),
    damageDescription: z.string().trim().min(5, "Briefly describe the visible damage.").max(600),
    desiredService: z.enum(desiredServiceOptions),
    insurancePath: z.enum(insuranceOptions),
    timingMode: z.enum(timingOptions),
    preferredDate: optionalTrimmed(10),
    timePreference: z.enum(timePreferences),
    notes: optionalTrimmed(1000),
    privacyAccepted: z.literal(true, { message: "Confirm that you have read the privacy notice." }),
    companyWebsite: optionalTrimmed(200),
    startedAt: z.union([z.literal(""), z.coerce.number().int().positive()]),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.preferredReply === "phone") {
      const digits = value.phone?.replace(/\D/g, "") ?? "";
      if (digits.length < 10 || digits.length > 15) {
        context.addIssue({ code: "custom", path: ["phone"], message: "Enter a phone number including area code." });
      }
    }
    if (value.preferredReply === "email" && !z.string().email().safeParse(value.email).success) {
      context.addIssue({ code: "custom", path: ["email"], message: "Enter an email address in the format name@example.com." });
    }
    if (!value.vehicleUnknown) {
      if (!/^\d{4}$/.test(value.vehicleYear ?? "")) context.addIssue({ code: "custom", path: ["vehicleYear"], message: "Enter a four-digit vehicle year or select that you are not sure." });
      if (!value.vehicleMake) context.addIssue({ code: "custom", path: ["vehicleMake"], message: "Enter the vehicle make or select that you are not sure." });
      if (!value.vehicleModel) context.addIssue({ code: "custom", path: ["vehicleModel"], message: "Enter the vehicle model or select that you are not sure." });
    }
    if (value.timingMode === "preferred-date") {
      if (!value.preferredDate || !/^\d{4}-\d{2}-\d{2}$/.test(value.preferredDate)) {
        context.addIssue({ code: "custom", path: ["preferredDate"], message: "Choose a preferred date or ask the team to contact you." });
      } else {
        const requested = new Date(`${value.preferredDate}T12:00:00-07:00`);
        const today = new Date();
        const limit = new Date();
        limit.setDate(limit.getDate() + 180);
        if (requested < new Date(today.toDateString()) || requested > limit) {
          context.addIssue({ code: "custom", path: ["preferredDate"], message: "Choose a preferred date within the next 180 days." });
        }
      }
    }
  });

export type AppointmentRequest = z.infer<typeof appointmentSchema>;

export const allowedFormFields = new Set([
  "name", "preferredReply", "phone", "email", "vehicleUnknown", "vehicleYear", "vehicleMake",
  "vehicleModel", "affectedGlass", "damageDescription", "desiredService", "insurancePath",
  "timingMode", "preferredDate", "timePreference", "notes", "privacyAccepted", "companyWebsite", "startedAt",
]);

export function formDataToCandidate(formData: FormData) {
  const unknown = Array.from(formData.keys()).filter((key) => !allowedFormFields.has(key) && !key.startsWith("$ACTION_"));
  if (unknown.length) throw new Error("unexpected_fields");
  return {
    name: String(formData.get("name") ?? ""),
    preferredReply: String(formData.get("preferredReply") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    email: String(formData.get("email") ?? ""),
    vehicleUnknown: formData.get("vehicleUnknown") === "on",
    vehicleYear: String(formData.get("vehicleYear") ?? ""),
    vehicleMake: String(formData.get("vehicleMake") ?? ""),
    vehicleModel: String(formData.get("vehicleModel") ?? ""),
    affectedGlass: String(formData.get("affectedGlass") ?? ""),
    damageDescription: String(formData.get("damageDescription") ?? ""),
    desiredService: String(formData.get("desiredService") ?? ""),
    insurancePath: String(formData.get("insurancePath") ?? ""),
    timingMode: String(formData.get("timingMode") ?? ""),
    preferredDate: String(formData.get("preferredDate") ?? ""),
    timePreference: String(formData.get("timePreference") ?? "any"),
    notes: String(formData.get("notes") ?? ""),
    privacyAccepted: formData.get("privacyAccepted") === "on",
    companyWebsite: String(formData.get("companyWebsite") ?? ""),
    startedAt: String(formData.get("startedAt") ?? ""),
  };
}
