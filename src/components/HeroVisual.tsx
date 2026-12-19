import { motion } from 'motion/react'
import { Clapperboard, Megaphone, TrendingUp } from 'lucide-react'
import type { ReactNode } from 'react'

import { hero } from '../content'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

// The four-colour Google "G", as in the reference art.
function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className="size-[22px] sm:size-[26px]">
      <path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.8-2.1 5.1-4.4 6.7v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.2z" />
      <path fill="#34A853" d="M24 46c6 0 11-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.6-3.8-12.3-9H4.3v5.7C7.8 41 15.3 46 24 46z" />
      <path fill="#FBBC05" d="M11.7 28.3c-.4-1.3-.7-2.8-.7-4.3s.3-3 .7-4.3v-5.7H4.3C2.9 16.9 2 20.3 2 24s.9 7.1 2.3 10l7.4-5.7z" />
      <path fill="#EA4335" d="M24 10.7c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.1 30 2 24 2 15.3 2 7.8 7 4.3 14l7.4 5.7c1.7-5.2 6.6-9 12.3-9z" />
    </svg>
  )
}

const icons: Record<string, ReactNode> = {
  megaphone: <Megaphone />,
  google: <GoogleG />,
  video: <Clapperboard />,
  trending: <TrendingUp />,
}

// Where each floating card sits around the laptop, and when it enters.
const cardPlaces = [
  { className: 'left-[-2%] top-[8%] -rotate-[6deg] sm:left-[0%]', delay: 0.5 },
  { className: 'left-[-3%] top-[50%] rotate-[4deg] sm:left-[-1%]', delay: 0.6 },
  { className: 'right-[-2%] top-[14%] rotate-[5deg] sm:right-[0%]', delay: 0.54 },
  { className: 'right-[-3%] top-[55%] -rotate-[4deg] sm:right-[-1%]', delay: 0.64 },
]

/*
  The hero picture: a 3D laptop showing a rising violet growth chart, floating
  above a white pedestal with a pale lilac disc behind it. A light and a dark
  image match the two themes; the service cards stay live HTML so they stay
  sharp and follow the theme.
*/
export function HeroVisual({ started }: { started: boolean }) {
  return (
    <motion.div
      role="img"
      aria-label="A laptop showing a rising violet growth chart above a white pedestal, with cards for Meta Ads, Google Ads, Reels & Content and Brand Growth"
      initial={{ opacity: 0, y: 30 }}
      animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 1, delay: 0.26, ease }}
      className="relative mx-auto w-full max-w-[640px]"
    >
      <div className="relative aspect-[1184/880] w-full">
        <img
          src="/images/hero-laptop-light.jpg"
          alt=""
          loading="eager"
          decoding="async"
          draggable={false}
          className="hero-shot hero-shot-light pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
        />
        <img
          src="/images/hero-laptop-dark.jpg"
          alt=""
          loading="eager"
          decoding="async"
          draggable={false}
          className="hero-shot hero-shot-dark pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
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
              <div className="flex flex-col items-center gap-1 rounded-[18px] border border-hairline-strong bg-surface/85 px-3 py-2.5 shadow-[0_16px_36px_-18px_rgb(50_42_130/0.4)] backdrop-blur-md sm:gap-1.5 sm:rounded-[22px] sm:px-5 sm:py-3.5">
                <span className="grid size-6 place-items-center text-violet-text [&_svg]:size-[22px] sm:size-7 sm:[&_svg]:size-[26px]">
                  {icons[c.icon]}
                </span>
                <span className="whitespace-nowrap text-[10px] font-semibold tracking-[-0.01em] text-fg sm:text-[13px]">{c.label}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
