"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FolderGit2, Layers, Mail, Trophy, UserRound } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const DOCK_ITEMS = [
  { id: "about", label: "About", href: "/#about", icon: UserRound },
  { id: "projects", label: "Projects", href: "/#projects", icon: FolderGit2 },
  { id: "milestones", label: "Milestones", href: "/#milestones", icon: Trophy },
  { id: "stack", label: "Stack", href: "/#stack", icon: Layers },
  { id: "contact", label: "Contact", href: "/#contact", icon: Mail },
] as const;

type SectionId = (typeof DOCK_ITEMS)[number]["id"];

export function Dock() {
  const pathname = usePathname();
  const [observedId, setObservedId] = useState<SectionId>("about");

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = DOCK_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setObservedId(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setObservedId("contact");
      } else if (window.scrollY < 40) {
        setObservedId("about");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  const activeId: SectionId = pathname.startsWith("/projects")
    ? "projects"
    : observedId;

  return (
    <nav className="dock-nav" aria-label="Section navigation">
      {DOCK_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeId === item.id;
        return (
          <Link
            key={item.id}
            href={item.href}
            aria-label={item.label}
            aria-current={isActive ? "location" : undefined}
            className="dock-item"
          >
            <Icon size={18} strokeWidth={1.3} aria-hidden="true" />
            <span className="dock-label">{item.label}</span>
          </Link>
        );
      })}
      <span className="dock-divider" aria-hidden="true" />
      <ThemeToggle />
    </nav>
  );
}
