import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/" className="brand" aria-label="Harborline Studio, home">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">Harborline</span>
        </Link>
        <nav aria-label="Primary">
          <ul className="site-nav">
            <li><Link href="/services/">Services</Link></li>
            <li><Link href="/partners/">Partners</Link></li>
            <li><Link href="/contact/" className="contrast">Contact</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
