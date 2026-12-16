# Portfolio changes

## Phase 1 - Light mode

Removed the provider, stored preference, toggle and dark overrides. Source search found no remaining mode references.
Verification required removing two unconsumed variant exports from Badge and Button early. Both triggered existing Fast Refresh errors. The components stay until phase 3.

## Phase 2 - Palette and typography

WCAG relative luminance ratios for text on background, surface and tint respectively (white on primary uses the same surface ratio). Lines are decorative.

- ink: 14.63:1, 15.46:1, 13.55:1
- muted: 6.79:1, 7.18:1, 6.29:1
- accent: 5.66:1, 5.98:1, 5.24:1
- accent-deep: 8.05:1, 8.51:1, 7.46:1

Minimum 0.75rem. Inter 400 to 700 and JetBrains Mono 400/500 use swap and preconnect.

## Phase 3 - Cleanup

Removed obsolete routes, UI helpers, cursor, progress bar and unused imports. Grep confirmed no remaining consumers of removed packages. The empty parent lockfile was already absent when staged. Regenerated the nested app lockfile. Fragment navigation needs no Vercel rewrite. JSX components follow uppercase naming, with no motion-specific lint exemptions. Used cached Prettier without adding dependencies.
