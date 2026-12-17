import { Blog } from '../sections/Blog'
import { Cta } from '../sections/Cta'
import { Faq } from '../sections/Faq'
import { Features } from '../sections/Features'
import { Hero } from '../sections/Hero'
import { LogoCloud } from '../sections/LogoCloud'
import { Pricing } from '../sections/Pricing'
import { Process } from '../sections/Process'
import { Testimonials } from '../sections/Testimonials'

// The landing page: a stack of sections. Delete or reorder lines to change it.
export function Home() {
  return (
    <>
      <Hero />
      <LogoCloud />
      <Features />
      <Process />
      <Pricing />
      <Testimonials />
      <Blog />
      <Faq />
      <Cta />
    </>
  )
}
