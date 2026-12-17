import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

import { AdsCard, ReachCard, SocialCard } from '../components/AdCards'
import { Button } from '../components/Button'
import { CheckBadge } from '../components/CheckBadge'
import { hero } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[140px] pb-4 lg:pt-[176px]">
      {/* soft brand bloom behind the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[420px] h-[520px] w-[900px] max-w-full -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(92_84_228/0.22),transparent)] blur-2xl round"
      />

      <div className="relative mx-auto flex max-w-[1440px] flex-col items-center px-4 text-center">
        <motion.ul
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
          className="flex flex-col items-center gap-x-[26px] gap-y-2 text-[15px] tracking-[-0.01em] text-[#c9c9cc] sm:flex-row sm:text-[17.5px]"
        >
          {hero.proof.map((p, i) => (
            <motion.li
              key={i}
              variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
              className="flex items-center gap-[10px]"
            >
              <CheckBadge />
              <span>
                {p.text}
                {p.strong ? <span className="text-white">{p.strong}</span> : null}
                {p.after}
              </span>
            </motion.li>
          ))}
        </motion.ul>

        <h1 className="mt-[30px] max-w-[1000px] font-display text-[42px] font-semibold leading-[1.04] tracking-[-0.038em] text-balance sm:text-[60px] lg:mt-[38px] lg:text-[78px]">
          {hero.title.split(' ').map((word, i, words) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.25 + i * 0.08, ease }}
              >
                {word}
                {i < words.length - 1 ? '\u00A0' : ''}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease }}
          className="mt-[34px] flex flex-wrap items-center justify-center gap-x-[24px] gap-y-3 lg:mt-[38px]"
        >
          <Button href={hero.primary.href} size="lg" className="!px-[24px]">
            {hero.primary.label}
            <ArrowRight className="size-[19px] transition-transform duration-300 group-hover/button:translate-x-1" strokeWidth={2.2} />
          </Button>
          <Button href={hero.secondary.href} variant="ghost" size="lg">
            {hero.secondary.label}
          </Button>
        </motion.div>
      </div>

      {/* floating work samples */}
      <div className="relative mx-auto mt-[54px] grid w-full max-w-[1060px] items-center gap-4 px-4 sm:grid-cols-3 lg:mt-[64px]">
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.6, ease }}
          className="sm:-rotate-2"
        >
          <div className="animate-float">
            <ReachCard />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.75, ease }}
          className="z-10 sm:-mt-8"
        >
          <div className="animate-float [animation-delay:-2.5s]">
            <SocialCard />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 3 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.9, ease }}
          className="sm:rotate-2"
        >
          <div className="animate-float [animation-delay:-4.5s]">
            <AdsCard />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
