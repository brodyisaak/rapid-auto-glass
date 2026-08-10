import type { FeatureKey } from "./features";

export type PageType =
  | "home"
  | "hub"
  | "service"
  | "insurance"
  | "location"
  | "company"
  | "proof"
  | "guide"
  | "contact"
  | "conversion"
  | "policy"
  | "utility";

export interface RouteRecord {
  id: string;
  path: `/${string}` | "/";
  title: string;
  description: string;
  pageType: PageType;
  indexable: boolean;
  navigation?: "primary" | "footer";
  feature?: FeatureKey;
  reviewedOn: string;
}

const reviewedOn = "2026-08-09";

export const routes = [
  { id: "home", path: "/", title: "Rapid Auto Glass | Repair & Replacement in Coquitlam", description: "Request windshield repair, replacement and vehicle-glass service from Rapid Auto Glass in Coquitlam. Explore ICBC guidance and appointment options.", pageType: "home", indexable: true },
  { id: "services", path: "/services", title: "Auto Glass Services | Rapid Auto Glass", description: "Find the right path for windshield chips, windshield replacement, side glass, back glass, quarter glass and vehicle-specific needs.", pageType: "hub", indexable: true, navigation: "primary" },
  { id: "windshield-replacement", path: "/services/windshield-replacement", title: "Windshield Replacement in Coquitlam | Rapid", description: "Request a windshield replacement in Coquitlam. Rapid checks vehicle features, glass options, insurance details and possible calibration needs.", pageType: "service", indexable: true },
  { id: "windshield-chip-repair", path: "/services/windshield-chip-repair", title: "Windshield Chip Repair in Coquitlam | Rapid", description: "Have a windshield chip assessed for repair. Learn what affects eligibility, how ICBC coverage may work, and what to send when booking.", pageType: "service", indexable: true },
  { id: "door-side-glass", path: "/services/door-side-glass", title: "Door & Side Glass Replacement in Coquitlam", description: "Request replacement for broken vehicle door or side glass. Rapid identifies the part and checks related trim or window mechanisms.", pageType: "service", indexable: true },
  { id: "rear-back-glass", path: "/services/rear-back-glass", title: "Rear & Back Glass Replacement in Coquitlam", description: "Request rear or back glass replacement in Coquitlam. Rapid checks defroster, antenna, trim and vehicle-specific part details.", pageType: "service", indexable: true },
  { id: "vent-quarter-glass", path: "/services/vent-quarter-glass", title: "Vent & Quarter Glass Replacement | Coquitlam", description: "Not sure what the small side glass is called? Rapid can identify vent or quarter glass from your vehicle details and photos.", pageType: "service", indexable: true },
  { id: "icbc", path: "/icbc-glass-claims", title: "ICBC Glass Claims in Coquitlam | Rapid", description: "Understand the usual ICBC glass-only claim path, repair-versus-replacement assessment, deductibles and cases that need a different report.", pageType: "insurance", indexable: true, navigation: "primary" },
  { id: "insurance", path: "/insurance", title: "Auto Glass Insurance Help | Rapid Auto Glass", description: "Start with the right insurance path for vehicle-glass damage. Coverage, claim numbers, deductibles and authorization depend on the policy and loss.", pageType: "insurance", indexable: true },
  { id: "service-areas", path: "/service-areas", title: "Auto Glass Service Areas | Coquitlam Shop", description: "Visit Rapid's Coquitlam shop for confirmed vehicle-glass service and request an appointment before travelling.", pageType: "hub", indexable: true, navigation: "primary" },
  { id: "coquitlam", path: "/service-areas/coquitlam", title: "Auto Glass Repair & Replacement in Coquitlam", description: "Find Rapid Auto Glass in Coquitlam for windshield and vehicle-glass service, ICBC guidance, directions and an appointment request.", pageType: "location", indexable: true },
  { id: "about", path: "/about", title: "About Rapid Auto Glass | Coquitlam", description: "Learn about the service approach behind Rapid Auto Glass in Coquitlam, with facts and processes reviewed for accuracy.", pageType: "company", indexable: true, navigation: "primary" },
  { id: "reviews", path: "/reviews", title: "Customer Reviews | Rapid Auto Glass", description: "Learn how Rapid handles customer feedback and how to raise a service concern without exposing personal information publicly.", pageType: "proof", indexable: true },
  { id: "faq", path: "/faq", title: "Auto Glass FAQ | Rapid Auto Glass", description: "Get concise answers about appointments, ICBC claims, glass options, calibration, timing, transport, mobile work and warranty.", pageType: "hub", indexable: true },
  { id: "gallery", path: "/gallery", title: "Shop & Auto Glass Work Gallery | Rapid", description: "Learn what Rapid documents in its shop and service process while current rights-cleared photography is prepared.", pageType: "proof", indexable: true },
  { id: "resources", path: "/resources", title: "Auto Glass Guides | Rapid Auto Glass", description: "Read practical guides on windshield damage, break-ins, glass features, choosing a shop and calibration after replacement.", pageType: "hub", indexable: true, navigation: "primary" },
  { id: "repair-or-replace", path: "/resources/repair-or-replace-windshield", title: "Repair or Replace a Damaged Windshield?", description: "Learn the factors a glass facility checks when deciding whether windshield damage may be repaired or needs replacement.", pageType: "guide", indexable: true },
  { id: "break-in", path: "/resources/what-to-do-after-car-break-in", title: "What to Do After a Car Window Break-In", description: "Take practical steps after a vehicle break-in: get safe, document damage, protect information and arrange the correct glass service.", pageType: "guide", indexable: true },
  { id: "identify-windshield", path: "/resources/identify-the-right-windshield", title: "How to Identify the Right Windshield", description: "See why year, make and model may not be enough—and which camera, sensor, mirror, heating and tint details can identify glass.", pageType: "guide", indexable: true },
  { id: "choosing-shop", path: "/resources/choosing-auto-glass-shop", title: "How to Choose an Auto Glass Shop", description: "Use a practical checklist for claims help, glass options, calibration, installation expectations, documentation and warranty.", pageType: "guide", indexable: true },
  { id: "adas-guide", path: "/resources/adas-after-windshield-replacement", title: "ADAS Calibration After Windshield Replacement", description: "Learn why windshield-mounted cameras may need calibration and why the vehicle's equipment and manufacturer procedure determine the next step.", pageType: "guide", indexable: true },
  { id: "contact", path: "/contact", title: "Contact Rapid Auto Glass | Coquitlam", description: "Call, email, get directions or request an appointment with Rapid Auto Glass at its Coquitlam shop.", pageType: "contact", indexable: true, navigation: "footer" },
  { id: "book", path: "/book", title: "Request an Auto Glass Appointment | Rapid", description: "Tell Rapid what was damaged and share your preferred timing. The team will confirm the service, part availability and appointment.", pageType: "conversion", indexable: true },
  { id: "privacy", path: "/privacy", title: "Privacy Policy | Rapid Auto Glass", description: "Learn how Rapid Auto Glass handles website, appointment and communication information and how to ask a privacy question.", pageType: "policy", indexable: true, navigation: "footer" },
  { id: "accessibility", path: "/accessibility", title: "Accessibility | Rapid Auto Glass", description: "Read Rapid Auto Glass's website accessibility commitment and tell the team if you encounter a barrier or need information another way.", pageType: "policy", indexable: true, navigation: "footer" },
  { id: "thank-you", path: "/thank-you", title: "Request received | Rapid Auto Glass", description: "Your appointment request has been received and still requires confirmation from Rapid Auto Glass.", pageType: "utility", indexable: false },
  { id: "adas", path: "/services/adas-calibration", title: "Windshield Camera & ADAS Calibration | Rapid", description: "Learn why some vehicles need camera or driver-assistance calibration after windshield replacement.", pageType: "service", indexable: true, feature: "adas" },
  { id: "mobile", path: "/services/mobile-auto-glass", title: "Mobile Auto Glass Service | Rapid Auto Glass", description: "Check whether your damage, vehicle, location, weather and worksite are eligible for mobile auto-glass service.", pageType: "service", indexable: true, feature: "mobile" },
  { id: "pickup", path: "/services/pickup-dropoff", title: "Vehicle Pickup & Drop-Off for Auto Glass Service", description: "Ask whether your vehicle and location qualify for pickup and return around an auto-glass appointment.", pageType: "service", indexable: true, feature: "pickupDropoff" },
  { id: "courtesy", path: "/services/courtesy-cars", title: "Courtesy Vehicle Options | Rapid Auto Glass", description: "Ask about courtesy-vehicle availability for an auto-glass appointment and review the approved requirements.", pageType: "service", indexable: true, feature: "courtesyVehicles" },
  { id: "fleet", path: "/services/fleet-commercial", title: "Fleet & Commercial Vehicle Glass | Rapid", description: "Discuss vehicle classes, scheduling, authorization and glass service for an approved fleet or commercial vehicle.", pageType: "service", indexable: true, feature: "fleetCommercial" },
  { id: "warranty", path: "/warranty", title: "Auto Glass Warranty | Rapid Auto Glass", description: "Review Rapid Auto Glass warranty scope, exclusions, time limits, remedies and inspection steps.", pageType: "policy", indexable: true, feature: "warranty" },
] as const satisfies ReadonlyArray<Omit<RouteRecord, "reviewedOn">>;

export const routeRegistry: ReadonlyArray<RouteRecord> = routes.map((route) => ({ ...route, reviewedOn }));
export const publicRoutes = routeRegistry.filter((route) => !route.feature);
export const sitemapRoutes = publicRoutes.filter((route) => route.indexable);

export function getRoute(path: string): RouteRecord | undefined {
  return routeRegistry.find((route) => route.path === path);
}

export function isKnownPublicRoute(path: string): boolean {
  return publicRoutes.some((route) => route.path === path);
}
