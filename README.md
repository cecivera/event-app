# Event App

White-label event app (adiClub). Components built in code from the Figma file
[Events - Shangai](https://www.figma.com/design/dIfJBQBNE3077rmLk0rXbN/Events---Shangai), used as the prototype for dev handoff.

Stack: Next.js (App Router) + TypeScript + CSS Modules + Storybook. Components and tokens only; no Tailwind.

## Run

```bash
npm install
npm run storybook   # component docs and states at http://localhost:6006
npm run dev         # prototype page at http://localhost:3000
```

## Structure

```
src/
  tokens/
    tokens.css          # --ss-* variables, same names as Figma. Theme = data-theme attribute
    typography.css      # text styles (body-*, headline-*), same names as Figma
  components/
    points-card/        # PointsCard.tsx, .module.css, .stories.tsx, index.ts
    event-pass/
    event-banner/
    earn-points/
  app/                  # prototype pages
.storybook/             # theme switcher in the toolbar
```

One folder per component, each with its own stories.

## Theming (white label)

Tokens come in three layers, same as the Figma extended library:

1. **Primitives**: `--ss-green-*`, `--ss-neutral-*`. Components never use them directly.
2. **Theme**: `--ss-color-accent*`, `--ss-color-on-accent`. Switches with `data-theme` on any ancestor.
3. **Shared**: surface, text, border, spacing. Same in every theme.

| Token | `default` | `stan-smith` |
|---|---|---|
| `--ss-color-accent` | black | green/600 #00AA55 |
| `--ss-color-accent-strong` | black | green/800 #0A5128 |
| `--ss-color-accent-deep` | black | green/900 #0E361B |
| `--ss-color-accent-subtle` | #F5F5E5 | green/100 #E3F3EA |
| `--ss-color-on-accent` | white | white |

A new brand = a new `[data-theme="..."]` block in `tokens.css`.

## Components

| Component | Figma | States | Notes |
|---|---|---|---|
| `PointsCard` | node 1:161 | Default, Stan Smith | `progress` and `pointsToNextEntry` are separate props until the entry-conversion rule is confirmed |
| `EventPass` | node 1:160 | `valid`, `checked-in` | QR is a slot (`qr` prop); placeholder by default |
| `EventBanner` | node 1:174 | with and without image | CTA renders as a link (`ctaHref`) or a button |
| `EarnPoints` | node 35:65 ("Suma puntos") | pending, done | Built with the ADL Button (SCAN) and ADL Tag (DONE). Figma still draws both by hand |
| `Button` (ADL) | adidas Global Library 614:5356 | primary, secondary, membership; enabled, hover, disabled, loading; on dark; full width | Drop shadow and original arrow asset pending |
| `Tag` (ADL) | adidas Global Library 629:3351 | default, subtle, membership; bold; on dark | World icon pending |
| `OnboardingTopBar` | node 125:13 | step text, Skip | Skip on every step |
| `LanguageOption` | "Onboarding / Language option" | selected, not selected | English and Simplified Chinese |
| `FeatureBullet` | "Onboarding / Bullet" | default | Up to three per guest type |
| `HelpRow` | node 125:242 | default | Help sheet entry |
| `WrittenCode` | node 125:245 | default | Fallback when the QR won't scan |
| `EmptyState` | node 125:247 | default | Says what is coming and when |
| `InvalidResult` | node 125:250 | not found, already checked in, other event | Uses the ADL Button |

Each new component has its own docs page in Storybook (`*.mdx`): purpose, states, usage and accessibility.

## Onboarding and help

- **Onboarding** (first open): language, what you can do (by guest type), optional adiClub step. Skip on every step, no permission requests.
- **Help**: "I need help" on the Pass screen, the written code when the QR won't scan, and a separate view for remote guests.
- **Check-in**: an invalid pass shows the reason and one next step.

## Open decisions

- Entry-conversion threshold: how `progress` and `pointsToNextEntry` relate.
- Singular/plural for "raffle entries" when the value is 1 (copy is overridable via `labels`).
- Zero and completed-progress behavior, loading and error states.
- `EarnPoints` row divider (`#E0E0E0`) is not a Figma variable. Proposed token `--ss-color-border-subtle` holds it until it is bound.
- ADL tokens live in `src/tokens/adl.css` (`--adl-*`) and do not change with the theme. Font is Barlow because AdihausDIN is proprietary.
