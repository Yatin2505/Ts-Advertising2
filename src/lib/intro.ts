import { createContext, useContext } from 'react'

/*
  Logo-cutout entrance timing, in milliseconds from the first frame:
  mark fades/scales in, then a small rectangular hole opens in the violet
  cover, stretches wide, then tall until the real hero shows through.
  `total` is when the overlay is removed; `heroStart` is 80% of it, so the
  hero headline starts while the hole is still opening (last 20% overlap).
*/
export const INTRO = {
  markIn: 240,
  holeStart: 300,
  formEnd: 390,
  horizontalEnd: 770,
  verticalEnd: 1090,
  heroStart: 912, // 80% of 1140
  total: 1140,
} as const

// Hero reads this: false until the entrance reaches the 80% mark.
// Default true so pages without the intro animate at once.
export const IntroContext = createContext(true)

export function useIntroStarted(): boolean {
  return useContext(IntroContext)
}
