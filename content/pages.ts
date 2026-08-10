export interface ContentLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ContentSection {
  heading: string;
  intro?: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: Array<{ title: string; text: string }>;
  links?: ContentLink[];
  tone?: "default" | "info" | "warning";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageContent {
  eyebrow?: string;
  h1: string;
  intro: string;
  sections: ContentSection[];
  faq?: FaqItem[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

const requestCta = { label: "Request an appointment", href: "/book" };

export const pageContent: Record<string, PageContent> = {
  services: {
    eyebrow: "Start with the damaged glass",
    h1: "Choose the glass or service you need",
    intro: "You do not need to know the trade name for every piece of vehicle glass. Choose the closest description, or tell us where the damage appears and let the team identify it.",
    sections: [
      {
        heading: "What helps identify the part",
        paragraphs: ["Start with the year, make, model and where the glass sits. A wider photo can help distinguish a door window from a fixed vent or quarter panel. Keep plates, documents and readable VINs out of general photos."],
        links: [{ label: "See the windshield identification guide", href: "/resources/identify-the-right-windshield" }],
      },
      {
        heading: "Not sure whether to repair or replace?",
        paragraphs: ["A photo can help with triage, but it cannot confirm depth, contamination, edge distance or every safety factor. The glass itself must be assessed."],
        links: [{ label: "Learn what the assessment checks", href: "/resources/repair-or-replace-windshield" }],
      },
    ],
    faq: [
      { question: "What if I do not know the glass name?", answer: "Describe where it sits on the vehicle and select “not sure” in the request form. The team can ask for the details needed to identify it." },
      { question: "What vehicle details help identify the part?", answer: "Year, make, model, body style or door count, affected opening and visible features are the best place to start." },
    ],
    primaryCta: { label: "Tell us what was damaged", href: "/book" },
  },
  "windshield-replacement": {
    eyebrow: "Front glass",
    h1: "Windshield replacement matched to your vehicle",
    intro: "The correct windshield is more than a year, make and model. Cameras, sensors, heating, acoustic layers, mirror mounts, tint and display features can change the part and the work required.",
    sections: [
      {
        heading: "When replacement may be the next step",
        paragraphs: ["Damage that is too large, deep, contaminated, cracked, located where a safe repair is not permitted, or combined with other glass damage may require replacement. An in-person assessment—not a web photo alone—determines the path."],
      },
      {
        heading: "Before the glass is ordered",
        paragraphs: ["Start with the year, make, model and damaged glass. The team may request the VIN and clear photos of the windshield, mirror or camera area, sensor housings, manufacturer markings or other features."],
        links: [{ label: "Identify the details that affect a windshield", href: "/resources/identify-the-right-windshield" }],
      },
      {
        heading: "Glass options and insurance",
        paragraphs: ["If more than one glass option is available, ask what each term means for the specific part and policy. OEM, dealer, OEM-equivalent and aftermarket are not shorthand for good or bad. Coverage, deductible and authorization depend on the policy and loss."],
        links: [{ label: "Choose the right insurance path", href: "/insurance" }],
      },
      {
        heading: "Cameras and safe-drive-away instructions",
        paragraphs: ["A camera or sensor near the windshield can make calibration part of the replacement plan. The requirement comes from the vehicle and manufacturer procedure. After installation, follow the service-specific safe-drive-away and aftercare instructions—not a generic time found online."],
        links: [{ label: "Why windshield replacement can affect ADAS", href: "/resources/adas-after-windshield-replacement" }],
        tone: "info",
      },
    ],
    faq: [
      { question: "Do you need my VIN?", answer: "The team may request it when year, make and model do not identify one exact windshield. Share it only through an approved private channel." },
      { question: "How long does replacement take?", answer: "The glass, vehicle features, adhesive system, calibration, working conditions and claim authorization can all affect timing. The estimate comes after those requirements are confirmed." },
      { question: "When can I drive?", answer: "Follow the safe-drive-away instruction given for that installation. The approved adhesive process and conditions determine it." },
    ],
    primaryCta: { label: "Request a windshield appointment", href: "/book?service=windshield-replacement" },
  },
  "windshield-chip-repair": {
    eyebrow: "Small impact damage",
    h1: "Have that windshield chip assessed early",
    intro: "A repair can sometimes stabilize suitable damage, but it will not always make the mark disappear. Repairability depends on more than size.",
    sections: [
      {
        heading: "Until it is assessed",
        paragraphs: ["Avoid pressing the area, sudden temperature changes and DIY products that can contaminate the break. A clear photo can help with triage, but the final decision requires the glass itself."],
      },
      {
        heading: "What the assessment considers",
        bullets: ["damage type, dimensions and depth", "distance from edges and other damage", "the driver's critical viewing area", "contamination, moisture and earlier repairs", "current safety and program requirements"],
      },
      {
        heading: "ICBC general criteria",
        paragraphs: ["ICBC publishes general repair criteria for covered losses, including size and crack restrictions. Those criteria are not a customer self-approval test; the facility still determines whether the specific damage can be repaired safely."],
        links: [{ label: "Understand the ICBC glass-claim path", href: "/icbc-glass-claims" }],
        tone: "info",
      },
      {
        heading: "What to expect after repair",
        paragraphs: ["The repaired area normally remains visible to some degree. The objective is to stabilize suitable damage, not cosmetically erase it. Ask for the applicable written terms before authorizing work."],
      },
    ],
    faq: [
      { question: "Can a crack be repaired?", answer: "A crack changes the assessment. Its length, depth, location and surrounding damage must be inspected; do not assume a repair from a photo." },
      { question: "Will the mark disappear?", answer: "Not necessarily. Suitable repairs aim to stabilize the area, and some visible evidence usually remains." },
      { question: "Is there an ICBC deductible?", answer: "An eligible covered repair generally has no deductible. ICBC still controls coverage and eligibility for the specific loss." },
    ],
    primaryCta: { label: "Request a chip assessment", href: "/book?service=windshield-chip-repair" },
  },
  "door-side-glass": {
    eyebrow: "Moveable side windows",
    h1: "Door and side glass replacement",
    intro: "Whether the glass was struck, broken during a theft, or stopped moving inside the door, start by keeping people away from sharp fragments.",
    sections: [
      { heading: "Start safely", paragraphs: ["Do not reach into the door, seat rail or weather stripping with bare hands. If more than the glass was damaged, the insurance or reporting path may be different."], links: [{ label: "What to do after a vehicle break-in", href: "/resources/what-to-do-after-car-break-in" }] },
      { heading: "Identify the glass and related fault", paragraphs: ["Vehicle details and a photo of the affected opening help identify the correct glass. The regulator, track, switches, weather seals, trim and other parts may also need checking. Broken glass and a mechanical window fault are not always the same repair."] },
      { heading: "Before drop-off", paragraphs: ["Remove valuables and mention damaged trim, changed door operation, water exposure or other vehicle damage. Ask what cleanup and operational checks are included in the confirmed scope."] },
    ],
    faq: [
      { question: "Can I drive with a broken window?", answer: "The website cannot decide whether a vehicle is safe to drive. Keep away from fragments and ask the shop or an appropriate roadside service about moving it." },
      { question: "Is cleanup included?", answer: "Ask for the cleanup scope in the confirmed work. Fragments can remain in inaccessible vehicle cavities even after careful cleanup." },
    ],
    primaryCta: { label: "Request side-glass service", href: "/book?service=door-side-glass" },
  },
  "rear-back-glass": {
    eyebrow: "Rear vehicle glass",
    h1: "Rear and back glass replacement",
    intro: "Rear glass can include a defroster, antenna, tint, trim and vehicle-specific electrical connections. Those details help identify the right part and related work.",
    sections: [
      { heading: "What to share", paragraphs: ["Send the year, make, model, a photo of the opening and any features you can see. Mention changed liftgate or trunk operation, water exposure and other collision or break-in damage."] },
      { heading: "Keep clear of fragments", paragraphs: ["Keep people and belongings away from fragments in seats, cargo areas, seals and trim. Do not use the website as a decision that the vehicle is safe to drive."] },
      { heading: "Confirm the complete scope", paragraphs: ["The approved estimate should identify the part, related electrical connections, cleanup scope, insurance path and applicable written terms."] },
    ],
    faq: [
      { question: "Is the defroster part of the glass?", answer: "It can be integrated with the rear glass. Tell the team about defroster and antenna features so the exact part and connection checks can be confirmed." },
      { question: "Can the vehicle be secured while waiting?", answer: "Ask the team about the safest next step for the specific opening and location. Avoid a temporary cover that blocks visibility or can detach in traffic." },
    ],
    primaryCta: { label: "Request back-glass service", href: "/book?service=rear-back-glass" },
  },
  "vent-quarter-glass": {
    eyebrow: "Small side panels",
    h1: "Vent and quarter glass replacement",
    intro: "The small pane near a front or rear door may be called vent glass, quarter glass or another model-specific name. You do not need to diagnose it yourself.",
    sections: [
      { heading: "A wider photo helps", paragraphs: ["A clear photo showing the whole side of the vehicle is often the easiest way to identify the panel. It may be fixed into the body or connected to trim and a moveable assembly."] },
      { heading: "Part and trim requirements vary", paragraphs: ["The exact panel and related moulding or assembly need to be confirmed before scheduling. Share year, make, model and body style or door count when known."] },
    ],
    faq: [
      { question: "Is it vent or quarter glass?", answer: "The name can vary by position and vehicle. Select “not sure” and share a wider photo of the affected side." },
      { question: "Can trim be reused?", answer: "That depends on the vehicle, condition and part design. The scope should be confirmed after inspection and part identification." },
    ],
    primaryCta: { label: "Send your vehicle details", href: "/book?service=vent-quarter-glass" },
  },
  icbc: {
    eyebrow: "Current guidance for BC drivers",
    h1: "A clearer path through an ICBC glass claim",
    intro: "When damage is limited to one piece of vehicle glass and there is no other vehicle damage, ICBC says customers with applicable coverage can usually go directly to an approved Glass Repair Program facility.",
    sections: [
      {
        heading: "The usual glass-only path",
        steps: [
          { title: "Confirm the damage is glass-only", text: "More than one damaged piece, collision or body damage, or theft loss beyond glass can change how the claim is reported." },
          { title: "Gather the requested details", text: "The facility will confirm which customer, vehicle and policy information is needed before the appointment." },
          { title: "The facility starts the eligible claim", text: "It documents the loss, checks coverage or authorization, and assesses the glass." },
          { title: "Repair or replacement is determined", text: "The glass and current program requirements determine the appropriate path." },
          { title: "Review the required documents", text: "Any calibration, heavy-vehicle or special authorization follows the applicable program process." },
        ],
      },
      {
        heading: "Repair, replacement and deductible",
        paragraphs: ["An eligible covered repair generally has no deductible. Replacement may involve the deductible selected on the policy, applicable taxes or other customer responsibility. The website cannot confirm coverage."],
        tone: "info",
      },
      {
        heading: "When the path may be different",
        bullets: ["more than one glass piece or another vehicle area is damaged", "the loss includes collision, theft or vandalism damage beyond glass", "the vehicle is a one-ton pickup, motorhome, heavy or specialty vehicle", "there is older or pre-existing damage", "calibration or another operation needs authorization", "coverage cannot be confirmed"],
      },
      {
        heading: "Check the controlling source",
        intro: "Reviewed by the project content team on August 9, 2026. ICBC—not this website—controls coverage and authorization.",
        links: [
          { label: "ICBC glass and windshield claims", href: "https://www.icbc.com/claims/repair-replace/glass-windshield-claims", external: true },
          { label: "ICBC single-piece glass damage guidance", href: "https://www.icbc.com/claims/report-view/single-piece-glass-damage-please-call", external: true },
        ],
      },
    ],
    faq: [
      { question: "Do I call ICBC first?", answer: "For applicable coverage and damage limited to one glass piece with no other damage, ICBC directs customers to an approved facility. Other loss circumstances can require another path." },
      { question: "What if more than one piece is broken?", answer: "The simple one-piece route may not apply. Follow ICBC reporting guidance or ask the facility before assuming the claim path." },
    ],
    primaryCta: { label: "Request an ICBC glass appointment", href: "/book?insurance=icbc" },
  },
  insurance: {
    eyebrow: "Coverage and direct-pay options",
    h1: "Start with the right glass-claim path",
    intro: "Insurance can change what must happen before parts are ordered or work begins. Coverage, deductible and authorization depend on the policy and loss.",
    sections: [
      { heading: "ICBC", paragraphs: ["For one-piece glass damage with no other vehicle damage and applicable coverage, begin with the current ICBC path. Multiple pieces, other vehicle damage, heavy or specialty vehicles and calibration authorization can require different handling."], links: [{ label: "Read the ICBC glass-claim guide", href: "/icbc-glass-claims" }] },
      { heading: "Private insurance", paragraphs: ["Some insurers require the customer to report the loss or obtain a claim number before a shop can proceed. Contact the insurer named on the policy if you are unsure. Do not send a full licence, policy document or payment record through a general form."] },
      { heading: "Paying without a claim", paragraphs: ["You can request a direct-pay estimate. Ask for part options, taxes and related work to be described clearly enough to compare the scope—not just a single number."] },
    ],
    faq: [
      { question: "Do you bill my insurer?", answer: "The supported private-insurer list and workflow still need direct confirmation. Ask the team or contact the insurer before authorizing work." },
      { question: "Will I pay a deductible?", answer: "It depends on the policy, loss and approved work. An eligible ICBC repair generally has no deductible; replacement may involve the selected deductible." },
    ],
    primaryCta: { label: "Tell us about the damage", href: "/book" },
  },
  "service-areas": {
    eyebrow: "Visit the Coquitlam shop",
    h1: "One Coquitlam shop, clearly defined service options",
    intro: "Rapid Auto Glass operates from Unit 1, 910 Tupper Ave in Coquitlam. Customers may travel to the shop from across the region, but Rapid does not claim a storefront in every city.",
    sections: [
      { heading: "Shop service is the confirmed path", paragraphs: ["Request the service you need and the team will confirm the vehicle, part and appointment before you travel. Pickup, drop-off and mobile work are not available through this website; ask staff directly before planning around another arrangement."], tone: "info" },
      { heading: "Plan the visit", paragraphs: ["Use the directions link for routing. Entrance, parking, walk-in and accessibility details still need confirmation, so call if you need help planning arrival."], links: [{ label: "See the Coquitlam shop details", href: "/service-areas/coquitlam" }] },
    ],
    faq: [
      { question: "Do you have another location?", answer: "The current evidence supports one customer-facing shop in Coquitlam. This site does not claim another storefront." },
      { question: "Do you serve my city?", answer: "You may request an appointment at the Coquitlam shop. Do not plan around pickup or mobile work until staff confirms it directly." },
    ],
    primaryCta: { label: "Get directions", href: "https://www.google.com/maps/search/?api=1&query=Unit%201%2C%20910%20Tupper%20Ave%2C%20Coquitlam%2C%20BC%20V3K%201A5" },
    secondaryCta: requestCta,
  },
  coquitlam: {
    eyebrow: "Rapid Auto Glass in Coquitlam",
    h1: "Auto glass service at our Coquitlam shop",
    intro: "The customer-facing shop is at Unit 1, 910 Tupper Ave, Coquitlam, BC V3K 1A5. Use the directions link for the current route and call if you need help finding the unit.",
    sections: [
      { heading: "Approved core service paths", bullets: ["windshield replacement", "windshield chip assessment and repair", "door and side glass", "rear and back glass", "vent and quarter glass"] },
      { heading: "Before you arrive", bullets: ["bring the vehicle and contact or policy details requested in your confirmation", "remove valuables and disclose dashcams, tags or accessories near the glass", "follow the arrival and key-handoff instructions in the confirmed appointment", "do not assume walk-in timing or transport options unless staff confirms them"] },
      { heading: "Insurance guidance", paragraphs: ["If the loss is limited to one piece of glass with no other vehicle damage, review the current ICBC path. ICBC controls coverage and authorization."], links: [{ label: "Understand an ICBC glass claim", href: "/icbc-glass-claims" }] },
    ],
    primaryCta: requestCta,
  },
  about: {
    eyebrow: "A clearer service experience",
    h1: "A local shop built around clear expectations",
    intro: "Rapid Auto Glass serves drivers from a physical shop in Coquitlam. The work begins with identifying the damaged glass and vehicle features, then confirming the service and appointment.",
    sections: [
      { heading: "What should be clear before work begins", bullets: ["which glass and important vehicle features were identified", "which material or part options are available", "how insurance authorization or direct payment applies", "whether a calibration question needs to be resolved", "what will be documented at handoff"] },
      { heading: "Ask for the evidence that matters", paragraphs: ["This site does not publish a founding year, staff biography or technician credential. Ask the team directly if current background or qualification information matters to your decision."], tone: "info" },
      { heading: "Choose a shop by its process", paragraphs: ["Ask how the vehicle is inspected and protected, which adhesive and safe-drive-away instructions apply, who handles any required calibration, and what written terms govern the work."], links: [{ label: "Questions worth asking any auto-glass shop", href: "/resources/choosing-auto-glass-shop" }] },
    ],
    primaryCta: { label: "Explore services", href: "/services" },
    secondaryCta: requestCta,
  },
  reviews: {
    eyebrow: "Feedback and concerns",
    h1: "Feedback helps customers know what to expect",
    intro: "Customer feedback is most useful when it remains connected to its source, date and context. This site does not hard-code a changing star total or review count.",
    sections: [
      { heading: "How feedback should be handled", bullets: ["request feedback neutrally without incentives or review gating", "keep exact excerpts connected to permission, platform and date", "move vehicle, claim and contact details to a private channel", "respond to workmanship or safety concerns through a documented escalation path"] },
      { heading: "Raise a service concern privately", paragraphs: ["Email the shop so the team can review the service privately. Do not include a claim number, VIN, licence, payment information or other personal information in a public review."], links: [{ label: "Contact the shop", href: "/contact" }] },
      { heading: "Use a private route for service concerns", paragraphs: ["Review-profile links are not listed on this site. For feedback or a service concern, use the contact route so the team can identify the correct job without exposing private details."] },
    ],
    primaryCta: { label: "Raise a service concern", href: "/contact" },
  },
  faq: {
    eyebrow: "Plain answers, careful caveats",
    h1: "Questions before your auto-glass appointment",
    intro: "These answers help you prepare. Vehicle condition, policy, part availability and inspection can still change the next step.",
    sections: [],
    faq: [
      { question: "What vehicle information should I send?", answer: "Start with year, make, model, body style or door count when relevant, affected glass and a short description. The team may later request private VIN or feature photos." },
      { question: "Is an online request a confirmed appointment?", answer: "No. A person must confirm the service or part, availability, date and time." },
      { question: "Can a photo confirm whether my windshield can be repaired?", answer: "A photo can help triage but cannot replace inspection. Depth, contamination, edge distance, previous damage and safety requirements may not be clear." },
      { question: "Will a windshield repair become invisible?", answer: "Not necessarily. Suitable repairs aim to stabilize the area; some visible evidence usually remains." },
      { question: "Do I have to call ICBC first?", answer: "For applicable coverage and one-piece glass damage with no other vehicle damage, ICBC directs customers to an approved facility. Other circumstances can require another path." },
      { question: "Will I pay a deductible?", answer: "An eligible covered ICBC repair generally has no deductible; replacement may involve the selected deductible. Coverage is confirmed through the claim process." },
      { question: "Can I choose OEM glass?", answer: "Ask what parts are available and what the policy authorizes. Precise terms matter; do not assume one option is automatically covered." },
      { question: "Does replacement require calibration?", answer: "Some camera-equipped vehicles require a manufacturer calibration procedure. The vehicle configuration and procedure determine the answer." },
      { question: "How long will service take and when can I drive?", answer: "Timing depends on the part, vehicle, work, calibration, conditions and authorization. Follow the estimate and safe-drive-away instruction for the confirmed service." },
      { question: "What does the warranty cover?", answer: "Ask for the applicable written terms before authorizing work. This site does not publish a specific warranty duration, scope or remedy." },
    ],
    primaryCta: { label: "Ask about your vehicle", href: "/book" },
  },
  gallery: {
    eyebrow: "Evidence, not decoration",
    h1: "Inside the shop and service process",
    intro: "A useful gallery should prove what happens at the current Coquitlam shop. Image modules remain omitted until current originals pass rights, privacy and service-scope review.",
    sections: [
      { heading: "What the evidence set will document", bullets: ["finding the customer entrance and shop", "pre-inspection and vehicle protection", "safe removal and opening preparation", "glass installation and vehicle-specific checks", "cleanup, aftercare and customer handoff"] },
      { heading: "Publication standard", paragraphs: ["No photo will expose a plate, VIN, key, customer document, screen data or unconsented person. Old equipment and unapproved services will not be presented as current work."], tone: "info" },
      { heading: "Why there are no stock photos", paragraphs: ["Generic mechanics do not prove how Rapid works. The site intentionally waits for rights-cleared, current facility and process photography instead of manufacturing trust with stock or synthetic images."] },
    ],
    primaryCta: requestCta,
  },
  resources: {
    eyebrow: "Reviewed, practical guidance",
    h1: "Practical guides for damaged vehicle glass",
    intro: "Short answers often omit the condition that changes the decision. These guides explain what generally matters, what requires inspection and what a shop still needs to confirm.",
    sections: [
      { heading: "Repair or replace a damaged windshield?", paragraphs: ["The factors beyond a simple coin-size test."], links: [{ label: "Read the repair-or-replace guide", href: "/resources/repair-or-replace-windshield" }] },
      { heading: "After a vehicle break-in", paragraphs: ["Safety, documentation, personal information and arranging glass service."], links: [{ label: "Read the break-in guide", href: "/resources/what-to-do-after-car-break-in" }] },
      { heading: "Identify the right windshield", paragraphs: ["Cameras, sensors, heating, markings and vehicle details that affect the part."], links: [{ label: "Read the part-identification guide", href: "/resources/identify-the-right-windshield" }] },
      { heading: "Choose an auto-glass shop", paragraphs: ["A practical checklist for scope, calibration, documentation and written terms."], links: [{ label: "Read the shop-comparison guide", href: "/resources/choosing-auto-glass-shop" }] },
      { heading: "ADAS after windshield replacement", paragraphs: ["Why a camera can depend on the glass and manufacturer procedure."], links: [{ label: "Read the ADAS guide", href: "/resources/adas-after-windshield-replacement" }] },
    ],
    primaryCta: requestCta,
  },
  "repair-or-replace": {
    eyebrow: "Windshield damage guide",
    h1: "Can this windshield damage be repaired?",
    intro: "The honest answer often requires seeing the glass. Size matters, but so do break type, depth, location, contamination, distance from edges and other damage.",
    sections: [
      { heading: "Protect the damage first", paragraphs: ["Avoid pressing the area or applying DIY resin. Limit sudden temperature changes and arrange an assessment. If visibility or structural safety may be affected, do not use website advice as permission to drive."], tone: "warning" },
      { heading: "What the facility checks", bullets: ["type: pit, bull's-eye, star, combination break or crack", "depth and whether more than the outer layer is involved", "edges, the driver's critical view and camera-related areas", "dirt, moisture, previous repairs and multiple impacts", "current program, safety and vehicle requirements"] },
      { heading: "ICBC's general criteria", paragraphs: ["ICBC describes qualifying damage as smaller than a loonie, without a long crack or disqualifying pre-existing damage, with limits on residual damage in the driver's view. This is a general framework, not a promise that every smaller chip can be repaired."], links: [{ label: "Check ICBC's current guidance", href: "https://www.icbc.com/claims/repair-replace/glass-windshield-claims", external: true }] },
      { heading: "If it can be repaired", paragraphs: ["Expect the area to remain visible. The goal is to stabilize suitable damage. Ask what written repair or spread policy applies before work begins."] },
      { heading: "If it needs replacement", paragraphs: ["The next questions are the correct windshield configuration, insurance authorization, calibration requirement, installation process and written terms."], links: [{ label: "Windshield replacement details", href: "/services/windshield-replacement" }] },
    ],
    primaryCta: { label: "Request an assessment", href: "/book?service=windshield-chip-repair" },
  },
  "break-in": {
    eyebrow: "Broken side or rear glass",
    h1: "After a vehicle break-in: what to do next",
    intro: "Put personal safety first, preserve what may be needed for a report, and protect personal information before arranging the right glass service.",
    sections: [
      { heading: "1. Put personal safety first", paragraphs: ["Move away from traffic and sharp glass. If the event is in progress or anyone is in danger, contact emergency services. Follow current local police guidance for reporting."], tone: "warning" },
      { heading: "2. Preserve and document", paragraphs: ["Do not disturb items if police or an insurer asks you to preserve the scene. When safe and permitted, photograph the affected glass, door or body, interior and missing or damaged items."] },
      { heading: "3. Protect accounts and property", paragraphs: ["If keys, ID, mail, devices, garage controls, work records or cards were taken, secure the related account or property. A broken window can create a privacy incident beyond the glass."] },
      { heading: "4. Check the claim path", paragraphs: ["Theft or damage beyond one piece of glass may not follow ICBC's simple glass-only process. Ask what report or authorization is required before cleanup or repair changes potential evidence."], links: [{ label: "Review insurance paths", href: "/insurance" }] },
      { heading: "5. Avoid unsafe temporary fixes", paragraphs: ["Do not leave loose plastic or tape where it blocks visibility, interferes with controls, harms the finish or can detach in traffic. Ask whether and how the vehicle should be moved."] },
      { heading: "6. Identify the glass", paragraphs: ["Send vehicle details and a wider photo showing the affected opening. Mention damaged trim, changed door operation, water exposure and electrical features."] },
    ],
    primaryCta: { label: "Request broken-glass service", href: "/book?service=door-side-glass" },
  },
  "identify-windshield": {
    eyebrow: "Part identification guide",
    h1: "The details that help identify your windshield",
    intro: "Two vehicles with the same year, make and model can use different windshields. Trim, build date and installed equipment can change the part.",
    sections: [
      { heading: "Useful details", bullets: ["body style, door count and trim when known", "a forward-facing camera housing near the mirror", "rain or light sensor pads and mirror mounting", "heating around wipers or embedded wires", "acoustic or manufacturer markings in a lower corner", "shade band, tint, antenna or heads-up display", "wide exterior and clear interior photos around the mirror area"] },
      { heading: "Share a VIN privately", paragraphs: ["A full 17-character VIN can narrow the options, but it should be shared only through an approved private field or directly with staff. Do not post a readable VIN publicly."], tone: "info" },
      { heading: "The team makes the final match", paragraphs: ["A photo or decoded VIN can narrow options, but equipment changes, previous replacements or build variations may still require visual confirmation."] },
    ],
    primaryCta: { label: "Send vehicle details", href: "/book" },
  },
  "choosing-shop": {
    eyebrow: "Comparison checklist",
    h1: "Questions worth asking an auto-glass shop",
    intro: "The lowest number on a quote may not describe the same work. Ask each shop to explain enough detail to compare the scope.",
    sections: [
      { heading: "1. Which glass and related parts are included?", paragraphs: ["Ask for precise terminology and whether mouldings, clips, sensors or other items are extra."] },
      { heading: "2. How is the vehicle inspected and protected?", paragraphs: ["Ask about existing-damage records, interior or body protection and cleanup."] },
      { heading: "3. Which adhesive process and instruction apply?", paragraphs: ["A responsible safe-drive-away answer depends on the actual system and conditions."] },
      { heading: "4. Does this vehicle require ADAS calibration?", paragraphs: ["Ask how the requirement is determined, who performs it and what documentation you receive."] },
      { heading: "5. How is insurance authorization handled?", paragraphs: ["Know what the insurer covers, the deductible or taxes and any customer-approved difference before work begins."] },
      { heading: "6. What are the written terms?", paragraphs: ["Compare duration, exclusions, remedy, calibration responsibility and the concern process—not just a promotional label."] },
      { heading: "7. What will I receive at handoff?", paragraphs: ["Ask for the completed scope, aftercare, calibration status and contact for a concern."] },
    ],
    primaryCta: { label: "Ask Rapid about your vehicle", href: "/book" },
  },
  "adas-guide": {
    eyebrow: "Driver-assistance systems",
    h1: "Why windshield replacement can affect ADAS cameras",
    intro: "Driver-assistance systems can use a camera mounted to or looking through the windshield. Changing the glass or camera position can lead the manufacturer procedure to require calibration.",
    sections: [
      { heading: "The requirement is vehicle-specific", paragraphs: ["Not every windshield has a camera and not every procedure is the same. The correct decision comes from identifying the vehicle and equipment, then consulting the applicable procedure. No dashboard warning is not proof calibration is unnecessary."] },
      { heading: "Static and dynamic concepts", paragraphs: ["A static procedure uses specified targets and shop conditions. A dynamic procedure uses a controlled drive under required road, speed and environmental conditions. Some vehicles use both. These concepts do not claim Rapid supports every vehicle or procedure."] },
      { heading: "Ask for a clear record", paragraphs: ["Before service, ask who performs any required calibration and how authorization is handled. At handoff, ask for the status, relevant report and any limitation or follow-up instruction."], tone: "info" },
      { heading: "Driver responsibility remains", paragraphs: ["Calibration does not make driver-assistance features autonomous. The driver remains responsible for operating the vehicle."] },
    ],
    primaryCta: { label: "Ask about my vehicle's requirements", href: "/book?service=windshield-replacement" },
  },
  contact: {
    eyebrow: "Phone, email and directions",
    h1: "Contact the Coquitlam shop",
    intro: "Call for help identifying a glass panel, explaining unusual damage or choosing the right claim path. Use email for non-urgent general questions.",
    sections: [
      { heading: "Visit", paragraphs: ["Rapid Auto Glass\nUnit 1, 910 Tupper Ave\nCoquitlam, BC V3K 1A5"], links: [{ label: "Open directions", href: "https://www.google.com/maps/search/?api=1&query=Unit%201%2C%20910%20Tupper%20Ave%2C%20Coquitlam%2C%20BC%20V3K%201A5", external: true }] },
      { heading: "Call or email", paragraphs: ["Call 604-540-4527 or email info@rapidautoglass.com. Call before visiting to confirm current availability."], links: [{ label: "Call 604-540-4527", href: "tel:+16045404527" }, { label: "Email the shop", href: "mailto:info@rapidautoglass.com" }] },
      { heading: "Protect sensitive information", paragraphs: ["Do not send a full identity document, licence, policy file or payment record through general email. Staff should provide an approved private method if a document is actually needed."], tone: "info" },
      { heading: "Immediate danger", paragraphs: ["If broken glass or vehicle damage creates immediate danger, move away from traffic and contact the appropriate emergency or roadside service. This website cannot assess whether a vehicle is safe to drive."], tone: "warning" },
    ],
    primaryCta: requestCta,
    secondaryCta: { label: "Call 604-540-4527", href: "tel:+16045404527" },
  },
  privacy: {
    eyebrow: "Website and appointment information",
    h1: "Privacy policy",
    intro: privacyConfig.state === "approved"
      ? "This website collects only the information needed to respond to enquiries, protect the request path and route an appointment request."
      : "Development preview: this implementation is designed to minimize appointment-request data and is not approved for production collection.",
    sections: [
      { heading: "Information used for a request", bullets: ["name and chosen reply details", "basic vehicle and damaged-glass information", "insurance path as a controlled category", "preferred timing and optional notes", "technical anti-abuse and delivery status data"] },
      { heading: "Information this form does not request", bullets: ["payment cards", "driver's licence scans", "full insurance or policy documents", "uploaded photos or files", "a VIN or claim number in the launch form"] },
      { heading: "Purpose and access", paragraphs: ["Request data is used to identify and respond to the service enquiry, protect the form from abuse and deliver it to the configured business sink. Access must be limited to staff who need it for those tasks."] },
      { heading: "Analytics", paragraphs: ["Analytics is disabled unless a measurement ID and consent model are configured. The typed event layer rejects contact, vehicle free text, claims, notes, dates, filenames and submission references."] },
      { heading: "Retention and providers", paragraphs: [privacyConfig.retentionSummary, privacyConfig.providerSummary], tone: privacyConfig.state === "approved" ? "info" : "warning" },
      { heading: "Privacy questions", paragraphs: ["Use the privacy contact to ask about access, correction or deletion, and avoid including unnecessary sensitive information."], links: [{ label: `Email ${privacyConfig.contactEmail}`, href: `mailto:${privacyConfig.contactEmail}` }] },
    ],
    primaryCta: { label: "Contact the shop", href: "/contact" },
  },
  accessibility: {
    eyebrow: "WCAG 2.2 AA target",
    h1: "Accessibility at Rapid Auto Glass",
    intro: "Rapid Auto Glass aims to make website and appointment information usable by people with diverse abilities and technologies. This is a target and ongoing practice, not a claim of perfection.",
    sections: [
      { heading: "How this site is designed", bullets: ["semantic landmarks and logical headings", "keyboard-operable navigation and form controls", "persistent labels, clear errors and visible focus", "high-contrast text and information that is not colour-only", "reduced-motion and forced-colour support", "phone and address alternatives to third-party maps"] },
      { heading: "Report a barrier", paragraphs: ["If a page, form or document creates a barrier—or you need the information another way—call or email the shop. Tell us the page or task, the barrier and a preferred way to respond. Do not include medical information unless it is necessary for the accommodation."], links: [{ label: "Call 604-540-4527", href: "tel:+16045404527" }, { label: "Email info@rapidautoglass.com", href: "mailto:info@rapidautoglass.com" }] },
      { heading: "Third-party limitations", paragraphs: ["External maps and insurer pages may have their own accessibility practices. The core address, phone and appointment path remain available without using a map."] },
    ],
    primaryCta: { label: "Contact us about a barrier", href: "/contact" },
  },
};

export const homeContent: PageContent = {
  eyebrow: "Auto glass service in Coquitlam",
  h1: "Clear help for damaged vehicle glass",
  intro: "From a small windshield chip to broken side, rear or windshield glass, start with the damage you can see. Rapid Auto Glass will help identify the right service and confirm the next step.",
  sections: [
    {
      heading: "What happens after you contact us",
      steps: [
        { title: "Tell us about the vehicle and damage", text: "Start with basic vehicle information, affected glass, insurance path and contact preference." },
        { title: "We identify the service and part details", text: "The team may ask privately for a VIN, photo or details about cameras, sensors, heating or other features." },
        { title: "We confirm the appointment", text: "A person checks the part and schedule before a requested date becomes an appointment." },
        { title: "You receive service-specific instructions", text: "The team explains what to bring and any aftercare or safe-drive-away instruction that applies." },
      ],
    },
    {
      heading: "ICBC glass claims",
      paragraphs: ["If the loss involves one piece of vehicle glass and no other vehicle damage, ICBC says an approved facility can usually begin the glass-claim process. Coverage, repair eligibility, deductible and authorization still depend on the policy and loss."],
      links: [{ label: "Understand the ICBC glass-claim path", href: "/icbc-glass-claims" }],
      tone: "info",
    },
    {
      heading: "Choose by evidence",
      paragraphs: ["Ask what glass is being used, how vehicle features are checked, whether calibration is required, what written terms apply and what will be documented at handoff."],
      links: [{ label: "About Rapid", href: "/about" }, { label: "How to choose a shop", href: "/resources/choosing-auto-glass-shop" }],
    },
  ],
  faq: [
    { question: "Can every windshield chip be repaired?", answer: "No. Size, type, depth, location, contamination, other damage and safety requirements all matter. A small-looking mark is not an automatic repair." },
    { question: "Can you help with an ICBC claim?", answer: "This site explains the usual one-piece glass-only path. ICBC controls coverage and authorization; confirm the current claim process for the specific loss before service." },
    { question: "Does a windshield camera need calibration?", answer: "It depends on the vehicle, equipment and manufacturer procedure. The requirement must be checked for the specific vehicle." },
    { question: "Is my appointment confirmed online?", answer: "Not yet. The form is a request. A person confirms the service, part, availability and time with you." },
  ],
  primaryCta: requestCta,
  secondaryCta: { label: "Call 604-540-4527", href: "tel:+16045404527" },
};
import { privacyConfig } from "@/config/privacy";
