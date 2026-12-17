import { ArrowUpRight } from 'lucide-react'
import { certifications } from '../data/certifications'
export default function Certifications() {
  return (
    <section
      tabIndex={-1}
      aria-labelledby="certifications-title"
      id="certifications"
      className="section page-container"
    >
      <div className="mb-10">
        <p className="section-label">07 / Credentials</p>
        <h2 id="certifications-title" className="section-title">
          Certifications
        </h2>
      </div>
      <div className="cert-grid">
        {certifications.map(({ title, issuer, year, link }) => (
          <article key={title} className="cert-card">
            <p className="section-label">{issuer}{year && ' · ' + year}</p>
            <h3 className="mt-5 text-base leading-snug font-semibold tracking-[-.025em]">
              {title}
            </h3>
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                className="text-link mt-5"
              >
                Certificate <ArrowUpRight size={14} />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
