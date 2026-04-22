import type { Metadata } from "next";
import "@picocss/pico/css/pico.min.css";
import "../styles/site.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "Harborline Studio",
  description: "Harborline Studio: quiet, document-style portraiture along the coast.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <body>
        <SiteHeader />
        <main className="container">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
