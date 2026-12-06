# Project memory

## Product intent & audience

- Project is "Minchi" — a product ecosystem with a multi-page marketing site (Vite + React) covering: Home, About, Business, Apps, Pro, AI, Serve, Contact.
- Audience: visitors exploring the Minchi product suite; About tells the company/product evolution story; Contact collects inquiries.
- Roadmap narrative (assistant-authored placeholders, awaiting client confirmation): Business (2023), Apps (2024), Pro (2025), AI (2026), connected experience (2027), scaling beyond borders (2028).

## Brand personality & voice

- Forward-looking, growth-oriented voice emphasizing step-by-step evolution and a planned future.
- Friendly UX affordances like a "You are here" badge to orient users within the ecosystem.
- Team roles shown with "Open position" badges for hiring transparency.

## Visual design & UX direction

- Brand accent: orange (used for ring highlights on the active card); dark card styling paired with orange ring for emphasis.
- Shared "Explore the ecosystem" cross-links section (SolutionCrossLinks) on Home, Business, Apps, Pro, AI, Serve. Styling rule: inactive cards are white; only the current page's card is dark with orange ring + "You are here" badge. A previous bug had Apps styled dark by default — fixed; avoid per-card custom dark styling.
- About roadmap: compact rows (year, status badge, title only — no descriptions); filled vs. dashed indicators for completed vs. planned milestones.
- About leadership: Founder & CEO positioned first (top-left); CRO card next to CIO, marked "Open position".
- About sections removed: "Professional network" and "Business. Apps. Pro. One ecosystem." Page flows from team sections into the closing statement.
- Contact page includes: main form, quick contact cards (WhatsApp, email, "Partner with us" → Minchi Pro), a details strip (response time, hours, audience), and a "Follow Minchi" social block.
- Content data lives in inline arrays near other page content arrays.

## Decisions, constraints & rationale

- Reused shared SolutionCrossLinks as single source of truth for cross-page navigation; active state derived from current page/route.
- Roadmap placed after the MinchiHQ story on About (story → evolution → future).
- Roadmap compacted to rows to reduce visual weight on About.
- Contact expanded with extra channels/blocks to increase conversion touchpoints.

## Open questions & assumptions

- Roadmap years/themes are placeholders; need client's actual plans.
- Alternating/compact roadmap layout not visually verified — needs preview check.
- Active-page detection mechanism (route vs. prop) not explicitly confirmed.