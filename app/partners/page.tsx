import Link from "next/link";

const partners = [
  { name: "North Strand Framing", role: "Archival framing", location: "Port Ellis" },
  { name: "Kowalski Print House", role: "Fine-art giclée and silver halide", location: "Bayside" },
  { name: "Forest & Fold Albums", role: "Hand-bound family albums", location: "Remote" },
  { name: "Mariner Press", role: "Letterpress announcements", location: "Port Ellis" },
];

export default function PartnersPage() {
  return (
    <>
      <header className="page-header">
        <p className="eyebrow">Partners</p>
        <h1>The people we work with.</h1>
        <p className="lede">
          Every session ends with something printed. These are the partners we trust to finish the work.
        </p>
      </header>

      <div className="partner-grid">
        {partners.map((p) => (
          <article key={p.name} className="partner-card">
            <h2>{p.name}</h2>
            <p className="muted">{p.role}</p>
            <p className="location">{p.location}</p>
          </article>
        ))}
      </div>

      <section className="section">
        <h2>Why we partner instead of bundling</h2>
        <p>
          Printing is its own craft. Rather than marking up a print and calling it a package, we introduce clients
          directly to the people who do this work well. You get the print you want, at the price they set, from the
          person who made it.
        </p>
        <p className="section-cta">
          <Link href="/contact/">Ask us about a specific partner</Link>
        </p>
      </section>
    </>
  );
}
