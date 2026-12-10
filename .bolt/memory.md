# Project memory

## Product intent & audience

- Project is "Minchi" — a product ecosystem with a multi-page marketing site (Vite + React) covering: Home, About, Business, Apps, Pro, AI, Serve, Work (Work With Us), Contact.
- Audience: visitors exploring the Minchi product suite; About tells the company/product evolution story; Contact collects inquiries; Work is the careers page for job vacancies and CV applications.
- Homepage messaging includes a "90 days to transformed" narrative: business transformation in 90 days, step by step, with zero disruption to the client's running business.

## Brand personality & voice

- Forward-looking, growth-oriented voice emphasizing step-by-step evolution, planned future, and "no disruption" onboarding.
- Friendly UX affordances like a "You are here" badge to orient users within the ecosystem.
- Team roles shown with "Open position" badges for hiring transparency.
- 404 page continues the journey metaphor: "404 — This page isn't part of the journey" with buttons to homepage and contact.

## Visual design & UX direction

- Brand accent: orange for highlights/current states; dark cards paired with orange ring for emphasis.
- Shared "Explore the ecosystem" cross-links section (SolutionCrossLinks) on Home, Business, Apps, Pro, AI, Serve. Rule: inactive cards white; only the current page's card is dark with orange ring + "You are here" badge. Avoid per-card custom dark styling (past bug on Apps).
- About roadmap: bold milestone card grid — six cards (2023–2028) with big year, status, milestone title, progress bar. Delivered years dark navy; 2026 highlighted as current "Next up" with orange ring; future years light. Small legend explains color coding. Client-edited copy — treat as confirmed.
- 90-day section (four phases: Listen & map, Set up & absorb, Run & refine, Own the clarity, closing with "Start your 90 days" CTA) — client-edited, confirmed copy.
- About leadership: Founder & CEO as full-width dark feature card on top; COO, CIO, CRO in a second row of three. CRO keeps "Open position" badge.
- Leadership ↔ team linking: chief cards have "Leads the …" anchor links scrolling to their team (COO → Operate Team, CIO → Create Team, CRO → Accelerate Team); team cards link back up ("Led by the …"). Implemented via `leaderId`/`leaderName` fields in the data arrays.
- Leadership profile modals: clickable cards open a reusable popup modal with role, longer biography, and social link buttons (LinkedIn + email). Close via X, backdrop, or Escape; background scroll locked. CRO modal references Accelerate Team and hiring status.
- Contact page reverted to minimal: main form + WhatsApp side panel only. Do not re-add quick contact cards, details strip, or "Follow Minchi" social block.
- **Work With Us page**: navbar entry between About and Contact (desktop + mobile). Sections: job vacancy cards (team, job type, location, summary, "Apply now" anchor to form that pre-selects the role), application form, "What it's like to work here" culture cards (4), hiring-promise side panel, three-team recap. Job data edited inline in the page file.
- **Vacancy detail popups**: each vacancy card has a "View details" modal (same pattern as leadership modals: X, backdrop, Escape close, background scroll lock) showing dark header banner with team/type/location, full role description, "What you'll do" responsibilities list, "What we're looking for" requirements list, and an "Apply for this role" button that closes the modal, jumps to the form, and pre-selects the role. Card "Apply now" links unchanged.
- Application form mirrors Contact form: name, email, phone, LinkedIn link, role dropdown (includes "General application"), required CV attach (PDF/Word), optional "Why Minchi?" note; emailed including CV attachment, same bot protection, success screen on submit.
- Content data lives in inline arrays near other page content arrays.
- Watch for unescaped apostrophes in JSX strings — they have broken the build before.
- Unknown routes show a dedicated 404 page instead of silently rendering the homepage.

## Decisions, constraints & rationale

- SolutionCrossLinks is the single source of truth for cross-page navigation; active state derived from current page/route.
- Roadmap moved to a card grid for stronger visual appeal after client rejected the compact-row timeline.
- Leadership hierarchy expressed spatially (CEO top, chiefs second layer) and reinforced with bidirectional anchor links to team groups; modals add depth without cluttering cards.
- Vacancy popups reuse the established leadership modal pattern for behavioral consistency and apply handoff from inside the popup.
- Contact was deliberately rolled back at client request — keep it lean.
- Work page built by replicating Contact form patterns (email delivery, spam protection, styling) per "follow the existing site" instruction.
- Share preview images (Facebook/WhatsApp/X) fixed: Minchi logo used, duplicate OG setting removed — social sharing must show the logo, not a broken image.
- Client edits their own copy for major content sections (roadmap, 90-day plan); don't rewrite these without being asked — treat client-edited sections as authoritative.
- Modal social links currently placeholder: LinkedIn points to company page, email uses the info@ address — real per-member URLs/emails pending from client; swap in when provided.
- A partial-edit attempt once mangled the About page file; it was cleanly rewritten — prefer full clean rewrites over incremental edits when a file gets unstable.

## Open questions & assumptions

- Vacancy popup content (role descriptions, responsibilities, requirements) is assistant-drafted placeholder — client must review/correct to reflect actual roles.
- Work page job listings are sample content (CRO, Information Officer, Software Engineer, Growth Associate) — client must replace with real vacancies; "General application" dropdown option kept as fallback.
- Client has not yet reviewed the Work page (including new vacancy popups).
- Redesigned roadmap card grid and leadership link behavior not yet visually verified by the client.
- Active-page detection mechanism for SolutionCrossLinks (route vs. prop) not explicitly confirmed.
- Real LinkedIn URLs and email addresses for each leadership member still needed to replace modal placeholders.
- Modal bios and other new sections should be flagged as drafts pending client review; major existing copy is client-confirmed.