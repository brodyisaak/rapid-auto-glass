import type { Metadata } from "next";
import { Breadcrumb } from "@/components/content/breadcrumb";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { JsonLd } from "@/components/seo/json-ld";
import { business } from "@/config/business";
import { getRoute } from "@/config/routes";
import { pageGraph } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: "Request an Auto Glass Appointment | Rapid",
  description: "Tell Rapid what was damaged and share your preferred timing. The team will confirm the service, part availability and appointment.",
  alternates: { canonical: "/book" },
};

export default async function BookPage({ searchParams }: { searchParams: Promise<{ service?: string; insurance?: string }> }) {
  const query = await searchParams;
  const route = getRoute("/book")!;
  const breadcrumbs = [{ name: "Home", path: "/" }, { name: "Request an appointment", path: "/book" }];
  return (
    <>
      <JsonLd data={pageGraph(route, breadcrumbs)} />
      <Breadcrumb items={breadcrumbs} />
      <section className="booking-hero">
        <div className="shell booking-hero-grid">
          <div><p className="eyebrow">Four short steps</p><h1>Request an auto-glass appointment</h1><p className="lede">Start with the damage and vehicle. A person checks the correct service, part and availability before anything is booked.</p></div>
          <aside><strong>This is a request, not a reservation.</strong><p>Do not travel to the shop or plan around a date until the team confirms it with you.</p><a href={business.phone.href}>Prefer to call? {business.phone.display}</a></aside>
        </div>
      </section>
      <div className="shell booking-shell">
        <AppointmentForm initialService={query.service} initialInsurance={query.insurance} />
      </div>
    </>
  );
}
