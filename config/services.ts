export const serviceIds = [
  "windshield-replacement",
  "windshield-chip-repair",
  "door-side-glass",
  "rear-back-glass",
  "vent-quarter-glass",
] as const;

export type ServiceId = (typeof serviceIds)[number];

export const services = [
  {
    id: "windshield-replacement",
    title: "Windshield replacement",
    shortTitle: "Cracked windshield",
    path: "/services/windshield-replacement",
    summary: "For cracked, shattered or otherwise non-repairable front glass.",
    marker: "01",
  },
  {
    id: "windshield-chip-repair",
    title: "Windshield chip repair",
    shortTitle: "Chip or impact mark",
    path: "/services/windshield-chip-repair",
    summary: "Have a small impact mark assessed before it has more time to spread.",
    marker: "02",
  },
  {
    id: "door-side-glass",
    title: "Door and side glass",
    shortTitle: "Broken side window",
    path: "/services/door-side-glass",
    summary: "For broken door glass, side panels or a window that stopped moving.",
    marker: "03",
  },
  {
    id: "rear-back-glass",
    title: "Rear and back glass",
    shortTitle: "Broken rear glass",
    path: "/services/rear-back-glass",
    summary: "For damaged rear glass with defroster, antenna or trim features.",
    marker: "04",
  },
  {
    id: "vent-quarter-glass",
    title: "Vent and quarter glass",
    shortTitle: "Small side panel",
    path: "/services/vent-quarter-glass",
    summary: "For the smaller fixed or moveable panes near a front or rear door.",
    marker: "05",
  },
] as const satisfies ReadonlyArray<{
  id: ServiceId;
  title: string;
  shortTitle: string;
  path: `/services/${string}`;
  summary: string;
  marker: string;
}>;
