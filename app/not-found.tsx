import Link from "next/link";
import { business } from "@/config/business";

export default function NotFound() {
  return (
    <section className="not-found shell">
      <p className="eyebrow">404 · Page not found</p>
      <h1>That page is not part of the current site.</h1>
      <p>The address may be old, or the page may no longer be available.</p>
      <div className="hero-actions">
        <Link className="button button-primary" href="/services">Choose a current service</Link>
        <a className="button button-ghost" href={business.phone.href}>Call {business.phone.display}</a>
      </div>
    </section>
  );
}
