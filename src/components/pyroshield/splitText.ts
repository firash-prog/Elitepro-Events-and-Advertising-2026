/**
 * Type-splitting utility for the Pyroshield preloader.
 *
 * Splits a phrase into words, and each word into individual characters, while
 * keeping a single running index across the whole phrase. That running index is
 * what drives the left-to-right stagger (`--i`) of the curtain reveal and the
 * shimmer trace, so a multi-word tagline animates as one continuous wave rather
 * than restarting per word.
 */

export type SplitChar = {
  /** The character itself. */
  char: string
  /** Position of this character within the entire phrase, spaces excluded. */
  index: number
}

export type SplitWord = {
  /** The whole word, used as the accessible label for the group. */
  text: string
  chars: SplitChar[]
}

export function splitText(text: string): SplitWord[] {
  let index = 0

  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => ({
      text: word,
      chars: Array.from(word).map((char) => ({ char, index: index++ })),
    }))
}

/** Total character count of a split phrase — used to time the trailing stagger. */
export function charCount(words: SplitWord[]): number {
  return words.reduce((total, word) => total + word.chars.length, 0)
}
