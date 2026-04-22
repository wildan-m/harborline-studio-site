const features = [
  {
    id: "natural-light",
    title: "Natural light first",
    body: "We work with what the room gives us. Studio lights only come out when they serve the photograph, not the other way around.",
  },
  {
    id: "slow-pace",
    title: "A slower pace",
    body: "Two hours feels short. We plan around that: fewer setups, more time to notice.",
  },
  {
    id: "archival-delivery",
    title: "Delivered to last",
    body: "Files are sized and colour-profiled for print. Partnered framers handle the rest, on your terms.",
  },
];

export default function FeatureGrid() {
  return (
    <div className="feature-grid">
      {features.map((f) => (
        <article key={f.id} className="feature-card">
          <h3>{f.title}</h3>
          <p>{f.body}</p>
        </article>
      ))}
    </div>
  );
}
