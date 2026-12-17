import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import { email, resume, profileGroups } from '../data/socials'

export default function Contact() {
  const [feedback, setFeedback] = useState('')
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyEmail() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(email)
      setFeedback('Copied')
      timer.current = setTimeout(() => setFeedback(''), 2500)
    } catch {
      setFeedback('Copy this address manually: ' + email)
    }
  }

  return (
    <section
      tabIndex={-1}
      aria-labelledby="contact-title"
      id="contact"
      className="section page-container"
    >
      <div className="contact-panel surface">
        <p className="section-label">07 / Contact</p>
        <h2 id="contact-title" className="section-title">Let’s connect</h2>
        <p className="section-copy">
          I’m open to internships, full-time roles and freelance projects.
          If you have an interesting software problem, I’d love to hear about it.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a className="btn-primary" href={'mailto:' + email}>
            <Mail size={16} /> Email me
          </a>
          <button className="btn-secondary" onClick={copyEmail}>
            {feedback === 'Copied' ? <Check size={16} /> : <Copy size={16} />}
            {feedback === 'Copied' ? feedback : 'Copy email'}
          </button>
          <a className="text-link px-2" href={resume} download>
            <Download size={16} /> Download résumé
          </a>
        </div>
        <p role="status" className="text-sm wrap-anywhere">
          {feedback === 'Copied' ? <span className="sr-only">{feedback}</span> : feedback}
        </p>
        {profileGroups.map(({ label, profiles }) => (
          <div className="mt-9" key={label}>
            <h3 className="section-label mb-4">{label}</h3>
            <div className="profile-grid">
              {profiles.map(({ name, href, handle, icon: Icon }) => (
                <a key={name} className="profile-card" href={href} target="_blank" rel="noreferrer">
                  <Icon size={20} />
                  <span>
                    <strong>{name}</strong>
                    <small className="mono block text-xs text-[var(--muted)]">{handle}</small>
                  </span>
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
