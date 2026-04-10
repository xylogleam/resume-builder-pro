# Design Brief

## Direction
Premium Resume Builder Pro — Canva/Novoresume-quality professional resume creation with beautiful template gallery showcasing diverse, complete student data layouts.

## Tone
Editorial Luxury — Elevated professional warmth through premium typography (Fraunces serif), spacious layouts, and refined card elevation. Every template shows complete candidate data: photo, personal info, qualifications, experience, skills, projects, languages.

## Differentiation
15–20 curated, beautifully designed resume templates with varied professional aesthetics (sidebar layouts, timeline styles, two-column formats, colored accents). Each template card elevated with refined shadows and hover effects. Template gallery gallery acts as inspiration + selection interface.

## Color Palette

| Token | OKLCH | Role |
|-------|-------|------|
| background | 0.985 0.004 120 | Cream off-white canvas |
| foreground | 0.16 0.02 150 | Deep charcoal text |
| card | 1.0 0.002 120 | Pure white elevated surfaces |
| primary | 0.55 0.17 145 | Professional forest green CTAs & accents |
| accent | 0.8 0.18 90 | Warm golden yellow highlights |
| muted | 0.94 0.012 120 | Soft pale gray alternation |
| destructive | 0.55 0.22 25 | Red critical actions |

## Typography
- Display: Fraunces — elegant serif for hero headings, template titles, CV section headings
- Body: General Sans — clean humanist sans for form labels, resume content, UI copy, template body text
- Scale: hero `text-6xl md:text-7xl font-bold`, h2 `text-3xl font-semibold`, label `text-sm font-semibold`, body `text-base`

## Elevation & Depth
Multi-level card hierarchy: `shadow-card` (surface lift for template gallery cards), `shadow-hover` (on interaction), `shadow-green-lg` (featured template or modal depth). Green-tinted shadows reinforce brand color and create premium feel.

## Structural Zones

| Zone | Background | Border | Notes |
|------|-----------|--------|-------|
| Header | card (1.0) | border-b subtle | Logo, navigation, dark mode toggle |
| Hero Gallery | background (0.985) | — | Template showcase section, large hero typography |
| Template Grid | alternating card + muted/20 | — | 3-col grid (mobile: 1-col, tablet: 2-col) with `gallery-grid` utility |
| Footer | muted/30 | border-t subtle | AS Co Limited branding, WhatsApp icon, email |

## Spacing & Rhythm
Spacious, breathing layouts: sections gap 3rem–4rem, template cards grid gap 1.5rem. Template cards 1.5rem padding, form sections 2rem–3rem padding. Micro-spacing: buttons 0.5rem, badges 0.25rem.

## Component Patterns
- **Buttons**: Primary (bg-primary, text-white, rounded-lg, shadow-hover). Secondary (border-primary, transparent). Tertiary (text-primary).
- **Template Cards**: `.template-card` (rounded-lg, bg-card, border, shadow-card, hover→shadow-hover). Featured template: `.template-card-featured` (border-2 border-primary, shadow-green-lg).
- **Badges**: Pills (rounded-full), semantic colors per CV field type (skills=primary, languages=secondary, projects=accent).
- **Gallery**: `.gallery-grid` (responsive 1/2/3-col grid with 1.5rem gap).

## Motion
- Entrance: fade-in 0.3s on form step load, slide-in-up 0.4s on template cards from gallery
- Hover: shadow-hover 0.2s smooth on template cards, scale-105 transform on buttons
- Decorative: subtle floating animation on AS Co Limited footer text (3s infinite ease-in-out)

## Constraints
- All colors from OKLCH token system; no hardcoded hex or RGB
- Fonts: Fraunces + General Sans + Geist Mono only; no system fallbacks
- No gradient overlays; depth via shadow + surface layering only
- Mobile-first breakpoints: sm (640px), md (768px), lg (1024px)
- Accessibility: AA+ contrast on all text; focus states visible (ring-primary 2px)

## Signature Detail
Template gallery acts as the hero — 15–20 curated professional resume layouts displayed in elevated cards with green-tinted shadows. Each template preview shows complete student data (photo, contact, all sections). Selection interaction flows seamlessly into personalization form. AS Co Limited footer branding reinforces trust and quality.
