import { featuredProfiles } from '../data/socials'

export default function ProfileLinks({ showNames = false }) {
  return featuredProfiles.map(({ name, href, icon: Icon }) => (
    <a
      key={name}
      className={showNames ? 'text-link' : 'grid place-items-center text-[var(--muted)] hover:text-[var(--accent)]'}
      aria-label={name}
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      <Icon size={17} /> {showNames && name}
    </a>
  ))
}
