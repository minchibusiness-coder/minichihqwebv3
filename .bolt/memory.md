# Project memory

## Product intent & audience

- "Minchi" — product ecosystem with a multi-page marketing site (Vite + React): Home, About, Business, Apps, Pro, AI, Serve, IoT, Work (Work With Us), Contact.
- Audience: visitors exploring the Minchi product suite; About tells the company/product evolution story; Contact collects inquiries; Work is the careers page for vacancies and CV applications.
- Homepage messaging includes a "90 days to transformed" narrative: business transformation in 90 days, step by step, with zero disruption to the client's running business.
- Minchi is part of a parent company — "A Keenfor Company" association now shown next to the wordmark.

## Brand personality & voice

- Forward-looking, growth-oriented voice emphasizing step-by-step evolution, planned future, and "no disruption" onboarding.
- Friendly orientation affordances: "You are here" badge in ecosystem cross-links; "Open position" badges for hiring transparency.
- 404 continues the journey metaphor: "404 — This page isn't part of the journey" with buttons to homepage and contact.

## Visual design & UX direction

- Brand accent: orange for highlights/current states; dark cards paired with orange ring for emphasis; dark navy for delivered/completed states.
- Shared "Explore the ecosystem" cross-links (SolutionCrossLinks) on Home, Business, Apps, Pro, AI, Serve, IoT. Inactive cards white; only current page's card dark with orange ring + "You are here" badge (past bug: per-card custom dark styling on Apps).
- Navbar logo: "Minchi HQ" wordmark with "A Keenfor Company" in small italic letters, thin divider; hidden on very small screens to avoid crowding mobile header; appears in navbar and footer.
- About roadmap: milestone card grid (2023–2028) with big year, status, title, progress bar; delivered years dark navy, 2026 "Next up" with orange ring, future years light; small legend. Client-edited copy — confirmed.
- 90-day section (Listen & map, Set up & absorb, Run & refine, Own the clarity, "Start your 90 days" CTA) — client-edited, confirmed.
- About leadership: Founder & CEO full-width dark feature card; COO/CIO/CRO in second row. Bidirectional anchor links: chief cards → teams (COO→Operate, CIO→Create, CRO→Accelerate), teams link back. Implemented via `leaderId`/`leaderName` data fields.
- Leadership profile modals: reusable popup (role, bio, LinkedIn + email buttons); close via X, backdrop, Escape; background scroll lock.
- Contact page deliberately minimal: main form + WhatsApp side panel only. Do not re-add quick contact cards, details strip, or "Follow Minchi" block.
- Work With Us page: vacancy cards (team, type, location, summary, "Apply now" anchor pre-selecting role), application form, culture cards (4), hiring-promise panel, three-team recap. Vacancy detail popups reuse the modal pattern (X/backdrop/Escape, scroll lock) with dark header, description, responsibilities, requirements, "Apply for this role" handoff to form.
- Application form mirrors Contact form: name, email, phone, LinkedIn, role dropdown (incl. "General application"), required CV (PDF/Word), optional note; emailed with CV attachment, same bot protection, success screen.
- Solution page heroes use custom SVG illustrations in shared style (shared gradient, soft shadow, animation classes); IoT hero: central hub with four sensor groups (cold rooms, energy meters, guest spaces, instant alerts) and animated light pulses along connections, like the AI hero.
- IoT woven site-wide: Solutions dropdown, footer Solutions list, homepage pillars (five parts, IoT card "Connected operations" between AI and Pro), SolutionCrossLinks. Solutions dropdown closes after selecting a page.
- Content data lives in inline arrays near other page content arrays.
- Watch for unescaped apostrophes in JSX strings — build breakers before.
- Unknown routes show a dedicated 404 page.

## Decisions, constraints & rationale

- SolutionCrossLinks is the single source of truth for cross-page navigation; active state derived from current page/route.
- Roadmap card grid chosen after client rejected compact-row timeline.
- Leadership hierarchy expressed spatially + bidirectional anchor links; modals add depth without cluttering cards.
- Vacancy popups reuse the leadership modal pattern for consistency.
- Contact rolled back at client request — keep it lean.
- Work page replicates Contact form patterns per "follow the existing site" instruction.
- EcosystemDiagram is unused; homepage pillars + footer are the places to update when adding a new solution.
- Share preview images fixed (Minchi logo, duplicate OG removed) — social sharing must show the logo.
- Client edits their own copy for major sections (roadmap, 90-day plan); treat client-edited sections as authoritative; don't rewrite unasked.
- Modal social links are placeholders (company LinkedIn, info@ email) until real per-member URLs arrive.
- Prefer full clean rewrites over incremental edits when a file gets unstable (past mangled About file).
- Build can time out on long runs — retry with a longer window.

## Open questions & assumptions

- IoT page copy (hero, sections, cards) is assistant-drafted — client must review.
- Vacancy popup content (descriptions, responsibilities, requirements) is drafted placeholder — client must correct.
- Work page job listings are sample content (CRO, Information Officer, Software Engineer, Growth Associate); "General application" kept as fallback.
- Client has not yet reviewed the Work page (incl. vacancy popups) or the IoT page/new hero.
- Roadmap card grid and leadership link behavior not yet visually verified by client.
- Active-page detection for SolutionCrossLinks (route vs. prop) not explicitly confirmed.
- Real LinkedIn URLs and per-member emails still needed for leadership modals.
- New sections/bios should be flagged as drafts; major existing copy is client-confirmed.