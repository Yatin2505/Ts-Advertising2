import { motion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { featuresPage } from '../content'
import { cx } from '../lib/cx'
import { Link, useLocation } from '../lib/router'

const { ui } = featuresPage

/* ------------------------------------------------------------------ */
/* Image preview                                                       */
/* ------------------------------------------------------------------ */

function ImagePreview({ src, alt, label }: { src: string; alt: string; label: string }) {
  return (
    <div role="group" aria-label={label} className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--color-bloom),transparent)] blur-2xl round"
      />
      <Card padding="none" className="group overflow-hidden p-2 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_26px_55px_-30px_rgb(23_20_60/0.5)]">
        <div className="overflow-hidden rounded-[20px]">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="aspect-[3/2] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
          />
        </div>
      </Card>
    </div>
  )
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
        className="depth relative mx-auto w-max max-w-full overflow-x-auto rounded-full bg-panel p-1 backdrop-blur-xl round [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                    on ? 'text-white' : 'text-muted hover:text-fg',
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
                    <li key={p} className="group/pt flex items-center gap-3 text-soft transition-colors duration-300 hover:text-fg">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-violet text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pt:scale-110 group-hover/pt:-rotate-6 round">
                        <Check className="size-3" strokeWidth={3} aria-hidden />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex items-baseline gap-3 border-t border-hairline pt-6">
                  <span className="font-display text-[40px] font-semibold leading-none tracking-[-0.04em]">{s.stat.value}</span>
                  <span className="text-[15px] text-muted">{s.stat.label}</span>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.12} className={cx('mx-auto w-full max-w-[560px]', i % 2 === 1 && 'lg:order-1')}>
              <ImagePreview src={s.image} alt={s.alt} label={`${s.label} preview`} />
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
