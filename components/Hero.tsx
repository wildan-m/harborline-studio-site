import Link from "next/link";

type Cta = { href: string; label: string };

type Props = {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
};

export default function Hero({ eyebrow, title, subtitle, primaryCta, secondaryCta }: Props) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <p className="eyebrow">{eyebrow}</p>
      <h1 id="hero-title">{title}</h1>
      <p className="lede">{subtitle}</p>
      <div className="hero-ctas">
        <Link href={primaryCta.href} role="button">{primaryCta.label}</Link>
        {secondaryCta ? (
          <Link href={secondaryCta.href} role="button" className="outline">
            {secondaryCta.label}
          </Link>
        ) : null}
      </div>
    </section>
  );
}
