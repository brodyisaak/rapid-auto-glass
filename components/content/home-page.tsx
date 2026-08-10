import Link from "next/link";
import { business } from "@/config/business";
import { homeContent } from "@/content/pages";
import { ContentPage } from "./content-page";

export function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="shell home-hero-grid">
          <div className="home-copy">
            <p className="eyebrow">{homeContent.eyebrow}</p>
            <h1>{homeContent.h1}</h1>
            <p className="lede">{homeContent.intro}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/book">Request an appointment</Link>
              <a className="button button-ghost" href={business.phone.href}>Call {business.phone.display}</a>
            </div>
            <p className="booking-note"><span aria-hidden="true">●</span> A request is confirmed by a person after parts and timing are checked.</p>
          </div>
          <div className="hero-instrument" aria-hidden="true">
            <div className="instrument-label">Damage first</div>
            <div className="windshield-shape">
              <span className="chip chip-one" />
              <span className="chip chip-two" />
              <span className="sensor" />
            </div>
            <div className="instrument-scale"><span>chip</span><span>crack</span><span>features</span></div>
          </div>
        </div>
      </section>
      <ContentPage content={homeContent} showServices hideHero />
    </>
  );
}
