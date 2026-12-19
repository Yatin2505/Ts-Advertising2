import type { ElementType, ReactNode } from 'react'

import { cx } from '../lib/cx'

export type CardVariant = 'surface' | 'raised' | 'featured' | 'glass'

const variants: Record<CardVariant, string> = {
  surface: 'bg-surface',
  raised: 'bg-surface-2',
  featured: 'bg-featured [--depth-edge:rgb(92_84_228/0.45)]',
  glass: 'bg-tint',
}

const pads = { none: '', sm: 'p-4', md: 'p-6 sm:p-7', lg: 'p-7 sm:p-10' }

/**
 * Bordered surface with the `depth` edge. `interactive` adds the hover lift
 * used on tiles and links; `as` swaps the element (article, figure, li...).
 */
export function Card({
  children,
  variant = 'surface',
  padding = 'md',
  radius = 'card',
  interactive = false,
  as: Tag = 'div',
  className,
}: {
  children: ReactNode
  variant?: CardVariant
  padding?: keyof typeof pads
  radius?: 'card' | 'card-sm'
  interactive?: boolean
  as?: ElementType
  className?: string
}) {
  return (
    <Tag
      className={cx(
        'depth relative',
        radius === 'card' ? 'rounded-card' : 'rounded-card-sm',
        variants[variant],
        pads[padding],
        interactive &&
          'group transition-[background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-surface-2 hover:shadow-[0_22px_45px_-28px_rgb(23_20_60/0.45)] active:translate-y-0 active:scale-[0.995]',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
