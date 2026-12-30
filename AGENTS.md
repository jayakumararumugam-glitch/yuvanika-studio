# AGENTS.md — Permanent Development Guidelines for Yuvanika Studio Revamp

## Project Positioning
**Yuvanika Studio — We Make Brands Impossible to Ignore.**

## Business Divisions
1. **Yuvanika Creative** — Cinematic motion design, AI ad production, brand identity systems, and visual storytelling.
2. **Yuvanika Digital** — High-performance 3D WebGL experiences, Next.js web platforms, and e-commerce web engineering.
3. **Yuvanika Intelligence** — Custom AI workflows, voice/chat agents, and intelligent operational automation.

## Design Direction
Premium, modern, futuristic, and sophisticated. Emphasizing clean typography, sleek cards, subtle glow accents, dark mode contrast harmony, and responsive spatial layouts.

## Development Rules
- Preserve existing architecture wherever practical.
- Reuse existing components (`src/components/`, `src/components/ui/`, `src/components/commercial/`).
- Follow consistent design tokens (Tailwind utility classes, CSS variables).
- Mobile-first responsive development across all viewports.
- Prioritise performance (Core Web Vitals tuning) and accessibility (ARIA attributes, semantic HTML).
- Avoid unnecessary dependencies (use existing libraries: Next.js, React, Tailwind, Three.js, Prisma, Zod).
- Never fabricate testimonials, clients, or results.
- Preserve working database and API integrations (Prisma, SQLite/LibSQL).
- Never expose API keys or credentials.

## Workflow
- Follow the approved website revamp blueprint.
- Work phase by phase.
- Review the implementation plan before major changes.
- Test after every phase (`npm test`, `npm run typecheck`, `npm run build`).
- Provide a summary of modified files.
- Do not proceed to the next phase without approval.
- Never deploy without explicit permission.
