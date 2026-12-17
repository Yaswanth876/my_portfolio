import ProfileLinks from './ProfileLinks'
import { projects } from '../data/projects'
import { certifications } from '../data/certifications'
import { internships, hackathons } from '../data/experience'
import { resume } from '../data/socials'
import { ArrowDownRight } from 'lucide-react'

const stats = [
  [projects.length, 'projects'],
  [certifications.length, 'certifications'],
  [hackathons.length, 'hackathons'],
  [internships.length, 'internships'],
]

export default function Hero() {
  return (
    <section
      tabIndex={-1}
      aria-labelledby="home-title"
      id="home"
      className="page-container"
    >
      <div className="hero-grid">
        <div>
          <div className="section-label flex items-center gap-2">
            <i className="eyebrow-dot" />
            Available for opportunities
          </div>
          <h1 id="home-title" className="hero-title">
            I build tools for
            <br />
            <span>AI decisions.</span>
          </h1>
          <p className="section-copy text-base">
            I’m Yaswanth V. I build web applications and AI tools, from a
            platform for campus events to a text sentiment analyzer.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn-primary" href="#projects">
              Explore selected work <ArrowDownRight size={16} />
            </a>
            <a className="btn-secondary" href={resume} download>
              Download résumé
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-5">
            <ProfileLinks showNames />
          </div>
        </div>
        <aside className="hero-rail">
          <strong className="mono text-xs">01 / AT A GLANCE</strong>
          <p>
            B.E. Computer Science and Engineering (AI &amp; ML)
            <br />
            Thiagarajar College of Engineering
          </p>
          <div className="stat-grid mt-7">
            {stats.map(([value, label]) => (
              <div className="stat" key={label}>
                <b>{value}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}
