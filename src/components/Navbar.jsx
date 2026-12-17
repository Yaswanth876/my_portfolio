import { useEffect, useRef, useState } from 'react'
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
  const toggle = useRef(null)
  useEffect(() => {
    const sections = [...document.querySelectorAll('main section')]
    function update() {
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 1
      const current = atEnd
        ? sections.at(-1)
        : sections.findLast(
            (section) =>
              section.getBoundingClientRect().top <=
              Math.max(90, window.innerHeight * 0.35),
          )
      setActive(current?.id ?? 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  useEffect(() => {
    if (!open) return
    function onKey(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  function go(id) {
    setOpen(false)
    const section = document.getElementById(id)
    section.focus({ preventScroll: true })
    section.scrollIntoView()
  }
  const current = (id) => (active === id ? 'location' : undefined)
  return (
    <header
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      className="nav-shell fixed inset-x-0 top-0 z-50"
    >
      <div className="page-container flex h-20 items-center justify-between">
        <button
          aria-current={current('home')}
          onClick={() => go('home')}
          className="text-left font-semibold tracking-[-.05em] text-[var(--ink)]"
        >
          Yaswanth<span className="text-[var(--accent)]">.v</span>
          <small className="mono ml-2 text-xs tracking-normal text-[var(--muted)]">
            PORTFOLIO
          </small>
        </button>
        <nav aria-label="Main" className="hidden items-center gap-3 lg:flex">
          {links.map((link) => (
            <button
              key={link}
              aria-current={current(toId(link))}
              onClick={() => go(toId(link))}
              className={`nav-link ${active === toId(link) ? 'active' : ''}`}
            >
              {link}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-1">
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
            ref={toggle}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
            className="lg:hidden text-[var(--ink)]"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav
        hidden={!open}
        id="mobile-nav"
        aria-label="Main"
        className="page-container border-t border-[var(--line)] py-4 lg:hidden"
      >
        {links.map((link) => (
          <button
            key={link}
            aria-current={current(toId(link))}
            onClick={() => go(toId(link))}
            className="block w-full py-2 text-left text-sm text-[var(--muted)]"
          >
            {link}
          </button>
        ))}
      </nav>
    </header>
  )
}
