---
target: src/app/page.tsx
total_score: 28
p0_count: 0
p1_count: 2
timestamp: 2026-06-16T22-45-15Z
slug: src-app-page-tsx
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Active nav underline + project status badges (Em desenvolvimento / Entregue / Open Source) solid. Particle canvas has no visible init state — acceptable for ambient BG. |
| 2 | Match System / Real World | 3 | Portuguese throughout, technical jargon appropriate for dev-recruiter audience. "Quem sou eu" is natural colloquial Portuguese but the weakest heading in the set. |
| 3 | User Control and Freedom | 3 | Sticky nav, ESC + overlay-close for mobile menu, body scroll lock, smooth scroll. No scroll-to-top button on a multi-section page. |
| 4 | Consistency and Standards | 3 | Design token system is cohesive. Two GitHub links with identical styling, different targets — no visual distinction. Emoji icons in Contact vs SVG icons everywhere else. "Next.js 14" in NDA project vs "Next.js" in Skills. |
| 5 | Error Prevention | 3 | Read-only portfolio — most error vectors absent. External links open in new tabs. No destructive interactions. |
| 6 | Recognition Rather Than Recall | 3 | Skill categories labeled in left column, project status visible, nav labels clear. Dual GitHub links require the user to remember which is personal vs corporate with no visual aid. |
| 7 | Flexibility and Efficiency | 2 | No skip-to-content link (WCAG 2.4.1 gap). No resume download CTA. No keyboard shortcuts or power-user paths beyond anchor nav. |
| 8 | Aesthetic and Minimalist Design | 3 | Atmospheric void + ember palette is strong. Well-organized skills. Rich project architecture SVGs. Contact 5-button flat grid creates visual noise. First project card is sparse against the backdrop of the other two. |
| 9 | Error Recovery | 3 | Read-only portfolio; no form errors to recover from. External links safe. |
| 10 | Help and Documentation | 2 | Self-documenting by nature. Architecture SVGs have aria-labels. No resume visible in the fold. No contextual help needed, but the lack of a "download CV" path leaves a gap for recruiters. |
| **Total** | | **28/40** | **Good — solid foundation, clear addressable gaps** |

---

## Anti-Patterns Verdict

**Does this look AI-generated?**

**LLM Assessment:** No immediate reflex. "Signal in the Dark" concept is coherent and not a first-training-data response — dark void + ember orange rather than cream/sand/light-editorial. No gradient text, no side-stripe card borders, no identical icon-grid. The hero uses the developer's name as the primary display element rather than a headline stat or a role description leading the page. The portfolio architecture SVGs are a genuine differentiator: they communicate technical depth, not just stack logos.

Two moderate tells remain: (1) the Strip component below the hero ("5+ anos · 10+ projetos") is a subdued echo of the hero-metric template — subdued enough to avoid the ban but close to the pattern; (2) the Contact section's flat 5-button emoji grid reads as "placeholder LinkedIn template" rather than designed contact.

**Deterministic Scan:** Detector returned 0 findings across all modified files. This is the expected result after the polish pass — no registered anti-patterns, no unregistered slop detections. The false-positive registry (border-radius overrides for scrollbar thumb and hamburger spans, side-tab structural divider) remains correctly scoped.

**Visual Overlays:** Browser automation not available in this environment; no overlay injection attempted.

---

## Overall Impression

The portfolio is atmospheric and technically credible. The hero experience — blur-dissolve name entrance, ember signal line, particle field — creates a distinctive first impression that holds up against the "AI made that" test. The project section is the strongest part: architecture SVGs that show thinking, project status badges that signal honesty, and a clear progression from shipped to in-development.

The two biggest opportunities are at the ends: the opening project card (weak NDA placeholder) deflates the momentum built by the hero, and the closing contact section (5 equal emoji buttons) fails to convert that momentum into a clear action.

---

## What's Working

**1. Hero atmosphere and brand coherence.** The blur-dissolve entrance, ember orange signal line, and particle field all reinforce the "Signal in the Dark" brand without explaining it. The cascade — status badge → name → role → copy → CTAs — lands with correct hierarchy. This is the strongest section.

**2. Architecture SVGs in project cards.** The pipeline diagram (Vag) and hub-and-spoke topology (EAD) are the single most differentiating element in this portfolio. They communicate senior engineering thinking without a word of explanation. No other developer portfolio in the market would have these — they're a genuine tell that the author understands systems, not just syntax.

**3. Skill tier split (primary vs familiar).** The `familiar` chip treatment — muted color + 50% icon opacity — is subtle but meaningful. It shows epistemic honesty about depth of expertise without hiding breadth. This is a design-thinking decision, not a layout decision, and it reads that way.

---

## Priority Issues

**[P1] Contact section has no CTA hierarchy — 5 equal buttons cause decision paralysis**

- **What:** Five `btn-social` buttons rendered in a flex-wrap with identical styling. LinkedIn, GitHub Pessoal, GitHub Corporativo, Instagram, and E-mail are all the same visual weight.
- **Why it matters:** A hiring manager landing on this section must make a choice with no guidance. Decision paralysis increases abandon rate. LinkedIn is the professional primary channel; email is the direct-reach backup; GitHub is the portfolio deep-link. Instagram has no place in a developer's professional contact section.
- **Fix:** Elevate LinkedIn to a `btn-primary` or a visually distinct card with a LinkedIn icon SVG. Email as secondary ghost button. Both personal and corporate GitHub consolidated into one "Ver GitHub" link (or use one if the other is private). Remove Instagram. Result: 3 choices max, clear hierarchy.
- **Suggested command:** `/impeccable clarify contato`

**[P1] First project card is the weakest opener in a strong set**

- **What:** The NDA card ("Site Institucional") has one sentence of description ("Website institucional para clínica na área da saúde. Design system completo, páginas dinâmicas e SEO otimizado.") and 3 tech tags. Compared to the Vag card (rich stack detail, 6-row stack breakdown, animated pipeline SVG, 11 tags) and the EAD card (architecture diagram, 6-row stack, 10 tags + GitHub link), the opener card is a deflation.
- **Why it matters:** The first project card sets the expectation for the section. A recruiter scanning top-to-bottom sees "NDA — 3 tags" and may not scroll to the richer cards below. The NDA constraint doesn't require sparse description: outcomes, approach, and scope are all safe to reveal.
- **Fix:** Add 2–3 detail rows (matching the Vag/EAD `STACK TÉCNICO` pattern): e.g., "Performance: Core Web Vitals 95+", "SEO: Schema markup, Open Graph, sitemap", "Entregáveis: design system, 8 páginas, formulário de contato". The evidence zone already handles the NDA visually — the meta column can be richer.
- **Suggested command:** `/impeccable craft projetos` (enrich NDA card description)

**[P2] Emoji icons in Contact are inconsistent with the rest of the portfolio's SVG icon system**

- **What:** Contact buttons use emoji as icons (💼 LinkedIn, 🐙 GitHub Pessoal, 🐙 GitHub Corporativo, 📷 Instagram, ✉️ E-mail). Every other icon in the portfolio — skills, hero social buttons — uses SVG with precise styling.
- **Why it matters:** Emoji render inconsistently across OS/browser combinations (Apple emoji vs Windows emoji vs Android emoji look radically different). They can't be styled (color, size, filter). On a portfolio where "pixel-level consistency" is implied by the technical quality of the rest of the page, this is a visible downgrade. Also: two GitHub buttons using `🐙` looks like a copy-paste artifact.
- **Fix:** Replace emoji with proper SVG brand icons (LinkedIn, GitHub, Instagram, email) matching the `btn-social` visual system. Use the same icon sizing pattern as `skill-chip-icon` (20×20, flex-shrink: 0). This is a 15-minute fix that makes the Contact section feel part of the same product.
- **Suggested command:** `/impeccable polish contato`

**[P2] "Quem sou eu" heading breaks brand voice**

- **What:** The About section heading (rendered via SectionHeader) is "Quem sou eu" — the most generic About section title possible, and the only heading on the page that explains *who* instead of *what*. The bio below it ("Sistemas que ficam de pé quando vão pra produção...") is output-first and declarative. The heading is identity-first and generic.
- **Why it matters:** The heading is the first thing a reader sees in that section, and it telegraphs "standard developer About page" before the strong copy below has a chance to land. The brand voice is "do banco ao browser" (output, result, precision) — the heading should match.
- **Fix:** Change to something in the brand register: "O trabalho" / "Cinco anos sem rede" / "Quem fica de pé" — anything that leads with the same declarative energy as the bio. Or drop SectionHeader on About entirely and let the bio open cold, since the nav label ("Sobre") already contextualizes the section for anyone who scrolled here.
- **Suggested command:** `/impeccable clarify sobre`

**[P3] No skip-to-content link — keyboard accessibility gap**

- **What:** The fixed navbar has 5 links. A keyboard user (`Tab`) starting from the top of the page must tab through all 5 nav links before reaching any page content. WCAG 2.4.1 (Bypass Blocks) requires a mechanism to skip repeated navigation.
- **Why it matters:** This is a real barrier for screen reader users and keyboard-only users. It's also a quick fix.
- **Fix:** Add a visually-hidden "Ir para o conteúdo" anchor link as the first focusable element in the DOM, visible on `:focus`. One line of CSS + one link element in Navbar.tsx.
- **Suggested command:** `/impeccable harden`

---

## Persona Red Flags

**Jordan (HR / First-Timer):** Arrives at the hero, sees "Carlosho" in large type — distinctive name, but the role "Full Stack Developer" below it is in muted gray and easy to miss on a quick scan. The bio paragraph 1 is punchy but developer-jargon dense ("offline-first", "migrações de stack"). Jordan scrolls to Contact — five emoji-button links. Which one do I click? LinkedIn seems obvious but there's nothing visual to guide Jordan there first. Decision paralysis, Jordan closes the tab and moves on to the next portfolio which has a clear "📨 Entrar em contato" primary button.

**Riley (Senior Tech Lead / Recruiter with 10+ years):** Scans the NDA card first — "SAÚDE" sector tag, 3 generic tech tags, no depth. Slight disappointment. Scrolls to Vag — "Em desenvolvimento" badge, interesting concept but no ship. Scrolls to EAD — "Open Source" badge, GitHub link. Clicks GitHub. Lands on `github.com/Carlosho23` profile page, not a repo or org landing with all 8 EAD repos clearly grouped. Riley has to search. High-intent click, low-payoff landing. If the repos aren't well-organized on GitHub, Riley's impression of technical quality drops.

**Casey (Mobile User, 375px viewport, one-handed):** Hero loads, animations all disabled (correct choice for mobile). But the particle canvas is still rendering 40 particles continuously — minor battery cost, no visual payoff since the canvas has `opacity-35` and particles are barely visible on a bright outdoor screen. Contact section: 5 buttons wrap to 2–3 columns depending on button text length. "GitHub Corporativo" is the longest label and may force odd wrapping. Touch targets are all `btn-social` size — check: `.btn-social { padding: .7rem 1.4rem }` gives approximately 43px height, just under the 44px WCAG target on the shorter end.

---

## Minor Observations

- **Strip component** ("5+ anos de experiência · 10+ projetos entregues") is a subdued echo of the hero-metric template. As currently implemented it's just a credibility data strip, not a metric dashboard — fine as-is, but it skirts the pattern. If numbers get added, it tips over.
- **dangerouslySetInnerHTML in Experience.tsx** — The third timeline item uses `descHtml` with raw HTML containing `<strong>` and `<br/>` tags. This is fine for static content that you control, but it bypasses React's sanitization entirely. If this data ever becomes dynamic (CMS, API), this is an XSS vector.
- **Timeline stagger** — Only items 3 and 4 have stagger delays (`.tl-item.reveal:nth-child(3)` and `:nth-child(4)`). The first item (Controle da Mão) appears instantly, the second (Coletor) also appears instantly. There are only 3 items total, so the stagger fires on items 3 only — the third item is the Grupo Tracker entry. This is not wrong, but the stagger feels like it was designed for 4+ items.
- **`<article>` vs `<div>` on project cards** — The three project rows correctly use `<article>` semantic HTML. The Navbar uses `<nav>`. Good semantic hygiene across the board. No issues.
- **Contact card inner `<h3>`** — "Canal aberto." uses `h3` tag, which is appropriate since SectionHeader already established an `h2` for the section. Heading hierarchy is correct.

---

## Questions to Consider

- "The Contact section ends the portfolio — is the goal to get a LinkedIn connection, a recruiter email, or a GitHub follow? Design for one outcome, not five."
- "The NDA card is the first project a recruiter sees. Does it build confidence or create doubt? What can you describe without violating the NDA?"
- "What would a tech lead think if they landed on your GitHub profile after clicking the EAD project link — is your profile page a portfolio or a list of repos?"
