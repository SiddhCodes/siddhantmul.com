import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { FEATURED_PROJECT } from "@/lib/content";

export function FeaturedProject() {
  return (
    <section aria-labelledby="featured-heading">
      <h2 id="featured-heading" className="section-label">
        FEATURED
      </h2>
      <article className="featured-card">
        <div className="featured-head">
          <div className="title-with-logo">
            <Image
              src={FEATURED_PROJECT.logo}
              alt=""
              width={18}
              height={18}
              aria-hidden="true"
              className="project-logo-sm"
            />
            <h3 className="featured-title">{FEATURED_PROJECT.name}</h3>
          </div>
          <Wrench
            size={20}
            strokeWidth={1.3}
            className="featured-icon"
            aria-hidden="true"
          />
        </div>

        <div className="featured-split">
          <Link
            href={`/projects/${FEATURED_PROJECT.slug}`}
            className="project-banner-link"
            aria-label={`View ${FEATURED_PROJECT.name} project details`}
          >
            <Image
              src={FEATURED_PROJECT.banner}
              alt={`${FEATURED_PROJECT.name} preview`}
              width={714}
              height={456}
              unoptimized
              className="featured-banner-img"
              priority
            />
          </Link>

          <div className="featured-content">
            <p className="featured-desc">{FEATURED_PROJECT.description}</p>
            <dl className="featured-stats">
              {FEATURED_PROJECT.stats.map((stat) => (
                <div key={stat.label} className="stat-item">
                  <dt className="stat-label">{stat.label}</dt>
                  <dd className="stat-value">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="featured-footer">
          <p className="featured-tagline">{FEATURED_PROJECT.tagline}</p>
          <div className="featured-actions">
            <div className="featured-ext-links">
              <a
                href={FEATURED_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-action-link"
              >
                Live
              </a>
              <a
                href={FEATURED_PROJECT.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-action-link"
              >
                Repo
              </a>
            </div>
            <Link
              href={`/projects/${FEATURED_PROJECT.slug}`}
              className="primary-btn"
            >
              <span>View project</span>
              <ArrowRight
                size={15}
                strokeWidth={1.7}
                className="primary-btn-arrow"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </article>
    </section>
  );
}
