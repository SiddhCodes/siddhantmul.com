import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Dock } from "@/components/Dock";
import { Footer } from "@/components/Footer";
import { TopBar } from "@/components/TopBar";
import { PROJECTS, SITE_META } from "@/lib/content";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: `Project not found — ${SITE_META.siteName}`,
    };
  }

  return {
    title: `${project.title} — ${SITE_META.siteName}`,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <div className="page-shell">
        <TopBar />
        <main id="main-content">
          <Link href="/" className="back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to home</span>
          </Link>

          <article aria-labelledby="project-title">
            <header className="detail-header">
              <p className="meta-text detail-period">{project.period}</p>
              <div className="title-with-logo">
                <Image
                  src={project.logo}
                  alt=""
                  width={26}
                  height={26}
                  aria-hidden="true"
                  className="project-logo-lg"
                />
                <h1
                  id="project-title"
                  className="detail-title"
                  style={{ margin: 0 }}
                >
                  {project.title}
                </h1>
              </div>
              <p className="detail-subtitle" style={{ marginTop: "8px" }}>
                {project.subtitle}
              </p>
              <div className="detail-links">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary-btn"
                  >
                    <span>Live demo</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : null}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-btn"
                >
                  <span>GitHub repository</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </header>

            {project.banner ? (
              <div className="detail-banner-wrap">
                <Image
                  src={project.banner}
                  alt={`${project.title} preview`}
                  width={1024}
                  height={514}
                  unoptimized
                  className="project-banner-img"
                  priority
                />
              </div>
            ) : null}

            <section aria-labelledby="overview-heading">
              <h2 id="overview-heading" className="section-label">
                OVERVIEW
              </h2>
              <p className="row-desc">{project.description}</p>
            </section>

            <section
              aria-labelledby="highlights-heading"
              style={{ marginTop: "40px" }}
            >
              <h2 id="highlights-heading" className="section-label">
                KEY ENGINEERING DETAILS
              </h2>
              <ul className="detail-highlights">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="tech-heading"
              style={{ marginTop: "40px" }}
            >
              <h2 id="tech-heading" className="section-label">
                TECHNOLOGIES
              </h2>
              <p className="row-tags">{project.tags.join(" · ")}</p>
            </section>
          </article>
        </main>
        <Footer />
      </div>
      <Dock />
    </>
  );
}
