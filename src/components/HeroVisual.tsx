import { motion } from 'motion/react'
import { Clapperboard, Megaphone, Search, TrendingUp } from 'lucide-react'
import type { ReactNode } from 'react'

import { hero } from '../content'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

const icons: Record<string, ReactNode> = {
  megaphone: <Megaphone />,
  search: <Search />,
  video: <Clapperboard />,
  trending: <TrendingUp />,
}

// Where each floating card sits around the laptop, and when it enters.
const cardPlaces = [
  { className: 'left-[-2%] top-[12%] -rotate-[5deg]', delay: 0.5 },
  { className: 'left-[-3%] top-[46%] rotate-[3deg]', delay: 0.6 },
  { className: 'right-[-2%] top-[15%] rotate-[4deg]', delay: 0.54 },
  { className: 'right-[-3%] top-[49%] -rotate-[3deg]', delay: 0.64 },
]

/*
  The hero picture: a 3D laptop on a clean pedestal with a violet growth
  chart, surrounded by small glass cards for our services. A light and a
  dark image match the two themes; the service cards stay live HTML so they
  stay sharp and follow the theme.
*/
export function HeroVisual({ started }: { started: boolean }) {
  return (
    <motion.div
      role="img"
      aria-label="A laptop showing a rising violet growth chart on a pedestal, with cards for Meta Ads, Google Ads, Reels and Content, and Brand Growth"
      initial={{ opacity: 0, y: 30 }}
      animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 1, delay: 0.26, ease }}
      className="relative mx-auto w-full max-w-[580px]"
    >
      {/* soft violet glow behind the scene */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(92_84_228/0.26),transparent)] blur-2xl round"
      />

      <div className="relative aspect-[4/3] w-full">
        <img
          src="/images/hero-laptop-light.jpg"
          alt=""
          loading="eager"
          decoding="async"
          draggable={false}
          className="hero-shot hero-shot-light pointer-events-none absolute inset-0 h-full w-full scale-[1.1] select-none object-cover"
        />
        <img
          src="/images/hero-laptop-dark.jpg"
          alt=""
          loading="eager"
          decoding="async"
          draggable={false}
          className="hero-shot hero-shot-dark pointer-events-none absolute inset-0 h-full w-full scale-[1.1] select-none object-cover"
        />

        {/* floating service cards */}
        {hero.visual.cards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={started ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.92 }}
            transition={{ duration: 0.7, delay: cardPlaces[i].delay, ease }}
            className={cx('absolute z-10', cardPlaces[i].className)}
          >
            <div className="animate-float [animation-duration:6.5s]" style={{ animationDelay: `${-i * 1.4}s` }}>
              <div className="flex items-center gap-2 rounded-[14px] border border-hairline-strong bg-surface/90 px-2.5 py-2 shadow-[0_18px_40px_-18px_rgb(50_42_130/0.4)] backdrop-blur-md sm:gap-2.5 sm:rounded-[16px] sm:px-3.5 sm:py-2.5">
                <span className="grid size-6 shrink-0 place-items-center rounded-[8px] bg-violet/15 text-violet-text [&_svg]:size-3.5 sm:size-8 sm:rounded-[10px] sm:[&_svg]:size-4">
                  {icons[c.icon]}
                </span>
                <span className="whitespace-nowrap text-[11px] font-semibold tracking-[-0.01em] text-fg sm:text-[13px]">{c.label}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
