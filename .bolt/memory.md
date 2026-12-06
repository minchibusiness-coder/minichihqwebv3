# Project memory

## Product intent & audience

- Project is "Minchi" — a product ecosystem with a multi-page marketing site (Vite + React) covering: Home, About, Business, Apps, Pro, AI, Serve.
- Audience: visitors exploring the Minchi product suite; About page tells the company/product evolution story.
- Roadmap narrative (inferred from About content): Minchi Business (2023), Minchi Apps (2024), Minchi Pro (2025), Minchi AI (2026), a unified connected experience (2027), scaling beyond borders (2028). Completed milestones rendered as solid cards; future ones as dashed-outline/planned.

## Brand personality & voice

- Forward-looking, growth-oriented brand voice; emphasizes step-by-step evolution and a planned future ("we evolve and developed step by step", "we already planned next years").
- Uses friendly UX affordances like a "You are here" badge to orient users within the ecosystem.

## Visual design & UX direction

- Brand color includes orange (used for accent/ring highlights); dark card styling paired with orange ring for emphasis.
- Shared "Explore the ecosystem" cross-links section (SolutionCrossLinks component) appears on Home, Business, Apps, Pro, AI, and Serve pages; active page's card is highlighted (dark + orange ring + "You are here" badge) as a wayfinding pattern.
- Roadmap on About: timeline layout after the "MinchiHQ" section, with alternating cards on wide screens; filled dots for completed steps, dashed outlines for planned ones.
- Content data lives in arrays near other page content arrays (pattern: inline data arrays in page/component files).

## Decisions, constraints & rationale

- Implemented ecosystem highlighting by reusing the existing shared SolutionCrossLinks component rather than building per-page sections — single source of truth for cross-page navigation.
- Active-card state derived from the current page/route.
- Roadmap placed after the MinchiHQ story on About to follow the narrative arc (story → evolution → future).

## Open questions & assumptions

- Alternating roadmap card layout on wide screens has not been visually verified — needs a quick preview check.
- Exact roadmap year/theme details came from assistant-authored content arrays; confirm they match the client's actual plans.
- Active-page detection mechanism (route vs. prop) not explicitly confirmed.