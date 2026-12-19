import { AnimatePresence, motion } from 'motion/react'
import { Moon, Sun } from 'lucide-react'

import { cx } from '../lib/cx'
import { useTheme } from '../lib/theme'

/** Sun / moon button that switches between the light and dark themes. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      whileHover={{ rotate: theme === 'dark' ? 18 : -18 }}
      whileTap={{ scale: 0.88 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className={cx(
        'relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-[12px] bg-tint-strong text-fg transition-colors hover:bg-tint-hover',
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="grid place-items-center"
        >
          {theme === 'dark' ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}
