import { ArrowRight, Code2, Globe, Megaphone, Palette, Smartphone, Target } from 'lucide-react'
import type { ReactNode } from 'react'

import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { CountUp } from '../components/CountUp'
import { IconChip } from '../components/IconChip'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { features } from '../content'

const icons: Record<string, ReactNode> = {
  globe: <Globe />,
  smartphone: <Smartphone />,
  code: <Code2 />,
  share: <Megaphone />,
  target: <Target />,
  palette: <Palette />,
}

export function Features() {
  return (
    <section id="services" className="relative py-12 sm:py-16">
      <Container>
        <SectionHeading eyebrow={features.eyebrow} title={features.title} body={features.body} />

        <Reveal className="mx-auto mt-14 grid max-w-[880px] grid-cols-1 gap-6 sm:grid-cols-3">
          {features.stats.map((s) => (
            <div key={s.label} className="text-center">
              <CountUp
                value={s.value}
                suffix={s.suffix}
                className="font-display text-[44px] font-semibold tracking-[-0.04em] tabular"
              />
              <div className="mt-1 text-[14px] text-muted">{s.label}</div>
            </div>
          ))}
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-[1120px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.07} className="h-full">
              <Card interactive className="flex h-full flex-col overflow-hidden !p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={s.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition-[transform,filter] duration-[900ms] ease-out group-hover:scale-[1.05] group-hover:brightness-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <IconChip tone={i === 0 ? 'violet' : 'neutral'}>{icons[s.icon] ?? <Globe />}</IconChip>
                  <h3 className="mt-5 font-display text-[22px] font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-violet-text">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted text-pretty">{s.body}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <Button href="/services" variant="outline" size="sm">
            See all services <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-1" aria-hidden />
          </Button>
        </Reveal>
      </Container>
    </section>
  )
}
