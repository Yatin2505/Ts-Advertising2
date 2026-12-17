import { AnimatePresence, motion, useInView } from 'motion/react'
import { ArrowRight, Check, Heart, Printer, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode, RefObject } from 'react'

import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { CountUp } from '../components/CountUp'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { featuresPage } from '../content'
import { cx } from '../lib/cx'
import { Link, useLocation } from '../lib/router'
import { useReducedMotion } from '../lib/useReducedMotion'

const { mocks, ui } = featuresPage
const ease = [0.22, 1, 0.36, 1] as const

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

// A preview is "live" (looping) only while on screen and when motion is allowed.
function useLive(ref: RefObject<Element | null>) {
  const inView = useInView(ref, { amount: 0.35 })
  const reduce = useReducedMotion() ?? false
  return { inView, reduce, live: inView && !reduce }
}

function useTicker(active: boolean, ms: number, onTick: () => void) {
  const cb = useRef(onTick)
  cb.current = onTick
  useEffect(() => {
    if (!active) return
    const t = window.setInterval(() => cb.current(), ms)
    return () => window.clearInterval(t)
  }, [active, ms])
}

/** Frame around every preview: a surface card with a soft brand bloom. */
function MockFrame({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="group" aria-label={label} className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(92_84_228/0.24),transparent)] blur-2xl round"
      />
      <Card padding="none" className={cx('overflow-hidden p-4 sm:p-6', className)}>
        {children}
      </Card>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Social preview: posts go live one by one                            */
/* ------------------------------------------------------------------ */

function SocialMock() {
  const root = useRef<HTMLDivElement>(null)
  const { live, reduce } = useLive(root)
  const { posts, live: liveLabel, likes } = mocks.social
  const [i, setI] = useState(0)
  useTicker(live, 2200, () => setI((n) => (n + 1) % posts.length))
  const post = posts[i]

  return (
    <div ref={root}>
      <MockFrame label={ui.social.label}>
        <div className="flex items-center gap-2 text-[13px] text-muted">
          <span className="size-2 rounded-full bg-[#4ade80] round" aria-hidden />
          {ui.social.published}
          <Badge tone="violet" size="sm" className="ml-auto">
            {posts.length} posts this week
          </Badge>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.35, ease }}
            className="mt-4 overflow-hidden rounded-[18px] bg-white/[0.04]"
          >
            <div className="grid h-[170px] place-items-center px-4 text-center" style={{ background: `linear-gradient(150deg, ${post.color}, #14121c)` }}>
              <div>
                <Badge tone="glass" size="sm">
                  {post.tag}
                </Badge>
                <div className="mt-3 font-display text-[24px] font-semibold leading-tight tracking-[-0.03em] text-white text-balance">{post.title}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-3 text-[13px] text-muted">
              <Heart className="size-4" aria-hidden />
              <span className="tabular">1.2k {likes}</span>
              <span className="ml-auto">{liveLabel}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex gap-1.5" aria-hidden>
            {posts.map((p, k) => (
              <span key={p.tag} className={cx('h-1.5 rounded-full transition-all duration-300 round', k === i ? 'w-6 bg-violet' : 'w-1.5 bg-white/15')} />
            ))}
          </div>
          <Button size="sm" variant="outline" onClick={() => setI((n) => (n + 1) % posts.length)}>
            <RotateCcw className="size-4" aria-hidden /> {ui.social.next}
          </Button>
        </div>
      </MockFrame>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Brand preview: palette and logo lockup                              */
/* ------------------------------------------------------------------ */

function BrandMock() {
  const root = useRef<HTMLDivElement>(null)
  const { reduce } = useLive(root)
  const { colors, logoText, logoLine, fontLabel, fontSample } = mocks.brand

  return (
    <div ref={root}>
      <MockFrame label={ui.brand.label}>
        <div className="text-[13px] text-muted">{ui.brand.palette}</div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {colors.map((c, i) => (
            <motion.div
              key={c.name}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
              className="overflow-hidden rounded-[12px] border border-white/[0.08]"
            >
              <div className="h-14" style={{ background: c.hex }} />
              <div className="bg-white/[0.03] px-2 py-1.5 leading-tight">
                <div className="truncate text-[12px] font-medium">{c.name}</div>
                <div className="truncate text-[11px] text-muted tabular">{c.hex}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 grid place-items-center rounded-[18px] bg-white px-5 py-7 text-center text-ink">
          <img src="/ts-advertising-mark.png" alt="" className="h-12 w-auto object-contain" aria-hidden />
          <div className="mt-2 font-display text-[22px] font-semibold tracking-[-0.02em]">{logoText}</div>
          <div className="mt-0.5 text-[12px] tracking-[0.08em] text-ink-muted uppercase">{logoLine}</div>
        </div>

        <div className="mt-4 rounded-[16px] bg-white/[0.04] p-4">
          <div className="text-[12px] text-muted">{fontLabel}</div>
          <div className="mt-1 font-display text-[24px] font-semibold leading-tight tracking-[-0.03em]">{fontSample}</div>
          <div className="mt-1 text-[13px] text-muted">Aa Bb Cc · 0123456789</div>
        </div>
      </MockFrame>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Ads preview: lead bars and campaign list                            */
/* ------------------------------------------------------------------ */

function AdsMock() {
  const root = useRef<HTMLDivElement>(null)
  const { inView, reduce } = useLive(root)
  const { title, days, bars, campaigns } = mocks.ads
  const max = Math.max(...bars)
  const total = campaigns.reduce((s, c) => s + c.leads, 0)

  return (
    <div ref={root}>
      <MockFrame label={ui.ads.label}>
        <div className="flex items-start justify-between gap-4">
          <div className="leading-tight">
            <div className="text-[13px] text-muted">{ui.ads.total}</div>
            <CountUp value={total} duration={1.2} className="mt-1 block font-display text-[34px] font-semibold tracking-[-0.03em] tabular" />
            <div className="mt-1 text-[12px] text-muted">leads this month</div>
          </div>
          <Badge tone="up" size="sm">
            +38%
          </Badge>
        </div>

        <div className="mt-5">
          <div className="text-[12px] text-muted">{title}</div>
          <div className="mt-2 flex h-[120px] items-end gap-[6px]" aria-hidden>
            {bars.map((h, i) => (
              <motion.div
                key={i}
                initial={reduce ? false : { height: 0 }}
                animate={{ height: inView || reduce ? `${(h / max) * 100}%` : 0 }}
                transition={{ duration: 0.8, delay: 0.05 + i * 0.05, ease }}
                className={cx('flex-1 rounded-t-[6px]', h === max ? 'bg-violet' : 'bg-white/[0.1]')}
              />
            ))}
          </div>
          <div className="mt-1.5 flex gap-[6px] text-[11px] text-muted" aria-hidden>
            {days.map((d, i) => (
              <span key={i} className="flex-1 text-center">
                {d}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2 border-t border-white/[0.06] pt-4">
          <div className="text-[12px] text-muted">{ui.ads.campaigns}</div>
          {campaigns.map((c) => (
            <div key={c.name} className="flex items-center gap-3 rounded-[12px] bg-white/[0.04] px-3 py-2.5 text-[14px]">
              <span className="font-medium">{c.name}</span>
              <Badge tone={c.tone} size="sm">
                {c.status}
              </Badge>
              <span className="ml-auto text-muted tabular">{c.leads} leads</span>
            </div>
          ))}
        </div>
      </MockFrame>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Print preview: orders move from printing to ready                   */
/* ------------------------------------------------------------------ */

function PrintMock() {
  const root = useRef<HTMLDivElement>(null)
  const { live, reduce } = useLive(root)
  const { items, order, packing } = mocks.print
  const [step, setStep] = useState(0)
  useTicker(live && step < items.length, 1300, () => setStep((s) => Math.min(items.length, s + 1)))
  const ready = reduce ? items.length : Math.min(step, items.length)

  return (
    <div ref={root}>
      <MockFrame label={ui.print.label}>
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-violet/20 text-violet-text">
            <Printer className="size-5" aria-hidden />
          </span>
          <div className="leading-tight">
            <div className="text-[13px] text-muted">{order}</div>
            <div className="mt-0.5 text-[16px] font-medium">#TS-2041</div>
          </div>
          <Badge tone={ready === items.length ? 'up' : 'info'} className="ml-auto">
            {ready}/{items.length} {ui.print.ready.toLowerCase()}
          </Badge>
        </div>

        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
          <motion.div
            className="h-full rounded-full bg-violet"
            initial={false}
            animate={{ width: `${(ready / items.length) * 100}%` }}
            transition={{ duration: reduce ? 0 : 0.5, ease }}
          />
        </div>

        <ul className="mt-5 flex flex-col gap-2">
          {items.map((it, i) => {
            const done = i < ready
            return (
              <li key={it.name} className={cx('flex items-center gap-3 rounded-[14px] px-3 py-3 transition-colors duration-300', done ? 'bg-white/[0.07]' : 'bg-white/[0.035]')}>
                <div className="leading-tight">
                  <div className="text-[14px] font-medium">{it.name}</div>
                  <div className="mt-0.5 text-[12px] text-muted">{it.size}</div>
                </div>
                <Badge
                  tone={done ? 'up' : 'info'}
                  size="sm"
                  className="ml-auto"
                  icon={done ? <Check className="size-3" strokeWidth={3} aria-hidden /> : undefined}
                >
                  {done ? it.status : ui.print.printing}
                </Badge>
              </li>
            )
          })}
        </ul>
        <div className="mt-4 flex items-center gap-2 border-t border-white/[0.06] pt-4 text-[13px] text-muted">
          <Check className="size-4 text-[#4ade80]" aria-hidden /> {packing}
        </div>
      </MockFrame>
    </div>
  )
}

const mockFor: Record<string, () => ReactNode> = {
  social: () => <SocialMock />,
  brand: () => <BrandMock />,
  ads: () => <AdsMock />,
  print: () => <PrintMock />,
}

/* ------------------------------------------------------------------ */
/* Sticky sub-nav                                                      */
/* ------------------------------------------------------------------ */

function useSectionInView(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const onScroll = () => {
      let current: string | null = null
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 200) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids])
  return active
}

const sectionIds = featuresPage.sections.map((s) => s.id)

function SubNav() {
  const active = useSectionInView(sectionIds)
  const { path } = useLocation()
  return (
    <div className="sticky top-[84px] z-30 px-4">
      <nav
        aria-label={ui.subnav}
        className="depth relative mx-auto w-max max-w-full overflow-x-auto rounded-full bg-black/75 p-1 backdrop-blur-xl round [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex">
          {featuresPage.sections.map((s) => {
            const on = active === s.id
            return (
              <li key={s.id}>
                <Link
                  href={`${path}#${s.id}`}
                  aria-current={on ? 'location' : undefined}
                  className={cx(
                    'relative flex h-10 items-center whitespace-nowrap rounded-full px-4 text-[14px] font-medium transition-colors round sm:px-5',
                    on ? 'text-white' : 'text-muted hover:text-white',
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="features-subnav"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-violet round"
                    />
                  )}
                  <span className="relative">{s.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function FeaturesPage() {
  const { cta } = featuresPage
  return (
    <>
      <PageHeader eyebrow={featuresPage.eyebrow} title={featuresPage.title} body={featuresPage.body}>
        <Button href={cta.primary.href} size="lg">
          {cta.primary.label}
          <ArrowRight className="size-[18px] transition-transform duration-300 group-hover/button:translate-x-1" aria-hidden />
        </Button>
        <Button href={cta.secondary.href} variant="outline" size="lg">
          {cta.secondary.label}
        </Button>
      </PageHeader>

      <SubNav />

      {featuresPage.sections.map((s, i) => (
        <Section key={s.id} id={s.id} className="!scroll-mt-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className={cx(i % 2 === 1 && 'lg:order-2')}>
              <SectionHeading align="left" eyebrow={s.eyebrow} title={s.title} body={s.body} />
              <Reveal delay={0.08}>
                <ul className="mt-8 flex flex-col gap-3 text-[15px]">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-soft">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-violet round">
                        <Check className="size-3" strokeWidth={3} aria-hidden />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex items-baseline gap-3 border-t border-white/[0.06] pt-6">
                  <span className="font-display text-[40px] font-semibold leading-none tracking-[-0.04em]">{s.stat.value}</span>
                  <span className="text-[15px] text-muted">{s.stat.label}</span>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.12} className={cx('mx-auto w-full max-w-[520px]', i % 2 === 1 && 'lg:order-1')}>
              {mockFor[s.id]?.()}
            </Reveal>
          </div>
        </Section>
      ))}

      <Section>
        <Reveal>
          <Card variant="featured" padding="lg" className="overflow-hidden text-center">
            <div aria-hidden className="dots pointer-events-none absolute inset-0" />
            <div className="relative flex flex-col items-center">
              <h2 className="max-w-[640px] font-display text-[36px] font-semibold leading-[1.05] tracking-[-0.035em] text-balance sm:text-[48px]">{cta.title}</h2>
              <p className="mt-4 max-w-[480px] text-[17px] leading-relaxed text-muted">{cta.body}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href={cta.primary.href} size="lg">
                  {cta.primary.label}
                  <ArrowRight className="size-[18px] transition-transform duration-300 group-hover/button:translate-x-1" aria-hidden />
                </Button>
                <Button href={cta.secondary.href} variant="outline" size="lg">
                  {cta.secondary.label}
                </Button>
              </div>
            </div>
          </Card>
        </Reveal>
      </Section>
    </>
  )
}
