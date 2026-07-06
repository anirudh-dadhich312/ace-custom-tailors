import type { ElementType, HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import Container from './Container'

export type SectionSpacing = 'default' | 'sm' | 'none'

export type SectionProps<T extends ElementType = 'section'> = {
  as?: T
  /** Vertical rhythm between major page sections. */
  spacing?: SectionSpacing
  /** When true, wraps children in the shared Container. */
  contained?: boolean
  containerClassName?: string
} & HTMLAttributes<HTMLElement>

const spacingClasses: Record<SectionSpacing, string> = {
  // default: 'py-20 lg:py-24',
  default: 'py-section-y-sm md:py-section-y lg:py-section-y-lg',
  sm: 'py-section-y-sm md:py-section-y',
  none: '',
}

/**
 * Semantic page section with consistent vertical spacing from the Figma spec.
 */
export default function Section<T extends ElementType = 'section'>({
  as,
  spacing = 'default',
  contained = false,
  containerClassName,
  className,
  children,
  ...props
}: SectionProps<T>) {
  const Component = as ?? 'section'

  const content = contained ? (
    <Container className={containerClassName}>{children}</Container>
  ) : (
    children
  )

  return (
    <Component className={cn(spacingClasses[spacing], className)} {...props}>
      {content}
    </Component>
  )
}
