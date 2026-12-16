import { experience } from '../data/background'
export default function Experience() {
  return (
    <section
      tabIndex={-1}
      aria-labelledby="experience-title"
      id="experience"
      className="section page-container"
    >
      <div className="mb-12">
        <p className="section-label">05 / Journey</p>
        <h2 id="experience-title" className="section-title">
          Internship and hackathons
        </h2>
      </div>
      <div className="timeline">
        {experience.map(
          ({ title, subtitle, org, date, points, certificate }) => (
            <article className="timeline-item" key={title}>
              <span className="section-label">{date}</span>
              <h3>{title}</h3>
              <p className="mb-1 font-medium text-[var(--ink)]">{subtitle}</p>
              <p className="mono text-xs mb-3">{org}</p>
              <ul className="m-0 list-disc pl-4">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {certificate?.url.startsWith('https://') && (
                <a className="text-link" href={certificate.url}>
                  Certificate {certificate.id}
                </a>
              )}
            </article>
          ),
        )}
      </div>
    </section>
  )
}
