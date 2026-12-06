import { SITE_META } from "@/lib/content";
import { LocalClock } from "./LocalClock";

export function TopBar() {
  return (
    <header className="top-bar">
      <span className="meta-text">{SITE_META.locationLabel}</span>
      <LocalClock />
    </header>
  );
}
