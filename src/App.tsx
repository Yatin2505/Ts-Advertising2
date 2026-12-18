import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { ComponentType, ReactNode } from 'react'

import { IntroOverlay } from './components/IntroOverlay'
import { brand, posts } from './content'
import { INTRO, IntroContext } from './lib/intro'
import { match, scrollToHash, useLocation } from './lib/router'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Footer } from './sections/Footer'
import { Nav } from './sections/Nav'

// Inner pages load on demand so the landing page ships alone.
const page = <K extends string>(load: () => Promise<Record<K, ComponentType<{ slug?: string }>>>, name: K) =>
  lazy(() => load().then((m) => ({ default: m[name] })))
const FeaturesPage = page(() => import('./pages/FeaturesPage'), 'FeaturesPage')
const PricingPage = page(() => import('./pages/PricingPage'), 'PricingPage')
const CompanyPage = page(() => import('./pages/CompanyPage'), 'CompanyPage')
const BlogIndex = page(() => import('./pages/BlogIndex'), 'BlogIndex')
const BlogPost = page(() => import('./pages/BlogPost'), 'BlogPost')
const ContactPage = page(() => import('./pages/ContactPage'), 'ContactPage')
const SignUp = page(() => import('./pages/SignUp'), 'SignUp')
const LogIn = page(() => import('./pages/LogIn'), 'LogIn')
const StyleGuide = page(() => import('./pages/StyleGuide'), 'StyleGuide')

/*
  The route table. Each entry is a path pattern, a page title and the page.
  Add a page by adding a line here and a link in `nav` (src/content.ts).
*/
type Route = { path: string; title: string | ((p: Record<string, string>) => string); render: (p: Record<string, string>) => ReactNode }

const routes: Route[] = [
  { path: '/', title: brand.name, render: () => <Home /> },
  { path: '/services', title: 'Services', render: () => <FeaturesPage /> },
  { path: '/pricing', title: 'Pricing', render: () => <PricingPage /> },
  { path: '/about', title: 'About us', render: () => <CompanyPage /> },
  { path: '/blog', title: 'Blog', render: () => <BlogIndex /> },
  {
    path: '/blog/:slug',
    title: (p) => posts.find((x) => x.slug === p.slug)?.title ?? 'Not found',
    render: (p) => <BlogPost slug={p.slug} />,
  },
  { path: '/contact', title: 'Contact', render: () => <ContactPage /> },
  { path: '/signup', title: 'Start a project', render: () => <SignUp /> },
  { path: '/login', title: 'Client login', render: () => <LogIn /> },
  { path: '/styleguide', title: 'Style guide', render: () => <StyleGuide /> },
]

function resolve(path: string) {
  for (const r of routes) {
    const params = match(r.path, path)
    if (params) return { route: r, params }
  }
  return null
}

export function App() {
  const { path, hash } = useLocation()
  const hit = resolve(path)
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)
  const title = hit ? (typeof hit.route.title === 'function' ? hit.route.title(hit.params) : hit.route.title) : 'Page not found'

  // Play the logo-cutout entrance only on a fresh load of the home page.
  // Deep links, hashes and reduced-motion visits show the page at once.
  const [intro] = useState(() => {
    if (window.location.pathname !== '/' || window.location.hash) return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [heroStarted, setHeroStarted] = useState(!intro)
  const [introDone, setIntroDone] = useState(!intro)

  useEffect(() => {
    if (!intro) return
    // The hero starts at 80% of the opening motion; the cover goes at the end.
    const start = window.setTimeout(() => setHeroStarted(true), INTRO.heroStart)
    const end = window.setTimeout(() => setIntroDone(true), INTRO.total)
    return () => {
      window.clearTimeout(start)
      window.clearTimeout(end)
    }
  }, [intro])

  // Stop page scroll only while the cover is on screen, then let go.
  useEffect(() => {
    if (!intro || introDone) return
    const block = (e: Event) => e.preventDefault()
    window.addEventListener('wheel', block, { passive: false })
    window.addEventListener('touchmove', block, { passive: false })
    return () => {
      window.removeEventListener('wheel', block)
      window.removeEventListener('touchmove', block)
    }
  }, [intro, introDone])

  useEffect(() => {
    document.title = title === brand.name ? brand.name : `${title} · ${brand.name}`
  }, [title])

  // On navigation: jump to the hash target (after the page renders) or the
  // top, and move focus to <main> so screen readers announce the new page.
  useEffect(() => {
    const isFirst = first.current
    first.current = false
    let raf = 0
    let tries = 0
    // Lazy pages may not be mounted yet: wait (up to ~2 s) for the target.
    const run = () => {
      const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
      if (hash && !target && tries++ < 120) {
        raf = requestAnimationFrame(run)
        return
      }
      scrollToHash(hash, !isFirst)
      if (!isFirst && !hash) main.current?.focus({ preventScroll: true })
    }
    raf = requestAnimationFrame(run)
    return () => cancelAnimationFrame(raf)
  }, [path, hash])

  return (
    <IntroContext.Provider value={heroStarted}>
      <a
        href="#main"
        className="sr-only rounded-[10px] bg-violet px-4 py-2.5 text-[14px] font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70]"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" ref={main} tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-screen" />}>{hit ? hit.route.render(hit.params) : <NotFound />}</Suspense>
      </main>
      <Footer />
      {intro && !introDone ? <IntroOverlay /> : null}
    </IntroContext.Provider>
  )
}
