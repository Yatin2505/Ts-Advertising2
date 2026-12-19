import { createContext, useContext } from 'react'

/*
  Preloader timing, in milliseconds from the first frame:
  the logo, name and loading bar play in, then the cover slides up.
  `total` is when the cover is removed; `heroStart` starts the hero
  motion a little before the end so the page comes in smoothly.
*/
export const INTRO = {
  exitStart: 980,
  heroStart: 860,
  total: 1400,
} as const

// Hero reads this: false until the preloader starts its exit.
// Default true so pages without the intro animate at once.
export const IntroContext = createContext(true)

export function useIntroStarted(): boolean {
  return useContext(IntroContext)
}
