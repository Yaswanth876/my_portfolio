import ProfileLinks from './ProfileLinks'
import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import ScrollProgress from './ScrollProgress'
const links = [
  'About',
  'Skills',
  'Projects',
  'GitHub',
  'Experience',
  'Certifications',
  'Contact',
]
const toId = (label) => label.toLowerCase()
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // The theme still works when browser storage is disabled.
    }
  }
  const toggle = useRef(null)
  useEffect(() => {
    const sections = [...document.querySelectorAll('main section')]
    let current = 'home'
    let boundary
    let observer
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      const section = atEnd ? sections.at(-1) : sections.findLast(
        (item) => item.getBoundingClientRect().top <= boundary,
      )
      const next = section?.id ?? 'home'
      if (current !== next) {
        current = next
        setActive(next)
      }
    }
    function observe() {
      observer?.disconnect()
      boundary = Math.floor(window.innerHeight * 0.35)
      const offset = window.innerHeight - boundary
      observer = new IntersectionObserver(update, { rootMargin: '0px 0px -' + offset + 'px 0px' })
      sections.forEach((section) => observer.observe(section))
      update()
    }
    const end = new IntersectionObserver(update, { threshold: 1 })
    end.observe(document.querySelector('footer'))
    observe()
    window.addEventListener('resize', observe)
    return () => {
      observer.disconnect()
      end.disconnect()
      window.removeEventListener('resize', observe)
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
    // Measure skipped sections before computing the scroll destination.
    const main = section.closest('main')
    main.classList.add('measuring')
    section.focus({ preventScroll: true })
    section.scrollIntoView()
    requestAnimationFrame(() => {
      requestAnimationFrame(() => main.classList.remove('measuring'))
    })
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
          <div className="hidden sm:flex">
            <ProfileLinks />
          </div>
          <button
            className="grid place-items-center"
            aria-label="Dark theme"
            aria-pressed={dark}
            onClick={toggleTheme}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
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
      <ScrollProgress />
    </header>
  )
}
