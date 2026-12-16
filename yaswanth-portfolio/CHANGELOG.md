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

## Phase 4 - Performance

Vite production JS in kB (gzip in parentheses), measured at the phase boundaries. Before: 347.37 (112.02). After: main 22.97 (7.53), React 184.03 (57.62), icons 12.95 (5.28). Initial total 219.95 (70.43), plus EmailJS on demand 3.58 (1.48). CSS fell from 21.59 to 20.59 kB.

Removed Framer Motion in favor of a single reveal observer and CSS. Navigation follows the CSS reduced-motion preference. Only the below-fold WebP portrait requires loading, so it uses lazy loading and intrinsic dimensions. No above-fold image exists. Disabled production source maps.

## Phase 5 - Search and sharing

Used the supplied production origin throughout, existing social profiles and the requested role labels. The requested alumniOf field names the school, with current student status in the copy. Browser chrome metadata is independent of the removed color switch. Added a typographic social placeholder and manifest icons. Verified one h1 and labelled sections.

## Phase 6 - Content

Selected SecureIQ, April, TCE-Connect, AQRO and FeelTrack to cover the requested projects and three public repositories. Checked source links against the owner's GitHub listing and confirmed the TCE-Connect deployment. Notes App, InspireMe and QR Forge remain accessible from the repositories link. Counts reflect featured work and recorded events. Kept missing metrics, screenshots and credential destinations out of the UI. The internship certificate ID becomes a link when a verification URL is supplied. No specific hackathon stack was assumed. Renamed the PDF without editing it. EmailJS sends only the three validated fields and falls back to direct email when unconfigured.

## Phase 7 - Accessibility

Added keyboard focus indicators, section focus on navigation, Escape dismissal and focus return, expanded/current states and 44px controls. Active navigation uses viewport height and an end-of-page check so Contact remains reachable on tall screens. The reveal hook owns the only IntersectionObserver.

Chrome checks at 320, 390, 768, 1024 and 1440px found two headline lines, minimum 12px text and no undersized visible controls. Checked Escape, focused section, current item, filtering, validation, honeypot and simulated EmailJS success. A test request using dummy configuration returned 400 before the fetch mock was corrected. No real delivery was verified. Lint and production build ran for each phase. Node 26 emits a module.register deprecation from the build tooling.
