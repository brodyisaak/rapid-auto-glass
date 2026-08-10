import type { FaqItem } from "@/content/pages";

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <div className="section-heading">
        <span className="kicker">Common questions</span>
        <h2 id="faq-title">What to know before you request service</h2>
      </div>
      <div className="faq-list">
        {items.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
