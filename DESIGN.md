# ElitePro Design System

This document defines the design rules and constraints for this project. Every UI component must follow these guidelines.

---

## Typography

### Font Stack

**Display Font (Headlines, h1–h3, .font-display)**
- Primary: `Cabinet Grotesk`
- RTL fallback: `Tajawal`, `IBM Plex Sans Arabic`
- Font style: Tight tracking (-0.015em), uppercase labels, bold to extrabold weights (600–800)

**Body Font (Paragraphs, labels, UI text)**
- Primary: `Plus Jakarta Sans`
- RTL fallback: `IBM Plex Sans Arabic`, `Tajawal`
- Font style: Regular to semibold (400–600), smooth readability

**Monospace Font (Code, data, timestamps)**
- Fallback only: `Monaco`, `Courier New`, system monospace
- Use for: code blocks, API keys, timestamps, numeric data tables

### Fonts to NEVER Use
- ❌ **Inter** — Too generic, same weight distribution as Open Sans
- ❌ **Roboto** — Overused, lacks personality
- ❌ **Open Sans** — Default fallback, flattens brand voice
- ❌ **Arial** — System default, kills premium feel
- ❌ **system-ui** — Never reference directly; rely on declared fallback order instead

### Type Scale & Weight

Size increments use **3x jumps** (not 1.5x):
- Body: 0.875rem (14px)
- Small: 1rem (16px)
- Default: 1.25rem (20px)
- Large: 2rem (32px)
- XL: 2.5rem (40px)
- 2XL: 3rem (48px)
- 3XL/Hero: 4rem–5rem (64px–80px)

Weight **extremes only** (no middle grays):
- Light display: 200–300 (rare, uppercase only)
- Body: 400, 500
- Emphasis: 600–700 (headlines, nav labels)
- Headlines: 800 (extrabold)

---

## Color

### Palette

**Dominant Color: Gold**
- CSS Variable: `--primary` = `45 65% 52%` → `#d4af37`
- Hex also stored as: `--gold: #d4af37`
- Use for: primary buttons, focus rings, accent highlights, brand accent, CTAs
- Gradient variant: `text-gold-gradient` (shimmer animation)

**Accent Color: Emerald**
- CSS Variable: `--accent` = `160 100% 45%` → `#00e6a1`
- Hex also stored as: `--emerald: #00e6a1`
- Use for: success states, live indicators, secondary highlights, glows
- Glow variant: `text-emerald-glow` (text-shadow with 24px blur)

**Background: Royal Deep**
- CSS Variable: `--background` = `215 65% 11%` → `#0a192f`
- Hex also stored as: `--royal-deep: #0a192f`
- Use for: page background, darkest fills

**Secondary: Royal Mid & Card**
- `--secondary` = `212 50% 20%` → `#002b49`
- `--card` = `214 55% 14%` → `#0d2137`
- Use for: card fills, secondary panels, input backgrounds

**Sapphire Blue**
- Hex: `#2f6bff`
- Use for: secondary labels, accent lines, subtle UI borders
- Often paired with Gold in gradients

### Color Variables Available
All colors use HSL format in CSS:
```css
--primary: 45 65% 52%;      /* Gold */
--accent: 160 100% 45%;     /* Emerald */
--background: 215 65% 11%;  /* Royal deep */
--secondary: 212 50% 20%;   /* Royal mid */
--card: 214 55% 14%;        /* Card bg */
--foreground: 0 0% 100%;    /* White text */
--border: 213 40% 24%;      /* Border color */
--input: 213 40% 24%;       /* Input bg */
--muted: 212 50% 20%;       /* Muted text bg */
--muted-foreground: 213 25% 65%; /* Muted text */
--destructive: 0 84.2% 60.2%; /* Red error */
--ring: 45 65% 52%;         /* Focus ring (gold) */
```

### Forbidden Color Patterns
- ❌ Purple or Indigo gradients on white backgrounds
- ❌ Pastel color schemes (all colors are saturated, dark mode)
- ❌ Low-contrast text (must be ≥7:1 WCAG AAA on dark bg)
- ❌ Gray-only interfaces (always include gold or emerald accents)

---

## Spacing & Layout

### Base Rhythm: 8px Grid

All spacing uses 8px increments:
- xs: 0.5rem (4px) — only for inline icon gaps
- sm: 0.75rem (6px) — tight padding around labels
- md: 1rem (8px) — base padding, gaps between inline elements
- lg: 1.5rem (12px) — card internal padding, section gaps
- xl: 2rem (16px) — major section gaps
- 2xl: 2.5rem (20px) — hero sections
- 3xl: 3rem (24px) — hero to section breathing room

### Border Radius

All border-radius uses:
- Base: `--radius: 0.75rem` (12px)
- XL: `calc(var(--radius) + 4px)` = 16px (large cards, modals)
- LG: `var(--radius)` = 12px (standard cards)
- MD: `calc(var(--radius) - 2px)` = 10px (buttons, inputs)
- SM: `calc(var(--radius) - 4px)` = 8px (small icons, badges)
- XS: `calc(var(--radius) - 6px)` = 6px (tiny accents)

### Container Queries
Use `@container/card-header` and similar for adaptive layouts inside cards.

---

## Shadows

### Shadow Rules

Use **minimal, elevated shadows only**:
- `shadow-xs`: `0 1px 2px 0 rgb(0 0 0 / 0.05)` — for hover lift
- `shadow-sm`: `0 1px 3px 0 rgb(0 0 0 / 0.1)` — standard elevation
- **Never** use 0.05, 0.1-opacity shadows on *everything* — only on interactive elements on hover
- **No blurred drop shadows** — use focused box-shadows with specific colors (gold, emerald, sapphire glows)

### Special Shadows (Custom Utilities)
- `.ring-gold-soft`: `0 0 0 1px rgba(212, 175, 55, 0.35), 0 0 40px -8px rgba(212, 175, 55, 0.35)` — gold glow on cards
- `.magnetic-btn:hover`: `0 14px 40px -10px rgba(212, 175, 55, 0.6), 0 4px 14px rgba(0, 0, 0, 0.4)` — elevated button
- `.card-border-light:hover`: Gold gradient border with glow — see index.css for full definition

---

## Components

### shadcn/ui Primitives (Import from `src/components/ui/`)

**Core UI Blocks:**
- `Button` (variant: default, destructive, outline, secondary, ghost, link)
- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`
- `Input`, `Textarea`, `Label`
- `Select`, `Checkbox`, `Radio`, `Toggle`, `Switch`
- `Dialog`, `AlertDialog`, `Popover`, `Tooltip`, `Hover Card`
- `Tabs`, `Accordion`, `Collapsible`
- `Drawer`, `Sheet`, `Sidebar`
- `Badge`, `Alert`, `Skeleton`, `Spinner`, `Progress`
- `Table`, `Pagination`, `Breadcrumb`
- `Dropdown Menu`, `Context Menu`, `Command` (search/command palette)

### Project-Specific Components (Import from `src/components/`)

**Navigation & Layout:**
- `Navbar` — Global navigation with bilingual support, glass morphism
- `PageChrome` — Page wrapper with shared layout patterns
- `Footer` — Site footer with contact info, hubs

**Section Components:**
- `Hero` — Full-height hero with title, subtitle, CTA
- `About` — Team/company overview section
- `Services` — Service grid or carousel
- `SelectedWorks` / `CaseStudies` — Portfolio showcase with images
- `Capabilities` / `CapabilitiesPillars` — Feature pillars (5 capabilities with icons)
- `Locations` — Multi-location gallery or map
- `TrustBanner` — Client logos, stats ticker
- `Faq` — Accordion-based FAQs
- `RfpWizard` — Multi-step form for quote requests

**Interactive & Animation:**
- `Cursor` — Custom cursor ring (gold circle outline)
- `Preloader` — Cinematic loading screen with particles, spotlight, stage lighting
- `ScrollProgress` — Fixed progress bar at top (gold → sapphire → emerald gradient)
- `MagneticButton` — Button that "pulls" toward cursor
- `Equalizer` — Audio visualizer bars
- `CountUp` — Animated number counter for stats
- `ThreeViewer` — Three.js 3D scene viewer

**Utility Sections:**
- `WhatsAppFab` — Floating action button (WhatsApp chat)

### Custom Utility Classes (in `index.css`)

- `.glass` — Frosted glass background (blue-tinted blur, light border)
- `.glass-gold` — Gold-tinted glass variant
- `.text-gold-gradient` — Shimmer text effect (gold gradient)
- `.text-emerald-glow` — Glowing emerald text
- `.ring-gold-soft` — Soft gold ring/glow box-shadow
- `.link-lux` — Luxury link style (color + text-shadow on hover)
- `.card-border-light` — Card with glowing border on hover
- `.magnetic-btn` — Button with elevated shadow on hover
- `.no-scrollbar` — Hide scrollbar while keeping scroll
- `.bg-grid-tech` — Animated tech grid background
- `.cursor-ring` — Custom cursor dot
- `.scroll-progress` — Top progress indicator
- `.anim-pulse-dot`, `.anim-float` — Reusable animations

---

## Forbidden Patterns

### Layout & Composition
- ❌ **Three rounded cards in a row** — Forces uneven layouts; use asymmetry (2 large + 1 small, or staggered grid)
- ❌ **Centered-everything heroes** — Monotonous, kills hierarchy; use asymmetry (text left, image right) with offset
- ❌ **0.1-opacity drop shadows on every element** — Washes out depth; use shadow only on hover/interactive states

### Spacing & Rhythm
- ❌ **Inconsistent padding** — All padding must align to 8px grid
- ❌ **Line-height > 1.8 for body text** — Kills readability at 16px size
- ❌ **Margins between text elements** — Use line-height and letter-spacing instead

### Typography
- ❌ **Mixing weight extremes without purpose** — Semibold (600) is never used for body; use 400 or 700 only
- ❌ **All-caps body text** — Only for labels, nav, headers
- ❌ **Size jumps < 3x** — Each size breakpoint must be 3x the previous (14 → 20 → 32 → 48, not 16 → 18 → 20)

### Color
- ❌ **Using both primary AND secondary on same section** — Choose one per section (primary for CTA, secondary for bg)
- ❌ **Accent on accent** — Emerald glows on gold buttons look chaotic; choose one highlight
- ❌ **Gray text without semantic meaning** — If text is muted, use `text-muted-foreground` with `--muted-foreground` color (65% gray)

### Interaction
- ❌ **Hover states without visual feedback** — All interactive elements must have `:hover`, `:focus-visible`, or `aria-pressed` states
- ❌ **Transitions > 0.5s** — Motion must feel snappy (0.2–0.35s default); 0.5s+ for full-page animations only
- ❌ **No focus rings** — Focus ring is always 2px gold with 3px offset (defined in index.css :focus-visible)

---

## Animation & Motion

### Default Transition Speeds
- Quick feedback (hover, color): **0.2s** ease
- Moderate interactions (open/close, slide): **0.35s** ease
- Full page effects (hero zoom, parallax): **0.5s+** ease-in-out

### Keyframe Animations (Defined in index.css)
- `accordion-down` / `accordion-up` — Smooth height collapse (0.2s)
- `gold-shimmer` — Looping background-position shift (6s)
- `float-y` — Gentle vertical bob (5s)
- `pulse-dot` — Expanding dot pulse (1.6s)
- `ticker-x` — Horizontal ticker loop (30s)
- `hero-zoom` — Slow background zoom (26s alternate)
- `grid-pan` — Tech grid animation (10s)

### Motion Reduction
Always wrap animations in `@media (prefers-reduced-motion: reduce)` — animations should animate: none when user prefers no motion.

---

## Accessibility & Dark Mode

### Dark Mode
- Entire site is dark-first (no light mode toggle currently)
- All colors use HSL format for consistent contrast across themes
- Use `dark:` Tailwind prefix only if light mode is added later

### Focus States
- All interactive elements have a 2px solid gold outline with 3px offset
- No element can be invisible on focus (outline must contrast ≥ 7:1)

### WCAG AA Compliance
- All text must meet ≥ 4.5:1 contrast ratio (AAA where possible)
- Buttons must be ≥ 44x44px (min-height: h-10 = 40px + padding)
- Link underlines or other visual indicators required

### RTL Support
- Arabic language support via `html[dir='rtl']`
- Font stack swaps: `Tajawal` first for Arabic
- Transform properties use `rtl:` class modifiers
- Flexbox gaps don't need RTL fixes; use `ms-` / `me-` for margins

---

## Performance & Best Practices

### Image Optimization
- Use Next.js `<Image>` component (if this becomes Next.js)
- Max image width: 1200px for desktop, 640px for mobile
- Prefer WebP with JPEG fallback
- Always include `alt` text for accessibility

### CSS-in-JS Constraints
- Use Tailwind classes first; avoid inline `style={{ }}` 
- Custom CSS in `index.css` only; component scopes should be minimal
- Use `cn()` utility for merging Tailwind + custom classes

### Bundle & Load
- Lazy-load heavy 3D components (ThreeViewer, Preloader)
- No auto-playing video or sound
- Preload critical fonts (Plus Jakarta Sans, Cabinet Grotesk)

---

## Summary Checklist

Before shipping any new component:
- [ ] Font: Display (Cabinet Grotesk) OR Body (Plus Jakarta Sans) — never Inter, Roboto, Arial
- [ ] Colors: Uses 1 dominant (gold) + 1 accent (emerald) max per section
- [ ] Spacing: All padding/margins align to 8px grid
- [ ] Border Radius: Uses `--radius` and calc() variants, not hardcoded values
- [ ] Shadows: Minimal (shadow-xs only on hover); no 0.1-opacity everywhere
- [ ] Components: Reuses shadcn/ui + project components; no custom buttons/cards
- [ ] Forbidden: No 3-card rows, no centered heroes, no multi-gradient text
- [ ] Motion: 0.2–0.35s for interactions; wraps in `prefers-reduced-motion`
- [ ] Accessibility: Focus ring is gold, ≥ 44x44px buttons, ≥ 4.5:1 contrast
- [ ] RTL: Uses `dir="rtl"`, `ms-`/`me-`, and Arabic font stack
