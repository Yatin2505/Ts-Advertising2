import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ChevronDown, Code2, Globe, Megaphone, Menu, Palette, Smartphone, Target } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { IconChip } from '../components/IconChip'
import { Logo } from '../components/Logo'
import { Sheet } from '../components/Sheet'
import { ThemeToggle } from '../components/ThemeToggle'
import { nav } from '../content'
import { cx } from '../lib/cx'
import { isCurrent, Link, useLocation } from '../lib/router'

const ease = [0.22, 1, 0.36, 1] as const

const serviceIcons: Record<string, ReactNode> = {
  globe: <Globe />,
  smartphone: <Smartphone />,
  code: <Code2 />,
  share: <Megaphone />,
  target: <Target />,
  palette: <Palette />,
}

/*
  Fixed top bar. Links are pages; the active one is violet with a sliding
  underline. "Services" opens a drop-down with every service. Below lg the
  links move into a side sheet, and Services opens a list inside it.
*/
export function Nav() {
  const { path } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileServices, setMobileServices] = useState(false)
  const closeTimer = useRef<number | null>(null)
  const active = nav.links.find((l) => isCurrent(l.href, path))?.href

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the sheet and the Services menu whenever the route changes.
  useEffect(() => {
    setOpen(false)
    setMenuOpen(false)
    setMobileServices(false)
  }, [path])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      if (closeTimer.current) window.clearTimeout(closeTimer.current)
    }
  }, [])

  const openMenu = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    setMenuOpen(true)
  }
  const closeMenuSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setMenuOpen(false), 130)
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease }}
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,padding,box-shadow] duration-300',
        scrolled ? 'bg-panel py-3 shadow-[0_1px_0_var(--color-hairline)] backdrop-blur-xl' : 'py-5 lg:pt-[45px] lg:pb-4',
      )}
    >
      <Container className="relative flex items-center justify-between">
        <Logo />

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 lg:flex xl:gap-[46px]" aria-label="Main">
          {nav.links.map((link) => {
            const isActive = active === link.href
            const linkEl = (
              <Link
                href={link.href}
                aria-current={isCurrent(link.href, path) ? 'page' : undefined}
                className={cx(
                  'group/link relative py-2 text-[17px] tracking-[-0.01em] transition-colors duration-200',
                  isActive ? 'text-violet-text' : 'text-fg hover:text-violet-text',
                )}
              >
                {link.label}
                {!isActive && (
                  <span
                    aria-hidden
                    className="absolute inset-x-1 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-violet-text transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-x-100 round"
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    className="absolute inset-x-1 -bottom-0.5 h-[2px] rounded-full bg-violet-text round"
                  />
                )}
              </Link>
            )

            if (link.href !== '/services') {
              return <div key={link.href}>{linkEl}</div>
            }

            return (
              <div key={link.href} className="relative" onMouseEnter={openMenu} onMouseLeave={closeMenuSoon}>
                {linkEl}
                <button
                  type="button"
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-label={menuOpen ? 'Hide services menu' : 'Show services menu'}
                  aria-expanded={menuOpen}
                  aria-haspopup="true"
                  className={cx(
                    'absolute -right-[18px] top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full transition-[color,transform] duration-200 hover:scale-110 active:scale-90',
                    isActive ? 'text-violet-text' : 'text-muted hover:text-fg',
                  )}
                >
                  <ChevronDown className={cx('size-4 transition-transform duration-300', menuOpen && 'rotate-180')} aria-hidden />
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      key="services-menu"
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.24, ease }}
                      className="absolute left-1/2 top-full z-50 w-[640px] -translate-x-1/2 pt-4"
                    >
                      <div className="depth overflow-hidden rounded-[24px] bg-panel/95 p-3 shadow-[0_28px_70px_-24px_rgb(0_0_0/0.55)] backdrop-blur-xl">
                        <div className="grid grid-cols-2 gap-1">
                          {nav.services.map((s, i) => (
                            <motion.div
                              key={s.href}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, delay: 0.05 + i * 0.04, ease }}
                            >
                              <Link
                                href={s.href}
                                onClick={() => setMenuOpen(false)}
                                className="group/item flex items-start gap-3 rounded-[16px] p-3 transition-colors duration-200 hover:bg-tint-strong"
                              >
                                <IconChip
                                  size="sm"
                                  className="mt-0.5 transition-colors duration-200 group-hover/item:bg-violet/20 group-hover/item:text-violet-text"
                                >
                                  {serviceIcons[s.icon] ?? <Globe />}
                                </IconChip>
                                <span className="min-w-0">
                                  <span className="block text-[15px] font-medium tracking-[-0.01em] text-fg">{s.label}</span>
                                  <span className="mt-0.5 block text-[13px] leading-snug text-muted">{s.desc}</span>
                                </span>
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                        <Link
                          href="/services"
                          onClick={() => setMenuOpen(false)}
                          className="group/all mt-2 flex items-center justify-between rounded-[14px] bg-tint px-4 py-3 text-[14px] font-medium text-violet-text transition-colors duration-200 hover:bg-tint-strong"
                        >
                          See all services
                          <ArrowRight className="size-4 transition-transform duration-200 group-hover/all:translate-x-0.5" aria-hidden />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button href={nav.cta.href} variant="dark" className="!px-[24px] max-sm:!hidden">
            {nav.cta.label}
          </Button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid size-11 place-items-center rounded-[12px] bg-btn-dark text-white transition-colors hover:bg-btn-dark-hover lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-haspopup="dialog"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </Container>

      <Sheet open={open} onClose={() => setOpen(false)} title="Menu">
        <nav aria-label="Mobile" className="mt-2 flex flex-col">
          {nav.links.map((link, i) => {
            const current = isCurrent(link.href, path)
            const isServices = link.href === '/services'
            const rowCls = cx(
              'group flex min-h-[52px] flex-1 items-center rounded-[14px] px-3 font-display text-[24px] font-semibold tracking-[-0.03em] transition-colors hover:bg-tint-strong',
              current ? 'text-violet-text' : 'text-fg',
            )
            return (
              <motion.div key={link.href} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.04 }}>
                <div className="flex items-center gap-1">
                  <Link href={link.href} onClick={() => setOpen(false)} aria-current={current ? 'page' : undefined} className={rowCls}>
                    {link.label}
                    <ArrowRight className="ml-auto size-5 text-muted opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" aria-hidden />
                  </Link>
                  {isServices && (
                    <button
                      type="button"
                      onClick={() => setMobileServices((v) => !v)}
                      aria-label={mobileServices ? 'Hide services' : 'Show services'}
                      aria-expanded={mobileServices}
                      className="grid size-11 shrink-0 place-items-center rounded-[12px] text-muted transition-colors hover:bg-tint-strong hover:text-fg"
                    >
                      <ChevronDown className={cx('size-5 transition-transform duration-300', mobileServices && 'rotate-180')} aria-hidden />
                    </button>
                  )}
                </div>
                {isServices && (
                  <AnimatePresence initial={false}>
                    {mobileServices && (
                      <motion.ul
                        key="mobile-services"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease }}
                        className="overflow-hidden pl-3"
                      >
                        {nav.services.map((s, si) => (
                          <motion.li
                            key={s.href}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.25, delay: 0.05 + si * 0.035, ease }}
                          >
                            <Link
                              href={s.href}
                              onClick={() => setOpen(false)}
                              className="flex min-h-[44px] items-center gap-2.5 rounded-[12px] px-3 text-[16px] text-soft transition-colors hover:bg-tint-strong hover:text-fg"
                            >
                              <span className="size-1.5 shrink-0 rounded-full bg-violet-text round" aria-hidden />
                              {s.label}
                            </Link>
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                )}
              </motion.div>
            )
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-2 pt-8">
          <Button href={nav.cta.href} onClick={() => setOpen(false)} size="lg" className="w-full">
            {nav.cta.label}
          </Button>
          <Button href={nav.login.href} onClick={() => setOpen(false)} variant="outline" size="lg" className="w-full">
            {nav.login.label}
          </Button>
        </div>
      </Sheet>
    </motion.header>
  )
}
