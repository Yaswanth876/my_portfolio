import { Github, Linkedin, ArrowUp } from 'lucide-react'
export default function Footer() {
  const top = () =>
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="page-container flex flex-col gap-5 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <b className="text-[var(--ink)]">Yaswanth V.</b>
          <span className="ml-3">Building with curiosity and care.</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            aria-label="GitHub"
            href="https://github.com/yaswanth876"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} />
          </a>
          <a
            aria-label="LinkedIn"
            href="https://linkedin.com/in/yaswanthv876"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={16} />
          </a>
          <button className="text-link" onClick={top}>
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
