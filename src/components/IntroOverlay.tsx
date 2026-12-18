import { motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { INTRO } from '../lib/intro'

const expoOut: [number, number, number, number] = [0.16, 1, 0.3, 1]
const BRAND = '#5c54e4'

/*
  Intro cover: a solid brand-violet layer with the logo mark in the centre.
  The hole is an SVG mask (one white rect with a black rounded rect cut out),
  so the page under it stays the real page, not a picture. The small hole
  grows wide first, then tall. If a browser has no mask support, the layer
  still fades out at the end (the opacity keyframes on the wrapper), so the
  hero is always revealed. The parent removes this node after INTRO.total.
*/
export function IntroOverlay() {
  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }))

  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const { w, h } = size
  const holeW = Math.min(180, Math.round(w * 0.44))
  const holeH = Math.min(104, Math.round(h * 0.14))
  const x0 = (w - holeW) / 2
  const y0 = (h - holeH) / 2
  const overscan = 24
  const fullW = w + overscan * 2
  const fullH = h + overscan * 2

  const total = INTRO.total / 1000
  const holeDur = (INTRO.verticalEnd - INTRO.holeStart) / 1000
  const span = INTRO.verticalEnd - INTRO.holeStart
  const times = [0, (INTRO.formEnd - INTRO.holeStart) / span, (INTRO.horizontalEnd - INTRO.holeStart) / span, 1]

  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 z-[100] cursor-default"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: total, times: [0, 0.95, 1], ease: 'linear' }}
    >
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 block h-full w-full" focusable="false" aria-hidden>
        <defs>
          <mask id="intro-aperture-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={w} height={h}>
            <rect x="0" y="0" width={w} height={h} fill="#fff" />
            <motion.rect
              fill="#000"
              rx={18}
              initial={{ x: w / 2, y: h / 2, width: 0, height: 0 }}
              animate={{
                x: [w / 2, x0, -overscan, -overscan],
                y: [h / 2, y0, y0, -overscan],
                width: [0, holeW, fullW, fullW],
                height: [0, holeH, holeH, fullH],
              }}
              transition={{
                duration: holeDur,
                delay: INTRO.holeStart / 1000,
                times,
                ease: [expoOut, expoOut, expoOut],
              }}
            />
          </mask>
        </defs>
        <rect x="0" y="0" width={w} height={h} fill={BRAND} mask="url(#intro-aperture-mask)" />
      </svg>

      {/* Centre monogram: the logo mark on a white brand tile. */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <motion.span
          className="grid size-[76px] place-items-center rounded-[20px] bg-white p-4 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)] sm:size-[92px] sm:rounded-[24px] sm:p-5"
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: [0, 1, 1, 0], scale: [0.86, 1, 1, 1.06] }}
          transition={{
            duration: total,
            times: [0.02, (20 + INTRO.markIn) / INTRO.total, 0.42, 0.56],
            ease: [expoOut, 'linear', expoOut],
          }}
        >
          <img src="/ts-advertising-mark.png?v=2" alt="" className="h-full w-full object-contain" />
        </motion.span>
      </div>
    </motion.div>
  )
}
