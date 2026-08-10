import { describe, expect, it } from "vitest";
import { appointmentSchema, formDataToCandidate } from "@/lib/forms/schema";

const validRequest = {
  name: "Alex Driver",
  preferredReply: "phone",
  phone: "604-555-0199",
  email: "",
  vehicleUnknown: false,
  vehicleYear: "2022",
  vehicleMake: "Honda",
  vehicleModel: "Civic",
  affectedGlass: "windshield",
  damageDescription: "Small chip near the passenger side.",
  desiredService: "windshield-chip-repair",
  insurancePath: "not-sure",
  timingMode: "contact-me",
  preferredDate: "",
  timePreference: "any",
  notes: "",
  privacyAccepted: true,
  companyWebsite: "",
  startedAt: "",
} as const;

describe("appointment validation", () => {
  it("accepts a complete request and the no-JavaScript timing fallback", () => {
    expect(appointmentSchema.safeParse(validRequest).success).toBe(true);
  });

  it("requires the selected reply channel", () => {
    const phone = appointmentSchema.safeParse({ ...validRequest, phone: "123" });
    const email = appointmentSchema.safeParse({ ...validRequest, preferredReply: "email", phone: "", email: "invalid" });
    expect(phone.success).toBe(false);
    expect(email.success).toBe(false);
  });

  it("requires known vehicle fields unless the customer says they are unsure", () => {
    expect(appointmentSchema.safeParse({ ...validRequest, vehicleYear: "", vehicleMake: "", vehicleModel: "" }).success).toBe(false);
    expect(appointmentSchema.safeParse({ ...validRequest, vehicleUnknown: true, vehicleYear: "", vehicleMake: "", vehicleModel: "" }).success).toBe(true);
  });

  it("rejects unrecognized form fields before validation", () => {
    const formData = new FormData();
    formData.set("name", "Alex");
    formData.set("claimNumber", "secret");
    expect(() => formDataToCandidate(formData)).toThrow("unexpected_fields");
  });
});
