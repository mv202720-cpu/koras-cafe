# Design Brief: Koras Cafe Food Ordering Platform

## Purpose & Tone
Premium food ordering experience for Delhi's Koras Cafe. Tone: Luxury + casual, Instagram-friendly, fresh appetizing aesthetic with modern sophistication.

## Color Palette

| Token | OKLCH | Purpose |
|-------|-------|---------|
| Primary | 0.67 0.21 33 | Warm orange CTAs, brand accent, active states |
| Secondary | 0.94 0.04 22 | Soft peach backgrounds, subtle highlights |
| Accent | 0.84 0.16 64 | Soft gold badges, trending indicators |
| Background | 0.9975 0.005 0 | Off-white canvas, breathing space |
| Foreground | 0.14 0.01 0 | Dark charcoal text, high contrast |
| Muted | 0.9 0.02 0 | Section dividers, subtle backgrounds |
| Border | 0.92 0.01 0 | Card edges, form inputs, separators |
| Destructive | 0.55 0.22 25 | Remove items, danger actions |

## Typography

| Layer | Font | Usage |
|-------|------|-------|
| Display | Plus Jakarta Sans | Hero titles, section headings, brand messaging |
| Body | Nunito | Body copy, menu descriptions, labels, interface text |
| Mono | JetBrains Mono | Prices, order IDs, technical details |

## Elevation & Depth

- **Card**: `bg-card shadow-subtle` for menu items, order cards (floating layer, 2px blur)
- **Elevated**: `shadow-elevated` for modals, floating buttons, sticky cart (8px blur depth)
- **Glass**: `.glass` utility for hero overlays (70% opacity, 8px backdrop blur, subtle border)
- **Flat**: `bg-background` for main content sections, no shadow

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Hero/Banner | `bg-gradient-primary` with `.glass` overlay | Appetizing food image + glassmorphic heading |
| Header | `bg-card shadow-subtle border-b` | Sticky top nav with logo, search, user menu |
| Menu Grid | `bg-background` with `space-y-6` rhythm | Category sections with card items |
| Card Item | `bg-card rounded-2xl shadow-subtle` | Food image, title, price, add-to-cart button |
| Bottom Nav | `fixed bottom-0 bg-card shadow-elevated` | Mobile-first navigation bar |
| Floating Button | `shadow-elevated animate-float` | WhatsApp order CTA, always visible |
| Footer | `bg-muted/40 border-t` | Contact, location, about info |

## Spacing & Rhythm

- Grid gap: `gap-4` (16px) for cards, `gap-6` (24px) for sections
- Padding: `p-4` (16px) inside cards, `px-6 py-8` (24px/32px) for sections
- Radius: Base `1rem` (16px) for cards, `rounded-full` for badges/buttons
- Breathing: Generous whitespace around food images, minimal text density

## Component Patterns

- **Button CTA**: `bg-primary text-primary-foreground rounded-full px-6 py-3 hover:opacity-90 transition-smooth`
- **Badge**: `bg-accent/20 text-accent rounded-full px-3 py-1 text-sm font-semibold` (e.g., "🔥 Trending")
- **Food Card**: Image with overlay gradient, title, price in Mono, half/full size toggle, quick add-to-cart
- **Sticky Cart**: Bottom-fixed, shows item count, total price, checkout button; slides up on mobile
- **Rating**: Star icon + number, peach background, small and prominent on hero

## Motion & Micro-interactions

- **Hover**: All interactive elements: `hover:shadow-elevated hover:scale-102 transition-smooth`
- **Float**: Floating WhatsApp button uses `animate-float` (±8px vertical, 3s loop)
- **Fade In**: Cards fade in on scroll with `animate-fade-in` staggered (0.3s)
- **Slide Up**: Menu filters and modals slide up with `animate-slide-up` (0.4s ease-out)
- **Cart Animation**: Item count badge pulses on add-to-cart, price updates smoothly

## Constraints

- NO dark mode default (light only; dark mode optionally added later)
- NO gradients on text (gradient background only for buttons/hero)
- NO more than 3 colors per component (primary + secondary + accent)
- NO hard shadows (all soft, subtle blurs at 0.06–0.1 opacity)
- NO generic Tailwind defaults (custom fonts, radii, shadows enforced)

## Signature Detail

Glassmorphic hero overlay with semi-transparent card backdrop + food image blurred beneath, conveying premium, modern food delivery. Soft gradient button CTAs that echo brand orange + gold. Floating WhatsApp button with gentle float animation, always accessible. Clean card-based menu that makes food look irresistible with appetizing spacing and soft shadows.
