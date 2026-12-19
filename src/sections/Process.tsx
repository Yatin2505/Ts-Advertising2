import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { process } from '../content'

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden py-12 sm:py-16">
      <div aria-hidden className="dots pointer-events-none absolute inset-0" />
      <Container className="relative">
        <SectionHeading eyebrow={process.eyebrow} title={process.title} body={process.body} />
        <ol className="mx-auto mt-14 grid max-w-[1120px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08} className="h-full">
              <li className="h-full">
                <Card interactive className="flex h-full flex-col">
                  <span className="font-display text-[15px] font-semibold tracking-[0.04em] text-violet-text">{s.n}</span>
                  <h3 className="mt-4 font-display text-[21px] font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-violet-text">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted text-pretty">{s.body}</p>
                  <span
                    aria-hidden
                    className="mt-5 block h-[3px] w-10 origin-left rounded-full bg-violet/70 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-[2.4] round"
                  />
                </Card>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
