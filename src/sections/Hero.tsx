import { motion } from 'motion/react'
import { ArrowRight, Lock } from 'lucide-react'

import { Button } from '../components/Button'
import { hero } from '../content'
import { useIntroStarted } from '../lib/intro'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  // Starts at once on a normal visit; on the first load the intro cover
  // releases it at 80% of the opening motion, so the headline rises in
  // while the aperture is still opening.
  const started = useIntroStarted()
  const leadWords = hero.title.split(' ')
  const words = [...leadWords, ...hero.accent.split(' ')]

  const rise = (delay: number, y = 14) => ({
    initial: { opacity: 0, y },
    animate: started ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 0.6, delay, ease },
  })

  return (
    <section id="top" className="relative overflow-hidden pt-[128px] pb-16 sm:pt-[160px] lg:pt-[176px] lg:pb-24">
      {/* quiet backdrop: soft violet bloom and a faint dot grid */}
      <div aria-hidden className="dots pointer-events-none absolute inset-x-0 top-0 h-[520px]" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-160px] h-[560px] w-[900px] max-w-[130%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--color-bloom),transparent)] blur-2xl round"
      />

      <div className="relative mx-auto flex max-w-[1120px] flex-col items-center px-4 text-center">
        <motion.div {...rise(0, 8)} className="inline-flex items-center gap-2 rounded-full border border-hairline bg-tint py-1.5 pl-1.5 pr-4 text-[13px] font-medium text-soft backdrop-blur">
          <span className="grid size-6 place-items-center rounded-full bg-white p-[4px] shadow-[0_2px_8px_-2px_rgb(92_84_228/0.55)]">
            <img src="/ts-advertising-mark.png?v=2" alt="" className="h-full w-full object-contain" />
          </span>
          {hero.badge}
        </motion.div>

        <h1 className="mt-6 max-w-[900px] font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-balance sm:text-[60px] lg:text-[76px]">
          {words.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className={i >= leadWords.length ? 'inline-block text-violet-text' : 'inline-block'}
                initial={{ y: '105%' }}
                animate={started ? { y: 0 } : { y: '105%' }}
                transition={{ duration: 0.9, delay: i * 0.06, ease }}
              >
                {word}
                {i < words.length - 1 ? '\u00A0' : ''}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p {...rise(0.14)} className="mt-6 max-w-[600px] text-[16px] leading-relaxed text-muted text-pretty sm:text-[18px]">
          {hero.body}
        </motion.p>

        <motion.div {...rise(0.22)} className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <Button href={hero.primary.href} size="lg" className="!px-[24px]">
            {hero.primary.label}
            <ArrowRight className="size-[19px] transition-transform duration-300 group-hover/button:translate-x-1" strokeWidth={2.2} />
          </Button>
          <Button href={hero.secondary.href} variant="outline" size="lg">
            {hero.secondary.label}
          </Button>
        </motion.div>

        <motion.ul {...rise(0.3)} className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 text-[14px] text-muted">
          {hero.proof.map((s, i) => (
            <li key={s.label} className="flex items-baseline gap-1.5">
              {i > 0 ? <span aria-hidden className="mr-5 hidden size-1 self-center rounded-full bg-faint/60 sm:inline-block" /> : null}
              <span className="font-display text-[19px] font-semibold tracking-[-0.02em] text-fg tabular">{s.value}</span>
              {s.label}
            </li>
          ))}
        </motion.ul>
      </div>

      {/* minimal browser frame showing real work across our services */}
      <motion.div
        initial={{ opacity: 0, y: 44 }}
        animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 44 }}
        transition={{ duration: 1.1, delay: 0.34, ease }}
        className="relative mx-auto mt-14 w-full max-w-[1060px] px-4 sm:mt-16"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--color-bloom),transparent)] blur-2xl round"
        />
        <div className="depth relative overflow-hidden rounded-[26px] bg-surface p-2 shadow-[0_40px_100px_-50px_rgb(92_84_228/0.7)] sm:rounded-[30px] sm:p-3">
          <div className="flex items-center gap-2 px-2 pb-2.5 pt-1.5 sm:px-3 sm:pb-3">
            <span className="flex gap-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-tint-hover round" />
              <span className="size-2.5 rounded-full bg-tint-hover round" />
              <span className="size-2.5 rounded-full bg-tint-hover round" />
            </span>
            <span className="mx-auto flex h-7 items-center gap-1.5 rounded-full bg-tint px-3 text-[12px] text-muted">
              <Lock className="size-3" aria-hidden />
              ts-advertising.in
            </span>
            <span className="w-[42px]" aria-hidden />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {hero.showcase.map((s, i) => (
              <figure
                key={s.tag}
                className={
                  i === 0
                    ? 'group relative col-span-2 overflow-hidden rounded-[18px] sm:rounded-[22px]'
                    : 'group relative col-span-1 overflow-hidden rounded-[14px] sm:rounded-[20px]'
                }
              >
                <img
                  src={s.image}
                  alt={s.alt}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={
                    i === 0
                      ? 'aspect-[16/9] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03] sm:aspect-[21/9]'
                      : 'aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04] sm:aspect-[16/10]'
                  }
                />
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-3 text-left text-white sm:p-5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-white/70 sm:text-[11px]">{s.tag}</span>
                  <span className="font-display text-[14px] font-semibold leading-snug tracking-[-0.02em] text-balance sm:text-[20px]">{s.title}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
