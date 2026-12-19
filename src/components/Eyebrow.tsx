import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        'depth relative inline-flex items-center gap-2 rounded-full bg-tint px-3.5 py-1.5 text-[13px] font-medium text-soft round',
        className,
      )}
    >
      <span className="relative grid size-1.5 place-items-center round">
        <span className="absolute inset-0 animate-ping-soft rounded-full bg-violet-text round" aria-hidden />
        <span className="relative size-1.5 rounded-full bg-violet-text round" />
      </span>
      {children}
    </span>
  )
}
