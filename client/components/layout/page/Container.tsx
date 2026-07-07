import type { ElementType, HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export type ContainerProps<T extends ElementType = 'div'> = {
  as?: T
} & HTMLAttributes<HTMLElement>

/**
 * Inner content container aligned to the Figma 1440px frame.
 * Applies responsive horizontal gutters and caps content at 1280px.
 */
export default function Container<T extends ElementType = 'div'>({
  as,
  className,
  children,
  ...props
}: ContainerProps<T>) {
  const Component = as ?? 'div'

  return (
    <Component
      className={cn(
        'mx-auto w-full',
        'px-page-gutter sm:px-page-gutter-sm  ',
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
