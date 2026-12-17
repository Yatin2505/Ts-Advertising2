import { Moon, Sun } from 'lucide-react'

import { cx } from '../lib/cx'
import { useTheme } from '../lib/theme'

/** Sun / moon button that switches between the light and dark themes. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cx(
        'grid size-11 shrink-0 place-items-center rounded-[12px] bg-tint-strong text-fg transition-colors hover:bg-tint-hover',
        className,
      )}
    >
      {theme === 'dark' ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
    </button>
  )
}
