import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Briefcase, Eye, MapPin, ShieldCheck, Sparkles, Users, Zap } from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'

import { Avatar } from '../components/Avatar'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { CountUp } from '../components/CountUp'
import { EmptyState } from '../components/EmptyState'
import { Eyebrow } from '../components/Eyebrow'
import { IconChip } from '../components/IconChip'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { SegmentedControl } from '../components/SegmentedControl'
import { company } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

function AboutHero() {
  const words = company.title.split(' ')
  return (
    <header className="relative overflow-hidden pt-[108px] pb-12 sm:pt-[128px] sm:pb-16">
      <div aria-hidden className="dots pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[160px] top-[20px] h-[480px] w-[680px] max-w-full rounded-full bg-[radial-gradient(closest-side,var(--color-bloom),transparent)] blur-2xl round"
      />
      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-14">
          <div className="flex flex-col items-start">
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
              <Eyebrow>{company.eyebrow}</Eyebrow>
            </motion.div>
            <h1 className="mt-5 max-w-[620px] font-display text-[38px] font-semibold leading-[1.04] tracking-[-0.04em] text-balance sm:text-[52px] lg:text-[58px]">
              {words.map((w, i) => (
                <span key={i}>
                  <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <motion.span
                      className={i === words.length - 1 || w === 'big' ? 'inline-block text-violet-text' : 'inline-block'}
                      initial={{ y: '105%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.85, delay: 0.08 + i * 0.05, ease }}
                    >
                      {w}
                    </motion.span>
                  </span>
                  {i < words.length - 1 ? ' ' : null}
                </span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease }}
              className="mt-5 max-w-[540px] text-[16px] leading-relaxed text-muted text-pretty sm:text-[18px]"
            >
              {company.body}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button href="#careers" size="lg">
                See open roles
                <ArrowRight className="size-[18px] transition-transform duration-300 group-hover/button:translate-x-1" aria-hidden />
              </Button>
              <Button href="#story" variant="outline" size="lg">
                Our story
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease }}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] text-soft"
            >
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-violet-text round" aria-hidden />
                Since 2014
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-violet-text round" aria-hidden />
                150+ brands served
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-violet-text round" aria-hidden />
                18 people, one team
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease }}
            className="relative"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 size-[240px] rounded-full bg-[radial-gradient(closest-side,var(--color-bloom),transparent)] blur-xl round"
            />
            <div className="depth relative overflow-hidden rounded-[32px] bg-surface p-2 shadow-[0_30px_60px_-38px_rgb(23_20_60/0.5)]">
              <img
                src="/images/about-hero.jpg"
                alt="The TS-ADVERTISING team reviewing brand designs together in the studio"
                loading="eager"
                decoding="async"
                className="aspect-[4/3] w-full rounded-[26px] object-cover"
              />
            </div>
            <div className="depth absolute -bottom-5 left-4 flex items-center gap-3 rounded-[18px] bg-surface px-4 py-3 shadow-[0_18px_36px_-20px_rgb(23_20_60/0.45)] sm:left-6 sm:px-5">
              <IconChip tone="violet" size="sm">
                <Users />
              </IconChip>
              <div className="leading-tight">
                <div className="font-display text-[17px] font-semibold tracking-[-0.02em]">18 people, one team</div>
                <div className="mt-0.5 text-[12px] text-muted">Designers, developers and marketers</div>
              </div>
            </div>
            <div className="depth absolute -top-4 right-4 hidden items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-[13px] font-medium text-violet-text shadow-[0_14px_28px_-18px_rgb(23_20_60/0.4)] sm:flex">
              <Sparkles className="size-4" aria-hidden />
              12+ years of craft
            </div>
          </motion.div>
        </div>
      </Container>
    </header>
  )
}

const valueIcons: Record<string, ReactNode> = {
  shield: <ShieldCheck />,
  zap: <Zap />,
  eye: <Eye />,
  users: <Users />,
}

function Stats() {
  return (
    <Reveal className="mx-auto max-w-[1120px] px-4">
      <div className="depth relative grid grid-cols-2 overflow-hidden rounded-card bg-surface shadow-[0_24px_48px_-38px_rgb(23_20_60/0.35)] sm:grid-cols-4">
        {company.stats.map((s, i) => (
          <div
            key={s.label}
            className={[
              'group relative flex flex-col items-center px-4 py-7 text-center transition-colors duration-300 hover:bg-surface-2 sm:py-9',
              i % 2 === 1 ? 'border-l border-hairline' : '',
              i > 1 ? 'border-t border-hairline sm:border-t-0' : '',
              i > 0 ? 'sm:border-l sm:border-hairline' : '',
            ].join(' ')}
          >
            <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] origin-center scale-x-0 bg-violet-text transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
            <CountUp
              value={s.value}
              suffix={s.suffix}
              className="font-display text-[40px] font-semibold tracking-[-0.04em] tabular transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-[48px]"
            />
            <div className="mt-1.5 text-[14px] text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </Reveal>
  )
}

function Story() {
  const { story } = company
  return (
    <Section id="story">
      <div className="mx-auto grid max-w-[1120px] items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
        <SectionHeading align="left" eyebrow={story.eyebrow} title={story.title} body={story.body} />
        <Reveal delay={0.1}>
          <div className="depth relative overflow-hidden rounded-card bg-surface p-2 shadow-[0_28px_56px_-36px_rgb(23_20_60/0.45)]">
            <img
              src="/images/about-studio.jpg"
              alt="Designers at work in the TS-ADVERTISING studio"
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full rounded-[20px] object-cover"
            />
          </div>
        </Reveal>
      </div>
      <ol className="relative mx-auto mt-16 max-w-[760px]">
        {/* the rail draws itself in as the list scrolls into view */}
        <div aria-hidden className="absolute bottom-2 left-[15px] top-2 w-[2px] overflow-hidden rounded-full bg-tint-hover sm:left-[119px]">
          <motion.div
            className="h-full w-full origin-top bg-[linear-gradient(to_bottom,var(--color-violet-text),var(--color-violet-soft))]"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
          />
        </div>
        {story.milestones.map((m, i) => (
          <motion.li
            key={m.year}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="group/mile relative pb-10 pl-12 last:pb-0 sm:grid sm:grid-cols-[96px_48px_1fr] sm:items-start sm:pl-0"
          >
              <div className="font-display text-[15px] font-semibold tracking-[-0.01em] text-violet-text sm:pt-[3px] sm:text-right sm:text-[17px]">{m.year}</div>
              <span
                aria-hidden
                className="absolute left-[9px] top-[5px] size-[14px] rounded-full bg-bg ring-[3px] ring-violet-text transition-transform duration-300 group-hover/mile:scale-125 round sm:static sm:mx-auto sm:mt-[6px] sm:block"
              />
              <div className="mt-1 sm:mt-0">
                <h3 className="font-display text-[20px] font-semibold tracking-[-0.025em] transition-colors duration-300 group-hover/mile:text-violet-text">{m.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted text-pretty">{m.body}</p>
              </div>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}

function Values() {
  const { values } = company
  return (
    <Section id="values">
      <SectionHeading eyebrow={values.eyebrow} title={values.title} />
      <div className="mx-auto mt-14 grid max-w-[1120px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.items.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.06} className="h-full">
            <Card interactive className="h-full">
              <IconChip tone={i === 0 ? 'violet' : 'neutral'}>{valueIcons[v.icon]}</IconChip>
              <h3 className="mt-6 font-display text-[20px] font-semibold tracking-[-0.025em] transition-colors duration-300 group-hover:text-violet-text">{v.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted text-pretty">{v.body}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Team() {
  const { team } = company
  return (
    <Section id="team">
      <SectionHeading eyebrow={team.eyebrow} title={team.title} />
      <ul className="mx-auto mt-14 grid max-w-[1120px] grid-cols-2 gap-4 md:grid-cols-4">
        {team.people.map((p, i) => (
          <motion.li
            key={p.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.7, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            <Card interactive className="flex h-full flex-col items-center text-center">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute inset-[-10px] rounded-full bg-[radial-gradient(closest-side,rgb(92_84_228/0.35),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 round"
                />
                <Avatar name={p.name} size={96} className="relative transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.04]" />
              </div>
              <div className="mt-5 text-[16px] font-medium tracking-[-0.015em]">{p.name}</div>
              <div className="mt-1 text-[13px] text-muted">{p.role}</div>
            </Card>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}

function Careers() {
  const { careers } = company
  const [dept, setDept] = useState('All')
  const roles = careers.roles.filter((r) => dept === 'All' || r.department === dept)
  return (
    <Section id="careers">
      <SectionHeading eyebrow={careers.eyebrow} title={careers.title} body={careers.body} />
      <Reveal className="mx-auto mt-10 flex max-w-full justify-center">
        <div className="-mx-4 max-w-[calc(100%+2rem)] overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
          <SegmentedControl
            label="Filter roles by department"
            value={dept}
            onChange={setDept}
            size="sm"
            options={careers.departments.map((d) => ({
              value: d,
              label: d,
            }))}
          />
        </div>
      </Reveal>
      <div className="mx-auto mt-10 max-w-[880px]">
        {roles.length ? (
          <ul className="flex flex-col gap-3">
            {roles.map((r, i) => (
              <motion.li
                key={r.title}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <Card radius="card-sm" padding="none" interactive className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[17px] font-medium tracking-[-0.015em]">{r.title}</h3>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <Badge icon={<Briefcase className="size-3" aria-hidden />}>{r.department}</Badge>
                      <Badge icon={<MapPin className="size-3" aria-hidden />}>{r.location}</Badge>
                      <Badge tone="up">{r.type}</Badge>
                    </div>
                  </div>
                  <Button href={careers.applyHref} variant="outline" size="sm" className="self-start sm:self-auto" aria-label={`Apply for ${r.title}`}>
                    Apply <ArrowUpRight className="size-4 transition-transform group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5" aria-hidden />
                  </Button>
                </Card>
              </motion.li>
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={<Briefcase />}
            title={careers.empty.title}
            body={careers.empty.body}
            action={
              <Button href={careers.applyHref} size="sm">
                Send an open application
              </Button>
            }
          />
        )}
      </div>
    </Section>
  )
}

export function CompanyPage() {
  return (
    <>
      <AboutHero />
      <div className="relative pb-6 sm:pb-10">
        <Stats />
      </div>
      <Story />
      <Values />
      <Team />
      <Careers />
    </>
  )
}
