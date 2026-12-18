import { cx } from '../lib/cx'
import { Link } from '../lib/router'

// The TS-ADVERTISING logo. All files come from the full company logo:
// the lockup for the top bar, the mark for small tiles, the full logo for big cards.
export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cx('grid size-10 shrink-0 place-items-center rounded-[11px] bg-white p-[5px]', className)}>
      <img src="/ts-advertising-mark.png?v=2" alt="" className="h-full w-full object-contain" aria-hidden />
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cx('group inline-flex min-h-[44px] items-center', className)} aria-label="TS-ADVERTISING home">
      <span className="inline-flex h-11 items-center overflow-hidden rounded-[12px] bg-white px-2.5 shadow-[0_6px_20px_-8px_rgb(92_84_228/0.7)] transition-transform duration-300 group-hover:scale-[1.03]">
        <img src="/ts-advertising-lockup.png?v=2" alt="TS-ADVERTISING" className="h-[32px] w-auto object-contain" />
      </span>
    </Link>
  )
}
