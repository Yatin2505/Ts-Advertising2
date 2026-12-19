import { motion } from 'motion/react'
import { ArrowRight, BarChart3, Layers, Play, Users } from 'lucide-react'
import type { ReactNode } from 'react'

import { Button } from '../components/Button'
import { HeroVisual } from '../components/HeroVisual'
import { hero } from '../content'
import { useIntroStarted } from '../lib/intro'

const ease = [0.22, 1, 0.36, 1] as const

const proofIcons: Record<string, ReactNode> = {
  chart: <BarChart3 />,
  users: <Users />,
  layers: <Layers />,
}

export function Hero() {
  // Starts at once on a normal visit; on the first load the intro cover
  // releases it at 80% of the opening motion, so the headline rises in
  // while the aperture is still opening.
  const started = useIntroStarted()
  const lines = hero.titleLines.map((line) => line.split(' '))
  const totalWords = lines.reduce((n, l) => n + l.length, 0) + hero.accent.split(' ').length
  let index = 0

  const rise = (delay: number, y = 14) => ({
    initial: { opacity: 0, y },
    animate: started ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 0.6, delay, ease },
  })

  const word = (w: string, accent = false) => {
    const i = index++
    return (
      <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
        <motion.span
          className={accent ? 'inline-block text-violet-text' : 'inline-block'}
          initial={{ y: '105%' }}
          animate={started ? { y: 0 } : { y: '105%' }}
          transition={{ duration: 0.9, delay: i * 0.055, ease }}
        >
          {w}
          {i < totalWords - 1 ? '\u00A0' : ''}
        </motion.span>
      </span>
    )
  }

  return (
    <section id="top" className="relative overflow-hidden pt-[108px] pb-10 sm:pt-[124px] sm:pb-12 lg:pt-[140px] lg:pb-14">
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-6 xl:gap-10">
        <div className="flex flex-col items-start text-left">
          <motion.div
            {...rise(0, 8)}
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/75 py-1.5 pl-3 pr-4 text-[12px] font-medium text-soft shadow-[0_4px_16px_-8px_rgb(92_84_228/0.45)] backdrop-blur sm:text-[13px]"
          >
            <span className="relative grid size-2 place-items-center round" aria-hidden>
              <span className="absolute inset-0 animate-ping-soft rounded-full bg-violet round" />
              <span className="relative size-2 rounded-full bg-violet round" />
            </span>
            {hero.badge}
          </motion.div>

          <h1 className="mt-6 font-display text-[38px] font-semibold leading-[1.03] tracking-[-0.04em] sm:text-[54px] lg:text-[54px] xl:text-[64px]">
            {lines.map((words, li) => (
              <span key={li} className="block">
                {words.map((w) => word(w))}
              </span>
            ))}
            <span className="relative inline-block">
              {hero.accent.split(' ').map((w) => word(w, true))}
              {/* hand-drawn underline under the violet words */}
              <svg
                aria-hidden
                viewBox="0 0 340 22"
                preserveAspectRatio="none"
                fill="none"
                className="pointer-events-none absolute -bottom-[0.1em] left-[1%] h-[0.2em] w-[98%] overflow-visible"
              >
                <motion.path
                  d="M4 14 C 88 3 228 4 336 13"
                  stroke="var(--color-violet)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={started ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
                  transition={{ duration: 0.7, delay: 0.5, ease }}
                />
              </svg>
            </span>
          </h1>

          <motion.p {...rise(0.16)} className="mt-6 max-w-[520px] text-[15px] leading-relaxed text-muted text-pretty sm:text-[17px]">
            {hero.body}
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Button href={hero.primary.href} size="lg" className="!px-[22px]">
              {hero.primary.label}
              <ArrowRight className="size-[18px] transition-transform duration-300 group-hover/button:translate-x-1" strokeWidth={2.2} />
            </Button>
            <Button href={hero.secondary.href} variant="outline" size="lg" className="!px-[20px]">
              <span className="grid size-[22px] place-items-center rounded-full border border-current opacity-80 round">
                <Play className="ml-[1px] size-[10px] fill-current" aria-hidden />
              </span>
              {hero.secondary.label}
            </Button>
          </motion.div>

          <motion.ul {...rise(0.32)} className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-6">
            {hero.proof.map((p, i) => (
              <li
                key={p.label}
                className={
                  i > 0
                    ? 'group/proof flex items-center gap-2 border-l border-hairline-strong pl-5 text-[13px] text-soft transition-colors duration-300 hover:text-fg sm:pl-6 sm:text-[14px]'
                    : 'group/proof flex items-center gap-2 text-[13px] text-soft transition-colors duration-300 hover:text-fg sm:text-[14px]'
                }
              >
                <span className="text-violet-text transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/proof:-translate-y-0.5 group-hover/proof:scale-110 [&_svg]:size-[18px]">
                  {proofIcons[p.icon]}
                </span>
                {p.label}
              </li>
            ))}
          </motion.ul>
        </div>

        <HeroVisual started={started} />
      </div>
    </section>
  )
}
