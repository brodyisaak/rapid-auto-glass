import Link from "next/link";
import type { PageContent } from "@/content/pages";
import { ServiceChooser } from "./service-chooser";
import { FaqList } from "./faq-list";

function ActionLink({ action, primary = false }: { action: { label: string; href: string }; primary?: boolean }) {
  const className = `button ${primary ? "button-primary" : "button-ghost"}`;
  if (action.href.startsWith("http") || action.href.startsWith("tel:") || action.href.startsWith("mailto:")) {
    return <a className={className} href={action.href}>{action.label}</a>;
  }
  return <Link className={className} href={action.href}>{action.label}</Link>;
}

export function ContentPage({ content, showServices = false, hideHero = false }: { content: PageContent; showServices?: boolean; hideHero?: boolean }) {
  return (
    <>
      {!hideHero && <section className="page-hero">
        <div className="shell page-hero-grid">
          <div>
            {content.eyebrow && <p className="eyebrow">{content.eyebrow}</p>}
            <h1>{content.h1}</h1>
            <p className="lede">{content.intro}</p>
            <div className="hero-actions">
              {content.primaryCta && <ActionLink action={content.primaryCta} primary />}
              {content.secondaryCta && <ActionLink action={content.secondaryCta} />}
            </div>
          </div>
          <div className="glass-visual" aria-hidden="true">
            <div className="glass-pane"><span /><span /><span /></div>
            <p>Inspect<br />Identify<br />Confirm</p>
          </div>
        </div>
      </section>}
      <div className="shell content-shell">
        {showServices && <ServiceChooser />}
        <div className="editorial-sections">
          {content.sections.map((section, index) => (
            <section className={`editorial-section tone-${section.tone ?? "default"}`} key={`${section.heading}-${index}`}>
              <div className="section-index">{String(index + 1).padStart(2, "0")}</div>
              <div>
                <h2>{section.heading}</h2>
                {section.intro && <p className="section-intro">{section.intro}</p>}
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                {section.steps && (
                  <ol className="process-list">
                    {section.steps.map((step) => <li key={step.title}><strong>{step.title}</strong><span>{step.text}</span></li>)}
                  </ol>
                )}
                {section.links && <div className="text-links">{section.links.map((link) => link.external || link.href.startsWith("http") ? <a href={link.href} key={link.href} rel="noreferrer">{link.label}<span aria-hidden="true"> ↗</span></a> : <Link href={link.href} key={link.href}>{link.label}<span aria-hidden="true"> →</span></Link>)}</div>}
              </div>
            </section>
          ))}
        </div>
        {content.faq && <FaqList items={content.faq} />}
      </div>
      <section className="cta-band">
        <div className="shell cta-band-inner">
          <div><span className="kicker">Need a vehicle-specific answer?</span><h2>Start with the glass you can see.</h2><p>A person confirms the part, service and appointment after reviewing your request.</p></div>
          <ActionLink action={content.primaryCta ?? { label: "Request an appointment", href: "/book" }} primary />
        </div>
      </section>
    </>
  );
}
