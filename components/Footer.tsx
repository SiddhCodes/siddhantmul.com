import { INTRO, SITE_META } from "@/lib/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <span className="meta-text">
        © {SITE_META.copyrightYear} {INTRO.name}
      </span>
      <span className="meta-text">{SITE_META.footerLocation}</span>
    </footer>
  );
}
