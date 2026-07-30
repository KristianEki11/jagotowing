# Jago Towing Design Tokens
> Source: Stitch MCP Project `9604174725784349809` — "Jago Towing Homepage UI"

## Colors

### Core Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `jago-black` | `#111111` | Main page background |
| `jago-surface` | `#131313` | Surface / alternate bg |
| `jago-card` | `#1A1A1A` | Card backgrounds, input fields |
| `jago-border` | `#252525` | Borders, dividers, subtle lines |
| `jago-overlay` | `#353534` | Elevated surfaces, dropdown menus |
| `jago-red` | `#D62828` | Primary brand — buttons, icons, status |
| `jago-red-hover` | `#E63946` | Hover state for primary buttons/CTAs |
| `jago-red-dark` | `#690006` | Deep red — copyright bar bg |
| `jago-text` | `#F5F5F5` | Primary text (off-white) |
| `jago-text-secondary` | `#A0A0A0` | Secondary/muted text |
| `jago-text-variant` | `#e5bdb9` | On-surface-variant text |
| `jago-text-surface` | `#e5e2e1` | On-surface text |
| `jago-outline` | `#ac8884` | Outline borders |
| `jago-outline-variant` | `#5c403d` | Subtle outline variant |
| `jago-whatsapp` | `#25D366` | WhatsApp button green |

### Material Design Token Mapping
| Material Token | Hex |
|---------------|-----|
| `primary` | `#ffb4ab` |
| `primary-container` | `#D62828` |
| `on-primary` | `#690006` |
| `on-primary-container` | `#fff1ef` |
| `secondary` | `#ffb3b1` |
| `secondary-container` | `#ad0224` |
| `surface` | `#131313` |
| `surface-container` | `#201f1f` |
| `surface-container-high` | `#2a2a2a` |
| `surface-container-highest` | `#353534` |
| `surface-container-low` | `#1c1b1b` |
| `surface-container-lowest` | `#0e0e0e` |
| `on-surface` | `#e5e2e1` |
| `on-surface-variant` | `#e5bdb9` |
| `outline` | `#ac8884` |
| `outline-variant` | `#5c403d` |
| `inverse-primary` | `#bd1119` |
| `inverse-surface` | `#e5e2e1` |
| `tertiary` | `#83cfff` |
| `tertiary-container` | `#0077a6` |
| `error` | `#ffb4ab` |
| `error-container` | `#93000a` |

## Typography

### Font Families
| Role | Font | Fallback |
|------|------|----------|
| **Headings** | Barlow Condensed | sans-serif |
| **Body** | DM Sans | sans-serif |
| **Labels** | DM Sans | sans-serif |

### Type Scale
| Token | Size | Line Height | Weight | Letter Spacing | Usage |
|-------|------|-------------|--------|----------------|-------|
| `display-lg` | 64px | 72px | 700 | -0.02em | Hero h1 |
| `headline-lg` | 40px | 48px | 700 | 0.01em | Section h2 |
| `headline-lg-mobile` | 32px | 38px | 700 | — | Section h2 (mobile) |
| `headline-md` | 24px | 30px | 600 | 0.02em | Card h3, sub-heading |
| `body-lg` | 18px | 28px | 400 | — | Intro paragraphs |
| `body-md` | 16px | 24px | 400 | — | Body text |
| `label-md` | 14px | 20px | 500 | 0.05em | Labels, nav links |
| `caption` | 12px | 16px | 400 | — | Small text, copyright |

### Typography Rules
- All headlines: **UPPERCASE**
- Red accent bars: 4px width, vertical, left of `headline-lg` elements
- Body copy: regular weight, high legibility

## Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `base` | 8px | Base unit |
| `xs` | 4px | Tight gaps |
| `sm` | 12px | Component internal spacing |
| `md` | 24px | Section padding, card padding |
| `lg` | 48px | Desktop margins, large gaps |
| `xl` | 80px | Section vertical spacing |
| `gutter` | 24px | Grid gutters |
| `container-max` | 1280px | Max content width |

### Spacing Rules
- Desktop margins: `lg` (48px)
- Mobile margins: `md` (24px)
- Section vertical spacing: `xl` (80px)
- Grid: 12-column desktop, 4-column mobile

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `sm` | 2px (0.125rem) | — |
| `DEFAULT` | 4px (0.25rem) | Buttons, inputs |
| `md` | 6px (0.375rem) | — |
| `lg` | 8px (0.5rem) | Service cards |
| `xl` | 12px (0.75rem) | — |
| `full` | 9999px | Pills, FABs |

### Shape Rules
- Buttons & inputs: `DEFAULT` (4px)
- Service cards: `lg` (8px)
- Red accent bars: sharp (0px) — contrast with rounded containers

## Elevation & Depth

Depth via **Tonal Layers** (no shadows):

| Level | Color | Usage |
|-------|-------|-------|
| Level 0 (Base) | `#111111` | Main canvas |
| Level 1 (Cards) | `#1A1A1A` | Content blocks, inputs, list items |
| Level 2 (Overlays) | `#252525` | Modals, dropdowns |

### Interaction Effects
- Cards/buttons hover: **1.02x scale-up** (subtle)
- Borders: 1px solid — lighter neutral or primary red
- No box-shadows (maintain flat industrial look)

## Component Patterns

### Buttons
| Type | Background | Text | Border | Hover |
|------|-----------|------|--------|-------|
| Primary | `#D62828` | `#FFFFFF` Bold Uppercase | — | `#E63946` + scale(1.02) |
| Secondary | transparent | `#F5F5F5` | 2px `#D62828` | bg primary/10 |

### Service Cards
- Background: `#1A1A1A`
- Border: 1px `#252525`
- Hover: left border expands 4px→8px in `#D62828`
- Image: grayscale → color on hover (transition 500ms)

### Inputs
- Background: `#1A1A1A`
- Border: 1px `#252525`
- Focus: 1px `#D62828`
- Placeholder: `#A0A0A0`

### Navigation
- Sticky top, glassmorphism: `#111111` 80% opacity + backdrop-blur(12px)
- Bottom border: 1px `#D62828`
- Active link: primary-container color + bottom border

### Chips/Badges
- Background: `#D62828`
- Text: `#FFFFFF`
- Usage: "Available Now", "24/7"

### Stats Bar
- Background: `#1A1A1A`
- Border-top: 1px `#252525`
- Numbers: headline-md white
- Labels: label-md on-surface-variant uppercase
