// Lightweight, dependency-free className joiner.
// Accepts strings, falsy values (skipped), and objects { class: condition }.
type ClassValue =
  | string
  | number
  | null
  | false
  | undefined
  | Record<string, boolean | null | undefined>

export function cn(...inputs: ClassValue[]): string {
  const out: string[] = []
  for (const input of inputs) {
    if (!input) continue
    if (typeof input === 'string' || typeof input === 'number') {
      out.push(String(input))
    } else if (typeof input === 'object') {
      for (const [key, val] of Object.entries(input)) {
        if (val) out.push(key)
      }
    }
  }
  return out.join(' ')
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

// Today's date as a yyyy-mm-dd string, for date-input min attributes.
export function todayISO(): string {
  return new Date().toISOString().split('T')[0]
}
