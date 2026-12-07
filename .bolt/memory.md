# Project memory

## Product intent & audience

- Project is "Minchi" — a product ecosystem with a multi-page marketing site (Vite + React) covering: Home, About, Business, Apps, Pro, AI, Serve, Contact.
- Audience: visitors exploring the Minchi product suite; About tells the company/product evolution story; Contact collects inquiries.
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
- **Leadership profile modals**: every leadership card (CEO + chiefs) is clickable and opens a reusable popup modal showing role, a longer full biography, and social link buttons (LinkedIn + email). Close via X, backdrop click, or Escape; background page stays static (no scroll). CRO modal mentions Accelerate Team and the open/hiring status. Modal bios are richer than card text.
- Contact page reverted to minimal: main form + WhatsApp side panel only. Do not re-add quick contact cards, details strip, or "Follow Minchi" social block.
- Content data lives in inline arrays near other page content arrays.
- Unknown routes show a dedicated 404 page instead of silently rendering the homepage.

## Decisions, constraints & rationale

- SolutionCrossLinks is the single source of truth for cross-page navigation; active state derived from current page/route.
- Roadmap moved to a card grid for stronger visual appeal after client rejected the compact-row timeline.
- Leadership hierarchy expressed spatially (CEO top, chiefs second layer) and reinforced with bidirectional anchor links to team groups; modals add depth without cluttering cards.
- Contact was deliberately rolled back at client request — keep it lean.
- Share preview images (Facebook/WhatsApp/X) fixed: Minchi logo used, duplicate OG setting removed — social sharing must show the logo, not a broken image.
- Client edits their own copy for major content sections (roadmap, 90-day plan); don't rewrite these without being asked — treat client-edited sections as authoritative.
- Modal social links currently placeholder: LinkedIn points to company page, email uses the info@ address — real per-member URLs/emails pending from client; swap in when provided.
- A partial-edit attempt once mangled the About page file; it was cleanly rewritten — prefer full clean rewrites over incremental edits when a file gets unstable.

## Open questions & assumptions

- Redesigned roadmap card grid and leadership link behavior not yet visually verified by the client.
- Active-page detection mechanism for SolutionCrossLinks (route vs. prop) not explicitly confirmed.
- Real LinkedIn URLs and email addresses for each leadership member still needed to replace modal placeholders.
- All major copy is client-confirmed (roadmap, 90-day plan); remaining placeholder risk is low but new sections (e.g. modal bios) should still be flagged as drafts pending client review.