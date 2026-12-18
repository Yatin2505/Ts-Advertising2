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
  { className: 'left-[0%] top-[12%] -rotate-[5deg]', delay: 0.48 },
  { className: 'left-[-2%] top-[46%] rotate-[3deg]', delay: 0.58 },
  { className: 'right-[-2%] top-[9%] rotate-[4deg] sm:right-[-4%]', delay: 0.52 },
  { className: 'right-[-2%] top-[51%] -rotate-[3deg] sm:right-[-3%]', delay: 0.62 },
]

// Bar heights for the growth chart on the laptop screen.
const bars = [20, 28, 25, 36, 32, 43, 40, 52, 49, 63, 72, 88]

/*
  The hero picture: a laptop on a clean pedestal with a violet growth chart,
  surrounded by small glass cards for our services. Built with CSS and SVG,
  so it stays sharp, follows the light/dark theme and adds no image weight.
*/
export function HeroVisual({ started }: { started: boolean }) {
  return (
    <motion.div
      role="img"
      aria-label="A laptop showing campaign growth of 312 percent, with cards for Meta Ads, Google Ads, Reels and Content, and Brand Growth"
      initial={{ opacity: 0, y: 30 }}
      animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 1, delay: 0.28, ease }}
      className="relative mx-auto w-full max-w-[560px]"
    >
      {/* soft arch and glow behind the laptop */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[4%] h-[72%] w-[76%] -translate-x-1/2 rounded-t-full bg-[linear-gradient(180deg,rgb(92_84_228/0.22),rgb(92_84_228/0.02))]"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-[46%] h-[62%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(92_84_228/0.24),transparent)] blur-2xl round"
      />

      <div className="relative mx-auto aspect-[10/9] w-full">
        {/* pedestal */}
        <div aria-hidden className="absolute bottom-0 left-1/2 h-[27%] w-[64%] -translate-x-1/2">
          <div className="absolute -bottom-[6%] left-1/2 h-[14%] w-[90%] -translate-x-1/2 rounded-full [background:var(--hero-floor)] blur-xl" />
          <div className="absolute inset-x-0 bottom-0 top-[14%] rounded-b-[16px] [background:var(--hero-pedestal)] shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]" />
          <div className="absolute inset-x-0 top-0 h-[18%] [clip-path:polygon(13%_0,87%_0,100%_100%,0_100%)] [background:var(--hero-pedestal-top)]" />
        </div>

        {/* laptop */}
        <div aria-hidden className="absolute bottom-[23%] left-1/2 w-[80%] -translate-x-1/2 [perspective:1300px]">
          <div className="origin-bottom [transform:rotateX(5deg)_rotateY(-16deg)_rotateZ(-2.5deg)]">
            <div className="relative rounded-[14px] border border-white/15 bg-[linear-gradient(180deg,#2b2938,#111018)] p-[2.4%] shadow-[0_40px_60px_-24px_rgb(25_20_70/0.6)]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] bg-[linear-gradient(155deg,#1a1535_0%,#0d0b1b_58%,#080711_100%)]">
                {/* faint chart grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.045)_1px,transparent_1px)] bg-[size:12.5%_25%]" />

                <div className="relative flex items-start justify-between p-[6%]">
                  <div>
                    <div className="text-[7px] uppercase tracking-[0.2em] text-white/40 sm:text-[9px]">Live campaigns</div>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full bg-[#4ade80] round" />
                      <span className="text-[8px] text-white/60 sm:text-[10px]">Running</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-[20px] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[30px]">{hero.visual.metric}</div>
                    <div className="mt-[3px] text-[8px] text-white/55 sm:text-[11px]">{hero.visual.metricLabel}</div>
                  </div>
                </div>

                {/* bars and rising line */}
                <div className="absolute inset-x-[6%] bottom-[8%] top-[38%]">
                  <div className="flex h-full items-end gap-[2.6%]">
                    {bars.map((b, i) => (
                      <span
                        key={i}
                        className="w-full rounded-t-[3px]"
                        style={{
                          height: `${b}%`,
                          background:
                            i > 7
                              ? 'linear-gradient(180deg,#b9a8ff,#6a62f5)'
                              : i > 4
                                ? 'linear-gradient(180deg,#7c73ef,#4a43b8)'
                                : 'linear-gradient(180deg,#4b458f,#2a2660)',
                          opacity: i > 7 ? 1 : 0.82,
                        }}
                      />
                    ))}
                  </div>
                  <svg
                    viewBox="0 0 300 120"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full overflow-visible [filter:drop-shadow(0_0_6px_rgb(167_139_250/0.85))]"
                  >
                    <defs>
                      <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#7c73ef" />
                        <stop offset="100%" stopColor="#d7ccff" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M2 110 C 36 106 52 92 82 88 S 128 72 154 64 S 198 54 224 36 S 266 20 296 8"
                      fill="none"
                      stroke="url(#hero-line)"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                    <circle cx="296" cy="8" r="4" fill="#e9e3ff" />
                  </svg>
                </div>
              </div>
            </div>

            {/* laptop base */}
            <div className="relative mx-auto -mt-[1px] h-[9px] w-[112%] -translate-x-[5.4%] rounded-b-[10px] rounded-t-[3px] bg-[linear-gradient(180deg,var(--color-raised),var(--color-surface-2))] shadow-[0_12px_18px_-8px_rgb(25_20_70/0.45)]">
              <span className="absolute left-1/2 top-0 h-[3px] w-[16%] -translate-x-1/2 rounded-b-[4px] bg-black/30" />
            </div>
          </div>
        </div>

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
