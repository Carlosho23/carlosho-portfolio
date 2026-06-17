---
timestamp: 2026-06-16T16-14-25Z
slug: src-app-page-tsx
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | "Disponível" pulse dot is good; active nav section not indicated while scrolling |
| 2 | Match System / Real World | 3 | Natural Portuguese throughout; "// cases" label slightly jargon-y |
| 3 | User Control and Freedom | 3 | Fixed nav lets users jump sections freely; single-page = minimal risk |
| 4 | Consistency and Standards | 3 | Tight system; contact social buttons use 10px radius vs. 8px everywhere else |
| 5 | Error Prevention | 3 | External links have rel="noopener noreferrer"; no forms to validate |
| 6 | Recognition Rather Than Recall | 3 | All buttons labeled, social icons have text, nav labels clear |
| 7 | Flexibility and Efficiency | 2 | No keyboard shortcuts, no section skip links; appropriate for portfolio scope |
| 8 | Aesthetic and Minimalist Design | 3 | Clean dark system; stat strip and emoji in headings are mild noise |
| 9 | Error Recovery | 2 | Static site with external links — no feedback if a link is broken |
| 10 | Help and Documentation | 2 | Appropriate for a portfolio; contact channels clearly surfaced |
| **Total** | | **26/40** | **Acceptable — targeted fixes will push this to Good** |

## Anti-Patterns Verdict

**LLM assessment**: No — but with asterisks. Palette is committed and unusual, hero is name-first, skills categorized as rows, timeline is content-dense. What still reads as template: stat strip (hero-metric pattern at quarter-scale), emoji in headings (👋 in h3, emoji social labels), contact copy breaks brand voice.

**Deterministic scan — 6 findings, 5 true positives:**
- Contact.tsx:65 border-radius 10px → should be 8px (button token)
- Navbar.tsx:37 transition: padding → layout property animation (minor)
- Projects.tsx:82 #22c55e18 / #22c55e33 → green status tints undocumented (text color #86efac IS in DESIGN.md)
- globals.css:25 border-radius 2px → false positive (scrollbar thumb, intentional)
- globals.css:73 border-radius 6px → chip component, undocumented token

No browser overlay — CLI scan only.

## Overall Impression

Brand identity is real. The problem is the projects section doesn't earn the rest of the page. A recruiter reads the impressive experience timeline and wants to SEE something — the projects section shows two cards with no screenshots, no links, and one anonymous entry.

## What's Working

1. Hero reads as a declaration, not a pitch. Name-first, signal line, left-aligned, "Disponível" pulse dot as live signal.
2. Experience timeline is the strongest content: real jobs, specific technology migrations (Scott 1.0 → 2.0), real impact at code level.
3. Skills categorization tells a story: 6 labeled rows show depth distribution (Backend-heavy, solid Frontend, good Tools) — a character, not a list.

## Priority Issues

**[P1] Projects section: zero evidence, one anonymous project**
- Why: Recruiters want to SEE work. "Projeto Interno" is unverifiable. Vag has stack detail but no visual output. No links, no screenshots.
- Fix: Screenshot or mockup for at least one project. "Projeto sob NDA — capturas disponíveis em entrevista" for the first. Visual preview for Vag.
- Command: /impeccable craft projects

**[P1] Mobile nav overflows at narrow viewports**
- Why: 5 nav links at .88rem with 2rem gap overflows at 360-375px. No hamburger menu.
- Fix: Add hamburger toggle for viewports under 640px.
- Command: /impeccable adapt

**[P2] Reveal animation: elements flash invisible on scroll**
- Why: RevealObserver adds .visible immediately; animation: revealIn with fill-mode: both starts at opacity: 0, causing a flash for both above- and below-fold elements.
- Fix: Use transition approach instead of animation. Set opacity: 0; transform: translateY(24px) on .reveal, opacity: 1; transform: none on .reveal.visible.
- Command: /impeccable animate

**[P2] Stat strip: weak claims as metrics**
- Why: "20 tecnologias dominadas" directly above the skills section. "3 empresas" unusual to foreground. Animated count-up is a dev portfolio trope.
- Fix: Remove or replace with one specific, surprising claim only Carlosho can make.
- Command: /impeccable distill

**[P2] Contact section copy breaks brand voice**
- Why: "Me chama que a gente conversa!" and 👋 in heading vs. "Do banco ao browser. Do zero ao ar." — different registers. PRODUCT.md: "No hire me energy."
- Fix: Single declarative statement. Remove 👋 from heading.
- Command: /impeccable clarify

## Persona Red Flags

**Recrutador Técnico (project-specific)**: Impressed by timeline, stops at Projects — can't verify any work visually. High risk of not contacting.

**Casey (Mobile)**: Nav cramped or overflowing at 360px. May never reach the Experience section.

**Jordan (First-Timer)**: Can't validate claims — no viewable work output in the projects section.

## Minor Observations

- SectionHeader tag prop is dead code (accepted but never rendered — all callers pass // sobre mim etc.)
- Green status badge tints (#22c55e18, #22c55e33) should be added to DESIGN.md
- Contact social buttons borderRadius 10px → 8px
- h2 elements missing text-wrap: balance
- Navbar padding transition animates layout property
