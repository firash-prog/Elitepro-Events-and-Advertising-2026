import { useMemo } from 'react'
import { splitText } from './splitText'

type SplitPhraseProps = {
  text: string
  /** `in` plays the curtain rise + shimmer trace, `out` plays the staggered exit. */
  state: 'in' | 'out'
  /** Extra offset added to every character index, to chain phrases together. */
  indexOffset?: number
  className?: string
}

/**
 * Renders a phrase as individually animatable characters.
 *
 * Every glyph is a three-layer stack:
 *   .pyro-char        — the clipping window (the curtain)
 *   .pyro-char__lift  — the pane that rises through it
 *   .pyro-char__ink   — the letter
 *   .pyro-char__glint — the same letter, masked to a travelling band of light
 *
 * The `--i` custom property carries the character's position in the phrase; the
 * stylesheet turns it into an animation-delay, which is what produces the
 * left-to-right wave (and, during a swap, the hybrid word of the reference).
 *
 * The whole split is hidden from assistive tech — the preloader announces the
 * current word once, as plain text, through its own live region — so nobody
 * has to hear "M, a, i, n, t, e, n, a, n, c, e".
 */
export default function SplitPhrase({ text, state, indexOffset = 0, className }: SplitPhraseProps) {
  const words = useMemo(() => splitText(text), [text])

  return (
    <div className={className} aria-hidden="true">
      {words.map((word, wordIndex) => (
        <span className="pyro-group" key={`${word.text}-${wordIndex}`}>
          {word.chars.map(({ char, index }) => (
            <span
              className={`pyro-char pyro-char--${state}`}
              key={index}
              style={{ '--i': index + indexOffset } as React.CSSProperties}
            >
              <span className="pyro-char__lift">
                <span className="pyro-char__ink">{char}</span>
                <span className="pyro-char__glint">{char}</span>
              </span>
            </span>
          ))}
        </span>
      ))}
    </div>
  )
}
