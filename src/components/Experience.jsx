import { hackathons, internships } from '../data/experience'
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
          Experience
        </h2>
      </div>
      <h3 className="mb-6 text-xl">Internships</h3>
      <div className="timeline">
        {internships.map(({ title, subtitle, org, date, points, certificateId }) => (
          <article className="timeline-item" key={org}>
            <span className="section-label">{date}</span>
            <h4>{title}</h4>
            <p>{org} · {subtitle}</p>
            {points && (
              <ul className="my-3 list-disc pl-4">
                {points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            )}
            {certificateId && <p className="mono">Certificate ID {certificateId}</p>}
          </article>
        ))}
      </div>
      <h3 className="mt-10 mb-6 text-xl">Hackathons</h3>
      <div className="hackathon-grid">
        {hackathons.map(({ title, date, subtitle, org, points }) => (
          <article key={title} className="surface p-5">
            <span className="section-label">{date}</span>
            <h4>{title}</h4>
            {subtitle && <p>{subtitle}</p>}
            {org && <p className="mt-2 mono text-xs">{org}</p>}
            {points?.map((point) => <p className="mt-3" key={point}>{point}</p>)}
          </article>
        ))}
      </div>
    </section>
  )
}
