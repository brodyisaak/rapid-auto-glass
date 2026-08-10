"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="not-found shell">
      <p className="eyebrow">Something interrupted this page</p>
      <h1>We could not load the page.</h1>
      <p>Try again. If the problem continues, call the shop instead of relying on this form.</p>
      <button className="button button-primary" type="button" onClick={reset}>Try again</button>
    </section>
  );
}
