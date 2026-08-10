import Link from "next/link";
import { business } from "@/config/business";
import { services } from "@/config/services";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="footer-brand">{business.displayName}</p>
          <address>
            {business.address.streetAddress}<br />
            {business.address.addressLocality}, {business.address.addressRegion} {business.address.postalCode}<br />
            <a href={business.phone.href}>{business.phone.display}</a><br />
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </address>
          <p className="muted small">Call before visiting to confirm current availability.</p>
        </div>
        <div>
          <h2>Vehicle glass</h2>
          <ul>{services.map((service) => <li key={service.id}><Link href={service.path}>{service.title}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Plan your next step</h2>
          <ul>
            <li><Link href="/icbc-glass-claims">ICBC glass claims</Link></li>
            <li><Link href="/insurance">Insurance options</Link></li>
            <li><Link href="/service-areas/coquitlam">Coquitlam shop</Link></li>
            <li><Link href="/faq">Frequently asked questions</Link></li>
            <li><Link href="/book">Request an appointment</Link></li>
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/reviews">Feedback</Link></li>
            <li><Link href="/gallery">Gallery standard</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/accessibility">Accessibility</Link></li>
          </ul>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} {business.displayName}. All rights reserved.</span>
        <span>Appointment requests require human confirmation.</span>
      </div>
    </footer>
  );
}
