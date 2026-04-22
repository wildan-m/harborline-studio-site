import Link from "next/link";

const services = [
  {
    id: "portrait-half-day",
    name: "Portrait, half day",
    summary: "Two hours on location with you. Delivered as a curated set of 25 to 40 images.",
    points: ["Location scouting included", "Two outfit changes", "Digital delivery in 14 days"],
    price: "from $680",
  },
  {
    id: "family-session",
    name: "Family session",
    summary: "A slower, documentary-style session built around your people and the place you know.",
    points: ["Up to six subjects", "Natural light only", "Print-ready files plus web set"],
    price: "from $950",
  },
  {
    id: "studio-archive",
    name: "Studio archive",
    summary: "For small businesses: a documented portrait of the work and the people who make it.",
    points: ["On-site at your space", "Up to 8 subjects plus scene detail", "License for web and print marketing"],
    price: "from $1,450",
  },
];

export default function ServicesPage() {
  return (
    <>
      <header className="page-header">
        <p className="eyebrow">Services</p>
        <h1>Three formats, one approach.</h1>
        <p className="lede">
          Each session is designed to give you photographs that feel honest, not performed. Pricing is fixed per
          format so the conversation can stay on the work.
        </p>
      </header>

      <div className="service-grid">
        {services.map((s) => (
          <article key={s.id} className="service-card">
            <header>
              <h2>{s.name}</h2>
              <p className="muted">{s.summary}</p>
            </header>
            <ul className="service-points">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <footer className="service-footer">
              <p className="price">{s.price}</p>
              <Link href="/contact/" role="button" className="outline">
                Enquire
              </Link>
            </footer>
          </article>
        ))}
      </div>

      <section className="section callout" aria-labelledby="what-to-expect">
        <h2 id="what-to-expect">What to expect</h2>
        <ol className="step-list">
          <li><strong>A short call or email.</strong> We talk about the session, the place, and the people.</li>
          <li><strong>Planning notes.</strong> You get a one-page brief with location, timing, and wardrobe guidance.</li>
          <li><strong>The session itself.</strong> Unhurried. We make pictures, not a production.</li>
          <li><strong>Delivery.</strong> A private gallery within two weeks, plus print-ready files.</li>
        </ol>
      </section>
    </>
  );
}
