---
target: src/app/page.tsx
total_score: 31
p0_count: 0
p1_count: 1
timestamp: 2026-06-16T23-23-55Z
slug: src-app-page-tsx
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Active nav underline, project status badges, scroll shadow solid. Particle canvas no init state — acceptable. |
| 2 | Match System / Real World | 3 | Portuguese throughout. "O trabalho" is a real improvement. Tech jargon appropriate for audience. |
| 3 | User Control and Freedom | 3 | Sticky nav, ESC mobile menu, skip-to-content added (WCAG 2.4.1). No scroll-to-top on a 6-section page. |
| 4 | Consistency and Standards | 4 | SVG icons consistent throughout. Tags consistent. One GitHub link. Brand voice aligned across all headings. |
| 5 | Error Prevention | 3 | Read-only portfolio; minimal error vectors. External links in new tabs. |
| 6 | Recognition Rather Than Recall | 3 | Contact hierarchy unambiguous — LinkedIn visually primary. Single GitHub link removes recall requirement. |
| 7 | Flexibility and Efficiency | 3 | Skip-to-content added. Anchor nav works. No resume download CTA. |
| 8 | Aesthetic and Minimalist Design | 4 | Contact 3-button hierarchy clean and purposeful. NDA card matches Vag/EAD quality. No visual noise. |
| 9 | Error Recovery | 3 | Read-only; no form errors possible. External links safe. |
| 10 | Help and Documentation | 2 | No resume/CV download path — the most common recruiter request, unfulfilled. |
| **Total** | | **31/40** | **Good — one clear conversion gap remaining** |

## Anti-Patterns Verdict

**LLM Assessment:** No. Portfolio passes the AI slop test end-to-end. Contact 3-button hierarchy with brand SVG icons reads as a designed decision. NDA card carries the same weight as Vag and EAD. "O trabalho" gives the bio room to land. Architecture SVGs remain the strongest differentiator. One mild remnant: Footer "Feito com 🔥 por Carlosho" is the only emoji remaining in the portfolio.

**Deterministic scan:** 0 findings across all 14 files.

**Visual overlays:** Browser automation not available; no overlay injection attempted.

## Overall Impression

The portfolio is now coherent from entry to exit. Contact section converts instead of creating decision paralysis. The single remaining gap is the missing resume download.

## What's Working

1. **Contact section hierarchy.** LinkedIn primary (orange btn-primary + SVG), Email + GitHub as ghost secondaries. Three channels, clear priority, no noise.
2. **NDA card now anchors the project section.** STACK TÉCNICO block (Performance / SEO / Entregáveis / Hospedagem) brings the first card to the same quality level as Vag and EAD.
3. **Brand voice consistent across all headings.** "O trabalho" / "Stack técnico" / "Experiência profissional" / "Projetos em destaque" / "Vamos conversar" — all purpose-facing, not identity-facing.

## Priority Issues

**[P1] No resume/CV download — the most common recruiter request, unfulfilled**
- **What:** No path to a downloadable PDF anywhere in the portfolio.
- **Why it matters:** A recruiter who wants to forward this candidate to a hiring committee needs a PDF. The Contact section now has clear channels, but no document download.
- **Fix:** Upload PDF to /public/cv-carlosho.pdf, add "Download CV" anchor with download attribute in Hero CTAs or Contact section. Ghost/secondary button styling.
- **Suggested command:** /impeccable craft hero (add download CTA)

**[P2] No scroll-to-top on a 6-section, 100vh-tall page**
- **What:** After Contact, returning to top requires full-page manual scroll.
- **Why it matters:** Mobile one-handed thumb; 8+ swipes to return to nav.
- **Fix:** Floating ↑ button, position: fixed bottom-right, appears after 300px scroll with fade.
- **Suggested command:** /impeccable delight

## Persona Red Flags

**Jordan (HR / First-Timer):** Clicks LinkedIn immediately (Contact hierarchy improved). No path to "download CV and forward to hiring manager."

**Riley (Senior Tech Lead):** NDA card now has Performance/SEO detail — shows delivery quality. Vag card shows current knowledge (Java 25, Spring Boot 4.1). EAD GitHub link still lands on profile page, not org with 8 repos grouped.

**Casey (Mobile / 375px):** Contact buttons stack correctly. All touch targets 44px+. No remaining friction.

## Minor Observations

- Footer flame emoji 🔥 is last emoji in portfolio — personal footer convention, no action needed.
- dangerouslySetInnerHTML on Experience.tsx:83 is safe for static data, XSS vector if ever dynamic.
- Vag "Em desenvolvimento" with no demo/preview — intent signal not evidence signal.
- Skip-to-content: position: fixed; z-index: 200; correct stacking above nav at z-index: 100.
