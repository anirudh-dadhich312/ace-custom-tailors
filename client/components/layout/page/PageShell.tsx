import type { ElementType, HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export type PageShellProps<T extends ElementType = 'div'> = {
  as?: T
} & HTMLAttributes<HTMLElement>

/**
 * Outermost page wrapper that mirrors the 1440px Figma desktop frame.
 * Centers the page on viewports wider than the design width.
 */
export default function PageShell<T extends ElementType = 'div'>({
  as,
  className,
  children,
  ...props
}: PageShellProps<T>) {
  const Component = as ?? 'div'

  return (
    <Component className={cn('mx-auto w-full max-w-page', className)} {...props}>
      {children}
    </Component>
  )
}
