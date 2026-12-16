import { useEffect, useState } from 'react'
import { Github, Linkedin, Menu, X, Code2, MessageCircle } from 'lucide-react'
const links = [
  'About',
  'Skills',
  'Projects',
  'Experience',
  'Certifications',
  'Contact',
]
const toId = (label) => label.toLowerCase()
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const sections = [...document.querySelectorAll('main section')]
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) => entry.isIntersecting && setActive(entry.target.id),
        ),
      { rootMargin: '-35% 0px -55% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  const go = (id) => {
    document.getElementById(id)?.scrollIntoView()
    setOpen(false)
  }
  return (
    <header className="nav-shell fixed inset-x-0 top-0 z-50">
      <div className="page-container flex h-20 items-center justify-between">
        <button
          onClick={() => go('home')}
          className="text-left font-semibold tracking-[-.05em] text-[var(--ink)]"
        >
          Yaswanth<span className="text-[var(--accent)]">.v</span>
          <small className="mono ml-2 text-xs tracking-normal text-[var(--muted)]">
            PORTFOLIO
          </small>
        </button>
        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => go(toId(link))}
              className={`nav-link ${active === toId(link) ? 'active' : ''}`}
            >
              {link}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            aria-label="GitHub"
            className="hidden text-[var(--muted)] hover:text-[var(--accent)] sm:block"
            href="https://github.com/yaswanth876"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={17} />
          </a>
          <a
            aria-label="LinkedIn"
            className="hidden text-[var(--muted)] hover:text-[var(--accent)] sm:block"
            href="https://linkedin.com/in/yaswanthv876"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={17} />
          </a>
          <a
            aria-label="LeetCode"
            className="hidden text-[var(--muted)] hover:text-[var(--accent)] xl:block"
            href="https://leetcode.com/u/vsyaswanth008/"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={17} />
          </a>
          <a
            aria-label="Reddit"
            className="hidden text-[var(--muted)] hover:text-[var(--accent)] xl:block"
            href="https://www.reddit.com/user/ProfessionalEbb5619/"
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} />
          </a>
          <button
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
            className="lg:hidden text-[var(--ink)]"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          aria-label="Main"
          className="page-container border-t border-[var(--line)] py-4 lg:hidden"
        >
          {links.map((link) => (
            <button
              key={link}
              onClick={() => go(toId(link))}
              className="block w-full py-2 text-left text-sm text-[var(--muted)]"
            >
              {link}
            </button>
          ))}
        </nav>
      )}
    </header>
  )
}
