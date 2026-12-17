import { ArrowUpRight, GitFork, Star } from 'lucide-react'
import stats from '../data/github-stats.json'
import { github, githubUsername } from '../data/socials'

const profile = stats.profileUrl || github
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })
const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })
const formatDate = (value) => dateFormat.format(new Date(value))
const metrics = [
  ['Total contributions', stats.totalContributions, 'last year'],
  ['Current streak', stats.currentStreak, 'days'],
  ['Longest streak', stats.longestStreak, 'days'],
  ['Public repositories', stats.publicRepos],
]

function Calendar() {
  const { weeks, totalContributions } = stats
  if (!weeks.length) return null
  const width = 4 + weeks.length * 16
  const summary = totalContributions == null ? 'Contribution calendar' :
    totalContributions.toLocaleString('en-US') + ' contribution' +
    (totalContributions === 1 ? '' : 's') + ' in the past year'

  return (
    <div className="gh-calendar surface">
      <div className="gh-row">
        <h3>Contribution Calendar (Past 52 Weeks)</h3>
        <div className="gh-legend mono" aria-hidden="true">
          Less
          {[0, 1, 2, 3, 4].map((level) => <i key={level} data-level={level} />)}
          More
        </div>
      </div>
      <div className="gh-chart" style={{ '--gh-width': width }}>
        <div className="gh-weekdays mono" aria-hidden="true">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
        </div>
        {/* RTL keeps the newest week in view even when offscreen layout is deferred. */}
        <div className="gh-scroll" dir="rtl" tabIndex={0} aria-label="Scroll contribution calendar">
          <svg
            direction="ltr"
            viewBox={`0 0 ${width} 136`}
            role="img"
            aria-label={summary}
            className="mono"
          >
            {weeks.map(({ days }, col) => {
              const first = days.find(({ date }) => date.endsWith('-01'))
              return (
                <g key={days[0]?.date} transform={`translate(${col * 16} 0)`}>
                  {first && (
                    <text y="13" x={col === weeks.length - 1 ? -7 : 0}>
                      {monthFormat.format(new Date(first.date))}
                    </text>
                  )}
                  {days.map(({ date, count, level }) => (
                    <rect
                      key={date}
                      data-level={level}
                      y={24 + new Date(date).getUTCDay() * 16}
                      width="13"
                      height="13"
                      rx="2.5"
                    >
                      <title>{count} contribution{count === 1 ? '' : 's'} on {formatDate(date)}</title>
                    </rect>
                  ))}
                </g>
              )
            })}
          </svg>
        </div>
      </div>
    </div>
  )
}

function Repository({ repo }) {
  return (
    <article className="gh-repo surface">
      <div className="gh-row">
        <h4>
          <a href={repo.url} target="_blank" rel="noreferrer">
            {repo.name} <ArrowUpRight size={16} />
          </a>
        </h4>
        <span className="gh-pill mono">PUBLIC</span>
      </div>
      {repo.description && <p>{repo.description}</p>}
      <div className="gh-meta mono">
        {repo.language && (
          <span>
            {repo.languageColor && <i style={{ backgroundColor: repo.languageColor }} />}
            {repo.language}
          </span>
        )}
        {repo.stars != null && <span><Star size={14} /><span className="sr-only">Stars </span>{repo.stars}</span>}
        {repo.forks != null && <span><GitFork size={14} /><span className="sr-only">Forks </span>{repo.forks}</span>}
        {repo.updatedAt && <span>Updated {formatDate(repo.updatedAt)}</span>}
      </div>
    </article>
  )
}

export default function GitHub() {
  return (
    <section id="github" tabIndex={-1} aria-labelledby="github-title" className="section page-container">
      <div className="gh-heading gh-row">
        <div>
          <p className="section-label">05 / Open Source</p>
          <h2 id="github-title" className="section-title">GitHub</h2>
        </div>
        <div className="gh-profile surface">
          {stats.avatarUrl && (
            <img src={stats.avatarUrl} alt="" width="52" height="52" loading="lazy" decoding="async" />
          )}
          <div>
            <strong>@{githubUsername}</strong>
            {stats.generatedAt && (
              <span className="gh-pill mono">Synced {formatDate(stats.generatedAt)}</span>
            )}
          </div>
          <a className="btn-primary" href={profile} target="_blank" rel="noreferrer">
            Follow on GitHub <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      {stats.generatedAt ? (
        <>
          <div className="gh-stats">
            {metrics.map(([label, value, unit]) => value != null && (
              <div key={label} className="gh-stat surface">
                <p className="mono">{label}</p>
                <strong>{value.toLocaleString('en-US')}</strong>
                {unit && <span>{unit === 'days' && value === 1 ? 'day' : unit}</span>}
              </div>
            ))}
          </div>
          <Calendar />
          {stats.repos.length > 0 && (
            <>
              <h3 className="gh-subtitle">Featured Public Repositories</h3>
              <div className="gh-repos">
                {stats.repos.map((repo) => <Repository repo={repo} key={repo.url} />)}
              </div>
            </>
          )}
        </>
      ) : (
        <p className="gh-empty surface">Stats will appear after the next sync</p>
      )}
      <a className="gh-all text-link" href={profile + '?tab=repositories'} target="_blank" rel="noreferrer">
        View all repositories on GitHub <ArrowUpRight size={16} />
      </a>
    </section>
  )
}
