import { ArrowUpRight } from 'lucide-react'
import { certifications } from '../data/background'
export default function Certifications() {
  return (
    <section
      tabIndex={-1}
      aria-labelledby="certifications-title"
      id="certifications"
      className="section page-container"
    >
      <div className="mb-10">
        <p className="section-label">06 / Credentials</p>
        <h2 id="certifications-title" className="section-title">
          Certifications
        </h2>
      </div>
      <div className="cert-grid">
        {certifications.map(([title, issuer, year, link]) => (
          <article key={title} className="cert-card">
            <p className="section-label">{year}</p>
            <h3 className="mt-5 text-base leading-snug font-semibold tracking-[-.025em]">
              {title}
            </h3>
            <p className="mt-3 text-sm text-[var(--muted)]">{issuer}</p>
            {link.startsWith('https://') && (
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
