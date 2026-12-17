import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { brand, footer } from '../content'
import { Link } from '../lib/router'

export function Footer() {
  return (
    <footer className="relative border-t border-hairline pt-16 pb-10">
      <Container>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[280px] text-[14px] leading-relaxed text-muted">{brand.tagline}</p>
          </div>
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-[13px] font-medium text-fg">{col.title}</h2>
              <ul className="mt-3 flex flex-col">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="inline-flex min-h-[40px] items-center text-[14px] text-muted transition-colors hover:text-fg">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-hairline pt-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {brand.name}
          </span>
          <span className="max-w-[640px] sm:text-right">{footer.legal}</span>
        </div>
      </Container>
      {/* Giant watermark. SVG text so it scales with the viewport and is not read as body copy. */}
      <svg aria-hidden viewBox="0 0 1000 250" className="pointer-events-none mt-10 block w-full select-none">
        <text x="500" y="205" textAnchor="middle" fontFamily="'Inter Tight', Inter, sans-serif" fontWeight="700" fontSize="260" letterSpacing="-8" fill="currentColor" className="text-fg opacity-[0.05]">
          TS-ADVERTISING
        </text>
      </svg>
    </footer>
  )
}
