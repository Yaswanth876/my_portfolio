import { useState } from 'react'
import { Github, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
const filters = ['All', ...new Set(projects.map((p) => p.category))]
export default function Projects() {
  const [filter, setFilter] = useState('All')
  const shown =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  return (
    <section
      tabIndex={-1}
      aria-labelledby="projects-title"
      id="projects"
      className="section page-container"
    >
      <div className="mb-8">
        <p className="section-label">04 / Selected Work</p>
        <h2 id="projects-title" className="section-title">
          Selected projects
        </h2>
      </div>
      <div className="project-filter mb-6">
        {filters.map((item) => (
          <button
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className={`filter-button ${filter === item ? 'active' : ''}`}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>
      <div key={filter} className="project-grid">
        {shown.map((p) => {
          const source = /^https:\/\/github\.com\/[^/]+\/[^/]+/.test(p.github)
          const live =
            p.live.startsWith('https://') &&
            !['github.com', 'example.com'].includes(new URL(p.live).hostname)
          return (
            <article key={p.id} className="project-card surface">
              <div className="flex items-center justify-between">
                <span className="section-label">{p.category}</span>
                <span className="mono text-xs text-[var(--muted)]">
                  0{p.id}
                </span>
              </div>
              <h3>{p.title}</h3>
              <p>
                {p.problem} {p.solution}
              </p>
              <p className="mt-3">
                <strong>Design choice</strong> &middot; {p.decision}
              </p>
              {!p.impact.startsWith('[TODO:') && <p>{p.impact}</p>}
              <div className="mt-4">
                {p.tech.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              {(source || live) && (
                <div className="project-footer">
                  {source && (
                    <a
                      className="text-link"
                      aria-label={'Source for ' + p.title}
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github size={14} /> Source
                    </a>
                  )}
                  {live && (
                    <a
                      className="text-link"
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live demo <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              )}
            </article>
          )
        })}
      </div>
      <a
        className="text-link mt-6"
        href="https://github.com/yaswanth876?tab=repositories"
      >
        More on GitHub <ArrowUpRight size={16} />
      </a>
    </section>
  )
}
