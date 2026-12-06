import { ArrowUpRight } from "lucide-react";
import { CONTACTS } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="section-label">
        CONTACT
      </h2>
      <ul className="contact-list">
        {CONTACTS.map((item) => (
          <li key={item.platform} className="contact-item">
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="contact-link"
            >
              <span className="contact-platform">{item.platform}</span>
              <span className="contact-right">
                <span className="contact-handle">{item.handle}</span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.6}
                  className="contact-arrow"
                  aria-hidden="true"
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
