---
target: src/app/page.tsx
total_score: 34
p0_count: 0
p1_count: 1
timestamp: 2026-06-16T17-15-18Z
slug: src-app-page-tsx
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | No active section indicator in sticky nav across 6 sections |
| 2 | Match System / Real World | 4 | Natural PT-BR copy, recognizable icons, domain-appropriate language |
| 3 | User Control and Freedom | 3 | ESC closes menu, anchor nav works; no back-to-top on long scroll |
| 4 | Consistency and Standards | 4 | Full design system applied: btn classes, color tokens, radius scale |
| 5 | Error Prevention | 3 | Read-only portfolio; minimal exposure; mailto may fail on some devices |
| 6 | Recognition Rather Than Recall | 4 | All elements labeled; skill chips icon+name; social links text-labeled |
| 7 | Flexibility and Efficiency | 3 | ESC, smooth scroll, anchor nav; no skip-to-content link |
| 8 | Aesthetic and Minimalist Design | 4 | Every element earns its pixel; strip is admirably spare |
| 9 | Error Recovery | 3 | Alt text, SVG fallbacks; mostly N/A for read-only portfolio |
| 10 | Help and Documentation | 3 | NDA note ("Capturas disponíveis em entrevista") is strong inline doc |
| **Total** | | **34/40** | **Good — address weak areas, solid foundation** |

## Anti-Patterns Verdict

**Does this look AI-generated?**

**LLM assessment**: No immediate tells. The "Signal in the Dark" brand concept is committed and consistent — absolute void background, ember orange signal accent, blur-dissolve h1 entrance, particle canvas depth. The project panels break the template: the NDA credential design (padlock + dot grid + sector badge) and the Vag pipeline SVG diagram are evidence-based and non-generic. The stat strip is intentionally bare (post-distill). Section headers use a gradient underline accent, not the typical AI eyebrow pattern. The Contact copy is declarative ("Canal aberto. Sem filtros.") not performative.

One soft tell: the About section bio ("Olá! Sou Carlosho, desenvolvedor Full Stack com mais de 5 anos de experiência...") reads closer to a default LinkedIn summary than the page's own brand voice. The hero is distinctive; the bio is not.

**Deterministic scan**: Exit 0 — clean. No anti-patterns detected across all components and globals.css after this session's polish pass. Previously flagged findings (layout-transition, skill-chip radius, proj-evidence border) were resolved or registered as intentional ignores.

**Visual overlays**: Browser automation not available. Fallback: CLI scan is authoritative — 0 findings.

## Overall Impression

The brand is landed. The visual system is coherent, the animations are purposeful, the copy is mostly sharp. The single biggest problem is conversion: a recruiter lands, finds 0 clickable projects (one NDA-locked, one in development), scans a static skill chip list with no depth signal, and has nowhere to go except the Contact section. The design is excellent; the proof is thin.

## What's Working

**1. The hero sequence.** The `signalIn` blur-dissolve on the h1, the ember signal sweep line, the particle canvas, and the sequential `fadeUp` on role→copy→CTAs compose a premium entrance that communicates the brand instantly. "Do banco ao browser. Do zero ao ar." is tight and specific.

**2. The project evidence approach.** Using NDA credential design + pipeline SVG instead of screenshots avoids the "could be stock photos" failure mode. The PipelineSvg is the portfolio's most technically ambitious UI element — it communicates architecture at a glance.

**3. The animation system.** Expo easing (`--ease-expo: cubic-bezier(0.16, 1, 0.3, 1)`) applied system-wide, blur-dissolve reveals instead of opacity-only, cleared stagger delays after entrance, and proper reduced-motion/mobile handling. No animation feels gratuitous.

## Priority Issues

**[P1] No active section indicator in the sticky nav**
- **Why it matters**: The page has 6 sections and scrolls deeply. A recruiter scanning non-linearly has no anchor — they don't know where they are in the page flow. The nav links are the primary orientation tool but they're passive.
- **Fix**: Add a `data-section` attribute to each section. In Navbar.tsx, run a secondary IntersectionObserver (separate from RevealObserver) that adds an `active` CSS class to the matching nav link. In globals.css, style `.nav-link.active::after { transform: scaleX(1); }` — the existing gradient underline becomes the active indicator.
- **Suggested command**: `/impeccable adapt`

**[P2] Both projects are dead ends for a recruiter**
- **Why it matters**: The portfolio's conversion goal is "hire me." A recruiter clicks the NDA card — nothing happens. Checks the Vag card — no link, no demo, no GitHub. The portfolio has 0 proof-of-work that can be clicked. This is the design problem, not a content problem: the cards need a forward path even under NDA constraints.
- **Fix**: NDA project — add a CTA button: "Solicitar acesso → entrevista" (links to the Contact section). Vag project — add a GitHub link if the repo is public, or a "Roadmap" tag indicating what's coming. At minimum, each proj-row needs one outbound affordance.
- **Suggested command**: `/impeccable craft projetos`

**[P2] About section copy doesn't match brand voice**
- **Why it matters**: "Olá! Sou Carlosho, desenvolvedor Full Stack com mais de 5 anos de experiência em sistemas empresariais..." is a LinkedIn summary embedded in a "Signal in the Dark" portfolio. The hero is declarative and specific; the bio is descriptive and conventional. The visitor's emotional momentum drops on entering About.
- **Fix**: Rewrite the opening paragraph to match the declarative register. Model: "Escrevo sistemas que funcionam de verdade. Backend robusto, mobile offline-first, arquitetura que aguenta. 5+ anos entre Java e bytes OBD2." Keep paragraphs 2–3 (they carry facts); punch the first.
- **Suggested command**: `/impeccable clarify sobre`

**[P2] Skills section has no proficiency or seniority signal**
- **Why it matters**: The skill chips show 33 technologies at equal visual weight. "Java 8–21" and "HTML5" appear as equals. A technical recruiter can't extract "what is this person actually senior in?" — the list reads as a resume spray instead of a portfolio signal.
- **Fix**: Split skills into tiers: a primary section (5-7 chips at full opacity, perhaps with a subtle ember glow or weight distinction) and a secondary/familiar section (remaining, at `--muted` opacity). Or add a simple row label: "Proficiente em:" vs "Familiaridade com:". The categorized layout already partially does this (backend vs. tools) — lean into that grouping harder.
- **Suggested command**: `/impeccable layout skills`

**[P2] ParticleCanvas blurry on Retina / no mobile optimization**
- **Why it matters**: `canvas.width = window.innerWidth` without device pixel ratio scaling means particles are rendered at 1x into a 2x display buffer — visually blurry on all Retina devices (iPhone, MacBook). At 80 particles with O(n²) line-drawing, mobile devices run the full computation load regardless of screen size.
- **Fix**: In ParticleCanvas.tsx, scale canvas buffer by `window.devicePixelRatio`: `const dpr = window.devicePixelRatio || 1; canvas.width = W * dpr; canvas.height = H * dpr; ctx.scale(dpr, dpr);` — keep `W` and `H` in CSS pixels for particle math. Also: cap particle count at `Math.min(80, window.innerWidth < 768 ? 40 : 80)` for mobile.
- **Suggested command**: `/impeccable optimize`

## Persona Red Flags

**Jordan (First-Timer — non-technical recruiter or potential client)**

Primary action: land, scan, decide whether to contact.

- Reads the hero → "Do banco ao browser" is punchy but not immediately clear for a non-technical reader. No subtitle or role label reinforces "developer."
  Wait — "Full Stack Developer" in muted text below the name handles this. ✓ Not a red flag.
- Reaches the About section → 3 paragraphs of dense prose. Jordan scans. Remote work availability is buried in paragraph 3, sentence 1.
- Reaches Projects → NDA card (can't see). Vag card ("Em desenvolvimento" — not done). Neither has a link. Jordan has seen no actual work.
- Reaches Contact → "Canal aberto. Sem filtros." — what does Jordan do here? They have 5 social links and an email. The lack of a simple contact form means Jordan must initiate an email/LinkedIn DM. Some will drop off.

**Riley (Stress Tester — technical recruiter or senior dev)**

Primary action: verify credibility, check the technical depth.

- Tries to interact with both project cards — no links, no actions, no modals. Two dead ends.
- Reads the Vag project stack: "Java 25 · Spring Boot 4.1 · WebFlux · LangChain4j · GPT-4o · Kafka · Next.js 15 · InfluxDB · Redis · Kubernetes." These are very recent versions (Java 25 is not yet released as of 2026). A discerning technical reviewer may question whether these are production-tested or aspirational. No Git link to validate.
- Notices `dangerouslySetInnerHTML` in the Grupo Tracker experience item (static content, but the pattern is visible in source).
- Inspects image alt attributes: avatar `alt="Carlosho"` ✓, skill icons `alt="" aria-hidden="true"` ✓.
- Checks keyboard nav: Tab through page, focus ring is visible. ✓ Mobile menu Escape closes correctly. ✓

**Casey (Distracted Mobile User at 375px)**

Primary action: quick scan on phone one-handed.

- Hero looks correct at 375px: h1 clamps to 3rem (~48px). ✓ Nav hamburger works. ✓
- About: avatar + text stack to single column. ✓
- Contact card: `padding: "3.5rem"` = 56px on each side. With outer section padding of 2rem = 32px total, the card content area at 375px = 375 - 64 - 112 = 199px. The social button "🐙 GitHub Corporativo" (~180px at `.88rem`) nearly fills one row. With `gap: "1rem"` between buttons, the layout wraps to single-column — functional but cramped.
- Particle canvas: 80 particles + O(n²) line-drawing runs at full intensity on mobile. Reduced-motion skips entirely, but a mobile user without `prefers-reduced-motion` set runs the full canvas animation.

## Minor Observations

- The footer emoji `🔥` is tonally slightly off — the brand is "Signal in the Dark" (precise, purposeful), not playful fire. Consider replacing with `·` followed by an ember accent span: `Feito com <span style="color: var(--accent)">sinal</span> por Carlosho · 2026`.
- `dangerouslySetInnerHTML` in Experience.tsx for the Grupo Tracker entry is a code smell. The content is static (no XSS risk), but it would be cleaner as a structured data format.
- The About section avatar `alt="Carlosho"` is acceptable for a profile photo (identifies the person). A more descriptive alt would be "Foto de perfil de Carlosho".
- `.nav-mobile-link:focus { color: var(--accent); outline: none; }` — removing outline on focus could harm keyboard users who interact with the mobile menu. Should be `outline: 2px solid var(--accent); outline-offset: 4px` instead of `outline: none`.
- ParticleCanvas sets `canvas` height to `window.innerHeight` (viewport height), but the page is much taller. The canvas is `position: fixed`, so this is correct — but on long pages, the particle canvas only covers the viewport, not the full scroll. Intentional and correct. ✓
- Skills section `maxWidth: "1100px"` vs all other sections at `"1000px"` — minor inconsistency for a wider grid layout. Acceptable.

## Questions to Consider

- "The portfolio has 0 linked projects. Is there any public work (GitHub repo, live site, demo) that could be added as a third project card?"
- "Should the About section match the declarative brand voice of the hero, or does the biographical format serve a different type of reader?"
- "What would happen if Projects appeared before Skills and Experience? The strongest evidence (Vag pipeline SVG) is currently buried 4 sections deep."
