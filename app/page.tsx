import Link from "next/link";
import Hero from "../components/Hero";
import FeatureGrid from "../components/FeatureGrid";

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Harborline Studio"
        title="Portraits with room to breathe."
        subtitle="Document-style portraiture, shot in natural light along the Pacific coast. Booked one session at a time."
        primaryCta={{ href: "/services/", label: "See services" }}
        secondaryCta={{ href: "/contact/", label: "Start a conversation" }}
      />

      <section aria-labelledby="what-we-do" className="section">
        <header className="section-header">
          <h2 id="what-we-do">What we do</h2>
          <p className="muted">
            Three formats, each designed so the photograph still feels like the person.
          </p>
        </header>
        <FeatureGrid />
      </section>

      <section aria-labelledby="latest" className="section">
        <header className="section-header">
          <h2 id="latest">Recent work</h2>
          <p className="muted">A short excerpt from recent sessions.</p>
        </header>
        <div className="gallery-grid">
          <figure><div className="photo photo-1" aria-hidden="true" /><figcaption>Mara, December</figcaption></figure>
          <figure><div className="photo photo-2" aria-hidden="true" /><figcaption>Oren, at the shop</figcaption></figure>
          <figure><div className="photo photo-3" aria-hidden="true" /><figcaption>Evelyn and Iris</figcaption></figure>
        </div>
        <p className="section-cta">
          <Link href="/partners/">See our partners and collaborators</Link>
        </p>
      </section>
    </>
  );
}
