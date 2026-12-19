import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Input } from '../components/Field'
import { Reveal } from '../components/Reveal'
import { cta } from '../content'
import { useSubscribe } from '../lib/useSubscribe'

export function Cta() {
  const { email, setEmail, state, error, submit } = useSubscribe()

  return (
    <section id="contact" className="relative py-12 sm:py-16">
      <Container>
        <Reveal>
          <div className="depth relative overflow-hidden rounded-[32px] bg-cta-panel px-6 py-10 sm:px-14 sm:py-14">
            <div className="pointer-events-none absolute right-6 bottom-6 hidden rotate-[-6deg] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-[4deg] hover:scale-105 lg:block xl:right-10 xl:bottom-8" aria-hidden>
              <div className="animate-float grid size-[250px] place-items-center rounded-[44px] bg-white p-6 shadow-[0_40px_90px_-30px_rgb(92_84_228/0.8)] xl:size-[300px] xl:rounded-[52px] xl:p-8">
                <img src="/ts-advertising-logo.png?v=2" alt="TS-ADVERTISING" className="h-full w-full object-contain" />
              </div>
            </div>
            <div className="relative max-w-[560px]">
              <h2 className="font-display text-[38px] font-semibold leading-[1.04] tracking-[-0.04em] text-balance sm:text-[54px]">{cta.title}</h2>
              <p className="mt-5 text-[17px] leading-relaxed text-muted">{cta.body}</p>
              <form onSubmit={submit} noValidate className="mt-8 flex flex-col gap-3 sm:flex-row">
                <label htmlFor="cta-email" className="sr-only">
                  {cta.placeholder}
                </label>
                <Input
                  id="cta-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  aria-invalid={state === 'error' || undefined}
                  aria-describedby={state === 'error' || state === 'done' ? 'cta-status' : undefined}
                  onChange={(e) => {
                    setEmail(e.target.value)
                  }}
                  placeholder={cta.placeholder}
                  className="sm:flex-1"
                />
                <Button size="lg" className="!px-6" loading={state === 'loading'} type="submit">
                  {cta.button}
                  {state !== 'loading' && <ArrowRight className="size-[18px] transition-transform group-hover/button:translate-x-1" />}
                </Button>
              </form>
              <p className="mt-3 text-[13px] text-muted">Demo form. Addresses are not saved and no email is sent.</p>
              <AnimatePresence>
                {(state === 'done' || state === 'error') && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={state === 'done' ? 'mt-3 flex items-center gap-2 text-[14px] text-good' : 'mt-3 text-[14px] text-error'}
                    id="cta-status"
                    role="status"
                  >
                    {state === 'done' && <Check className="size-4" />}
                    {state === 'done' ? cta.success : error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
