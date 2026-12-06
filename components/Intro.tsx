import { Fragment } from "react";
import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { INTRO } from "@/lib/content";
import { BrandChip } from "./BrandChip";

export function Intro() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="intro-header">
        <div className="avatar-wrap">
          <Image
            src={INTRO.avatar}
            alt={INTRO.name}
            width={56}
            height={56}
            priority
            unoptimized
            className="avatar-img"
          />
          <span
            className="availability-dot"
            role="img"
            aria-label={INTRO.availabilityLabel}
          />
        </div>
        <div>
          <div className="intro-title-row">
            <h1 id="about-heading" className="intro-name">
              {INTRO.name}
            </h1>
            <BadgeCheck
              size={20}
              strokeWidth={2}
              className="verified-icon"
              aria-hidden="true"
            />
          </div>
          <p className="intro-role">{INTRO.role}</p>
        </div>
      </div>

      <p className="intro-subheading">{INTRO.subheading}</p>

      <div className="bio-copy">
        {INTRO.paragraphs.map((paragraph, pIdx) => (
          <p key={pIdx}>
            {paragraph.map((segment, sIdx) =>
              segment.type === "text" ? (
                <Fragment key={sIdx}>{segment.value}</Fragment>
              ) : (
                <BrandChip
                  key={sIdx}
                  label={segment.label}
                  href={segment.href}
                  logo={segment.logo}
                  monogram={segment.monogram}
                  invertOnDark={segment.invertOnDark}
                  external={segment.external}
                />
              )
            )}
          </p>
        ))}
      </div>
    </section>
  );
}
