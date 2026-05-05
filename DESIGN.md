# Design Brief — RPS Digital Vault Upgrade

## Direction

RPS Vault v2 — secure student drive with vault-like hierarchy, purple accents, and modular feature system. Dark theme with glassmorphism, neon glow on interactive elements, and mobile-first compression for low-RAM devices.

## Tone

Refined, trustworthy, efficient. Dark vault aesthetic with controlled accent highlights. Every pixel serves function — no gratuitous decoration.

## Differentiation

Layered glassmorphic cards with sharp 1px borders + sparse purple/green accents create security-first aesthetic. Calculator integrated with vault sound system, hamburger menu collapses secondary features on mobile, and modular 15-feature system prevents any single crash.

## Color Palette

| Token      | OKLCH          | Role                               |
| ---------- | -------------- | ---------------------------------- |
| background | 0.12 0.018 250 | Dark vault base                    |
| foreground | 0.92 0.01 250  | Text on dark                       |
| card       | 0.16 0.02 250  | Elevated surfaces                  |
| primary    | 0.72 0.18 142  | Interactive, progress, CTAs        |
| accent     | 0.72 0.18 142  | Highlights, active states, badges  |
| destructive| 0.55 0.22 25   | Delete, warnings, defense mode     |
| high       | 0.6 0.22 25    | Priority high (red-orange)         |
| medium     | 0.85 0.18 85   | Priority medium (warm yellow)      |
| low        | 0.75 0.18 142  | Priority low (purple-green)        |

## Typography

- Display: Space Grotesk — headings, titles, commands (geometric, modern, confident)
- Body: Satoshi — labels, UI copy, feature descriptions (clean, readable, professional)
- Mono: JetBrains Mono — file metadata, timestamps, calculator input/output

## New Feature Tokens

- **Calculator Panel:** Glassmorphic card (0.16), purple button glow on active, soft neon accents on equals/result
- **Defense Mode:** Red warning overlay (L:0.6, H:25) with pulsing border, "Fake Defense" messages only
- **Priority System:** High=red, Medium=yellow, Low=purple borders with transparent bg
- **Mobile Menu:** Hamburger toggle collapses secondary features into drawer
- **Sound System:** Integrated with calculator (click, confirm, error beeps) — all muted via settings

## Structural Zones

| Zone      | Background    | Border              | Notes                                  |
| --------- | ------------- | ------------------- | -------------------------------------- |
| Header    | card (0.16)   | border (0.26) bot   | Logo, search, user menu, hamburger     |
| Mobile    | background    | —                   | Hamburger menu, collapsed nav          |
| Calculator| card (0.16)   | border (0.26)       | Integrated calc panel with glow button |
| Settings  | background    | card border         | General, Performance, Storage, etc.    |
| Help      | card (0.16)   | border (0.26)       | Searchable guide, gesture examples     |
| Defense   | red overlay   | red (0.6) pulsing   | Full-screen fake defense UI only       |

## Mobile UI Compression

- Header: compact logo, hamburger icon (no text)
- Sidebar: hidden, revealed via hamburger toggle
- Cards: 90vw width, centered, 0.75rem padding
- Floating buttons: max 2, stacked vertically
- Features: progressive reveal (tap icon → drawer expands)

## Component Patterns

- Buttons: accent bg, dark text, 6px radius, hover brightens (no scale on mobile)
- Cards: 6px radius, 1px border, hover lifts with accent border
- Badges: accent/10 bg, accent/20 border, used for status, tags, XP badges
- Progress bars: accent gradient, 0.4s ease-out width animation
- Calculator: grid layout, accent buttons, equals button has glow shadow

## Motion

- Entrance: fade + slide-up (300ms ease-out) for modals and new items
- Hover: scale 1.02 + accent border (150ms ease-out, disabled on touch)
- Upload: width expansion + shimmer, completion badge pulse
- Calculator: button press (scale 0.98), equals glow (pulse)
- Defense: border pulse (0.6s infinite) for psychological effect only

## Constraints

- Accent used sparingly: CTAs, progress, badges, active states only
- No full-page gradients, no decorative animations outside feature-specific zones
- Mobile-first: hamburger below md breakpoint, sidebar auto-collapse
- Modular features: isolated so failures never crash vault
- Glow effects only on interactive elements (buttons, active badges, calculator)

## Signature Detail

Glassmorphic cards with 1px borders + controlled purple accents create security-first vault aesthetic. Calculator integrated with neon glow on active buttons. Defense mode uses full-screen red pulse for dramatic (fake) effect.

