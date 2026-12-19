import { motion } from 'motion/react'

import { INTRO } from '../lib/intro'

const ease = [0.22, 1, 0.36, 1] as const
const curtainEase = [0.76, 0, 0.24, 1] as const

/*
  Preloader: a clean theme-coloured cover with the logo mark, the brand name
  and a thin violet loading bar. When the bar fills, the whole cover slides
  up like a curtain and shows the real home page under it. The parent removes
  this node after INTRO.total.
*/
export function IntroOverlay() {
  const total = INTRO.total / 1000
  const exitAt = INTRO.exitStart / INTRO.total

  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 z-[100] cursor-default overflow-hidden"
      initial={{ y: '0%' }}
      animate={{ y: ['0%', '0%', '-100%'] }}
      transition={{ duration: total, times: [0, exitAt, 1], ease: ['linear', curtainEase] }}
    >
      <div className="absolute inset-0 bg-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_50%_46%,rgb(92_84_228/0.16),transparent_70%)]" />

      <motion.div
        className="relative grid h-full w-full place-items-center"
        animate={{ opacity: [1, 1, 0], y: [0, 0, -20] }}
        transition={{ duration: total, times: [0, exitAt, 1], ease: ['linear', ease] }}
      >
        <div className="flex flex-col items-center px-6">
          <motion.img
            src="/ts-advertising-mark.png?v=2"
            alt=""
            draggable={false}
            className="h-[60px] w-auto sm:h-[74px]"
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease }}
          />
          <motion.p
            className="mt-5 font-display text-[19px] font-bold tracking-[0.18em] text-violet-text sm:text-[23px]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease }}
          >
            TS-ADVERTISING
          </motion.p>
          <motion.p
            className="mt-2 text-[12px] font-medium uppercase tracking-[0.14em] text-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.22 }}
          >
            Digital Marketing &amp; Web Development
          </motion.p>

          <div className="mt-7 h-[3px] w-[150px] overflow-hidden rounded-full bg-tint-strong round">
            <motion.div
              className="h-full rounded-full bg-violet round"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.9, delay: 0.14, ease }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
