import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { brand, footer } from '../content'
import { Link } from '../lib/router'

export function Footer() {
  return (
    <footer className="relative border-t border-hairline pt-12 pb-8">
      <Container>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[280px] text-[14px] leading-relaxed text-muted">{brand.tagline}</p>
            <span
              aria-hidden
              className="mt-6 block h-[3px] w-14 origin-left rounded-full bg-gradient-to-r from-violet to-violet/0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-x-150 round"
            />
          </div>
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-[13px] font-medium text-fg">{col.title}</h2>
              <ul className="mt-3 flex flex-col">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="group/flink relative inline-flex min-h-[40px] items-center text-[14px] text-muted transition-[color,transform] duration-300 hover:translate-x-1 hover:text-fg"
                    >
                      <span
                        aria-hidden
                        className="absolute -left-3 top-1/2 size-1 -translate-y-1/2 scale-0 rounded-full bg-violet-text transition-transform duration-300 group-hover/flink:scale-100 round"
                      />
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
    </footer>
  )
}
