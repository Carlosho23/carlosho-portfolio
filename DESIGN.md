---
name: Carlosho — Portfolio
description: A full-stack developer portfolio. One precise signal cut from the dark.
colors:
  bg: "#0d0d0d"
  surface: "#161412"
  surface-warm: "#1e1a17"
  accent-ember: "#f97316"
  accent-glow: "#fbbf24"
  ink: "#f1f0ee"
  ink-muted: "#a8a29e"
  border: "#ffffff12"
  tag-text: "#fdba74"
  status-success: "#86efac"
  status-success-bg: "#22c55e18"
  status-success-border: "#22c55e33"
typography:
  display:
    fontFamily: "'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 7vw, 5rem)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "normal"
  headline:
    fontFamily: "'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(1.7rem, 3vw, 2.4rem)"
    fontWeight: 900
    lineHeight: 1.2
  body:
    fontFamily: "'Segoe UI', system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "'Segoe UI', system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0.12em"
  tag:
    fontFamily: "'Segoe UI', system-ui, sans-serif"
    fontSize: "0.68rem"
    fontWeight: 400
    letterSpacing: "0.02em"
rounded:
  chip: "6px"
  button: "8px"
  card-sm: "12px"
  card: "16px"
  card-lg: "20px"
  pill: "999px"
spacing:
  xs: "0.35rem"
  sm: "0.8rem"
  md: "1.5rem"
  lg: "3rem"
  section: "5rem"
components:
  button-primary:
    backgroundColor: "linear-gradient(135deg, #f97316, #fbbf24)"
    textColor: "#0d0d0d"
    rounded: "{rounded.button}"
    padding: "0.8rem 2rem"
  button-primary-hover:
    backgroundColor: "linear-gradient(135deg, #f97316, #fbbf24)"
    textColor: "#0d0d0d"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0.8rem 2rem"
  button-ghost-hover:
    backgroundColor: "#f9731610"
    textColor: "{colors.ink}"
  tag:
    backgroundColor: "#f9731615"
    textColor: "{colors.tag-text}"
    rounded: "{rounded.pill}"
    padding: "0.18rem 0.55rem"
  skill-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.card-sm}"
    padding: "1.1rem 0.8rem"
  skill-card-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
  project-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "1.6rem"
  project-card-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  contact-container:
    backgroundColor: "{colors.surface-warm}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card-lg}"
    padding: "3.5rem"
---

# Design System: Carlosho — Portfolio

## 1. Overview

**Creative North Star: "The Signal in the Dark"**

This system is built around a single, precise premise: one Ember Orange frequency cut through an absolute dark void. Everything that isn't the signal is the void. The accent is never decorative — it is informational. It marks what's live, what's active, what matters. The black background is not a style choice; it is the condition that makes the signal visible.

The voice is direct and unapologetic. No warm introductions, no persuasive copy, no gradient text trying to look dynamic. A developer with 5+ years of experience across Java, Spring Boot, Android, React, and infrastructure doesn't need to convince anyone of anything — the record speaks. The interface is the record: a transmission, not a pitch.

Density is high. Information is close-packed because the audience (recruiters, technical leads, potential clients) reads fast and looks for specifics. Breathing room exists through dark-value contrast (card sits on void), not through whitespace inflation. Motion is purposeful: it marks what's alive (the pulsing dot, the scroll indicator, the avatar float) and what responds (hover lifts, glow emergences). Nothing moves for decorative reasons.

**This system explicitly rejects:**
- Generic dev portfolio templates (Bootstrap-pattern hero, gray card grid, standard section layout)
- Gradient text used as decoration (emphasis belongs to weight and size, not rainbow fills)
- Eyebrow labels above every section ("// sobre mim", "// habilidades" — these are AI grammar, not brand voice)
- Safe, invisible palettes (beige body, muted slate, "professional restraint" that reads as bland)

**Key Characteristics:**
- One accent color, absolute dark void
- System sans at extreme weights (900) — no display type pairing
- Elevation is earned: flat at rest, alive on contact
- Motion signals aliveness, not decoration
- Tags/chips are the brand's data language — small pill shapes in orange-tinted dark

## 2. Colors: The Ember Palette

A two-temperature accent on an absolute dark ground. The void is the canvas; the ember is the voice.

### Primary
- **Ember Orange** (`#f97316`, oklch(70% 0.185 42)): The signal. Used on interactive elements (primary CTA), accent lines, timeline dots, scroll indicators, hover borders. Never applied to body text. Rarity is the point — when orange appears, it commands the eye.
- **Glow Amber** (`#fbbf24`, oklch(84% 0.175 79)): The warm corona around the ember. Used exclusively as the gradient terminus paired with Ember Orange (`linear-gradient(135deg, #f97316, #fbbf24)`). Also used for company names in the timeline and stack labels — warm gold on dark, never competing with Ember Orange.

### Neutral
- **Deep Void** (`#0d0d0d`): Body background. Absolute dark — near-zero chroma, near-zero lightness. This is the condition, not the style.
- **Card Dark** (`#161412`): Card / surface layer. Sits just above the void. Barely perceptible separation; the difference is felt, not seen.
- **Warm Dark** (`#1e1a17`): Elevated surface — the contact section container, background of raised panels. Slightly warmer than Card Dark but still within the void register.
- **Near-White Ink** (`#f1f0ee`): Body text. Warm off-white, slightly lower contrast than pure `#ffffff`, which reads as harsh against deep dark. Used for all primary copy.
- **Warm Gray** (`#a8a29e`): Muted text. Secondary copy, descriptions, metadata. Still readable at 4.5:1+ against `#0d0d0d` and Card Dark surfaces.
- **Ghost Border** (`#ffffff12`): Hairline borders at ~7% white opacity. Dividers, card edges, strip separators. Nearly invisible — structural, not decorative.
- **Success Green** (`#86efac`): Used exclusively for project delivery status badges ("✓ Entregue"). Not part of the main palette; appears contextually.
  - Badge background: `#22c55e18` — near-invisible green tint (~9% opacity)
  - Badge border: `#22c55e33` — low-opacity green hairline (~20% opacity)

### Named Rules

**The Signal Rule.** Ember Orange is used on ≤15% of any given surface. Its rarity is the signal. When orange appears everywhere, it becomes noise. Reserve it for what's live, active, or interactive.

**The Gradient Contract.** `linear-gradient(135deg, #f97316, #fbbf24)` is the sole gradient in this system. It appears on the primary CTA background, the navbar logo, and the accent line under section headings. It does NOT appear as a text fill (`-webkit-background-clip: text`). That use is prohibited — it's decorative, never meaningful.

**The Void Discipline.** The dark tonal ramp (#0d0d0d → #161412 → #1e1a17) must remain near-monochromatic. Do not introduce additional warm or cool tints into the neutral surfaces. The warmth in the system is carried by the Ember/Glow pair; the void stays clean.

## 3. Typography

**Display / Body Font:** `'Segoe UI', system-ui, sans-serif`

No display type pairing. One family, one weight contrast axis. The decision to use system-ui is a signal in itself: this developer ships fast, reaches for precision, and doesn't decorate. The extreme 900 weight at large sizes creates the hierarchy; the font is the tool, not the brand carrier.

**Character:** Geometric-humanist system sans at extreme weight. At 900 weight the system fonts punch well above their category. The contrast between the massive 900-weight hero and the 400-weight body copy creates rhythm without introducing a second typeface.

### Hierarchy
- **Display** (900, `clamp(2.8rem, 7vw, 5rem)`, lh 1.05): Hero heading only. The one element at this scale on the entire page. Tight leading; at this size the characters fill the space.
- **Headline** (900, `clamp(1.7rem, 3vw, 2.4rem)`, lh 1.2): Section headings (About, Skills, Experience, Projects, Contact). Bold markers for the page's regions.
- **Title** (800, `1.05rem`, lh 1.3): Card headings, project titles, timeline role names. Sub-section leaders within a card or timeline entry.
- **Body** (400, `0.9rem`, lh 1.8): Primary descriptive copy. Max line length 65ch to preserve readability at full-width. Warm near-white on dark at comfortable density.
- **Label** (400, `0.75rem`, ls 0.12em, uppercase): Section tags ("// sobre mim"), period labels in timeline, "STACK TÉCNICO" headers. Small uppercase tracked text — used sparingly as metadata, NOT as eyebrows above every section heading.
- **Tag** (400, `0.68rem`, pill-wrapped): Technology chips in project cards, timeline tag rows. The system's data glyphs.

### Named Rules

**The Weight Contrast Rule.** Hierarchy is built from 900 → 800 → 400 weight steps. Do NOT introduce 300 or 100 weights; they read as underdesigned on dark backgrounds. The lightest weight in production is 400.

**The Single Family Rule.** Do not introduce a display or serif typeface. The system sans at extreme weight is the voice. A second family would dilute the signal and make this read like a template.

## 4. Elevation

This system uses **tonal layering**, not shadows, for ambient depth. Three dark tones stack: `#0d0d0d` (void) → `#161412` (surface) → `#1e1a17` (raised surface). The separation is minimal by design — the eye perceives the layers without the borders between them being explicit.

Shadows are **state-dependent, not ambient.** Nothing casts a shadow at rest. On hover, elements lift and emit an orange glow — elevation is earned through interaction.

### Shadow Vocabulary
- **Hover glow — accent** (`0 8px 30px #f9731644`): Primary button hover; deep orange bloom under interactive CTAs.
- **Hover glow — soft** (`0 12px 30px #f9731622`): Skill card hover; a gentler orange bloom under smaller surface cards.
- **Hover lift — dark** (`0 20px 40px #0007`): Project card hover; a structural dark shadow for larger cards on lift.
- **Hover lift — contact** (`0 8px 20px #f9731622`): Social link buttons in the contact section.
- **Avatar glow** (`0 0 0 3px var(--accent), 0 0 40px #f9731630`): The avatar border ring + ambient bloom — the one static glow in the system, used for the profile photo frame.
- **Timeline dot glow** (`0 0 10px var(--accent)`): The glowing orange dot on the timeline. Static, intentional — marks the live pulse of the timeline.

### Named Rules

**The Flat-By-Default Rule.** Surfaces are flat at rest. Shadows and glows appear only in response to state (hover, elevation, focus). A shadow on a resting card is noise.

**The One Static Glow Rule.** The timeline dot and the avatar frame are the only elements with static (non-hover) glows. This deliberate exceptionalism makes those two elements feel alive without activating everything.

## 5. Components

### Buttons

Two variants only — primary (action) and ghost (secondary).

**Primary Button**
- **Shape:** Gently rounded (8px radius)
- **Background:** `linear-gradient(135deg, #f97316, #fbbf24)` — the full ember-to-glow gradient
- **Text:** `#0d0d0d` near-black, font-weight 700 — maximum contrast on the warm gradient
- **Padding:** `0.8rem 2rem`
- **Hover:** Lift 3px, orange glow shadow (`0 8px 30px #f9731644`), 0.2s ease
- **Used for:** Primary navigation CTA ("Ver projetos"), primary contact action

**Ghost Button**
- **Shape:** Same 8px radius
- **Background:** Transparent at rest; `#f9731610` on hover (barely-there orange tint)
- **Border:** `1px solid var(--border)` at rest; `1px solid var(--accent)` on hover
- **Text:** Near-white ink, font-weight 700
- **Hover:** Accent border, minimal orange tint background, 3px lift, soft glow
- **Used for:** Secondary CTA ("Entrar em contato"), social links in contact section

### Tags / Chips

The system's primary data language. Every stack entry, every technology, every project classification lives in a tag.

- **Shape:** Pill (999px radius)
- **Background:** `#f9731615` — near-invisible orange tint (8.3% opacity)
- **Border:** `1px solid #f9731630` — low-opacity orange hairline
- **Text:** `#fdba74` — a warm amber (Tailwind amber-300 equivalent), lighter than Glow Amber, reads cleanly on dark at small sizes
- **Padding:** `0.18rem 0.55rem`
- **Hover (on timeline tags):** background brightens to `#f9731630`, slight scale(1.05)
- **Never used for navigation or actions.** Tags are purely informational/taxonomic.

### Cards / Containers

**Skill Card**
- **Shape:** 12px radius
- **Background:** `#161412` (surface dark)
- **Border:** `1px solid var(--border)` at rest; `1px solid var(--accent)` on hover
- **Internal Padding:** `1.1rem 0.8rem`
- **Hover:** Accent border, lift 6px + scale(1.04), icon scale(1.15) + orange drop-shadow filter
- **Icon size:** 42×42px, centered above name label

**Project Card**
- **Shape:** 16px radius
- **Background:** `#161412` (surface dark)
- **Border:** `1px solid var(--border)` at rest; `1px solid var(--accent)` on hover
- **Padding:** `1.6rem`
- **Hover:** Accent border, lift 6px, dark shadow (`0 20px 40px #0007`)
- **Signature behavior:** A gradient accent bar (2px, full gradient) sweeps from scaleX(0) → scaleX(1) on hover via `::before` pseudo-element. Subtle but precise.

**Contact Container**
- **Shape:** 20px radius — the softest surface in the system, appropriate for an invitation
- **Background:** `#1e1a17` (warm dark — the "raised" tier)
- **Border:** `1px solid var(--border)`
- **Padding:** `3.5rem`
- **Signature element:** Radial glow at the top center — `radial-gradient(circle, #f9731618, transparent 70%)` — creates a halo effect without a hard light source.

### Navigation

- **Position:** Fixed top, full width, z-index 100
- **Background:** `#0d0d0dbb` with `backdrop-filter: blur(16px)` — the only glassmorphism in the system; purposeful, not decorative (the nav must be legible over particle canvas)
- **Border-bottom:** `1px solid var(--border)` — hairline ground line
- **Logo:** `<Carlosho />` markup, 900 weight, 1.2rem. Currently rendered with gradient text — **should be replaced with solid Ember Orange (`#f97316`)** per the Gradient Contract Rule
- **Nav links:** `#a8a29e` at rest, underline sweep on hover (gradient underline, 1.5px, via `::after` pseudo-element)
- **Scroll behavior:** Padding collapses from `1rem` to `0.7rem` on scroll — a subtle compression signal

### Timeline

A signature component: the career record.

- **Vertical line:** `2px`, `linear-gradient(to bottom, var(--accent), transparent)` — fades from orange at top to invisible at bottom. The line marks time flowing forward.
- **Dot:** 14px circle, `var(--accent)` fill, 3px `var(--bg)` ring gap, orange glow shadow. Scales 1.4× on hover.
- **Period label:** `0.75rem`, Ember Orange (`var(--accent)`), letter-spacing 0.05em, uppercase
- **Company label:** Glow Amber (`#fbbf24`), `0.85rem` — gold reads as the brand name tier
- **Body text:** Warm Gray, 0.88rem, lh 1.75

## 6. Do's and Don'ts

### Do:
- **Do** use Ember Orange (`#f97316`) only on interactive elements, accent lines, and status markers. Rarity is the signal.
- **Do** use the gradient (`linear-gradient(135deg, #f97316, #fbbf24)`) exclusively as a background on the primary button and the navbar logo. Nowhere else.
- **Do** keep body text as Near-White Ink (`#f1f0ee`) on all dark surfaces — not pure white, not gray.
- **Do** use Warm Gray (`#a8a29e`) for secondary copy. It is readable at 4.5:1+ contrast against the void and card surfaces.
- **Do** render elevation through hover state only. Flat at rest, alive on contact.
- **Do** use the three dark tones (`#0d0d0d`, `#161412`, `#1e1a17`) as the depth system. No additional neutrals.
- **Do** keep tags/chips as pills (`999px`) in the orange-tint palette — they are the system's data language and must stay visually cohesive.
- **Do** add `@media (prefers-reduced-motion: reduce)` to every continuous animation (spin-slow, avatar-float, pulse-dot, grow-line). Disable or replace with instant transitions.

### Don't:
- **Don't** use `background-clip: text` with a gradient fill on any text element. This is absolutely prohibited. The primary button gradient and logo gradient text are existing violations to be corrected — not a pattern to extend. Use solid `#f97316` or solid `#f1f0ee` for text; use weight and size for emphasis.
- **Don't** add a small uppercase tracked eyebrow above every section heading. The `// sobre mim` / `// habilidades` / `// trajetória` pattern applied to every single section is AI scaffolding, not brand voice. If a section marker is used, it is one deliberate system decision — not a default.
- **Don't** use the identical-card-grid pattern (same-sized cards with icon + name, 28 items, no visual hierarchy). The Skills section is the current exception; it should be redesigned to communicate technical depth, not breadth as a list.
- **Don't** introduce warm tints, cream, sand, or off-white backgrounds. The void is `#0d0d0d`; any lightening reads as a different design system.
- **Don't** apply glassmorphism to cards or section containers. The navbar blur is the single deliberate exception — it exists because it sits over a moving particle canvas and must read cleanly. Cards on a dark static background do not need blur.
- **Don't** add shadows to elements at rest. The Flat-By-Default Rule is absolute.
- **Don't** introduce a second typeface (serif display, mono header, script). The system sans at extreme weight IS the typographic voice.
- **Don't** make it look like a Bootstrap/Colorlib/ThemeForest template. The anti-reference from PRODUCT.md: "looks like every other junior portfolio — same hero, same card grid, same color scheme." Every section deserves a layout decision, not a template slot.
- **Don't** use numbered section markers (01 / 02 / 03) as scaffolding. Numbers only appear when order carries information the reader needs.
