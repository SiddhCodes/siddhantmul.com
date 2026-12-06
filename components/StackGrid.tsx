import Image from "next/image";
import { STACK } from "@/lib/content";

export function StackGrid() {
  return (
    <section id="stack" aria-labelledby="stack-heading">
      <h2 id="stack-heading" className="section-label">
        STACK
      </h2>
      <ul className="stack-grid">
        {STACK.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              className="stack-link"
            >
              <Image
                src={item.logo}
                alt=""
                width={22}
                height={22}
                aria-hidden="true"
                className={`stack-icon${item.invertOnDark ? " personal-invert" : ""}`}
              />
              <span className="stack-tooltip" aria-hidden="true">
                {item.name}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
