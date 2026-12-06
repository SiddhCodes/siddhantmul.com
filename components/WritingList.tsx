import { WRITING } from "@/lib/content";

export function WritingList() {
  if (WRITING.length === 0) {
    return null;
  }

  return (
    <section id="writing" aria-labelledby="writing-heading">
      <h2 id="writing-heading" className="section-label">
        WRITING
      </h2>
      <ul className="writing-list">
        {WRITING.map((post) => (
          <li key={post.href} className="writing-row">
            <span className="meta-text">{post.date}</span>
            <a
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="writing-link"
            >
              {post.title}
            </a>
            <span className="meta-text">{post.readingTime}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
