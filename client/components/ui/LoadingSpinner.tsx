import { cn } from '@/lib/utils'

interface LoadingSpinnerProps {
  size?: number
  className?: string
  label?: string
}

export default function LoadingSpinner({
  size = 24,
  className,
  label = 'Loading',
}: LoadingSpinnerProps) {
  return (
    <span role="status" aria-label={label} className="inline-flex">
      <svg
        className={cn('animate-spin text-gold', className)}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  )
}
