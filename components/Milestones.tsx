import { MILESTONES } from "@/lib/content";

export function Milestones() {
  return (
    <section id="milestones" aria-labelledby="milestones-heading">
      <h2 id="milestones-heading" className="section-label">
        MILESTONES
      </h2>
      <ol className="row-list">
        {MILESTONES.map((item) => (
          <li key={item.title} className="row-item">
            <span className="meta-text row-period">{item.period}</span>
            <div className="row-content">
              <h3 className="row-title" style={{ marginBottom: "6px" }}>
                {item.title}
              </h3>
              <p className="row-desc">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
