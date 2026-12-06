import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/content";

export function ProjectList() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="section-label">
        PROJECTS
      </h2>
      <ol className="row-list">
        {PROJECTS.map((project) => (
          <li key={project.slug} className="row-item">
            <span className="meta-text row-period">{project.period}</span>
            <div className="row-content">
              <div className="row-title-bar">
                <h3 className="row-title">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="row-title-link title-with-logo"
                  >
                    <Image
                      src={project.logo}
                      alt=""
                      width={18}
                      height={18}
                      aria-hidden="true"
                      className="project-logo-sm"
                    />
                    <span>{project.title}</span>
                  </Link>
                </h3>
                <div className="row-links">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="row-ext-link"
                      aria-label={`${project.title} live demo`}
                    >
                      <span>Live</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ) : null}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="row-ext-link"
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <p className="row-desc">{project.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
