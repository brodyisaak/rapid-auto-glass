import { z } from "zod";

export const featureKeys = [
  "adas",
  "mobile",
  "pickupDropoff",
  "courtesyVehicles",
  "fleetCommercial",
  "warranty",
] as const;

export type FeatureKey = (typeof featureKeys)[number];

const withheld = z.object({ state: z.literal("withheld") }).readonly();
const approved = z
  .object({
    state: z.literal("approved"),
    approvedOn: z.string().date(),
    approvedBy: z.string().min(2),
    publicSummary: z.string().min(20),
  })
  .readonly();

export const featureSchema = z.record(z.enum(featureKeys), z.union([withheld, approved]));

/** Every unresolved feature is absent by default. */
export const features = featureSchema.parse({
  adas: { state: "withheld" },
  mobile: { state: "withheld" },
  pickupDropoff: { state: "withheld" },
  courtesyVehicles: { state: "withheld" },
  fleetCommercial: { state: "withheld" },
  warranty: { state: "withheld" },
});

export type FeatureConfig = z.infer<typeof featureSchema>;

export function isFeatureApproved(key: FeatureKey): boolean {
  return features[key].state === "approved";
}
