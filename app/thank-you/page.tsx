import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { business } from "@/config/business";

export const metadata: Metadata = {
  title: "Request received | Rapid Auto Glass",
  description: "Receipt page for a Rapid Auto Glass appointment request.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/thank-you" },
};

export default async function ThankYouPage() {
  const receipt = (await cookies()).get("rapid_submission_receipt")?.value;
  return (
    <section className="thank-you shell">
      {receipt ? (
        <>
          <p className="eyebrow">Request received</p>
          <h1>Your request has been received.</h1>
          <p className="lede">Thank you. This confirms receipt, not an appointment. The service, part, availability, date, time and insurance details still need human confirmation.</p>
          <div className="reference-card"><span>Reference</span><strong>{receipt}</strong><p>Keep this reference if you call about the request. It is not a booking number.</p></div>
        </>
      ) : (
        <>
          <p className="eyebrow">No active receipt</p>
          <h1>This page cannot confirm a new request on its own.</h1>
          <p className="lede">A thank-you page view is not proof that a form was delivered. Send the appointment form or call the shop.</p>
        </>
      )}
      <div className="hero-actions"><Link className="button button-primary" href="/services">Return to services</Link><a className="button button-ghost" href={business.phone.href}>Call {business.phone.display}</a></div>
    </section>
  );
}
