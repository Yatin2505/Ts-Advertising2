import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { Container } from './Container'

/** Page section: vertical rhythm (py-12 / sm:py-16) plus the page gutter. */
export function Section({
  id,
  children,
  className,
  containerClassName,
  tight = false,
  label,
}: {
  id?: string
  children: ReactNode
  className?: string
  containerClassName?: string
  tight?: boolean
  label?: string
}) {
  return (
    <section id={id} aria-label={label} className={cx('relative scroll-mt-24', tight ? 'py-8 sm:py-10' : 'py-12 sm:py-16', className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
