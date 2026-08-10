import Link from "next/link";
import { services } from "@/config/services";

export function ServiceChooser({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`service-chooser ${compact ? "compact" : ""}`} aria-labelledby="service-chooser-title">
      <div className="section-heading">
        <span className="kicker">Start with what happened</span>
        <h2 id="service-chooser-title">Show us where the glass is damaged</h2>
        <p>Choose the closest description. You can select “not sure” in the request form.</p>
      </div>
      <div className="service-grid">
        {services.map((service) => (
          <Link className="service-card" href={service.path} key={service.id}>
            <span className="service-number">{service.marker}</span>
            <span>
              <strong>{service.shortTitle}</strong>
              <small>{service.summary}</small>
            </span>
            <span aria-hidden="true" className="card-arrow">↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
