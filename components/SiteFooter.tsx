export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <small>&copy; {year} Harborline Studio. Photographs by appointment.</small>
        <small>
          <a href="mailto:hello@harborline.studio">hello@harborline.studio</a>
        </small>
      </div>
    </footer>
  );
}
