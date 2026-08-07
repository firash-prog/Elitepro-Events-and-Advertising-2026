# Pyroshield preloader

A character-split kinetic-type preloader: four deep-blue service words cycle
with a curtain reveal and a shimmering ember trace, then the fiery-orange
tagline lands and the whole panel masks upward to reveal the page.

Live harness: **`/pyroshield`** (`src/pages/PyroshieldPreloaderDemo.tsx`).

## Usage

```tsx
import { useState } from 'react'
import PyroshieldPreloader from '@/components/pyroshield/PyroshieldPreloader'

function App() {
  const [loading, setLoading] = useState(true)
  return (
    <>
      {loading && <PyroshieldPreloader onDone={() => setLoading(false)} />}
      <YourSite />
    </>
  )
}
```

Unmount on `onDone` — the component plays its own exit and only fires the
callback once the curtain has cleared the viewport. Lock `overflow` on
`<html>` while it is mounted if the page behind it scrolls.

## Props

| Prop | Default | Notes |
| --- | --- | --- |
| `onDone` | – | Fired after the curtain clears. |
| `wordHoldMs` | `900` | Dwell *after* a word is fully revealed, not a flat period. |
| `taglineHoldMs` | `1500` | Tagline dwell before the curtain. |
| `exitMs` | `950` | Curtain duration. |
| `charStaggerMs` | `42` | Per-character delay of the reveal wave. |
| `charDurationMs` | `620` | One character's curtain rise. |
| `words` | `PYROSHIELD_SERVICES` | Maintenance, Detection, Extinguishers, Evacuation. |
| `tagline` | `PYROSHIELD_TAGLINE` | `Ignite Safety, Shield Life.` |

Each word's slot is its own reveal time (`charDuration + (len-1) × stagger`) plus
`wordHoldMs`, so a 13-character word gets the same dwell as a 9-character one.
Default run time is ≈ **10.2s**; lower `wordHoldMs` to shorten it.

## How the motion works

**Type splitting.** `splitText()` breaks a phrase into words and each word into
characters, keeping one running index across the whole phrase. `SplitPhrase`
renders each character as its own `<span>` stack and writes that index to a
`--i` custom property; the stylesheet turns `--i` into an `animation-delay`.
That single mechanism produces every staggered effect below.

**The curtain rise.** Each character sits in an `overflow: hidden` window with
the glyph translated below it. On reveal the glyph rises into the window, so it
is uncovered rather than faded or slid.

**The shimmer trace.** A second copy of the same glyph is stacked on the first,
filled with an ember gradient via `background-clip: text` and masked to a narrow
band. The band travels bottom-to-top on exactly the reveal's timing curve, so
the light rides the edge of the curtain and traces each letter's own outline as
it appears. `drop-shadow` on the alpha gives it the sparkling trail.

**The word swap.** The arriving and leaving words are both mounted and both run
the same left-to-right stagger. Mid-swap the line is therefore a hybrid — new
letters on the left, old ones still standing on the right — which is the
signature of the reference motion, not a crossfade.

**The tagline.** Same reveal, then its ember gradient keeps moving: a
`background-position` sheen with a per-character delay, so a highlight wave runs
across the line for as long as it holds.

**The exit.** The panel translates up while the stage inside it lags downward, a
parallax curtain rather than a flat slide, with a lit blue-to-ember hairline
riding the panel's bottom edge.

Character-level work is CSS keyframes (cheap, compositor-friendly, and restarts
for free when React re-keys a word); Framer Motion drives the phase-level
orchestration — bloom cross-fade, responder drift, meter, curtain.

## Design constraints

- **No shield or flame mark.** Brand is carried by colour and typography only.
- **Palette.** Deep blue `#0b2a6b → #5b92ff` for the service words; fiery orange
  `#f97316 → #ef4444` (through `#ffc48a`) for the tagline, the shimmer and the
  embers; dark charcoal `#0a0c0f → #0f1115` ground.
- **Golden ratio.** ~61.8% of the type is blue, ~38.2% orange, and
  `--pyro-tagline-size` is exactly `1.618 ×` `--pyro-word-size` at every stop of
  the `clamp()` — floor, viewport slope and ceiling.
- **Typography.** Montserrat, falling back to Inter. Montserrat is loaded from
  the Google Fonts link in `index.html`.
- **The responder.** `public/media/pyroshield-responder.webp` — cropped, graded
  and duotoned into the palette, feathered to nothing at every edge, held at
  22% opacity and lifted to 34% as the tagline lands. Atmosphere, not a photo.

## Accessibility

The split characters are `aria-hidden`; the container is a polite live region
carrying the current word as plain text, so screen readers hear
"Maintenance", not "M, a, i, n, …". Under `prefers-reduced-motion: reduce` the
cycle, the shimmer, the embers and the drift are all skipped: the tagline is
shown static and dismissed after ~1.3s.
