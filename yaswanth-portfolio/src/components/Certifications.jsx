import { ArrowUpRight } from 'lucide-react'
const certifications = [
  [
    'Developing AI Applications with Python and Flask',
    'IBM · Coursera',
    '2024',
    'https://coursera.org',
  ],
  [
    'Machine Learning Introduction for Everyone',
    'IBM · Coursera',
    '2024',
    'https://coursera.org',
  ],
  [
    'Generative AI for Everyone',
    'DeepLearning.AI · Coursera',
    '2024',
    'https://coursera.org',
  ],
  [
    'Python for Data Science',
    'NPTEL · Swayam',
    '2024',
    'https://swayam.gov.in',
  ],
]
export default function Certifications() {
  return (
    <section
      aria-labelledby="certifications-title"
      id="certifications"
      className="section page-container"
    >
      <div className="mb-10">
        <p className="section-label">06 / Credentials</p>
        <h2 id="certifications-title" className="section-title">
          Continually sharpening the craft.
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
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="text-link mt-5"
            >
              Certificate <ArrowUpRight size={14} />
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
