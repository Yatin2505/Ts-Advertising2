import { motion } from 'motion/react'
import { ArrowRight, Check, Minus } from 'lucide-react'
import { Fragment, useMemo, useState } from 'react'

import { Accordion } from '../components/Accordion'
import { Badge } from '../components/Badge'
import { BillingToggle } from '../components/BillingToggle'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { CountUp } from '../components/CountUp'
import { PageHeader } from '../components/PageHeader'
import { PlanCard } from '../components/PlanCard'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { SegmentedControl } from '../components/SegmentedControl'
import { Slider } from '../components/Slider'
import { pricing, pricingPage } from '../content'
import { cx } from '../lib/cx'

const plans = pricing.plans

const usd = (n: number, digits = 0) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits })

export function PricingPage() {
  const [yearly, setYearly] = useState(false)
  return (
    <>
      <PageHeader eyebrow={pricingPage.eyebrow} title={pricingPage.title} body={pricingPage.body}>
        <BillingToggle yearly={yearly} onChange={setYearly} />
      </PageHeader>

      <Section className="!pt-0">
        <div className="mx-auto grid max-w-[1120px] gap-4 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 0.08} className="h-full">
              <PlanCard plan={plan} yearly={yearly} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Calculator />
      <Compare yearly={yearly} />

      <Section id="faq">
        <SectionHeading eyebrow={pricingPage.faqHeading.eyebrow} title={pricingPage.faqHeading.title} />
        <Reveal className="mx-auto mt-12 max-w-[760px]">
          <Accordion items={pricingPage.faq} />
        </Reveal>
      </Section>

      <Section className="!pt-0">
        <Reveal>
          <Card
            padding="lg"
            className="overflow-hidden bg-[radial-gradient(90%_120%_at_0%_0%,#2a2490_0%,#0d0b1a_50%,#050506_100%)] text-center sm:!py-16"
          >
            <h2 className="mx-auto max-w-[640px] font-display text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-balance sm:text-[48px]">
              {pricingPage.cta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-[520px] text-[17px] leading-relaxed text-muted">{pricingPage.cta.body}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href={pricingPage.cta.primary.href} size="lg">
                {pricingPage.cta.primary.label}
                <ArrowRight className="size-[18px] transition-transform group-hover/button:translate-x-1" aria-hidden />
              </Button>
              <Button href={pricingPage.cta.secondary.href} variant="outline" size="lg">
                {pricingPage.cta.secondary.label}
              </Button>
            </div>
          </Card>
        </Reveal>
      </Section>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Budget planner                                                      */
/* ------------------------------------------------------------------ */

function Calculator() {
  const c = pricingPage.calculator
  const { inputs, labels, rates } = c
  const [budget, setBudget] = useState(inputs.budget.initial)
  const [posts, setPosts] = useState(inputs.posts.initial)
  const [pages, setPages] = useState(inputs.pages.initial)
  const [shoots, setShoots] = useState(inputs.shoots.initial)

  const result = useMemo(() => {
    const reach = Math.round(budget * rates.peoplePerDollar + posts * rates.peoplePerPost + shoots * 900)
    const leads = Math.round(budget * rates.leadsPerDollar + posts * 1.5 + shoots * rates.leadsPerShoot)
    const planId = shoots > 1 || posts > 20 || pages > 3 ? 'pro' : shoots === 0 || posts > 8 || pages > 1 ? 'growth' : 'starter'
    const plan = plans.find((p) => p.id === planId) ?? plans[0]
    return { reach, leads, plan }
  }, [budget, posts, pages, shoots, rates])

  return (
    <Section id="calculator">
      <SectionHeading eyebrow={c.eyebrow} title={c.title} body={c.body} />
      <div className="mx-auto mt-14 grid max-w-[1120px] grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_440px]">
        <Reveal className="h-full">
          <Card className="flex h-full flex-col justify-around gap-8">
            <Slider label={inputs.budget.label} min={inputs.budget.min} max={inputs.budget.max} step={inputs.budget.step} value={budget} onChange={setBudget} format={(n) => usd(n)} />
            <Slider label={inputs.posts.label} min={inputs.posts.min} max={inputs.posts.max} step={inputs.posts.step} value={posts} onChange={setPosts} />
            <Slider label={inputs.pages.label} min={inputs.pages.min} max={inputs.pages.max} step={inputs.pages.step} value={pages} onChange={setPages} />
            <Slider label={inputs.shoots.label} min={inputs.shoots.min} max={inputs.shoots.max} step={inputs.shoots.step} value={shoots} onChange={setShoots} />
          </Card>
        </Reveal>

        <Reveal delay={0.08} className="h-full">
          <Card variant="featured" className="flex h-full flex-col">
            <h3 className="text-[14px] text-muted">{labels.results}</h3>
            <div className="mt-5 flex flex-col gap-5">
              <div>
                <div className="text-[14px] text-soft">{labels.reach}</div>
                <CountUp
                  value={result.reach}
                  from={result.reach}
                  duration={0.5}
                  className="mt-1 block font-display text-[40px] font-semibold leading-none tracking-[-0.04em] tabular"
                />
                <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    className="h-full rounded-full bg-white/25"
                    initial={false}
                    animate={{ width: `${Math.min(100, Math.max(4, (result.reach / 500000) * 100))}%` }}
                    transition={{ type: 'spring', stiffness: 180, damping: 28 }}
                  />
                </div>
              </div>
              <div>
                <div className="text-[14px] text-soft">{labels.leads}</div>
                <CountUp
                  value={result.leads}
                  from={result.leads}
                  duration={0.5}
                  className="mt-1 block font-display text-[40px] font-semibold leading-none tracking-[-0.04em] text-violet-text tabular"
                />
                <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    className="h-full rounded-full bg-violet"
                    initial={false}
                    animate={{ width: `${Math.min(100, Math.max(4, (result.leads / 1200) * 100))}%` }}
                    transition={{ type: 'spring', stiffness: 180, damping: 28 }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-[16px] bg-white/[0.05] p-4">
              <div>
                <div className="text-[13px] text-muted">{labels.recommended}</div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="font-display text-[20px] font-semibold tracking-[-0.02em]">{result.plan.name}</span>
                  <Badge tone="violet" size="sm">
                    {`${usd(result.plan.monthly)}${labels.perMonth === 'each month' ? '/mo' : ''}`}
                  </Badge>
                </div>
              </div>
              <Button href={result.plan.href} size="sm">
                {labels.choose} {result.plan.name}
                <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-1" aria-hidden />
              </Button>
            </div>
            <p className="mt-5 text-[12px] leading-relaxed text-muted">{labels.note}</p>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Comparison table                                                     */
/* ------------------------------------------------------------------ */

function Value({ v }: { v: string | boolean }) {
  const { included, notIncluded } = pricingPage.compare
  if (v === true)
    return (
      <span className="inline-grid size-6 place-items-center rounded-full bg-violet round">
        <Check className="size-3.5" strokeWidth={3} aria-hidden />
        <span className="sr-only">{included}</span>
      </span>
    )
  if (v === false)
    return (
      <span className="inline-flex text-muted">
        <Minus className="size-4" aria-hidden />
        <span className="sr-only">{notIncluded}</span>
      </span>
    )
  return <span className="text-soft">{v}</span>
}

function Compare({ yearly }: { yearly: boolean }) {
  const cmp = pricingPage.compare
  const featuredIdx = plans.findIndex((p) => p.featured)
  const [pick, setPick] = useState<string>(plans[featuredIdx >= 0 ? featuredIdx : 0].id)
  const pickIdx = plans.findIndex((p) => p.id === pick)
  const picked = plans[pickIdx]

  return (
    <Section id="compare">
      <SectionHeading eyebrow={cmp.eyebrow} title={cmp.title} />

      {/* md+: full table */}
      <Reveal className="mx-auto mt-14 hidden max-w-[1120px] md:block">
        <Card padding="none" className="px-2 pb-2">
          <table className="w-full border-separate border-spacing-0 text-left text-[15px]">
            <caption className="sr-only">{cmp.caption}</caption>
            <thead>
              <tr>
                <th scope="col" className="sticky top-[68px] z-10 w-[34%] rounded-tl-card border-b border-white/[0.08] bg-surface px-5 pt-6 pb-5 align-bottom text-[13px] font-medium text-muted">
                  {cmp.feature}
                </th>
                {plans.map((p, i) => (
                  <th
                    key={p.id}
                    scope="col"
                    className={cx(
                      'sticky top-[68px] z-10 border-b border-white/[0.08] bg-surface px-5 pt-6 pb-5 align-bottom font-normal',
                      i === featuredIdx && 'bg-[#141129]',
                      i === plans.length - 1 && 'rounded-tr-card',
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-display text-[18px] font-semibold tracking-[-0.02em]">{p.name}</span>
                      {p.featured ? (
                        <Badge tone="violet" size="sm">
                          Popular
                        </Badge>
                      ) : null}
                    </div>
                    <div className="mt-1 text-[14px] text-muted tabular">
                      {usd(yearly ? p.yearly : p.monthly)} / month
                    </div>
                    <Button href={p.href} size="sm" variant={p.featured ? 'primary' : 'outline'} className="mt-4 w-full">
                      {p.cta}
                    </Button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cmp.groups.map((g) => (
                <Fragment key={g.name}>
                  <tr>
                    <th scope="colgroup" colSpan={plans.length + 1} className="px-5 pt-8 pb-3 text-[13px] font-medium uppercase tracking-[0.08em] text-violet-text">
                      {g.name}
                    </th>
                  </tr>
                  {g.rows.map((r) => (
                    <tr key={r.label} className="group/row">
                      <th scope="row" className="border-t border-white/[0.06] px-5 py-4 font-normal transition-colors group-hover/row:bg-white/[0.02]">
                        <div className="text-white">{r.label}</div>
                        {r.hint ? <div className="mt-0.5 text-[13px] text-muted">{r.hint}</div> : null}
                      </th>
                      {r.values.map((v, i) => (
                        <td
                          key={i}
                          className={cx(
                            'border-t border-white/[0.06] px-5 py-4 transition-colors group-hover/row:bg-white/[0.02]',
                            i === featuredIdx && 'bg-violet/[0.06]',
                          )}
                        >
                          <Value v={v} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </Card>
      </Reveal>

      {/* phones: one plan at a time */}
      <div className="mt-10 md:hidden">
        <div className="flex justify-center">
          <SegmentedControl
            label={cmp.pick}
            value={pick}
            onChange={setPick}
            options={plans.map((p) => ({ value: p.id, label: p.name }))}
          />
        </div>
        <Card padding="sm" className="mt-6">
          <div className="flex items-center justify-between gap-3 px-2 pt-2">
            <div>
              <div className="font-display text-[20px] font-semibold tracking-[-0.02em]">{picked.name}</div>
              <div className="text-[14px] text-muted tabular">{usd(yearly ? picked.yearly : picked.monthly)} / month</div>
            </div>
            <Button href={picked.href} size="sm" variant={picked.featured ? 'primary' : 'outline'}>
              {picked.cta}
            </Button>
          </div>
          {cmp.groups.map((g) => (
            <div key={g.name} className="mt-6">
              <h3 className="px-2 text-[12px] font-medium uppercase tracking-[0.08em] text-violet-text">{g.name}</h3>
              <dl className="mt-2">
                {g.rows.map((r) => (
                  <div key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-white/[0.06] px-2 py-3 text-[14px]">
                    <dt className="text-white">{r.label}</dt>
                    <dd className="text-right">
                      <Value v={r.values[pickIdx]} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </Card>
      </div>
    </Section>
  )
}
