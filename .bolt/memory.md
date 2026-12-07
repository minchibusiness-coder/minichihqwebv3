# Project memory

## Product intent & audience

- Project is "Minchi" — a product ecosystem with a multi-page marketing site (Vite + React) covering: Home, About, Business, Apps, Pro, AI, Serve, Contact.
- Audience: visitors exploring the Minchi product suite; About tells the company/product evolution story; Contact collects inquiries.
- Homepage messaging includes a "90 days to transformed" narrative: business transformation in 90 days, step by step, with zero disruption to the client's running business.
- Roadmap narrative (assistant-authored placeholders, awaiting client confirmation): Business (2023), Apps (2024), Pro (2025), AI (2026), connected experience (2027), scaling beyond borders (2028).

## Brand personality & voice

- Forward-looking, growth-oriented voice emphasizing step-by-step evolution, planned future, and "no disruption" onboarding.
- Friendly UX affordances like a "You are here" badge to orient users within the ecosystem.
- Team roles shown with "Open position" badges for hiring transparency.
- 404 page continues the journey metaphor: "404 — This page isn't part of the journey" with buttons to homepage and contact.

## Visual design & UX direction

- Brand accent: orange for highlights/current states; dark cards paired with orange ring for emphasis.
- Shared "Explore the ecosystem" cross-links section (SolutionCrossLinks) on Home, Business, Apps, Pro, AI, Serve. Rule: inactive cards white; only the current page's card is dark with orange ring + "You are here" badge. Avoid per-card custom dark styling (past bug on Apps).
- About roadmap (redesigned): bold milestone card grid — six cards (2023–2028) with big year, status, milestone title, progress bar. Delivered years dark navy; 2026 highlighted as current "Next up" with orange ring; future years light. Small legend explains color coding. Replaces earlier compact-row layout (client found it unsatisfying).
- About leadership: Founder & CEO as full-width dark feature card on top; COO, CIO, CRO in a second row of three. CRO keeps "Open position" badge.
- Leadership ↔ team linking: chief cards have "Leads the …" anchor links scrolling to their team (COO → Operate Team, CIO → Create Team, CRO → Accelerate Team); team cards link back up ("Led by the …"). Implemented via `leaderId`/`leaderName` fields in the data arrays.
- About sections removed (earlier rounds): "Professional network" and "Business. Apps. Pro. One ecosystem."
- Contact page reverted to minimal: main form + WhatsApp side panel only. Do not re-add quick contact cards, details strip, or "Follow Minchi" social block.
- Homepage has a four-phase "90 days" section (after "Why businesses choose Minchi"): Listen & map (1–15), Set up & absorb (16–45), Run & refine (46–75), Own the clarity (76–90), each with three concrete points; closes with "Start your 90 days" CTA. Phase details are assistant placeholders.
- Content data lives in inline arrays near other page content arrays.
- A dedicated not-found (404) page exists; unknown routes show it instead of silently rendering the homepage.

## Decisions, constraints & rationale

- SolutionCrossLinks is the single source of truth for cross-page navigation; active state derived from current page/route.
- Roadmap moved to a card grid for stronger visual appeal after client rejected the compact-row timeline.
- Leadership hierarchy expressed spatially (CEO top, chiefs second layer) and reinforced with bidirectional anchor links to team groups.
- Contact was deliberately rolled back at client request — keep it lean.
- Share preview images (Facebook/WhatsApp/X) fixed: Minchi logo now used, duplicate OG setting removed — social sharing must show the logo, not a broken image.
- Unknown routes render the 404 page rather than the homepage.

## Open questions & assumptions

- Roadmap years/milestones and the 90-day phase copy/details are assistant-authored placeholders; client has been asked to send confirmed versions.
- Redesigned roadmap card grid and leadership link behavior not yet visually verified by the client.
- Active-page detection mechanism for SolutionCrossLinks (route vs. prop) not explicitly confirmed.