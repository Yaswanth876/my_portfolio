import ProfileLinks from './ProfileLinks'
import { ArrowUp } from 'lucide-react'
export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="page-container flex flex-col gap-5 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <b className="text-[var(--ink)]">Yaswanth V.</b>
          <span className="ml-3">AI and web development</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ProfileLinks />
          <a className="text-link" href="#home">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
