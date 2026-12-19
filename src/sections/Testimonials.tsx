import { Star } from 'lucide-react'

import { Avatar } from '../components/Avatar'
import { Card } from '../components/Card'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { testimonials } from '../content'

export function Testimonials() {
  return (
    <Section id="company">
      <SectionHeading eyebrow={testimonials.eyebrow} title={testimonials.title} />
      <div className="mx-auto mt-14 grid max-w-[1120px] gap-4 md:grid-cols-2">
        {testimonials.items.map((t, i) => (
          <Reveal key={t.name} delay={(i % 2) * 0.08}>
            <Card as="figure" interactive className="h-full">
              <div className="flex gap-1.5" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, k) => (
                  <Star
                    key={k}
                    style={{ transitionDelay: `${k * 45}ms` }}
                    className="size-[19px] fill-[#f8b500] stroke-[#b87400] [stroke-width:1.5] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:scale-110"
                    aria-hidden
                  />
                ))}
              </div>
              <blockquote className="mt-5 text-[18px] leading-relaxed tracking-[-0.015em] text-pretty">“{t.quote}”</blockquote>
              <figcaption className="mt-7 flex items-center gap-3">
                <span className="inline-flex transition-transform duration-300 group-hover:scale-105">
                  <Avatar name={t.name} hue={t.hue} size={44} />
                </span>
                <div className="leading-tight">
                  <div className="text-[15px] font-medium">{t.name}</div>
                  <div className="mt-0.5 text-[13px] text-muted">{t.role}</div>
                </div>
              </figcaption>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
